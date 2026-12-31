// Alat bantu halaman topik Wuthering Waves (/panduan/<slug>/): teks dua bahasa, baris, gambar, animasi skill, dan kepala halamannya.
// Gambar kepala, kartu, dan animasinya karya Kuro Games, dari pengumuman karakter di situs resminya (wutheringwaves.kurogames.com). Animasinya dipotong dari GIF
// skill resmi ke bagian yang bergerak, lalu diubah ke MP4 tanpa suara (libx264, lebar 506-560 px). Lucy dan Rebecca (kolaborasi) tidak digambar.
const G = "/assets/catatan/wuwa-topik";
/** Animasi skill: [lebar, tinggi]. Tiap nama punya <nama>.mp4 dan <nama>.webp (gambar awalnya). */
const KLIP = {
  "anna-pyre": [560, 304], "anna-eclipse": [560, 304], "anna-thorncage": [560, 304], "anna-crescent": [560, 304],
  "mornye-intro": [560, 380], "mornye-forte": [548, 372], "mornye-skill": [560, 380], "mornye-liberation": [560, 380],
  "aemeath-skill": [508, 344], "aemeath-forte": [508, 344], "aemeath-liberation": [508, 344],
  "denia-final-stagecraft": [506, 276], "denia-erosion": [506, 280], "denia-final-breakdown": [506, 276], "denia-banish": [506, 276],
  "qingxiao-heavy": [560, 308], "qingxiao-transcendence": [520, 286], "qingxiao-reckoning": [520, 286], "qingxiao-liberation": [560, 308],
  "hiyuki-splinter": [560, 302], "hiyuki-inward": [506, 276], "hiyuki-blade": [506, 276], "hiyuki-iai": [506, 280],
};
export const animasi = Object.keys(KLIP);
export const n = (id, en) => ({ id, en });
/** Animasi skill resmi, dengan keterangan apa yang terlihat. */
export const v = (nama, id, en) => ({ src: `${G}/${nama}.webp`, video: `${G}/${nama}.mp4`, lebar: KLIP[nama][0], tinggi: KLIP[nama][1], id, en, penuh: KLIP[nama][0] });
/** Key art satu versi, gambar yang sama dengan halaman Update. */
export const seni = (berkas, id, en) => ({ src: `/assets/catatan/wuwa/${berkas}.webp`, lebar: 768, tinggi: 432, id, en, penuh: 480 });
const dua = (x) => ({ id: x.map((y) => y[0]), en: x.map((y) => y[1]) });
/** Satu baris: judul, isi, lalu butir atau langkah berpasangan [Indonesia, Inggris], dan foto. Urutan butir dan langkah mengikuti penulisannya. */
export const b = (namaId, namaEn, id, en, { foto, ...isi } = {}) => ({
  nama: namaId === namaEn ? namaId : n(namaId, namaEn), id, en,
  ...Object.fromEntries(Object.entries(isi).map(([k, x]) => [k, dua(x)])), ...(foto ? { foto } : {}),
});
export const halaman = (slug, nama, bagian, kelas) => ({
  ...bagian,
  soal: "kelas",
  kelas: { slug, nama, gambar: `${G}/kartu-${slug}.webp`, ...kelas, utama: { src: `${G}/atas-${slug}.webp`, lebar: 768, tinggi: 432, ...kelas.utama } },
});
