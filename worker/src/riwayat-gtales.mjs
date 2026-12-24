// Riwayat kode Guardian Tales dari Discord resminya (#news), ekspor lengkap dari pemilik situs 24 Des 2026. Jam UTC dari pesannya.
//
// Kodenya dulu hampir selalu dibagikan di siaran langsung dan cuma berlaku beberapa hari. Pengumumannya sering tak menulis tanggal
// akhirnya, jadi yang tanpa tanggal ditandai `mati`: artikel resmi "Are There Active Coupons?" di gdtsglobal.zendesk.com (diperbarui
// 28 Jan 2026) bilang tak ada kode aktif, dan sejak itu tak ada kode baru di #news.
// nemesis (10 Des 2025) masuk hitungan itu juga: hadiahnya tak pernah ditulis di sini.
// Tak dicatat karena kodenya cuma ada di Facebook dan Twitter: kode peta Rachel (Agu 2020), "satu kode sehari, total 5000 Gems" (Mei 2021),
// dan event I Saw The Sign (Jun 2021).
//
// [waktu UTC, ID pesan, berlaku sampai (UTC) atau null, [[kode, hadiah], …]]
const RIWAYAT = [
  ["2020-09-25T14:46:30Z", "759063286976872448", null, [["50summongift", "Stamina ×50"]]],
  ["2021-07-06T13:44:19Z", "861965790529323069", null, [["Colossus", "Awakenings Dungeon Box ×1"], ["Baywatcher", "Stamina ×50"], ["Submerged", "Gems ×300"]]],
  ["2021-07-29T16:41:55Z", "870345406658269205", null, [["Yuze", "Gems ×1000"]]],
  ["2021-07-30T20:33:41Z", "870766121316417576", null, [["Birthday", "Hero Crystals ×100"], ["Batqueen", "Stamina ×100"], ["Greatkatsby", "Lvl 70 Awk Box"], ["Privatenyan", "Blank Blueprints ×12"]]],
  ["2021-10-07T20:45:30Z", "895773857712046142", null, [["warlord", null], ["succubuzz", null], ["shenmountain", null], ["archenemy", null]]],
  ["2021-11-04T21:11:06Z", "905927159590313984", null, [["DRUIDK4NNA", null], ["PR1SONBR3AK", null], ["THISWASH4LLOWEEN", null], ["1NTERMISSION", null]]],
  ["2021-12-09T21:05:01Z", "918609206217682984", null, [["ALLWEWANT", null], ["FORXMAS", null], ["ARECOUPONS", null], ["HAPPYHOLIDAYS", null]]],
  ["2022-02-22T20:26:33Z", "945778613721112576", null, [["COLLABORATION", null], ["LINAINVERSE123", null], ["GOURRYFORFREE", null], ["SLAYERSNEXT", null]]],
  ["2022-03-08T20:54:21Z", "950859041222049852", null, [["EMERALDPALACE", null], ["DEMONSBLOOD", null], ["XELLOS", null], ["BINGO", null]]],
  ["2022-05-03T19:52:00Z", "971137070116511775", null, [["ITSGONNABEMAY", null], ["LOMEN", null], ["THANKSBOB", null], ["KARIMNEVERDIES", null]]],
  ["2022-07-26T20:01:02Z", "1001579924819284082", null, [["SHINYPRESENT", null], ["BIRTHDAYWISHES", null], ["MEMORYLANE", null], ["HEREISCAKE", null], ["HAPPYBIRTHDAY", null]]],
  ["2024-02-13T17:15:57Z", "1207012297847996506", null, [["BARLEYTEAFORBREAK", null]]],
  ["2024-02-15T11:44:45Z", "1207653725330604072", null, [["heavenholdmecha", null]]],
  ["2024-03-21T12:55:04Z", "1220354997527777300", "2024-03-27T19:00:00Z", [["STREAM0320", null]]],
  ["2024-03-23T12:20:35Z", "1221071095847850094", "2024-04-23T14:59:59Z", [["GT2024FEST", null]]],
  ["2024-05-21T15:11:51Z", "1242495080812511354", "2024-05-22T14:59:00Z", [["Itsinthecomments", null]]],
  ["2024-12-23T14:04:52Z", "1320754001767174285", "2024-12-31T14:59:00Z", [["specialxmastream", null]]],
  ["2025-07-22T10:01:19Z", "1397156549817798677", "2025-08-18T14:59:00Z", [["GT5forever", null]]],
  ["2025-11-28T10:18:44Z", "1443908966429229138", "2025-12-02T14:59:00Z", [["GTBF2025", "Summon Controllers ×10 · Selectable Summon Controllers ×10"]]],
  ["2025-12-10T10:35:33Z", "1448261852705456189", null, [["nemesis", null]]],
];

export const RIWAYAT_GTALES = RIWAYAT.map(([waktu, id, berlaku, kode]) => ({
  game: "gtales", platform: "mobile", server: "Guardian Tales Official #news",
  url: `https://discord.com/channels/685074259910852633/685130472224849932/${id}`,
  waktu, dariTeks: true, ...(berlaku ? { berlaku } : { mati: true }),
  teks: kode.map(([code]) => `Coupon Code: ${code}`).join("\n"),
  kode: kode.map(([code, reward]) => ({ code, ...(reward ? { reward } : {}) })),
}));
