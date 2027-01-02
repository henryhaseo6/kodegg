// Riwayat kode Fisch (Fisching) dari tiga channel Discord resminya: #updates, #announcements, dan #sub-announcements, ekspor pemilik
// situs 24 Des 2026 (Oktober 2024 sampai 24 Des 2026), ditambah Happy2027 dari feed (31 Des 2026). Hadiah verbatim; null = pengumumannya tidak menyebut hadiah (hampir selalu
// begitu di Fisch: rinciannya datang dari situs pembanding lewat bot).
//
// Developernya tak pernah menulis kapan kodenya habis. Tujuh kode terbaru dibiarkan tanpa tanda mati di RIWAYAT; yang sudah habis
// dimatikan VONIS_WIKI di bawah, dengan jam habis dari wiki resminya. Chess tercantum aktif di wiki itu (Expires: Never); yang
// masih aktif tapi sudah punya jam habis ada di HABIS_WIKI.
// TurkeyTime dan yang lebih lama kedaluwarsa di Den dan Beebom. TemporarySubmarine diganti quest Dr. Glimmerfin (19 Okt 2026).
//
// Tidak masuk karena tidak pernah ditulis di channel ini: CARBON, scarlet, SaintNick, dan kode rod Miku's Melody. Untuk yang terakhir
// developer cuma menulis bahwa kodenya diumumkan di dalam game (24 Des 2026).
//
// [channel, waktu UTC, ID pesan, kode, hadiah verbatim]
const RIWAYAT = [
  ["u", "2024-10-19T17:44:42Z", "1297254112668418149", "FischFright2024", null],
  ["a", "2024-10-20T22:12:19Z", "1297683847449940009", "ThanksFor10Mil", null],
  ["a", "2024-11-05T01:59:54Z", "1303176939971805228", "SorryForDowntime", null],
  ["u", "2024-11-09T12:58:14Z", "1304792168371589201", "100M", null],
  ["u", "2024-11-16T13:29:39Z", "1307336790100934718", "TheDepths", null],
  ["u", "2024-11-23T13:03:43Z", "1309866978764259378", "Prehistoric", null],
  ["u", "2024-11-30T12:55:18Z", "1312401572143042622", "AncientIsle", null],
  ["u", "2024-12-07T13:12:48Z", "1314942693142560877", "Advent", null],
  ["a", "2024-12-14T13:07:04Z", "1317477966954893313", "ThankYouFollowers2", null],
  ["a", "2024-12-17T17:48:27Z", "1318635939865821236", "ThankYouFollowers3", null],
  ["u", "2024-12-25T01:45:29Z", "1321292704444977194", "FISCHMASDAY", null],
  ["u", "2024-12-25T01:48:33Z", "1321293477136433223", "1BVisits", null],
  ["u", "2024-12-28T13:08:02Z", "1322551638698889246", "NewYear", null],
  ["u", "2025-01-02T20:02:33Z", "1324467894863659018", "GOODBYEFISCHMAS", null],
  ["u", "2025-01-12T02:46:08Z", "1327830950981275729", "GOLDENTIDE", null],
  ["u", "2025-01-18T15:03:53Z", "1330190937414041601", "ATLANTEANSTORM", "2 Hangman's Hook baits & C$1000"],
  ["u", "2025-01-18T22:03:22Z", "1330296503679451258", "SORRYGUYS", "2 Kraken Tentacle baits & C$1000"],
  ["u", "2025-02-01T13:01:09Z", "1335233481441284107", "THEKRAKEN", "Sunken Ship bobber and C$2500"],
  ["u", "2025-03-14T20:50:34Z", "1350209518566379644", "SorryReward", "5 Golden Tentacles, C$1500"],
  ["u", "2025-06-28T12:00:48Z", "1388489308813529210", "ChangesComing", null],
  ["u", "2025-07-05T12:01:11Z", "1391026122644262933", "4THOFJULY", "Patriot Rod, a unique title, Shiny & Sparkling totems"],
  ["s", "2025-07-06T21:17:33Z", "1391528523620941845", "Brother", "Brother's Rod"],
  ["u", "2025-07-12T12:01:35Z", "1393562939209814058", "FRIENDXP", "A unique Title, Various Totems, Various Eggs, Various Bobbers, Various Rod Skins"],
  ["u", "2025-07-19T12:06:12Z", "1396100814069567518", "DAILYSHOP", null],
  ["u", "2025-07-19T12:06:12Z", "1396100814069567518", "DARKHEART", "Darkheart skin"],
  ["u", "2025-07-27T17:01:13Z", "1399074162349314333", "SORRY", "new skins for the newly released rods"],
  ["u", "2025-07-27T17:01:13Z", "1399074162349314333", "ROSES", "2 titles and a unique bobber"],
  ["u", "2025-08-02T12:00:25Z", "1401172791059021915", "PERSONALAQUARIUMS", "a new boat"],
  ["u", "2025-08-09T12:01:59Z", "1403709897215967334", "SECONDARYENCHANT", "a Starfall Totem & a new boat"],
  ["u", "2025-08-09T12:02:42Z", "1403710078531670026", "OGNOLIFE", null],
  ["u", "2025-08-16T16:01:38Z", "1406306925263454379", "FISCHFEST", null],
  ["u", "2025-08-23T16:03:17Z", "1408844053503807578", "METEOR", "skins"],
  ["u", "2025-08-30T15:59:40Z", "1411379860106121377", "SUPPORTERDESTINY", "a destiny rod skin"],
  ["u", "2025-09-01T05:20:49Z", "1411943861848248382", "TemporarySubmarine", "parts for the Submarine"],
  ["u", "2025-09-06T15:55:40Z", "1413915566829207593", "SNOWBURROW", "very silly skins"],
  ["u", "2025-09-14T04:51:55Z", "1416647629890392074", "ThankYou", "a silly boat and one of the new hunt totems"],
  ["u", "2025-09-20T20:38:58Z", "1419060290326237195", "CAVERN", null],
  ["u", "2025-09-27T16:07:20Z", "1421528650460827879", "LOSTJUNGLESOON", null],
  ["u", "2025-10-04T16:05:55Z", "1424065008689610763", "LOSTJUNGLE", null],
  ["u", "2025-10-05T19:08:33Z", "1424473355737632810", "FischAnniversary", null],
  ["u", "2025-10-11T15:56:26Z", "1426599333595189329", "FISCHFRIGHTSOON", null],
  ["u", "2025-10-18T16:45:55Z", "1429148503711547472", "FISCHFRIGHT2025", null],
  ["u", "2025-10-25T16:01:25Z", "1431674021497278589", "FischFrightPart2", null],
  ["u", "2025-11-01T15:59:31Z", "1434210258603216937", "BigUpdateSoon", null],
  ["u", "2025-11-08T17:03:37Z", "1436763102245945496", "CultistLair", null],
  ["u", "2025-11-15T17:15:01Z", "1439302685722411121", "MerlinMystery", null],
  ["u", "2025-11-22T17:03:47Z", "1441836574420504617", "ThanksgivingSoon", null],
  ["u", "2025-11-27T15:47:31Z", "1443629321699721276", "Fischgiving", "Roasted Turkey boat and 10 Unsellable Bountiful Bait Crates"],
  ["u", "2025-11-29T17:00:52Z", "1444372554402758698", "FischmasSoon", null],
  ["u", "2025-12-06T17:00:41Z", "1446909223089995860", "ALIENS", null],
  ["u", "2025-12-13T17:17:43Z", "1449450225193451762", "MerryFischmas2", null],
  ["u", "2025-12-20T17:26:12Z", "1451989075748982987", "BorealPines", null],
  ["u", "2025-12-27T17:08:25Z", "1454521317452677315", "Astraeus", null],
  ["u", "2025-12-31T18:46:20Z", "1455995510988214313", "NewYears", "some fireworks"],
  ["u", "2026-01-03T17:57:30Z", "1457070381599953091", "TradeRevampSoon", "a skin + a Colossal Dragon Hunt Totem"],
  ["u", "2026-01-10T18:06:40Z", "1459609404373729341", "TradePlazaRevamp", "a skin + a random hunt totems"],
  ["u", "2026-01-17T17:37:33Z", "1462138795095888199", "Tidefall", "a skin + a random hunt totems"],
  ["u", "2026-01-24T17:07:12Z", "1464667868892500183", "Brinestorm", "a skin + a dripstone totem + a new halo"],
  ["u", "2026-01-31T17:11:05Z", "1467205564315467990", "ValentinesSoon", "3 skins + a dripstone totem"],
  ["u", "2026-02-07T17:00:55Z", "1469739719939064014", "Valentides", "an Onirifalx skin and some Chocolates"],
  ["u", "2026-02-14T17:02:04Z", "1472276722572595448", "ValentinesDay", "a Cupid's Bow skin and some chocolate currency"],
  ["s", "2026-02-16T18:37:33Z", "1473025529425953010", "LunarNewYear", "a Dave Rod Skin"],
  ["u", "2026-02-21T17:03:13Z", "1474813728397463734", "ValentinesOver", null],
  ["u", "2026-02-21T20:26:28Z", "1474864877716635769", "JOUNCE", null],
  ["u", "2026-02-28T17:01:10Z", "1477349926554959944", "JungleExpansionSOON", "a Seraphic Rod skin, x5 Thorn Cluster bait, and a random totem"],
  ["u", "2026-02-28T17:03:32Z", "1477350522876067993", "BIGGLE", null],
  ["u", "2026-03-07T17:00:53Z", "1479886571191795806", "JungleExpansion", null],
  ["u", "2026-03-14T16:00:32Z", "1482408099192111376", "StPatricks", "2 rods, skins, and more"],
  ["u", "2026-03-21T16:00:20Z", "1484944763475071048", "NewIslandSoon", null],
  ["u", "2026-03-28T16:20:27Z", "1487486539780063426", "EverturnForest", "skin is for the Splitbranch Twig"],
  ["u", "2026-04-04T16:01:21Z", "1490018447898316970", "Easter2026", null],
  ["u", "2026-04-11T16:05:46Z", "1492556276427657349", "WrathOfOlympus", null],
  ["u", "2026-04-18T16:08:36Z", "1495093701985439997", "MermaidCove", null],
  ["u", "2026-04-25T16:02:53Z", "1497628980600377355", "Companions", null],
  ["u", "2026-05-02T16:03:02Z", "1500165731885646016", "VenueTakeover", null],
  ["u", "2026-05-09T16:02:00Z", "1502702189125308457", "Sovereign", null],
  ["u", "2026-05-16T16:00:06Z", "1505238425157238845", "HumpbackAndMegamouth", null],
  ["u", "2026-05-23T16:03:46Z", "1507776062422122687", "Shady", null],
  ["u", "2026-05-25T02:11:41Z", "1508291436984930324", "ShadySorry", null],
  ["u", "2026-05-30T16:00:29Z", "1510311952813916361", "LivyatanAndCompanions", null],
  ["u", "2026-06-06T16:02:05Z", "1512849069389779174", "Crews", null],
  ["u", "2026-06-13T16:12:53Z", "1515388502424944701", "AquariumCustomization", null],
  ["u", "2026-06-20T16:02:16Z", "1517922544567713823", "Fischfest2026", null],
  ["u", "2026-06-27T16:01:02Z", "1520458950707904512", "KingCrabstle", null],
  ["u", "2026-07-04T16:00:53Z", "1522995626193850529", "DrylandsIsFire", null],
  ["u", "2026-07-04T16:00:53Z", "1522995626193850529", "HAPPY4TH", null],
  ["u", "2026-07-11T16:02:08Z", "1525532658275323965", "OllieAndFinWhale", null],
  ["u", "2026-07-18T16:00:27Z", "1528068947302154462", "RoamingFishAndWaterPark", null],
  ["u", "2026-07-25T16:02:27Z", "1530606168471502929", "HarpoonGunsNextWeek", null],
  ["u", "2026-07-26T07:25:59Z", "1530838581386416269", "SorryForShopShenanigans", null],
  ["u", "2026-08-01T16:02:51Z", "1533142983095091260", "HarpoonGunsAreAwesome", null],
  ["u", "2026-08-08T16:32:50Z", "1535687242033528963", "TheDeepIsVeryDeep", null],
  ["u", "2026-08-15T16:01:23Z", "1538216042143416412", "CollectMyPufferfish", null],
  ["u", "2026-08-22T16:01:27Z", "1540752775988645918", "ShootingStars", null],
  ["u", "2026-08-29T16:02:45Z", "1543289816718770277", "SkycrestNextWeek", null],
  ["u", "2026-09-05T17:25:10Z", "1545847275408851075", "SkycrestIsInTheSky", null],
  ["u", "2026-09-12T16:09:29Z", "1548364941214613505", "LittleBudlingUpdate", null],
  ["u", "2026-09-19T16:21:23Z", "1550904652130820127", "MarianaIsGoingCrazy", null],
  ["u", "2026-09-26T16:00:54Z", "1553436212033749143", "VroomVroom", null],
  ["u", "2026-10-03T16:05:16Z", "1555974024679653468", "Happy2ndYear", null],
  ["u", "2026-10-03T18:06:18Z", "1556004487393443852", "omoji", "Zombi Kitty bobber and omojipearcat lantern"],
  ["u", "2026-10-03T18:06:18Z", "1556004487393443852", "spookyomoji", "kittyyy bobber and omojiskelecat lantern"],
  ["u", "2026-10-10T16:01:58Z", "1558509910608715827", "SaveNate", null],
  ["u", "2026-10-17T16:04:03Z", "1561047149951721635", "FischFright2026", null],
  ["u", "2026-10-24T16:01:37Z", "1563583252789469185", "ChapelTroubles", null],
  ["u", "2026-10-31T16:01:02Z", "1566119821828030545", "TheVenueEncore", null],
  ["u", "2026-11-07T16:59:58Z", "1568671369070248111", "FischFrightFinale", null],
  ["a", "2026-11-07T17:01:20Z", "1568671709861511199", "ThanksFor2MillionMembers", null],
  ["u", "2026-11-14T17:03:56Z", "1571209081450930338", "CompanionHatTime", "a Companion Hat 'n more"],
  ["u", "2026-11-21T17:01:48Z", "1573745258729054410", "TurkeySoon", null],
  ["u", "2026-11-24T17:03:13Z", "1574832778749419661", "TurkeyTime", null],
  ["u", "2026-11-28T17:01:20Z", "1576281856356388875", "AdventSoon", null],
  ["u", "2026-12-05T17:00:32Z", "1578818369233092819", "NorthstarCrashed", null],
  ["u", "2026-12-12T16:59:58Z", "1581354942004985947", "MerryFischmas3", null],
  ["u", "2026-12-19T17:02:13Z", "1583892224792465700", "ImFreezing", null],
  ["s", "2026-12-19T22:10:34Z", "1583969823233409096", "Chess", "the chess table"],
  ["u", "2026-12-24T17:01:22Z", "1585703948164005921", "MerryChristmas", null],
  ["u", "2026-12-31T17:00:32Z", "1588240455642914929", "Happy2027", null],
];

const KANAL = {
  u: ["updates", "1254504632114352239"],
  a: ["announcements", "1254504608676581376"],
  s: ["sub-announcements", "1292973659341983848"],
};
const BELUM_MATI = new Set(["Happy2027", "MerryChristmas", "Chess", "MerryFischmas3", "ImFreezing", "NorthstarCrashed", "AdventSoon"]);

// Daftar kode di wiki resmi Fisch (fischipedia.org/wiki/Codes), dibaca 2 Jan 2027: satu-satunya sumber resmi yang menulis jam habisnya.
const WIKI = "https://fischipedia.org/wiki/Codes", WIKI_DIBACA = "2027-01-02T04:30:00Z";
const MASIH_AKTIF = new Set(["Chess"]);
// Masih aktif waktu wikinya dibaca; pindah ke arsip sendiri begitu jamnya lewat. Developernya menulis perayaannya berakhir 9 Januari.
// Hadiahnya seperti yang sudah tampil di kartunya (RoCodes, Beebom, Techwiser), supaya tak hilang waktu kodenya masuk arsip: pengumumannya tak menyebutnya.
const HABIS_WIKI = {
  MerryFischmas3: { endsAt: "2027-01-09T17:00:00Z", reward: "250 peppermints, 15 Northstar bait, 25 gingerbread grub, 25 mistletoe clusters, 25 candy cane clusters, and a title (requires level 25+)" },
  Happy2027: { endsAt: "2027-01-09T17:00:00Z", reward: "2027 Coins, 27x 2027 Fireworks, 27x Firecracker, 2027 Title, and 500x Peppermints" },
};

export const RIWAYAT_FISCH = RIWAYAT.map(([kanal, waktu, id, code, reward]) => ({
  game: "fisch", platform: "roblox", server: `Fisch #${KANAL[kanal][0]}`, waktu, dariTeks: true,
  ...(BELUM_MATI.has(code) ? {} : { mati: true }),
  ...(MASIH_AKTIF.has(code) ? { masihAktif: WIKI_DIBACA } : {}),
  url: `https://discord.com/channels/1254502244926361620/${KANAL[kanal][1]}/${id}`,
  teks: `Fisch\nCODE: ${code}${reward ? ` - ${reward}` : ""}`,
  kode: [{ code, ...(reward ? { reward } : {}), ...HABIS_WIKI[code] }],
}));

// Kode yang ditulis habis di wiki itu, tapi masih tercatat aktif di RoCodes, di Den, atau di feed kita. Hadiahnya dari tabel yang sama.
// Kode dari Discord bertanggal saat wikinya dibaca, bukan tanggal kodenya: salinan pengumumannya masuk feed lagi pada 28 Des 2026, sesudah
// kodenya habis, dan pengumuman yang lebih baru menghidupkan kode (kodeDiscord). Tiga kode yang tak pernah ditulis di Discord bertanggal
// saat kita pertama melihatnya di Roblox Den.
// [kode, habis UTC, hadiah, pertama terlihat]
export const VONIS_WIKI_FISCH = [
  ["AdventSoon", "2026-12-01T17:00:00Z", "50 Mini Pinecones, 50 Pumpkin Pie Bits, 50 Stuffing Pieces, and the Jolly Elf Companion Hat"],
  ["NorthstarCrashed", "2026-12-07T17:00:00Z", "Snowflake Bobber, 15 Candy Cane Cluster, 15 Gingerbread Grub, 15 Mistletoe Cluster, and 10 Northstar Bait"],
  ["ImFreezing", "2026-12-21T17:00:00Z", "250 Peppermints and 30 minutes of Lucky+ IV"],
  ["MerryChristmas", "2026-12-27T17:00:00Z", "500 Peppermints, Santa skin for the Him companion, a Title, Lucky+ IV and Insight IV for 1 hour, 30 Candy Cane Cluster, 30 Gingerbread Grub, 30 Mistletoe Cluster, and 15 Northstar Bait"],
  ["SuperSecretMikuCode249", "2026-12-25T17:00:00Z", "Miku's Melody, 30 Candy Cane Cluster, 30 Gingerbread Grub, 30 Mistletoe Cluster, and 15 Northstar Bait", "2026-12-24T20:01:45Z"],
  ["ImSoGreen", "2026-12-31T17:00:00Z", "Spectral Nevermoor skin", "2026-12-25T20:02:06Z"],
  ["ImSoRed", "2026-12-31T17:00:00Z", "Fire Nevermoor skin", "2026-12-25T20:02:06Z"],
].map(([code, endsAt, reward, waktu = WIKI_DIBACA]) => ({
  game: "fisch", platform: "roblox", server: "Fisch Wiki resmi (fischipedia.org)", waktu, dariTeks: true, mati: true, url: WIKI,
  teks: `Inactive Codes: ${code}`, kode: [{ code, reward, endsAt }],
}));
