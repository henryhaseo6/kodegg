// Alat bantu halaman topik Sword x Staff: teks dua bahasa, baris, susunan skill, gambar, dan kepala halamannya.
const G = "/assets/catatan/sxs-topik";
const UKURAN = {
  "skill-paladin": [749, 261], "skill-archmage": [770, 261], "skill-arcanist": [792, 261], "guardian": [833, 817], "conqueror": [833, 757], "destroyer": [833, 862], "dominator": [833, 862], "magister-bos": [1000, 640], "magister-pvp": [1000, 640], "archmage-bos": [1000, 640], "templar-dungeon": [1000, 652], "justicar-dungeon": [1000, 652], "justicar-mirage": [1000, 656], "affix": [977, 754], "refine": [1000, 910], "gem": [1100, 478], "harga-gem": [1100, 573], "slot-fantomon": [1100, 358], "mumpkin": [972, 341], "belric": [1100, 938], "cart": [900, 873], "relic-kartu": [900, 983], "relic-gacha": [900, 749], "trading-house": [756, 274], "nexus": [756, 313], "mirage": [687, 396],
};
export const gambarTopik = Object.keys(UKURAN);
export const n = (id, en) => ({ id, en });
// Potongan layar yang tinggi (stat gear, kartu Relic, build) ditahan di 600 px supaya tidak memenuhi layar; yang lain selebar ukuran aslinya.
export const g = (nama, id, en) => ({ src: `${G}/${nama}.webp`, lebar: UKURAN[nama][0], tinggi: UKURAN[nama][1], id, en, penuh: UKURAN[nama][1] / UKURAN[nama][0] > 0.7 ? 600 : UKURAN[nama][0] });
const dua = (x) => ({ id: x.map((y) => y[0]), en: x.map((y) => y[1]) });
/** Satu baris: judul, isi, lalu butir atau langkah berpasangan [Indonesia, Inggris], dan foto. */
export const b = (namaId, namaEn, id, en, { butir, langkah, foto } = {}) => ({
  nama: namaId === namaEn ? namaId : n(namaId, namaEn), id, en,
  ...(butir ? { butir: dua(butir) } : {}), ...(langkah ? { langkah: dua(langkah) } : {}), ...(foto ? { foto } : {}),
});
/** Susunan skill: Technique, Charm, dan (kalau ada) Fantomon. Nama skill sama di dua bahasa. Tambahan = butir lain [Indonesia, Inggris]. */
export const susun = (teknik, charm, fantomon, ...tambahan) => [
  [`Technique: ${teknik}.`, `Techniques: ${teknik}.`], [`Charm: ${charm}.`, `Charms: ${charm}.`],
  ...(fantomon ? [Array.isArray(fantomon) ? fantomon : [`Fantomon: ${fantomon}.`, `Fantomon: ${fantomon}.`]] : []), ...tambahan,
];
export const halaman = (slug, nama, bagian, kelas) => ({
  ...bagian,
  soal: "kelas",
  kelas: { slug, nama, gambar: `${G}/kartu-${slug}.webp`, ...kelas, utama: { src: `${G}/atas-${slug}.webp`, lebar: 768, tinggi: 432, ...kelas.utama } },
});
