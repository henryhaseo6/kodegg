// Catatan KodeGG untuk Sword x Staff (Boltray). Bahan: ekspor Discord resminya (#announcements, #game-updates, #dev-log, #gift-code, #faq,
// #new-season-discussion, #guides; 24 Des 2026) dan artikel resmi di swordxstaff.boltray.com/news (196, 198, 199 = panduan pemula, 255 = FAQ PC,
// 256 = kode PC). robots.txt situsnya cuma melarang /api/. Drop rate dan bonus set disalin dari gambar pengumuman dungeon-nya.
// Bagian dari pemain (#guides) selalu ditandai sebagai pendapat pemain. Tak ada yang diuji di dalam game. Kode: worker/src/riwayat-sxs.mjs.
// Game ini tak punya versi Indonesia: nama kelas, skill, item, mode, dan event tetap bahasa Inggris. Harga pack, undian, dan nama pemenang tidak ditulis.
// Gambar kolaborasi (KONOSUBA!, Vegetables Fairy, Luo Tianyi, Tensura) tidak dipakai: karakternya milik pihak lain.
// Halaman topik (/panduan/<slug>/): sword-x-staff-topik.mjs (kelas dan build) dan sword-x-staff-topik-2.mjs, dari ekspor 30 Des 2026.
//
// Server dibuka bergantian, jadi tanggal season di sini tanggal untuk rombongan server PERTAMA (7000101 dst.).
import { topik } from "./sword-x-staff-topik-2.mjs";

const t = (id, en) => ({ id, en });
const b = (nama, id, en) => ({ nama: Array.isArray(nama) ? t(...nama) : nama, id, en });
const set = (nama) => `/assets/catatan/sword-x-staff/set-${nama}.webp`;
const KANAL = { umum: "1427172679521407056", update: "1516300871523238029" };

/** Satu update: gambar (null = tanpa), waktu pengumuman, ID pesan, judul, ringkasan, lalu rincian. */
const versi = (kunci, waktu, no, judul, ket, { kanal = "umum", kode = [], id = [], en = [], besar = true } = {}) => ({
  waktu, besar, kode, url: `https://discord.com/channels/1410146553573802088/${KANAL[kanal]}/${no}`,
  ...(kunci ? { gambar: {
    src: `/assets/catatan/sword-x-staff/${kunci}.webp`, besar: `/assets/catatan/sword-x-staff/${kunci}-1200.webp`, lebar: 768, tinggi: 432,
    id: `Gambar resmi Sword x Staff, ${judul[0]}`, en: `Official art for Sword x Staff, ${judul[1]}`,
  } } : {}),
  id: [judul[0], ket[0]], en: [judul[1], ket[1]],
  ...(id.length ? { rincian: { id, en } } : {}),
});

const UPDATE = [
  versi("pc", "2026-12-23T13:00:00Z", "1585280913711829154", ["Versi PC dibuka", "The PC client opens"],
    ["Sword x Staff bisa dimainkan di Windows dengan akun dan progress yang sama seperti di HP.", "Sword x Staff can be played on Windows with the same account and progress as on your phone."], {
      kode: ["SXSSEEYOUONPC"],
      id: ["Cuma untuk Windows x86-64. macOS, Linux, dan Windows on ARM belum didukung", "Login memakai Google atau Facebook. Akun Apple dan guest harus ditautkan dulu dari HP", "Hadiah login pertama di PC: Stellatie ×5, Bond Trinket ×2, dan Dawnium ×200, sampai 29 Desember", "Satu karakter cuma bisa online di satu perangkat"],
      en: ["Windows x86-64 only. macOS, Linux and Windows on ARM are not supported yet", "Log in with Google or Facebook. Apple and guest accounts have to be linked on your phone first", "First PC login reward: Stellatie ×5, Bond Trinket ×2 and Dawnium ×200, until 29 December", "A character can only be online on one device at a time"],
    }),
  versi("harpadia", "2026-12-19T11:52:00Z", "1583814218858102885", ["Season 4: Harpadia", "Season 4: Harpadia"],
    ["Kerajaan mainan Harpadia dibuka untuk server pertama pada 19 Desember, dengan dungeon Clockwork Spire.", "The toy kingdom Harpadia opened for the first servers on 19 December, with the Clockwork Spire dungeon."], {
      id: ["Dungeon pertama Clockwork Spire memberi Everflow Set, termasuk Clock Core dan Chrono Edge", "Tempat lain yang sudah diperlihatkan: Pirate's Plunder, Thalasson Abyss, dan Clockwork Fortress", "Monster Conquest: panggil monster dengan Destiny Fruit, atau bantu pemain lain. Monsternya bisa menjatuhkan Weapon Visage", "Companion baru: Mynn, Belric, Luther, Alice, Derrick, dan Riven", "Server Rally: server dipasangkan 1 dengan 16, 2 dengan 15, dan seterusnya, jadi kamu bisa masuk Guild di server pasanganmu dan berbagi ranking Arena", "Dev Log Desember juga menyiapkan Resource Heist, Battle Loadouts, Chat Replies, dan Contact Notes"],
      en: ["The first dungeon, Clockwork Spire, drops the Everflow Set, including the Clock Core and Chrono Edge", "Other places shown so far: Pirate's Plunder, Thalasson Abyss and Clockwork Fortress", "Monster Conquest: summon monsters with a Destiny Fruit, or help other players. The monsters can drop Weapon Visages", "New Companions: Mynn, Belric, Luther, Alice, Derrick and Riven", "Server Rally: servers are paired 1 with 16, 2 with 15 and so on, so you can join a Guild on your partner server and share the Arena rankings", "The December Dev Log also lined up Resource Heist, Battle Loadouts, Chat Replies and Contact Notes"],
    }),
  versi("starfrost-fete", "2026-12-18T10:52:00Z", "1583436914332008539", ["Starfrost Fete", "Starfrost Fete"],
    ["Event akhir tahun dengan headwear Hello, 2027 dan Visage Holly Whimsy yang gratis.", "The year-end event, with the free Hello, 2027 headwear and Holly Whimsy Visage."], {
      id: ["Gratis lewat login dan toko event: headwear Hello, 2027 dan Visage Holly Whimsy", "Wonder Boxes dibuka 25 Desember. Isinya bisa Covenites, Auroral Elemental Badges, atau Summon Crystals", "Dibuka bertahap: Savage Epoch, Party Games, Starfrost Shop, dan Whimsical Mimic", "Home Chroma untuk dekorasi Natal di rumah, plus kembang api di malam tahun baru"],
      en: ["Free through sign-in and the event shop: the Hello, 2027 headwear and the Holly Whimsy Visage", "Wonder Boxes open on 25 December and can hold Covenites, Auroral Elemental Badges or Summon Crystals", "Opening in steps: Savage Epoch, Party Games, the Starfrost Shop and the Whimsical Mimic", "Home Chroma for Christmas decorations at home, plus fireworks on New Year's Eve"],
    }),
  versi("regal-lair", "2026-12-04T12:08:00Z", "1578382437396783245", ["Dungeon Regal Lair", "Regal Lair dungeon"],
    ["Dungeon terakhir Aethyris, tempat Chaos Tyrant, dengan Terrarend Set dan Holyseal Set.", "The last Aethyris dungeon and home of the Chaos Tyrant, with the Terrarend Set and Holyseal Set."], {
      id: ["Holyseal Gear cuma jatuh di kesulitan Purgatory, dengan rating B ke atas"], en: ["Holyseal Gear only drops on Purgatory difficulty, with a rating of B or better"],
    }),
  versi(null, "2026-12-01T03:03:00Z", "1577158242784514068", ["Kolaborasi Tensura", "Tensura collaboration"],
    ["That Time I Got Reincarnated as a Slime mampir 1 sampai 11 Desember, dengan Benimaru gratis dari login 7 hari.", "That Time I Got Reincarnated as a Slime visited from 1 to 11 December, with Benimaru free for 7 days of logins."], {
      kode: ["SXSTENSURA"],
      id: ["Rimuru, Shuna, dan Milim di Arcane Wheel, dengan jaminan satu yang kamu pilih sendiri", "Wheel Tickets gratis: 40 dari stage cerita, 12 dari Monster Conquest, dan 10 dari toko event"],
      en: ["Rimuru, Shuna and Milim on the Arcane Wheel, with one of your choice guaranteed", "Free Wheel Tickets: 40 from story stages, 12 from Monster Conquest and 10 from the event shop"],
    }),
  versi("sunspire", "2026-11-14T12:02:00Z", "1571133241396559924", ["Dungeon Sunspire", "Sunspire dungeon"],
    ["Menara penjaga terakhir Aethyris, dengan Solaris Set.", "The last guardian spire of Aethyris, with the Solaris Set."], { besar: false }),
  versi(null, "2026-10-30T08:31:00Z", "1565644275914641478", ["Dungeon Temple of Order", "Temple of Order dungeon"],
    ["Dibuka 3 November untuk server pertama, dengan Oathsworn Set dan bos Lord of Breach.", "Opened on 3 November for the first servers, with the Oathsworn Set and the boss Lord of Breach."], { besar: false }),
  versi("haunted-carnival", "2026-10-20T09:00:00Z", "1562702246792405079", ["Update 20 Oktober dan Haunted Carnival", "20 October update and Haunted Carnival"],
    ["Update besar menjelang Halloween, dengan Fantomon Prismora, sistem Pose, dan banyak perbaikan skill.", "A big update ahead of Halloween, with the Fantomon Prismora, the Pose system and many skill fixes."], {
      kanal: "update",
      id: ["Haunted Carnival 25 Oktober sampai 14 November: Fantomon Mumpkin gratis dari login 14 hari, plus tiga dekorasi rumah", "Fantomon Prismora: datang di hari ke-46 season Aethyris, memberi shield, heal, dan pengurang damage", "Fantomon bisa membuka chest Rare dan Epic otomatis di map", "Quick Purchase di Material Realms: beli sampai 4 jenis item sekali tekan", "Buff Conquest baru, United We Stand: damage yang diterima turun 99% di 3 giliran pertama", "Passive Play Reporting untuk pemain yang masuk pertarungan tanpa skill", "Skill dan Companion bisa disematkan, undangan tim dari orang asing bisa dibisukan"],
      en: ["Haunted Carnival, 25 October to 14 November: the Fantomon Mumpkin free for 14 days of logins, plus three home decors", "Fantomon Prismora: arrives on day 46 of the Aethyris season with shields, healing and damage reduction", "Fantomons can open Rare and Epic chests on the map by themselves", "Quick Purchase in Material Realms: buy up to 4 item types with one tap", "New Conquest buff, United We Stand: 99% less damage taken for the first 3 turns", "Passive Play Reporting for players who enter battle without skills", "Skills and Companions can be pinned, and team invites from strangers can be muted"],
    }),
  versi(null, "2026-10-12T01:55:00Z", "1559021680519811125", ["Hotpot Festival", "Hotpot Festival"],
    ["Weapon Visage Wonder Meatballs dan Wonder Konjac gratis dari login 7 hari.", "The weapon Visages Wonder Meatballs and Wonder Konjac, free for 7 days of logins."], { besar: false }),
  versi("thunderous-crusade", "2026-09-24T01:48:00Z", "1552496993010458745", ["Thunderous Crusade", "Thunderous Crusade"],
    ["Zeus datang ke Kanstein, bersama Visage Pantheon Grace yang gratis di hari pertama login.", "Zeus came to Kanstein, together with the Pantheon Grace Visage, free on the first login day."], {
      id: ["Stage cerita Thunderous Adventure memberi 20 Wheel Tickets", "Visage baru: Golden Age"], en: ["The Thunderous Adventure story stages gave 20 Wheel Tickets", "New Visage: Golden Age"],
    }),
  versi("aethyris", "2026-09-07T10:50:00Z", "1546472805137121310", ["Season 3: Aethyris", "Season 3: Aethyris"],
    ["Kerajaan kristal Aethyris dibuka, diawali dungeon Crystal Spiral Tree dan Sylvan Set.", "The crystal kingdom of Aethyris opened, starting with the Crystal Spiral Tree dungeon and the Sylvan Set."], {
      id: ["Urutan dungeon: Crystal Spiral Tree, Eternal Garden, Court of Purification, Temple of Order, Sunspire, lalu Regal Lair", "Kolaborasi Vegetables Fairy Pt. 2 berjalan di minggu yang sama"],
      en: ["Dungeon order: Crystal Spiral Tree, Eternal Garden, Court of Purification, Temple of Order, Sunspire, then Regal Lair", "The Vegetables Fairy Pt. 2 collaboration ran in the same week"],
    }),
  versi(null, "2026-08-12T12:29:00Z", "1537075639314812969", ["Oceanic Festival", "Oceanic Festival"],
    ["Event musim panas mulai 18 Agustus, dengan headwear Tidal Star dari login harian.", "The summer event from 18 August, with the Tidal Star headwear for daily logins."], { besar: false }),
  versi("bamboo-breeze", "2026-07-14T10:00:00Z", "1526177930747838605", ["Update 14 Juli", "14 July update"],
    ["Skill Chroma, Visage Bamboo Breeze, kolaborasi Luo Tianyi, dan penguatan beberapa skill.", "Skill Chroma, the Bamboo Breeze Visage, the Luo Tianyi collaboration and buffs for several skills."], {
      kanal: "update",
      id: ["Damage naik: Thunder of Judgment 25%, Wind Blade Spiral 20%, Eclipse Slash 15%, dan Light Sword Array 15%", "HP summon naik: Stonechief 14% jadi 18%, Treantling 5,5% jadi 7%", "Soulbond Restoration: nilai tetapnya naik 30%", "Batas beli harian Material Realms naik dari 10 jadi 20", "Pre-Download, Quick Use di Storage Chest, dan Quick Upgrade untuk Cart", "Tampilan Visage bisa dipilih bebas dari yang sudah terbuka"],
      en: ["Damage up: Thunder of Judgment 25%, Wind Blade Spiral 20%, Eclipse Slash 15% and Light Sword Array 15%", "Summon HP up: Stonechief from 14% to 18%, Treantling from 5.5% to 7%", "Soulbond Restoration: flat value up by 30%", "The daily Material Realms purchase limit went from 10 to 20", "Pre-Download, Quick Use in the Storage Chest and Quick Upgrade for the Cart", "Visage illustrations can be picked freely from the ones you unlocked"],
    }),
  versi("loong-haven", "2026-07-04T12:07:00Z", "1522936768108953762", ["Season 2: Crossed Paths", "Season 2: Crossed Paths"],
    ["Kerajaan Loong Haven dibuka, dengan kelas tingkat empat dan pemindahan affix gear.", "The kingdom of Loong Haven opened, with fourth-tier classes and gear affix transfers."], {
      id: ["Kelas baru: Guardian, Conqueror, Destroyer, dan Dominator", "Gear Affix Refinement dan Gear Affix Transfer", "Urutan dungeon: Demonseal Gorge, Warlord's Rest, Cloudcrest Temple, Bladeshire, lalu Celestship", "Satu Server Nexus sekarang berisi 4 server, sebelumnya 2", "Kolaborasi Vegetables Fairy, 6 sampai 19 Juli"],
      en: ["New classes: Guardian, Conqueror, Destroyer and Dominator", "Gear Affix Refinement and Gear Affix Transfer", "Dungeon order: Demonseal Gorge, Warlord's Rest, Cloudcrest Temple, Bladeshire, then Celestship", "A Server Nexus now holds 4 servers instead of 2", "Vegetables Fairy collaboration, 6 to 19 July"],
    }),
  versi(null, "2026-06-16T11:00:00Z", "1516301149698003064", ["Update 16 Juni", "16 June update"],
    ["Event sepak bola Pitch Rush, Nexus Surge untuk server yang tertinggal, dan batas tambang yang lebih longgar.", "The soccer event Pitch Rush, Nexus Surge for servers that fell behind, and a higher mining limit."], {
      kanal: "update",
      id: ["Grand Ore Mine: ada pity, jatah tambang bersama naik dari 30 jadi 50 per minggu", "Bonus stat Fantomon Aptitude sedikit naik, dan kelebihan bahannya dikembalikan", "Mekanik True DMG diperkenalkan", "Tombol Like setelah pertarungan dan notifikasi HP"],
      en: ["Grand Ore Mine: a pity system, and the shared mining limit went from 30 to 50 a week", "Fantomon Aptitude stat bonuses went up slightly, and extra materials were refunded", "The True DMG mechanic was introduced", "A Like button after battles and push notifications"],
    }),
  versi(null, "2026-06-02T10:52:00Z", "1511321662753341461", ["Kolaborasi KONOSUBA! 3", "KONOSUBA! 3 collaboration"],
    ["Kazuma gratis dari login 7 hari, 2 sampai 15 Juni, dengan Aqua, Megumin, dan Darkness di Arcane Wheel.", "Kazuma free for 7 days of logins, 2 to 15 June, with Aqua, Megumin and Darkness on the Arcane Wheel."], { kode: ["Chomusuke"], besar: false }),
  versi("witching-hours", "2026-06-01T03:23:00Z", "1510846136783474858", ["Season 1: Witching Hours", "Season 1: Witching Hours"],
    ["Season pertama, di kerajaan laut Aqualis, dimulai di hari ke-12 tiap server.", "The first season, in the ocean kingdom of Aqualis, starts on day 12 of each server."], {
      id: ["Kelas tingkat tiga: Paladin, Berserker, Archmage, dan Arcanist", "Server Nexus: berbagi map, Trading House, dan tim dengan server lain", "Dungeon Ocean Palace Ruins, dengan Thunder Set", "Guild Clash dan Tournament 4v4"],
      en: ["Third-tier classes: Paladin, Berserker, Archmage and Arcanist", "Server Nexus: share the map, the Trading House and teams with other servers", "Ocean Palace Ruins dungeon, with the Thunder Set", "Guild Clash and the 4v4 Tournament"],
    }),
  versi("rilis", "2026-05-19T13:30:00Z", "1504793902652330104", ["Rilis resmi", "Official launch"],
    ["Sword x Staff dibuka di Android dan iOS untuk Amerika Utara dan Eropa.", "Sword x Staff opened on Android and iOS for North America and Europe."], {
      kode: ["SS000", "SS777", "SS888", "SS999", "ZJ777", "ZJ888", "ZJ999"],
      id: ["Singapura, Asia Tenggara, dan Australia tidak termasuk wilayah rilis ini", "Mulai sebagai Warrior atau Mage, lalu bercabang jadi empat jalur kelas"],
      en: ["Singapore, Southeast Asia and Australia are not part of this release", "Start as a Warrior or a Mage, then branch into four class lines"],
    }),
];

// Drop rate gear per rating, disalin dari gambar pengumuman dungeon. Peluang gear merah di Hard (1,1/0,9/0,7/0,5/0,3%) cuma ditulis di keterangan.
const RATE = [["S", "2.0%", "2.8%"], ["A", "1.7%", "2.6%"], ["B", "1.5%", "2.3%"], ["C", "1.3%", "2.0%"], ["D", "1.1%", "1.7%"]];
const rate = (l) => RATE.map((r) => r.map((x) => (l === "id" ? x.replace(/\./g, ",") : x)));

// Dari infografik pemain di #guides, "All Companions Updated for S3". LTE = cuma dari event terbatas.
const COMPANION = [
  ["Sage", "HP, DMG Res, Crit Res, Healing Boost", "Mysterious Merchant, Suzu, Suimo, Astrid, Isla"],
  ["Knight", "DEF, DMG Res, Block Rate", "Molly, Vigard, Braulio, Juubee, Mayoi, Hui, Gerald"],
  ["Knight / Sage", "HP, DMG Res, Crit Res", "Micaela, Killian, Chief"],
  ["Duelist / Sorcerer", "ATK, DMG Boost, Accuracy", "Hermes, Akane, Carol, Jiangwang, Ophelia"],
  ["Duelist / Sorcerer", "SPD, DMG Boost, Crit Rate", "Mateo, Reina, Naira, Mio, Ming, Freya, Sylvia, Eiichi, Qin, Karlos, Wuji"],
];

export default {
  halaman: {
    topik: t("Build Kelas, Relic & Season 4", "Class Builds, Relics & Season 4"),
    update: t(
      "Isi tiap season dan update besar Sword x Staff sejak rilis Mei 2026: kerajaan, dungeon, kelas, dan event.",
      "Every Sword x Staff season and big update since the May 2026 launch: kingdoms, dungeons, classes and events.",
    ),
    panduan: t(
      "Build Duelist, Sorcerer, Knight, dan Sage, kapan berhenti menarik Relic, bonus set gear, Fantomon, dan persiapan season.",
      "Duelist, Sorcerer, Knight and Sage builds, when to stop pulling Relics, gear set bonuses, Fantomons and season prep.",
    ),
  },
  diperbarui: "2026-12-30T17:33:00Z",
  revisi: [
    { waktu: "2026-12-30T17:33:00Z", di: ["panduan"], id: "Panduannya sekarang punya 12 halaman topik: build tiap jalur kelas, gear, Relic, Fantomon, dungeon, dan season. Nama Charm Radiant Sear juga dibetulkan.", en: "The guide now has 12 topic pages: builds for every class line, gear, Relics, Fantomons, dungeons and seasons. We also corrected the name of the Charm Radiant Sear." },
  ],
  gambarAtas: { src: "/assets/catatan/sword-x-staff-atas.webp", besar: "/assets/catatan/sword-x-staff-atas-1200.webp", lebar: 768, tinggi: 432 },
  gambarMilik: "Boltray",
  gambarAsal: t("dari pengumuman di Discord resminya", "comes from announcements on its official Discord"),
  ringkas: t(
    "Sword x Staff adalah RPG idle dari Boltray yang rilis 19 Mei 2026 untuk Amerika Utara dan Eropa. Season 4 dibuka 19 Desember di server pertama, dan versi PC menyusul 23 Desember. Kode baru keluar hampir tiap Selasa dan cuma berlaku sekitar seminggu. Server SEA punya kode sendiri, jadi kode di sini tidak berlaku di sana.",
    "Sword x Staff is an idle RPG by Boltray that launched on 19 May 2026 for North America and Europe. Season 4 opened on 19 December on the first servers, and the PC client followed on 23 December. A new code comes out almost every Tuesday and lasts about a week. The SEA server has its own codes, so the ones here don't work there.",
  ),
  mendatang: [
    {
      sampai: "2027-01-05T05:00:00Z",
      id: ["Pakai kode CHRISTMAS sebelum 5 Januari", "Kode minggu ini berakhir pukul 12.00 WIB. Pengumumannya tidak menyebut isi hadiahnya. Kalau polanya tetap, kode berikutnya datang di hari yang sama."],
      en: ["Use the CHRISTMAS code before 5 January", "This week's code ends at 05:00 UTC. The announcement doesn't say what it gives. If the pattern holds, the next one arrives on the same day."],
    },
  ],
  ejaan: [],
  ditolak: t(
    "Cek dulu servernya: kode ini untuk versi Amerika Utara dan Eropa, dengan Player ID berawalan 7. Di server SEA kodenya memang ditolak. Pemain iOS cuma bisa menukar lewat halaman resmi. Kalau kamu memakai Game Center dan gagal login di sana, tautkan dulu akun Apple, Facebook, atau Google dari dalam game, lalu login dengan akun itu.",
    "Check your server first: these codes are for the North America and Europe version, where Player IDs start with 7. The SEA server rejects them. iOS players can only redeem on the official page. If you use Game Center and the login fails there, link an Apple, Facebook or Google account in the game first, then log in with it.",
  ),
  tabel: [
    {
      judul: t("Bonus set gear dari dungeon Aethyris", "Gear set bonuses from the Aethyris dungeons"),
      ket: t("Disalin dari pengumuman resmi tiap dungeon Season 3. Angka 2 dan 4 = jumlah potong yang dipasang. Bonus Sylvan Set dari Crystal Spiral Tree tidak ditulis di pengumumannya.", "Copied from the official Season 3 dungeon announcements. The numbers 2 and 4 are the pieces you need to wear. The announcement for the Sylvan Set from Crystal Spiral Tree doesn't list its bonuses."),
      kolom: t(["Bonus", "Efek"], ["Bonus", "Effect"]),
      data: (() => {
        const B = [
          ["Bulwark (Lifespring)", "2: Block Rate +10%, DEF +25%. 4: Blocking a Technique Attack has a 30% chance to trigger Energy Absorption, up to 5 times per turn."],
          ["Eidolon (Lifespring)", "2: HP +25%, SPD +25%. 4: Triggers Voltjaw Beast Summon before battle starts."],
          ["Divine Step (Soulbinder)", "2: Crit Rate +10%, SPD +25%. 4: Triggers Divine Step before battle starts, which increases the wearer's Movement."],
          ["Purify (Soulbinder)", "2: Accuracy +10%, HP +25%. 4: At the start of the wearer's turn, 40% chance to dispel 1 random ailment or debuff."],
          ["Fervor (Oathsworn)", "2: HP +25%, SPD +25%. 4: When healing an ally with a Technique, 30% chance to advance the ally's action bar by 20%."],
          ["Soul Devour (Oathsworn)", "2: Crit Rate +10%, ATK +25%. 4: When killing an enemy, heals the wearer once, up to 2 times per turn."],
          ["Echo (Solaris)", "2: DMG RES +5%, HP +25%. 4: When the wearer's summon dies or expires, 75% chance to cut the CD of 1 random Technique by 1 turn, up to 2 times per turn."],
          ["Antecedent (Solaris)", "2: DEF +25%, SPD +25%. 4: At the start of the wearer's turn, 30% chance to advance the action bar of the ally with the highest ATK by 20%, up to 2 times per battle."],
          ["Ripple (Terrarend)", "2: ATK +25%, SPD +25%. 4: At the start of the wearer's turn, 30% chance to deal Water DMG once to all enemies within 1 grid."],
          ["Reign (Terrarend)", "2: Block Rate +10%, HP +25%. 4: Summons 1 Scarecrow in front of the caster before battle starts, for up to 5 turns."],
          ["Rampage (Holyseal)", "2: DMG Boost +5%, DMG RES +5%. 4: When dealing DMG with a Technique, 60% chance to trigger Frenzy Shark, twice every 2 turns."],
        ];
        const ID = [
          "2: Block Rate +10%, DEF +25%. 4: saat menahan serangan Technique, peluang 30% memicu Energy Absorption, sampai 5 kali per giliran.",
          "2: HP +25%, SPD +25%. 4: memicu Voltjaw Beast Summon sebelum pertarungan mulai.",
          "2: Crit Rate +10%, SPD +25%. 4: memicu Divine Step sebelum pertarungan mulai, yang menambah Movement pemakainya.",
          "2: Accuracy +10%, HP +25%. 4: di awal giliran pemakainya, peluang 40% menghapus 1 ailment atau debuff acak.",
          "2: HP +25%, SPD +25%. 4: saat menyembuhkan teman dengan Technique, peluang 30% memajukan action bar teman itu 20%.",
          "2: Crit Rate +10%, ATK +25%. 4: saat membunuh musuh, pemakainya disembuhkan sekali, sampai 2 kali per giliran.",
          "2: DMG RES +5%, HP +25%. 4: saat summon pemakainya mati atau habis waktunya, peluang 75% memotong CD 1 Technique acak sebanyak 1 giliran, sampai 2 kali per giliran.",
          "2: DEF +25%, SPD +25%. 4: di awal giliran pemakainya, peluang 30% memajukan action bar teman dengan ATK tertinggi 20%, sampai 2 kali per pertarungan.",
          "2: ATK +25%, SPD +25%. 4: di awal giliran pemakainya, peluang 30% memberi Water DMG sekali ke semua musuh dalam jarak 1 petak.",
          "2: Block Rate +10%, HP +25%. 4: memanggil 1 Scarecrow di depan pemakainya sebelum pertarungan mulai, sampai 5 giliran.",
          "2: DMG Boost +5%, DMG RES +5%. 4: saat memberi damage dengan Technique, peluang 60% memicu Frenzy Shark, dua kali tiap 2 giliran.",
        ];
        return { id: B.map(([n], i) => [n, ID[i]]), en: B };
      })(),
      ikon: { url: (n) => set(n.match(/\((\w+)\)/)[1].toLowerCase()), kolom: [0] },
    },
    {
      judul: t("Peluang gear jatuh per rating dungeon", "Gear drop chance by dungeon rating"),
      ket: t("Sama di Eternal Garden, Court of Purification, Temple of Order, dan Sunspire. Di Hard ada peluang tambahan untuk gear merah, dari 1,1% di rating S sampai 0,3% di rating D. Selain itu yang jatuh shard: 8 sampai 10 di rating S, 6 sampai 8 di rating D. Eternal Garden diumumkan tanpa Purgatory. Di Regal Lair, Purgatory rating S memberi Terrarend 2,0% dan Holyseal 1,0%.", "The same in Eternal Garden, Court of Purification, Temple of Order and Sunspire. Hard adds an extra chance for red gear, from 1.1% at rating S to 0.3% at rating D. Otherwise you get shards: 8 to 10 at rating S, 6 to 8 at rating D. Eternal Garden was announced without Purgatory. In Regal Lair, Purgatory at rating S gives Terrarend 2.0% and Holyseal 1.0%."),
      kolom: t(["Rating", "Normal, Nightmare", "Hard, Purgatory"], ["Rating", "Normal, Nightmare", "Hard, Purgatory"]),
      data: { id: rate("id"), en: rate("en") },
    },
    {
      judul: t("Companion yang cocok per kelas", "Companions that suit each class"),
      ket: t("Pendapat pemain, dari infografik Season 3 di Discord resminya, dikelompokkan menurut stat yang diberikan. Companion kolaborasi dan Season 4 tidak ada di sini.", "Player opinion, from a Season 3 infographic on the official Discord, grouped by the stats they give. Collab and Season 4 Companions are not included."),
      kolom: t(["Kelas", "Companion"], ["Class", "Companions"]),
      data: (() => { const d = COMPANION.map(([k, s, n]) => [k, `${n} (${s})`]); return { id: d, en: d }; })(),
    },
  ],
  kelas: {
    topik: true,
    judul: t("Panduan Sword x Staff per topik", "Sword x Staff guides by topic"),
    ket: t("Build tiap jalur kelas, lalu gear, Relic, Fantomon, dungeon, dan season.", "Builds for every class line, then gear, Relics, Fantomons, dungeons and seasons."),
  },
  angka: [
    ...topik,
    {
      judul: t("Jawaban cepat", "Quick answers"),
      ket: t("Pertanyaan yang paling sering muncul di Discord resminya. Penjelasan lengkapnya ada di halaman topiknya.", "The questions that come up most on the official Discord. Each topic page has the full answer."),
      baris: [
        { nama: t("Kelas apa yang cocok untuk pemain gratisan?", "Best class for a free player?"), id: "Sorcerer, karena serangan areanya cepat di story. Kamu bisa ganti kelas mulai Lv. 100.", en: "Sorcerer, because its area attacks clear the story fast. You can change class from Lv. 100.", kelas: "classes" },
        { nama: t("Dawnium dipakai untuk apa?", "What should I spend Dawnium on?"), id: "Dua run dungeon tambahan tiap hari dan kekuatan permanen seperti Relic, bukan bahan level season.", en: "Two extra dungeon runs a day and permanent power such as Relics, not materials for season levels.", kelas: "beginner" },
        { nama: t("Berhenti menarik Relic di berapa persen?", "When do I stop pulling Relics?"), id: "Sekitar 50-70% per wilayah, lalu simpan untuk wilayah berikutnya.", en: "At about 50-70% per region, then save for the next one.", kelas: "relics" },
        { nama: t("Nyxarchon, Pandarial, atau Aegiswing?", "Nyxarchon, Pandarial or Aegiswing?"), id: "Nyxarchon dulu untuk damage, Aegiswing untuk Knight dan healer. Pandarial menyusul.", en: "Nyxarchon first for damage, Aegiswing for Knights and healers. Pandarial comes after.", kelas: "fantomons" },
        { nama: t("Build Ravager dan Marauder?", "Ravager and Marauder builds?"), id: "Piercing Assault di hampir semua set Ravager. Marauder dibangun di sekitar Hellblood Frenzy.", en: "Piercing Assault is in almost every Ravager set. Marauder is built around Hellblood Frenzy.", kelas: "duelist" },
        { nama: t("Build Magister untuk bos?", "Magister boss build?"), id: "Formation Breaker, Light of Dawn, Thunder of Judgment, dan Divine Wrath.", en: "Formation Breaker, Light of Dawn, Thunder of Judgment and Divine Wrath.", kelas: "sorcerer" },
        { nama: t("Build Templar untuk dungeon?", "Templar dungeon build?"), id: "Valor Surge, Sanctified Soul, Lunarwater Threads, dan Heart of Challenge dengan Aegiswing.", en: "Valor Surge, Sanctified Soul, Lunarwater Threads and Heart of Challenge with Aegiswing.", kelas: "knight" },
        { nama: t("Skill Voucher untuk Sage?", "Skill Vouchers as a Sage?"), id: "Soul Pact Resonance dulu, lalu Shadowy Current.", en: "Soul Pact Resonance first, then Shadowy Current.", kelas: "sage" },
        { nama: t("Affix gear mana yang bagus?", "Which gear affixes are good?"), id: "Reset CD, lalu Crit Rate dengan Crit Damage. Knight mencari Block Rate dengan Block Efficiency.", en: "Reset CD, then Crit Rate with Crit Damage. Knights look for Block Rate with Block Efficiency.", kelas: "gear" },
        { nama: t("Cart: apa yang dinaikkan dulu?", "What to level first in the Cart?"), id: "Semua resource ke Lv. 10, lalu Wood dan Stone.", en: "Every resource to Lv. 10, then Wood and Stone.", kelas: "exploration" },
        { nama: t("Bagaimana dapat 6 run di dungeon baru?", "How do I get 6 runs in a new dungeon?"), id: "Beli dua run sehari sebelumnya tanpa memainkannya, lalu beli dua lagi di hari pembukaan.", en: "Buy two runs the day before without playing them, then two more on opening day.", kelas: "dungeons" },
        { nama: t("Apa yang disimpan sebelum season baru?", "What do I save before a new season?"), id: "Tarikan skill dan Relic, stamina, bahan rank up, dan hasil Bed 36 jam terakhir.", en: "Skill and Relic pulls, stamina, rank-up materials and the last 36 hours of Bed rewards.", kelas: "seasons" },
      ],
    },
    {
      judul: t("Hadiah versi PC", "PC client rewards"),
      ket: t("Dari FAQ resmi. Hadiah login pertama sudah berakhir 29 Desember.", "From the official FAQ. The first login reward ended on 29 December."),
      baris: [
        b(["Login pertama di PC", "First login on PC"], "Stellatie ×5, Bond Trinket ×2, dan Dawnium ×200. Sudah berakhir. Berlaku 23 Desember sampai 29 Desember, sekali per karakter.", "Stellatie ×5, Bond Trinket ×2 and Dawnium ×200. This has ended. It ran from 23 December to 29 December, once per character."),
        b(["Mail di hari rilis", "Launch day mail"], "Dawnium ×200, diambil dari mailbox di dalam game.", "Dawnium ×200, claimed from the in-game mailbox."),
        b(["Kode SXSSEEYOUONPC", "Code SXSSEEYOUONPC"], "Rare Auroral Badge ×20, Epic Auroral Badge ×10, dan Dawnium ×90. Bisa dipakai pemain HP juga, dan pengumumannya tidak menyebut kapan berakhir.", "Rare Auroral Badge ×20, Epic Auroral Badge ×10 and Dawnium ×90. Phone players can use it too, and the announcement gives no end date."),
        b(["Survei versi PC", "PC client survey"], "Stellatie ×2 setelah mengisi surveinya.", "Stellatie ×2 for filling in the survey."),
      ],
    },
    {
      judul: t("Memindahkan akun ke PC", "Moving your account to PC"),
      ket: t("Dari FAQ resmi versi PC.", "From the official PC FAQ."),
      baris: [
        b(["Akun Google atau Facebook", "Google or Facebook account"], "Langsung login dengan akun yang sama, lalu pilih server karaktermu.", "Log in with the same account, then pick your character's server."),
        b(["Akun Apple", "Apple account"], "Tautkan dulu Google atau Facebook di HP, lewat User Center, Account Center, Link Account.", "Link Google or Facebook on your phone first, under User Center, Account Center, Link Account."),
        b(["Akun guest", "Guest account"], "Sama, tautkan dulu di HP. Jangan hapus game di HP sebelum tautannya pasti berhasil.", "The same, link it on your phone first. Don't remove the game from your phone until you're sure it worked."),
        b(["Yang bisa gagal", "What can go wrong"], "Google atau Facebook yang sudah punya karakter tidak bisa ditautkan ke akun guest lain.", "A Google or Facebook account that already has a character can't be linked to another guest account."),
      ],
    },
    {
      judul: t("Apa yang terjadi saat season berganti", "What happens when the season changes"),
      ket: t("Dari FAQ season resmi.", "From the official season FAQ."),
      baris: [
        b("Level", "Regular Level tetap. Season Level diubah jadi Primostar, yang dipakai di Astral Pact untuk bonus stat permanen.", "Regular Levels stay. Season Levels turn into Primostars, which you spend in the Astral Pact on permanent stat bonuses."),
        b("Gear", "Tetap milikmu, tapi bonus season-nya mati. Pasang gear dengan rating tertinggi sebelum season selesai, karena itu yang dihitung untuk bonus permanen.", "It stays yours, but its season bonuses stop working. Equip your highest-rated gear before the season ends, because that is what counts for the permanent bonus."),
        b("Affix", "Affix dari gear Mythic ke atas bisa dipindah ke gear season berikutnya dengan Divinecraft Stone, mulai dari gear Season 2.", "Affixes on Mythic or better gear can move to gear from the next season with Divinecraft Stones, starting with Season 2 gear."),
        b(["Cek progresnya", "Check your progress"], "Home, Telescope, Current Season, Progression.", "Home, Telescope, Current Season, Progression."),
      ],
    },
    {
      judul: t("Persiapan sebelum season baru", "Getting ready for a new season"),
      ket: t("Pendapat pemain, dari panduan AsuraBlade di Discord resminya, Desember 2026.", "Player opinion, from AsuraBlade's guides on the official Discord, December 2026."),
      baris: [
        b(["Malam sebelumnya", "The night before"], "Matikan auto-claim di Bed supaya EXP 36 jam terkumpul, dan simpan bahan untuk rank up.", "Turn off auto-claim on the Bed so 36 hours of EXP pile up, and save your rank-up materials."),
        b(["Begitu masuk", "As soon as you're in"], "Buka Telescope dan aktifkan Astral Pact dulu, baru rank up.", "Open the Telescope and activate the Astral Pact first, then rank up."),
        b("Stellatie & Covenite", "Jangan dipakai sampai naik kelas, sekitar 3 sampai 4 hari setelah season mulai.", "Don't use them until your class change, about 3 to 4 days into the season."),
        b("Material Realms", "Jangan habiskan semua jatah di hari pertama. Hadiahnya ikut naik bersama Rank.", "Don't burn every attempt on day one. The rewards grow with your Rank."),
        b(["Kelas baru di Season 4", "New class in Season 4"], "Mentornya ada di Harpadia IX.", "The mentor is in Harpadia IX."),
      ],
    },
    {
      judul: t("Empat jalur kelas", "The four class lines"),
      ket: t("Tingkat dua sampai empat dari pengumuman resmi, tingkat lima dan enam dari panduan pemain. Nama Arcanarch mengikuti ejaan pemain, dan nama tingkat enam untuk Sage belum kami temukan.", "Tiers two to four come from the official announcements, tiers five and six from player guides. Arcanarch is how players spell it, and we haven't found the sixth-tier name for Sage yet."),
      baris: [
        b(["Knight (pedang & Shield)", "Knight (sword & Shield)"], "Paladin, Guardian, Templar, Justicar. Tank tim.", "Paladin, Guardian, Templar, Justicar. The team's tank."),
        b(["Duelist (pedang & Gloves)", "Duelist (sword & Gloves)"], "Berserker, Conqueror, Ravager, Marauder. Damage jarak dekat.", "Berserker, Conqueror, Ravager, Marauder. Close-range damage."),
        b(["Sorcerer (staff & Spellbook)", "Sorcerer (staff & Spellbook)"], "Archmage, Destroyer, Magister, Arcanarch. Damage elemen dari jauh.", "Archmage, Destroyer, Magister, Arcanarch. Elemental damage from range."),
        b(["Sage (staff & Orb)", "Sage (staff & Orb)"], "Arcanist, Dominator, Prophet. Heal, summon, dan debuff.", "Arcanist, Dominator, Prophet. Healing, summons and debuffs."),
      ],
    },
    {
      judul: t("Kapan tiap fitur terbuka", "When each feature unlocks"),
      ket: t("Dari panduan pemula dan pengumuman kode resmi.", "From the official beginner guides and code announcements."),
      baris: [
        b(["Lv. 10", "Lv. 10"], "Mail di dalam game, tempat hadiah kode masuk.", "In-game mail, where code rewards arrive."),
        b("Lv. 12", "Bongkar gear di Alchemy Pot untuk Refined Ore dan Raw Ore.", "Dismantle gear in the Alchemy Pot for Refined Ore and Raw Ore."),
        b("Lv. 15", "Guild. Donasi sampai 5 kali sehari, satu gratis. Dua donasi tambahan seharga 70 Dawnium disarankan developer.", "Guilds. Donate up to 5 times a day, one of them free. The developer recommends two extra donations for 70 Dawnium."),
        b("Lv. 20", "Vendor Booth. Utamakan Wood, Stone, dan Quest Scroll.", "Vendor Booth. Buy Wood, Stone and Quest Scrolls first."),
        b("Lv. 40", "Commercium untuk jual beli, dan Arena di Cinder Ridge setelah Rank Advancement.", "Commercium for trading, and the Arena in Cinder Ridge after Rank Advancement."),
        b("Lv. 50", "Fantomon. Cukup naikkan 4 yang dipasang, karena yang lain mengikuti level terendah di antaranya.", "Fantomons. Only level the 4 you deploy, because the rest follow the lowest level among them."),
      ],
    },
    {
      judul: t("Tips awal dari developer", "Early tips from the developer"),
      ket: t("Dari Adventurer's Handbook resmi.", "From the official Adventurer's Handbook."),
      baris: [
        b("Enhancement", "Menempel di slot, bukan di gear, jadi bahannya tidak terbuang. Naikkan merata, karena tiap 5 level di semua slot membuka Resonance.", "It belongs to the slot, not the gear, so materials are never wasted. Level evenly, because every 5 levels across all slots unlocks Resonance."),
        b("Cart", "Naikkan semua resource ke Lv. 10, lalu utamakan Wood dan Stone. Hasil idle penuh setelah 36 jam.", "Raise every resource to Lv. 10, then focus on Wood and Stone. Idle rewards fill up after 36 hours."),
        b("Goddess Statue", "Jelajahi satu area sampai 100% untuk mengaktifkannya. Aktifkan sebelum memakai speed-up Bed supaya hasilnya lebih besar.", "Explore an area to 100% to activate it. Do that before using Bed speed-ups to get more out of them."),
        b(["Patung lain", "Other statues"], "Sentuh Statue of Witch dan Statue of the Brave sekali sehari. Hadiahnya bisa Stellatie, bisa juga sambaran petir.", "Touch the Statue of Witch and Statue of the Brave once a day. You may get a Stellatie, or a bolt of lightning."),
        b("Destiny Fruit", "Selain memanggil Molly, buah ini memunculkan Relic di area itu. Daftarnya ada di Goddess Statue terdekat.", "Besides summoning Molly, it unearths Relics in the area. The nearest Goddess Statue has the full list."),
        b("Arena Ticket", "Simpan sebelum reset mingguan, lalu pakai di awal season Arena yang baru.", "Save them before the weekly reset, then use them early in the new Arena season."),
      ],
    },
    {
      judul: t("Jadwal harian dan mingguan", "Daily and weekly schedule"),
      ket: t("Dari pengumuman resmi Mei dan Juni 2026, dalam WIB.", "From the official May and June 2026 announcements, in UTC."),
      baris: [
        b(["Reset harian", "Daily reset"], "Pukul 20.00.", "13:00."),
        b("Guild Clash", "Daftar Minggu, Selasa, dan Kamis. Bertarung Senin, Rabu, dan Jumat mulai pukul 20.00 sampai 10.00 besoknya.", "Register on Sunday, Tuesday and Thursday. Battles run on Monday, Wednesday and Friday from 13:00 to 03:00 the next day."),
        b("Tournament", "Daftar Jumat pukul 20.00 sampai Sabtu pukul 18.00, sendirian atau dengan tim jadi. Persiapan Sabtu pukul 20.00 sampai Minggu pukul 02.00.", "Register from Friday 13:00 to Saturday 11:00, solo or as a team. Preparation runs on Saturday from 13:00 to 19:00."),
        b(["Grand Treasure Hunt", "Grand Treasure Hunt"], "Mulai hari ke-8 server, lalu berulang tiap 7 hari.", "Starts on day 8 of a server, then repeats every 7 days."),
        b("Lucky Bingo", "Mulai hari ke-15 server, 7 hari per sesi. Bingo Ticket hangus kalau sesinya selesai.", "Starts on day 15 of a server, 7 days per session. Bingo Tickets expire when the session ends."),
      ],
    },
    {
      judul: t("Resource Heist di Guild", "Resource Heist in Guilds"),
      ket: t("Dari Dev Log resmi, 9 dan 10 Desember 2026.", "From the official Dev Logs, 9 and 10 December 2026."),
      baris: [
        b(["Mencuri", "Stealing"], "Butuh Heist Permit dari quest mingguan dan Guild Shop. Semua pemain dapat jumlah yang sama tiap minggu.", "You need a Heist Permit from weekly quests and the Guild Shop. Everyone gets the same number each week."),
        b(["Yang bisa hilang", "What you can lose"], "Cuma sedikit Treat. Telur, wol, dan minyakmu tidak berkurang.", "Only a few Treats. Your eggs, wool and oils are not reduced."),
        b(["Mengusir pencuri", "Driving out a thief"], "Kalah pun tetap berguna: HP pencuri turun dan kena 1 stack pelemah, sampai 9. Kalau berhasil diusir, hadiahnya lebih besar dari yang dicuri.", "Even a loss helps: the thief loses HP and gets 1 weakening stack, up to 9. A successful expulsion pays more than what was taken."),
        b("Force Expulsion", "Usir tanpa bertarung, 3 kali seminggu, cuma untuk resource milikmu sendiri.", "Removes a thief without a fight, 3 times a week, only for your own resources."),
      ],
    },
    {
      soal: "kode",
      judul: t("Kapan kode baru biasanya keluar", "When new codes usually come out"),
      ket: t("Dari 46 kode resmi yang kami catat sejak Oktober 2025. Ini pola yang sudah lewat, bukan janji developer.", "Based on the 46 official codes we have on record since October 2025. This is a past pattern, not a promise from the developer."),
      baris: [
        b(["Hampir tiap Selasa", "Most Tuesdays"], "Sejak 30 Juni, kode mingguan datang antara pukul 14.00 dan 23.00 WIB, dan mati hari Selasa berikutnya pukul 12.00 WIB.", "Since 30 June, a weekly code has come out between 07:00 and 16:00 UTC, and it dies the next Tuesday at 05:00 UTC."),
        b(["Nama kodenya", "Code names"], "Belakangan memakai nama Companion atau event, seperti FREYA, OPHELIA, dan CHRISTMAS.", "Lately they use Companion or event names, such as FREYA, OPHELIA and CHRISTMAS."),
        b(["Kode tanpa batas", "Codes with no end date"], "Kode rilis Mei, SXSDCTHANKS, SXSFBTHANKS, SXSTENSURA, dan SXSSEEYOUONPC diumumkan tanpa tanggal berakhir.", "The May launch codes, SXSDCTHANKS, SXSFBTHANKS, SXSTENSURA and SXSSEEYOUONPC were announced without an end date."),
      ],
    },
  ],
  lain: [
    {
      id: ["Pastikan servermu dulu", "Sword x Staff punya server Discord dan kode terpisah untuk SEA. Kode dan jadwal di halaman ini untuk versi Amerika Utara dan Eropa, dengan Player ID berawalan 7."],
      en: ["Check which version you play", "Sword x Staff has a separate Discord server and separate codes for SEA. The codes and dates on this page are for the North America and Europe version, where Player IDs start with 7."],
    },
    {
      id: ["Tanggal season ikut umur server", "Tanggal yang kami tulis untuk rombongan server pertama. Server yang lebih baru masuk ke season dan dungeon yang sama belakangan."],
      en: ["Season dates depend on your server", "The dates we give are for the first group of servers. Newer servers reach the same seasons and dungeons later."],
    },
  ],
  sumberUpdate: {
    url: "https://discord.gg/swordxstaff",
    id: ["Isi tiap update dari pengumuman resminya. Kabar terbaru ada di", "Discord resmi Sword x Staff"],
    en: ["Each update comes from the official announcements. The latest news is on the", "official Sword x Staff Discord"],
  },
  panduan: {
    judul: t("Panduan buatan pemain", "Guides made by players"),
    ket: t("Semuanya ada di forum #guides di Discord resminya, jadi kamu perlu masuk ke server itu untuk membukanya.", "All of them are in the #guides forum on the official Discord, so you need to join that server to open them."),
    daftar: [
      { nama: "AsuraBlade's Journal", oleh: "AsuraBlade", waktu: "2026-12", url: "https://discord.com/channels/1410146553573802088/1546672460395446312", id: "catatan jalur Duelist dari Warrior sampai Ravager, plus persiapan season", en: "a Duelist journal from Warrior to Ravager, plus season preparation", kelas: ["duelist", "gear"] },
      { nama: "Yuuma's InfoGraphics", oleh: "Yuuma", waktu: "2026-12", url: "https://discord.com/channels/1410146553573802088/1509267858784256051", id: "infografik build Magister dan Templar, serta daftar Companion", en: "infographics on Magister and Templar builds and a Companion list", kelas: ["sorcerer", "knight", "fantomons"] },
      { nama: "BEST Duelist Build", oleh: "StillAliveGG", waktu: "2026-12", url: "https://discord.com/channels/1410146553573802088/1510369937921806546", id: "forum build Duelist yang paling ramai", en: "the busiest thread on Duelist builds", kelas: ["duelist"] },
      { nama: "Sorcerer (+) Builds", oleh: "Parc1vel", waktu: "2026-12", url: "https://discord.com/channels/1410146553573802088/1507835578220150915", id: "build Sorcerer dan penjelasan tiap skill", en: "Sorcerer builds and notes on each skill", kelas: ["sorcerer"] },
      { nama: "Mage+ (DPS) Builds", oleh: "Tacocat", waktu: "2026-12", url: "https://discord.com/channels/1410146553573802088/1567232965463773284", id: "potongan layar build dari Sorcerer sampai Magister", en: "build screenshots from Sorcerer to Magister", kelas: ["sorcerer"] },
      { nama: "Templar builds", oleh: "Lu Cid", waktu: "2026-12", url: "https://discord.com/channels/1410146553573802088/1549981971256451082", id: "build Templar dan uji coba Justicar", en: "Templar builds and Justicar tests", kelas: ["knight"] },
      { nama: "My Paladin Builds", oleh: "Pettanko", waktu: "2026-12", url: "https://discord.com/channels/1410146553573802088/1516304253101281330", id: "build Paladin, Guardian, dan Justicar", en: "Paladin, Guardian and Justicar builds", kelas: ["knight"] },
      { nama: "Keripo's Bruiser Knight Guide", oleh: "Keripo", waktu: "2026-11", url: "https://discord.com/channels/1410146553573802088/1548879471954886806", id: "Knight yang menahan sekaligus memukul", en: "a Knight that tanks and hits", kelas: ["knight"] },
      { nama: "My builds for Sage", oleh: "Russell Puff", waktu: "2026-11", url: "https://discord.com/channels/1410146553573802088/1508506289511338144", id: "build Sage dari Arcanist sampai Prophet", en: "Sage builds from Arcanist to Prophet", kelas: ["sage"] },
      { nama: "Everything about Class Change", oleh: "Eli Grant", waktu: "2026-12", url: "https://discord.com/channels/1410146553573802088/1464781642710388822", id: "aturan ganti kelas dengan contoh", en: "the class change rules with examples", kelas: ["classes"] },
      { nama: "A Guide to MASTER Cart", oleh: "Eli Grant", waktu: "2026-10", url: "https://discord.com/channels/1410146553573802088/1464409190167482480", id: "urutan menaikkan Cart", en: "the order for Cart upgrades", kelas: ["exploration"] },
      { nama: "EPIC/LEGENDARY INGREDIENT LOCATIONS", oleh: "Sprout", waktu: "2026-11", url: "https://discord.com/channels/1410146553573802088/1515105710298501271", id: "lokasi bahan Epic dan Legendary di map", en: "where Epic and Legendary ingredients are on the map", kelas: ["exploration"] },
    ],
  },
  update: UPDATE,
  terjadwal: [],
  gambar: [],
};
