// Status video untuk mode `privat` di yt-maintenance.mjs.
//
// videos.update MENIMPA seluruh part `status`: field yang tak dikirim kembali ke bawaan
// YouTube. Penanda "bukan untuk anak" dan "berisi media sintetis" harus ikut dikirim lagi,
// kalau tidak hilang saat videonya dipublikkan ulang. Field yang cuma bisa dibaca
// (uploadStatus, madeForKids, …) tak boleh dikirim balik; publishAt dilepas, karena video
// yang disembunyikan tak boleh terbit sendiri.
const BISA_DITULIS = ["license", "embeddable", "publicStatsViewable", "selfDeclaredMadeForKids", "containsSyntheticMedia"];

export const statusPrivat = (status = {}) => ({
  ...Object.fromEntries(BISA_DITULIS.filter((k) => status[k] !== undefined).map((k) => [k, status[k]])),
  privacyStatus: "private",
});
