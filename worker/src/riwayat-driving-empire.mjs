// Riwayat kode Driving Empire (Voldex) dari tiga channel Discord resminya: #announcements, #updates, dan #changelog, ekspor pemilik
// situs 24 Des 2026 (Mei 2020 sampai 23 Des 2026). Hadiah verbatim; null = pengumumannya tidak menyebut hadiah,
// atau cuma angka tanpa satuan (UWU "75k", RAMBO "50k": yang tampil catatan situs pembanding, 75,000 dan 50,000 Cash).
//
// Yang tidak ditandai mati cuma tiga: SPOILER (11 Des 2026) dan RAMBO (25 Sep 2026) masih aktif di situs pembanding dan dilaporkan
// jalan oleh pengunjung kita; 200KMEMBERS (Maret 2025) `cek`, karena Bloxodes sudah mencatatnya kedaluwarsa, Den menandainya "check",
// dan satu pengunjung melapor gagal. Sisanya kedaluwarsa di Den, RoCodes, atau Bloxodes.
//
// Sengaja dilewati: SUS (1 Apr 2021) dan PLSGIVEMEMONEY69 (1 Apr 2023), dua lelucon April Mop.
// DEMA, AIRDROP, CARTER, 90MVISITS, ZOOM, 400KMEMBERS, dan BADGUYS2 tidak pernah ditulis di ketiga channel ini.
//
// [channel, waktu UTC, ID pesan, kode, hadiah verbatim]
const RIWAYAT = [
  ["a", "2021-01-01T02:31:29Z", "794392326629621760", "HNY2021", "cash and gifts"],
  ["a", "2021-04-04T04:00:30Z", "828116798720704512", "SUPPORT", null],
  ["a", "2021-04-04T14:23:54Z", "828273682048090163", "3ASTER", "exclusive wrap & some cash"],
  ["a", "2021-06-21T06:23:47Z", "856419110307889152", "100MVISITS", "gift"],
  ["a", "2021-07-01T16:17:52Z", "860192494943076382", "C4N4D4", "wrap"],
  ["a", "2021-08-03T22:36:12Z", "872246505015230554", "THANKS150K", "gift"],
  ["a", "2021-11-11T17:44:12Z", "908411806840651816", "SP00KY", "a few pumpkins"],
  ["a", "2021-11-20T18:00:08Z", "911677310036500543", "THANKS150M", "gift"],
  ["a", "2022-02-13T02:17:49Z", "942243134472065044", "OopsMyBadLol", "150K in-game cash"],
  ["a", "2022-02-14T18:35:37Z", "942851593383051334", "VALENTINES", "30,000 in-game cash"],
  ["a", "2022-03-22T06:14:13Z", "955710980074143785", "SPR1NGT1ME", "25,000 in-game cash"],
  ["a", "2022-11-18T17:17:21Z", "1043213337103699988", "450KL1KES", null],
  ["a", "2023-01-27T15:21:57Z", "1068551447077195848", "550KLik3s", null],
  ["c", "2023-07-21T17:12:17Z", "1131997089161822370", "750KLIKES", null],
  ["u", "2023-09-08T13:44:30Z", "1149701804439900241", "800kLikes", "cash reward"],
  ["u", "2023-09-22T13:24:00Z", "1154770074134138921", "900Mil", "cash reward"],
  ["u", "2023-11-03T16:29:01Z", "1170036927496454166", "850kLikes", "cash reward"],
  ["u", "2023-12-01T17:07:40Z", "1180193511212064850", "1BVISITS", "2021 Fairway Zoomer"],
  ["u", "2023-12-15T23:18:19Z", "1185360221091155968", "Winterfest2023", "1995 Pico Runabout"],
  ["u", "2024-03-08T17:08:19Z", "1215707687036387478", "900KLIKES", "exclusive license plate"],
  ["u", "2024-04-26T16:19:34Z", "1233452424031633520", "950klikes", "license plate"],
  ["u", "2024-06-21T16:28:38Z", "1253748427138011327", "1MILLIONLIKES", "confetti license plate"],
  ["c", "2024-07-12T16:05:47Z", "1261352823229251595", "CARCRUSHERS", null],
  ["u", "2024-08-30T17:04:02Z", "1279124486054215742", "50YEARS911TURBO", null],
  ["u", "2024-12-06T17:26:43Z", "1314644207369195632", "THANKYOU", "$50k in-game cash"],
  ["u", "2025-01-03T16:51:26Z", "1324782187932815430", "NEWYEAR2025", "$75k"],
  ["u", "2025-03-07T18:18:37Z", "1347634563261792267", "200KMEMBERS", "$50k Cash"],
  ["a", "2025-04-01T14:33:30Z", "1356637604874944603", "1MILCASH", null],
  ["u", "2025-05-02T17:21:41Z", "1367913953233076295", "CUSTOMIZATION2025", "10 Tuning Kits"],
  ["u", "2025-05-23T15:53:57Z", "1375502020739338272", "NASCAR100M", "200 Trophies"],
  ["u", "2025-08-08T17:20:09Z", "1403427581155479612", "2MLIKES", "2017 Nissan GT-R (Bolt)"],
  ["a", "2025-09-07T20:17:17Z", "1414343793616097390", "RDCNASCAR25", "Driving Empire NASCAR"],
  ["a", "2025-09-26T21:40:37Z", "1421250134309732532", "WHOOPS", "$75k"],
  ["u", "2025-10-10T17:00:03Z", "1426252955429896304", "VEGAS2025", null],
  ["u", "2025-10-31T17:01:42Z", "1433863517395619860", "SPOOKY", "80K CASH"],
  ["u", "2025-11-28T15:57:43Z", "1443994274734801068", "GOBBLEGOBBLE", "10 TUNING KITS"],
  ["u", "2025-12-12T18:00:31Z", "1449098611659903090", "CALL911", "$50,911"],
  ["u", "2025-12-19T18:43:12Z", "1451646066800984224", "HAPPYXMAS", "2025 Driving Empire Snowball Bike"],
  ["u", "2026-01-09T17:30:02Z", "1459237798812057763", "HAPPY2026", "2015 Renault Twizy"],
  ["u", "2026-03-06T15:52:55Z", "1479507077578625186", "MARCH2026", "2012 Chevrolet Camaro ZL1"],
  ["u", "2026-03-13T16:06:50Z", "1482047294411902996", "10KITS", "10 FREE TUNING KITS"],
  ["u", "2026-07-02T16:34:52Z", "1522279403642421411", "USA250", "ROCKET CAR"],
  ["u", "2026-08-14T17:00:38Z", "1537868567867949086", "RECORD", "75K CASH"],
  ["c", "2026-09-18T18:32:48Z", "1550575336725422211", "UWU", null],
  ["c", "2026-09-25T17:19:31Z", "1553093608586879017", "RAMBO", null],
  ["c", "2026-12-11T19:07:46Z", "1581024717110910987", "SPOILER", "SECRET DEV PLANE"],
];

const KANAL = {
  a: ["announcements", "706630209566146612"],
  u: ["updates", "763593853298671636"],
  c: ["changelog", "1060755561701965834"],
};
const BELUM_MATI = new Set(["SPOILER", "RAMBO", "200KMEMBERS"]);
const CEK = new Set(["200KMEMBERS"]);

export const RIWAYAT_DRIVING_EMPIRE = RIWAYAT.map(([kanal, waktu, id, code, reward]) => ({
  game: "driving-empire", platform: "roblox", server: `Driving Empire Community #${KANAL[kanal][0]}`, waktu, dariTeks: true,
  ...(BELUM_MATI.has(code) ? {} : { mati: true }),
  url: `https://discord.com/channels/706613146156138557/${KANAL[kanal][1]}/${id}`,
  teks: `Driving Empire\nCODE: ${code}${reward ? ` - ${reward}` : ""}`,
  kode: [{ code, ...(reward ? { reward } : {}), ...(CEK.has(code) ? { cek: true } : {}) }],
}));
