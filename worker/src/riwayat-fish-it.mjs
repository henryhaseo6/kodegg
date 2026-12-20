// Riwayat kode Fish It! di Discord resminya, disalin pemilik situs 19 Des 2026 dari #game-updates,
// #announcements, dan #sub-announcements sejak Desember 2024. Jam lokal GMT+4 → UTC, ketelitian menit,
// tanpa tautan pesan. Semuanya sudah kedaluwarsa menurut situs sumber pada tanggal itu (DIVING dan
// SHARKSSS masih ditandai "cek dulu" di sana); gunanya tanggal rilis dan isi hadiah dari developernya.
// Kode yang masih aktif ditulis di pengumuman-manual.mjs, jangan didobel di sini.
// Kode wheel spin (THEWHEEL, WOWSPINS) dicabut developer 29 Agu 2025.
//
// [waktu UTC, "g" = #game-updates | "a" = #announcements | "s" = #sub-announcements, kode, hadiah verbatim]
const RIWAYAT = [
  ["2024-12-25T05:34:00Z", "g", "XMAS2024", "2 Coin Potions and 50 candy canes"],
  ["2025-01-03T14:13:00Z", "g", "LOBSTAH", "1 Mutation and 1 Luck potion"],
  ["2025-01-22T17:04:00Z", "g", "CONSOLE", "2 free Luck Potions"],
  ["2025-02-16T18:54:00Z", "g", "VALENTINE", "2 free Luck Potions"],
  ["2025-05-11T10:59:00Z", "g", "BIGUPD", "2 free Mutation I Potions"],
  ["2025-05-19T03:43:00Z", "g", "FISHING", "1 Luck Potion"],
  ["2025-05-30T13:17:00Z", "g", "TROPICAL", "a free Luck I Potion"],
  ["2025-07-02T12:53:00Z", "g", "HUNTING", "2 free Mutation I Potions"],
  ["2025-08-03T12:09:00Z", "g", "LOST", "x2 Luck Potions"],
  ["2025-08-10T19:32:00Z", "g", "MUTATE", "x1 Mutation Potion"],
  ["2025-08-17T18:09:00Z", "g", "INDO", "1 free Luck Potion"],
  ["2025-08-24T18:11:00Z", "g", "THEWHEEL", "1 free spin"],
  ["2025-08-24T18:11:00Z", "g", "100M", "free potions"],
  ["2025-08-25T13:59:00Z", "g", "WOWSPINS", "x2 free spins"],
  ["2025-08-31T12:59:00Z", "g", "SHARKSSS", "x2 Luck II Potions"],
  ["2025-09-07T21:04:00Z", "g", "ARMOR", "free luck potions"],
  ["2025-09-15T01:46:00Z", "g", "MEGA", "x2 Luck II Potions"],
  ["2025-09-29T07:20:00Z", "g", "TRAVEL", "free Luck Potions"],
  ["2025-10-07T23:45:00Z", "g", "SORRY", "an exclusive bait"],
  ["2025-10-13T01:29:00Z", "a", "BLAMETALON", "a bunch of luck potions"],
  ["2025-10-27T01:06:00Z", "g", "CRYSTALS", "a bunch of free luck potions"],
  ["2025-11-12T12:20:00Z", "g", "PURPLEMOON", "an exclusive bait"],
  ["2025-11-24T01:55:00Z", "a", "LUCKYTOTEM", "1 free Luck Totem"],
  ["2025-11-25T07:46:00Z", "g", "COUNTTRANSCENDEDSTONES", "automatically update your Element Rod quest progress"],
  ["2025-12-15T08:40:00Z", "g", "SORRYQUEST", "a free Luck Totem"],
  // CELEBRATE & GIFTGIVING: 16–28 Des 2025 terlewat di tempelan, dilengkapi dari ekspor channel 20 Des 2026.
  ["2025-12-21T05:40:00Z", "g", "CELEBRATE", "x1 Rare Present"],
  ["2025-12-23T05:00:00Z", "s", "2BILLION", null],
  ["2025-12-23T05:42:00Z", "a", "FREEPRESENTS", null],
  ["2025-12-25T14:15:00Z", "g", "GIFTGIVING", "1 Epic Present"],
  ["2025-12-31T17:51:00Z", "a", "HAPPY2026", "a free luck totem"],
  ["2025-12-31T18:17:00Z", "a", "GO2026", "a new rod skin"],
  ["2026-01-04T00:09:00Z", "g", "3BILLION", "x2 Luck II Potions"],
  ["2026-01-19T09:46:00Z", "g", "SCALEREFUND", "x1 Leviathan Scale"],
  ["2026-01-19T09:46:00Z", "g", "DIVING", "x2 Luck II Potions"],
  ["2026-01-25T02:58:00Z", "g", "PIRATEMAJA", "2 free Luck Potions"],
  ["2026-01-25T05:13:00Z", "g", "SCALE2", "a free Leviathan Scale"],
  ["2026-02-02T15:26:00Z", "g", "LEVDEN", "a free Leviathan Scale"],
  ["2026-02-03T19:38:00Z", "g", "THEDEN", null],
  ["2026-02-03T19:38:00Z", "g", "FREECRYSTAL", "x2 free Cave Crystals"],
  ["2026-02-16T16:58:00Z", "a", "NEWYEARLANTERN", "a free Lantern skins"],
  ["2026-02-19T02:07:00Z", "a", "CRESCENT", "a limited time bait skin"],
  ["2026-04-05T01:04:00Z", "g", "EASTER2026", "free potions"],
  ["2026-05-14T22:53:00Z", "a", "500K_GOAL_FXCB", "Halo Reward"],
  ["2026-05-17T04:21:00Z", "a", "1M_GOAL", "community rod"],
  ["2026-05-31T04:30:00Z", "g", "YEEHAW", "the new Cowboy Hat Halo"],
  ["2026-07-05T01:39:00Z", "g", "MUTATION2", "2 new Mutation II potions"],
  ["2026-07-05T06:10:00Z", "g", "POTIONSSS", "x2 Mutation II Potions"],
  ["2026-07-12T01:04:00Z", "g", "CONTRA", "x2 Mutation II Potions"],
];
const KANAL = { g: "📢┃game-updates", a: "🔥┃announcements", s: "📝┃sub-announcements" };

export const RIWAYAT_FISH_IT = RIWAYAT.map(([waktu, kanal, code, reward]) => ({
  game: "fish-it", platform: "roblox", waktu, server: `Fish It! #${KANAL[kanal]}`, url: null, mati: true,
  teks: `Use code: ${code}${reward ? ` for ${reward}` : ""}`, dariTeks: true, kode: [{ code, ...(reward ? { reward } : {}) }],
}));
