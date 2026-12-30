// KODE DARI DESKRIPSI — antrean baca AI & penyimpan hasilnya (15 Des 2026).
//
// Pasangan deskripsi-db.mjs. Alurnya:
//   1. Bot mencatat tiap versi deskripsi (terkini.json + riwayat bulanan).
//   2. `antrean` = game yang versi deskripsinya BELUM dibaca AI (sidik versi
//      terkini ≠ sidik versi yang terakhir dibaca). Deskripsi yang tak berubah
//      tak pernah dibaca ulang.
//   3. AI (sementara: jadwal Claude Code; kelak: Claude API) membaca antrean
//      memakai instruksi di worker/AI-DESKRIPSI.md dan menulis JSON hasil.
//   4. `terapkanHasil` memeriksa hasil itu SEBELUM disimpan ke kode-ai.json.
//
// PAGAR UTAMA: kode wajib muncul PERSIS (huruf per huruf, dengan batas kata) di
// teks versi yang dibaca. AI bisa mengarang atau "membetulkan" kode
// (Update60Part4 → Update60P4); pagar ini mengubah kesalahan semacam itu dari
// kode palsu jadi sekadar kode yang terlewat. Teks deskripsi ditulis pihak
// ketiga — diperlakukan sebagai data, tak pernah sebagai perintah.

import { kodeDariPengumuman } from "./discord-kode.mjs";
import { kembaranTanpaSeru } from "./seru-ganda.mjs";

// TANPA saringan bentuk. Versi pertama hanya menerima huruf/angka/_!.-' (≥2
// karakter) dan menolak 5 kode ASLI dari baca awal 15 Des 2026: "$1.2M"
// (Squid Game X), "YBA:NU" (YBA NU), "10,000LIKES"/"15,000LIKES" (Cars
// Overboard), "X" (AURA X). Penilaian kode-atau-bukan adalah tugas AI; pagar
// di sini hanya memastikan kodenya DISALIN PERSIS dari teks (munculUtuh).
// Yang tersisa cuma kewarasan dasar: satu baris, tak kosong, ≤50 karakter.
const BENTUK_KODE = /^[^\r\n\t]{1,50}$/;
const ALNUM = /[A-Za-z0-9]/;

/** true kalau `kode` muncul utuh di `teks` (tak menempel ke huruf/angka lain). */
export function munculUtuh(teks, kode) {
  const t = String(teks ?? "");
  const k = String(kode ?? "");
  if (!k) return false;
  for (let i = t.indexOf(k); i >= 0; i = t.indexOf(k, i + 1)) {
    const sebelum = i > 0 ? t[i - 1] : "";
    const sesudah = t[i + k.length] ?? "";
    // Batas kata hanya berlaku bila ujung kodenya sendiri huruf/angka: "!50K"
    // boleh menempel ke spasi atau tanda baca apa pun.
    const kiriOk = !ALNUM.test(k[0]) || !ALNUM.test(sebelum);
    const kananOk = !ALNUM.test(k[k.length - 1]) || !ALNUM.test(sesudah);
    if (kiriOk && kananOk) return true;
  }
  return false;
}

/**
 * Kunci pembanding "kode yang sama" untuk mencocokkan kode deskripsi dengan
 * kode aktif/arsip kita: huruf kecil, tanpa tanda baca/spasi. Pencocokan huruf
 * per huruf saja meloloskan varian yang sebenarnya kode yang sama — terukur 15
 * Des 2026: GRAILWAR! vs GRAILWAR (aktif), 20KLIKES vs 20KLIKES! (aktif),
 * 10,000LIKES vs 10000LIKES (aktif), RELEASE vs RELEASE! (aktif), YBA:NU vs
 * ybanu (ARSIP). Kunci ini hanya untuk membandingkan; kode yang ditampilkan
 * tetap persis seperti tertulis.
 */
export function kunciKode(kode) {
  const k = String(kode ?? "").toLowerCase();
  return k.replace(/[^\p{L}\p{N}]/gu, "") || k;
}

/**
 * Golongkan kode dari deskripsi terhadap kode AKTIF & ARSIP game yang sama.
 * Kode Roblox ditukar persis (banyak game peka huruf besar/kecil & tanda
 * baca), jadi beda tulisan tak boleh dibuang diam-diam — tapi juga tak boleh
 * tampil sebagai kode baru terpisah, karena itu kode yang sama:
 *   "aktif"        persis sama dengan kode aktif → tak ada yang berubah;
 *   "ejaan-aktif"  beda huruf besar/kecil atau tanda baca dari kode aktif →
 *                  ditempel sebagai EJAAN LAIN di kartu kode itu (`cocok`);
 *   "arsip"        sama dengan kode arsip (abaikan huruf besar/kecil) → kode
 *                  itu sudah dinyatakan mati, disembunyikan;
 *   "ejaan-arsip"  beda tanda baca dari kode arsip (YBA:NU vs ybanu) → yang
 *                  mati ejaan lain; tetap tampil sebagai kode deskripsi;
 *   "baru"         tak ada di data kita → tampil sebagai kode deskripsi.
 */
export function golongkanKode(kode, aktif = [], arsip = []) {
  const k = String(kode ?? "");
  const kecil = k.toLowerCase();
  const kunci = kunciKode(k);
  const persis = aktif.find((a) => String(a) === k);
  if (persis !== undefined) return { jenis: "aktif", cocok: persis };
  const mirip = aktif.find((a) => kunciKode(a) === kunci);
  if (mirip !== undefined) return { jenis: "ejaan-aktif", cocok: mirip };
  const mati = arsip.find((a) => String(a).toLowerCase() === kecil);
  if (mati !== undefined) return { jenis: "arsip", cocok: mati };
  const matiMirip = arsip.find((a) => kunciKode(a) === kunci);
  if (matiMirip !== undefined) return { jenis: "ejaan-arsip", cocok: matiMirip };
  return { jenis: "baru" };
}

/**
 * Beda baris dua versi deskripsi (untuk laporan): baris yang muncul di versi
 * baru tapi tak ada di versi lama (+), dan sebaliknya (−). Urutan dipertahankan,
 * baris kosong diabaikan.
 */
export function bedaBaris(lama, baru) {
  const pecah = (t) => String(t ?? "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const L = pecah(lama), B = pecah(baru);
  const sL = new Set(L), sB = new Set(B);
  return { tambah: B.filter((l) => !sL.has(l)), hapus: L.filter((l) => !sB.has(l)) };
}

/**
 * Kode aktif yang kemungkinan SAMA tapi ditulis sumber dengan singkatan — mis.
 * deskripsi resmi Anime Eternal "Update60Part4" vs Den/RoCodes "Update60P4"
 * (16 Des 2026). Kecocokan dipakai untuk menempelkan ejaan deskripsi sebagai
 * "ejaan lain" di kartu kode aktifnya (keputusan pemilik situs: satu kode, dua
 * tulisan yang bisa dicoba). Tak ada yang disembunyikan — kalaupun tebakannya
 * salah, kedua tulisan tetap tampil dan bisa disalin. Aturannya sengaja ketat:
 *   - keduanya dipecah jadi potongan huruf/angka (setelah kunciKode):
 *     update|60|part|4 vs update|60|p|4 — jumlah potongan harus sama;
 *   - semua potongan ANGKA harus sama persis, dan minimal ada satu angka
 *     (UPDATE4 vs UPDATE5 → beda; RELEASE vs REL → tanpa angka, tak dicocokkan);
 *   - tiap potongan HURUF sama, atau yang satu awalan yang lain (p ⊂ part);
 *   - minimal satu potongan huruf memang berbeda (kalau tidak, itu kode yang
 *     sama dan sudah ditangani golongkanKode).
 * @returns {string|null} kode pembanding yang mirip, atau null
 */
export function kodeMirip(kode, kandidat = []) {
  const potong = (k) => kunciKode(k).match(/[0-9]+|[^0-9]+/g) ?? [];
  const a = potong(kode);
  if (!a.some((x) => /^[0-9]+$/.test(x))) return null;
  for (const c of kandidat) {
    const b = potong(c);
    if (b.length !== a.length) continue;
    let beda = false, cocok = true;
    for (let i = 0; i < a.length && cocok; i++) {
      const x = a[i], y = b[i];
      const angka = /^[0-9]+$/.test(x);
      if (angka !== /^[0-9]+$/.test(y)) cocok = false;
      else if (angka) cocok = x === y;
      else if (x !== y) { beda = true; cocok = x.startsWith(y) || y.startsWith(x); }
    }
    if (cocok && beda) return c;
  }
  return null;
}

/** Teks hadiah ada di deskripsi apa adanya (spasi/baris baru disamakan). */
export function adaVerbatim(teks, potongan) {
  const rapi = (s) => String(s ?? "").replace(/\s+/g, " ").trim();
  const p = rapi(potongan);
  return p.length > 0 && rapi(teks).includes(p);
}

/**
 * Game yang versi deskripsinya belum dibaca AI. Yang paling baru berubah
 * didahulukan, supaya kalau satu putaran dibatasi, kode tersegar tak menunggu.
 */
export function antrean(terkini = {}, kodeAi = {}) {
  const hasil = kodeAi.hasil ?? {};
  return Object.entries(terkini)
    .filter(([g, v]) => v && v.sidik && hasil[g]?.sidik !== v.sidik)
    .map(([game, v]) => ({ game, sidik: v.sidik, sejak: v.sejak, teks: v.teks }))
    .sort((a, b) => String(b.sejak).localeCompare(String(a.sejak)) || a.game.localeCompare(b.game));
}

/** Potongan ke-i (1-based) dari n bagian yang kira-kira sama besar. */
export function bagian(list, i, n) {
  if (!(n > 1)) return list;
  const per = Math.ceil(list.length / n);
  return list.slice((i - 1) * per, i * per);
}

// Kunci probe lama (desc-probe.json): huruf kecil, tanpa -_! di kedua ujung.
const kunciProbe = (k) => String(k).toLowerCase().replace(/^[-_!]+|[-_!]+$/g, "");

/**
 * Sejak kapan sebuah kode terlihat di deskripsi.
 *   1. hasil baca sebelumnya untuk game yang sama (dibawa terus);
 *   2. arsip probe deskripsi (mengamati sejak 6 Agu 2026) — token yang sudah
 *      ada saat probe mulai dicap `awal`: tanggal persisnya tak diketahui, jadi
 *      ditandai `sebelum` ("sudah ada sejak sebelum <tanggal>");
 *   3. waktu versi deskripsi yang sedang dibaca. Versi PERTAMA yang kita lihat (game baru masuk katalog)
 *      ditandai `sebelum` juga: kodenya bisa berumur berbulan-bulan, jadi tanpa BARU dan video kode baru.
 */
function sejakKode({ kode, lama, probeGame, probeMulai, versiSejak, versiAwal = false }) {
  const dulu = (lama ?? []).find((x) => x.kode === kode);
  if (dulu) return { sejak: dulu.sejak, ...(dulu.sebelum ? { sebelum: true } : {}) };
  const p = probeGame?.[kunciProbe(kode)];
  if (p) {
    if (p.awal && probeMulai) return { sejak: new Date(probeMulai).toISOString(), sebelum: true };
    if (p.pertama) {
      const iso = new Date(p.pertama).toISOString();
      if (iso < versiSejak) return { sejak: iso };
    }
  }
  return { sejak: versiSejak, ...(versiAwal ? { sebelum: true } : {}) };
}

const KUTIP = /^(.{0,40}?)["“'‘`]([^"“”'‘’`]{1,50})["”'’`](.*)$/u;
const TAK_BERLAKU = /\b(?:expired?|no longer|invalid|ended|previous|old)\b/i;
const CONTOH = new Set("code codes yourcode here kode name username".split(" "));
/**
 * Kode yang diragukan AI padahal SEPOLA dengan kode lain: satu deret baris berturut-turut yang
 * berbentuk sama (`Use "…" to …`) dan minimal 3 di antaranya sudah diterima. Kasus nyata 19 Des
 * 2026: `Use "X" to get X Chat Title` (AURA X) dianggap placeholder walau petunjuknya memuat
 * contoh persis itu, sehingga kode yang sudah tampil sejak 15 Des hilang dari situs. Deretnya
 * harus bersambung: judul seperti "Expired codes:" memutusnya. Murni.
 * @returns {Array<{kode:string, hadiah:string}>}
 */
export function kodeSepola(teks, diterima = [], ragu = []) {
  if (diterima.length < 3 || !ragu.length) return [];
  const baris = String(teks ?? "").split(/\r?\n/).filter((l) => l.trim()).map((l) => {
    const m = KUTIP.exec(l.trim());
    return m ? { pola: m[1].trim().toLowerCase().replace(/\s+/g, " "), kode: m[2].trim(), sisa: m[3] } : null;
  });
  const hasil = [];
  for (let i = 0; i < baris.length; ) {
    let j = i + 1;
    if (baris[i]) while (baris[j] && baris[j].pola === baris[i].pola) j++;
    const deret = baris.slice(i, j);
    if (baris[i] && deret.filter((b) => diterima.includes(b.kode)).length >= 3) {
      for (const b of deret) {
        if (!ragu.includes(b.kode) || TAK_BERLAKU.test(b.sisa) || CONTOH.has(b.kode.toLowerCase()) || hasil.some((x) => x.kode === b.kode)) continue;
        hasil.push({ kode: b.kode, hadiah: b.sisa.replace(/^\s*(?:to\s+get|to|for|→|=|:|-|–|—)\s+/i, "").replace(/[\s!.]+$/, "").slice(0, 160).trim() });
      }
    }
    i = j;
  }
  return hasil;
}

// "Last like goal code: 2500LIKES" (SUPES, 19 Des 2026, dipastikan pemilik situs): kode dari target
// terakhir yang tercapai, jadi justru yang terbaru. "Previous …" & "old …" tetap kode lama.
const TARGET_TERAKHIR = /\b(?:last|latest|newest|current)\s+(?:(?:likes?|visits?|favou?rites?|members?)\s+)?(?:goal|milestone)\s+codes?\s*[:：]\s*["“'‘`]?(\S+?)["”'’`]?(?=$|\s|[,;])(.*)$/iu;
/** Kode target terakhir yang diragukan AI. Murni. @returns {Array<{kode:string, hadiah:string}>} */
export function kodeTarget(teks, ragu = []) {
  return String(teks ?? "").split(/\r?\n/).map((l) => TARGET_TERAKHIR.exec(l)).filter((m) => m && ragu.includes(m[1]) && !TAK_BERLAKU.test(m[2])).map((m) => ({ kode: m[1], hadiah: "" }));
}
/** Yang diragukan AI tapi polanya jelas kode: sepola dengan kode lain, atau kode target terakhir. */
const naikkan = (teks, diterima, ragu) => {
  const a = kodeSepola(teks, diterima, ragu);
  return [...a, ...kodeTarget(teks, ragu).filter((b) => !a.some((x) => x.kode === b.kode))];
};

/**
 * Terapkan kodeSepola & kodeTarget ke hasil yang SUDAH tersimpan (deskripsinya tak berubah, jadi tak akan
 * dibaca ulang AI). `sejakDari(game, kode)` = kapan kode itu pertama tertulis. Murni.
 */
export function perbaikiRagu(kodeAi, terkini, sejakDari = () => null) {
  const hasil = { ...(kodeAi?.hasil ?? {}) }, naik = [];
  for (const [game, h] of Object.entries(hasil)) {
    if (!h.ragu?.length || terkini[game]?.sidik !== h.sidik) continue;
    const baru = naikkan(terkini[game].teks, (h.kode ?? []).map((k) => k.kode), h.ragu);
    if (!baru.length) continue;
    const { ragu, catatan, ...sisa } = h;
    const tinggal = ragu.filter((k) => !baru.some((b) => b.kode === k));
    hasil[game] = { ...sisa, kode: [...h.kode, ...baru.map((b) => ({ kode: b.kode, sejak: sejakDari(game, b.kode) ?? h.versi, ...(b.hadiah ? { hadiah: b.hadiah } : {}) }))], ...(tinggal.length ? { ragu: tinggal, ...(catatan ? { catatan } : {}) } : {}) };
    naik.push(...baru.map((b) => ({ game, kode: b.kode })));
  }
  return { kodeAi: { v: 1, hasil }, naik };
}

/**
 * Buang "X!" yang TERLANJUR tersimpan di samping X (seru-ganda.mjs). Deskripsinya tak berubah, jadi tak akan dibaca
 * ulang AI; dan kalau nanti berubah, "X!" akan dikira kode yang dicabut pengembang lalu masuk arsip sebagai kode
 * kedaluwarsa. Yang sudah telanjur ada di `hapus` ikut dibuang. `versi(game)` = semua versi deskripsi gamenya
 * ({ sidik, teks }), cuma dipanggil untuk game yang punya pasangan X dan X!. Murni.
 */
export function buangSeruGanda(kodeAi, versi) {
  const hasil = { ...(kodeAi?.hasil ?? {}) }, buang = [];
  for (const [game, h] of Object.entries(hasil)) {
    const kode = (h.kode ?? []).map((k) => k.kode), semua = [...kode, ...(h.hapus ?? []).map((k) => k.kode)];
    const ada = new Set(semua.map((k) => k.toLowerCase()));
    if (!semua.some((k) => /!$/.test(k) && ada.has(k.replace(/!+$/, "").toLowerCase()))) continue;
    const v = versi(game), kini = v.find((x) => x.sidik === h.sidik)?.teks ?? "";
    const gandaKode = (k) => kembaranTanpaSeru(k, kode, kini);
    // Yang di `hapus` dibaca dari versi lama: cukup satu versi yang memuat kedua tulisannya.
    const gandaHapus = (k) => v.some((x) => munculUtuh(x.teks, k) && kembaranTanpaSeru(k, semua, x.teks));
    const tinggal = (h.kode ?? []).filter((k) => !gandaKode(k.kode)).map((k) => {
      const g = k.hadiah ? null : h.kode.find((x) => x.hadiah && gandaKode(x.kode) === k.kode);
      return g ? { ...k, hadiah: g.hadiah } : k;
    });
    const hapus = (h.hapus ?? []).filter((k) => !gandaHapus(k.kode));
    const sisa = new Set([...tinggal, ...hapus].map((k) => k.kode)), dibuang = semua.filter((k) => !sisa.has(k));
    if (!dibuang.length) continue;
    const { hapus: _, ...isi } = h;
    hasil[game] = { ...isi, kode: tinggal, ...(hapus.length ? { hapus } : {}) };
    buang.push(...dibuang.map((k) => ({ game, kode: k })));
  }
  return { kodeAi: { v: 1, hasil }, buang };
}

/**
 * Periksa & terapkan hasil baca AI.
 *
 * @param {object} o
 * @param {Array<{game:string,sidik:string,kode?:string[],ragu?:string[]}>} o.masukan  JSON dari AI
 * @param {Record<string,{teks:string,sidik:string,sejak:string}>} o.terkini
 * @param {{hasil?:object}} [o.kodeAi]  isi kode-ai.json saat ini
 * @param {object} [o.probe]  isi desc-probe.json (opsional, untuk tanggal "sejak")
 * @param {string} o.now
 * @param {string} [o.oleh]  label pembaca (model/setelan)
 */
export function terapkanHasil({ masukan, terkini, kodeAi = {}, probe = null, now, oleh = "ai" }) {
  const hasil = { ...(kodeAi.hasil ?? {}) };
  const ditolak = [];
  const dilewati = [];
  const temuan = [];
  // RINCI = apa yang AI putuskan untuk tiap deskripsi yang dibaca (kode,
  // hadiah, ragu, catatan alasannya) → bahan laporan rinci tiap putaran.
  const rinci = [];
  let diterima = 0;
  let game = 0;
  if (!Array.isArray(masukan)) throw new Error("masukan harus array JSON");
  for (const m of masukan) {
    const g = m?.game;
    const v = g ? terkini[g] : null;
    if (!v) { dilewati.push({ game: g ?? null, alasan: "game tak ada di terkini.json" }); continue; }
    // Versi yang dibaca harus versi TERKINI. Kalau deskripsinya keburu berubah,
    // hasil ini basi — dilewati, dan versi barunya tetap di antrean.
    if (m.sidik !== v.sidik) { dilewati.push({ game: g, alasan: "deskripsi sudah berubah sejak dibaca" }); continue; }
    // Entri kode boleh string ("XMAS2026") atau objek {kode, hadiah}. Hadiah
    // juga wajib VERBATIM dari teks (aturan CLAUDE.md: data spesifik tak
    // diparafrase/diterjemahkan). Hadiah yang tak ditemukan di teks dibuang —
    // kodenya tetap diterima.
    const hadiahDari = new Map();
    const saring = (arr, jenis) => {
      const out = [];
      for (const k0 of Array.isArray(arr) ? arr : []) {
        const obj = k0 && typeof k0 === "object" ? k0 : null;
        const k = typeof (obj ? obj.kode : k0) === "string" ? (obj ? obj.kode : k0).trim() : "";
        if (!k || !BENTUK_KODE.test(k)) { ditolak.push({ game: g, kode: obj ? obj.kode : k0, jenis, alasan: "bentuk" }); continue; }
        if (!munculUtuh(v.teks, k)) { ditolak.push({ game: g, kode: k, jenis, alasan: "tak muncul persis di deskripsi" }); continue; }
        if (!out.includes(k)) out.push(k);
        const h = typeof obj?.hadiah === "string" ? obj.hadiah.trim() : "";
        if (jenis === "kode" && h) {
          if (h.length <= 160 && adaVerbatim(v.teks, h)) hadiahDari.set(k, h);
          else ditolak.push({ game: g, kode: k, jenis: "hadiah", alasan: `hadiah tak muncul persis di deskripsi: ${JSON.stringify(h).slice(0, 80)}` });
        }
      }
      return out;
    };
    const kode = saring(m.kode, "kode");
    let ragu = saring(m.ragu, "ragu").filter((k) => !kode.includes(k));
    for (const x of naikkan(v.teks, kode, ragu)) {
      kode.push(x.kode);
      if (x.hadiah) hadiahDari.set(x.kode, x.hadiah);
      ragu = ragu.filter((k) => k !== x.kode);
    }
    // Kode yang sama ditulis lagi di ujung kalimat ("redeem 1MVISITAS!"). Aturan baca menyuruh AI menaruh bentuk tanpa
    // tanda seru di `ragu`; kalau pembaca aturan juga membacanya sebagai kode, bentuk itulah yang dipakai.
    const pasti = ragu.length && kode.some((k) => /!$/.test(k)) ? kodeDariPengumuman(v.teks, { asal: "Roblox" }).kode.map((k) => k.code) : [];
    for (const k of [...kode]) {
      const x = kembaranTanpaSeru(k, [...kode, ...ragu.filter((r) => pasti.includes(r))], v.teks);
      if (!x) continue;
      if (kode.includes(x)) kode.splice(kode.indexOf(k), 1);
      else kode[kode.indexOf(k)] = x;
      ragu = ragu.filter((r) => r !== x);
      if (hadiahDari.has(k) && !hadiahDari.has(x)) hadiahDari.set(x, hadiahDari.get(k));
    }
    const catatan = typeof m.catatan === "string" ? m.catatan.trim().slice(0, 400) : "";
    const lama = hasil[g]?.kode;
    // TEMUAN = kode yang belum ada di baca sebelumnya untuk game ini → bahan
    // laporan "kode baru" tiap putaran jadwal.
    for (const k of kode) if (!(lama ?? []).some((x) => x.kode === k)) temuan.push({ game: g, kode: k });
    // DIHAPUS PENGEMBANG dari deskripsinya → disimpan di `hapus` supaya situs bisa
    // mengarsipkannya (arsip = database, kode lama tak dihapus). Kode yang masih tertulis
    // tapi tak lagi dianggap kode oleh AI = koreksi bacaan, bukan penghapusan.
    const kini = new Set(kode.map((k) => k.toLowerCase()));
    const hapus = new Map((hasil[g]?.hapus ?? []).map((x) => [x.kode.toLowerCase(), x]));
    for (const x of lama ?? []) if (!kini.has(x.kode.toLowerCase()) && !munculUtuh(v.teks, x.kode)) hapus.set(x.kode.toLowerCase(), { ...x, dihapus: v.sejak });
    for (const k of kini) hapus.delete(k); // ditulis lagi
    hasil[g] = {
      sidik: v.sidik,
      versi: v.sejak,
      kode: kode.map((k) => ({
        kode: k,
        ...sejakKode({ kode: k, lama, probeGame: probe?.[g], probeMulai: probe?._mulai, versiSejak: v.sejak, versiAwal: v.awal === true }),
        ...(hadiahDari.has(k) ? { hadiah: hadiahDari.get(k) } : {}),
      })),
      // Alasan AI ikut disimpan hanya bila ada yang ragu: isi email "cek manual" (alarm-deskripsi.mjs).
      ...(ragu.length ? { ragu, ...(catatan ? { catatan } : {}) } : {}),
      ...(hapus.size ? { hapus: [...hapus.values()] } : {}),
      dicek: now,
      oleh,
    };
    rinci.push({
      game: g,
      sidik: v.sidik,
      kode: hasil[g].kode.map((x) => ({ kode: x.kode, ...(x.hadiah ? { hadiah: x.hadiah } : {}) })),
      ragu,
      catatan,
    });
    diterima += kode.length;
    game++;
  }
  return { kodeAi: { v: 1, hasil }, game, diterima, ditolak, dilewati, temuan, rinci };
}

/** kode-ai.json: urut per game, satu game per baris. */
export function susunKodeAi(kodeAi) {
  const h = kodeAi.hasil ?? {};
  const baris = Object.keys(h)
    .sort()
    .map((g) => `${JSON.stringify(g)}:${JSON.stringify(h[g])}`);
  return `{"v":1,"hasil":{\n${baris.join(",\n")}\n}}\n`;
}
