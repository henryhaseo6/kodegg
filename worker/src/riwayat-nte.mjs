// Riwayat kode Neverness to Everness di Discord resminya (NTE Global Official #gift-code), ekspor lengkap channel itu
// dari pemilik situs 21 Des 2026: 19 pesan, 30 Apr – 9 Des 2026, ditambah pesan 24 Des lewat Forward (hadiahnya ditulis sebagai emoji item). Jam UTC dari pesannya, masa berlaku dari stempel
// waktu Discord ("Available until <t:…>").
//
// Siaran pratinjau tiap versi memberi tiga kode yang cuma hidup 2–5 hari, dan situs lain sering membiarkannya aktif:
// CRAZYPUKALAND, RVRomance, dan FINALE1223 habis 13 Des 2026, tapi 21 Des masih tercatat aktif di dua situs.
//
// NTENIGHT1021 berkuota tanpa angka ("limited. Claim it before the stock runs out!"). Yang null = tanpa tanggal.
// Nama item ditulis seperti di gambar resmi pratinjau versi 1.6 (di teks channel: "RisingHunterGuide", "LightDye").
//
// [waktu UTC, ID pesan, berlaku sampai, [[kode, hadiah], …]]
const RIWAYAT = [
  ["2026-04-30T10:10:54Z", "1499352340375801977", null, [["NTEvtuber200", "Beetle Coin ×10000 · Fons ×10000"]]],
  ["2026-05-09T08:52:26Z", "1502594083833647175", null, [["NTENENE", "Fons ×10000 · Clicky Fries ×10 · DynamiK ×10"]]],
  ["2026-05-09T09:39:41Z", "1502605974937010326", null, [["NTEFUNGAME", "Fons ×10000"], ["NTEWINFONS", "Fons ×20000"], ["NTEFREE", "Fons ×30000"]]],
  ["2026-06-03T08:49:15Z", "1511652980800225281", "2026-06-23T15:59:00Z", [["LACRIMOSA0603", "Annulith ×30 · Fons ×20000"]]],
  ["2026-06-27T12:25:48Z", "1520404784220344463", "2026-06-29T15:59:00Z", [["SHINKU0708", "Annulith ×100 · Light Dye ×5 · Rising Hunter Guide ×5 · Beetle Coin ×4000"], ["999NIGHTS", "Annulith ×100 · Colorless Dye ×5 · Senior Hunter Guide ×5 · Beetle Coin ×6000"], ["IROI0729", "Annulith ×100 · Colorless Dye ×2 · Elite Hunter Guide ×2 · Beetle Coin ×12000"]]],
  ["2026-07-08T04:09:53Z", "1524266248408399882", "2026-08-18T15:59:00Z", [["WELCOMETONTE", "Exclusive Avatar Frame"]]],
  ["2026-07-08T10:36:05Z", "1524363441408708619", "2026-07-28T15:59:00Z", [["DRAGONGIRL", "Annulith ×30 · Fons ×20000"]]],
  ["2026-07-16T11:31:32Z", "1527276496794947604", null, [["NTEKokushi", "Fons ×30000 · Beetle Coin ×30000"], ["NTEMusou", "Fons ×10000 · Beetle Coin ×10000"]]],
  ["2026-07-30T04:01:56Z", "1532236783536832552", null, [["COMEBACK", "Fabricated Dice ×1"]]],
  ["2026-08-08T12:37:47Z", "1535628090871644171", "2026-08-10T15:59:00Z", [["FOGDENGAME", "Annulith ×100 · Light Dye ×5 · Rising Hunter Guide ×5 · Beetle Coin ×4000"], ["EYEOFDELUSION", "Annulith ×100 · Colorless Dye ×5 · Senior Hunter Guide ×5 · Beetle Coin ×6000"], ["SUMMERTIME", "Annulith ×100 · Colorless Dye ×2 · Elite Hunter Guide ×2 · Beetle Coin ×12000"]]],
  ["2026-08-08T12:59:22Z", "1535633524235968614", null, [["ZANKOU0819", "Annulith ×30 · Fons ×50000 · Beetle Coin ×30000"]]],
  ["2026-09-16T12:24:09Z", "1549757787016396953", "2026-09-20T15:59:00Z", [["WITCHHOUSE", "Annulith ×100 · Light Dye ×5 · Rising Hunter Guide ×5 · Beetle Coin ×4000"], ["THEWHOOTS", "Annulith ×100 · Colorless Dye ×5 · Senior Hunter Guide ×5 · Beetle Coin ×6000"], ["PUKALANDGOGO", "Annulith ×100 · Colorless Dye ×2 · Elite Hunter Guide ×2 · Beetle Coin ×12000"]]],
  ["2026-09-29T10:10:25Z", "1554435172278214729", "2026-10-20T16:00:00Z", [["BLACKBIRDINNTE", "Heterogeneous Unit ×20 · Beetle Coin ×30000 · Fons ×10000"]]],
  ["2026-09-30T05:53:16Z", "1554732847221178399", "2026-10-20T21:59:00Z", [["WONDERLOGGIFT", "Annulith ×30 · Senior Hunter Guide ×3 · Fons ×20000"]]],
  ["2026-09-30T07:03:11Z", "1554750442049642587", null, [["BLACKBIRDHERE", "Exclusive Avatar Frame ×1"]]],
  ["2026-10-21T12:37:07Z", "1562444623794675778", "2026-11-11T15:59:00Z", [["NTENIGHT1021", "Annulith ×60 · Cinema Ticket ×2"]]],
  ["2026-10-28T12:16:47Z", "1564976225087127575", "2026-11-01T15:59:00Z", [["INVALIDNUMBER", "Annulith ×100 · Light Dye ×5 · Rising Hunter Guide ×5 · Beetle Coin ×4000"], ["HIOLDFRIEND", "Annulith ×100 · Colorless Dye ×5 · Senior Hunter Guide ×5 · Beetle Coin ×6000"], ["EXENORESPONSE", "Annulith ×100 · Colorless Dye ×2 · Elite Hunter Guide ×2 · Beetle Coin ×12000"]]],
  ["2026-11-11T12:47:27Z", "1570057372993593425", "2026-11-30T15:59:00Z", [["CALLELYMS", "Annulith ×30 · Senior Hunter Guide ×3 · Fons ×20000"]]],
  ["2026-12-09T12:28:12Z", "1580199388461142027", "2026-12-13T15:59:00Z", [["CRAZYPUKALAND", "Annulith ×100 · Light Dye ×5 · Rising Hunter Guide ×5 · Beetle Coin ×4000"], ["RVRomance", "Annulith ×100 · Colorless Dye ×5 · Senior Hunter Guide ×5 · Beetle Coin ×6000"], ["FINALE1223", "Annulith ×100 · Colorless Dye ×2 · Elite Hunter Guide ×2 · Beetle Coin ×12000"]]],
  ["2026-12-24T10:10:50Z", "1585600632931356833", "2027-01-31T15:59:00Z", [["WINTERGIFTNTE", "Annulith ×30 · Senior Hunter Guide ×3 · Fons ×50000"]]],
];

export const RIWAYAT_NTE = RIWAYAT.map(([waktu, id, berlaku, kode]) => ({
  game: "nte", platform: "mobile", server: "NTE Global Official #gift-code",
  url: `https://discord.com/channels/1224197061889757204/1224241271481040936/${id}`,
  waktu, dariTeks: true, ...(berlaku ? { berlaku } : {}),
  teks: kode.map(([code]) => `Redeem Code: ${code}`).join("\n"),
  kode: kode.map(([code, reward]) => ({ code, reward, ...(code === "NTENIGHT1021" ? { batas: true } : {}) })),
}));
