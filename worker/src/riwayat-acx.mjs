// Riwayat pengumuman kode Anime Crusaders X di Discord resminya, disalin pemilik situs 18 Des 2026
// (#announcements & #sub-anncs sejak Agustus 2025; jam lokal GMT+4 → UTC, ketelitian menit, tanpa
// tautan pesan). Gunanya tanggal rilis resmi untuk kode yang sumbernya tak bertanggal, dan
// konfirmasi Discord untuk kode yang masih aktif. Pengumuman yang tautannya ada (15 Des 2026 ke
// atas, Mei & April 2026) ditulis di pengumuman-manual.mjs, jangan didobel di sini.
// Banyak pengumuman update cuma menulis "New Codes: #No Access": kodenya ada di #update-logs, yang baru
// dilengkapi dari ekspor channel 20 Des 2026 ("u", dengan ID pesannya; 39 kode).
//
// "w" = update log di situs resmi 32x (wiki.32x.dev & crusaders.32x.dev, dibaca 18 Des 2026), yang
// menulis kode update 4.5–6.0. Log sebelum 4.5 halamannya kosong.
//
// [waktu UTC, "a" = #announcements | "s" = #sub-anncs | "u" = #update-logs | "w", baris yang memuat kodenya (verbatim), kode, ID pesan?]
const RIWAYAT = [
  ["2026-02-26T02:12:00Z", "w", "JOJOUPDATE — Level 5\nSTONEFREE — Level 5\nWEATHERREPORT — Level 5\nSTARPLATINUM — Level 10\nMADEINHEAVEN — Level 40", ["JOJOUPDATE","STONEFREE","WEATHERREPORT","STARPLATINUM","MADEINHEAVEN"]],
  ["2026-03-29T02:44:00Z", "w", "HUNTERMAYHEM | 50 RR + New currency | No level Req\nTRADINGISHERE | 50 RR + New currency | 5 level Req\nJUCIESTUPDATECODES | 50 RR + New currency | 10 level Req\nHUNTERCODEBRIBE | 70 RR + New currency + Gems | 15 level Req\nENCHANCEYOURNEN | 115 RR + New currency + Gems + Stat cubes and other goodies | 25 level Req", ["HUNTERMAYHEM","TRADINGISHERE","JUCIESTUPDATECODES","HUNTERCODEBRIBE","ENCHANCEYOURNEN"]],
  ["2026-04-19T01:23:00Z", "w", "DomainExpansion\nKingOfCurses\nSixEyes\nGojoXSukunaUnit\nRecklessGambler", ["DomainExpansion","KingOfCurses","SixEyes","GojoXSukunaUnit","RecklessGambler"]],
  ["2026-04-19T01:23:00Z", "w", "OopsAprilFools ( Code expires in exactly 12 hours! )", ["OopsAprilFools"]],
  ["2026-05-02T22:05:00Z", "w", "WARRIOR\nBERSERK\nECLIPSE\nTHEWAITISOVER\nUPDATE6.0\nSUMMERSOON", ["WARRIOR","BERSERK","ECLIPSE","THEWAITISOVER","UPDATE6.0","SUMMERSOON"]],
  ["2025-09-06T00:25:00Z", "a", "\"EARLYACCESS\"\n\"SORRYFORDELAY\"\n\"MONARCHEVENT\"", ["EARLYACCESS","SORRYFORDELAY","MONARCHEVENT"]],
  ["2025-09-07T17:56:00Z", "a", "\"RELEASE\"\n\"RELEASEDELAY\"\n\"THESYSTEM\"", ["RELEASE","RELEASEDELAY","THESYSTEM"]],
  ["2025-09-14T21:23:00Z", "a", "UPDATE0.5\nTHANKSFOR100KLIKES", ["UPDATE0.5","THANKSFOR100KLIKES"]],
  ["2025-09-18T20:10:00Z", "a", "Use code: CIDISBACK to get a headstart", ["CIDISBACK"]],
  ["2025-09-30T00:13:00Z", "a", "\"Update1\"\n\"Update1Delay\"\n\"LastBreath\"\n\"Destruction\"\n\"Echolocation\"\n\"Nightmare\"", ["Update1","Update1Delay","LastBreath","Destruction","Echolocation","Nightmare"]],
  ["2025-10-07T17:51:00Z", "a", "New Code: TournamentsAreHere!", ["TournamentsAreHere!"]],
  ["2025-10-13T20:40:00Z", "a", "\"Update1.5\"\n\"Update1.5Delay\"\n\"SpiritInvasion\"\n\"250KLikes\"", ["Update1.5","Update1.5Delay","SpiritInvasion","250KLikes"]],
  ["2025-10-13T21:20:00Z", "a", "Quick Shutdown: fixed the battlepass items issue: use code \"BattlepassItemsFix\" to get the items if you havent yet + Psychic Surge bundle was bugged so make a ticket with proof to get restored + moved current effects ui to the left and Claws cosmetic is fixed!", ["BattlepassItemsFix"]],
  ["2025-10-20T15:20:00Z", "a", "\"TrickOrTreat\"\n\"Halloween\"\n\"WeeklyUpdates\"\n\"PumpkinHeist\"", ["TrickOrTreat","Halloween","WeeklyUpdates","PumpkinHeist"]],
  ["2025-10-20T15:32:00Z", "a", "New Code \"HalloweenShutdown\"", ["HalloweenShutdown"]],
  ["2025-10-31T01:18:00Z", "a", "Lobby shutdown for some bug fixed/patches. New code \"BUGSPATCH\" -(Complete)", ["BUGSPATCH"]],
  ["2025-11-05T21:32:00Z", "s", "New Code: CSMSOON", ["CSMSOON"]],
  ["2025-11-18T05:01:00Z", "a", "Use Code: FateSoon", ["FateSoon"]],
  ["2025-11-20T14:27:00Z", "a", "Use code: HeadStart", ["HeadStart"]],
  ["2025-11-28T19:27:00Z", "a", "For now, use code BLACKFRIDAY for 15 RRS + PSYCHIC tokens!", ["BLACKFRIDAY"]],
  ["2025-11-28T20:01:00Z", "a", "New code: SpiritInvasionGrind ( Supposed to go with the blackfriday code because it gave the wrong amount's of psychic token's )", ["SpiritInvasionGrind"]],
  ["2025-12-05T21:05:00Z", "a", "Code: \"StockUpForUpd2.5\"", ["StockUpForUpd2.5"]],
  ["2025-12-10T10:20:00Z", "s", "New Code: '' BossRushRestock ''", ["BossRushRestock"]],
  ["2025-12-13T19:39:00Z", "s", "Use code: \"PRESENTHUNTWILLBETMRW\"", ["PRESENTHUNTWILLBETMRW"]],
  ["2025-12-14T22:13:00Z", "a", "\"UPDATETOMMORROW\" - RRS + GEMS\n\"ANOTHERCODE\" - RRS", ["UPDATETOMMORROW","ANOTHERCODE"]],
  ["2025-12-21T20:39:00Z", "a", "HUGEUPDTOMORROW\nSORRY4DELAYS", ["HUGEUPDTOMORROW","SORRY4DELAYS"]],
  ["2025-12-24T04:10:00Z", "a", "“FreeBundle” (Expires in about 24hrs)", ["FreeBundle"]],
  ["2025-12-24T14:36:00Z", "a", "Use code : FinalHalloweenRestock for a jump start", ["FinalHalloweenRestock"]],
  ["2025-12-25T06:22:00Z", "s", "Use Code: \"Christmas2025Code\" for 50 rrs and other goodies", ["Christmas2025Code"]],
  ["2025-12-25T14:17:00Z", "s", "Use code: \"MerryChristmas2025\" for 50 rrs and other goodies", ["MerryChristmas2025"]],
  ["2025-12-25T14:28:00Z", "a", "\"Thanksfor12kFromAlan\" 35 rrs ( Newest code )", ["Thanksfor12kFromAlan"]],
  ["2025-12-31T10:57:00Z", "a", "Don’t forget to use the code: 300KLIKESWOWTHANKU if you haven’t already!", ["300KLIKESWOWTHANKU"]],
  ["2026-01-19T21:22:00Z", "a", "Don’t forget to use the code: WEEKENDEVENTEARLY if you haven’t already!", ["WEEKENDEVENTEARLY"]],
  ["2026-01-20T08:41:00Z", "a", "Use code: \"BOSSRUSHBIWEEKLYRESTOCK\" for a headstart on the bossrush restock @Code Campers", ["BOSSRUSHBIWEEKLYRESTOCK"]],
  ["2026-01-29T23:38:00Z", "a", "While you wait, enjoy a little code \"DBZFRIDAY\"", ["DBZFRIDAY"]],
  ["2026-02-07T21:27:00Z", "a", "New code: \"UNICORNMANCOMING\"\nWhoops its \"UNICORNMANCOMING\" not UNICORNMAN", ["UNICORNMANCOMING"]],
  ["2026-02-09T14:33:00Z", "a", "Use code: THANKYOUFOR100MVISITS", ["THANKYOUFOR100MVISITS"]],
  ["2026-02-24T23:29:00Z", "a", "Use code: CrusadersUpdateTMRW", ["CrusadersUpdateTMRW"]],
  ["2026-04-03T12:00:00Z", "a", "Redeem code: LAZYMYHAZ for a custom april fools skin + 50 rrs", ["LAZYMYHAZ"]],
  ["2026-04-27T09:44:00Z", "a", "New code: BIG10", ["BIG10"]],
  ["2026-11-17T15:40:00Z", "s", "New Code: ThanksForStickingWithACX", ["ThanksForStickingWithACX"]],
  ["2026-11-17T18:59:00Z", "a", "Use Code: RobloxVNGBACK", ["RobloxVNGBACK"]],
  ["2026-11-19T13:53:00Z", "a", "Use Code: NEWACPEAKTHANKYOU", ["NEWACPEAKTHANKYOU"]],
  ["2026-11-20T12:05:00Z", "a", "Use code: THANKYOUFOR50K for lots of free rewards", ["THANKYOUFOR50K"]],
  ["2026-11-21T13:29:00Z", "s", "@here Thanks everyone for the insane support! Here is a code: 67", ["67"]],
  ["2026-11-22T21:39:00Z", "a", "ANNIVERSARYP2\nTOURNAMENTOFPOWER\nCLANHIDEOUT\nPIRATEKING", ["ANNIVERSARYP2","TOURNAMENTOFPOWER","CLANHIDEOUT","PIRATEKING"]],
  ["2026-11-23T01:28:00Z", "a", "Use code: WECAREFORYOUGUYS for lots of juicy rewards", ["WECAREFORYOUGUYS"]],
  ["2026-11-23T12:33:00Z", "a", "NEW CODE : 100KBABY", ["100KBABY"]],
  ["2026-11-26T17:23:00Z", "a", "Use code: HAPPYTHANKSGIVINGAC", ["HAPPYTHANKSGIVINGAC"]],
  ["2026-11-28T21:45:00Z", "a", "New code: GHOULUPDATESOON", ["GHOULUPDATESOON"]],
  ["2026-11-29T19:46:00Z", "a", "ETOSHINYSOON\nLETSGOGHOULS\nNEWUPDATETOKYO\nGHOULYEAR", ["ETOSHINYSOON","LETSGOGHOULS","NEWUPDATETOKYO","GHOULYEAR"]],
  ["2026-11-29T21:40:00Z", "a", "@Code Campers New Code: THANKSFORTHESUPPORT", ["THANKSFORTHESUPPORT"]],
  ["2026-11-30T12:34:00Z", "a", "Use Code: DSISCOMINGYO", ["DSISCOMINGYO"]],
  ["2026-12-04T10:02:00Z", "a", "Use Code: LETSGOWEEKEND", ["LETSGOWEEKEND"]],
  ["2026-12-07T03:06:00Z", "a", "New code: SlAYERUPDATESOON", ["SlAYERUPDATESOON"]],
  ["2026-12-07T22:18:00Z", "a", "SUNANDMOON\nHASHIRAS\nFIRSTLIGHT\nNIGHTFALL", ["SUNANDMOON","HASHIRAS","FIRSTLIGHT","NIGHTFALL"]],
  ["2025-09-07T19:19:58Z", "a", "new code:\" SORRYFORSHUTDOWN\"", ["SORRYFORSHUTDOWN"], "1414329370708807780"],
  ["2025-09-07T20:13:13Z", "a", "\"SORRYFORCHALLENGES\"", ["SORRYFORCHALLENGES"], "1414342770629410987"],
  ["2025-09-10T21:55:22Z", "u", "Use code: TYFORTHESUPPORT  for 5 rrs and 500 gems ( in new servers )", ["TYFORTHESUPPORT"], "1415455640276701184"],
  ["2025-10-30T23:46:09Z", "u", "\"HALLOWEENPART2\"\n\"HALLOWEENSPECIAL\" -  75 Rrs - Level 50 - Special Code\n\"PART2DELAY\" -  50 Rrs - Level 10 - Special Code", ["HALLOWEENPART2","HALLOWEENSPECIAL","PART2DELAY"], "1433602911836835891"],
  ["2025-11-15T18:19:24Z", "u", "\"DevilHeart\" - 25 Rrs - Level 10\n\"SorryForTheDelay\" -  50 Rrs - Level 50 - Special Code\n\"CHAINSAWSPECIAL\" -  50 Rrs - Level 50 - Special Code", ["DevilHeart","SorryForTheDelay","CHAINSAWSPECIAL"], "1439318889900151006"],
  ["2025-12-09T09:00:20Z", "u", "\"FATEISHERE\"\n\"ENUMAELISH\"\n\"GILGAMESHARRIVED\"\n\"GODDESSISHTAR\"\n\"CHRISTMASSOON\"\n\"GUILDS\"\n\"SORRYFORTHEWAIT\"", ["FATEISHERE","ENUMAELISH","GILGAMESHARRIVED","GODDESSISHTAR","CHRISTMASSOON","GUILDS","SORRYFORTHEWAIT"], "1447875503846457415"],
  ["2025-12-15T09:44:00Z", "u", "\"THEWORLDSOON\" - 25 Rrs - Level 10\n\"PRECHRISTMAS\" -  25 Rrs - Level 10\n\"SPECIALPRESENT\" -  75 Rrs - Level 15 - Special Code", ["THEWORLDSOON","PRECHRISTMAS","SPECIALPRESENT"], "1450060822658420748"],
  ["2025-12-23T23:27:56Z", "u", "\"ChristmasPart1Upd\" | Level 15\n\"UpdateDelay\" | Level 25\n\"PortalsUpdate\" | Level 15\n\"GingerBread\" | Level 1\n\"NewCrusaderUnit\" | Level 5", ["ChristmasPart1Upd","UpdateDelay","PortalsUpdate","GingerBread","NewCrusaderUnit"], "1453167274545385642"],
  ["2026-01-04T14:04:27Z", "u", "Use code: BOSSRUSHHEADSTART @Code Campers", ["BOSSRUSHHEADSTART"], "1457374121813086364"],
  ["2026-01-13T16:46:00Z", "u", "\"SOULSOCIETY\" | Level 40\n\"HEDOAFUNNY\" | Level 15\n\"INFERNOCOMMANDER\" | Level 10\n\"TWINGUNSLINGER\" | Level 5\n\"RISINGCHAINBLADE\" | Level 5\n\"TPNE\" | Level 5", ["SOULSOCIETY","HEDOAFUNNY","INFERNOCOMMANDER","TWINGUNSLINGER","RISINGCHAINBLADE","TPNE"], "1460676269099188628"],
  ["2026-01-21T22:02:22Z", "u", "\"BLEACHPART2\" | Level 5\n\"FALSEKARAKURA\" | Level 40\n\"ACCORDINGTOPLAN\" | Level 10\n\"AIZEN\" | Level 5\n\"FLOWERS\" | Level 5\n\"SIXTHDIVISION\" | Level 15", ["BLEACHPART2","FALSEKARAKURA","ACCORDINGTOPLAN","AIZEN","FLOWERS","SIXTHDIVISION"], "1463654986696097894"],
  ["2026-08-24T21:57:36Z", "u", "Use code: TY7KAL if its not fixed within 30 minutes please send a message in general that its not been fixed*", ["TY7KAL"], "1541567179843969084"],
  ["2026-12-01T04:30:03Z", "u", "Use code: COMPENSATIONSORRY", ["COMPENSATIONSORRY"], "1577179953122775104"],
];
// "Expires in about 24hrs", "Only available for 18 hours!", "expires in exactly 12 hours!" di pengumumannya.
const BERLAKU = { FreeBundle: "2025-12-25T04:10:00Z", LAZYMYHAZ: "2026-04-04T06:00:00Z", OopsAprilFools: "2026-04-19T13:23:00Z" };
const HADIAH = {
  LAZYMYHAZ: "custom april fools skin + 50 rrs", TYFORTHESUPPORT: "5 rrs and 500 gems", HALLOWEENSPECIAL: "75 Rrs", PART2DELAY: "50 Rrs", DevilHeart: "25 Rrs",
  SorryForTheDelay: "50 Rrs", CHAINSAWSPECIAL: "50 Rrs", THEWORLDSOON: "25 Rrs", PRECHRISTMAS: "25 Rrs", SPECIALPRESENT: "75 Rrs",
};
const ID_KANAL = { a: "1399381537983823992", u: "1399383585244582028" }, NAMA = { a: "announcements", s: "sub-anncs", u: "update-logs" };

export const RIWAYAT_ACX = [
  // 4 Okt 2026 (03:20 GMT+4): "we're gonna put the game under maintenance at Thursday, October 8 …
  // All bundles, active codes, and ongoing events will also expire then, so make sure to grab what
  // you want, redeem your codes". 7 Okt dimajukan. Game baru buka lagi 16 Nov (Update 10.0.0), jadi
  // SEMUA kode yang lebih tua mati, termasuk yang tak pernah diumumkan di sini (kode YouTuber dll.)
  // dan masih dicatat aktif oleh RoCodes/Den → matikanSumber.
  { waktu: "2026-10-07T10:55:00Z", kanal: "a", matikanSumber: true, kode: [], dariTeks: true,
    teks: "Hi actually we’ve decided to just close the game til update\n\nDeadline from tomorrow switched to today" },
  ...RIWAYAT.map(([waktu, kanal, teks, kode, id]) => ({
    waktu, kanal, teks, dariTeks: true, ...(id ? { url: `https://discord.com/channels/1216386578856022066/${ID_KANAL[kanal]}/${id}` } : {}),
    ...(BERLAKU[kode[0]] ? { berlaku: BERLAKU[kode[0]] } : {}),
    kode: kode.map((code) => ({ code, ...(HADIAH[code] ? { reward: HADIAH[code] } : {}) })),
  })),
].map(({ kanal, ...e }) => ({
  game: "anime-crusaders", platform: "roblox",
  server: kanal === "w" ? "32x Wiki (update log)" : `Anime Crusaders X #${NAMA[kanal]}`,
  url: kanal === "w" ? "https://wiki.32x.dev/game/anime-crusaders/updates" : null,
  ...e,
}));
