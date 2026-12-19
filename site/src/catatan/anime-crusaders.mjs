// Catatan KodeGG untuk Anime Crusaders X. Bahan: pengumuman #announcements, #sub-anncs, #update-logs,
// #trading-access & forum panduan di Discord resminya sejak Agustus 2025 (disalin pemilik situs 18–19 Des 2026; kodenya di worker/src/
// riwayat-acx.mjs & pengumuman-manual.mjs), wiki resmi 32x, deskripsi resmi & API Roblox, dan
// data kode kita. Nama event, item, dan angka verbatim. Tak ada yang diuji di dalam game.
const kanal = (pesan) => `https://discord.com/channels/1216386578856022066/1399381537983823992/${pesan}`;
const wiki = (halaman) => `https://wiki.32x.dev/game/anime-crusaders/updates/${halaman}`;

export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: { id: "Tier List, Unit, Relic & Trait", en: "Tier List, Units, Relics & Traits" },
    update: {
      id: "Riwayat update Anime Crusaders X sejak Early Access, termasuk masa game ini ditutup dan dibuka lagi dengan nama baru. Kode yang dibagikan bersama tiap update ikut dicatat.",
      en: "The update history of Anime Crusaders X since Early Access, including the months when the game closed and came back under a new name. The codes released with each update are listed too.",
    },
    panduan: {
      id: "Cara mendapat unit terbaik, relic dan trait yang cocok, sumber Trait Remnants gratis, dan kiat dari developer.",
      en: "How to get the best units, which relics and traits fit, free Trait Remnants, and tips from the developer.",
    },
  },
  diperbarui: "2026-12-19T19:05:00Z",
  ringkas: {
    id: "Anime Crusaders X adalah game tower defense bertema anime buatan grup 32x: kumpulkan unit, naikkan levelnya, lalu tahan gelombang musuh. Game ini rilis September 2025, ditutup 7 Oktober 2026, dan buka lagi 16 November 2026 tanpa mereset data pemain. Kodenya hampir selalu muncul di sekitar update. Di bulan Desember ini ada kode sebelum update, kode saat jadwalnya mundur, kode saat update masuk, dan kode setelah bug diperbaiki.",
    en: "Anime Crusaders X is an anime tower defense game by the group 32x: collect units, level them up, and hold off waves of enemies. It launched in September 2025, closed on 7 October 2026, and reopened on 16 November 2026 without resetting player data. Its codes almost always arrive around an update. This December brought codes before the update, when it was delayed, when it went live, and after bugs were fixed.",
  },
  mendatang: [
    {
      sampai: "2026-12-20T20:00:00Z",
      id: ["Dracula pergi 20 Desember", "Dracula (Sealed) dijual 500 Event Tokens di Event Shop, satu per pemain. Versi ini tidak bisa di-trade dan tidak bisa shiny."],
      en: ["Dracula leaves on 20 December", "Dracula (Sealed) costs 500 Event Tokens in the Event Shop, one per player. This version cannot be traded or shiny."],
    },
    {
      sampai: "2026-12-31T17:00:00Z",
      id: ["Christmas Calendar sampai 31 Desember", "Main 1 jam sehari untuk klaim hadiah hari itu, yaitu 30,000 Snowflakes atau 75 Trait Remnants. Hadiah Day 31 berisi 300,000 Snowflakes dan 200 Trait Remnants, dan butuh minimal 15 hari login."],
      en: ["Christmas Calendar until 31 December", "Play for 1 hour a day to claim that day's gift: 30,000 Snowflakes or 75 Trait Remnants. The Day 31 gift holds 300,000 Snowflakes and 200 Trait Remnants, and needs at least 15 days of logins."],
    },
  ],
  // Ejaan yang gampang keliru kalau diketik sendiri; hanya tampil selama kodenya masih aktif.
  ejaan: [
    { kode: "iCEQUEEN", id: "huruf pertamanya i kecil", en: "starts with a lowercase i" },
    { kode: "SlAYERUPDATESOON", id: "huruf keduanya L kecil, bukan i besar", en: "the second letter is a lowercase L, not a capital i" },
  ],
  ditolak: {
    id: "Kalau kode yang baru ikut ditolak, cek empat hal ini dulu: ejaannya persis sama, levelmu cukup, kamu sudah bergabung dengan grup 32x di Roblox, dan game-nya sudah kamu favorite. Grup wajib sejak Oktober 2025, dan favorite sejak Update 10.0.0. Saat server kodenya penuh, developer pernah menyarankan menukar di private server.",
    en: "If a recent code is rejected too, check four things first: the spelling matches exactly, your level is high enough, you have joined the 32x group on Roblox, and you have added the game to your favorites. The group has been required since October 2025, the favorite since Update 10.0.0. When the code servers were overloaded, the developer suggested redeeming in a private server.",
  },
  cekStatus: {
    url: "https://wiki.32x.dev/status",
    id: ["Server kodenya juga kadang mati. Cek \"Anime Crusaders codes API\" di", "halaman status resmi 32x", "Kalau tertulis Down, tunggu dulu sebelum menyimpulkan kodenya kedaluwarsa."],
    en: ["The code servers also go down at times. Check \"Anime Crusaders codes API\" on the", "official 32x status page", "If it says Down, wait before deciding that a code has expired."],
  },
  // Dihitung 18 Des 2026 dari api/tier-lists wiki resmi: 100 daftar dengan dukungan terbanyak →
  // dibuat/diedit sejak Update 11.5 (7 Des 22:04 UTC) dan ≥30 unit = 11 daftar. Angka = jumlah
  // daftar yang menaruh unit itu di kategori "Meta"; peran = kategori yang paling sering dipilih.
  //   Hill: Akuzo, Einz, Barusu, Goju, Dracula 11; Gilgamesh, Puci 10; Brulo 9; Tanjuru 7
  //   Ground: Gol D., Itashi 11; Tsukishibo, Kameki, Michuro, Arriva 10; Tengin 8; Sanomi, Sun Woo 6
  //   Buff: Mr. Champion, Useless Goddess 11; Yorychi, Goko, Falcon, Eskanoor 10; Albaddy, Sun God 9;
  //   Zero, AI 6 · CC: Jootaru 9; Beyond Heaven 8; Jolin, Giomai 7; Lao, Ayzen 6
  tier: {
    judul: { id: "Unit terbaik menurut 11 tier list pemain", en: "Best units according to 11 player tier lists" },
    ket: {
      id: "Ini pendapat pemain, bukan tier list resmi developer. Dari 100 tier list dengan dukungan terbanyak di Wiki dalam game, kami ambil 11 yang dibuat atau diedit setelah update Demon Slayer dan berisi minimal 30 unit. Yang teratas punya lebih dari 61 ribu dukungan. S berarti unit itu masuk kategori Meta di 9 daftar atau lebih, dan A di 6 sampai 8 daftar. Unit dari CHRISTMAS P1 belum masuk hitungan. Daftar aslinya ada di",
      en: "This is player opinion, not an official tier list from the developer. From the 100 most upvoted tier lists in the in-game Wiki, we took the 11 that were made or edited after the Demon Slayer update and contain at least 30 units. The top one has more than 61 thousand upvotes. S means the unit is in a Meta category in 9 lists or more, and A means 6 to 8 lists. Units from CHRISTMAS P1 are not counted yet. The original lists are on the",
    },
    tautan: { url: "https://wiki.32x.dev/game/anime-crusaders/tier-lists", id: "wiki resmi 32x", en: "official 32x wiki" },
    daftar: [
      { nama: { id: "Hybrid/Hill", en: "Hybrid/Hill" }, S: "Akuzo VS Renkuro, Einz (Sorcerer King), Barusu (From Zero), Goju VS Sukuno, Dracula (Vampire King), Gilgamesh (The Golden King), Puci (Made in Heaven), Brulo (Rage)", A: "Tanjuru (Sunrise)" },
      { nama: { id: "Ground", en: "Ground" }, S: "Gol D. (Pirate King), Itashi (Mangekyo), Tsukishibo (Nightfall), Kameki (Insanity), Michuro (Mist), Arriva (White Reaper)", A: "Tengin (God of Echoes), Sanomi (Cyclone), Sun Woo (System)" },
      { nama: { id: "Support (Buff)", en: "Support (Buff)" }, S: "Mr. Champion, Useless Goddess, Yorychi, Goko (God), Falcon (Wings of Light), Eskanoor, Albaddy (Overseer), Sun God VS Dragon", A: "Zero (True Emperor), AI (Idol)" },
      { nama: { id: "Support (Crowd Control)", en: "Support (Crowd Control)" }, S: "Jootaru (The World)", A: "Beyond Heaven, Jolin (Stone Fate), Giomai (Stone Prayer), Lao (Heart), Ayzen (Perfect)" },
    ],
    bawah: {
      id: "Untuk pemain baru, incar dulu Mr. Champion dan Useless Goddess. Keduanya ada di semua 11 daftar padahal hanya Legendary, dan menurut wiki resmi bisa didapat dari Special Banner atau Selection Banner. Sebaliknya, developer sudah mengumumkan bahwa Brulo, Gilgamesh, dan Falcon tidak bisa didapat lagi.",
      en: "New players should aim for Mr. Champion and Useless Goddess first. Both appear in all 11 lists even though they are only Legendary, and the official wiki says they come from the Special Banner or Selection Banner. On the other hand, the developer has announced that Brulo, Gilgamesh and Falcon are no longer obtainable.",
    },
  },
  angka: [
    {
      judul: { id: "Urutan buat pemain baru", en: "Where to start" },
      ket: { id: "Dirangkum dari jawaban tim bantuan di forum Discord resminya, November 2026. Aslinya ada di", en: "Based on answers by the support team on the official Discord forum, November 2026. The original is in" },
      tautan: { url: { id: "https://discord.com/channels/1216386578856022066/1571988268445073510", en: "https://discord.com/channels/1216386578856022066/1571988268445073510" }, id: "forum panduan mereka", en: "their guide forum" },
      baris: [
        { nama: { id: "1. Ambil Eskanoor", en: "1. Get Eskanoor" }, id: "Buka Trials dari NPC Eskanoor di lobby, lalu mainkan The One. Timnya sudah disediakan, jadi unitmu tidak perlu kuat, dan menyelesaikannya pasti memberi Eskanoor.", en: "Open the Trials from the Eskanoor NPC in the lobby and play The One. The team is provided, so your own units do not have to be strong, and clearing it always gives you Eskanoor." },
        { nama: { id: "2. Pilih satu target di banner", en: "2. Pick one banner target" }, id: "Goju bisa berevolusi sampai Goju VS Sukuno. Goko dan Vejita bisa bergabung menjadi Vegeto.", en: "Goju can evolve all the way into Goju VS Sukuno. Goko and Vejita can fuse into Vegeto." },
        { nama: { id: "3. Siapkan unit farm", en: "3. Get your farm units" }, id: "Speedcart (Epic) dan Loid (Legendary) adalah unit farm. Tugasnya menghasilkan uang selama stage, bukan menyerang.", en: "Speedcart (Epic) and Loid (Legendary) are farm units. Their job is to make money during a stage, not to attack." },
        { nama: { id: "4. Naikkan stat lewat Training", en: "4. Raise stats with Training" }, id: "Setiap jam satu unit mendapat +100% Worthiness (maksimal 400%) dan +25 level (maksimal 100), juga saat kamu offline. Di 100% Worthiness, peluang stat SSS 5% dan SS 15%.", en: "Every hour a unit gains +100% Worthiness (up to 400%) and +25 levels (up to 100), even while you are offline. At 100% Worthiness you have a 5% chance of an SSS stat and 15% of an SS stat." },
      ],
    },
    {
      judul: { id: "Cara mendapat unit besar", en: "How to get the big units" },
      ket: { id: "Peluang dan jumlah pity dari update log resmi dan panduan di forum Discord-nya, sampai Update 12.0. Pity berarti unitnya pasti didapat setelah jumlah itu. Langkah lengkap untuk unit Update 10 ada di", en: "Drop rates and pity from the official update log and the guides on their Discord forum, up to Update 12.0. Pity means the unit is guaranteed after that many tries. Full steps for the Update 10 units are in" },
      tautan: { url: { id: "https://discord.com/channels/1216386578856022066/1577491174128885830", en: "https://discord.com/channels/1216386578856022066/1577491174128885830" }, id: "panduan unit Anniversary", en: "the Anniversary unit guide" },
      baris: [
        { nama: "Ruki (Ice Queen)", id: "Christmas Banner, 100 Snowflakes per summon. Pity 50,000 summon.", en: "Christmas Banner, 100 Snowflakes a summon. Pity at 50,000 summons." },
        { nama: "Ulqio", id: "Peluang 5% setiap menang di The Rift, yang terbuka 15 menit setiap jam.", en: "5% chance for each win in The Rift, which opens for 15 minutes every hour." },
        { nama: "Rainheart", id: "Drop di mode Sigils, dari 0.01% di tier 1 sampai 2% di tier 200.", en: "Drops in Sigils, from 0.01% at tier 1 up to 2% at tier 200." },
        { nama: "Davido", id: "Christmas Pass level 50.", en: "Level 50 of the Christmas Pass." },
        { nama: "Yorychi", id: "Questline Memories of the Sun dari NPC-nya di tengah lobby. Kamu perlu 3 bintang di ketiga Slayer Trials, evolusi Michuro, Sanomi, dan Giomai, lalu wave 100 di Lotus Pond Infinite.", en: "The Memories of the Sun questline from his NPC in the middle of the lobby. You need 3 stars in all three Slayer Trials, the evolutions of Michuro, Sanomi and Giomai, and wave 100 in Lotus Pond Infinite." },
        { nama: "Tsukishibo", id: "Raid Moonlit Castle, peluang 2% dengan pity 75. Item evolusinya 150 Slayer Tokens di raid shop.", en: "The Moonlit Castle raid, 2% chance with a pity of 75. His evolve item costs 150 Slayer Tokens in the raid shop." },
        { nama: "Kameki", id: "Questline The Descent. Pasti didapat saat pertama kali menamatkan stage terakhirnya.", en: "The Descent questline. Guaranteed the first time you finish its last stage." },
        { nama: "Itashi", id: "Raid Clan Hideout, 1% di Normal dan 2% di Hard. Kumpulkan 30 Mangekyo Tokens untuk memanggilnya. Bawa unit Bleed, karena boss-nya kebal sebelum terkena Bleed.", en: "The Clan Hideout raid, 1% on Normal and 2% on Hard. Collect 30 Mangekyo Tokens to summon him. Bring a Bleed unit, because the boss takes no damage until it is bleeding." },
        { nama: "Goko (God)", id: "Questline 15 langkah dari NPC-nya di tengah lobby.", en: "A 15-step questline from his NPC in the middle of the lobby." },
        { nama: "Einz", id: "Mode The Undying Gate di Trials. Satu Sorcerer King Token tiap clear, dan 50 token pasti memberinya.", en: "The Undying Gate in the Trials. You get one Sorcerer King Token per clear, and 50 tokens guarantee him." },
        { nama: { id: "Mely dan Bun", en: "Mely and Bun" }, id: "Kitchen Madness. Pilih pihaknya di awal, lalu ada peluang 10% mendapat unit itu, dengan pity 15.", en: "Kitchen Madness. Pick a side at the start for a 10% chance at that unit, with a pity of 15." },
        { nama: "Yoota", id: "Boss Lair melawan King of Curses, peluang 20% dengan pity 15.", en: "Boss Lair against the King of Curses, 20% chance with a pity of 15." },
        { nama: "Flame", id: "Tidak drop lagi sejak Update 12.0. Flame Tokens yang sudah kamu punya masih bisa ditukar dengan Burning Fist Portal.", en: "No longer drops since Update 12.0. Flame Tokens you already have still count toward a Burning Fist Portal." },
      ],
    },
    {
      judul: { id: "Relic menurut jenis damage", en: "Relics by damage type" },
      ket: { id: "Pilihan umum dari forum panduan, 19 November 2026. Pilih yang pertama untuk serangan lebih cepat (SPA) dan yang kedua untuk damage. Lihat juga", en: "General picks from the guide forum, 19 November 2026. The first option favours attack speed (SPA), the second favours damage. See also" },
      tautan: { url: { id: "https://discord.com/channels/1216386578856022066/1576229390420021361", en: "https://discord.com/channels/1216386578856022066/1576229390420021361" }, id: "build per unit meta", en: "the builds for each meta unit" },
      baris: [
        { nama: "Physical", id: "Inverted Spear dengan Rapier atau Greatsword.", en: "Inverted Spear with Rapier or Greatsword." },
        { nama: "Magic", id: "Arcane Staff dengan Sacred Seal atau Staff.", en: "Arcane Staff with Sacred Seal or Staff." },
        { nama: "Bleed", id: "Demon Sickle dengan Rapier, supaya Bleed lebih sering masuk.", en: "Demon Sickle with Rapier, so Bleed lands more often." },
        { nama: "Burn", id: "Great Axe Rhitta dengan Rapier atau Dagger.", en: "Great Axe Rhitta with Rapier or Dagger." },
        { nama: "True", id: "Sacred Chalice of Fate dengan Dagger.", en: "Sacred Chalice of Fate with Dagger." },
        { nama: "Farm", id: "Check.", en: "Check." },
        { nama: { id: "Di mana mendapatkannya", en: "Where to get them" }, id: "Arcane Staff dan Inverted Spear dibuat di Relic Forge dengan 75,000 Gold dan 50 Air Stones. Demon Sickle dari Kitchen Madness (5%, pity 20), Great Axe Rhitta dari Trial Eskanoor (25%, pity 4), dan Sacred Chalice of Fate dari Boss Lair Golden King (10%, pity 15).", en: "Arcane Staff and Inverted Spear are crafted at the Relic Forge for 75,000 Gold and 50 Air Stones. Demon Sickle comes from Kitchen Madness (5%, pity 20), Great Axe Rhitta from Eskanoor's Trial (25%, pity 4), and Sacred Chalice of Fate from the Golden King Boss Lair (10%, pity 15)." },
      ],
    },
    {
      judul: { id: "Trait Remnants gratis", en: "Free Trait Remnants" },
      ket: { id: "Trait Remnants dipakai untuk mengganti trait. Menurut hitungan pemain untuk Update 11.5, sumber harian dan mingguan di bawah memberi 1,815 per minggu. Rinciannya ada di", en: "Trait Remnants are what you use to reroll traits. By a player's count for Update 11.5, the daily and weekly sources below add up to 1,815 a week. The full list is in" },
      tautan: { url: { id: "https://discord.com/channels/1216386578856022066/1575823038824321175", en: "https://discord.com/channels/1216386578856022066/1575823038824321175" }, id: "panduan farm F2P", en: "the F2P farm guide" },
      baris: [
        { nama: { id: "Setiap hari", en: "Every day" }, id: "Bounty Board 50, Half-Hour Challenges 30 (60 di akhir pekan), Daily Challenges 20 (40 di akhir pekan), Gold Shop 10, dan Daily Quest 5.", en: "Bounty Board 50, Half-Hour Challenges 30 (60 on weekends), Daily Challenges 20 (40 on weekends), Gold Shop 10 and Daily Quest 5." },
        { nama: { id: "Setiap minggu", en: "Every week" }, id: "Weekly Tower Hard 300, Weekly Challenge 120, Daily Rewards 115, lalu masing-masing 100 dari Daybreak Shop, World Boss Shop, dan Boss Rush: Perfection, serta 75 dari Boss Rush: Control.", en: "Weekly Tower on Hard 300, Weekly Challenge 120, Daily Rewards 115, then 100 each from the Daybreak Shop, World Boss Shop and Boss Rush: Perfection, plus 75 from Boss Rush: Control." },
        { nama: { id: "Sekali saja", en: "One time only" }, id: "Level rewards sampai level 250 memberi 700, battlepass level 50 memberi 400, dan story quests 362. Mely's Shop dan Einz's Shop masing-masing 250.", en: "Level rewards up to level 250 give 700, battlepass level 50 gives 400 and story quests 362. Mely's Shop and Einz's Shop give 250 each." },
        { nama: { id: "Baru di Update 12.0", en: "New in Update 12.0" }, id: "World Boss Hunt 100 per minggu, Weekly Race 100 untuk finis pertama tiap minggu, dan Abyss Tower sampai 1,020 per bulan.", en: "World Boss Hunt 100 a week, Weekly Race 100 for your first finish each week, and the Abyss Tower up to 1,020 a month." },
      ],
    },
    {
      judul: { id: "Evolusi yang butuh langkah khusus", en: "Evolutions with special steps" },
      ket: { id: "Syaratnya dari update log 17 November 2026, saat developer meringankan questline Crusader lama, dan dari panduan Puci di", en: "The requirements come from the 17 November 2026 update log, when the developer eased the old Crusader questlines, and from the Puci guide on" },
      tautan: { url: { id: "https://discord.com/channels/1216386578856022066/1572401700457816186", en: "https://discord.com/channels/1216386578856022066/1572401700457816186" }, id: "forum Discord resminya", en: "their official Discord forum" },
      baris: [
        { nama: "Puci (MOON)", id: "Ambil disc di Space Facility lewat NPC Puci di sebelah Gold Shop, kumpulkan 7,500 takedown dengan Puci, lalu bicara lagi dengannya untuk membangunkan baby-nya. Vampire bone hanya didapat dari trading.", en: "Get the discs in the Space Facility through the Puci NPC next to the Gold Shop, reach 7,500 takedowns with Puci, then talk to him again to awaken the baby. The vampire bone only comes from trading." },
        { nama: "Puci (Made in Heaven)", id: "Pilih Reach Heaven di NPC yang sama. Taruh Puci di atas menara dekat roket sebelum wave 10, ketik \"Spiral staircase\" 11 kali, lalu bertahan selama 10 menit.", en: "Choose Reach Heaven at the same NPC. Place Puci on top of the tower near the rocket before wave 10, enter \"Spiral staircase\" 11 times, then survive for 10 minutes." },
        { nama: "Akuzo VS Renkuro", id: "Evolusi 3 unit apa saja, tamatkan Nightmare Train Legend Stages 25 kali dengan Akuzo terpasang, lalu kumpulkan 25 Eternal Vows dan satu Blazing Heart (4% per clear, pity 25).", en: "Evolve any 3 units, clear the Nightmare Train Legend Stages 25 times with Akuzo equipped, then collect 25 Eternal Vows and one Blazing Heart (4% per clear, pity 25)." },
        { nama: "Sun God VS Dragon", id: "Korbankan 3 unit yang sudah dievolusi atau 10 yang belum kepada Dragon, tamatkan Samurai Island Legend Stages 25 kali, lalu 15 stage dengan Sun God dan Dragon terpasang. Biayanya 100,000 Gold.", en: "Sacrifice 3 evolved or 10 unevolved units to the Dragon, clear the Samurai Island Legend Stages 25 times, then 15 stages with both Sun God and Dragon equipped. It costs 100,000 Gold." },
        { nama: "Ayzen (Perfect)", id: "Kumpulkan Core of Desire (5%, pity 20), 25 Condensed Soul, dan 250 Token of Resonance untuk Ayzen (Fusion), lalu 50 Condensed Soul dan 500 Token of Resonance untuk Ayzen (Perfect).", en: "Collect a Core of Desire (5%, pity 20), 25 Condensed Soul and 250 Token of Resonance for Ayzen (Fusion), then 50 Condensed Soul and 500 Token of Resonance for Ayzen (Perfect)." },
      ],
    },
    {
      judul: { id: "Peluang dan efek tiap trait", en: "Chances and effects of every trait" },
      ket: {
        id: "Angkanya dari wiki resmi. Crusader terakhir diperbarui 9 November 2026, sedangkan trait lain Maret 2026, jadi sebagian bisa sudah berbeda di dalam game. Lihat",
        en: "These numbers come from the official wiki. Crusader was last updated on 9 November 2026 and the other traits in March 2026, so some may already differ in the game. See the",
      },
      tautan: { url: { id: "https://wiki.32x.dev/game/anime-crusaders/traits", en: "https://wiki.32x.dev/game/anime-crusaders/traits" }, id: "daftar trait di wiki resmi", en: "trait list on the official wiki" },
      baris: [
        { nama: "Crusader (Mythic)", id: "Peluang 0.1%. Damage +300%, Cooldown -10%, Range +10%, Placement Limit 1, Takedown Buff 2x. Ada pity, tapi jumlahnya dirahasiakan.", en: "0.1% chance. Damage +300%, Cooldown -10%, Range +10%, Placement Limit 1, Takedown Buff 2x. It has pity, but the amount is kept secret." },
        { nama: "Biohazard (Mythic)", id: "Peluang 0.15%. Range +10%, dan serangannya memberi +85% Toxic Damage selama 54 detik.", en: "0.15% chance. Range +10%, and attacks apply +85% Toxic Damage over 54 seconds." },
        { nama: "Radiant (Mythic)", id: "Peluang 0.2%. Damage +27.5%, Cooldown -15%, Range +15%.", en: "0.2% chance. Damage +27.5%, Cooldown -15%, Range +15%." },
        { nama: "Aurora (Mythic)", id: "Peluang 0.36%. Damage +10% (+20% True Damage), Range +25%.", en: "0.36% chance. Damage +10% (+20% True Damage), Range +25%." },
        { nama: "Eclipse (Mythic)", id: "Peluang 0.8%. Damage +22.5%, Boss Damage +25%.", en: "0.8% chance. Damage +22.5%, Boss Damage +25%." },
        { nama: "Overdrive (Legendary)", id: "Peluang 1.5%. Cooldown -20%.", en: "1.5% chance. Cooldown -20%." },
        { nama: "Hawkeye (Legendary)", id: "Peluang 2.5%. Range +30%.", en: "2.5% chance. Range +30%." },
        { nama: "Gilded (Legendary)", id: "Peluang 5%. Upgrade Cost -10%, Farm +30%.", en: "5% chance. Upgrade Cost -10%, Farm +30%." },
        { nama: "Tactician (Legendary)", id: "XP gain +50%. Peluangnya tidak ditulis di wiki.", en: "XP gain +50%. The wiki does not list its chance." },
        { nama: "Fierce, Agile, Focus (Rare)", id: "Masing-masing punya 3 tier. Fierce: Damage +10%, +12.5%, +15%. Agile: Attack Cooldown -7.5%, -10%, -12.5%. Focus: Range +12.5%, +15%, +17.5%.", en: "Each has 3 tiers. Fierce: Damage +10%, +12.5%, +15%. Agile: Attack Cooldown -7.5%, -10%, -12.5%. Focus: Range +12.5%, +15%, +17.5%." },
      ],
    },
  ],
  panduan: {
    ket: { id: "Ditulis pemain dan tim bantuan di forum Discord resminya, dalam bahasa Inggris. Tautannya terbuka kalau kamu sudah bergabung dan terverifikasi di server itu.", en: "Written by players and the support team on the official Discord forum. The links open once you have joined and verified on that server." },
    daftar: [
      { nama: "Meta Units Full Build", oleh: "DEFAULT KING & Orbit", waktu: "2026-12", url: "https://discord.com/channels/1216386578856022066/1576229390420021361", id: "relic, perk, dan curse untuk unit meta sejak Update 11", en: "relics, perks and curses for the meta units since Update 11" },
      { nama: "Best F2P Trait Reroll/Remnant Farm", oleh: "DEFAULT KING", waktu: "2026-12", url: "https://discord.com/channels/1216386578856022066/1575823038824321175", id: "semua sumber Trait Remnants gratis beserta jumlahnya", en: "every free source of Trait Remnants and how much it gives" },
      { nama: "Yorychi Obtainment & All DS units", oleh: "skeptic", waktu: "2026-12", url: "https://discord.com/channels/1216386578856022066/1579973644371624018", id: "langkah lengkap untuk Yorychi, Tsukishibo, dan unit Demon Slayer lain", en: "all the steps for Yorychi, Tsukishibo and the other Demon Slayer units" },
      { nama: "Skill Points/Purgatory", oleh: "skeptic", waktu: "2026-12", url: "https://discord.com/channels/1216386578856022066/1583498924575162379", id: "modifier Purgatory dan cara melewatinya", en: "the Purgatory modifiers and how to beat them" },
      { nama: "Anniversary Units Obtainment and Evolution Guide", oleh: "boolaga", waktu: "2026-12", url: "https://discord.com/channels/1216386578856022066/1577491174128885830", id: "cara mendapat dan mengevolusi unit dari Update 10 dan 10.5", en: "how to get and evolve the units from Updates 10 and 10.5" },
      { nama: "Pucci Evolution", oleh: "skeptic", waktu: "2026-11", url: "https://discord.com/channels/1216386578856022066/1572401700457816186", id: "evolusi Puci sampai Made in Heaven", en: "evolving Puci all the way to Made in Heaven" },
      { nama: "How to choose relics?", oleh: "HashyTheBhThatDontPostBanner & StriiMeax", waktu: "2026-11", url: "https://discord.com/channels/1216386578856022066/1572830336386211851", id: "relic yang cocok untuk tiap jenis damage", en: "which relics fit each damage type" },
      { nama: "NPC LOCATIONS", oleh: "Jollihosk", waktu: "2026-11", url: "https://discord.com/channels/1216386578856022066/1572881042115788882", id: "video letak semua NPC penting di lobby", en: "a video of where every important NPC stands in the lobby" },
    ],
  },
  sumberUpdate: {
    url: "https://discord.gg/animecrusaders",
    id: ["Diringkas dari pengumuman developer sejak Agustus 2025 di", "Discord resmi Anime Crusaders X"],
    en: ["Summarised from the developer's announcements since August 2025 on the", "official Anime Crusaders X Discord"],
  },
  update: [
    { waktu: "2026-12-19T19:01:00Z", kode: [],
      id: ["Perbaikan unit dan Infinite", "Bonus damage Chopa tiap 5 wave dan jurus gratis Rainheart kini direset saat pertandingan diulang. Party tak lagi terpisah saat macro memindahkan kalian ke server baru, dan pemain yang terputus dari Infinite Tournament tetap dihitung sampai wave terakhir run itu."],
      en: ["Unit and Infinite fixes", "Chopa's damage boost every 5 waves and Rainheart's free moves now reset when a match is restarted or replayed. Parties no longer get split up when the macro moves to a new server, and players who disconnect from an Infinite Tournament run still get credit for its final wave."] },
    { waktu: "2026-12-19T16:09:00Z", kode: ["SORRYFORRANDOMRESTART"],
      id: ["Kode maaf karena server restart", "Dibagikan di channel codes Discord resminya sesudah server game restart mendadak."],
      en: ["An apology code for a server restart", "Shared in the official Discord's codes channel after the game servers restarted unexpectedly."] },
    { waktu: "2026-12-19T08:54:00Z", kode: [],
      id: ["Purgatory lebih ringan di awal", "Modal awal Purgatory naik dari 600 ke 4,350 yen. Malam sebelumnya, Blood Pact di Devil City juga dilemahkan: HP musuh yang mati hanya pindah ke boss terdekat, dan HP boss paling banyak jadi dua kali lipat."],
      en: ["An easier start in Purgatory", "Purgatory's starting yen went up from 600 to 4,350. The night before, Blood Pact in Devil City was weakened too: a dead enemy's health only goes to the nearest boss, and a boss can gain at most double its health."] },
    { waktu: "2026-12-18T20:23:12Z", url: kanal("1583580413538996387"), kode: ["MAJORSNOWFLAKEBOOST"],
      id: ["Major Weekend Event", "Snowflakes bertambah 50% selama akhir pekan ini, dan bonusnya ditumpuk dengan event akhir pekan biasa."],
      en: ["Major Weekend Event", "Snowflakes get a +50% boost for this weekend only, on top of the regular weekend event."] },
    { waktu: "2026-12-18T17:34:00Z", kode: [],
      rincian: {
        id: ["Sigils: tier tidak lagi kembali ke 1 saat Replay, dan Auto Retry tetap di tier yang sedang kamu farm", "Snowfall Siege: unit baru memberi damage tambahan, dan ada tombol info untuk tiap cuaca", "The Rift: hadiah dan pity yang tidak terhitung sudah dibetulkan, dan restart tidak lagi menghabiskan kesempatanmu", "World Boss Hunt: modifier High Cost dihapus", "Abyss Tower: unit farm bisa dipakai di ketiga stage", "Skill Tree: tombol Buffs merangkum semua buff yang aktif"],
        en: ["Sigils: tiers no longer reset to 1 on Replay, and Auto Retry stays on the tier you are farming", "Snowfall Siege: the new units deal extra damage, and an info button explains every weather", "The Rift: rewards and pity that did not count were fixed, and restarting no longer uses your attempt", "World Boss Hunt: the High Cost modifier was removed", "Abyss Tower: farm units work on all 3 stages", "Skill Tree: a Buffs button sums up every active buff"],
      },
      id: ["Perbaikan setelah Update 12.0", "Empat patch kecil dalam beberapa jam setelah rilis, kebanyakan untuk mode Natal."],
      en: ["Fixes after Update 12.0", "Four small patches within hours of the release, mostly for the Christmas modes."] },
    { waktu: "2026-12-18T13:27:08Z", url: kanal("1583475708087509195"), kode: ["MAJORBUGFIXESCHRISTMAS"],
      id: ["Perbaikan bug", "Trade API sempat mati dan bundle gagal ditukar, lalu pulih. Kata developer, pemindaian bundle di lobby butuh paling lama satu menit."],
      en: ["Bug fixes", "The Trade API went down and bundles could not be redeemed, then it came back. The developer says scanning bundles in the lobby takes a minute at most."] },
    { waktu: "2026-12-18T12:18:51Z", url: kanal("1583458521884925952"), kode: ["CHRISTMAS2026", "CYBERPUNK", "iCEQUEEN", "CHRISTMASPARTY"], besar: true, video: { id: "5fguc3ZmBh8", judul: "Anime Crusaders X | Christmas Part 1" }, rincian: {
        id: ["Unit baru: Ruki (Ice Queen) (Crusader), Rainheart dan Ulqio (Secret), Chopa, Uraura, dan Ferun (Mythic), serta Davido (Exclusive)", "Snowfall Siege: bertahan 60 wave untuk mengumpulkan Snowflakes, sendirian atau party sampai 4 orang, di 11 map bertema Natal", "The Rift: terbuka 15 menit setiap jam, satu kali coba per Rift. Menang memberi 10,000 Snowflakes dan peluang 5% mendapat Ulqio", "Sigils: tangga tanpa akhir yang dimulai dari Frozen Sigil seharga 1,000 Snowflakes. Rainheart drop di sini, dari 0.01% di tier 1 sampai 2% di tier 200", "Mode mingguan dan bulanan: World Boss Hunt, Boss Event, dan Weekly Race diulang tiap minggu, sedangkan Abyss Tower dimulai lagi setiap tanggal 1", "Purgatory dan Skill Tree: act Hard baru di setiap story world memberi Skill Points untuk lima pohon, yaitu Burn, Bleed, Physical, Magic, dan Support", "Christmas Pass: 50 level, dengan Davido di level 50", "Balance: Kurimi +350% Damage, Esdead +200% Damage, sedangkan Falcon (Wings of Darkness) kini hanya mendapat 150% dari Damage yang dicurinya (sebelumnya 200%)", "Frozen Token: satu dari 10,000,000 musuh di Snowfall Siege. Semua pemain di match itu mendapat 5,000 Trait Remnants dan 2,500,000 Snowflakes", "Yang hilang: Flame's Shop tutup, dan Burning Fist Portals serta Flame Tokens tidak drop lagi"],
        en: ["New units: Ruki (Ice Queen) (Crusader), Rainheart and Ulqio (Secret), Chopa, Uraura and Ferun (Mythic), plus Davido (Exclusive)", "Snowfall Siege: survive 60 waves for Snowflakes, solo or in a party of up to 4, on 11 maps dressed for Christmas", "The Rift: opens for 15 minutes every hour, one attempt per Rift. A win pays 10,000 Snowflakes with a 5% chance of Ulqio", "Sigils: an endless ladder that starts with a Frozen Sigil for 1,000 Snowflakes. Rainheart drops here, from 0.01% at tier 1 up to 2% at tier 200", "Weekly and monthly modes: World Boss Hunt, Boss Event and Weekly Race reset every week, while the Abyss Tower starts over on the 1st", "Purgatory and Skill Tree: a new Hard act in every story world gives Skill Points for five trees: Burn, Bleed, Physical, Magic and Support", "Christmas Pass: 50 levels, with Davido at level 50", "Balance: Kurimi +350% Damage, Esdead +200% Damage, while Falcon (Wings of Darkness) now gains only 150% of the Damage he steals (was 200%)", "Frozen Token: one enemy in 10,000,000 in Snowfall Siege. Everyone in the match gets 5,000 Trait Remnants and 2,500,000 Snowflakes", "What left: Flame's Shop closed, and Burning Fist Portals and Flame Tokens no longer drop"] },
      id: ["UPDATE 12.0: CHRISTMAS PART 1", "Update Natal bagian pertama membawa 7 unit baru, 8 mode baru, dan Skill Tree yang menguatkan unitmu di semua mode."],
      en: ["UPDATE 12.0: CHRISTMAS PART 1", "The first part of the Christmas update brings 7 new units, 8 new gamemodes and a Skill Tree that buffs your units everywhere."] },
    { waktu: "2026-12-17T13:47:03Z", url: kanal("1583118334168404171"), kode: ["DELAYSADERSCHRISTMAS"],
      id: ["Update mundur", "Jadwal update digeser. Event 5x berhenti begitu update masuk."],
      en: ["Update delayed", "The update was pushed back. The 5x event stops once it goes live."] },
    { waktu: "2026-12-16T13:03:32Z", url: kanal("1582744994152980661"), kode: ["CHRISTMASUPDATESOON"],
      id: ["Yang hilang setelah update", "Flame tidak bisa didapat lagi, Sword Pass dan semua Ghoul Uprising Bundles dirotasi, dan Infinite Tournament direset dengan SPECIAL REWARDS."],
      en: ["What leaves with the update", "Flame becomes unobtainable, the Sword Pass and all Ghoul Uprising Bundles rotate, and the Infinite Tournament resets with SPECIAL REWARDS."] },
    { waktu: "2026-12-15T17:40:04Z", url: kanal("1582452199521517598"), kode: ["CHOPPAAAA"],
      id: ["Major Anniversary Event", "Setiap constellation berisi The Crown (2x Currency) atau Super Nova (5x Currency), ditambah Weekend boosts dan shiny boosts."],
      en: ["Major Anniversary Event", "Every constellation is either The Crown (2x Currency) or Super Nova (5x Currency), with Weekend boosts and shiny boosts on top."] },
    { waktu: "2026-12-07T22:04:00Z", kode: ["SlAYERUPDATESOON", "SUNANDMOON", "HASHIRAS", "FIRSTLIGHT", "NIGHTFALL"], besar: true, video: { id: "wa1voNgdobU", judul: "Anime Crusaders X | Sun & Moon" }, rincian: {
        id: ["Unit baru: Yorychi (Hero), Tsukishibo dan Tanjuru (Sunrise) (Secret), serta Michuro, Sanomi, dan Giomai (Mythic)", "Lotus Pond: 6 act story dan Infinite Mode yang memberi 4 Sun Shards tiap wave. Jalurnya bergeser selama permainan", "Moonlit Castle: raid melawan Tsukishibo yang muncul sejak wave 1, lengkap dengan raid shop", "Slayer Trials: Mist, Wind, dan Stone, dimainkan solo dengan tim yang sudah ditentukan. Untuk 3 bintang, selesaikan 15 wave tanpa bocor di bawah 5 menit", "Daybreak: kalahkan musuh sampai matahari terbit untuk 400 Sun Shards, atau sampai 600 kalau cepat", "Memories of the Sun: questline untuk mendapat Yorychi, dimulai dengan berbicara kepadanya di lobby", "Yang hilang: Berserk dan Falcon tidak bisa didapat lagi, dan Eclipse Portals berhenti memberi Undead Tokens dan King's Portals"],
        en: ["New units: Yorychi (Hero), Tsukishibo and Tanjuru (Sunrise) (Secret), plus Michuro, Sanomi and Giomai (Mythic)", "Lotus Pond: 6 story acts and an Infinite Mode that pays 4 Sun Shards every wave. The paths shift while you play", "Moonlit Castle: a raid against Tsukishibo, who walks in on wave 1, with its own raid shop", "Slayer Trials: Mist, Wind and Stone, played solo with a set team. For 3 stars, clear 15 waves with no leaks in under 5 minutes", "Daybreak: defeat enemies until the sun rises for 400 Sun Shards, or up to 600 for a fast one", "Memories of the Sun: the questline that unlocks Yorychi. Talk to him in the lobby to start", "What left: Berserk and Falcon can no longer be obtained, and Eclipse Portals stopped dropping Undead Tokens and King's Portals"] },
      id: ["UPDATE 11.5: SUN & MOON", "Update Demon Slayer dengan 6 unit baru, story world Lotus Pond, dan raid Moonlit Castle. Damage Akuzo VS Renkuro naik 150%."],
      en: ["UPDATE 11.5: SUN & MOON", "The Demon Slayer update with 6 new units, the Lotus Pond story world and the Moonlit Castle raid. Akuzo VS Renkuro's damage went up by 150%."] },
    { waktu: "2026-12-04T10:02:00Z", kode: ["LETSGOWEEKEND"],
      id: ["Weekend boosts", "Boost akhir pekan aktif, lengkap dengan satu kode."],
      en: ["Weekend boosts", "The weekend boosts went live together with a code."] },
    { waktu: "2026-12-01T04:30:00Z", kode: ["COMPENSATIONSORRY"],
      id: ["Kameki diperbaiki, Trait Tokens dikembalikan", "Dua bug membuat Kameki jauh lebih kuat dari rencana. Setelah diperbaiki, semua Trait Tokens dan Remnants yang dipakai untuknya dikembalikan sebagai Trait Remnants. Arriva ikut diperkuat."],
      en: ["Kameki fixed, Trait Tokens refunded", "Two bugs made Kameki far stronger than planned. After the fix, all Trait Tokens and Remnants spent on him were refunded as Trait Remnants. Arriva got a buff too."] },
    { waktu: "2026-11-30T12:34:00Z", kode: ["DSISCOMINGYO"],
      id: ["Perbaikan bug", "Macro dan Tierlists diperbaiki."],
      en: ["Bug fixes", "Macro and Tierlists were fixed."] },
    { waktu: "2026-11-29T19:42:00Z", kode: ["GHOULUPDATESOON", "ETOSHINYSOON", "LETSGOGHOULS", "NEWUPDATETOKYO", "GHOULYEAR", "THANKSFORTHESUPPORT"], besar: true, video: { id: "Qe2SbFtrTxA", judul: "Anime Crusaders X | Ghoul Uprising" }, rincian: {
        id: ["Unit baru: Arriva dan Kameki (Secret), serta Etou, Juzou, dan Takizora (Mythic)", "The Cochlea: 6 act story, Infinite Mode, dan 3 Legend Stages di 3 map baru", "Lockdown: bertahan 30 wave sementara pintu menutup satu per satu di wave 5, 10, 15, 20, dan 25. Boss muncul di wave 10, 20, dan 30", "Arriva World Boss: 12 pemain melawan Arriva. Cari lewat matchmaking atau datang dengan party 12 orang", "The Descent: questline Kameki, dimulai dari Ghoul Mask di Legend Stage 3", "The Gauntlet: solo, tanpa trait, selalu Hard. Kemenangan pertama di tiap Gauntlet memberi 100 Divine Remnants", "Yang hilang: Hikari dan Jackpot Token tidak bisa didapat lagi, dan semua Anniversary Part 1 Bundles keluar dari toko"],
        en: ["New units: Arriva and Kameki (Secret), plus Etou, Juzou and Takizora (Mythic)", "The Cochlea: 6 story acts, an Infinite Mode and 3 Legend Stages on 3 new maps", "Lockdown: survive 30 waves while doors shut one by one on waves 5, 10, 15, 20 and 25. Bosses come on waves 10, 20 and 30", "Arriva World Boss: 12 players against Arriva. Use matchmaking or bring a party of 12", "The Descent: Kameki's questline, which starts with the Ghoul Mask from Legend Stage 3", "The Gauntlet: solo, traitless and always on Hard. Your first win of each one pays 100 Divine Remnants", "What left: Hikari and his Jackpot Token can no longer be obtained, and all Anniversary Part 1 Bundles left the store"] },
      id: ["UPDATE 11: GHOUL UPRISING", "Update Tokyo Ghoul dengan 5 unit baru, story world The Cochlea, dan world boss untuk 12 pemain. Masuk tanpa maintenance."],
      en: ["UPDATE 11: GHOUL UPRISING", "The Tokyo Ghoul update with 5 new units, The Cochlea story world and a world boss for 12 players. It went live without maintenance."] },
    { waktu: "2026-11-26T17:23:00Z", besar: true, kode: ["HAPPYTHANKSGIVINGAC"], rincian: {
        id: ["Albaddy (Exclusive): didapat di level 50 Thanksgiving Pass", "The Overseer's Feast: pilih satu kartu awal yang memberi +100% Damage. Golden Turkey muncul dengan peluang 1% tiap wave dan memberi 150 Harvest Tokens", "Albaddy's Orders: 4 Order harian sepanjang 15 wave, masing-masing hanya menerima satu jenis unit", "Harvest Shop: menjual Takemikazuchi, Ultimate relic untuk unit Thunder, seharga 20,000 Harvest Tokens", "Limit Break: sekarang berlaku untuk unit dengan rarity apa pun, termasuk Hero", "Trade PIN: PIN 4 angka yang diminta setiap kali mengonfirmasi trade, dipasang di Settings > Account > Privacy"],
        en: ["Albaddy (Exclusive): unlocked at level 50 of the Thanksgiving Pass", "The Overseer's Feast: pick one start card worth +100% Damage. A Golden Turkey has a 1% chance every wave and pays 150 Harvest Tokens", "Albaddy's Orders: 4 daily Orders of 15 waves, each allowing only one kind of unit", "Harvest Shop: sells Takemikazuchi, an Ultimate relic for Thunder units, for 20,000 Harvest Tokens", "Limit Break: now works on units of any rarity, Heroes included", "Trade PIN: a 4-digit PIN asked for every trade confirmation, set in Settings > Account > Privacy"] },
      id: ["THANKSGIVING UPDATE", "Event dengan dua mode baru, Harvest Shop, dan Albaddy sebagai unit Prismatic pertama. Event ini berakhir di Update 12.5."],
      en: ["THANKSGIVING UPDATE", "An event with two new modes, the Harvest Shop and Albaddy as the first Prismatic unit. It ends at Update 12.5."] },
    { waktu: "2026-11-22T21:06:00Z", kode: ["ANNIVERSARYP2", "TOURNAMENTOFPOWER", "CLANHIDEOUT", "PIRATEKING", "WECAREFORYOUGUYS", "100KBABY"], besar: true, video: { id: "ytT9JJqKcCI", judul: "Anime Crusaders X | Anniversary Part 2" }, rincian: {
        id: ["Unit baru: Goko (God) (Hero), Gol D. (Crusader), Itashi (Secret), serta Beeros, Vejita (Ego), dan Navi (Mythic)", "Tournament of Power: 50 wave dengan pilihan 3 kartu emas setelah wave 10, 20, 30, dan 40. Constellation berganti tiap jam dan menambah hadiah", "Questline God Goko: awalnya 24 stage, lalu dipangkas menjadi 15 pada hari berikutnya", "Clan Hideout: raid 20 wave. 30 Mangekyo Tokens cukup untuk memanggil Itashi", "Limit Break: menembus batas unit level 100. Setiap unit yang sudah di-Limit Break memberi seluruh tim +3% Damage", "Trait Transfer: pindahkan trait ke salinan unit yang sama lewat Wish Girl, seharga 50,000 Gold", "Dracula's Return: Dracula dijual 500 Event Tokens di Event Shop sampai 20 Desember"],
        en: ["New units: Goko (God) (Hero), Gol D. (Crusader), Itashi (Secret), plus Beeros, Vejita (Ego) and Navi (Mythic)", "Tournament of Power: 50 waves with a choice of 3 gold cards after waves 10, 20, 30 and 40. The Constellation changes every hour and adds a reward", "God Goko's questline: 24 stages at first, cut down to 15 the next day", "Clan Hideout: a 20-wave raid. 30 Mangekyo Tokens are enough to summon Itashi", "Limit Break: push a level 100 unit past its limit. Each Limit Broken unit gives the whole team +3% Damage", "Trait Transfer: move a trait to another copy of the same unit through the Wish Girl, for 50,000 Gold", "Dracula's Return: Dracula costs 500 Event Tokens in the Event Shop until 20 December"] },
      id: ["UPDATE 10.5: Anniversary Part 2", "Membawa Tournament of Power. Developer meminta maaf soal questline Goku yang terlalu berat dan berjanji menghindari grind yang membosankan. Sekitar 15 jam setelah update, game ini menembus 100 ribu pemain."],
      en: ["UPDATE 10.5: Anniversary Part 2", "Brought the Tournament of Power. The developer apologised for the Goku questline and promised to avoid tedious grinds. About 15 hours after the update, the game passed 100 thousand players."] },
    { waktu: "2026-11-20T12:05:00Z", kode: ["NEWACPEAKTHANKYOU", "THANKYOUFOR50K", "67"],
      id: ["Rekor pemain", "Rekor pemain setahun sebelumnya terpecahkan pada 19 November, lalu tembus 50 ribu sehari kemudian."],
      en: ["Player records", "The year-old player record fell on 19 November, and the game passed 50 thousand players a day later."] },
    { waktu: "2026-11-17T18:59:00Z", kode: ["RobloxVNGBACK", "ThanksForStickingWithACX"],
      id: ["Kembali di Vietnam", "Game ini bisa dimainkan lagi di Roblox VNG. Di hari yang sama jumlah Trait RR gratis diturunkan karena salah hitung saat rilis."],
      en: ["Back in Vietnam", "The game became playable on Roblox VNG again. On the same day, free Trait RR gains were lowered because of a math error at release."] },
    { waktu: "2026-11-16T01:06:00Z", kode: [], besar: true, rincian: {
        id: ["Unit baru: 10 unit, termasuk Eskanoor (The One), Hero pertama. Hero punya slot sendiri, satu per pemain, dan naik level dari takedown", "Sword Arena: story world ke-11, dengan 6 act dan Infinite Mode", "Mode baru: Kitchen Madness, Trials, Boss Lair, Infinite Tournament, dan Weekly Tower yang menggantikan Contingency", "Macro bawaan: menempatkan, meng-upgrade, dan menjual unit secara otomatis, dengan preset yang bisa dibagikan", "Event mingguan: Summon Time (Senin dan Selasa), Shining Days (Rabu dan Kamis), dan Weekend Frenzy (Jumat sampai Minggu)", "Musuh Flying: unit Ground kini memberi 33.3% damage, Hybrid 66.6%, dan Hill 150%", "Kode: ditukar sekali tekan dari Wiki di dalam game, dan sekarang wajib bergabung ke grup serta favorite game-nya", "Angka damage dan HP musuh dibagi 25 supaya lebih ringkas. Balance-nya tidak berubah"],
        en: ["New units: 10 of them, including Eskanoor (The One), the first Hero. Heroes have their own slot, one per player, and upgrade from takedowns", "Sword Arena: the 11th story world, with 6 acts and an Infinite Mode", "New modes: Kitchen Madness, Trials, Boss Lair, Infinite Tournament and the Weekly Tower, which replaces Contingency", "Built-in Macro: places, upgrades and sells units for you, with presets you can share", "Weekly events: Summon Time (Monday and Tuesday), Shining Days (Wednesday and Thursday) and Weekend Frenzy (Friday to Sunday)", "Flying enemies: Ground units now deal 33.3% damage, Hybrid units 66.6% and Hill units 150%", "Codes: redeemed with one press from the in-game Wiki, and you now have to join the group and favorite the game", "Damage and enemy health numbers were divided by 25 to keep them short. The balance did not change"] },
      id: ["UPDATE 10.0.0: Anniversary Update", "Game ini buka lagi dengan nama Anime Crusaders X setelah tutup lebih dari sebulan. Data pemain tetap ada, lobby-nya dibangun ulang, dan setiap limited unit mendapat nomor serial baru."],
      en: ["UPDATE 10.0.0: Anniversary Update", "The game came back as Anime Crusaders X after more than a month offline. Player data was kept, the lobby was rebuilt, and every limited unit got a new serial number."] },
    { waktu: "2026-10-07T10:55:00Z", kode: [],
      id: ["Game ditutup untuk update", "Developer menutup game sampai update berikutnya siap. Semua bundle, kode aktif, dan event yang berjalan ikut berakhir."],
      en: ["Closed until the update", "The developer closed the game until the next update was ready. All bundles, active codes and ongoing events expired with it."] },
    { waktu: "2026-08-19T21:33:00Z", kode: [],
      id: ["Buka lagi, update musim panas batal", "Summer Event Update tidak dilanjutkan. Game dibuka lagi dengan beberapa kode baru sambil tim mengerjakan Anime Legends Simulator."],
      en: ["Reopened, summer update cancelled", "The Summer Event Update was dropped. The game reopened with a few codes while the team worked on Anime Legends Simulator."] },
    { waktu: "2026-06-03T18:26:00Z", kode: [],
      id: ["Tutup sementara", "Game ditutup untuk menyiapkan Summer Event Update."],
      en: ["Temporarily closed", "The game closed while the Summer Event Update was being built."] },
    { waktu: "2026-05-02T22:05:00Z", log: wiki("update-6-0-0-berserk"), kode: ["WARRIOR", "BERSERK", "ECLIPSE", "THEWAITISOVER", "UPDATE6.0", "SUMMERSOON", "APOLOGIESGUYS", "14KLESGO", "ALANABUSINGCODES"], besar: true,
      id: ["BERSERK UPDATE 6.0", "Mode baru Contingency, story dan portal baru, map Doldrey dan Eclipse, serta season baru Infinity Castle dengan 2 unit baru. Yomomoto, Call (PERFECT), Tranks, dan Twenty One tidak bisa didapat lagi."],
      en: ["BERSERK UPDATE 6.0", "A new gamemode called Contingency, a new story and portal, the Doldrey and Eclipse maps, and a new Infinity Castle season with 2 new units. Yomomoto, Call (PERFECT), Tranks and Twenty One became unobtainable."] },
    { waktu: "2026-04-19T01:23:00Z", log: wiki("cursed-spirit-invasion-update-5-5-0"), kode: ["JUDASUPDATESOON", "DomainExpansion", "KingOfCurses", "SixEyes", "GojoXSukunaUnit", "RecklessGambler", "OopsAprilFools", "NoHillsBugFixed", "RJO", "BIG10"], besar: true,
      id: ["Cursed Spirit Invasion, update 5.5", "Menambah 7 unit, story, dan raid baru. Goju VS Sukuno didapat lewat evolusi Goju, Goju (Supreme), lalu Goju (Limitless). Gilgamesh tidak bisa didapat lagi."],
      en: ["Cursed Spirit Invasion, update 5.5", "Added 7 units, a story and a raid. Goju VS Sukuno comes from evolving Goju, Goju (Supreme), then Goju (Limitless). Gilgamesh became unobtainable."] },
    { waktu: "2026-03-29T02:44:00Z", log: wiki("hunter-update-5-0-trading-hunter-mayhem"), kode: ["HUNTERMAYHEM", "TRADINGISHERE", "JUCIESTUPDATECODES", "HUNTERCODEBRIBE", "ENCHANCEYOURNEN", "LAZYMYHAZ"], besar: true,
      id: ["Hunter mayhem + Trading 5.0.0", "Trading dibuka untuk pertama kali, bersama mode Contracts, 10 unit baru, dan 2 guild event. Bentuk evolusi 8 unit diperkuat: damage Brulo (Rage) +120%, Shadow (Atomic) +100%, Sun Woo (System) +75%, Lao (Heart) +70%, Akuzo Vs Renkuro +60%, lalu Dracula, Rose, dan Tengin masing-masing +50%. Reze, Angel, dan Katakuri dirotasi."],
      en: ["Hunter mayhem + Trading 5.0.0", "Trading opened for the first time, along with the Contracts gamemode, 10 new units and 2 guild events. The evolved forms of 8 units were buffed: Brulo (Rage) damage +120%, Shadow (Atomic) +100%, Sun Woo (System) +75%, Lao (Heart) +70%, Akuzo Vs Renkuro +60%, and Dracula, Rose and Tengin +50% each. Reze, Angel and Katakuri rotated."] },
    { waktu: "2026-02-26T02:12:00Z", log: "https://crusaders.32x.dev/update/time-acc-update-4.5", kode: ["UNICORNMANCOMING", "THANKYOUFOR100MVISITS", "CrusadersUpdateTMRW", "JOJOUPDATE", "STONEFREE", "WEATHERREPORT", "STARPLATINUM", "MADEINHEAVEN"], besar: true, rincian: {
        id: ["Unit baru: Puci (Made in Heaven) (Crusader), Jootaru, Puci (MOON), dan Puci (Secret), serta Jolin, Rain, dan Fighter (Mythic)", "Map dan mata uang baru: Space Facility dan Bizarre Tokens", "Kostum: Cosmetics System baru, ditambah 18 item baru"],
        en: ["New units: Puci (Made in Heaven) (Crusader), Jootaru, Puci (MOON) and Puci (Secret), plus Jolin, Rain and Fighter (Mythic)", "New map and currency: Space Facility and Bizarre Tokens", "Cosmetics: a new Cosmetics System, plus 18 new items"] },
      id: ["JoJo Time Acceleration Update + Frog Hunt 4.5", "Dua mode baru, Expeditions dan Roguelike Dungeons, ditambah event Frog Hunt, Platinum Portal, dan 7 unit baru. Event Christmas Part 2 selesai, tapi questline Kaido dipertahankan."],
      en: ["JoJo Time Acceleration Update + Frog Hunt 4.5", "Two new gamemodes, Expeditions and Roguelike Dungeons, plus the Frog Hunt event, the Platinum Portal and 7 new units. The Christmas Part 2 event ended, but Kaido's questline stayed."] },
    { waktu: "2026-01-30T22:16:00Z", kode: ["DBZFRIDAY"], besar: true,
      id: ["DBZ Update Saiyan Era 4", "Goku lama bisa dievolusi. Unit Christmas Part 1, termasuk Dio, dirotasi."],
      en: ["DBZ Update Saiyan Era 4", "Older Goku units can be evolved. Christmas Part 1 units, Dio included, rotated."] },
    { waktu: "2026-01-21T22:02:00Z", kode: ["WEEKENDEVENTEARLY", "BOSSRUSHBIWEEKLYRESTOCK"], rincian: {
        id: ["Unit baru: Ayzen dengan evolusi Fusion dan Perfect, serta Byaku, Soi Fun, dan Yorinchi dari Gems Banner (Mythic)", "Boss Rush: Ayzen", "Legend Stage dan map baru: False Karakura"],
        en: ["New units: Ayzen with his Fusion and Perfect evolutions, plus Byaku, Soi Fun and Yorinchi from the Gems Banner (Mythic)", "Boss Rush: Ayzen", "New Legend Stage and map: False Karakura"] },
      id: ["Bleach Update Soul Society Invasion Part 2", "Update 3.5 membawa Ayzen, baik sebagai boss maupun unit. Dua hari kemudian toko Christmas Part 1 diisi ulang."],
      en: ["Bleach Update Soul Society Invasion Part 2", "Update 3.5 brought Ayzen, both as a boss and as a unit. Two days later the Christmas Part 1 shop was restocked."] },
    { waktu: "2026-01-13T16:46:00Z", kode: [], besar: true, rincian: {
        id: ["Unit baru: Starrk (Raid Secret), Yamamoto (Portal Secret), Ichi Masked, Kanpechi, Kisoka, dan Ranje (Mythic), serta Vegetable Ape dan Monkey God dari Tournament", "Soul Society: story, raid, dan portal baru", "Batas level unit naik dari 80 ke 90, dan Level Rewards dari 175 ke 200"],
        en: ["New units: Starrk (Raid Secret), Yamamoto (Portal Secret), Ichi Masked, Kanpechi, Kisoka and Ranje (Mythic), plus Vegetable Ape and Monkey God from Tournaments", "Soul Society: a new story, raid and portal", "The unit level cap went from 80 to 90, and Level Rewards from 175 to 200"] },
      id: ["Bleach Update Soul Society Invasion", "Update 3. Raid barunya terbuka setelah menamatkan story baru, dan Ichigo lama bisa dievolusi ke versi baru."],
      en: ["Bleach Update Soul Society Invasion", "Update 3. The new raid unlocks after finishing the new story, and an old Ichigo can be evolved to the new version."] },
    { waktu: "2026-01-04T02:32:00Z", besar: true, kode: ["300KLIKESWOWTHANKU"], rincian: {
        id: ["Unit baru: Sun God vs Dragon (Crusader), Dragon dan Sin (Secret), Sun God, Chaos Mage, Freeran, dan Milia (Mythic), serta Rookie dan Hestia dari battlepass", "Holiday Tokens: mata uang event, ditambah 10 skin baru"],
        en: ["New units: Sun God vs Dragon (Crusader), Dragon and Sin (Secret), Sun God, Chaos Mage, Freeran and Milia (Mythic), plus Rookie and Hestia from the battlepass", "Holiday Tokens: the event currency, plus 10 new skins"] },
      id: ["Christmas Update Part 2: Samurai Hunt", "Event Samurai Hunt dengan map Samurai Island dan battlepass baru. Event Halloween dan Present Hunt selesai."],
      en: ["Christmas Update Part 2: Samurai Hunt", "The Samurai Hunt event with the Samurai Island map and a new battlepass. The Halloween and Present Hunt events ended."] },
    { waktu: "2025-12-23T23:28:00Z", besar: true, kode: ["HUGEUPDTOMORROW", "SORRY4DELAYS", "FreeBundle", "FinalHalloweenRestock", "Christmas2025Code", "MerryChristmas2025", "Thanksfor12kFromAlan"], rincian: {
        id: ["Unit baru: Beyond Heaven (Crusader), Esdead (Portal Secret), Toshiru, Kuzen, dan Kurim dari Event Banner, serta Morell dari Infinity Castle (Mythic)", "Gingerbread: mata uang event untuk banner dan toko terbatas"],
        en: ["New units: Beyond Heaven (Crusader), Esdead (Portal Secret), Toshiru, Kuzen and Kurim from the Event Banner, plus Morell from the Infinity Castle (Mythic)", "Gingerbread: the event currency for the limited banner and shop"] },
      id: ["Christmas Update Part 1", "Map Frozen Ruins punya dua jalur. Di hari Natal keluar tiga kode sekaligus."],
      en: ["Christmas Update Part 1", "The Frozen Ruins map has two paths. Three codes came out at once on Christmas Day."] },
    { waktu: "2025-12-15T07:56:00Z", kode: ["PRESENTHUNTWILLBETMRW", "UPDATETOMMORROW", "ANOTHERCODE"],
      id: ["EVENT PRESENT HUNT", "Event kecil sebelum update Natal, dengan Haku dan Gray dari Christmas Capsule serta kalender hadiah baru."],
      en: ["EVENT PRESENT HUNT", "A small event before the Christmas update, with Haku and Gray from the Christmas Capsule and a new reward calendar."] },
    { waktu: "2025-12-09T09:00:00Z", kode: ["HeadStart", "BLACKFRIDAY", "SpiritInvasionGrind", "StockUpForUpd2.5", "BossRushRestock"], besar: true, rincian: {
        id: ["Unit baru: Gilgamesh (Raid Secret), Excalibur, Spear, dan Ishtall dari banner, serta Space Hand dan Heavenly Author dari Infinity Castle", "Babylon: raid baru, bersama Infinity Castle Season 2", "Batas level unit naik ke 80, dan Level Milestone ke 150"],
        en: ["New units: Gilgamesh (Raid Secret), Excalibur, Spear and Ishtall from the banner, plus Space Hand and Heavenly Author from the Infinity Castle", "Babylon: a new raid, together with Infinity Castle Season 2", "The unit level cap went up to 80, and the Level Milestone cap to 150"] },
      id: ["UPDATE 2.5: Fate Raid ( + Guilds )", "Guild hadir dengan biaya 5,000 gems, dan tiap nama guild hanya bisa dipakai satu kali. Nagumo dan Spirit Invasion Event dihapus."],
      en: ["UPDATE 2.5: Fate Raid ( + Guilds )", "Guilds arrived at a cost of 5,000 gems, and every guild name is unique. Nagumo and the Spirit Invasion Event left."] },
    { waktu: "2025-11-15T18:19:00Z", kode: ["CSMSOON", "FateSoon"], besar: true, rincian: {
        id: ["Unit baru: Maki (Boss Rush Secret), Rose (Banner Secret), Powaa, Denshi, Ake, dan Seraph (Mythic), serta Psyki dari leaderboard", "Demon City: story baru. Devil's Invasion memakai mata uang Token of Chains", "Batas level unit naik dari 60 ke 70"],
        en: ["New units: Maki (Boss Rush Secret), Rose (Banner Secret), Powaa, Denshi, Ake and Seraph (Mythic), plus Psyki from the leaderboard", "Demon City: a new story. Devil's Invasion uses Token of Chains as its currency", "The unit level cap went from 60 to 70"] },
      id: ["UPDATE 2.0.0: Devil's Invasion", "Boss Rush hadir dengan Traitless Option yang memberi hadiah lebih banyak. Brulo dan Getu tidak bisa didapat lagi."],
      en: ["UPDATE 2.0.0: Devil's Invasion", "Boss Rush arrived with a Traitless Option that gives more rewards. Brulo and Getu became unobtainable."] },
    { waktu: "2025-10-30T23:46:00Z", besar: true, kode: ["BUGSPATCH"], rincian: {
        id: ["Unit baru: Karakuri dan Zero (Raid Secret), Hidoh, Ghost-san, dan Blur (Mythic), serta Mr. Champion dan Useless Goddess (Legendary)", "Stage baru: raid Tokyo Empire dan Legend Stage Mirror Dimension", "Shiny Transfer: fitur baru lewat NPC Alluka, bersama 9 skin baru"],
        en: ["New units: Karakuri and Zero (Raid Secret), Hidoh, Ghost-san and Blur (Mythic), plus Mr. Champion and Useless Goddess (Legendary)", "New stages: the Tokyo Empire raid and the Mirror Dimension Legend Stage", "Shiny Transfer: a new feature at the Alluka NPC, along with 9 new skins"] },
      id: ["HALLOWEEN UPDATE PART 2", "Emperor Raid yang sulit dan tanpa Traits. Pumpkin Tokens ditukar ke Candy Tokens dengan rasio 2:1."],
      en: ["HALLOWEEN UPDATE PART 2", "A hard Emperor Raid with Traits disabled. Pumpkin Tokens were exchanged for Candy Tokens at a 2:1 rate."] },
    { waktu: "2025-10-20T15:20:00Z", besar: true, kode: ["TrickOrTreat", "Halloween", "WeeklyUpdates", "PumpkinHeist", "HalloweenShutdown"], rincian: {
        id: ["Unit baru: Dracula (Banner Crusader), Kurimi (Portal Secret), serta Bones, Ryoma, dan Ries (Mythic)", "Pumpkin Heist: mode event di lobby bertema Halloween"],
        en: ["New units: Dracula (Banner Crusader), Kurimi (Portal Secret), plus Bones, Ryoma and Ries (Mythic)", "Pumpkin Heist: the event mode, in a Halloween-themed lobby"] },
      id: ["UPDATE HALLOWEEN", "Main satu jam sehari memberi Pumpkins gratis. Monarch Event dirotasi dan Lao dihapus."],
      en: ["UPDATE HALLOWEEN", "Playing for an hour a day gave free Pumpkins. The Monarch Event rotated and Lao left."] },
    { waktu: "2025-10-13T20:40:00Z", kode: ["Update1.5", "Update1.5Delay", "SpiritInvasion", "250KLikes", "BattlepassItemsFix"], besar: true, rincian: {
        id: ["Unit baru: Reijin (Banner Secret), Pyscho, Golden Spirit, dan Claw dari banner, serta Edwao dan Alfonz dari battlepass Stone Hunt"],
        en: ["New units: Reijin (Banner Secret), Pyscho, Golden Spirit and Claw from the banner, plus Edwao and Alfonz from the Stone Hunt battlepass"] },
      id: ["UPDATE 1.5: Spirit Invasion", "Membawa mode Spirit Invasion dan battlepass baru."],
      en: ["UPDATE 1.5: Spirit Invasion", "Brought the Spirit Invasion mode and a new battlepass."] },
    { waktu: "2025-10-07T17:51:00Z", kode: ["TournamentsAreHere!"],
      id: ["Tournaments Update", "Turnamen Trait dan Traitless, 3 unit baru, serta Elements di Infinity Castle. Mulai saat ini kode hanya bisa ditukar anggota grup 32x."],
      en: ["Tournaments Update", "Trait and Traitless tournaments, 3 new units, and Elements in Infinity Castle. From this point, players must join the 32x group to claim codes."] },
    { waktu: "2025-09-30T00:13:00Z", kode: ["Update1", "Update1Delay", "LastBreath", "Destruction", "Echolocation", "Nightmare"], besar: true, rincian: {
        id: ["Unit baru antara lain Akuzo vs Renkuro, Tengin, Akuzo, Enmo, Daume, dan Giu. Tanjuru naik dari Legendary ke Mythic lewat evolusi", "Stage baru: satu story, satu Legend Stage, dan portal biasa serta Secret"],
        en: ["New units include Akuzo vs Renkuro, Tengin, Akuzo, Enmo, Daume and Giu. Tanjuru goes from Legendary to Mythic by evolving", "New stages: a story, a Legend Stage, and both a regular and a Secret portal"] },
      id: ["UPDATE 1: DEMON INVASION", "Update besar pertama, dengan 12 unit baru dan rarity Crusader."],
      en: ["UPDATE 1: DEMON INVASION", "The first big update, with 12 new units and the Crusader rarity."] },
    { waktu: "2025-09-14T21:23:00Z", besar: true, kode: ["UPDATE0.5", "THANKSFOR100KLIKES", "CIDISBACK"], rincian: {
        id: ["Unit baru: Nagumo (Raid Secret), serta Sakamoto, Shaotang, dan Heisuke dari banner", "Raid: sistem baru yang dimulai dengan map Amusement Park"],
        en: ["New units: Nagumo (Raid Secret), plus Sakamoto, Shaotang and Heisuke from the banner", "Raids: a new system that started with the Amusement Park map"] },
      id: ["UPDATE 0.5: Sakamoto Days", "Sakamoto Days Raids dan 4 unit baru. Cid kembali ke banner selama 2 hari mulai 19 September."],
      en: ["UPDATE 0.5: Sakamoto Days", "Sakamoto Days Raids and 4 new units. Cid returned to the banner for 2 days from 19 September."] },
    { waktu: "2025-09-07T17:56:00Z", kode: ["EARLYACCESS", "SORRYFORDELAY", "MONARCHEVENT", "RELEASE", "RELEASEDELAY", "THESYSTEM"], besar: true,
      id: ["Rilis", "Early Access dibuka 6 September, dan rilis umumnya mundur sehari dari jadwal."],
      en: ["Release", "Early Access opened on 6 September, and the public release came a day later than planned."] },
  ],
  lain: [
    {
      soal: "kode",
      id: ["Kode sebelum Oktober 2026 sudah mati", "Saat game ditutup 7 Oktober 2026, developer menyatakan semua kode aktif ikut berakhir. Karena itu kode yang lebih lama kami pindahkan ke arsip, walaupun masih tercatat aktif di tempat lain."],
      en: ["Codes from before October 2026 are dead", "When the game closed on 7 October 2026, the developer said all active codes would expire with it. That is why older codes are in our archive, even where they are still listed as active elsewhere."],
    },
    {
      soal: "kode",
      id: ["Daftar kode di dalam game", "Saat Update 10.0.0 rilis, developer menulis bahwa semua kode juga ada di Wiki > Scroll Down > Codes, jadi tinggal klik \"Redeem\" tanpa mengetik. Letaknya bisa berubah di update berikutnya."],
      en: ["The code list in the game", "When Update 10.0.0 launched, the developer wrote that all codes are also under Wiki > Scroll Down > Codes, where you just click \"Redeem\" without typing. The location may change in a later update."],
    },
    {
      id: ["Mengumpulkan Snowflakes lebih cepat", "Tips dari developer, 18 Desember 2026: selesaikan 60 wave Snowfall Siege untuk +50% Snowflakes, pakai unit Update 12.0 dan skin Natal (sampai +100%), kalahkan Avalanche dan Snowball Bosses, dan pasang Snowball dari Sigils (sampai +25%). Unit Full AoE membuatnya jauh lebih mudah. Lewati sebagian Currency cards kalau timmu belum kuat."],
      en: ["Farming Snowflakes faster", "Tips from the developer, 18 December 2026: clear all 60 waves of Snowfall Siege for +50% Snowflakes, use the Update 12.0 units and Christmas skins (up to +100%), kill the Avalanche and Snowball Bosses, and equip a Snowball from Sigils (up to +25%). Full AoE units make it much easier. Skip some Currency cards if your team is not strong yet."],
    },
    {
      soal: "update",
      id: ["Update sekarang dua minggu sekali", "Pada 4 Desember 2026 developer mengumumkan jadwal update berubah dari mingguan menjadi dua mingguan setelah CHRISTMAS P1. Kode baru biasanya ikut jadwal itu."],
      en: ["Updates are now every two weeks", "On 4 December 2026 the developer announced that updates would move from weekly to bi-weekly after CHRISTMAS P1. New codes usually follow that schedule."],
    },
    {
      id: ["Event mingguan yang selalu berulang", "Senin dan Selasa ada Summon Time dengan peluang Mythic lebih baik. Rabu dan Kamis ada Shining Days dengan peluang unit shiny lebih baik. Jumat sampai Minggu ada Weekend Frenzy: hadiah Challenge dan Battlepass EXP dua kali lipat, +50% Event currencies, dan peluang Crusader Token naik 50%."],
      en: ["Weekly events that always come back", "Monday and Tuesday bring Summon Time with better Mythic luck. Wednesday and Thursday bring Shining Days with a better chance at shiny units. Friday to Sunday is Weekend Frenzy: double Challenge rewards and Battlepass EXP, +50% Event currencies and a 50% higher chance of a Crusader Token."],
    },
    {
      id: ["Memindahkan trait, stat, dan shiny", "Semuanya lewat Wish Girl di dekat Enhancements Area. Trait Transfer berharga 50,000 Gold dan hanya berlaku ke salinan unit yang sama atau evolusinya. Kalau unitmu tidak muncul di daftar, itu memang aturannya, bukan bug. Shiny hanya mengubah tampilan, tidak menambah damage."],
      en: ["Moving traits, stats and shinies", "All of it happens at the Wish Girl near the Enhancements Area. Trait Transfer costs 50,000 Gold and only works between copies of the same unit or its evolutions. If your unit is missing from the list, that is how it works, not a bug. Shiny only changes the look, it does not add damage."],
    },
    {
      id: ["Crusader Token", "Setiap musuh punya peluang 1 banding 5,000,000 muncul berwarna emas dan membawa Crusader Token. Isinya 5,000 Trait Remnants dan 250,000 Gems, dan tiap pemain hanya bisa mendapatkannya sekali. Tidak ada pity. Token ini tidak muncul di Trial Eskanoor, dan sejak 18 Desember 2026 juga tidak di Sigils."],
      en: ["Crusader Token", "Every enemy has a 1 in 5,000,000 chance to spawn gold and carry a Crusader Token. It is worth 5,000 Trait Remnants and 250,000 Gems, and each player can only get it once. There is no pity. It does not appear in Eskanoor's Trial, and since 18 December 2026 not in Sigils either."],
    },
    {
      id: ["Skill Points dari Purgatory", "Purgatory adalah act Hard di tiap story world yang sudah kamu tamatkan. Modal awalnya 4,350 yen sejak 19 Desember 2026, sebelumnya cuma 600. Selesaikan dengan 3 modifier untuk 1 Skill Point, dan dengan kelima modifier untuk 1 lagi: Onslaught (wave tanpa jeda), 2x HP, 0.5x Yen, Unbreakable (base hanya 1 nyawa), dan Crusader (satu musuh lolos berarti kalah). Salah memilih pohon? Reset-nya 25,000 Gold."],
      en: ["Skill Points from Purgatory", "Purgatory is a Hard act in every story world you have already cleared. You start with 4,350 yen since 19 December 2026, up from 600. Clear it with 3 modifiers for 1 Skill Point, and with all five for 1 more: Onslaught (waves without a break), 2x HP, 0.5x Yen, Unbreakable (your base has 1 life) and Crusader (a single leak loses). Picked the wrong tree? A reset costs 25,000 Gold."],
    },
    {
      id: ["Limit Break: perk yang dipilih", "Unit level 100 bisa di-Limit Break dengan mengorbankan 10 unit Mythic, Secret, atau Exclusive yang belum dievolusi, atau 5 yang sudah. Tim bantuan mereka menyarankan Limitless atau Boss Slayer untuk unit DPS, dan SPA atau Range untuk unit support. Limit Break hilang kalau unitnya di-trade."],
      en: ["Limit Break: which perk to pick", "A level 100 unit can be Limit Broken by feeding it 10 unevolved Mythic, Secret or Exclusive units, or 5 evolved ones. Their support team suggests Limitless or Boss Slayer for DPS units, and SPA or Range for support units. The Limit Break is lost when the unit is traded."],
    },
    {
      id: ["Blank Tokens untuk unit lama", "Blank Tokens ditukar dengan unit lama yang dirotasi tiap update, 30 token per unit, di Navi dekat bagian guild di lobby. Sejak Update 12.0 pilihannya Igrith (Blood Commander) dan Sin (Seven Seas). Sumber tercepatnya Weekly Tower, ditambah Bounty Board. Unitnya sudah berevolusi, tapi tidak bisa di-trade."],
      en: ["Blank Tokens for returning units", "Blank Tokens buy older units that rotate every update, 30 tokens each, from Navi near the guild area of the lobby. Since Update 12.0 the choices are Igrith (Blood Commander) and Sin (Seven Seas). The fastest source is the Weekly Tower, plus the Bounty Board. The units come evolved but cannot be traded."],
    },
    {
      id: ["Unit yang akan hilang", "Menjelang update, developer biasanya mengumumkan unit yang tidak bisa didapat lagi dan bundle yang dirotasi, satu atau dua hari sebelumnya. Hikari, Berserk, Falcon, Undead Knight, dan Flame hilang dengan cara itu. Kalau mengincar unit event, jangan tunggu sampai update berikutnya."],
      en: ["Units that are about to leave", "Right before an update, the developer usually announces which units become unobtainable and which bundles rotate, one or two days ahead. Hikari, Berserk, Falcon, Undead Knight and Flame all left that way. If you want an event unit, do not wait for the next update."],
    },
    {
      id: ["Kalau grafiknya aneh atau berat", "Buka Optimisations di pengaturan. Di perangkat yang lambat, sebagian opsinya menyala otomatis, dan waktu Update 10.0.0 salah satunya sempat membuat model unit menjadi putih."],
      en: ["If the graphics look wrong or the game is slow", "Open Optimisations in the settings. On weaker devices some options switch on by themselves, and during Update 10.0.0 one of them turned unit models white for a while."],
    },
    {
      id: ["Supaya akun dan unitmu aman", "Pasang Trade PIN di Settings > Account > Privacy, dan cek kedua sisi trade sebelum menekan konfirmasi. Aturan resminya melarang trading dengan uang asli atau item dari game lain. Waspadai tautan private server dari orang asing dan bot yang menyamar sebagai Bloxlink. Jangan pernah membagikan password, kode login, atau memindai kode QR."],
      en: ["Keeping your account and units safe", "Set a Trade PIN in Settings > Account > Privacy, and check both sides of a trade before you confirm. The official rules forbid trading for real money or items from other games. Watch out for private server links from strangers and bots posing as Bloxlink. Never share your password or login codes, and never scan a QR code."],
    },
    {
      soal: "kode",
      id: ["Kode 450K likes dan 1.5M favorites", "Deskripsi game menjanjikan kode baru di 450K Likes dan 1.5M Favorites. Pada 18 Desember 2026 angkanya sudah 465 ribu likes dan 1,76 juta favorit, jadi dua target itu sudah lewat. Pengumuman yang kami pantau belum menyebut kode mana yang diberikan untuk target tersebut."],
      en: ["The 450K likes and 1.5M favorites codes", "The game description promises new codes at 450K Likes and 1.5M Favorites. On 18 December 2026 the game had 465 thousand likes and 1.76 million favorites, so both targets have passed. The announcements we follow have not said which codes were given for them."],
    },
  ],
  // Screenshot dari dalam game (cara menukar). Kosong = bagiannya tak tampil.
  gambar: [],
};
