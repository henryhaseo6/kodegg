// Kode Roblox yang masih dicatat aktif RoCodes/Den, padahal developernya sudah menggantinya dengan kode baru: tetap tampil dan
// bisa disalin, tapi berlabel MUNGKIN HABIS dan tak masuk etalase (beranda, kode minggu ini). Hanya yang sudah dicek manusia.
// Kode yang diumumkan lagi SESUDAH `sejak` lepas sendiri dari labelnya.
const MUNGKIN_HABIS = {
  // Semua dari Desember 2025. Gamenya lalu berhenti di-update hampir setahun, Snowflakes direset 24 Des 2026 ("Since this is a
  // new event, snowflakes have been reset btw"), dan channel #codes resminya kosong saat dilihat pemilik situs 25 Des 2026.
  "skibidi-tower-defense": { sejak: "2026-12-25T00:00:00Z", kode: ["FOLLOWSTRAIN", "KINGCLOCKMAN", "CHRISTMASUPDATE", "SORRY", "2KREACTIONS", "StrainOnTop", "CHRISTMASHYPE"] },
};

/** @param {string|null} tanggal kapan kode itu terakhir diumumkan/terdaftar; kosong = tak diketahui */
export function mungkinHabis(game, kode, tanggal = null) {
  const d = MUNGKIN_HABIS[game];
  return !!d && d.kode.includes(kode) && !(Date.parse(tanggal ?? "") > Date.parse(d.sejak));
}
