// Riwayat kode Wuthering Waves di Discord resminya (Wuthering Waves Official), ekspor lengkap dari pemilik situs 22 Des 2026:
// #server-updates sampai Januari 2026, lalu #game-updates. Jam UTC dari pesannya, masa berlaku dari stempel waktu Discord.
//
// Siaran pratinjau tiap versi (6–14 hari sebelum rilis) memberi tiga kode yang cuma hidup sekitar dua hari. Program karya
// penggemar (Solaris Starry Stage, Solaris Seaside Story) memberi dua kode lagi. Hadiahnya dibaca dari gambar resmi di pesan yang sama
// (ikon dan jumlahnya), nama itemnya seperti di wiki gamenya. Pengumuman 1.3 dan 2.0 cuma menulis "100 astrites each"; item lain di kode 2.0 dari wiki.
// Di wiki, hadiah 1STANNIVERSARY dan EVERFLOWING tertukar; di sini menurut gambar resminya.
// Wiki itu berhenti memperbarui daftar kodenya sejak 12 Des 2026, jadi kode baru datang dari Discord.
//
// [waktu UTC, ID channel, ID pesan, berlaku sampai (detik Unix), [[kode, hadiah], …]]
const S = "966212301747261452", G = "1464629301503594628", A = "Astrite ×100";
/** Tiga paket hadiah yang dipakai bergiliran sejak versi 2.1. */
const tiga = (a, b, c, [x, y, z]) => [[a, `${A} · ${x}`], [b, `${A} · ${y}`], [c, `${A} · ${z}`]];
const P1 = ["Advanced Resonance Potion ×3 · Medium Revival Inhaler ×2", "Advanced Energy Core ×3 · Medium Nutrient Block ×2", "Advanced Enclosure Tank ×3 · Shell Credit ×20000"];
const P2 = ["Premium Resonance Potion ×4 · Advanced Energy Core ×5", "Forgery Premium Supply ×2 · Shell Credit ×40000", "Premium Tuner ×20 · Advanced Sealed Tube ×5"];
const P3 = ["Premium Resonance Potion ×3 · Advanced Revival Inhaler ×2", "Premium Enclosure Tank ×2 · Shell Credit ×40000", "Premium Tuner ×20 · Advanced Sealed Tube ×5"];
const RIWAYAT = [
  ["2024-09-20T11:36:40Z", S, "1286652244942389310", 1727020740, [["SHOREKEEPER", A], ["BLACKSHORES", A], ["FORYOU", A]]],
  ["2024-12-21T12:02:58Z", S, "1319998547118002217", 1734969540, tiga("GETREADY", "OFFWEGO", "JOINCARNEVALE", P2)],
  ["2025-01-18T08:12:13Z", S, "1330087338939777105", 1739375940, [["STARRYSTAGE", "Astrite ×80 · Advanced Resonance Potion ×5 · Advanced Enclosure Tank ×5"], ["ALLEYESONUS", "Astrite ×80 · Advanced Energy Core ×5 · Shell Credit ×50000"]]],
  ["2025-02-07T12:02:36Z", S, "1337393073335828500", 1739116740, tiga("TREASUREHUNT", "VAULTOPS", "SETSAIL", P1)],
  ["2025-03-21T12:05:20Z", S, "1352614054375460925", 1742745600, tiga("IMPERATOR", "LEVIATHAN", "WHOAMI", P1)],
  ["2025-04-19T13:36:50Z", S, "1363146329169330296", 1745251140, tiga("1STANNIVERSARY", "EVERFLOWING", "WITHYOU", P2)],
  ["2025-05-30T11:55:31Z", S, "1377978734404960299", 1748797140, tiga("SHADOWOFGLORY", "FLAMESOFHEART", "AGONISON", [P2[0], P2[1], "Weekly Challenge Supply Pack ×1 · Advanced Sealed Tube ×2"])],
  ["2025-06-21T04:18:01Z", S, "1385836132930949154", 1750697940, [["SOLARISSEASIDESTORY", "Astrite ×90"], ["SUMMERSHALLNOTFADE", "Astrite ×90"]]],
  ["2025-07-18T11:59:03Z", S, "1395736628076613632", 1753027140, tiga("ILLUSIONHAUNTS", "DREAMSPERSIST", "THISISFINALE", P1)],
  ["2025-08-16T12:08:26Z", S, "1406248235546316850", 1755532740, tiga("BURNINGSUN", "MOONLIGHT", "FACETHEFATE", P2)],
  ["2025-09-26T12:31:13Z", S, "1421111873813614673", 1759075140, tiga("NOMATTERTHECOST", "RISKEVERYTHING", "FIGHTFORHOPE", P1)],
  ["2025-11-14T12:18:37Z", S, "1438865708699091005", 1763265540, tiga("ENDLESSSUMMER", "CRUMBLEDCITY", "SLICEDSPACE", P1)],
  ["2025-12-12T12:44:52Z", S, "1449019173601673296", 1765727940, tiga("BACKTOSCHOOL", "HITTHEROAD", "STARCHASER", P2)],
  ["2026-01-23T12:38:19Z", S, "1464237817545625630", 1769356740, tiga("PAPERPLANE", "WARMSUNLIGHT", "JOURNEYWELL", [P2[0], "Premium Enclosure Tank ×4 · Shell Credit ×40000", "Forgery Premium Supply ×2 · Advanced Sealed Tube ×2"])],
  ["2026-03-13T14:46:44Z", G, "1482027140277993635", 1773547140, tiga("DARKSIDE", "RABBITHOLE", "RUNEREADER", P1)],
  ["2026-04-17T15:09:48Z", G, "1494716520335671488", 1776614340, tiga("FACEALEPH1", "2NDANNIVERSARY", "EVERSHINE", P2)],
  ["2026-05-29T12:24:19Z", G, "1509895162221035612", 1780243140, tiga("STRANGEVISITORS", "BEYONDTHEDOOR", "SAYCHEESE", P1)],
  ["2026-06-26T12:50:24Z", G, "1520048586056798289", 1782662340, tiga("MECHANISMCITY", "INTOTHEFOG", "REUNION", [P2[0], "Forgery Premium Supply ×2 · Shell Credit ×20000", P2[2]])],
  ["2026-08-07T12:05:24Z", G, "1535257555683639396", 1786291140, tiga("HEARTOFSWORD", "ETERNALFLAME", "THEANSWER", P1)],
  ["2026-09-19T12:29:44Z", G, "1550846356099170475", 1790006340, tiga("FALLINGSANCTUM", "FINDSENTINEL", "WAKINGMOON", P3)],
  ["2026-10-11T05:55:48Z", G, "1558719752677888130", 1791907140, [["STARRYSTAGE2", "Astrite ×80"], ["KEEPONSHINING", "Astrite ×80"]]],
  ["2026-11-06T17:12:15Z", G, "1568312071005937735", 1794153540, tiga("TRAINOFSOULS", "BLOOMINGFLOWERS", "SCHOOLLIFE", P3)],
  ["2026-12-11T13:10:45Z", G, "1580934871356936262", 1797174000, tiga("NEWFEDERATION", "CHAPTEROFTHEYEAR", "MECHREADY", P3)],
];

export const RIWAYAT_WUWA = RIWAYAT.map(([waktu, kanal, id, sampai, kode]) => ({
  game: "wuwa", platform: "mobile", server: `Wuthering Waves Official #${kanal === S ? "server-updates" : "game-updates"}`,
  url: `https://discord.com/channels/963760374543450182/${kanal}/${id}`,
  waktu, dariTeks: true, berlaku: new Date(sampai * 1000).toISOString().replace(".000", ""),
  teks: kode.map(([code]) => `Redeem Code: ${code}`).join("\n"),
  kode: kode.map(([code, reward]) => ({ code, reward })),
}));
