// Vonis uji lapangan → jalur arsip.
//
// Seluruh pipeline menilai kode dari PERILAKU AGREGATOR: berapa sumber
// mendaftarkan, berapa umurnya, siapa yang ragu. Uji lapangan adalah satu-satunya
// masukan yang benar-benar MENCOBA kodenya di dalam game. Karena itu ia berdiri
// di atas semua aturan lain — termasuk kesepakatan dua sumber primer.
//
// Bukan teori: DRAGDRIVEDANGCAP didaftarkan aktif oleh RoCodes, tak diragukan
// siapa pun, lolos setiap saringan otomatis yang kita punya, dan ditolak game.
// WEHEARYOU dan IDULADHA2026 sama. Tanpa jalur ini, ketiganya tetap terpampang
// sebagai kode yang bisa dipakai, dan tak ada aturan otomatis yang akan pernah
// menemukannya — sumbernya sendiri yang salah.
//
// VONIS TERBARU MENANG. Sengaja: kode redeem bisa dihidupkan lagi oleh developer,
// dan uji ulang adalah cara membetulkannya. `uji-lapangan.mjs` memang mengizinkan
// kode yang sama diuji berkali-kali pada tanggal berbeda; di sinilah riwayat itu
// dibaca — yang dipakai cuma vonis paling akhir, bukan yang pertama.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DIR = path.dirname(fileURLToPath(import.meta.url));
const BERKAS = path.join(DIR, "..", "data", "uji-lapangan.json");

/**
 * @param {Record<string, {slug?: string}>} games peta game (kunci = id game)
 * @param {"mati"|"hidup"} vonis vonis yang dicari
 * @returns {Set<string>} kunci `${idGame}:${kode huruf kecil}`
 */
export function vonisMati(games = {}, vonis = "mati") {
  let memo;
  try { memo = JSON.parse(fs.readFileSync(BERKAS, "utf8")); }
  catch { return new Set(); }
  return new Set([...vonisAkhir(memo, games)].filter(([, v]) => v.vonis === vonis).map(([k]) => k));
}

/** Vonis paling akhir per kode: Map(`${idGame}:${kode huruf kecil}` → entri uji). Murni. */
function vonisAkhir(memo, games = {}) {
  // Id game TIDAK selalu sama dengan slug — 14 game memakai id ringkas
  // ("bloxfruits") sementara slug situsnya bertanda hubung ("blox-fruits").
  // uji-lapangan.json mencatat slug (itu yang dilihat user di URL), jadi
  // pemetaan balik harus lewat peta game, bukan disamakan begitu saja.
  const idDariSlug = new Map();
  for (const [id, g] of Object.entries(games)) {
    idDariSlug.set(id, id);
    if (g?.slug) idDariSlug.set(g.slug, id);
  }

  const akhir = new Map();
  for (const u of memo.uji ?? []) {
    const id = idDariSlug.get(u.game);
    if (!id) continue; // game sudah tak ada di katalog
    const k = `${id}:${String(u.code).toLowerCase()}`;
    const lama = akhir.get(k);
    if (!lama || String(u.diuji) >= String(lama.diuji)) akhir.set(k, u);
  }
  return akhir;
}

/** Kode yang uji lapangan buktikan MASIH JALAN. Dipakai sebagai satu-satunya
 *  jalan keluar dari penguncian kebangkitan — lihat `bangkitPrimer`. */
export const vonisHidup = (games = {}) => vonisMati(games, "hidup");

/** Sesudah selama ini hasil uji dianggap lama: kodenya tetap tampil, tapi dengan CEK DULU. */
export const UMUR_UJI_MS = 90 * 864e5;

/**
 * Kode yang SUDAH kita arsipkan, tapi terbukti masih jalan saat dicoba di dalam game (1 Jan 2027, empat kode Bee Swarm
 * Simulator yang ditulis expired oleh RoCodes dan Den) → entri aktif. `vonisHidup` saja tak cukup: ia cuma membuka kunci
 * kalau ada sumber yang mendaftarkan kodenya lagi. Hanya uji atas kode yang SAAT ITU terarsip yang berlaku: uji "hidup"
 * atas kode aktif tak boleh menghidupkannya lagi sesudah kode itu benar-benar habis. Uji "mati" yang lebih baru menang.
 *
 * Field tambahan di entri uji (ditulis tangan): `syarat` (verbatim dari game), `sumber` { nama, url } yang mencatatnya aktif.
 * @returns {object[]} murni
 */
export function hidupDariArsip(arsip, memo, games = {}, now = Date.now()) {
  const uji = new Map([...vonisAkhir(memo, games)].filter(([, u]) => u.vonis === "hidup" && u.saatUji?.status === "expired"));
  if (!uji.size) return [];
  const hasil = new Map();
  for (const c of arsip) {
    const k = [c.code, c.altCode].filter(Boolean).map((x) => `${c.game}:${String(x).toLowerCase()}`).find((x) => uji.has(x));
    if (!k || hasil.has(k)) continue;
    const u = uji.get(k), { status: _s, expiredAt: _a, expiredBy: _b, endsAt: _e, altCode: _l, ...isi } = c;
    hasil.set(k, {
      ...isi, code: u.code, endsAt: null, teruji: u.diuji, asalArsip: c.code,
      ...(u.syarat ? { syarat: u.syarat } : {}),
      ...(u.sumber ? { source: u.sumber.nama, sources: [u.sumber.nama], sourceUrl: u.sumber.url, sourceUrls: { [u.sumber.nama]: u.sumber.url } } : {}),
      ...(now - Date.parse(u.diuji) > UMUR_UJI_MS ? { srcCheck: true } : {}),
    });
  }
  return [...hasil.values()];
}
