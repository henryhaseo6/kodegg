// Catatan KodeGG untuk Pet Simulator 99 (Roblox, BIG Games). Bahan: catatan update resmi di www.biggames.io/post/pet-simulator-99-update-<n>
// (Update 72 sampai 108; 72-107 dibaca penuh 23 Des 2026, 108 pada 26 Des), FAQ resminya (www.biggames.io/faq/pet-simulator-99), dan jadwal event di
// halaman Roblox gamenya. robots.txt biggames.io mengizinkan semua halaman kecuali /api/ dan /api-v2/, jadi dua itu tidak dibaca.
//
// Update baru terbit tiap Sabtu 11.00 waktu Central (17:00 UTC di musim dingin, 16:00 UTC saat daylight saving). Postingan
// resminya cuma menulis tanggal, jadi `waktu` = tengah hari UTC supaya tanggalnya sama dengan situs resminya. `diumumkan` di entri
// teratas = jam pengumumannya di Discord, batas untuk menyembunyikan ringkasan otomatis update yang sama. Untuk memperbarui: baca
// post/pet-simulator-99-update-<n berikutnya>, tambah satu entri (pindahkan `diumumkan`), dan ganti tabel EVENT/HADIAH.
// Update 108: `diumumkan` = jam mulai event Roblox-nya.
// Update 109 (31 Des 2026, hari Kamis) sudah dibaca dan masuk Panduan, tapi entri Update-nya belum ditulis: butuh gambar resminya, dan tesnya mewajibkan hari Sabtu.
// Sengaja TIDAK ditulis: Forever Pack dan paket Robux lain, giveaway, harga, Admin Abuse, nama pemain dan staf. Tak ada yang
// diuji di dalam game.
import { EVENT, EVENT_LAMA, GARGANTUAN, HADIAH, TITANIC } from "./pet-simulator-99-tabel.mjs";

const t = (id, en) => ({ id, en });
/** Satu update resmi. r = pasangan rincian [id, en]. */
const versi = (n, tanggal, nama, ketId, ketEn, r, diumumkan) => ({
  waktu: `${tanggal}T12:00:00Z`,
  ...(diumumkan && { diumumkan }),
  besar: true,
  kode: [],
  url: `https://www.biggames.io/post/pet-simulator-99-update-${n}`,
  gambar: {
    src: `/assets/catatan/pet-simulator-99/${n}.webp`, besar: `/assets/catatan/pet-simulator-99/${n}-1200.webp`, lebar: 768, tinggi: 432,
    id: `Gambar resmi Pet Simulator 99 Update ${n}, ${nama}`, en: `Official art for Pet Simulator 99 Update ${n}, ${nama}`,
  },
  id: [`${nama} (Update ${n})`, ketId],
  en: [`${nama} (Update ${n})`, ketEn],
  rincian: { id: r.map((x) => x[0]), en: r.map((x) => x[1]) },
});

const UPDATE = [
  versi(108, "2026-12-26", "Save Christmas!", "Kejar Evil Santa menuruni gunung dengan sled, dan selamatkan pet yang ia bekukan.", "Chase Evil Santa down the mountain on a sled and rescue the pets he froze.", [
    ["Night Sled: ambil sled di Santa's Workshop. Tiap pet yang kamu roll menambah tenaganya", "Night Sled: grab a sled in Santa's Workshop. Every pet you roll powers it up"],
    ["Frozen Pets: hancurkan Evil Snowmen untuk membebaskan pet, bisa sampai Gargantuan Santa Dominus", "Frozen Pets: smash Evil Snowmen to free pets, up to the Gargantuan Santa Dominus"],
    ["Evil Santa: dilawan bersama saat langit gelap, dengan loot dari Mega RNG Chest", "Evil Santa: fought as a team when the sky goes dark, with loot from the Mega RNG Chest"],
    ["Sled Upgrades: 9 upgrade dan 12 sled. RNG Coins semua orang direset", "Sled Upgrades: 9 upgrades and 12 sleds. Everyone's RNG Coins were reset"],
    ["Giga Dice: dibuat dari 32 Mega Lucky Dice II dan 1B RNG Coins, untuk 4 roll berikutnya", "Giga Dice: made from 32 Mega Lucky Dice II and 1B RNG Coins, for your next 4 rolls"],
    ["Pet baru di Christmas RNG Egg: Elf Cat, Jolly Moose, dan Greedy Goblin, masing-masing dengan aura sendiri", "New pets in the Christmas RNG Egg: Elf Cat, Jolly Moose and Greedy Goblin, each with its own aura"],
    ["Winter Pass: diperpanjang 1 minggu dengan 22 hadiah baru", "Winter Pass: 1 more week with 22 fresh prizes"],
    ["PSX Classic: Candy Cane di Spawn World, 5 Christmas Quests, dan Gingerbread Chest", "PSX Classic: Candy Canes in Spawn World, 5 Christmas Quests and the Gingerbread Chest"],
    ["Trade: sampai 125 stack di tiap sisi, dan Trading Terminal mengingat 16 pencarian", "Trading: up to 125 stacks on each side, and the Trading Terminal remembers 16 searches"],
    ["Clan battle: Silver Medal untuk peringkat 2-10, dan Bronze Medal untuk 11-50", "Clan battles: Silver Medals for places 2-10 and Bronze Medals for 11-50"],
  ], "2026-12-26T17:01:00Z"),
  versi(107, "2026-12-19", "Christmas Luck!", "Santa's Workshop dibuka di event Natal, lengkap dengan Mega Present yang memberi Luck ke satu server.", "Santa's Workshop opened in the Christmas event, with a Mega Present that gives Luck to the whole server.", [
    ["Mega Present: terisi saat satu server memecah barang di Workshop, lalu memberi Present Roll dengan x100 Luck", "Mega Present: fills as the server breaks things in the Workshop, then gives a Present Roll with x100 Luck"],
    ["Server Luck: x1,5, x2, lalu x3 kalau Mega Present terus dipecahkan tepat waktu", "Server Luck: x1.5, x2, then x3 if the Mega Present keeps popping in time"],
    ["3 rumah elf rahasia: masing-masing dibuka dengan 1 Workshop Key", "3 secret elf houses: each opens with 1 Workshop Key"],
    ["Christmas Tree: pohon yang selesai memberi x2 Luck selama 10 menit", "Christmas Trees: a finished tree gives x2 Luck for 10 minutes"],
    ["Santa's Sleigh: lewat tiap 2 jam dan membagikan dice, ornament, dan satu Huge Baker Crocodile per server", "Santa's Sleigh: passes every 2 hours with dice, an ornament and one Huge Baker Crocodile per server"],
    ["Dice baru: Lucky Dice III (+20.000% Luck selama 5 menit) dan Icey Dice (10x Roll Speed selama 1 menit)", "New dice: Lucky Dice III (+20,000% Luck for 5 minutes) and Icey Dice (10x Roll Speed for 1 minute)"],
    ["PSX Classic: dunia Natal 2021 dibuka, dengan Jolly Egg dan Egg of Many Gifts", "PSX Classic: the 2021 Christmas world is open, with the Jolly Egg and the Egg of Many Gifts"],
  ]),
  versi(106, "2026-12-12", "Christmas RNG!", "Event Natal dimulai. Kamu me-roll pet Natal, memakai auranya, dan membuka zone lewat Upgrade Tree.", "The Christmas event began. You roll Christmas pets, wear their auras and open zones through the Upgrade Tree.", [
    ["Christmas RNG Egg: 12 pet Natal yang juga bisa keluar sebagai Golden, Rainbow, atau Shiny", "Christmas RNG Egg: 12 Christmas pets that can also roll as Golden, Rainbow or Shiny"],
    ["Nomor seri: tiap Huge, Titanic, dan Gargantuan hasil roll punya nomor sendiri, mulai dari #1", "Serial numbers: every rolled Huge, Titanic and Gargantuan gets its own number, starting at #1"],
    ["4 zone: Peppermint Factory, Gingerbread Castle, Golden Bells, dan Snow Globe", "4 zones: Peppermint Factory, Gingerbread Castle, Golden Bells and Snow Globe"],
    ["Cuaca: berpindah zone tiap 10 menit dan memberi bonus kalau kamu berdiri di zone itu", "Weather: moves to a new zone every 10 minutes and gives a buff while you stand there"],
    ["Mega Chest: muncul di hub tiap 5 menit", "Mega Chest: drops into the hub every 5 minutes"],
    ["Winter Pass: Season Pass baru dengan Huge Festive Dog gratis di akhir", "Winter Pass: a new Season Pass with a free Huge Festive Dog at the end"],
    ["Mystical Clan Battle: berjalan 6 hari", "Mystical Clan Battle: ran for 6 days"],
  ]),
  versi(105, "2026-12-05", "Gumball Rush!", "Ulang tahun ke-3 Pet Simulator 99, dengan Gumball Machine dan Tech World di PSX Classic.", "The 3rd anniversary of Pet Simulator 99, with the Gumball Machine and Tech World in PSX Classic.", [
    ["Anniversary Gift: sampai 16 hadiah gratis, makin lama kamu bergabung makin banyak", "Anniversary Gifts: up to 16 free gifts, more the earlier you joined"],
    ["Giant Rainbow: muncul tiap 2 jam selama 45 menit, dengan 10 peti yang memberi Gumball Token", "Giant Rainbow: rose every 2 hours for 45 minutes, with 10 chests that drop Gumball Tokens"],
    ["Toko squishy: 3 level baru, 4 box baru sampai Celestial, dan 4 collector baru sampai MVP", "Squishy shop: 3 more levels, 4 new boxes up to Celestial and 4 new collectors up to MVP"],
    ["Tech World: Steampunk, Aliens, dan The Glitch, dengan 13 telur Tech", "Tech World: Steampunk, Aliens and The Glitch, with 13 Tech eggs"],
    ["Dark Matter Machine: kembali di PSX Classic, menerima sampai 6 pet Rainbow yang sama", "Dark Matter Machine: back in PSX Classic, taking up to 6 of the same Rainbow pet"],
    ["Season Pass: dihitung dengan Phase, bukan minggu lagi", "Season Pass: now counted in Phases instead of weeks"],
  ]),
  versi(104, "2026-11-28", "Squishy Trading!", "Kamu membuka toko mainan sendiri dan menukar Blind Box dengan pet squishy dari para collector.", "You open your own toy shop and trade Blind Boxes for squishy pets with collectors.", [
    ["Blind Box: 5 jenis dari Basic sampai Mythical, dan 5 box yang sama bisa digabung jadi yang lebih langka", "Blind Boxes: 5 kinds from Basic to Mythical, and 5 of the same combine into a rarer one"],
    ["Collector: 5 jenis, dari Bargain Hunter sampai Celebrity", "Collectors: 5 kinds, from Bargain Hunter to Celebrity"],
    ["Decor: hiasan toko yang membuat collector langka lebih sering datang", "Decor: shop pieces that bring rarer collectors more often"],
    ["12 pet squishy baru, yang terbaik Crystal Dumpling Monkey", "12 new squishy pets, the best being the Crystal Dumpling Monkey"],
    ["Pet dari Diamond Mountain sekarang bisa di-trade", "Diamond Mountain pets can now be traded"],
    ["Enchant dan ultimate bisa dikunci, juga dengan PIN", "Enchants and ultimates can be locked, with a PIN too"],
  ]),
  versi(103, "2026-11-21", "Turkey Hunt!", "Turkey raksasa mendarat di pulau tengah, dan pet liar bisa ditangkap dengan Pet Net.", "A giant Turkey landed on the center island, and wild pets could be caught with Pet Nets.", [
    ["Turkey: muncul tiap 20 menit dan dilawan satu server", "The Turkey: landed every 20 minutes for the whole server to fight"],
    ["Rare Pet Spawn: selalu Huge, kadang Titanic atau Gargantuan, dan hilang dalam 3 menit", "Rare Pet Spawns: always a Huge, sometimes a Titanic or Gargantuan, gone in 3 minutes"],
    ["3 zone baru: Pine Woods, Maple Creek, dan Golden Ridge", "3 new zones: Pine Woods, Maple Creek and Golden Ridge"],
    ["Rebirth: tiap kali menambah 20% Patch Coin, sampai 20 kali", "Rebirth: each one adds 20% more Patch Coins, up to 20 times"],
  ]),
  versi(102, "2026-11-14", "Pumpkin Luck Tycoon!", "Tycoon kebun labu: pumpkin langka dibiarkan berdiri untuk Island Luck, atau dipecah untuk hadiahnya.", "A pumpkin patch tycoon: keep rare pumpkins standing for Island Luck, or break them for prizes.", [
    ["5 zone, masing-masing dengan telur dan pumpkin sendiri", "5 zones, each with its own egg and pumpkin"],
    ["Secret pumpkin: peluang 1 banding 250.000", "Secret pumpkin: a 1 in 250,000 chance"],
    ["Pumpkin Token: dipakai untuk 8 upgrade", "Pumpkin Tokens: spent on 8 upgrades"],
    ["Huge Gourd Piggy: gratis di Tier 4 Season Pass", "Huge Gourd Piggy: free at Tier 4 of the Season Pass"],
  ]),
  versi(101, "2026-11-07", "Masquerade Games!", "Minigame baru di pesta topeng, dan Combine-o-Matic kembali lewat voting pemain.", "New minigames at the masquerade ball, and the Combine-o-Matic returned after a player vote.", [
    ["Masquerade Games: minigame melawan 20 pemain", "Masquerade Games: minigames against 20 players"],
    ["Combine-o-Matic: menggabungkan pet sampai Titanic Masquerade Agony dan Gargantuan Butler Penguin", "Combine-o-Matic: combines pets up to the Titanic Masquerade Agony and Gargantuan Butler Penguin"],
    ["3 zone baru: Witch Village, Masquerade Ball, dan Thorn Spire", "3 new zones: Witch Village, the Masquerade Ball and Thorn Spire"],
    ["Pengaturan langsung berlaku tanpa keluar masuk game", "Settings now apply right away, with no rejoin"],
  ]),
  versi(100, "2026-10-31", "Halloween Games!", "Enam minigame Halloween berturut-turut melawan 40 pemain, dan The Forge untuk membuat pet Huge.", "Six Halloween minigames in a row against 40 players, and The Forge for brewing Huge pets.", [
    ["Halloween Games: 6 minigame melawan 40 pemain, selalu ditutup dengan Coffin Chairs", "Halloween Games: 6 minigames against 40 players, always ending on Coffin Chairs"],
    ["The Forge: Titanic Neon Skeleton Cat dibatasi 3.000", "The Forge: the Titanic Neon Skeleton Cat was limited to 3,000"],
    ["PSX Classic: event Halloween 2021 dibuka, dengan Huge Witch Cat di Cursed Egg", "PSX Classic: the 2021 Halloween event opened, with the Huge Witch Cat in the Cursed Egg"],
    ["Security PIN: mengunci pet terbaikmu, dan reset PIN butuh 3 sampai 14 hari", "Security PIN: locks your best pets, and a PIN reset takes 3 to 14 days"],
  ]),
  versi(99, "2026-10-24", "PSX Classic!", "Pet Simulator X tahun 2021 bisa dimainkan lagi di dalam PS99, dan hasilnya dibawa pulang.", "The 2021 Pet Simulator X became playable inside PS99, with rewards that come home with you.", [
    ["18 area dari Town sampai Heavens Gate, masing-masing memberi hadiah di PS99", "18 areas from Town to Heavens Gate, each paying a reward in PS99"],
    ["Classic Twin: Huge yang kamu hatch di PSX Classic juga muncul di PS99", "Classic Twins: a Huge hatched in PSX Classic also lands in PS99"],
    ["Pulang pertama kali memberi 100.000 Diamonds dan 10 Mini Chest", "Your first trip home adds 100,000 Diamonds and 10 Mini Chests"],
    ["Booth memuat sampai 50 listing, dan telur Exclusive sekarang bisa ditumpuk", "Booths hold up to 50 listings, and Exclusive eggs now stack"],
    ["Hadiah Rank 15 sampai 40 diperbesar", "Ranks 15 to 40 got better rewards"],
  ]),
  versi(98, "2026-10-17", "Diamond Mountain!", "Gunung dengan Rubble Wall yang memberi Diamonds, dan Yeti di puncaknya.", "A mountain of Rubble Walls that pay Diamonds, with the Yeti at the summit.", [
    ["Rubble Wall: pet terus memecahnya walau kamu offline", "Rubble Walls: your pets keep smashing them even while you are offline"],
    ["Mountain Trails: 6 jalur rahasia, dengan telur sampai 300x Luck di ujungnya", "Mountain Trails: 6 secret trails, ending in an egg with up to 300x luck"],
    ["Expedition: pet membawa pulang Diamonds dan loot tiap jam", "Expeditions: pets bring back Diamonds and loot every hour"],
    ["Clan: maksimal 50 anggota, turun dari 75, dan ada tab Find a Clan", "Clans: 50 members at most, down from 75, plus a Find a Clan tab"],
  ]),
  versi(97, "2026-10-10", "Blood Moon!", "Blood Moon terbit di semua server tiap 2 jam dan melipatkan Luck.", "A Blood Moon rose over every server every 2 hours and multiplied Luck.", [
    ["Blood Moon: berlangsung 10 menit dengan Luck event 3x dan peluang Huge serta Titanic 2x", "Blood Moon: lasted 10 minutes with 3x event luck and 2x Huge and Titanic odds"],
    ["Trick or Treat: ketuk rumah satu per satu, hadiahnya makin baik sampai Titanic", "Trick or Treat: knock on house after house, with better loot up to a Titanic"],
    ["Count's Manor: boss terakhir Hatch Battle", "Count's Manor: the final Hatch Battle boss"],
    ["Season Pass baru dengan Huge Hippokin", "A new Season Pass with the Huge Hippokin"],
  ]),
  versi(96, "2026-10-03", "Hatch Wars!", "Kamu menumpuk Luck, lalu melawan boss dengan adu hatch pet paling langka.", "You stack Luck and then fight bosses by out-hatching them with rarer pets.", [
    ["Hatch Battle: menang membuka zone berikutnya, dan semua pet tetap milikmu", "Hatch Battles: a win opens the next zone, and you keep every pet"],
    ["Giant Pumpkin: diberi makan pet cadangan untuk Lucky Burst", "Giant Pumpkin: fed with spare pets for Lucky Bursts"],
    ["Team Orange melawan Team Blue di semua server tiap 4 jam", "Team Orange against Team Blue across every server, every 4 hours"],
    ["12 pet Halloween baru dan 4 telur baru", "12 new spooky pets and 4 new eggs"],
  ]),
  versi(95, "2026-09-26", "Space Forge!", "Pickaxe bisa diberi enchant, dan tiga tambang luar angkasa baru dibuka.", "Pickaxes could be enchanted, and three more Space Mines opened.", [
    ["14 enchant pickaxe, termasuk Explosive, X-Ray, dan Fortune", "14 pickaxe enchants, including Explosive, X-Ray and Fortune"],
    ["3 tambang baru: Alien Caverns, Supernova Forge, dan Eclipse Rift", "3 new mines: Alien Caverns, Supernova Forge and Eclipse Rift"],
    ["Gargantuan Moonrock Golem: dibuat kurang dari 100", "Gargantuan Moonrock Golem: fewer than 100 to be crafted"],
  ]),
  versi(94, "2026-09-19", "Space Mine!", "Lima tambang luar angkasa dari Moon Base sampai Black Hole Core, dengan ore yang bisa digabung jadi pet.", "Five Space Mines from Moon Base to the Black Hole Core, with ores that combine into pets.", [
    ["Ore: Moonstone, Star Ruby, Helium-3, Nebulite, dan Dark Matter", "Ores: Moonstone, Star Ruby, Helium-3, Nebulite and Dark Matter"],
    ["Pickaxe Quest: pickaxe lebih kuat dari tiap quest", "Pickaxe Quests: a stronger pickaxe from each quest"],
    ["Auto Mine: menambang sendiri", "Auto Mine: digs by itself"],
    ["12 pet tambang baru dan 5 Ore Egg", "12 new mining pets and 5 Ore Eggs"],
  ]),
  versi(93, "2026-09-12", "Coin Craft!", "Coin Arcade mendapat Crafting Machine, tiga zone baru, dan Arcade Quest.", "Coin Arcade got a Crafting Machine, three new zones and the Arcade Quest.", [
    ["Titanic Arcade Angelus: dibatasi 3.000 lewat Crafting Machine", "Titanic Arcade Angelus: limited to 3,000 at the Crafting Machine"],
    ["3 zone baru: Hex Hollow, Diamond Divide, dan Error End", "3 new zones: Hex Hollow, Diamond Divide and Error End"],
    ["Arcade Quest: 8 misi untuk Neon Hoverboard dan Neon Booth", "Arcade Quest: 8 goals for the Neon Hoverboard and Neon Booth"],
  ]),
  versi(92, "2026-09-05", "Coin Arcade!", "Dunia arcade tempat pet mengumpulkan koin sendiri, juga saat kamu offline.", "An arcade world where your pets grind coins by themselves, even while you are offline.", [
    ["5 zone dengan 5 minigame, dan 3 kali main per game tiap jam", "5 zones with 5 minigames, and 3 plays per game every hour"],
    ["Level pet: maksimal 50 untuk 10x power", "Pet levels: up to 50 for 10x power"],
    ["Boss Chest pribadi yang bisa dinaikkan sampai level 50", "A private Boss Chest that goes up to level 50"],
  ]),
  versi(91, "2026-08-29", "Lucky Block Blitz!", "Pet Lucky Block mendapat kemampuan khusus, dan ada Time Trial 10 menit.", "Lucky Block pets got special abilities, and a 10-minute Time Trial arrived.", [
    ["Kemampuan pet: Pierce, Splash, Scatter, Momentum, dan Payout", "Pet abilities: Pierce, Splash, Scatter, Momentum and Payout"],
    ["Time Trial: 3 kali sehari, balok yang sama untuk semua orang", "Time Trial: 3 runs a day, with the same blocks for everyone"],
    ["12 warna Lucky Block, 4 di antaranya baru", "12 Lucky Block colors, 4 of them new"],
  ]),
  versi(90, "2026-08-22", "Lucky Block Breakout!", "Pet memantul di papan dan memecah Lucky Block, dengan boss tiap 5 stage.", "Pets bounce around a board and smash Lucky Blocks, with a boss every 5 stages.", [
    ["Rebirth: terbuka setelah Stage 100", "Rebirth: unlocked after Stage 100"],
    ["13 pet Lucky Block baru dan 5 Lucky Egg", "13 new Lucky Block pets and 5 Lucky Eggs"],
    ["Auto Tap, Auto Hatch, dan Auto Rebirth gratis di dalam arena", "Auto Tap, Auto Hatch and Auto Rebirth free inside the arena"],
  ]),
  versi(89, "2026-08-15", "Fiesta Forever!", "Eternal Maze yang tidak ada ujungnya, dan boss lama yang kembali dalam mode Cursed.", "The endless Eternal Maze, and old bosses back in Cursed mode.", [
    ["Eternal Maze: 5 menit per percobaan, 3 kali sehari", "Eternal Maze: 5 minutes per run, 3 runs a day"],
    ["Level maksimal event naik dari 150.000 ke 400.000", "The event level cap rose from 150,000 to 400,000"],
    ["Upgrade Machine: dari 4 jalur jadi 12", "Upgrade Machine: from 4 tracks to 12"],
    ["Trading Terminal: tab dan filter baru, termasuk pet yang belum kamu punya", "Trading Terminal: new tabs and filters, including pets you are missing"],
  ]),
  versi(88, "2026-08-08", "Piñata Maze!", "Event Fiesta: pet di-hatch dari piñata, lalu dipakai menembus labirin.", "The Fiesta event: hatch pets from a piñata, then take them through a maze.", [
    ["12 pet Fiesta baru", "12 new Fiesta pets"],
    ["3 Boss Piñata sebelum Prize Room", "3 Boss Piñatas before the Prize Room"],
    ["Auto Maze: labirin dijalankan otomatis", "Auto Maze: runs the maze for you"],
  ]),
  versi(87, "2026-08-01", "Plant & Combine!", "Lanjutan Pets vs. Coins dengan Combine-o-Matic, Super Rebirth, dan Diamond Egg.", "More Pets vs. Coins with the Combine-o-Matic, Super Rebirth and the Diamond Egg.", [
    ["Variant: pet kebun Gold, Shiny, dan Rainbow, dengan damage sampai 5x", "Variants: Gold, Shiny and Rainbow garden pets with up to 5x damage"],
    ["Super Rebirth: terbuka setelah Rebirth 6 dan Garden Missions", "Super Rebirth: unlocked after Rebirth 6 and the Garden Missions"],
    ["Upgrade Machine: sekarang 20 tier", "Upgrade Machine: now 20 tiers"],
  ]),
  versi(86, "2026-07-25", "Pets vs. Coins!", "Pet dipasang di jalur kebun untuk menahan gelombang koin.", "Pets line up in garden lanes to hold back waves of coins.", [
    ["7 jalur, masing-masing untuk 9 pet", "7 lanes, each holding 9 pets"],
    ["Farm Plot: tanaman menghasilkan Sunflower tiap detik, juga saat offline", "Farm Plots: plants pay Sunflowers every second, even while offline"],
    ["Coin Boss: yang terberat terbuka di Rebirth 6", "Coin Bosses: the biggest one opens at Rebirth 6"],
  ]),
  versi(85, "2026-07-18", "Tap Gauntlet!", "Tap Heroes ditambah 60 level, Tap Frenzy, dan Transcend.", "Tap Heroes grew by 60 levels and added Tap Frenzy and Transcend.", [
    ["Level 121 sampai 180, dari Sunstone Empire sampai Jeweled Empire", "Levels 121 to 180, from the Sunstone to the Jeweled Empire"],
    ["Transcend: rebirth dengan bonus permanen setelah level 180", "Transcend: a rebirth with permanent bonuses after Level 180"],
    ["Tap Gauntlet: dibuka dengan Marble Key", "Tap Gauntlet: opened with a Marble Key"],
  ]),
  versi(84, "2026-07-11", "Tap Heroes!", "Event tap melewati 120 level dan 6 zaman, dari Stone Age sampai Samurai.", "A tapping event across 120 levels and 6 eras, from the Stone Age to the Samurai.", [
    ["Chest Boss tiap 5 level, dan Mega Chest tiap 20 level", "A Chest Boss every 5 levels and a Mega Chest every 20"],
    ["Rebirth di level 120 menambah Luck telur", "Rebirth at Level 120 raises your egg Luck"],
    ["12 pet baru dan 10 tier telur", "12 new pets and 10 tiers of eggs"],
  ]),
  versi(83, "2026-07-04", "Soccer Shootout!", "Adu penalti 1v1, Soccer League berempat, dan tiga zone terakhir.", "1v1 penalty shootouts, a 4-player Soccer League and the last three zones.", [
    ["Penalty Shootout: 5 tendangan per pemain", "Penalty Shootout: 5 kicks each"],
    ["9 pet baru, yang terbaik Soccer Trophy Golem", "9 new pets, the best being the Soccer Trophy Golem"],
    ["Power Strike: Bicycle Kick dan Power Blast", "Power Strikes: the Bicycle Kick and the Power Blast"],
  ]),
  versi(82, "2026-06-27", "WORLD CUP!", "Event sepak bola: tendang pet ke gawang di lima stadion keliling dunia.", "A soccer event: kick pets at the goal across five stadiums around the world.", [
    ["5 zone, dari Backyard sampai Hall of Champions", "5 zones, from the Backyard to the Hall of Champions"],
    ["12 pet sepak bola dan 5 telur", "12 soccer pets and 5 eggs"],
    ["Clan Battle: berjalan 7 hari", "Clan Battle: ran for 7 days"],
  ]),
  versi(81, "2026-06-20", "Backrooms Game Over!", "Backrooms yang lebih dalam dengan boss Game Master, Mini-Map, dan Room Teleport.", "Deeper Backrooms with the Game Master boss, a Mini-Map and Room Teleport.", [
    ["7 pet baru dan 5 telur baru", "7 new pets and 5 new eggs"],
    ["Anomaly: telur 250x muncul sekali tiap jam untuk satu server", "Anomaly: a 250x egg appeared once an hour, server-wide"],
    ["Deep Backrooms League: tim 4 orang, 7 hari", "Deep Backrooms League: teams of 4, for 7 days"],
  ]),
  versi(80, "2026-06-13", "Backrooms Daydream!", "Labirin Backrooms bertema pesta, dengan boss yang dilawan bersama.", "A party-themed Backrooms maze with a co-op boss fight.", [
    ["37 ruangan baru", "37 new rooms"],
    ["10 pet baru dari 4 telur", "10 new pets from 4 eggs"],
    ["Daydream Key: membuka ruangan terkunci dan pintu boss", "Daydream Key: opens locked rooms and the boss door"],
  ]),
  versi(79, "2026-05-16", "Void RNG! Part 2", "Void RNG ditambah lima zone dan RNG League selama 14 hari.", "Void RNG added five zones and a 14-day RNG League.", [
    ["Zone Luck: +100% tiap zone, sampai +500% di Zone 5", "Zone Luck: +100% per zone, up to +500% in Zone 5"],
    ["Titanic Arcane Halo Cat: peluang dasar 1 banding 3.000.000.000", "Titanic Arcane Halo Cat: a base chance of 1 in 3,000,000,000"],
    ["9 pet baru dengan aura masing-masing", "9 new pets, each with its own aura"],
  ]),
  versi(78, "2026-05-09", "Void RNG Event!", "Event roll di dunia Void, dengan aura, combo streak, dan cuaca yang mengubah Luck.", "A rolling event in the Void, with auras, combo streaks and weather that changes your luck.", [
    ["Titanic Arcane Void Cat: peluang dasar 1 banding 3.000.000.000", "Titanic Arcane Void Cat: a base chance of 1 in 3,000,000,000"],
    ["Lightning Storm: Luck 3x selama 2 menit", "Lightning Storm: 3x luck for 2 minutes"],
    ["Dice Merchant: 4 tier dice", "Dice Merchant: 4 tiers of dice"],
  ]),
  versi(77, "2026-05-02", "Trials & Combine!", "Zone Veilwood Hollow, Time Trials, dan lima rank baru.", "Veilwood Hollow zones, Time Trials and five new ranks.", [
    ["Rank maksimal naik ke 40, Herald", "The rank cap rose to 40, Herald"],
    ["9 pet Veilwood dan 5 telur baru", "9 Veilwood pets and 5 new eggs"],
    ["Infinity Egg: hatch telur mana pun yang sudah kamu buka di World 1 sampai 4", "Infinity Egg: hatch any egg you have unlocked in Worlds 1 to 4"],
    ["Pro Trading Plaza: butuh 50 Huge, 5 Titanic, atau 1 Gargantuan", "Pro Trading Plaza: needs 50 Huges, 5 Titanics or 1 Gargantuan"],
  ]),
  versi(76, "2026-04-25", "Spring Boss Chest!", "Zone ke-5 The Nest dengan Boss Chest, dan Huge yang bisa di-evolve.", "The Nest, a 5th zone with a Boss Chest, and Huges that can evolve.", [
    ["3 Spring Egg baru, jadi 8 semuanya", "3 new Spring Eggs, for 8 in total"],
    ["Evolved Huge: 6 pet lama punya versi lebih langka", "Evolved Huges: 6 older pets got a rarer form"],
    ["Peluang Prison Key, Hacker Key, dan token dunia dinaikkan", "Drop rates for Prison Keys, Hacker Keys and world tokens went up"],
    ["Inventory bisa diurutkan menurut Power, Name, Exists, atau RAP", "Inventory sorting by Power, Name, Exists or RAP"],
  ]),
  versi(75, "2026-04-18", "Spring Egg Machine!", "Kamu jadi mesin telur dan melempar telur ke seluruh hub event Spring.", "You are the egg machine, throwing eggs across the Spring event hub.", [
    ["4 zone: Dewdrop Falls, Tulip Hollow, Blossom Vale, dan Sunstone Heights", "4 zones: Dewdrop Falls, Tulip Hollow, Blossom Vale and Sunstone Heights"],
    ["Easter Egg Hunt: 35 telur tersembunyi di World 1 tiap 4 jam", "Easter Egg Hunt: 35 hidden eggs in World 1 every 4 hours"],
    ["Huge Bandana Shiba: gratis untuk yang login 22 April", "Huge Bandana Shiba: free for logging in on 22 April"],
  ]),
  versi(74, "2026-03-21", "New Lucky Race!", "Balapan Lucky Raid kedua, dua kali lebih panjang.", "A second Lucky Raid race, twice as long.", [
    ["Level maksimal raid naik dari 25.000 ke 50.000", "The raid level cap rose from 25,000 to 50,000"],
    ["Mythic Mode: tingkat raid tersulit", "Mythic Mode: the hardest raid setting"],
  ]),
  versi(73, "2026-03-14", "Lucky Gargantuan Raid!", "Event St. Patrick's Day dengan raid sendiri atau bersama teman.", "A St. Patrick's Day event with raids, solo or with friends.", [
    ["3 boss raid, masing-masing dengan Huge sendiri", "3 raid bosses, each with its own Huge"],
    ["Telur naik kelas tiap 50 level raid", "Eggs upgrade every 50 raid levels"],
    ["Auto Raid: raid dijalankan otomatis", "Auto Raid: runs the raid for you"],
  ]),
  versi(72, "2025-12-20", "Christmas Update!", "Event Natal 2025 dengan Holiday World, Grinch Cove, dan Secret Santa.", "The 2025 Christmas event with Holiday World, Grinch Cove and Secret Santa.", [
    ["Gargantuan Present: makin banyak pet yang dimasukkan, makin besar Luck-nya", "Gargantuan Present: the more pets you add, the luckier it gets"],
    ["15 pet Natal dari Holiday World", "15 pets from Holiday World"],
    ["30 Hidden Present untuk peluang Huge lebih besar", "30 Hidden Presents for better Huge odds"],
  ]),
];

export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: t("Event, Luck & Pet Langka", "Events, Luck & Rare Pets"),
    update: t(
      "Update Pet Simulator 99 tahun 2026, dari Lucky Raid sampai Save Christmas, dari catatan resmi BIG Games.",
      "Pet Simulator 99 updates of 2026, from Lucky Raid to Save Christmas, from the official BIG Games notes.",
    ),
    panduan: t(
      "Cara mendapat Huge, Titanic, dan Gargantuan, sumber Luck event Natal, hadiah leaderboard, dan aturan kode.",
      "How to get Huge, Titanic and Gargantuan pets, Christmas Luck sources, leaderboard prizes and code rules.",
    ),
  },
  gambarMilik: "BIG Games",
  gambarAsal: t("dari situs resmi BIG Games", "comes from the official BIG Games website"),
  diperbarui: "2027-01-01T15:25:00Z",
  revisi: [
    { waktu: "2027-01-01T15:25:00Z", di: ["panduan"], id: "Ditambah: cara ikut New Year Show di Party Plaza, pet Party Crown dan asalnya, serta peringatan trade baru dari Update 109.", en: "Added: how to join the New Year Show in the Party Plaza, the Party Crown pets and where they come from, and the new trade warnings from Update 109." },
  ],
  ringkas: t(
    "Pet Simulator 99 adalah game koleksi pet di Roblox dari BIG Games. Kamu memecah koin, membuka telur, dan membangun tim dari 3.000 lebih pet. Update baru biasanya terbit tiap Sabtu, dan sejak Desember 2023 sudah ada 109. Yang terbaru, Update 109, membawa New Year Show di Trading Plaza selama 3 hari. Save Christmas dan Night Sled juga masih ada.",
    "Pet Simulator 99 is a pet collecting game on Roblox by BIG Games. You break coins, hatch eggs and build a team from more than 3,000 pets. A new update usually comes out every Saturday, and there have been 109 since December 2023. The newest, Update 109, brings the New Year Show to the Trading Plaza for 3 days. Save Christmas and the Night Sled are still here too.",
  ),
  mendatang: [
    {
      sampai: "2027-01-03T00:00:00Z",
      id: ["New Year Show terakhir, 3 Januari pukul 07.00 WIB", "Lima show terakhirnya: 2 Januari pukul 00.00, 07.00, dan 17.00, lalu 3 Januari pukul 00.00 dan 07.00 WIB. Semua yang hadir di Trading Plaza mendapat 2027 New Year's Gift gratis."],
      en: ["The last New Year Show, 3 January at 00:00 UTC", "The final five shows: 1 January at 17:00, 2 January at 00:00, 10:00 and 17:00, and 3 January at 00:00 UTC. Everyone at a show in the Trading Plaza gets a 2027 New Year's Gift for free."],
    },
    {
      sampai: "2027-01-02T17:00:00Z",
      id: ["Event Save Christmas terjadwal sampai 3 Januari, 00.00 WIB", "Event resminya di Roblox mulai bersamaan dengan Update 108 dan selesai di jam itu. Winter Pass juga diperpanjang satu minggu di Update 108, untuk yang belum mendapat Huge Jolly Husky."],
      en: ["The Save Christmas event is scheduled until 2 January, 17:00 UTC", "The official Roblox event started together with Update 108 and ends at that time. The Winter Pass also got one more week in Update 108, if you still need the Huge Jolly Husky."],
    },
    {
      sampai: "2027-01-08T17:00:00Z",
      id: ["Natal di PSX Classic sampai 9 Januari, 00.00 WIB", "Menurut event resminya di Roblox. Isinya Candy Cane, Christmas Quests, dan Gingerbread Chest."],
      en: ["Christmas in PSX Classic until 8 January, 17:00 UTC", "According to its official Roblox event. It has Candy Canes, Christmas Quests and the Gingerbread Chest."],
    },
  ],
  ejaan: [],
  ditolak: t(
    "Menurut FAQ resminya, Pet Simulator 99 hanya punya dua jenis kode: merch code yang datang bersama barang resmi BIG Games, dan promo code dari kampanye bersama kreator. Tidak ada kode di catatan Update 72 sampai 109. Situs yang menjanjikan kode pet atau diamond gratis bukan milik BIG Games, jadi jangan pernah mengetik password atau mengunduh apa pun demi kode.",
    "According to the official FAQ, Pet Simulator 99 only has two kinds of codes: merch codes that come with official BIG Games merch, and promo codes from campaigns with creators. The notes of Updates 72 to 109 contain no codes. Sites that promise free codes for pets or diamonds do not belong to BIG Games, so never type your password or download anything to get a code.",
  ),
  tabel: [EVENT, HADIAH, EVENT_LAMA, GARGANTUAN, TITANIC],
  angka: [
    {
      judul: t("New Year Show di Party Plaza", "The New Year Show in the Party Plaza"),
      selesai: "2027-01-03T02:00:00Z",
      ket: t("Dari catatan resmi Update 109, 1 Januari 2027. Tanggal show mengikuti waktu Central di Amerika: hari pertama 31 Desember, hari kedua 1 Januari, hari ketiga 2 Januari.", "From the official notes of Update 109, 31 December 2026. Show dates follow US Central Time: day one is 31 December, day two 1 January and day three 2 January."),
      baris: [
        { nama: t("Cara masuk", "How to join"), id: "Tekan New Year's Event. Semua orang bisa masuk Party Plaza tanpa membuka apa pun dulu, selama waktu terbatas.", en: "Tap New Year's Event. Anyone can get into the Party Plaza with nothing to unlock first, for a limited time." },
        { nama: t("Isi show", "What happens"), id: "Main game untuk loot gratis dan Diamonds. Tiap show memberi Huge, Titanic, dan Gargantuan.", en: "Play games for free loot and Diamonds. Every show gives out Huges, Titanics and Gargantuans." },
        { nama: "Ball Drop", id: "Hitung mundur di tiap show. Pilih Lucky Tile sebelum waktunya habis. Saat bolanya jatuh, ada hujan Diamonds dan semua orang mendapat gift.", en: "The countdown at every show. Pick your Lucky Tile before time runs out. When the ball drops, Diamonds rain and everyone gets a gift." },
        { nama: "2027 New Year's Gift", id: "Gratis untuk semua yang hadir di New Year Show. Bisa berisi Huge Party Crown Capybara, Titanic Party Crown Unicorn, atau Gargantuan, dan di sini juga ada New Year 2027 Booth dan Hoverboard.", en: "Free for everyone at a New Year Show. It can hold the Huge Party Crown Capybara, the Titanic Party Crown Unicorn or a Gargantuan, and it is also where you find the New Year 2027 Booth and Hoverboard." },
        { nama: "Gargantuan Party Crown Goat", id: "Menangkan di show, atau temukan di gift.", en: "Win it at a show, or find it in a gift." },
        { nama: "Titanic Party Crown Bat", id: "Dari New Year Show.", en: "From the New Year Show." },
        { nama: t("Huge tiap hari", "A Huge for each day"), id: "Huge Party Crown Ladybug di hari pertama, Elephant di hari kedua, dan Frog di hari ketiga.", en: "The Huge Party Crown Ladybug on day one, the Elephant on day two and the Frog on day three." },
        { nama: "Party Plaza", id: "Nama Trading Plaza selama event. Tidak ada pajak booth, dan Diamond Party lebih murah.", en: "What the Trading Plaza is called during the event. There is no booth tax, and Diamond Parties cost less." },
      ],
    },
    {
      judul: t("Save Christmas: cara main event sled", "Save Christmas: how the sled event works"),
      selesai: "2027-01-02T17:00:00Z",
      ket: t("Dari catatan resmi Update 108, 27 Desember 2026.", "From the official notes of Update 108, 26 December 2026."),
      baris: [
        { nama: "Night Sled", id: "Ambil sled di Santa's Workshop, lalu selamatkan sebanyak mungkin pet dalam satu run. Tiap Night sedikit lebih sulit.", en: "Grab a sled in Santa's Workshop and save as many pets as you can in a single run. Each Night gets a little tougher." },
        { nama: t("Roll di jalan", "Rolling on the run"), id: "Tiap pet hasil roll menambah tenaga sled, dan pet yang lebih langka membawamu lebih jauh. Pakai dice sejak awal supaya cepat sepanjang jalan. Kalau menabrak, pet-nya tetap milikmu.", en: "Every pet you roll powers up your sled, and rarer pets take you further. Use dice early to go faster the whole ride. If you crash, you still keep the pets." },
        { nama: t("Rintangan", "Obstacles"), id: "Makin banyak yang kamu hancurkan, makin banyak loot. Hadiah besar menambah Power, dan rekor jarak baru memberi 2x Coins untuk run itu.", en: "The more you smash, the more loot you get. Big presents add Power, and a new distance record gives 2x Coins for that ride." },
        { nama: "Boost", id: "Simpan untuk rintangan yang sulit: kamu cuma butuh setengah Power untuk menembusnya. Terus menghancurkan rintangan membuatnya lebih lama.", en: "Save it for a tough obstacle: you only need half the Power to smash through. Keep smashing to make it last longer." },
        { nama: "Santa Charge", id: "Perhatikan saat Santa terbang lewat. Efeknya 4x Power sampai run selesai.", en: "Watch for it when Santa flies by. It gives 4x Power for the rest of your ride." },
        { nama: "Frozen Pets", id: "Hancurkan Evil Snowmen untuk membebaskan pet. Bisa berisi Huge Yulehowl Wolf, Titanic Yulemare Horse, atau Gargantuan Santa Dominus.", en: "Smash Evil Snowmen to free them. You could save a Huge Yulehowl Wolf, a Titanic Yulemare Horse or the Gargantuan Santa Dominus." },
        { nama: "Evil Santa", id: "Datang saat langit gelap. Lawan bersama-sama untuk loot dari Mega RNG Chest dan peluang Huge, Titanic, atau Gargantuan.", en: "Comes when the sky goes dark. Team up for loot from the Mega RNG Chest and a chance at a Huge, Titanic or Gargantuan." },
        { nama: "Rescue Mittens", id: "Menaikkan luck untuk penyelamatan berikutnya. Ghost Mittens memberi lebih banyak luck lagi.", en: "Boost your luck on your next rescue. Ghost Mittens give even more luck." },
        { nama: "Sled Upgrades", id: "Belanjakan hasil run untuk 9 upgrade, dan kumpulkan 12 sled sambil naik level.", en: "Spend your ride earnings on 9 upgrades, and collect 12 sleds as you level up." },
        { nama: "Elf Trader", id: "Tukar satu Huge dari Christmas RNG dengan 3 Mega Lucky Dice. Atau tukar 10 Huge dan satu Elf Token dengan Workshop Roll, yang berisi Mega Lucky Dice II, Giga Dice, atau Titanic. Elf Token bisa jatuh dari Mega RNG Chest. Pet yang ditukar tidak kembali.", en: "Swap one Christmas RNG Huge for 3 Mega Lucky Dice. Or trade 10 Huges and an Elf Token for a Workshop Roll, which holds Mega Lucky Dice II, Giga Dice or a Titanic. Elf Tokens can drop from the Mega RNG Chest. The Elf keeps the pets you trade." },
      ],
    },
    {
      judul: t("Yang dikerjakan di event Christmas RNG", "What to do in the Christmas RNG event"),
      ket: t("Urutan yang masuk akal menurut catatan Update 106 dan 107. Update 108 mereset RNG Coins dan memberi upgrade sled, dan catatannya tidak menyebut apakah Upgrade Tree dan zone di sini masih sama.", "A sensible order, based on the notes of Updates 106 and 107. Update 108 reset RNG Coins and added sled upgrades, and its notes do not say whether the Upgrade Tree and zones here are still the same."),
      baris: [
        { nama: t("1. Roll telur", "1. Roll the egg"), id: "Tiap roll memberi RNG Coins, dan pet yang lebih langka memberi lebih banyak.", en: "Every roll pays RNG Coins, and rarer pets pay more." },
        { nama: "2. Upgrade Tree", id: "Belanjakan RNG Coins untuk Luck, roll lebih cepat, Auto Roll, dan Double Roll. Peluang Huge, Titanic, dan Gargantuan juga dibuka di sini.", en: "Spend RNG Coins on Luck, faster rolls, Auto Roll and Double Roll. Your Huge, Titanic and Gargantuan chances unlock here too." },
        { nama: t("3. Buka zone", "3. Open zones"), id: "Tempatkan pet di zone. Mereka mengumpulkan enchant, potion, dan ingredient, dan hasilnya bisa diambil kapan saja.", en: "Place pets in a zone. They collect enchants, potions and ingredients for you to claim any time." },
        { nama: "4. Santa's Workshop", id: "Gratis dimasuki dari hub. Pecahkan semuanya untuk mengisi Mega Present dan mencari Workshop Key.", en: "Free to enter from the hub. Break everything to fill the Mega Present and find Workshop Keys." },
        { nama: "5. Christmas Tree", id: "Gantung ornament sampai pohonnya selesai, lalu rebirth pohonnya untuk mencoba lagi. Sejak Update 108, pohonnya bisa berisi Huge Festive Cardinal.", en: "Hang ornaments until the tree is finished, then rebirth it to try again. Since Update 108, a Huge Festive Cardinal could be hiding in it." },
        { nama: "6. The Elf", id: "Bersembunyi di tempat baru tiap hari.", en: "Hides somewhere new every day." },
        { nama: "7. Hidden Presents", id: "Hadiah kecil di seluruh dunia event. Tiap satu menaikkan peluang Golden, Rainbow, dan Shiny sampai event selesai.", en: "Little presents all over the event world. Each one makes Golden, Rainbow and Shiny pets more likely until the event ends." },
      ],
    },
    {
      judul: t("Semua sumber Luck di Christmas RNG", "Every Luck source in Christmas RNG"),
      ket: t("Angka resmi dari Update 106 dan 107.", "Official numbers from Updates 106 and 107."),
      baris: [
        { nama: "Server Luck", id: "Mega Present pertama memberi x1,5, kedua x2, ketiga x3. Kalau waktunya terlewat, turunnya cuma satu tingkat.", en: "The first Mega Present gives x1.5, the second x2, the third x3. Missing the timer only drops one step." },
        { nama: "Present Roll", id: "Satu roll dengan x100 Luck untuk semua orang saat Mega Present pecah.", en: "One roll with x100 Luck for everyone when the Mega Present pops." },
        { nama: "Christmas Tree", id: "x2 Luck selama 10 menit untuk pohon yang selesai.", en: "x2 Luck for 10 minutes for a finished tree." },
        { nama: "Red Bell", id: "Tiap roll ke-10, 2,5x Luck.", en: "Every 10th roll, 2.5x Luck." },
        { nama: "Green Bell", id: "Tiap roll ke-100, 7x Luck.", en: "Every 100th roll, 7x Luck." },
        { nama: "Gold Bell", id: "Tiap roll ke-1.000, 50x Luck.", en: "Every 1,000th roll, 50x Luck." },
        { nama: "Luck Chest", id: "Ada satu di tiap zone, khusus untukmu. Memecahnya memberi Luck selama kamu me-roll, dan juga ingredient zone itu.", en: "One in every zone, just for you. Breaking it boosts your Luck while you roll and drops that zone's ingredient." },
      ],
    },
    {
      judul: t("Dice dan efeknya", "Dice and what they do"),
      ket: t("Dijual Dice Merchant atau dibuat di Dice Table.", "Sold by the Dice Merchant or made at the Dice Table."),
      baris: [
        { nama: "Lucky Dice", id: "+100% Luck selama 1 menit.", en: "+100% Luck for 1 minute." },
        { nama: "Lucky Dice II", id: "+150% Luck selama 5 menit.", en: "+150% Luck for 5 minutes." },
        { nama: "Lucky Dice III", id: "+20.000% Luck selama 5 menit. Dibuat di Dice Table.", en: "+20,000% Luck for 5 minutes. Made at the Dice Table." },
        { nama: "Mega Lucky Dice", id: "+1.000.000% Luck untuk 1 roll.", en: "+1,000,000% Luck for 1 roll." },
        { nama: "Mega Lucky Dice II", id: "+10.000.000% Luck untuk 1 roll.", en: "+10,000,000% Luck for 1 roll." },
        { nama: "Giga Dice", id: "Luck GIGA untuk 4 roll berikutnya. Gabungkan 32 Mega Lucky Dice II dengan 1B RNG Coins di Dice Table. Mega RNG Chest juga bisa menjatuhkannya.", en: "GIGA luck for your next 4 rolls. Combine 32 Mega Lucky Dice II with 1B RNG Coins at the Dice Table. The Mega RNG Chest can drop them too." },
        { nama: "Icey Dice", id: "10x Roll Speed selama 1 menit, dan menembus batas kecepatan roll. Dibuat di Dice Table.", en: "10x Roll Speed for 1 minute, and it breaks the roll speed cap. Made at the Dice Table." },
      ],
    },
    {
      judul: t("Zone, cuaca, dan makanan Natal", "Zones, weather and Christmas treats"),
      ket: t("Cuaca berpindah zone tiap 10 menit. Potion dari ingredient memberi bonus zone di mana pun, tapi tidak menumpuk dengan cuaca.", "Weather moves to a new zone every 10 minutes. Potions made from ingredients give a zone's perk anywhere, but do not stack with weather."),
      baris: [
        { nama: "Peppermint Factory", id: "Roll lebih cepat. Cuacanya memberi 2x Roll Speed.", en: "Faster rolls. Its weather gives 2x Roll Speed." },
        { nama: "Gingerbread Castle", id: "RNG Coins lebih banyak. Cuacanya memberi 3x RNG Coins.", en: "More RNG Coins. Its weather gives 3x RNG Coins." },
        { nama: "Golden Bells", id: "Pet Golden dan Rainbow lebih sering. Cuacanya memberi 3x.", en: "More Golden and Rainbow pets. Its weather gives 3x." },
        { nama: "Snow Globe", id: "Pet Shiny lebih sering. Cuacanya memberi 3x.", en: "More Shiny pets. Its weather gives 3x." },
        { nama: "Christmas Cookie", id: "Pet memecah barang 10% lebih cepat.", en: "Pets break things 10% faster." },
        { nama: "Hot Cocoa", id: "Kamu dan pet berlari 50% lebih cepat.", en: "You and your pets run 50% faster." },
        { nama: "Candycane", id: "Drop lebih banyak, dan efeknya bisa ditumpuk.", en: "More drops, and the effect stacks." },
      ],
    },
    {
      judul: t("Huge, Titanic, dan Gargantuan", "Huge, Titanic and Gargantuan pets"),
      ket: t("Dari FAQ resmi dan catatan update.", "From the official FAQ and the update notes."),
      baris: [
        { nama: "Huge", id: "Bisa di-hatch dari telur setelah Rebirth 2.", en: "Can be hatched from eggs once you reach Rebirth 2." },
        { nama: "Titanic", id: "Datang dari event, clan battle, leaderboard, dan Season Pass.", en: "Come from events, clan battles, leaderboards and the Season Pass." },
        { nama: "Gargantuan", id: "Yang paling langka, 3 kali ukuran Titanic.", en: "The rarest of all, 3 times the size of Titanics." },
        { nama: "Season Pass", id: "Memberi Huge gratis: selesaikan quest, kumpulkan Season Token, lalu ambil Huge di tier terakhir.", en: "Gives a free Huge: finish quests, collect Season Tokens, then claim the Huge at the last tier." },
        { nama: "Pro Trading Plaza", id: "Butuh 50 Huge, 5 Titanic, atau 1 Gargantuan.", en: "Needs 50 Huges, 5 Titanics or 1 Gargantuan." },
      ],
    },
    {
      judul: t("Clan battle, League, dan leaderboard", "Clan battles, Leagues and leaderboards"),
      ket: t("Pola yang sama dipakai di update-update akhir 2026. Hadiahnya berganti tiap event.", "The same pattern runs through the late 2026 updates. Prizes change with every event."),
      baris: [
        { nama: "Clan battle", id: "Biasanya 6 hari. Clan peringkat 1 mendapat Gargantuan, 2-50 Titanic, 51-250 Huge, dan semua anggota mendapat hadiahnya.", en: "Usually 6 days. The #1 clan gets a Gargantuan, 2-50 a Titanic, 51-250 a Huge, and every member gets the prize." },
        { nama: t("Hadiah clan lain", "Other clan prizes"), id: "Hoverboard untuk 30 besar, Booth untuk 50 besar, dan Clan Gift untuk 500 besar.", en: "A Hoverboard for the top 30, a Booth for the top 50 and a Clan Gift for the top 500." },
        { nama: "Clan", id: "Maksimal 50 anggota. Tab Find a Clan menyaring slot, level, battle, dan bahasa.", en: "50 members at most. The Find a Clan tab filters by slots, level, battles and language." },
        { nama: "League", id: "Tim 4 orang, tanpa perlu clan. Hadiahnya sampai peringkat 5.000.", en: "Teams of 4, no clan needed. Prizes go down to rank 5,000." },
        { nama: "Leaderboard", id: "Dimainkan sendiri. Hadiahnya sampai peringkat 10.000.", en: "Played solo. Prizes go down to rank 10,000." },
      ],
    },
    {
      judul: t("PSX Classic", "PSX Classic"),
      ket: t("Pet Simulator X versi 2021 di dalam PS99, sejak Update 99.", "The 2021 Pet Simulator X inside PS99, since Update 99."),
      baris: [
        { nama: t("Cara masuk", "How to enter"), id: "Lewat PSX Portal di belakang telur, atau tombol Join Event di sidebar. Semua orang mulai dari nol.", en: "Through the PSX Portal behind the eggs, or the Join Event button on the sidebar. Everyone starts fresh." },
        { nama: "Classic Twin", id: "Huge yang di-hatch di sana juga muncul di PS99. Trade dimatikan di dalam PSX Classic.", en: "A Huge hatched there also lands in PS99. Trading is off inside PSX Classic." },
        { nama: t("Hadiah area", "Area rewards"), id: "18 area pertama masing-masing memberi hadiah di PS99, dan Tech World menambah lagi.", en: "The first 18 areas each pay a reward in PS99, and Tech World adds more." },
        { nama: t("Pulang pertama kali", "First trip home"), id: "100.000 Diamonds dan 10 Mini Chest.", en: "100,000 Diamonds and 10 Mini Chests." },
        { nama: "Classic Legend", id: "Capai Heavens Gate dan main 72 jam.", en: "Reach Heavens Gate and play for 72 hours." },
        { nama: t("Event Natal 2021", "2021 Christmas event"), id: "Masuk lewat meriam di Spawn. Ada Jolly Egg, Golden Jolly Egg, dan Egg of Many Gifts.", en: "Take the cannon at Spawn. It has the Jolly Egg, the Golden Jolly Egg and the Egg of Many Gifts." },
        { nama: "Christmas Quests", id: "Bantu Santa Paws menyelesaikan 5 quest untuk Santa's Sleigh Hoverboard. Yang pertama: hancurkan 100 Candy Cane di Spawn World, dengan minimal 10% damage ke masing-masing.", en: "Help Santa Paws finish 5 quests for Santa's Sleigh Hoverboard. The first one: smash 100 Candy Canes in Spawn World, dealing at least 10% damage to each." },
        { nama: "Gingerbread Chest", id: "Lihat chat untuk menemukannya. Beri minimal 10% damage untuk ikut mendapat loot, dengan peluang Huge Gingerbread Cat yang kembarannya juga masuk ke PS99.", en: "Watch chat to find it. Deal at least 10% damage to get in on the loot, with a shot at the Huge Gingerbread Cat, whose twin also lands in PS99." },
      ],
    },
    {
      judul: t("Keamanan akun dan trade", "Account safety and trading"),
      ket: t("Dari FAQ resmi, Update 100, dan Update 109.", "From the official FAQ, Update 100 and Update 109."),
      baris: [
        { nama: t("Peringatan saat trade", "Trade warnings"), id: "Sejak Update 109, item menyala hijau atau merah, dan kamu diberi peringatan plus beberapa detik untuk berpikir kalau akan rugi. Ada juga peringatan untuk nama tiruan, akun yang baru dibuat, dan refund palsu.", en: "Since Update 109, items flash green or red, and you get a warning plus a few seconds to think if you are about to lose out. There are also warnings for copycat names, brand-new accounts and fake refunds." },
        { nama: t("Peringatan di booth", "Booth warnings"), id: "Booth memperingatkanmu sebelum menjual terlalu murah atau membayar terlalu mahal.", en: "Booths warn you before you sell too cheap or pay too much." },
        { nama: t("Papan Looking For", "Looking For sign"), id: "Sedang mencari satu pet? Angkat papan Looking For. Pemain lain bisa mengetuknya untuk trade denganmu.", en: "Hunting for a pet? Hold up a Looking For sign. Other players can tap it to trade with you." },
        { nama: "Security PIN", id: "Pasang di Settings untuk mengunci semua Huge, Titanic, dan Gargantuan. Kalau lupa, reset butuh 3 sampai 14 hari. Staf tidak pernah meminta PIN-mu.", en: "Set it in Settings to lock every Huge, Titanic and Gargantuan. If you forget it, a reset takes 3 to 14 days. Staff never ask for your PIN." },
        { nama: t("Tertipu saat trade", "Scammed in a trade"), id: "Item tidak bisa dikembalikan. Rekam trade-mu, lalu laporkan penipunya lewat tiket di Discord resmi dengan video.", en: "Items cannot be returned. Record your trades, then report the scammer through a ticket on the official Discord with the video." },
        { nama: t("Trade percaya dulu", "Trust trades"), id: "Trade yang memintamu menyerahkan item lebih dulu tidak bisa ditindak staf.", en: "Staff cannot act on trades where you hand items over first." },
        { nama: "Error 267", id: "Biasanya berarti akunmu di-ban dari game. Banding lewat formulir resmi appeal.gg/biggames, dijawab sekitar 5 hari. Kalau ditolak, coba lagi setelah 30 hari.", en: "Usually means your account is banned from the game. Appeal through the official form at appeal.gg/biggames, answered within about 5 days. If denied, try again after 30 days." },
      ],
    },
  ],
  lain: [
    {
      id: ["Bagaimana menukar kode Pet Simulator 99?", "Buka Exclusive Shop. Promo code berlaku sekali per akun setelah kamu main minimal 5 menit. Untuk merch code, buka Official Merch lalu tekan Redeem. Merch code hanya bisa ditukar di komputer, tidak di HP atau tablet."],
      en: ["How do I redeem Pet Simulator 99 codes?", "Open the Exclusive Shop. A promo code works once per account after you have played for at least 5 minutes. For a merch code, open Official Merch and press Redeem. Merch codes only work on a computer, not on a phone or tablet."],
    },
    {
      id: ["Jam berapa update Pet Simulator 99 keluar?", "Biasanya tiap Sabtu pukul 11.00 waktu Central. Di musim dingin itu Minggu pukul 00.00 WIB, dan saat musim panas di Amerika Sabtu pukul 23.00 WIB."],
      en: ["What time do Pet Simulator 99 updates come out?", "Usually every Saturday at 11:00 AM Central Time. That is 17:00 UTC in winter and 16:00 UTC during daylight saving time in the US."],
    },
    {
      id: ["Hadiah event atau leaderboard belum masuk?", "Staf di Discord tidak bisa melihat atau memberi hadiah. Isi formulir laporan bug di Discord resminya dengan username, nama event, dan hadiah yang seharusnya kamu dapat."],
      en: ["Missing an event or leaderboard reward?", "Staff on Discord cannot see or give out rewards. Fill in the bug report form on the official Discord with your username, the event and the reward you expected."],
    },
  ],
  gambar: [],
  sumberUpdate: {
    url: "https://www.biggames.io/pet-simulator-99/updates",
    id: ["Dirangkum dari catatan update di", "situs resmi BIG Games"],
    en: ["Summarised from the update notes on the", "official BIG Games website"],
  },
  update: UPDATE,
};
