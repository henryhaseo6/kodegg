// Gambar dan pembantu untuk halaman topik Volleyball Legends (voli-topik, voli-style, voli-mastery). Bar statistik tiap style: tangkapan layar
// menu Styles dari panduan tim penjawab di #questions Discord resminya (18 Okt sampai 27 Des 2026), dipotong ke bagian menunya saja.
export const n = (id, en) => ({ id, en });
export const G = "/assets/catatan/volleyball-legends";
const STAT = ["akari", "akuto", "encho", "feiko", "hakka", "hidari-kanan", "hidari-kiri", "ibara", "jinko", "kartu-stat", "kazana", "kijo", "kisuki", "koruto", "kumo", "mamori", "mikage", "okuro", "riku", "roketto", "ronin", "sanju", "shiro", "taichou", "timeskip-hinto", "timeskip-kyamo", "timeskip-okazu", "yogan-rage", "yogan"];
export const UKURAN = { "poster-ikasama": [560, 661], ...Object.fromEntries(STAT.map((s) => [s, [640, 306]])) };
export const g = (nama, id, en) => ({ src: `${G}/${nama}.webp`, lebar: UKURAN[nama][0], tinggi: UKURAN[nama][1], id, en });
export const stat = (nama, style) => g(nama, `Bar statistik ${style} di menu Styles`, `The ${style} stat bars in the Styles menu`);
export const utama = (slug, posisi = 0) => ({ src: `${G}/atas-${slug}.webp`, lebar: 768, tinggi: 432, posisi, id: "Gambar resmi, milik Volleyball Game Group", en: "Official art by Volleyball Game Group" });
export const kartu = (slug) => `${G}/kartu-${slug}.webp`;
