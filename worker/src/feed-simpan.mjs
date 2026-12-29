// Pesan mana yang tetap disimpan di data/discord-feed.json (29 Des 2026). Murni.
//
// Dulu semua pesan dibatasi 1000 terakhir. Sejak pengumumannya 110-260 sehari, itu cuma ±5 hari,
// padahal kode resmi dipakai 30 hari: batas waktu, hadiah, dan status resminya ikut hilang (Roll for
// Cars ADVENT23/ADVENT24 tampil tanpa batas waktu). Batas jumlah sekarang hanya untuk pesan TANPA kode.
import { gantikanForward } from "./kotak-masuk.mjs";

export const SIMPAN_HARI = 30;
export const MAKS_TANPA_KODE = 1000;

/** Pesan yang menentukan nasib sebuah kode: memuat kode, menyatakannya mati, atau menahannya untuk dicek. */
export const berkode = (p) => !!(p?.kode?.length || p?.kodeMati?.length || p?.semuaLamaMati || p?.ragu?.length || p?.ocr?.ragu?.length);

/** Buang yang lebih tua dari SIMPAN_HARI, dan pesan tanpa kode di luar MAKS_TANPA_KODE terakhir. Urutan tetap. */
export function pangkasFeed(pesan, { now = Date.now(), maks = MAKS_TANPA_KODE } = {}) {
  const batas = now - SIMPAN_HARI * 864e5;
  const segar = (pesan ?? []).filter((p) => (Date.parse(p.waktu ?? "") || now) >= batas);
  let lebih = segar.filter((p) => !berkode(p)).length - maks;
  return segar.filter((p) => berkode(p) || lebih-- <= 0);
}

/**
 * Pesan berkode yang ada di versi feed lama tapi sudah terbuang dari `kini`, digabung kembali pada
 * urutan aslinya. Keadaan TERAKHIR tiap pesan yang dipakai (suntingan, OCR, hasil AI, penarikan).
 * @param {object[]} kini    catatan feed sekarang; tak satu pun diubah kecuali forward yang sudah digantikan
 * @param {object[][]} versi  catatan feed dari versi-versi lama, urut lama → baru
 * @returns {{ pesan: object[], pulih: object[] }}
 */
export function pulihkanBerkode(kini, versi, { now = Date.now() } = {}) {
  const ada = new Set((kini ?? []).map((p) => p.id)), terakhir = new Map();
  for (const daftar of versi ?? []) for (const p of daftar ?? []) if (!ada.has(p.id)) terakhir.set(p.id, p);
  const tambah = [...terakhir.values()].filter(berkode);
  const semua = gantikanForward([...tambah, ...(kini ?? [])].sort((a, b) => (BigInt(a.id) < BigInt(b.id) ? -1 : 1)));
  // Tanpa batas jumlah: memulihkan tak boleh sekaligus membuang pesan lain.
  const pesan = pangkasFeed(semua.filter((p) => ada.has(p.id) || berkode(p)), { now, maks: Infinity });
  return { pesan, pulih: pesan.filter((p) => !ada.has(p.id)) };
}
