// Catatan KodeGG untuk Operation Z-Day (Roblox, jCaffie). Bahan: #announcements, #codes, dan #sub-announcement Discord resminya
// (24 Nov sampai 21 Des 2026, diekspor pemilik situs 21 Des 2026; kodenya di worker/src/pengumuman-manual.mjs), screenshot
// pengaturan HP dari developer, serta deskripsi, event, dan badge resminya di Roblox (API publik, 21 Des 2026). Tier list,
// build, dan cara farming: panduan pemain di forum Discord itu, beserta gambar dan rekamannya (ditempel pemilik situs 21 Des 2026).
//
// Tier list-nya cuma yang terbaru ("The Power Update", 19 Des). Yang 5 dan 6 Des sudah ditandai usang oleh pembuatnya. Panduan
// Patch 1.5 (7 Des) dipakai hanya untuk bagian yang tidak diubah Holiday Update. Yang dicocokkan ke rekaman gym: +1% damage tiap
// Strength Level, dan batas level 10 + 3 x rebirth (di layar: Rebirth 1, batas 13).
// Holiday Update Part 2 (The North Pole, Astral Operators, SECRET SANTA, The Descent): #announcements, 24 Des 2026 01.11 UTC.
// The Descent, skin Mythic, dan perubahan PARADOX: #announcements, 26 Des 2026 00.29 UTC. Hotfix-nya: 26 Des 18.30 UTC.
// Boost sampai tahun baru: #announcements, 30 Des 2026 04.38 UTC ("until the new year", "about 2 more days", tanpa jam; `sampai`-nya di bawah dilonggarkan beberapa jam).
// Isi update 2 Desember diambil dari daftar yang dijanjikan developer sehari sebelumnya; pengumuman rilisnya tidak ada di ekspor.
// Sengaja TIDAK ditulis: harga gamepass, nama guild dan pemain yang dihukum, lowongan moderator, dan syarat kreator. Tak ada yang diuji di dalam game.
const t = (id, en) => ({ id, en });
const ribu = (n, l) => n.toLocaleString(l === "id" ? "id-ID" : "en-US");
/** Baris tier list: isinya nama saja, jadi sama di dua bahasa. */
const sama = (nama, isi) => ({ nama, id: isi, en: isi });
/** [nama badge, cara mendapatnya, pemain]. Jumlah dari API badge Roblox. */
const BADGE = [
  ["Reporting For Duty", t("Pertama kali bermain", "Joining the fight"), 3623775],
  ["Meltdown Survivor", t("Selamat dari misi MELTDOWN", "Making the evac on MELTDOWN"), 1241000],
  ["Whiteout Survivor", t("Selamat dari misi WHITEOUT", "Making the evac on WHITEOUT"), 1177103],
  ["Reborn", t("Rebirth pertama di gym", "The first rebirth at the gym"), 927915],
  ["Hardened", t("Selamat di tingkat HARD", "Making the evac on HARD"), 635977],
  ["Deadwell Survivor", t("Selamat dari misi DEADWELL", "Making the evac on DEADWELL"), 625647],
  ["Field Held", t("Menang raid minggu itu", "Winning the raid of the week"), 611824],
  ["Irongate Survivor", t("Selamat dari misi IRONGATE", "Making the evac on IRONGATE"), 486922],
  ["Nightmare Walker", t("Selamat di tingkat NIGHTMARE", "Making the evac on NIGHTMARE"), 383679],
];

export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: t("Tier List, Build & Farming Mythic", "Tier List, Builds & Mythic Farming"),
    update: t(
      "Semua update Operation Z-Day sejak rilis: Extinction, Guild, Holiday Update, dan Operator Mastery, beserta kode resminya.",
      "Every Operation Z-Day update since release: Extinction, Guilds, the Holiday Update and Operator Mastery, with the official codes.",
    ),
    panduan: t(
      "Tier list senjata, operator, dan Implant, build tiap mode, cara farming Mythic, skill tree, Guild Rush, dan event Natal.",
      "Weapon, operator and Implant tier lists, builds for each mode, Mythic farming, skill tree, Guild Rush and the event.",
    ),
  },
  diperbarui: "2026-12-30T05:25:00Z",
  ringkas: t(
    "Operation Z-Day adalah game tembak zombie co-op di Roblox dari jCaffie. Kamu memilih satu dari 30 lebih operator, masing-masing dengan gadget dan kemampuan sendiri, lalu bertahan bersama regu dengan 80 lebih senjata. Gamenya dibuat 31 Oktober 2026 dan sudah dikunjungi 31 juta kali.",
    "Operation Z-Day is a co-op zombie shooter on Roblox by jCaffie. You pick one of 30+ operators, each with their own gadget and ability, then hold out with your squad using 80+ guns. The game was created on 31 October 2026 and has passed 31 million visits.",
  ),
  mendatang: [
    {
      sampai: "2027-01-01T08:00:00Z",
      id: ["Boost sampai tahun baru", "2x Gym EXP, 2x EXP, 2x Credits, dan 3x Slay Bells. Pada 30 Desember developer menulis sisanya sekitar 2 hari, tanpa menyebut jamnya."],
      en: ["Boosts until the new year", "2x Gym EXP, 2x EXP, 2x Credits and 3x Slay Bells. On 30 December the developer said about 2 more days, without giving a time."],
    },
    {
      sampai: "2027-01-03T00:00:00Z",
      id: ["Senjata gratis SECRET SANTA sebelum 3 Januari", "Untuk semua orang yang bermain sebelum tanggal itu."],
      en: ["Free gun SECRET SANTA before 3 January", "For everyone who plays before that date."],
    },
    {
      sampai: "2027-01-03T23:00:00Z",
      id: ["Event Natal sampai 4 Januari, 06.00 WIB", "Slay Bells, event shop, dan raid North Pole berakhir bersamaan. Belanjakan bells-mu sebelum itu."],
      en: ["The Christmas event runs until 3 January, 23:00 UTC", "Slay Bells, the event shop and the North Pole Raid all end together. Spend your bells before then."],
    },
  ],
  ejaan: [
    { kode: "15KDC", id: "DC singkatan dari Discord, bukan 15KCD", en: "DC is short for Discord, not 15KCD" },
    { kode: "1MILLY", id: "angka 1 lalu MILLY dengan dua huruf L", en: "the number 1, then MILLY with two Ls" },
    { kode: "PREXMAS", id: "PRE lalu XMAS, tanpa tanda hubung", en: "PRE then XMAS, without a hyphen" },
  ],
  ditolak: t(
    "Kotak kodenya ada di menu Codes. Semua kode ini diumumkan tanpa batas waktu. Kalau kode baru ditolak, pindah ke server lain: pada 17 Desember developer sampai menyalakan ulang server karena bug di sistem kodenya.",
    "The code box is in the Codes menu. All of these codes were announced without an end date. If a new code is rejected, switch servers: on 17 December the developer had to restart the servers because of a bug in the code system.",
  ),
  angka: [
    {
      judul: t("Tier list senjata", "Weapon tier list"),
      ket: t("Pendapat pemain papan atas di Discord resminya, 19 Desember 2026, bukan daftar dari developer. Urutannya dari kiri. NORTHWIND baru sedikit diuji.", "The opinion of leaderboard players on the official Discord, 19 December 2026, not a list from the developer. Read it from left to right. NORTHWIND has barely been tested."),
      baris: [
        sama("S+", "REVENANT, CERBERUS, ARGENT, HELIX, FINALE, MAGNITUDE"),
        sama("S", "SATURN, HEARTSEEKER, PRISM, SUNDERLANCE, MANTICORE, CHRONOS, VITRIOL, OVERHEART, NORTHWIND, STINGER, LEECH"),
        sama("A+", "RED GIANT, STARFALL, THORNBLOOM, BANSHEE, PYREMAW"),
        sama("A", "SOLSTICE, DOMINION, VOLTAIC, MAGNETAR"),
      ],
    },
    {
      judul: t("Tier list operator", "Operator tier list"),
      ket: t("Dari daftar pemain yang sama. Nilainya untuk performa terbaik, jadi PARADOX tanpa MAGNITUDE tidak sekuat itu.", "From the same player list. It rates peak performance, so PARADOX without MAGNITUDE is not that strong."),
      baris: [
        sama("S+", "DYNAMO, PARADOX, SLAMFIRE, RONIN, AEGIS"),
        sama("S", "BEHEMOTH, VERDANT, TEMPEST"),
        sama("A+", "SOVEREIGN, ECLIPSE, SIREN, BLIGHT, LODESTONE, INFERNO"),
        sama("A", "FROSTBITE"),
      ],
    },
    {
      judul: t("Build terbaik untuk tiap mode", "Best builds for each mode"),
      ket: t("Dari panduan pemain, 12 dan 19 Desember 2026.", "From player guides, 12 and 19 December 2026."),
      baris: [
        { nama: t("Misi", "Missions"), id: "SLAMFIRE atau DYNAMO, dengan REVENANT.", en: "SLAMFIRE or DYNAMO, with REVENANT." },
        { nama: "Raid", id: "PARADOX dengan MAGNITUDE, atau DYNAMO dengan REVENANT.", en: "PARADOX with MAGNITUDE, or DYNAMO with REVENANT." },
        { nama: "The Gauntlet", id: "Untuk regu: PARADOX dengan MAGNITUDE, RONIN, dan AEGIS.", en: "For squads: PARADOX with MAGNITUDE, RONIN and AEGIS." },
        { nama: "Conquest", id: "DYNAMO dengan REVENANT untuk jumlah kill. PARADOX dengan MAGNITUDE atau SLAMFIRE dengan REVENANT untuk damage.", en: "DYNAMO with REVENANT for kills. PARADOX with MAGNITUDE or SLAMFIRE with REVENANT for damage." },
        { nama: t("Pembunuh boss", "Boss killer"), id: "SPELLSHOT milik PARADOX selalu dihitung headshot 4x, dan MAGNITUDE punya 1.700 damage dasar.", en: "PARADOX's SPELLSHOT always counts as a 4x headshot, and MAGNITUDE has 1,700 base damage." },
        { nama: "Tank", id: "BEHEMOTH dengan VITRIOL dan FINALE. Tarik zombie dengan PROVOKE, lalu lepaskan BLOWOUT.", en: "BEHEMOTH with VITRIOL and FINALE. Pull the horde with PROVOKE, then release BLOWOUT." },
        { nama: t("Tahan sendirian", "Solo survival"), id: "RONIN dengan SATURN dan LEECH.", en: "RONIN with SATURN and LEECH." },
      ],
    },
    {
      judul: t("The Descent: turun lantai demi lantai", "The Descent: fight your way down"),
      ket: t("Mode baru sejak 26 Desember 2026. Dari pengumuman developer dan hotfix sesudahnya.", "A new mode since 26 December 2026. From the developer's announcement and the hotfix after it."),
      baris: [
        { nama: t("Syarat", "Requirements"), id: "1 sampai 4 pemain, level 10 ke atas.", en: "1 to 4 players, level 10 and up." },
        { nama: "Floor", id: "Tiap floor lebih sulit dari sebelumnya dan punya zombie sendiri. Untuk sekarang batasnya floor 50.", en: "Every floor is harder than the last and has its own zombies. It is capped at floor 50 for now." },
        { nama: t("Istirahat", "Taking a break"), id: "Floor berikutnya menunggu sampai kamu menekan CONTINUE. Kalau keluar lalu antre lagi, kamu mendapat run yang berbeda. Masuk ulang ke game dulu kalau hotfix-nya belum terasa.", en: "The next floor waits until you press CONTINUE. If you leave and queue again, you get a different run. Rejoin the game first if you don't have the hotfix yet." },
        { nama: "Checkpoint", id: "Ada di tiap 5 floor. Kamu punya 3 percobaan di satu floor, lalu kembali ke checkpoint terakhir. Run baru bisa dimulai dari checkpoint mana pun yang pernah kamu capai.", en: "One every 5 floors. You get 3 tries on a floor, then you go back to your last checkpoint. You can start from any checkpoint you have reached." },
        { nama: "Ult", id: "Terisi lewat timer selama di mode ini, bukan dari kill.", en: "Charges on a timer in this mode, not from kills." },
        { nama: t("Hadiah", "Rewards"), id: "Boss menjatuhkan crate. Ada titel dan nameplate baru di floor 25 dan 50.", en: "Bosses drop crates. There are new titles and nameplates for floors 25 and 50." },
        { nama: "Leaderboard", id: "Papan besar di lobby menampilkan 10 regu yang turun paling dalam.", en: "A giant board in the lobby shows the 10 deepest squads." },
        { nama: "Guild Descent", id: "Segera hadir, belum ada tanggalnya: floor baru tiap minggu, khusus untuk guild-mu.", en: "Coming soon, with no date yet: new floors every week, just for your guild." },
      ],
    },
    {
      judul: t("Cara mendapatkan Mythic", "How to get Mythics"),
      ket: t("Dari panduan pemain, 6 sampai 12 Desember 2026. Dua peluang hariannya direset tiap hari.", "From player guides, 6 to 12 December 2026. The two daily chances reset every day."),
      baris: [
        { nama: "Mutagen Vault", id: "Punya jaminan: kalau 49 kali belum dapat Mythic, yang ke-50 pasti Mythic. Hitungannya ada di menu CRATES.", en: "It has a pity: after 49 without a Mythic, the 50th is guaranteed. Your count is in the CRATES menu." },
        { nama: t("Harga crate", "Crate prices"), id: "Mutagen Vault dan Prototype Case jauh lebih murah sejak 24 Desember.", en: "Mutagen Vaults and Prototype Cases have cost way less since 24 December." },
        { nama: "Extinction Raid", id: "Tiap kemenangan memberi minimal 1 Mutagen Vault. Kemenangan pertama hari itu juga berpeluang 15% memberi Mythic Crate.", en: "Every win gives at least 1 Mutagen Vault. The first win of the day also has a 15% chance of a Mythic Crate." },
        { nama: "The Gauntlet", id: "Capai wave 30 sekali sehari untuk peluang 15% Mythic Crate.", en: "Reach wave 30 once a day for a 15% chance of a Mythic Crate." },
        { nama: t("Misi Extinction", "Extinction missions"), id: "MELTDOWN paling cepat, dengan peluang sekitar 19% untuk Mutagen Vault. Semua misi Extinction juga punya peluang 1% untuk Mythic Crate.", en: "MELTDOWN is the fastest, with about a 19% chance of a Mutagen Vault. Every Extinction mission also has a 1% chance of a Mythic Crate." },
        { nama: t("Barang duplikat", "Duplicates"), id: "Diganti Credits: 100 Common, 250 Rare, 600 Epic, 1.500 Legendary, dan 4.000 Mythic.", en: "Paid back in Credits: 100 Common, 250 Rare, 600 Epic, 1,500 Legendary and 4,000 Mythic." },
      ],
    },
    {
      judul: t("Cara mendapatkan dan memilih Implant", "How to get and choose Implants"),
      ket: t("Tiap operator memakai 2 Implant. Tier list dan urutan stat-nya dari pemain, 12 dan 19 Desember 2026.", "Every operator wears 2 Implants. The tier list and stat order come from players, 12 and 19 December 2026."),
      baris: [
        { nama: t("Tempatnya", "Where to get them"), id: "Nightmare untuk Implant biasa, Extinction untuk Elite Implant. Tiap 10 kemenangan pasti dapat 1.", en: "Nightmare for normal Implants, Extinction for Elite Implants. You are guaranteed 1 every 10 wins." },
        { nama: "S+", id: "HUNTER'S MARK, GIANT KILLER, dan TEMPO. TEMPO paling cocok untuk support seperti AEGIS.", en: "HUNTER'S MARK, GIANT KILLER and TEMPO. TEMPO suits supports like AEGIS best." },
        { nama: "S", id: "REAPER, bagus untuk membersihkan gerombolan dan elite.", en: "REAPER, great for clearing hordes and elites." },
        { nama: "A+", id: "AFTERIMAGE, terutama untuk Conquest.", en: "AFTERIMAGE, mostly for Conquest." },
        { nama: "B", id: "VOID HEART dan PHOENIX.", en: "VOID HEART and PHOENIX." },
        { nama: t("Berubah 24 Desember", "Changed on 24 December"), id: "Mythic Implant baru: FRENZY dan FRACTURE. VOID HEART dan PHOENIX diperkuat, jadi peringkatnya di sini bisa berubah.", en: "New Mythic Implants: FRENZY and FRACTURE. VOID HEART and PHOENIX got better, so their rank here may change." },
        { nama: t("Stat yang dicari", "Stats to look for"), id: "Headshot damage dulu, lalu damage, fire rate, dan reload.", en: "Headshot damage first, then damage, fire rate and reload." },
        { nama: t("Dari kode", "From codes"), id: "Kode 15KDC memberi 2 Elite Implant.", en: "The code 15KDC gives 2 Elite Implants." },
      ],
    },
    {
      judul: t("Slay Bells: event Natal", "Slay Bells: the Christmas event"),
      selesai: "2027-01-03T23:00:00Z",
      ket: t("Dari pengumuman 12 Desember 2026 dan event resminya di Roblox.", "From the announcement of 12 December 2026 and the official Roblox event."),
      baris: [
        { nama: t("Cara dapat bells", "How to earn bells"), id: "Dari misi, raid, The Gauntlet, dan daily quest.", en: "From missions, raids, The Gauntlet and daily quests." },
        { nama: "Event shop", id: "Skin Natal untuk semua operator Legendary dan Mythic, plus wrap, nameplate, frame, dan titel.", en: "A Christmas skin for every Legendary and Mythic operator, plus wraps, nameplates, frames and titles." },
        { nama: "Reward track", id: "Gratis. Isinya implant case dan skin crate, dan hadiah terakhirnya satu Mythic Crate.", en: "Free. It holds implant cases and skin crates, and the last reward is a Mythic Crate." },
        { nama: t("Hadiah harian", "Daily present"), id: "Anggota grup Roblox-nya bisa mengambil satu hadiah tiap hari di pohon Natal HQ.", en: "Members of the Roblox group can take one present a day from the HQ Christmas tree." },
      ],
    },
    {
      judul: t("Golden Presents dan senjata Natal", "Golden Presents and the holiday guns"),
      selesai: "2027-01-03T23:00:00Z",
      ket: t("Mulai 19 Desember 2026. Raid North Pole menyusul 24 Desember, dan berakhir bersama event shop.", "Started on 19 December 2026. The North Pole Raid followed on 24 December and ends together with the event shop."),
      baris: [
        { nama: t("Tempat mencarinya", "Where to find them"), id: "Misi, raid, The Gauntlet, dan reward track. Barang ini langka.", en: "Missions, raids, The Gauntlet and the reward track. They are rare." },
        { nama: "North Pole Raid", id: "Sampai 20 pemain, di Nightmare dan Extinction. Tiap kemenangan raid bisa menjatuhkan 1, dan kemenangan pertama hari itu di North Pole pasti memberi 1.", en: "Up to 20 players, on Nightmare and Extinction. Every raid win can drop 1, and your first North Pole win of the day always gives 1." },
        { nama: "NORTHWIND", id: "LMG Mythic yang membekukan zombie lalu memecahkannya. Tukarkan Golden Presents untuk mendapatkannya.", en: "A Mythic LMG that freezes zombies, then shatters them. Trade in Golden Presents to get it." },
        { nama: t("Senjata Natal lain", "Other holiday guns"), id: "GARLAND, HO HO HOWITZER, SUGARPLUM, dan SLEIGHRIDE masuk pada 24 Desember. Golden Presents dipakai untuk yang terkuat.", en: "GARLAND, HO HO HOWITZER, SUGARPLUM and SLEIGHRIDE joined on 24 December. Golden Presents are for the strongest ones." },
        { nama: "SECRET SANTA", id: "Senjata gratis untuk semua yang bermain sebelum 3 Januari.", en: "A free gun for everyone who plays before 3 January." },
      ],
    },
    {
      judul: t("Operator Mastery, Astral, Gun Level, dan Paragon", "Operator Mastery, Astral, Gun Levels and Paragon"),
      ket: t("Jalur progres dari update 17 Desember 2026, ditambah Astral dari update 24 dan 26 Desember.", "Ways to progress from the 17 December 2026 update, plus Astral from the 24 and 26 December updates."),
      baris: [
        { nama: "Operator Mastery", id: "Naik dengan memainkan operator Legendary dan Mythic. Mastery 20 meningkatkan satu kemampuan, dan Mastery 40 membuka ultimate baru.", en: "Goes up as you play Legendary and Mythic operators. Mastery 20 upgrades an ability, and Mastery 40 unlocks a new ultimate." },
        { nama: "Astral Operators", id: "Capai Mastery 40, selesaikan 5 tantangan, lalu tekan ASCEND di HQ. Operator Mythic-mu mendapat kemampuan dan tampilan baru, serta damage dan health lebih besar. Berlaku untuk PARADOX, RONIN, SLAMFIRE, BEHEMOTH, dan DYNAMO, sedangkan AEGIS segera menyusul.", en: "Reach Mastery 40, beat 5 challenges, then press ASCEND at the HQ. Your Mythic operator gets a new ability, a new look, and more damage and health. It works for PARADOX, RONIN, SLAMFIRE, BEHEMOTH and DYNAMO, with AEGIS coming very soon." },
        { nama: t("Tantangan Astral wave 100", "The Astral wave 100 challenge"), id: "Ikuti run The Gauntlet dari awal dan pakai operator yang sama sampai selesai. Sekali saja ganti operator, run itu tidak dihitung.", en: "Be in your Gauntlet run from the start and stay on the same operator the whole way. If you switch even once, that run does not count." },
        { nama: t("Tampilan Astral", "Astral looks"), id: "Sejak 26 Desember, 15 skin Mythic tampil lebih bagus saat operatormu ASTRAL.", en: "Since 26 December, 15 Mythic skins get an upgraded look when you go ASTRAL." },
        { nama: "Gun Level", id: "Duplikat senjata Legendary dan Mythic jadi scrap. Pakai scrap untuk menaikkan senjata sampai +10, dengan +2% damage tiap level.", en: "Duplicate Legendary and Mythic guns become scrap. Use it to raise a gun up to +10, with +2% damage per level." },
        { nama: "Paragon", id: "Terbuka setelah 500 poin terpakai di skill tree. Ada 6 stat baru untuk poin berikutnya.", en: "Opens once you have spent 500 points in the skill tree. There are 6 new stats for the points after that." },
        { nama: "Skill point", id: "3 untuk tiap rebirth dan 2 untuk tiap level.", en: "3 for each rebirth and 2 for each level." },
        { nama: "Rebirth", id: "Batasnya 130 sejak Holiday Update.", en: "The cap is 130 since the Holiday Update." },
        { nama: "Protein Shake", id: "Mempercepat latihan di gym, gratis. Jatuh dari raid, boss, dan The Gauntlet.", en: "Speeds up gym training for free. Drops from raids, bosses and The Gauntlet." },
      ],
    },
    {
      judul: t("Conquest: merebut The Heartland", "Conquest: taking back The Heartland"),
      ket: t("Perang mingguan yang dimainkan semua server bersama-sama.", "A weekly war that every server fights together."),
      baris: [
        { nama: t("Caranya", "How it works"), id: "Rebut 3 titik di map terbuka, dengan regu sampai 12 pemain.", en: "Capture 3 points on big open maps, with up to 12 players." },
        { nama: t("Tingkat kesulitan", "Difficulty"), id: "Hanya Nightmare atau Extinction. Ada 4 map dan 3 boss baru.", en: "Nightmare or Extinction only. There are 4 new maps and 3 new bosses." },
        { nama: t("Hadiahnya", "Rewards"), id: "Kalau The Heartland berhasil direbut, semua yang membantu mendapat 1 Mythic Crate dan titel LIBERATOR.", en: "When The Heartland falls, everyone who helped gets 1 Mythic Crate and the LIBERATOR title." },
      ],
    },
    {
      judul: t("Guild dan Guild Rush", "Guilds and Guild Rush"),
      ket: t("Dari pengumuman developer dan panduan pemain, Desember 2026.", "From the developer's announcements and player guides, December 2026."),
      baris: [
        { nama: t("Membuat guild", "Starting a guild"), id: "Beli guild charter di dalam game.", en: "Buy a guild charter in the game." },
        { nama: t("Hadiah mingguan", "Weekly prizes"), id: "3 guild teratas mendapat 1 Mythic Crate untuk tiap anggota yang punya 1.000 poin atau lebih.", en: "The top 3 guilds get 1 Mythic Crate for every member with 1,000 points or more." },
        { nama: "Guild quest", id: "Easy 100 poin, Medium 250, dan Hard 500. Hanya dihitung di Nightmare, Extinction, atau The Gauntlet mulai wave 21.", en: "Easy gives 100 points, Medium 250 and Hard 500. They only count on Nightmare, Extinction or The Gauntlet from wave 21." },
        { nama: t("Misi dan raid", "Missions and raids"), id: "Tiap kemenangan memberi 30 poin di Nightmare dan 90 poin di Extinction.", en: "Every win gives 30 points on Nightmare and 90 points on Extinction." },
        { nama: t("Bonus guild level 20", "Guild level 20 bonuses"), id: "+10% damage, +10% XP, +12% Credits, dan +15 Max Health untuk semua anggota.", en: "+10% damage, +10% XP, +12% Credits and +15 Max Health for every member." },
        { nama: "Guild tag", id: "10 guild teratas menampilkan peringkatnya di tag.", en: "The top 10 guilds show their place on their tag." },
        { nama: t("Nama guild hilang?", "Guild name gone?"), id: "Itu filter Roblox, bukan bug. Ganti saja namanya.", en: "That is the Roblox filter, not a bug. Just rename the guild." },
      ],
    },
    {
      judul: t("Skill operator dan senjata baru", "New operators and guns explained"),
      ket: t("Dari pengumuman developer dan panduan pemain, 30 November sampai 26 Desember 2026.", "From the developer's announcements and player guides, 30 November to 26 December 2026."),
      baris: [
        { nama: "SLAMFIRE", id: "Mythic, petarung jarak dekat. GRAPPLE menarikmu ke gerombolan, MULE KICK menerjang sambil menembak, dan BOTH BARRELS memberi peluru tanpa batas.", en: "Mythic, a close-range brawler. GRAPPLE pulls you into the horde, MULE KICK dashes and shoots, and BOTH BARRELS gives you infinite ammo." },
        { nama: "BEHEMOTH", id: "Mythic, tank. PROVOKE mengurangi damage sampai 90%. Isi bar Pressure dulu sebelum memakai BLOWOUT, yang bisa mencapai 3.750 damage.", en: "Mythic, a tank. PROVOKE cuts damage by up to 90%. Fill the Pressure bar before using BLOWOUT, which can reach 3,750 damage." },
        { nama: "VERDANT", id: "Legendary, support. LIFEBLOOM memberi perisai, THICKET menahan zombie, dan HEARTWOOD membangkitkan temanmu.", en: "Legendary, a support. LIFEBLOOM gives a shield, THICKET holds zombies back, and HEARTWOOD revives your team." },
        { nama: "DYNAMO", id: "Mythic, memakai turret. Sejak 24 Desember ARC COIL menyetrum sampai 7 zombie, tadinya 10.", en: "Mythic, uses turrets. Since 24 December ARC COIL zaps up to 7 zombies, down from 10." },
        { nama: "PARADOX", id: "Mythic. Sejak 26 Desember, HEXLINK dan HEX DART menyebarkan damage dari seluruh regumu.", en: "Mythic. Since 26 December, HEXLINK and HEX DART spread your whole squad's damage." },
        { nama: "AEGIS", id: "Naik jadi Mythic sejak 5 Desember.", en: "Moved up to Mythic on 5 December." },
        { nama: "MAGNITUDE", id: "Sniper. Headshot-nya memicu gelombang kejut di sekitar target.", en: "A sniper. Its headshots set off a shockwave around the target." },
        { nama: "VITRIOL", id: "LMG. Lendirnya membuat zombie menerima 12% damage lebih besar dari semua pemain.", en: "An LMG. Its slime makes zombies take 12% more damage from everyone." },
        { nama: "MANTICORE", id: "SMG. Tiap 8 tembakan kena, durinya meledak dan memulihkan 10 HP regumu.", en: "An SMG. Every 8 hits its spikes burst and heal your squad for 10 HP." },
        { nama: "SATURN & FINALE", id: "Shotgun dengan peluru yang berputar mengelilingimu, dan pelontar granat untuk slot sekunder.", en: "A shotgun whose pellets orbit you, and a grenade launcher for the secondary slot." },
      ],
    },
    {
      judul: t("Urutan mengisi skill tree", "What to unlock first in the skill tree"),
      ket: t("Dari dua panduan pemain, 6 dan 7 Desember 2026.", "From two player guides, 6 and 7 December 2026."),
      baris: [
        { nama: t("1. Kuning", "1. Yellow"), id: "Hadiah, gym, dan crate. Ambil Conditioning, Bounty, Scholar, Lucky, lalu Payday.", en: "Rewards, gym and crates. Take Conditioning, Bounty, Scholar, Lucky, then Payday." },
        { nama: t("2. Merah", "2. Red"), id: "Damage senjata. Ambil Firepower, Hair Trigger, Deadeye, Giant Slayer, lalu Full Metal Jacket.", en: "Weapon damage. Take Firepower, Hair Trigger, Deadeye, Giant Slayer, then Full Metal Jacket." },
        { nama: t("3. Ungu", "3. Purple"), id: "Damage skill, cooldown, dan kecepatan gerak.", en: "Ability damage, cooldowns and move speed." },
        { nama: t("4. Hijau dan pink", "4. Green and pink"), id: "Hijau untuk pertahanan dan darah, pink untuk pemulihan.", en: "Green for damage reduction and health, pink for healing." },
        { nama: t("5. Biru", "5. Blue"), id: "Membangkitkan teman. Paling berguna untuk support.", en: "Reviving teammates. Most useful for supports." },
      ],
    },
    {
      judul: t("Kartu Upgrade Cache yang harus dipilih", "Which Upgrade Cache cards to pick"),
      ket: t("Kartu di tengah pertandingan. Dari panduan pemain, 8 Desember 2026.", "The cards you get mid-match. From a player guide, 8 December 2026."),
      baris: [
        { nama: "S", id: "Thunderstrike, Hollow Points, dan Deadshot.", en: "Thunderstrike, Hollow Points and Deadshot." },
        { nama: "A", id: "Cryo Rounds, Dragonfire, Rampage, dan Second Wind.", en: "Cryo Rounds, Dragonfire, Rampage and Second Wind." },
        { nama: "B", id: "Body Armor, Extended Mags, Quick Hands, dan Volatile.", en: "Body Armor, Extended Mags, Quick Hands and Volatile." },
        { nama: t("Sebelum boss", "Before a boss"), id: "Pilih Hollow Points atau Deadshot. Damage persen dari Thunderstrike dan Dragonfire tidak berlaku untuk boss.", en: "Pick Hollow Points or Deadshot. The percentage damage of Thunderstrike and Dragonfire does not work on bosses." },
      ],
    },
    {
      judul: t("Gym: menaikkan damage tanpa senjata baru", "The gym: more damage without a new gun"),
      ket: t("Dari panduan pemain dan rekaman layarnya, Desember 2026.", "From player guides and a screen recording, December 2026."),
      baris: [
        { nama: t("Tempatnya", "Where it is"), id: "Di HQ, di sebelah kanan pintu misi, dekat Armory.", en: "In HQ, to the right of the mission doors, next to the Armory." },
        { nama: "Strength Level", id: "Tiap level menambah 1% damage. Ketuk layar untuk latihan lebih cepat.", en: "Each level adds 1% damage. Tap the screen to train faster." },
        { nama: t("Batas level", "Level cap"), id: "10 ditambah 3 untuk tiap rebirth. Di Rebirth 50, batasnya 160.", en: "10 plus 3 for each rebirth. At Rebirth 50 the cap is 160." },
        { nama: "Heavy 1.5X", id: "Tempat latihan bertanda ini memberi strength 1,5x.", en: "Spots with this sign give 1.5x strength." },
      ],
    },
    {
      judul: t("Farming Credits dan XP", "Farming Credits and XP"),
      ket: t("Dari panduan pemain, 7 dan 12 Desember 2026. Semuanya di tingkat Extinction.", "From player guides, 7 and 12 December 2026. All of these are on Extinction."),
      baris: [
        { nama: "ERUPTION", id: "Bayaran dasarnya paling besar, 4.950 Credits.", en: "The highest base payout, 4,950 Credits." },
        { nama: "MELTDOWN", id: "4.365 Credits, tapi lebih cepat selesai.", en: "4,365 Credits, but it is quicker to finish." },
        { nama: "CRADLE", id: "Sejak Holiday Update, Prototype Case-nya cuma jatuh sekali sehari.", en: "Since the Holiday Update it only drops a Prototype Case once a day." },
        { nama: t("Main bareng teman", "Playing with friends"), id: "+15% XP dan Credits untuk 1 teman, sampai +35% untuk 3 teman.", en: "+15% XP and Credits with 1 friend, up to +35% with 3 friends." },
      ],
    },
    {
      judul: t("Hal yang tidak dijelaskan di dalam game", "Things the game does not tell you"),
      ket: t("Hasil hitungan pemain, 7 dan 12 Desember 2026, jadi bisa berubah setelah update.", "Worked out by players, 7 and 12 December 2026, so it may change after an update."),
      baris: [
        { nama: t("Skill di Extinction", "Abilities on Extinction"), id: "Damage-nya cuma sekitar 33% dari tingkat Normal. Andalkan senjatamu.", en: "They only deal about 33% of their Normal damage. Rely on your guns." },
        { nama: t("Sniper bolt-action", "Bolt-action snipers"), id: "Bonus headshot 50% yang tidak tertulis: CHRONOS, CRYOSPINE, M200 INTERVENTION, L96 SD, dan MOSIN-NAGANT.", en: "An unlisted 50% headshot bonus: CHRONOS, CRYOSPINE, M200 INTERVENTION, L96 SD and MOSIN-NAGANT." },
        { nama: t("Darah boss misi", "Mission boss health"), id: "Naik 60% untuk tiap pemain tambahan.", en: "Goes up 60% for every extra player." },
        { nama: t("Boss Extinction Raid", "Extinction Raid bosses"), id: "Darahnya 40% lebih banyak sejak Holiday Update.", en: "They have 40% more health since the Holiday Update." },
      ],
    },
    {
      judul: t("Bermain di HP", "Playing on your phone"),
      ket: t("Dari screenshot pengaturan yang dibagikan developer, 30 November 2026, dan update 24 Desember.", "From the settings screenshot the developer shared, 30 November 2026, and the 24 December update."),
      baris: [
        { nama: "Auto Shoot", id: "Menembak otomatis. Nyalakan di Settings, tab Controls.", en: "Fires for you. Turn it on in Settings, under Controls." },
        { nama: "Phone Aim Assist", id: "Kekuatannya bisa diatur. Di contoh developer angkanya 65%.", en: "You can set how strong it is. The developer's example shows 65%." },
        { nama: t("Efek pemain lain", "Other players' effects"), id: "Bisa dimatikan di Settings, tab Video, sejak 24 Desember.", en: "You can turn them off in Settings, under Video, since 24 December." },
        { nama: "Phone Buttons", id: "Posisi dan ukuran tombol bisa diubah.", en: "You can move and resize the buttons." },
      ],
    },
    {
      judul: t("Seberapa jauh pemain lain sudah main", "How far other players have got"),
      ket: t("Jumlah pemain yang punya badge resminya di Roblox, 21 Desember 2026.", "How many players own each official Roblox badge, 21 December 2026."),
      baris: BADGE.map(([nama, cara, n]) => ({ nama, id: `${cara.id}: ${ribu(n, "id")} pemain.`, en: `${cara.en}: ${ribu(n, "en")} players.` })),
    },
  ],
  lain: [
    {
      id: ["Jangan pakai cheat atau macro", "Sejak 17 Desember ban berjalan otomatis: mulai dari 1 jam dan makin lama kalau diulang. Poin Guild Rush minggu itu dihapus, dan namamu hilang dari semua leaderboard sampai bandingmu diterima."],
      en: ["Do not use cheats or macros", "Bans are automatic since 17 December: they start at 1 hour and get longer each time. Your Guild Rush points for that week are wiped, and you are removed from every leaderboard until you appeal."],
    },
    {
      id: ["Iklan Strength Rush tidak muncul?", "Itu aturan Roblox soal umur dan wilayah, bukan bug di gamenya."],
      en: ["Strength Rush ads not showing?", "That comes from Roblox's age and region rules, not from a bug in the game."],
    },
  ],
  gambar: [],
  sumberUpdate: {
    url: "https://discord.gg/jcaffie",
    id: ["Dirangkum dari pengumuman di", "Discord resmi jCaffie's Games"],
    en: ["Summarised from the announcements on the", "official jCaffie's Games Discord"],
  },
  update: [
    { waktu: "2026-12-24T01:11:00Z", besar: true, kode: [],
      id: ["Holiday Mega Update Pt. 2: raid The North Pole", "Raid Natal untuk sampai 20 pemain, Astral Operators untuk operator Mythic, dan satu senjata gratis."],
      en: ["Holiday Mega Update Pt. 2: The North Pole raid", "A Christmas raid for up to 20 players, Astral Operators for your Mythics, and a free gun."],
      rincian: {
        id: ["The North Pole: raid baru di Nightmare dan Extinction", "SECRET SANTA: senjata gratis untuk semua yang bermain sebelum 3 Januari", "Astral Operators: upgrade untuk PARADOX, RONIN, SLAMFIRE, BEHEMOTH, dan DYNAMO", "Senjata Natal: GARLAND, HO HO HOWITZER, SUGARPLUM, dan SLEIGHRIDE", "Mythic Implant: FRENZY dan FRACTURE baru, VOID HEART dan PHOENIX diperkuat", "Zombie: 5 jenis baru mulai tingkat HARD, dan yang spesial lebih kuat di Nightmare dan Extinction", "DYNAMO: ARC COIL menyetrum sampai 7 zombie, tadinya 10", "FEARLESS: menggantikan STOCKPILE, dengan 20% less damage selama 6 detik sesudah memakai E", "Tampilan: loadout dan store baru", "Golden Presents: tiap kemenangan raid bisa menjatuhkan 1, dan kemenangan pertama di North Pole tiap hari pasti memberi 1", "Batas waktu: raid dan event shop berakhir bersama event Natal"],
        en: ["The North Pole: a new raid on Nightmare and Extinction", "SECRET SANTA: a free gun for everyone who plays before 3 January", "Astral Operators: an upgrade for PARADOX, RONIN, SLAMFIRE, BEHEMOTH and DYNAMO", "Holiday guns: GARLAND, HO HO HOWITZER, SUGARPLUM and SLEIGHRIDE", "Mythic Implants: new FRENZY and FRACTURE, better VOID HEART and PHOENIX", "Zombies: 5 new ones on HARD and up, and tougher specials on Nightmare and Extinction", "DYNAMO: ARC COIL zaps up to 7 zombies, down from 10", "FEARLESS: replaces STOCKPILE, with 20% less damage for 6 seconds after your E", "Looks: a new loadout and store", "Golden Presents: every raid win can drop 1, and your first North Pole win each day always gives 1", "Time limit: the raid and the event shop end together with the Christmas event"],
      } },
    { waktu: "2026-12-21T03:13:00Z", kode: ["15KDC"],
      id: ["Kode baru di Discord", "Hadiahnya 2 Elite Implant."],
      en: ["A new code on Discord", "It gives 2 Elite Implants."] },
    { waktu: "2026-12-19T01:59:00Z", besar: true, kode: [],
      id: ["NORTHWIND dan Golden Presents", "Senjata Natal pertama, ditambah akhir pekan dengan XP, gym strength, dan bells 2x."],
      en: ["NORTHWIND and Golden Presents", "The first holiday gun, plus a weekend of 2x XP, gym strength and bells."],
      rincian: {
        id: ["NORTHWIND: LMG Mythic yang membekukan zombie", "Golden Presents: drop langka dari misi, raid, The Gauntlet, dan reward track", "Leaderboard: pemain yang kena ban dihapus sampai bandingnya diterima"],
        en: ["NORTHWIND: a Mythic LMG that freezes zombies", "Golden Presents: a rare drop from missions, raids, The Gauntlet and the reward track", "Leaderboards: banned players are removed until they appeal"],
      } },
    { waktu: "2026-12-17T03:32:00Z", besar: true, kode: ["1MFAVORITES", "1MILLY"],
      id: ["Operator Mastery, Gun Level, dan Paragon", "Tiga jalur progres baru, dengan dua kode untuk 1 juta favorit."],
      en: ["Operator Mastery, Gun Levels and Paragon", "Three new ways to progress, with two codes for 1 million favorites."],
      rincian: {
        id: ["Operator Mastery: 15 ultimate baru di Mastery 40", "Gun Level: scrap dari duplikat menaikkan senjata sampai +10", "Paragon: 6 stat baru setelah 500 skill point", "Skin: 15 tampilan baru untuk operator Legendary dan Mythic", "Gym: boost gratis dan Protein Shake", "Server: dipilihkan yang lebih dekat ke wilayahmu, jadi lebih sedikit lag", "Zombie: muncul di dekat titik saat raid dan Conquest", "Ban otomatis: mulai dari 1 jam"],
        en: ["Operator Mastery: 15 new ultimates at Mastery 40", "Gun Levels: scrap from duplicates raises a gun up to +10", "Paragon: 6 new stats after 500 skill points", "Skins: 15 new looks for Legendary and Mythic operators", "Gym: free boosts and Protein Shakes", "Servers: you are matched closer to your region, for less lag", "Zombies: they climb out near the point in raids and Conquest", "Automatic bans: they start at 1 hour"],
      } },
    { waktu: "2026-12-14T04:06:00Z", kode: ["LITTLEGIFT"],
      id: ["Kode permintaan maaf", "Dibagikan karena server dinyalakan ulang beberapa kali berturut-turut."],
      en: ["An apology code", "Shared after several server restarts in a row."] },
    { waktu: "2026-12-13T19:00:00Z", kode: [],
      id: ["Poin curang Guild Rush dihapus", "Anti-cheat ditingkatkan, dan pemain yang memakai cheat kehilangan poin mingguannya."],
      en: ["Cheated Guild Rush points removed", "The anti-cheat was upgraded, and players caught cheating lost their points for the week."] },
    { waktu: "2026-12-12T00:37:00Z", besar: true, kode: ["HAPPYHOLIDAYS", "ILIKEZOMBIES", "70KEVENT"],
      id: ["The Holiday Update", "Update terbesar sejauh ini: event Slay Bells, mode Conquest, dan Implant."],
      en: ["The Holiday Update", "The biggest update so far: the Slay Bells event, Conquest mode and Implants."],
      rincian: {
        id: ["Slay Bells: event Natal dengan reward track gratis", "Conquest: perang mingguan dengan 4 map dan 3 boss baru", "Implant: 17 efek khusus untuk operator", "Operator: BEHEMOTH, SLAMFIRE, dan VERDANT", "Senjata: SATURN, MANTICORE, MAGNITUDE, VITRIOL, FINALE, dan PANACEA", "Guild Rush: Mythic Crate untuk 3 guild teratas", "Rebirth: batasnya naik jadi 130", "Loadout: tampilan baru"],
        en: ["Slay Bells: a Christmas event with a free reward track", "Conquest: a weekly war with 4 new maps and 3 new bosses", "Implants: 17 special effects for your operators", "Operators: BEHEMOTH, SLAMFIRE and VERDANT", "Guns: SATURN, MANTICORE, MAGNITUDE, VITRIOL, FINALE and PANACEA", "Guild Rush: a Mythic Crate for the top 3 guilds", "Rebirths: the cap went up to 130", "Loadout: a new version"],
      } },
    { waktu: "2026-12-09T02:42:00Z", kode: ["PREXMAS"],
      id: ["Kode pra-Natal", "Kode pertama di channel codes yang baru dibuka."],
      en: ["A pre-Christmas code", "The first code in the new codes channel."] },
    { waktu: "2026-12-05T06:28:00Z", besar: true, kode: [],
      id: ["Guild dan Guild Rush", "Buat guild sendiri dan bersaing tiap minggu. The Gauntlet, mode endless, dibuat lebih sulit."],
      en: ["Guilds and Guild Rush", "Start your own guild and compete every week. The Gauntlet, the endless mode, was made harder."],
      rincian: {
        id: ["Misi: Beach, dengan boss Kahuna", "Guild: dibuat dengan guild charter, dan namanya bisa diganti", "Operator: AEGIS naik jadi Mythic"],
        en: ["Mission: Beach, with the Kahuna boss", "Guilds: started with a guild charter, and you can rename them", "Operators: AEGIS moved up to Mythic"],
      } },
    { waktu: "2026-12-03T06:17:00Z", kode: [],
      id: ["Skill point dari rebirth dikembalikan", "3 poin tiap rebirth dan 2 tiap level, setelah sempat diubah."],
      en: ["Skill points from rebirths restored", "3 points per rebirth and 2 per level, after a short-lived change."] },
    { waktu: "2026-12-02T06:28:00Z", kode: [],
      id: ["Extinction Raid diumumkan", "Raid dibuat lebih sulit, dengan musuh baru bernama The Charger, 3 senjata, dan 1 operator support."],
      en: ["The Extinction Raid announced", "Harder raids, with a new enemy called The Charger, 3 guns and 1 support operator."] },
    { waktu: "2026-11-30T08:34:00Z", besar: true, kode: [],
      id: ["Tingkat kesulitan Extinction", "Datang bersama DYNAMO, operator Mythic yang memakai turret."],
      en: ["Extinction difficulty", "It came with DYNAMO, a Mythic operator who uses turrets."],
      rincian: {
        id: ["Buff: semua operator dan senjata Legendary dan Mythic diperkuat", "HP: Auto Shoot, Aim Assist, dan tombol yang bisa dipindah", "Bahasa: menunya diterjemahkan"],
        en: ["Buffs: every Legendary and Mythic operator and gun got stronger", "Phones: Auto Shoot, Aim Assist and buttons you can move", "Languages: the menus are translated"],
      } },
    { waktu: "2026-11-24T14:45:00Z", kode: [],
      id: ["Gamenya diumumkan", "Waktu itu ada 18 operator dan 48 senjata."],
      en: ["The game was announced", "It had 18 operators and 48 guns back then."] },
    { waktu: "2026-10-31T12:00:00Z", kode: [],
      id: ["Gamenya dibuat", "Tanggal ini dari halaman Roblox-nya."],
      en: ["The game was created", "This date comes from its Roblox page."] },
  ],
};
