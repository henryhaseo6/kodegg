// Pengumuman RESMI yang dimasukkan MANUAL (17 Des 2026).
//
// Untuk pengumuman developer yang tak bisa sampai lewat Follow Discord:
// server yang channel kodenya bukan channel pengumuman (mis. Anime Pixel
// Legends: semua channel berlambang #), atau pengumuman yang terbit SEBELUM
// Follow tersambung (Follow tak pernah membawa pengumuman lama).
//
// Tiap entri = satu pengumuman, ditulis PERSIS seperti di Discord (teks
// disalin verbatim dari screenshot/tautan yang dikirim pemilik situs). Kodenya
// dibaca oleh pembaca yang sama dengan feed (discord-kode.mjs), lalu
// diperlakukan sama: badge DISCORD RESMI, hadiah resmi, aktif ≤30 hari,
// menghormati "Valid Until" dan "Old codes are expired".
//
//   game      ID game KodeGG (worker/data: roblox-codes.json / games.mjs)
//   platform  "roblox" | "mobile"
//   waktu     waktu terbit pengumuman (UTC, ISO)
//   server    "<nama server> #<channel>" seperti di Discord
//   url       tautan pesan (klik kanan → Copy Message Link) bila ada — ID pesan
//             di ujung tautan menyimpan waktu terbitnya: (id >> 22) + 1420070400000 ms;
//             kosong → tautan undangan server resmi dari discord-sumber.mjs
//   teks      isi pengumuman, verbatim (emoji dibuang; stempel waktu Discord
//             ditulis mentah <t:UNIX:f> — yang tampil di layar sudah dikonversi
//             ke zona waktu pembaca)
//   kode      kode yang ditulis tangan ({ code, game?, reward? }): kode yang cuma
//             ada di GAMBAR resmi (terbaca jelas, cocok dengan bacaan OCR), atau
//             kode dari teks yang pembaca otomatis belum kenali formatnya
//             (dariTeks: true). Hadiah verbatim dari pengumumannya.
//   berlaku   (opsional) akhir masa berlaku ISO bila teksnya tak terbaca pembaca
//             tanggal (mis. Thai "หมดเขต 20 ธ.ค. 2 ทุ่มครึ่ง" = 20 Des 20:30 UTC+7)
//   permanen  (opsional, per kode) tak punya tanggal berakhir, walau bot terlanjur menempelkan tanggal
//             kode lain di pengumuman yang sama → tanggal dari bot itu dibuang
//   segeraMati (opsional) kuota kecil tanpa angka di teks (= tingkat 1); kuota
//             berangka dibaca otomatis (tingkatKuota, discord-kode.mjs)
//   cek       (opsional, per kode) kemungkinan besar sudah habis menurut sumber resmi lain →
//             CEK DULU, tetap tampil sampai masa berlakunya lewat
//   batas     (opsional, per kode) kuota kode itu: jumlahnya, true = "terbatas" tanpa angka,
//             null = tanpa batas walau kode lain di pengumuman yang sama berkuota
//   kode[].namaLama (opsional) kode baru yang namanya sama dengan kode lama di arsip (dicek manusia): arsip lamanya tak menutupinya.
//   masihAktif (opsional) kapan kodenya terakhir TERLIHAT masih tercantum di daftar kode aktif
//             resmi (channel yang adminnya menghapus kode mati), atau dicek manual di browser →
//             selama 14 hari badge CEK DULU dari situs lain tak dipakai
//   mati      (opsional) DIKETAHUI sudah mati walau tanpa tanggal (kupon "first
//             5,000 only" berbulan-bulan lalu) → langsung ke arsip
//   matikanSumber (opsional) developer mematikan SEMUA kode gamenya saat itu (game ditutup /
//             direset): kode lebih tua yang masih dicatat aktif RoCodes/Den ikut diarsipkan
import { kodeDariPengumuman, tanggalBerlaku, tingkatKuota, infoKuota } from "./discord-kode.mjs";
import { SERVER_RESMI } from "./discord-sumber.mjs";
import { RIWAYAT_ACX } from "./riwayat-acx.mjs";
import { RIWAYAT_AOTR } from "./riwayat-aotr.mjs";
import { RIWAYAT_FISH_IT } from "./riwayat-fish-it.mjs";
import { RIWAYAT_NTE } from "./riwayat-nte.mjs";
import { RIWAYAT_SHINOBI } from "./riwayat-shinobi.mjs";
import { RIWAYAT_TLON } from "./riwayat-tlon.mjs";
import { RIWAYAT_WOS } from "./riwayat-wos.mjs";
import { RIWAYAT_KINGSHOT } from "./riwayat-kingshot.mjs";
import { RIWAYAT_WUWA } from "./riwayat-wuwa.mjs";
import { RIWAYAT_E7 } from "./riwayat-e7.mjs";
import { RIWAYAT_SXS } from "./riwayat-sxs.mjs";
import { RIWAYAT_GTALES } from "./riwayat-gtales.mjs";
import { RIWAYAT_NIKKE } from "./riwayat-nikke.mjs";
import { RIWAYAT_TRENCH } from "./riwayat-trench.mjs";
import { RIWAYAT_VOLI } from "./riwayat-volleyball.mjs";
import { RIWAYAT_ULTRAW } from "./riwayat-ultraw.mjs";
import { RIWAYAT_RIVALS } from "./riwayat-rivals.mjs";
import { RIWAYAT_DRIVING_EMPIRE } from "./riwayat-driving-empire.mjs";
import { RIWAYAT_FISCH, VONIS_WIKI_FISCH } from "./riwayat-fisch.mjs";
import { RIWAYAT_MIGHTY } from "./riwayat-mighty.mjs";

const AKHIRAN_DESKRIPSI = "(deskripsi game di Roblox)";
export const PENGUMUMAN_MANUAL = [
  // Shinobi Origins — #codes 23 Des 2026. Pembaca otomatis mengambil dua kode lainnya, tapi melewatkan 80KDC di baris pertama.
  { game: "shinobi-origins", platform: "roblox", waktu: "2026-12-23T21:20:05Z", server: "Shinobi Origins #codes", url: "https://discord.com/channels/1572328438461890660/1572445218983383040/1585406671839170712", dariTeks: true,
    teks: "80KDC\n500KVISITS\n60KLIKES - Reset status and skill tree\n\n1 Day only.", kode: [{ code: "80KDC", endsAt: "2026-12-24T21:20:05Z" }] },
  // #codes 28 Des 2026: "2 DAYS TO CLAIM" tak terbaca otomatis, jadi kodenya tayang tanpa tanggal berakhir. Jamnya sama persis dengan pesannya supaya entri ini yang dipakai.
  { game: "shinobi-origins", platform: "roblox", waktu: "2026-12-28T23:10:25.143Z", server: "Shinobi Origins #codes", url: "https://discord.com/channels/1572328438461890660/1572445218983383040/1587246373873520652", dariTeks: true,
    teks: "WE REACHED 20M VISITS! THANK YOU GUYS ❤️\n\n20MVISITS\n\n3 HOUR 2X DROP:\n\n2 DAYS TO CLAIM.\n\nNext Meta: 30MVISITS / 1MFAVORITES / 90KLIKES", kode: [{ code: "20MVISITS", reward: "3 HOUR 2X DROP", endsAt: "2026-12-30T23:10:25.143Z" }] },
  // #codes 31 Des 2026 dan #announcements 1 Jan 2027: "2 days to claim" dan "2 DAYS ONLY!" tak terbaca otomatis. Dihitung 48 jam dari jam pesannya; developer tak menulis jam akhirnya.
  { game: "shinobi-origins", platform: "roblox", waktu: "2026-12-31T22:00:21.237Z", server: "Shinobi Origins #codes", url: "https://discord.com/channels/1572328438461890660/1572445218983383040/1588315905010438176", dariTeks: true,
    teks: "90KLIKES - 70 spins\n\n2 days to claim.", kode: [{ code: "90KLIKES", reward: "70 spins", endsAt: "2027-01-02T22:00:21.237Z" }] },
  { game: "shinobi-origins", platform: "roblox", waktu: "2027-01-01T03:00:07.399Z", server: "Shinobi Origins #announcements", url: "https://discord.com/channels/1572328438461890660/1572407869205385388/1588391344441786493", dariTeks: true,
    teks: "REDEEM CODE: HAPPYNEWYEAR\n\nYOUR REWARDS:\n- +100 Spins\n- +1 Hour of 2x Luck\n- +1 Hour of 2x Drops\n- Kuromu Chakra x3\n- Stat Reset x1\n- Skill Tree Reset x1\n- 2x Mastery for 30 Minutes\n\n2 DAYS ONLY!",
    kode: [{ code: "HAPPYNEWYEAR", reward: "100 Spins · 1 Hour of 2x Luck · 1 Hour of 2x Drops · Kuromu Chakra x3 · Stat Reset x1 · Skill Tree Reset x1 · 2x Mastery for 30 Minutes", endsAt: "2027-01-03T03:00:07.399Z" }] },
  // Adopt Me! — #announcements, semua kode yang pernah diumumkan di sana (ekspor pemilik situs 20 Des 2026).
  // Batas waktunya ditulis "8PDT/11EDT/16BST" = 15:00 UTC. PROUDFROG: "until the Summer Event starts".
  { game: "adoptme", platform: "roblox", waktu: "2024-05-24T15:00:42Z", server: "Adopt Me! #announcements", url: "https://discord.com/channels/602275027802652673/602277125105385475/1243579437539393636", dariTeks: true,
    teks: "GARDEN EGG UPDATE! Use code: 2xGARDEN for 4hrs of 2x Bucks & Aging in Adopt Me! Until 8PDT/11EDT/16BST Mon 27th May", kode: [{ code: "2xGARDEN", reward: "4hrs of 2x Bucks & Aging", endsAt: "2024-05-27T15:00:00Z" }] },
  { game: "adoptme", platform: "roblox", waktu: "2024-05-31T15:19:38Z", server: "Adopt Me! #announcements", url: "https://discord.com/channels/602275027802652673/602277125105385475/1246120915826380830", dariTeks: true,
    teks: "Use code: 2xROSS for 4hrs of 2x Bucks & Aging in Adopt Me! until 8PDT/11EDT/16BST Mon 3rd June", kode: [{ code: "2xROSS", reward: "4hrs of 2x Bucks & Aging", endsAt: "2024-06-03T15:00:00Z" }] },
  { game: "adoptme", platform: "roblox", waktu: "2026-06-06T16:22:39Z", server: "Adopt Me! #announcements", url: "https://discord.com/channels/602275027802652673/602277125105385475/1512854245018435724", mati: true, dariTeks: true,
    teks: "Use code \"PROUDFROG\" at the Code Redemption Kiosk to receive an exclusive sticker! Code redemption remains open until the Summer Event starts!", kode: [{ code: "PROUDFROG", reward: "Pride Frog Sticker" }] },
  // Anime Pixel Legends — #codes (channel biasa, tak bisa di-Follow).
  // Screenshot pemilik situs 17 Des 2026 (waktu lokal GMT+4).
  // Screenshot panjang #announcements & #update-log dari pemilik situs 18 Des 2026: kode lama yang
  // kemudian dinyatakan mati ("All older codes are gone" 2 Des, "Old codes are expired" 6 Des).
  { game: "anime-pixel-legends", platform: "roblox", waktu: "2026-11-15T01:59:00Z", server: "Anime Pixel Legends #📢・announcements", url: null,
    teks: "LAUNCH CODES (no expiry)\n• `RELEASE` — 5,000 gems + 30 crest tokens + 50 ore\n• `THANK YOU` — 5,000 gems\n• `PIXELLEGENDS` — 5,000 gems", dariTeks: true,
    kode: [{ code: "RELEASE", reward: "5,000 gems + 30 crest tokens + 50 ore" }, { code: "THANK YOU", reward: "5,000 gems" }, { code: "PIXELLEGENDS", reward: "5,000 gems" }] },
  { game: "anime-pixel-legends", platform: "roblox", waktu: "2026-11-21T20:44:00Z", server: "Anime Pixel Legends #📝・update-log", url: null,
    teks: "Restarting servers in 10 minutes @everyone new content and banners coming thank you everyone for the support in making the game better. New code: THANKYOU1" },
  { game: "anime-pixel-legends", platform: "roblox", waktu: "2026-12-02T02:42:00Z", server: "Anime Pixel Legends #📝・update-log", url: null,
    teks: "UPDATE 3.2\nNEW CODES\n• JUSTICEFORCRYUX! - 100,000 gems, 10,000 ore, 300 crest rolls\n• THANKYOUCCU! - 150,000 gems, 15,000 ore, 400 crest rolls\n• All older codes are gone" },
  { game: "anime-pixel-legends", platform: "roblox", waktu: "2026-12-06T08:40:00Z", server: "Anime Pixel Legends #🎁・codes", url: null, teks: "Old codes are expired @everyone" },
  { game: "anime-pixel-legends", platform: "roblox", waktu: "2026-12-16T00:01:13Z", server: "Anime Pixel Legends #🎁・codes", url: "https://discord.com/channels/1571332677007704127/1571333509480587365/1582548115989209261", teks: "CONTRACTQUEEN - 50K gems, 500 crest tokens. LEVEL REQ: 25" },
  { game: "anime-pixel-legends", platform: "roblox", waktu: "2026-12-19T16:02:00Z", server: "Anime Pixel Legends #🎁・codes", url: null, teks: "PIXELMAS - 50K gems, 15,000 ORE, 500 crest tokens. LEVEL REQ: 25" },
  // MERRYCHRISTMAS diumumkan tiga kali pada 25 Des. Syarat levelnya cuma ada di #codes ("LEVEL REQ: 25"), sedangkan #update-log yang terbit
  // paling akhir (14.23.26 UTC) tidak menulisnya. Isi entri ini dari #codes (14.07 UTC); waktunya sedetik sesudah #update-log supaya ia yang dipakai.
  { game: "anime-pixel-legends", platform: "roblox", waktu: "2026-12-25T14:23:27Z", server: "Anime Pixel Legends #🎁・codes", url: "https://discord.com/channels/1571332677007704127/1571333509480587365/1586022515539579032", dariTeks: true,
    teks: "MERRYCHRISTMAS - 250K gems, 25,000 ORE, 2,500 crest tokens. LEVEL REQ: 25", kode: [{ code: "MERRYCHRISTMAS", reward: "250K gems, 25,000 ORE, 2,500 crest tokens. LEVEL REQ: 25" }] },
  // Toilet Tower Defense — #update-logs dan #announcements (ekspor pemilik situs 24 Des 2026). Kode 2023 semuanya dicabut 31 Agu 2023,
  // bersamaan dengan trading ("Sadly, with trading, we have to remove codes"). MondayLuck "only works today" (30 Nov, tanggal New York).
  // ChristmasEve diumumkan di bawah "for today AND christmas day", tapi developernya tak menulis kodenya mati kapan → tanpa tanggal.
  // Sengaja tidak dicatat: "New code: Rimzula. Use to feel sadness" (#announcements, 7 Des), ditulis anggota tim, tanpa hadiah.
  ...[
    ["1132899763902218250", "2023-07-24T04:59:00Z", "You can type in chat '/redeem SummonFix' to get 1 Luck Boost and 100 Coins!", { code: "SummonFix", reward: "1 Luck Boost and 100 Coins", endsAt: "2023-08-31T17:00:00Z" }],
    ["1134173617828151386", "2023-07-27T17:21:00Z", "Redeem the new code by typing '/redeem CoolScientist'", { code: "CoolScientist", endsAt: "2023-08-31T17:00:00Z" }],
    ["1135966710806106174", "2023-08-01T16:06:00Z", 'Type "/redeem YayMech" to get 2 free summons of coins!', { code: "YayMech", reward: "2 free summons of Coins", endsAt: "2023-08-31T17:00:00Z" }],
    ["1137053859114655865", "2023-08-04T16:06:00Z", 'Use code "AutoSkip" to get 200 free coins!', { code: "AutoSkip", reward: "200 Coins", endsAt: "2023-08-31T17:00:00Z" }],
    ["1138144217688985792", "2023-08-07T16:18:00Z", "Use new code 'CameraHeli' for 200 Coins!", { code: "CameraHeli", reward: "200 Coins", endsAt: "2023-08-31T17:00:00Z" }],
    ["1139227529480253460", "2023-08-10T16:03:00Z", "Use the new code 'NewGifts' for 200 free coins!", { code: "NewGifts", reward: "200 Coins", endsAt: "2023-08-31T17:00:00Z" }],
    ["1141038701401624646", "2023-08-15T16:00:00Z", 'Use code "PlzMythic" in the code menu (at bottom of Shop) to recieve 300 Coins!', { code: "PlzMythic", reward: "300 Coins", endsAt: "2023-08-31T17:00:00Z" }],
    ["1142504238774239293", "2023-08-19T17:03:00Z", 'Use code "Parasites" at the bottom of the shop menu for 200 coins!', { code: "Parasites", reward: "200 Coins", endsAt: "2023-08-31T17:00:00Z" }],
    ["1144678260135956520", "2023-08-25T17:02:00Z", 'Use code "SpeakerUpgrade" for 200 free coins!', { code: "SpeakerUpgrade", reward: "200 Coins", endsAt: "2023-08-31T17:00:00Z" }],
    ["1568325404836626443", "2026-11-06T18:05:00Z", "Codes are back after being gone for about 3 years!\nUse code REBALANCE for a free 2x Luck boost.", { code: "REBALANCE", reward: "2x Luck Boost" }],
    ["1576895890440847521", "2026-11-30T09:41:00Z", "For a luck boost - here is a code: MondayLuck (it also only works today!)", { code: "MondayLuck", reward: "Luck Boost", endsAt: "2026-12-01T05:00:00Z" }],
    ["1578842788823441530", "2026-12-05T18:37:00Z", "### NEW CODE\n* `ChristmasXP` — 2x Level XP Boost", { code: "ChristmasXP", reward: "2x Level XP Boost" }],
    ["1583908103764574399", "2026-12-19T18:05:19Z", 'EPISODE 83 UPDATE @everyone\nNew Code\nRedeem code "TVMenAura" for a 2x luck boost!', { code: "TVMenAura", reward: "2x Luck Boost" }],
    ["1585611896659124237", "2026-12-24T10:55:35Z", "merry christmas!! @everyone\nfor today AND christmas day:\n2X COINS!!\n5X CAMERA TOKEN CHANCE!!\nNEW CODE: ChristmasEve\nuse for a 2x luck AND 2x coin boost!", { code: "ChristmasEve", reward: "2x Luck Boost, 2x Coin Boost" }, "announcements"],
  ].map(([id, waktu, teks, kode, kanal = "update-logs"]) => ({
    game: "toilet-tower-defense", platform: "roblox", waktu, server: `Toilet Tower Defense #〔${kanal === "update-logs" ? "🔔" : "🎉"}〕${kanal}`, dariTeks: true, teks, kode: [kode],
    url: `https://discord.com/channels/1130182472924147854/${kanal === "update-logs" ? "1130183204666626128" : "1130183265513394176"}/${id}`,
  })),
  // Murderers VS Sheriffs — #game-news (copasan pemilik situs 19 Des 2026, tanpa tautan pesan). Ketiganya sudah
  // kedaluwarsa di situs sumber; gunanya tanggal pengumumannya.
  ...[["2026-04-01T17:58:00Z", "EGGHUNT", "Code: EGGHUNT for free coins!"], ["2026-05-02T16:13:00Z", "MAYFIFTH", "Code: MAYFIFTH for free coins"], ["2026-06-14T20:18:00Z", "1BVISITS", 'Use the code "1BVISITS" for a free knife. Thanks for playing and supporting our game']]
    .map(([waktu, code, teks]) => ({ game: "murderers-vs-sheriffs", platform: "roblox", waktu, server: "Murderers vs Sheriffs #📢｜game-news", url: null, mati: true, teks, dariTeks: true, kode: [{ code }] })),
  // Volleyball Legends — #codes (channel biasa, tak bisa di-Follow; yang di-Follow cuma announcements).
  // Copasan & screenshot pemilik situs 19 Des 2026, dilihat masih aktif di browser hari itu.
  { game: "volleyballlegends", platform: "roblox", waktu: "2026-12-19T16:41:00Z", server: "Volleyball Legends #「⚡」codes", url: null, masihAktif: "2026-12-19T17:28:00Z", teks: "NEW CODES\nUPDATE_101 = 5 Lucky Style Spins\nMERRY_CHRISTMAS = 5 Lucky Style Spins\nLEAD_FEET_IS_BACK = 5 Lucky Ability Spins" },
  // Kode 10 menit, 25 Des: #codes 16.42.52 UTC menulis hadiahnya ("= 2 Lucky Style Spins (EXPIRES IN 10 MINUTES)"), #sub-announcements
  // 16.43.08 UTC cuma stempel berakhirnya (1798217670 = 16.54.30 UTC). Bot mengambil yang kedua tanpa hadiah dan tanpa batas waktu, jadi
  // kodenya tampil aktif sesudah habis. Entri ini satu detik sesudahnya supaya yang dipakai yang lengkap.
  { game: "volleyballlegends", platform: "roblox", waktu: "2026-12-25T16:43:09Z", server: "Volleyball Legends #sub-announcements", url: "https://discord.com/channels/1328110081136398427/1358889836098093180/1586061747822002299", dariTeks: true,
    teks: "FINE!\n\nUSE CODE\nYOU_ALREADY_GOT_25_LUCKY_SPINS\n\n\nEXPIRES in <t:1798217670:R>", kode: [{ code: "YOU_ALREADY_GOT_25_LUCKY_SPINS", reward: "2 Lucky Style Spins", endsAt: "2026-12-25T16:54:30Z" }] },
  // Kode terakhir 25 Des: #sub-announcements 19.19 UTC menulis "5 FREE Lucky Style Spins", daftar #codes 19.31 dan 19.46 UTC menulis hadiah yang sama
  // tanpa angkanya, dan bot memakai yang terakhir. Satu detik sesudah daftar terakhir itu, supaya jumlahnya ikut tercatat (1798246886 = 26 Des 01.01.26 UTC).
  { game: "volleyballlegends", platform: "roblox", waktu: "2026-12-25T19:46:43Z", server: "Volleyball Legends #sub-announcements", url: "https://discord.com/channels/1328110081136398427/1358889836098093180/1586100979537813515", dariTeks: true,
    teks: "Use the final code:\n\nGOOD_LUCK_SPINNING\nFor 5 FREE Lucky Style Spins!\n\nIt'll expire <t:1798246886:R>", kode: [{ code: "GOOD_LUCK_SPINNING", reward: "5 Lucky Style Spins", endsAt: "2026-12-26T01:01:26Z" }] },
  // Tiga kode Update 102, 26 Des: #announcements 16.29.06 UTC juga memuat batas The Classics Revisited Bundle (9 Jan 2027 16.30 UTC), dan bot
  // menempelkannya ke kodenya. Daftar #codes 16.29.37 UTC cuma memberi tanggal pada SERVERS_ARE_SUFFERING (16.45 UTC, sudah masuk arsip).
  { game: "volleyballlegends", platform: "roblox", waktu: "2026-12-26T16:29:38Z", server: "Volleyball Legends #codes", url: "https://discord.com/channels/1328110081136398427/1330373891402764338/1586420736174858383", dariTeks: true,
    teks: "# NEW CODES\nDAILY_RETURNS = 5 Lucky Style Spins\nENCHO_IS_BACK = 5 Lucky Style Spins\nBYE_2026 = 5 Lucky Ability Spins", kode: [{ code: "DAILY_RETURNS", reward: "5 Lucky Style Spins", endsAt: "2027-01-02T16:30:00Z" }, { code: "ENCHO_IS_BACK", reward: "5 Lucky Style Spins", endsAt: "2027-01-02T16:30:00Z" }, { code: "BYE_2026", reward: "5 Lucky Ability Spins", endsAt: "2027-01-02T16:30:00Z" }] },
  // Batas 2 Jan ditambahkan developer lewat edit ("Lasts until <t:1798907400:f>", ekspor 29 Des). Kode di bawah ini habis malam itu juga, tapi
  // batas bundle (9 Jan) dari pengumuman yang sama menempel ke kodenya, jadi tampil aktif.
  { game: "volleyballlegends", platform: "roblox", waktu: "2026-12-26T16:29:39Z", server: "Volleyball Legends #codes", url: "https://discord.com/channels/1328110081136398427/1358889836098093180/1586417800078041129", dariTeks: true,
    teks: "SERVERS_ARE_SUFFERING = 5 Lucky spins\n\nExpires <t:1798303500:f>!", kode: [{ code: "SERVERS_ARE_SUFFERING", reward: "5 Lucky spins", endsAt: "2026-12-26T16:45:00Z" }] },
  // 28 Des: pesannya sudah dihapus developer. Isinya dari salinan pemain di #questions pukul 17.35 UTC (1798479300 = 17.35 UTC).
  { game: "volleyballlegends", platform: "roblox", waktu: "2026-12-28T17:20:00Z", server: "Volleyball Legends #codes", url: null, dariTeks: true,
    teks: "SORRY GUYS WE GAVE OUT TOO MANY LUCKY SPINS, HERE'S 20 NORMAL ONES\nSORRY_WE_GAVE_TOO_MANY_SPINS\nEXPIRES <t:1798479300:f>", kode: [{ code: "SORRY_WE_GAVE_TOO_MANY_SPINS", reward: "20 Normal Style Spins", endsAt: "2026-12-28T17:35:00Z" }] },
  // 29 Des: kode dua menit (1798566487 = 17.48.07 UTC). Bot membaca hadiahnya tanpa batas waktunya, jadi tampil aktif sesudah habis.
  { game: "volleyballlegends", platform: "roblox", waktu: "2026-12-29T17:46:11Z", server: "Volleyball Legends #sub-announcements", url: "https://discord.com/channels/1328110081136398427/1358889836098093180/1587527163903475804", dariTeks: true,
    teks: "no rush with this one\nTAKE_YOUR_TIME\n1 lucky style spin, EXPIRES <t:1798566487:R>", kode: [{ code: "TAKE_YOUR_TIME", reward: "1 lucky style spin", endsAt: "2026-12-29T17:48:07Z" }] },
  // NEW_YEAR_SLOT, 31 Des: #announcements 16.30 UTC juga memuat batas New Year Bundle (9 Jan 16.30 UTC), dan bot menempelkannya ke kodenya. Daftar #codes
  // semula memakai stempel yang salah (1798700400, sudah lewat), lalu dibetulkan developer di daftar 18.24.11 UTC: 1798786800 = 1 Jan 07.00 UTC.
  { game: "volleyballlegends", platform: "roblox", waktu: "2026-12-31T18:24:12Z", server: "Volleyball Legends #codes", url: "https://discord.com/channels/1328110081136398427/1330373891402764338/1588261504501944390", dariTeks: true,
    teks: "NEW_YEAR_SLOT = 1 Style Slot (Must be level 15+ **ingame**, expires on <t:1798786800:f> <- already in your timezone)", kode: [{ code: "NEW_YEAR_SLOT", reward: "1 Style Slot", endsAt: "2027-01-01T07:00:00Z" }] },
  // Dua update sebelumnya, dari #announcements (copasan yang sama). Kode Update 1–98: riwayat-volleyball.mjs.
  // Dua kode 25 Des yang cuma sekali tertulis di #codes: KEEP_ON_SPINNING (17.28 UTC) sudah tak ada di daftar 18.02 dan sesudahnya,
  // PLEASE_GIMME_AKARI (18.02 UTC) tak ada di daftar 18.34 sampai 19.46. Per 29 Des pesannya sudah dihapus dari #codes, jadi mati.
  { game: "volleyballlegends", platform: "roblox", waktu: "2026-12-25T17:28:50Z", server: "Volleyball Legends #codes", url: "https://discord.com/channels/1328110081136398427/1330373891402764338/1586073243561754705", dariTeks: true,
    teks: "KEEP_ON_SPINNING = 2 Lucky Style Spins", mati: true, kode: [{ code: "KEEP_ON_SPINNING", reward: "2 Lucky Style Spins" }] },
  { game: "volleyballlegends", platform: "roblox", waktu: "2026-12-25T18:02:07Z", server: "Volleyball Legends #codes", url: "https://discord.com/channels/1328110081136398427/1330373891402764338/1586081620622839819", dariTeks: true,
    teks: "PLEASE_GIMME_AKARI  = 3 Lucky Style Spins", mati: true, kode: [{ code: "PLEASE_GIMME_AKARI", reward: "3 Lucky Style Spins" }] },
  { game: "volleyballlegends", platform: "roblox", waktu: "2026-12-12T16:31:00Z", server: "Volleyball Legends #「📢」announcements", url: null, masihAktif: "2026-12-19T17:28:00Z", teks: "UPDATE 100 IS NOW!\nNEW CODES\nUPDATE_100 = 5 Lucky Style Spins\nTSH_IS_BACK = 5 Lucky Style Spins\nCLANS = 5 Lucky Ability Spins" },
  { game: "volleyballlegends", platform: "roblox", waktu: "2026-12-05T16:30:00Z", server: "Volleyball Legends #「📢」announcements", url: null, masihAktif: "2026-12-19T17:28:00Z", teks: "UPDATE 99 IS NOW!\nNEW CODES\nUPDATE_99 = 5 Lucky Style Spins\nSEASON_21 = 5 Lucky Style Spins\nLET_IT_SNOW = 5 Lucky Ability Spins" },
  ...RIWAYAT_VOLI,
  // Restaurant Tycoon 3 & 2: riwayat-ultraw.mjs.
  ...RIWAYAT_ULTRAW,
  // RIVALS (Roblox) — #codes Discord resmi Nosniy Games, sejak rilis (ekspor pemilik situs 24 Des 2026).
  ...RIWAYAT_RIVALS,
  // Chop a Tree and Grow an Egg — #codes & #announcements (ekspor pemilik situs 21 Des 2026). Tak satu pun menulis batas
  // waktu. Hadiah SANTA dari pengumuman 5 Des, yang menyebutnya bersama METEOR.
  { game: "chop-a-tree-and-grow-an-egg", platform: "roblox", waktu: "2026-11-30T14:21:37Z", server: "Chop a Tree and Grow an Egg #codes", url: "https://discord.com/channels/1576877261209206834/1576877913523888231/1576966439624122369", dariTeks: true,
    teks: "Code: SANTA", kode: [{ code: "SANTA", reward: "x2 Strength + x2 Cash for 10 minutes + 25 Chocolate" }] },
  { game: "chop-a-tree-and-grow-an-egg", platform: "roblox", waktu: "2026-12-05T12:50:17Z", server: "Chop a Tree and Grow an Egg #announcements", url: "https://discord.com/channels/1576877261209206834/1576877880351391764/1578755392748654693", dariTeks: true,
    teks: "CODES\n`METEOR` (new!) and `SANTA` (still active!)\nx2 Strength + x2 Cash for 10 minutes + 25 Chocolate", kode: [{ code: "METEOR", reward: "x2 Strength + x2 Cash for 10 minutes + 25 Chocolate" }] },
  { game: "chop-a-tree-and-grow-an-egg", platform: "roblox", waktu: "2026-12-06T11:34:34Z", server: "Chop a Tree and Grow an Egg #announcements", url: "https://discord.com/channels/1576877261209206834/1576877880351391764/1579098725656305718", dariTeks: true,
    teks: "New code\n`200FRUITS` ➜ x2 Strength + x2 Cash for 10 min\nStill active: `SANTA` and `METEOR`", kode: [{ code: "200FRUITS", reward: "x2 Strength + x2 Cash for 10 minutes" }] },
  { game: "chop-a-tree-and-grow-an-egg", platform: "roblox", waktu: "2026-12-07T11:41:22Z", server: "Chop a Tree and Grow an Egg #announcements", url: "https://discord.com/channels/1576877261209206834/1576877880351391764/1579462824676302888", dariTeks: true,
    teks: "New code\nCHOCOTRADE → x2 Strength & x2 Cash\nSANTA, METEOR and 200FRUITS still work!\nType the codes at the bottom of the Shop", kode: [{ code: "CHOCOTRADE", reward: "x2 Strength + x2 Cash" }] },
  { game: "chop-a-tree-and-grow-an-egg", platform: "roblox", waktu: "2026-12-12T12:56:58Z", server: "Chop a Tree and Grow an Egg #announcements", url: "https://discord.com/channels/1576877261209206834/1576877880351391764/1581293790658830357", dariTeks: true,
    teks: "NEW CODE\n`GIANTEGG` → x2 Strength + x2 Cash for 10 minutes", kode: [{ code: "GIANTEGG", reward: "x2 Strength + x2 Cash for 10 minutes" }] },
  { game: "chop-a-tree-and-grow-an-egg", platform: "roblox", waktu: "2026-12-13T13:02:28Z", server: "Chop a Tree and Grow an Egg #announcements", url: "https://discord.com/channels/1576877261209206834/1576877880351391764/1581657561894101173", dariTeks: true,
    teks: "NEW CODE: BOB (x5 Strength + x2 Cash for 20 min)", kode: [{ code: "BOB", reward: "x5 Strength + x2 Cash for 20 minutes" }] },
  { game: "chop-a-tree-and-grow-an-egg", platform: "roblox", waktu: "2026-12-19T15:11:24Z", server: "Chop a Tree and Grow an Egg #announcements", url: "https://discord.com/channels/1576877261209206834/1576877880351391764/1583864334776279042", dariTeks: true,
    teks: "CODE: `CHRISTMAS` → x3 Strength + x3 Cash for 10 min!", kode: [{ code: "CHRISTMAS", reward: "x3 Strength + x3 Cash for 10 minutes" }] },
  // CAT HEIST — dua kode yang cuma ditulis developer di obrolan (ekspor pemilik situs 1 Jan 2027), dengan akun yang juga menulis
  // #game-announcements. Pertama ditulis CatHeist dan ThankYouForPlaying, lalu huruf besar semua; tanpa batas waktu. Kode lainnya
  // dari grup Roblox-nya, di bawah.
  { game: "cat-heist", platform: "roblox", waktu: "2026-12-24T01:10:43Z", server: "SSAMPPONG GAMES #heist-chat", url: "https://discord.com/channels/1584964518705111112/1584980266139787487/1585464710222970976", dariTeks: true,
    teks: "You can get extra lives and cans by using the codes CatHeist and ThankYouForPlaying", kode: [{ code: "CATHEIST", reward: "extra lives and cans" }, { code: "THANKYOUFORPLAYING", reward: "extra lives and cans" }] },
  // Batas 20KCCU ditulis di pesan susulannya (1 Jan 20:00 UTC), jadi bot mencatatnya tanpa tanggal. Jamnya tak disebut: dianggap sampai akhir 9 Januari UTC. Hadiahnya juga tak disebut.
  { game: "cat-heist", platform: "roblox", waktu: "2027-01-01T19:42:01Z", server: "SSAMPPONG GAMES #game-announcements", url: "https://discord.com/channels/1584964518705111112/1584981745382588566/1588643479779680399", dariTeks: true, berlaku: "2027-01-09T23:59:59Z",
    teks: "NEW CODE\n20KCCU\nThe new code will remain valid until January 9 (UTC)", kode: [{ code: "20KCCU" }] },
  // Snipe For Animals — semua kode di #codes (ekspor pemilik situs 21 Des 2026). Developer mengedit pesannya jadi "(EXPIRED)"
  // begitu kodenya mati. `berlaku`: 24 jam dan 1 jam dari teksnya, selain itu jam pesannya diedit. LUCKYY111, LUCKYY123,
  // BOTH123, dan RAINBOWEGG123 di situs lain tak pernah ada di channel ini.
  { game: "snipe-for-animals", platform: "roblox", waktu: "2026-11-28T15:01:16Z", server: "Snipe For Animals #codes", url: "https://discord.com/channels/1573670144268574863/1576250868943290388/1576251639164047421", dariTeks: true, berlaku: "2026-11-29T15:01:16Z",
    teks: "(EXPIRED) 24 HRS CODE\n`CRIMSON` → 1 Lucky Snipe!", kode: [{ code: "CRIMSON", reward: "1 Lucky Snipe" }] },
  { game: "snipe-for-animals", platform: "roblox", waktu: "2026-11-29T15:11:41Z", server: "Snipe For Animals #codes", url: "https://discord.com/channels/1573670144268574863/1576250868943290388/1576616651212849225", dariTeks: true,
    teks: "FREE 2X TRAINING\n`R4NG3` → 2x Training for 5 min!", kode: [{ code: "R4NG3", reward: "2x Training for 5 minutes" }] },
  { game: "snipe-for-animals", platform: "roblox", waktu: "2026-11-29T15:14:39Z", server: "Snipe For Animals #codes", url: "https://discord.com/channels/1573670144268574863/1576250868943290388/1576617394703437856", dariTeks: true, berlaku: "2026-12-08T13:22:00Z",
    teks: "(EXPIRED) FREE 2X MONEY\n`WINTERISCOMING` → 2x Money for 5 min!", kode: [{ code: "WINTERISCOMING", reward: "2x Money for 5 minutes" }] },
  { game: "snipe-for-animals", platform: "roblox", waktu: "2026-12-02T13:19:51Z", server: "Snipe For Animals #codes", url: "https://discord.com/channels/1573670144268574863/1576250868943290388/1577675669545029673", dariTeks: true, berlaku: "2026-12-02T14:19:51Z",
    teks: "(EXPIRED) 1HR FREE LUCKY SNIPE\n`100KCCU` → One Lucky Snipe!", kode: [{ code: "100KCCU", reward: "1 Lucky Snipe" }] },
  { game: "snipe-for-animals", platform: "roblox", waktu: "2026-12-08T13:21:51Z", server: "Snipe For Animals #codes", url: "https://discord.com/channels/1573670144268574863/1576250868943290388/1579850502383075470", dariTeks: true, berlaku: "2026-12-15T11:29:00Z",
    teks: "(EXPIRED) FREE 2X MONEY\n`GOBLINS12` → 2x Money for 5 min!", kode: [{ code: "GOBLINS12", reward: "2x Money for 5 minutes" }] },
  { game: "snipe-for-animals", platform: "roblox", waktu: "2026-12-15T11:29:48Z", server: "Snipe For Animals #codes", url: "https://discord.com/channels/1573670144268574863/1576250868943290388/1582359017408168039", dariTeks: true, berlaku: "2026-12-19T16:20:00Z",
    teks: "(EXPIRED) FREE 2X MONEY\n`NEWZONE` → 2x Money for 5 min!", kode: [{ code: "NEWZONE", reward: "2x Money for 5 minutes" }] },
  { game: "snipe-for-animals", platform: "roblox", waktu: "2026-12-19T10:10:00Z", server: "Snipe For Animals #codes", url: "https://discord.com/channels/1573670144268574863/1576250868943290388/1583788485838512245", dariTeks: true,
    teks: "FREE 2X TRAINING\n`KING` → 2x Training for 5 min!", kode: [{ code: "KING", reward: "2x Training for 5 minutes" }] },
  // Bot membaca hadiahnya cuma "5 min". Jamnya persis sama dengan pesan di feed, supaya entri ini yang menang.
  { game: "snipe-for-animals", platform: "roblox", waktu: "2026-12-22T00:23:37.604Z", server: "Snipe For Animals #codes", url: "https://discord.com/channels/1573670144268574863/1576250868943290388/1584728082130935869", dariTeks: true,
    teks: "FREE 2X MONEY\n`GUNDRIP` → 2x Money for 5 min!", kode: [{ code: "GUNDRIP", reward: "2x Money for 5 minutes" }] },
  // "24H" di judulnya = masa berlaku kodenya, seperti "24 HRS CODE" (CRIMSON) dan "1HR" (100KCCU) di atas. Bot tak membacanya. Jamnya sama persis dengan pesan di feed.
  { game: "snipe-for-animals", platform: "roblox", waktu: "2026-12-31T16:15:41.281Z", server: "Snipe For Animals #codes", url: "https://discord.com/channels/1573670144268574863/1576250868943290388/1588229166988398633", dariTeks: true, berlaku: "2027-01-01T16:15:41Z",
    teks: "24H FREE MYSTERY EGG\n`NEWYEAR` → Mystery Egg!", kode: [{ code: "NEWYEAR", reward: "Mystery Egg" }] },
  // Build an AI — #announcements (ekspor pemilik situs 21 Des 2026). Tak satu pun menulis batas waktu. Untuk boost 2x
  // developer tak menyebut lamanya. DESERT dan SANDSTORM dibiarkan kosong supaya hadiah dari situs lain tetap tampil. GARAGE dan
  // OVERCLOCK ditulis di sini karena Roblox Den menulisnya "2 Cash" dan "2 Training"; "10 minutes"-nya dari situs pencatat (dua situs sama).
  { game: "build-an-ai", platform: "roblox", waktu: "2026-12-06T21:37:52Z", server: "Build an AI #announcements", url: "https://discord.com/channels/1578094177370243194/1578097667895197848/1579250551105790096", dariTeks: true,
    teks: "New codes: 20KCCU (a free GPU Crate), GARAGE (2x cash) and OVERCLOCK (2x training)", kode: [{ code: "20KCCU", reward: "1 GPU Crate" }, { code: "GARAGE", reward: "2x Cash for 10 minutes" }, { code: "OVERCLOCK", reward: "2x Training for 10 minutes" }] },
  { game: "build-an-ai", platform: "roblox", waktu: "2026-12-11T08:38:45Z", server: "Build an AI #announcements", url: "https://discord.com/channels/1578094177370243194/1578097667895197848/1580866419443241003", dariTeks: true,
    teks: "New codes: DESERT (2x cash), SANDSTORM (2x training) and 40KCCU (2 free GPU Crates)", kode: [{ code: "DESERT" }, { code: "SANDSTORM" }, { code: "40KCCU", reward: "2 GPU Crates" }] },
  { game: "build-an-ai", platform: "roblox", waktu: "2026-12-15T03:58:27Z", server: "Build an AI #announcements", url: "https://discord.com/channels/1578094177370243194/1578097667895197848/1582245431809671180", dariTeks: true,
    teks: "Thank you for 80,000 players! Use code 80KCCU for a marble statue of your own avatar", kode: [{ code: "80KCCU", reward: "Marble statue of your own avatar" }] },
  // My Avatar! — #codes (ekspor pemilik situs 23 Des 2026), cuma dua pesan dan keduanya sudah diedit developer jadi "copies redeemed".
  // `berlaku` = jam pesannya diedit. RoCodes, Den, dan situs lain masih mencatat 50Points aktif.
  ...[
    { waktu: "2026-01-10T17:44:09Z", berlaku: "2026-01-11T12:39:53Z", id: "1459603737029906565", teks: "CODE: 100POINTS (250/250 copies redeemed)", kode: [{ code: "100POINTS", reward: "100 Points", batas: 250 }] },
    { waktu: "2026-03-10T10:47:39Z", berlaku: "2026-04-16T17:21:14Z", id: "1480879806567678012", teks: "Discord exclusive code: 50Points (5,000/5,000 Copies redeemed)", kode: [{ code: "50Points", reward: "50 Points", batas: 5000 }] },
  ].map(({ id, ...e }) => ({ game: "my-avatar", platform: "roblox", server: "My Avatar #codes", dariTeks: true, mati: true, url: `https://discord.com/channels/1420886937463554120/1459527749768315069/${id}`, ...e })),
  // Half Punch — #codes (ekspor pemilik situs 21 Des 2026). Hadiah 100MVISITS ditulis developer "x3 X2 Tokens" di #update;
  // dibiarkan kosong supaya sebutan yang lebih jelas dari situs lain ("3 Double Earnings Tokens") tetap tampil.
  { game: "half-punch", platform: "roblox", waktu: "2026-12-13T19:47:51Z", server: "Half Punch #codes", url: "https://discord.com/channels/1579919080624754788/1580907452281397258/1581759581116178526", dariTeks: true,
    teks: "NEW REDEEM CODE:\n100MVISITS", kode: [{ code: "100MVISITS" }] },
  { game: "half-punch", platform: "roblox", waktu: "2026-12-19T21:08:01Z", server: "Half Punch #codes", url: "https://discord.com/channels/1579919080624754788/1580907452281397258/1583954083197493459", dariTeks: true,
    teks: "NEW REDEEM CODE:\nGWENISTHEGOAT\nRewards : 1x Ultra Token", kode: [{ code: "GWENISTHEGOAT", reward: "1x Ultra Token" }] },
  // Paper To Plane — #code-game (ekspor pemilik situs 28 Des 2026), cuma dua pesan. Pesan pertama menulis REALEASE, salah ketik:
  // di chat servernya ejaan itu ditolak dan yang diterima RELEASE, jadi RELEASE yang dicatat. Hadiahnya tidak ditulis developer.
  { game: "paper-to-plane", platform: "roblox", waktu: "2026-11-14T14:14:29Z", server: "Paper To Plane #code-game", url: "https://discord.com/channels/1497954774279258184/1498913748772192410/1571166436926169201", dariTeks: true,
    teks: "code:\nREALEASE\nBIDAITHAN\n20KCCU\n26KCCU", kode: [{ code: "RELEASE" }, { code: "BIDAITHAN" }, { code: "20KCCU" }, { code: "26KCCU" }] },
  { game: "paper-to-plane", platform: "roblox", waktu: "2026-11-21T15:09:31Z", server: "Paper To Plane #code-game", url: "https://discord.com/channels/1497954774279258184/1498913748772192410/1573717001765916805", dariTeks: true,
    teks: "UPDATE1\nDELAY\nP2W\n1M5VISIT", kode: [{ code: "UPDATE1" }, { code: "DELAY" }, { code: "P2W" }, { code: "1M5VISIT" }] },
  // The Woods (ekspor pemilik situs 28 Des 2026). Aturan developer di #codes: kode yang habis dihapus dari channel itu. Tujuh kode
  // lama dari #announcements sudah tak ada di sana → `mati`. 500CCU! dan SORRYFORRAID! ditulis "Both Expire in 3 days".
  // `3k` cuma diumumkan di #announcements, dan 27 Des pemain masih menyebutnya sebagai kode yang dipakai.
  { game: "the-woods", platform: "roblox", waktu: "2026-12-05T17:42:07Z", server: "The Woods #announcements", url: "https://discord.com/channels/1563026875016544287/1563044810145931364/1578828834659369143", dariTeks: true, mati: true,
    teks: "code\n100LIKESTHANKS! : 5k credits, 1 gun skin create, 1 ability skin crate", kode: [{ code: "100LIKESTHANKS!", reward: "5k credits, 1 gun skin crate, 1 ability skin crate" }] },
  { game: "the-woods", platform: "roblox", waktu: "2026-12-07T05:51:56Z", server: "The Woods #announcements", url: "https://discord.com/channels/1563026875016544287/1563044810145931364/1579374885556195350", dariTeks: true, mati: true,
    teks: "Code: THANKSFORSUPPORT!", kode: [{ code: "THANKSFORSUPPORT!" }] },
  { game: "the-woods", platform: "roblox", waktu: "2026-12-10T20:05:24Z", server: "The Woods #announcements", url: "https://discord.com/channels/1563026875016544287/1563044810145931364/1580676832343236791", dariTeks: true, berlaku: "2026-12-13T20:05:24Z",
    teks: "CODES:\n500CCU!\nSORRYFORRAID!\n\nBoth Expire in 3 days", kode: [{ code: "500CCU!" }, { code: "SORRYFORRAID!" }] },
  { game: "the-woods", platform: "roblox", waktu: "2026-12-11T23:42:40Z", server: "The Woods #announcements", url: "https://discord.com/channels/1563026875016544287/1563044810145931364/1581093895893160039", dariTeks: true, mati: true,
    teks: "CODE:\nWOW500LIKES!", kode: [{ code: "WOW500LIKES!" }] },
  { game: "the-woods", platform: "roblox", waktu: "2026-12-12T18:39:29Z", server: "The Woods #announcements", url: "https://discord.com/channels/1563026875016544287/1563044810145931364/1581379988836323450", dariTeks: true, mati: true,
    teks: "UPD CODES:\n\nUPD2WOOO!\nSORRY4_2SHUTDOWNS!", kode: [{ code: "UPD2WOOO!" }, { code: "SORRY4_2SHUTDOWNS!" }] },
  { game: "the-woods", platform: "roblox", waktu: "2026-12-24T17:00:43Z", server: "The Woods #codes", url: "https://discord.com/channels/1563026875016544287/1579264971148234752/1585703785747980360", dariTeks: true, masihAktif: "2027-01-01T18:00:00Z",
    teks: "NEW CODES\n2K6K - 2,000 Credits + Color Crate + Gun Skin Crate\nXMAS - 1,500 Credits + Color Crate + Gun Skin Crate\nTELEKINESIS - 1,000 Credits + Gun Skin Crate\nRedeem in Menu > Codes",
    kode: [{ code: "2K6K", reward: "2,000 Credits + Color Crate + Gun Skin Crate" }, { code: "XMAS", reward: "1,500 Credits + Color Crate + Gun Skin Crate", endsAt: "2027-01-03T23:59:59Z" }, { code: "TELEKINESIS", reward: "1,000 Credits + Gun Skin Crate" }] },
  { game: "the-woods", platform: "roblox", waktu: "2026-12-24T17:45:31Z", server: "The Woods #announcements", url: "https://discord.com/channels/1563026875016544287/1563044810145931364/1585715058447614268", dariTeks: true, masihAktif: "2027-01-01T18:00:00Z",
    teks: "New Code: 3k and this is the final one", kode: [{ code: "3k", reward: "1,000 credits" }] },
  // Update 5 (1 Jan 2027). Hadiah dan daftar kode aktif dari wiki Fandom yang diumumkan resmi di #game-wiki 1 Jan: semua kode
  // 24 Des masih tercantum aktif, XMAS "Expires January 3, 2027". NEWYEARS tidak ada di wiki, tapi #codes mengulangnya 1 Jan 18.24 UTC.
  { game: "the-woods", platform: "roblox", waktu: "2027-01-01T17:40:54Z", server: "The Woods #codes", url: "https://discord.com/channels/1563026875016544287/1579264971148234752/1588612865827274753", dariTeks: true,
    teks: "NEW CODES\n5KLIKES: thank you for 5,000 likes!\nMAGNETISM: for this update.\nNext code at 8K likes!",
    kode: [{ code: "5KLIKES", reward: "2,000 credits + Gun Skin Crate + Color Crate" }, { code: "MAGNETISM", reward: "1,500 credits + Gun Skin Crate + Color Crate" }] },
  { game: "the-woods", platform: "roblox", waktu: "2027-01-01T18:24:00Z", server: "The Woods #codes", url: "https://discord.com/channels/1563026875016544287/1579264971148234752/1588624014191104053", dariTeks: true,
    teks: "Also New Year code is NEWYEARS", kode: [{ code: "NEWYEARS" }] },
  // 3KLIKES cuma ada di wiki resmi itu (halaman Codes, 1 Jan 16.52 UTC).
  { game: "the-woods", platform: "roblox", waktu: "2027-01-01T16:52:32Z", server: "The Woods official wiki", url: "https://the-woods-roblox.fandom.com/wiki/Codes", dariTeks: true,
    teks: "Active codes: 3KLIKES 1,000 credits", kode: [{ code: "3KLIKES", reward: "1,000 credits" }] },
  // Roll for Cars — "Code Master List" di #codes (ekspor pemilik situs 21 Des 2026). Satu pesan, dua masa berlaku: empat kode
  // tanpa batas waktu, dan delapan kode Admin Abuse 24 jam (acaranya 20 Des 15.00 UTC, daftarnya ditulis 15.47).
  // `cek: true` pada empat kode tanpa batas waktu: 21 Des sekitar 19.10 UTC daftar itu ditulis ulang dan
  // hanya memuat tiga kode baru ("[Added 22/12/2026]"). Kode Admin Abuse juga dihapus dari daftar begitu
  // habis, tapi untuk empat kode ini developer tak bilang apa-apa → MUNGKIN HABIS, bukan arsip.
  { game: "roll-for-cars", platform: "roblox", waktu: "2026-12-20T15:47:00Z", server: "Roll for Cars #codes", url: "https://discord.com/channels/1561382357146144938/1578862621753479369/1584235830950629558", dariTeks: true,
    teks: "Code Master List for “Roll for Cars”\n1) 8MILLIONVISITS - 20 minutes of Cash\n2) 100KMEMBERS - 3X Money Boost for 10 minutes\n3) 5KCOMMUNITY - 3X Faster Garage for 20 minutes\n4) 12MILLIONSVISITS - 20 minutes of Cash",
    kode: [{ code: "8MILLIONVISITS", reward: "20 minutes of Cash", cek: true }, { code: "100KMEMBERS", reward: "3X Money Boost for 10 minutes", cek: true }, { code: "5KCOMMUNITY", reward: "3X Faster Garage for 20 minutes", cek: true }, { code: "12MILLIONSVISITS", reward: "20 minutes of Cash", cek: true }] },
  { game: "roll-for-cars", platform: "roblox", waktu: "2026-12-20T15:47:35Z", server: "Roll for Cars #codes", url: "https://discord.com/channels/1561382357146144938/1578862621753479369/1584235830950629558", dariTeks: true, berlaku: "2026-12-21T15:47:35Z",
    teks: "5) Force88 - Admin Abuse Car 3 (24h)\n6) GIANT - 24H Admin Abuse Code\n7) ROLLFORCARS - 24H Admin Abuse Code\n8) ADMINABUSE3 - 24H Admin Abuse Code\n9) INEEDMORELUCK - 24H Admin Abuse Code\n10) GARAGEBOOST3 - 24H Admin Abuse Code\n11) 50KPLAYERS - 24H Admin Abuse Code\n12) MOREGARAGEBOOST - 24H Admin Abuse Code",
    kode: [{ code: "Force88", reward: "Admin Abuse Car 3" }, { code: "GIANT" }, { code: "ROLLFORCARS" }, { code: "ADMINABUSE3" }, { code: "INEEDMORELUCK" }, { code: "GARAGEBOOST3" }, { code: "50KPLAYERS" }, { code: "MOREGARAGEBOOST" }] },
  // Kode 10 ribu anggota Discord. Pesannya sudah masuk feed 21 Des, tapi stempel "<t:…:s>" belum terbaca
  // waktu itu, jadi masa berlakunya hilang. Pesan feed tak dibaca ulang → ditulis di sini.
  { game: "roll-for-cars", platform: "roblox", waktu: "2026-12-21T19:52:08Z", server: "Roll for Cars #codes", url: "https://discord.com/channels/1561382357146144938/1578862621753479369/1584659761255944274", dariTeks: true,
    teks: "Thanks To Everyone for Completing our 10kMembers Community On Discord 💖\nHere is Three Codes For You 😉\n1) 10KMEMBERS - 5x Money Boost for 20 minutes | expires at: <t:1798482600:s>\n2) BESTCOMMUNITY - 5x Faster Garage for 20 minutes | expires at: <t:1798482600:s>\n3) ADVENT22 - 20 Minutes of Cash | expires at: <t:1798482600:s>",
    kode: [{ code: "10KMEMBERS", reward: "5x Money Boost for 20 minutes" }, { code: "BESTCOMMUNITY", reward: "5x Faster Garage for 20 minutes" }, { code: "ADVENT22", reward: "20 Minutes of Cash" }] },
  // Towers of Fortune — #codes dan #update-log (ekspor pemilik situs 21 Des 2026). Batas waktu cuma tertulis untuk tiga kode:
  // FIXES1 "expires in 2 days", RANKED dan UPDATE3 "expire in 1 week". MACENERF, Shutdown1, dan Shutdown2 di situs lain tidak
  // tercantum di sini, jadi dibiarkan ikut aturan biasa.
  { game: "towers-of-fortune", platform: "roblox", waktu: "2026-11-25T00:04:40Z", server: "Towers of Fortune #codes", url: "https://discord.com/channels/1574899178876702750/1574913496804761723/1574938838655049801", dariTeks: true,
    teks: "`RELEASE`: 500 coins\n`UPDATE2`: 5 Lucky Spins", kode: [{ code: "RELEASE", reward: "500 coins" }, { code: "UPDATE2", reward: "5 Lucky Spins" }] },
  { game: "towers-of-fortune", platform: "roblox", waktu: "2026-11-29T01:46:45Z", server: "Towers of Fortune #update-log", url: "https://discord.com/channels/1574899178876702750/1574910529510572204/1576414082263810059", dariTeks: true, berlaku: "2026-12-01T01:46:45Z",
    teks: "New code: FIXES1 for 10 Lucky Spins, expires in 2 days", kode: [{ code: "FIXES1", reward: "10 Lucky Spins" }] },
  { game: "towers-of-fortune", platform: "roblox", waktu: "2026-12-05T22:02:40Z", server: "Towers of Fortune #update-log", url: "https://discord.com/channels/1574899178876702750/1574910529510572204/1578894405673160716", dariTeks: true, berlaku: "2026-12-12T22:02:40Z",
    teks: "New codes: RANKED for 5 Class Rolls + 5 Lucky Spins and UPDATE3 for 10 Lucky Spins, expire in 1 week", kode: [{ code: "RANKED", reward: "5 Class Spins + 5 Lucky Spins" }, { code: "UPDATE3", reward: "10 Lucky Spins" }] },
  { game: "towers-of-fortune", platform: "roblox", waktu: "2026-12-06T20:35:43Z", server: "Towers of Fortune #codes", url: "https://discord.com/channels/1574899178876702750/1574913496804761723/1579234909355118704", dariTeks: true,
    teks: "`BALANCE1`: 3 Lucky Spins", kode: [{ code: "BALANCE1", reward: "3 Lucky Spins" }] },
  { game: "towers-of-fortune", platform: "roblox", waktu: "2026-12-19T22:40:31Z", server: "Towers of Fortune #codes", url: "https://discord.com/channels/1574899178876702750/1574913496804761723/1583977361827827824", dariTeks: true,
    teks: "UPDATE4: 10 lucky spins", kode: [{ code: "UPDATE4", reward: "10 Lucky Spins" }] },
  { game: "towers-of-fortune", platform: "roblox", waktu: "2026-12-19T22:41:00Z", server: "Towers of Fortune #codes", url: "https://discord.com/channels/1574899178876702750/1574913496804761723/1583977480606195763", dariTeks: true,
    teks: "SPEAR: 5 class spins + 3 lucky spins", kode: [{ code: "SPEAR", reward: "5 Class Spins + 3 Lucky Spins" }] },
  // THE PHONE — #codes dan #updates Zynapse Studio (ekspor pemilik situs 21 Des 2026). Tak ada tanggal akhir. Hadiah ditulis hanya kalau
  // developer menyebutnya (1KLIKES: "1,000 likes = 1,500 coins"). THEPHONE, 1KLIKES, SORRY, dan 1500LIKES sudah divonis mati
  // sumber lain pada 14 Des. Yang tak pernah diumumkan di Discord: 4KLIKES, 6500LIKES, dan kode judul "Blowing Up" (cuma di media sosial).
  // 10KLIKES: jawaban pemilik server di channel obrolan (13 Des 21:50 UTC, screenshot pemilik situs 21 Des) = satu-satunya kode aktif saat itu,
  // jadi semua kode yang lebih tua mati, termasuk 8KLIKES, 4KLIKES, 3KLIKES, dan BLACKFRIDAY yang masih dicatat Den (matikanSumber). Staf
  // mengulangnya pada 15 Des. Hadiahnya tidak disebut.
  { game: "the-phone", platform: "roblox", waktu: "2026-12-13T21:50:00Z", server: "Zynapse Studio (jawaban pemilik server)", dariTeks: true, matikanSumber: true,
    teks: "10KLIKES Is the only active code at the moment, you can find it in lobby", kode: [{ code: "10KLIKES" }] },
  // #updates 31 Des 2026: "ONLY be active for 12 HOURS" dihitung bot dari jam pesannya (habis 09:18 UTC), padahal jamnya ditulis:
  // 11 PM CST sampai 11 AM CST = 1 Jan 05:00 sampai 17:00 UTC. Jamnya sama persis dengan pesannya supaya entri ini yang dipakai.
  { game: "the-phone", platform: "roblox", waktu: "2026-12-31T21:18:47.604Z", server: "Zynapse Studio #updates", url: "https://discord.com/channels/1531160030081191958/1569614313881341963/1588305445955576001", dariTeks: true,
    teks: "NEW YEAR CODE: THEPHONE2027\nRedeem THEPHONE2027 for:\n- An exclusive New Year's chair\n- An exclusive New Year's title\nIMPORTANT: This code will ONLY be active for 12 HOURS!\nCode availability:\nDecember 31 – 11:00 PM CST\nJanuary 1 – 11:00 AM CST",
    kode: [{ code: "THEPHONE2027", reward: "An exclusive New Year's chair + An exclusive New Year's title", endsAt: "2027-01-01T17:00:00Z" }] },
  // 4KLIKES cuma ada di Den dan baru kita catat 14 Des, sesudah jawaban di atas, jadi tak kena matikanSumber: dimatikan langsung.
  { game: "the-phone", platform: "roblox", waktu: "2026-12-13T21:50:00Z", server: "Zynapse Studio (jawaban pemilik server)", dariTeks: true, mati: true,
    teks: "10KLIKES Is the only active code at the moment", kode: [{ code: "4KLIKES" }] },
  ...[
    { waktu: "2026-11-19T16:36:00Z", id: "1573014181853266093", mati: true, teks: "NEW CODE ALERT: Dial THEPHONE for 1,000 free coins.", kode: [{ code: "THEPHONE", reward: "1,000 Coins" }] },
    { waktu: "2026-11-19T20:25:00Z", id: "1573071858176364565", mati: true, teks: "NEW CODE: 1KLIKES", kode: [{ code: "1KLIKES", reward: "1,500 Coins" }] },
    { waktu: "2026-11-20T23:53:00Z", id: "1573486535930810591", mati: true, teks: "NEW CODE: \"SORRY\"     +1,500 COINS", kode: [{ code: "SORRY", reward: "1,500 Coins" }] },
    { waktu: "2026-11-20T23:54:00Z", id: "1573486837652127945", mati: true, teks: "NEW CODE: \"1500LIKES\"  +2,000 COINS", kode: [{ code: "1500LIKES", reward: "2,000 Coins" }] },
    { waktu: "2026-11-21T17:08:00Z", id: "1573746969363353782", teks: "NEW CODE: 2KLIKES", kode: [{ code: "2KLIKES" }] },
    { waktu: "2026-11-23T17:54:00Z", id: "1574483338805256204", teks: "NEW CODE: 3KLIKES", kode: [{ code: "3KLIKES" }] },
    { waktu: "2026-11-27T22:28:00Z", id: "1576001691273142343", kanal: "updates", teks: "NEW CODE: BLACKFRIDAY\nRedeem now for 1,000 COINS!", kode: [{ code: "BLACKFRIDAY", reward: "1,000 Coins" }] },
    { waktu: "2026-12-06T14:47:00Z", id: "1579147399505645669", teks: "NEWCODE: “8KLIKES”", kode: [{ code: "8KLIKES" }] },
  ].map(({ id, kanal = "codes", ...e }) => ({ game: "the-phone", platform: "roblox", server: `Zynapse Studio #${kanal}`, dariTeks: true,
    url: `https://discord.com/channels/1531160030081191958/${kanal === "codes" ? "1572631291332001882" : "1569614313881341963"}/${id}`, ...e })),
  // Mechanic Legends — #announcements, #sub-announcements, dan #game-codes (ekspor pemilik situs 21 Des 2026). #game-codes berisi satu pesan yang
  // terus diedit. Versi 21 Des 10:51 UTC: "There are currently no active in game codes", dan ketujuh kode yang pernah ada ditulis "(inactive)",
  // padahal Den dan situs lain masih mencatat beberapa di antaranya aktif → matikanSumber. delaylegends dan newupdatewhodis hanya
  // tercantum di daftar itu, tak pernah diumumkan. Developer menjanjikan kode Candy Cane saat Winter Event rilis (belum rilis saat diekspor).
  { game: "mechanic-legends-wffi", platform: "roblox", waktu: "2026-12-21T10:51:35Z", server: "Mechanic Legends #game-codes", url: "https://discord.com/channels/1491314257126756352/1570145014929948843/1583556112039288853", dariTeks: true, matikanSumber: true,
    teks: "There are currently no active in game codes", kode: [] },
  ...[
    { waktu: "2026-11-14T22:04:30Z", kanal: "sub-announcements", id: "1571284720325500991", teks: "For the meantime go ahead and use code nextupdatehype for some free cash!", kode: [{ code: "nextupdatehype", reward: "free cash" }] },
    { waktu: "2026-11-21T23:18:56Z", kanal: "announcements", id: "1573840169017020559", teks: "Also... go ahead and use the code paintshopupdate for 15000 cash in-game!", kode: [{ code: "paintshopupdate", reward: "15,000 Cash" }] },
    { waktu: "2026-11-29T03:05:07Z", kanal: "announcements", id: "1576433802186850355", teks: "Use code: preauctionhype for $20,000 free!", kode: [{ code: "preauctionhype", reward: "$20,000" }] },
    { waktu: "2026-12-07T18:04:38Z", kanal: "announcements", id: "1579559278186856579", teks: "Till then, use the code `sorryforthewait` for 14,000 Cash!", kode: [{ code: "sorryforthewait", reward: "14,000 Cash" }] },
    { waktu: "2026-12-13T03:10:17Z", kanal: "announcements", id: "1581508535651668093", teks: "Also! Don't forget to use the code \"ROLLRACE\" for $14,999 in-game cash!", kode: [{ code: "ROLLRACE", reward: "$14,999 in-game cash" }] },
    { waktu: "2026-12-18T18:46:38Z", kanal: "game-codes", id: "1583556112039288853", teks: "delaylegends (inactive)\nnewupdatewhodis (inactive)", kode: [{ code: "delaylegends" }, { code: "newupdatewhodis" }] },
  ].map(({ id, kanal, ...e }) => ({ game: "mechanic-legends-wffi", platform: "roblox", server: `Mechanic Legends #${kanal}`, dariTeks: true, mati: true,
    url: `https://discord.com/channels/1491314257126756352/${{ announcements: "1502177517770117251", "sub-announcements": "1555382928861696113", "game-codes": "1570145014929948843" }[kanal]}/${id}`, ...e })),
  // Update Natal, dua kode dalam satu kalimat. Waktunya satu detik sesudah pesan aslinya, supaya
  // hadiah yang benar menang atas bacaan feed yang memasukkan TheBestGift ke hadiah CANDYCANE.
  { game: "mechanic-legends-wffi", platform: "roblox", waktu: "2026-12-22T11:03:35Z", server: "Mechanic Legends #announcements", url: "https://discord.com/channels/1491314257126756352/1502177517770117251/1584889129538289746", dariTeks: true,
    teks: "Use the Code CANDYCANE for 2,500 Candy Canes, and also TheBestGift for $40,000 CASH!", kode: [{ code: "CANDYCANE", reward: "2,500 Candy Canes" }, { code: "TheBestGift", reward: "$40,000 CASH" }] },
  // Ucapan Natal menyebut dua kode yang sama tanpa angka, jadi hadiah dan ejaan dari pengumuman 22 Des dipertahankan.
  { game: "mechanic-legends-wffi", platform: "roblox", waktu: "2026-12-24T16:09:18Z", server: "Mechanic Legends #sub-announcements", url: "https://discord.com/channels/1491314257126756352/1555382928861696113/1585690839454060615", dariTeks: true,
    teks: "And remember to use codes \"candycane\" and \"TheBestGift\" for some in game cash and candy canes!", kode: [{ code: "CANDYCANE", reward: "2,500 Candy Canes" }, { code: "TheBestGift", reward: "$40,000 CASH" }] },
  // Project Bikelife — #update-log, #announcement, dan #codes (ekspor pemilik situs 21 Des 2026). #codes berisi satu pesan bot game yang
  // terus diedit ("Active Codes"): pada 21 Des hanya tercantum 17MVISITS, MERRYCHRISTMAS, dan Mr2MuchMotion, jadi semua kode lain `mati` (OBLOXKZ dan
  // NEWYORK di situs lain masih tercatat aktif). Mr2MuchMotion tak pernah diumumkan dan hadiahnya
  // tak tertulis di sana; "Redeem it for 10 free levels" = tulisan developer di #general, 25 Des 23.50 UTC. Daftar yang sama masih berisi tiga
  // kode itu di ekspor 29 Des (10.25 UTC), jadi `masihAktif` memakai jam itu. Waktunya = saat daftarnya terlihat, bukan saat kodenya terbit. Bikelife Society, Bikelife Netherlands, dan Bikelife Poland adalah game lain.
  ...[
    { waktu: "2026-09-04T00:31:00Z", id: "1545229683874857102", kanal: "announcement", mati: true, teks: "LIMITED CODE - `MOTION`\nUse code `MOTION` in-game to receive:\n$15,000 In-Game Cash\nONLY 350 REDEMPTIONS AVAILABLE!", kode: [{ code: "MOTION", reward: "$15,000 In-Game Cash", batas: 350 }] },
    { waktu: "2026-09-04T13:46:00Z", id: "1545429767807832164", mati: true, teks: "NEW CODE\nCode: PATCH 1.1\nReward: $20,000 In-Game Cash", kode: [{ code: "PATCH 1.1", reward: "$20,000 In-Game Cash" }] },
    { waktu: "2026-09-06T17:53:00Z", id: "1546216817125757078", kanal: "announcement", mati: true, teks: "NEW CODE: `3MILLION`\nREWARD: $15,000 In-Game Cash", kode: [{ code: "3MILLION", reward: "$15,000 In-Game Cash" }] },
    { waktu: "2026-09-06T20:39:00Z", id: "1546258457970213024", mati: true, teks: "Added Code \"UPDATE\" - $10,000 In-Game Cash.\nAdded Code \"BIGMOTION\" - 10 Free Levels. | 350 Uses Only!", kode: [{ code: "UPDATE", reward: "$10,000 In-Game Cash" }, { code: "BIGMOTION", reward: "10 Free Levels", batas: 350 }] },
    { waktu: "2026-09-07T17:48:00Z", id: "1546577869122048043", mati: true, teks: "NEW CODE\nCode: WELOVEACE\nReward: $15,000 In-Game Cash", kode: [{ code: "WELOVEACE", reward: "$15,000 In-Game Cash" }] },
    { waktu: "2026-09-08T18:50:00Z", id: "1546955828580458537", mati: true, teks: "Added Code \"CREWS\" - 5 Free Levels. | 200 Uses Only!", kode: [{ code: "CREWS", reward: "5 In-Game Levels", batas: 200 }] },
    { waktu: "2026-09-11T15:51:00Z", id: "1547998096359686215", kanal: "announcement", mati: true, teks: "NEVERFORGET - +5 Levels\n911 - +$10,000 In-Game Cash\nBoth codes are limited to only 500 redemptions each.", kode: [{ code: "NEVERFORGET", reward: "+5 Levels", batas: 500 }, { code: "911", reward: "+$10,000 In-Game Cash", batas: 500 }] },
    { waktu: "2026-09-15T02:54:00Z", id: "1549252106211426305", mati: true, teks: "NEW CODE\nCode: STOPDAHACKERS\nReward: $20,000 In-Game Cash", kode: [{ code: "STOPDAHACKERS", reward: "$20,000 In-Game Cash" }] },
    { waktu: "2026-10-01T20:35:00Z", id: "1555317214318559293", mati: true, teks: "NEW CODE\nCode: EVENTS\nReward: $20,000 In-Game Cash", kode: [{ code: "EVENTS", reward: "$20,000 In-Game Cash" }] },
    { waktu: "2026-10-06T04:01:00Z", id: "1556879043314450563", mati: true, teks: "NEW CODE\nCode: PBL4L\nReward: $20,000 In-Game Cash\nCode: TRAILMAP\nReward: $20,000 In-Game Cash", kode: [{ code: "PBL4L", reward: "$20,000 In-Game Cash" }, { code: "TRAILMAP", reward: "$20,000 In-Game Cash" }] },
    { waktu: "2026-10-15T03:07:00Z", id: "1560127054869954612", mati: true, teks: "NEW CODE\nCode: HALLOWEENUPDATE\nReward: $10,000 In-Game Cash\nCode: GHOSTRIDER\nReward: 10 In-Game Levels", kode: [{ code: "HALLOWEENUPDATE", reward: "$10,000 In-Game Cash" }, { code: "GHOSTRIDER", reward: "10 In-Game Levels" }] },
    { waktu: "2026-10-25T16:28:00Z", id: "1563952528440168471", mati: true, teks: "NEW CODE\nCode: PBLFORLIFE\nReward: $10,000 In-Game Cash\nCode: 70KCOMMUNITYSERVER\nReward: $10,000 In-Game Cash", kode: [{ code: "PBLFORLIFE", reward: "$10,000 In-Game Cash" }, { code: "70KCOMMUNITYSERVER", reward: "$10,000 In-Game Cash" }] },
    { waktu: "2026-11-10T12:38:00Z", id: "1569692603639668849", mati: true, teks: "NEW CODE\nCode: CUSTOMIZABLETRICKS\nReward: $10,000 In-Game Cash\nCode: 70THANNIVERSARY\nReward: $10,000 In-Game Cash", kode: [{ code: "CUSTOMIZABLETRICKS", reward: "$10,000 In-Game Cash" }, { code: "70THANNIVERSARY", reward: "$10,000 In-Game Cash" }] },
    { waktu: "2026-11-15T08:03:00Z", id: "1571435430832767041", mati: true, teks: "NEW CODE\nCode: OBLOXKZ\nReward: $10,000 In-Game Cash\nCode: NEWYORK\nReward: $10,000 In-Game Cash", kode: [{ code: "OBLOXKZ", reward: "$10,000 In-Game Cash" }, { code: "NEWYORK", reward: "$10,000 In-Game Cash" }] },
    // "Valid until 11:59 PM EST" pada 26 Nov = 27 Nov 04:59 UTC.
    { waktu: "2026-11-26T16:53:00Z", id: "1575555080936095889", kanal: "announcement", berlaku: "2026-11-27T04:59:00Z", teks: "New Code: `THANKSGIVING2026` (Valid until 11:59 PM EST)\nReward: $25,000 In-Game Cash", kode: [{ code: "THANKSGIVING2026", reward: "$25,000 In-Game Cash" }] },
    { waktu: "2026-11-28T18:35:00Z", id: "1576305455922286744", mati: true, teks: "NEW CODE\nCode: 50THANNIVERSARY\nReward: $10,000 In-Game Cash", kode: [{ code: "50THANNIVERSARY", reward: "$10,000 In-Game Cash" }] },
    { waktu: "2026-12-13T14:43:00Z", id: "1581682866188976260", masihAktif: "2026-12-29T10:25:00Z", teks: "NEW CODE\nCode: 17MVISITS\nReward: $20,000 In-Game Cash\nCode: MERRYCHRISTMAS\nReward: 5 Ingame Levels", kode: [{ code: "17MVISITS", reward: "$20,000 In-Game Cash" }, { code: "MERRYCHRISTMAS", reward: "5 Ingame Levels" }] },
    { waktu: "2026-12-21T17:42:00Z", id: "1553168093264740413", kanal: "codes", masihAktif: "2026-12-29T10:25:00Z", teks: "Project Bikelife • Active Codes\n17MVISITS\nMERRYCHRISTMAS\nMr2MuchMotion", kode: [{ code: "Mr2MuchMotion", reward: "10 Free Levels" }] },
  ].map(({ id, kanal = "update-log", ...e }) => ({ game: "project-bikelife", platform: "roblox", server: `Project Bikelife #${kanal}`, url: `https://discord.com/channels/1515766175471112323/${{ announcement: "1515766176171561050", codes: "1545434511632769024" }[kanal] ?? "1515766176624410861"}/${id}`, dariTeks: true, ...e })),
  // Blind But Dangerous — #updates dan #codes (ekspor pemilik situs 21 Des 2026). Tak ada batas waktu yang tertulis; `mati` = developer
  // sendiri menulis kodenya habis di log sesudahnya. FIXUPDATE2, 1KLIKES, DUMBOWNER, dan AISLOPLOVER cuma disebut saat sudah habis, jadi tidak
  // dimasukkan. Kode like otomatis tiap 500 like (4KLIKES, 4500LIKES) tak pernah diposting satu per satu. Mata uangnya coins, lalu tix sejak Nov.
  { game: "blind-but-dangerous", platform: "roblox", waktu: "2026-10-22T20:25:00Z", server: "nexus #updates", url: "https://discord.com/channels/1562633089761415239/1562857877297954987/1562924839298142260", mati: true, dariTeks: true,
    teks: "new features\n* settings: added a codes field.\n\ncodes:\n\nFIXUPDATE / RELEASE", kode: [{ code: "FIXUPDATE" }, { code: "RELEASE" }] },
  { game: "blind-but-dangerous", platform: "roblox", waktu: "2026-10-23T04:15:00Z", server: "nexus #updates", url: "https://discord.com/channels/1562633089761415239/1562857877297954987/1563043149083971705", mati: true, dariTeks: true,
    teks: "CODES\nMEGAPHONE (250 coins)", kode: [{ code: "MEGAPHONE", reward: "250 Coins" }] },
  { game: "blind-but-dangerous", platform: "roblox", waktu: "2026-10-24T03:42:00Z", server: "nexus #updates", url: "https://discord.com/channels/1562633089761415239/1562857877297954987/1563397153467138059", mati: true, dariTeks: true,
    teks: "CODES\nRELEASE, FIXUPDATE2 and FIXUPDATE have expired, MEGAPHONE still works\nnew code : HEAVYFIX", kode: [{ code: "HEAVYFIX" }] },
  { game: "blind-but-dangerous", platform: "roblox", waktu: "2026-10-24T15:52:00Z", server: "nexus #updates", url: "https://discord.com/channels/1562633089761415239/1562857877297954987/1563580999181275360", mati: true, dariTeks: true,
    teks: "CODES\nMEGAPHONE has expired, HEAVYFIX still works\nnew code : 200LIKES", kode: [{ code: "200LIKES" }] },
  { game: "blind-but-dangerous", platform: "roblox", waktu: "2026-10-24T23:21:00Z", server: "nexus #updates", url: "https://discord.com/channels/1562633089761415239/1562857877297954987/1563693931089231924", mati: true, dariTeks: true,
    teks: "codes\nheavyfix has expired\nnew code : goingdark (200 coins)", kode: [{ code: "GOINGDARK", reward: "200 Coins" }] },
  { game: "blind-but-dangerous", platform: "roblox", waktu: "2026-10-25T06:30:00Z", server: "nexus #updates", url: "https://discord.com/channels/1562633089761415239/1562857877297954987/1563801821502373969", mati: true, dariTeks: true,
    teks: "codes\n* new code: MOBILEFIX (200 coins)\n\nlikes\n* new code: 350LIKES", kode: [{ code: "MOBILEFIX", reward: "200 Coins" }, { code: "350LIKES" }] },
  { game: "blind-but-dangerous", platform: "roblox", waktu: "2026-10-26T08:20:00Z", server: "nexus #updates", url: "https://discord.com/channels/1562633089761415239/1562857877297954987/1564191862733148201", mati: true, dariTeks: true,
    teks: "codes\nGOINGDARK and 350LIKES have expired\nnew code : 500LIKES (300 coins)", kode: [{ code: "500LIKES", reward: "300 Coins" }] },
  { game: "blind-but-dangerous", platform: "roblox", waktu: "2026-10-31T04:40:00Z", server: "nexus #updates", url: "https://discord.com/channels/1562633089761415239/1562857877297954987/1565948585600622643", mati: true, dariTeks: true,
    teks: "codes\n\n* 1250LIKES (1000 coins) : last manual like code, it expires at 1500 likes when the automatic codes start\n* BIGUPD is still active\n* 1KLIKES and DUMBOWNER have expired", kode: [{ code: "1250LIKES", reward: "1,000 Coins" }, { code: "BIGUPD" }] },
  { game: "blind-but-dangerous", platform: "roblox", waktu: "2026-11-01T09:24:00Z", server: "nexus #updates", url: "https://discord.com/channels/1562633089761415239/1562857877297954987/1566382471191330848", dariTeks: true,
    teks: "codes\n\n* 1250LIKES has expired\n* BIGUPD is still active\n* LILFIX is up now", kode: [{ code: "LILFIX" }] },
  { game: "blind-but-dangerous", platform: "roblox", waktu: "2026-11-05T01:12:50Z", server: "nexus #codes", url: "https://discord.com/channels/1562633089761415239/1562986352641970276/1567708239653634139", dariTeks: true,
    teks: "LITTLEFIXUPDATE", kode: [{ code: "LITTLEFIXUPDATE" }] },
  { game: "blind-but-dangerous", platform: "roblox", waktu: "2026-11-07T03:49:51Z", server: "nexus #codes", url: "https://discord.com/channels/1562633089761415239/1562986352641970276/1568472527028879441", dariTeks: true,
    teks: "2MVISITS", kode: [{ code: "2MVISITS" }] },
  { game: "blind-but-dangerous", platform: "roblox", waktu: "2026-11-13T18:23:16Z", server: "nexus #codes", url: "https://discord.com/channels/1562633089761415239/1562986352641970276/1570866657201619077", dariTeks: true,
    teks: "4MVISITS\nHL2LARP\nBUGPATCH", kode: [{ code: "4MVISITS" }, { code: "HL2LARP" }, { code: "BUGPATCH" }] },
  { game: "blind-but-dangerous", platform: "roblox", waktu: "2026-11-17T00:12:21Z", server: "nexus #codes", url: "https://discord.com/channels/1562633089761415239/1562986352641970276/1572041670122410170", mati: true, dariTeks: true,
    teks: "REWORKTIME", kode: [{ code: "REWORKTIME" }] },
  { game: "blind-but-dangerous", platform: "roblox", waktu: "2026-11-19T23:20:00Z", server: "nexus #updates", url: "https://discord.com/channels/1562633089761415239/1562857877297954987/1573115831301308469", mati: true, dariTeks: true,
    teks: "### CODES\n* new code : MAGIKALGIRL (400 tix)", kode: [{ code: "MAGIKALGIRL", reward: "400 Tix" }] },
  { game: "blind-but-dangerous", platform: "roblox", waktu: "2026-12-05T19:41:00Z", server: "nexus #updates", url: "https://discord.com/channels/1562633089761415239/1562857877297954987/1578858769226661979", dariTeks: true,
    teks: "## CODES\nnew code : LONGTIMENOSEE (1,000 tix)\nREWORKTIME, AISLOPLOVER and MAGIKALGIRL expired", kode: [{ code: "LONGTIMENOSEE", reward: "1,000 Tix" }] },
  { game: "blind-but-dangerous", platform: "roblox", waktu: "2026-12-11T18:06:00Z", server: "nexus #updates", url: "https://discord.com/channels/1562633089761415239/1562857877297954987/1581009362141446155", dariTeks: true,
    teks: "## CODES\nnew code : UPDATEYIPEE (1,000 tix)", kode: [{ code: "UPDATEYIPEE", reward: "1,000 Tix" }] },
  { game: "blind-but-dangerous", platform: "roblox", waktu: "2026-12-17T18:12:00Z", server: "nexus #codes", url: "https://discord.com/channels/1562633089761415239/1562986352641970276/1583185022846894262", dariTeks: true,
    teks: "10MVISITS", kode: [{ code: "10MVISITS" }] },
  // +1 Power Fruit Evolution — #announcements dan #codes (ekspor pemilik situs 21 Des 2026). Tak ada batas waktu yang tertulis.
  // SECRETCODE, WELCOME5000, dan POWER diposting ulang di #codes 8 Nov; yang dipakai pengumuman pertamanya. WORLD4 dan WORLD6
  // di situs lain tidak tercantum di sini, jadi dibiarkan ikut aturan biasa.
  { game: "1-power-fruit-evolution", platform: "roblox", waktu: "2026-10-26T05:15:43Z", server: "+1 Power Fruit Evolution #announcements", url: "https://discord.com/channels/1562810587702886520/1562855408971022456/1564145482417307711", dariTeks: true,
    teks: "`SECRETCODE` → Gold + 3 Seeds\n`WELCOME5000` → 5,000 Gold\n`POWER` → 7,500 Power", kode: [{ code: "SECRETCODE", reward: "Gold + 3 Seeds" }, { code: "WELCOME5000", reward: "5,000 Gold" }, { code: "POWER", reward: "7,500 Power" }] },
  { game: "1-power-fruit-evolution", platform: "roblox", waktu: "2026-10-31T14:06:57Z", server: "+1 Power Fruit Evolution #announcements", url: "https://discord.com/channels/1562810587702886520/1562855408971022456/1566091112299364384", dariTeks: true,
    teks: "FREE CODES\nRedeem them at the bottom of the Shop!\n`WORLD2` · `SUMMON`", kode: [{ code: "WORLD2" }, { code: "SUMMON" }] },
  { game: "1-power-fruit-evolution", platform: "roblox", waktu: "2026-11-09T02:46:22Z", server: "+1 Power Fruit Evolution #codes", url: "https://discord.com/channels/1562810587702886520/1567927719247880272/1569181329642365051", dariTeks: true,
    teks: "WORLD3\nSCROLLS\nSEEDS", kode: [{ code: "WORLD3" }, { code: "SCROLLS" }, { code: "SEEDS" }] },
  { game: "1-power-fruit-evolution", platform: "roblox", waktu: "2026-11-14T17:28:32Z", server: "+1 Power Fruit Evolution #codes", url: "https://discord.com/channels/1562810587702886520/1567927719247880272/1571215273388937337", dariTeks: true,
    teks: "WORLD5\nGRANDLADY", kode: [{ code: "WORLD5" }, { code: "GRANDLADY" }] },
  { game: "1-power-fruit-evolution", platform: "roblox", waktu: "2026-11-21T20:06:32Z", server: "+1 Power Fruit Evolution #codes", url: "https://discord.com/channels/1562810587702886520/1567927719247880272/1573791747501199431", dariTeks: true,
    teks: "SEATRIALS\nENDLESS\nAWAKENING", kode: [{ code: "SEATRIALS" }, { code: "ENDLESS" }, { code: "AWAKENING" }] },
  { game: "1-power-fruit-evolution", platform: "roblox", waktu: "2026-11-28T14:45:15Z", server: "+1 Power Fruit Evolution #codes", url: "https://discord.com/channels/1562810587702886520/1567927719247880272/1576247611932024832", dariTeks: true,
    teks: "SETSAIL\nUNCHARTED\nMECHA", kode: [{ code: "SETSAIL" }, { code: "UNCHARTED" }, { code: "MECHA" }] },
  { game: "1-power-fruit-evolution", platform: "roblox", waktu: "2026-12-17T14:28:09Z", server: "+1 Power Fruit Evolution #codes", url: "https://discord.com/channels/1562810587702886520/1567927719247880272/1583128675099091158", dariTeks: true,
    teks: "NEW CODES!\nWORLD10\n55KLIKES\nHAKIPACK", kode: [{ code: "WORLD10" }, { code: "55KLIKES" }, { code: "HAKIPACK" }] },
  // Kizuna — #announcements dan #update-logs (ekspor pemilik situs 22 Des 2026), dicocokkan dengan kizunahigh.com/codes ("Straight from the
  // game, so this list is always current", screenshot pemilik situs 22 Des 2026; situs itu menolak bot, jadi tidak dibaca otomatis). Daftar itu
  // yang menang: MERRYCHRISTMAS dan RIPMYWIFI masih aktif ("ENDS IN 4D 14H") walau di Discord tertulis sampai 20 Des 07:23 UTC, THANKSGIVING
  // sudah berakhir 28 Nov, dan 32 kode lain EXPIRED. Hadiah yang tak disebut di Discord diambil dari sana. `endsAt` = jam dari Discord; tanpa jam
  // pasti → `mati`. CONTENTCREATOR (150 rerolls tiap minggu) tertulis CONTENT CREATORS ONLY, jadi tidak dimasukkan.
  ...[
    { waktu: "2026-11-14T13:29:27Z", id: "1571155103761698847", teks: "Use code RELEASE for 100 free rerolls until November 21st.", kode: [{ code: "RELEASE", reward: "100 Rerolls", endsAt: "2026-11-21T23:59:59Z" }] },
    { waktu: "2026-11-14T16:55:54Z", id: "1571207059179831397", teks: "EARLYBIRD: 50 free rerolls\nOnly available during the first 30 minutes after release.", kode: [{ code: "EARLYBIRD", reward: "50 Rerolls", endsAt: "2026-11-14T18:45:00Z" }] },
    { waktu: "2026-11-14T17:44:25Z", id: "1571219268576616531", mati: true, teks: "New code! : SORRYFORDELAY\nExtended EARLYBIRD code to <t:1794681900:f>", kode: [{ code: "SORRYFORDELAY", reward: "30 Rerolls" }] },
    { waktu: "2026-11-15T16:23:21Z", id: "1571561255771045969", kanal: "update-logs", teks: "new code: 100KVISITS\n50 free rerolls for 100k visits, till nov 21.", kode: [{ code: "100KVISITS", reward: "50 Rerolls", endsAt: "2026-11-21T23:59:59Z" }] },
    { waktu: "2026-11-15T19:38:58Z", id: "1571610484443058307", kanal: "update-logs", teks: "EACLOSURE gives early access players 100 rerolls till nov 22, even if your role changed since.", kode: [{ code: "EACLOSURE", reward: "100 Rerolls (early access players)", endsAt: "2026-11-22T23:59:59Z" }] },
    { waktu: "2026-11-21T18:44:13Z", id: "1573771032232206460", kanal: "update-logs", teks: "new code: LOVEKIZUNA\n150 free rerolls till nov 28", kode: [{ code: "LOVEKIZUNA", reward: "150 Rerolls", endsAt: "2026-11-28T23:59:59Z" }] },
    { waktu: "2026-11-21T18:49:28Z", id: "1573772353475969194", teks: "EARLYUPD1 - Available until <t:1795288500:f>, come get it before it expires", kode: [{ code: "EARLYUPD1", reward: "30 Rerolls", endsAt: "2026-11-21T19:15:00Z" }] },
    { waktu: "2026-11-24T20:15:30Z", id: "1574881169785233409", mati: true, teks: "USE CODE THANKSGIVINGDELAYIHATEKIZUNA WHILE YOU WAIT", kode: [{ code: "THANKSGIVINGDELAYIHATEKIZUNA", reward: "50 Rerolls" }] },
    { waktu: "2026-11-24T20:32:56Z", id: "1574885556138016770", kanal: "update-logs", teks: "new code: THANKSGIVING\n100 free rerolls till dec 1", kode: [{ code: "THANKSGIVING", reward: "100 Rerolls", endsAt: "2026-11-28T19:59:59Z" }] },
    { waktu: "2026-11-25T02:00:34Z", id: "1574968006692311125", teks: "NEW CODE INFINITELOOP (70 RRs, lasts 45mins)", kode: [{ code: "INFINITELOOP", reward: "70 Rerolls", endsAt: "2026-11-25T02:45:34Z" }] },
    { waktu: "2026-11-28T19:04:50Z", id: "1576312935544787110", kanal: "update-logs", teks: "new codes: GAKURANMOGGED and MBFORDELAY\n100 and 20 free rerolls till <t:1796335199:f>", kode: [{ code: "GAKURANMOGGED", reward: "100 Rerolls", endsAt: "2026-12-03T21:59:59Z" }, { code: "MBFORDELAY", reward: "20 Rerolls", endsAt: "2026-12-03T21:59:59Z" }] },
    { waktu: "2026-11-28T19:30:15Z", id: "1576319332273881312", kanal: "update-logs", teks: "extra update code btw expires at <t:1795896000:f>\n\nNOTSOEARLYBIRD", kode: [{ code: "NOTSOEARLYBIRD", reward: "25 Rerolls", endsAt: "2026-11-28T20:00:00Z" }] },
    { waktu: "2026-11-30T15:40:13Z", id: "1576986219563450531", teks: "Use code SORRYFORRESTART for 50 re rolls expires in 2 hours", kode: [{ code: "SORRYFORRESTART", reward: "50 Rerolls", endsAt: "2026-11-30T17:40:13Z" }] },
    { waktu: "2026-12-05T19:04:51Z", id: "1578849653846450337", kanal: "update-logs", teks: "SNOWUPDATE and 2MILVISITS give 50 and 40 free rerolls till <t:1796939999:f>\nEARLYTOTHESNOW gives 30 free rerolls but only till <t:1796499900:f>, so be quick",
      kode: [{ code: "SNOWUPDATE", reward: "50 Rerolls", endsAt: "2026-12-10T21:59:59Z" }, { code: "2MILVISITS", reward: "40 Rerolls", endsAt: "2026-12-10T21:59:59Z" }, { code: "EARLYTOTHESNOW", reward: "30 Rerolls", endsAt: "2026-12-05T19:45:00Z" }] },
    { waktu: "2026-12-11T18:22:41Z", id: "1581013372936265779", mati: true, teks: "use code IGLOOMISCALCULATION", kode: [{ code: "IGLOOMISCALCULATION", reward: "30 Rerolls" }] },
    { waktu: "2026-12-11T19:54:50Z", id: "1581036561103851631", teks: "As a sorry for the wait, use code IWAITEDFORTHIS for 50 rerolls before the update drops", kode: [{ code: "IWAITEDFORTHIS", reward: "50 Rerolls", endsAt: "2026-12-12T23:19:02Z" }] },
    { waktu: "2026-12-12T23:39:58Z", id: "1581455608027283560", mati: true, kanal: "update-logs", teks: "Live Kizuna redeem codes, straight from the game: SORRYFORTHEWAIT (30 rerolls), WHOPUTTHATBLOCKTHERE (20 rerolls), 50KMEMBERS (50 rerolls), HOLIDAYUPDATE (50 rerolls), CONTENTCREATOR (150 rerolls)",
      kode: [{ code: "HOLIDAYUPDATE", reward: "50 Rerolls" }, { code: "50KMEMBERS", reward: "50 Rerolls" }, { code: "SORRYFORTHEWAIT", reward: "30 Rerolls" }, { code: "WHOPUTTHATBLOCKTHERE", reward: "20 Rerolls" }] },
    { waktu: "2026-12-20T03:57:24Z", id: "1584057106783539336", kanal: "update-logs", teks: "new code: MERRYCHRISTMAS\n70 free rerolls till <t:1797751427:f>\nnew code: RIPMYWIFI\n30 free rerolls till <t:1797751427:f>\nnew code: ALWAYSDELAYING\n20 free rerolls till <t:1797751427:f>",
      kode: [{ code: "MERRYCHRISTMAS", reward: "70 Rerolls", endsAt: "2026-12-26T22:25:00Z" }, { code: "RIPMYWIFI", reward: "30 Rerolls", endsAt: "2026-12-26T22:25:00Z" }, { code: "ALWAYSDELAYING", reward: "20 Rerolls", endsAt: "2026-12-20T07:23:47Z" }] },
    // Batas pertama untuk dua kode lama, batas kedua hanya untuk LATECHRISTMAS (21:47 UTC: "u have 1 hour 13 min to redeem the old upd codes though").
    { waktu: "2026-12-26T21:38:42.771Z", id: "1586498519521431623", teks: "codes: MERRYCHRISTMAS, RIPMYWIFI and LATECHRISTMAS\n70 and 30 free rerolls till <t:1798326000:f>\n120 free rerolls till <t:1798927199:f>, redeem them in the codes page of the menu",
      kode: [{ code: "MERRYCHRISTMAS", reward: "70 Rerolls", endsAt: "2026-12-26T23:00:00Z" }, { code: "RIPMYWIFI", reward: "30 Rerolls", endsAt: "2026-12-26T23:00:00Z" }, { code: "LATECHRISTMAS", reward: "120 Rerolls", endsAt: "2027-01-02T21:59:59Z" }] },
    // Batas pertama untuk HAPPYNEWYEARS (100), batas kedua untuk LATECHRISTMAS (120, sama dengan pengumuman 26 Des). Bot memakai batas pertama untuk keduanya.
    { waktu: "2026-12-31T20:02:51Z", id: "1588286332646461441", kanal: "update-logs", teks: "codes: HAPPYNEWYEARS and LATECHRISTMAS\n100 free rerolls till <t:1799359199:f> and 120 till <t:1798927199:f>, redeem them in the codes page of the menu",
      kode: [{ code: "HAPPYNEWYEARS", reward: "100 Rerolls", endsAt: "2027-01-07T21:59:59Z" }, { code: "LATECHRISTMAS", reward: "120 Rerolls", endsAt: "2027-01-02T21:59:59Z" }] },
  ].map(({ id, kanal = "announcements", ...e }) => ({ game: "kizuna", platform: "roblox", server: `Kizuna #${kanal}`, dariTeks: true,
    url: `https://discord.com/channels/1534551286375120979/${kanal === "announcements" ? "1534697065165361194" : "1534551290552516690"}/${id}`, ...e })),
  // Hanya tercantum di daftar EXPIRED situs resminya; waktunya = tanggal berakhir di sana, bukan tanggal terbit.
  ...[["2026-10-18", "EARLYACCESSOMG", 150], ["2026-10-26", "SOCCEROMG", 50], ["2026-11-02", "LAGFIXES", 30], ["2026-11-03", "VERITY", 100], ["2026-11-09", "EAUPDATE", 100],
    ["2026-11-21", "5MINCRASHCODE", 50], ["2026-12-17", "SNOWEDIN", 20], ["2026-12-22", "SLEDSEASON", 50],
  ].map(([tgl, code, n]) => ({ game: "kizuna", platform: "roblox", waktu: `${tgl}T00:00:00Z`, server: "kizunahigh.com/codes", url: "https://kizunahigh.com/codes", mati: true, dariTeks: true,
    teks: `EXPIRED\n${code}\n${n} REROLLS`, kode: [{ code, reward: `${n} Rerolls` }] })),
  // Ability Craft — #codes (ekspor pemilik situs 22 Des 2026). Masa berlakunya dari gambar panel kode developer di #server-announcements,
  // 20 Des 00:12 UTC: "On, ends in 6d 19h" = antara 19:12 dan 20:12 UTC tanggal 26 → dipakai yang paling awal. Kode kedua (20 Des) harus
  // dicari pemain di lobby dan hurufnya tak pernah ditulis di Discord, jadi TIDAK dicatat.
  { game: "ability-craft", platform: "roblox", waktu: "2026-12-19T19:23:43Z", server: "Ability Craft #codes", url: "https://discord.com/channels/1574625832016678944/1578183676036915230/1583927835167555776", dariTeks: true, berlaku: "2026-12-26T19:12:00Z",
    teks: "As promised, use code `HYPE26` for 5 free Hype Packs!\nredeem hype packs in the Shop", kode: [{ code: "HYPE26", reward: "5 Hype Packs" }] },
  // Skibidi Tower Defense — #announcements, #sub-news, #update-log (ekspor pemilik situs 25 Des 2026; #codes belum diekspor). "superbased"
  // cuma tertulis di Story Instagram denisbased, yang ditautkan developer di #sub-news sebagai "EXCLUSIVE 1000 SNOWFLAKE CODE"; Story-nya
  // difoto pemilik situs 25 Des 2026 ±11.40 UTC, 5 jam sesudah tayang. Tak ada masa berlaku yang disebut.
  ...[
    { waktu: "2026-12-25T05:52:04Z", kanal: "s", id: "1585897903891808346", kode: [["superbased", "1000 Snowflakes"]],
      teks: "EXCLUSIVE 1000 SNOWFLAKE CODE: https://www.instagram.com/denisbased\nI'm posting a code on my instagram story for 1k snowflakes, so give a brotha a follow\n[Instagram Story] superbased" },
    { waktu: "2026-12-24T18:11:12Z", kanal: "a", id: "1585721527377330298", kode: [["CHRISTMAS2026", "1,000 Snowflakes"]],
      teks: "MERRY CHRISTMAS EVERYONE!\nUSE CODE CHRISTMAS2026 FOR 1,000 SNOWFLAKES!" },
    { waktu: "2025-12-21T18:26:23Z", kanal: "u", id: "1452366654410461234", kode: [["SORRY", "2500 gems"]],
      teks: "also i added a code, SORRY which gives u 2500 gems cause i mistyped coins instead of gems" },
    { waktu: "2025-04-26T03:47:00Z", kanal: "a", id: "1365534750638342214", kode: [["FINALHOUR", "500 gems"]], teks: "In the meantime, use code FINALHOUR for 500 gems" },
    { waktu: "2025-04-08T21:24:00Z", kanal: "a", id: "1359277815559618722", kode: [["sinisterguy", "Sinister Guy"]],
      teks: "Just an update, make sure to grab the sinister guy now using this code:\n`sinisterguy`\nremember, he is a very sinister guy so you can only get him until <t:1744167600:f>" },
    { waktu: "2025-04-05T20:39:00Z", kanal: "a", id: "1358179199298310284", kode: [["LASTDELAY", "gems"]], teks: "In the meantime: use code LASTDELAY for some gems!" },
    { waktu: "2025-03-26T23:47:00Z", kanal: "a", id: "1354602785227800687", kode: [["0404", "Clovers"]],
      teks: "In the meantime, use code 0404 to get a bunch of clovers for the event before it goes away." },
    { waktu: "2025-03-02T02:43:00Z", kanal: "a", id: "1345587208983150612", kode: [["thankyou"], ["weareback"]],
      teks: 'I got two codes, "thankyou" and "weareback". You may enter codes using the codes tab in the rewards menu. You must have a certain amount of wins in-game before redeeming.' },
    { waktu: "2024-09-27T07:30:00Z", kanal: "a", id: "1289126907882901555", kode: [["400klikes"], ["sinister"]], teks: "New Codes\n* `400klikes`\n* `sinister`" },
    { waktu: "2024-06-29T13:18:00Z", kanal: "a", id: "1256599760404615200", kode: [["1MILMEMBERS", "50 gems"], ["G4L4XY3V3NT", "50 gems"], ["BUGSFIXED", "50 gems"]],
      teks: "New Codes\n* 1MILMEMBERS - 50 gems\n* G4L4XY3V3NT - 50 gems\n* BUGSFIXED - 50 gems" },
  ].map(({ waktu, kanal, id, kode, teks }) => {
    const [k, n] = { a: ["1178627714748522536", "announcements"], s: ["1182757236687245362", "sub-news"], u: ["1444946783057743903", "update-log"] }[kanal];
    return { game: "skibidi-tower-defense", platform: "roblox", waktu, server: `Skibidi Tower Defense #${n}`, dariTeks: true, url: `https://discord.com/channels/1178626048821313586/${k}/${id}`, teks,
      kode: kode.map(([code, reward = null]) => ({ code, reward })) };
  }),
  // Fish for Secret Animals — #〔🏷️〕codes (ekspor pemilik situs 25 dan 30 Des 2026; Beebom mencatat ke-20 kodenya aktif pada 30 Des). Developer tak menulis hadiah maupun masa berlaku. Ejaannya
  // persis dari postingan ("Update4", "GhostSea", "Pirates"). `masihAktif`: Beebom (24 Des), TechWiser, dan RoCodes (25 Des) masih mencatat
  // keenam belasnya aktif; hanya satu situs yang menulis TREASURY mati 9 Des (disebut di catatannya). Hadiah FISHFORANIMALS dari empat situs
  // yang sepakat (RoCodes cuma mencatat Jackpot Bait-nya); hadiah lain dibiarkan mengikuti pelacak.
  ...[
    { waktu: "2026-11-20T07:04:07Z", id: "1573232457862484110", teks: "FISHFORANIMALS", hadiah: { FISHFORANIMALS: "3 Rainbow Worms and 1 Jackpot Bait" } },
    { waktu: "2026-11-21T15:25:39Z", id: "1573721061550465178", teks: "UPDATE3\nANOMALYSEA\nTREASURY" },
    { waktu: "2026-11-28T20:42:15Z", id: "1576337450673115319", teks: "Update4\nGhostSea\nPirates" },
    { waktu: "2026-12-06T15:21:21Z", id: "1579155798657859676", teks: "UPDATE5\nFROZEN\nLEGENDS" },
    { waktu: "2026-12-12T14:05:42Z", id: "1581311088597803131", teks: "UPDATE6\nMEGAFISH\nKRAKEN" },
    { waktu: "2026-12-20T02:35:52Z", id: "1584036589359726654", teks: "SANTA\nCHRISTMAS\nSNOWDAY" },
    { waktu: "2026-12-26T15:04:47Z", id: "1586399384034091240", teks: "BOOM\nROCKET\nFIREWORKS\nSPARKLER" },
  ].map(({ waktu, id, teks, hadiah = {} }) => ({
    game: "fish-for-secret-animals", platform: "roblox", server: "Fish for Secret Animals #codes", dariTeks: true, masihAktif: "2026-12-30T09:06:00Z", waktu, teks,
    url: `https://discord.com/channels/1572449401169772596/1573232393190514728/${id}`,
    kode: teks.split("\n").map((code) => ({ code, ...(hadiah[code] ? { reward: hadiah[code] } : {}) })),
  })),
  // Road to Area 51 — #announcements (ekspor pemilik situs 25 Des 2026). Developernya tak menulis hadiah maupun masa berlaku. Tiga kode
  // 6 Des sudah dicatat mati oleh tiga situs lain. Pengumuman 19 Des menulis XMASSNOW, tapi enam situs mencatat XMASSMOKE (knalpot salju)
  // di tempat yang sama: kemungkinan salah ketik, jadi XMASSNOW tidak dijadikan kode sendiri, cuma disebut di catatan ejaannya.
  // `masihAktif` kode 24 Des: RoCodes dan Beebom masih mencatatnya aktif 25 Des; Den menghapusnya karena menyajikan halaman kosong ke bot.
  ...[
    { waktu: "2026-12-06T21:17:12Z", id: "1579245351699746849", mati: true, kode: ["LAUNCH30", "OGFLAG", "MORESTAMPS"], teks: "We have some codes for you guys to use be sure to be in a new server and in the group to use:\n\nLAUNCH30\n\nOGFLAG\n\nMORESTAMPS" },
    { waktu: "2026-12-12T22:01:10Z", id: "1581430740351058133", kode: ["100KLAUNCH", "THANKYOU", "UPD51"], teks: "We have some codes for you guys to say thank you for all of the support so far!\n\n100KLAUNCH\nTHANKYOU\nUPD51" },
    { waktu: "2026-12-19T22:01:58Z", id: "1583967658033025116", kode: ["XMASPT1", "XMASFLAG", "HAPPYXMAS", "100M"], teks: "We have some codes for you guys to say thank you for all of the support so far!\n\nXMASPT1\nXMASFLAG\nXMASSNOW\nHAPPYXMAS\n100M" },
    { waktu: "2026-12-24T22:01:41Z", id: "1585779525005082755", masihAktif: "2026-12-25T11:57:00Z", kode: ["MERRYXMAS", "NORTHPOLE", "XMASFLAG"], teks: "We have some codes for you guys to say thank you for all of the support so far!\n\nMERRYXMAS\nNORTHPOLE\nXMASFLAG" },
  ].map(({ id, kode, ...e }) => ({
    game: "road-to-area-51", platform: "roblox", server: "Road to Area 51 #announcements", dariTeks: true, ...e,
    url: `https://discord.com/channels/1575963981313474720/1575966903778672691/${id}`, kode: kode.map((code) => ({ code })),
  })),
  // Meme Defense — #codes, #announcements, #general (ekspor pemilik situs 27 Des 2026). Kode rilis dimatikan developer sesudah 24 jam.
  // Empat kode rilisnya tak pernah ditulis di Discord ("in the WIKI UI"): nama dan hadiahnya dari Beebom, dan ikut mati menurut
  // kalimat yang sama (penulisnya bicara sebagai developer di #general; pemain melaporkan semua kode ditolak sejak 26 Des 14.08 UTC).
  // Hadiah ROBLOXISSUE dari gambar tombol Redeem yang diunggah developer 25 Des 10.34 UTC (gem x1K, trait shard x10).
  ...[
    { waktu: "2026-12-26T20:18:51Z", kanal: "codes/1393715304827195513/1586478424896180436", berlaku: "2026-12-28T20:18:51Z",
      teks: "`100KFAVOURITES` - 15 trait shards (level req 15)\n`10KLIKES` - 1k gems (level req 15)\n`3MVISITS` - 750 gems, 10 trait shards\n\nAll 3 expire in 2 days!",
      kode: { "100KFAVOURITES": "15 trait shards (level req 15)", "10KLIKES": "1k gems (level req 15)", "3MVISITS": "750 gems, 10 trait shards" } },
    { waktu: "2026-12-26T19:31:35Z", kanal: "general/1393887956875481158/1586466527278923940", mati: true, berlaku: "2026-12-26T14:00:00Z", teks: "will release new codes today the old release codes were disabled after 24 hours",
      kode: { ROBLOXISSUE: "1K Gems, 10 Trait Shards", MORETRAITS: "30 Trait Shards", RELEASE: "2K Gems, 5 Cubes, and 20 Trait Shards", "1YEAREDELAY": "5 Locks, 1K Gems, and 20 Trait Shards",
        DELAYDEFENDERS: "2K Gems, and 20 Cubes", ONEMOREDELAY: "5 Cursed Fingers, 5 Locks, and 1K Gems", SORRYFOREA: "1K Gems, and 10 Cubes" } },
    { waktu: "2026-12-25T10:34:48Z", kanal: "announcements/1393714979072643214/1585969055934713968", mati: true, teks: "use code\nROBLOXISSUE", kode: { ROBLOXISSUE: "1K Gems, 10 Trait Shards" } },
    { waktu: "2026-12-24T23:07:52Z", kanal: "announcements/1393714979072643214/1585796184188919820", mati: true, teks: "NEW CODE `MORETRAITS`", kode: { MORETRAITS: "30 Trait Shards" } },
  ].map(({ kanal, kode, ...e }) => ({
    game: "meme-defense", platform: "roblox", server: `Meme Defense #${kanal.split("/")[0]}`, dariTeks: true, ...e,
    url: `https://discord.com/channels/1290114207462854737/${kanal.split("/").slice(1).join("/")}`,
    kode: Object.entries(kode).map(([code, reward]) => ({ code, ...(reward ? { reward } : {}) })),
  })),
  // Doomsday Defense — #codes (ekspor pemilik situs 25 dan 31 Des 2026). Isinya cuma kode, tanpa masa berlaku; hadiah kode Update 3 dari
  // #annoucements. Pesan 17 dan 19 Des diedit menjadi "expired" pada 30 Des 17.11 UTC, jadi empat kode itu berakhir di jam edit-nya. Pesan
  // kode lain tidak diedit. Hadiah 6KCCU tak pernah ditulis.
  ...[
    { waktu: "2026-12-30T17:27:44Z", id: "1587884911124156431", kode: ["6KCCU"] },
    { waktu: "2026-12-30T17:11:16Z", id: "1587880768598843433", kode: ["4KCCU", "5KCCU", "SUPERIOR"], hadiah: {
      "4KCCU": "10 Trait Rerolls + 2,000 Gems", "5KCCU": "15 Trait Rerolls + 3,000 New Year Coins + 10 Stat Cubes",
      SUPERIOR: "10 Trait Rerolls + 5 Curse Tokens + 50 New Year Stamps" } },
    { waktu: "2026-12-23T23:38:52Z", id: "1585441597812646110", kode: ["2kCCU"] },
    { waktu: "2026-12-23T17:06:57Z", id: "1585342964798857289", kode: ["1kCCU"] },
    { waktu: "2026-12-23T17:00:53Z", id: "1585341439670227198", kode: ["Christmas!", "2x!"] },
    { waktu: "2026-12-20T17:37:12Z", id: "1584263413755027478", kode: ["ChristmasSoon!", "PATCH"] },
    { waktu: "2026-12-19T22:21:28Z", id: "1583972565926281389", kode: ["NEWLOBBY", "AllAges"], endsAt: "2026-12-30T17:11:25Z" },
    { waktu: "2026-12-17T04:50:57Z", id: "1582983419686821900", kode: ["UpdateOne", "DoIwannaknow"], endsAt: "2026-12-30T17:11:20Z" },
  ].map(({ waktu, id, kode, hadiah, endsAt }) => ({
    game: "doomsday-defense", platform: "roblox", waktu, server: "Doomsday Defense #codes", dariTeks: true,
    url: `https://discord.com/channels/1580292175906869372/1580407034581491712/${id}`, teks: kode.join("\n"),
    kode: kode.map((code) => ({ code, ...(hadiah?.[code] ? { reward: hadiah[code] } : {}), ...(endsAt ? { endsAt } : {}) })),
  })),
  // Zombie Castle Defense — #announcements (ekspor pemilik situs 29 Des 2026). Developernya tak pernah menulis masa berlaku. RELEASE mati:
  // tim gamenya menulis "Release should not work anymore" di #questions, 28 Nov 19.46 UTC. FRIENDS, 1KLIKES, dan NIGHTMARE hanya disebut
  // pemain, jadi tidak dicatat di sini. CHRISTMAS2026 diumumkan 30 Nov dan baru berlaku saat event Natalnya mulai, 1 Des 11.00 UTC.
  ...[
    { waktu: "2026-12-25T11:51:57Z", id: "1585988469170245713", teks: "Christmas code: `HOLIDAYS`  redeem it in the Shop!", kode: "HOLIDAYS" },
    { waktu: "2026-12-23T19:00:39Z", id: "1585371581000065227", teks: "New code: `DUNGEONS`  5 Stat Tokens, 3 Removal Tokens & 500 Gold", kode: "DUNGEONS", reward: "5 Stat Tokens, 3 Removal Tokens & 500 Gold" },
    { waktu: "2026-12-18T19:00:33Z", id: "1583559613729738926", teks: "Code OMEGA  5 Stat Tokens, 3 Removal Tokens & 500 Gold", kode: "OMEGA", reward: "5 Stat Tokens, 3 Removal Tokens & 500 Gold" },
    { waktu: "2026-12-12T19:01:00Z", id: "1581385403141853195", teks: "THORNBLOOM  5 Stat Tokens, 3 Removal Tokens & 500 Gold", kode: "THORNBLOOM", reward: "5 Stat Tokens, 3 Removal Tokens & 500 Gold" },
    { waktu: "2026-12-05T23:25:19Z", id: "1578915205444931655", teks: "USE CODE: THANKYOU TO CLAIM THE TOKENS", kode: "THANKYOU", reward: "3 Stat Tokens" },
    { waktu: "2026-12-05T19:00:35Z", id: "1578848581140488324", teks: "FROSTFANG", kode: "FROSTFANG" },
    { waktu: "2026-12-01T11:00:00Z", id: "1577058328087892020", teks: "New code CHRISTMAS2026, redeemable once the event is live", kode: "CHRISTMAS2026" },
    { waktu: "2026-11-27T15:01:23Z", id: "1575889282609192991", teks: "New code   RAID", kode: "RAID" },
    { waktu: "2026-11-20T14:43:49Z", id: "1573348146233475082", teks: "Redeem code RELEASE for free in-game rewards!", kode: "RELEASE", mati: true },
  ].map(({ id, kode, reward, ...e }) => ({
    game: "zombie-castle-defense", platform: "roblox", server: "Grows Offline Studios #announcements", dariTeks: true, ...e,
    url: `https://discord.com/channels/1411520709942968394/1571231952516944024/${id}`, kode: [{ code: kode, ...(reward ? { reward } : {}) }],
  })),
  // Survive Dr Doom — #updates dan #codes (ekspor pemilik situs 25 Des 2026). #codes punya papan "ACTIVE CODES" yang diisi sendiri oleh
  // gamenya, dan pada 25 Des isinya hanya tiga kode di bawah → matikanSumber: kode lain yang masih dicatat Den (UPDATE4!, UPDATE4-15MIN,
  // 6KLIKES, 7KLIKES, 8KLIKES) mati. Kode Holiday Update dinyatakan mati 24 Des ("Older update and holiday codes have expired"), walau
  // deskripsi Roblox-nya masih memajang sebagian. Batas like tiap kode (12.000 dan 13.000) dijaga UMUR_LIKE di kode-like.mjs.
  { game: "survive-dr-doom", platform: "roblox", waktu: "2026-12-18T18:59:46Z", server: "Survive Dr. Doom #updates", url: "https://discord.com/channels/1579728667465224235/1579749134636810310/1583559420120539157", dariTeks: true,
    teks: "CODES: UPDATE5! • UPDATE5-15MIN • HAPPYHOLIDAYS • KRAMPUS • DOOMSMAS • LATVERIA", kode: ["UPDATE5!", "UPDATE5-15MIN", "HAPPYHOLIDAYS", "KRAMPUS", "DOOMSMAS", "LATVERIA"].map((code) => ({ code, endsAt: "2026-12-24T10:07:04Z" })) },
  { game: "survive-dr-doom", platform: "roblox", waktu: "2026-12-24T10:07:04Z", server: "Survive Dr. Doom #updates", url: "https://discord.com/channels/1579728667465224235/1579749134636810310/1585599687337971753", dariTeks: true,
    teks: "He leaves December 25 at midnight EST, when Christmas Day ends.\nUse code GOODLUCK for 5 FREE Lucky Spins (ends when Ultron leaves)", kode: [{ code: "GOODLUCK", reward: "5 Lucky Spins", endsAt: "2026-12-26T05:00:00Z" }] },
  { game: "survive-dr-doom", platform: "roblox", waktu: "2026-12-25T06:22:37Z", server: "Survive Dr. Doom #codes", url: "https://discord.com/channels/1579728667465224235/1579749191628882000/1585905592252375162", dariTeks: true, matikanSumber: true,
    teks: "ACTIVE CODES\n`GOODLUCK` — 5 Lucky Spins\nends <t:1798261200:f>", kode: [{ code: "GOODLUCK", reward: "5 Lucky Spins", endsAt: "2026-12-26T05:00:00Z" }] },
  // Lanjutan papan yang sama, dipisah supaya tanggal GOODLUCK tidak menempel ke kode like.
  { game: "survive-dr-doom", platform: "roblox", waktu: "2026-12-25T06:22:37Z", server: "Survive Dr. Doom #codes", url: "https://discord.com/channels/1579728667465224235/1579749191628882000/1585905592252375162", dariTeks: true,
    teks: "`11KLIKES` — 3 Lucky Spins\nlike goal: 11,000 likes, ends at 13,000 likes\n\n`10KLIKES` — 3 Lucky Spins\nlike goal: 10,000 likes, ends at 12,000 likes", kode: [{ code: "11KLIKES", reward: "3 Lucky Spins" }, { code: "10KLIKES", reward: "3 Lucky Spins" }] },
  // Papan 26 Des: "ends <t:1798261200:R>" cuma milik GOODLUCK, tapi bot menempelkannya juga ke dua kode like → permanen; batas like-nya tetap UMUR_LIKE.
  { game: "survive-dr-doom", platform: "roblox", waktu: "2026-12-26T02:30:10Z", server: "Survive Dr. Doom #codes", url: "https://discord.com/channels/1579728667465224235/1579749191628882000/1586209475721826486", dariTeks: true,
    teks: "`12KLIKES` — 3 Lucky Spins\nlike goal: 12,000 likes, ends at 14,000 likes\n\n`11KLIKES` — 3 Lucky Spins\nlike goal: 11,000 likes, ends at 13,000 likes", kode: [{ code: "12KLIKES", reward: "3 Lucky Spins", permanen: true }, { code: "11KLIKES", reward: "3 Lucky Spins", permanen: true }] },
  // Pengumuman Update 6 menempelkan kartu Roblox yang deskripsinya masih "UPDATE 5", jadi bot menghidupkan lagi kode Holiday Update yang sudah
  // mati 24 Des. Papan ACTIVE CODES di menit yang sama tidak memuatnya. Waktunya sedetik sesudah pengumuman itu, supaya entri ini yang dipakai.
  { game: "survive-dr-doom", platform: "roblox", waktu: "2026-12-26T19:00:44Z", server: "Survive Dr. Doom #announcements", url: "https://discord.com/channels/1579728667465224235/1579749106127998977/1586458760459722955", dariTeks: true,
    teks: "CODES: HAPPYHOLIDAYS, KRAMPUS, UPDATE5!, UPDATE5-15MIN, 2.5KLIKES", kode: ["UPDATE5!", "UPDATE5-15MIN", "HAPPYHOLIDAYS", "KRAMPUS"].map((code) => ({ code, endsAt: "2026-12-24T10:07:04Z" })) },
  // Get A Grip — #codes dan #game-updates (ekspor pemilik situs 24 Des 2026). Developernya tak pernah menulis masa berlaku, tapi tiap kode
  // di #codes DICORET saat kode update berikutnya keluar: jam edit pesannya dipakai sebagai akhir masa berlaku. Coretan tak ikut di ekspor;
  // screenshot #codes dari pemilik situs (24 Des 2026) memastikan semuanya sudah dicoret. CHRISTMAS hanya ada di #game-updates.
  { game: "get-a-grip", platform: "roblox", waktu: "2026-10-23T16:31:39Z", server: "Intermediate Studios #game-updates", url: "https://discord.com/channels/962331206509281310/1560314485917614150/1563228424137478256", dariTeks: true,
    teks: "CODE IS: UPDATE1", kode: [{ code: "UPDATE1", endsAt: "2026-10-30T19:53:07Z" }] },
  { game: "get-a-grip", platform: "roblox", waktu: "2026-10-30T17:48:23Z", server: "Intermediate Studios #game-updates", url: "https://discord.com/channels/962331206509281310/1560314485917614150/1565784447348121726", dariTeks: true,
    teks: "Code: SAPSAN", kode: [{ code: "SAPSAN", endsAt: "2026-11-06T17:44:43Z" }] },
  { game: "get-a-grip", platform: "roblox", waktu: "2026-11-06T18:12:53Z", server: "Intermediate Studios #codes", url: "https://discord.com/channels/962331206509281310/1564579651710619688/1568327330764427317", dariTeks: true,
    teks: "* WINTER", kode: [{ code: "WINTER", endsAt: "2026-11-13T17:36:29Z" }] },
  { game: "get-a-grip", platform: "roblox", waktu: "2026-11-13T17:35:47Z", server: "Intermediate Studios #game-updates", url: "https://discord.com/channels/962331206509281310/1560314485917614150/1570854709345124363", dariTeks: true,
    teks: "CODE IS ROOFING", kode: [{ code: "ROOFING", endsAt: "2026-11-21T00:25:59Z" }] },
  { game: "get-a-grip", platform: "roblox", waktu: "2026-11-21T00:26:03Z", server: "Intermediate Studios #codes", url: "https://discord.com/channels/962331206509281310/1564579651710619688/1573494668442992794", dariTeks: true,
    teks: "* PIPEOFDEATH", kode: [{ code: "PIPEOFDEATH", endsAt: "2026-11-27T19:13:01Z" }] },
  { game: "get-a-grip", platform: "roblox", waktu: "2026-11-21T00:26:12Z", server: "Intermediate Studios #codes", url: "https://discord.com/channels/962331206509281310/1564579651710619688/1573494709282803935", dariTeks: true,
    teks: "* SORRYFORDELAY", kode: [{ code: "SORRYFORDELAY", reward: "750 Cash", endsAt: "2026-11-27T19:12:55Z" }] },
  { game: "get-a-grip", platform: "roblox", waktu: "2026-11-27T19:11:36Z", server: "Intermediate Studios #game-updates", url: "https://discord.com/channels/962331206509281310/1560314485917614150/1575952249438474252", dariTeks: true,
    teks: "Added TRAINSYSTEMREWORK for 500 Cash once per player.", kode: [{ code: "TRAINSYSTEMREWORK", reward: "500 Cash", endsAt: "2026-12-04T18:06:28Z" }] },
  { game: "get-a-grip", platform: "roblox", waktu: "2026-12-04T18:17:02Z", server: "Intermediate Studios #game-updates", url: "https://discord.com/channels/962331206509281310/1560314485917614150/1578475236058464391", dariTeks: true,
    teks: "`SPARKATRAINRIDE` - 500 Cash", kode: [{ code: "SPARKATRAINRIDE", reward: "500 Cash", endsAt: "2026-12-12T15:06:41Z" }] },
  { game: "get-a-grip", platform: "roblox", waktu: "2026-12-11T18:18:05Z", server: "Intermediate Studios #game-updates", url: "https://discord.com/channels/962331206509281310/1560314485917614150/1581012213508874432", dariTeks: true,
    teks: "`ACTIONCAMERA` - 250 Cash\n`10MILLION` - 1,000 Cash + 24 PU ammo", kode: [{ code: "ACTIONCAMERA", reward: "250 Cash", endsAt: "2026-12-18T17:38:30Z" }, { code: "10MILLION", reward: "1,000 Cash + 24 PU ammo", endsAt: "2026-12-23T22:59:35Z" }] },
  { game: "get-a-grip", platform: "roblox", waktu: "2026-12-12T18:40:57Z", server: "Intermediate Studios #game-updates", url: "https://discord.com/channels/962331206509281310/1560314485917614150/1581380355171029124", dariTeks: true,
    teks: "Code: SORRYFORRESTART (150 Cash)", kode: [{ code: "SORRYFORRESTART", reward: "150 Cash", endsAt: "2026-12-18T17:38:36Z" }] },
  { game: "get-a-grip", platform: "roblox", waktu: "2026-12-18T17:47:51Z", server: "Intermediate Studios #codes", url: "https://discord.com/channels/962331206509281310/1564579651710619688/1583541321237532693", dariTeks: true,
    teks: "* MAPREWORK", kode: [{ code: "MAPREWORK", endsAt: "2026-12-23T22:59:28Z" }] },
  { game: "get-a-grip", platform: "roblox", waktu: "2026-12-23T23:54:25Z", server: "Intermediate Studios #game-updates", url: "https://discord.com/channels/962331206509281310/1560314485917614150/1585445508200009809", dariTeks: true,
    teks: "Christmas Update Part 2\n`CHRISTMAS` - 1,000 Cash", kode: [{ code: "CHRISTMAS", reward: "1,000 Cash" }] },
  // Deceive — #announcements dan #codes (ekspor pemilik situs 22 Des 2026). Developernya tak pernah menulis tanggal berakhir.
  { game: "deceive", platform: "roblox", waktu: "2026-12-02T17:34:32Z", server: "Deceive #announcements", url: "https://discord.com/channels/1575988472617902331/1576008005982355509/1577739761177596010", dariTeks: true,
    teks: "Guys use code BETA and DECEIVE in shop/codes", kode: [{ code: "BETA" }, { code: "DECEIVE" }] },
  { game: "deceive", platform: "roblox", waktu: "2026-12-03T17:24:04Z", server: "Deceive #codes", url: "https://discord.com/channels/1575988472617902331/1577741723176534186/1578099516895268985", dariTeks: true,
    teks: "5 Christmas cases code - Christmas2026", kode: [{ code: "Christmas2026", reward: "5 Christmas cases" }] },
  { game: "deceive", platform: "roblox", waktu: "2026-12-17T18:21:01Z", server: "Deceive #codes", url: "https://discord.com/channels/1575988472617902331/1577741723176534186/1583187277029449769", dariTeks: true,
    teks: "COMMUNITY", kode: [{ code: "COMMUNITY" }] },
  { game: "deceive", platform: "roblox", waktu: "2026-12-20T19:04:25Z", server: "Deceive #codes", url: "https://discord.com/channels/1575988472617902331/1577741723176534186/1584285365601046649", dariTeks: true,
    teks: "3MDECEIVE", kode: [{ code: "3MDECEIVE" }] },
  // STAY ALIVE — #announcements (ekspor pemilik situs 22 Des 2026). 13 Des: "All codes expire on December 31, 2026", tanpa jam. Kalimat itu
  // berdiri di bawah tabel kode barunya, jadi batas itu juga dipakai untuk POOL, tapi POOL diberi `cek`. Empat titik di MORT....TY memang
  // bagian kodenya (dipastikan pemilik situs 22 Des 2026), seperti titik di P.RABBIT.
  { game: "stay-alive", platform: "roblox", waktu: "2026-11-06T12:58:47Z", server: "STAY ALIVE #announcements", url: "https://discord.com/channels/710812797025386516/1547251322674348163/1568248282914754622", dariTeks: true,
    teks: "here is the first promo code: 500K", kode: [{ code: "500K" }] },
  { game: "stay-alive", platform: "roblox", waktu: "2026-11-21T11:49:19Z", server: "STAY ALIVE #announcements", url: "https://discord.com/channels/710812797025386516/1547251322674348163/1573666620520534040", dariTeks: true,
    teks: "NEW PROMOCODE\nA new promocode is available: POOL\nMake sure to redeem it!", kode: [{ code: "POOL", cek: true, endsAt: "2026-12-31T23:59:59Z" }] },
  { game: "stay-alive", platform: "roblox", waktu: "2026-12-13T16:49:55Z", server: "STAY ALIVE #announcements", url: "https://discord.com/channels/710812797025386516/1547251322674348163/1581714799518027947", dariTeks: true,
    teks: "NEW REDEEM CODES\nHUNTER: 350 Money\nP.RABBIT: 550 Money, 3 Bloxy, 3 Random Teleports\nMORT....TY: 350 Money\nIMPORTANT: All codes expire on December 31, 2026. Redeem them before they're gone!",
    kode: [{ code: "HUNTER", reward: "350 Money", endsAt: "2026-12-31T23:59:59Z" }, { code: "P.RABBIT", reward: "550 Money, 3 Bloxy, 3 Random Teleports", endsAt: "2026-12-31T23:59:59Z" },
      { code: "MORT....TY", reward: "350 Money", endsAt: "2026-12-31T23:59:59Z" }] },
  // SUPES — #announcements dan #updates (ekspor pemilik situs 22 Des 2026). Tak ada daftar kode aktif. Satu-satunya keterangan umur:
  // "it expires in a week" untuk 400LIKES (14 Des 16.20 UTC), jadi semua kode sampai 15 Des diberi `cek: true` (MUNGKIN HABIS).
  // Roblox Den juga sudah mencabut 1KINTHEHOOD dan THXFOR1KLIKES pada 19 Des, tapi masih menulis 400LIKES aktif pada 22 Des.
  { game: "supes", platform: "roblox", waktu: "2026-12-11T20:18:02Z", server: "SUPES #announcements", url: "https://discord.com/channels/1571873730735382548/1574083738915315712/1581042398623174758", dariTeks: true,
    teks: "Use code \"WRELEASE\" for gems n money NP", kode: [{ code: "WRELEASE", reward: "Gems, Money", cek: true }] },
  { game: "supes", platform: "roblox", waktu: "2026-12-13T17:15:34Z", server: "SUPES #announcements", url: "https://discord.com/channels/1571873730735382548/1574083738915315712/1581721258519961731", dariTeks: true,
    teks: "New code 200LIKES ill drop new code at 400", kode: [{ code: "200LIKES", cek: true }] },
  { game: "supes", platform: "roblox", waktu: "2026-12-14T15:20:30Z", server: "SUPES #announcements", url: "https://discord.com/channels/1571873730735382548/1574083738915315712/1582054688105439375", dariTeks: true,
    teks: "New code 400LIKES", kode: [{ code: "400LIKES", cek: true }] },
  { game: "supes", platform: "roblox", waktu: "2026-12-15T19:08:27Z", server: "SUPES #announcements", url: "https://discord.com/channels/1571873730735382548/1574083738915315712/1582474441890209839", dariTeks: true,
    teks: "new code 1KINTHEHOOD", kode: [{ code: "1KINTHEHOOD", cek: true }] },
  { game: "supes", platform: "roblox", waktu: "2026-12-15T23:03:37Z", server: "SUPES #announcements", url: "https://discord.com/channels/1571873730735382548/1574083738915315712/1582533621921874021", dariTeks: true,
    teks: "NEW CODE: THXFOR1KLIKES", kode: [{ code: "THXFOR1KLIKES", cek: true }] },
  { game: "supes", platform: "roblox", waktu: "2026-12-18T01:43:51Z", server: "SUPES #announcements", url: "https://discord.com/channels/1571873730735382548/1574083738915315712/1583298723558195423", dariTeks: true,
    teks: "Ok new code\n2500LIKES", kode: [{ code: "2500LIKES", reward: "$15,000, 30 Gems, 2 Rokakaka, 2 Pure V samples, 2 Stabilizers, 4 V vials" }] },
  { game: "supes", platform: "roblox", waktu: "2026-12-19T17:50:00Z", server: "SUPES #announcements", url: "https://discord.com/channels/1571873730735382548/1574083738915315712/1583904250013155542", dariTeks: true,
    teks: "Use code CHRISTMAS", kode: [{ code: "CHRISTMAS", reward: "$12,500, 25 Gems, 1 Rokakaka, 1 Ornament Grenade" }] },
  { game: "supes", platform: "roblox", waktu: "2026-12-20T18:10:59Z", server: "SUPES #updates", url: "https://discord.com/channels/1571873730735382548/1574085233471398028/1584271916875649095", dariTeks: true,
    teks: "use code ROKA", kode: [{ code: "ROKA", reward: "30 Gems, 5 Rokakaka" }] },
  { game: "supes", platform: "roblox", waktu: "2026-12-21T22:55:32Z", server: "SUPES #announcements", url: "https://discord.com/channels/1571873730735382548/1574083738915315712/1584705916773597265", dariTeks: true,
    teks: "NEW CODE 7000LIKES", kode: [{ code: "7000LIKES", reward: "$25,000, 50 Gems, 3 Rokakaka, 4 Pure V samples, 4 Stabilizers, 8 V vials" }] },
  // Hadiah kode SUPES dari kartu "Codes" di Trello resminya (file ekspor dari pemilik situs, 27 Des 2026).
  { game: "supes", platform: "roblox", waktu: "2026-12-24T19:46:00Z", server: "SUPES #updates", url: null, dariTeks: true,
    teks: "USE CODE BOMBSITE AND XMAS", kode: [{ code: "XMAS", reward: "$20,000, 40 Gems, 3 Rokakaka, 3 Pure V samples, 3 Stabilizers, 6 V vials, 1 Lump of Coal" }] },
  // 15KLIKES dari deskripsi resmi di Roblox (berubah 31 Des 22.01 UTC). "Previous" = kode target like yang terakhir dibuka, bukan kode mati:
  // kodenya sendiri ada di baris NEW CODES. Hadiahnya tidak disebut. NEWYEAR2027 di baris yang sama sudah dibaca bot.
  { game: "supes", platform: "roblox", waktu: "2026-12-31T22:01:44Z", server: "SUPES (deskripsi resmi di Roblox)", url: "https://www.roblox.com/games/83200528182906/", dariTeks: true,
    teks: "NEW CODES: NEWYEAR2027, 15KLIKES\nNew Code @ 25K LIKES (Previous: 15KLIKES)", kode: [{ code: "15KLIKES" }] },
  // BOMBSITE (diumumkan 24 Des 19.46 UTC): di #questions dan #general, tujuh pemain berbeda melapor "expired" sejak 25 Des 10.48 UTC,
  // terakhir 27 Des 00.44; cuma satu bilang masih bisa (25 Des 13.08). Ekspor pemilik situs 27 Des. XMAS masih disebut jalan, dibiarkan.
  { game: "supes", platform: "roblox", waktu: "2026-12-27T00:44:00Z", server: "SUPES #questions (laporan pemain)", url: null, dariTeks: true, mati: true,
    teks: "bombsite code already expired", kode: [{ code: "BOMBSITE", reward: "$25,000, 50 Gems, 4 Pure V samples, 4 Stabilizers, 8 V vials", endsAt: "2026-12-25T14:24:00Z" }] },
  // Blade Odyssey — #announcements dan #updates (ekspor pemilik situs 22 Des 2026). Dua kode itu masih ada di "CURRENT AVAILABLE
  // CODE" (#codes), yang dilanjutkan 24 Nov dan 11 Des dengan "NO NEW CODE". BLADEODYSSEYTEST khusus closed beta, berakhir 19 Okt.
  { game: "blade-odyssey", platform: "roblox", waktu: "2026-09-26T01:11:40Z", server: "Blade Odyssey #announcements", url: "https://discord.com/channels/1526292902312022036/1552802378170769550/1553212430874845225", dariTeks: true, mati: true,
    teks: "An exclusive in-game accessory: a big capybara, to celebrate Mount RNG! You can claim it with the redeem code BLADEODYSSEYTEST when you join.", kode: [{ code: "BLADEODYSSEYTEST", reward: "Capybara", endsAt: "2026-10-19T18:17:16Z" }] },
  { game: "blade-odyssey", platform: "roblox", waktu: "2026-10-31T20:32:26Z", server: "Blade Odyssey #announcements", url: "https://discord.com/channels/1526292902312022036/1552802378170769550/1566188121006018751", dariTeks: true, masihAktif: "2026-12-22T05:31:00Z",
    teks: "Use ANTIMAGIC to get a free Anti Magic Cloak!", kode: [{ code: "ANTIMAGIC", reward: "Anti Magic Cloak" }] },
  { game: "blade-odyssey", platform: "roblox", waktu: "2026-11-14T13:28:15Z", server: "Blade Odyssey #updates", url: "https://discord.com/channels/1526292902312022036/1526292903364657220/1571154803768430613", dariTeks: true, masihAktif: "2026-12-22T05:31:00Z",
    teks: "Use JOURNEY to get a free Petal Crown!", kode: [{ code: "JOURNEY", reward: "Petal Crown" }] },
  // Grow Wings! — daftar 14 kode di #codes, terakhir diedit 20 Des 2026 14.35 UTC (ekspor pemilik situs 21 Des 2026). Hadiahnya dari
  // daftar itu; tanggalnya dari pengumuman kodenya sendiri. Lima kode tak punya pengumuman, tapi daftarnya urut waktu: dua di antara
  // WINGS5 (11 Des) dan SORRY83 (12 Des), tiga sebelum 50KLIKES56 (15 Des), jadi dipakai tanggal paling akhir yang mungkin.
  { game: "grow-wings", platform: "roblox", waktu: "2026-12-08T21:36:00Z", server: "Grow Wings! #patch-notes", url: "https://discord.com/channels/1577257228296003614/1579072736557408336/1579975061559836924", dariTeks: true,
    teks: "Use code SERAPH in the shop for some boosts",
    kode: [{ code: "SERAPH", reward: "Lucky Skies 20m / Growth 20mins" }] },
  { game: "grow-wings", platform: "roblox", waktu: "2026-12-09T08:19:00Z", server: "Grow Wings! #announcements", url: "https://discord.com/channels/1577257228296003614/1579075121274945668/1580136921097830525", dariTeks: true,
    teks: "Use code DISCORD31 in the shop for some boosts :D",
    kode: [{ code: "DISCORD31", reward: "2x Luck 15mins / Money" }] },
  { game: "grow-wings", platform: "roblox", waktu: "2026-12-11T10:14:00Z", server: "Grow Wings! #announcements", url: "https://discord.com/channels/1577257228296003614/1579075121274945668/1580890485797429309", dariTeks: true,
    teks: "Here's a code! -> WINGS5",
    kode: [{ code: "WINGS5", reward: "2x Luck 15mins / Money" }] },
  { game: "grow-wings", platform: "roblox", waktu: "2026-12-12T07:00:00Z", server: "Grow Wings! #codes", url: "https://discord.com/channels/1577257228296003614/1580169080932012133/1580169323258056779", dariTeks: true,
    teks: "1MVISITS87 - 2x Training 20ms / Money / Feather\nSCUTE71 - 2x Luck / Money",
    kode: [{ code: "1MVISITS87", reward: "2x Training 20ms / Money / Feather" }, { code: "SCUTE71", reward: "2x Luck / Money" }] },
  { game: "grow-wings", platform: "roblox", waktu: "2026-12-12T07:00:57Z", server: "Grow Wings! #announcements", url: "https://discord.com/channels/1577257228296003614/1579075121274945668/1581204196819075185", dariTeks: true,
    teks: "Here is a code: SORRY83",
    kode: [{ code: "SORRY83", reward: "2x Training 20mins / Money / Feather" }] },
  { game: "grow-wings", platform: "roblox", waktu: "2026-12-15T03:00:00Z", server: "Grow Wings! #codes", url: "https://discord.com/channels/1577257228296003614/1580169080932012133/1580169323258056779", dariTeks: true,
    teks: "SNOWFALL55 - 2x Luck 15mins / Money\n25KLIKES27 - 2x Stamina Training 20mins / Money / Feather\n5MVISITS8 - x2 Luck and stamina for 30 minutes",
    kode: [{ code: "SNOWFALL55", reward: "2x Luck 15mins / Money" }, { code: "25KLIKES27", reward: "2x Stamina Training 20mins / Money / Feather" }, { code: "5MVISITS8", reward: "x2 Luck and stamina for 30 minutes" }] },
  { game: "grow-wings", platform: "roblox", waktu: "2026-12-15T03:00:05Z", server: "Grow Wings! #patch-notes", url: "https://discord.com/channels/1577257228296003614/1579072736557408336/1582230742648234075", dariTeks: true,
    teks: "Here is a code: 50KLIKES56",
    kode: [{ code: "50KLIKES56", reward: "2x Luck and 2x stamina for 30mins / Money / Feather" }] },
  { game: "grow-wings", platform: "roblox", waktu: "2026-12-16T04:54:00Z", server: "Grow Wings! #patch-notes", url: "https://discord.com/channels/1577257228296003614/1579072736557408336/1582621831163285607", dariTeks: true,
    teks: "Here is a super duper code as thanks: MIRACLE5",
    kode: [{ code: "MIRACLE5", reward: "2 Mutation Potion / Money" }] },
  { game: "grow-wings", platform: "roblox", waktu: "2026-12-19T16:19:00Z", server: "Grow Wings! #patch-notes", url: "https://discord.com/channels/1577257228296003614/1579072736557408336/1583881358030409959", dariTeks: true,
    teks: "CODES: SHIMMER22 & ENCHANT71",
    kode: [{ code: "SHIMMER22", reward: "1x Mutation / 2x Luck 30mins / Money" }, { code: "ENCHANT71", reward: "1x Mutation Potion / 2x Stamina 30mins / Money" }] },
  { game: "grow-wings", platform: "roblox", waktu: "2026-12-19T17:53:00Z", server: "Grow Wings! #patch-notes", url: "https://discord.com/channels/1577257228296003614/1579072736557408336/1583905080392810567", dariTeks: true,
    teks: "Here is a code as apology: THANKYOU78",
    kode: [{ code: "THANKYOU78", reward: "2x Luck and Training 20mins / Money" }] },
  // Build an Army! — kelima kodenya masih ada di "Current codes" #codes, terakhir diedit 20 Des 2026 13.01 UTC (ekspor pemilik
  // situs 21 Des 2026). Hadiah 1MVISITS dan 10KLIKES tidak disebut developer.
  { game: "build-an-army", platform: "roblox", waktu: "2026-11-28T23:43:00Z", server: "Guff Inco. #announcements", url: "https://discord.com/channels/1569721273779753062/1569722216608825475/1576383089578352703", dariTeks: true,
    teks: "Use code DISCORD for some cash, and code RELEASE for x2 luck for 15 minutes!",
    kode: [{ code: "DISCORD", reward: "some cash" }, { code: "RELEASE", reward: "x2 luck for 15 minutes" }] },
  { game: "build-an-army", platform: "roblox", waktu: "2026-12-15T16:02:00Z", server: "Guff Inco. #announcements", url: "https://discord.com/channels/1569721273779753062/1569722216608825475/1582427678663774349", dariTeks: true,
    teks: "Use code \"1MVISITS\"!",
    kode: [{ code: "1MVISITS" }] },
  { game: "build-an-army", platform: "roblox", waktu: "2026-12-17T15:17:00Z", server: "Guff Inco. #announcements", url: "https://discord.com/channels/1569721273779753062/1569722216608825475/1583141151697797212", dariTeks: true,
    teks: "Use code XMASUPD for 500 snowflakes!",
    kode: [{ code: "XMASUPD", reward: "500 snowflakes" }] },
  { game: "build-an-army", platform: "roblox", waktu: "2026-12-20T11:06:00Z", server: "Guff Inco. #announcements", url: "https://discord.com/channels/1569721273779753062/1569722216608825475/1584165184120029225", dariTeks: true,
    teks: "New code: 10KLIKES",
    kode: [{ code: "10KLIKES" }] },
  // Operation Z-Day — semua isi #codes (ekspor pemilik situs 21 Des 2026). Developer jarang menyebut hadiahnya di sana, jadi hadiah
  // yang lebih rinci dari situs lain dibiarkan tampil. 1MFAVORITES dan 1MILLY: "a MYTHIC CRATE and a MYTHIC IMPLANT CASE" (berdua).
  { game: "operation-z-day", platform: "roblox", waktu: "2026-12-09T02:42:00Z", server: "jCaffie's Games #codes", url: "https://discord.com/channels/741281919135907991/1580050404404891751/1580051942791712862", dariTeks: true,
    teks: "PREXMAS",
    kode: [{ code: "PREXMAS" }] },
  { game: "operation-z-day", platform: "roblox", waktu: "2026-12-12T00:33:00Z", server: "jCaffie's Games #codes", url: "https://discord.com/channels/741281919135907991/1580050404404891751/1581106505053110293", dariTeks: true,
    teks: "HAPPYHOLIDAYS\nILIKEZOMBIES\n70KEVENT",
    kode: [{ code: "HAPPYHOLIDAYS" }, { code: "ILIKEZOMBIES" }, { code: "70KEVENT" }] },
  { game: "operation-z-day", platform: "roblox", waktu: "2026-12-14T04:06:00Z", server: "jCaffie's Games #codes", url: "https://discord.com/channels/741281919135907991/1580050404404891751/1581885063149396049", dariTeks: true,
    teks: "Sorry for the back to back restarts, heres a code:\nLITTLEGIFT",
    kode: [{ code: "LITTLEGIFT" }] },
  { game: "operation-z-day", platform: "roblox", waktu: "2026-12-17T03:39:00Z", server: "jCaffie's Games #codes", url: "https://discord.com/channels/741281919135907991/1580050404404891751/1582965514173550667", dariTeks: true,
    teks: "1MFAVORITES\n1MILLY",
    kode: [{ code: "1MFAVORITES" }, { code: "1MILLY" }] },
  { game: "operation-z-day", platform: "roblox", waktu: "2026-12-21T03:13:00Z", server: "jCaffie's Games #codes", url: "https://discord.com/channels/741281919135907991/1580050404404891751/1584408401549463634", dariTeks: true,
    teks: "NEW CODE 15KDC x2 Elite Implants",
    kode: [{ code: "15KDC", reward: "x2 Elite Implants" }] },
  // Pixel Zombie Arena — semua kode di #announcements (ekspor pemilik situs 21 Des 2026). Enam kode habis 1 Jan 2027 00.00 UTC;
  // COZYSHELTER diumumkan tanpa tanggal. Hadiah PHARAOH dan SEASON3 berbeda dari yang dicatat situs lain: yang ini dari developer.
  { game: "pixel-zombie-arena", platform: "roblox", waktu: "2026-11-28T00:52:00Z", server: "Pixel Zombie Arena #announcements", url: "https://discord.com/channels/1575633135474057227/1575638168730992710/1576037970652434634", dariTeks: true, berlaku: "2027-01-01T00:00:00Z",
    teks: "Free Code: SURVIVOR. Get 2,500 Money and 1 Diamond Boost! Works until Jan 1, 2027 (00:00 UTC). One use per player.",
    kode: [{ code: "SURVIVOR", reward: "2,500 Money and 1 Diamond Boost" }] },
  { game: "pixel-zombie-arena", platform: "roblox", waktu: "2026-11-29T03:51:00Z", server: "Pixel Zombie Arena #announcements", url: "https://discord.com/channels/1575633135474057227/1575638168730992710/1576445391715565779", dariTeks: true, berlaku: "2027-01-01T00:00:00Z",
    teks: "New code: PHARAOH for 1 Revive Ticket + 2,000 Money! (Settings → Codes, once per account, until Jan 1)",
    kode: [{ code: "PHARAOH", reward: "1 Revive Ticket + 2,000 Money" }] },
  { game: "pixel-zombie-arena", platform: "roblox", waktu: "2026-12-03T02:17:00Z", server: "Pixel Zombie Arena #announcements", url: "https://discord.com/channels/1575633135474057227/1575638168730992710/1577871284170268807", dariTeks: true, berlaku: "2027-01-01T00:00:00Z",
    teks: "New Code: SEASON3. Get 3,000 Money + 2 Diamond Boosts! One use per player.",
    kode: [{ code: "SEASON3", reward: "3,000 Money + 2 Diamond Boosts" }] },
  { game: "pixel-zombie-arena", platform: "roblox", waktu: "2026-12-04T00:05:00Z", server: "Pixel Zombie Arena #announcements", url: "https://discord.com/channels/1575633135474057227/1575638168730992710/1578200499809943664", dariTeks: true, berlaku: "2027-01-01T00:00:00Z",
    teks: "Type FROST in Settings → Codes for 1 Frost Crate! One use per player.",
    kode: [{ code: "FROST", reward: "1 Frost Crate" }] },
  { game: "pixel-zombie-arena", platform: "roblox", waktu: "2026-12-04T06:43:00Z", server: "Pixel Zombie Arena #announcements", url: "https://discord.com/channels/1575633135474057227/1575638168730992710/1578300675027243150", dariTeks: true, berlaku: "2027-01-01T00:00:00Z",
    teks: "Type GINGERBREAD in Settings → Codes for 100 Gingerbread. One use per player.",
    kode: [{ code: "GINGERBREAD", reward: "100 Gingerbread" }] },
  { game: "pixel-zombie-arena", platform: "roblox", waktu: "2026-12-11T10:05:00Z", server: "Pixel Zombie Arena #announcements", url: "https://discord.com/channels/1575633135474057227/1575638168730992710/1580888299558543443", dariTeks: true, berlaku: "2027-01-01T00:00:00Z",
    teks: "Enter code CINDERDRAGON in Settings > Codes (in camp) for 200 Clan Tokens. The code works until Jan 1.",
    kode: [{ code: "CINDERDRAGON", reward: "200 Clan Tokens" }] },
  { game: "pixel-zombie-arena", platform: "roblox", waktu: "2026-12-19T11:19:00Z", server: "Pixel Zombie Arena #announcements", url: "https://discord.com/channels/1575633135474057227/1575638168730992710/1583805917617586311", dariTeks: true,
    teks: "Code COZYSHELTER = 300 Clan Tokens (once per account).",
    kode: [{ code: "COZYSHELTER", reward: "300 Clan Tokens" }] },
  // Reverse: 1999 — kode bertanggal di #announcements (ekspor pemilik situs 21 Des 2026). Kode preview 4.0 ditulis di gambar
  // "Free Rewards Schedule": DDL Dec 7, 8:00 (UTC-5). Yang lama dimasukkan sebagai arsip, karena wiki tak mencatatnya.
  { game: "r1999", platform: "mobile", waktu: "2025-04-01T03:02:00Z", server: "Reverse: 1999 #announcements", url: "https://discord.com/channels/928141101846650890/929226112368783431/1356463617935020043", dariTeks: true, berlaku: "2025-04-05T04:59:59Z",
    teks: "Exchange Code: 7StarRocket1999",
    kode: [{ code: "7StarRocket1999" }] },
  { game: "r1999", platform: "mobile", waktu: "2025-04-14T02:30:00Z", server: "Reverse: 1999 #announcements", url: "https://discord.com/channels/928141101846650890/929226112368783431/1361166585230004255", dariTeks: true, berlaku: "2025-04-20T13:00:00Z",
    teks: "Exchange Code: ShowdowninChinatown0424, KungFuOfficerDebut",
    kode: [{ code: "ShowdowninChinatown0424" }, { code: "KungFuOfficerDebut" }] },
  { game: "r1999", platform: "mobile", waktu: "2025-09-06T14:12:00Z", server: "Reverse: 1999 #twitter-feed", url: "https://discord.com/channels/928141101846650890/1130791835606982686/1413889556071321680", dariTeks: true, berlaku: "2025-09-08T13:00:00Z",
    teks: "2nd Anniversary Preview Program: UlrichWatchYourHead. Expiration date: 2025-09-08 08:00 (UTC-5)",
    kode: [{ code: "UlrichWatchYourHead" }] },
  { game: "r1999", platform: "mobile", waktu: "2026-08-02T14:44:00Z", server: "Reverse: 1999 #twitter-feed", url: "https://discord.com/channels/928141101846650890/1130791835606982686/1533485673875636296", dariTeks: true, berlaku: "2026-08-04T13:00:00Z",
    teks: "3rd Anniversary Preview Program: Ms.Familiar. Expiration date: 2026-08-04 08:00 (UTC-5)",
    kode: [{ code: "Ms.Familiar" }] },
  { game: "r1999", platform: "mobile", waktu: "2026-04-03T11:19:00Z", server: "Reverse: 1999 #announcements", url: "https://discord.com/channels/928141101846650890/929226112368783431/1489585243336872170", dariTeks: true, berlaku: "2026-04-17T05:00:00Z",
    teks: "Exchange Code: PaperHeronLiveHost0404, HalfAnnivLive0404",
    kode: [{ code: "PaperHeronLiveHost0404" }, { code: "HalfAnnivLive0404" }] },
  { game: "r1999", platform: "mobile", waktu: "2026-04-04T14:13:00Z", server: "Reverse: 1999 #announcements", url: "https://discord.com/channels/928141101846650890/929226112368783431/1489991389944086569", dariTeks: true, berlaku: "2026-04-06T13:00:00Z",
    teks: "2.5th Anniversary Preview Code: PaperCuttingHeron, ChengOnPatrol, HalfAnniUnending. Get Clear Drop×240 and more",
    kode: [{ code: "PaperCuttingHeron" }, { code: "ChengOnPatrol" }, { code: "HalfAnniUnending" }] },
  { game: "r1999", platform: "mobile", waktu: "2026-12-05T14:29:00Z", server: "Reverse: 1999 #announcements", url: "https://discord.com/channels/928141101846650890/929226112368783431/1578780336626729013", dariTeks: true, berlaku: "2026-12-07T13:00:00Z",
    teks: "Exchange Code: LilyainhotPursuit | GunsNDrake | MysteryBoxCamelot. DDL: Dec 7, 8:00 (UTC-5)",
    kode: [{ code: "LilyainHotPursuit" }, { code: "GunsNDrake" }, { code: "MysteryBoxCamelot" }] },
  { game: "r1999", platform: "mobile", waktu: "2026-12-14T10:00:00Z", server: "Reverse: 1999 #announcements", url: "https://discord.com/channels/928141101846650890/929226112368783431/1581974081354334301", dariTeks: true, berlaku: "2026-12-18T04:59:59Z",
    teks: "Giftcode: 1217CarnivalUnveiled",
    kode: [{ code: "1217CarnivalUnveiled", reward: "Clear Drop x30, Moment of Dissonance x3, Wilderness Shell x30, Enlighten III x3" }] },
  { game: "r1999", platform: "mobile", waktu: "2026-12-15T10:01:00Z", server: "Reverse: 1999 #announcements", url: "https://discord.com/channels/928141101846650890/929226112368783431/1582336669347094602", dariTeks: true, berlaku: "2026-12-18T04:59:59Z",
    teks: "Giftcode: CodeofChivalry",
    kode: [{ code: "CodeofChivalry", reward: "Scroll Container x2, Sprout of Fantasy x2, Fine Insight Package x2, Dust x20,000" }] },
  { game: "r1999", platform: "mobile", waktu: "2026-12-16T10:00:00Z", server: "Reverse: 1999 #announcements", url: "https://discord.com/channels/928141101846650890/929226112368783431/1582698841419812934", dariTeks: true, berlaku: "2026-12-18T04:59:59Z",
    teks: "Giftcode: TempestWitch",
    kode: [{ code: "TempestWitch", reward: "Exquisite Insight Casket x1, Jar of Picrasma Candy (Limited Time) x1, MF Polarization x1, Sharpodonty x10,000" }] },
  // Clear Drop×90 itu jumlah untuk ketiga kode ("Enter all three codes to get …"); bagian tiap kode tak disebut. Bot menulisnya seolah tiap kode memberi 90.
  // Kode dan tanggal dari bot sudah benar: 3 Jan 05:00 (UTC-5) = 10:00 UTC. `waktu` = jam pesan terusan di feed, sengaja sama persis supaya entri ini yang menang.
  { game: "r1999", platform: "mobile", waktu: "2027-01-01T11:10:13.196Z", server: "Reverse: 1999 #twitter-feed", url: "https://discord.com/channels/928141101846650890/1130791835606982686/1588512889470328977", dariTeks: true, berlaku: "2027-01-03T10:00:00Z",
    teks: "Enter all three codes to get Clear Drop×90 and more!\n\n▼Exchange Codes\nTheFirstChiming\nCheersToCreators\nHappyNewYear2027\n\nExpiration Time: 2027-01-03 05:00 (UTC-5)",
    kode: ["TheFirstChiming", "CheersToCreators", "HappyNewYear2027"].map((code) => ({ code, reward: "a total of Clear Drop×90 and more (all three codes)" })) },
  // Neverness to Everness — #gift-code: riwayat-nte.mjs.
  ...RIWAYAT_NTE,
  // Diumumkan dua kali di #social-feed. Pesan kedua (tweet) terpotong sesudah "Annulith ×50", jadi hadiahnya tampil sepertiga. Teks dan tautan
  // dari pesan pertama yang utuh; jamnya sama persis dengan pesan kedua di feed, supaya entri ini yang menang. 31 Jan 00:00 UTC+8 = 30 Jan 16:00 UTC.
  { game: "nte", platform: "mobile", waktu: "2026-12-31T16:34:30.096Z", server: "NTE Global Official #social-feed", url: "https://discord.com/channels/1224197061889757204/1224240546734673922/1588225402869121168", dariTeks: true, berlaku: "2027-01-30T16:00:00Z",
    teks: "Gift for the Road Ahead\n▸Redeem Code: MIRTH\n▸Rewards: Annulith ×50, Fons ×20,000, Senior Hunter Guide ×3\n▸Valid Until: Jan 31, 2027, 0:00 (UTC+8)", kode: [{ code: "MIRTH", reward: "Annulith ×50 · Fons ×20,000 · Senior Hunter Guide ×3" }] },
  // Wuthering Waves — #server-updates dan #game-updates: riwayat-wuwa.mjs.
  ...RIWAYAT_WUWA,
  // GODDESS OF VICTORY: NIKKE — #cd-keys dan #game-news: riwayat-nikke.mjs.
  ...RIWAYAT_NIKKE,
  // Epic Seven — papan pengumuman resmi di STOVE: riwayat-e7.mjs.
  ...RIWAYAT_E7,
  // Shinobi Origins — #codes: riwayat-shinobi.mjs.
  ...RIWAYAT_SHINOBI,
  // TRENCH: DECAY — #codes: riwayat-trench.mjs.
  ...RIWAYAT_TRENCH,
  // Fish It! — #game-updates (sudah di-Follow sejak 16 Des 2026; tiga pengumuman
  // ini terbit sebelumnya). Tautan & screenshot dari pemilik situs 17 Des 2026.
  // ELEMENTAL26 >30 hari → hanya mengonfirmasi selama sumber masih catat aktif.
  { game: "fish-it", platform: "roblox", waktu: "2026-09-06T00:58:44Z", server: "Fish It! #📢┃game-updates", url: "https://discord.com/channels/1298127149919637525/1316285821510221856/1545961416094392350", masihAktif: "2026-12-19T15:55:00Z", teks: "New Code!: ELEMENTAL26\nPLAY NOW: https://www.roblox.com/games/121864768012064/Fish-It" },
  { game: "fish-it", platform: "roblox", waktu: "2026-11-29T02:09:54Z", server: "Fish It! #📢┃game-updates", url: "https://discord.com/channels/1298127149919637525/1316285821510221856/1576419909817077922", masihAktif: "2026-12-19T15:55:00Z", teks: "2ND ANNIVERSARY + ANOMALY UPDATE @everyone\nHappy 2nd Birthday, Fish It!\nThank you for 2 amazing years! Redeem code 2NDBIRTHDAY for a free Birthday Halo!" },
  { game: "fish-it", platform: "roblox", waktu: "2026-12-13T02:03:22Z", server: "Fish It! #📢┃game-updates", url: "https://discord.com/channels/1298127149919637525/1316285821510221856/1581491693595660349", teks: "New Code\nRedeem CHRISTMAS26 to claim your FREE Candy Cane Halo!" },
  // NEWYEARS27: baru bisa ditukar mulai 31 Des, jadi syaratnya ikut ditulis di hadiahnya. Jamnya disamakan dengan salinan
  // terbaru pengumuman ini di feed (27 Des 06.48 UTC), supaya entri ini yang menang.
  { game: "fish-it", platform: "roblox", waktu: "2026-12-27T06:48:22.344Z", server: "Fish It! #game-updates", url: "https://discord.com/channels/1298127149919637525/1316285821510221856/1586567561041022998", teks: "Free Code: NEWYEARS27\nRedeem code NEWYEARS27 from Dec 31 for a free 2027 Firework Crown halo!", dariTeks: true, kode: [{ code: "NEWYEARS27", reward: "free 2027 Firework Crown halo (from Dec 31)" }] },
  // Tanpa tautan pesan: copasan pemilik situs 19 Des 2026. Keduanya dilihat masih aktif di browser hari itu.
  // Kode lamanya yang sudah mati: riwayat-fish-it.mjs.
  { game: "fish-it", platform: "roblox", waktu: "2026-08-17T01:50:00Z", server: "Fish It! #🔥┃announcements", url: null, masihAktif: "2026-12-19T15:55:00Z", teks: "To help celebrate, we are running MEGA Luck for the next 4 hours and you can redeem the following code for a special lantern\n\nCode: `MERDEKA`", dariTeks: true, kode: [{ code: "MERDEKA", reward: "Kerupuk Lantern" }] },
  { game: "fish-it", platform: "roblox", waktu: "2026-11-29T02:17:00Z", server: "Fish It! #📢┃game-updates", url: null, masihAktif: "2026-12-19T15:55:00Z", teks: "@everyone For limited time you can use: `BDAYSPINYAY` for a free birthday spin", dariTeks: true, kode: [{ code: "BDAYSPINYAY", reward: "free birthday spin" }] },
  ...RIWAYAT_FISH_IT,
  // Throw An Egg Into Space — INFINITY UPDATE. Channel-nya di-Follow, tapi postingan ini belum diteruskan
  // (di channel pengumuman, postingan baru sampai ke pengikut sesudah adminnya menekan Publish).
  { game: "throw-an-egg-into-space", platform: "roblox", waktu: "2026-12-19T15:30:00Z", server: "Throw An Egg Into Space #「🆕」update-log", url: null, masihAktif: "2026-12-19T15:56:00Z", teks: "INFINITY UPDATE OUT NOW!\nCodes\n`METEOR` `70KLIKES`", dariTeks: true, kode: [{ code: "METEOR" }, { code: "70KLIKES" }] },
  // Whiteout Survival — #giftcodes, terbit sebelum Follow tersambung.
  { game: "wos", platform: "mobile", waktu: "2026-12-16T03:45:00Z", server: "Whiteout Survival #🎁giftcodes", url: "https://discord.com/channels/973157270554804264/973162050333327390/1582604510856089632", teks: "📌Code: 4EmrNaz4a\n⏰Valid Until: Dec. 20, 23:59 (UTC+0)\n🥳Redemption page: https://wos-giftcode.centurygame.com/" },
  // Sisanya (2022–2026): riwayat-wos.mjs.
  ...RIWAYAT_WOS,
  // Kingshot: #giveaway-n-code, Facebook, dan #announcement: riwayat-kingshot.mjs.
  ...RIWAYAT_KINGSHOT,
  // AFK Arena — #gift-code (di-Follow 17 Des 2026; dua pengumuman ini terbit
  // sebelumnya). Kodenya HANYA di banner, berlabel CLASSIC / COMPANIONS — dua
  // game KodeGG berbeda (afka / afkac). Thanksgiving: sumber pihak ketiga
  // menaruh kode Companions A7NP3SGEAV di AFK Arena Classic; ini membetulkannya.
  // Halloween (sudah lewat masa berlaku): kode Companions saja. Kode Classic-nya
  // terbaca "a7g7e7huj3" di screenshot tapi "a7g7e7hyj3" di game.guide dan di
  // sebagian varian OCR — tak ditulis selama ejaannya tak pasti.
  {
    game: "afka", platform: "mobile", waktu: "2026-12-01T22:45:19Z", server: "AFK Arena #gift-code",
    url: "https://discord.com/channels/441477431501783060/442959257466568715/1577455586218606769",
    teks: "Happy Thanksgiving from Esperia!\nTo thank you for every adventure we shared, we have prepared exclusive gift codes for everyone~\nRedeem now: https://cdkey.lilith.com/afk-global\nValid: <t:1795104000:f> - <t:1798732740:f>\nOne redemption per UID. Each code only works on its own server (Classic or Companions).",
    kode: [{ code: "A7F3HZIR3Q", game: "afka" }, { code: "A7NP3SGEAV", game: "afkac" }],
  },
  {
    game: "afka", platform: "mobile", waktu: "2026-11-10T21:30:58Z", server: "AFK Arena #gift-code",
    url: "https://discord.com/channels/441477431501783060/442959257466568715/1569826731232206981",
    teks: "Happy Halloween from Esperia!\nThis spooky season, we're celebrating in Esperia with Theowyn and Dracula and we've prepared exclusive gift codes for everyone~\nRedeem now: https://cdkey.lilith.com/afk-global\nValid Until: <t:1796054340:f>\nOne redemption per UID",
    kode: [{ code: "a7gcuga2tn", game: "afkac" }],
  },
  // Kolaborasi DanMachi V: bot cuma mencatat kode Companions, dan menaruhnya di AFK Arena Classic.
  {
    game: "afka", platform: "mobile", waktu: "2026-12-22T15:59:00Z", server: "AFK Arena #gift-code", dariTeks: true,
    url: "https://discord.com/channels/441477431501783060/442959257466568715/1584963589389688846",
    teks: "[AFK Arena × Is It Wrong to Try to Pick Up Girls in a Dungeon? V] is finally here!\nHere's a gift code to celebrate together:\nClassic: goafkxdanmachi\nCompanions：afkxdanmachigo",
    kode: [{ code: "goafkxdanmachi" }, { code: "afkxdanmachigo", game: "afkac" }],
  },
  // Kode Tahun Baru 2027: satu pesan untuk dua game ("Classic Server" / "Companions Server"), jadi bot menahannya. Jamnya sama persis dengan pesannya.
  {
    game: "afka", platform: "mobile", waktu: "2027-01-01T05:02:40.437Z", server: "AFK Arena #gift-code", dariTeks: true,
    url: "https://discord.com/channels/441477431501783060/442959257466568715/1588422185318350991",
    teks: "Dear Adventurers, as per tradition, we have a special New Year message to all of you from our Producer, Don!\nThank you for being part of Esperia’s journey, here’s a small gift to start the year right!\n\nRedemption Codes:\nClassic Server: DON2027classic\nCompanions Server: DON2027companions\n\nRedeem by <t:1801324800:f>. One redemption per ID.",
    kode: [{ code: "DON2027classic", endsAt: "2027-01-30T16:00:00Z" }, { code: "DON2027companions", game: "afkac", endsAt: "2027-01-30T16:00:00Z" }],
  },
  // Trench Decay — open playtest Verfall 2.0. Bot membaca kodenya tanpa kuota: batas 300 orang cuma tertulis di
  // pengumuman sebelumnya, 22 Des 14:41 UTC ("I will be releasing a code, where the first 300 people will be able to then play the game!").
  // Berakhir bersama playtest-nya: 22 Des 16:05 UTC developer menulis "I will leave it open for 24 hours!".
  {
    game: "trench-decay", platform: "roblox", waktu: "2026-12-22T15:01:35Z", berlaku: "2026-12-23T16:05:54Z", server: "TRENCH: DECAY #announcements", dariTeks: true, kuota: 1,
    url: "https://discord.com/channels/1435354354533273663/1435356607021191370/1584949024170180730",
    teks: "Hello! Here is the code:\n\nVERFALLOPENTEST\n\nAll you need to do is redeem it s you would normally, then in the War Table menu, click the Three stacked lines button top open up more for gameplay options, and you will have story mode unlocked again, where you can then create lobbies!",
    kode: [{ code: "VERFALLOPENTEST", reward: "story mode unlocked", batas: 300, cek: true }],
  },
  // Trench Decay — playtest War Table. Bot membaca kodenya tanpa kuota ("400 Playtest slots").
  // Jamnya sama dengan salinan pesan ini di feed (terbit aslinya 18.01.26 UTC), supaya entri ini yang menang.
  {
    game: "trench-decay", platform: "roblox", waktu: "2026-12-28T18:02:56.603Z", server: "TRENCH: DECAY #announcements", dariTeks: true, kuota: 1,
    url: "https://discord.com/channels/1435354354533273663/1435356607021191370/1587168615751483533",
    teks: "Here is the code: THEFIRSTWAR (400 Playtest slots)\n\nYou will simply need to navigate to the three dashed menu button and click on War Table. From there, you can play as you wish!",
    kode: [{ code: "THEFIRSTWAR", batas: 400 }],
  },
  // Trench Decay — "You have 3 days to claim" di #update-log 2 Jan 2027 itu untuk Victor Titles, tapi bot menempelkannya ke dua kode ini
  // sebagai tanggal berakhir → permanen (= tanpa tanggal; developernya tak menulis batas). Jamnya sama dengan salinan pesan ini di feed.
  {
    game: "trench-decay", platform: "roblox", waktu: "2027-01-02T16:20:58.134Z", server: "TRENCH: DECAY #📝・update-log", dariTeks: true,
    url: "https://discord.com/channels/1435354354533273663/1522788650843373638/1588954866439684146",
    teks: "MENUS & CODES\n- NEWYEARDAY now works as well as NEWYEARSDAY",
    kode: [{ code: "NEWYEARDAY", permanen: true }, { code: "NEWYEARSDAY", reward: "The Midnight Watch", permanen: true }],
  },
  // Zenless Zone Zero — kode siaran Versi 3.5. Kodenya HANYA di gambar, di bawah "REDEMPTION CODE | VALID UNTIL
  // JANUARY 1 23:59:59 (UTC+8)"; terbaca OCR (issue 201) dan sama dengan lima situs pencatat. Hadiahnya tak disebut.
  // Jamnya jam salinan pesan ini di feed (terbit aslinya 12.33.17 UTC).
  {
    game: "zzz", platform: "mobile", waktu: "2026-12-30T13:28:01.279Z", berlaku: "2027-01-01T15:59:59Z", server: "Zenless Zone Zero Official #twitter-feed",
    url: "https://discord.com/channels/951972846152859699/972767979752275988/1587810811076944004",
    teks: "Zenless Zone Zero Version 3.5 \"In Our Times\" Special Program | Intel Report\n\nIn Our Times\nThe ballads of years past, and the dawn of something new... They meet again at long last, right here.\nNew Agents Cecilia and Hugie are coming soon!\nLook forward to a new outfit, Polychrome rewards, new story content, and new event gameplay in Version 3.5!\n\nThe Special Program redemption code will expire on January 1 at 23:59:59 (UTC+8). Don't forget to redeem it~\nView the image below to see the highlights of this Special Program!",
    kode: [{ code: "WITHCECILIA" }],
  },
  // Blue Archive — #game-news (screenshot pemilik situs 17 Des 2026). Kodenya
  // HANYA di banner, di bawah label "COUPON CODE". Awal teks pesan terpotong
  // di screenshot; bagian yang terlihat disalin. 5YEARSWITHSENSEI masih tampil
  // aktif dari Beebom padahal berlaku sampai 24 Nov; KIRAKIRAERIKA belum ada
  // di data sama sekali. Pesan 30 Okt ("catching up on the missed coupon
  // codes", dua banner) tak ditulis: kodenya terpotong di screenshot.
  {
    game: "ba", platform: "mobile", waktu: "2026-11-08T10:29:22Z", server: "Blue Archive Official(GL) #game-news",
    url: "https://discord.com/channels/890474004094263357/909652005612560425/1568935459021918378",
    teks: "You can redeem the coupon once per account until <t:1795532400:F> (your local time).\nDon't miss the 2 previous coupons as it end the following day >> #game-news\nOfficial News: https://forum.nexon.com/bluearchive-en/board_view?board=3218&thread=3572533\nHow do I use a coupon code? >> https://forum.nexon.com/bluearchive-en/board_view?board=3221&thread=2121095 Android & Steam PC Sensei can use in-game app to redeem. For iOS (even Android & Steam PC) Sensei, must use the website linked as instructed",
    kode: [{ code: "5YEARSWITHSENSEI" }],
  },
  {
    game: "ba", platform: "mobile", waktu: "2026-09-11T11:34:17Z", server: "Blue Archive Official(GL) #game-news",
    url: "https://discord.com/channels/890474004094263357/909652005612560425/1547933299719012352",
    teks: "twinkling encounter with Erika! You can redeem the coupon once per account until <t:1791558000:F> (your local time).\nOfficial News: https://forum.nexon.com/bluearchive-en/board_view?board=3028&thread=3537353\nHow do I use a coupon code? >> https://forum.nexon.com/bluearchive-en/board_view?board=3221&thread=2121095 (Android & Steam PC Sensei can use in-game app to redeem. For iOS (even Android & Steam PC) Sensei, must use the website linked as instructed)",
    kode: [{ code: "KIRAKIRAERIKA", reward: "Pyroxene ×300" }],
  },
  // Kodenya ada di gambar dan sudah dibaca bot, tapi hadiahnya (di teks) terlewat.
  {
    game: "ba", platform: "mobile", waktu: "2026-12-25T01:53:34.633Z", server: "Blue Archive Official(GL) #game-news",
    url: "https://discord.com/channels/890474004094263357/909652005612560425/1585827359536193536",
    teks: "We've also prepared a Christmas celebration gift for you, so be sure to check out the coupon code below and claim your 300 Pyroxenes!\nYou can redeem the coupon once per account until <t:1798729200:F> (your local time).",
    kode: [{ code: "SNOWYTEAPARTY26", reward: "Pyroxene ×300" }],
  },
  // คนใต้เนทีฟ (Native Southerner, Roblox) — #🎁โค้ด-codes-kod: channel BIASA,
  // tak bisa di-Follow. Screenshot pemilik situs 17 Des 2026 (waktu lokal GMT+4).
  // Pengumuman multibahasa (TH/EN/MY/ID): teks = bagian EN-nya; yang hanya
  // berbahasa Thai ditulis Thai. Data kita sebelumnya hanya punya THX30M.
  // Kode berkuota kecil ("มี 40,000 สิทธิ์") = segeraMati: hanya mengonfirmasi.
  // NOSLEEP (5.000 klaim, habis 11 Des) ditulis untuk ARSIP.
  // Hadiah pengumuman yang hanya berbahasa Thai (THX1M–THX40K) diterjemahkan 18 Des 2026 dengan
  // istilah Inggris resmi dari pengumuman game ini sendiri (THX50K dst.).
  // `cek: true` (HIWCODE, SANTA, THX70K, THX50K, THX40K, DURIAN): 18 Des 2026 sudah tak ada di
  // daftar kode aktif wiki resminya (ns.hagame.gg/id/codes: "hanya menampilkan yang masih bisa").
  // THX60K cuma disebut namanya di channel berita 12 Des; hadiah & masa berlakunya dari wiki itu
  // ("Terbatas", "Berakhir dalam 1 hr" bersama THX20M).
  { game: "native-southerner", platform: "roblox", waktu: "2026-12-12T13:10:00Z", server: "คนใต้เนทีฟ #📣ประกาศ-news-berita", url: null, dariTeks: true, berlaku: "2026-12-20T13:35:00Z",
    teks: "โค้ด THX60K ก็ไม่ได้บิดนะ", kode: [{ code: "THX60K", reward: "฿60 + special reward", batas: true }] },
  { game: "native-southerner", platform: "roblox", waktu: "2026-12-03T22:28:00Z", server: "คนใต้เนทีฟ #📣ประกาศ-news-berita", url: null, dariTeks: true, berlaku: "2026-12-17T22:00:00Z",
    teks: "โค้ด: SORRY แทนคำขอโทษ\nได้รับ\nตั๋วกระสุนฟรี 3 ใบ\nบัตรประกันตัว 10 ใบ\nมี 10,000 สิทธิ์\nใช้ได้คนละ 1 ครั้ง · หมดเขต 18 ธ.ค. ตี 5",
    kode: [{ code: "SORRY", reward: "3 free ammo tickets, 10 bail cards" }] },
  ...[
    // Bot melewatkan hadiah dan masa berlaku 14 harinya ("14 วันนับจากเปิดโค้ด"). Jamnya sama dengan pesan di feed, supaya entri ini yang menang.
    { waktu: "2026-12-31T17:11:36.734Z", id: "1588243240778207346", dariTeks: true,
      teks: "Happy New Year! Code HNY2027 for the first 200,000 players!\n2 meal coupons, 2 drink coupons, 2 Sea ×2 cards and 2 Land ×2 cards (1h each), 5 auto-fishing tickets (2h each), 2-day rentals of a Lv.2 Hua Thong boat and an Angkot van, 5 Golden Sato seed packs and 5 bail cards.\nRedeem in-game • 14 days • Once per account",
      kode: [{ code: "HNY2027", reward: "2 meal coupons, 2 drink coupons, 2 Sea ×2 cards and 2 Land ×2 cards (1h each), 5 auto-fishing tickets (2h each), 2-day rentals of a Lv.2 Hua Thong boat and an Angkot van, 5 Golden Sato seed packs and 5 bail cards", endsAt: "2027-01-14T17:11:36.734Z", batas: 200000 }] },
    // Bot melewatkan masa berlaku 14 harinya. Jamnya sama dengan pesan di feed, supaya entri ini yang menang.
    { waktu: "2026-12-28T07:14:49.136Z", id: "1587005889230020689", dariTeks: true,
      teks: "🐟 Salt Smash Event! Code `KAPONG` for the first 200,000 players!\n🎁 2 meal coupons, 2 drink coupons, 2 Sea ×2 cards, 2 Land ×2 cards and 18 auto-fishing tickets (1h each), a 1-day Lv.2 Hua Thong boat rental and 5 bail cards.\n⏳ Redeem in-game • 14 days • Once per account",
      kode: [{ code: "KAPONG", reward: "2 meal coupons, 2 drink coupons, 2 Sea ×2 cards, 2 Land ×2 cards and 18 auto-fishing tickets (1h each), a 1-day Lv.2 Hua Thong boat rental and 5 bail cards", endsAt: "2027-01-11T07:14:49.136Z", batas: 200000 }] },
    { waktu: "2026-12-27T14:57:40.582Z", id: "1586759983251324929", dariTeks: true,
      teks: "🎉 Thanks for 60 MILLION visits! `THX60M` • First 200,000 players!\n🎁 2 meal coupons, 2 drink coupons, 2 Sea ×2 cards, 2 Land ×2 cards and 12 auto-fishing tickets (1h each), 1-day party speaker and Angkot rentals, 10 bail cards.\n⏳ Redeem in-game • 14 days • Once per account",
      kode: [{ code: "THX60M", reward: "2 meal coupons, 2 drink coupons, 2 Sea ×2 cards, 2 Land ×2 cards and 12 auto-fishing tickets (1h each), 1-day party speaker and Angkot rentals, 10 bail cards", endsAt: "2027-01-10T14:57:40.582Z", batas: 200000 }] },
    // Ekspor channel pemilik situs 20 Des 2026; bot sudah menangkap kodenya, hadiahnya dari bagian EN.
    { waktu: "2026-12-20T16:02:36Z", id: "1584239610941153432", dariTeks: true,
      teks: "EN Happy Birthday, FishDude! Redeem HBDFISH in-game for a 3h auto-fishing ticket, 2-day Angkot rental, 1-day Family Trike rental and 10 bail cards. First 100,000 players, once each. Ends 3 Jan 2027 at 22:48 ICT. Auto-fishing time continues offline.",
      kode: [{ code: "HBDFISH", reward: "3h auto-fishing ticket, 2-day Angkot rental, 1-day Family Trike rental and 10 bail cards", endsAt: "2027-01-03T15:48:00Z", batas: 100000 }] },
    { waktu: "2026-12-20T14:04:00Z", id: "1584210004758499462", dariTeks: true,
      teks: "EN Celebrating 80K & 40M! THX80K: 8 auto-fishing tickets (2h each), 1-day party speaker rental, 10 bail cards. THX40M: 6 auto-fishing tickets (1h each), 1-day Lv.2 boat rental, 5 Golden Sator packs, 5 bail cards. Both codes also give 1 rice coupon, 1 water coupon, 2 Land ×2 and 2 Sea ×2 cards (1h each). 100,000 uses per code, once per player. Expires 3 Jan 2027 (Thai time).",
      kode: [
        { code: "THX80K", reward: "8 auto-fishing tickets (2h each), 1-day party speaker rental, 10 bail cards, 1 rice coupon, 1 water coupon, 2 Land ×2 and 2 Sea ×2 cards (1h each)", endsAt: "2027-01-03T16:59:59Z", batas: 100000 },
        { code: "THX40M", reward: "6 auto-fishing tickets (1h each), 1-day Lv.2 boat rental, 5 Golden Sator packs, 5 bail cards, 1 rice coupon, 1 water coupon, 2 Land ×2 and 2 Sea ×2 cards (1h each)", endsAt: "2027-01-03T16:59:59Z", batas: 100000 },
      ] },
    // Screenshot & tautan pemilik situs 18 Des 2026.
    { waktu: "2026-12-18T09:20:02Z", id: "1583413525252939827", dariTeks: true,
      teks: "EN Hungry for codes? Here you go! Code HIWCODE, first 50,000 players only, one use per player, until 25 Dec 16:15 (Thai time): 4 auto-fishing tickets (2 h each), Land ×2 card 1 h, Sea ×2 card 1 h, 10 bail cards. The auto tickets and ×2 cards keep counting after you leave the game.",
      kode: [{ code: "HIWCODE", reward: "4 auto-fishing tickets (2 h each), Land ×2 card 1 h, Sea ×2 card 1 h, 10 bail cards", cek: true }] },
    { waktu: "2026-12-15T18:40:21Z", id: "1582467369769500916", dariTeks: true,
      teks: "EN Thank you for 30 million visits! Code THX30M, no player limit, one use per player, until 30 Dec 01:37 (Thai time): auto-fishing ticket 12 h, 2 Sea ×2 cards and 2 Land ×2 cards (1 h each), party speaker 1 day, 10 bail cards, 1 rice coupon & 1 drink coupon. The auto ticket and ×2 cards keep counting after you leave the game.",
      kode: [{ code: "THX30M", reward: "auto-fishing ticket 12 h, 2 Sea ×2 cards and 2 Land ×2 cards (1 h each), party speaker 1 day, 10 bail cards, 1 rice coupon & 1 drink coupon" }] },
    { waktu: "2026-12-12T20:56:04Z", id: "1581414357496111357", dariTeks: true,
      teks: "EN Christmas is here + thank you for 20 million visits! Two codes, use both, once each per player, until 20 Dec 20:35 (Thai time). SANTA (first 100,000 players): auto-fishing ticket 12 h. THX20M (no limit): auto-fishing ticket 10 h. Both also give 2 Sea ×2 cards and 2 Land ×2 cards (1 h each), boombox speaker 1 day, 10 bail cards, 1 rice coupon & 1 drink coupon. The auto ticket and ×2 cards keep counting after you leave the game.",
      kode: [{ code: "SANTA", reward: "auto-fishing ticket 12 h, 2 Sea ×2 cards and 2 Land ×2 cards (1 h each), boombox speaker 1 day, 10 bail cards, 1 rice coupon & 1 drink coupon", cek: true }, { code: "THX20M", reward: "auto-fishing ticket 10 h, 2 Sea ×2 cards and 2 Land ×2 cards (1 h each), boombox speaker 1 day, 10 bail cards, 1 rice coupon & 1 drink coupon", batas: null }] },
    { waktu: "2026-12-11T13:48:16Z", id: "1580944312936697938", dariTeks: true,
      teks: "EN Thank you for 70K! Code THX70K, one use per player, until 20 Dec 20:35 (Thai time): auto-fishing ticket 12 h, Land ×2 & Sea ×2 cards 3 h, Huatong boat Lv2 6 h, party speaker 1 day, 15 bail cards, 1 rice coupon & 1 drink coupon. The auto ticket and ×2 cards keep counting after you leave the game.",
      kode: [{ code: "THX70K", reward: "auto-fishing ticket 12 h, Land ×2 & Sea ×2 cards 3 h, Huatong boat Lv2 6 h, party speaker 1 day, 15 bail cards, 1 rice coupon & 1 drink coupon", cek: true }] },
    { waktu: "2026-12-10T12:29:01Z", id: "1580561979603689605", dariTeks: true,
      teks: "EN Thank you for 50K! Code THX50K, one use per player, until 20 Dec 20:35 (Thai time): auto-fishing ticket 10 h, Land ×2 & Sea ×2 cards 3 h, Huatong boat Lv2 6 h, party speaker 1 day, 15 bail cards, rice & drink coupons ×2. The auto ticket keeps counting after you leave the game.",
      kode: [{ code: "THX50K", reward: "auto-fishing ticket 10 h, Land ×2 & Sea ×2 cards 3 h, Huatong boat Lv2 6 h, party speaker 1 day, 15 bail cards, rice & drink coupons ×2", cek: true }] },
    { waktu: "2026-12-07T14:07:58Z", id: "1579499718298570843", dariTeks: true,
      teks: "ขอบคุณ 10 ล้านครั้ง! แจกโค้ดฟรีทุกคน\nโค้ด: THX10M\nรับได้คนละ 1 ครั้ง ไม่จำกัดจำนวนคน",
      kode: [{ code: "THX10M", reward: "auto-fishing ticket 3 h, Sea ×2 card 2 h, Land ×2 card 2 h, Huatong boat Lv2 12 h, 10 beta seed packs, 5 bail cards, 1 rice coupon & 1 drink coupon" }] },
    { waktu: "2026-12-06T15:32:11Z", id: "1579158524255015035", dariTeks: true, berlaku: "2026-12-20T13:30:00Z",
      teks: "ออนไลน์พร้อมกันทะลุ 40,000 คนแล้ว!\nโค้ด: THX40K\nมี 40,000 สิทธิ์\nใช้ได้คนละ 1 ครั้ง · หมดเขต 20 ธ.ค. 2 ทุ่มครึ่ง",
      kode: [{ code: "THX40K", reward: "auto-fishing ticket 2 h, Land ×2 card 4 h, 10 bail cards, 1 rice coupon & 1 drink coupon", cek: true }] },
    { waktu: "2026-12-06T15:19:12Z", id: "1579155257265487903", dariTeks: true, berlaku: "2026-12-20T13:30:00Z",
      teks: "โค้ดฉลองอัปเดตทุเรียนทอง!\nDURIAN\n50,000 สิทธิ์ · ใช้ได้คนละ 1 ครั้ง · หมดเขต 20 ธ.ค. 2 ทุ่มครึ่ง",
      kode: [{ code: "DURIAN", reward: "auto-fishing ticket 8 h, Sea ×2 card 2 h, Land ×2 card 4 h, boombox speaker 1 day, family trike 1 day, rice & drink coupons ×2", cek: true }] },
    { waktu: "2026-12-04T12:54:24Z", id: "1578394039500279820", dariTeks: true, berlaku: "2026-12-18T12:00:00Z",
      teks: "ออนไลน์พร้อมกันทะลุ 30,000 คนแล้ว!\nโค้ด: THX30K\nมี 30,000 สิทธิ์ เท่ากับจำนวนคนที่มาเล่นพร้อมกัน\nใช้ได้คนละ 1 ครั้ง · หมดเขต 18 ธ.ค. 1 ทุ่ม",
      kode: [{ code: "THX30K", reward: "auto-fishing ticket 2 h, Sea ×2 card 1 h, Land ×2 card 1 h, boombox speaker 1 day, family trike 1 day, 10 beta seed packs" }] },
    { waktu: "2026-12-01T20:44:56Z", id: "1577425289015857185", dariTeks: true,
      teks: "ขอบคุณล่วงหน้า 3 ล้านวิสิต!\nโค้ด: THX3M\nใช้ได้คนละ 1 ครั้ง · ไม่มีวันหมดอายุ",
      kode: [{ code: "THX3M", reward: "auto-fishing ticket 3 h, Sea ×2 card 2 h, Land ×2 card 2 h, Huatong boat Lv2 6 h, 10 beta seed packs, 1 rice coupon & 1 drink coupon" }] },
    { waktu: "2026-12-01T03:43:11Z", id: "1577168159830581411", dariTeks: true,
      teks: "2M visits, thank you! Code THX2M: family trike rental 12 h (7 seats, don't crash or everyone flies off!), 20,000 cash and more.",
      kode: [{ code: "THX2M", reward: "20,000 cash, auto-fishing ticket 6 h, family trike 12 h, 10 beta seed packs, rice & drink coupons ×2" }] },
    { waktu: "2026-11-30T06:59:42Z", id: "1576855225095159939", dariTeks: true,
      teks: "2 free codes! THX1M (thanks for 1M visits) and RELEASE (game launch). Redeem in game. One use per player for each code.",
      kode: [{ code: "THX1M", reward: "15,000 cash, auto-fishing ticket 6 h, Sea ×2 card 2 h, Land ×2 card 2 h, boombox speaker 1 day, 10 beta seed packs" }, { code: "RELEASE", reward: "2 auto-fishing tickets (3 h each), Sea ×2 card 2 h, Land ×2 card 2 h, boombox speaker 1 day, 10 beta seed packs" }] },
    { waktu: "2026-12-03T21:27:19Z", id: "1578160734221631700", dariTeks: true, berlaku: "2026-12-10T21:00:00Z",
      teks: "ของขวัญสำหรับสายนอนดึก ที่ยังนั่งตกปลากันอยู่ตอนนี้\nโค้ด: NOSLEEP\nมีแค่ 5,000 สิทธิ์ ใครมาก่อนได้ก่อน\nใช้ได้คนละ 1 ครั้ง · หมดเขต 11 ธ.ค. ตี 4",
      kode: [{ code: "NOSLEEP", reward: "auto-fishing ticket 2 h, Sea ×2 card 1 h, Land ×2 card 1 h" }] },
  ].map(({ id, ...e }) => ({ game: "native-southerner", platform: "roblox", server: "คนใต้เนทีฟ #🎁โค้ด-codes-kod", url: `https://discord.com/channels/1570993525959565333/1576843229330935899/${id}`, ...e })),
  // Sword x Staff: seluruh #gift-code dan kode di #announcements (ekspor 24 Des 2026).
  ...RIWAYAT_SXS,
  // ── ARSIP: kode Discord resmi yang SUDAH MATI dan belum pernah masuk data kita
  // (screenshot pemilik situs 17 Des 2026; permintaan: arsip jadi database lengkap).
  // `mati: true` = diketahui mati walau pengumumannya tak menyebut tanggal.
  // Tears of Themis — #twitter-announcements
  ...[
    // Bot memakai jam MULAI dari rentang "Valid Until: A - -B" sebagai jam berakhir. Jamnya sama
    // dengan pesan di feed, supaya entri ini yang menang.
    { waktu: "2026-12-31T02:17:55.047Z", id: "1588014238515990640", dariTeks: true,
      teks: "✦ #TearsOfThemis × Anhui Travel ✦ Collab Event Bonus\n\nThe Unfettered Journey event is now available. Don't forget to redeem the limited \"Travel - Anhui's Charm\" Namecard and join the event!\n\nCode:ANHUITRAVEL\nValid Until: 2026/12/31 11:00- -2027/1/7 04:00(UTC+9)\nRedeem at:https://t.co/MtS5NuzyWz\n\n#TheUnfetteredJourney",
      kode: [{ code: "ANHUITRAVEL", reward: "\"Travel - Anhui's Charm\" Namecard", endsAt: "2027-01-06T19:00:00Z" }] },
    // Feed sudah menerimanya (18 Des 2026) tapi pembaca gagal karena "RC\\:" — pesan
    // lama tak dibaca ulang, jadi dimasukkan di sini (teks dari pemilik situs).
    { waktu: "2026-12-18T02:01:39Z", id: "1583303201577369840",
      teks: "Snuggy Gifts - Day 1\n\nWhen the first snow falls on the windowsill, winter wishes are folded into this gift.\n\nDay 1: S-Chip ×80, Energy Drink Family Pack ×1, Stellin ×30,000\nRC: TQR1LHVMAJ\nValid until: 2027/1/17 23:59 (UTC+9)\nRedeem at: https://hoyo.link/QmWhE4cVY\n\n#TearsOfThemis" },
    { waktu: "2026-08-24T02:01:27Z", id: "1541266158735597589",
      teks: "✦ Embracing the Heat ✦ Redemption Code 2\n\nAs night falls, a refreshing breeze blows. Don't miss out on today's redemption code!\n\n✦ S-Chip ×80, Oracle of Justice III ×30\n✦ RC: 7IIHQ1R8XP\n✦ Valid until: 2026/9/23 23:59 (UTC+9)\n✦ Redeem at: hoyo.link/AJcQ4iE3v" },
    { waktu: "2026-09-21T02:01:49Z", id: "1551413111561527317",
      teks: "Early Autumn Gifts - Day 2\n\nAs night falls, the refreshing autumn breeze blows. Don't miss out on today's redemption code!\n\nDay 2: S-Chip ×80, Oracle of Justice III ×30\nRC: 0TP747VVER\nValid until: 2026/10/20 23:59 (UTC+9)\nRedeem at: hoyo.link/2BpOyYSkp" },
    { waktu: "2026-09-24T02:01:47Z", id: "1552500265050050680", mati: true,
      teks: "Release Bonus\nRedeem the \"Judgment\" code for S-Chip ×180\n>>https://hoyo.link/7HEXsaCC7\n\nLucky Draw\nRepost to win a 50 USD Gift Card and S-Chip ×3280 !\n\nEvent Coming on 2026/9/29!" },
    { waktu: "2026-09-27T03:01:39Z", id: "1553602496390373496", mati: true,
      teks: "HoYoLAB Vyn's Birthday Event\n\nSend your birthday wishes to Vyn in the comment section to get a FREE Profile Page Background Image, redemption code for S-Chips, & more!\n\nJoin Now>>\nhttps://hoyo.link/wZOYqQ0BD\n\nRedeem HBDVyn2026 Rewards>>\nhttps://hoyo.link/6mzNbCpd6" },
  ].map(({ id, ...e }) => ({ game: "tot", platform: "mobile", server: "Tears of Themis Official Server #twitter-announcements", url: `https://discord.com/channels/836849831413547019/836849832236154973/${id}`, ...e })),
  // Guardian Tales — #news, ekspor lengkap 24 Des 2026 (riwayat-gtales.mjs)
  ...RIWAYAT_GTALES,
  // Diablo Immortal — #announcements (server KOMUNITAS → sumber "Discord komunitas")
  ...[
    { waktu: "2026-11-20T22:14:24Z", id: "1573461538684145684", mati: true,
      teks: "REDEEM CODE \"NOCOWS\" FOR REWARDS\nRedeem at:\nhttps://diabloimmortalredeem.com/" },
    { waktu: "2026-09-29T10:00:05Z", id: "1554432571629371453", mati: true,
      teks: "Use code HELLSPAWN to recieve:\n• 1x Legendary Crest\n• 3x Rare Crest\n• 1x Legendary Gear (random)\n• 6x Citrine\n• 6x Ruby\n\nRedeem your code at:\nhttps://diabloimmortalredeem.com/" },
    { waktu: "2026-09-17T10:00:08Z", id: "1550083931649347594",
      teks: "From September 17 through October 31, redeem code MADETOSUFFER to receive:\n\n• 1 Legendary Crest\n• 3 Rare Crests\n• 1 random Legendary Gear item\n• 3 Aquamarines\n• 3 Sapphires\n• 3 Rubies\n\nThe code may be redeemed once per account and is limited to the first 500,000 redemptions, so claim your rewards before they're gone. Redeem your code at: https://diabloimmortalredeem.com/" },
    { waktu: "2026-06-17T15:12:53Z", id: "1516822955076747286", mati: true,
      teks: "Promo Code\nThe Warlock is here! Celebrate the arrival of our newest Class with a special Promo Code! Head to diabloimmortalredeem.com to redeem the code HELLOBEYSME" },
  ].map(({ id, ...e }) => ({ game: "diablo", platform: "mobile", server: "Diablo Immortal #announcements", url: `https://discord.com/channels/1306678804848185344/1316441201821483008/${id}`, ...e })),
  // Blox Fruits (Roblox) — semua kode yang pernah ditulis utuh di Discord resminya (ekspor pemilik situs 24 Des 2026, pesan 2019–22 Des 2026).
  // Kode di video YouTube-nya hanya disebut "berlaku seminggu" tanpa ditulis, jadi tidak dicatat di sini. EASTEREXP dan fudd10 tak pernah
  // diberi tanggal habis dan masih dicatat aktif oleh sumber lain; yang lain sudah mati (UPD14 menggantikan 1BILLION, 20 Mar 2021).
  ...[
    ["2019-12-25T09:04:00Z", "announcements", "659320617035890708", true, [{ code: "XMAS", reward: "Stat Refund" }], "Use code XMAS for a free stat refund! Expires Friday."],
    ["2021-01-09T07:24:00Z", "announcements", "797365073738858527", true, [{ code: "SHUTDOWNFIX" }], "Sorry for the shutdown - use code: SHUTDOWNFIX when you rejoin!"],
    ["2021-01-11T09:42:00Z", "announcements", "798124785094623293", true, [{ code: "SHUTDOWNFIX2", reward: "2x EXP (40 minutes)" }], "Use code SHUTDOWNFIX2 for 40 minutes of 2x exp"],
    ["2021-02-26T07:11:00Z", "announcements", "814756597145665586", true, [{ code: "1BILLION", reward: "2x EXP (2 hours)" }], "use code 1BILLION for 2x exp for 2 hours"],
    ["2021-03-20T04:32:00Z", "game-updates", "822688977408622592", true, [{ code: "UPD14" }], "Disabled 1 billion code. New code: UPD14"],
    ["2021-05-14T00:44:00Z", "server-announcements", "842562933825339423", false, [{ code: "fudd10" }], "Use code fudd10 in blox fruits"],
    ["2022-10-06T01:33:00Z", "server-announcements", "1027393039678849064", true, [{ code: "GAMERROBOT_YT", reward: "2x EXP (20 minutes)" }], "NEW CODE: “GAMERROBOT_YT” (2x EXP boost for 20 minutes)"],
    ["2026-03-28T16:06:00Z", "announcements", "1487482967021453542", false, [{ code: "EASTEREXP", reward: "2x EXP (20 minutes)" }], ":egg: 20 mins 2x EXP code: EASTEREXP"],
  ].map(([waktu, kanal, id, mati, kode, teks]) => ({ game: "bloxfruits", platform: "roblox", server: `Blox Fruits #${kanal}`, waktu, ...(mati ? { mati: true } : {}), dariTeks: true, url: `https://discord.com/channels/586704051148816385/${{ announcements: "586706702649524234", "game-updates": "586709988978851841", "server-announcements": "587000520791818251" }[kanal]}/${id}`, teks, kode })),
  // Evade (Roblox) — thread "Codes" di forum #faq Discord resminya (ekspor pemilik situs 24 Des 2026). Staf mencatat tiap kode di sana
  // dan mengedit pesannya dari centang menjadi silang saat kodenya mati. WINTERISHERE2026 HANYA diumumkan di sana: tak ada di
  // #announcements, #change-log, atau #news, jadi kode Evade berikutnya perlu di-Forward dari thread itu.
  // Tiga kode lama masih dicentang (therealdeal, 901, hdc_roblox), tapi centangnya terakhir ditinjau 18 Mar 2026, sebelum backend game
  // ditulis ulang (Datahaul, 18 Jul), dan RoCodes serta Den mencatatnya mati Agu–Sep 2026: dibiarkan di arsip, tidak dihidupkan.
  // "逃避是个糟糕的游戏" cuma lelucon ("it was never real") dan sengaja tidak dicatat.
  { game: "evade", platform: "roblox", server: "Evade #faq", waktu: "2026-12-19T12:32:59Z", dariTeks: true, masihAktif: "2026-12-24T12:00:00Z",
    url: "https://discord.com/channels/796246474589470761/1353415857421815919/1583824470462824499",
    teks: "WINTERISHERE2026: 300 tokens & 15 points", kode: [{ code: "WINTERISHERE2026", reward: "300 Tokens & 15 Points" }] },
  ...[
    ["2025-01-29T00:00:00Z", "1353416931239137371", [{ code: "lunaryear", reward: "600 Tokens" }, { code: "anewday", reward: "40 Points" }], "lunaryear: 600 Tokens (Jan 29th, 2025)\nanewday: 40 Tokens (Jan 29th, 2025)"],
    ["2025-03-01T00:00:00Z", "1353416993696383118", [{ code: "march1stincident", reward: "50 Points" }, { code: "theaftermath", reward: "1000 Tokens" }], "march1stincident: 50 Points (March 1st, 2025)\ntheaftermath: 1000 Tokens (March 1st, 2025)"],
    ["2025-04-01T19:55:48Z", "1356718717056319729", [{ code: "gullible", reward: "30 Tokens" }], "gullible: 30 Tokens"],
    ["2025-04-02T02:52:26Z", "1356823564283678810", [{ code: "barrierbroke", reward: "40 Points" }], "barrierbroke: 40 Points"],
    ["2025-07-06T04:15:54Z", "1391271418955694186", [{ code: "summeroopsies", reward: "30 points" }], "summeroopsies: 30 points"],
    ["2025-07-06T04:15:56Z", "1391271427637907556", [{ code: "summeroopsies2", reward: "50 tickets" }], "summeroopsies2: 50 tickets"],
    ["2025-08-04T22:17:18Z", "1402052806898221197", [{ code: "evadethebirthdayboy", reward: "40 points" }], "evadethebirthdayboy: 40 points"],
    ["2025-08-22T05:04:13Z", "1408315805359280280", [{ code: "900", reward: "10 points" }], "900: 10 points"],
    ["2025-10-25T23:23:18Z", "1431785225050001528", [{ code: "halloween_23", reward: "23 points" }], "halloween_23: 23 points"],
    ["2025-11-10T07:42:40Z", "1437346709196898405", [{ code: "indebt", reward: "30 points" }, { code: "indebt2", reward: "1000 tokens" }], "indebt: 30 points\nindebt2: 1000 tokens"],
    ["2025-12-01T03:40:02Z", "1444895795416535205", [{ code: "THANKSGIVING2025", reward: "15 points" }], "THANKSGIVING2025: 15 points"],
    ["2025-12-20T04:50:26Z", "1451798883708567695", [{ code: "iloveevadewinterupdate", reward: "20 points" }], "iloveevadewinterupdate: 20 points"],
    ["2026-01-01T01:07:36Z", "1456091459555033180", [{ code: "HappyNewYears2026", reward: "26 points" }], "HappyNewYears2026: 26 points"],
    ["2026-06-28T01:59:34Z", "1520609577438023725", [{ code: "TrollgeTungTungEyelessBaldiBacteriaPacmanDefect", reward: "30 points" }], "TrollgeTungTungEyelessBaldiBacteriaPacmanDefect: 30 points"],
    ["2026-07-19T09:23:52Z", "1528331532291407942", [{ code: "isurviveddatahaul", reward: "60 points" }], "isurviveddatahaul: 60 points"],
    ["2026-07-19T12:40:22Z", "1528380985111220385", [{ code: "SUMMER2026", reward: "50 points" }], "SUMMER2026: 50 points"],
    ["2026-08-04T23:34:21Z", "1534343769405522052", [{ code: "HAPPY4THBIRTHDAYEVADE", reward: "40 points" }], "HAPPY4THBIRTHDAYEVADE: 40 points"],
    ["2026-10-17T05:29:42Z", "1560887512757571677", [{ code: "HALLOWEEN2026", reward: "40 Event Tickets" }], "HALLOWEEN2026: 40 Event Tickets"],
    ["2026-10-19T05:55:12Z", "1561618704670785639", [{ code: "iloveevade", reward: "15 event tickets" }], "iloveevade: 15 event tickets"],
  ].map(([waktu, id, kode, teks]) => ({ game: "evade", platform: "roblox", server: "Evade #faq", waktu, mati: true, dariTeks: true, url: `https://discord.com/channels/796246474589470761/1353415857421815919/${id}`, teks, kode })),
  // Anime Crusaders X (Roblox) — #announcements, sebelum di-Follow (17 Des 2026).
  // Kode-kode lain di screenshot pemilik situs sudah ada di data (RoCodes/Den);
  // dua pengumuman terbaru ini belum.
  ...[
    { waktu: "2026-12-18T13:27:08Z", id: "1583475708087509195",
      teks: "Our Trading api is coming back online you should be able to use bundles, we also fixed some other bugs\nUse Code: `MAJORBUGFIXESCHRISTMAS`\n\nGame Link: https://www.roblox.com/games/107573139811370/Anime-Crusaders" },
    // 18 Des 2026 12:32 UTC — kode update CHRISTMAS P1. Tak sampai ke feed, sedangkan
    // pengumuman updatenya sendiri (1583458521884925952) sampai: pesan ini tak di-Publish.
    { waktu: "2026-12-18T12:32:03Z", id: "1583461846449524954",
      teks: "**CHRISTMAS2026**\n**CYBERPUNK**\n**iCEQUEEN**\n**CHRISTMASPARTY**\n\nRedeem the new codes for some juicy free rewards and enjoy the update !\n\n@everyone" },
    // 17 Des 2026 13:47 UTC — tak sampai ke feed walau #announcements sudah di-Follow
    // (kemungkinan tak di-Publish admin ACX). Rentang waktu = jadwal update, bukan
    // masa berlaku kode; "5x event will stop" = event, bukan kodenya.
    { waktu: "2026-12-17T13:47:03Z", id: "1583118334168404171",
      teks: "@everyone Update will be at: Friday, December 18, 2026 at 12:00 AM - Friday, December 18, 2026 at 4:00 AM\n\nUse Code: `DELAYSADERSCHRISTMAS` Apologies for the delays\n\nOnce we update the 5x event will stop, make full use of it now!\n\nGame Link: https://www.roblox.com/games/107573139811370/Anime-Crusaders" },
    { waktu: "2026-12-16T13:03:32Z", id: "1582744994152980661",
      teks: "HEADS UP FOR UPDATE!\n> 🔥 Flame will become unobtainable! Make sure to get him before! 🔥\n> ⚔️ Sword Pass will be rotating! ⚔️\n> 🏆 Infinite Tournament will reset with SPECIAL REWARDS! 🏆\n> All Ghoul Uprising Bundles will be rotating!\n\nNew code: `CHRISTMASUPDATESOON`\n\n@everyone" },
    { waktu: "2026-12-15T17:40:04Z", id: "1582452199521517598",
      teks: "Major Anniversary Event\nEvery constellation from here on out will be either The Crown ( 2x Currency ) or Super Nova  ( 5x Currency ). Ontop of this we've enabled the Weekend boosts and shiny boosts\n\nUse Code: **CHOPPAAAA** for 150 Rerolls, 10k Anniversary stars, stat cubes and so much more!\n\nGame Link:\nhttps://www.roblox.com/games/107573139811370/Anime-Crusaders\n\n@everyone Enjoy!" },
    // 3 Mei 2026 (update Berserk 6.0 + "code abuse"). RoCodes/Den masih mencatatnya
    // aktif, padahal mati bersama semua kode lama 7 Okt 2026 (riwayat-acx.mjs).
    { waktu: "2026-05-03T10:45:03Z", id: "1500448097027883209",
      teks: "@everyone The code abuse is here 👀 ( Get ready for a lot of pings LOL )\n\nLet's start with a banger use code:\n**ALANABUSINGCODES**\n\ncheck #No Access I'll do the stuff there" },
    { waktu: "2026-05-03T08:29:27Z", id: "1500413971700776991",
      teks: "@everyone Hey thank you guys so so much for your support on this update\n\nI'm gonna host a code abuse at: Sunday, May 3, 2026 at 2:45 PM where i drop a shit ton of codes so look forward to that 👀\n\nIn the mean time use code: **14KLESGO** for a whooping 10,000 gems, 100 rerolls, 15 of each stat cube ( This is for the milestone the rest will be put into the code abuse )" },
    { waktu: "2026-05-02T22:38:31Z", id: "1500265260584538213",
      teks: "@everyone\n\nGUYS SORRY ABOUT THE ISSUES WE'RE AWARE AND THEY WILL BE FIXED + RETURNED\n\nUSE CODE: **APOLOGIESGUYS** 40 rerolls + gems\n\nIf hit 15k ccu ill drop another bigger code" },
    // April 2026 — RJO & NoHillsBugFixed tak pernah tercatat sumber mana pun; mati paling
    // lambat 7 Okt 2026 (riwayat-acx.mjs).
    { waktu: "2026-04-25T07:46:16Z", id: "1497504002156531803", mati: true,
      teks: "As promised yesterday, we've activated a 100% (2x) Bizarre Token boost! Now's the perfect time to grind for Pucci.\n\nUse code: **RJO** for 50 rerolls, stat cubes, 3k gems, 10k Bizarre tokens and more\n\nGame Link:\nhttps://www.roblox.com/games/107573139811370/Anime-Crusaders" },
    { waktu: "2026-04-19T03:03:04Z", id: "1495258405064015872", mati: true,
      teks: "Fixed hill spots in Culling Games map. New Code: **NoHillsBugFixed** (only in new servers) @Code Campers" },
    { waktu: "2026-04-15T14:22:50Z", id: "1493979924686700605",
      teks: "HEADS UP FOR UPDATE 5.5!\n> 👑 Gilgamesh will become unobtainable! Make sure to get him by then! 👑\n\nNew code: `JUDASUPDATESOON`" },
  ].map(({ id, ...e }) => ({ game: "anime-crusaders", platform: "roblox", server: "Anime Crusaders X #announcements", url: `https://discord.com/channels/1216386578856022066/1399381537983823992/${id}`, ...e })),
  ...RIWAYAT_ACX,
  // #codes terkunci (bukan channel pengumuman), jadi tak bisa di-Follow. Screenshot pemilik situs 19 Des 2026.
  // Pengumumannya cuma berisi kodenya; hadiahnya dari Roblox Den, dilihat masih aktif di browser hari itu.
  { game: "anime-crusaders", platform: "roblox", waktu: "2026-12-19T16:09:00Z", server: "Anime Crusaders X #「😀」codes", url: null, masihAktif: "2026-12-19T17:24:00Z", teks: "SORRYFORRANDOMRESTART\n\n@Code Campers", dariTeks: true, kode: [{ code: "SORRYFORRANDOMRESTART", reward: "1,500 Snowflakes and 35 Trait Remnant" }] },
  // Huss Valley (Roblox) — #announcements & #game-updates, sebelum di-Follow (17 Des
  // 2026). Entri ini mencatat pengumuman resminya (bagian yang relevan). Dicocokkan dengan ekspor
  // pemilik situs 25 Des 2026: Follow-nya tak pernah mengirim apa pun. Hadiah yang ditulis di `kode` = thread
  // "CODES" di #faq resminya (terakhir diedit 5 Des 2026). "BOSSISHERE!" dengan tanda seru: sama di RoCodes dan Den.
  ...[
    { waktu: "2026-12-25T09:51:38Z", id: "1585958192939147366", kanal: "a", dariTeks: true, kode: [{ code: "HUSSMASS" }],
      teks: "## CHRISTMAS CODE\nUse code HUSSMASS for some extra stocking stuffers from the Huss Valley team!" },
    { waktu: "2026-12-05T18:04:56Z", id: "1578834576955015240", kanal: "a",
      teks: "🎁 **NEW: Christmas Emote Crate**\nReplaces the Gym Emote Crate. Snow Angel, Jingle Bop, Candy Cane Twirl, Nutcracker March and more 🎄\n\n🏰 **NEW: Clan Hall + 10 New Clan Levels**\nYour clan finally has a home, and clan levels now go up to **20**.\n\n🎟️ **NEW CODE**\nRedeem **ITSCHRISTMAS** for free rewards @everyone!", dariTeks: true, kode: [{ code: "ITSCHRISTMAS", reward: "Christmas Emote Crate" }] },
    { waktu: "2026-12-01T20:13:26Z", id: "1577417364796870802", kanal: "a",
      teks: "• Rewards include new Christmas knives, emotes, coins, gems, Ability Tokens and wheel spins\n\n🕘 A new door opens every day at <t:1796238000:t>. Find the calendar at the Christmas tree in the lobby!\n\n❄️ **SNOW DAY BUNDLE: OUT NOW**\n• **Snow Shovel** (LEGENDARY knife) with its own **Snowfall** kill effect\n• 💎 **+500 Gems** and 🪙 **+100 Ability Tokens**\n\n🎁 **FREE CODE:** Redeem `ADVENT` for a **15-minute Gem & Coin Booster**!\n\nSee you in the snow @everyone 🏔️" },
    { waktu: "2026-11-26T20:07:30Z", id: "1575603930287579157", kanal: "a",
      teks: "💛 **Gifting for good**\n**All proceeds from gifting go to charity.**\n\n🍗 **The Turkey Bundle**\n• **Turkey Leg knife** – catch a runner and serve them up as a turkey dinner\n\n🎁 **Code**\nRedeem `THANKSGIVING` in game for a free reward.", dariTeks: true, kode: [{ code: "THANKSGIVING", reward: "50 Gems + 500 Coins" }] },
    { waktu: "2026-11-24T20:14:15Z", id: "1574880855845765131", kanal: "a",
      teks: "🏒 **Slapshot Hockey Stick Bundle**\nHit the ice and take your shot.\n• **Hockey Stick** weapon\n• **5,000 Coins!**\n• **50 Ability tokens!**\n\n🎁 **FREE CODE**\nRedeem `HUSSHUSSHUSS` in-game for a reward!\n\nBoth bundles are limited — grab them before they're gone.", dariTeks: true, kode: [{ code: "HUSSHUSSHUSS", reward: "2x 20 Minutes Coin Boost" }] },
    { waktu: "2026-11-21T18:01:41Z", id: "1573760329685672091", kanal: "a",
      teks: "🚲 **Getaway Bundle (Limited, until Dec 5)**\n• Baseball Bat: a Legendary weapon. Get caught by it and you're WASTED.\n• Bike Hop emote, its own hero cutscene, 50 ability tokens and 5,000 coins.\n\n🛠️ **Also New**\n• The Spin Wheel now has the Spring Box ability (1%) and Lifeline x3 (12%).\n\nWatch your back out there. 🤠\n\nOh, and here's a code for free gems:\n`BOUNTYTIME`" },
    { waktu: "2026-11-14T18:14:36Z", id: "1571226863999656177", kanal: "a",
      teks: "⛸️ **Ice Skate Bundle (Limited)**\n• Ice Skate: a Legendary exclusive weapon\n• Triple Axel emote\n\n🗡️ **New in the Shop: Icicle**\n\nSee you on the ice! ❄️\n\nOh, and here's a code for free gems:\n`HUSSYORK`", dariTeks: true, kode: [{ code: "HUSSYORK", reward: "100 Gems" }] },
    { waktu: "2026-11-10T20:03:41Z", id: "1569804763254489129", kanal: "a",
      teks: "🏅 **NEW: Badges**\nCollect **10 new badges** for catches, wins, level milestones, playing with friends and meeting the devs!\n\n⚖️ **Ranked Balance Adjustments**\nWe've made balance changes to Ranked based on the preseason week and your feedback.\n\n🎁 Oh, and here's a code for some **free gems and coins:** `SPIKEIT` 👀\n\n@everyone", dariTeks: true, kode: [{ code: "SPIKEIT", reward: "50 Gems + 500 Coins" }] },
    { waktu: "2026-11-07T18:11:53Z", id: "1568689467437621469", kanal: "a",
      teks: "📦 **New Cases**\nAll three are packed with brand new items:\n• **Basic Case**\n• **Premium Case**\n\n🏋️ **New Map: The Gym**\n\n*Use code \"ITSGYMTIME\" for a free emote crate! also Rufus leash is finally fixed!*\n\n**See you in the Valley** 🔪" },
    { waktu: "2026-10-31T17:00:55Z", id: "1566134891324637226", kanal: "g", dariTeks: true, kode: [{ code: "BOSSISHERE!", reward: "a free key and candy" }],
      teks: "New code for those that are here! - BOSSISHERE! For a free key and candy!" },
    { waktu: "2026-10-27T19:09:25Z", id: "1564717678579417180", kanal: "g",
      teks: "💀 **NEW: Hallowreaper Bundle**\n🔪 **Hallowreaper** knife\n• 10 Ghost Keys\n• 2,000 candy\n\n🎁 **FREE CODE:** `GhostKey`\nRedeem it for **1 Ghost Key** and **250 candy**. Go flip your first card!" },
    { waktu: "2026-10-24T17:11:20Z", id: "1563600798020149259", kanal: "g",
      teks: "# NEW CODES :\n\n# TRICKORTREAT\n\n# SPOOKYSEASON" },
    { waktu: "2026-10-20T18:57:05Z", id: "1562177859273891921", kanal: "g",
      teks: "☣️ **THE INFECTION HAS BEGUN** ☣️\n@everyone Patient Zero is loose in Huss Valley...\n\n🗺️ **New Map**\nThe Valley - no abilities\n\n🎁 **New Code**\nRedeem **INFECTION** for free candy! 🍬\n\nWho's getting infected first? 👇" },
    { waktu: "2026-10-17T18:22:41Z", id: "1561082037517942916", kanal: "g",
      teks: "# NEW CODE : CANDY" },
    { waktu: "2026-10-13T19:01:46Z", id: "1559642321857937482", kanal: "g",
      teks: "⚔️ **MERGE KNIFE EVENT** ⚔️\n...The bundle also includes **gems** and a **knife-exclusive emote.** On sale for **1 week only** — don't miss it!\n\n🎁 **New Code**\nRedeem **tuesdaysRock** for a free reward!\n\nWho's going for the Ultimate first? 👇\n\n@Game Updates" },
    { waktu: "2026-10-10T18:42:05Z", id: "1558550204687450143", kanal: "g",
      teks: "# CODES\n- FIRSTCODEEVER\n- HUSS4CODE" },
  ].map(({ id, kanal, ...e }) => ({
    game: "escape-huss-valley", platform: "roblox", server: `Huss Valley #${kanal === "g" ? "game-updates" : "announcements"}`,
    url: `https://discord.com/channels/1551684901907210300/${kanal === "g" ? "1551691086504923206" : "1551691084508307609"}/${id}`, ...e,
  })),
  // Driving Empire (Roblox): seluruh kode sejak 2021 dari #announcements, #updates, dan #changelog (ekspor pemilik situs 24 Des 2026).
  ...RIWAYAT_DRIVING_EMPIRE,
  ...RIWAYAT_FISCH,
  ...VONIS_WIKI_FISCH,
  ...RIWAYAT_MIGHTY,
  // Ragdoll Soccer (Roblox) — #codes channel teks biasa (tak bisa di-Follow). Admin:
  // "I will be deleting expired codes from this list now, so any code you ever see
  // here will be active". Per 18 Des 2026 19:05 UTC yang tertera hanya tiga kode ini, jadi
  // ketiganya `masihAktif` walau Den menandai dua yang lama CHECK. KIT & WELCOME (masih aktif di
  // RoCodes/Den, berbadge CEK DULU) sudah tak ada di sana. Dilihat lagi 26 Des 2026 (screenshot pemilik situs): ketiganya masih
  // tertera, padahal LEAGUESOON baru diarsipkan karena 7 hari hilang dari Den.
  ...[
    { waktu: "2026-11-27T18:18:02Z", id: "1575938771294224546", teks: "**GOAT7** - 500 coins" },
    { waktu: "2026-12-04T00:08:05Z", id: "1578201188971585559", teks: "**WELCOMEBACK** - 500 coins" },
    { waktu: "2026-12-18T19:03:17Z", id: "1583560305647165634", teks: "**LEAGUESOON** - 500 coins" },
  ].map(({ id, ...e }) => ({ game: "ragdoll-soccer", platform: "roblox", server: "Ragdoll Soccer #codes", masihAktif: "2026-12-26T12:28:00Z", url: `https://discord.com/channels/1567118206815051927/1567261261505495040/${id}`, ...e })),
  // CHRISTMAS (25 Des) "active today only", tanpa zona waktu. Batasnya = akhir 25 Desember di waktu Pasifik (UTC-8), zona paling akhir di
  // Amerika Serikat daratan, supaya kodenya tidak diarsipkan selagi mungkin masih jalan. Bot tak membaca batas harinya. Diumumkan dua kali
  // (#codes 06.32 UTC, #sub-announcements tercatat 09.30.16 UTC di feed); entri ini sesudah yang terakhir, supaya batasnya yang dipakai.
  { game: "ragdoll-soccer", platform: "roblox", waktu: "2026-12-25T09:30:17Z", server: "Ragdoll Soccer #📣〡sub-announcements", url: "https://discord.com/channels/1567118206815051927/1567261147118440499/1585904535845601332", dariTeks: true,
    teks: "Use code CHRISTMAS (active today only) for 500 coins. Thank you all for playing! We have really good updates on the way. Ragdoll Weekend League starts on Saturday 👀", kode: [{ code: "CHRISTMAS", reward: "500 coins", endsAt: "2026-12-26T08:00:00Z" }] },
  // Project Delta — kode di #announcements (terbit sebelum Follow tersambung) dan di judul patch 0.62,
  // disalin pemilik situs 19 Des 2026. Developer menulis halloween2026 dengan huruf kecil; situs lain
  // mencatat HALLOWEEN2026. `masihAktif`: halaman Den yang dibuka di browser hari itu masih mencatat
  // FREE, plsfix, dan xmas2026 ACTIVE; jumlah hadiah ketiganya juga dari sana, pengumumannya tak menyebutnya.
  ...[
    // Gamenya tak disebut. Project Delta satu-satunya game publik Vikings Studio per 1 Jan 2027, dan semua kode lama di channel ini miliknya. Hadiahnya tak disebut.
    { waktu: "2027-01-01T17:57:40.385Z", url: "https://discord.com/channels/445330765891371040/565265744133226504/1588617220236386487", teks: "new code: year2027", kode: [{ code: "year2027" }] },
    { waktu: "2026-12-11T21:25:00Z", masihAktif: "2026-12-19T10:37:00Z", teks: "wipe is now out and a bit of extra content is coming in a few days\nnew code: xmas2026", kode: [{ code: "xmas2026", reward: "200 Delta Bux" }] },
    { waktu: "2026-10-09T11:34:00Z", teks: "0.62 (Free delta bux: halloween2026)\ncode: halloween2026", kode: [{ code: "halloween2026", reward: "Free delta bux" }] },
    { waktu: "2026-08-21T18:51:00Z", masihAktif: "2026-12-19T10:37:00Z", teks: "codes for free deltabux:\n\nFREE\nplsfix", kode: [{ code: "FREE", reward: "200 Delta Bux" }, { code: "plsfix", reward: "200 Delta Bux" }] },
    { waktu: "2026-07-04T18:02:00Z", teks: "Promo code for 200 delta bux is: Summer2026", kode: [{ code: "Summer2026", reward: "200 delta bux" }] },
  ].map((e) => ({ game: "project-delta", platform: "roblox", server: "Vikings Community #announcements", url: null, dariTeks: true, ...e })),
  // Throw An Egg Into Space — #codes & #update-log, disalin pemilik situs 19 Des 2026. TOSSCREW masih
  // ACTIVE di halaman Den yang dibuka di browser hari itu, HOHOHO masih di deskripsi resminya
  // (hadiahnya dari halaman Den itu, pengumumannya tak menyebutnya); kode
  // LIKES diganti di deskripsi tiap target baru (30K → 60K → 70K), jadi 30KLIKES sudah mati.
  ...[
    // Masih tertulis di daftar #codes (pesan 6 Des yang terus diedit; pertama terlihat di deskripsi 17 Des),
    // tapi deskripsinya sudah memakai 70KLIKES sejak 19 Des dan pemain di chat servernya menyebutnya "outdated".
    { waktu: "2026-12-17T17:03:00Z", kanal: "codes", teks: "OTHER ACTIVE CODES\n・HOHOHO\n・60KLIKES", kode: [{ code: "60KLIKES", cek: true }] },
    { waktu: "2026-12-12T16:32:00Z", kanal: "update-log", masihAktif: "2026-12-19T12:45:00Z", teks: "UPDATE 3: THE CHRISTMAS UPDATE\nCODES\n`HOHOHO` `30KLIKES`", kode: [{ code: "HOHOHO", reward: "5 Minutes of Earnings" }] },
    { waktu: "2026-12-12T16:32:00Z", kanal: "update-log", mati: true, teks: "UPDATE 3: THE CHRISTMAS UPDATE\nCODES\n`HOHOHO` `30KLIKES`", kode: [{ code: "30KLIKES" }] },
    { waktu: "2026-12-01T17:24:00Z", kanal: "codes", masihAktif: "2026-12-19T12:45:00Z", teks: "CODE: TOSSCREW\n\n+10% LUCK, COMMUNITY EXCLUSIVE", kode: [{ code: "TOSSCREW", reward: "+10% LUCK" }] },
  ].map(({ kanal, ...e }) => ({ game: "throw-an-egg-into-space", platform: "roblox", server: `Throw An Egg Into Space #${kanal}`, url: null, dariTeks: true, ...e })),
  // Steal an Anime Pack (Roblox) — #codes adalah channel teks biasa (tak bisa di-Follow),
  // jadi semua kodenya lewat entri manual dari screenshot pemilik situs (17 Des 2026).
  // Kode boost singkat; tiap pengumuman ditutup "All codes expire <t:…:R>" — yang
  // tampil "… ago" = sudah mati (tanggal pastinya tak terbaca dari screenshot).
  // `berlaku` enam pengumuman 18 Nov–7 Des dihitung dari dua salinan ("5 days ago" 17 Des &
  // "6 days ago" 18 Des): hanya satu jumlah hari bulat sejak terbit yang cocok dengan keduanya
  // (7 hari; 25 Nov 14 hari, 7 Des 3 hari). Yang "a month ago" tetap tanpa tanggal.
  // Pengumuman 7 Nov tak menampilkan baris Expires, tapi semua kode sesudahnya
  // sudah mati dalam ±1–2 minggu → dianggap mati juga.
  ...[
    // Copasan & screenshot pemilik situs 19 Des 2026, tanpa tautan pesan. "(Expires in 3 days)" di akhir
    // berlaku untuk keduanya, seperti "All codes expire" di pengumuman lain; jamnya dihitung dari waktu terbit.
    { waktu: "2026-12-19T18:51:00Z", url: null, berlaku: "2026-12-22T18:51:00Z",
      teks: "NEW CODES!\nThese codes will be available after the server restart!\n\n(Expires in 3 days)\nRedeem them in-game!",
      kode: [["NemesisWasHere", "5 Divinity Spins"], ["BUUBACY", "7 Divinity Spins"]] },
    { waktu: "2026-12-12T10:46:34Z", id: "1581260972566253720",
      teks: "NEW CODES!\nThese codes will be available as soon as Update 5 goes live!\n\nRedeem them in-game!",
      kode: [["TripleSpeed", "3x Speed (1 hour 30 minutes)"], ["GoodGrades", "2x Grade Luck (30 minutes)"], ["CraftTime", "2x Craft Luck (30 minutes)"], ["SantaLuck", "2x Gift Luck (1 hour)"], ["GoodTraits", "2x Trait Luck (30 minutes)"], ["DivinityGift", "2 Divinity Spins"], ["UPDATE5", "2x Dungeon Drop Chances (2 hours 45 minutes)"], ["DugeonSummon", "2x Dungeon Speed (2 hours)"], ["GemsPlease", "2x Gems (1 hour)"], ["RichAgain", "2x Cash (1 hour 30 minutes)"]] },
    { waktu: "2026-12-07T19:04:44Z", id: "1579574403942060166", berlaku: "2026-12-10T19:04:00Z",
      teks: "NEW CODES!\n\nAll codes expire <t:…:R> (Discord: \"7 days ago\" per 17 Des 2026). Redeem them in-game!",
      kode: [["GuildsWaves", "2x Dungeon Drop Chances (2 hours)"], ["SAAP80K", "2x Gems (1 hour)"], ["GuildsGrinder", "2x Dungeon Speed (1 hour)"], ["ChristmasSoon", "2x Gift Luck (3 hours)"]] },
    { waktu: "2026-12-05T12:51:57Z", id: "1578755811965018113", berlaku: "2026-12-12T12:51:00Z",
      teks: "NEW CODES!\nThese codes will be available as soon as Update 4 goes live!\n\nAll codes expire <t:…:R> (Discord: \"5 days ago\" per 17 Des 2026). Redeem them in-game!",
      kode: [["20KMembers", "3x Speed (1 hour 30 minutes)"], ["AnimeClips", "2x Cash (1 hour 30 minutes)"], ["Enyu", "3x Luck (1 hour)"], ["UPDATE4", "2x Dungeon Drop Chances (2 hours 45 minutes)"], ["EndValley", "2x Dungeon Speed (2 hours 45 minutes)"], ["GemsRepeat", "2x Gems (45 minutes)"], ["GoodGradeForMe", "2x Grade Chances (30 minutes)"]] },
    { waktu: "2026-11-28T15:33:46Z", id: "1576259818199584880", berlaku: "2026-12-05T15:33:00Z",
      teks: "NEW CODES!\nThese codes will be available after the shutdown!\n\nAll codes expire <t:…:R> (Discord: \"12 days ago\" per 17 Des 2026). Redeem them in-game!",
      kode: [["AdminAbuse8", "2x Dungeon Drops Potion & 2x Dungeon Speed Potion (4 hours each)"], ["CraftMachine", "3x Gem Drops Potion (3 hours)"], ["SunGod", "2x Grades Luck Potion (15 minutes)"], ["WereFixingBugs", "4x Speed Potion (1 hour), 3x Cash Potion (1 hour) & 4x Luck Potion (15 minutes)"]] },
    { waktu: "2026-11-27T06:36:20Z", id: "1575762181272895579", mati: true,
      teks: "EXCLUSIVE CODE 🦃:\n\n(tanpa baris expires; Roblox Den mengarsipkannya 3 Des 2026)",
      kode: [["HappyThanksGiving", "2x Cash, 3x Speed, and 2x Luck for 1 hour; 2x Dungeon Luck and 2x Dungeon Speed for 2 hours"]] },
    { waktu: "2026-11-25T11:33:02Z", id: "1575112074554642494", berlaku: "2026-12-09T11:33:00Z",
      teks: "NEW CODES!\nThese codes will be available as soon as Update 3 goes live!\n\nAll codes expire <t:…:R> (Discord: \"8 days ago\" per 17 Des 2026). Redeem them in-game!",
      kode: [["3mMembers", "3x Cash (15 minutes)"], ["ByeBuubles", "4x Luck (10 minutes)"], ["SAAPForever", "3x Speed (30 minutes)"], ["DugeonsGrinders", "2x Dungeon Drop Chances (3hours)"], ["OneMoreGame", "2x Dungeon Speed (3hours)"], ["WeLoveGems", "2x Gems (3hours)"], ["PlsGoodGrades", "2x Grade Chances (15 minutes)"]] },
    { waktu: "2026-11-21T15:45:02Z", id: "1573725938749931691", berlaku: "2026-11-28T15:45:00Z",
      teks: "NEW CODES!\nThese codes will be available after the shutdown!\n\nAll codes expire <t:…:R> (Discord: \"19 days ago\" per 17 Des 2026). Redeem them in-game!",
      kode: [["ThanksFor60K", "2x Dungeon Speed Potion (3 hours)"], ["GemsHard", "3x Gem Drops Potion (2 hours 30 minutes)"], ["DugeonLuck", "2x Dungeon Drop Chances Potion (3 hours)"]] },
    { waktu: "2026-11-18T13:16:18Z", id: "1572601345138237451", berlaku: "2026-11-25T13:16:00Z",
      teks: "NEW CODES!\nThese codes will be available after the Mini AA!\n\nAll codes expire <t:…:R> (Discord: \"22 days ago\" per 17 Des 2026). Redeem them in-game!",
      kode: [["BuublesGift", "2x Dungeon Drop Chances (2 hours 45 minutes)"], ["DoubleDugeon", "2x Dungeon Speed (1 hour 30 minutes)"], ["EzGems", "2x Gem Drops (1 hour 30 minutes)"]] },
    { waktu: "2026-11-14T07:40:53Z", id: "1571067385585336463", mati: true,
      teks: "NEW CODES!\nThese codes will be available as soon as Update 3 goes live!\n\nAll codes expire <t:…:R> (Discord: \"a month ago\" per 17 Des 2026). Redeem them in-game!",
      kode: [["Update3", "3x Speed (15 minutes)"], ["ThanksGuys", "2x Luck (30 minutes)"], ["FreeAcy", "2x Mutation (15 minutes)"], ["PortalsOnTop", "3x Cash (15 minutes)"]] },
    { waktu: "2026-11-07T15:49:04Z", id: "1568653525506981959", mati: true,
      teks: "NEW CODES!\n\nRedeem it in-game before it expires!",
      kode: [["KaidoBossBug", "2x Luck (15 minutes)"], ["Buubles", "2x Cash (15 minutes)"], ["AdminAbuse2", "2x Speed (15 minutes)"], ["Sorry", "2x Mutation (15 minutes)"]] },
    { waktu: "2026-10-31T13:22:52Z", id: "1566080018302640199", mati: true,
      teks: "NEW CODES!\n\n⌛ Expires: <t:…:R> (Discord: \"a month ago\" per 17 Des 2026)\n\nRedeem it in-game before it expires!",
      kode: [["ThanksFor500K", "2x Luck (10 minutes)"], ["BestCommunity", "2x Cash (10 minutes)"], ["AdminAbuse", "2x Speed (10 minutes)"]] },
    { waktu: "2026-10-26T07:09:22Z", id: "1564174085502664837", mati: true,
      teks: "NEW CODE!\n\n⌛ Expires: <t:…:R> (Discord: \"a month ago\" per 17 Des 2026)\n\nRedeem it in-game before it expires!",
      kode: [["BuubWasHere", "2x Speed (10 minutes)"]] },
    { waktu: "2026-10-25T10:22:05Z", id: "1563860195711516803", mati: true,
      teks: "NEW CODE!\n\n⌛ Expires: <t:…:R> (Discord: \"2 months ago\" per 17 Des 2026)\n\nRedeem it in-game before it expires!",
      kode: [["StealAnAnimePack", "2x Cash (10 minutes)"]] },
  ].map(({ id, kode, ...e }) => ({
    game: "steal-an-anime-pack", platform: "roblox", server: "Steal an Anime Pack #codes", dariTeks: true,
    url: `https://discord.com/channels/1563463451089571970/1563853819241308272/${id}`,
    kode: kode.map(([code, reward]) => ({ code, reward })), ...e,
  })),
  // 7DS Grand Cross — #event_now: kupon tersembunyi "First 5,000 only!" (kode hanya di banner)
  ...[
    { waktu: "2026-05-21T05:00:27Z", id: "1506884359268077569", code: "7THJOURNEY" },
    { waktu: "2025-12-26T08:00:58Z", id: "1454021157211738123", code: "7DS7THANNIV" },
    { waktu: "2025-05-15T05:00:07Z", id: "1372438376325840897", code: "250109DISCORD7DS" },
  ].map(({ id, code, ...e }) => ({
    game: "sdsgc", platform: "mobile", server: "<The Seven Deadly Sins:Grand Cross> Official #event_now", mati: true, kode: [{ code }],
    url: `https://discord.com/channels/1318390752849432607/1323118922253471864/${id}`,
    teks: "First 5,000 only! The special hidden coupon code is now revealed~!\nThe earlier you redeem the code, the better! Knights who act fast will receive Diamonds!\nFirst 5,000 only! Don't wait, claim your reward before it's gone!", ...e,
  })),
  // Attack on Titan Revolution (Roblox) — #announcements, terbit sebelum Follow tersambung
  // (17 Des 2026). Dari 13 pengumuman berkode di screenshot (Mei–Des 2026) hanya kode ini
  // yang masih berlaku; sisanya sudah di arsip sumber (format-formatnya jadi tes).
  // Tiap pengumuman menulis masa berlakunya sendiri ("(Expires in 10D)", "(Expires in 7d)",
  // "(Expires in 3D)") — aturan lama #updates 2023–2024 ("expire after 5 days", "now last
  // 3 days") sudah tak dipakai.
  { game: "attack-on-titan-revolution", platform: "roblox", waktu: "2026-12-11T16:03:22Z", server: "Attack on Titan Revolution [AoTR] #announcements",
    url: "https://discord.com/channels/1035306790222561414/1156739228235993088/1580978311050305567",
    teks: "New code\n\n`LIKES1M500K` for 300 Spins + 1 2x Luck Potion [1H] + 1 2x Gold Potion [1H] + 1 2x XP Potion [1H] + 10 Emperor Keys (Expires in 10D)" },
  // Winter Event — disalin pemilik situs 20 Des 2026; setengah jam sesudah terbit belum sampai lewat Follow.
  { game: "attack-on-titan-revolution", platform: "roblox", waktu: "2026-12-20T17:00:30Z", server: "Attack on Titan Revolution [AoTR] #announcements",
    url: "https://discord.com/channels/1035306790222561414/1156739228235993088/1584254181576024272",
    teks: "The Winter Event is out now @everyone!\n\nAdded a small update document in #updates to show what's in this event\n\nHere's a code to celebrate the holidays:\n`CHRISTMAS2026` for 500 Spins + 1 2x Luck Potion [2H] + 1 2x Gold Potion [2H] + 1 2x XP Potion [2H] + 20 Emperor Keys + 3,000 Canes + 5x Winter Crate [2] (Expires in 10D)\n\nThe event will last TWO weeks" },
  // Dua kode PERMANEN AoTR (dicari pemilik situs 17 Des 2026: RoCodes/Den mencatatnya
  // aktif sejak Juli) — pengumumannya juga memuat kode berbatas waktu yang sudah lewat.
  ...[
    { waktu: "2026-06-14T12:22:48Z", id: "1515692987223380080",
      teks: "Hey @here,\n\nThank you all for your continued support of this amazing project that we've built together. Because of your support, we have reached milestones that I never thought would be possible when the team first started this game. We truly appreciate every single one of you who has been part of this journey 1b is just out of this world❤️\n\n🎉 On another positive note, Update 5 is fully underway and the scripting development side has officially begun 🎉\n\n\nHere are the new codes!\n`LIKES1M300K` for 300 Spins + 1 2x Luck Potion [1H] + 1 2x Gold Potion [1H] + 1 2x XP Potion [1H] + 10 Emperor Keys (Expires in 7d)\n`VISITS1B` for 650 Spins + 1 2x Luck Potion [2H] + 1 2x Gold Potion [2H] + 1 2x XP Potion [2H] + 25 Emperor Keys (Expires in 3d)\n`WZINS` for 50 Spins (permanent)" },
    { waktu: "2026-04-30T22:06:55Z", id: "1499532533564444864",
      teks: "Restarting servers for 2 new codes, x2 family starts in a few hours\n\n`VISITS800M` for 300 Spins + 1 2x Luck Potion [1H] + 1 2x Gold Potion [1H] + 1 2x XP Potion [1H] + 10 Emperor Keys (Expires in 5 days)\n`TERRA70K` for 50 Spins (permanent code, will never expire!) subscribe to @Terra btw\n\n@here" },
  ].map(({ id, ...e }) => ({ game: "attack-on-titan-revolution", platform: "roblox", server: "Attack on Titan Revolution [AoTR] #announcements", url: `https://discord.com/channels/1035306790222561414/1156739228235993088/${id}`, ...e })),
  // Kode lamanya yang sudah mati: riwayat-aotr.mjs.
  ...RIWAYAT_AOTR,
  // Practical Basketball (Roblox) — Practical's Games #announcements (A) dan #updates (U), ekspor pemilik situs 25 Des 2026; Follow-nya baru
  // tersambung hari itu, dan Den maupun RoCodes belum mencatat ketiga kode Natalnya. `masihAktif`: BloxArchive dan GachaPocket (25 Des) mencatat
  // keempat kode Desember aktif. Hadiah CHRISTMAS2026 dan XMASUPDATE dari dua daftar itu (developer tak menulisnya); hadiah RELEASE,
  // SORRYFORINCONVENIENCE, dan 100KCCUPLS dari Den. `mati`: ditandai Expired oleh Den, tanggalnya lewat (SORRYFORBUGS), atau dilaporkan gagal
  // pemain. 500KMEMBERS masih diperdebatkan, jadi MUNGKIN HABIS.
  ...[
    { waktu: "2026-12-25T04:20:00Z", id: "1585874864378486885", masihAktif: "2026-12-25T13:40:00Z", teks: "Code: XMAS2026\n\n30,000 Coins\n100 Tickets\n2x Coins, Badges, Rep (5 Games Each)", kode: { XMAS2026: "30,000 Coins, 100 Tickets, 2x Coins, Badges, Rep (5 Games Each)" } },
    { waktu: "2026-12-19T00:05:00Z", id: "1583636393438089217", masihAktif: "2026-12-25T13:40:00Z", teks: "Code: CHRISTMAS2026\nCode: XMASUPDATE", kode: { CHRISTMAS2026: "15,000 Coins", XMASUPDATE: "15,000 Coins" } },
    { waktu: "2026-12-06T04:03:23Z", id: "1578985183086903380", masihAktif: "2026-12-25T13:40:00Z", teks: "Code: QUICKUPDATE - 15,000 Coins", kode: { QUICKUPDATE: "15,000 Coins" } },
    { waktu: "2026-11-27T01:09:00Z", id: "1575679986382405633", mati: true, teks: "Code:THANKSGIVINGDAY\n20,000 coins", kode: { THANKSGIVINGDAY: "20,000 Coins" } },
    { waktu: "2026-11-20T23:09:00Z", id: "1573475317778088200", kanal: "updates", mati: true, teks: "Code: THANKSGIVING2026 – 15,000 Coins and 2x Badge XP for 3 games\nCode: NEWPARK - 10K Coins", kode: { THANKSGIVING2026: "15,000 Coins and 2x Badge XP for 3 games", NEWPARK: "10K Coins" } },
    { waktu: "2026-11-19T04:47:00Z", id: "1572835663911329843", mati: true, teks: "Code: SORRYFORINCONVENIENCE", kode: { SORRYFORINCONVENIENCE: "5,000 Coins" } },
    { waktu: "2026-11-15T04:02:00Z", id: "1571374810854858843", kanal: "updates", mati: true, teks: "Code: YOUGOTMAIL – 7,500 Coins and Blueprint Banner\nCode: WEGUARDPOST – 7,500 Coins and 2x Badge XP for 5 games", kode: { YOUGOTMAIL: "7,500 Coins and Blueprint Banner", WEGUARDPOST: "7,500 Coins and 2x Badge XP for 5 games" } },
    { waktu: "2026-11-07T00:45:00Z", id: "1568426249318174912", kanal: "updates", mati: true, teks: "Code: 100KCCUPLS", kode: { "100KCCUPLS": "10,000 Coins and 50 Tickets" } },
    { waktu: "2026-11-03T02:35:01Z", id: "1567004144055881902", mati: true, teks: "Code: 100KLIKES\n- 5,000 Coins\n- 25 Tickets\n- 5 Games of 2x Reputation\n- Basketballs Banner", kode: { "100KLIKES": "5,000 Coins, 25 Tickets, 5 Games of 2x Reputation, Basketballs Banner" } },
    { waktu: "2026-11-03T02:35:01Z", id: "1567004144055881902", cek: true, teks: "Code: 500KMEMBERS\n- 5,000 Coins\n- 25 Tickets\n- 5 Games of 2x Badge EXP\n- Scheme Banner", kode: { "500KMEMBERS": "5,000 Coins, 25 Tickets, 5 Games of 2x Badge EXP, Scheme Banner" } },
    { waktu: "2026-11-01T14:04:00Z", id: "1566452789679366275", kanal: "updates", mati: true, berlaku: "2026-11-05T00:00:00Z", teks: "Added code \"SORRYFORBUGS\" for 10,000 Coins (Applied in new servers) (Valid until 11/4/26)", kode: { SORRYFORBUGS: "10,000 Coins" } },
    { waktu: "2026-10-31T16:39:00Z", id: "1566129464201707602", kanal: "updates", mati: true, teks: "Added code 100M (10K Coins, 50 Tickets, 3 2x Coin Tokens, and a free banner)", kode: { "100M": "10K Coins, 50 Tickets, 3 2x Coin Tokens, and a free banner" } },
    { waktu: "2026-10-30T22:00:00Z", id: "1565847776535904286", mati: true, teks: "Make sure to redeem the code `RELEASE` for some free rewards!", kode: { RELEASE: "5,000 Coins and 2x Coins Boost (2 Games)" } },
  ].map(({ id, kanal = "announcements", cek, kode, ...e }) => ({
    game: "practical-basketball", platform: "roblox", server: `Practical's Games #${kanal}`, dariTeks: true, ...e,
    url: `https://discord.com/channels/1060059704925098054/${kanal === "updates" ? "1060071831622668358" : "1060071649870884885"}/${id}`,
    kode: Object.entries(kode).map(([code, reward]) => ({ code, reward, ...(cek ? { cek: true } : {}) })),
  })),
  // The Legend of Neverland — #random-giveaway, sebelum Follow tersambung (screenshot
  // pemilik situs 18 Des 2026: 42 pengumuman berkode di #important, #official-news,
  // #event, #random-giveaway, Sep 2022–Nov 2026). Yang masih berlaku GOBBLE26, XMAS2026 (forward 24 Des 2026), dan NY2027 (31 Des);
  // EERIE26 dicatat supaya vonis matinya resmi (s.d. 30 Nov). Sisanya sudah lewat
  // tanggalnya, atau tanpa tanggal dan >30 hari (BLKWHT, DYE0709, B1W1DYE, TLON4th,
  // DELPHIN) — format-formatnya jadi tes (discord-kode.test.mjs).
  ...[
    { waktu: "2026-12-31T10:00:28Z", id: "1588134740911726633",
      teks: "Happy New Year 2027, Adventurers! @everyone\n\nAs a brand-new year of adventure begins, we’ve prepared a little New Year gift for you!\nUse the gift code below to claim your present in The Legend of Neverland!\n\nGift Code: **NY2027**\n\nThank you for being part of our journey through Cabala. Wishing you amazing luck and joy in 2027!\n\nNotes:\n1. The redeem code will expire on 15th January, 2027. Remember to use it before then!\n2. Redeem the code via Settings → Redeem Code.\n3. The code is case sensitive." },
    { waktu: "2026-12-24T10:00:27Z", id: "1585598022333497494",
      teks: "Merry Christmas 2026, Adventurers! @everyone\n\nUse the gift code below to claim your present in The Legend of Neverland!\n\nGift Code: **XMAS2026**\n\nNotes:\n1. The redeem code will expire on 31st December, 2026. Remember to use it before then!\n2. Redeem the code via Settings → Redeem Code.\n3. The code is case sensitive." },
    { waktu: "2026-11-26T10:00:08Z", id: "1575451083403165736",
      teks: "Happy Thanksgiving 2026, Adventurers! @everyone\n\nAs the season of gratitude begins, we've prepared a little Thanksgiving gift for you! Use the gift code below to claim your present in The Legend of Neverland!\n\nGift Code: **GOBBLE26**\n\nThank you for being part of our journey through Cabala. We're grateful to have you with us!\n\nNotes:\n1. The redeem code will expire on on 31st December, 2026. Remember to use it before then!\n2. Redeem the code via Settings → Redeem Code.\n3. The code is case sensitive." },
    { waktu: "2026-10-31T12:00:33Z", id: "1566059300911317166",
      teks: "A spooky mist rolls over Cabala, and the shadows are coming alive, adventurers! @everyone\nUnwrap your treats and summon some hauntingly good rewards this Halloween!\n\nGift Code: EERIE26\n\nA creepy charm and hidden wonders await your discovery this Halloween season!\nNotes:\n1. The redeem code will expire on November 30th, 2026. Be sure to use it in time!\n2. You can redeem the code on the Settings page -> Redeem Code\n3. Please note that the code is case-sensitive" },
  ].map(({ id, ...e }) => ({ game: "tlon", platform: "mobile", server: "The Legend of Neverland Global #random-giveaway", url: `https://discord.com/channels/961211379472293908/962952537378521109/${id}`, ...e })),
  // TLoN — kode yang SUDAH LEWAT tanggal resminya, untuk arsip lengkap (aturan pemilik
  // situs 17 Des 2026). Kutipan verbatim baris kode + masa berlaku dari screenshot
  // 18 Des 2026. Kode tanpa tanggal ada di blok berikutnya. Yang sudah ada di arsip (STARSEA, TLON4th, SOFT4TH, RiderVel, 1mDNLD, survey01/02)
  // juga tidak. Kode April Mop "1ꞀIЯ٩A (fake)" dan kalimat World Chat Carnival
  // (Jul 2025) bukan kode redeem.
  ...[
    ["961485134010408980", "important", "1130352080125689876", "2023-07-17T04:15:36Z", "Here's a little reward in form of a redeem code for all the inconveniences caused.\n\n**Peak717**\n\nNote:\n1. Since this event is only available to players with Lv.125 and above, **only those whose level is at least 125 can claim it.**\n2. The redeem code will expire on 20th July at 23:59.", "Peak717"],
    ["961485134010408980", "important", "1125622325103050863", "2023-07-04T03:01:15Z", "Plus, here's a code for you:\n\n**BlackDye**\n\nThe code will be expired on 10th July. Please use it on time. Have a nice dye!"],
    ["961501958223577178", "official-news", "1502339464712945714", "2026-05-08T16:00:40Z", "Collaboration Commemorative Pack\nTo thank our adventurers for their ongoing support, we've prepared a redeem code for everyone!\nCode: bclover\nNotes:\n1. The redeem code will expire on May 14, 2026. remember to use it on time"],
    ["962952537378521109", "random-giveaway", "1407179866033623130", "2025-08-19T01:50:24Z", "Also, a redeem code for this season!\n**TalesBND**\nUnlock the unknown – use the code and begin your tale beyond!\n\nNotes:\n1. The redeem code will expire on August 31st, 2025. Make sure to use it before!", "TalesBND"],
    ["961501958223577178", "official-news", "1389274348136697866", "2025-06-30T16:00:16Z", "Also, summer Carnival is heating up — and so is the fun!\nUse code SUNNCARN to celebrate with us.\nNotes:\n1. The redeem code will expire on July 31st, 2025. Make sure to use it before!", "SUNNCARN"],
    ["961501958223577178", "official-news", "1378402716338094110", "2025-05-31T16:00:17Z", "Gift Code: CHILDFUN\nDon't forget to share the fun with your friends—and keep that playful spirit alive!\n\nNotes:\n1. This redeem code will expire on June 30th, 2025. Please remember to use it on time!"],
    ["962952537378521109", "random-giveaway", "1510946049588723805", "2026-06-01T10:00:10Z", "Here's a special gift for children of all ages:\nGift Code: KIDS0601\nNotes:\n1. The redeem code will expire on June 30, 2026. Remember to use it on time!"],
    ["962952537378521109", "random-giveaway", "1499636504631447604", "2026-05-01T05:00:04Z", "Gift Code: HARDWORK\n\nNotes:\n1. The redeem code will expire on May 31, 2026. Remember to use it on time!"],
    ["962952537378521109", "random-giveaway", "1480143114034221097", "2026-03-08T10:00:18Z", "Redeem Code: **SHE2026**\n\nNotes:\n1. The redeem code will expire on 31st March, 2026. Remember to use it on time!"],
    ["962952537378521109", "random-giveaway", "1472230921997385750", "2026-02-14T14:00:04Z", "Redeem Code: **AMORE26**\n\nNotes:\n1. The redeem code will expire on 28th February, 2026. Remember to use it on time!"],
    ["962952537378521109", "random-giveaway", "1456285887628316800", "2026-01-01T14:00:12Z", "Gift Code: **HNY2026**\n\nNotes:\n1. The redeem code will expire on 31st January, 2026. Remember to use it on time!"],
    ["962952537378521109", "random-giveaway", "1453312231008899217", "2025-12-24T09:03:57Z", "Gift Code: **Santa25**\n\nNotes:\n1.The redeem code will expire on 31st January, 2026 — don't forget to claim it in time!"],
    ["962952537378521109", "random-giveaway", "1443530739860639858", "2025-11-27T09:15:47Z", "Gift Code: **CABALAFE**\n\nNotes:\n1. The redeem code will expire on 31st December, 2025. Remember to use it on time!"],
    ["962952537378521109", "random-giveaway", "1436851431356235838", "2025-11-08T22:54:36Z", "Code: OreRebe\n\nNotes:\n1. The redeem code will expire on Nov 14, 2025. remember to use it on time,"],
    ["962952537378521109", "random-giveaway", "1436239690763341915", "2025-11-07T06:23:46Z", "To celebrate this incredible milestone, here's a special gift code for everyone:\n\nCode: **THANK150**\n\nThis code will expire on December 1st, 2025 — don't miss it!"],
    ["962952537378521109", "random-giveaway", "1433742712305356882", "2025-10-31T09:01:40Z", "Gift Code: **HAUNT25**\n\nNotes:\n1. The redeem code will expire on November 30th, 2025. Be sure to use it in time!"],
    ["962952537378521109", "random-giveaway", "1425733276886110262", "2025-10-09T06:35:02Z", "Get into the Halloween spirit with our special dye code: **DYEWISP**\n\nNotes:\n1. The redeem code will expire on 30th Nov, 2025. Remember to use it on time!"],
    ["962952537378521109", "random-giveaway", "1414535796589072458", "2025-09-08T09:00:14Z", "Happy 3rd Anniversary, Adventurers! @everyone\n\nWe're thrilled to celebrate 3 incredible years of adventures, battles, and camaraderie in The Legend of Neverland! To thank you for being part of this amazing journey, here's a special gift just for you:\n\n**Bloom3rd**\n\nNotes:\n1. The redeem code will expire on 30th Sep, 2025. Remember to use it on time!", "Bloom3rd"],
    ["962952537378521109", "random-giveaway", "1397042637747388516", "2025-07-22T02:28:40Z", "**BWStyle**\n\nNotes:\n1. The redeem code will expire on Oct 1st, 2025. Make sure to use it before!", "BWStyle"],
  ].map(([kanalId, kanal, id, waktu, teks, kodeTangan, hadiah]) => ({
    game: "tlon", platform: "mobile", server: `The Legend of Neverland Global #${kanal}`, waktu, teks,
    url: `https://discord.com/channels/961211379472293908/${kanalId}/${id}`,
    // Baris kode yang di Discord diawali emoji (dibuang di teks) → kodenya ditulis tangan.
    ...(kodeTangan ? { kode: [{ code: kodeTangan, ...(hadiah ? { reward: hadiah } : {}) }], dariTeks: true } : {}),
  })),
  // TLoN — kode lama TANPA tanggal kedaluwarsa, ke arsip atas permintaan pemilik situs
  // (18 Des 2026: "biar lengkap"). `mati` tanpa tanggal → tanggal mati "tak diketahui"
  // di situs. Semuanya >30 hari, jadi tak pernah tampil aktif dari Discord saja.
  ...[
    ["962952537378521109", "random-giveaway", "1550128955422408765", "2026-09-17T12:59:02Z", "**BLKWHT**\n\nWhite and black dye code for you.", "BLKWHT", "White and black dye"],
    ["962952537378521109", "random-giveaway", "1524599712798212096", "2026-07-09T02:14:57Z", "You asked, and we're delivering!\n\nHere's a little gift for everyone:\n\nCode: DYE0709\n\nClaim it in-game and give your favorite outfits a fresh new look!\n\nHappy dyeing, adventurers!"],
    ["962952537378521109", "random-giveaway", "1490926631420821515", "2026-04-07T04:10:09Z", "**B1W1DYE**\n\nA new code for black and white dyes this Easter season.", "B1W1DYE", "Black and white dyes"],
    ["961501958223577178", "official-news", "1554665590373744833", "2026-09-30T01:26:01Z", "S25 Flower Fairy Season Preview: Delphinium\nA new Flower Fairy Season is on the horizon, with Delphinium taking center stage! Prepare your lineup and get ready to challenge two seasonal game modes:\nDark Collosum: October 1–4\nElemental Illusion: October 5–8\nMore details about the Delphinium Season will be revealed soon. Stay tuned!\nPreview Gift Code: **DELPHIN**"],
    ["961501958223577178", "official-news", "1466825459953303614", "2026-01-30T16:00:41Z", "Flower Fairy S17 Preview: Scarlet Bloom!\nEvent Period: February 1 – 13\nCity of the Sun Season Begins!\nDarkness Colosseum: February 1 – 4\nElemental Illusion: February 5 – 9\nStep into the radiant City of the Sun and face intense challenges across two thrilling modes. Prove your strength, embrace the heat, and claim your rewards!\nGift Code for All Adventurers: SUNRISE\nDon't miss out—join the adventure and shine bright!"],
    ["961501958223577178", "official-news", "1422251636444762183", "2025-09-29T16:00:14Z", "Flower Fairy S13 Preview: Melodic Marigold!\nEvent Time: October 1 – 10\nMaple Night Ballad Season Begins!\nElemental Illusion (Fire): October 1 – 4\nFlower Fairy Festival: October 5 – 9\nExperience fast-paced battles and seize glorious rewards under the autumn skies!\nGift Code for All Adventurers:\n**NiteSong**\nEnjoy your adventure to the fullest."],
    ["961502853611003914", "event", "1024586883537309717", "2022-09-28T07:42:28Z", "Thanks for filling our server on auto-route and auto-combat. We've already received more than 500 answers. Please use the redeem code below:\n\n**autosurv**\n\nNow our development team is working on optimizing the function. Your suggestions are very valuable to us. May you have a great time in our game! @here", "autosurv", "200 Cabala Sapphires"],
    ["961502853611003914", "event", "1017382568729002034", "2022-09-08T10:35:06Z", "@everyone\nMiru decided to send 500 more riders to all our followers! Try the code below:\n\n**VelRider**\n\nWe'll release more events for the rider. If you don't get it this time, please be patient. Thanks for your support."],
  ].map(([kanalId, kanal, id, waktu, teks, kodeTangan, hadiah]) => ({
    game: "tlon", platform: "mobile", server: `The Legend of Neverland Global #${kanal}`, waktu, teks, mati: true,
    url: `https://discord.com/channels/961211379472293908/${kanalId}/${id}`,
    ...(kodeTangan ? { kode: [{ code: kodeTangan, ...(hadiah ? { reward: hadiah } : {}) }], dariTeks: true } : {}),
  })),
  // Sisanya (2022–2026) tanpa tautan pesan: riwayat-tlon.mjs.
  ...RIWAYAT_TLON,

  // Infinity Nikki #redeem-codes (disalin pemilik situs 19 Des 2026, Follow baru tersambung hari itu).
  // Nama barang di hadiahnya berupa emoji yang hilang saat disalin, jadi cuma ditulis bila angkanya
  // cocok dengan sumber lain. EVERYFRAMEHAPPYNIKKI: resminya 100, crimsonwitch menulis 126.
  // MOMOWISHESNIKKILISTENS dan EYESONTHEGOLDENFEAST ada di postingan pertama channel (Okt 2024) yang
  // diedit tiap ada kode baru, jadi waktunya = saat kodenya pertama tercatat.
  // BELLSRINGFORNIKKISBDAY: resminya "500 | 12k | 2", rinciannya (12.600) dibiarkan dari sumber lain.
  ...[
    ["2026-07-25T10:15:00Z", 1816444799, [["MOMOWISHESNIKKILISTENS", "Diamond ×200 · Bling ×20000"]]],
    ["2026-08-10T09:49:00Z", 1817827199, [["EYESONTHEGOLDENFEAST", "Headwear: Flavorful Moments"]]],
    ["2026-11-22T04:15:00Z", 1798732799, [["BIRTHDAYWISHESFORNIKKI", "Diamond ×126"]]],
    ["2026-12-04T12:31:00Z", 1798732799, [["HAPPINESSISAWARMCIRCLE", "Diamond ×100"], ["ONEANDONLYNIKKI", "Diamond ×100"]]],
    ["2026-12-06T09:48:00Z", 1798732799, [["ABIRTHDAYSONGFORNIKKI", "Diamond ×126"], ["BIRTHDAYCAKEFORNIKKI", "Diamond ×126"], ["BELLSRINGFORNIKKISBDAY"], ["EVERYFRAMEHAPPYNIKKI", "Diamond ×100"], ["AWINTERWITHNIKKI", "Diamond ×520"]]],
  ].map(([waktu, sampai, kode]) => ({
    game: "nikki", platform: "mobile", server: "Infinity Nikki #redeem-codes", waktu,
    teks: `NEW REDEEM CODE\nRedeem the code either through the redeem code website or directly in-game.\n\nExpires: <t:${sampai}:f>\n\n${kode.map(([k]) => k).join("\n\n")}`,
    berlaku: new Date(sampai * 1000).toISOString(), dariTeks: true,
    kode: kode.map(([code, reward]) => ({ code, ...(reward ? { reward } : {}) })),
  })),

  // Grimwilds (Roblox): disalin pemilik situs 19 Des 2026, Follow #announcement tersambung hari itu.
  // "lasts 3 days" dihitung sejak pengumumannya terbit. SMALLFIX cuma berlaku 2 jam, dan 1MLIKES
  // salah ketik yang langsung diganti 1MVISITS → keduanya untuk arsip. HOTFIX1 tanpa tanggal; sejak
  // 17 Des tak lagi ada di Roblox Den, jadi badge CEK DULU datang dari sana.
  // 25KLIKES terbit sesudah Follow tersambung tapi tak pernah masuk feed: disalin dari ekspor #announcement 25 Des 2026.
  // 35KLIKES dan GRIMSMAS sama: tak ada di feed, jadi di situs cuma tercatat dari Roblox Den, tanpa masa berlaku 35KLIKES (27 Des 2026).
  ...[
    { waktu: "2026-12-22T15:06:35Z", kanal: "announcement", url: "https://discord.com/channels/1487106852025270385/1487107095747629077/1584950288647721011", berlaku: "2026-12-29T15:06:35Z", teks: "Code: 35KLIKES (lasts 7 days)\nNext code at 50K likes!", kode: ["35KLIKES"] },
    { waktu: "2026-12-21T22:20:02Z", kanal: "updates", url: "https://discord.com/channels/1487106852025270385/1581342366084767794/1584696981689868469", teks: "Use code GRIMSMAS.", kode: ["GRIMSMAS"] },
    { waktu: "2026-12-20T19:35:00Z", kanal: "announcement", url: "https://discord.com/channels/1487106852025270385/1487107095747629077/1584293097947406358", berlaku: "2026-12-24T19:35:00Z", teks: "Code: 25KLIKES (lasts 4 days)\nNext code at 35K likes!", kode: ["25KLIKES"] },
    { waktu: "2026-12-19T18:04:00Z", kanal: "announcement", berlaku: "2026-12-23T18:04:00Z", teks: "Code: 20KLIKES (lasts 4 days)\nNext code at 25K likes!", kode: ["20KLIKES"] },
    { waktu: "2026-12-18T05:22:00Z", kanal: "announcement", berlaku: "2026-12-22T05:22:00Z", teks: "Code: 16KLIKES (lasts 4 days)\nNext code at 20K likes!", kode: ["16KLIKES"] },
    { waktu: "2026-12-16T15:22:00Z", kanal: "announcement", berlaku: "2026-12-19T15:22:00Z", teks: "Code: 12KLIKES (lasts 3 days)\nNext code at 16K likes!", kode: ["12KLIKES"] },
    { waktu: "2026-12-16T02:59:00Z", kanal: "updates", berlaku: "2026-12-20T02:59:00Z", teks: "Code: 1MVISITS (lasts 4 days)", kode: ["1MVISITS"] },
    { waktu: "2026-12-16T02:58:00Z", kanal: "updates", mati: true, teks: "haha oops the code was changed to 1MVISITS. anyone who claimed 1MLIKES in the small amount of time gets 2 codes.", kode: ["1MLIKES"] },
    { waktu: "2026-12-14T17:13:00Z", kanal: "announcement", berlaku: "2026-12-17T17:13:00Z", teks: "Code: 8KLIKES (lasts 3 days)\nNext code at 12K likes!", kode: ["8KLIKES"] },
    { waktu: "2026-12-13T19:19:00Z", kanal: "updates", berlaku: "2026-12-13T21:19:00Z", teks: "SMALLFIX (only lasts 2 hours)", kode: ["SMALLFIX"] },
    { waktu: "2026-12-13T15:25:00Z", kanal: "announcement", teks: "Code: 5KLIKES\n(codes will start requiring a base level reached from now on)", kode: ["5KLIKES"] },
    { waktu: "2026-12-13T04:38:00Z", kanal: "updates", teks: "Code: HOTFIX1 bigger code around 5K likes.", kode: ["HOTFIX1"] },
    { waktu: "2026-12-12T16:58:00Z", kanal: "updates", teks: "Use code: RELEASE(this code doesn't require a level, but future ones will)", kode: ["RELEASE"] },
  ].map(({ kanal, kode, ...e }) => ({ game: "grimwilds", platform: "roblox", server: `Grimwilds #${kanal}`, dariTeks: true, ...e, kode: kode.map((code) => ({ code })) })),
  // Voxel Wars — #🎁┃codes, disalin pemilik situs 19 Des 2026 (waktu lokal GMT+4). Kelimanya tanpa
  // batas waktu dan tanpa hadiah. `masihAktif`: hari itu juga halaman Roblox Den yang dibuka manual
  // di browser masih mencatat kelimanya ACTIVE; CEK DULU di HOLIDAY & CLANS cuma datang dari salinan
  // basi yang disajikan Den ke bot (kodenya "hilang" sejam setelah tercatat).
  ...[
    { waktu: "2026-12-14T12:01:00Z", teks: "HOLIDAY" },
    { waktu: "2026-12-10T12:29:00Z", teks: "CLANS" },
    { waktu: "2026-11-28T15:58:00Z", teks: "HIGHTIDE" },
    { waktu: "2026-11-19T11:05:00Z", teks: "new code\nFREESCRAP", code: "FREESCRAP" },
    { waktu: "2026-11-18T10:06:00Z", teks: "Use code \"WARFRONT\" for a surprise", code: "WARFRONT" },
  ].map(({ code, ...e }) => ({ game: "voxel-wars", platform: "roblox", server: "Voxel Wars #codes", url: null, dariTeks: true, masihAktif: "2026-12-19T08:38:00Z", ...e, kode: [{ code: code ?? e.teks }] })),
  // Repotted (Roblox): satu server untuk Illegal Soccer dan OVERKILL, disalin pemilik situs 19 Des 2026.
  // Dua-duanya masih tercatat ACTIVE di halaman Roblox Den yang dibuka manual di browser hari itu.
  // Kode OVERKILL sempat diarsip karena halaman Den kita milik OVERKILL lain (identitas-roblox.mjs).
  { game: "overkill", platform: "roblox", server: "Repotted #overkill-update-log", waktu: "2026-01-31T18:37:00Z", url: "https://discord.gg/repotted", dariTeks: true, masihAktif: "2026-12-19T13:45:00Z", teks: "New reward available for 1000 free tokens (use server code \"Repotted\")", kode: [{ code: "Repotted", reward: "1000 free tokens" }] },
  { game: "illegal-soccer", platform: "roblox", server: "Repotted #update-log", waktu: "2026-11-07T15:02:00Z", dariTeks: true, masihAktif: "2026-12-19T13:48:00Z", teks: "Use code \"Discord\" for an exclusive player card", kode: [{ code: "Discord" }] },
  // Ascendia Online (Roblox): #codes & pengumuman Discord resminya, disalin pemilik situs 19 & 20 Des
  // (waktu lokal GMT+4). `masihAktif` 19 Des: tercatat ACTIVE di halaman Roblox Den yang dibuka manual
  // di browser; Subaru: di daftar "Active Codes" developer 17 Des. KELIKRBX (3 hari), SORRYFORRESTART &
  // FINALRESTART (1 hari) sudah lewat batasnya. Floor3Soon langsung diganti FLOOR3HYPE.
  // Daftar #codes 20 Des 03.33 UTC: kesepuluh kode lama masih di "Active Codes", MOVIENIGHT pindah ke "Expired".
  // ANUBIS tercantum di "Expired" DAN di "NEW CODE", tapi 03.37 UTC developer mengumumkannya lagi ke semua orang.
  // 03.35 UTC "Code is not in game yet, just wait"; dua menit kemudian kelima kodenya diumumkan dengan @everyone.
  // Hadiah AURAFIXMONDAY: 3x di dua pengumuman developer, 2x di daftar #codes → yang dipakai pengumumannya.
  // 22 Des: kodenya sudah terbaca bot, tapi hadiah dan masa berlakunya ditulis developer di pesan terpisah
  // ("30 race spins", "15 lineage spins", "3 blessing spins", "lasts 3 days"; "lasts a week") atau di dalam
  // kurung. Gambar panel kodenya (issue 44) menampilkan hadiah yang sama, tanpa batas pemakaian.
  // 22 Des 14.54 UTC: panel kode resminya (Forward) menulis tanggal tiap kode, sehari lebih cepat dari hitungan
  // "lasts 3 days" / "lasts a week" → tanggal panel yang dipakai ("Dates are estimated"). Panel menulis semua kode
  // dengan huruf besar; ejaan pengumumannya dipertahankan. Subaru, Rework, FLOOR3HYPE, dan TUSKDUNGEON tak
  // tercantum lagi di bagian mana pun → `cek` (MUNGKIN HABIS), bukan mati.
  // 25 Des 07.31 UTC: kedua kode sudah terbaca bot, tapi "these codes last 1 week" di akhir pesannya terlewat.
  // 31 Des 13.55 UTC: sama, "lasts for 3 days" di akhir pesan NEWYEARS terlewat.
  ...[
    { waktu: "2026-12-31T13:55:40Z", kanal: "announcements", url: "https://discord.com/channels/1571014994550849537/1571795957987934249/1588193932800430081", berlaku: "2027-01-03T13:55:40Z",
      teks: "Happy New Years!\n\nCode: NEWYEARS\n(3x droprates 1 hour)\n(3x marks 1 hour)\n(3x xpboost 1 hour)\n\n(Minimum Level 100; lasts for 3 days)", kode: [{ code: "NEWYEARS", reward: "3x droprates 1 hour + 3x marks 1 hour + 3x xpboost 1 hour" }] },
    { waktu: "2026-12-25T07:31:46Z", kanal: "announcements", url: "https://discord.com/channels/1571014994550849537/1571795957987934249/1585922990745591850", berlaku: "2027-01-01T07:31:46Z",
      teks: "CODES\nXMAS - 25 Race Spins\nUPDATESOON - 5 Race Spins + 2 Blessing Spins\n(More codes on Update; these codes last 1 week)", kode: [{ code: "XMAS", reward: "25 Race Spins" }, { code: "UPDATESOON", reward: "5 Race Spins + 2 Blessing Spins" }] },
    { waktu: "2026-12-22T14:54:14Z", kanal: "codes", url: "https://discord.com/channels/1571014994550849537/1576350805097844777/1584947177304621087",
      teks: "Limited-Time Codes\nDates are estimated. Codes may expire before the end of the day.\nAURAFIXMONDAY - 3x Drop Rate (25 Minutes)\nLOVEYAGUYS - 15 Race & 15 Lineage Spins\nKANESRIGHTABTDATDOE - 30 Race, 15 Lineage & 3 Blessing Spins\nSMALLDELAY - 3x Drop Rate (30 Minutes)\nSUBSCRIBETOIAMILB - 40 Race Spins\nANUBIS - 3 Blessing Spins\nFLOOR3NEW - 3x Drop Rate (20 Minutes)\nLOVEUGUYS - 5 Race & 5 Lineage Spins\nFORTHECOM - 5 Race & 5 Lineage Spins\nANUBISFIX - 5 Race Spins, 5 Lineage Spins & 1 Blessing Spin",
      kode: [
        { code: "AURAFIXMONDAY", reward: "3x Drop Rate (25 Minutes)", endsAt: "2026-12-23T02:38:00Z" },
        { code: "LOVEYAGUYS", reward: "15 Race & 15 Lineage Spins", endsAt: "2026-12-23T03:38:00Z" },
        { code: "KANESRIGHTABTDATDOE", reward: "30 Race, 15 Lineage & 3 Blessing Spins", endsAt: "2026-12-24T14:38:00Z" },
        { code: "SmallDelay", reward: "3x Drop Rate (30 Minutes)", endsAt: "2026-12-24T14:38:00Z" },
        { code: "SubscribeToiaMiLb", reward: "40 Race Spins", endsAt: "2026-12-24T14:38:00Z" },
        { code: "ANUBIS", reward: "3 Blessing Spins", endsAt: "2026-12-26T14:38:00Z" },
        { code: "FLOOR3NEW", reward: "3x Drop Rate (20 Minutes)", endsAt: "2026-12-26T14:38:00Z" },
        { code: "LOVEUGUYS", reward: "5 Race & 5 Lineage Spins", endsAt: "2026-12-27T14:38:00Z" },
        { code: "FORTHECOM", reward: "5 Race & 5 Lineage Spins", endsAt: "2026-12-27T14:38:00Z" },
        { code: "ANUBISFIX", reward: "5 Race Spins, 5 Lineage Spins & 1 Blessing Spin", endsAt: "2026-12-28T14:38:00Z" },
      ] },
    // Tempelan pemilik situs 26 Des 02.35 UTC. Baris ini ada di antara "restart with fixes now!" (25 Des 19.45 UTC) dan pesan staf
    // 20.40 UTC, jadi jamnya kira-kira. Bot tak menangkap hadiah XMAS4LIFE karena hadiahnya di baris berikutnya.
    { waktu: "2026-12-25T20:00:00Z", kanal: "announcements", teks: "code: XMAS4LIFE\n15 race 15 lineage 5 blessings", kode: [{ code: "XMAS4LIFE", reward: "15 Race, 15 Lineage & 5 Blessing Spins" }] },
    // Gambar panel kode, 25 Des 19.50 UTC (dibaca OCR; ejaan dan hadiah XMAS4LIFE di gambar yang sama cocok dengan teks developernya).
    { waktu: "2026-12-25T19:50:42Z", kanal: "announcements", url: "https://discord.com/channels/1571014994550849537/1571795957987934249/1586108953337532551", teks: "XMAS2GOOD\n3x Drops 60 min\n131, no limit", kode: [{ code: "XMAS2GOOD", reward: "3x Drops 60 min", batas: null }] },
    { waktu: "2026-12-25T20:00:00Z", kanal: "announcements", mati: true, teks: "also the code: xmas doesnt work stop spamming please", kode: [{ code: "XMAS", reward: "25 Race Spins", endsAt: "2026-12-25T20:00:00Z" }] },
    { waktu: "2026-12-22T14:54:14Z", kanal: "codes", url: "https://discord.com/channels/1571014994550849537/1576350805097844777/1584947177304621087",
      teks: "No Expiration\n500CCU - 10 Race, 10 Lineage & 3 Blessing Spins\n400CCU - 5 Race Spins\nFADE - 3x Drop Rate (1 Hour)\nWHODECIDEDTHAT - 2 Blessing Spins\nWRATH - 3 Blessing Spins\nSUNSHINE - 5 Race & 5 Lineage Spins",
      kode: [{ code: "500CCU", reward: "10 Race, 10 Lineage & 3 Blessing Spins" }, { code: "400CCU", reward: "5 Race Spins" }, { code: "FADE", reward: "3x Drop Rate (1 Hour)" }, { code: "WhoDecidedThat", reward: "2 Blessing Spins" }, { code: "Wrath", reward: "3 Blessing Spins" }, { code: "Sunshine", reward: "5 Race & 5 Lineage Spins" }] },
    { waktu: "2026-12-22T14:54:14Z", kanal: "codes", mati: true, url: "https://discord.com/channels/1571014994550849537/1576350805097844777/1584947177304621087",
      teks: "Fully Claimed\nPLAT - 100 Crowns & 3x Drop Rate (1 Hour) 10/10 claimed\nMEGABOOST - 3x Drop Rate & 3x Marks (1 Hour) 400/400 claimed\nFLOOR3SNEAKS - 10 Race, 10 Lineage & 3 Blessing Spins 500/500 claimed\nMOVIENIGHT - 3x Drop Rate (1 Hour) 500/500 claimed",
      kode: [{ code: "PLAT", reward: "100 Crowns & 3x Drop Rate (1 Hour)", batas: 10 }, { code: "MEGABOOST", reward: "3x Drop Rate & 3x Marks (1 Hour)", batas: 400 }, { code: "FLOOR3SNEAKS", reward: "10 Race, 10 Lineage & 3 Blessing Spins", batas: 500 }, { code: "MOVIENIGHT", reward: "3x Drop Rate (1 Hour)", batas: 500 }] },
    { waktu: "2026-12-22T13:29:12.087Z", kanal: "announcements", url: "https://discord.com/channels/1571014994550849537/1571795957987934249/1584925772227809373", berlaku: "2026-12-28T14:38:00Z", teks: "ANUBISFIX - 5 race spins, 5 lineage spins, 1 blessing spin\nlasts a week", kode: [{ code: "ANUBISFIX", reward: "5 race spins, 5 lineage spins, 1 blessing spin" }] },
    { waktu: "2026-12-22T13:24:09.692Z", kanal: "announcements", url: "https://discord.com/channels/1571014994550849537/1571795957987934249/1584924460077809819", berlaku: "2026-12-24T14:38:00Z", teks: "KANESRIGHTABTDATDOE\ncode\n30 race spins\n15 lineage spins\n3 blessing spins\nlasts 3 days", kode: [{ code: "KANESRIGHTABTDATDOE", reward: "30 race spins, 15 lineage spins, 3 blessing spins", batas: null }] },
    { waktu: "2026-12-22T13:12:27.113Z", kanal: "announcements", url: "https://discord.com/channels/1571014994550849537/1571795957987934249/1584921563315044465", berlaku: "2026-12-24T14:38:00Z", teks: "New Codes:\n\nSubscribeToiaMiLb (40 Race Spins; available for 3 days only)\nSmallDelay (3x Droprates; 30 minutes available for 3 days only)", kode: [{ code: "SubscribeToiaMiLb", reward: "40 Race Spins" }, { code: "SmallDelay", reward: "3x Droprates; 30 minutes" }] },
    { waktu: "2026-12-20T03:37:00Z", kanal: "announcements", berlaku: "2026-12-23T03:37:00Z", teks: "LOVEYAGUYS 15 RACE SPINS 15 LINEAGE SPINS NO LIMIT 3 DAYS\nAURAFIXMONDAY 3x drops 25 mins 3 days no limit new code", kode: [{ code: "LOVEYAGUYS", reward: "15 Race Spins 15 Lineage Spins", batas: null }, { code: "AURAFIXMONDAY", reward: "3x drops 25 mins", batas: null }] },
    { waktu: "2026-12-20T03:33:00Z", kanal: "codes", teks: "NEW CODE\nFLOOR3NEW - 3x Drop Rate (20 Minutes)\nANUBIS - 3 Blessing Spins\nTUSKDUNGEON - 10 Race and 10 Lineage Spins", kode: [{ code: "FLOOR3NEW", reward: "3x Drop Rate (20 Minutes)" }, { code: "TUSKDUNGEON", reward: "10 Race and 10 Lineage Spins", cek: true }, { code: "ANUBIS", reward: "3 Blessing Spins" }] },
    { waktu: "2026-12-20T03:33:00Z", kanal: "codes", mati: true, teks: "Expired Codes\nPLAT\nMEGABOOST", kode: [{ code: "PLAT" }, { code: "MEGABOOST" }] },
    { waktu: "2026-12-17T13:27:00Z", kanal: "announcements", berlaku: "2026-12-20T13:27:00Z", masihAktif: "2026-12-20T03:33:00Z", teks: "1 New Code: GoatedCommunity (25 Lineage Spins)\nCode Limit: 3 Days", kode: [{ code: "GoatedCommunity", reward: "25 Lineage Spins" }] },
    { waktu: "2026-12-17T03:20:00Z", kanal: "updates", teks: "replaced the code with 'FLOOR3HYPE'\n10 race spins 10 lineage spins", kode: [{ code: "FLOOR3HYPE", reward: "10 Race and Lineage Spins", cek: true }] },
    { waktu: "2026-12-17T15:58:00Z", kanal: "codes", mati: true, teks: "MOVIENIGHT - 3x Drop Rate (1 Hour) 500 Uses", kode: [{ code: "MOVIENIGHT", reward: "3x Drop Rate (1 Hour)", batas: 500 }] },
    { waktu: "2026-12-16T06:39:00Z", kanal: "codes", masihAktif: "2026-12-22T14:54:00Z", teks: "Active Codes\nWrath — 3 Blessing Spins\n400CCU — 5 Race Spins\n500CCU — 10 Race, 10 Lineage & 3 Blessing Spins", kode: [{ code: "Wrath", reward: "3 Blessing Spins" }, { code: "400CCU", reward: "5 Race Spins" }, { code: "500CCU", reward: "10 Race, 10 Lineage & 3 Blessing Spins" }] },
    { waktu: "2026-12-16T06:39:00Z", kanal: "codes", teks: "Active Codes\nSubaru — 2 Blessing Spins", kode: [{ code: "Subaru", reward: "2 Blessing Spins", cek: true }] },
    { waktu: "2026-12-11T11:03:00Z", kanal: "updates", teks: "Update1.3.pdf\nNew code: Rework (1 hour of 3x drop rates).", kode: [{ code: "Rework", reward: "1 hour of 3x drop rates", cek: true }] },
    { waktu: "2026-12-09T12:01:00Z", kanal: "updates", masihAktif: "2026-12-22T14:54:00Z", teks: "Sunshine - 5 race + 5 lineage spins\nWhoDecidedThat - 2 blessing spins\nFADE - 1 hour of 3x drop rates", kode: [{ code: "Sunshine", reward: "5 race + 5 lineage spins" }, { code: "WhoDecidedThat", reward: "2 blessing spins" }, { code: "FADE", reward: "1 hour of 3x drop rates" }] },
    { waktu: "2026-12-17T03:20:00Z", kanal: "updates", mati: true, teks: "Code: Floor3Soon (3x Drops 60min)", kode: [{ code: "Floor3Soon", reward: "3x Drops 60min" }] },
    { waktu: "2026-12-16T06:39:00Z", kanal: "codes", mati: true, teks: "Limited-Time Codes\nKELIKRBX — 3 Blessing Spins (3 Day Limit)\nSORRYFORRESTART — 2 Hours 3x Drop Rate (1 Day Limit)\nFINALRESTART — 3x Drop Rate (15 Minutes) (1 Day Limit)", kode: [{ code: "KELIKRBX", reward: "3 Blessing Spins" }, { code: "SORRYFORRESTART", reward: "2 Hours 3x Drop Rate" }, { code: "FINALRESTART", reward: "3x Drop Rate (15 Minutes)" }] },
    { waktu: "2026-11-28T23:59:00Z", kanal: "updates", mati: true, dariTeks: false, teks: "NEW CODE GLOOMWEAVER 5 race spins + 5 lineage spins | redeem in Settings", kode: [{ code: "GLOOMWEAVER", reward: "5 race spins + 5 lineage spins" }] },
    { waktu: "2026-12-09T12:01:00Z", kanal: "updates", mati: true, teks: "100CCU - 5 race + 5 lineage spins", kode: [{ code: "100CCU", reward: "5 race + 5 lineage spins" }] },
    { waktu: "2026-12-16T06:39:00Z", kanal: "codes", mati: true, teks: "Expired Codes\nRELEASE\nTACO\nFloor2\nIceDragon\n1000CCU\n3000MEMBERS", kode: ["RELEASE", "TACO", "Floor2", "IceDragon", "1000CCU", "3000MEMBERS"].map((code) => ({ code })) },
  ].map(({ kanal, ...e }) => ({ game: "ascendia-online", platform: "roblox", server: `Ascendia Online #${kanal}`, url: null, dariTeks: true, ...e })),
  // 100 Days At Sea (Roblox): #updates Discord resminya, disalin pemilik situs 19 Des 2026 (waktu lokal GMT+4).
  // "free Pearls" tanpa jumlah → hadiah dari sumber lain yang dipakai. TURKEY & RIVAL tercatat ACTIVE di
  // halaman Roblox Den yang dibuka manual di browser 19 Des. Yang "expires …" sudah lewat → arsip.
  ...[
    ["2026-12-18T19:47:00Z", "MERRYXMAS", "Redeem `MERRYXMAS` in the Codes menu for a free Dragon Egg!", { reward: "Dragon Egg" }],
    ["2026-12-04T19:59:00Z", "CHARMS", "Redeem CHARMS for free Pearls!"],
    ["2026-11-20T19:58:00Z", "TURKEY", "Redeem `TURKEY` for free Pearls!", {}, { masihAktif: "2026-12-19T14:43:00Z" }],
    ["2026-11-13T22:21:00Z", "AQUARIUM", "Redeem AQUARIUM for free Pearls!"],
    ["2026-11-06T21:03:00Z", "CORAL", "Redeem `CORAL` in the Codes menu for free Pearls!"],
    ["2026-10-23T18:15:00Z", "SPOOKY", "Redeem `SPOOKY` in the Codes menu for free Pearls!"],
    ["2026-10-02T23:00:00Z", "RIVAL", "NEW CODE - RIVAL", {}, { masihAktif: "2026-12-19T14:43:00Z" }],
    ["2026-09-11T23:00:00Z", "SKELLY", "CODE - SKELLY\nLIMITED TIME!", {}, { mati: true }],
    ["2026-08-21T23:01:00Z", "CLASSES", "CODE - CLASSES", {}, { mati: true }],
    ["2026-08-14T23:01:00Z", "SURVIVOR", "CODE - SURVIVOR", {}, { mati: true }],
    ["2026-08-07T23:00:00Z", "DECORATE", "CODE - DECORATE", {}, { mati: true }],
    ["2026-07-31T23:00:00Z", "POTION", "CODE - POTION", {}, { mati: true }],
    ["2026-07-24T23:00:00Z", "CHAOS", "CODE - CHAOS\nLIMITED TIME!", {}, { mati: true }],
    ["2026-07-17T23:02:00Z", "CORRUPT", "CODE - CORRUPT\nLIMITED TIME!", {}, { mati: true }],
    ["2026-07-10T23:00:00Z", "HERO", "CODE - HERO\nLIMITED TIME!", {}, { mati: true }],
    ["2026-07-03T23:00:00Z", "ALIENS", "CODE - ALIENS", {}, { mati: true }],
    ["2026-06-26T23:05:00Z", "20Pearls", "CODE - 20Pearls\nLIMITED TIME!", {}, { mati: true }],
  ].map(([waktu, code, teks, k = {}, lain = {}]) => ({ game: "100-days-at-sea", platform: "roblox", server: "100 Days at Sea #updates", url: null, dariTeks: true, waktu, teks, kode: [{ code, ...k }], ...lain })),
  // Kode dari EVENT RESMI gamenya di Roblox (baca-update.mjs → src/event-roblox.mjs), ditahan bot lalu
  // dicocokkan kata per kata dengan teks event-nya 19 Des 2026. Situs melabelinya "Event resmi"
  // dari tautannya (site/src/lib/nama-sumber.mjs). `waktu` = event itu mulai.
  // JollyMan & HOHOHO: hari itu juga tercatat ACTIVE di halaman Roblox Den yang dibuka manual di
  // browser; nama hadiah JollyMan dari sana, di event-nya cuma "a FREE item".
  ...[
    { game: "fish-it", nama: "Fish It!", event: "6498156054218277410", waktu: "2025-09-14T22:00:00Z", masihAktif: "2026-12-19T15:55:00Z", teks: "Level 100+ players who own a Worm Fish, can redeem code: WORMHYPE for an exclusive F2P Rod Skin!", kode: [{ code: "WORMHYPE", reward: "exclusive F2P Rod Skin. Level 100+ players who own a Worm Fish" }] },
    { game: "arise-crossover", nama: "ARISE CROSSOVER", event: "3965874490417742475", waktu: "2026-12-19T15:00:00Z", masihAktif: "2026-12-19T17:40:00Z", teks: "Christmas: Krampus Night\nCode: KRAMPUSNIGHT", kode: [{ code: "KRAMPUSNIGHT" }] },
    { game: "typical-colors-2", nama: "Typical Colors 2", event: "8429758208249299731", waktu: "2026-12-15T23:00:06Z", masihAktif: "2026-12-19T14:24:00Z", teks: "Use CODE **JollyMan** to claim a FREE item!", kode: [{ code: "JollyMan", reward: "One Man Jolly" }] },
    { game: "runaways", nama: "RUNAWAYS", event: "6651658796169036561", waktu: "2026-12-18T22:10:04Z", masihAktif: "2026-12-19T14:25:00Z", teks: "SPECIAL CODE: HOHOHO for 3,500 Credz", kode: [{ code: "HOHOHO", reward: "3,500 Credz" }] },
    { game: "grow-every-bite-2", nama: "Grow Every Bite 2", event: "6545326858322444984", waktu: "2026-12-18T16:30:47Z", teks: "NEW CODES:\nMerryChristmas: 20 Spins + 1 hour of 2x Size & 2x Wins\n4000Likes: 15 Spins", kode: [{ code: "MerryChristmas", reward: "20 Spins + 1 hour of 2x Size & 2x Wins" }, { code: "4000Likes", reward: "15 Spins" }] },
    { game: "build-your-own-idol-group", nama: "Build Your Own Idol Group", event: "7224035368581071462", waktu: "2026-12-05T18:30:36Z", teks: "Use Codes 'IDOLWOOD' & 'LYRICS' for Coins & Gems!", kode: [{ code: "IDOLWOOD", reward: "Coins & Gems" }, { code: "LYRICS", reward: "Coins & Gems" }] },
    { game: "my-prison", nama: "My Prison", event: "7395853913370526289", waktu: "2026-12-16T14:00:39Z", teks: "Use code CHRISTMAS26 for free cash! (until January 1st)", kode: [{ code: "CHRISTMAS26", reward: "free cash" }] },
    { game: "my-prison", nama: "My Prison", event: "7140476394900947507", waktu: "2026-12-16T14:00:39Z", teks: "Use code NEWSCHEDULE for free cash!", kode: [{ code: "NEWSCHEDULE", reward: "free cash" }] },
    { game: "mukbang-students", nama: "Mukbang Students", event: "5331129620091765297", waktu: "2026-12-14T09:12:10Z", teks: "Code: SNITCH", kode: [{ code: "SNITCH" }] },
    { game: "case-simulator-rng", nama: "Case Simulator RNG", event: "7681668598336717585", waktu: "2026-12-19T18:00:21Z", masihAktif: "2026-12-20T02:43:00Z", teks: "Active Codes (level 10+)\n- FirstPerson: 5 spins\n- NewAura: 10 trait rerolls\n- Holiday2026: 10 trait rerolls\n- 130kLikes: 15 trait rerolls + 20 min 25% luck boost\n- 120kLikes: 15 trait rerolls + 20 min 25% luck boost", kode: [{ code: "FirstPerson", reward: "5 spins" }, { code: "NewAura", reward: "10 trait rerolls" }, { code: "Holiday2026", reward: "10 trait rerolls" }, { code: "130kLikes", reward: "15 trait rerolls + 20 min 25% luck boost" }, { code: "120kLikes", reward: "15 trait rerolls + 20 min 25% luck boost" }] },
    { game: "ragdoll-craft-sandbox", nama: "Ragdoll Craft Sandbox", event: "7954013297062314558", waktu: "2026-12-12T20:00:55Z", teks: "Use code UPDATE4 for 1,000 free coins!", kode: [{ code: "UPDATE4", reward: "1,000 free coins" }] },
    { game: "ragdoll-craft-sandbox", nama: "Ragdoll Craft Sandbox", event: "2576792011761910338", waktu: "2026-12-19T20:00:25Z", teks: "Use code UPDATE5 for 1,000 coins.", kode: [{ code: "UPDATE5", reward: "1,000 coins" }] },
    { game: "build-a-mosque", nama: "Build a Mosque", event: "6005106580568277777", waktu: "2026-12-22T04:05:18Z", teks: "CODE: SECURITY\n25 Nur + 1 Legendary Wall + 1 Legendary Lamp + 1 Cash Boost\n(Open the Shop and scroll down to Codes)", kode: [{ code: "SECURITY", reward: "25 Nur + 1 Legendary Wall + 1 Legendary Lamp + 1 Cash Boost" }] },
    // Hadiahnya tak disebut di event-nya. Dicocokkan 23 Des 2026.
    { game: "car-crushers-2", nama: "Car Crushers 2", event: "8005824803743335184", waktu: "2026-12-23T16:35:37Z", teks: "Christmas Part 2\nUse code 'GIFTHUNT2026'", kode: [{ code: "GIFTHUNT2026" }] },
    // Dicocokkan dengan teks utuh event-nya 24 Des 2026. LetItSnow: "It works until December 15" → arsip.
    { game: "grand-blue", nama: "Grand Blue", event: "1060780714915660334", waktu: "2026-12-23T20:00:14Z", teks: "Code ChristmasUpdate: 1,000 Celestial Coins, 20 Trait Rerolls, 10 Race Rerolls and a Fruit Chest\nCode FreshStart: a free Stat Reset", kode: [{ code: "ChristmasUpdate", reward: "1,000 Celestial Coins, 20 Trait Rerolls, 10 Race Rerolls and a Fruit Chest" }, { code: "FreshStart", reward: "a free Stat Reset" }] },
    { game: "grand-blue", nama: "Grand Blue", event: "6341004849963991693", waktu: "2026-12-08T21:00:14Z", mati: true, teks: "Use code LetItSnow for 1,000 Celestial Coins, 25 Trait Rerolls, 10 Race Rerolls, a Fruit Chest, a Gold present and a Gold Christmas present. It works until December 15.", kode: [{ code: "LetItSnow", reward: "1,000 Celestial Coins, 25 Trait Rerolls, 10 Race Rerolls, a Fruit Chest, a Gold present and a Gold Christmas present" }] },
    // Dicocokkan dengan teks utuh event-nya 24 Des 2026: hadiah dan tanggal berakhir kodenya tak disebut.
    { game: "rensselaer-county", nama: "Rensselaer County", event: "5730040511794905753", waktu: "2026-12-23T23:30:01Z", teks: "CODE: CHRISTMAS26", kode: [{ code: "CHRISTMAS26" }] },
    // Dicocokkan dengan teks utuh event-nya 1 Jan 2027: tanggal berakhir kodenya tak disebut.
    { game: "rensselaer-county", nama: "Rensselaer County", event: "5510808442746569490", waktu: "2027-01-01T06:00:05Z", teks: "Code NEW26: Redeem for $20,000!", kode: [{ code: "NEW26", reward: "$20,000" }] },
    { game: "monster-forest", nama: "Monster Forest", event: "8191226136871699092", waktu: "2026-12-24T09:50:05Z", teks: "December 24, 2026 Update (CODE: 2026Christmas)", kode: [{ code: "2026Christmas" }] },
    // Dicocokkan dengan teks utuh event-nya 25 Des 2026: hadiah dan tanggal berakhir kodenya tak disebut.
    // Hadiahnya dari pengumuman grup resminya 25 Des 2026: "special code XMAS for a FREE boost!"; di event-nya tak disebut.
    { game: "decorate-a-cake", nama: "Decorate a Cake", event: "979208251690320473", waktu: "2026-12-24T20:00:49Z", teks: "LIMITED Christmas Party\nCode: XMAS", kode: [{ code: "XMAS", reward: "FREE boost" }] },
    // Dicocokkan dengan teks utuh event-nya 25 Des 2026. Bot cuma menemukan "holiday"; "2027" di kalimat yang sama juga kode.
    { game: "build-your-own-idol-group", nama: "Build Your Own Idol Group", event: "6877297021496197731", waktu: "2026-12-25T04:15:06Z", teks: "Use Codes: 'holiday' & '2027' for Coins & Gems!", kode: [{ code: "holiday", reward: "Coins & Gems" }, { code: "2027", reward: "Coins & Gems" }] },
    // 750K mirip target like, tapi developer menulisnya sebagai kode di event ini dan di deskripsi gamenya. Dua kode lainnya dibaca bot dari deskripsi.
    { game: "arrow-a-dragon", nama: "Arrow a Dragon", event: "9182125698584806036", waktu: "2026-12-23T19:27:59Z", teks: "Codes: UPDATE, XMAS, 750K", kode: [{ code: "750K" }] },
    // Dicocokkan dengan teks utuh event-nya 25 Des 2026. $6,000 Skybux itu jumlah untuk kedua kode; bagian tiap kode tak disebut.
    { game: "cabin-crew-simulator", nama: "Cabin Crew Simulator", event: "8622120427522753121", waktu: "2026-12-24T20:30:13Z", teks: 'Use codes "skytrain" and "sleigh" for a total of $6,000 Skybux!', kode: [{ code: "skytrain", reward: "a total of $6,000 Skybux (skytrain + sleigh)" }, { code: "sleigh", reward: "a total of $6,000 Skybux (skytrain + sleigh)" }] },
    // Dicocokkan dengan teks utuh event-nya 25 Des 2026. Bot cuma menemukan HAPPYHOLIDAYS; SNOWDAY di kalimat yang sama juga kode, dan hadiahnya "each".
    { game: "anime-zero", nama: "Anime Zero", event: "8850601796807295585", waktu: "2026-12-25T15:30:00Z", teks: "Codes HAPPYHOLIDAYS and SNOWDAY, each for 25 Lucky Spins, 25 Trait Crystals, 500 Gems and 50,000 Coins.", kode: [{ code: "HAPPYHOLIDAYS", reward: "25 Lucky Spins, 25 Trait Crystals, 500 Gems and 50,000 Coins" }, { code: "SNOWDAY", reward: "25 Lucky Spins, 25 Trait Crystals, 500 Gems and 50,000 Coins" }] },
    { game: "jungle-life", nama: "Jungle Life", event: "7055630523357594197", waktu: "2026-12-25T16:00:00Z", teks: "Code KINGLOUIE for free coins", kode: [{ code: "KINGLOUIE", reward: "free coins" }] },
    // Dicocokkan dengan teks utuh event-nya 26 Des 2026: event-nya sampai 28 Des 06:00 UTC, tanggal berakhir kodenya tak disebut.
    { game: "twisted", nama: "Twisted", event: "4469644387195945561", waktu: "2026-12-25T22:30:51Z", teks: 'Use promo code "XMAS26" for $15K!', kode: [{ code: "XMAS26", reward: "$15K" }] },
    // Dicocokkan dengan teks utuh event-nya 26 Des 2026: event-nya sampai 30 Des 12:00 UTC, tanggal berakhir kodenya tak disebut.
    { game: "raise-an-ant-colony", nama: "Raise an Ant Colony", event: "7249103602736824994", waktu: "2026-12-26T12:00:56Z", teks: 'Use code: "JUNGLE" for 400 DNA!', kode: [{ code: "JUNGLE", reward: "400 DNA" }] },
    // Dicocokkan dengan teks utuh event-nya 26 Des 2026: hadiah dan tanggal berakhir kodenya tak disebut. Bot cuma menemukan FROZENTHRONE; MERRYMONARCHS di kalimat yang sama juga kode.
    { game: "arise-crossover", nama: "Arise Crossover", event: "7463975132233597584", waktu: "2026-12-26T15:00:00Z", teks: "Codes FROZENTHRONE and MERRYMONARCHS. Join at 15:00 UTC!", kode: [{ code: "FROZENTHRONE" }, { code: "MERRYMONARCHS" }] },
    // Dicocokkan dengan teks utuh event-nya 2 Jan 2027: hadiah dan tanggal berakhir kodenya tak disebut. Bot cuma menemukan FIRSTDAWN; HAPPYNEWYEAR di kalimat yang sama juga kode.
    { game: "arise-crossover", nama: "Arise Crossover", event: "146329425198318161", waktu: "2027-01-02T15:00:00Z", teks: "Codes FIRSTDAWN and HAPPYNEWYEAR. Join at 15:00 UTC!", kode: [{ code: "FIRSTDAWN" }, { code: "HAPPYNEWYEAR" }] },
    // Dicocokkan dengan teks utuh event-nya 26 Des 2026: hadiahnya cuma ditulis "a GIFT", tanggal berakhir kodenya tak disebut.
    { game: "eat-1-million-cookies", nama: "Eat 1 Million Cookies", event: "1237325409656373841", waktu: "2026-12-25T16:00:23Z", teks: 'Use code "SANTA" & "10MVISITS" in the Shop for a GIFT!', kode: [{ code: "SANTA" }, { code: "10MVISITS" }] },
    // Dicocokkan dengan teks utuh event-nya 26 Des 2026: event-nya sampai 2 Jan 20:00 UTC, tanggal berakhir kodenya tak disebut.
    { game: "ragdoll-craft-sandbox", nama: "Ragdoll Craft Sandbox", event: "6317705502920933971", waktu: "2026-12-26T20:00:14Z", teks: "Use code UPDATE6 for 1,000 coins.", kode: [{ code: "UPDATE6", reward: "1,000 coins" }] },
    // Dicocokkan dengan teks utuh event-nya 30 Des 2026: event-nya sampai 31 Des 20:00 UTC, hadiah dan tanggal berakhir kodenya tak disebut.
    { game: "decorate-a-cake", nama: "Decorate a Cake", event: "3647139256316592737", waktu: "2026-12-29T20:00:59Z", teks: "GOODBYE CHRISTMAS!\nCode RUDOLPH", kode: [{ code: "RUDOLPH" }] },
    // Teks Thai: "kode NEWYEARMUAY2027, dapat uang Baht gratis, bisa dipakai 29 Des – 3 Jan", waktu Thailand (UTC+7). Jamnya tak disebut: dianggap sampai akhir 3 Januari di sana.
    { game: "build-a-muay-thai-gym", nama: "Build a Muay Thai Gym", event: "4376836102525420085", waktu: "2026-12-29T08:15:17Z", berlaku: "2027-01-03T16:59:59Z", teks: "เตะส่งปีเก่า 31 ธ.ค. – 3 ม.ค. (เวลาไทย)\nโค้ด NEWYEARMUAY2027 รับเงินบาทฟรี ใช้ได้ 29 ธ.ค. – 3 ม.ค.", kode: [{ code: "NEWYEARMUAY2027", reward: "free Baht" }] },
    // Dicocokkan dengan teks utuh event-nya 31 Des 2026: event-nya sampai 3 Jan 19:00 UTC. Hadiahnya cuma ditulis "free rewards", tanggal berakhir kodenya tak disebut.
    { game: "ragdoll-prison", nama: "Ragdoll Prison", event: "2284907914951000643", waktu: "2026-12-31T17:50:14.978Z", teks: "Use code UPDATE32 in Settings for free rewards.", kode: [{ code: "UPDATE32" }] },
    // Dicocokkan dengan teks utuh event-nya 1 Jan 2027: event-nya sampai 31 Mar 15:09 UTC, tanggal berakhir kodenya tak disebut.
    { game: "tiny-skies", nama: "Tiny Skies", event: "4714864112925016698", waktu: "2027-01-01T13:40:21.119Z", teks: "Use code HOLIDAY for 10,000 free credits (CODES tab in the hangar, once per player)", kode: [{ code: "HOLIDAY", reward: "10,000 free credits" }] },
    // Dicocokkan dengan teks utuh event-nya 2 Jan 2027: event-nya sampai 29 Jan 17:00 UTC, hadiah dan tanggal berakhir kodenya tak disebut.
    { game: "imposters-and-roles", nama: "Imposters & Roles", event: "1740812513825653346", waktu: "2027-01-01T17:00:38.785Z", teks: "Also, the new code: MIRAPLUS", kode: [{ code: "MIRAPLUS" }] },
  ].map(({ nama, event, ...e }) => ({ platform: "roblox", server: `${nama} (event Roblox)`, url: `https://www.roblox.com/events/${event}`, dariTeks: true, ...e })),
  // Pengumuman resmi di grup Roblox developernya, dibaca 28 Des 2026 (src/grup-roblox.mjs). Tanggal berakhir kodenya tak disebut, kecuali yang diberi `berlaku`.
  ...[
    { game: "deep-fishing", nama: "Deep Fishing", grup: "34744238", post: "1d9bf49d-9931-4b9f-a625-f5ba01f27afd", waktu: "2026-12-27T16:02:39Z", teks: "UPDATE 21 IS HERE!\nCodes: Update21 and Prismreach", kode: [{ code: "Update21" }, { code: "Prismreach" }] },
    { game: "defeat-ragdolls-for-powers", nama: "Defeat Ragdolls for Powers", grup: "297623182", post: "f696e753-4626-4e6a-b39c-7c7013c4660c", waktu: "2026-12-21T17:45:26Z", teks: "NEW CODES\nAVENGERS\nDOOM", kode: [{ code: "AVENGERS" }, { code: "DOOM" }] },
    { game: "truckng", nama: "TruckNg", grup: "335473741", post: "825285c0-ca7a-4a97-8099-34466154f49c", waktu: "2026-12-22T01:55:26Z", teks: "CODES\n100LIKES = $10,000", kode: [{ code: "100LIKES", reward: "$10,000" }] },
    // CHRISTMAS dan SNOWDAY juga ada di deskripsi gamenya, tapi hadiah dan batasnya cuma ditulis di sini. Jamnya tak disebut: dianggap sampai akhir 1 Januari UTC.
    { game: "truckng", nama: "TruckNg", grup: "335473741", post: "303c2f93-381c-408b-893d-7c234d58bafe", waktu: "2026-12-24T03:43:35Z", berlaku: "2027-01-01T23:59:59Z", teks: "Use code CHRISTMAS for $25,000. It ends January 1!", kode: [{ code: "CHRISTMAS", reward: "$25,000" }] },
    { game: "truckng", nama: "TruckNg", grup: "335473741", post: "7eccdc38-75cc-457c-8c3f-b971b1cd393c", waktu: "2026-12-25T18:34:07Z", berlaku: "2027-01-01T23:59:59Z", teks: "NEW CODE: SNOWDAY for $25,000\nHaven't used CHRISTMAS yet? That's another $25,000. Both end January 1!", kode: [{ code: "SNOWDAY", reward: "$25,000" }] },
    { game: "destroy-planets-for-powers", nama: "Destroy Planets for Powers!", grup: "252738393", post: "b1d9cc9e-3473-4c3b-b9e4-f5da93bf79ee", waktu: "2026-12-22T06:45:15Z", teks: "CODES\nCurrent codes are:\nMINIUPDATE - 1 hour of 2x Power and 2x Ore and 100 trait rerolls and 100 star shards\nSORRYFORDELAY - 696 Candy\nTYFOR15KCCU - 30 min x2 Power and 30 min x2 Ore\nTRAITS - 500 Trait Rerolls", kode: [{ code: "MINIUPDATE", reward: "1 hour of 2x Power and 2x Ore and 100 trait rerolls and 100 star shards" }, { code: "SORRYFORDELAY", reward: "696 Candy" }, { code: "TYFOR15KCCU", reward: "30 min x2 Power and 30 min x2 Ore" }, { code: "TRAITS", reward: "500 Trait Rerolls" }] },
    { game: "destroy-planets-for-powers", nama: "Destroy Planets for Powers!", grup: "252738393", post: "7c1540eb-6d22-4cca-8307-794219edccbd", waktu: "2026-12-25T16:28:22Z", teks: "NEW CODES\nMERRYCHRISTMAS - 3k snowflakes\nMIHUPD - 300 trait rerolls", kode: [{ code: "MERRYCHRISTMAS", reward: "3k snowflakes" }, { code: "MIHUPD", reward: "300 trait rerolls" }] },
    { game: "destroy-planets-for-powers", nama: "Destroy Planets for Powers!", grup: "252738393", post: "4b8d0996-62c0-4245-9896-6dbf4fce5001", waktu: "2026-12-29T14:49:34Z", teks: "NEW CODES\nDOOMSDAY\nNEWBUGFIXES", kode: [{ code: "DOOMSDAY" }, { code: "NEWBUGFIXES" }] },
    { game: "destroy-planets-for-powers", nama: "Destroy Planets for Powers!", grup: "252738393", post: "efb37d88-e1bd-41fd-b3aa-3d1f36aa460e", waktu: "2027-01-02T15:25:41.983Z", teks: "NEW CODES\nHAPPYNEWYEAR\n\nMUIGOKU", kode: [{ code: "HAPPYNEWYEAR" }, { code: "MUIGOKU" }] },
    { game: "cookie-playground", nama: "Cookie Playground", grup: "1003345830", post: "3b0ddb76-7ee1-4cda-b3f6-e3ad3bad3c94", waktu: "2026-12-25T04:02:52Z", teks: "FREE CODE: HOTCOCOA for 2 spins", kode: [{ code: "HOTCOCOA", reward: "2 spins" }] },
    { game: "arm-wrestle-simulator", nama: "Arm Wrestle Simulator", grup: "32004490", post: "dc547854-67c3-43cb-91a8-a038547f3e51", waktu: "2026-12-26T16:39:00Z", teks: 'Use code "xmaseventrip" for a 3x Stat Boost for 3 days!', kode: [{ code: "xmaseventrip", reward: "3x Stat Boost for 3 days" }] },
    // Satu pengumuman, dua entri: "until January 7" cuma untuk SANTAHATS. Jamnya tak disebut: dianggap sampai akhir 7 Januari UTC.
    { game: "musket-defender", nama: "Musket Defender", grup: "15128542", post: "daf203c1-c693-4d0b-95c5-08fee445392b", waktu: "2026-12-23T05:50:06Z", teks: "New codes (Settings > Codes):\nUPDATE4: $25,000 and 100 gold", kode: [{ code: "UPDATE4", reward: "$25,000 and 100 gold" }] },
    { game: "musket-defender", nama: "Musket Defender", grup: "15128542", post: "daf203c1-c693-4d0b-95c5-08fee445392b", waktu: "2026-12-23T05:50:06Z", berlaku: "2027-01-07T23:59:59Z", teks: "New codes (Settings > Codes):\nSANTAHATS: 1,000 Santa Hats, until January 7", kode: [{ code: "SANTAHATS", reward: "1,000 Santa Hats" }] },
    // Developer menyebutnya "a NEW Code"; hadiahnya tak disebut. $25,000 di arsip milik HappyHolidays, kode 2022 yang namanya sama.
    { game: "car-dealership-tycoon", nama: "Car Dealership Tycoon", grup: "3955051", post: "4a2104a3-c16b-47db-837e-cceeee1b5bab", waktu: "2026-12-23T14:04:32Z", teks: "Story Mode, 5 Limiteds & a NEW Code!\nSave Christmas! Code: HAPPYHOLIDAYS", kode: [{ code: "HAPPYHOLIDAYS", namaLama: true }] },
    { game: "world-zero", nama: "World // Zero", grup: "4484634", post: "76da9449-67a5-4dc0-b19e-9eae87a41833", waktu: "2026-12-24T22:27:53Z", teks: 'Claim code "HAPPYHOLIDAYS" for 100 CRYSTALS!', kode: [{ code: "HAPPYHOLIDAYS", reward: "100 CRYSTALS" }] },
    { game: "junk-mechanics", nama: "Junk Mechanics", grup: "461748520", post: "be0c7d64-a64f-460d-a52c-c8274a07e422", waktu: "2026-12-26T19:17:30Z", teks: "NEW CODES\nHOLIDAYS\nHAPPYXMAS", kode: [{ code: "HOLIDAYS" }, { code: "HAPPYXMAS" }] },
    { game: "cave-casualties", nama: "Cave Casualties", grup: "34181675", post: "00d86250-cd31-4804-a858-5d479492e63c", waktu: "2026-12-23T14:31:28Z", teks: "NEW CODE: JOLLYTIME\nRedeem for 1 Rescue Token, 2 Trait Spins, 999 Coins, 1 Flag, 5 Hot Cocoa & 5 Gingerbread!", kode: [{ code: "JOLLYTIME", reward: "1 Rescue Token, 2 Trait Spins, 999 Coins, 1 Flag, 5 Hot Cocoa & 5 Gingerbread" }] },
    { game: "cave-casualties", nama: "Cave Casualties", grup: "34181675", post: "5964455a-dff3-4746-849c-0c4dc749ab0f", waktu: "2026-12-12T16:40:23Z", teks: "NEW CODE: VOIDVOID\n+1 FREE TRAIT ROLL + FLAG + FLAMETHROWER + UNIVERSAL FUEL + FISHING ROD!", kode: [{ code: "VOIDVOID", reward: "+1 FREE TRAIT ROLL + FLAG + FLAMETHROWER + UNIVERSAL FUEL + FISHING ROD" }] },
    { game: "cave-casualties", nama: "Cave Casualties", grup: "34181675", post: "9eace0a3-9797-4868-9d06-8fea453a2130", waktu: "2026-12-05T16:26:16Z", berlaku: "2026-12-10T16:26:16Z", teks: "CODE: CYBERPSYCHO = 1,500 coins + flamey + flag + 3 adrenaline + 2 trait rolls (5 days only!)", kode: [{ code: "CYBERPSYCHO", reward: "1,500 coins + flamey + flag + 3 adrenaline + 2 trait rolls" }] },
    { game: "cave-casualties", nama: "Cave Casualties", grup: "34181675", post: "76e663f7-0e4f-4ac8-9131-a1a619f1ce77", waktu: "2026-11-28T22:57:45Z", berlaku: "2026-12-03T22:57:45Z", teks: "CODE:LORELORE\nGet 25 permanent stash slots, 600 coins, and 1 free trait roll! Available for 5 days only", kode: [{ code: "LORELORE", reward: "25 permanent stash slots, 600 coins, and 1 free trait roll" }] },
    { game: "thrift-off", nama: "Thrift Off!", grup: "783933330", post: "d038124b-2203-49f7-92ec-d8ad7eb70e9c", waktu: "2026-12-25T00:44:36Z", teks: "New Code!\nEnter code: MERRYTHRIFT to get 2000 cash and 4 exclusive pieces!\nEnter the code in the 'rewards' panel under the 'codes' tab!", kode: [{ code: "MERRYTHRIFT", reward: "2000 cash and 4 exclusive pieces" }] },
    // Batasnya ditulis tanpa jam, tapi kodenya aktif "00:00 UK time" dan waktu Inggris di bulan Januari = UTC: dianggap sampai akhir harinya UTC. MIDNIGHT cuma 1 Januari, tiga lainnya sampai akhir 7 Januari.
    { game: "thrift-off", nama: "Thrift Off!", grup: "783933330", post: "d1d5536f-3950-4fdf-afdf-bcf44c5655fc", waktu: "2027-01-01T00:00:21.794Z", berlaku: "2027-01-07T23:59:59Z", teks: "Some codes to celebrate, live 00:00 UK time:\nHAPPY2027 - 2,027 cash\nGOLDENHOUR - a full gold party look (top, skirt + heels)\n3WEEKS - strawberry cake bag + 1,000 cash\nMIDNIGHT - 1 free restock, 1st January only! Choose it wisely!\nThe rest are up until the end of 7th January, so don't miss them!", kode: [{ code: "HAPPY2027", reward: "2,027 cash" }, { code: "GOLDENHOUR", reward: "a full gold party look (top, skirt + heels)" }, { code: "3WEEKS", reward: "strawberry cake bag + 1,000 cash" }, { code: "MIDNIGHT", reward: "1 free restock", endsAt: "2027-01-01T23:59:59Z" }] },
    // Sejak 30 Des 22:39 UTC deskripsi gamenya menulis "Old codes: LUCKY, PULL". Developer tak menyebutnya mati, jadi CEK DULU, bukan arsip.
    { game: "pull-a-seed", nama: "Pull a Seed", grup: "528251375", post: "be0e4b90-5eb6-4963-a79d-dc9cd6d29e4b", waktu: "2026-12-26T16:22:44Z", teks: "UPDATE 2 NOTES\nUse code PULL for a free Lucky Pull!", kode: [{ code: "PULL", reward: "Lucky Pull", cek: true }] },
    // CAT HEIST, bukan "Heist" dari Heist Development (halaman `heist`). Hadiahnya tak disebut; kotaknya di Settings → Redeem.
    // Batasnya dari pengumuman 30 Des: "the two existing Christmas codes will expire on December 31 (UTC)". Jamnya tak disebut: dianggap sampai akhir 31 Des UTC.
    { game: "cat-heist", nama: "CAT HEIST", grup: "35048455", post: "4762b356-0741-4bfa-9ed5-6a0af850b80b", waktu: "2026-12-25T03:00:52Z", berlaku: "2026-12-31T23:59:59Z", teks: 'CHRISTMAS CODE DROP\n"CHRISTMASCANS"\n"XMASLIVE"\nYou can redeem these codes by going to Settings → Redeem in the game!', kode: [{ code: "CHRISTMASCANS" }, { code: "XMASLIVE" }] },
    // Hadiahnya cuma disebut jumlahnya untuk kedua kode. "until January 7 (UTC)" tanpa jam: dianggap sampai akhir 7 Januari UTC.
    { game: "cat-heist", nama: "CAT HEIST", grup: "35048455", post: "56b1d150-a26e-40ac-9555-ac06e524a93b", waktu: "2026-12-30T20:55:41Z", berlaku: "2027-01-07T23:59:59Z", teks: "NEW CODES\n10KCCU\n1MVISITS\nThat's a total of 500 CANS and 6 LIVES!\nThe new codes will remain valid until January 7 (UTC)", kode: [{ code: "10KCCU", reward: "a total of 500 CANS and 6 LIVES (10KCCU + 1MVISITS)" }, { code: "1MVISITS", reward: "a total of 500 CANS and 6 LIVES (10KCCU + 1MVISITS)" }] },
    { game: "dont-get-kicked", nama: "Don't Get Kicked!", grup: "574542910", post: "23da461e-3891-4f90-a290-7a5dce79eadf", waktu: "2026-12-25T21:27:58Z", teks: "New code to use: CHRISTMAS\nTo claim $300 on the game !", kode: [{ code: "CHRISTMAS", reward: "$300" }] },
    // Jamnya tak disebut: dianggap sampai akhir 31 Des UTC.
    { game: "sail-and-sink-simulator", nama: "Sail and Sink Simulator", grup: "32500444", post: "46317de1-991a-4c78-abad-e1804849f516", waktu: "2026-12-24T16:00:28Z", berlaku: "2026-12-31T23:59:59Z", teks: "Use code MERRYCHRISTMAS to receive 200 ANCHORS\nAvailable until December 31st", kode: [{ code: "MERRYCHRISTMAS", reward: "200 ANCHORS" }] },
    { game: "sail-and-sink-simulator", nama: "Sail and Sink Simulator", grup: "32500444", post: "8188869a-1276-4ffb-9eca-c2a45a762072", waktu: "2026-12-19T15:00:09Z", teks: "Redeem code FOURFUNNELS for 150 Anchors!", kode: [{ code: "FOURFUNNELS", reward: "150 Anchors" }] },
    // Tanpa batas waktu untuk kodenya: "Gone on January 3" di pengumuman yang sama cuma untuk Limited Slap-nya.
    { game: "phonk-slap", nama: "Phonk Slap", grup: "7081325", post: "aa1b5992-bc6d-4118-be33-43bffa8d1d9b", waktu: "2026-12-31T09:12:27.568Z", teks: "Code: TWELVECHIMES (10 Spins + 2 Lucky Spins)\nHappy New Year!", kode: [{ code: "TWELVECHIMES", reward: "10 Spins + 2 Lucky Spins" }] },
    // "9999 uses" di sini kuota ROBBER, sepola dengan kode lama game ini ("Limited to 500 uses!"). Satu pengumuman ditulis sebagai dua entri,
    // karena jalur video membaca kuota dari teks entrinya dan menempelkannya ke semua kode di entri itu.
    // Situs pencatat menulis POLICE 500 Cash; developer menulis $1500.
    { game: "criminal-simulator", nama: "Criminal Simulator", grup: "206554150", post: "c77d9062-3bd7-4647-8c9e-a8dbe626c5ef", waktu: "2027-01-01T14:44:23.966Z", masihAktif: "2027-01-01T14:44:23.966Z", teks: "use code MAFIA for +1 level\n\nworking codes:\nCHRISTMAS - 1 god mode\nMINING - +1 level\nRAIN - +1 level\nHEIST - $1250\nISLAND - $1000\nCITY - $1000\nPOLICE - $1500", kode: [{ code: "MAFIA", reward: "+1 level" }, { code: "CHRISTMAS", reward: "1 god mode" }, { code: "MINING", reward: "+1 level" }, { code: "RAIN", reward: "+1 level" }, { code: "HEIST", reward: "$1250" }, { code: "ISLAND", reward: "$1000" }, { code: "CITY", reward: "$1000" }, { code: "POLICE", reward: "$1500" }] },
    { game: "criminal-simulator", nama: "Criminal Simulator", grup: "206554150", post: "c77d9062-3bd7-4647-8c9e-a8dbe626c5ef", waktu: "2027-01-01T14:44:23.966Z", masihAktif: "2027-01-01T14:44:23.966Z", teks: "code ROBBER for 1 free god mode (9999 uses)", kode: [{ code: "ROBBER", reward: "1 free god mode", batas: 9999 }] },
    { game: "savannah-life", nama: "Savannah Life", grup: "34481840", post: "afad9dc8-4c5d-4de6-abb3-cf69facd343e", waktu: "2027-01-01T16:01:19.455Z", teks: "Use code LOOKOUT for free coins!", kode: [{ code: "LOOKOUT", reward: "free coins" }] },
    // "expires in a week" dihitung 7 hari dari jam pengumumannya.
    { game: "facecard-makeup-showdown", nama: "Facecard: Makeup Showdown", grup: "672339572", post: "778b12f5-cd56-4839-a394-a3fa99d9663f", waktu: "2027-01-01T03:47:55.380Z", berlaku: "2027-01-08T03:47:55Z", teks: 'use Code "2027" for 2027$ and 2 Spotlight Reactions\nexpires in a week', kode: [{ code: "2027", reward: "2027$ and 2 Spotlight Reactions" }] },
    // Tanpa batas waktu untuk kodenya: "WINTER EVENT ENDS JANUARY 5" di pengumuman yang sama cuma untuk event Snowflakes-nya.
    { game: "my-kpop-shop", nama: "My KPOP Shop", grup: "886777899", post: "7895dd3a-1a2a-40a2-a1cb-292ab803b9f6", waktu: "2027-01-01T19:09:43.456Z", teks: "UPDATE IS LIVE!\nCODE: HAPPY2027 FOR 2X 30M LUCK", kode: [{ code: "HAPPY2027", reward: "2X 30M LUCK" }] },
    { game: "runaways", nama: "RUNAWAYS", grup: "32943081", post: "0871352f-7999-4366-862d-8ec07d36a819", waktu: "2027-01-01T22:13:33.375Z", teks: "SPECIAL CODE: NEWYEAR for 6,000 Credz", kode: [{ code: "NEWYEAR", reward: "6,000 Credz" }] },
    { game: "climb-keyboard-dumpling-tower", nama: "Climb Keyboard Dumpling Tower", grup: "1102401090", post: "baa4cb5f-bbed-49a9-87de-bcc34919f85c", waktu: "2027-01-01T20:34:03.475Z", teks: "Code NEWYEAR2027 = FREE Classic World Crate!", kode: [{ code: "NEWYEAR2027", reward: "FREE Classic World Crate" }] },
    // Keempat pengumuman ini masing-masing membawa satu kode di kalimat terakhirnya; hadiahnya sama.
    { game: "kalye", nama: "Kalye", grup: "35789213", post: "a40e7fcd-0ca0-477f-b964-db05443a4a99", waktu: "2027-01-01T06:01:54.128Z", teks: "City Redesign and Ledge Grabs\nCode AKYAT: ₱5,000 and 2 rerolls.", kode: [{ code: "AKYAT", reward: "₱5,000 and 2 rerolls" }] },
    { game: "kalye", nama: "Kalye", grup: "35789213", post: "1467e4e8-440f-4b1e-8f5e-47bce58691d2", waktu: "2026-12-29T11:15:50.176Z", teks: "City Makeover and Rumble Mat\nCode PASYAL: ₱5,000 and 2 rerolls.", kode: [{ code: "PASYAL", reward: "₱5,000 and 2 rerolls" }] },
    { game: "kalye", nama: "Kalye", grup: "35789213", post: "95b081b3-1ad3-4f29-9fe4-d0d6f7ced978", waktu: "2026-12-27T17:43:56.864Z", teks: "Gang Flags and Smoother Fights\nCode WATAWAT: ₱5,000 and 2 rerolls.", kode: [{ code: "WATAWAT", reward: "₱5,000 and 2 rerolls" }] },
    { game: "kalye", nama: "Kalye", grup: "35789213", post: "c5fb12a2-5d89-46f2-b349-7a485771323e", waktu: "2026-12-26T10:16:37.593Z", teks: "Combat Rework and New Finishers\nCode SUGOD: ₱5,000 and 2 rerolls.", kode: [{ code: "SUGOD", reward: "₱5,000 and 2 rerolls" }] },
    // Beebom sejak 28 Des mencatat "SORRYFORDELAY!" (pakai tanda seru, 200 Christmas Shards). Hadiahnya lain, jadi kemungkinan kode lain,
    // tapi situs menyatukan keduanya karena tanda baca diabaikan. Yang dipakai ejaan dan hadiah resminya.
    { game: "anime-brawlers-simulator", nama: "Anime Brawlers Simulator", grup: "683639274", post: "e4baf9e3-ce1a-4535-bb3f-e1331a83cb39", waktu: "2027-01-02T02:13:39.859Z", teks: "Nihility Update is Out!\nCode: SORRYFORDELAY\n1,500 Christmas Shards + potions!", kode: [{ code: "SORRYFORDELAY", reward: "1,500 Christmas Shards + potions" }] },
    { game: "ishin", nama: "Ishin", grup: "125172787", post: "7113548c-5261-4498-9094-a78a8be5b593", waktu: "2026-12-31T16:52:19.969Z", teks: "HAPPY NEW YEAR\nCODE: NEWYEARS", kode: [{ code: "NEWYEARS" }] },
    // Den menulisnya "100million"; ejaan resminya huruf besar.
    { game: "sail-and-sink-simulator", nama: "Sail and Sink Simulator", grup: "32500444", post: "88a3cd99-2c04-4435-917a-e0e5231e119e", waktu: "2026-11-23T20:18:24Z", teks: "As a little thank you, I added a new code: 100MILLION\nFeel free to redeem it for a bonus reward!", kode: [{ code: "100MILLION" }] },
  ].map(({ nama, grup, post, ...e }) => ({ platform: "roblox", server: `${nama} (grup Roblox)`, url: `https://www.roblox.com/communities/${grup}/x#!/announcements/${post}`, dariTeks: true, ...e })),
  // Deskripsi resmi game di Roblox, dicocokkan dengan teks utuhnya 26 Des 2026. Tanpa url, supaya di situs tetap disebut "deskripsi resmi".
  ...[
    // Situs pencatat menebak "300 Coins".
    { game: "ocean-life", nama: "Ocean Life", waktu: "2026-12-19T14:04:18Z", teks: "Redeem code RELEASE for 350 coins!", kode: [{ code: "RELEASE", reward: "350 coins" }] },
    // Dicocokkan dengan teks utuh deskripsinya 30 Des 2026; versi 2 Jan 2027 menulis hadiah yang sama. Situs pencatat menebak "5 Lucky Spins and 5,000 Cash". `waktu` = pertama kali kodenya terbaca bot.
    { game: "draw-to-score", nama: "Draw to Score!", waktu: "2026-12-30T15:01:44.703Z", teks: "USE CODE ”6KLIKES” & ”2V2” FOR FREE LUCKY SPINS!", kode: [{ code: "6KLIKES", reward: "FREE LUCKY SPINS" }] },
    // Satuannya ditulis sekali untuk dua kode, jadi bacaan bot untuk 2KLIKES cuma "1,000".
    { game: "ragdoll-craft-sandbox", nama: "Ragdoll Craft Sandbox", waktu: "2026-12-13T03:06:35Z", teks: "Use code 2.5KLIKES for 1,250 free coins and 2KLIKES for 1,000!", kode: [{ code: "2KLIKES", reward: "1,000 free coins" }] },
    // Dicocokkan dengan teks utuh deskripsinya 27 Des 2026. Situs pencatat menulis "2 Coins for (30 Minutes)".
    { game: "toilet-masters-tower-defense", nama: "Toilet Masters Tower Defense", waktu: "2026-12-26T12:02:00.856Z", teks: "Code UPDATE10 in the Shop: 150 Coins and x2 Coins for 30 minutes!", kode: [{ code: "UPDATE10", reward: "150 Coins and x2 Coins for 30 minutes" }] },
    // Dicocokkan dengan teks utuh deskripsinya 1 Jan 2027. Situs pencatat menulis "2x Money Boost (1 Hour)". `waktu` = pertama kali teks ini tersimpan bot.
    { game: "my-kpop-shop", nama: "My KPOP Shop", waktu: "2026-12-15T16:02:52.273Z", teks: "Code: KPOPSHOP for $150\n250LIKES for 2x Cash for 30m!", kode: [{ code: "250LIKES", reward: "2x Cash for 30m" }] },
    // Jam dan zona waktunya tak disebut: dianggap sampai akhir 26 Des UTC. Hadiah rincinya dari situs pencatat.
    { game: "block-tower", nama: "Block Tower", waktu: "2026-12-25T19:42:55Z", berlaku: "2026-12-26T23:59:59Z", teks: "Use code MERRYCHRISTMAS for an exclusive skin and coins.\nValid until the 26th.", kode: [{ code: "MERRYCHRISTMAS", reward: "Gingerbread Skin and 500 Coins" }] },
    // Baru bisa ditukar mulai 3 Jan 16:00 UTC, jadi syaratnya ikut ditulis di hadiahnya. "only 48 hours" dihitung dari jam mulai itu.
    { game: "reel-for-soccer-cards", nama: "Reel for Soccer Cards!", waktu: "2026-12-28T20:01:44.080Z", teks: "CODES THAT START JANUARY 3, 4 PM UTC:\nFROZEN – Legendary Card\nOG2027 – OG Card (only 48 hours, Rebirth 1+)", kode: [{ code: "FROZEN", reward: "Legendary Card (from January 3, 4 PM UTC)", permanen: true }, { code: "OG2027", reward: "OG Card (from January 3, 4 PM UTC, only 48 hours, Rebirth 1+)", endsAt: "2027-01-05T16:00:00Z" }] },
    // Hadiahnya tak disebut deskripsinya; syarat keanggotaannya ditulis di tempat hadiah supaya terlihat di baris kodenya.
    { game: "build-a-moto-garage", nama: "Build a Moto Garage", waktu: "2026-12-27T17:02:03.742Z", teks: "Kryg Studio members only — KRYGSTUDIO", kode: [{ code: "KRYGSTUDIO", reward: "Kryg Studio members only" }] },
    { game: "build-a-moto-garage", nama: "Build a Moto Garage", waktu: "2026-12-28T22:01:44.458Z", teks: "Kryg Studio members only — 150KMOTEROS", kode: [{ code: "150KMOTEROS", reward: "Kryg Studio members only" }] },
    // "Dec 11–25" kemungkinan besar masa berlakunya, tapi bisa juga cuma periode peluncurannya: deskripsinya masih memajang kedua kode 30 Des 2026. Jadi tidak dinyatakan mati; periodenya ditulis di tempat hadiah supaya terlihat di baris kodenya. `waktu` = pertama kali terbaca bot.
    { game: "build-a-muay-thai-gym", nama: "Build a Muay Thai Gym", waktu: "2026-12-23T14:01:53.287Z", teks: "FREE Launch Codes (Dec 11–25):\nRELEASE2026 — FREE 2x Luck Potion\nMUAYTHAI2026 — Starter Baht, Fame & Training Manual", kode: [{ code: "RELEASE2026", reward: "FREE 2x Luck Potion (Dec 11–25)" }, { code: "MUAYTHAI2026", reward: "Starter Baht, Fame & Training Manual (Dec 11–25)" }] },
    // Dua game dari developer yang sama (Star Ocean Studios): kode update biasanya ditulis di judul update-nya, "(CODE: …)". Hadiahnya tak disebut.
    { game: "1-slayer-blade", nama: "+1 Slayer Blade", waktu: "2026-12-31T08:01:47.922Z", teks: "December 31, 2026 Update (CODE: EAD082E)", kode: [{ code: "EAD082E" }] },
    { game: "arise-shadow-hunt", nama: "Arise-Shadow Hunt", waktu: "2026-12-31T08:01:47.922Z", teks: "December 31, 2026 Update (CODE: MNGKD21)", kode: [{ code: "MNGKD21" }] },
    // Tanda tanyanya bagian dari kode: tertulis begitu di daftar CODES deskripsinya, dan pemilik situs memastikan itu kode (issue #214).
    { game: "fight-chickens", nama: "Fight Chickens", waktu: "2026-12-31T08:01:47.922Z", teks: "🎁 CODES:\nUPDATE3\nUPDATE2.1\n???UPDATE\nEGGCOMPENSATION\n1MILLIONCHICKEN\nRELEASE", kode: [{ code: "???UPDATE" }] },
    // "(Expired 27/01/2027)" di belakang kodenya = tanggal habisnya (hari/bulan/tahun), bukan tanda sudah mati: tanggalnya masih di depan waktu dibaca 1 Jan 2027.
    // Jam dan zona waktunya tak disebut: dianggap sampai akhir harinya WIB (game Indonesia), supaya tanggal yang tampil sama. Hadiahnya juga tak disebut. WELCOME di daftar yang sama sudah dibaca bot.
    { game: "bus-explorer-indonesia", nama: "Bus Explorer Indonesia", waktu: "2027-01-01T04:01:55.338Z", teks: "Redeem Code :\n- WELCOME\n- PATCH30 (Expired 27/01/2027)\n- 7900LIKE (Expired 27/01/2027)\n- CHRISTMAS26 (Expired 10/01/2027)",
      kode: [{ code: "PATCH30", endsAt: "2027-01-27T16:59:59Z" }, { code: "7900LIKE", endsAt: "2027-01-27T16:59:59Z" }, { code: "CHRISTMAS26", endsAt: "2027-01-10T16:59:59Z" }] },
  ].map(({ nama, ...e }) => ({ platform: "roblox", server: `${nama} ${AKHIRAN_DESKRIPSI}`, dariTeks: true, ...e })),
];

/** Entri yang disalin tangan dari deskripsi resmi game di Roblox, bukan dari Discord (`server` = asal kodenya). */
export const dariDeskripsiGame = (server) => String(server ?? "").endsWith(AKHIRAN_DESKRIPSI);

/** Entri manual → bentuk yang sama dengan pesan di data/discord-feed.json. */
export function pesanManual(daftar = PENGUMUMAN_MANUAL) {
  return daftar.map((p, i) => {
    const r = kodeDariPengumuman(p.teks, { asal: p.server, waktu: p.waktu });
    const undangan = SERVER_RESMI.find((s) => s.game === p.game)?.invite ?? null;
    if (p.kode) {
      const endsAt = p.berlaku ?? tanggalBerlaku(p.teks, p.waktu, p.server, p.kode.map((k) => k.code));
      r.kode = p.kode.map((k) => ({ code: k.code, reward: k.reward ?? null, endsAt: k.endsAt ?? endsAt, ...(p.dariTeks ? {} : { dariGambar: true }), ...(k.cek ? { cek: true } : {}), ...(k.permanen ? { permanen: true } : {}), ...(k.namaLama ? { namaLama: true } : {}), ...(k.batas !== undefined ? { batas: k.batas } : {}), ...(k.game && k.game !== p.game ? { game: k.game } : {}) }));
    }
    return {
      id: `manual-${i}`,
      waktu: p.waktu,
      game: p.game,
      platform: p.platform,
      server: p.server,
      url: p.url ?? (dariDeskripsiGame(p.server) ? null : undangan),
      manual: true,
      kode: r.kode,
      ...(r.semuaLamaMati || p.matikanSumber ? { semuaLamaMati: true } : {}),
      ...(p.matikanSumber ? { matikanSumber: true } : {}),
      ...((p.kuota ?? tingkatKuota(p.teks, p.server) ?? (p.segeraMati ? 1 : null)) ? { kuota: p.kuota ?? tingkatKuota(p.teks, p.server) ?? 1 } : {}),
      ...(infoKuota(p.teks, p.server)?.jumlah ? { kuotaJumlah: infoKuota(p.teks, p.server).jumlah } : {}),
      ...(infoKuota(p.teks, p.server)?.segera ? { kuotaSegera: true } : {}),
      ...(p.mati ? { mati: true } : {}),
      ...(p.masihAktif ? { masihAktif: p.masihAktif } : {}),
      // Server komunitas (discord-sumber.mjs) → sumber "Discord komunitas".
      ...(SERVER_RESMI.find((s) => s.game === p.game)?.komunitas ? { komunitas: true } : {}),
    };
  });
}
