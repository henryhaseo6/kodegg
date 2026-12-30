// Catatan KodeGG untuk Epic Seven. Bahan: catatan update dan pengumuman event resmi berbahasa Inggris di papan STOVE (page.onstove.com/epicseven/global/view/<nomor>),
// dibaca di browser 23 Des 2026, terutama 14670002 (8.8), 14670033 (event Desember), 14670029 (Artena's Idle Forge), 14638143, 14606225, 14571414, 14571560 (aturan
// Limited Drop Rate Up), 14606492 (Foundry), 11532282 (konten musiman), dan 14668730 (statistik World Arena). Data hero dan banner: epic-seven-karakter.mjs.
// Kode: worker/src/riwayat-e7.mjs. Kabar singkatnya juga ada di berita Steam (appid 5019180, API publik).
// epic7.onstove.com melarang ClaudeBot (robots.txt) dan api.onstove.com memakai cek bot: jangan dibaca skrip, papannya cuma lewat browser biasa.
// Epic Seven tak punya versi Indonesia: nama hero, mode, item, dan event tetap bahasa Inggris. Tak ada yang diuji di dalam game. Paket dan harga tidak dimuat.
//
// Panduan 30 Des 2026: delapan halaman topik di epic-seven-topik.mjs dan epic-seven-topik-2.mjs. Update 30 Desember dari 14699470, event tahun baru dari 14699458.
//
// Update biasanya tiap Kamis. Yang besar: tambah entri UPDATE, baris K/DROP/MYSTIC, jadwal, dan art dari video resminya.
import { arena, drop, hero, karakter, mystic, potret } from "./epic-seven-karakter.mjs";
import { topik } from "./epic-seven-topik-2.mjs";

const t = (id, en) => ({ id, en });
const papan = (no) => `https://page.onstove.com/epicseven/global/view/${no}`;

/** Satu update: kunci gambar (null = tanpa gambar), tanggal, nomor pengumuman, judul, ringkasan, hero baru, Artifact baru, lalu baris biasa. */
const versi = (kunci, tgl, no, judul, ket, { kode = [], baru = [], id = [], en = [], besar = true } = {}) => {
  const isi = (l) => baru.flatMap((n) => {
    const [, k, e, , lewat, art] = hero(n), gratis = lewat === "gratis";
    return [
      l === "id" ? `Hero 5★ baru: ${n} (${k} - ${e}), ${gratis ? "gratis dari event" : `lewat ${lewat}`}` : `New 5★ hero: ${n} (${k} - ${e}), ${gratis ? "free from an event" : `through ${lewat}`}`,
      ...(art ? [l === "id" ? `Artifact 5★ baru: ${art}` : `New 5★ Artifact: ${art}`] : []),
    ];
  });
  return {
    waktu: `${tgl}T03:00:00Z`, besar, kode, url: papan(no),
    ...(kunci ? { gambar: {
      src: `/assets/catatan/epic-seven/${kunci}.webp`, besar: `/assets/catatan/epic-seven/${kunci}-1200.webp`, lebar: 768, tinggi: 432,
      id: `Gambar resmi Epic Seven, ${judul[0]}`, en: `Official art for Epic Seven, ${judul[1]}`,
    } } : {}),
    id: [judul[0], ket[0]], en: [judul[1], ket[1]],
    rincian: { id: [...isi("id"), ...id], en: [...isi("en"), ...en] },
  };
};

const UPDATE = [
  versi(null, "2026-12-30", 14699470, ["Version 8.8, update kedua: Imprint Circuit baru", "Version 8.8, second update: new Imprint Circuit"],
    ["Imprint Circuit sekarang berlaku untuk semua hero di PvE, dan Azure Blood Dancer Ravi diumumkan untuk 7 Januari.", "The Imprint Circuit now applies to every hero in PvE, and Azure Blood Dancer Ravi is announced for 7 January."], {
      id: ["Imprint Circuit: papan Onslaught dan Mana dengan 10 node, papan lama direset dan bahannya dikembalikan", "Side Story A Soul Harboring Falsehood dan Drop Rate Up Ravi: 7 sampai 28 Januari", "Dimensional Exploration: tingkat Hard 11 sampai 15, batas Theme Level naik dari 50 ke 100, dan Rest Node memulihkan 100% Health", "Background battling: bisa mulai dengan Energy di bawah 80, dan sekarang ikut menghitung misi, termasuk Specialty Change", "Hall of Trials, God of Battle's Colosseum, dan Expedition: 31 Desember sampai 21 Januari", "Ancient Inheritance Season 19 mulai 4 Januari di Global, Foundry, dan Europe", "Guild War: skor serangan ke bangunan dengan 0 Defense ikut dihitung waktu seri", "Coin Shop, Powder of Knowledge, dan Mystic Summon berganti isi"],
      en: ["Imprint Circuit: the Onslaught and Mana boards with 10 nodes, old boards reset and refunded", "Side Story A Soul Harboring Falsehood and Ravi's Drop Rate Up: 7 to 28 January", "Dimensional Exploration: Hard difficulties 11 to 15, the Theme Level cap goes from 50 to 100, and Rest Nodes heal 100% Health", "Background battling: can start with less than 80 Energy, and now counts towards missions, including Specialty Change", "Hall of Trials, God of Battle's Colosseum and Expedition: 31 December to 21 January", "Ancient Inheritance Season 19 starts on 4 January on Global, Foundry and Europe", "Guild War: attack score against buildings with 0 Defense now counts in a draw", "New contents for the Coin Shop, Powder of Knowledge and Mystic Summon"],
    }),
  versi("nil", "2026-12-17", 14670002, ["Nil dan event musim dingin", "Nil and the winter event"],
    ["Nil datang lewat Drop Rate Up, bersama event harian yang selesai 31 Desember.", "Nil arrives through Drop Rate Up, together with a daily event that ends on 31 December."], {
      baru: ["Nil"],
      id: ["Have a Warm Winter with Nil: misi harian memberi Leif dan Fluffy Socks untuk ditukar di Nil's Gift Exchange", "Video perkenalan Nil di dalam game: Leif ×1"],
      en: ["Have a Warm Winter with Nil: daily missions give Leif and Fluffy Socks to spend at Nil's Gift Exchange", "Nil's preview video in the game: Leif ×1"],
    }),
  versi("ashen-apocalypse", "2026-12-10", 14670002, ["Version 8.8: Ashen Apocalypse", "Version 8.8: Ashen Apocalypse"],
    ["Episode 6 berlanjut, elemen baru Aether hadir, dan Psyche jadi hero Aether pertama.", "Episode 6 continues, the new element Aether arrives, and Psyche is the first Aether hero."], {
      kode: ["E7_12PSYKE10"], baru: ["Psyche"],
      id: ["Cerita: Episode 6 Part 2, Ashen Apocalypse, chapter 5 sampai 9, dengan pertarungan dua tim", "Elemen Aether: lemah lawan Fire, Ice, dan Earth, tapi unggul lawan elemen Moonlight", "Moonlight Summon berganti nama jadi Galaxy Summon dan sekarang juga berisi hero Aether", "World Arena: Pre-Season selesai 12 Desember, lalu Spring 2027 Season mulai di hari yang sama", "Event besar: Artena's Idle Forge, buat equipment dengan set dan stat pilihanmu, sampai 11 Februari", "Sistem baru: Elimination Effect dan bongkar rune", "Exclusive Equipment untuk Ruiza dan Holiday Yufine"],
      en: ["Story: Episode 6 Part 2, Ashen Apocalypse, chapters 5 to 9, with two-team battles", "The Aether element: weak against Fire, Ice and Earth, but strong against the Moonlight elements", "Moonlight Summon is renamed Galaxy Summon and now also includes Aether heroes", "World Arena: the Pre-Season ends on 12 December and the Spring 2027 Season starts the same day", "Big event: Artena's Idle Forge, craft equipment with the set and stats you choose, until 11 February", "New systems: Elimination Effect and rune dismantling", "Exclusive Equipment for Ruiza and Holiday Yufine"],
    }),
  versi("cecilia", "2026-11-19", 14638143, ["Version 8.7, update kedua", "Version 8.7, second update"],
    ["The Call of Chaos Season 2 dibuka, dan Bunny Girl Maid Cecilia menyusul seminggu kemudian.", "The Call of Chaos Season 2 opens, and Bunny Girl Maid Cecilia follows a week later."], {
      baru: ["Bunny Girl Maid Cecilia"],
      id: ["The Call of Chaos Season 2: 19 November sampai 10 Desember, untuk Account Rank 20 ke atas", "Notos, Boss Arunka, New Moon Luna, dan Mediator Kawerik di Mystic Summon", "Hadiah cerita baru: Leif ×5 dari chapter pertama tiap Episode", "Exclusive Equipment untuk Bystander Hwayoung dan Requiem Roana, plus penyesuaian balance"],
      en: ["The Call of Chaos Season 2: 19 November to 10 December, for Account Rank 20 and up", "Notos, Boss Arunka, New Moon Luna and Mediator Kawerik in Mystic Summon", "New story rewards: Leif ×5 for the first chapter of each Episode", "Exclusive Equipment for Bystander Hwayoung and Requiem Roana, plus balance changes"],
    }),
  versi("steam", "2026-10-29", 14606225, ["Version 8.7 dan rilis Steam", "Version 8.7 and the Steam launch"],
    ["Epic Seven dibuka di Steam bersama server baru Foundry, dan dua hero Bunny Girl bergabung.", "Epic Seven opens on Steam with the new Foundry server, and two Bunny Girl heroes join."], {
      baru: ["Bunny Girl Great Detective Moro", "Bunny Girl Mafia Yufine"],
      id: ["Rilis di Steam, dengan server Foundry untuk akun baru", "Special Side Story: Secret Rabbit♥Hole, sampai 10 Desember", "Dukungan controller", "Coin Shop: pilihan hero dari 3 jadi 5, batas MolaGora dari 2 jadi 10"],
      en: ["Steam launch, with the Foundry server for new accounts", "Special Side Story: Secret Rabbit♥Hole, until 10 December", "Controller support", "Coin Shop: hero choices go from 3 to 5, and the MolaGora limit from 2 to 10"],
    }),
  versi("mei-lin", "2026-10-08", 14571414, ["Mei Lin", "Mei Lin"],
    ["Hero ketiga dari kolaborasi Chaos Zero Nightmare, plus lawan BOT di World Arena.", "The third hero from the Chaos Zero Nightmare collaboration, plus BOT opponents in World Arena."], {
      baru: ["Mei Lin"],
      id: ["Ancient Inheritance Season 18", "World Arena sekarang punya lawan BOT", "Astral Forge bisa berjalan otomatis lewat Auto-Proceed", "Exclusive Equipment untuk Aki dan Midnight Gala Lilias"],
      en: ["Ancient Inheritance Season 18", "World Arena now has BOT opponents", "Astral Forge can run on its own with Auto-Proceed", "Exclusive Equipment for Aki and Midnight Gala Lilias"],
    }),
  versi("chaos-zero-nightmare", "2026-09-17", 14524321, ["Kolaborasi Chaos Zero Nightmare", "Chaos Zero Nightmare collaboration"],
    ["Renoa dibagikan gratis, Haru datang lewat Limited Drop Rate Up, dan Dimensional Exploration dibuka.", "Renoa is given away for free, Haru arrives through Limited Drop Rate Up, and Dimensional Exploration opens."], {
      kode: ["EPICWITHCZN"], baru: ["Renoa", "Haru"],
      id: ["Kolaborasinya berjalan 17 September sampai 29 Oktober", "Konten baru: Dimensional Exploration, dengan Bridge sampai Lv. 5", "Special★Mystic Summon: pilih satu hero Moonlight lama, sampai 8 Oktober"],
      en: ["The collaboration ran from 17 September to 29 October", "New content: Dimensional Exploration, with a Bridge that goes up to Lv. 5", "Special★Mystic Summon: choose one older Moonlight hero, until 8 October"],
    }),
  versi("politis", "2026-09-03", 14488766, ["Uncharted Pioneer Politis", "Uncharted Pioneer Politis"],
    ["Politis versi baru datang dengan Artifact Ranger sendiri.", "A new version of Politis arrives with her own Ranger Artifact."], { baru: ["Uncharted Pioneer Politis"], besar: false }),
  versi("lisette", "2026-08-27", 14428517, ["Paradise Lost dan Lisette", "Paradise Lost and Lisette"],
    ["Cerita Kayron, hero Moonlight Lisette, dan mode World Arena baru The Call of Chaos.", "Kayron's story, the Moonlight hero Lisette, and the new World Arena mode The Call of Chaos."], {
      baru: ["Lisette"],
      id: ["Side Episode: Kayron, Paradise Lost, chapter 1 sampai 3", "Mode baru The Call of Chaos: 3 lawan 3, hancurkan Sentinel lawan", "Artifact Land of Lingering Light dari event Shining Moments", "Thief Class Summon selama seminggu"],
      en: ["Side Episode: Kayron, Paradise Lost, chapters 1 to 3", "New mode The Call of Chaos: 3 against 3, destroy the enemy Sentinel", "The Artifact Land of Lingering Light from the Shining Moments event", "Thief Class Summon for one week"],
    }),
  versi(null, "2026-07-23", 14059811, ["Aube", "Aube"],
    ["Hero limited musim panas kedua, bersama minggu ke-5 Special Side Story.", "The second limited summer hero, together with week 5 of the Special Side Story."], { baru: ["Aube"], besar: false }),
  versi("elvira", "2026-07-16", 13984282, ["Tidal Rift Elvira", "Tidal Rift Elvira"],
    ["Elvira versi Moonlight masuk Mystic Summon, dan Ancient Inheritance mulai musim baru.", "A Moonlight version of Elvira joins Mystic Summon, and Ancient Inheritance starts a new season."], {
      baru: ["Tidal Rift Elvira"],
      id: ["Ancient Inheritance Season 17", "World Arena Tournament tiap Sabtu dan Minggu", "Exclusive Equipment untuk Little Queen Charlotte dan Faithless Lidica"],
      en: ["Ancient Inheritance Season 17", "World Arena Tournament every Saturday and Sunday", "Exclusive Equipment for Little Queen Charlotte and Faithless Lidica"],
    }),
  versi("fumyr", "2026-06-25", 13753112, ["Update musim panas", "Summer update"],
    ["Eye of the Abyss Fumyr membuka musim panas, dengan cerita spesial yang terbit tiap minggu.", "Eye of the Abyss Fumyr opens the summer, with a special story released every week."], {
      kode: ["E7SUMMERGIFT26"], baru: ["Eye of the Abyss Fumyr"],
      id: ["Special Side Story: Show Me What Lies Within, 6 bagian, sampai 6 Agustus", "Event Lucky Dash sampai 27 Agustus"],
      en: ["Special Side Story: Show Me What Lies Within, 6 parts, until 6 August", "Lucky Dash event until 27 August"],
    }),
  versi("ludwig", "2026-06-11", 13609886, ["Aubade Ludwig", "Aubade Ludwig"],
    ["Ludwig versi baru datang dengan Artifact Ranger sendiri.", "A new version of Ludwig arrives with his own Ranger Artifact."], { baru: ["Aubade Ludwig"], besar: false }),
  versi("rhianna-luciella", "2026-06-04", 13526329, ["Rhianna and Luciella", "Rhianna and Luciella"],
    ["Hero Moonlight berpasangan, dengan ceritanya sendiri dan musim baru Otherworld Breach.", "A Moonlight hero duo, with their own story and a new Otherworld Breach season."], {
      baru: ["Rhianna and Luciella"],
      id: ["Moonlight Side Story: One Butterfly's Afterdream, sampai 2 Juli", "Otherworld Breach Season 3, dengan 2 set equipment baru", "Artifact baru: Butterfly's Baptism", "Exclusive Equipment untuk Lua dan Saria"],
      en: ["Moonlight Side Story: One Butterfly's Afterdream, until 2 July", "Otherworld Breach Season 3, with 2 new equipment sets", "New Artifact: Butterfly's Baptism", "Exclusive Equipment for Lua and Saria"],
    }),
  versi("ivana", "2026-05-21", 13395416, ["Ivana", "Ivana"],
    ["Soul Weaver Fire baru, dengan Artifact Excommunicant's Censer.", "A new Fire Soul Weaver, with the Artifact Excommunicant's Censer."], { baru: ["Ivana"], besar: false }),
  versi(null, "2026-05-14", 13328373, ["God of Battle's Colosseum", "God of Battle's Colosseum"],
    ["Mode PvE baru dan Glory Index untuk akun yang sudah jauh.", "A new PvE mode, and the Glory Index for accounts that are far along."], {
      kode: ["NEWERA_E7_TY_HEIRS"],
      id: ["Mode PvE baru: God of Battle's Colosseum", "Glory Index terbuka di Account Rank 60", "Side Story: Secrets of the Rosamore Mansion, sampai 4 Juni", "Exclusive Equipment untuk Pirate Captain Flan dan Commander Pavel"],
      en: ["New PvE mode: God of Battle's Colosseum", "The Glory Index opens at Account Rank 60", "Side Story: Secrets of the Rosamore Mansion, until 4 June", "Exclusive Equipment for Pirate Captain Flan and Commander Pavel"],
    }),
  versi("estelle", "2026-04-30", 13177696, ["Estelle", "Estelle"],
    ["Knight Earth baru, dengan Artifact With a Little Friend.", "A new Earth Knight, with the Artifact With a Little Friend."], { baru: ["Estelle"], besar: false }),
  versi("salome", "2026-04-23", 13101810, ["Episode 6: Dirge of the End", "Episode 6: Dirge of the End"],
    ["Episode baru dimulai, dan Salome masuk Mystic Summon.", "A new Episode begins, and Salome joins Mystic Summon."], {
      kode: ["E7_15_SPR_RELAY", "RLY_E7_16_SPRING", "SPRING_17_E7_RLY", "E7_RLY_18_SPR", "SPR_19_RELAY_E7", "RELAY_E7_20_SPRING", "GIFT_SPR_21_RLY_E7", "22E7_GIFT_SPRING"], baru: ["Salome"],
      id: ["Cerita: Episode 6 Part 1, Dirge of the End, chapter 1 sampai 4", "Seminggu sebelumnya ada 8 kode harian, masing-masing cuma berlaku 3 hari"],
      en: ["Story: Episode 6 Part 1, Dirge of the End, chapters 1 to 4", "The week before had 8 daily codes, each valid for only 3 days"],
    }),
  versi("new-era", "2026-04-02", 12595027, ["NEW ERA", "NEW ERA"],
    ["Update besar yang memudahkan pemain baru dan yang kembali, dengan jalur hadiah Milestone of Radiance.", "A big update that makes things easier for new and returning players, with the Milestone of Radiance reward path."], {
      kode: ["NEW_ERA_GIFT0402"], baru: ["Perfumer Byblis"],
      id: ["Milestone of Radiance: jalur misi yang menuntun progres akun", "Soul Rank mulai Rank 70, maksimal 20, dengan Imprint Circuit", "Equipment Bulk Enhancement: tingkatkan sampai 16 equipment sekaligus", "Grace of Growth: slot kedua gratis, cooldown dari 72 jam jadi 24 jam", "Ancient Inheritance Season 16 dan Side Story Portrait of a Lingering Fragrance", "Exclusive Equipment untuk Birgitta dan Hecate"],
      en: ["Milestone of Radiance: a mission path that guides your account's progress", "Soul Rank from Rank 70, up to 20, with the Imprint Circuit", "Equipment Bulk Enhancement: enhance up to 16 pieces at once", "Grace of Growth: the second slot is free, and the cooldown drops from 72 hours to 24 hours", "Ancient Inheritance Season 16 and the Side Story Portrait of a Lingering Fragrance", "Exclusive Equipment for Birgitta and Hecate"],
    }),
  versi("notos", "2026-03-19", 12449965, ["Notos", "Notos"],
    ["Knight Moonlight yang sampai musim lalu masih sering diblokir di World Arena.", "A Moonlight Knight who was still banned often in World Arena last season."], { baru: ["Notos"], besar: false }),
  versi("coli", "2026-03-12", 12378124, ["Tactical Archetype Coli", "Tactical Archetype Coli"],
    ["Coli versi baru, event Monolith Showdown, dan perbaikan Guild.", "A new version of Coli, the Monolith Showdown event, and Guild improvements."], {
      baru: ["Tactical Archetype Coli"],
      id: ["Monolith Showdown: Reaching for Godhood, sampai 2 April", "Guild Mastery dan perbaikan Guild", "Exclusive Equipment untuk Top Model Luluca dan Lone Crescent Bellona"],
      en: ["Monolith Showdown: Reaching for Godhood, until 2 April", "Guild Mastery and other Guild improvements", "Exclusive Equipment for Top Model Luluca and Lone Crescent Bellona"],
    }),
  versi("ruiza", "2026-02-19", 12120925, ["Ruiza dan Strategic Archive", "Ruiza and Strategic Archive"],
    ["Mode Strategic Archive hadir, dan Drop Rate Up mulai memberi hadiah dari jumlah summon.", "Strategic Archive arrives, and Drop Rate Up starts giving rewards for the number of summons."], {
      kode: ["E7_MONOLITH0219", "DIENE_GIFT0219"], baru: ["Ruiza"],
      id: ["Konten baru: Strategic Archive", "Total Summon Count Reward di semua Drop Rate Up hero Covenant", "Orbis Gladiatorium: Call of the Heavens, sampai 2 April", "Friendship Summon dihapus"],
      en: ["New content: Strategic Archive", "Total Summon Count Reward on every Covenant hero Drop Rate Up", "Orbis Gladiatorium: Call of the Heavens, until 2 April", "Friendship Summon is removed"],
    }),
  versi("iseria", "2026-02-05", 12023630, ["Monarch of the Sword Iseria", "Monarch of the Sword Iseria"],
    ["Iseria versi Moonlight masuk Mystic Summon.", "A Moonlight version of Iseria joins Mystic Summon."], { baru: ["Monarch of the Sword Iseria"], besar: false }),
  versi("aki", "2026-01-08", 11721109, ["Aki dan dua set baru", "Aki and two new sets"],
    ["Warrior Fire baru, bersama Warfare Set dan Pursuit Set.", "A new Fire Warrior, along with the Warfare Set and the Pursuit Set."], {
      baru: ["Aki"],
      id: ["Warfare Set (4 buah): Health +20% dan reset cooldown skill di awal pertarungan", "Pursuit Set (2 buah): additional damage +20%", "Musim baru Otherworld Breach dan Rift", "Exclusive Equipment untuk Disciplinary Prefect Aria dan Successor Taeyou"],
      en: ["Warfare Set (4 pieces): Health +20% and skill cooldowns reset when a battle starts", "Pursuit Set (2 pieces): additional damage +20%", "New seasons of Otherworld Breach and Rift", "Exclusive Equipment for Disciplinary Prefect Aria and Successor Taeyou"],
    }),
  versi("diene", "2026-01-01", 11646395, ["Shepherd of the Dark Diene", "Shepherd of the Dark Diene"],
    ["Hero Moonlight pertama tahun 2026, yang win rate-nya paling tinggi di antara pilihan teratas musim lalu.", "The first Moonlight hero of 2026, with the highest win rate among last season's top picks."], { kode: ["2026WITHEPIC7"], baru: ["Shepherd of the Dark Diene"], besar: false }),
];

export default {
  halaman: {
    topik: t("Tim, Abyss, Hunt & Event", "Teams, Abyss, Hunts & Events"),
    update: t(
      "Isi tiap update besar Epic Seven sepanjang 2026: hero dan Artifact baru, cerita, mode, dan kodenya.",
      "What came with every big Epic Seven update in 2026: new heroes and Artifacts, story, modes and codes.",
    ),
    panduan: t(
      "Pemain baru, tim Wyvern dan Abyss 1-120, equipment, Imprint Circuit baru, World Arena, dan jadwal Januari.",
      "New players, Wyvern and Abyss 1-120 teams, gear, the new Imprint Circuit, World Arena and the January schedule.",
    ),
  },
  diperbarui: "2026-12-30T16:32:00Z",
  revisi: [
    { waktu: "2026-12-30T16:32:00Z", di: ["panduan"], id: "Delapan halaman topik baru, dari langkah pertama sampai tim Abyss 120 dan PvP. Jadwal event, banner, dan toko diganti ke Januari 2027.", en: "Eight new topic pages, from the first steps to Abyss 120 teams and PvP. The event, banner and shop schedules now cover January 2027." },
  ],
  kelas: {
    topik: true,
    judul: t("Panduan per topik", "Guides by topic"),
    ket: t("Halaman yang lebih rinci, dengan tim, langkah, dan gambar.", "More detailed pages, with teams, steps and pictures."),
  },
  gambarAtas: { src: "/assets/catatan/epic-seven-atas.webp", besar: "/assets/catatan/epic-seven-atas-1200.webp", lebar: 768, tinggi: 432 },
  gambarMilik: "Smilegate",
  gambarAsal: t("dari video di channel YouTube resminya, potret hero resmi, dan Discord resminya", "comes from videos on its official YouTube channel, official hero portraits and the official Discord"),
  ringkas: t(
    "Epic Seven adalah RPG giliran bergaya anime dari Smilegate yang berulang tahun ke-8 pada Agustus 2026, dan dibuka di Steam sejak 29 Oktober. Version 8.8 berjalan sejak 10 Desember 2026, dengan elemen baru Aether. Update keduanya datang 30 Desember dan merombak Imprint Circuit. Hampir semua kodenya punya batas waktu, jadi tukar secepatnya.",
    "Epic Seven is an anime-style turn-based RPG by Smilegate that turned 8 in August 2026 and opened on Steam on 29 October. Version 8.8 has been running since 10 December 2026, with the new element Aether. Its second update came on 30 December and reworked the Imprint Circuit. Almost every code has an end date, so redeem quickly.",
  ),
  mendatang: [
    {
      sampai: "2026-12-31T02:59:00Z",
      id: ["Habiskan Fluffy Socks sebelum 31 Desember", "Nil's Gift Exchange tutup pukul 09.59 WIB bersama eventnya, tanpa masa tenggang. Bantuan pemain baru di server Foundry juga selesai di jam yang sama."],
      en: ["Spend your Fluffy Socks before 31 December", "Nil's Gift Exchange closes at 02:59 UTC together with the event, with no grace period. The starter support on the Foundry server ends at the same time."],
    },
    {
      sampai: "2027-01-07T02:59:00Z",
      id: ["Psyche, Nil, dan Golden Destiny selesai 7 Januari", "Ketiganya tutup pukul 09.59 WIB. Misi Psyche's Revelation dan Emoji Psyche juga cuma bisa diambil sampai saat itu."],
      en: ["Psyche, Nil and Golden Destiny end on 7 January", "All three close at 02:59 UTC. The Psyche's Revelation missions and the Psyche Emoji can only be claimed until then."],
    },
    {
      sampai: "2027-01-04T10:00:00Z",
      id: ["Ancient Inheritance Season 19 mulai 4 Januari", "Global dan Foundry pukul 17.00 WIB, Europe pukul 10.00 WIB. Guild-mu butuh 16 anggota."],
      en: ["Ancient Inheritance Season 19 starts on 4 January", "Global and Foundry at 10:00 UTC, Europe at 03:00 UTC. Your guild needs 16 members."],
    },
    {
      sampai: "2027-01-28T02:59:00Z",
      id: ["Azure Blood Dancer Ravi, 7 sampai 28 Januari", "Hero Ice Thief baru dengan Artifact Cold Blood That Swallowed the Sun. Side story-nya terbuka sesudah Episode 6 Stage 5-8, dan tombol Go to Story memberi 1 Leif."],
      en: ["Azure Blood Dancer Ravi, 7 to 28 January", "A new Ice Thief with the Artifact Cold Blood That Swallowed the Sun. The side story opens after Episode 6 Stage 5-8, and the Go to Story button gives 1 Leif."],
    },
    {
      sampai: "2027-01-21T02:59:00Z",
      id: ["Event tahun baru, 1 sampai 21 Januari", "Record of a Bright Beginning memberi 1.000 skystone di hari ke-14. Mulai paling lambat 7 Januari supaya semuanya terkumpul."],
      en: ["New Year events, 1 to 21 January", "Record of a Bright Beginning gives 1,000 skystones on day 14. Start by 7 January to collect everything."],
    },
  ],
  ejaan: [],
  ditolak: t(
    "Halaman kuponnya meminta server dan Membership Number, bukan Account No. Nomornya ada di Settings, Account Settings, lalu Account Management. Tiap kode cuma bisa dipakai sekali, dan hadiahnya masuk ke mailbox di dalam game dengan batas ambil. Kalau tetap ditolak, biasanya masa berlakunya sudah lewat.",
    "The coupon page asks for your server and Membership Number, not your Account No. You'll find the number under Settings, Account Settings, then Account Management. Each code works only once, and the reward goes to your in-game mailbox, where it expires if you don't collect it. If it is still rejected, it has usually expired.",
  ),
  // Halaman /karakter/ (lib/halaman-game.mjs).
  karakter: {
    topik: t("Hero Baru & Riwayat Banner", "New Heroes & Banner History"),
    ket: t(
      "Semua hero Epic Seven yang keluar tahun 2026, riwayat Drop Rate Up dan Mystic Summon, serta hero teratas World Arena.",
      "Every Epic Seven hero released in 2026, the Drop Rate Up and Mystic Summon history, and the top World Arena picks.",
    ),
    tabel: [
      {
        judul: t("Hero 5★ baru tahun 2026", "New 5★ heroes in 2026"),
        ket: t(
          "Yang terbaru di atas. Light dan Dark adalah elemen Moonlight. Aether baru dipakai Psyche.",
          "Newest first. Light and Dark are the Moonlight elements. Psyche is the only Aether hero so far.",
        ),
        kolom: { id: ["Hero", "Kelas", "Elemen", "Keluar", "Lewat"], en: ["Hero", "Class", "Element", "Released", "Through"] },
        data: { id: karakter("id"), en: karakter("en") }, ikon: { url: potret, kolom: [0] },
      },
      {
        judul: t("Hero yang paling sering dipilih di World Arena", "Most picked heroes in World Arena"),
        ket: t(
          "Statistik resmi Fall 2026 Season dari liga Champion ke atas. Lisette jarang terpilih karena sudah diblokir sebelum mulai di 76,8% pertandingan. Hero baru dan perubahan balance bisa menggeser angkanya di musim Spring 2027.",
          "Official statistics for the Fall 2026 Season, Champion league and above. Lisette is rarely picked because 76.8% of matches pre-ban her. New heroes and balance changes can shift these numbers in the Spring 2027 Season.",
        ),
        kolom: { id: ["Hero", "Dipilih", "Diblokir", "Win rate"], en: ["Hero", "Pick", "Ban", "Win rate"] },
        data: { id: arena("id"), en: arena("en") }, ikon: { url: potret, kolom: [0] },
      },
      {
        judul: t("Riwayat Drop Rate Up 2026", "Drop Rate Up history for 2026"),
        ket: t(
          "Hero baru dan limited berjalan tiga minggu, rerun satu minggu. Semuanya selesai pukul 02:59 UTC di hari terakhir. Class Summon tidak masuk tabel: Knight 13 Agustus, Soul Weaver 20 Agustus, dan Thief 27 Agustus.",
          "New and limited heroes run for three weeks, reruns for one. They all end at 02:59 UTC on the last day. Class Summons are not in the table: Knight on 13 August, Soul Weaver on 20 August and Thief on 27 August.",
        ),
        kolom: { id: ["Hero", "Artifact", "Tanggal", "Jenis"], en: ["Hero", "Artifact", "Dates", "Type"] },
        data: { id: drop("id"), en: drop("en") }, ikon: { url: potret, kolom: [0] },
      },
      {
        judul: t("Riwayat Mystic Summon 2026", "Mystic Summon history for 2026"),
        ket: t(
          "Hero Moonlight dan Aether yang dinaikkan di tiap periode. Hero Moonlight baru biasanya tampil sendirian, dan di sela-selanya ada empat hero lama.",
          "The Moonlight and Aether heroes featured in each period. A new Moonlight hero is usually featured alone, with four older heroes in between.",
        ),
        kolom: { id: ["Tanggal", "Hero 5★", "Hero 4★"], en: ["Dates", "5★ heroes", "4★ hero"] },
        data: { id: mystic("id"), en: mystic("en") },
      },
    ],
    sumber: {
      url: "https://page.onstove.com/epicseven/global",
      id: ["Hero, banner, dan statistik dari pengumuman resminya. Kabar terbaru ada di", "papan resmi Epic Seven di STOVE"],
      en: ["Heroes, banners and statistics come from the official notices. The latest news is on the", "official Epic Seven board on STOVE"],
    },
  },
  angka: [
    ...topik,
    {
      judul: t("Jawaban cepat", "Quick answers"),
      ket: t("Yang paling sering ditanyakan di Discord resminya. Tiap jawaban punya halaman lengkapnya.", "What players ask most on the official Discord. Each answer has a full page."),
      baris: [
        { nama: t("Tim pertama untuk akun baru?", "First team for a new account?"), id: "Brieg, Tamarinne, Fenne, dan Arbiter Vildred. Tiga di antaranya gratis. Fenne harus di-summon dengan Covenant Bookmark.", en: "Brieg, Tamarinne, Fenne and Arbiter Vildred. Three of them are free. Fenne has to be summoned with Covenant Bookmarks.", kelas: "beginner" },
        { nama: t("Pilih siapa di Moonlight Blessing?", "Who to pick in Moonlight Blessing?"), id: "Arbiter Vildred untuk PvE, Dark Corvus untuk Guild War, atau Ruele of Light untuk PvP.", en: "Arbiter Vildred for PvE, Dark Corvus for Guild War, or Ruele of Light for PvP.", kelas: "hero-picks" },
        { nama: t("Tim gratis untuk Wyvern 13?", "A free team for Wyvern 13?"), id: "Brieg, Furious, Muwi, dan Fenne. Dengan equipment yang layak, satu pertarungan selesai dalam 2-3 menit.", en: "Brieg, Furious, Muwi and Fenne. With decent gear, one fight takes 2-3 minutes.", kelas: "hunts" },
        { nama: t("Buat apa di Artena's Idle Forge?", "What to make in Artena's Idle Forge?"), id: "Equipment sisi kanan yang bisa dipakai banyak hero, sebaiknya kalung atau sepatu tank dengan set Immunity.", en: "A right-side piece many heroes can use, preferably a tank necklace or boots with the Immunity set.", kelas: "gear" },
        { nama: t("Buntu di Abyss 92?", "Stuck on Abyss 92?"), id: "Hapus barrier Tywin dengan dua Arky, atau satu Arky dan satu Poison.", en: "Remove Tywin's barrier with two Arkys, or one Arky and one Poison.", kelas: "abyss" },
        { nama: t("Apa yang berubah di Imprint Circuit?", "What changed in the Imprint Circuit?"), id: "Efeknya berlaku untuk semua hero di PvE, dan tiap papan cukup 10 node. Papan lama sudah direset.", en: "Its effects apply to all heroes in PvE, and each board needs only 10 nodes. Old boards were reset.", kelas: "endgame-pve" },
        { nama: t("Bagaimana melawan Psyche?", "How do I beat Psyche?"), id: "Blokir dia di World Arena, atau bawa beberapa penyerang Fire, Ice, dan Earth.", en: "Ban her in World Arena, or bring several Fire, Ice and Earth attackers.", kelas: "pvp" },
        { nama: t("Skystone untuk apa?", "What are skystones for?"), id: "Refresh Secret Shop, bukan Energy. Rata-rata sekitar 70 skystone per Covenant Summon.", en: "Secret Shop refreshes, not Energy. It averages about 70 skystones per Covenant Summon.", kelas: "resources" },
      ],
    },
    {
      judul: t("Event yang sedang berjalan", "Events running now"),
      ket: t("Dari pengumuman resmi. Jam dalam WIB.", "From the official notices. All times are in UTC."),
      baris: [
        { nama: "Artena's Idle Forge", id: "Sampai 11 Februari, 09.59. Kamu punya 6 minggu sejak login pertama, plus 1 minggu untuk mengambil sisanya. Tempa equipment pesanan dengan blueprint, set, dan stat pilihanmu, langsung +15.", en: "Until 11 February, 02:59. You get 6 weeks from your first login, plus 1 week to collect what is left. Craft special orders with the blueprint, set and stats you choose, already at +15." },
        { nama: "Psyche's Revelation", id: "Sampai 7 Januari, 09.59. Misi untuk pemilik Psyche: 15 Rare dan 10 Epic Catalyst Selection Chest di Lv. 60, MolaGora ×35 di 6★, dan Gold Transmit Stone ×10 di skill +15.", en: "Until 7 January, 02:59. Missions for Psyche owners: 15 Rare and 10 Epic Catalyst Selection Chests at Lv. 60, MolaGora ×35 at 6★ and Gold Transmit Stone ×10 at +15 skills." },
        { nama: "Golden Destiny", id: "Sampai 7 Januari, 09.59. Undian dengan Mystic Medal, yang pertama gratis. Hadiah yang sudah keluar tidak muncul lagi, jadi semuanya habis dalam 25 kali, lalu dapat Mystic Medal ×500.", en: "Until 7 January, 02:59. Draws that cost Mystic Medals, with the first one free. Rewards you already got don't repeat, so everything is yours after 25 draws, plus Mystic Medal ×500." },
        { nama: "New Year Play", id: "1 Januari, mulai reset harian servermu, sampai 21 Januari, 09.59. Kumpulkan sampai 720 poin per hari untuk Leif dan charm.", en: "1 January, from your server's daily reset, to 21 January, 02:59. Collect up to 720 points a day for Leifs and charms." },
        { nama: "Record of a Bright Beginning", id: "1 Januari, mulai reset harian servermu, sampai 21 Januari, 09.59. Satu cap per hari sampai 14, dan cap terakhir memberi 1.000 skystone.", en: "1 January, from your server's daily reset, to 21 January, 02:59. One stamp a day up to 14, and the last one gives 1,000 skystones." },
        { nama: "Seasonal Battle Content", id: "31 Desember, 10.00 sampai 21 Januari, 09.59: Hall of Trials, God of Battle's Colosseum, dan Expedition.", en: "31 December, 03:00 to 21 January, 02:59: Hall of Trials, God of Battle's Colosseum and Expedition." },
        { nama: "Guild War 2026-3", id: "Musimnya selesai 23 Januari, 09.59.", en: "The season ends on 23 January, 02:59." },
      ],
    },
    {
      judul: t("Full Buffs dan reset per server", "Full Buffs and resets by server"),
      ket: t("Dari pengumuman resmi, dalam WIB. Full Buffs berisi 2x rune, gold +30%, dan bahan craft Hunt +50%. Event 77 summon gratis selesai 31 Desember.", "From the official notices, in UTC. Full Buffs give 2x runes, +30% gold and +50% Hunt craft materials. The event with 77 free summons ends on 31 December."),
      baris: [
        { nama: t("Korea, Asia, dan Japan", "Korea, Asia and Japan"), id: "Full Buffs sampai 5 Januari, 00.59 WIB. Reset harian 01.00 WIB.", en: "Full Buffs until 4 January, 17:59 UTC. Daily reset at 18:00 UTC." },
        { nama: "Europe", id: "Full Buffs sampai 5 Januari, 09.59 WIB. Reset harian 10.00 WIB.", en: "Full Buffs until 5 January, 02:59 UTC. Daily reset at 03:00 UTC." },
        { nama: t("Global dan Foundry", "Global and Foundry"), id: "Full Buffs sampai 5 Januari, 16.59 WIB. Reset harian 17.00 WIB.", en: "Full Buffs until 5 January, 09:59 UTC. Daily reset at 10:00 UTC." },
      ],
    },
    {
      judul: t("Banner sekarang dan berikutnya", "Current and upcoming banners"),
      ket: t("Dari catatan update resmi, per 30 Desember.", "From the official update notes, as of 30 December."),
      baris: [
        { nama: "Psyche (5★, Knight - Aether)", id: "Mystic Summon sampai 7 Januari, 09.59 WIB, bersama Moon Bunny Dominiel (4★). 30 summon pertama lebih murah 30%.", en: "Mystic Summon until 7 January, 02:59 UTC, together with Moon Bunny Dominiel (4★). The first 30 summons cost 30% less." },
        { nama: "Nil (5★, Soul Weaver - Earth)", id: "Drop Rate Up sampai 7 Januari, 09.59 WIB, bersama Artifact Dreamless Sleep.", en: "Drop Rate Up until 7 January, 02:59 UTC, together with the Artifact Dreamless Sleep." },
        { nama: "Azure Blood Dancer Ravi (5★, Thief - Ice)", id: "Drop Rate Up 7 Januari, 10.00 sampai 28 Januari, 09.59 WIB, bersama Artifact Cold Blood That Swallowed the Sun.", en: "Drop Rate Up from 7 January, 03:00 to 28 January, 02:59 UTC, together with the Artifact Cold Blood That Swallowed the Sun." },
        { nama: "Mystic Summon", id: "7 Januari, 10.00 sampai 21 Januari, 09.59 WIB: School Nurse Yulha, Lady of the Scales, Arbiter Vildred, dan Silver Blade Aramintha, dengan General Purrgis (4★).", en: "7 January, 03:00 to 21 January, 02:59 UTC: School Nurse Yulha, Lady of the Scales, Arbiter Vildred and Silver Blade Aramintha, with General Purrgis (4★)." },
      ],
    },
    {
      judul: t("Aturan summon", "Summon rules"),
      ket: t("Dari pengumuman resmi. Angkanya dari Limited Drop Rate Up Mei Lin, 8 Oktober 2026.", "From the official notices. The figures are from Mei Lin's Limited Drop Rate Up, 8 October 2026."),
      baris: [
        { nama: t("Jaminan hero utama", "Featured hero guarantee"), id: "Kalau 120 summon belum memberi hero utamanya, summon berikutnya pasti dia. Hitungannya kembali ke nol begitu dia didapat.", en: "If 120 summons have not given you the featured hero, the next one is guaranteed to be them. The count resets once you get them." },
        { nama: "Rate", id: "Hero utama 1% dan Artifact utama 1,05%. Hero 4★ 4,5% dan hero 3★ 41,25%. Tidak ada hero 5★ lain dan tidak ada hero Moonlight di banner ini.", en: "Featured hero 1% and featured Artifact 1.05%. 4★ heroes 4.5% and 3★ heroes 41.25%. There are no other 5★ heroes and no Moonlight heroes on this banner." },
        { nama: "Total Summon Count Reward", id: "Hadiah tambahan dari jumlah summon: Covenant Bookmark di 80 dan 110, Artifact utama di 145 dan 225, hero utama di 170 dan 200, lalu Unknown Slate di 250. Hitungannya hangus waktu bannernya selesai, dan jumlahnya bisa berbeda untuk rerun.", en: "Extra rewards for the number of summons: Covenant Bookmarks at 80 and 110, the featured Artifact at 145 and 225, the featured hero at 170 and 200, and an Unknown Slate at 250. The count expires when the banner ends, and the numbers can differ for reruns." },
        { nama: t("Limited dan bukan limited", "Limited or not"), id: "Hero dan Artifact dari Limited Drop Rate Up tidak masuk Covenant Summon sesudahnya. Limited tahun ini: Perfumer Byblis, Eye of the Abyss Fumyr, Aube, Haru, dan Mei Lin.", en: "Heroes and Artifacts from a Limited Drop Rate Up do not join Covenant Summon afterwards. This year's limited heroes: Perfumer Byblis, Eye of the Abyss Fumyr, Aube, Haru and Mei Lin." },
        { nama: "Mystic Summon", id: "Sejak 8.8 kamu memilih target jaminannya: satu hero 5★ Moonlight atau Aether, atau satu hero 4★ Moonlight.", en: "Since 8.8 you choose the target of the guarantee: one 5★ Moonlight or Aether hero, or one 4★ Moonlight hero." },
        { nama: "Galaxy Summon", id: "Nama baru Moonlight Summon. Memakai Galaxy Bookmark, dan sekarang juga berisi hero Aether.", en: "The new name of Moonlight Summon. It uses Galaxy Bookmarks and now also includes Aether heroes." },
        { nama: "Class Summon", id: "Dalam 120 summon kamu pasti dapat satu hero 5★ acak dari kelas itu.", en: "Within 120 summons you are guaranteed one random 5★ hero of that class." },
      ],
    },
    {
      judul: t("Elemen Aether", "The Aether element"),
      ket: t("Baru sejak 8.8, dari catatan update resminya.", "New since 8.8, from the official update notes."),
      baris: [
        { nama: t("Lemah dan unggul", "Weak and strong"), id: "Lemah lawan Fire, Ice, dan Earth. Unggul lawan elemen Moonlight, yaitu Light dan Dark.", en: "Weak against Fire, Ice and Earth. Strong against the Moonlight elements, Light and Dark." },
        { nama: "Aether Rune", id: "Tidak jatuh dari Spirit Altar. Gabungkan 1 Light Rune dan 1 Dark Rune di Combine Runes, atau pakai Rune Selection Chest.", en: "It does not drop from the Spirit Altar. Combine 1 Light Rune and 1 Dark Rune in Combine Runes, or use Rune Selection Chests." },
        { nama: t("Cara mendapat heronya", "How to get the heroes"), id: "Mystic Summon dan Galaxy Summon. Hero Aether tidak ada di 5★ Moonlight Hero Selector.", en: "Mystic Summon and Galaxy Summon. Aether heroes are not in the 5★ Moonlight Hero Selector." },
      ],
    },
    {
      judul: t("World Arena musim Spring 2027", "World Arena Spring 2027 Season"),
      ket: t("Dari catatan update 8.8 dan infografik resmi musim lalu.", "From the 8.8 update notes and last season's official infographic."),
      baris: [
        { nama: t("Jadwal dan syarat", "Schedule and requirements"), id: "Berjalan sejak 12 Desember, akhirnya belum diumumkan. Perlu Account Rank 60 dan 5 hero dari tiap kelas dengan bintang asli 2★ ke atas, total 30 hero.", en: "Running since 12 December, with no end date announced. You need Account Rank 60 and 5 heroes of each class with a starting grade of 2★ or higher, 30 in total." },
        { nama: "Warfare Rules", id: "Support: dapat 10 Soul di awal pertarungan. Defense: barrier sesuai level selama 2 giliran. Special: Evasion turun 30%. Resistance: Effect Resistance naik 50%.", en: "Support: gain 10 Soul at the start of battle. Defense: a barrier proportional to level for 2 turns. Special: Evasion drops by 30%. Resistance: Effect Resistance rises by 50%." },
        { nama: t("Batas liga musim lalu", "Last season's league cutoffs"), id: "Legend 3.740, Emperor 3.457, dan Warlord 2.925.", en: "Legend 3,740, Emperor 3,457 and Warlord 2,925." },
        { nama: t("Paling sering diblokir di awal", "Most pre-banned"), id: "Lisette 76,8%, Lady of the Scales 50,2%, Notos 49,6%, serta Rhianna and Luciella 48,9%, di liga Champion ke atas.", en: "Lisette 76.8%, Lady of the Scales 50.2%, Notos 49.6%, and Rhianna and Luciella 48.9%, in Champion league and above." },
      ],
    },
    {
      judul: t("Akun, server, dan Steam", "Accounts, servers and Steam"),
      ket: t("Dari pengumuman resmi dan channel bantuan di Discord resminya.", "From the official notices and the help channel on the official Discord."),
      baris: [
        { nama: t("Pilih server", "Choosing a server"), id: "Foundry adalah server baru yang dibuka 29 Oktober bersama rilis Steam. World Arena di sana cuma mempertemukan sesama pemain Foundry.", en: "Foundry is the new server that opened on 29 October with the Steam launch. World Arena there only matches Foundry players with each other." },
        { nama: "Milestone of Radiance", id: "Jalur misi untuk progres akun. Stage 5 dari Dawning Trajectory, untuk akun yang dibuat sesudah 1 Januari 2026, memberi 5★ Moonlight Hero Selector.", en: "A mission path for account progress. Stage 5 of Dawning Trajectory, for accounts created after 1 January 2026, gives a 5★ Moonlight Hero Selector." },
        { nama: "Newbie Mystic Summon", id: "Terbuka di Account Rank 30, dengan diskon 40% untuk 200 summon pertama.", en: "Opens at Account Rank 30, with 40% off the first 200 summons." },
        { nama: t("Memindah akun lama ke Steam", "Moving an old account to Steam"), id: "Pindahkan dulu di situs STOVE lewat My Info, lalu Transfer, sebelum membuka game di Steam. Semua progres ikut.", en: "Transfer it on the STOVE site first, under My Info, then Transfer, before you open the game on Steam. All progress moves with it." },
        { nama: t("Sudah terlanjur main di Steam?", "Already started on Steam?"), id: "Steam membuat akun sementara yang menghalangi pemindahan. Daftarkan akun itu di STOVE, lalu ganti login-nya atau hapus, baru pindahkan akun lama. Sesudah satu pemindahan kamu harus menunggu 3 bulan untuk yang berikutnya.", en: "Steam creates a temporary account that blocks the transfer. Register it on STOVE, then change its login or withdraw it, and transfer your old account after that. After one transfer you wait 3 months for the next." },
        { nama: t("Jangan biarkan akun Guest", "Do not stay on a Guest account"), id: "Akun Guest hilang kalau kamu ganti perangkat atau memasang ulang game. Hubungkan ke STOVE di Settings, Account Settings, lalu Account Management.", en: "A Guest account is lost when you change devices or reinstall the game. Link it to STOVE in Settings, Account Settings, then Account Management." },
        { nama: t("Salah imprint atau salah jual?", "Imprinted or sold something by mistake?"), id: "Hubungi support secepatnya, paling lama sekitar seminggu. Kata seorang pemain, pemulihannya cuma diberikan sekali.", en: "Contact support soon, within about a week. One player says they only restore things once." },
      ],
    },
    {
      judul: t("Konten musiman dan hadiahnya", "Seasonal content and rewards"),
      ket: t("Dari panduan resmi Seasonal Battle Content. Tiap konten buka tiga minggu per musim, bergantian.", "From the official Seasonal Battle Content guide. Each one is open for three weeks per season, in rotation."),
      baris: [
        { nama: "Automaton Tower", id: "25 lantai dengan lima tingkat kesulitan. Health hero terbawa ke lantai berikutnya.", en: "25 floors with five difficulty levels. Your heroes' Health carries over to the next floor." },
        { nama: "Hall of Trials", id: "Memberi Wisdom's Gaze dan Fate's Gaze untuk Exclusive Equipment.", en: "Gives Wisdom's Gaze and Fate's Gaze for Exclusive Equipment." },
        { nama: "Strategic Archive", id: "PvE bergaya PvP dengan 3 misi per stage. Tidak memakai tiket masuk.", en: "PvE in a PvP style, with 3 missions per stage. It needs no entry currency." },
        { nama: "Expedition", id: "Tiga bos per musim, masing-masing bisa dimasuki 3 kali sehari. Ambil hadiahnya dalam 24 jam.", en: "Three bosses per season, each open 3 times a day. Claim the rewards within 24 hours." },
        { nama: "Advent", id: "3 tim berisi 9 hero melawan satu bos. Dua hero atau lebih dengan elemen sama mengaktifkan Enhanced Element.", en: "3 teams with 9 heroes against one boss. Two or more heroes of the same element turn on Enhanced Element." },
        { nama: "Trial of the Constellations", id: "Pertarungan dengan syarat elemen. Hadiahnya equipment Lv. 88, Starfall Coin, dan Blessing of the Stars.", en: "Battles with element requirements. Rewards include Lv. 88 equipment, Starfall Coins and Blessing of the Stars." },
      ],
    },
    {
      judul: t("Kapan kode baru keluar", "When new codes appear"),
      ket: t("Dari kupon yang diumumkan di papan resminya sejak Agustus 2025.", "From the coupons announced on the official board since August 2025."),
      baris: [
        { nama: t("Beberapa hari sebelum update besar", "A few days before a big update"), id: "Biasanya di Developer's Express Mail atau video showcase, dan berlaku beberapa minggu sampai tiga bulan. Kode terbaru, E7_12PSYKE10, keluar 2 Desember dan berlaku sampai 11 Februari 2027, 09.59 WIB.", en: "Usually in the Developer's Express Mail or a showcase video, valid for a few weeks to three months. The newest one, E7_12PSYKE10, came out on 2 December and works until 11 February 2027, 02:59 UTC." },
        { nama: t("Kode harian", "Daily codes"), id: "Di April ada 8 kode berturut-turut yang masing-masing cuma berlaku 3 hari, dan di Agustus ada 3 kode hitung mundur ulang tahun ke-8.", en: "April had 8 codes in a row that each lasted only 3 days, and August had 3 countdown codes for the 8th anniversary." },
        { nama: t("Siaran turnamen", "Tournament broadcasts"), id: "Epic Seven World Championship dan Epic Seven Masters membagikan kode di siaran langsungnya. Masa berlakunya tidak ditulis di papan resmi, jadi tukar saat itu juga.", en: "The Epic Seven World Championship and Epic Seven Masters give out codes during their live broadcasts. The official board doesn't list their end dates, so redeem them right away." },
      ],
    },
  ],
  lain: [
    {
      id: ["Hari update", "Update datang tiap Kamis, dan yang tanpa maintenance mulai pukul 10.00 WIB. Yang terakhir dimajukan ke Rabu, 30 Desember."],
      en: ["Update day", "Updates come on Thursdays, and those without maintenance start at 03:00 UTC. The last one was moved up to Wednesday, 30 December."],
    },
    {
      id: ["Masuk halaman kupon dari dalam game", "Di Android, buka Lobby, Event, All Event Details, lalu ketuk banner Go to Enter COUPON di paling bawah. Pemain iOS memakai halaman kupon di web."],
      en: ["Opening the coupon page from the game", "On Android, open Lobby, Event, All Event Details and tap the Go to Enter COUPON banner at the very bottom. iOS players use the coupon page on the web."],
    },
  ],
  sumberUpdate: {
    url: "https://page.onstove.com/epicseven/global",
    id: ["Isi tiap update dari catatan resminya. Kabar terbaru ada di", "papan resmi Epic Seven di STOVE"],
    en: ["Each update comes from the official notes. The latest news is on the", "official Epic Seven board on STOVE"],
  },
  panduan: {
    judul: t("Panduan dan alat buatan pemain", "Guides and tools made by players"),
    ket: t("Panduan dan alat buatan pemain yang kami baca atau yang disarankan di Discord resminya.", "Guides and tools by players that we read or that the official Discord recommends."),
    daftar: [
      { nama: "New Player Progression Guide", oleh: "Moriyaism", waktu: "2026-10", url: "https://docs.google.com/document/d/1hBnmHjpPB0jGITrT0y3_UsFNRrJ8w7uKV1Gu-Uh_pwc/", id: "panduan lengkap dari akun baru sampai endgame", en: "a complete guide from a new account to the endgame", kelas: ["beginner", "hunts", "gear", "resources"] },
      { nama: "Epic Seven Abyss Guide", oleh: "Moriyaism", url: "https://docs.google.com/document/d/1WdHzBVntGs6MBY5dPs_vBsO0gr2XkfLcKrG5S7pT8HQ/", id: "tim tiap lantai Abyss, dengan video untuk banyak lantai", en: "teams for each Abyss floor, with videos for many of them", kelas: ["abyss"] },
      { nama: "New player video playlist", oleh: "Moriyaism", url: "https://youtube.com/playlist?list=PLKMHH_YTeB77zJ2Eg-pt8hQVe-66abP8z", id: "versi video dari panduan pemain barunya", en: "the new player guide in video form", kelas: ["beginner"] },
      { nama: "Abyss video playlist", oleh: "Moriyaism", url: "https://youtube.com/playlist?list=PLKMHH_YTeB76mcv8Bj2OgyRC5zLswzkgZ", id: "rekaman tiap lantai yang dibahas di panduannya", en: "recordings of the floors covered in the guide", kelas: ["abyss"] },
      { nama: "Milestone of Radiance ML5 chest & selector tier list", oleh: "Moriyaism", waktu: "2026-11", url: "https://www.youtube.com/watch?v=eGOTdbsxKWk", id: "video tentang hero mana yang diambil dari chest dan selector", en: "a video on which hero to take from chests and selectors", kelas: ["hero-picks"] },
      { nama: "Hero Journal", oleh: { id: "komunitas Discord", en: "Discord community" }, url: "https://discord.gg/S2cP2jBeMe", id: "contoh build dan tim PvE, disarankan di FAQ bantuan resmi", en: "build and PvE team examples, recommended in the official help FAQ", kelas: ["hero-picks", "endgame-pve"] },
      { nama: "CeciliaBot", oleh: { id: "buatan pemain", en: "made by players" }, url: "https://ceciliabot.github.io/", id: "database hero dan artifact, plus jadwal banner lama", en: "a hero and artifact database, plus a timeline of past banners", kelas: ["hero-picks"] },
      { nama: "E7 Speed Solver", oleh: { id: "buatan pemain", en: "made by players" }, url: "https://e7calc.xyz/speed-solver", id: "memperkirakan Speed musuh dari urutan giliran", en: "estimates enemy Speed from the turn order", kelas: ["pvp"] },
    ],
  },
  update: UPDATE,
  terjadwal: [],
  gambar: [],
};
