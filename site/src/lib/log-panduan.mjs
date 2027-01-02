// RIWAYAT PERUBAHAN (28 Des 2026): log buka-tutup di halaman Panduan, Update, Event, Karakter, dan halaman per topik.
// Pengunjung bisa melihat kapan halamannya diubah dan bagian mana yang ditambah atau diperbarui.
//
// Tak ada yang perlu ditulis tangan: daftarnya dari perbandingan yang sama dengan tanggal per bagian (jejak-panduan.mjs).
// Dicatat tiap jam oleh worker/jejak-panduan.mjs ke worker/data/log-panduan.json; editan yang belum tercatat dihitung
// waktu situs dibangun. Semuanya disimpan, tak ada yang dibuang (1 Jan 2027, permintaan pemilik: "semacam database"):
// halaman panduan cuma menampilkan yang terbaru, lengkapnya di /riwayat/ (HalamanLog.astro). Yang boleh ditulis tangan cuma penjelasannya, `revisi` di src/catatan/<game>.mjs:
//   revisi: [{ waktu: <sama dengan `diperbarui` waktu editannya>, di: ["panduan", "paladin"], id: "…", en: "…" }]
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { bagianCatatan, jejakBaru, polos, semuaJejak, sidik } from "./jejak-panduan.mjs";

const daftar = (x) => [x ?? []].flat();
const menit = (iso) => new Date(iso).toISOString().slice(0, 16) + "Z";

/** Bagian catatan yang ditambah ("+") atau diubah ("~") sejak jejak terakhir. Murni. */
export function perubahanCatatan(jejak, c) {
  if (!jejak || !(Date.parse(c.diperbarui) > Date.parse(jejak.d))) return [];
  const { b } = jejakBaru(jejak, c);
  return bagianCatatan(c).flatMap((x) => { const v = b[sidik(x.kunci)]; return v?.[1] === c.diperbarui ? [{ ...x, j: v[2] === "baru" ? "+" : "~" }] : []; });
}

/**
 * Judul semua bagian, supaya yang dihapus nanti masih bisa disebut namanya (jejak cuma menyimpan sidiknya):
 * [[hal, judul ID, judul EN, { <sidik kunci>: 0 (pengantar atau bagian tanpa baris) | [baris ID, baris EN] }]]. Murni.
 */
export function namaBagian(c) {
  const out = new Map();
  for (const x of bagianCatatan(c)) {
    if (x.hal === "kode") continue;
    const k = `${x.hal}|${x.bagian[1]}`;
    if (!out.has(k)) out.set(k, [x.hal, ...x.bagian, {}]);
    out.get(k)[3][sidik(x.kunci)] = x.baris ?? 0;
  }
  return [...out.values()];
}

/** Bagian yang benar-benar dihapus sejak jejak terakhir. Yang isinya masih ada di tempat lain (pindah halaman, ganti judul) tidak dihitung. Murni. */
export function perubahanHapus(nama, jejak, c) {
  if (!nama || !jejak || !(Date.parse(c.diperbarui) > Date.parse(jejak.d))) return [];
  const kini = bagianCatatan(c), kunci = new Set(kini.map((x) => sidik(x.kunci))), isi = new Set(kini.map((x) => sidik(polos(x.isi))));
  return nama.flatMap(([hal, id, en, b]) => {
    const semua = Object.entries(b), hilang = semua.filter(([k]) => !kunci.has(k) && !isi.has(jejak.b[k]?.[0]));
    if (hilang.length === semua.length) return [{ j: "-", hal, bagian: [id, en], baris: null }];
    return hilang.filter(([, r]) => r).map(([, r]) => ({ j: "-", hal, bagian: [id, en], baris: r }));
  });
}

/**
 * Isi halaman Update: { kunci: sidik } semua entrinya, dan yang ditambah atau diubah sejak `lama`. Murni.
 * @param {object[]} riwayat  hasil gabungRiwayat (lib/halaman-game.mjs) · @param {Record<string,string>|null} lama
 */
export function perubahanUpdate(lama, riwayat) {
  const u = {}, ubah = [];
  for (const x of riwayat) {
    let k = sidik(x.waktu);
    for (let n = 2; k in u; n++) k = sidik(`${x.waktu}|${n}`);
    u[k] = sidik(polos([x.id, x.en, x.rincian ?? null]));
    if (lama && lama[k] !== u[k]) ubah.push({ j: lama[k] ? "~" : "+", hal: "update", bagian: [x.id[0], x.en[0]], baris: null, otomatis: Boolean(x.otomatis) });
  }
  return { u, ubah };
}

/** Satu kali perubahan: { w, h: { <hal>: [[ "+"|"~"|"-", judul ID, judul EN, [[ "+"|"~"|"-", baris ID, baris EN ]]? ]] } }. Bagian yang seluruhnya baru tak merinci barisnya. Murni. */
export function susunAcara(w, ubah) {
  const h = {};
  for (const x of ubah) {
    if (x.hal === "kode") continue; // halaman kode tak punya riwayat
    const isi = (h[x.hal] ??= []);
    let b = isi.find((y) => y.en === x.bagian[1]);
    if (!b) isi.push((b = { j: "~", id: x.bagian[0], en: x.bagian[1], r: [] }));
    if (x.baris) b.r.push([x.j, ...x.baris]);
    else if (x.j !== "~") b.j = x.j;
  }
  return { w: menit(w), h: Object.fromEntries(Object.entries(h).map(([k, isi]) => [k, isi.map((b) => [b.j, b.id, b.en, ...(b.j === "~" && b.r.length ? [b.r] : [])])])) };
}

/** Tambahkan ke log, terbaru dulu. Dua catatan di menit yang sama jadi satu. Murni. */
export function tambahAcara(log, acara) {
  if (!Object.keys(acara.h).length) return log;
  const sama = log.find((x) => x.w === acara.w), sisa = log.filter((x) => x !== sama), h = { ...sama?.h };
  for (const [k, isi] of Object.entries(acara.h)) h[k] = [...(h[k] ?? []).filter((a) => !isi.some((b) => b[2] === a[2])), ...isi];
  return [...sisa, { w: acara.w, h }].sort((a, b) => (a.w < b.w ? 1 : -1));
}

/** Perubahan yang ditempelkan bot dari pengumuman developer (lib/panduan-ubah.mjs), dalam bentuk yang sama. Murni. */
export function perubahanBot(c, u) {
  const [jenis, judul, nama] = u.kunci, a = daftar(c.angka).find((x) => x.judul.en === judul), l = daftar(c.lain).find((x) => x.en[0] === judul);
  const cari = (x) => bagianCatatan(c).find(x);
  const x = jenis === "baris" ? cari((y) => a && y.kunci.startsWith(`baris|${judul}|${nama}`)) : jenis === "ket" ? cari((y) => a && y.kunci === `ket|${judul}`) : cari((y) => l && y.kunci === `lain|${judul}`);
  if (!x || u.jenis === "hapus") return null;
  return { ...x, j: u.jenis === "tambahan" ? "+" : "~", ...(u.jenis === "tambahan" && u.baru.nama ? { baris: [u.baru.nama?.id ?? u.baru.nama, u.baru.nama?.en ?? u.baru.nama] } : {}) };
}

/**
 * Log baru satu game. Murni.
 * @param {{ t: string, u: Record<string,string>, a: object[] }|null} lama
 * @param {{ c: object, jejak: object|null, riwayat: object[], bot: object[], kini: string }} x  `jejak` = jejak SEBELUM editan ini
 */
export function logBaru(lama, { c, jejak, riwayat, bot = [], kini }) {
  const { u, ubah } = perubahanUpdate(lama?.u ?? null, riwayat);
  for (const b of bot) u[`b${b.id}`] = "1";
  const n = namaBagian(c);
  if (!lama) return { t: menit(c.diperbarui), u, a: [], n };
  const dicatat = jejak && Date.parse(c.diperbarui) > Date.parse(jejak.d); // sama dengan jejak-panduan: tanpa `diperbarui` baru = cuma dirapikan
  let a = tambahAcara(lama.a, susunAcara(c.diperbarui, dicatat ? [...perubahanCatatan(jejak, c), ...perubahanHapus(lama.n, jejak, c), ...ubah.filter((x) => !x.otomatis)] : []));
  a = tambahAcara(a, susunAcara(kini, [...ubah.filter((x) => x.otomatis), ...bot.filter((b) => !lama.u[`b${b.id}`]).map((b) => perubahanBot(c, b)).filter(Boolean)]));
  return { t: lama.t, u, a, n };
}

let simpanan;
export function semuaLog() {
  if (simpanan) return simpanan;
  const cwd = process.cwd(), f = [process.env.KODEGG_LOG, resolve(cwd, "../worker/data/log-panduan.json"), resolve(cwd, "worker/data/log-panduan.json")].find((x) => x && existsSync(x));
  try { simpanan = f ? JSON.parse(readFileSync(f, "utf8")).game : {}; } catch { simpanan = {}; }
  return simpanan;
}

/**
 * Riwayat perubahan satu game untuk ditampilkan, termasuk editan yang belum tercatat bot.
 * @param {string} id · @param {object} c  catatan tulisan tangan · @param {object[]} riwayat  isi halaman Update
 */
export function logGame(id, c, riwayat, { log = semuaLog()[id] ?? null, jejak = semuaJejak()[id] ?? null } = {}) {
  const tulis = riwayat.filter((x) => !x.otomatis), dicatat = log && jejak && Date.parse(c.diperbarui) > Date.parse(jejak.d);
  const a = dicatat ? tambahAcara(log.a, susunAcara(c.diperbarui, [...perubahanCatatan(jejak, c), ...perubahanHapus(log.n, jejak, c), ...perubahanUpdate(log.u, tulis).ubah])) : (log?.a ?? []);
  return { terbit: log?.t ?? null, acara: a, revisi: daftar(c.revisi) };
}

/** Halaman yang bagian barunya bukan halaman topik/class baru. */
const HAL_TETAP = ["update", "panduan", "event", "hero", "karakter"];
export const BATAS_BESAR = 10;

/**
 * Kapan panduannya terakhir berubah BESAR (28 Des 2026, untuk "Panduan terbaru" di beranda): halaman topik atau class
 * baru, atau sedikitnya BATAS_BESAR baris/bagian DITAMBAH sekali jalan. Baris lama yang cuma disesuaikan sesudah patch tidak
 * dihitung (1 Jan 2027: Kizuna, Ragdoll Soccer, Area 51 naik karena itu), begitu juga entri halaman Update.
 * Belum pernah: waktu catatannya mulai dicatat. Murni.
 * @param {{ terbit: string|null, acara: object[] }} log  hasil logGame
 */
export function ubahBesar({ terbit, acara }) {
  const besar = ({ h }) => {
    const isi = Object.entries(h).filter(([k]) => k !== "update");
    return isi.some(([k, b]) => !HAL_TETAP.includes(k) && b.some((x) => x[0] === "+"))
      || isi.flatMap(([, b]) => b).reduce((n, x) => n + (x[3]?.filter((y) => y[0] === "+").length ?? (x[0] === "+" ? 1 : 0)), 0) >= BATAS_BESAR;
  };
  return acara.find(besar)?.w ?? terbit;
}

/** Yang ditampilkan di satu halaman, terbaru dulu: [{ w, ket: string|null, isi: [[hal, bagian[]]] }]. Panduan utama memuat halaman topiknya juga. Murni. */
export function logHalaman({ acara, revisi }, hal, lang, topik = []) {
  const punya = hal === "panduan" ? [hal, ...topik] : [hal], out = new Map();
  for (const x of acara) { const isi = punya.filter((k) => x.h[k]).map((k) => [k, x.h[k]]); if (isi.length) out.set(x.w, { w: x.w, ket: null, isi }); }
  for (const r of revisi) if (r.di.includes(hal)) { const w = menit(r.waktu); out.set(w, { isi: [], ...out.get(w), w, ket: r[lang] }); }
  return [...out.values()].sort((a, b) => (a.w < b.w ? 1 : -1));
}

/** Seluruh perubahan satu game untuk halaman /riwayat/, terbaru dulu: [{ w, ket: [{ di, teks }], isi: [[hal, bagian[]]] }]. Murni. */
export function logLengkap({ acara, revisi }, lang) {
  const out = new Map(acara.map((x) => [x.w, { w: x.w, ket: [], isi: Object.entries(x.h) }]));
  for (const r of revisi) { const w = menit(r.waktu); if (!out.has(w)) out.set(w, { w, ket: [], isi: [] }); out.get(w).ket.push({ di: r.di, teks: r[lang] }); }
  return [...out.values()].sort((a, b) => (a.w < b.w ? 1 : -1));
}
