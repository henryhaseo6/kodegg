// Gambar panduan SUPES: potongan screenshot pemain dari #questions Discord resminya (24 sampai 27 Desember 2026, tanpa chat, nama,
// User ID, atau tombol Robux). Ikon power dipotong dari layar peluang Serum V. Lebar dan tinggi ditulis supaya halaman tidak bergeser.
export const t = (id, en) => ({ id, en });
export const UKURAN = {
  "affinity": [900, 572],
  "affinity-42": [900, 138],
  "controls-soldier": [310, 215],
  "dezer": [300, 310],
  "odds-serum-v": [768, 631],
  "odds-v1": [783, 356],
  "prestige-skins": [732, 334],
  "v-incubator": [196, 134],
};
export const g = (nama, id, en, penuh = false) => {
  const u = UKURAN[nama];
  if (!u) throw new Error("gambar SUPES tidak dikenal: " + nama);
  return { src: `/assets/catatan/supes/${nama}.webp`, lebar: u[0], tinggi: u[1], id, en, penuh };
};
export const POWER = ["The Patriot", "Soldier Man", "Bomb Site", "Telekinesis", "Storm", "Spider", "The Train", "Transparent", "Jumper"];
export const ikon = { url: (n) => (POWER.includes(n) ? `/assets/catatan/supes/ikon-${n.toLowerCase().replaceAll(" ", "-")}.webp` : null), kolom: [0] };
