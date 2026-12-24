// Riwayat kode Sword x Staff dari server Discord resminya (#gift-code dan #announcements), ekspor lengkap dari pemilik situs
// 24 Des 2026. Jam UTC dari pesannya.
//
// Kode mingguan: hampir tiap Selasa, "Valid Period: Until <tanggal>, 00:00 (UTC-5)" = 05.00 UTC. Yang tanpa masa berlaku (kode
// rilis 19 Mei, dua kode terima kasih, SXSTENSURA, dan kode PC) tetap dibiarkan tanpa akhir: pengumumannya memang tak menyebutnya.
// Hadiahnya hampir tak pernah ditulis. Chomusuke dari teks, SXSDCTHANKS = jumlah semua target 10.000 sampai 50.000 anggota (pengumuman
// 20 Mei 2026), SXSSEEYOUONPC dari gambar resmi di pesannya; swordxstaff.boltray.com/news/256
// memuat kode PC itu juga ("Gift Code for All Platforms"). SXSREDDIT tak ada di sini: pengumumannya cuma bilang kodenya di subreddit.
// Kode server SEA lain lagi dan tak berlaku di server ini, begitu pula sebaliknya.
//
// [waktu UTC, channel, ID pesan, berlaku sampai (UTC) atau null, [[kode, hadiah], …]]
const G = "1427172717718929458", A = "1427172679521407056";
const RIWAYAT = [
  // Masa closed beta.
  ["2025-10-31T09:10:00Z", G, "1433745032354988093", "2025-11-07T04:59:00Z", [["TrickorTreat", null]]],
  ["2025-11-13T03:04:00Z", G, "1438363985832312972", "2026-02-14T04:59:00Z", [["SXSCBT", null]]],
  ["2025-11-20T10:41:00Z", G, "1441015699169480724", "2026-02-21T04:59:00Z", [["Playwithjoy", null]]],
  ["2025-11-27T02:25:00Z", G, "1443427442852233236", "2025-12-05T04:59:00Z", [["Thanksgiving!", null]]],
  ["2025-12-04T06:50:00Z", G, "1446030974285779006", "2025-12-12T04:59:00Z", [["GoodDec12", null]]],
  ["2025-12-11T06:17:00Z", G, "1448559407721087151", "2025-12-19T04:59:00Z", [["LuckyAdventure", null]]],
  ["2025-12-18T07:13:00Z", G, "1451109999529955491", "2025-12-26T04:59:00Z", [["WinterBlessYou", null]]],
  ["2025-12-25T02:46:00Z", G, "1453579524561436763", "2026-01-02T04:59:00Z", [["MerryChristmas", null]]],
  // Rilis resmi 19 Mei 2026.
  ["2026-05-19T18:07:00Z", G, "1506357643403591771", null, ["SS000", "SS888", "ZJ888", "ZJ999", "SS999", "ZJ777", "SS777"].map((k) => [k, null])],
  ["2026-05-26T07:16:00Z", A, "1508730618962378812", null, [["SXSFBTHANKS", null]]],
  ["2026-05-27T03:14:00Z", A, "1509032008129577001", null, [["SXSDCTHANKS", "Dawnium ×180 · Destiny Fruit ×3 · Rare Auroral Badge ×40"]]],
  ["2026-06-12T09:25:00Z", G, "1514923541294743624", "2026-07-01T04:59:00Z", [["Chomusuke", "Chomusuke Shard ×30"]]],
  ["2026-06-30T08:34:00Z", G, "1521433807398375476", "2026-07-08T05:00:00Z", [["7U9S2K5G", null]]],
  ["2026-07-07T07:27:00Z", G, "1523953585359163463", "2026-07-14T05:00:00Z", [["D38N7P2X", null]]],
  ["2026-07-14T11:11:00Z", G, "1526546713932857394", "2026-07-21T05:00:00Z", [["5MZ41Q9C", null]]],
  ["2026-07-21T11:43:00Z", G, "1529091556257038417", "2026-07-28T05:00:00Z", [["R62V8F0J", null]]],
  ["2026-07-28T10:57:00Z", G, "1531616462286880878", "2026-08-04T05:00:00Z", [["9B1L3T7H", null]]],
  ["2026-08-04T11:42:00Z", G, "1534164505443958795", "2026-08-11T05:00:00Z", [["G25W0D4S", null]]],
  ["2026-08-12T12:57:00Z", G, "1537082623766302811", "2026-08-18T05:00:00Z", [["X8C3J61N", null]]],
  ["2026-08-18T13:51:00Z", G, "1539270426562134037", "2026-08-25T05:00:00Z", [["4P7Y2R9M", null]]],
  ["2026-08-25T14:15:00Z", G, "1541813238453506141", "2026-09-01T05:00:00Z", [["Summer", null]]],
  ["2026-09-01T11:26:00Z", G, "1544307375341834392", "2026-09-08T05:00:00Z", [["VEGGIE", null]]],
  ["2026-09-08T15:10:00Z", G, "1546900458956656783", "2026-09-15T05:00:00Z", [["CRYSTAL", null]]],
  ["2026-09-15T11:55:00Z", G, "1549388293722873938", "2026-09-22T05:00:00Z", [["AETHYRIS", null]]],
  ["2026-09-22T14:20:00Z", G, "1551961304221229086", "2026-09-29T05:00:00Z", [["SYLVIA", null]]],
  ["2026-09-29T10:45:00Z", G, "1554443936532267039", "2026-10-06T05:00:00Z", [["VIGARD", null]]],
  ["2026-10-06T09:51:00Z", G, "1556967182317912079", "2026-10-13T05:00:00Z", [["ISLA", null]]],
  ["2026-10-13T12:33:00Z", G, "1559544670017687613", "2026-10-20T05:00:00Z", [["HOTPOT", null]]],
  ["2026-10-20T11:57:00Z", G, "1562072166411931648", "2026-10-27T05:00:00Z", [["KONJAC", null]]],
  ["2026-10-27T12:19:00Z", G, "1564614641798090813", "2026-11-03T05:00:00Z", [["HALLOWEEN", null]]],
  ["2026-11-03T11:15:00Z", G, "1567135058379284502", "2026-11-10T05:00:00Z", [["CARNIVAL", null]]],
  ["2026-11-10T10:51:00Z", G, "1569665874460282890", "2026-11-17T05:00:00Z", [["MUMPKIN", null]]],
  ["2026-11-17T13:52:00Z", G, "1572248168094244874", "2026-11-24T05:00:00Z", [["SUNSPIRE", null]]],
  ["2026-11-24T11:34:00Z", G, "1574750112482205856", "2026-12-01T05:00:00Z", [["ASTRID", null]]],
  ["2026-12-01T10:26:52Z", G, "1577269749593669672", null, [["SXSTENSURA", null]]],
  ["2026-12-08T11:46:44Z", G, "1579826563283816481", "2026-12-15T05:00:00Z", [["FREYA", null]]],
  ["2026-12-15T11:55:27Z", G, "1582365471863345272", "2026-12-22T05:00:00Z", [["GERALD", null]]],
  ["2026-12-20T17:17:00Z", A, "1584258335346000025", null, [["SXSSEEYOUONPC", "Rare Auroral Badge ×20 · Epic Auroral Badge ×10 · Dawnium ×90"]]],
  ["2026-12-22T13:36:00Z", G, "1584927679365390487", "2026-12-29T05:00:00Z", [["OPHELIA", null]]],
];

export const RIWAYAT_SXS = RIWAYAT.map(([waktu, kanal, id, berlaku, kode]) => ({
  game: "sxs", platform: "mobile", server: kanal === G ? "Sword x Staff #🎁 | gift-code" : "Sword x Staff #🔔 | announcements",
  url: `https://discord.com/channels/1410146553573802088/${kanal}/${id}`,
  waktu, dariTeks: true, ...(berlaku ? { berlaku } : {}),
  teks: kode.map(([code]) => `Gift Code: ${code}`).join("\n"),
  kode: kode.map(([code, reward]) => ({ code, ...(reward ? { reward } : {}) })),
}));
