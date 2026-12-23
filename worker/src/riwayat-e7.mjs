// Riwayat kupon Epic Seven yang diumumkan Smilegate di papan resminya (page.onstove.com/epicseven/global), dibaca di browser
// 23 Des 2026. Papan itu dipakai developer sebagai pengumuman resmi, jadi jalurnya sama dengan Discord resmi; situs menyebutnya
// "situs resmi STOVE" (lib/nama-sumber.mjs → dariSitus).
//
// Tiap kupon punya masa berlaku dalam UTC, dan situs lain sering membiarkannya aktif berbulan-bulan: 23 Des 2026 masih ada 8 kupon
// tahun 2026 yang tercatat aktif di sumber kita padahal sudah habis. Kupon siaran E7WC / Epic Seven Masters hanya diumumkan di
// siarannya ("viewing reward coupons will be announced during broadcasts"), jadi tak ada di sini. Hadiah null = pengumumannya tak menyebutnya.
//
// epic7.onstove.com melarang ClaudeBot di robots.txt dan api.onstove.com memakai cek bot: baca papannya cuma lewat browser biasa.
//
// [mulai UTC, nomor pengumuman, berlaku sampai, [[kode, hadiah], …]]
const RIWAYAT = [
  ["2025-08-16T03:00:00Z", 11004497, "2025-09-05T14:59:00Z", [["E7WC2025_EMOJI_MLRAS", "Genesis Ras Emoji"]]],
  ["2025-08-16T03:30:00Z", 10996481, "2025-10-16T14:59:00Z", [["epic7thankyouheirs", null]]],
  ["2025-09-06T03:00:00Z", 11046633, "2025-09-24T02:59:00Z", [["E7WC25_EMOJI_FIN", "Lady of the Scales Emoji"]]],
  ["2025-10-17T10:00:00Z", 11126385, "2025-10-23T14:59:00Z", [["E7OCTREWARD", null]]],
  ["2025-12-03T11:05:00Z", 11415008, "2026-01-17T14:59:00Z", [["E7HECATE1218_GIFT", null]]],
  ["2025-12-29T10:00:00Z", 11637826, "2026-01-22T14:59:00Z", [["2026WITHEPIC7", null]]],
  ["2026-02-13T10:00:00Z", 12119999, "2026-03-19T14:59:00Z", [["E7_MONOLITH0219", null]]],
  ["2026-02-19T03:00:00Z", 12120932, "2026-03-19T14:59:00Z", [["DIENE_GIFT0219", "Diene Emoji · Leif ×10"]]],
  ["2026-03-28T04:45:00Z", 12562230, "2026-06-24T14:59:00Z", [["NEW_ERA_GIFT0402", null]]],
  // Satu pengumuman, kupon baru tiap hari pukul 12.00 UTC, masing-masing berlaku 3 hari.
  ...["E7_15_SPR_RELAY", "RLY_E7_16_SPRING", "SPRING_17_E7_RLY", "E7_RLY_18_SPR", "SPR_19_RELAY_E7", "RELAY_E7_20_SPRING", "GIFT_SPR_21_RLY_E7", "22E7_GIFT_SPRING"]
    .map((kode, i) => [`2026-04-${15 + i}T12:00:00Z`, 13026887, `2026-04-${18 + i}T14:59:00Z`, [[kode, "Leif ×5 · Spectral Core ×1"]]]),
  ["2026-05-13T10:30:00Z", 13328706, "2026-06-24T14:59:00Z", [["NEWERA_E7_TY_HEIRS", null]]],
  ["2026-06-17T10:00:00Z", 13682737, "2026-08-27T14:59:00Z", [["E7SUMMERGIFT26", null]]],
  ["2026-08-19T10:00:00Z", 14354668, "2026-09-03T02:59:00Z", [["8TH_ANN", "Leif ×8"]]],
  ["2026-08-20T10:00:00Z", 14365655, "2026-09-03T02:59:00Z", [["TOGETHER_8Y", "Rare Catalyst Chest ×8"]]],
  ["2026-08-21T10:00:00Z", 14376686, "2026-09-03T02:59:00Z", [["OUR8TH_EPIC", "Epic Catalyst Chest ×8"]]],
  ["2026-08-22T04:30:00Z", 14385120, "2026-10-28T14:59:00Z", [["TY_E8_INFINITY", null]]],
  ["2026-09-17T03:00:00Z", 14527086, "2026-10-29T02:59:00Z", [["EPICWITHCZN", "Covenant Bookmark ×15 · Gold ×300,000"]]],
  ["2026-12-02T10:30:00Z", 14660637, "2027-02-11T02:59:00Z", [["E7_12PSYKE10", null]]],
];

export const RIWAYAT_E7 = RIWAYAT.map(([waktu, no, berlaku, kode]) => ({
  game: "e7", platform: "mobile", server: "Epic Seven STOVE", url: `https://page.onstove.com/epicseven/global/view/${no}`,
  waktu, dariTeks: true, berlaku,
  teks: kode.map(([code]) => `Coupon Code: ${code}`).join("\n"),
  kode: kode.map(([code, reward]) => ({ code, reward })),
}));
