// Catatan KodeGG untuk Steal an Anime Pack. Bahan: channel codes, update-log, announcement,
// sub-announcement & faq di Discord resminya (disalin pemilik situs 18 Des 2026, channel biasa yang
// tak bisa di-Follow), gambar channel dungeon-index (13 Des) & tier-list (27 Nov) yang dikirim 19 Des
// 2026, rincian Update 6 (23 Des) dan 6.5 (27 Des) di update-log, buff & jadwal Shenran dari developer (28 Des), event resminya di Roblox (dibaca 27 Des), deskripsi resmi di Roblox, dan data kode kita. FAQ, kartu unit, dan daftar gear dibuat tim
// servernya; gambarnya ditulis ulang sebagai teks, tak diunggah. Nama unit, item, dan angka verbatim;
// developer menulis "Dugeon" untuk dungeon. Tak ada yang diuji di dalam game. Harga Robux dan jual
// beli lewat perantara sengaja tak dimuat.

// Halaman topik (Shenran, tim dungeon, Infinite Train, trait & mutasi) ada di saap-topik.mjs, dari export channel questions 27 Des 2026.
import { g, topik } from "./saap-topik.mjs";

// Kartu unit banner Update 5. Kolom: nama, banner, peluang (%), uang per detik, damage, HP, nama ult,
// lama efeknya (detik), lalu efeknya: d = team DMG, a = attack speed, h = HP, s = [speed, detik],
// sembuh (%), wave yang dilewati, dan daftar efek lain. null = di kartunya tertulis ???%.
const UNIT = {
  "ABOVE ALL": [
    ["Narato & Sasoke", "ECLIPSE", 0.00014, "100.9Sx", "911.2k", "8.5M", "FINAL VALLEY", 160, { d: 3.4, a: 1.8, h: 1.8, wave: 7, lain: ["lemah", "bakar", "shield", "ult"] }],
    ["Rimuro Awakened", "STARFALL", 0.00015, "45.8Sx", "876.9k", "8.2M", "DISINTEGRATION", 150, { d: 3.2, wave: 6, lain: ["lemah", "bakar", "shield"] }],
    ["Yuja & Todu", "ECLIPSE", 0.00034, "64.2Sx", "754.4k", "7M", "BLACK FLASH BOOGIE", 140, { d: 2.6, a: 1.8, s: [2, 60], wave: 5, lain: ["ult"] }],
    ["Ulquiarra Awakened", "STARFALL", 0.00035, "41.3Sx", "847.5k", "7.9M", "LANZA DEL RELAMPAGO", 150, { d: 3, wave: 6, lain: ["lemah", "bakar", "shield"] }],
    ["Ichiga & Hollow Ichiga", "ECLIPSE", 0.00048, "59.6Sx", "774k", "7.2M", "MUGETSU", 145, { d: 2.7, h: 1.55, wave: 6, lain: ["lemah", "bakar", "shield"] }],
    ["Gorren Loggan", "STARFALL", 0.0005, "37.8Sx", "823k", "7.7M", "GIGA DRILL BREAKER", 150, { d: 2.8, a: 1.6, h: 1.6, wave: 6, lain: ["shield"] }],
  ],
  DIVINITY: [
    ["Brazilian Mikoo", "ECLIPSE", 0.0029, "6Sx", "387.9k", "3.6M", "FUNK FINALE", 125, { d: 2.35, a: 1.8, s: [2, 80], sembuh: 40, wave: 5 }],
    ["Borus Awakened", "STARFALL", 0.005, "4Sx", "427.3k", "4M", "COLLAPSING STAR ROARING CANNON", 130, { d: 2.6, s: [2, 75], wave: 5 }],
    ["Gan & Killoa", "ECLIPSE", 0.0058, "5.8Sx", "378k", "3.5M", "JAJANKEN X GODSPEED", 120, { d: 2.3, a: 1.8, s: [2, 70], wave: 5 }],
    ["Saul & Moka", "ECLIPSE", 0.0087, "5.6Sx", "368.1k", "3.4M", "KISHIN HUNTER", 120, { d: 2.25, h: 1.45, wave: 4, lain: ["lemah", "bakar"] }],
    ["Yoroichi Awakened", "STARFALL", 0.01, "3.8Sx", "417.4k", "3.9M", "RAIJIN SENKEI", 130, { d: 2.4, a: 1.9, s: [2.2, 90], wave: 5 }],
    ["Meliodus Demon King", "ECLIPSE", 0.012, "5.4Sx", "361.6k", "3.3M", "HELLBLAZE ANNIHILATION", 120, { d: 2.2, h: 1.4, wave: 4, lain: ["shield", "bakar"] }],
    ["Demon King Tonjiro", "STARFALL", 0.015, "3.6Sx", "407.6k", "3.8M", "DEMON SUN DANCE", 130, { d: 2.6, sembuh: 50, wave: 5, lain: ["bakar"] }],
    ["Xeno Goko", "ECLIPSE", 0.019, "5.3Sx", "358.3k", "3.3M", "10X KAMEHAMEHA", 115, { d: 2.2, a: 1.5, h: 1.4, wave: 4 }],
    ["Kishen", "STARFALL", 0.02, "3.4Sx", "397.7k", "3.7M", "MADNESS MOON", 130, { d: 2.6, wave: 5, lain: ["beku", "lemah"] }],
  ],
  SUPREME: [
    ["Rim & Rom", "ECLIPSE", null, "413Qi", "211.4k", "1.9M", "TWIN ONI", 105, { d: 2.05, h: 1.4, sembuh: 35, lain: ["beku"] }],
    ["Tetsua", "ECLIPSE", null, "395.8Qi", "211.4k", "1.9M", "SINGULARITY", 105, { d: 2, h: 1.35, lain: ["lemah", "beku"] }],
    ["Ryoko Kisarogi", "ECLIPSE", null, "378.6Qi", "211.4k", "1.9M", "SENKETSU KISARAGI", 100, { d: 2, a: 1.6 }],
    ["Rudeos Greyrot", "ECLIPSE", null, "370Qi", "211.4k", "1.9M", "MAGIC STORM", 100, { d: 1.95, a: 1.5, s: [1.6, 45], lain: ["beku"] }],
    ["Battle Boast", "ECLIPSE", null, "361.4Qi", "211.4k", "1.9M", "THRAXAN FURY", 100, { d: 1.95, h: 1.45, lain: ["lemah"] }],
    ["Funny Volentine", "ECLIPSE", null, "249.5Qi", "225k", "2.1M", "D4C LOVE TRAIN", 110, { d: 2.2, lain: ["lemah", "shield"] }],
    ["Koshimo Awakened", "ECLIPSE", null, "236.6Qi", "222.3k", "2M", "MYTHICAL BEAST AMBER", 110, { d: 2.3, a: 1.7, s: [1.8, 70] }],
    ["Eta", "ECLIPSE", null, "228Qi", "219.6k", "2M", "KAKUJA: ONE-EYED OWL", 110, { d: 2.2, lain: ["bakar", "lemah"] }],
    ["Higoruma", "ECLIPSE", null, "219.4Qi", "216.9k", "2M", "DEADLY SENTENCING", 110, { d: 2.1, lain: ["beku", "lemah"] }],
  ],
  IMMORTAL: [
    ["Neferpitoo", "ECLIPSE", null, "61.6Qi", "132.6k", "1.2M", "TERPSICHORA", 95, { d: 1.85, a: 1.5, sembuh: 40 }],
    ["Obita Uchiho", "ECLIPSE", null, "60.2Qi", "132.6k", "1.2M", "KAMUI", 95, { d: 1.8, h: 1.3, lain: ["shield", "lemah"] }],
    ["Kei Uzoki", "ECLIPSE", null, "58.8Qi", "132.6k", "1.2M", "SATELLITE STRIKE", 90, { d: 1.8, a: 1.4, lain: ["lemah"] }],
    ["Onya Forgor", "ECLIPSE", null, "57.3Qi", "132.6k", "1.2M", "WAKU WAKU", 90, { d: 1.75, a: 1.4, lain: ["ult"] }],
    ["Rim Oni", "ECLIPSE", null, "35.8Qi", "175k", "1.3M", "ONI AWAKENING", 100, { d: 1.9, a: 1.4, wave: 3, lain: ["beku"] }],
    ["Ohmo", "ECLIPSE", null, "34.4Qi", "172.7k", "1.2M", "KIRYU KAKU: ASURA", 100, { d: 2, sembuh: 30, wave: 3 }],
    ["Polnoref", "ECLIPSE", null, "32.9Qi", "170.4k", "1.2M", "CHARIOT REQUIEM", 100, { d: 1.9, a: 1.6, wave: 3 }],
    ["Rin Amamio (Jokor)", "ECLIPSE", null, "23.6Qi", "156.6k", "1.1M", "ALL-OUT HEIST", 75, { d: 1.6, a: 1.32, wave: 1, lain: ["ult"] }],
    ["Osarogy", "ECLIPSE", null, "21.5Qi", "152k", "1.1M", "FINAL CUT", 70, { d: 1.55, a: 1.3, wave: 1, lain: ["ult"] }],
  ],
};
// Gear dari dua dungeon, terkuat dulu: nama, slot, peluang (%), speed, luck, damage (%), dungeon.
const GEAR = [
  ["Saitama's Hero Suit", "Cloak", 0.0003, 21, 7, 110, "Infinity Castle"],
  ["Immortal Demon Halo", "Hat", 0.0013, 16, 6, 90, "Double Dungeons"],
  ["Gojo's White Robe", "Cloak", 0.008, 13, 5.5, 75, "Double Dungeons"],
  ["Golden Angel Halo", "Hat", 0.015, 11, 5, 60, "Double Dungeons"],
  ["Yoriichi's Outfit", "Cloak", 0.01, 10.5, 4.8, 55, "Infinity Castle"],
  ["Sasuke's Susanoo", "Backpack", 0.015, 10, 4.8, 55, "Double Dungeons"],
  ["Eternal Mangekyou", "Face", 0.016, 9.5, 4.5, 45, "Double Dungeons"],
  ["Madara's Gunbai", "Cloak", 0.023, 8.5, 4, 40, "Infinity Castle"],
  ["Sukuna's Haori", "Cloak", 0.024, 8.5, 4, 40, "Infinity Castle"],
  ["Rika", "Backpack", 0.028, 8.5, 4, 40, "Double Dungeons"],
  ["Igris's Helmet", "Hat", 0.04, 7, 3.5, 35, "Double Dungeons"],
  ["Toji's Inventory Curse", "Cloak", 0.05, 6, 3.2, 35, "Infinity Castle"],
  ["Itachi's Akatsuki Cloak", "Cloak", 0.05, 6, 3.2, 35, "Double Dungeons"],
  ["Ichigo's Hollow Mask", "Face", 0.06, 5, 2.8, 25, "Infinity Castle"],
  ["Akatsuki Hat", "Hat", 0.065, 5, 2.8, 25, "Double Dungeons"],
  ["Painted Oni Mask", "Face", 0.08, 4, 2.5, 20, "Double Dungeons"],
  ["Inosuke's Boar Mask", "Face", 0.085, 4, 2.5, 20, "Infinity Castle"],
  ["Zoro's Three Swords", "Waist", 0.1, 3, 2.2, 15, "Infinity Castle"],
  ["Luffy's Gear 5 Cloud", "Cloak", 0.1, 3, 2.2, 15, "Double Dungeons"],
  ["Rengoku's Haori", "Cloak", 0.13, 2.5, 2, 15, "Infinity Castle"],
  ["Rengoku's Sword", "Waist", 0.16, 2.5, 2, 15, "Double Dungeons"],
  ["Luffy's Straw Hat", "Hat", 0.25, 2, 1.7, 8, "Infinity Castle"],
  ["Red Eye Glare", "Face", 0.32, 2, 1.7, 8, "Double Dungeons"],
  ["Tanjiro's Earrings", "Face", 0.6, 1.8, 1.5, 5, "Infinity Castle"],
  ["Kakashi's Mask", "Face", 0.7, 1.8, 1.5, 5, "Infinity Castle"],
  ["Ace's Hat", "Hat", 0.8, 1.8, 1.5, 5, "Infinity Castle"],
  ["Gojo's Blindfold", "Hat", 0.9, 1.8, 1.5, 5, "Double Dungeons"],
];

const koma = (x) => String(x).replace(".", ",");
const persen = (x) => x.toLocaleString("en-US", { maximumFractionDigits: 6 });
const rangkai = (d, dan) => (d.length < 3 ? d.join(` ${dan} `) : `${d.slice(0, -1).join(", ")}, ${dan} ${d.at(-1)}`);
const EFEK = {
  lemah: ["melemahkan semua musuh", "weakens every enemy"],
  bakar: ["membakar arena", "burns the ground"],
  beku: ["membekukan arena", "freezes the field"],
  shield: ["memberi tim shield", "shields the team"],
  ult: ["mengisi ult tim", "fills the team's ults"],
};
function kalimatUnit([, banner, peluang, , dmg, hp, ult, lama, e], l) {
  const id = l === "id", i = id ? 0 : 1;
  const tambah = [`x${e.d} team DMG`, e.a && `x${e.a} attack speed`, e.h && `x${e.h} HP`].filter(Boolean);
  const efek = [
    `${rangkai(tambah, id ? "dan" : "and")} ${id ? `selama ${lama} detik` : `for ${lama} seconds`}`,
    e.s && `x${e.s[0]} speed ${id ? `selama ${e.s[1]} detik` : `for ${e.s[1]} seconds`}`,
    e.sembuh && (id ? `menyembuhkan tim ${e.sembuh}%` : `heals the team ${e.sembuh}%`),
    ...(e.lain ?? []).map((x) => EFEK[x][i]),
    e.wave && (id ? `melewati ${e.wave} wave` : `skips ${e.wave} wave${e.wave > 1 ? "s" : ""}`),
  ].filter(Boolean);
  const kepala = peluang === null ? "" : `${banner} ${id ? koma(persen(peluang)) : persen(peluang)}%. `;
  return `${kepala}${id ? koma(dmg) : dmg} DMG, ${id ? koma(hp) : hp} HP. ${ult}: ${efek.join(", ")}.`;
}
const tabelUnit = (r) => UNIT[r].map((u) => ({ nama: u[0], id: kalimatUnit(u, "id"), en: kalimatUnit(u, "en") }));
const semuaUnit = Object.values(UNIT).flat();
/** "Narato & Sasoke 7; Rimuro Awakened dan Gorren Loggan 6": unit dikelompokkan menurut nilainya. */
function menurut(nilai, tulis, { maks = Infinity } = {}) {
  const per = new Map();
  for (const u of semuaUnit) { const v = nilai(u[8]); if (v) per.set(v, [...(per.get(v) ?? []), u[0]]); }
  const urut = [...per].sort(([a], [b]) => b - a).slice(0, maks);
  return Object.fromEntries(["id", "en"].map((l) => [l, `${urut.map(([v, n]) => `${rangkai(n, l === "id" ? "dan" : "and")} ${tulis(v, l)}`).join("; ")}.`]));
}
const punya = (efek) => { const n = semuaUnit.filter((u) => u[8].lain?.includes(efek)).map((u) => u[0]); return { id: `${rangkai(n, "dan")}.`, en: `${rangkai(n, "and")}.` }; };

export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: { id: "Shenran, Tim & Trait", en: "Shenran, Teams & Traits" },
    update: {
      id: "Update Steal an Anime Pack dari UPDATE 1 sampai patch terbaru: banner summon, dungeon, event Natal, dan kodenya. Diringkas dari Discord resminya.",
      en: "Steal an Anime Pack updates from UPDATE 1 to the latest patch: summon banners, dungeons, the festive event and codes. Summarised from the official Discord.",
    },
    panduan: {
      id: "Lokasi 7 Dragon Bolls, tim dungeon dan raid, 19 trait, Krampus Raid, serta 33 unit banner dan 27 gear.",
      en: "All 7 Dragon Bolls, dungeon and raid teams, 19 traits, the Krampus Raid, plus 33 banner units and 27 gear items.",
    },
  },
  diperbarui: "2026-12-28T11:26:00Z",
  revisi: [
    { waktu: "2026-12-28T11:26:00Z", di: ["shenran"], id: "Dibetulkan: batas Shenran sekarang ditulis sekitar 11 Januari, menurut developer pada 28 Desember, sedangkan layar game sempat menunjuk sekitar 13 Januari. Ditambah: peluang drop Dragon Bolls naik lagi 4x pada 28 Desember.", en: "Corrected: Shenran's end date now reads about 11 January, based on the developer's 28 December message, while the in-game screen had pointed to about 13 January. Added: Dragon Bolls drop rates went up by another 4x on 28 December." },
    { waktu: "2026-12-28T11:26:00Z", di: ["panduan"], id: "Ditambah: peluang drop Dragon Bolls naik lagi 4x pada 28 Desember.", en: "Added: Dragon Bolls drop rates went up by another 4x on 28 December." },
    { waktu: "2026-12-28T11:26:00Z", di: ["infinite-train"], id: "Ditambah: pengali luck untuk Rare Chest di raid naik pada 28 Desember.", en: "Added: the luck multiplier for Rare Chests in raids went up on 28 December." },
  ],
  ringkas: {
    id: "Steal an Anime Pack adalah game Roblox tentang mencuri pack anime, mengumpulkan unitnya, lalu memakai unit itu untuk mencari uang dan melawan dungeon. Kodenya memberi boost singkat, seperti 3x Speed atau 2x Dungeon Drop Chances, dan hampir selalu keluar bersama update atau Admin Abuse.",
    en: "Steal an Anime Pack is a Roblox game about stealing anime packs, collecting their units, and using those units to earn cash and fight dungeons. Its codes give short boosts, such as 3x Speed or 2x Dungeon Drop Chances, and almost always arrive with an update or an Admin Abuse.",
  },
  mendatang: [
    {
      sampai: "2027-01-03T09:00:00Z",
      id: ["UPDATE 7 + WELCOME 2027!, 2 Januari pukul 22.30 WIB", "Itu jadwal resminya di Roblox. Developer menjanjikan live event, boss, hadiah gratis, dan Admin Abuse paling gila sejauh ini."],
      en: ["UPDATE 7 + WELCOME 2027!, 2 January at 15:30 UTC", "That is the official schedule on Roblox. The developer promises a live event, a boss, free gifts and the craziest Admin Abuse so far."],
    },
    {
      sampai: "2027-01-07T23:59:00Z",
      id: ["Event Natal sampai 7 Januari", "Selama event ini kamu bisa spin Christmas Grades dengan Magic Gems dan Christmas Traits dengan Snowflakes. Jam selesainya tidak ditulis, begitu juga apakah Krampus Raid ikut berakhir."],
      en: ["The Christmas event runs until 7 January", "During the event you can spin Christmas Grades with Magic Gems and Christmas Traits with Snowflakes. The developer did not give an end time, or say whether the Krampus Raid ends too."],
    },
  ],
  ejaan: [
    { kode: "UPDATE65", id: "tanpa titik, walaupun nama update-nya 6.5", en: "no dot, even though the update is called 6.5" },
    { kode: "DragonBolls", id: "tertulis Bolls, bukan Balls", en: "written as Bolls, not Balls" },
    { kode: "HellsParadise", id: "satu kata tanpa tanda petik, dengan H dan P besar", en: "one word without an apostrophe, with a capital H and P" },
    { kode: "SorrySaap", id: "satu kata, dan Saap ditulis dengan S besar saja", en: "one word, with only the S of Saap in capitals" },
    { kode: "UPDATE6", id: "semuanya huruf besar", en: "all in capital letters" },
    { kode: "DugeonSummon", id: "tertulis Dugeon, tanpa huruf n sebelum g", en: "written as Dugeon, without an n before the g" },
    { kode: "UPDATE5", id: "semuanya huruf besar", en: "all in capital letters" },
  ],
  ditolak: {
    id: "Kode di game ini cepat mati. Dari enam pengumuman kode antara 18 November dan 7 Desember, empat berakhir sekitar 7 hari setelah diumumkan, satu sekitar 3 hari, dan satu 2 minggu. Tujuh kode Update 6 berlaku seminggu sejak 23 Desember, 11 kode Update 6.5 sampai 4 Januari pukul 06.59 WIB, dan EuiNyxTeerMVP cuma 2 hari, sedangkan kode 12 Desember tidak menyebut tanggal berakhir, jadi tukarkan secepatnya. Kalau kode Update 6 atau 6.5 ditolak, masuk lagi ke server lain, karena kode itu baru aktif sesudah server di-restart untuk update tersebut. Tombol CODES juga ada di dalam dungeon.",
    en: "Codes in this game expire quickly. Of six code announcements between 18 November and 7 December, four ended about 7 days after they were posted, one after about 3 days, and one after 2 weeks. The seven Update 6 codes last one week from 23 December, the 11 Update 6.5 codes until 3 January at 23:59 UTC and EuiNyxTeerMVP only 2 days, while the 12 December codes came without an end date, so redeem them as soon as you can. If an Update 6 or 6.5 code is rejected, rejoin another server, because these codes only work after the servers restart for that update. The CODES button is available inside dungeons too.",
  },
  gambarMilik: "Steal an Anime Pack",
  gambarAsal: { id: "dari halaman resminya di Roblox dan screenshot pemain di Discord resminya", en: "comes from its official Roblox page and player screenshots on its official Discord" },
  // Halaman topik di /panduan/<slug>/ (saap-topik.mjs).
  kelas: {
    topik: true,
    judul: { id: "Panduan per topik", en: "Guides by topic" },
    ket: { id: "Halaman yang lebih rinci untuk hal yang paling sering ditanyakan pemain.", en: "More detailed pages on what players ask about most." },
  },
  angka: [
    ...topik,
    {
      judul: { id: "Mulai dari mana", en: "Where to start" },
      ket: { id: "Rangkuman saran pemain di Discord resminya, 27 dan 28 Desember 2026. Angka item dari layar di dalam game.", en: "A summary of player advice on the official Discord, 26 and 27 December 2026. Item numbers come from in-game screens." },
      baris: [
        { nama: { id: "Naikkan Speed dan uang dulu", en: "Raise Speed and money first" }, id: "Pakai treadmill, base upgrade, dan coach, lalu ambil pack dari zone terjauh yang bisa kamu capai. Unit penghasil uang tetap bekerja di base selama kamu AFK di sana.", en: "Use treadmills, base upgrades and coaches, then take packs from the furthest zone you can reach. Money units keep earning in your base while you are AFK there." },
        { nama: { id: "Dungeon dulu, raid belakangan", en: "Dungeons first, raids later" }, kelas: "dungeon-teams", id: "Unit Cosmic ke atas yang punya ult sudah boleh masuk. Banyak pemain menyarankan Ghoul's Playground, tapi kalau timmu cepat kalah, coba Double Dungeons dulu. Raid butuh tim yang jauh lebih kuat.", en: "Cosmic or higher units with an ult can enter. Many players suggest Ghoul's Playground, but if your team dies quickly, try Double Dungeons first. Raids need a much stronger team." },
        { nama: { id: "Belanja pertama", en: "First purchases" }, kelas: "dungeon-teams", id: "Tukar Essence dengan gamepass x2 Dugeon Luck dan Fast Dugeon, dan simpan Golden Seal untuk unit DIVINITY di Limited Shop.", en: "Trade Essence for the x2 Dugeon Luck and Fast Dugeon gamepasses, and save Golden Seals for DIVINITY units in the Limited Shop." },
        { nama: { id: "Kuatkan satu unit utama", en: "Build up one main unit" }, kelas: "traits-mutations", id: "Untuk unit tempur, dahulukan dua mutasi dan trait yang bagus. Grade cuma menaikkan Income, jadi simpan Gems-nya untuk unit penghasil uang.", en: "For a fighting unit, put two mutations and a good trait first. Grades only raise Income, so save the Gems for your money units." },
        { nama: { id: "Kejar Shenran selama masih ada", en: "Chase Shenran while he is here" }, kelas: "shenran", id: "Dua bola di map bisa diambil siapa saja, bahkan tanpa tim yang kuat.", en: "Anyone can get the two balls on the map, even without a strong team." },
        { nama: { id: "Lalu masuk ke raid", en: "Then move on to raids" }, kelas: "infinite-train", id: "Raid memberi Trait Reroll, Moon Shard, dan gear BOUNDLESS. Baca dulu kenapa banyak tim kalah di wave pertama.", en: "Raids give Trait Rerolls, Moon Shards and BOUNDLESS gear. Read first why so many teams lose on the opening wave." },
      ],
    },
    {
      judul: { id: "Update 6.5: Krampus Raid, AWAKENINGS, dan event Natal", en: "Update 6.5: Krampus Raid, AWAKENINGS and the Christmas event" },
      ket: { id: "Dari update log di Discord resminya, 27 Desember 2026. Ada 35 unit baru, dan event Natalnya sampai 7 Januari.", en: "From the update log on the official Discord, 27 December 2026. It adds 35 new units, and the Christmas event runs until 7 January." },
      baris: [
        { nama: "Krampus Raid", id: "Taruh Christmas gifts di Krampus Key untuk membukanya. Kalahkan Nutcracker, lalu Krampus raksasa. Sesudah tiap wave ada Snow globes berisi hadiah, dan 6 unit baru ada di raid ini.", en: "Put your Christmas gifts in the Krampus Key to unlock it. Beat the Nutcracker, then the giant Krampus. Snow globes give rewards after every wave, and 6 new units are in this raid." },
        { nama: { id: "Bareng teman", en: "With friends" }, id: "Di Krampus Raid, tiap teman yang ikut memberi +40% luck, bukan 20%.", en: "In the Krampus Raid, each friend with you gives +40% luck instead of 20%." },
        { nama: "Christmas Aura", id: "Aura BOUNDLESS dengan x500 speed, tercantum di bagian Krampus Raid.", en: "A BOUNDLESS aura with x500 speed, listed under the Krampus Raid." },
        { nama: "Krampus", id: "Unit IMPOSSIBLE dengan 3 bentuk. Temukan 6 bagian tubuhnya untuk memanggilnya.", en: "An IMPOSSIBLE unit with 3 forms. Find the 6 parts of his body to summon him." },
        { nama: "SHENRAN", kelas: "shenran", id: "Dapat 2 bentuk baru: saat dipanggil, peluangnya 10% Crimson dan 1% Eclipse. Dragon Bolls juga jatuh lebih sering, naik x8, lalu peluangnya dinaikkan lagi 4x pada 28 Desember.", en: "Gains 2 new forms: when you summon him, the chance is 10% for Crimson and 1% for Eclipse. Dragon Bolls also drop more often, an x8 increase, and the drop rates went up by another 4x on 28 December." },
        { nama: "AWAKENINGS", kelas: "traits-mutations", id: "Unit DIVINITY ke atas bisa awaken, dengan peluang 5%. Tampilannya baru dan stat-nya naik besar. Awakening Core dari raid dan dungeon menaikkan peluangnya.", en: "Units from DIVINITY up can awaken, with a 5% chance. They get a new look and a huge stat increase. The Awakening Core, found in raids and dungeons, improves the odds." },
        { nama: "Christmas Grades & Traits", id: "Spin Christmas Grades memakai Magic Gems, dan Christmas Traits memakai Snowflakes. Dua-duanya ada di Christmas gifts dan Krampus Raid.", en: "Christmas Grades are spun with Magic Gems, and Christmas Traits with Snowflakes. Both come from Christmas gifts and the Krampus Raid." },
        { nama: "XMAS Syringe", id: "Memberi mutasi terbatas CHRISTMAS. Cuma ada di Krampus Raid.", en: "Gives the limited CHRISTMAS mutation. Only found in the Krampus Raid." },
        { nama: "Craft Machine", id: "Mesinnya baru, dengan 5 unit baru. BOUNDLESS CRAFT memakai fragment baru, dan fragment lama bisa ditukar di Fragment Exchange. Satu fragment baru butuh 200, 350, atau 500 fragment lama, tergantung jenisnya.", en: "A new machine with 5 new units. BOUNDLESS CRAFT uses new fragments, and old ones can be traded in the Fragment Exchange. One new fragment costs 200, 350 or 500 old ones, depending on the kind.", foto: [g("fragment", "Fragment Exchange di Craft Machine", "The Fragment Exchange in the Craft Machine")] },
        { nama: "DNA Modifier", id: "Menghapus mutasi dari unit.", en: "Removes a mutation from a unit." },
        { nama: "Size Modifier", id: "Mengacak ulang size unit.", en: "Rerolls a unit's size." },
      ],
    },
    {
      judul: { id: "Update 6: yang baru dan cara mendapatkannya", en: "Update 6: what is new and how to get it" },
      ket: { id: "Dari rincian update di Discord resminya, 23 Desember 2026.", en: "From the update log on the official Discord, 23 December 2026." },
      baris: [
        { nama: "SHENRAN", kelas: "shenran", id: "Unit IMPOSSIBLE pertama, awalnya cuma tersedia 14 hari. Kumpulkan 7 Dragon Bolls: 2 di map, 2 di raid, 2 di Ghoul's Playground, dan 1 di Valley Of The End.", en: "The first IMPOSSIBLE unit, at first available for 14 days only. Collect the 7 Dragon Bolls: 2 on the map, 2 in the raid, 2 in Ghoul's Playground and 1 in Valley Of The End." },
        { nama: "GHOUL'S PLAYGROUND", id: "Dungeon baru dengan 8 unit sampai BOUNDLESS dan 17 gear. IXA Quinque, senjata raid terkuat, tersembunyi di sini.", en: "A new dungeon with 8 units up to BOUNDLESS and 17 gears. IXA Quinque, the strongest raid weapon, is hidden here." },
        { nama: "Kagune Aura", id: "Aura BOUNDLESS dari Ghoul's Playground, cuma tersedia 7 hari.", en: "A BOUNDLESS aura from Ghoul's Playground, available for 7 days only." },
        { nama: "INFINITE TRAIN", kelas: "infinite-train", id: "Raid baru dengan 8 unit dan 10 raid gear. Tiap wave ada luck chest, dan luck di mode Hard dan Nightmare jauh lebih besar. Developer menyarankan masuk bersama guild atau teman.", en: "A new raid with 8 units and 10 raid gears. Every wave has luck chests, and Hard and Nightmare give far more luck. The developer recommends going with your guild or friends." },
        { nama: "MOONFALL", id: "Banner dengan 10 unit baru, sampai Mikima Final Form dan Rios Gremary. Memakai Moon Shards, atau Blood Moon Shards untuk PAID x10.", en: "A banner with 10 new units, up to Mikima Final Form and Rios Gremary. It uses Moon Shards, or Blood Moon Shards for PAID x10." },
        { nama: { id: "Duo baru", en: "New duos" }, id: "Goja & Sakuna di STARFALL, dan Goko & Vegota di ECLIPSE.", en: "Goja & Sakuna on STARFALL, and Goko & Vegota on ECLIPSE." },
        { nama: "HELL'S PARADISE", id: "Zone baru dengan 24 unit sampai BOUNDLESS. Siang jadi Paradise, malam jadi Hell.", en: "A new zone with 24 units up to BOUNDLESS. It is Paradise by day and Hell by night." },
      ],
    },
    {
      judul: { id: "Item, grade, dan trait baru di Update 6", en: "New items, grades and traits in Update 6" },
      ket: { id: "Juga dari rincian update 23 Desember 2026.", en: "Also from the 23 December 2026 update log." },
      baris: [
        { nama: "Coach Token", id: "Dari GHOUL'S PLAYGROUND. Memasang coach ke-2, berlaku selamanya.", en: "From GHOUL'S PLAYGROUND. Equips a 2nd coach, forever." },
        { nama: "Cell Transfer", id: "Dari INFINITE TRAIN. Memindahkan satu grade atau trait ke unit lain.", en: "From INFINITE TRAIN. Moves a grade or a trait to another unit." },
        { nama: "Centipede Core", id: "Dari GHOUL'S PLAYGROUND. Mengorbankan 2 unit untuk menaikkan cash unit lain.", en: "From GHOUL'S PLAYGROUND. Sacrifices 2 units to boost another one's cash." },
        { nama: "Universal Syringe", id: "Memilih sendiri mutasi yang kamu mau. Item ini langka.", en: "Lets you choose the mutation you want. This item is rare." },
        { nama: "GALAXY", kelas: "traits-mutations", id: "Mutasi x35, yang paling langka sejauh ini.", en: "An x35 mutation, the rarest one yet." },
        { nama: "Grade", id: "Seraph (x1000) dan Genesis (x2000).", en: "Seraph (x1000) and Genesis (x2000)." },
        { nama: "Trait", kelas: "traits-mutations", id: "Seraphim, Hellfire, dan Godslayer.", en: "Seraphim, Hellfire and Godslayer." },
        { nama: "TURBO MODE", id: "Auto Roll 2x lebih cepat untuk Grade dan Trait, gratis.", en: "2x Auto Roll for Grades and Traits, free." },
        { nama: "Speed", id: "Makin besar Speed-mu, makin cepat kamu berjalan.", en: "The more Speed you have, the faster you walk." },
      ],
    },
    {
      judul: { id: "Unit banner menurut kegunaannya", en: "Banner units by what they do" },
      ket: {
        id: "Kami susun dari kartu ke-33 unit STARFALL dan ECLIPSE di channel dungeon-index, 13 Desember 2026, sebelum Update 6. Angkanya efek Ultimate tiap unit.",
        en: "Sorted from the cards of all 33 STARFALL and ECLIPSE units in the dungeon-index channel, 13 December 2026, before Update 6. The numbers are each unit's Ultimate.",
      },
      baris: [
        { nama: { id: "Melewati wave", en: "Wave skips" }, ...menurut((e) => e.wave, (v) => `${v}`, { maks: 4 }) },
        { nama: { id: "Team DMG tertinggi", en: "Highest team DMG" }, ...menurut((e) => e.d, (v) => `x${v}`, { maks: 6 }) },
        { nama: { id: "Attack speed", en: "Attack speed" }, ...menurut((e) => e.a, (v) => `x${v}`, { maks: 4 }) },
        { nama: { id: "Menyembuhkan tim", en: "Team healing" }, ...menurut((e) => e.sembuh, (v) => `${v}%`) },
        { nama: { id: "Mengisi ult tim", en: "Fills the team's ults" }, ...punya("ult") },
        { nama: { id: "Membekukan arena", en: "Freezes the field" }, ...punya("beku") },
        { nama: { id: "Memberi tim shield", en: "Shields the team" }, ...punya("shield") },
      ],
    },
    {
      judul: { id: "Unit ABOVE ALL", en: "ABOVE ALL units" },
      ket: { id: "Dari yang paling langka. DMG dan HP adalah angka minimal di kartunya. Selama di tim, tiap unit ini menyembuhkan semua unit 1,5% HP per detik.", en: "Rarest first. DMG and HP are the minimum shown on the card. While on your team, each of them heals every unit by 1.5% HP per second." },
      baris: tabelUnit("ABOVE ALL"),
    },
    {
      judul: { id: "Unit DIVINITY", en: "DIVINITY units" },
      ket: { id: "Dari yang paling langka. Selama di tim, tiap unit ini menyembuhkan semua unit 1% HP per detik.", en: "Rarest first. While on your team, each of them heals every unit by 1% HP per second." },
      baris: tabelUnit("DIVINITY"),
    },
    {
      judul: { id: "Unit SUPREME dari ECLIPSE", en: "SUPREME units from ECLIPSE" },
      ket: { id: "Peluangnya tertulis ???% di kartunya. Diurutkan dari penghasil uang terbesar.", en: "Their chance is shown as ???% on the card. Sorted by the money they earn." },
      baris: tabelUnit("SUPREME"),
    },
    {
      judul: { id: "Unit IMMORTAL dari ECLIPSE", en: "IMMORTAL units from ECLIPSE" },
      ket: { id: "Peluangnya juga tertulis ???%. Empat yang pertama menghasilkan uang lebih banyak, lima sisanya punya DMG lebih tinggi dan bisa melewati wave.", en: "Their chance is ???% as well. The first four earn more money, while the other five have higher DMG and can skip waves." },
      baris: tabelUnit("IMMORTAL"),
    },
    {
      judul: { id: "Gear dari Double Dungeons dan Infinity Castle", en: "Gear from Double Dungeons and Infinity Castle" },
      ket: { id: "Dari yang terkuat, menurut channel tier-list 27 November 2026. Gear Update 6 yang lebih kuat ada di halaman tim dungeon. Dalam kurung: slot dan peluang drop-nya. Di layar GEARS yang sekarang, slot Backpack bernama Upper.", en: "Strongest first, from the tier-list channel on 27 November 2026. The stronger gear from Update 6 is on the dungeon teams page. In brackets: the slot and the drop chance. On the current GEARS screen the Backpack slot is called Upper." },
      baris: GEAR.map(([nama, slot, p, sp, lk, dmg, dari]) => ({ nama, id: `x${sp} Speed, x${lk} Luck, +${dmg}% Damage (${slot}, ${koma(persen(p))}% di ${dari}).`, en: `x${sp} Speed, x${lk} Luck, +${dmg}% Damage (${slot}, ${persen(p)}% in ${dari}).` })),
    },
    {
      judul: { id: "Infinity Castle: drop yang layak dikejar", en: "Infinity Castle: drops worth chasing" },
      ket: { id: "Urutan prioritas dari channel tier-list Discord resminya, 27 November 2026, dengan peluang drop-nya.", en: "Priorities from the tier-list channel on the official Discord, 27 November 2026, with their drop chances." },
      baris: [
        ["Unit: MUST GET", "Units: MUST GET", [["Muzon Kibutsuji", 0.0001], ["Ubuyashoki", 0.0002], ["Kurimi Tokisaki", 0.0015], ["Diavola", 0.002]]],
        ["Unit: USEFUL", "Units: USEFUL", [["Donte", 0.045], ["Jetstream Som", 0.08]]],
        ["Unit: MID", "Units: MID", [["Dako", 0.12], ["Gyutoro", 0.2]]],
        ["Unit: GOOD START", "Units: GOOD START", [["Kaogaku", 0.5]]],
        ["Gear: MUST GET", "Gear: MUST GET", [["Saitama's Hero Suit", 0.0003], ["Yoriichi's Outfit", 0.01]]],
        ["Gear: USEFUL", "Gear: USEFUL", [["Madara's Gunbai", 0.023], ["Sukuna's Haori", 0.024], ["Toji's Inventory Curse", 0.05], ["Ichigo's Hollow Mask", 0.06]]],
        ["Gear: MID", "Gear: MID", [["Inosuke's Boar Mask", 0.085], ["Zoro's Three Swords", 0.1]]],
        ["Gear: GOOD START", "Gear: GOOD START", [["Rengoku's Haori", 0.13], ["Luffy's Straw Hat", 0.25]]],
        ["Gear: EASY", "Gear: EASY", [["Tanjiro's Earrings", 0.6], ["Kakashi's Mask", 0.7], ["Ace's Hat", 0.8]]],
      ].map(([a, b, d]) => ({ nama: { id: a, en: b }, id: `${d.map(([n, p]) => `${n} ${koma(persen(p))}%`).join("; ")}.`, en: `${d.map(([n, p]) => `${n} ${persen(p)}%`).join("; ")}.` })),
    },
    {
      judul: { id: "Isi pack dari dungeon", en: "What dungeon packs contain" },
      ket: { id: "Tiap pack berisi satu dari lima unit. Peluang pack-nya dihitung per floor.", en: "Each pack gives one of five units. The pack's own chance is per floor." },
      baris: [
        { nama: "SHOJI PACK", id: "ABSOLUTE, 0,02% per floor. Akome 44%, Koshimo 33%, Shunsoi 16%, Grommjow 6%, Chrallo 1%.", en: "ABSOLUTE, 0.02% per floor. Akome 44%, Koshimo 33%, Shunsoi 16%, Grommjow 6%, Chrallo 1%." },
        { nama: "INFINITE CASTLE PACK", id: "IMMORTAL, 0,004% per floor. Gon Ichimaru 38%, Dozai 30%, Storrk 18%, Ulquiarra 12%, Doumo 2%.", en: "IMMORTAL, 0.004% per floor. Gon Ichimaru 38%, Dozai 30%, Storrk 18%, Ulquiarra 12%, Doumo 2%." },
      ],
    },
    {
      judul: { id: "Angka yang perlu diingat", en: "Numbers worth knowing" },
      ket: { id: "Dari update log developer dan FAQ di Discord resminya sampai 24 Desember 2026. Bisa berubah di update berikutnya.", en: "From the developer's update logs and the FAQ on the official Discord, up to 24 December 2026. They may change in the next update." },
      baris: [
        { nama: { id: "Boost tiap Rabu", en: "Wednesday boosts" }, id: "x2 GIFT LUCK, SHOP LUCK BOOST, dan x2 SUMMON LUCK sepanjang hari.", en: "x2 GIFT LUCK, SHOP LUCK BOOST, and x2 SUMMON LUCK for the whole day." },
        { nama: "ECLIPSE", id: "x10 = 5 Essences, x50 = 20 Essences. Pity 250 spin, dan unit unggulannya berganti tiap 15 menit.", en: "x10 = 5 Essences, x50 = 20 Essences. Pity at 250 spins, and the featured unit changes every 15 minutes." },
        { nama: "STARFALL", id: "Memakai Star Shards yang jatuh di semua dungeon. Pity-nya memberi DIVINITY.", en: "Uses Star Shards, which drop in every dungeon. Its pity gives a DIVINITY." },
        { nama: "Limited Shop", id: "Isi dan stoknya berganti tiap 12 jam. Peluang unit ABOVE ALL hanya 0.1%.", en: "Changes and restocks every 12 hours. ABOVE ALL units have only a 0.1% chance." },
        { nama: "Grade Pity", id: "Urutannya Z+, God, Infinity, Omega, lalu 龍 (x250) di 4.000 spin.", en: "The order is Z+, God, Infinity, Omega, then 龍 (x250) at 4,000 spins." },
        { nama: "Raid", kelas: "infinite-train", id: "Tiap chest yang dibuka mengisi DIVINITY PITY BAR. Update log menulis 300 chest untuk 1 DIVINITY, tapi layar raid pada 27 Desember menghitung sampai 100. Makin langka chest-nya, makin bagus isinya. AUTO sudah menyala sejak awal, dan Skip Cinematics tampaknya harus dibeli.", en: "Every chest you open fills the DIVINITY PITY BAR. The update log says 300 chests for 1 DIVINITY, but the raid screen on 27 December counts to 100. The rarer the chest, the better the loot. AUTO is on by default, and Skip Cinematics now appears to be a purchase." },
        { nama: { id: "Wave dungeon", en: "Dungeon wave" }, id: "Disimpan 30 menit kalau koneksi terputus, tapi hilang kalau menekan LEAVE.", en: "Kept for 30 minutes if you disconnect, but lost if you press LEAVE." },
        { nama: "Mount", id: "Tiger, Nimbus, dan Kitsune Fox: speed +10%, uang +5%. Eagle: +30% dan +15%. Wings: +50% dan +25%. Dragon: +100% dan +50%.", en: "Tiger, Nimbus and Kitsune Fox: +10% speed, +5% money. Eagle: +30% and +15%. Wings: +50% and +25%. Dragon: +100% and +50%." },
      ],
    },
    {
      judul: { id: "Unit lain menurut kegunaannya", en: "Other units by what they do" },
      ket: { id: "Kami susun ulang dari FAQ di Discord resminya (5 dan 9 Desember 2026). Unit STARFALL dan ECLIPSE ada di tabel paling atas.", en: "We regrouped these from the FAQ on the official Discord (5 and 9 December 2026). STARFALL and ECLIPSE units are in the first table." },
      baris: [
        { nama: { id: "Penyembuh", en: "Healers" }, id: "Urutan terbaik menurut FAQ: Luffy, Marco, Olbeda, Madoka, Puccy, Whis. Dari event Natal: Krampus Sukuno dan Whitebeard (Santa) 3% HP per detik, Emilia 2% HP per detik, Rukio (Bankai) 3% HP.", en: "Best to worst according to the FAQ: Luffy, Marco, Olbeda, Madoka, Puccy, Whis. From the Christmas event: Krampus Sukuno and Whitebeard (Santa) 3% HP per second, Emilia 2% HP per second, Rukio (Bankai) 3% HP." },
        { nama: { id: "Melewati wave", en: "Wave skips" }, id: "Krampus Sukuno 5–8 wave, Monster Aizen (Final Form) 3, Harribell 2–3, Obito 2, dan Iren Mon (Divinity) 1–2 secara acak.", en: "Krampus Sukuno 5–8 waves, Monster Aizen (Final Form) 3, Harribell 2–3, Obito 2, and Iren Mon (Divinity) 1–2 at random." },
        { nama: { id: "Mempercepat dungeon", en: "Faster dungeons" }, id: "Minato dan Sanz 2x, Alien X dan Santa Gojo 1.75x, Boruto dan Tobirama 1.5x.", en: "Minato and Sanz 2x, Alien X and Santa Gojo 1.75x, Boruto and Tobirama 1.5x." },
        { nama: { id: "Menambah damage", en: "More damage" }, id: "Santa Saitoma 2.5x, Guy dan Rukio (Bankai) 2x, Loki dan Krampus Sukuno 1.75x, Ippo 1.4x, Yeti 1.25x.", en: "Santa Saitoma 2.5x, Guy and Rukio (Bankai) 2x, Loki and Krampus Sukuno 1.75x, Ippo 1.4x, Yeti 1.25x." },
        { nama: { id: "Attack Speed", en: "Attack Speed" }, id: "Grimjaw 2x, Ippo dan Tsaritsa 1.5x, Boruto dan Tobirama 1.3x, Ninja Hako 1.25x.", en: "Grimjaw 2x, Ippo and Tsaritsa 1.5x, Boruto and Tobirama 1.3x, Ninja Hako 1.25x." },
        { nama: { id: "Tim kebal", en: "Team immunity" }, id: "Minato, Ghiacco, dan Whitebeard (Santa), selama Ultimate mereka aktif.", en: "Minato, Ghiacco and Whitebeard (Santa), while their Ultimate is active." },
        { nama: { id: "Melemahkan musuh", en: "Weaker enemies" }, id: "Santa Gojo mengurangi damage musuh 75%, Ichibe 65%, Hitsogaya (True Form) dan Uraumi 50%, Baragon dan Ghiacco 40%, Monett 30%.", en: "Santa Gojo cuts enemy damage by 75%, Ichibe by 65%, Hitsogaya (True Form) and Uraumi by 50%, Baragon and Ghiacco by 40%, Monett by 30%." },
        { nama: { id: "Membekukan musuh", en: "Freezing enemies" }, id: "Santa Gojo, Hitsogaya (True Form), Uraumi, Rukio (Bankai), Cirrno, dan Ninja Hako. Todoroko (Santa) hanya membekukan minion.", en: "Santa Gojo, Hitsogaya (True Form), Uraumi, Rukio (Bankai), Cirrno and Ninja Hako. Todoroko (Santa) only freezes minions." },
      ],
    },
    {
      judul: { id: "Speed yang dibutuhkan untuk Rebirth", en: "Speed needed for each Rebirth" },
      ket: { id: "Daftar Rebirth 1 sampai 30 dari FAQ, 14 Desember 2026.", en: "Rebirth 1 to 30 from the FAQ, 14 December 2026." },
      baris: [
        ["1–5", "2M, 12M, 72M, 432M, 2.5B"],
        ["6–10", "15.5B, 93.3B, 559B, 3.3T, 20.1T"],
        ["11–15", "120.9T, 725.5T, 4.3Qa, 26.1Qa, 156.7Qa"],
        ["16–20", "940Qa, 5.6Qi, 33.8Qi, 203Qi, 1.2Sx"],
        ["21–25", "7.3Sx, 43.8Sx, 263Sx, 1.57Sp, 9.4Sp"],
        ["26–30", "56.8Sp, 341Sp, 2Oc, 12Oc, 73Oc"],
      ].map(([n, isi]) => ({ nama: `Rebirth ${n}`, id: isi, en: isi })),
    },
  ],
  sumberUpdate: {
    url: "https://discord.gg/animepack",
    id: ["Diringkas dari update log dan pengumuman di", "Discord resmi Steal an Anime Pack"],
    en: ["Summarised from the update logs and announcements on the", "official Steal an Anime Pack Discord"],
  },
  update: [
    { waktu: "2026-12-24T11:11:00Z", kode: [],
      rincian: {
        id: ["DIVINITY PITY BAR: terisi tiap kali kamu membuka chest di raid, dan 300 chest menjamin 1 DIVINITY", "Chest raid: makin langka chest-nya, makin bagus isinya", "Skip Cinematics: setting baru di dalam raid", "AUTO: menyala sejak awal, jadi tidak perlu dinyalakan tiap mengulang raid", "Ghoul's Playground: drop langkanya lebih sering keluar", "Pack Hell's Paradise: IMMORTAL, SUPREME, dan DIVINITY lebih sering keluar", "Grade: semua grade langka lebih sering keluar", "Grade Pity: tahap baru sesudah Ω, yaitu 龍 (x250) di 4.000 spin"],
        en: ["DIVINITY PITY BAR: fills with every raid chest you open, and 300 chests guarantee 1 DIVINITY", "Raid chests: the rarer the chest, the better the loot", "Skip Cinematics: a new setting inside the raid", "AUTO: on by default, so you no longer turn it on for every replay", "Ghoul's Playground: its rare drops come more often", "Hell's Paradise packs: IMMORTAL, SUPREME and DIVINITY come more often", "Grades: all the rare grades come more often", "Grade Pity: a new step after Ω, 龍 (x250) at 4,000 spins"],
      },
      id: ["MORE LUCK UPDATE", "Raid mendapat pity DIVINITY, dan drop serta grade langka lebih sering keluar."],
      en: ["MORE LUCK UPDATE", "Raids gain a DIVINITY pity, and rare drops and grades come more often."] },
    { waktu: "2026-12-23T12:55:00Z", kode: ["HellsParadise", "HolyGrades", "FallenAngel", "LotusGifts", "DragonWish", "UPDATE6", "Richy"], besar: true,
      rincian: {
        id: ["Rarity: BOUNDLESS di atas ABOVE ALL, dan IMPOSSIBLE sebagai yang tertinggi", "Dungeon: GHOUL'S PLAYGROUND, dengan 8 unit dan 17 gear baru", "Raid: INFINITE TRAIN, dengan mode Hard dan Nightmare", "Summon: banner MOONFALL dengan 10 unit, plus duo baru di STARFALL dan ECLIPSE", "SHENRAN: kumpulkan 7 Dragon Bolls dalam 14 hari", "Zone: HELL'S PARADISE, dengan 24 unit baru", "Lainnya: 4 coach, 3 treadmill, 2 grade, 3 trait, mutasi GALAXY x35, dan slot WEAPON di GEARS", "In-game Update Log: muncul di bagian atas layar"],
        en: ["Rarities: BOUNDLESS above ABOVE ALL, and IMPOSSIBLE as the highest", "Dungeon: GHOUL'S PLAYGROUND, with 8 new units and 17 new gears", "Raid: INFINITE TRAIN, with Hard and Nightmare modes", "Summons: the MOONFALL banner with 10 units, plus new duos on STARFALL and ECLIPSE", "SHENRAN: collect the 7 Dragon Bolls within 14 days", "Zone: HELL'S PARADISE, with 24 new units", "Also new: 4 coaches, 3 treadmills, 2 grades, 3 traits, the GALAXY x35 mutation and a WEAPON slot in GEARS", "In-game Update Log: shown at the top of the screen"],
      },
      id: ["Update 6 (53 NEW UNITS)", "Dungeon, raid, zone, dan banner baru sekaligus. Tujuh kodenya diumumkan bersamaan, dan baru aktif sesudah server di-restart untuk update ini."],
      en: ["Update 6 (53 NEW UNITS)", "A new dungeon, raid, zone and banner at once. Its seven codes were announced together and only work after the servers restart for this update."] },
    { waktu: "2026-12-20T13:32:00Z", kode: ["SorrySaap"],
      id: ["Kode 20 Divinity Spins", "Satu kode khusus, jauh lebih besar dari kode Divinity Spins sehari sebelumnya."],
      en: ["A 20 Divinity Spins code", "One exclusive code, much larger than the Divinity Spins codes of the day before."] },
    { waktu: "2026-12-19T18:51:00Z", kode: ["NemesisWasHere", "BUUBACY"],
      id: ["Dua kode Divinity Spins", "Totalnya 12 Divinity Spins. Keduanya aktif sesudah server di-restart dan cuma berlaku 3 hari."],
      en: ["Two Divinity Spins codes", "12 Divinity Spins in total. Both work after the server restart and last only 3 days."] },
    { waktu: "2026-12-16T09:32:00Z", kode: [],
      id: ["UPDATE PATCH: boost tiap Rabu", "Setiap Rabu sekarang ada boost sepanjang hari, sementara Mini AA ditiadakan. Limited Shop bisa dibuka dari dalam dungeon, dan UNIVERSAL SHARDS lebih sering jatuh."],
      en: ["UPDATE PATCH: Wednesday boosts", "Every Wednesday now has boosts for the whole day, while the Mini AA is on hold. The Limited Shop can be opened inside dungeons, and UNIVERSAL SHARDS drop more often."] },
    { waktu: "2026-12-13T19:07:00Z", kode: [],
      id: ["QUICK PATCH: pity STARFALL", "Pity STAR SHARDS naik dari Supreme menjadi DIVINITY. Summon mendapat AUTO SELL untuk unit Immortal dan Supreme, dan bug data yang terhapus saat masuk game diperbaiki."],
      en: ["QUICK PATCH: STARFALL pity", "STAR SHARDS pity went up from Supreme to DIVINITY. Summon gained AUTO SELL for Immortal and Supreme units, and a bug that wiped data on joining was fixed."] },
    { waktu: "2026-12-12T17:12:00Z", kode: [],
      id: ["PATCH: ECLIPSE lebih murah", "Harga x10 turun dari 7 ke 5 Essences dan x50 dari 30 ke 20. Pity-nya turun dari 1000 ke 250 spin."],
      en: ["PATCH: cheaper ECLIPSE", "The price of x10 went from 7 to 5 Essences and x50 from 30 to 20. Its pity dropped from 1000 to 250 spins."] },
    { waktu: "2026-12-12T14:44:00Z", kode: ["TripleSpeed", "GoodGrades", "CraftTime", "SantaLuck", "GoodTraits", "DivinityGift", "UPDATE5", "DugeonSummon", "GemsPlease", "RichAgain"], besar: true,
      rincian: {
        id: ["Summon: banner STARFALL memakai Star Shards, banner ECLIPSE memakai Essences", "Rarity baru: ABOVE ALL", "Traits: dipasang ke unit dengan Trait Gems, yang jatuh di semua dungeon", "DIVINITY SPINS: menambah luck untuk Summon, Grade, dan Trait", "Coach: Court King (+7000%) dan Gorren Loggan (+8888%)", "Aura: SUN GOD dan ZEUS, masing-masing dengan treadmill dan base upgrade", "Dungeon: Summon dan Craft Machine bisa dibuka dari dalam, dan 22 unit limited bisa dimainkan"],
        en: ["Summons: the STARFALL banner uses Star Shards, the ECLIPSE banner uses Essences", "New rarity: ABOVE ALL", "Traits: rolled on your units with Trait Gems, which drop in every dungeon", "DIVINITY SPINS: extra luck on Summons, Grades and Traits", "Coaches: Court King (+7000%) and Gorren Loggan (+8888%)", "Auras: SUN GOD and ZEUS, each with a treadmill and a base upgrade", "Dungeons: Summon and the Craft Machine open from inside, and 22 limited units became playable"],
      },
      id: ["Update 5 (STARFALL & ECLIPSE)", "Dua banner summon dengan 33 unit baru, dan rarity ABOVE ALL di atas semua yang sudah ada."],
      en: ["Update 5 (STARFALL & ECLIPSE)", "Two summon banners with 33 new units, and the ABOVE ALL rarity on top of everything before it."] },
    { waktu: "2026-12-08T12:01:00Z", kode: ["GuildsWaves", "SAAP80K", "GuildsGrinder", "ChristmasSoon"], besar: true,
      rincian: {
        id: ["DOUBLE MUTATIONS: kembali ke x500, dan ikut menambah damage dan health di dungeon", "KG: batasnya dihapus, jadi uang terus naik di atas 100K Kg", "GEMS: bisa di-trade dalam jumlah berapa pun", "Grade: S ke atas lebih sering keluar", "Dungeon: unit dari gift Natal bisa dimainkan, AFK Mode menyala otomatis, dan REBIRTH serta kode bisa dari dalam", "Dungeon: wave-mu tetap ada setelah update"],
        en: ["DOUBLE MUTATIONS: back to x500, and they now raise damage and health in dungeons", "KG: the cap is gone, so income keeps growing past 100K Kg", "GEMS: tradeable in any amount", "Grades: S and up drop more often", "Dungeons: Christmas gift units are playable, AFK Mode is on by default, and REBIRTH and codes work from inside", "Dungeons: you keep your wave after an update"],
      },
      id: ["DOUBLE MUTATIONS dan trade GEMS", "Perbaikan besar tiga hari setelah event Natal dimulai, kebanyakan untuk dungeon."],
      en: ["DOUBLE MUTATIONS and GEMS trading", "A large round of changes three days after the festive event began, mostly for dungeons."] },
    { waktu: "2026-12-05T14:15:00Z", kode: ["20KMembers", "AnimeClips", "Enyu", "UPDATE4", "EndValley", "GemsRepeat", "GoodGradeForMe"], besar: true,
      rincian: {
        id: ["Event Natal: kumpulkan gift untuk unit, gear, dan item dungeon terbatas", "Guild System: buat guild atau bergabung", "Zone: Planet Namek City", "Dungeon: satu dungeon baru", "Mutate Machine: menggabungkan 2 mutasi jadi satu unit"],
        en: ["Festive event: collect gifts for limited units, gear and dungeon items", "Guild System: create a guild or join one", "Zone: Planet Namek City", "Dungeon: one new dungeon", "Mutate Machine: fuses 2 mutations into one unit"],
      },
      id: ["Update 4 (FESTIVE UPDATE)", "Event Natal dimulai. Developer mencatat lebih dari 85 ribu pemain hari itu."],
      en: ["Update 4 (FESTIVE UPDATE)", "The festive event began. The developer counted more than 85 thousand players that day."] },
    { waktu: "2026-12-02T14:01:00Z", kode: [],
      id: ["MINI UPDATE", "Tombol AUTO SELL di dungeon, Lucky Spins bisa dipakai banyak sekaligus, dan pity Infinity Castle memberi drop Godlike ke atas."],
      en: ["MINI UPDATE", "An AUTO SELL button in dungeons, Lucky Spins that can be used many at once, and Infinity Castle pity that gives any drop from Godlike up."] },
    { waktu: "2026-11-28T15:33:00Z", kode: ["AdminAbuse8", "CraftMachine", "SunGod", "WereFixingBugs", "HappyThanksGiving"],
      id: ["Admin Abuse 28 November", "Dimainkan lebih dari 70 ribu orang. Sehari sebelumnya ada satu kode khusus Thanksgiving."],
      en: ["28 November Admin Abuse", "Played by more than 70 thousand people. An exclusive Thanksgiving code came out the day before."] },
    { waktu: "2026-11-25T11:33:00Z", kode: ["3mMembers", "ByeBuubles", "SAAPForever", "DugeonsGrinders", "OneMoreGame", "WeLoveGems", "PlsGoodGrades"],
      id: ["Update 25 November", "Tujuh kode sekaligus, yang bertahan sekitar 2 minggu, lebih lama dari biasanya."],
      en: ["25 November update", "Seven codes at once, which lasted about 2 weeks, longer than usual."] },
    { waktu: "2026-11-21T15:45:00Z", kode: ["ThanksFor60K", "GemsHard", "DugeonLuck"],
      id: ["60 ribu pemain", "Tiga kode potion untuk dungeon setelah Admin Abuse 21 November."],
      en: ["60 thousand players", "Three dungeon potion codes after the 21 November Admin Abuse."] },
    { waktu: "2026-11-18T13:16:00Z", kode: ["BuublesGift", "DoubleDugeon", "EzGems"],
      id: ["Mini AA 18 November", "Kode pertama yang memberi boost khusus dungeon."],
      en: ["18 November Mini AA", "The first codes with boosts made for dungeons."] },
    { waktu: "2026-11-15T15:25:00Z", kode: ["Update3", "ThanksGuys", "FreeAcy", "PortalsOnTop"], besar: true,
      id: ["Update 3 (sistem dungeon)", "Tampilan game diperbarui dan dungeon hadir untuk pertama kali. Rilisnya mundur sehari karena Roblox Studio crash."],
      en: ["Update 3 (the dungeon system)", "The game got a new look and its first dungeon. The release slipped by a day because Roblox Studio crashed."] },
    { waktu: "2026-11-07T15:49:00Z", kode: ["KaidoBossBug", "Buubles", "AdminAbuse2", "Sorry"],
      id: ["Empat kode 15 menit", "Beberapa hari sebelumnya komunitas gamenya menembus 1 juta anggota dalam waktu kurang dari 14 hari."],
      en: ["Four 15-minute codes", "A few days earlier the game's community passed 1 million members in less than 14 days."] },
    { waktu: "2026-10-31T13:40:00Z", kode: ["ThanksFor500K", "BestCommunity", "AdminAbuse"], besar: true,
      id: ["UPDATE 1 dan Admin Abuse pertama", "Shadows Event, zone baru, lebih dari 17 karakter baru, rarity Primordial dan Exclusive, serta mutasi Cursed dan Transcendent."],
      en: ["UPDATE 1 and the first Admin Abuse", "The Shadows Event, a new zone, more than 17 new characters, the Primordial and Exclusive rarities, and the Cursed and Transcendent mutations."] },
    { waktu: "2026-10-25T10:22:00Z", kode: ["StealAnAnimePack", "BuubWasHere"],
      id: ["Kode pertama", "Dua kode boost 10 menit pada 25 dan 26 Oktober."],
      en: ["The first codes", "Two 10-minute boost codes on 25 and 26 October."] },
  ],
  lain: [
    {
      id: ["Kode Update 6.5 yang memberi potion", "DragonBolls, KrampusIsHere, dan UPDATE65 memberi potion di Backpack, jadi pakai di dalam raid atau dungeon. Dragon Bolls Luck bekerja di Infinite Train, Ghoul's Playground, dan Valley. Boost dari kode Update 6.5 lainnya langsung berjalan begitu kodenya dimasukkan, jadi masukkan saat kamu siap bermain."],
      en: ["Update 6.5 codes that give a potion", "DragonBolls, KrampusIsHere and UPDATE65 put a potion in your Backpack, so use it inside a raid or a dungeon. Dragon Bolls Luck works in Infinite Train, Ghoul's Playground and the Valley. The boosts from the other Update 6.5 codes start as soon as you enter the code, so enter them when you are ready to play."],
    },
    {
      id: ["STARFALL atau ECLIPSE", "Sebelum Update 6, peluang DIVINITY di kedua banner hampir sama: 0,05% di STARFALL dan 0,048% di ECLIPSE, dijumlah dari kartu unitnya. Bedanya di isi. Unit DIVINITY STARFALL punya DMG lebih tinggi untuk dungeon, sedangkan yang dari ECLIPSE menghasilkan uang lebih banyak."],
      en: ["STARFALL or ECLIPSE", "Before Update 6, the DIVINITY chance was nearly the same on both banners: 0.05% on STARFALL and 0.048% on ECLIPSE, added up from the unit cards. The units differ. STARFALL's DIVINITY units have higher DMG for dungeons, while those from ECLIPSE earn more money."],
    },
    {
      id: ["Dungeon untuk pemula", "Unit paling rendah yang bisa dibawa adalah rarity Cosmic. Wave yang lebih tinggi tidak langsung memberi hadiah lebih bagus, yang naik adalah pity-nya. Kalau dua unit digabung, taruh yang KG-nya paling besar di urutan pertama, karena grade unit itulah yang dipertahankan. Gamepass Luck juga tidak bisa ditumpuk."],
      en: ["Dungeons for beginners", "Cosmic is the lowest rarity you can bring. Higher waves do not directly give better rewards; what rises is your pity. When you merge two units, put the one with the highest KG first, because its grade is the one that stays. Luck gamepasses do not stack either."],
    },
    {
      id: ["Menggabungkan dua mutasi", "Di Mutation Machine, Permafrost dan Demonic bisa dipasang pada satu unit. Beri tiap unit satu mutasi, pilih dulu unit yang mau disimpan, lalu pilih unit kedua. Unit kedua hilang permanen, jadi pakai unit yang tidak sayang kamu lepas."],
      en: ["Putting two mutations on one unit", "The Mutation Machine can put Permafrost and Demonic on a single unit. Give each unit one mutation, select the unit you want to keep first, then select the second one. The second unit disappears for good, so use one you can afford to lose."],
    },
    {
      id: ["Awas tautan palsu", "Tim game ini berkali-kali memperingatkan soal penipuan. Gamenya tidak punya server privat, jadi semua tautan undangan server privat itu palsu. Jangan klik tautan di profil pemain lain, dan jangan menjual item dengan uang sungguhan, karena akunnya bisa diblokir permanen."],
      en: ["Watch out for fake links", "The game's team has warned about scams several times. The game has no private servers, so every private server invite link is fake. Do not click links in other players' profiles, and do not sell items for real money, because accounts can be banned permanently."],
    },
  ],
  gambar: [],
};
