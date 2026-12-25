// Catatan KodeGG untuk Anime Pixel Legends. Bahan: channel #announcements, #update-log, #codes, dan
// #tier-list Discord resminya (screenshot 18 Des 2026, lalu teks lengkapnya disalin pemilik situs
// 19 Des 2026), deskripsi resmi & API Roblox. Nama unit, item, mode, dan angka verbatim; kalau sebuah
// angka berubah di update berikutnya, yang dipakai yang TERBARU. Gambar tier list milik developer:
// ditulis ulang sebagai teks, tak diunggah. Tiga gambar cara menukar dan tabel hadiah gratis: screenshot
// pemilik situs dari dalam game, 23 Des 2026 (dipotong supaya nama pemain di chat tak ikut). Ditambah #announcements, #codes, dan
// #update-log 25 Des 2026, serta event Roblox "GUILD REWORK!".
export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: { id: "Tier List, Summon & Drop Rate", en: "Tier List, Summons & Drop Rates" },
    update: {
      id: "Update Anime Pixel Legends dari rilis sampai sekarang: banner, raid, world, Auction House, dan kodenya. Diringkas dari Discord resminya.",
      en: "Anime Pixel Legends updates from launch until now: banners, raids, worlds, the Auction House and codes. Summarised from the official Discord.",
    },
    panduan: {
      id: "Tier list resmi, harga summon, pity, drop rate raid, dan aturan lelang Anime Pixel Legends.",
      en: "The official tier list, summon prices, pity, raid drop rates and auction rules for Anime Pixel Legends.",
    },
  },
  diperbarui: "2026-12-25T16:38:00Z",
  ringkas: {
    id: "Anime Pixel Legends adalah RPG turn-based di Roblox: kumpulkan hero piksel bergaya anime, susun tim, lalu mainkan story, raid, dan wave tanpa akhir. Gamenya dirilis 15 November 2026, dan sebulan kemudian sudah dimainkan lebih dari 1 juta orang sekaligus. Timnya semula hanya dua orang. Pada 10 Desember developer mengumumkan tim yang lebih besar karena gamenya tumbuh terlalu cepat.",
    en: "Anime Pixel Legends is a turn-based RPG on Roblox: collect anime-inspired pixel heroes, build a team, then play story, raids, and endless waves. It launched on 15 November 2026, and a month later more than 1 million people were playing at once. The team started as just two people. On 10 December the developer announced a bigger one, because the game grew too fast for them to keep up.",
  },
  mendatang: [
    {
      sampai: "2026-12-27T16:00:00Z",
      id: ["Raid Owl Empress dan Guild rework, 26 Desember 23.00 WIB", "Keduanya diumumkan developer pada 25 Desember, bersama beberapa perbaikan kenyamanan. Jamnya dari event Guild rework di Roblox."],
      en: ["Owl Empress raid and Guild rework, 26 December 16:00 UTC", "Both were announced by the developer on 25 December, along with some quality of life improvements. The time comes from the Guild rework event on Roblox."],
    },
    {
      sampai: "2027-01-02T23:59:00Z",
      id: ["Event Pixelmas sampai 2 Januari", "Kerjakan quest harian untuk mengumpulkan Frost Shards, lalu tukar di Pixelmas Event Shop atau pakai untuk membuka Frost Crystals."],
      en: ["The Pixelmas event runs until 2 January", "Complete daily quests to earn Frost Shards, then spend them in the Pixelmas Event Shop or use them to open Frost Crystals."],
    },
    {
      sampai: "2026-12-30T00:00:00Z",
      id: ["Banner THE QUEEN'S HOUNDS cuma 15 hari", "Dibuka 15 Desember, dengan Secret Contract Queen serta Mythic Sawtooth Hound dan Crimson Hound."],
      en: ["THE QUEEN'S HOUNDS banner lasts 15 days", "It opened on 15 December with the Secret Contract Queen and the Mythics Sawtooth Hound and Crimson Hound."],
    },
  ],
  ejaan: [
    { kode: "MERRYCHRISTMAS", id: "MERRY dan CHRISTMAS disambung tanpa spasi", en: "MERRY and CHRISTMAS joined together, no space" },
    { kode: "PIXELMAS", id: "PIXEL dan MAS disambung, huruf besar semua", en: "PIXEL and MAS joined together, all capitals" },
    { kode: "CONTRACTQUEEN", id: "CONTRACT dan QUEEN disambung tanpa spasi", en: "CONTRACT and QUEEN joined together, no space" },
  ],
  ditolak: {
    id: "Cek levelmu dulu: MERRYCHRISTMAS, PIXELMAS, dan CONTRACTQUEEN butuh level 25, dan sejak 7 Desember kode lain juga bisa punya syarat level. Semua kode yang keluar sebelum 6 Desember 2026 sudah dinyatakan mati oleh developer, termasuk RELEASE, THANK YOU, dan PIXELLEGENDS yang waktu peluncuran disebut tanpa batas waktu.",
    en: "Check your level first: MERRYCHRISTMAS, PIXELMAS and CONTRACTQUEEN need level 25, and since 7 December other codes can have a level requirement too. The developer has declared every code released before 6 December 2026 expired, including RELEASE, THANK YOU, and PIXELLEGENDS, which were announced with no expiry at launch.",
  },
  tier: {
    judul: { id: "Tier list resmi dari developer", en: "Official tier list from the developer" },
    ket: {
      id: "Dibagikan di Discord resminya. Daftar unit dan item bertanggal 2 Desember 2026, jadi belum memuat unit yang keluar sesudahnya, seperti Contract Queen. Di sini hanya tier S dan A.",
      en: "Shared on the official Discord. The unit and item lists date from 2 December 2026, so they don't include units released after that, such as Contract Queen. Only tiers S and A are shown here.",
    },
    daftar: [
      { nama: { id: "Unit DPS", en: "DPS units" }, S: "Soul King, Number One Hero, Final Moon Fang", A: "Crimson Lioness, Spirit Saint" },
      { nama: { id: "Unit Tank", en: "Tank units" }, S: "Thousand Blades Knight, Guardian Overseer", A: "Wrath Shield Hero" },
      { nama: { id: "Unit Support", en: "Support units" }, S: "Chief of the Kingdom of Science", A: "Wing of Darkness, Requiem Gangstar, Goddess of Light, Dragon's Curse, Rejection Princess" },
      { nama: { id: "Team-up", en: "Team-ups" }, S: "Promise of the Wizard King (+35% ATK, +20% CRIT, +30% SP DMG), The Inherited Mask (+35% ATK, +30% CRIT DMG, +25% SP DMG)", A: "Brothers of the Flame, Band of the Hawk, Supreme Being and Overseer" },
      { nama: { id: "Pet", en: "Pets" }, S: "Wish Dragon, Ten-Tails", A: "Cursed Queen" },
      { nama: { id: "Item DPS", en: "DPS items" }, S: "Hellfire Fang, Mad Clown Scythe, Fused Devil Scythe, Judgment Flail, Gun Devil's Maw, Blazing Bat, Beast's End Scythe, Thousand-Hand Fan, Three-Section Staff, Lance of the First", A: "Staff of Seven Jewels, Slime Lord's Katana, Skeleton Knight Gauntlet, Event Horizon, Devilbreaker" },
      { nama: { id: "Item Tank", en: "Tank items" }, S: "Undying Rose Bulwark, Abyssal Carapace", A: "Dragon Emperor Robe" },
      { nama: { id: "Item Support", en: "Support items" }, S: "Crown of the Black Eclipse, Eclipse Scepter", A: "Gun Devil Heart, Crown of the Void, High Shaman Crown" },
    ],
  },
  angka: [
    {
      judul: { id: "Hadiah gratis tanpa kode", en: "Free rewards without a code" },
      ket: { id: "Semuanya ada di menu REWARDS, tab DAILY. Dicatat dari layar gamenya, 23 Desember 2026.", en: "All of it is in the REWARDS menu, on the DAILY tab. Taken from the game screen on 23 December 2026." },
      baris: [
        { nama: { id: "Login harian", en: "Daily login" }, id: "Hari 1: 500 Gems. Hari 2: 1 Pet Egg. Hari 3: 2.000 Gems. Hari 4: 5 Pet Eggs. Hari 5: 1 Beast Egg.", en: "Day 1: 500 Gems. Day 2: 1 Pet Egg. Day 3: 2,000 Gems. Day 4: 5 Pet Eggs. Day 5: 1 Beast Egg." },
        { nama: { id: "Kalau bolong sehari", en: "If you miss a day" }, id: "Hitungannya mulai lagi dari hari 1. Hari berganti pukul 07.00 WIB.", en: "The streak starts over from day 1. The day changes at 00:00 UTC." },
        { nama: { id: "Gabung grup", en: "Joining the group" }, id: "Gabung grup Roblox FAIRSGAMES dari halaman gamenya, lalu tekan CLAIM untuk 900 Super Gems.", en: "Join the FAIRSGAMES group on Roblox from the game's page, then press CLAIM for 900 Super Gems." },
      ],
    },
    {
      judul: { id: "Harga summon dan pity", en: "Summon prices and pity" },
      ket: { id: "Angka terbaru yang disebut developer. Gold dan Diamond Summon turun harga pada 4 Desember.", en: "The latest numbers given by the developer. Gold and Diamond Summons got cheaper on 4 December." },
      baris: [
        { nama: "Summon", id: "x1 = 100 gems, x10 = 1.000 gems, x50 = 5.000 gems.", en: "x1 = 100 gems, x10 = 1,000 gems, x50 = 5,000 gems." },
        { nama: "Gold Summon", id: "1.500 gems, dihitung 15 pity.", en: "1,500 gems, counts as 15 pity." },
        { nama: "Diamond Summon", id: "7.500 gems, dihitung 75 pity.", en: "7,500 gems, counts as 75 pity." },
        { nama: "Mythic pity", id: "Dipakai bersama di semua banner. Mythic apa pun meresetnya, jadi jangan sisakan pity untuk banner tertentu.", en: "Shared across every banner. Any Mythic resets it, so you can't save pity for one banner." },
        { nama: "Standard Banner", id: "Mythic unggulannya ganti tiap 20 menit dan tidak pernah sama dua kali berturut-turut. Next Up menunjukkan Mythic berikutnya.", en: "The featured Mythic changes every 20 minutes and never repeats twice in a row. Next Up shows which Mythic comes next." },
        { nama: "Mythic Tokens", id: "Mythic dobel setelah +5 memberi token. 10 token bisa dijadikan Mythic pilihan di Blacksmith.", en: "Duplicate Mythics after +5 give tokens. 10 tokens craft any Mythic at the Blacksmith." },
        { nama: "Crest", id: "Secret crest terjamin di 10.000 roll.", en: "A Secret crest is guaranteed at 10,000 rolls." },
      ],
    },
    {
      judul: { id: "Drop rate raid, pet, dan gear", en: "Raid, pet and gear drop rates" },
      ket: { id: "Peluang yang ditulis developer di update log. Peluang tiap banner bisa dilihat lewat tombol SHOW ODDS di dalam game.", en: "Chances published by the developer in the update log. For banners, use the SHOW ODDS button in the game." },
      baris: [
        { nama: "Raid: Secret", id: "0,01% di Normal, 0,02% di Nightmare, 0,03% di Abyss.", en: "0.01% on Normal, 0.02% on Nightmare, 0.03% on Abyss." },
        { nama: "Raid: Mythic & Limited", id: "0,1% di Normal, 0,2% di Nightmare, 0,3% di Abyss.", en: "0.1% on Normal, 0.2% on Nightmare, 0.3% on Abyss." },
        { nama: "Wish Dragon", id: "Pet DIVINE pertama, 0,001% dari Pet Eggs.", en: "The first DIVINE pet, 0.001% from Pet Eggs." },
        { nama: "Cursed Queen", id: "0,01% sejak UPDATE 3.", en: "0.01% since UPDATE 3." },
        { nama: "Ten-Tails", id: "0,5% dari Beast Egg.", en: "0.5% from a Beast Egg." },
        { nama: "Tier X gear", id: "0,001%.", en: "0.001%." },
      ],
    },
    {
      judul: { id: "Event Pixelmas dan hadiahnya", en: "The Pixelmas event and its rewards" },
      ket: { id: "Dari 19 Desember sampai 2 Januari, dengan tambahan pada 25 Desember. Kebanyakan berputar di sekitar Frost Shards.", en: "From 19 December to 2 January, with additions on 25 December. Most of it revolves around Frost Shards." },
      baris: [
        { nama: "Krampus Raid", id: "Raid terbatas dengan tingkat Normal, Nightmare, dan Blizzard. Memberi Ore, XP Scrolls, dan Frost Shards, dengan peluang Secret Weapon Glacier Leash.", en: "A limited raid on Normal, Nightmare and Blizzard. It gives Ore, XP Scrolls and Frost Shards, with a chance at the Secret Weapon Glacier Leash." },
        { nama: "Krampus", id: "Fighter Mythic Support terbatas sejak 25 Desember, bisa didapat dari ketiga tingkat Krampus Raid. Ability-nya, Puppet Strings, mengendalikan musuh, termasuk boss.", en: "A limited Mythic Support fighter since 25 December, obtainable from all three Krampus Raid difficulties. His Puppet Strings ability controls enemies, including bosses." },
        { nama: "12 Days of Free Presents", id: "Hadiah gratis, ditambah pada 25 Desember bersama Welcome Back rewards.", en: "Free presents, added on 25 December along with Welcome Back rewards." },
        { nama: "Christmas Bingo", id: "Tantangan dan hadiah harian.", en: "Daily challenges and rewards." },
        { nama: "Santa's Sleigh", id: "Hadiah untuk satu server.", en: "Server-wide rewards." },
        { nama: "Pixelmas Event Shop", id: "Tukar Frost Shards dengan skin Divine Yule King, skin pet Santa Saw Pup, Mythic Tokens, dan lainnya.", en: "Spend Frost Shards on the Divine Yule King skin, the Santa Saw Pup pet skin, Mythic Tokens and more." },
        { nama: "Frost Crystals", id: "Dibuka dengan Frost Shards. Salah satu isinya Winter Egg.", en: "Opened with Frost Shards. One of the possible rewards is the Winter Egg." },
        { nama: "Winter Egg", id: "Berisi 8 pet musim dingin, termasuk Secret Aurora Wolf. Isinya dijamin Mythic atau lebih tinggi.", en: "Holds 8 winter pets, including the Secret Aurora Wolf. Every hatch is guaranteed Mythic or higher." },
        { nama: "Pixelmas Pet Charms Capsule", id: "Berisi 12 Pet Charm bertema Natal.", en: "Holds 12 Christmas-themed pet charms." },
      ],
    },
    {
      judul: { id: "PvP Ranked Arena", en: "PvP Ranked Arena" },
      ket: { id: "Arena kembali pada 19 Desember sebagai mode berperingkat.", en: "The arena returned on 19 December as a ranked mode." },
      baris: [
        { nama: { id: "Syarat", en: "Requirement" }, id: "Terbuka di level 25. Kamu melawan tim milik pemain lain.", en: "Unlocks at level 25. You battle other players' teams." },
        { nama: { id: "Season", en: "Seasons" }, id: "Berlangsung 28 hari, dari peringkat Rookie sampai Master.", en: "Last 28 days, from Rookie up to Master." },
        { nama: { id: "Hadiah", en: "Rewards" }, id: "Arena Tokens untuk Arena Shop, hadiah tiap naik peringkat, peti season, dan title.", en: "Arena Tokens for the Arena Shop, rank milestone rewards, seasonal chests and titles." },
      ],
    },
    {
      judul: { id: "Boss dan jadwalnya", en: "Bosses and their timers" },
      ket: { id: "Jumlah dan waktu dari update log resmi.", en: "Counts and timers from the official update log." },
      baris: [
        { nama: "World Boss", id: "Muncul tiap 6 jam dan bertahan 1 jam. Satu boss dengan 1 BILLION HP untuk semua server. Isi loot bag tergantung damage-mu, dengan tambahan untuk 10 besar.", en: "Shows up every 6 hours and stays for 1 hour. One boss with 1 BILLION HP for every server. Loot bags depend on your damage, with extra for the top 10." },
        { nama: "Twin Devils", id: "Dua boss sekaligus. Kalau salah satunya di bawah 30% HP, keduanya menyatu. Semua drop-nya LIMITED.", en: "Two bosses at once. When one drops below 30% HP they fuse. All their drops are LIMITED." },
        { nama: "Elemental Rush", id: "5 boss, masing-masing 3 kemenangan per hari. Elemental Keys membuka boss mana pun kapan saja dan bisa di-trade.", en: "5 bosses, 3 wins a day each. Elemental Keys let you fight any of them anytime and can be traded." },
        { nama: "Guild Boss", id: "Bertingkat NORMAL, HARD, dan NIGHTMARE, sampai 3 Guild Loot Bag per hari. Semua anggota dapat loot, juga yang tidak ikut menyerang.", en: "Comes in NORMAL, HARD and NIGHTMARE, with up to 3 Guild Loot Bags a day. Every member gets loot, even without attacking." },
        { nama: "Boss Rush", id: "AUTO CONTINUE lanjut sendiri setelah 15 detik kalau tidak ada yang menjawab.", en: "AUTO CONTINUE moves on by itself after 15 seconds if nobody answers." },
      ],
    },
    {
      judul: { id: "Menguatkan gear", en: "Making gear stronger" },
      ket: { id: "Aturan sejak UPDATE 3.2, 2 Desember.", en: "The rules since UPDATE 3.2 on 2 December." },
      baris: [
        { nama: "Limit Break", id: "Gear +5 bisa naik sampai +10 memakai salinan item yang sama: 1 untuk +6, sampai 5 untuk +10.", en: "Takes +5 gear up to +10 using copies of the same item: 1 for +6, up to 5 for +10." },
        { nama: "Overcap", id: "Stat yang melewati batas tetap berguna: tiap kelebihan 10% memberi +1% ATK atau HP, paling banyak +10%.", en: "Stats past their cap still count: every 10% over gives +1% ATK or HP, up to +10%." },
        { nama: { id: "Item kembar", en: "Duplicate items" }, id: "Satu fighter tidak bisa memakai dua item yang sama.", en: "A fighter can't equip two of the same item." },
        { nama: "Auto Reforge", id: "Bisa menargetkan tier item itu sendiri untuk persentase yang lebih tinggi, dan menunjukkan pity-nya selama berjalan.", en: "Can target the piece's own tier for a higher %, and shows your pity while it runs." },
        { nama: "LOCK", id: "Gear dan pet yang dikunci tidak bisa dijual, di-salvage, dipakai Limit Break, di-fuse, dilelang, atau di-trade.", en: "Locked gear and pets can't be sold, salvaged, used in a Limit Break, fused, auctioned or traded." },
      ],
    },
    {
      judul: { id: "Trading dan Auction House", en: "Trading and the Auction House" },
      ket: { id: "Auction House dirombak total pada 19 Desember. Lelang dengan hitungan waktu diganti penawaran jual dan beli.", en: "The Auction House was fully reworked on 19 December. Timed auctions gave way to buy and sell offers." },
      baris: [
        { nama: "Trading", id: "Mulai level 25.", en: "From level 25." },
        { nama: { id: "Cara kerja", en: "How it works" }, id: "Pasang penawaran jual atau beli. Penawaranmu terus diproses walaupun kamu sedang offline.", en: "Place buy or sell offers. They keep filling even while you're offline." },
        { nama: { id: "Jumlah penawaran", en: "Offer slots" }, id: "3 untuk pemain biasa, 8 untuk VIP.", en: "3 for regular players, 8 for VIP players." },
        { nama: { id: "Harga", en: "Prices" }, id: "Ada harga panduan untuk tiap barang, dan batas pembelian yang berbeda menurut barangnya.", en: "Guide prices are shown, and purchase limits differ per item." },
        { nama: "Filter", id: "Gear dan pet bisa disaring menurut atributnya.", en: "Gear and pets can be filtered by attribute." },
      ],
    },
    {
      judul: { id: "Pet, makanan, dan guild", en: "Pets, food and guilds" },
      ket: { id: "Bonus tambahan di luar hero dan gear.", en: "Bonuses beyond your heroes and gear." },
      baris: [
        { nama: "Pet Skins", id: "Menambah HP dan ATK pet: Rare 2%, Epic 4%, Legendary 6%, Mythic 8%. Dibuka dengan Pet Capsule Tokens.", en: "Boost your pet's HP and ATK: Rare 2%, Epic 4%, Legendary 6%, Mythic 8%. Opened with Pet Capsule Tokens." },
        { nama: "Food", id: "10 makanan dari 30 bahan, menguatkan seluruh tim. Makanan yang sama bisa ditumpuk: tiap satu menambah 1 jam, paling lama 5 jam.", en: "10 foods from 30 ingredients that buff your whole team. The same food stacks: each one adds 1 hour, up to 5 hours." },
        { nama: "Guild", id: "Sampai 60 anggota, rank D sampai X. Daily check-in memberi 10 Guild Tokens.", en: "Up to 60 members, ranked D to X. A daily check-in gives 10 Guild Tokens." },
        { nama: "Friend Boost", id: "Sampai +20% gems.", en: "Up to +20% gems." },
      ],
    },
  ],
  sumberUpdate: {
    url: "https://discord.gg/animepixelegend",
    id: ["Dirangkum dari channel update-log dan announcements di", "Discord resmi Anime Pixel Legends"],
    en: ["Summarised from the update-log and announcements channels on the", "official Anime Pixel Legends Discord"],
  },
  update: [
    { waktu: "2026-12-25T14:23:26Z", kode: ["MERRYCHRISTMAS"], besar: true,
      rincian: {
        id: ["Masks and Reapers: 12 fighter terbatas baru", "Divine dan Secret: Masked Sovereign (Divine) dan Stitched Scythemaster (Secret)", "Mythic: Twilight Wing dan Mask Maker, dengan Team-Up Mask and Maker", "Krampus: fighter Mythic Support terbatas dari ketiga tingkat Krampus Raid", "Pixelmas: 12 Days of Free Presents, Christmas Bingo, Santa's Sleigh, dan Welcome Back rewards", "Title: Pixelmas 2026"],
        en: ["Masks and Reapers: 12 new limited fighters", "Divine and Secret: Masked Sovereign (Divine) and Stitched Scythemaster (Secret)", "Mythics: Twilight Wing and Mask Maker, with the Team-Up Mask and Maker", "Krampus: a limited Mythic Support fighter from all three Krampus Raid difficulties", "Pixelmas: 12 Days of Free Presents, Christmas Bingo, Santa's Sleigh and Welcome Back rewards", "Title: Pixelmas 2026"],
      },
      id: ["Masks and Reapers dan Krampus", "Update Hari Natal: 12 fighter terbatas baru, Krampus sebagai fighter, dan lebih banyak hadiah Pixelmas."],
      en: ["Masks and Reapers, and Krampus", "The Christmas Day update: 12 new limited fighters, Krampus as a fighter, and more Pixelmas rewards."] },
    { waktu: "2026-12-19T16:00:00Z", kode: ["PIXELMAS"], besar: true,
      rincian: {
        id: ["Krampus Raid: tingkat Normal, Nightmare, dan Blizzard, dengan Secret Weapon Glacier Leash", "Pixelmas: quest harian dan toko event sampai 2 Januari", "Frost Crystals: salah satu isinya Winter Egg, yang berisi 8 pet", "PvP Ranked Arena: terbuka di level 25, season 28 hari", "Auction House: penawaran jual dan beli yang tetap jalan saat kamu offline", "Skin: 5 skin Natal dalam Snowfall Skin Set"],
        en: ["Krampus Raid: Normal, Nightmare and Blizzard, with the Secret Weapon Glacier Leash", "Pixelmas: daily quests and an event shop until 2 January", "Frost Crystals: can hold a Winter Egg with one of 8 pets", "PvP Ranked Arena: unlocks at level 25, with 28-day seasons", "Auction House: buy and sell offers that keep filling while you're offline", "Skins: 5 Christmas skins in the Snowfall Skin Set"],
      },
      id: ["PIXELMAS UPDATE", "Event Natal pertama gamenya, bersama arena berperingkat dan Auction House yang baru."],
      en: ["PIXELMAS UPDATE", "The game's first Christmas event, along with a ranked arena and a new Auction House."] },
    { waktu: "2026-12-17T06:29:00Z", kode: [],
      id: ["Jadwal update Natal", "Auction House yang dirombak dijadwalkan tayang Sabtu, 19 Desember, bersama update Natal."],
      en: ["Christmas update scheduled", "The reworked Auction House is set to go live on Saturday, 19 December, together with the Christmas update."] },
    { waktu: "2026-12-15T23:50:00Z", kode: ["CONTRACTQUEEN"], besar: true,
      id: ["THE QUEEN'S HOUNDS", "Banner baru selama 15 hari dengan Secret Contract Queen, serta Mythic Sawtooth Hound dan Crimson Hound. Proses masuk dan masuk ulang ke game juga dibuat lebih lancar."],
      en: ["THE QUEEN'S HOUNDS", "A new 15-day banner with the Secret Contract Queen and the Mythics Sawtooth Hound and Crimson Hound. Loading and rejoining also became smoother."] },
    { waktu: "2026-12-14T17:55:00Z", kode: [],
      id: ["Auction House akan dirombak", "Menurut developer, Roblox tidak kuat menangani semua pemain yang memasang lelang bersamaan. Sistemnya dibuat ulang."],
      en: ["Auction House rework announced", "According to the developer, Roblox couldn't handle everyone posting auctions at once. The system is being rebuilt."] },
    { waktu: "2026-12-12T16:00:00Z", kode: [],
      rincian: {
        id: ["Guild: yang masih punya tempat didahulukan di daftar", "Quest Board: Auto-Pick Best Party", "Raid: recommended power disesuaikan, dan menyerah langsung mengakhiri raid", "Infinite Mode: wave tertinggi dan gem per jam saat idle ditampilkan", "HP: teks lebih besar dan mudah dibaca"],
        en: ["Guilds: those with free spots are listed first", "Quest Board: Auto-Pick Best Party", "Raids: recommended power was rebalanced, and giving up ends the raid right away", "Infinite Mode: shows your highest wave and hourly idle gems", "Mobile: larger, easier to read text"],
      },
      id: ["Big QOL Update", "Perbaikan tampilan dan kenyamanan di guild, raid, dan Infinite Mode."],
      en: ["Big QOL Update", "Interface and comfort improvements for guilds, raids and Infinite Mode."] },
    { waktu: "2026-12-09T23:22:00Z", kode: [],
      id: ["Tim developer diperbesar", "Gamenya dibuat dua orang. Karena pemainnya bertambah terlalu cepat, developer mengajak tim yang lebih besar."],
      en: ["A bigger development team", "Two people had been making the game. It grew too fast for them, so the developer brought a bigger team on board."] },
    { waktu: "2026-12-07T08:04:00Z", kode: [],
      rincian: {
        id: ["LOCK: gear dan pet bisa dikunci supaya tidak terjual", "DPS Meter: damage tim terlihat langsung saat bertarung", "Fighter Index: tab untuk tiap elemen", "Trading: syaratnya naik dari level 15 ke 25", "Kode: sebagian bisa punya syarat level"],
        en: ["LOCK: protect gear and pets from being sold", "DPS Meter: see your team's damage live during a fight", "Fighter Index: a tab for each element", "Trading: the requirement moved from level 15 to 25", "Codes: some may now have a level requirement"],
      },
      id: ["QoL UPDATE: Your Suggestions!", "Isinya permintaan pemain dari channel suggestions."],
      en: ["QoL UPDATE: Your Suggestions!", "Made from player requests in the suggestions channel."] },
    { waktu: "2026-12-06T08:35:00Z", kode: [], besar: true,
      rincian: {
        id: ["MANUAL MODE: ketuk AUTO, lalu ketuk kartu fighter untuk menembakkan ultimate-nya", "Secret Boss: bisa dilawan otomatis atau disembunyikan", "Auction House: satu lelang sekaligus, dengan pilihan 15 dan 30 menit", "Console: gamenya sekarang bisa dimainkan di console"],
        en: ["MANUAL MODE: tap AUTO, then tap a fighter's card to fire their ultimate", "Secret Boss: can be fought automatically or hidden", "Auction House: one auction at a time, with 15 and 30 minute options", "Console: the game is now playable on console"],
      },
      id: ["MANUAL MODE", "Kamu bisa mengendalikan ultimate dan item sendiri. Semua kode lama dinyatakan mati di hari yang sama."],
      en: ["MANUAL MODE", "You can control ultimates and items yourself. All older codes were declared expired the same day."] },
    { waktu: "2026-12-03T21:59:00Z", kode: [],
      id: ["Food dan summon", "Makanan bisa ditumpuk sampai 5 jam, dan harga Gold serta Diamond Summon turun. Bug Boss Rush yang memberi Beast Egg berlebih ditutup."],
      en: ["Food and summons", "Food stacks up to 5 hours, and Gold and Diamond Summons get cheaper. A Boss Rush exploit that gave extra Beast Eggs was closed."] },
    { waktu: "2026-12-02T02:42:00Z", kode: ["JUSTICEFORCRYUX!", "THANKYOUCCU!"], besar: true,
      rincian: {
        id: ["Limit Break: gear +5 bisa naik sampai +10", "Overcap: stat yang melewati batas memberi bonus kecil", "Auction House: hasil lelang masuk ke MAIL, dan item bisa di-INSPECT sebelum ditawar", "Trading: dibuka di level 15", "Kode: semua kode lama dihapus"],
        en: ["Limit Break: +5 gear can go up to +10", "Overcap: stats past their cap give a small bonus", "Auction House: results go to your MAIL, and you can INSPECT items before bidding", "Trading: opens at level 15", "Codes: all older codes are gone"],
      },
      id: ["UPDATE 3.2", "Gear bisa dinaikkan lebih jauh, dan Auction House dirapikan."],
      en: ["UPDATE 3.2", "Gear can be pushed further, and the Auction House was tidied up."] },
    { waktu: "2026-11-29T02:16:00Z", kode: [], besar: true,
      rincian: {
        id: ["Auction House: lelang gear, pet, dan item lintas server, mulai level 100", "Summon: GOLD dan DIAMOND dengan peluang lebih baik", "Guild: sampai 60 anggota, dan Guild Boss bertingkat NORMAL, HARD, dan NIGHTMARE", "Skin: bisa di-trade sebagai item", "Boss Rush: AUTO CONTINUE"],
        en: ["Auction House: cross-server auctions for gear, pets and items, from level 100", "Summons: GOLD and DIAMOND pulls with better odds", "Guilds: up to 60 members, and a Guild Boss in NORMAL, HARD and NIGHTMARE", "Skins: tradeable as items", "Boss Rush: AUTO CONTINUE"],
      },
      id: ["UPDATE 3.1", "Auction House dibuka untuk pertama kalinya."],
      en: ["UPDATE 3.1", "The Auction House opened for the first time."] },
    { waktu: "2026-11-27T05:50:00Z", kode: [], besar: true,
      rincian: {
        id: ["WORLD 2: Sky Dungeon, Cursed Station, Monster Village, dan Ant Nest, dengan ABYSS difficulty", "Raid: Twin Devils, dua boss yang menyatu di bawah 30% HP", "WORLD BOSS: satu boss untuk semua server, tiap 6 jam", "Pet: Wish Dragon, pet DIVINE pertama, dan Pet Skins", "KITCHEN: 30 bahan dan 10 makanan", "Guild: Quest Board, rank, dan Guild Shop", "Arena: dihapus untuk sementara"],
        en: ["WORLD 2: Sky Dungeon, Cursed Station, Monster Village and Ant Nest, with ABYSS difficulty", "Raid: Twin Devils, two bosses that fuse below 30% HP", "WORLD BOSS: one boss for every server, every 6 hours", "Pets: Wish Dragon, the first DIVINE pet, and Pet Skins", "KITCHEN: 30 ingredients and 10 foods", "Guilds: Quest Board, ranks and a Guild Shop", "Arena: removed for now"],
      },
      id: ["UPDATE 3", "Update terbesar sejak rilis. Server sempat ditutup lagi karena bug, lalu dibuka sekitar sejam kemudian."],
      en: ["UPDATE 3", "The biggest update since launch. Servers had to close again because of a bug and reopened about an hour later."] },
    { waktu: "2026-11-21T20:44:00Z", kode: ["THANKYOU1"],
      rincian: {
        id: ["Auto Summon: terus summon di satu banner sampai dihentikan atau gem habis", "PvP: versi uji coba tanpa hadiah dan ranking", "Standard Banner: Mythic unggulan ganti tiap 20 menit", "Secret Boss: peluang munculnya turun 50%"],
        en: ["Auto Summon: keeps summoning on one banner until you stop it or run out of gems", "PvP: a test version with no rewards or ranking", "Standard Banner: the featured Mythic changes every 20 minutes", "Secret Boss: spawn chance lowered by 50%"],
      },
      id: ["QoL Update", "Auto Summon dan PvP versi uji coba."],
      en: ["QoL Update", "Auto Summon and a test version of PvP."] },
    { waktu: "2026-11-19T21:12:00Z", kode: [],
      id: ["x50 SUMMON dan auto", "x50 SUMMON seharga 5.000 gems, AUTO REFORGE, AUTO CREST ROLL, dan TRY AGAIN setelah kalah. Loot Guild Boss dibagi ke semua anggota."],
      en: ["x50 SUMMON and auto tools", "x50 SUMMON for 5,000 gems, AUTO REFORGE, AUTO CREST ROLL, and TRY AGAIN after a loss. Guild Boss loot goes to every member."] },
    { waktu: "2026-11-19T04:46:00Z", kode: [],
      id: ["UPDATE 2.1", "Ada 17 team-up baru, tiga drop SECRET dari raid, dan biaya membuat Mythic turun dari 20 ke 10 token."],
      en: ["UPDATE 2.1", "17 new team-ups, three SECRET raid drops, and crafting a Mythic costs 10 tokens instead of 20."] },
    { waktu: "2026-11-18T22:28:00Z", kode: [], besar: true,
      rincian: {
        id: ["Fighter: 9 baru, dengan class support/buff", "Elemental Rush: 5 boss dengan drop gear", "Raid: boss baru Siege Golem", "Mythic Tokens: Mythic dobel bisa ditukar", "Tim: 5 slot untuk menyimpan susunan"],
        en: ["Fighters: 9 new ones, with a support/buff class", "Elemental Rush: 5 bosses with gear drops", "Raid: the new boss Siege Golem", "Mythic Tokens: trade in duplicate Mythics", "Teams: 5 slots to save your line-ups"],
      },
      id: ["UPDATE 2", "Fighter, mode, dan raid baru di minggu pertama."],
      en: ["UPDATE 2", "New fighters, a new mode and a new raid in the first week."] },
    { waktu: "2026-11-17T03:03:00Z", kode: [],
      id: ["UPDATE 1.1", "Mythic pity mulai dipakai bersama di semua banner, dan x10 summon menjadi 1.000 gems. Gem dari Infinite Mode dikurangi."],
      en: ["UPDATE 1.1", "Mythic pity became shared across every banner, and an x10 summon now costs 1,000 gems. Infinite Mode gems were reduced."] },
    { waktu: "2026-11-16T15:18:00Z", kode: [],
      id: ["UPDATE 1", "Rarity SECRET di summon, Secret crest terjamin di 10.000 roll, dan auto raid."],
      en: ["UPDATE 1", "SECRET rarity in summons, a guaranteed Secret crest at 10,000 rolls, and auto raid."] },
    { waktu: "2026-11-15T01:59:00Z", kode: ["RELEASE", "THANK YOU", "PIXELLEGENDS"],
      id: ["Rilis", "Game dibuka dengan tiga kode peluncuran."],
      en: ["Launch", "The game opens with three launch codes."] },
  ],
  lain: [
    {
      soal: "kode",
      id: ["Kapan kode baru keluar", "Kode biasanya diumumkan bersama update, seperti 22 November, 2 Desember, dan 16 Desember. PIXELMAS keluar dua menit setelah PIXELMAS UPDATE diumumkan pada 19 Desember."],
      en: ["When new codes come out", "New codes usually arrive with an update, as on 22 November, 2 December, and 16 December. PIXELMAS came out two minutes after the PIXELMAS UPDATE was announced on 19 December."],
    },
    {
      id: ["Main manual", "Ketuk AUTO untuk pindah ke mode manual. Ketuk kartu fighter untuk ultimate, dan ikon di atasnya untuk item. Beberapa ultimate bisa ditembakkan bersamaan."],
      en: ["Playing manually", "Tap AUTO to switch to manual mode. Tap a fighter's card for their ultimate, and the icons above it for items. You can fire several ultimates at once."],
    },
    {
      id: ["Awas server palsu", "Developer memperingatkan adanya server Discord tiruan yang meminta uang, Robux, atau undangan untuk ikut giveaway. Yang resmi tidak pernah memintanya. Masuklah lewat link di deskripsi game Roblox."],
      en: ["Beware of fake servers", "The developer warns about copycat Discord servers that ask for money, Robux, or invites to join a giveaway. The official one never does. Use the link in the Roblox game description."],
    },
    {
      id: ["Link trade yang berbahaya", "Akun bisa dicuri lewat link trade palsu. Membuka link-nya belum merugikan, tapi jangan pernah mengisi data akun di sana. Developer tidak mengembalikan barang dari akun yang diretas."],
      en: ["Dangerous trade links", "Accounts get stolen through fake trade links. Opening one does no harm yet, but never enter account details there. The developer does not restore items from a compromised account."],
    },
  ],
  gambar: [
    { src: "/assets/catatan/anime-pixel-legends/rewards.webp", w: 780, h: 440, id: "1. Tombol REWARDS ada di bagian atas layar, di sebelah kanan papan WAVE.", en: "1. The REWARDS button is at the top of the screen, to the right of the WAVE panel." },
    { src: "/assets/catatan/anime-pixel-legends/tab-codes.webp", w: 780, h: 440, id: "2. Di menu Rewards, CODES adalah tab paling kanan.", en: "2. In the Rewards menu, CODES is the last tab on the right." },
    { src: "/assets/catatan/anime-pixel-legends/kolom-kode.webp", w: 780, h: 440, id: "3. Isi kodenya di kolom ini, lalu tekan REDEEM. Tulisan KODEGG di gambar cuma contoh, bukan kode.", en: "3. Enter the code in this box, then press REDEEM. KODEGG in the picture is only an example, not a code." },
  ],
};
