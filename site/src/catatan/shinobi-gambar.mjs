// Gambar panduan Shinobi Origins: potongan screenshot pemain dari #questions Discord resminya (25 sampai 27 Desember 2026, tanpa chat,
// nama, User ID, atau tombol Robux). Lebar dan tinggi ditulis supaya halaman tidak bergeser.
export const t = (id, en) => ({ id, en });
export const UKURAN = {
  "bloodline-icons": [620, 205],
  "candy-cane-sword": [480, 450],
  "desert-warden": [700, 277],
  "frostbite": [401, 336],
  "ice-king-outfit": [312, 232],
  "ice-scythe-card": [560, 505],
  "masks-outfits": [700, 241],
  "weapon-icons": [625, 374],
  "clan-prestige": [640, 187],
  "stat-points": [365, 590],
  "jutsu-list": [760, 454],
  "modes": [624, 336],
  "obuto-outfit": [302, 295],
  "present": [410, 228],
  "present-scythe": [300, 115],
  "seal-chained": [720, 801],
  "seal-glacier": [560, 544],
  "seals-broken": [720, 689],
  "shark-sword": [480, 679],
  "six-tails-bonus": [365, 335],
  "village-map": [760, 497],
};
export const g = (nama, id, en, penuh = false) => {
  const u = UKURAN[nama];
  if (!u) throw new Error("gambar Shinobi Origins tidak dikenal: " + nama);
  return { src: `/assets/catatan/shinobi-origins/${nama}.webp`, lebar: u[0], tinggi: u[1], id, en, penuh };
};
