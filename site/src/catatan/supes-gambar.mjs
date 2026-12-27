// Gambar panduan SUPES: potongan screenshot pemain dari #questions Discord resminya (24 sampai 27 Desember 2026, tanpa chat, nama,
// User ID, atau tombol Robux). Ikon power dipotong dari layar peluang Serum V. Lebar dan tinggi ditulis supaya halaman tidak bergeser.
export const t = (id, en) => ({ id, en });
export const UKURAN = {
  "affinity": [900, 572],
  "anti-supe-rounds": [569, 78],
  "blowtorch": [176, 213],
  "cyberware-marker": [300, 68],
  "dealer-tent": [285, 259],
  "heist-rewards": [440, 470],
  "neutraliser-rounds": [540, 78],
  "rounds": [740, 165],
  "slayer-sword": [510, 450],
  "affinity-42": [900, 138],
  "controls-soldier": [310, 215],
  "dezer": [300, 310],
  "odds-serum-v": [768, 631],
  "odds-v1": [783, 356],
  "prestige-skins": [732, 334],
  "v-incubator": [196, 134],
  "mission-cards": [745, 178],
  "payday": [712, 537],
  "upgrades-body": [411, 177],
  "garage": [801, 204],
  "materials": [622, 181],
  "police-ranks": [809, 419],
  "map-downtown": [489, 286],
  "map-legend": [414, 743],
  "seals-fits": [325, 156],
};
export const g = (nama, id, en, penuh = false) => {
  const u = UKURAN[nama];
  if (!u) throw new Error("gambar SUPES tidak dikenal: " + nama);
  return { src: `/assets/catatan/supes/${nama}.webp`, lebar: u[0], tinggi: u[1], id, en, penuh };
};
export const POWER = ["The Patriot", "Soldier Man", "Bomb Site", "Telekinesis", "Storm", "Spider", "The Train", "Transparent", "Jumper"];
export const ikon = { url: (n) => (POWER.includes(n) ? `/assets/catatan/supes/ikon-${n.toLowerCase().replaceAll(" ", "-")}.webp` : null), kolom: [0] };
