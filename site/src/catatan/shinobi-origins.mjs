// Catatan KodeGG untuk Shinobi Origins (Roblox, Anime Core Studio). Bahan: #change-logs, #updates, #announcements, dan
// #codes Discord resminya (7 sampai 25 Des 2026 07.54 UTC, diekspor dan diteruskan pemilik situs; kodenya di
// worker/src/riwayat-shinobi.mjs), serta event dan deskripsi resminya di Roblox (API publik, 21 Des 2026).
//
// Nama jurus, boss, bloodline, dan item verbatim. Developer menulis satu nama dengan beberapa ejaan (Suzanu/Susanoo/
// Susanoo quest, Shukako/Shikaku); yang dipakai ejaan catatan patch terakhir. Yang sudah diubah sesudahnya ditulis versi
// terakhirnya: latihan Suzanu (hotfix 19 Des menulis 5 kemenangan berjeda 20 menit, patch 20 Des menggantinya jadi 3
// latihan tanpa jeda), jalur Kuromu/Shikaku/Suzanu (skill tree, pindah ke Mastery 22 Des), Phase Shift (tak lagi memantulkan serangan boss), dan drop Kuromu Mode (1% jadi 1,45%).
// Sengaja TIDAK ditulis: harga Robux, bundle, dan urusan staff. Tak ada yang diuji di dalam game.
// Halaman per topik (27 Des 2026) ada di shinobi-akuma.mjs, shinobi-kuromu.mjs, shinobi-natal.mjs, shinobi-senjata.mjs, dan shinobi-level.mjs, stat dan gear di shinobi-build.mjs:
// tambahannya dari #questions Discord resminya, 25 sampai 27 Des 2026.
import { t } from "./shinobi-gambar.mjs";
import { akuma } from "./shinobi-akuma.mjs";
import { build } from "./shinobi-build.mjs";
import { kuromu } from "./shinobi-kuromu.mjs";
import { natal } from "./shinobi-natal.mjs";
import { senjata } from "./shinobi-senjata.mjs";
import { level } from "./shinobi-level.mjs";

const halaman = (slug, nama, bagian, kelas) => ({
  ...bagian, soal: "kelas",
  kelas: { slug, nama, gambar: `/assets/catatan/shinobi-origins/kartu-${slug}.webp`, ...kelas, utama: { src: `/assets/catatan/shinobi-origins/atas-${slug}.webp`, lebar: 768, tinggi: 432, ...kelas.utama } },
});

export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: t("Build, Bloodline, Boss & Raid", "Builds, Bloodlines, Bosses & Raids"),
    update: t(
      "Semua update Shinobi Origins sejak rilis Desember 2026, dari Update 1 dengan Sand Village sampai patch terbarunya, beserta kodenya.",
      "Every Shinobi Origins update since its December 2026 release, from Update 1 with the Sand Village to the latest patch, with the codes.",
    ),
    panduan: t(
      "Stat dan gear terbaik, rarity Bloodline, pity Spins, drop tiap boss, cara membuka Suzanu, dan Kuromu Raid.",
      "Best stats and gear, Bloodline rarities, Spin pity, every boss drop, how to unlock Suzanu, and the Kuromu Raid.",
    ),
  },
  diperbarui: "2026-12-28T03:22:00Z",
  ringkas: t(
    "Shinobi Origins adalah action RPG bertema ninja di Roblox dari Anime Core Studio. Kamu memutar Spins untuk mendapat elemen dan Bloodline, lalu naik level lewat misi, boss, dan raid. Gamenya dibuka ulang 13 Desember 2026, lalu disusul Update 1 enam hari kemudian dan Christmas Update pada 25 Desember. Kodenya kebanyakan memberi Spins dan 2x Luck.",
    "Shinobi Origins is a ninja action RPG on Roblox by Anime Core Studio. You use Spins to get elements and a Bloodline, then level up through missions, bosses and raids. The game reopened on 13 December 2026, Update 1 followed six days later, and the Christmas Update on 24 December. Most codes give Spins and 2x Luck.",
  ),
  mendatang: [
    {
      sampai: "2027-01-10T20:00:00Z",
      id: ["Update 2 [EXPANSION], 11 Januari 2027 pukul 01.00 WIB", "Ini update Tahun Baru yang ditunda dari 28 Desember supaya lebih besar dan lebih matang. Tanggalnya dari halaman event resminya, yang sebelumnya mencantumkan 9 Januari, jadi masih bisa berubah. Di Discord, developer belum mengumumkan tanggal rilisnya."],
      en: ["Update 2 [EXPANSION], 10 January 2027 at 18:00 UTC", "This is the New Year update, postponed from 28 December to make it bigger and more polished. The date comes from the official event page, which listed 8 January before, so it can still change. On Discord, the developer has not announced a release date yet."],
    },
    {
      sampai: "2027-01-10T20:00:00Z",
      id: ["Isi Update 2 yang sudah diumumkan", "13 Bloodline baru dari Common sampai Mythic, elemen baru, serangan baru, dan kemampuan lama yang dirombak, termasuk dua Akuma. Mode barunya antara lain Sage Ascension, Eight Seals, dan Lightning Chakra Mode. Ada juga Two-Tailed Beast bernama Matatari dan 4 lokasi baru: Hidden HighCloud Village, Hidden water Village, Mount Myoboko, dan Akoutsuki Hideout. Halaman event-nya juga menyebut quest dan level baru."],
      en: ["What is announced for Update 2", "13 new Bloodlines from Common to Mythic, new elements, new attacks and reworked abilities, including two of the Akumas. New modes include Sage Ascension, Eight Seals and Lightning Chakra Mode. There is also a Two-Tailed Beast called Matatari and 4 new locations: Hidden HighCloud Village, Hidden water Village, Mount Myoboko and Akoutsuki Hideout. The event page also lists new quests and levels."],
    },
  ],
  ejaan: [
    { kode: "SRRYFORSHUTDOWN", id: "SRRY tanpa huruf O. Ini kode lain, bukan SORRYFORSHUTDOWN", en: "SRRY without the O. It is a different code from SORRYFORSHUTDOWN" },
    { kode: "SUZANOAWAITED", id: "SUZANO memakai huruf Z, bukan SUSANOO", en: "SUZANO is spelled with a Z, not SUSANOO" },
    { kode: "THELASTSHUTDOWN", id: "dengan THE di depan. LASTSHUTDOWN tanpa THE adalah kode lain", en: "with THE in front. LASTSHUTDOWN without THE is a different code" },
    { kode: "BUGFIX", id: "BUGFIX, BUGFIXES, dan ALLBUGFIXES adalah tiga kode berbeda", en: "BUGFIX, BUGFIXES and ALLBUGFIXES are three different codes" },
    { kode: "400KFAV", id: "FAV saja, bukan FAVORITES seperti kode 100KFAVORITES", en: "just FAV, not FAVORITES as in the code 100KFAVORITES" },
    { kode: "550VISITS", id: "angkanya 550 saja, tanpa huruf K", en: "just the number 550, without a K" },
    { kode: "SWALLOWLOVEU", id: "berakhir dengan satu huruf U, bukan YOU", en: "it ends in a single U, not YOU" },
  ],
  ditolak: t(
    "Kemungkinan besar kamu belum masuk grup Roblox gamenya, Anime Core Studio. Sejak Update 1 pada 19 Desember 2026, kode hanya jalan untuk anggota grup itu. Beberapa kode juga cuma berlaku 1 sampai 7 hari.",
    "You have most likely not joined the game's Roblox group, Anime Core Studio. Since Update 1 on 19 December 2026, codes only work for members of that group. Some codes also last only 1 to 7 days.",
  ),
  kelas: {
    topik: true,
    judul: t("Panduan per topik", "Guides by topic"),
    ket: t("Halaman bergambar yang lebih rinci: naik level dan rank, build dan semua senjata, memilih mata Akuma dan membuka Suzanu, Kuromu dan Shikaku Raid, serta boss Natal dan 6 segel Ice Scythe.", "Illustrated pages with more detail: levels and ranks, builds and every weapon, choosing an Akuma eye and unlocking Suzanu, the Kuromu and Shikaku raids, and the Christmas bosses with the 6 seals of the Ice Scythe."),
  },
  angka: [
    build,
    halaman("levels-ranks", "Levels & Ranks", level, {
      judul: t("Panduan Level & Rank Shinobi Origins", "Shinobi Origins Levels & Ranks Guide"),
      topik: t("Naik Level Cepat & Title", "Level Up Fast & Titles"),
      kartu: t("Naik level, rank, title, Spins, dan clan", "Levelling, ranks, titles, Spins and clans"),
      ringkas: t("Rute tercepat ke level 275, ujian ninja rank sampai Sanin, title terbaik, sumber Spins, dan cara kerja clan.", "The fastest route to level 275, the rank exams up to Sanin, the best titles, where Spins come from, and how clans work."),
      utama: { id: "Gambar resmi: Zaruto dan Sazuke", en: "Official artwork: Zaruto and Sazuke" },
      fakta: [[t("Level maksimal", "Level cap"), t("275", "275")], [t("Pity Mythic", "Mythic pity"), t("800 Spins", "800 Spins")], [t("Slot title", "Title slots"), t("3", "3")]],
    }),
    halaman("builds-weapons", "Builds & Weapons", senjata, {
      judul: t("Panduan Build & Senjata Shinobi Origins", "Shinobi Origins Builds & Weapons Guide"),
      topik: t("Senjata & Outfit Terbaik", "Best Weapon & Outfit"),
      kartu: t("Build boss, senjata, dan PvP, plus semua gear", "Boss, weapon and PvP builds, plus all gear"),
      ringkas: t("Build jurus untuk boss, build senjata dan PvP, cara mendapat semua senjata, dan outfit serta aksesori terbaik.", "The jutsu build for bosses, weapon and PvP builds, how to get every weapon, and the best outfits and accessories."),
      utama: { id: "Ice Scythe dengan keenam segelnya pecah", en: "The Ice Scythe with all six seals broken" },
      fakta: [[t("Batas tiap stat", "Stat cap"), t("225", "225")], [t("Upgrade senjata", "Weapon upgrades"), t("+8", "+8")], [t("Loadouts gratis", "Free loadouts"), t("3", "3")]],
    }),
    halaman("akuma-suzanu", "Akuma & Suzanu", akuma, {
      judul: t("Panduan Akuma & Suzanu Shinobi Origins", "Shinobi Origins Akuma & Suzanu Guide"),
      topik: t("Mata Terbaik & Kamui", "Best Eye & Kamui"),
      kartu: t("Mata terbaik, quest Suzanu, dan peta Kamui", "Best eye, the Suzanu quest and the Kamui map"),
      ringkas: t("Itochi, Obuto, atau Sazuke, cara cepat menaikkan Mastery, quest Suzanu dari Tony, dan memakai peta Kamui.", "Itochi, Obuto or Sazuke, the fastest way to level Mastery, Tony's Suzanu quest, and how to use the Kamui map."),
      utama: { id: "Gambar resmi: Zaruto dan Sazuke", en: "Official artwork: Zaruto and Sazuke" },
      fakta: [[t("Mastery untuk Suzanu", "Mastery for Suzanu"), t("100", "100")], [t("Mark dari Rogue Eyes", "Rogue Eyes marks"), t("12", "12")], [t("Pity Mythic", "Mythic pity"), t("800", "800")]],
    }),
    halaman("kuromu-shikaku", "Kuromu & Shikaku", kuromu, {
      judul: t("Panduan Kuromu & Shikaku Shinobi Origins", "Shinobi Origins Kuromu & Shikaku Guide"),
      topik: t("Raid, Drop & Mode", "Raids, Drops & Modes"),
      kartu: t("Cara masuk raid, peluang drop, dan mode beast", "Raid entry, drop chances and beast modes"),
      ringkas: t("Cara masuk Kuromu Raid, membangunkan Shikaku, aturan 5% damage, skin salju, dan mengisi Tailed Beast Bomb.", "How to enter the Kuromu Raid, wake Shikaku, meet the 5% damage rule, get snow skins and charge the Tailed Beast Bomb."),
      utama: { id: "Gambar resmi: Zaruto dan Kuromu", en: "Official artwork: Zaruto and Kuromu" },
      fakta: [[t("Kuromu Mode", "Kuromu Mode"), t("1,45%", "1.45%")], [t("Shikaku Mode", "Shikaku Mode"), t("2,5%", "2.5%")], [t("Level minimal", "Level needed"), t("100", "100")]],
    }),
    halaman("christmas-event", "Christmas", natal, {
      judul: t("Panduan Event Natal Shinobi Origins", "Shinobi Origins Christmas Event Guide"),
      topik: t("Ice Scythe & Candy Canes", "Ice Scythe & Candy Canes"),
      kartu: t("Rute Candy Canes dan 6 segel Ice Scythe", "Candy Cane route and the 6 Ice Scythe seals"),
      ringkas: t("Letak Santa, Ice King, dan Raza, rute farm Candy Canes, dan cara memecahkan keenam segel Ice Scythe.", "Where to find Santa, the Ice King and Raza, the Candy Cane farm route, and how to break all the Ice Scythe seals."),
      utama: { id: "Gambar resmi: ninja melawan Snow Shikaku", en: "Official artwork: a ninja facing Snow Shikaku" },
      fakta: [[t("Ice Scythe", "Ice Scythe"), t("1%", "1%")], [t("Harga di Elf Shop", "Elf Shop price"), t("550.000", "550,000")], [t("Segel", "Seals"), t("6", "6")]],
    }),
    {
      judul: t("Semua Bloodline dan rarity-nya", "Every Bloodline and its rarity"),
      ket: t("Dari log rilis, catatan Update 1, dan Christmas Update. Peluang pastinya bisa dilihat di Bloodline Rarity List di dalam game.", "From the release log and the Update 1 and Christmas Update notes. The exact odds are in the Bloodline Rarity List inside the game."),
      baris: [
        { kelas: "akuma-suzanu", nama: "Mythic", id: "Akuma Itochi, Akuma Sazuke, dan Akuma Obuto. Peluang ketiganya digabung 0,5% sejak hotfix 19 Desember.", en: "Akuma Itochi, Akuma Sazuke and Akuma Obuto. Together they have a 0.5% chance since the 19 December hotfix." },
        { nama: "Legendary", id: "Golden Sand.", en: "Golden Sand." },
        { nama: "Epic", id: "Byakugen dan Snow. Gentle Palm dari Byakugen menguras Chakra musuh. Snow datang di Christmas Update dengan peluang 2%. Jurusnya memunculkan duri salju, mengubur musuh dalam maelstrom, membekukan mereka, dan memanggil Snow Golem yang ikut bertarung.", en: "Byakugen and Snow. Byakugen's Gentle Palm drains the enemy's Chakra. Snow arrived in the Christmas Update with a 2% chance. It raises snow spikes, buries enemies in a maelstrom, freezes them in ice and brings a Snow Golem to fight next to you." },
        { nama: "Rare", id: "Lava dan Mokuto. Wood Bind dari Mokuto membuat musuh menerima 10% damage tambahan.", en: "Lava and Mokuto. Mokuto's Wood Bind makes enemies take 10% extra damage." },
        { nama: "Uncommon", id: "Hoyoto.", en: "Hoyoto." },
        { nama: "Common", id: "Saara.", en: "Saara." },
        { nama: "Immortal", id: "Datang di Update 1, tapi catatannya tidak menyebut rarity-nya. Curse Connection menandai target setelah 5 pukulan, atau 4 dengan Blood Bond di skill tree. Ritual memantulkan 60% damage yang kamu terima. Christmas Patch menaikkan Curse Connection terhadap boss, dari 3% max health (maksimal 400) ke 6% current health (maksimal 2.750).", en: "Arrived in Update 1, but the notes do not name its rarity. Curse Connection marks a target after 5 hits, or 4 with Blood Bond from the skill tree. Ritual reflects 60% of the damage you take. The Christmas Patch raised Curse Connection on bosses from 3% of max health (up to 400) to 6% of current health (up to 2,750)." },
      ],
    },
    {
      judul: t("Spins: pity dan cara menghematnya", "Spins: pity and how to waste fewer"),
      ket: t("Dari log rilis, Update 1, dan hotfix 19 Desember 2026.", "From the release log, Update 1 and the 19 December 2026 hotfix."),
      baris: [
        { kelas: "levels-ranks", nama: "Pity", id: "Epic di putaran ke-100, Legendary di ke-200, dan Mythic di ke-800.", en: "Epic at 100 spins, Legendary at 200 and Mythic at 800." },
        { nama: "Preferred Bloodline", id: "Klik satu Bloodline di daftar rarity, dan peluangnya naik 1,5x di dalam rarity-nya.", en: "Click a Bloodline in the rarity list to raise its chance 1.5x within its rarity." },
        { nama: "SKIP", id: "Tandai Legendary atau Mythic yang tidak kamu incar. Auto Spin tidak akan berhenti di situ.", en: "Mark a Legendary or Mythic you do not want. Auto Spin will not stop on it." },
        { nama: "Auto Spin", id: "Satu klik memutar terus sampai dapat Bloodline Legendary. Fitur ini berbayar.", en: "One click keeps rolling until you get a Legendary Bloodline. It is a paid extra." },
        { kelas: "levels-ranks", nama: t("Kode 2x Luck", "2x Luck codes"), id: "Cuma jalan 5 sampai 60 menit, jadi tukarkan saat kamu siap memutar Spins.", en: "They only last 5 to 60 minutes, so redeem them when you are ready to roll." },
      ],
    },
    {
      judul: t("Lima elemen dan jurusnya", "The five elements and their jutsus"),
      ket: t("Tiap elemen punya 3 jutsu, dan sejak Update 1 damage-nya mengikuti rarity. Angkanya dari patch 15 dan 19 Desember 2026.", "Each element has 3 jutsus, and since Update 1 its damage scales with rarity. Numbers come from the 15 and 19 December 2026 patches."),
      baris: [
        { kelas: "builds-weapons", nama: "Lightning (Legendary)", id: "Serangannya punya 25% peluang memperlambat musuh. Cooldown Kyrin 24 detik.", en: "Its attacks have a 25% chance to slow enemies. Kyrin has a 24-second cooldown." },
        { nama: "Wind (Rare)", id: "Wind Blade mendorong musuh lebih jauh.", en: "Wind Blade pushes enemies farther." },
        { nama: "Fire (Uncommon)", id: "Fire Breath punya cooldown 17 detik, dan bola yang di-charge maksimal 3,5x ukurannya.", en: "Fire Breath has a 17-second cooldown, and its charged ball grows to 3.5x at most." },
        { nama: "Water (Common)", id: "Water Pump menjangkau 88 studs.", en: "Water Pump reaches 88 studs." },
        { nama: "Earth (Common)", id: "Catatan patch-nya belum menyebut perubahan apa pun.", en: "No patch notes have changed it so far." },
      ],
    },
    {
      judul: t("Semua boss dan drop-nya", "Every boss and its drops"),
      ket: t("Level dari log rilis 13 Desember, drop dari catatan sampai 20 Desember 2026. Santa, Ice King, dan Raza dari Christmas Update dan Christmas Patch 25 Desember. Sejak patch itu, boss jauh lebih jarang memakai skill. Drop diundi terpisah untuk tiap pemain, dan 2x Drops ikut berlaku.", "Levels come from the 13 December release log, drops from notes up to 20 December 2026. Santa, Ice King and Raza come from the Christmas Update and the 25 December Christmas Patch. Since that patch, bosses use their skills much less often. Drops are rolled separately for each player, and 2x Drops counts."),
      baris: [
        { nama: "Kisumo", id: "Level 11.", en: "Level 11." },
        { nama: "Zaruto", id: "Level 30. Peluang 35% memberi Kuromu Chakra, kunci ke Kuromu Raid. Berubah ke wujud One-Tail saat health-nya 50%.", en: "Level 30. Has a 35% chance to give the Kuromu Chakra, the key to the Kuromu Raid. Turns into his One-Tail form at 50% health." },
        { nama: "Zabuzo", id: "Level 36 di log rilis, lalu masuk Rank A di Update 1, yang mulai dari level 40. Cleaversword 5%, ditambah outfit-nya.", en: "Level 36 in the release log, then moved to Rank A in Update 1, which starts at level 40. Cleaversword 5%, plus his outfit." },
        { nama: "Mizaki", id: "Boss Rank A, mulai level 40.", en: "A Rank A boss, from level 40." },
        { nama: "Hidano", id: "Level 42. Scythe-nya 3%, ditambah Hidano Necklace. Menerima 10% lebih sedikit damage sejak health-nya 50%.", en: "Level 42. His Scythe is 3%, plus the Hidano Necklace. Takes 10% less damage once he reaches 50% health." },
        { nama: "Harashi", id: "Level 58. Harashi Outfit 25%.", en: "Level 58. Harashi Outfit 25%." },
        { nama: "Orochimura", id: "Level 73. Orochimura Outfit.", en: "Level 73. Orochimura Outfit." },
        { nama: "Obuto", id: "Rank S, level 125 sampai 150. Gonpai, outfit, mask, dan Purple Cloak. Dia bisa menarikmu ke Kamui Dimension miliknya.", en: "Rank S, level 125 to 150. Gonpai, his outfit, mask and Purple Cloak. He can pull you into his own Kamui Dimension." },
        { nama: "Minado", id: "Ada di Grass Village. Kaijin dan Flash Cloak.", en: "Found in the Grass Village. Kaijin and Flash Cloak." },
        { nama: "Saara", id: "Dilawan lewat misi Desert Warden. Outfit dan gourd-nya.", en: "Fought through the Desert Warden's mission. His outfit and gourd." },
        { kelas: "christmas-event", nama: "Santa", id: "Misi level 200 sampai 240. Menyerang dengan kado yang meledak dan candy cane raksasa. Menjatuhkan kado yang warnanya mengikuti rarity dan 1.000 sampai 2.000 Candy Canes. Health-nya turun dari 50.000 ke 10.000, dan tetap naik kalau lebih banyak pemain ikut bertarung.", en: "Mission for levels 200 to 240. Attacks with exploding presents and giant candy canes. Drops presents colored by rarity and 1,000 to 2,000 Candy Canes. His health went from 50,000 down to 10,000, and it still grows with more players fighting." },
        { kelas: "christmas-event", nama: "Ice King", id: "Misi level 240 sampai 275 di Sand Village. Saat Christmas Update keluar, developer menyebutnya boss tersulit di gamenya. Health-nya kemudian turun dari 70.000 ke 20.000, dan tetap naik kalau lebih banyak pemain ikut bertarung. Menjatuhkan kado, 1.000 sampai 5.000 Candy Canes, dan Ice Scythe dengan peluang 1%.", en: "Mission for levels 240 to 275 in the Sand Village. When the Christmas Update came out, the developer called him the hardest boss in the game. His health has since gone from 70,000 down to 20,000, and it still grows with more players fighting. Drops presents, 1,000 to 5,000 Candy Canes and the Ice Scythe at a 1% chance." },
        { kelas: "christmas-event", nama: "Raza", id: "Ada di Sand Village. Ayah Saara dan ahli Bloodline Snow.", en: "Found in the Sand Village. Saara's father and master of the Snow Bloodline." },
        { nama: t("Membatalkan skill boss Natal", "Cancelling Christmas boss skills"), id: "Santa, Ice King, dan Raza membuat hand sign sebelum memakai skill. Pukul mereka dengan stunning attack untuk membatalkannya.", en: "Santa, Ice King and Raza make hand signs before a skill. Hit them with a stunning attack to cancel it." },
      ],
    },
    {
      judul: t("Event Natal: Candy Canes, kado, dan 2x Drops", "Christmas event: Candy Canes, presents and 2x Drops"),
      ket: t("Dari catatan Christmas Update dan Christmas Patch. Sebagian item hanya ada selama event, tapi tanggal berakhirnya belum disebut.", "From the Christmas Update and Christmas Patch notes. Some items are only available during the event, but the notes do not say when it ends."),
      baris: [
        { kelas: "christmas-event", nama: "Candy Canes", id: "Santa memberi 1.000 sampai 2.000, Ice King 1.000 sampai 5.000, dan musuh lain 5 sampai 30. Kode SNOWY memberi 25.000. Tukar di Elf Shop dengan boost, outfit, dan senjata.", en: "Santa drops 1,000 to 2,000, the Ice King 1,000 to 5,000, and other enemies 5 to 30. The code SNOWY gives 25,000. Trade them at the Elf Shop for boosts, outfits and weapons." },
        { nama: t("Kado", "Presents"), id: "Dari Santa dan Ice King. Pegang satu, lalu klik untuk membukanya.", en: "From Santa and the Ice King. Hold one and click to open it." },
        { kelas: "kuromu-shikaku", nama: t("Kuromu dan Shikaku versi salju", "Snow versions of Kuromu and Shikaku"), id: "Glacier Kuromu dan Snow Shikaku bisa muncul di raid, dengan peluang 5% memberi skin saljunya. Skin itu tetap milikmu sesudah Natal.", en: "Glacier Kuromu and Snow Shikaku can show up in raids, with a 5% chance to drop their snow skin. It stays yours after Christmas." },
        { nama: t("2x Drops akhir pekan", "Weekend 2x Drops"), id: "Berlaku untuk semua pemain tiap Jumat sampai Minggu (waktu EST), setiap minggu. Timer 2x Drops milikmu berhenti dulu selama itu.", en: "On for everyone from Friday to Sunday (EST), every week. Your own 2x Drops timer pauses while it runs." },
      ],
    },
    {
      judul: t("Cara masuk Kuromu Raid dan Shikaku Raid", "How to enter the Kuromu and Shikaku raids"),
      ket: t("Dari catatan Update 1 dan patch sesudahnya. Developer menulis Shikaku dan Shukako untuk beast yang sama.", "From the Update 1 notes and later patches. The developer writes both Shikaku and Shukako for the same beast."),
      baris: [
        { kelas: "kuromu-shikaku", nama: t("Masuk Kuromu Raid", "Entering the Kuromu Raid"), id: "Capai level 100, kalahkan Zaruto sampai dapat Kuromu Chakra, lalu bawa ke NPC di gua. Gerbangnya terbuka lewat quest itu.", en: "Reach level 100, beat Zaruto until you get the Kuromu Chakra, then bring it to the NPC at the cave. That quest opens the gate." },
        { nama: t("Hadiah Kuromu Raid", "Kuromu Raid rewards"), id: "Ryo, Spins, dan peluang 1,45% untuk Kuromu Mode. Health Kuromu dibatasi 200.000. Sejak Christmas Patch, pukulan Kuromu dan Glacier Kuromu lebih lemah dan mereka hampir tidak heal.", en: "Ryo, Spins and a 1.45% chance at the Kuromu Mode. Kuromu's health is capped at 200,000. Since the Christmas Patch, Kuromu and Glacier Kuromu hit less hard and barely heal." },
        { kelas: "kuromu-shikaku", nama: t("Masuk Shikaku Raid", "Entering the Shikaku Raid"), id: "Kalahkan Saara dari misi Desert Warden. Ada 40% peluang beast-nya bangun di Sand Arena.", en: "Defeat Saara from the Desert Warden's mission. There is a 40% chance the beast awakens in the Sand Arena." },
        { nama: t("Hadiah Shikaku Raid", "Shikaku Raid rewards"), id: "Peluang 2,5% untuk Shikaku Mode. Mode ini langsung memberi Chakra Form, sedangkan Blood Form terbuka di Mastery 35 dan Hybrid Form di Mastery 60.", en: "A 2.5% chance at the Shikaku Mode. It comes with the Chakra Form, while the Blood Form unlocks at Mastery 35 and the Hybrid Form at Mastery 60." },
        { nama: "PvP", id: "Mati di dalam arena raid yang sedang berjalan.", en: "Turned off inside an active raid arena." },
      ],
    },
    {
      judul: t("Cara membuka Suzanu", "How to unlock Suzanu"),
      ket: t("Khusus pemilik Bloodline Akuma, menurut questline baru di patch 20 Desember 2026, dengan bonus M1 dari patch 22 Desember. Developer juga menulisnya Susanoo.", "Only for players with an Akuma Bloodline, following the new questline from the 20 December 2026 patch, with the M1 bonus from the 22 December patch. The developer also spells it Susanoo."),
      baris: [
        { kelas: "akuma-suzanu", nama: t("1. Latihan", "1. Training"), id: "Temui Tony Uch di Uch House dan selesaikan 3 latihan. Tidak ada jeda tunggu lagi di antaranya.", en: "Meet Tony Uch at the Uch House and finish 3 trainings. There is no waiting between them anymore." },
        { nama: t("2. Kumpulkan 12 mark", "2. Collect 12 marks"), id: "Kalahkan pemain level 100 ke atas saat Mangekyou-mu aktif untuk 3 mark, atau Rogue Uch dari misi Rogue Eyes untuk 1 mark.", en: "Defeat a level 100+ player with your Mangekyou on for 3 marks, or a Rogue Uch from the Rogue Eyes mission for 1 mark." },
        { nama: t("3. Lawan Tony", "3. Fight Tony"), id: "Ini langkah terakhir questline-nya.", en: "This is the last step of the questline." },
        { nama: "Ribs", id: "+15 Taijutsu, +25 Ninjutsu, +100 HP, dan damage yang diterima -5%.", en: "+15 Taijutsu, +25 Ninjutsu, +100 HP and -5% damage taken." },
        { nama: "Arms", id: "+35 Taijutsu, +50 Ninjutsu, +200 HP, damage yang diterima -10%, dan Suzanu M1 memberi +35 Taijutsu.", en: "+35 Taijutsu, +50 Ninjutsu, +200 HP, -10% damage taken, and Suzanu M1 gives +35 Taijutsu." },
        { nama: "Full", id: "+50 Taijutsu, +80 Ninjutsu, +350 HP, damage yang diterima -15%, dan Suzanu M1 memberi +90 Taijutsu.", en: "+50 Taijutsu, +80 Ninjutsu, +350 HP, -15% damage taken, and Suzanu M1 gives +90 Taijutsu." },
      ],
    },
    {
      judul: t("Membuka wujud Kuromu, Shikaku, dan Suzanu lewat Mastery", "Unlocking Kuromu, Shikaku and Suzanu forms with Mastery"),
      ket: t("Sejak patch 22 Desember 2026, jalur ketiganya tidak ada lagi di skill tree. Poin yang sudah kamu pakai di sana kembali saat kamu masuk. Level di bawah sudah mengikuti Update 1 Patch 2, yang membuat beberapa wujud terbuka lebih cepat.", "Since the 22 December 2026 patch, these three paths are no longer in the skill tree. The points you spent there come back when you join. The levels below follow Update 1 Patch 2, which made some forms unlock sooner."),
      baris: [
        { nama: t("Cara menaikkannya", "How to level it"), id: "Kalahkan NPC selama mode-nya aktif. Mastery naik dari 0 sampai 100, dan boost 2x MASTERY ikut berlaku. Klik bar mastery di layar untuk melihat level yang membuka tiap wujud.", en: "Defeat NPCs while the mode is on. Mastery goes from 0 to 100, and 2x MASTERY boosts count. Click the mastery bar on your screen to see the level that unlocks each form." },
        { kelas: "kuromu-shikaku", nama: "Kuromu", id: "Two Tails di 15, Three Tails di 35, Four Tails di 60, dan Six Tails di 80.", en: "Two Tails at 15, Three Tails at 35, Four Tails at 60 and Six Tails at 80." },
        { kelas: "kuromu-shikaku", nama: "Shikaku", id: "Blood Form di 35 dan Hybrid Form di 60.", en: "Blood Form at 35 and Hybrid Form at 60." },
        { nama: t("Health dari wujud Shikaku", "Health from Shikaku forms"), id: "Chakra Form +140, Blood Form +355, dan Hybrid Form +410. Sebelumnya 60, 100, dan 140.", en: "Chakra Form +140, Blood Form +355 and Hybrid Form +410. It was 60, 100 and 140 before." },
        { kelas: "akuma-suzanu", nama: "Suzanu", id: "Satu Mastery dipakai bersama oleh ketiga Akuma. Tahapnya tetap dibuka lewat Tony.", en: "All three Akumas share one Mastery. Its stages still come from Tony." },
        { nama: t("Pasif dari skill tree lama", "Old skill tree passives"), id: "Sekarang gratis di level Mastery tertentu dengan efek yang sama, selama mode-nya aktif.", en: "Now free at certain Mastery levels with the same effects, as long as the mode is on." },
        { nama: t("Sudah punya wujudnya?", "Already had a form?"), id: "Kamu langsung mendapat Mastery yang dibutuhkan, beserta semua pasif sampai level itu. Kalau Mastery-mu sudah melewati syarat yang baru, wujudnya kamu dapat saat masuk.", en: "You get the Mastery it needs right away, plus every passive up to that level. If your Mastery is already past the new requirement, you get the form when you join." },
      ],
    },
    {
      judul: t("Bonus tiap tahap mata Akuma", "Akuma eye bonuses at each stage"),
      ket: t("Dari patch 22 Desember 2026, dengan angka Itochi dan Sazuke dari Update 1 Patch 2 sesudahnya. Developer menulis dua angka chakra untuk tiap tomoe tanpa menjelaskan bedanya. Mata Akuma tidak lagi menambah Weapon damage.", "From the 22 December 2026 patch, with the Itochi and Sazuke numbers from Update 1 Patch 2 after it. The developer lists two chakra numbers for each tomoe without explaining the difference. Akuma eyes no longer add Weapon damage."),
      baris: [
        { nama: "1 tomoe", id: "+10 Ninjutsu, +5 Taijutsu, dan +75 / +50 chakra.", en: "+10 Ninjutsu, +5 Taijutsu and +75 / +50 chakra." },
        { nama: "2 tomoe", id: "+15 Ninjutsu, +10 Taijutsu, +125 / +100 chakra, dan cooldown jutsu -0,5 detik.", en: "+15 Ninjutsu, +10 Taijutsu, +125 / +100 chakra and -0.5 s jutsu cooldown." },
        { nama: "3 tomoe", id: "+25 Ninjutsu, +15 Taijutsu, +175 / +150 chakra, dan cooldown jutsu -1 detik.", en: "+25 Ninjutsu, +15 Taijutsu, +175 / +150 chakra and -1 s jutsu cooldown." },
        { kelas: "akuma-suzanu", nama: "Mangekyou Itochi", id: "Yang terkuat sejak Patch 2: +120 Ninjutsu, +60 Taijutsu, +300 chakra, +125 HP, dan cooldown jutsu -1,5 detik.", en: "The strongest since Patch 2: +120 Ninjutsu, +60 Taijutsu, +300 chakra, +125 HP and -1.5 s jutsu cooldown." },
        { kelas: "akuma-suzanu", nama: "Mangekyou Sazuke", id: "+40 Ninjutsu, +25 Taijutsu, +250 chakra, +100 HP, dan cooldown jutsu -1,5 detik.", en: "+40 Ninjutsu, +25 Taijutsu, +250 chakra, +100 HP and -1.5 s jutsu cooldown." },
        { kelas: "akuma-suzanu", nama: "Mangekyou Obuto", id: "+50 Ninjutsu, +28 Taijutsu, +275 chakra, +110 HP, dan cooldown jutsu -1,5 detik.", en: "+50 Ninjutsu, +28 Taijutsu, +275 chakra, +110 HP and -1.5 s jutsu cooldown." },
        { nama: t("Digabung dengan wujud beast", "Together with a beast form"), id: "Ninjutsu dan Taijutsu dihitung dari yang lebih besar ditambah setengah yang lebih kecil. Contoh: Six Tails (+165) dan Mangekyou Sazuke (+40) jadi +185 Ninjutsu. Health dan chakra tetap dijumlahkan penuh.", en: "Ninjutsu and Taijutsu use the bigger bonus plus half of the smaller one. Example: Six Tails (+165) and Mangekyou Sazuke (+40) make +185 Ninjutsu. Health and chakra still add up in full." },
        { nama: t("Batas potongan cooldown", "Cooldown cap"), id: "Semua mode digabung paling banyak memotong cooldown jutsu 1,5 detik.", en: "All modes together cut jutsu cooldowns by 1.5 s at most." },
      ],
    },
    {
      judul: t("Naik level, misi, dan ninja rank", "Levelling, missions and ninja ranks"),
      ket: t("Dari catatan 13 sampai 19 Desember 2026, ditambah Christmas Update.", "From the notes between 13 and 19 December 2026, plus the Christmas Update."),
      baris: [
        { kelas: "levels-ranks", nama: t("Level maksimal", "Level cap"), id: "275 sejak Christmas Update. Sebelumnya 75 saat rilis, lalu 100, lalu 200.", en: "275 since the Christmas Update. It was 75 at release, then 100, then 200." },
        { nama: t("Batas stat", "Stat cap"), id: "225 sejak Christmas Update, naik dari 150.", en: "225 since the Christmas Update, up from 150." },
        { nama: "HP", id: "Mulai dari 100, lalu bertambah 7 tiap level.", en: "Starts at 100 and grows by 7 every level." },
        {
          kelas: "levels-ranks",
          nama: t("Cara tercepat naik level", "The fastest way to level"),
          id: "Saran pemain di Discord resmi, 25 sampai 27 Desember:",
          en: "What players on the official Discord suggest, 25 to 27 December:",
          langkah: {
            id: ["Ikuti misi yang disarankan di tracker sampai misi rank A terbuka.", "Ulangi misi rank A. XP-nya mengikuti levelmu. Banyak yang memilih Grass Village karena lokasinya berdekatan.", "Main dalam party. Party berisi 6 orang memberi sekitar +20% XP, dan anggotanya tidak harus temanmu.", "Nyalakan 2x XP dari Elf Shop selama event Natal, harganya 500 Candy Canes."],
            en: ["Follow the recommended mission in the tracker until rank A missions open.", "Repeat rank A missions. Their XP grows with your level. Many players pick the Grass Village because its locations are close together.", "Play in a party. A party of 6 gives about +20% XP, and the members do not have to be your friends.", "Turn on 2x XP from the Elf Shop during the Christmas event, for 500 Candy Canes."],
          },
        },
        {
          nama: t("Setelah level 100", "After level 100"),
          id: "Urutan yang paling sering disebut pemain:",
          en: "The order players mention most:",
          langkah: {
            id: ["Naikkan Mastery mata Akuma sampai 100, lalu buka Suzanu.", "Penuhi Ninjutsu, lalu Taijutsu.", "Ulangi Kuromu Raid sampai dapat Kuromu Mode.", "Baru kejar Ice Scythe atau skin salju."],
            en: ["Level your Akuma eye's Mastery to 100, then unlock Suzanu.", "Max Ninjutsu, then Taijutsu.", "Repeat the Kuromu Raid until you get Kuromu Mode.", "Only then go for the Ice Scythe or the snow skins."],
          },
        },
        { kelas: "levels-ranks", nama: t("Misi", "Missions"), id: "Rank F sampai S, dan bisa dibagikan ke party. XP satu misi dibatasi 1,2 bar level, atau 2 untuk misi Special.", en: "Rank F to S, and you can share them with your party. One mission gives at most 1.2 level bars of XP, or 2 for Special missions." },
        { nama: t("Misi level 200 sampai 275", "Missions from level 200 to 275"), id: "Christmas Update menambah 19 misi rank A di rentang ini.", en: "The Christmas Update added 19 rank A missions in this range." },
        { nama: t("Misi tanpa bertarung", "Missions without fighting"), id: "Ada 20, dari rank F sampai A: mengantar surat, menjinakkan kunai, berpatroli, dan menangkap anak kucing yang bisa teleport.", en: "There are 20, from rank F to A: deliver letters, defuse kunai, run patrols and catch kittens that teleport." },
        { kelas: "levels-ranks", nama: "Ninja rank", id: "Academy Student, Chunin, Jonin, ANBO, lalu Sanin, masing-masing dengan ujian. ANBO dan Sanin tidak lagi meminta misi S.", en: "Academy Student, Chunin, Jonin, ANBO, then Sanin, each with an exam. ANBO and Sanin no longer need S missions." },
        { nama: "Sand Village", id: "Terbuka untuk semua pemain, tapi disarankan mulai level 100.", en: "Open to every player, but level 100 is recommended." },
        { kelas: "levels-ranks", nama: "Titles", id: "Didapat dari rank, misi, boss, waktu bermain, dan PvP. Pasang sampai 3 sekaligus untuk buff-nya.", en: "Earned from ranks, missions, bosses, playtime and PvP. Equip up to 3 at once for their buffs." },
        { kelas: "levels-ranks", nama: "Clan", id: "Muat sampai 30 anggota. Misi, boss, raid, dan kemenangan PvP menaikkan peringkat mingguannya.", en: "Holds up to 30 members. Missions, bosses, raids and PvP wins raise its weekly ranking." },
      ],
    },
    {
      judul: t("Senjata Mythic, senjata Natal, dan Forge", "Mythic weapons, Christmas weapons and the Forge"),
      ket: t("Dari log rilis, Update 1, Christmas Update, dan Christmas Patch. Di PC, skill senjata dipakai dengan klik kanan + E.", "From the release log, Update 1, the Christmas Update and the Christmas Patch. On PC, weapon skills are on right click + E."),
      baris: [
        { kelas: "builds-weapons", nama: "Gonpai", id: "War fan Mythic dari Obuto. Combo M1 5 pukulan yang ditutup hembusan angin, ditambah skill Great Tornado.", en: "A Mythic war fan from Obuto. A 5-hit M1 combo that ends in a gust of wind, plus the Great Tornado skill." },
        { kelas: "builds-weapons", nama: "Kaijin", id: "Kunai Mythic dari Minado. Pukulan ke-5 disertai dash, dan Flash Mark membuatmu teleport ke kunai yang dilempar.", en: "A Mythic kunai from Minado. The 5th hit comes with a dash, and Flash Mark teleports you to the thrown kunai." },
        { nama: t("Penembus guard", "Guard breakers"), id: "Cleaversword, Shark Sword, dan Blood Scythe lebih cepat mematahkan guard musuh.", en: "Cleaversword, Shark Sword and Blood Scythe break an enemy's guard faster." },
        { kelas: "builds-weapons", nama: "Blood Scythe", id: "Sejak Christmas Update punya skill Ritual Slash, putaran penuh yang mencuri nyawa.", en: "Since the Christmas Update it has a skill, Ritual Slash, a full spin that steals life." },
        { kelas: "christmas-event", nama: "Ice Scythe (Unique Limited)", id: "Patahkan 6 seal-nya untuk membangkitkan kekuatan penuhnya. Peluang drop dari Ice King naik dari 0,1% ke 1%, dan weapon bonus-nya dari +150% ke +200% (di 150 Weapon point).", en: "Break its 6 seals to wake its full power. Its drop chance from the Ice King rose from 0.1% to 1%, and its weapon bonus from +150% to +200% (at 150 Weapon points)." },
        { kelas: "builds-weapons", nama: "Ice Katana (Limited)", id: "Combo cepat dan Frost Crescent, tebasan yang melesat melintasi medan.", en: "A fast combo and Frost Crescent, a slash that flies across the field." },
        { kelas: "builds-weapons", nama: "Candy Cane Sword (Limited)", id: "Menjatuhkan kado yang meledak di kepala target.", en: "Drops an exploding present on your target's head." },
        { kelas: "builds-weapons", nama: "Forge", id: "Naikkan senjata sampai +8 di Blacksmith.", en: "Upgrade a weapon up to +8 at the Blacksmith." },
      ],
    },
    {
      judul: t("Tombol mode dan Substitution", "Mode and Substitution controls"),
      ket: t("Dari catatan 15, 19, dan 22 Desember 2026.", "From the 15, 19 and 22 December 2026 notes."),
      baris: [
        { nama: t("Pilih mode di PC", "Pick a mode on PC"), id: "Tahan C untuk mata atau Z untuk mode beast, lalu tekan angka tahapnya.", en: "Hold C for the eye or Z for a beast mode, then press the number of the stage." },
        { nama: t("Pilih mode di HP", "Pick a mode on mobile"), id: "Ketuk cepat tombol Akuma atau Kuromu untuk membuka daftarnya.", en: "Quickly tap the Akuma or Kuromu button to open the list." },
        { nama: t("Pilih mode di controller", "Pick a mode on controller"), id: "Tahan B, pilih dengan D-pad, lalu tekan A.", en: "Hold B, choose with the D-pad, then press A." },
        { nama: t("Matikan transformasi", "Turn transformations off"), id: "Ketuk X untuk turun satu tahap, tahan X untuk mematikan semuanya.", en: "Tap X to go down one stage, hold X to end them all." },
        { nama: t("Isi chakra", "Charge chakra"), id: "Tahan C. Dari kosong sampai penuh sekitar 2,5 detik untuk semua pemain, berapa pun chakra maksimalnya.", en: "Hold C. It takes about 2.5 seconds from empty for every player, whatever their max chakra." },
        { nama: "Substitution", id: "Lolos dari combo saat kamu stun atau ragdoll. Ctrl di PC, Dash di controller, dan tombol sendiri di HP. Cooldown-nya 35 detik.", en: "Escapes a combo while you are stunned or ragdolled. Ctrl on PC, Dash on controller, and its own button on mobile. It has a 35-second cooldown." },
      ],
    },
    {
      judul: t("Aturan PvP", "PvP rules"),
      ket: t("Dari Update 1, 19 Desember 2026, ditambah safe zone dari patch 22 Desember, aturan Kamui dari Update 1 Patch 2, friendly fire dari Christmas Update, dan bonus senjata dari Christmas Patch.", "From Update 1 on 19 December 2026, plus the safe zone from the 22 December patch, the Kamui rules from Update 1 Patch 2, friendly fire from the Christmas Update and weapon bonuses from the Christmas Patch."),
      baris: [
        { nama: t("Saat baru masuk", "When you join"), id: "PvP langsung aktif.", en: "PvP is on by default." },
        { nama: t("Sesudah dikalahkan pemain", "After another player beats you"), id: "Kamu terlindungi dari PvP selama 30 menit.", en: "You get 30 minutes of PvP protection." },
        { nama: t("Selama bertarung", "While fighting"), id: "Health tidak pulih sendiri, dan kamu tidak bisa pindah server.", en: "Health does not regenerate, and you cannot hop servers." },
        { nama: t("Bonus senjata", "Weapon bonuses"), id: "Cuma dihitung setengah terhadap pemain.", en: "They count only half against players." },
        { nama: "Grass Village", id: "Seluruh desa dari gerbang ke dalam adalah safe zone. Pemain tidak bisa saling memukul, tapi NPC tetap menyerang.", en: "The whole village, from the gate in, is a safe zone. Players cannot hit each other, but NPCs still attack." },
        { nama: "Kamui Dimension", id: "Bisa membawa party-mu, bahkan dari dalam safe zone, tapi pemain di luar party tetap tertinggal. Boss dan NPC di dalam safe zone juga bisa ikut ditarik, karena safe zone hanya melindungi pemain.", en: "Takes your party with you, even inside a safe zone, but players outside your party stay behind. Bosses and NPCs inside a safe zone can be taken too, because the safe zone only protects players." },
        { nama: t("Portal Kamui", "Kamui portal"), id: "Hanya party-mu atau pemain dengan PvP aktif yang bisa ikut masuk.", en: "Only your party or players with PvP on can follow you through it." },
        { nama: "Friendly fire", id: "Anggota party dan clan tidak lagi saling memukul tanpa sengaja. Mau bertarung? Kalian berdua harus menyalakan Friendly fire di SETTINGS.", en: "Party and clan members no longer hit each other by accident. Want to fight? Both of you turn on Friendly fire in SETTINGS." },
      ],
    },
  ],
  lain: [
    {
      id: ["Peta desa, Inventory, dan Loadouts", "Sejak Christmas Update, peta desa bisa mencari NPC atau boss mana pun. Tekan TRACK untuk menandainya di dunia game. Inventory ada di sebelah hotbar (tombol ` di PC), tempat kamu menyeret skill dan item ke slot. Loadouts menyimpan 3 set lengkap secara gratis."],
      en: ["Village map, Inventory and Loadouts", "Since the Christmas Update, the village map finds any NPC or boss. Press TRACK to mark it in the world. The Inventory sits next to the hotbar (the ` key on PC), and you drag skills and items from it to your slots. Loadouts save 3 full sets for free."],
    },
    {
      id: ["Mau tampilan lama?", "Nyalakan Old interface di SETTINGS > VIDEO & AUDIO, di bawah fast mode. Kamu juga ditanya sekali saat masuk. Di controller, tekan View atau R3 di menu mana pun untuk memunculkan kursor. Gerakkan dengan stick, lalu tekan A (✕ di PlayStation) untuk klik."],
      en: ["Prefer the old look?", "Turn on Old interface in SETTINGS > VIDEO & AUDIO, below fast mode. You are also asked once when you join. On controller, press View or R3 on any menu to get a cursor. Move it with the stick and press A (✕ on PlayStation) to click."],
    },
    {
      id: ["Efek Suzanu terlalu ramai di layar?", "Buka tab Graphics di pengaturan. Di sana ada pilihan untuk mengurangi efek dan opacity Suzanu, termasuk milik pemain lain yang mengganggumu. Dua pengaturan lain bisa meringankan perangkat yang lemah: jarak pohon yang digambar dan sembunyikan jutsu pemain lain."],
      en: ["Suzanu effects too much on your screen?", "Open the Graphics tab in the settings. It has options to lower Suzanu effects and opacity if they bother you. Two more settings help weaker devices: tree rendering distance and hiding other players' jutsus."],
    },
    {
      id: ["Awas server Discord palsu", "Developer memperingatkan pada 19 Desember 2026 bahwa ada server tiruan yang mengaku komunitas resmi Shinobi Origins, lalu mengumumkan tautan resmi baru pada 23 Desember: discord.gg/shinobioriginsofc. Percayai hanya tautan dari server resminya, dan jangan membagikan data akun atau mengunduh apa pun dari tautan yang mencurigakan."],
      en: ["Watch out for fake Discord servers", "On 19 December 2026 the developer warned about copycat servers posing as the official Shinobi Origins community, and on 22 December it announced a new official link: discord.gg/shinobioriginsofc. Only trust links from the official server, and never share account details or download anything from suspicious links."],
    },
  ],
  gambar: [],
  sumberUpdate: {
    url: "https://discord.gg/shinobioriginsofc",
    id: ["Dirangkum dari pengumuman dan change log di", "Discord resmi Shinobi Origins"],
    en: ["Summarised from the announcements and change logs on the", "official Shinobi Origins Discord"],
  },
  update: [
    { waktu: "2026-12-25T00:31:00Z", kode: [],
      id: ["Janji sesudah masukan pemain", "Developer menanggapi masukan pemain soal Christmas Update. Perubahannya datang di Christmas Patch pada hari yang sama."],
      en: ["Promises after player feedback", "The developer responded to player feedback on the Christmas Update. The changes arrived in the Christmas Patch later that day."],
      rincian: {
        id: ["UI: developer berjanji mengembalikan yang lama. Sejak Christmas Patch, yang lama bisa dinyalakan di pengaturan", "Ice Scythe: dijanjikan lebih mudah didapat, dan peluang drop-nya naik di patch itu", "Item Natal lainnya: dijanjikan lebih mudah didapat juga", "Bug: developer berjanji memperbaiki semua yang dilaporkan komunitas"],
        en: ["UI: the developer promised to bring the old one back. Since the Christmas Patch, you can turn it on in the settings", "Ice Scythe: promised to be easier to get, and its drop rate went up in that patch", "Other Christmas items: promised to be easier to get too", "Bugs: the developer promised to fix everything the community reported"],
      } },
    { waktu: "2026-12-24T23:07:00Z", besar: true, kode: ["MERRYCHRISTMAS", "SNOWNOW", "ICEKINGANDSANTA", "LOVEYALL"],
      id: ["Christmas Update: Bloodline Snow dan level 275", "Kedua desa tertutup salju, boss dan senjata baru datang, dan batas level naik ke 275."],
      en: ["Christmas Update: Snow Bloodline and level 275", "Both villages are covered in snow, new bosses and weapons arrived, and the level cap went up to 275."],
      rincian: {
        id: ["Event Natal: kumpulkan Candy Canes dari boss dan musuh, lalu tukar di Elf Shop", "2x Drops: untuk semua pemain tiap Jumat sampai Minggu (waktu EST), setiap minggu", "Boss: Santa, Ice King, dan Raza, ditambah Glacier Kuromu dan Snow Shikaku di raid", "Bloodline: Snow, rarity Epic, dengan peluang 2%", "Senjata Limited: Ice Scythe, Ice Katana, dan Candy Cane Sword", "Blood Scythe: skill baru Ritual Slash", "Outfit: Santa, Elf, Snowman, Ice King, dan Boreal, ditambah tombol HAT dan HAIR", "Level: batasnya naik dari 200 ke 275, dan batas stat dari 150 ke 225", "Misi: 19 misi rank A baru untuk level 200 sampai 275, dan 20 misi tanpa bertarung. Penunjuk misi tidak lagi mengulang misi yang sama", "Tampilan: HUD dan menu baru, peta desa dengan TRACK, Inventory, dan 3 Loadouts gratis", "Party dan clan: anggota tidak lagi saling memukul, kecuali keduanya menyalakan Friendly fire", "Perbaikan bug: antara lain Spiral Gale, Kamuy, Sand Spikes, dan Spirit Bomb"],
        en: ["Christmas event: collect Candy Canes from bosses and enemies, then trade them at the Elf Shop", "2x Drops: on for everyone from Friday to Sunday (EST), every week", "Bosses: Santa, Ice King and Raza, plus Glacier Kuromu and Snow Shikaku in raids", "Bloodline: Snow, Epic rarity, with a 2% chance", "Limited weapons: Ice Scythe, Ice Katana and Candy Cane Sword", "Blood Scythe: a new skill, Ritual Slash", "Outfits: Santa, Elf, Snowman, Ice King and Boreal, plus HAT and HAIR buttons", "Level: the cap went from 200 to 275, and the stat cap from 150 to 225", "Missions: 19 new rank A missions for levels 200 to 275, and 20 missions without fighting. The mission trail no longer repeats the same one", "Interface: a new HUD and menus, a village map with TRACK, an Inventory and 3 free Loadouts", "Party and clan: members no longer hit each other unless both turn on Friendly fire", "Bug fixes: Spiral Gale, Kamuy, Sand Spikes and Spirit Bomb, among others"],
      } },
    { waktu: "2026-12-23T21:20:00Z", kode: ["10MVISITS", "80KDC", "500KVISITS", "60KLIKES"],
      id: ["Empat kode baru", "10MVISITS dibagikan beberapa jam lebih dulu. Tiga kode lainnya cuma berlaku satu hari."],
      en: ["Four new codes", "10MVISITS came out a few hours earlier. The other three lasted only one day."] },
    { waktu: "2026-12-22T18:47:00Z", kode: [],
      id: ["Update 1 Patch 2", "Beberapa wujud terbuka lebih cepat, Itochi punya Mangekyou terkuat, dan Shikaku mendapat lebih banyak health."],
      en: ["Update 1 Patch 2", "Some forms unlock sooner, Itochi has the strongest Mangekyou, and the Shikaku has more health."],
      rincian: {
        id: ["Mastery: bar di layar mengikuti mode yang aktif. Klik untuk melihat level yang membuka tiap wujud", "Wujud: Six Tails terbuka di Mastery 80 (sebelumnya 100), Blood Form di 35 (sebelumnya 40), dan Hybrid Form di 60 (sebelumnya 100)", "Mangekyou Itochi: +120 Ninjutsu, +60 Taijutsu, +300 chakra, dan +125 health", "Mangekyou Sazuke: +40 Ninjutsu, +25 Taijutsu, +250 chakra, dan +100 health", "Shikaku: Chakra Form +140 health, Blood Form +355, dan Hybrid Form +410", "Kamui Dimension: bisa membawa party-mu lagi, bahkan di dalam safe zone", "Ikon: baru untuk kepalan Suzanu dan kelima elemen"],
        en: ["Mastery: the bar on your screen follows the mode you have on. Click it to see the level that unlocks each form", "Forms: Six Tails unlocks at Mastery 80 (was 100), the Blood Form at 35 (was 40) and the Hybrid Form at 60 (was 100)", "Mangekyou Itochi: +120 Ninjutsu, +60 Taijutsu, +300 chakra and +125 health", "Mangekyou Sazuke: +40 Ninjutsu, +25 Taijutsu, +250 chakra and +100 health", "Shikaku: Chakra Form +140 health, Blood Form +355 and Hybrid Form +410", "Kamui Dimension: takes your party again, even inside a safe zone", "Icons: new ones for the Suzanu fists and all five elements"],
      } },
    { waktu: "2026-12-22T15:42:00Z", besar: true, kode: ["9MVISITS", "400KFAV", "50KLIKES", "60KDC"],
      id: ["Mastery untuk Kuromu, Shikaku, dan Suzanu", "Ketiga jalurnya pindah dari skill tree ke Mastery, Grass Village jadi safe zone, dan memakai dua mode sekaligus di-nerf."],
      en: ["Mastery for Kuromu, Shikaku and Suzanu", "All three paths moved from the skill tree to Mastery, the Grass Village became a safe zone, and using two modes at once was nerfed."],
      rincian: {
        id: ["Mastery: naik dari 0 sampai 100 dengan mengalahkan NPC saat mode aktif, dan poin skill tree lamamu dikembalikan", "Grass Village: pemain tidak bisa saling memukul di dalamnya, tapi NPC tetap menyerang", "Dua mode sekaligus: bonus yang lebih kecil cuma dihitung setengah, dan potongan cooldown jutsu maksimal 1,5 detik", "Mata Akuma: tidak lagi menambah Weapon damage, dan hanya Mangekyou yang memberi health", "Kuromu: wujudnya tidak lagi memberi % damage, kekuatannya dari poin Ninjutsu", "Suzanu M1: +35 Taijutsu dengan Arms dan +90 dengan Full", "Kamui Dimension: bisa membawa boss lagi, tapi menutup setelah 5 detik. Raid boss Kuromu dan Shikaku tidak ikut tertarik", "Chakra: mengisi dari kosong sekitar 2,5 detik untuk semua pemain", "Black Fire: hanya membakar pemain yang bisa kamu lihat, dan Amaterasu Explosion tidak lagi menembus dinding", "Combo: burn dan bleed sekarang dihitung sebagai pukulan"],
        en: ["Mastery: goes from 0 to 100 by defeating NPCs while the mode is on, and your old skill tree points come back", "Grass Village: players cannot hit each other inside, but NPCs still attack", "Two modes at once: the smaller bonus only counts for half, and jutsu cooldown cuts stop at 1.5 seconds", "Akuma eyes: no longer add Weapon damage, and only the Mangekyou gives health", "Kuromu: its forms no longer give % damage, their power comes from Ninjutsu points", "Suzanu M1: +35 Taijutsu with the Arms and +90 with the Full Suzanu", "Kamui Dimension: takes bosses again but closes after 5 seconds. Raid bosses Kuromu and Shikaku are not pulled in", "Chakra: charging from empty takes about 2.5 seconds for everyone", "Black Fire: only burns players you can see, and Amaterasu Explosion no longer hits through walls", "Combos: burn and bleed now count as hits"],
      } },
    { waktu: "2026-12-20T15:07:00Z", kode: ["300KFAVORITES", "5MVISITS", "20KLIKES"],
      id: ["Tiga target komunitas tercapai", "Tiga kode dibagikan sekaligus, dan cuma berlaku satu hari."],
      en: ["Three community goals reached", "Three codes were released at once, and they last only one day."] },
    { waktu: "2026-12-20T07:59:00Z", kode: ["BUGFIX"],
      id: ["Perbaikan chakra dan raid", "Patch kecil yang membereskan chakra dan membuat raid lebih adil."],
      en: ["Chakra and raid fixes", "A small patch that fixes chakra problems and makes raids fairer."],
      rincian: {
        id: ["Chakra: bar-nya penuh saat kamu masuk, dan tidak lagi berkurang saat berdiri di air", "Mangekyou: tidak lagi memotong chakra jadi setengah", "Raid: PvP mati di arena yang sedang berjalan", "Phase Shift: serangan boss dan raid tidak lagi dipantulkan", "2x Drops: panel boss sekarang menampilkan peluangmu yang sebenarnya"],
        en: ["Chakra: the bar is full when you join, and standing on water no longer drains it", "Mangekyou: no longer cuts your chakra in half", "Raids: PvP is off inside an active arena", "Phase Shift: no longer sends boss and raid attacks back", "2x Drops: the boss panel now shows your real chance"],
      } },
    { waktu: "2026-12-20T02:06:00Z", besar: true, kode: ["SUZANOAWAITED", "THELASTSHUTDOWN"],
      id: ["Suzanu lebih kuat dan kit baru Akuma Obuto", "Suzanu mendapat skill tree dan questline sendiri, dan Akuma Obuto dirombak."],
      en: ["Stronger Suzanu and a new Akuma Obuto kit", "Suzanu got its own skill tree and questline, and Akuma Obuto was reworked."],
      rincian: {
        id: ["Suzanu: ketiga tahapnya lebih kuat dan sekarang mengurangi damage yang kamu terima", "Questline: latihan bersama Tony, berburu 12 mark Mangekyou, lalu melawannya", "Akuma Obuto: Phase Shift, Void Vortex, dan Kamui Dimension dibuat ulang", "Shikaku: Blood Form dan Hybrid Form kini dibuka lewat skill tree", "Immortal: Blood Bond, Endless Ritual, Cursed Wound, dan Pain Mirror", "Spins: tanda ASK dan SKIP di tiap Legendary dan Mythic"],
        en: ["Suzanu: all three stages are stronger and now reduce the damage you take", "Questline: train with Tony, hunt 12 Mangekyou marks, then fight him", "Akuma Obuto: Phase Shift, Void Vortex and Kamui Dimension were remade", "Shikaku: the Blood and Hybrid Forms now unlock in the skill tree", "Immortal: Blood Bond, Endless Ritual, Cursed Wound and Pain Mirror", "Spins: ASK and SKIP tags on every Legendary and Mythic"],
      } },
    { waktu: "2026-12-19T23:22:00Z", kode: ["UPDATE1", "SANDVILLAGE", "SRRYFORSHUTDOWN", "SWALLOWLOVEU", "1MGROUPMEMBERS"],
      id: ["Hotfix Update 1", "Sand Village dibuka untuk semua pemain, dan Bloodline Mythic jadi lebih mudah didapat."],
      en: ["Update 1 hotfix", "The Sand Village opened to every player, and Mythic Bloodlines became easier to get."],
      rincian: {
        id: ["Mythic: peluang gabungannya jadi 0,5%", "Preferred Bloodline: peluang Bloodline pilihanmu naik 1,5x di dalam rarity-nya", "Kaijin: tidak lagi membuat seluruh server macet", "Kamui Dimension: pemain tidak lagi terjebak di dalamnya"],
        en: ["Mythic: the combined chance is now 0.5%", "Preferred Bloodline: raises the Bloodline you pick 1.5x within its rarity", "Kaijin: no longer freezes the whole server", "Kamui Dimension: players no longer get stuck inside"],
      } },
    { waktu: "2026-12-19T22:00:00Z", besar: true, kode: [],
      id: ["Update 1: Sand Village", "Update besar pertama, dengan desa baru, 3 Bloodline, Shikaku, dan level 200."],
      en: ["Update 1: Sand Village", "The first major update, with a new village, 3 Bloodlines, Shikaku and level 200."],
      rincian: {
        id: ["Sand Village: desa gurun dengan misi badai pasir, penyelamatan, dan penjagaan", "Bloodline: Immortal dan Akuma Obuto, ditambah Suzanu untuk Bloodline Akuma", "Shikaku Raid: beast baru di Sand Arena", "Boss: Obuto, Minado, dan Mizaki", "Senjata Mythic: Gonpai dan Kaijin", "Titles: pasang sampai 3 untuk buff-nya", "PvP: sekarang aktif sejak kamu masuk server", "Kode: hanya untuk anggota grup Roblox gamenya"],
        en: ["Sand Village: a desert village with sandstorm, rescue and guard missions", "Bloodlines: Immortal and Akuma Obuto, plus Suzanu for the Akuma Bloodlines", "Shikaku Raid: a new beast in the Sand Arena", "Bosses: Obuto, Minado and Mizaki", "Mythic weapons: Gonpai and Kaijin", "Titles: equip up to 3 for their buffs", "PvP: now on as soon as you join a server", "Codes: only for members of the game's Roblox group"],
      } },
    { waktu: "2026-12-18T19:34:00Z", kode: ["100KFAVORITES", "10KLIKES", "2MVISITS"],
      id: ["Semua target terlewati dalam sehari", "Developer meminta maaf karena kodenya terlambat: mereka tidak menyangka semua target tercapai secepat itu."],
      en: ["Every goal broken in one day", "The developer apologised for the late codes, because they did not expect every goal to fall that fast."] },
    { waktu: "2026-12-17T16:18:00Z", kode: ["1MVISITS", "50KFAVORITES"],
      id: ["1 juta kunjungan", "Kodenya sekaligus nama targetnya. Kode 50KFAVORITES dibagikan sehari sebelumnya."],
      en: ["1 million visits", "The code is the name of the goal itself. The 50KFAVORITES code came out a day earlier."] },
    { waktu: "2026-12-16T02:14:00Z", kode: ["550VISITS", "LASTSHUTDOWN"],
      id: ["Kode setelah shutdown", "Salah satunya langsung memberi Kuromu Chakra, kunci ke Kuromu Raid."],
      en: ["Codes after a shutdown", "One of them hands you the Kuromu Chakra, the key to the Kuromu Raid."] },
    { waktu: "2026-12-15T16:25:00Z", besar: true, kode: ["400KVISITS", "ALLBUGFIXES", "SORRYFORKUROMURAID", "SHUTDOWNAGAIN", "10KDC"],
      id: ["Level 100, Substitution, dan perombakan combat", "Batas level naik, banyak jurus diseimbangkan, dan kamu bisa lolos dari combo."],
      en: ["Level 100, Substitution and a combat overhaul", "The level cap went up, many jutsus were rebalanced, and you can now escape combos."],
      rincian: {
        id: ["Level: batasnya naik dari 75 ke 100", "Substitution: lolos dari combo dengan cooldown 35 detik", "Mode: pilih level transformasi langsung dari daftar", "HP: bertambah 7 tiap level, sebelumnya 4", "Boss: tidak lagi memulihkan diri selama dilawan, dan drop Scythe dari Hidano naik dari 1% ke 3%", "Playtime Rewards: hadiah sampai 5 jam per sesi"],
        en: ["Level: the cap went from 75 to 100", "Substitution: escape a combo, with a 35-second cooldown", "Modes: pick a transformation level straight from a list", "HP: grows by 7 per level, up from 4", "Bosses: no longer heal during a fight, and Hidano's Scythe drop went from 1% to 3%", "Playtime Rewards: gifts for up to 5 hours per session"],
      } },
    { waktu: "2026-12-13T17:42:00Z", kode: ["BUGFIXES", "SHUTDOWNSORRY", "100KVISITS"],
      id: ["Kuromu Raid lebih mudah dibuka", "Zaruto jauh lebih sering memberi Kuromu Chakra, dan ujian Academy diperbaiki."],
      en: ["The Kuromu Raid is easier to open", "Zaruto gives the Kuromu Chakra far more often, and the Academy Exam was fixed."],
      rincian: {
        id: ["Kuromu Chakra: peluang dari Zaruto naik dari 5% ke 35%", "Kuromu Mode: peluangnya naik dari 1% ke 1,45%", "Spins: ada konfirmasi sebelum Legendary atau Mythic tertimpa"],
        en: ["Kuromu Chakra: the chance from Zaruto went from 5% to 35%", "Kuromu Mode: the chance went from 1% to 1.45%", "Spins: you now confirm before rolling over a Legendary or Mythic"],
      } },
    { waktu: "2026-12-13T08:07:00Z", besar: true, kode: ["RELEASE", "SHINOBI", "SORRYFORSHUTDOWN", "SORRYFORDELAY", "STATSRESET", "RESETTREE"],
      id: ["Rilis Shinobi Origins", "Gamenya dibuka lagi setelah peluncuran pertama bermasalah, lengkap dengan enam kode."],
      en: ["Shinobi Origins release", "The game reopened after a troubled first launch, along with six codes."],
      rincian: {
        id: ["Elemen: 5, masing-masing dengan 3 jutsu", "Bloodline: 8, dari Saara sampai Akuma Itochi", "Boss: 6 boss rank S", "Kuromu Raid: raid pertama", "Level: maksimal 75", "Desa: Grass Village, dengan Sand Village menyusul di Update 1"],
        en: ["Elements: 5, each with 3 jutsus", "Bloodlines: 8, from Saara to Akuma Itochi", "Bosses: 6 rank S bosses", "Kuromu Raid: the first raid", "Level: capped at 75", "Villages: the Grass Village, with the Sand Village following in Update 1"],
      } },
    { waktu: "2026-12-12T18:00:00Z", kode: [],
      id: ["Peluncuran pertama", "Hari pertamanya tidak berjalan sesuai rencana. Developer membenahi gamenya hari itu juga dan membukanya lagi esok harinya."],
      en: ["First launch", "Launch day did not go to plan. The developer reworked the game that same day and reopened it the next day."] },
    { waktu: "2026-12-07T23:15:00Z", kode: [],
      id: ["Tanggal rilis diumumkan", "Developer menjadwalkan rilisnya pada 12 Desember, sesudah beberapa hari membuka pendaftaran tester."],
      en: ["Release date announced", "The developer set the release for 12 December, after several days of tester applications."] },
  ],
};
