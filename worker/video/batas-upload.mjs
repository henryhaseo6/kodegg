// Berapa video lagi yang boleh diunggah. Tiga batas, yang terkecil menang; rem unit API dihitung di
// make-videos.mjs, dua sisanya di sini.
//
// 1. MAKS_HARI: jaring pengaman di bawah kuota Google "Video Uploads per day" (100 per hari Pacific).
// 2. Batas CHANNEL milik YouTube ("The user has exceeded the number of videos they may upload").
//    Ini jendela BERGULIR 24 jam, bukan per tanggal. 31 Des 2026 unggahan ditolak saat hitungan hari itu
//    baru 45, tapi dalam 24 jam terakhir sudah ada sekitar 104. Dulu yang dicatat angka 45 itu, jadi bot
//    mengira batasnya 46 per hari dan menahan diri berhari-hari padahal kuota API masih ada.
const JAM = 3600e3;
export const MAKS_24JAM = 95;    // batas terukur sekitar 100-109, disisakan sedikit untuk unggahan manual
export const PLAFON_MIN = 5;     // jangan pernah mengunci diri sampai nol
const NAIK = 1.25;               // sesudah ditolak, naik 25% tiap 24 jam sampai kembali ke MAKS_24JAM
export const JEDA_JAM = 3;       // jatah habis karena ditolak: boleh 1 percobaan tiap 3 jam

/** Jumlah video yang terunggah dalam 24 jam terakhir, dari catatan unggahan. */
export const terunggah24 = (log, now) => (log ?? []).filter((x) => {
  const t = Date.parse(x?.at);
  return x?.videoId && t <= +now && +now - t < 24 * JAM;
}).length;

/** Penolakan hanya berlaku kalau diukur per 24 jam (`jam: 24`). Catatan lama per tanggal diabaikan. */
const ditolak = (state) => state?.plafon?.jam === 24 && Number.isFinite(state.plafon.nilai) && Number.isFinite(Date.parse(state.plafon.at)) ? state.plafon : null;

/** Batas 24 jam yang berlaku sekarang. Naiknya dihitung dari umur penolakan, tak ada yang perlu ditulis ulang. */
export function batas24(state, now) {
  const p = ditolak(state);
  if (!p) return MAKS_24JAM;
  const hari = Math.max(0, Math.floor((+now - Date.parse(p.at)) / (24 * JAM)));
  return Math.min(MAKS_24JAM, Math.ceil(Math.max(PLAFON_MIN, p.nilai) * NAIK ** hari));
}

/** Catatan penolakan baru: yang lolos dalam 24 jam terakhir itulah batasnya. */
export const catatTolak = (state, now) => ({ nilai: Math.max(PLAFON_MIN, terunggah24(state.log, now)), jam: 24, at: new Date(+now).toISOString(), sebab: "ditolak YouTube" });

/** Sisa slot sebelum rem unit. `percobaan` = satu-satunya slot ini untuk mengetes apakah jendelanya sudah bergeser. */
export function sisaSlot(state, { maksHari, now }) {
  const hari = maksHari - (state.todayCount ?? 0), pakai = terunggah24(state.log, now), batas = batas24(state, now), p = ditolak(state);
  if (hari <= 0) return { slot: 0, pakai, batas };
  if (batas > pakai) return { slot: Math.min(hari, batas - pakai), pakai, batas };
  const jam = p ? (+now - Date.parse(p.at)) / JAM : 0;
  return p && jam >= JEDA_JAM ? { slot: 1, pakai, batas, percobaan: true } : { slot: 0, pakai, batas };
}
