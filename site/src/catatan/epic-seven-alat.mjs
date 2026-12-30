// Alat bantu halaman topik Epic Seven: teks dua bahasa, baris, gambar, dan kepala halamannya.
const G = "/assets/catatan/e7-topik";
const UKURAN = {
  "tim-awal": [864, 240], "tim-wyvern-normal": [864, 240], "tim-wyvern-13": [864, 240], "tim-golem-13": [864, 240], "tim-wyvern-cepat": [864, 240], "tim-golem-cepat": [864, 240],
  "abyss-68": [864, 240], "abyss-91": [864, 240], "abyss-92": [864, 240], "abyss-93": [864, 240], "abyss-94": [864, 240], "abyss-96": [864, 240],
  "abyss-inti-1": [864, 240], "abyss-inti-2": [864, 240], "blessing-1": [864, 240], "galaxy-januari": [864, 220], "covenant-januari": [864, 220], "mystic-januari": [864, 240],
  "arena-awal": [864, 240], "lawan-notos": [864, 240], "set-background": [900, 760], "menu-hunt": [1100, 662], "menu-abyss": [1200, 499], "menu-tower": [1200, 474],
  "menu-musiman": [1100, 530], "blessing-2": [1000, 651], "selector-pvp": [1000, 524], "toko-glory": [1200, 563], "heart-of-orbis": [900, 790], "circuit-onslaught": [1200, 474],
  "circuit-mana": [1200, 474], "furious": [1100, 604], "tamarinne": [1100, 604], "dark-corvus": [1200, 601], "psyche": [1100, 700], "notos": [1100, 654],
  "idle-forge": [1100, 557], "path-of-heir": [1100, 565],
};
export const gambarTopik = Object.keys(UKURAN);
export const n = (id, en) => ({ id, en });
export const g = (nama, id, en) => ({ src: `${G}/${nama}.webp`, lebar: UKURAN[nama][0], tinggi: UKURAN[nama][1], id, en, penuh: true });
const dua = (x) => ({ id: x.map((y) => y[0]), en: x.map((y) => y[1]) });
/** Satu baris: judul, isi, lalu butir atau langkah berpasangan [Indonesia, Inggris], dan foto. */
export const b = (namaId, namaEn, id, en, { butir, langkah, foto } = {}) => ({
  nama: namaId === namaEn ? namaId : n(namaId, namaEn), id, en,
  ...(butir ? { butir: dua(butir) } : {}), ...(langkah ? { langkah: dua(langkah) } : {}), ...(foto ? { foto } : {}),
});
export const halaman = (slug, nama, bagian, kelas) => ({
  ...bagian,
  soal: "kelas",
  kelas: { slug, nama, gambar: `${G}/kartu-${slug}.webp`, ...kelas, utama: { src: `${G}/atas-${slug}.webp`, lebar: 768, tinggi: 432, ...kelas.utama } },
});
