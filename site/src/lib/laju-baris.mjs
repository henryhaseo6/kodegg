// Kecepatan baris berjalan (BarisJalan.astro) dalam piksel per detik. Makin panjang isinya, makin cepat: daftar pendek tetap
// santai (32), daftar 83 kartu tidak makan 13 menit per putaran. Naiknya melambat (akar) dan ada batasnya, supaya kartunya tetap
// sempat dibaca; di layar sempit batasnya lebih rendah karena tiap kartu cuma sebentar terlihat.
export const LAJU_DASAR = 32, PANJANG_DASAR = 2400;
export const lajuBaris = (panjang, layar) =>
  Math.min(layar < 600 ? 60 : 100, LAJU_DASAR * Math.sqrt(Math.max(1, panjang / PANJANG_DASAR)));
