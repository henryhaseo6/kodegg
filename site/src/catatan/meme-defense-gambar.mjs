// Gambar panduan Meme Defense: potongan screenshot pemain dari Discord resminya (26 dan 27 Desember 2026, tanpa chat, nama, atau
// User ID) dan gambar resmi developer. Lebar dan tinggi ditulis di sini supaya halaman tidak bergeser waktu gambarnya dimuat.
// Unit yang memakai wajah orang asli tidak ditampilkan.
const UKURAN = {
  "67-kid": [462, 350],
  "adapted-wheel": [147, 129],
  "black-hole": [907, 230],
  "cursed-beach-wide": [1000, 439],
  "doom-passives": [1039, 349],
  "evolve-butcher": [760, 245],
  "evolve-caseoh": [490, 165],
  "hype-squad": [865, 188],
  "jupiter-rewards": [440, 170],
  "macro-queue": [900, 359],
  "macro-routine": [900, 438],
  "map-cursed-beach": [1000, 549],
  "map-royal-clash": [1000, 558],
  "meme-god-cards": [993, 420],
  "nuke": [404, 218],
  "pity-bars": [726, 176],
  "raid-cursed-beach": [570, 236],
  "rift-floors": [700, 515],
  "ringing": [1080, 144],
  "stat-potential": [900, 755],
  "trait-emperor": [420, 430],
  "trait-knight": [790, 550],
  "trait-meme-god": [436, 500],
  "yellow-siphon": [349, 161],
  "zapper-card": [650, 441],
};
export const t = (id, en) => ({ id, en });
/** `penuh` = selebar kolom, untuk panel yang teksnya perlu terbaca. */
export const g = (nama, id, en, penuh = false) => {
  const u = UKURAN[nama];
  if (!u) throw new Error("gambar Meme Defense tidak dikenal: " + nama);
  return { src: `/assets/catatan/meme-defense/${nama}.webp`, lebar: u[0], tinggi: u[1], id, en, penuh };
};
