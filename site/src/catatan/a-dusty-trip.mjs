// Catatan KodeGG untuk A Dusty Trip (Roblox, Jandel's Road Trip). Bahan: 104 event resmi gamenya di Roblox
// (22 Sep 2024 sampai 19 Des 2026), 108 badge resminya beserta jumlah pemain yang mendapatkannya, dan deskripsi
// resminya (API publik Roblox, 20 Des 2026). Nama tempat, boss, badge, season, dan mode verbatim. Developer
// tidak menulis quest mana yang masih bisa diambil sekarang, dan halamannya menyebut begitu. Tak ada yang
// diuji di dalam game.
const t = (id, en) => ({ id, en });
/** 94103518 → "94,1 juta" / "94.1 million"; 480357 → "480 ribu" / "480 thousand"; 687 → "687". */
const jumlah = (n, id) => n >= 1e6 ? `${(Math.floor(n / 1e5) / 10).toLocaleString(id ? "id-ID" : "en-US")} ${id ? "juta" : "million"}`
  : n >= 1e4 ? `${Math.round(n / 1e3)} ${id ? "ribu" : "thousand"}` : n.toLocaleString(id ? "id-ID" : "en-US");
// [jarak meter, jumlah pemain 20 Des 2026]
const JARAK = [[1000, 94103518], [5000, 13344826], [10000, 5097416], [15000, 2814047], [20000, 2114870], [25000, 480357], [30000, 350482], [35000, 309257]];
// [nama boss, jumlah pemain yang mengalahkannya, tempat ID, tempat EN]
const BOSS = [
  ["Vampire", 3091499, "Di dalam gerejanya.", "Inside his church."],
  ["Gunslinger", 833273, "Di gurun.", "In the Desert."],
  ["Trucker", 625146, "Ditambahkan Agustus 2024.", "Added in August 2024."],
  ["Chef Chris", 494310, "Di Diner, di map Grass.", "At the Diner on the Grass map."],
  ["Ice Cream Parlour", 473504, "Boss di toko es krim.", "The boss of the ice cream shop."],
  ["Evil Farmer", 298351, "Mengalahkannya memberi Golden Egg.", "Beating him gets you his Golden Egg."],
  ["Broadcaster Bob", 45779, "Di gurun, ditambahkan Juni 2026.", "In the Desert, added in June 2026."],
  ["Cloverlord", 25356, "Boss event St Patrick 2026.", "The boss of the 2026 St Patrick's event."],
  ["Rudolph", 21016, "Ditambahkan Desember 2026.", "Added in December 2026."],
  ["Gingerbread Man", 11403, "Ditambahkan Desember 2026.", "Added in December 2026."],
  ["Krampus", 7090, "Di mode Whiteout. Kamu juga harus menyelesaikan modenya.", "In the Whiteout gamemode, which you also have to complete."],
];
// [badge, jumlah pemain, cara ID, cara EN], paling jarang dulu. Badge event yang sudah lewat tak ditulis.
const LANGKA = [
  ["Now That's Hardcore", 687, "Selesaikan Fort Ironpass di mode Hardcore.", "Complete Fort Ironpass in Hardcore mode."],
  ["Phil's Favourite", 2004, "Selesaikan 25 quest dari Fisherman Phil.", "Complete 25 quests for Fisherman Phil."],
  ["Master Angler", 2928, "Tangkap 100 ikan.", "Catch 100 fish."],
  ["Night Slayer", 3861, "Kalahkan 100 mutant saat malam di mode Hardcore.", "Eliminate 100 mutants at night in Hardcore."],
  ["Back from the Brink", 5382, "Pulihkan 1.000 health di mode Hardcore.", "Restore 1,000 health in Hardcore."],
  ["Shark Hunter", 6544, "Tangkap Great White Shark.", "Catch a Great White Shark."],
  ["Wasteland Wanderer", 9452, "Tempuh 25.000 meter di mode Hardcore.", "Travel 25,000 meters in Hardcore."],
  ["Mutant Masher", 11819, "Berikan 2.500 damage ke mutant di mode Hardcore.", "Deal 2,500 damage to mutants in Hardcore."],
  ["Engineering Maestro", 37867, "Rakit traktormu sendiri.", "Build your own tractor."],
  ["Sandy Springs Drifter", 72356, "Tempuh 5.000 meter di Sandy Springs.", "Travel 5,000 meters in Sandy Springs."],
];
// [season, nama, bulan ID, bulan EN, kendaraan ID, kendaraan EN]
const SEASON = [
  [17, "Heritage", "Desember 2026", "December 2026", "Sampai 3 kendaraan, termasuk half track.", "Up to 3 vehicles, including a half track."],
  [16, "Horizon", "Oktober 2026", "October 2026", "Sampai 3 kendaraan, termasuk pesawat.", "Up to 3 vehicles, including a plane."],
  [15, "Octane", "Agustus 2026", "August 2026", "Sampai 3 kendaraan, termasuk helikopter.", "Up to 3 vehicles, including a helicopter."],
  [14, "Torque", "Mei 2026", "May 2026", "Sampai 3 kendaraan, termasuk APC militer.", "Up to 3 vehicles, including a military APC."],
  [13, "Velocity", "April 2026", "April 2026", "Sampai 3 kendaraan, termasuk jet tempur.", "Up to 3 vehicles, including a fighter jet."],
  [12, "Overdrive", "Februari 2026", "February 2026", "Sampai 3 kendaraan, termasuk dune buggy dengan LMG.", "Up to 3 vehicles, including a dune buggy with an LMG."],
  [11, "Interceptor", "November 2025", "November 2025", "Sampai 3 kendaraan, termasuk motor terbang.", "Up to 3 vehicles, including a flying motorbike."],
  [10, "Skyline", "Agustus 2025", "August 2025", "Sampai 3 kendaraan, termasuk helikopter militer.", "Up to 3 vehicles, including a military helicopter."],
  [9, "Retro-Future", "Juli 2025", "July 2025", "Sampai 3 kendaraan, termasuk mobil yang bisa terbang.", "Up to 3 vehicles, including a car that can drive or fly."],
  [8, "Ace", "Mei 2025", "May 2025", "Sampai 3 kendaraan, termasuk pesawat tempur kuno bersenapan mesin.", "Up to 3 vehicles, including a vintage fighter plane with machine guns."],
  [7, "Havoc", "Maret 2025", "March 2025", "Termasuk pikap lapis baja dengan senjata terpasang.", "Including a rugged armored pickup with a mounted gun."],
  [6, "Vanguard", "Februari 2025", "February 2025", "6 kendaraan, termasuk gunship dan jip militer.", "6 vehicles, including an airborne gunship and an army jeep."],
  [5, "Armageddon", "Januari 2025", "January 2025", "6 mobil, termasuk tank dan mobil mata-mata.", "6 cars, including a Tank and a Spy Car."],
];
// [waktu UTC, judul ID, isi ID, judul EN, isi EN, rincian?]. Yang punya rincian tampil sebagai update besar.
const UPDATE = [
  ["2026-12-19T22:30:00Z", "Christmas Update 2026", "Crate Natal dengan kereta luncur terbang, dan biome salju.", "Christmas Update 2026", "A Christmas crate with a flying sleigh, and a snow biome.", {
    id: ["Crate baru: berisi kereta luncur yang bisa terbang", "Biome salju: area dingin baru yang bisa ditemukan di perjalanan", "Lainnya: class, barang, dan perbaikan mode Whiteout"],
    en: ["New crate: holds a flying sleigh", "Snow biome: a chilly new area to find on your trip", "Also: classes, items and more for the Whiteout gamemode"] }],
  ["2026-12-13T00:45:00Z", "Whiteout", "Mode bertahan hidup di musim dingin.", "Whiteout", "A winter survival gamemode.", {
    id: ["Mode baru: jelajahi dan coba bertahan di Whiteout", "Boss: kalahkan Krampus dan selesaikan modenya untuk badge Snow Way Out", "Class: satu class baru"],
    en: ["New gamemode: explore and try to survive in Whiteout", "Boss: defeat Krampus and complete the mode for the Snow Way Out badge", "Class: one new class"] }],
  ["2026-12-05T22:00:00Z", "Season 17: Heritage", "Season bertema kendaraan klasik.", "Season 17: Heritage", "A season of timeless classics.", {
    id: ["Kendaraan: sampai 3 yang baru, termasuk half track", "Hadiah: berbagai barang baru"], en: ["Vehicles: up to 3 new ones, including a half track", "Rewards: a variety of new items"] }],
  ["2026-11-28T22:00:00Z", "Oil Refinery", "Barrel minyak bisa diolah jadi fuel dan diesel.", "Oil Refinery", "Oil barrels can be refined into fuel and diesel.", {
    id: ["Oil Refinery: cari bangunannya di perjalanan", "Barrel minyak: olah di sana menjadi fuel dan diesel"], en: ["Oil Refinery: find the building on your trip", "Oil barrels: refine them there into fuel and diesel"] }],
  ["2026-11-22T01:45:00Z", "Thanksgiving 2026", "Timothy datang dengan jenis quest baru: carikan barangnya untuk hadiah Thanksgiving.", "Thanksgiving 2026", "Timothy arrived with a new type of quest: find his items for a Thanksgiving reward."],
  ["2026-11-14T21:45:00Z", "Penjara", "Penjara terbengkalai yang bisa muncul di perjalanan.", "Prison", "An abandoned prison you may stumble upon.", {
    id: ["Landmark: penjara kosong, tapi berbahaya di dalamnya", "Lainnya: barang baru dan perbaikan kenyamanan"], en: ["Landmark: an abandoned prison with dangers inside", "Also: new items and quality of life changes"] }],
  ["2026-11-07T21:45:00Z", "Quest Demo Dan", "Bantu Demo Dan mencari barang untuk mobil baru. Ada juga wanted poster.", "Demo Dan's quest", "Track down items for Demo Dan to earn a new car. Wanted posters arrived too."],
  ["2026-10-31T21:00:00Z", "Halloween 2026, Part 3", "Kabin baru yang seram, cuaca seram, dan tampilan baru untuk storage.", "Halloween 2026, Part 3", "A spooky new cabin, spooky weather, and a refreshed look for storage."],
  ["2026-10-24T23:40:00Z", "Halloween 2026, Part 2", "Toko event Halloween, gua kerangka, class baru, dan kelelawar.", "Halloween 2026, Part 2", "A Halloween event shop, skeleton caverns, new classes and a bat."],
  ["2026-10-17T23:15:00Z", "Halloween 2026", "Biome dan boss Halloween dengan mata uangnya sendiri.", "Halloween 2026", "A Halloween biome and boss with their own currency.", {
    id: ["Biome Halloween: area baru dengan boss baru", "Mata uang Halloween: ditukar dengan berbagai hadiah", "Kendaraan: motor baru"], en: ["Halloween biome: a new area with a new boss", "Halloween currency: spent on all kinds of rewards", "Vehicle: a new motorcycle"] }],
  ["2026-10-10T23:20:00Z", "Sepeda", "Jenis kendaraan baru yang bisa ditemukan di perjalanan.", "Bicycle", "A new type of vehicle you can find on your trip."],
  ["2026-10-04T03:00:00Z", "Season 16: Horizon", "Season bertema perjalanan jauh.", "Season 16: Horizon", "A season about new roads and endless horizons.", {
    id: ["Kendaraan: sampai 3 yang baru, termasuk pesawat", "Hadiah: berbagai barang baru"], en: ["Vehicles: up to 3 new ones, including a plane", "Rewards: a variety of new items"] }],
  ["2026-09-27T00:00:00Z", "Limited Shop", "Toko event dengan mata uang dan mobil baru, plus fitur ping.", "Limited Shop", "An event shop with its own currency and a new car, plus pinging."],
  ["2026-09-20T00:30:00Z", "Mystery Merchant", "Pedagang misterius yang mengajakmu bermain, dan satu class baru.", "Mystery Merchant", "A mysterious merchant who has a game to play, and a new class."],
  ["2026-09-13T09:00:00Z", "Ayam dan klakson", "Ayam ikut berkeliaran, mobil punya klakson, dan ada bank yang bisa dirampok.", "Chickens and car horns", "Chickens joined the animals, cars got horns, and there is a bank to rob."],
  ["2026-09-06T00:15:00Z", "Werewolf", "Werewolf di Hunting Cabin, dan memancing dirombak.", "Werewolf", "A Werewolf at the Hunting Cabin, and a fishing overhaul."],
  ["2026-08-30T07:00:00Z", "Quest nelayan", "Selesaikan semua tugas nelayan untuk mobil baru.", "The fisherman's quest", "Complete every task for the fisherman to earn a new car."],
  ["2026-08-23T02:15:00Z", "Sandy Springs dan memancing", "Biome baru tempat memancing dimulai.", "Sandy Springs and fishing", "A new biome, and the start of fishing.", {
    id: ["Sandy Springs: biome baru sesudah Red Sand", "Memancing: ada badge untuk 100 ikan dan untuk Great White Shark", "Fisherman Phil: memberi quest, dengan badge untuk 25 quest"], en: ["Sandy Springs: a new biome after Red Sand", "Fishing: badges for 100 fish and for a Great White Shark", "Fisherman Phil: hands out quests, with a badge for 25 of them"] }],
  ["2026-08-16T02:30:00Z", "Crate mobil sport", "Crate dengan mobil sport baru, dan landmark baru di padang rumput.", "Sports car crate", "A crate with a new sports car, and a new landmark in the plains."],
  ["2026-08-09T00:30:00Z", "Dua class dan mutant baru", "Dua class lagi, mutant baru, dan leaderboard.", "Two classes and a new mutant", "Two more classes, a new mutant, and leaderboards."],
  ["2026-08-02T07:00:00Z", "Season 15: Octane", "Season bertema tenaga besar, dengan event jalan baru.", "Season 15: Octane", "A high-octane season with a new road event.", {
    id: ["Kendaraan: sampai 3 yang baru, termasuk helikopter", "Hadiah: berbagai barang baru"], en: ["Vehicles: up to 3 new ones, including a helicopter", "Rewards: a variety of new items"] }],
  ["2026-07-26T01:15:00Z", "Scrap Yard", "Tempat rongsokan yang bisa memunculkan berbagai kendaraan, termasuk dirt bike.", "Scrap Yard", "A yard that can spawn a variety of vehicles, including a dirt bike."],
  ["2026-07-19T01:10:00Z", "Tambahan Hardcore", "Mini boss dan bangunan jalan baru untuk mode Hardcore.", "Hardcore additions", "Mini bosses and new road prefabs for Hardcore mode."],
  ["2026-07-12T02:20:00Z", "Hardcore Mode", "Mode yang jauh lebih berat.", "Hardcore Mode", "A much harsher challenge.", {
    id: ["Tantangan: persediaan lebih sedikit dan musuh lebih kuat", "Badge: 5 badge khusus, dari menempuh 25.000 meter sampai menyelesaikan Fort Ironpass", "Kendaraan: satu mobil baru"], en: ["Challenge: fewer supplies and stronger enemies", "Badges: 5 of its own, from travelling 25,000 meters to completing Fort Ironpass", "Vehicle: one new car"] }],
  ["2026-07-05T01:15:00Z", "Doomsday bunker", "Lokasi baru di suatu tempat sesudah Fort Ironpass, dan trailer dengan turret.", "Doomsday bunker", "A new location somewhere past Fort Ironpass, and a turret trailer."],
  ["2026-06-28T02:45:00Z", "Broadcaster Bob", "Boss baru di gurun, di dalam bangunannya sendiri.", "Broadcaster Bob", "A new boss in the Desert, inside his own building."],
  ["2026-06-21T01:45:00Z", "Biome pertama: Red Sand", "Awal dari sistem biome.", "The first biome: Red Sand", "The start of the biome system.", {
    id: ["Red Sand: biome gurun merah", "Isi: hewan, mutant, bangunan, dan barang baru"], en: ["Red Sand: a red desert biome", "Contents: a new animal, mutant, prefab and item"] }],
  ["2026-06-14T00:55:00Z", "Emote dan Juggernaut", "Emote pertama, dan class Juggernaut.", "Emotes and Juggernaut", "The first emotes, and the Juggernaut class."],
  ["2026-06-07T01:15:00Z", "Class dan jenis peluru", "Dua class baru, dan peluru senjata dibagi menjadi beberapa jenis.", "Classes and ammo types", "Two new classes, and weapon ammo now comes in different types."],
  ["2026-05-31T07:05:00Z", "Season 14: Torque", "Season bertema tenaga, bukan presisi.", "Season 14: Torque", "A season built for power, not precision.", {
    id: ["Kendaraan: sampai 3 yang baru, termasuk APC militer", "Hadiah: berbagai barang baru"], en: ["Vehicles: up to 3 new ones, including a military APC", "Rewards: a variety of new items"] }],
  ["2026-05-24T06:35:00Z", "Classes Update", "Class pertama, untuk memulai perjalanan dengan bekal berbeda.", "Classes Update", "The first classes, for starting a trip with different gear.", {
    id: ["Class: 6 yang pertama", "Gunanya: memberi barang awal atau buff yang berbeda"], en: ["Classes: the first 6", "What they do: give different starting items or buffs"] }],
  ["2026-05-17T06:35:00Z", "Crate gaya lama", "Crate kembali dengan mobil sport baru, dan ada variasi kuda.", "Old style crates", "Crates returned with a new sports car, and horses got new variants."],
  ["2026-05-10T10:30:00Z", "Quest Collector Carl", "Selesaikan semua tugas Collector Carl untuk mobil baru. Kuda juga ditambahkan.", "Collector Carl's quest", "Complete every task for Collector Carl to earn a new car. Horses were added too."],
  ["2026-05-03T06:30:00Z", "Weekly Quests", "Quest mingguan kembali dengan sistem baru, dan memberi Shards.", "Weekly Quests", "Weekly quests returned with a new system that pays Shards."],
  ["2026-04-26T09:45:00Z", "Shards", "Mata uang baru, dan quest harian dirombak.", "Shards", "A new currency, and reworked daily quests.", {
    id: ["Shards: mata uang baru dengan tokonya sendiri", "Daily Quest: dirombak total", "Kendaraan: satu mobil baru"], en: ["Shards: a new currency with its own shop", "Daily Quests: fully reworked", "Vehicle: one new car"] }],
  ["2026-04-19T06:00:00Z", "Armour", "Barang pelindung baru, dan quest dengan hadiah mobil.", "Armour", "New armour items, and a quest with a car as the reward."],
  ["2026-04-12T07:20:00Z", "Gun Shop", "Toko senjata baru, dan cara menjual serta membidik diperbaiki.", "Gun Shop", "A new Gun Shop, plus better selling and aiming."],
  ["2026-04-05T07:15:00Z", "Easter dan Season 13: Velocity", "Event Paskah dan season baru di hari yang sama.", "Easter and Season 13: Velocity", "An Easter event and a new season on the same day.", {
    id: ["Easter: kumpulkan mata uang Paskah untuk toko event-nya", "Season 13: sampai 3 kendaraan, termasuk jet tempur"], en: ["Easter: collect Easter currency for the event shop", "Season 13: up to 3 vehicles, including a fighter jet"] }],
  ["2026-03-29T05:20:00Z", "Fire Mutant", "Mutant api, dan karakter baru yang memberi mobil kalau tugasnya selesai.", "Fire Mutant", "A fire mutant, and a new character who gives you a car for finishing his tasks."],
  ["2026-03-22T04:10:00Z", "Animals", "Hewan mulai berkeliaran di gurun dan padang rumput.", "Animals", "Animals now roam the desert and plains.", {
    id: ["Hewan: kelihatannya jinak, tapi tetap waspada", "Lainnya: quest barang dan bangunan baru"], en: ["Animals: they may seem friendly, but watch out", "Also: an item quest and new prefabs"] }],
  ["2026-03-15T07:50:00Z", "St Patrick's 2026", "Kumpulkan Clover untuk toko event, dan kalahkan Leprechaun jahat.", "St Patrick's 2026", "Collect Clovers for the event shop, and defeat an evil Leprechaun."],
  ["2026-03-08T06:35:00Z", "Kyron Crate", "Crate dengan mobil sport baru, dibuka lewat quest. Statistik pemain juga ditambahkan.", "Kyron Crate", "A crate with a new sports car, unlocked through quests. Player stats arrived too."],
  ["2026-03-01T08:00:00Z", "Quest traktor", "Perbaiki traktor rusak di gudang tua, dan traktornya jadi milikmu.", "Tractor quest", "Restore a broken tractor in an old barn and it is yours to keep."],
  ["2026-02-22T09:45:00Z", "Fort Ironpass", "Landmark di 35.000 meter.", "Fort Ironpass", "A landmark at 35,000 meters.", {
    id: ["Lokasi: di gurun, pada 35.000 meter", "Rintangan: pangkalan yang sudah dikuasai musuh, dengan terowongan terkunci", "Hadiah: mobil baru untuk yang mendapat keempat badge-nya"], en: ["Location: in the desert, at 35,000 meters", "Obstacle: an overrun base with a locked tunnel", "Reward: a new car for unlocking all 4 of its badges"] }],
  ["2026-02-15T02:45:00Z", "Ion Crate", "Kumpulkan Ion Credits untuk supercar listrik. Ada juga airbase dan pesawat baru.", "Ion Crate", "Earn Ion Credits for an electric supercar. An airbase and a new plane arrived too."],
  ["2026-02-08T07:50:00Z", "Quest campervan", "Nerdy Nathan kembali, dan hadiahnya sebuah campervan.", "Campervan quest", "Nerdy Nathan returned, with a campervan as the reward."],
  ["2026-02-01T07:20:00Z", "Season 12: Overdrive", "Season bertema mobil ringan dan cepat.", "Season 12: Overdrive", "A season of lightweight builds and high speed.", {
    id: ["Kendaraan: sampai 3 yang baru, termasuk dune buggy dengan LMG", "Hadiah: berbagai barang baru"], en: ["Vehicles: up to 3 new ones, including a dune buggy with an LMG", "Rewards: a variety of new items"] }],
  ["2026-01-25T07:55:00Z", "Delayed Delivery", "Ambil barang dari truk yang kecelakaan dan antar ke sosok misterius.", "Delayed Delivery", "Scavenge a crashed semi truck and deliver its goods to a mysterious figure."],
  ["2026-01-18T12:10:00Z", "Satellite", "Landmark di 30.000 meter.", "Satellite", "A landmark at 30,000 meters.", {
    id: ["Lokasi: di gurun, pada 30.000 meter", "Rintangan: piringan satelit terbengkalai yang tidak punya listrik, tapi masih bisa diperbaiki", "Hadiah: kendaraan baru untuk yang mendapat keempat badge-nya"], en: ["Location: in the desert, at 30,000 meters", "Obstacle: an abandoned satellite dish with no power that can still be repaired", "Reward: a new vehicle for completing all 4 of its badges"] }],
  ["2026-01-11T07:30:00Z", "Scrap Scavenger 2026", "Kumpulkan komponen di jalan dan tukar scrap dengan hadiah, termasuk mobil baru.", "Scrap Scavenger 2026", "Collect components along the road and trade the scrap for rewards, including a new car."],
  ["2026-01-04T08:00:00Z", "Badge Scavenger", "Dapatkan keempat badge baru untuk satu kendaraan.", "Badge Scavenger", "Complete all 4 new badges for a vehicle."],
  ["2025-12-28T06:50:00Z", "Quest tahun baru", "Cari kembang api yang hilang di seluruh dunia gamenya.", "New Year's quest", "Track down missing fireworks across the world."],
  ["2025-12-21T08:30:00Z", "Christmas 2025", "Kumpulkan Candy Cane untuk hadiah Natal.", "Christmas 2025", "Earn Candy Canes for festive rewards."],
  ["2025-12-14T09:05:00Z", "Advent Calendar 2025", "Hadiah harian menjelang Natal, dan quest mobil bertema Natal.", "Advent Calendar 2025", "Daily rewards before Christmas, and a festive car quest."],
  ["2025-12-07T09:15:00Z", "Christmas Kei", "Kumpulkan semua komponen truk Kei Natal yang rusak, dan truknya jadi milikmu.", "Christmas Kei", "Help rebuild a broken down festive Kei truck and it is yours."],
  ["2025-11-30T06:30:00Z", "Season 11: Interceptor", "Season bertema kejar-kejaran.", "Season 11: Interceptor", "A season of high speed pursuits.", {
    id: ["Kendaraan: sampai 3 yang baru, termasuk motor terbang", "Hadiah: berbagai barang baru"], en: ["Vehicles: up to 3 new ones, including a flying motorbike", "Rewards: a variety of new items"] }],
  ["2025-11-23T05:25:00Z", "Quiet in the Library", "Bersihkan perpustakaan dari mutant dan pecahkan teka-tekinya.", "Quiet in the Library", "Clear the mutants out of a library and solve its puzzle."],
  ["2025-11-16T08:00:00Z", "Mutant Roundup", "Kalahkan mutant, antar, lalu tukar dengan hadiah.", "Mutant Roundup", "Defeat mutants, deliver them, and earn rewards."],
  ["2025-11-09T06:35:00Z", "Marc's Barn", "Cari gudang di gurun, buka pintunya, dan bawa pulang mobilnya.", "Marc's Barn", "Find a barn in the Desert, unlock its doors, and earn a car."],
  ["2025-11-02T07:10:00Z", "Drive Addict", "Mobil baru untuk yang memenuhi syarat badge barunya.", "Drive Addict", "A new car for meeting the new badge's requirements."],
  ["2025-10-26T04:30:00Z", "Halloween 2025, Part 2", "Lima badge Halloween untuk satu mobil, dan trick or treat.", "Halloween 2025, Part 2", "Five Halloween badges for a car, plus trick or treating."],
  ["2025-10-19T08:10:00Z", "Halloween 2025", "Reward track Halloween untuk waktu terbatas.", "Halloween 2025", "A limited Halloween reward track."],
  ["2025-10-12T10:40:00Z", "Scrap Scavenger kembali", "Hadiah scrap yang diperbarui, termasuk mobil baru.", "Scrap Scavenger returns", "Refreshed scrap rewards, including a brand new car."],
  ["2025-10-05T08:00:00Z", "The Rust Pot", "Quest mobil dengan landmark baru.", "The Rust Pot", "A car quest with new landmarks."],
  ["2025-09-28T04:25:00Z", "Route 66", "Quest mobil baru dan beberapa fitur tambahan.", "Route 66", "A new car quest and a few extra features."],
  ["2025-09-21T06:55:00Z", "Lost Letter", "Antar surat dari kantor pos tua. Fitur medis juga ditambahkan.", "Lost Letter", "Deliver a letter from an old post office. Medical features arrived too."],
  ["2025-09-14T05:20:00Z", "Scrap Scavenger 5", "Kumpulkan scrap untuk mobil baru dan hadiah lain.", "Scrap Scavenger 5", "Collect scrap for a brand new car and other rewards."],
  ["2025-09-07T01:35:00Z", "Through the Ashes", "Bakar tumpukan kotak di bangunan tua untuk menemukan mobil.", "Through the Ashes", "Burn through the boxes in an old building to uncover a car."],
  ["2025-08-31T08:15:00Z", "Season 10: Skyline", "Season bertema ketinggian.", "Season 10: Skyline", "A season about rising above it all.", {
    id: ["Kendaraan: sampai 3 yang baru, termasuk helikopter militer", "Hadiah: berbagai barang baru"], en: ["Vehicles: up to 3 new ones, including a military helicopter", "Rewards: a variety of new items"] }],
  ["2025-08-24T05:40:00Z", "Scrap Scavenger 4", "Quest scrap dengan hadiah baru dan beberapa fitur tambahan.", "Scrap Scavenger 4", "The scrap quest with new rewards and a few new features."],
  ["2025-08-17T07:20:00Z", "Retro Retrieval", "Cari CD langka milik seorang kolektor.", "Retro Retrieval", "Track down a collector's rare CDs."],
  ["2025-08-10T08:30:00Z", "Food Truck Frenzy", "Kalahkan mutant, kumpulkan komponennya, dan perbaiki food truck.", "Food Truck Frenzy", "Clear out the mutants, gather the parts, and restore a food truck."],
  ["2025-08-03T07:45:00Z", "Roadside Finds", "Bangunan baru yang muncul di pinggir jalan.", "Roadside Finds", "New buildings that appear along your journey."],
  ["2025-07-27T08:10:00Z", "Scrap Scavenger 3", "Quest scrap dengan hadiah yang semuanya baru.", "Scrap Scavenger 3", "The scrap quest with brand new rewards."],
  ["2025-07-20T05:15:00Z", "Cargo Run", "Antar paket mencurigakan ke tujuannya.", "Cargo Run", "Deliver a suspicious package to its destination."],
  ["2025-07-13T07:00:00Z", "Scrap Scavenger 2", "Quest scrap yang diperbarui, dengan kendaraan sebagai hadiahnya.", "Scrap Scavenger 2", "A refreshed scrap quest with a vehicle as the reward."],
  ["2025-07-06T05:15:00Z", "Season 9: Retro-Future", "Season bertema masa depan versi zaman dulu.", "Season 9: Retro-Future", "A season of the future as imagined decades ago.", {
    id: ["Kendaraan: sampai 3 yang baru, termasuk mobil yang bisa terbang", "Hadiah: berbagai barang baru"], en: ["Vehicles: up to 3 new ones, including a car that can drive or fly", "Rewards: a variety of new items"] }],
  ["2025-06-29T01:30:00Z", "Quest harian dan mingguan", "Quest harian dirombak, dan quest mingguan pertama ditambahkan.", "Daily and weekly quests", "Daily quests were reworked, and the first weekly quests were added."],
  ["2025-06-22T04:10:00Z", "Taxi Service", "Antar penumpang mencurigakan tanpa banyak bertanya.", "Taxi Service", "Drive a suspicious passenger without asking any questions."],
  ["2025-06-15T05:30:00Z", "Junk Hunt", "Kumpulkan rongsokan untuk kendaraan vintage.", "Junk Hunt", "Collect junk to earn a vintage vehicle."],
  ["2025-06-08T05:00:00Z", "Pocket Change", "Carikan barang Cole the Cabbie yang hilang.", "Pocket Change", "Find the things Cole the Cabbie has lost."],
  ["2025-06-01T05:15:00Z", "Salvager", "Kumpulkan rongsokan untuk truk mirip Kei.", "Salvager", "Collect junk to earn a Kei truck like vehicle."],
  ["2025-05-25T04:20:00Z", "The Dropoff", "Cari semua potongan yang tersebar sebelum menyerahkannya.", "The Dropoff", "Find all the scattered pieces before the handoff."],
  ["2025-05-18T05:30:00Z", "Scrap Scavenger pertama", "Awal dari quest menukar rongsokan dengan hadiah.", "The first Scrap Scavenger", "The start of quests that trade junk for rewards."],
  ["2025-05-11T05:45:00Z", "Season 8: Ace", "Season bertema kemenangan.", "Season 8: Ace", "A season built for victory.", {
    id: ["Kendaraan: sampai 3 yang baru, termasuk pesawat tempur kuno bersenapan mesin", "Hadiah: berbagai barang baru"], en: ["Vehicles: up to 3 new ones, including a vintage fighter plane with machine guns", "Rewards: a variety of new items"] }],
  ["2025-05-04T04:15:00Z", "Disguised Drop", "Pengantaran yang menyembunyikan sesuatu.", "Disguised Drop", "A delivery that hides something."],
  ["2025-04-27T03:45:00Z", "Wasteland Workshop", "Kumpulkan komponen untuk merakit senjata yang lebih kuat.", "Wasteland Workshop", "Scavenge components to craft an enhanced weapon."],
  ["2025-04-13T04:15:00Z", "Repairs Required", "Cari komponen yang hilang dan perbaiki kendaraannya.", "Repairs Required", "Collect the missing parts and restore the ride."],
  ["2025-04-06T05:00:00Z", "Express Delivery", "Antar tas sebelum waktunya habis. Storage juga diperbaiki.", "Express Delivery", "Make the drop before time runs out. Storage was improved too."],
  ["2025-03-29T23:30:00Z", "Season 7: Havoc", "Season pass dengan gaya baru.", "Season 7: Havoc", "A season pass in a brand new style.", {
    id: ["Kendaraan: termasuk pikap lapis baja dengan senjata terpasang", "Hadiah: berbagai barang baru"], en: ["Vehicles: including a rugged armored pickup with a mounted gun", "Rewards: a variety of new items"] }],
  ["2025-03-13T23:00:00Z", "The Highlands", "Dunia baru di luar gurun dan padang rumput.", "The Highlands", "A new world beyond the desert and the grass.", {
    id: ["Medan: hutan tinggi, tambang dalam, dan salju", "Waktu: keluar bersamaan dengan The Hunt: Mega Edition dari Roblox"], en: ["Terrain: towering forests, deep mines and snow", "Timing: released alongside Roblox's The Hunt: Mega Edition"] }],
  ["2025-03-09T05:50:00Z", "Bus Breakout", "Bebaskan bus sekolah tua yang terkunci, dan busnya jadi milikmu.", "Bus Breakout", "Set a locked old school bus free and keep it."],
  ["2025-03-02T03:45:00Z", "Blood Moon", "Malam berbahaya saat mata mutant menyala merah.", "Blood Moon", "A dangerous night when mutant eyes glow red."],
  ["2025-02-23T04:40:00Z", "Season 6: Vanguard", "Season bertema militer.", "Season 6: Vanguard", "A season about leading the charge.", {
    id: ["Kendaraan: 6 yang baru, termasuk gunship dan jip militer", "Hadiah: berbagai barang baru"], en: ["Vehicles: 6 new ones, including an airborne gunship and an army jeep", "Rewards: plenty of new items"] }],
  ["2025-02-16T05:15:00Z", "Cosmic Invasion", "Bangunan dan barang bertema alien, dengan crate Free dan Xeno.", "Cosmic Invasion", "Alien-themed places and items, with the Free and Xeno crates."],
  ["2025-02-09T04:00:00Z", "Project Oblivion", "Tempat peluncuran roket rahasia yang sudah terbengkalai.", "Project Oblivion", "A top-secret launch site, now a ghost of its past.", {
    id: ["Landmark: ada di padang rumput", "Isi: barang baru, mutant, dan banyak rahasia"], en: ["Landmark: found in the plains", "Contents: new items, mutants and lots of secrets"] }],
  ["2025-02-02T07:00:00Z", "Motel Mystery", "Motel terbengkalai dengan boss baru dan mobil sebagai hadiahnya.", "Motel Mystery", "An abandoned motel with a new boss and a car as the reward."],
  ["2025-01-26T04:00:00Z", "Lunar New Year 2025", "Checkpoint baru untuk Tahun Ular.", "Lunar New Year 2025", "A new checkpoint for the Year of the Snake."],
  ["2025-01-19T04:00:00Z", "Season 5: Armageddon", "Season bertema akhir zaman.", "Season 5: Armageddon", "A season to drive like there's no tomorrow.", {
    id: ["Kendaraan: 6 mobil, termasuk tank dan mobil mata-mata", "Jadwal: developer menjanjikan season baru tiap bulan"], en: ["Vehicles: 6 cars, including a Tank and a Spy Car", "Schedule: the developer promised new seasons every month"] }],
  ["2024-12-15T00:00:00Z", "The Gifting", "Event Natal pertama dengan dunia bertema Natal dan Christmas Coins.", "The Gifting", "The first Christmas event, with a festive world and Christmas Coins."],
  ["2024-10-20T03:00:00Z", "The Hallow", "Event Halloween pertama.", "The Hallow", "The first Halloween event."],
  ["2024-09-22T01:00:00Z", "The Dunes", "Dunia baru yang dibuka bersama di lobby.", "The Dunes", "A new world that players gathered in the lobby for."],
];

export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: { id: "Landmark, Boss & Season", en: "Landmarks, Bosses & Seasons" },
    update: {
      id: "Semua update A Dusty Trip sejak September 2024: event Natal, season, biome, landmark, dan quest mobilnya. Diringkas dari event resminya di Roblox.",
      en: "Every A Dusty Trip update since September 2024: Christmas events, seasons, biomes, landmarks and car quests. Summarised from its official Roblox events.",
    },
    panduan: {
      id: "Apa yang ada di tiap jarak, semua boss dan tempatnya, quest yang memberi kendaraan, dan badge yang paling jarang.",
      en: "What waits at every distance, all bosses and where they are, quests that give vehicles, and the rarest badges.",
    },
  },
  diperbarui: "2026-12-20T04:20:00Z",
  ringkas: {
    id: "A Dusty Trip adalah game berkendara dan bertahan hidup di Roblox dari Jandel's Road Trip. Kamu menyusuri gurun sejauh mungkin, mencari barang di bangunan pinggir jalan, dan melawan mutant. Gamenya dibuat Februari 2024 dan sudah dikunjungi 2,6 miliar kali. Kodenya memberi Dusty Coins, tapi sudah lama tidak ada yang baru.",
    en: "A Dusty Trip is a driving and survival game on Roblox by Jandel's Road Trip. You travel the desert as far as you can, search roadside buildings for items, and fight mutants. It was created in February 2024 and has passed 2.6 billion visits. Its codes give Dusty Coins, but there has not been a new one for a long time.",
  },
  mendatang: [
    {
      sampai: "2026-12-27T08:00:00Z",
      id: ["Update berikutnya 27 Desember, 13.00 WIB", "Isinya masih dirahasiakan di event resminya."],
      en: ["The next update is on 27 December, 06:00 UTC", "The official event still keeps its contents secret."],
    },
  ],
  ejaan: [
    { kode: "BROKEN-CARS28", id: "ada tanda hubung di tengah, dan angka 28 di belakang", en: "a hyphen in the middle and the number 28 at the end" },
    { kode: "S7GONESOON", id: "huruf S, angka 7, lalu GONESOON disambung", en: "the letter S, the number 7, then GONESOON, all joined together" },
    { kode: "DustyCoins1", id: "huruf D dan C besar, diakhiri angka 1", en: "a capital D and C, ending with the number 1" },
  ],
  ditolak: {
    id: "Salin kodenya persis, termasuk tanda hubung di BROKEN-CARS28. Kode lama seperti S7-HAVOC dan 20EASTER25 sudah tidak berlaku.",
    en: "Copy the code exactly, including the hyphen in BROKEN-CARS28. Older codes such as S7-HAVOC and 20EASTER25 no longer work.",
  },
  angka: [
    {
      judul: t("Yang ada di tiap jarak", "What is at each distance"),
      ket: t("Dari badge dan catatan update resminya.", "From the official badges and update notes."),
      baris: [
        { nama: t("5.000 meter", "5,000 meters"), id: "Sungai, di map Grass.", en: "The River, on the Grass map." },
        { nama: t("10.000 meter", "10,000 meters"), id: "Hutan.", en: "The Forest." },
        { nama: t("15.000 meter", "15,000 meters"), id: "Terowongan yang harus kamu lewati sampai keluar.", en: "The Tunnel, which you have to escape." },
        { nama: t("25.000 meter", "25,000 meters"), id: "Ghost Town, di map Desert. Membersihkannya memberi badge Ghostbusters!.", en: "The Ghost Town, on the Desert map. Clearing it gives the Ghostbusters! badge." },
        { nama: t("30.000 meter", "30,000 meters"), id: "Satellite, di gurun. Piringan satelitnya mati listrik dan perlu diperbaiki.", en: "The Satellite, in the desert. The dish has no power and needs repairing." },
        { nama: t("35.000 meter", "35,000 meters"), id: "Fort Ironpass, di gurun. Terowongan terkuncinya menghalangi jalan.", en: "Fort Ironpass, in the desert. Its locked tunnel blocks your path." },
        { nama: t("Sesudah itu", "Beyond that"), id: "Doomsday bunker, di suatu tempat sesudah Fort Ironpass. Jaraknya tidak disebut developer.", en: "A doomsday bunker, somewhere past Fort Ironpass. The developer did not give a distance." },
      ],
    },
    {
      judul: t("Sejauh apa pemain sampai", "How far players get"),
      ket: t("Jumlah pemain yang punya badge jarak pada 20 Desember 2026. Badge 25.000 meter ke atas baru ada sejak April 2026, jadi angkanya jauh lebih kecil.", "Players who had each distance badge on 20 December 2026. The badges for 25,000 meters and up only arrived in April 2026, so their numbers are much lower."),
      baris: JARAK.map(([m, n]) => ({ nama: t(`${m.toLocaleString("id-ID")} meter`, `${m.toLocaleString("en-US")} meters`), id: `${jumlah(n, true)} pemain.`, en: `${jumlah(n, false)} players.` })),
    },
    {
      judul: t("Semua boss dan tempatnya", "Every boss and where to find it"),
      ket: t("Diurutkan dari yang paling sering dikalahkan, menurut jumlah pemilik badge-nya pada 20 Desember 2026.", "Sorted by how often they are beaten, based on badge owners on 20 December 2026."),
      baris: BOSS.map(([nama, n, id, en]) => ({ nama, id: `${id} Dikalahkan ${jumlah(n, true)} pemain.`, en: `${en} Beaten by ${jumlah(n, false)} players.` })),
    },
    {
      judul: t("Quest yang memberi kendaraan", "Quests that reward a vehicle"),
      ket: t("Developer tidak menulis mana yang masih bisa diambil sekarang. Yang ditandai waktu terbatas di badge-nya cuma Volsen S.", "The developer does not say which of these are still available. Only the Volsen S is marked as limited time on its badge."),
      baris: [
        { nama: "Fort Ironpass", id: "Dapatkan keempat badge di landmark 35.000 meter.", en: "Unlock all 4 badges at the 35,000 meter landmark." },
        { nama: "Satellite", id: "Dapatkan keempat badge di landmark 30.000 meter.", en: "Complete all 4 badges at the 30,000 meter landmark." },
        { nama: t("Traktor", "Tractor"), id: "Cari gudang tua di perjalanan, lalu perbaiki traktor di dalamnya.", en: "Find the old barn on your journey and restore the tractor inside." },
        { nama: "Marc's Barn", id: "Cari gudangnya di gurun, buka pintunya, dan bersihkan isinya.", en: "Find the barn in the Desert, unlock its doors and clear it out." },
        { nama: "Campervan", id: "Selesaikan semua tugas Nerdy Nathan.", en: "Complete every task for Nerdy Nathan." },
        { nama: t("Kantor pos tua", "Old post office"), id: "Ambil barang di dalamnya dan antar ke tujuan.", en: "Pick up what is inside and deliver it." },
        { nama: t("Bus sekolah", "School bus"), id: "Bebaskan bus tua yang terkunci.", en: "Set the locked old bus free." },
        { nama: t("Bangunan penuh kotak", "The building full of boxes"), id: "Bakar tumpukan kotaknya untuk menemukan kunci mobil.", en: "Burn the boxes to find the key to the car." },
        { nama: "Volsen S", id: "Hadiah quest Demo Dan, waktu terbatas.", en: "The reward from Demo Dan's limited time quest." },
      ],
    },
    {
      judul: t("Semua season dan kendaraannya", "Every season and its vehicles"),
      ket: t("Sejak 2025, dari yang terbaru. Satu season sekarang bertahan sekitar dua bulan.", "Since 2025, newest first. A season now lasts about two months."),
      baris: SEASON.map(([n, nama, bln, mon, id, en]) => ({ nama: `Season ${n}: ${nama}`, id: `${bln}. ${id}`, en: `${mon}. ${en}` })),
    },
    {
      judul: t("Badge yang paling jarang", "The rarest badges"),
      ket: t("Di luar badge event, dengan jumlah pemiliknya pada 20 Desember 2026.", "Apart from event badges, with the number of owners on 20 December 2026."),
      baris: LANGKA.map(([nama, n, id, en]) => ({ nama, id: `${id} Dimiliki ${jumlah(n, true)} pemain.`, en: `${en} Owned by ${jumlah(n, false)} players.` })),
    },
    {
      judul: t("Mode dan class", "Gamemodes and classes"),
      ket: t("Semuanya baru ada sejak pertengahan 2026.", "All of these have only existed since mid-2026."),
      baris: [
        { nama: "Class", id: "Dibeli untuk mendapat barang awal atau buff yang berbeda. Mulai dengan 6 class pada Mei 2026, lalu terus bertambah, termasuk Juggernaut.", en: "Bought for different starting items or buffs. They began with 6 in May 2026 and more keep coming, including the Juggernaut." },
        { nama: "Hardcore", id: "Persediaan lebih sedikit, musuh lebih kuat, dan ada mini boss. Punya 5 badge sendiri.", en: "Fewer supplies, stronger enemies and mini bosses. It has 5 badges of its own." },
        { nama: "Whiteout", id: "Mode bertahan hidup musim dingin sejak Desember 2026, dengan Krampus sebagai boss.", en: "A winter survival mode since December 2026, with Krampus as its boss." },
      ],
    },
    {
      judul: t("Dunia dan biome", "Worlds and biomes"),
      ket: t("Biome muncul di tengah perjalanan, sedangkan dunia adalah map tersendiri.", "Biomes show up during a trip, while worlds are maps of their own."),
      baris: [
        { nama: "Desert", id: "Map gurun, dengan landmark sampai 35.000 meter dan sesudahnya.", en: "The desert map, with landmarks up to 35,000 meters and beyond." },
        { nama: "Grass", id: "Map padang rumput, dengan Diner, Bunker, dan Powerplant.", en: "The plains map, with the Diner, the Bunker and the Powerplant." },
        { nama: "The Dunes", id: "Dunia baru dari September 2024.", en: "A new world from September 2024." },
        { nama: "The Highlands", id: "Dunia dari Maret 2025, dengan hutan tinggi, tambang dalam, dan salju.", en: "A world from March 2025, with towering forests, deep mines and snow." },
        { nama: "Red Sand", id: "Biome pertama, sejak Juni 2026, dengan hewan dan mutant sendiri.", en: "The first biome, since June 2026, with its own animal and mutant." },
        { nama: "Sandy Springs", id: "Biome untuk memancing, sejak Agustus 2026.", en: "The fishing biome, since August 2026." },
        { nama: t("Biome salju", "Snow biome"), id: "Dari update Natal, 19 Desember 2026.", en: "From the Christmas update on 19 December 2026." },
      ],
    },
  ],
  sumberUpdate: {
    url: "https://www.roblox.com/games/16389395869/a-dusty-trip",
    id: ["Diringkas dari event resmi A Dusty Trip di", "halaman gamenya di Roblox"],
    en: ["Summarised from A Dusty Trip's official events on its", "Roblox game page"],
  },
  update: UPDATE.map(([waktu, jId, iId, jEn, iEn, rincian]) => ({ waktu, kode: [], ...(rincian ? { besar: true, rincian } : {}), id: [jId, iId], en: [jEn, iEn] })),
  lain: [
    {
      soal: "kode",
      id: ["Tidak ada kode baru sejak Mei 2025", "Ketujuh kode yang kami catat keluar antara 1 April dan 28 Mei 2025. Tiga di antaranya masih tercatat aktif, dan semuanya memberi Dusty Coins. Jadi berhati-hatilah dengan daftar yang mengaku punya kode baru."],
      en: ["No new codes since May 2025", "All seven codes we have on record came out between 1 April and 28 May 2025. Three are still listed as active, and they all give Dusty Coins. So be careful with lists that claim to have new ones."],
    },
    {
      soal: "update",
      id: ["Update keluar setiap minggu", "Sejak akhir April 2025 jedanya tidak pernah lebih dari 8 hari. Dalam waktu Indonesia, updatenya hampir selalu jatuh di hari Minggu."],
      en: ["A new update every week", "Since late April 2025 there has never been a gap of more than 8 days. Updates land late on Saturday or on Sunday, UTC."],
    },
    {
      id: ["Tekan R untuk menyalakan mesin", "Ini petunjuk pertama di deskripsi resminya."],
      en: ["Press R to start the engine", "It is the very first line of the official description."],
    },
    {
      id: ["Cara mendapat Shards", "Shards datang dari quest harian dan mingguan, dan punya tokonya sendiri. Sistem ini ada sejak April 2026."],
      en: ["How to get Shards", "Shards come from daily and weekly quests and have their own shop. The system has been around since April 2026."],
    },
    {
      id: ["Olah minyak jadi bahan bakar", "Barrel minyak yang kamu temukan bisa dibawa ke Oil Refinery dan diolah menjadi fuel atau diesel."],
      en: ["Turn oil into fuel", "Oil barrels you find can be taken to the Oil Refinery and refined into fuel or diesel."],
    },
    {
      id: ["Waspada saat Blood Moon", "Kalau mata mutant menyala merah, malam itu lebih berbahaya daripada biasanya."],
      en: ["Watch out for the Blood Moon", "When mutant eyes glow red, the night is more dangerous than usual."],
    },
  ],
  gambar: [],
};
