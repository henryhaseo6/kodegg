// PERTANYAAN KE API ROBLOX yang dipakai bersama: jumlah pemain + metadata game, dan
// placeId → universeId. Dipisah dari fetch-roblox.mjs 18 Des 2026 supaya pencari game
// (den-scout, rocodes-scout, panen) memakai jeda & coba-ulang yang sama. Sebelumnya kedua
// scout punya salinan sendiri TANPA jeda, dan permintaan yang ditolak (429) mereka catat
// sebagai "0 pemain" — game itu baru dinilai lagi 30 hari kemudian.

const tidur = (ms) => new Promise((r) => setTimeout(r, ms));
const JEDA = Number(process.env.ROBLOX_JEDA_MS || 5000);
let terakhir = 0;
async function giliran() {
  const sisa = terakhir + JEDA - Date.now();
  if (sisa > 0) await tidur(sisa);
  terakhir = Date.now();
}

/**
 * Jumlah pemain + metadata game dari API Roblox, 50 universeId per permintaan.
 *
 * BATAS LAJU ITU NYATA DAN DIAM. games.roblox.com menolak permintaan ke-12 dst
 * yang datang beruntun dengan HTTP 429. Versi lama menembak 13 permintaan tanpa
 * jeda dan menulis `if (!res.ok) continue` — jadi 50 game per batch gagal LENYAP
 * tanpa satu baris log pun.
 *
 * Akibatnya bukan acak, dan itu yang membuatnya berbahaya: urutan permintaan
 * mengikuti urutan katalog, dan game BARU selalu ditambahkan di EKOR. Jadi yang
 * jatuh di batch terakhir persis game-game yang paling baru — yang justru paling
 * sering dilihat orang karena nangkring di "Kode Roblox terbaru". Mereka tak
 * pernah dapat jumlah pemain maupun rootPlaceId, sehingga halamannya memajang
 * "0 players" dan kehilangan tombol "Buka di Roblox" SELAMANYA: sekali gagal,
 * tak ada yang mencoba lagi karena run berikutnya gagal di titik yang sama.
 *
 * Terukur 14 Agu 2026 dari data produksi: 80 game tanpa data, sebarannya batch
 * 11 (50 game, seluruhnya) dan batch 12 (28, seluruhnya) — dua batch terakhir
 * dari 13. Direproduksi persis dengan menembak 13 permintaan beruntun: 0-10
 * HTTP 200, 11 & 12 HTTP 429.
 *
 * Batch tak bisa diperbesar untuk mengurangi jumlah permintaan: 100 universeId
 * dijawab HTTP 400 (diuji), jadi 50 memang plafonnya.
 */
export async function fetchPlayers(universeIds, { coba: COBA = 4 } = {}) {
  const out = {};
  // 5 DETIK, DIUKUR BUKAN DITEBAK. 13 permintaan beruntun tanpa jeda: batch 11
  // & 12 kena 429. Dengan jeda 5 detik: 13/13 lolos. Batasnya per MENIT (~11
  // permintaan), bukan lonjakan sesaat — itu sebabnya coba-ulang bermundur
  // pendek (0,8-3,2 dtk) sempat dicoba dan tetap gagal empat kali berturut.
  //
  // Ongkosnya ~60 detik per run untuk 628 game. Job ini jalan tiap jam dan sudah
  // memakan beberapa menit, jadi itu terbayar oleh 80 game yang selama ini
  // permanen tanpa data.
  //
  // Jedanya dihitung dari permintaan TERAKHIR siapa pun pemanggilnya (giliran()):
  // panen, den-scout, dan rocodes-scout menanyakan API yang sama beruntun.
  let batchGagal = 0, uidGagal = 0;
  // Uid yang batch-nya SUKSES. Absen dari respons batch yang sukses = bukti
  // gamenya hilang (dihapus/di-private). Absen karena batch GAGAL bukan bukti
  // apa-apa — dan membedakan keduanya itu wajib, karena kalau tidak, satu batch
  // 429 akan memvonis 50 game sekaligus "mati".
  const diperiksa = new Set();
  for (let i = 0; i < universeIds.length; i += 50) {
    const potong = universeIds.slice(i, i + 50);
    const batch = potong.join(",");
    await giliran(); // jeda antar-batch: menahan 429 sebelum terjadi
    let sukses = false;
    for (let coba = 1; coba <= COBA && !sukses; coba++) {
    try {
      const res = await fetch(`https://games.roblox.com/v1/games?universeIds=${batch}`);
      if (!res.ok) {
        // 429/5xx = layak dicoba lagi. Hormati Retry-After bila ada; kalau tidak,
        // mundur eksponensial (0,8 → 1,6 → 3,2 detik).
        if ((res.status === 429 || res.status >= 500) && coba < COBA) {
          const ra = Number(res.headers.get("retry-after")) || 0;
          await tidur(ra ? ra * 1000 : 20000 * coba); // 20/40/60 dtk — jendela batasnya per menit
          continue;
        }
        // Menyerah: DICATAT, tidak lagi lenyap diam-diam.
        batchGagal += 1; uidGagal += potong.length;
        console.log(`[players] batch ${i / 50} gagal HTTP ${res.status} setelah ${coba} percobaan — ${potong.length} game tak dapat data`);
        break;
      }
      sukses = true;
      for (const u of potong) diperiksa.add(String(u));
      // rootPlaceId ikut disimpan: API ini SUDAH dipanggil untuk jumlah pemain,
      // jadi tautan "buka di Roblox" tak menambah satu pun permintaan. Cakupannya
      // juga lebih luas daripada placeId Den (478 vs 424 game).
      // `description` ikut dipungut untuk probe hulu (src/desc-probe.mjs). Sama
      // seperti rootPlaceId: datanya sudah ada di respons ini, jadi mencatatnya
      // tak menambah satu pun permintaan.
      for (const g of (await res.json()).data ?? []) out[g.id] = { playing: g.playing ?? 0, name: g.name || null, rootPlaceId: g.rootPlaceId ?? null, description: g.description || "", l1: g.genre_l1 || null, l2: g.genre_l2 || null, visits: g.visits ?? null, favorit: g.favoritedCount ?? null, dibuat: g.created || null, diperbarui: g.updated || null, grup: g.creator?.type === "Group" ? g.creator.id : null };
    } catch (e) {
      // Jaringan putus: setara 5xx — layak dicoba lagi, dan bila habis
      // percobaannya tetap DICATAT, bukan didiamkan seperti dulu.
      if (coba < COBA) { await tidur(20000 * coba); continue; }
      batchGagal += 1; uidGagal += potong.length;
      console.log(`[players] batch ${i / 50} gagal (${e.message}) setelah ${coba} percobaan — ${potong.length} game tak dapat data`);
    }
    }
  }
  if (batchGagal) console.log(`[players] ${batchGagal} batch gagal → ${uidGagal} game tak dapat jumlah pemain/rootPlaceId run ini`);
  // Dua nilai, bukan satu peta yang diam-diam membawa metadata: `hasil` peta
  // uid→data, `diperiksa` daftar uid yang batch-nya sukses.
  return { hasil: out, diperiksa };
}

/** Semua yang datang dari fetchPlayers (rumusnya di fetch-roblox.mjs). */
const DARI_API = ["players", "peakHari", "peak7", "rawName", "rootPlaceId", "visits", "favorit", "dibuat", "diperbarui", "grup"];

/**
 * Batch yang GAGAL: pakai angka run sebelumnya (mutasi `g`).
 *
 * Data tiap game disusun ulang dari nol saat sumbernya ditarik, jadi tanpa ini satu batch
 * gagal mengosongkan 50 game sejam penuh. 27 Des 2026: Anime Pixel Legends (1,2 juta pemain)
 * lenyap dari "Roblox teramai", dan puncak 7 harinya ikut terhapus.
 *
 * `pemainLama` = sejak kapan angkanya cuma bawaan; dipakai mendahulukan game ini di run berikutnya.
 */
export function bawaAngka(g, lalu, now = Date.now()) {
  if (!lalu || String(lalu.universeId) !== String(g.universeId)) return; // identitasnya berganti: itu angka game lain
  for (const k of DARI_API) if (g[k] == null && lalu[k] != null) g[k] = lalu[k];
  if (lalu.genreSrc === "roblox" && !g.genreSrc) { g.genres = lalu.genres; g.genreSrc = "roblox"; }
  if (g.players != null) g.pemainLama = lalu.pemainLama ?? new Date(now).toISOString();
}

/**
 * Game yang DISEMBUNYIKAN Roblox karena belum punya rating usia. API jumlah pemain tak
 * menjawab game seperti ini, sama persis dengan game yang dihapus — padahal gamenya
 * masih ada dan muncul lagi begitu developernya mengisi ratingnya.
 * @returns {Promise<Set<string>|null>} universeId tanpa rating; null = tak terbaca, jangan simpulkan apa pun
 */
export async function tanpaRating(universeIds) {
  const out = new Set();
  for (let i = 0; i < universeIds.length; i += 50) {
    await giliran();
    try {
      const res = await fetch(`https://games.roblox.com/v1/games/multiget-playability-status?universeIds=${universeIds.slice(i, i + 50).join(",")}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      for (const x of await res.json()) if (/unrated/i.test(x.playabilityStatus ?? "")) out.add(String(x.universeId));
    } catch (e) {
      console.log(`[players] status rating tak terbaca (${e.message}) — hitungan game hilang ditunda run ini`);
      return null;
    }
  }
  return out;
}

/**
 * placeId → universeId, dengan kepastiannya.
 * @returns {Promise<{uid:number|null, pasti:boolean, batas:boolean}>}
 *   pasti = Roblox benar-benar menjawab (uid null = tempatnya memang tak ada);
 *   batas = ditolak karena terlalu sering (429), pemanggil sebaiknya berhenti dulu;
 *   tunggu = berapa ms sampai jatahnya terisi lagi (hanya saat batas).
 */
export async function cariUniverse(placeId) {
  try {
    const res = await fetch(`https://apis.roblox.com/universes/v1/places/${placeId}/universe`, { signal: AbortSignal.timeout(10000) });
    if (res.ok) return { uid: Number((await res.json())?.universeId) || null, pasti: true, batas: false };
    const batas = res.status === 429;
    return { uid: null, pasti: res.status === 404, batas, ...(batas ? { tunggu: 1000 * Math.min(65, 1 + (Number(res.headers?.get("x-ratelimit-reset")) || 20)) } : {}) };
  } catch {
    return { uid: null, pasti: false, batas: false };
  }
}

/**
 * placeId (dari Roblox Den) → universeId (untuk thumbnail & player count), atau null.
 *
 * JATAHNYA 60 PERMINTAAN PER MENIT (header x-ratelimit-limit, 30 Des 2026), dan panen menghabiskan 80 tepat
 * sebelum game diproses. Penolakannya dulu pulang sebagai null, sama dengan "tempatnya tak ada", jadi semua
 * pemeriksa identitas diam: halaman Heist memajang kode "Heist" (300 pemain) dengan ikon, tautan, dan jumlah
 * pemain CAT HEIST (11 ribu). Sekarang yang sudah diketahui tak ditanyakan lagi, dan yang ditolak ditunggu.
 */
export function pencariTempat({ cari = cariUniverse, jeda = tidur, coba = 3, maksGelombang = 4, kini = Date.now } = {}) {
  const kenal = new Map();
  let buka = 0, gelombang = 0; // gelombang = berapa kali jatahnya habis; dibatasi supaya run tak tertahan lama
  const resolve = async (placeId) => {
    const place = Number(placeId);
    if (kenal.has(place)) return kenal.get(place);
    for (let i = 1; i <= coba; i++) {
      if (buka > kini()) await jeda(buka - kini());
      const r = await cari(place);
      if (r.uid) kenal.set(place, r.uid);
      if (r.pasti) return r.uid;
      if (!r.batas || i === coba) break;
      if (buka <= kini()) { if (++gelombang > maksGelombang) break; buka = kini() + (r.tunggu ?? 20000); }
    }
    console.log(`[identitas] placeId ${place} tak terjawab Roblox, belum bisa diperiksa run ini`);
    return null;
  };
  /** Pasangan [placeId, universeId] yang sudah terbukti: tak perlu ditanyakan. */
  const kenalkan = (pasangan) => { for (const [p, u] of pasangan) if (Number(p) && Number(u)) kenal.set(Number(p), Number(u)); };
  return { resolve, kenalkan };
}
const { resolve: resolveUniverse, kenalkan: kenalkanTempat } = pencariTempat();
export { resolveUniverse, kenalkanTempat };

/**
 * Jumlah pemain untuk catatan pencari game: angka bila Roblox menjawab, 0 bila gamenya
 * terbukti tak ada, null bila TIDAK DIKETAHUI (permintaannya gagal). Murni.
 */
export function pemainPasti(uid, { hasil, diperiksa }) {
  if (hasil[uid]) return hasil[uid].playing ?? 0;
  return diperiksa.has(String(uid)) ? 0 : null;
}
