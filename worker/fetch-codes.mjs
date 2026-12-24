// KodeGG — worker penarik KODE REDEEM (fase 1).
//
// Alur: hoyo-codes + GamerPower → normalisasi → gabung dengan state lama →
//       tulis data/codes.json. Situs membaca JSON ini saat build (SSG).
//
// Jalankan lokal : node fetch-codes.mjs
// Produksi       : cron ~1 jam (lihat Cetak Biru Pipeline).
//
// Aturan yang ditegakkan di sini (CLAUDE.md):
// - Hanya game online/live-service — lihat src/games.mjs.
// - Reward VERBATIM — src/normalize.mjs hanya menyentuh pemisah/jumlah.
// - Kode expired diarsipkan, tidak pernah dihapus — src/archive.mjs.
// - Atribusi GamerPower dibawa di tiap item (`source`).

import { writeFile, readFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { GAMES, PENSIUN_IDS } from "./src/games.mjs";
import { keluargaGame } from "./src/discord-sumber.mjs";
import { fetchHoyo } from "./src/sources/hoyo.mjs";
import { fetchWiki, tandaiVersiLama } from "./src/sources/wiki.mjs";
import { fetchHoyolabCodes } from "./src/sources/hoyolab.mjs";
import { fetchTotWiki } from "./src/sources/totwiki.mjs";
import { fetchCrimsonwitch } from "./src/sources/crimsonwitch.mjs";
import { fetchZenlessCodes } from "./src/sources/zenlesscodes.mjs";
import { fetchEditorial, pisahTanggal, SITES as SITUS_EDITORIAL } from "./src/sources/editorial.mjs";
import { fetchYoutube } from "./src/sources/youtube.mjs";
import { fetchDiscordResmi, perkayaLama, petaPindahGame, petaPindahLabel, lepasLabelMode, pindahkanGame, pindahkanKunci, lepasWilayahBilaUmum, SUMBER as DISCORD_RESMI, SUMBER_KOMUNITAS as DISCORD_KOMUNITAS } from "./src/sources/discord-resmi.mjs";
import { saringSalahBaca, jumlahSaja } from "./src/discord-ocr.mjs";
import { fetchCurated, combineCodes } from "./src/sources/curated.mjs";
import { codeKey, decodeEntities } from "./src/normalize.mjs";
// GamerPower (giveaway gift-pack) sengaja TIDAK dipakai di halaman kode: item-nya
// tanpa kode redeem & diklaim via URL eksternal (redirect) — tak cocok dengan
// konsep "Kode Redeem". src/sources/gamerpower.mjs disimpan untuk kemungkinan
// halaman "Giveaway" terpisah nanti.
import { mergeWithPrevious } from "./src/archive.mjs";
import { buangSalahCatat } from "./src/salah-catat.mjs";
import { vonisPenyedia, terapkanVonisManual } from "./src/vonis-mobile.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(HERE, "data/codes.json");
const USER_AGENT = "KodeGGBot/1.0 (+https://kodegg.com)";

async function readPrevious(path) {
  try {
    return JSON.parse(await readFile(path, "utf8"));
  } catch {
    return { active: [], archive: [] }; // run pertama
  }
}

async function main() {
  const now = new Date().toISOString();

  const log = (m) => console.log(`  ${m}`);
  // Whiteout Survival kini lewat editorial (memuplay, satu sumber) — lihat
  // GAMES_CFG.wos di sources/editorial.mjs. sources/whiteout.mjs dilepas dari
  // sini (403 ke GitHub Actions & proxy sejak 17 Sep 2026), berkasnya disimpan.
  // wuwastatus DIMATIKAN (16 Des 2026): situsnya menolak IP GitHub Actions
  // maupun IP Cloudflare (proxy kita), jadi tiap jam cuma menyumbang satu
  // permintaan gagal + peringatan; data kita tak memuat satu kode pun darinya.
  // Kode WuWa tetap dari wiki + Pocket Gamer + game8 + Beebom. Adapternya
  // (src/sources/wuwastatus.mjs) disimpan untuk dinyalakan lagi bila pulih.
  // YouTube resmi (16 Des 2026): baru Honkai Impact 3rd — kode ulang tahun di
  // deskripsi videonya muncul 9–12 jam sebelum sumber lain (src/sources/youtube.mjs).
  const [hoyo, wiki, hylab, totw, cw, zc, rct, edi, yt] = await Promise.all([
    fetchHoyo({ userAgent: USER_AGENT, log }),
    fetchWiki({ games: GAMES, userAgent: USER_AGENT, log }),
    fetchHoyolabCodes({ games: GAMES, userAgent: USER_AGENT, log }),
    fetchTotWiki({ games: GAMES, userAgent: USER_AGENT, log }),
    fetchCrimsonwitch({ games: GAMES, userAgent: USER_AGENT, log }),
    fetchZenlessCodes({ games: GAMES, userAgent: USER_AGENT, log }),
    // redeem-code-tracker DICABUT 17 Des 2026: seluruh situsnya berhenti menambah
    // kode sejak 19 Nov 2026 (dicek di browser biasa: "Last new code 4 weeks ago"
    // di semua game), dan aksesnya memakai User-Agent browser — melanggar aturan
    // proyek "jangan menyamar UA". Kode yang HANYA dari sumber ini diarsip
    // ("hilang") di game yang masih punya sumber lain; The Legend of Neverland
    // (satu-satunya sumbernya) kini dari Discord resmi saja (codeSource "discord"
    // di src/games.mjs). Adapternya
    // (src/sources/redeemtracker.mjs) disimpan untuk dinyalakan lagi bila pulih.
    Promise.resolve({ items: [], expiredItems: [], expired: new Set(), covered: new Set(), failed: 0 }),
    fetchEditorial({ games: GAMES, log }),
    fetchYoutube({ games: GAMES, userAgent: USER_AGENT, log }),
  ]);

  const curated = fetchCurated({ games: GAMES });
  // Pengumuman Discord resmi (baca-discord.mjs jalan SEBELUM langkah ini).
  // Item sumber lain memastikan kode gambar yang ditahan karena huruf kembar O/0, I/1.
  const dc = await fetchDiscordResmi({ games: GAMES, feedPath: resolve(dirname(OUT), "discord-feed.json"), itemLain: [hoyo, wiki, hylab, totw, cw, zc, rct, edi, yt].flatMap((s) => s.items ?? []), log });

  // KODE DI GAME YANG SALAH (Des 2026): sumber pihak ketiga mencampur kode AFK
  // Arena Classic & Companions. Pengumuman resmi yang menyebut game sebuah kode
  // (label CLASSIC/COMPANIONS, channel asal) menang — kode itu dipindah ke game
  // resminya di SEMUA sumber, dan di data run sebelumnya (di bawah), supaya
  // riwayatnya (firstSeenAt) ikut pindah dan tak terbaca sebagai kode baru.
  // Kode yang tak diumumkan di Discord: ikuti label "(Companions)" dari situsnya.
  const itemResmi = [...dc.items, ...dc.expiredItems, ...dc.lama];
  const pindah = new Map([...petaPindahLabel([...edi.items, ...edi.expiredItems], itemResmi), ...petaPindahGame(itemResmi)]);
  for (const s of [hoyo, wiki, hylab, totw, cw, zc, rct, edi, yt, curated]) {
    if (Array.isArray(s.items)) s.items = lepasLabelMode(pindahkanGame(s.items, pindah, GAMES));
    if (Array.isArray(s.expiredItems)) s.expiredItems = lepasLabelMode(pindahkanGame(s.expiredItems, pindah, GAMES));
    if (s.expired instanceof Set) s.expired = pindahkanKunci(s.expired, pindah);
  }
  // Kode Discord yang dibaca dari GAMBAR (OCR) tapi beda huruf-mirip dengan kode
  // dari sumber teks di game yang sama → salah baca, sumber teks menang.
  const sebelumSaring = dc.items.length;
  const itemLain = [hoyo, wiki, hylab, totw, cw, zc, rct, edi, yt].flatMap((s) => s.items ?? []);
  dc.items = saringSalahBaca(dc.items, itemLain);
  // Kode pengumuman JP/KR yang juga dicatat situs global → tanpa label wilayah.
  dc.items = lepasWilayahBilaUmum(dc.items, itemLain);
  if (dc.items.length < sebelumSaring) console.log(`  ✂ ${sebelumSaring - dc.items.length} kode bacaan gambar Discord dibuang (beda huruf-mirip dengan sumber teks)`);

  // Semua sumber gagal → jangan tulis apa pun. Menimpa cache bagus dengan
  // hasil kosong akan mengosongkan situs DAN mengarsipkan seluruh kode aktif.
  // (Kode terkurasi tidak dihitung "sumber hidup" di sini.)
  if (hoyo.items.length === 0 && wiki.items.length === 0) {
    console.error("✗ semua sumber gagal / kosong — data/codes.json dibiarkan utuh");
    process.exit(1);
  }

  // covered = game yang sukses ditarik dari SUMBER MANA PUN (aman diarsipkan).
  // Kode terkurasi selalu meng-cover gamenya (kode permanen harus tetap tampil).
  const covered = new Set([
    ...hoyo.covered,
    ...wiki.covered,
    ...hylab.covered,
    ...totw.covered,
    ...cw.covered,
    ...zc.covered,
    ...rct.covered,
    ...edi.covered,
    ...curated.covered,
    // Hanya game yang satu-satunya sumbernya Discord resmi (codeSource "discord").
    ...dc.covered,
  ]);
  // …kecuali saudara satu servernya sedang gagal ditarik: kode AFK Arena: Companions
  // juga datang dari halaman editorial AFK Arena (petaPindahLabel), jadi selama halaman
  // itu tak terbaca, hilangnya kode Companions tak berarti apa-apa.
  for (const g of dc.covered) if (keluargaGame(g).some((s) => s !== g && !covered.has(s))) covered.delete(g);

  // …dan per SUMBER: kode yang semua sumbernya gagal ditarik run ini ditahan walau
  // gamenya ter-cover sumber lain (lihat mergeWithPrevious). `rct` sudah dicabut,
  // jadi sengaja tanpa `tarikan`: kodenya diarsip, bukan ditahan.
  const tarikan = new Map([hoyo, wiki, hylab, totw, cw, zc, rct, edi, yt, dc].flatMap((s) => [...(s.tarikan ?? [])]));
  // Daftar matinya bisa bernasib lain dari daftar aktifnya (halaman riwayat wiki, cross-check editorial batal).
  const tarikanVonis = new Map([wiki, edi].flatMap((s) => [...(s.tarikanVonis ?? [])]));
  // Hanya tot.wiki yang menentukan kode aktif ToT (lihat di bawah). Selama ia gagal,
  // kode yang masih disajikan hoyo-codes pun tersaring, jadi terbacanya hoyo-codes tak berarti.
  if (tarikan.get("tot:tot.wiki") === false) for (const s of ["hoyo-codes", "HoYoLAB"]) tarikan.delete(`tot:${s}`);

  // Urutan penting untuk dedup reward: sumber resmi/live menang atas curated.
  // crimsonwitch tepat setelah API HoYo — reward terstruktur & tanggalnya
  // memperkaya/mengoreksi. zenlesscodes.com (khusus ZZZ) menyusul — sumber info
  // server (regions). HoYoLAB (mining) paling belakang — pelengkap saja.
  // YouTube resmi PALING DEPAN: pernyataan developer sendiri, jadi tanggal
  // (waktu video terbit) dan masa berlakunya (jam persis, UTC+8) yang dipakai.
  // Reward-nya kosong — diisi sumber lain lewat combineCodes.
  let freshItems = combineCodes(
    [...dc.items, ...yt.items, ...hoyo.items, ...cw.items, ...zc.items, ...rct.items, ...edi.items, ...wiki.items, ...totw.items, ...hylab.items],
    curated.items,
  );

  // PINDAHKAN kode yang sumber otoritatif tandai EXPIRED dari aktif ke arsip:
  //  - wiki (Legacy/Expired) → mis. seria menyajikan kode HI3 lama sebagai aktif.
  //  - tot.wiki (End Date lewat) → seria ToT mandek 2024, 24 dari 25 kodenya mati.
  //  - crimsonwitch (expires lewat) → cross-check tambahan untuk game HoYo.
  //  - zenlesscodes.com (daftar expired) → arsip ZZZ bertanggal kedaluwarsa.
  // expiredItems (objek lengkap, bertanggal) mengisi arsip langsung.
  // Tak peka huruf, sama seperti penggabungan jalur mobile (ci). Editorial
  // menyimpan kunci expired-nya HURUF BESAR; dibanding case-sensitive, kode
  // berhuruf campuran ("Glory321") tak pernah tersaring walau sumber bilang mati.
  const expiredKeys = new Set(
    [...wiki.expired, ...totw.expired, ...cw.expired, ...zc.expired, ...rct.expired, ...edi.expired, ...yt.expired, ...dc.expired].map((k) => k.toLowerCase()),
  );
  // Kode Discord cepat habis yang lewat jendelanya & tak dicatat sumber lain → arsip
  // (database lengkap); yang masih dicatat sumber lain tetap aktif lewat sumber itu.
  const kunciLain = new Set(itemLain.map((x) => `${x.game}:${String(x.code).toLowerCase()}`));
  const habisArsip = (dc.habisItems ?? []).filter((x) => !kunciLain.has(`${x.game}:${String(x.code).toLowerCase()}`));
  // Kode yang tinggal dipajang situs editorial: daftar mati ennead.cc + kode yang dicek manusia (vonis-mobile.mjs).
  const matiPenyedia = vonisPenyedia(hoyo.mati, edi.items, [...dc.items, ...yt.items, ...hoyo.items, ...cw.items, ...zc.items, ...rct.items, ...wiki.items, ...totw.items, ...hylab.items, ...curated.items]);
  const manual = terapkanVonisManual(freshItems);
  freshItems = manual.aktif;
  for (const x of matiPenyedia) expiredKeys.add(codeKey(x, true));
  if (matiPenyedia.length + manual.mati.length) console.log(`  ✂ ${matiPenyedia.length} kode editorial mati menurut ennead.cc, ${manual.mati.length} dicek manusia`);
  const freshArchive = [...matiPenyedia, ...manual.mati, ...wiki.expiredItems, ...totw.expiredItems, ...cw.expiredItems, ...zc.expiredItems, ...rct.expiredItems, ...edi.expiredItems, ...yt.expiredItems, ...dc.expiredItems, ...habisArsip];
  for (const daftar of [freshItems, freshArchive]) daftar.splice(0, daftar.length, ...buangSalahCatat(daftar));
  const beforeExpiryFilter = freshItems.length;
  // Kode SAMBUTAN (curated.mjs) kadang kena batas pemakaian lalu hidup lagi: GENSHINGIFT tercatat habis 20 Mei 2026 di
  // riwayat wiki, sesudah berkali-kali kembali. Vonis mati dari wiki menjadikannya CEK DULU, bukan menghilangkannya.
  const kunciSambutan = new Set(curated.items.map((x) => codeKey(x, true)));
  const matiDiWiki = new Set([...wiki.expired].map((k) => k.toLowerCase()));
  const ragu = new Set([...kunciSambutan].filter((k) => matiDiWiki.has(k)));
  freshItems = freshItems.filter((item) => {
    const k = codeKey(item, true);
    if (ragu.has(k)) item.srcCheck = true;
    return !expiredKeys.has(k) || ragu.has(k);
  });
  freshArchive.splice(0, freshArchive.length, ...freshArchive.filter((x) => !ragu.has(codeKey(x, true))));

  // ToT: seria mandek 2024 & tak bisa dipercaya untuk status aktif. Jadikan
  // tot.wiki OTORITAS TUNGGAL kode aktif ToT — kode ToT hanya lolos bila tot.wiki
  // mengonfirmasinya aktif. (seria tetap boleh memperkaya reward via combineCodes,
  // tapi tak bisa menyatakan sebuah kode ToT aktif sendirian.) Tanpa ini, saat
  // Wayback tot.wiki gagal sesaat, 24 kode seria yang mati bocor jadi "aktif".
  if (totw.covered.has("tot")) {
    const totActive = new Set(totw.items.map((i) => i.code));
    // Kecuali kode yang diumumkan Discord RESMI (Des 2026): pengumuman developer
    // sendiri, bertanggal, dengan masa berlakunya — bukan daftar basi seria.
    const resmi = (item) => (item.sources?.length ? item.sources : [item.source]).includes(DISCORD_RESMI);
    freshItems = freshItems.filter((item) => item.game !== "tot" || totActive.has(item.code) || resmi(item));
  }

  // Pengumuman Discord resmi >30 hari: konfirmasi kode yang masih aktif.
  const diperkaya = perkayaLama(freshItems, dc.lama);
  if (diperkaya) console.log(`  ✓ ${diperkaya} kode aktif dikonfirmasi pengumuman Discord resmi lama`);

  const removed = beforeExpiryFilter - freshItems.length;
  if (removed > 0) console.log(`  ✂ ${removed} kode dipindah ke arsip / dibuang (expired atau tak terverifikasi)`);

  const prev = await readPrevious(OUT);
  // Jumlah hadiah yang pernah salah terbaca dari gambar (ToT X30000, 18 Des 2026)
  // DIBUANG, bukan diarsip: tak pernah ada kode itu.
  for (const bagian of ["active", "archive"]) {
    const sah = (prev[bagian] ?? []).filter((c) => !(c.dariGambar && jumlahSaja(c.code)));
    if (prev[bagian] && sah.length < prev[bagian].length) {
      console.log(`  ✂ ${prev[bagian].length - sah.length} salah baca gambar (jumlah hadiah, bukan kode) dibuang dari ${bagian}`);
      prev[bagian] = sah;
    }
  }
  // Teks hadiah lama yang tersimpan dengan entity HTML mentah ("Mora &times;10,000", Genshin, sampai 21 Des 2026).
  for (const bagian of ["active", "archive"]) for (const c of prev[bagian] ?? []) {
    if (/&[#a-z0-9]+;/i.test(c.reward ?? "")) c.reward = decodeEntities(c.reward);
    // Penanda yang dulu ikut tersimpan: "Mora ×20000 (expires September 2nd) (new!)".
    if (/\(new!?\)|\((?:expires?|valid until)[^)]*\)/i.test(c.reward ?? "")) c.reward = pisahTanggal(c.reward).reward;
  }
  // Yang jelas BUKAN kode game itu (salah-catat.mjs) juga dibuang, tak diarsip.
  for (const bagian of ["active", "archive"]) if (prev[bagian]) prev[bagian] = buangSalahCatat(prev[bagian]);
  if (pindah.size) {
    // Pindahkan juga riwayatnya. Bila kode itu sudah ada di game resmi, yang
    // tertua (firstSeenAt paling awal) dipertahankan; entri lain tak disentuh.
    const tujuan = new Set([...pindah].map(([k, g]) => `${g}:${k.slice(k.indexOf(":") + 1)}`));
    let dipindah = 0;
    const satukan = (arr) => {
      const out = [], posisi = new Map();
      for (const c of arr ?? []) {
        const [b] = pindahkanGame([c], pindah, GAMES);
        if (b !== c) dipindah++;
        const k = codeKey(b, true);
        if (!tujuan.has(k)) { out.push(b); continue; }
        const i = posisi.get(k);
        if (i === undefined) { posisi.set(k, out.length); out.push(b); continue; }
        if ((Date.parse(b.firstSeenAt ?? "") || Infinity) < (Date.parse(out[i].firstSeenAt ?? "") || Infinity)) out[i] = b;
      }
      return out;
    };
    prev.active = satukan(prev.active);
    prev.archive = satukan(prev.archive);
    if (dipindah) console.log(`  ↔ ${dipindah} kode dipindah ke game resminya (pengumuman Discord): ${[...pindah].map(([k, g]) => `${k}→${g}`).join(", ")}`);
  }

  // SUMBER BARU = IMPOR MASSAL (audit masalah 18, 16 Des 2026). Saat sumber baru
  // disambungkan ke game yang sudah ada, seluruh katalognya — kode berbulan-bulan
  // — terbaca sebagai kode baru: badge BARU, puncak urutan "terbaru", dan masuk
  // notifikasi push. Terjadi 13 Des 2026 saat lapisan editorial dipasang:
  // 11 kode lama Dragon Traveler/Epic Seven dan Whiteout HelloDecember. Kode yang
  // belum pernah kita lihat, di game yang sudah ada, dan SEMUA sumbernya baru
  // untuk game itu, ditandai `bulk` (umur tak diketahui) seperti jalur Roblox.
  const sumberLama = new Map();
  const kodeLama = new Set();
  for (const c of [...(prev.active ?? []), ...(prev.archive ?? [])]) {
    if (!c.game) continue;
    kodeLama.add(codeKey(c, true));
    const s = sumberLama.get(c.game) ?? new Set();
    for (const x of c.sources?.length ? c.sources : c.source ? [c.source] : []) s.add(x);
    sumberLama.set(c.game, s);
  }
  let imporSumberBaru = 0;
  for (const it of freshItems) {
    if (!sumberLama.has(it.game) || kodeLama.has(codeKey(it, true))) continue;
    const src = it.sources?.length ? it.sources : it.source ? [it.source] : [];
    // Discord resmi tak pernah membawa katalog lama (Follow hanya meneruskan
    // pengumuman BARU), jadi kode pertamanya memang kode baru — bukan impor massal.
    if (src.includes(DISCORD_RESMI) || src.includes(DISCORD_KOMUNITAS)) continue;
    if (src.length && src.every((x) => !sumberLama.get(it.game).has(x))) { it.bulk = true; imporSumberBaru++; }
  }
  if (imporSumberBaru) console.log(`  ↪ ${imporSumberBaru} kode dari sumber yang baru tersambung → impor massal (bukan kode baru)`);

  // KODE SATU SITUS EDITORIAL = BELUM TERKONFIRMASI. Sejak 16 Des 2026 kode
  // yang cuma disuarakan satu situs editorial tetap aktif (badge 1 SUMBER) —
  // padahal situs editorial sering membiarkan kode lama di daftar aktifnya.
  // Putaran pertama aturan itu (16 Des 08:03 UTC) memasukkan 82 kode semacam itu
  // sebagai kode BARU: badge BARU, puncak "Baru masuk", dan notifikasi push.
  // Gelombang itu ditandai impor massal di sini, sekali (jendela waktunya tak
  // akan terulang); notifikasi push diatur di bawah (lihat newlyAdded).
  const situsEditorial = new Set(Object.keys(SITUS_EDITORIAL));
  const sumberDari = (c) => (c.sources?.length ? c.sources : c.source ? [c.source] : []);
  const editorialSaja = (c) => { const s = sumberDari(c); return s.length === 1 && situsEditorial.has(s[0]); };
  const GELOMBANG_16DES = [Date.parse("2026-12-16T08:00:00Z"), Date.parse("2026-12-16T08:30:00Z")];
  const aktifDulu = new Map((prev.active ?? []).map((c) => [codeKey(c, true), c]));
  let gelombang = 0;
  for (const it of freshItems) {
    const p = aktifDulu.get(codeKey(it, true));
    const t = Date.parse(p?.firstSeenAt ?? "");
    if (p && !p.bulk && editorialSaja(p) && t >= GELOMBANG_16DES[0] && t < GELOMBANG_16DES[1]) { it.bulk = true; gelombang++; }
  }
  if (gelombang) console.log(`  ↪ ${gelombang} kode satu-situs dari gelombang 16 Des 08:03 → impor massal`);

  // Kode dari versi game sebelumnya yang wikinya tak tahu kapan habis (Reverse: 1999) → CEK DULU.
  const versiLama = tandaiVersiLama(freshItems, (it) => aktifDulu.get(codeKey(it, true)));
  if (versiLama) console.log(`  ↪ ${versiLama} kode dari versi sebelumnya tanpa tanggal habis → CEK DULU`);

  // SUMBER BEKU (audit masalah 6). redeem-code-tracker masih bisa dibuka tapi
  // berhenti menambah kode — terbaru 19 Nov 2026 — dan tak ada yang tahu, karena
  // alarm hanya mengenal penarikan yang GAGAL. Kalau kode terbarunya di seluruh
  // tracker lebih tua dari BEKU_MS, kode yang HANYA dari tracker ditandai
  // `sumberBeku`: situs memasang CEK DULU, alarm-beku ikut berbunyi.
  const BEKU_MS = 14 * 864e5;
  if (rct.terbaruMs && Date.now() - rct.terbaruMs > BEKU_MS) {
    const sejak = new Date(rct.terbaruMs).toISOString();
    let n = 0;
    for (const it of freshItems) {
      const src = it.sources?.length ? it.sources : it.source ? [it.source] : [];
      if (src.length === 1 && src[0] === "redeem-code-tracker") { it.sumberBeku = { sumber: "redeem-code-tracker", sejak }; n++; }
    }
    const pesan = `redeem-code-tracker tak menambah kode sejak ${sejak.slice(0, 10)} — ${n} kode yang hanya dari sumber ini ditandai CEK DULU`;
    console.warn(`⚠ ${pesan}`);
    if (process.env.GITHUB_ACTIONS) console.log(`::warning title=Sumber kode beku::${pesan}`);
  }

  // Pengumuman ulang di Discord resmi boleh menghidupkan kode arsip walau sumber pemvonisnya sedang gagal. Dipakai waktu
  // pengumumannya, bukan label sumbernya: perkayaLama menempelkan label itu juga ke kode dari pengumuman lama.
  const diumumkan = new Map(dc.items.filter((x) => x.source === DISCORD_RESMI).map((x) => [codeKey(x, true), x.date]));

  const { active, archive, newlyArchived, tetapMati } = mergeWithPrevious(
    freshItems,
    freshArchive,
    prev,
    covered,
    now,
    // ci: jalur mobile/gacha — kode yg sama ditulis beda kapitalisasi antar
    // sumber. Tanpa ini, kapitalisasi yg berubah dianggap KODE BARU →
    // firstSeenAt ke-reset & bisa memicu notif/video ulang. (Roblox: tidak.)
    // pensiun: game yang sumbernya sudah tak ada (lihat games.mjs). Tanpa ini,
    // kode aktif terakhirnya ditahan sbg `stale` selamanya karena gamenya tak
    // pernah masuk `covered` — persis yang menahan 1 kode Guardian Tales tayang
    // 39 hari setelah sumbernya menghapus gamenya.
    { ci: true, pensiun: PENSIUN_IDS, tarikan, tarikanVonis, diumumkan },
  );

  const perSumber = (daftar) => {
    const per = new Map();
    for (const c of daftar) {
      const k = `${c.game} (${sumberDari(c).join("+")})`;
      per.set(k, (per.get(k) ?? 0) + 1);
    }
    return [...per].map(([k, n]) => `${k} ${n}`).join(", ");
  };
  const ditahan = active.filter((c) => c.stale);
  if (ditahan.length) console.log(`  ⏸ ${ditahan.length} kode ditahan aktif karena sumbernya gagal ditarik: ${perSumber(ditahan)}`);
  if (tetapMati.length) console.log(`  ⏸ ${tetapMati.length} kode tetap di arsip: sumber yang memvonisnya mati gagal ditarik, masih dipajang ${perSumber(tetapMati)}`);

  const payload = {
    updatedAt: now,
    counts: { active: active.length, archived: archive.length },
    active,
    archive,
  };

  await mkdir(dirname(OUT), { recursive: true });
  await writeFile(OUT, JSON.stringify(payload, null, 2));

  // Kode BARU pada run ini (firstSeenAt === now) → dipakai worker push-notify
  // untuk kirim notifikasi. Non-permanen saja (kode evergreen bukan "berita").
  //
  // Kode yang cuma disuarakan SATU situs editorial belum terkonfirmasi, jadi
  // belum dikirim. Notifikasinya menyusul saat sumber kedua mencatatnya — asal
  // kodenya masih muda (≤48 jam sejak pertama terlihat) — supaya game yang
  // hanya bersumber editorial (MLBB, GoV, …) tetap mendapat notifikasi kode baru.
  const KONFIRMASI_MS = 48 * 3600 * 1000;
  const newlyAdded = active
    .filter((c) => {
      if (!c.code || c.perm || c.bulk || editorialSaja(c)) return false;
      if (c.firstSeenAt === now) return true;
      const p = aktifDulu.get(codeKey(c, true));
      // Sumber keduanya pengumuman Discord LAMA (SXSTENSURA: diumumkan 1 Des, dikonfirmasi
      // 18 Des) → kodenya bukan baru, jangan dikabarkan.
      const diumumkan = [...dc.items, ...dc.lama].find((d) => d.game === c.game && String(d.code).toLowerCase() === c.code.toLowerCase())?.date;
      if (diumumkan && Date.now() - Date.parse(diumumkan) > 7 * 864e5) return false;
      return !!p && editorialSaja(p) && Date.now() - Date.parse(c.firstSeenAt) <= KONFIRMASI_MS;
    })
    .map((c) => ({ code: c.code, game: c.game, gameName: c.gameName ?? c.game, reward: c.reward ?? "" }));
  await writeFile(resolve(dirname(OUT), "new-codes.json"), JSON.stringify({ generatedAt: now, codes: newlyAdded }, null, 2));

  console.log(
    `✓ data/codes.json — ${payload.counts.active} aktif, ` +
      `${payload.counts.archived} arsip (+${newlyArchived} baru diarsipkan)` +
      (newlyAdded.length ? `, ${newlyAdded.length} kode baru → notifikasi` : ""),
  );
  // Kegagalan per-sumber HARUS terlihat: kalau senyap, data game itu beku diam-diam
  // (kasus nyata: whiteout 403 dari IP Actions selama 3 hari, tak ada yang sadar).
  // Di GitHub Actions, ::warning:: muncul di ringkasan run, bukan cuma di log.
  const perSource = { hoyo, wiki, totw, cw, zc, rct, edi, yt };
  const totalFailed = Object.values(perSource).reduce((n, r) => n + (r.failed ?? 0), 0);
  if (totalFailed) {
    // Sebut GAME-nya bila sumber bisa merinci (editorial) — "edi(4)" saja bikin
    // harus buka log & menebak; nama game langsung menunjuk lubangnya.
    const names = Object.entries(perSource)
      .filter(([, r]) => r.failed)
      .map(([k, r]) => (r.failedGames?.length ? `${k}: ${r.failedGames.join(", ")}` : `${k}(${r.failed})`))
      .join(" | ");
    console.warn(`⚠ ${totalFailed} sumber/game gagal — kodenya dipertahankan: ${names}`);
    if (process.env.GITHUB_ACTIONS) console.log(`::warning title=Sumber kode gagal::${names} — data lama dipertahankan, cek log baris [nama]`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
