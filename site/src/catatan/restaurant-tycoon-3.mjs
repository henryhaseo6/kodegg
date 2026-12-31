// Catatan KodeGG untuk Restaurant Tycoon 3 (Roblox, Ultraw). Bahan: 77 event resmi gamenya di Roblox (20 Agu 2025
// sampai 18 Des 2026), 38 badge resminya beserta jumlah pemain yang mendapatkannya, deskripsi resminya (API
// publik Roblox, 19 Des 2026), dan #faq serta #updates di Discord resminya Ultraw Games (disalin pemilik situs 19 Des 2026).
// #updates memuat semua game Ultraw sejak 2019; yang dipakai di sini cuma bagian Restaurant Tycoon 3 (Mei 2025 ke atas).
// Syarat bintang 5 dirangkum dari panduan pemain yang ditautkan FAQ itu (tqfuz, 13 Sep 2026). Wiki resminya
// cuma ditautkan, isinya tidak disalin. Ultraw DJ: #updates 26 Des 2026 12.00 UTC (v0.8.41), rilisnya dijadwalkan 16.00 UTC. New Year Update: #updates 31 Des 2026 18.00 UTC (v0.8.43), rilisnya dijadwalkan 1 Jan 08.00 UTC. Jumlah rincian hidangan di FAQ tak genap 332, jadi cuma totalnya yang ditulis.
// Nama hidangan, badge, title, dan upgrade verbatim. Dua signature dish diganti
// developer pada 24 Juli 2026 (Aloo Gobi, Dragon Sushi Roll); yang ditulis di sini penggantinya. Harga Robux tak
// ditulis. Tak ada yang diuji di dalam game.
const t = (id, en) => ({ id, en });
/** 62957320 → "62,9 juta" / "62.9 million"; 188824 → "189 ribu" / "189 thousand"; 2018 → "2.018" / "2,018". */
const jumlah = (n, id) => n >= 1e6 ? `${(Math.floor(n / 1e5) / 10).toLocaleString(id ? "id-ID" : "en-US")} ${id ? "juta" : "million"}`
  : n >= 1e4 ? `${Math.round(n / 1e3)} ${id ? "ribu" : "thousand"}` : n.toLocaleString(id ? "id-ID" : "en-US");
// [nama badge, jumlah pemain 19 Des 2026, cara ID, cara EN], paling jarang dulu.
const BADGE = [
  ["100x Daily Reward Streak", 2018, "Masuk 100 hari berturut-turut.", "Log in for 100 days in a row."],
  ["Millionaire!", 13671, "Kumpulkan cash sampai $1.000.000.", "Reach $1,000,000 in cash."],
  ["Cheese-ception", 83947, "Buat pizza sendiri yang berisi Cheese dan Extra Cheese.", "Create a custom pizza with both Cheese and Extra Cheese."],
  ["Construction Complete", 104685, "Bangun restoran dari template milik Construction Craig.", "Build a restaurant template with Construction Craig."],
  ["Sugar Rush", 105444, "Punya lebih dari 100 sugar di inventory bahan.", "Have over 100 sugar in your ingredient inventory."],
  ["5 Star Restaurant", 188824, "Capai restoran bintang 5.", "Create a 5-star restaurant."],
  ["Meals on Wheels!", 198500, "Selesaikan satu pengantaran sambil naik moped.", "Complete a delivery while sat on a moped."],
  ["Admin Event", 205213, "Ada di dalam game saat admin event berlangsung.", "Be in the game during an admin event."],
  ["From the Ground Up", 368397, "Robohkan satu restoran.", "Demolish a restaurant."],
  ["Mythical Customer", 370703, "Temui mythical customer yang lebih langka dari 1 banding 10 ribu.", "Encounter a mythical customer rarer than 1 in 10k."],
  ["A Tower of Taste", 415801, "Bangun lantai ketiga.", "Build a third floor."],
  ["Combo Crafter", 539535, "Temukan kombinasi custom dish rahasia yang memberi diamonds.", "Discover a unique custom dish combination that pays diamonds."],
  ["Critic Triumph", 839902, "Dapat ulasan bintang 5 dari food critic.", "Get a 5-star review from a food critic."],
  ["30 Hours Playtime", 881037, "Main selama 30 jam.", "Play for 30 hours."],
  ["Friendship Forever", 1126731, "Isi penuh friendship meter di restoran pemain lain.", "Fill up the friendship meter at another player's restaurant."],
  ["Top Chef", 1215789, "Naikkan seorang chef ke level 5.", "Upgrade a chef to level 5."],
  ["VIP Treatment", 1352479, "Buat satu meja khusus VIP.", "Create a VIP-only table."],
  ["Day 100", 1386994, "Bertahan 100 hari di satu restoran.", "Reach day 100 in one restaurant."],
  ["Seasonal Style", 1455557, "Beli satu furnitur dari event.", "Buy a furniture item that is part of an event."],
  ["Rising Reputation", 1500870, "Dapatkan 10 like untuk restoranmu.", "Receive 10 likes on your restaurant."],
  ["4 Star Restaurant", 1528881, "Capai restoran bintang 4.", "Create a 4-star restaurant."],
  ["Creative Cooking", 1828002, "Rancang satu custom dish.", "Design a custom dish."],
  ["Toy Time!", 2010076, "Buka satu mainan untuk pelanggan anak.", "Unlock a toy for kid customers."],
  ["Open a Drive Thru!", 2142185, "Buka drive thru.", "Open a drive thru."],
  ["Bountiful Harvest", 2186257, "Panen tanaman yang sudah tumbuh minimal 90 menit.", "Harvest a crop that grew for at least 90 minutes."],
  ["The More, The Merrier", 2945971, "Layani rombongan berisi 6 pelanggan atau lebih.", "Serve a group of 6 customers or more."],
  ["3 Star Restaurant", 2950163, "Capai restoran bintang 3.", "Create a 3-star restaurant."],
  ["Boost a Dish!", 3097668, "Pakai bahan untuk menaikkan harga satu hidangan.", "Use ingredients to boost the price of a dish."],
  ["Staff Makeover", 4037081, "Ubah penampilan salah satu pekerjamu.", "Edit the appearance of one of your workers."],
  ["Thumbs Up!", 4346242, "Beri like ke satu restoran.", "Like a restaurant."],
  ["Keeping the Peace", 4396330, "Tenangkan satu pelanggan yang marah.", "Calm down a rude customer."],
  ["Recipe for Disaster", 4511047, "Biarkan masakanmu gosong.", "Burn some food."],
  ["Red-Handed", 4641891, "Tangkap pelanggan yang kabur tanpa membayar.", "Capture a dine-and-dash customer."],
  ["Collab Customer!", 5094947, "Temui pelanggan selebriti dari kolaborasi resmi.", "Encounter a celebrity customer from an official collaboration."],
  ["Baker's Dozen", 8481957, "Masak 13 hidangan berturut-turut tanpa keluar dari game.", "Cook 13 dishes in a row without leaving the game."],
];
// [waktu UTC, kode, judul & isi ID, judul & isi EN, rincian?]. Yang punya rincian tampil sebagai update besar.
const UPDATE = [
  ["2026-12-31T18:00:22Z", ["newfood2027"], ["New Year Update", "Enam signature dish Asia dan enam combo sushi baru. Rilisnya 1 Januari 2027 pukul 15.00 WIB."], ["New Year Update", "Six Asian signature dishes and six new sushi combos. It releases on 1 January 2027 at 08:00 UTC."], {
    id: ["Xiao Long Bao: masak 13 hidangan sendiri dalam satu sesi", "Galbi: gosongkan satu hidangan saat memasak", "Bún Chả: selesaikan satu pengantaran sambil naik moped", "Ayam Goreng: tenangkan satu pelanggan yang marah", "Tumpeng: luncurkan firework (badge baru)", "Hainanese Chicken Rice: buat security guard-mu menangkap pelanggan yang kabur tanpa membayar (badge baru)", "Cara klaim: buka halaman Badge Rewards di menu milestones. Kalau badge-nya sudah punya, hidangannya bisa langsung diklaim", "Combo sushi: 6 combo baru di Sushi Stand, termasuk Dragon Roll, Green Machine, dan Rainbow Roll, dengan total 13 diamonds"],
    en: ["Xiao Long Bao: cook 13 dishes yourself in one session", "Galbi: burn a dish while cooking", "Bún Chả: complete a delivery while sat on a moped", "Ayam Goreng: calm a rude customer", "Tumpeng: launch a firework (new badge)", "Hainanese Chicken Rice: have your security guard catch a dine-and-dasher (new badge)", "How to claim: open the Badge Rewards page in the milestones menu. If you already have the badge, you can claim the dish straight away", "Sushi combos: 6 new combos at the Sushi Stand, including the Dragon Roll, Green Machine and Rainbow Roll, worth 13 diamonds in total"] }],
  ["2026-12-26T16:00:00Z", ["ultrawdj"], ["Ultraw DJ Update", "Ultraw DJ bisa dipesan untuk panggungmu seharga $17.500, dan ada 4 track baru."], ["Ultraw DJ Update", "You can book the Ultraw DJ for your stage for $17,500, and there are 4 new tracks."], {
    id: ["Track: Wavetable, Galaxy, Stardust, dan Astro", "Band Shows: sekali sehari, mulai show 5 menit di Ultraw DJ untuk bonus cash 1.25x", "Tombol: F di keyboard, Y di gamepad, atau Start Show di mobile", "Badge baru: Showtime!", "Patung: Gold dan Rock kini mempertahankan pakaian 3D avatar, dengan warna patungnya", "Pemain baru: bertemu satu pelanggan VIP saat tutorial, dengan lebih sedikit popup sampai selesai", "Perbaikan: halaman Badge Rewards punya tampilan baru, dan lampu serta cuaca tidak lagi tetap mati untuk pemain yang belum pernah mengubah setelan"],
    en: ["Tracks: Wavetable, Galaxy, Stardust and Astro", "Band Shows: once a day, start a 5 minute show on the Ultraw DJ for a 1.25x cash bonus", "Keys: F on keyboard, Y on gamepad, or Start Show on mobile", "New badge: Showtime!", "Statues: Gold and Rock now keep the avatar's 3D clothing, in the statue's colour", "New players: meet a VIP customer during the tutorial, with fewer popups until it's done", "Fixes: the Badge Rewards page has a new look, and lights and weather no longer stay off for players who had never changed a setting"] }],
  ["2026-12-18T16:00:00Z", ["strikeapose"], ["Statue Update", "Lima patung baru yang menampilkan avatarmu sendiri, lengkap dengan plakat nama."], ["Statue Update", "Five new statues that show your own avatar, complete with a name plaque."], {
    id: ["Patung: Statue, Rock Statue, Gold Statue, Large Statue, dan Large Gold Statue, di bagian Art", "Warna: Rock dan Gold bisa dicat warna apa saja", "Pose: gamepass Custom Statues bisa menampilkan avatar pemain mana pun dalam 6 pose"],
    en: ["Statues: Statue, Rock Statue, Gold Statue, Large Statue and Large Gold Statue, in the Art section", "Colours: Rock and Gold can be painted any colour", "Poses: the Custom Statues gamepass shows any player's avatar in 6 poses"] }],
  ["2026-12-11T16:00:00Z", ["finally5"], ["Security Guard Update", "Penjaga yang mengejar pelanggan kabur dan menenangkan yang marah."], ["Security Guard Update", "A guard who chases dine-and-dashers and calms rude customers."], {
    id: ["Cara merekrut: beli upgrade Security, lalu rekrut dari menu Staff seharga $2.000", "Tugas: menangkap pelanggan kabur, menenangkan yang marah, dan mengantar VIP ke mejanya", "Level 5: menangkap semua pelanggan kabur dan menenangkan semua yang marah"],
    en: ["How to hire: buy the Security upgrade, then hire him from the Staff menu for $2,000", "Duties: catching dine-and-dashers, calming rude customers and escorting VIPs to their table", "Level 5: catches every dine-and-dasher and calms every rude customer"] }],
  ["2026-12-05T16:00:00Z", [], ["Winter Update, Part II", "Mata uang Candy Canes dan tantangan Natal baru."], ["Winter Update, Part II", "The Candy Canes currency and new Christmas challenges."], {
    id: ["Candy Canes: didapat dari tantangan Natal", "Furnitur: 8 barang Natal baru yang bisa dibuka", "Pelanggan dan pakaian: ikut bertema Natal"],
    en: ["Candy Canes: the new event currency", "Furniture: 8 new Christmas items to unlock", "Customers and outfits: dressed for Christmas"] }],
  ["2026-11-27T16:00:00Z", ["winter2026"], ["Winter Update", "Map bersalju, 15 barang Natal kembali, dan 6 cake combo baru."], ["Winter Update", "A snowy map, 15 returning Christmas items, and 6 new cake combos."]],
  ["2026-11-20T16:00:00Z", ["mythical2"], ["Mythical customer baru", "Ultraw, pembuat gamenya, kini bisa datang ke restoranmu."], ["New mythical customer", "Ultraw, the game's creator, can now visit your restaurant."], {
    id: ["Ultraw: peluang 1 banding 30 ribu pelanggan", "Saat dia datang: semua pemain di server mendapat cash 2 kali lipat selama 5 menit", "Catatan yang dia tinggalkan: senilai 15 diamonds", "Server: kini bisa merekrut sampai 10 orang"],
    en: ["Ultraw: a 1 in 30,000 chance per customer", "When he walks in: everyone in the server gets 2x cash for 5 minutes", "The note he leaves: worth 15 diamonds", "Servers: you can now hire up to 10"] }],
  ["2026-11-13T16:00:00Z", ["thx ultraw"], ["Thanksgiving Update 2026", "Tanam labu raksasa, lalu tukar dengan hidangan dan dekorasi."], ["Thanksgiving Update 2026", "Grow giant pumpkins and trade them for dishes and decorations."], {
    id: ["Pumpkin Patch: ditaruh seharga $50, tumbuh terus walaupun kamu offline", "Hasil langka: Giant dengan berat 2 kali lipat, dan Colossal 4 kali lipat", "Harvest Trader: menukar labu dengan 4 hidangan dan 9 dekorasi, dengan stok baru tiap 30 menit", "Golden Acorns: muncul di map tiap 15 sampai 25 menit"],
    en: ["Pumpkin Patch: costs $50 to place and keeps growing while you are offline", "Lucky rolls: Giant with 2x weight, and Colossal with 4x", "Harvest Trader: swapped pumpkins for 4 dishes and 9 decorations, with new stock every 30 minutes", "Golden Acorns: appeared around the map every 15 to 25 minutes"] }],
  ["2026-11-06T16:00:00Z", ["carrotnews"], ["TV Update", "TV bisa diganti salurannya, dan ada Fuse Box untuk mematikan listrik seluruh restoran."], ["TV Update", "TVs now have channels, and a Fuse Box can cut the power to the whole restaurant."]],
  ["2026-10-30T16:00:00Z", ["trickortreat", "moneymoneymoney"], ["Halloween Update, Pt. III", "Jelly Monster kembali dan harus diberi makan 75 juta jelly oleh semua pemain. Daily reward juga diperbaiki jadi 7 hari."], ["Halloween Update, Pt. III", "The Jelly Monster returned and all players had to feed him 75 million jellies. Daily rewards were also upgraded to 7 days."]],
  ["2026-10-23T15:00:00Z", ["beast123"], ["Halloween Update, Pt. II", "Semua server memberi makan satu monster yang sama."], ["Halloween Update, Pt. II", "Every server fed the same monster."], {
    id: ["Feed the Beast: layani Jelly Monster Minions dengan hidangan Halloween", "Hadiah bersama: Cauldron, Skeleton, dan Cemetery Arch gratis untuk semua", "Music pack: 8 lagu seram seharga 20 diamonds"],
    en: ["Feed the Beast: serve Halloween dishes to Jelly Monster Minions", "Shared rewards: a free Cauldron, Skeleton and Cemetery Arch for everyone", "Music pack: 8 spooky tracks for 20 diamonds"] }],
  ["2026-10-16T15:00:00Z", ["2spooky"], ["Halloween Update, Pt. I", "Tantangan harian yang memberi Bat Bucks, dan 10 furnitur seram baru di EKEA."], ["Halloween Update, Pt. I", "Daily challenges that pay Bat Bucks, and 10 new spooky items in EKEA."]],
  ["2026-10-09T15:00:00Z", ["cannon1"], ["Fun Update, Pt. II", "Meriam, pintu jebakan, dan sakelar lampu. Ayunan dan perosotan kini benar-benar bisa dipakai."], ["Fun Update, Pt. II", "Cannons, trap doors and light switches. Swings and slides can now actually be used."]],
  ["2026-10-02T15:00:00Z", ["borntodeliver"], ["Delivery Update", "Terima pesanan lewat telepon dan antar naik moped."], ["Delivery Update", "Take orders over the phone and deliver them by moped."], {
    id: ["Delivery Counter: terbuka dengan upgrade Delivery", "Kapasitas: sampai 3 pesanan sekali jalan", "Driver: staf baru yang bisa menjawab telepon dan mengantar sendiri"],
    en: ["Delivery Counter: unlocked with the Delivery upgrade", "Capacity: up to 3 orders at a time", "Drivers: new staff who can answer the phone and deliver on their own"] }],
  ["2026-09-26T16:00:00Z", ["wavey"], ["Band Update", "Kolaborasi dengan band Glass Animals."], ["Band Update", "A collaboration with the band Glass Animals."], {
    id: ["Quest: 4 quest Glass Animals, dengan 3 pertunjukan dan title Wavey sebagai hadiahnya", "Panggung: Dream Stage dan Pixel Stage", "Pelanggan: WaveyDave dari Glass Animals"],
    en: ["Quests: 4 Glass Animals quests, with 3 performances and the Wavey title to unlock", "Stages: Dream Stage and Pixel Stage", "Customer: WaveyDave from Glass Animals"] }],
  ["2026-09-18T16:00:00Z", ["visionary"], ["Player Titles Update", "Title yang tampil di chat dan di atas kepala pemain, plus voice chat."], ["Player Titles Update", "Titles that show in chat and above your head, plus voice chat."]],
  ["2026-09-11T15:00:00Z", ["brazil44"], ["South America Update", "Enam hidangan Amerika Selatan, empat di antaranya dibuka lewat badge."], ["South America Update", "Six South American dishes, four of them unlocked through badges."], {
    id: ["Lewat badge: Provoleta, Pastel de Choclo, Suspiro a la Limeña, dan Pique Macho", "Lewat objectives: Lomo Saltado dan Chivito"],
    en: ["Through badges: Provoleta, Pastel de Choclo, Suspiro a la Limeña and Pique Macho", "Through objectives: Lomo Saltado and Chivito"] }],
  ["2026-09-04T15:00:00Z", ["fall2026"], ["Objectives Update", "Sistem objectives dirombak supaya lebih bervariasi, dan ada aksesori pekerja baru."], ["Objectives Update", "A reworked objectives system with more variety, and new worker accessories."]],
  ["2026-08-28T15:00:00Z", ["offline1"], ["Earn Offline Update", "Pelanggan kini makan dan membayar walaupun kamu offline."], ["Earn Offline Update", "Customers now eat and pay while you are offline."], {
    id: ["Offline: semua pelanggan yang ada di restoranmu sudah membayar saat kamu kembali", "Cash Register: upgrade untuk mengambil semuanya sekaligus dari manager desk", "Franchise: sistem lamanya dihapus"],
    en: ["Offline: everyone in your restaurant will have paid by the time you return", "Cash Register: an upgrade that lets you collect it all from the manager desk", "Franchises: the old system was removed"] }],
  ["2026-08-21T15:00:00Z", [], ["Ice Cream Update", "Rancang es krim sendiri, bertepatan dengan ulang tahun pertama gamenya."], ["Ice Cream Update", "Design your own ice creams, timed with the game's first birthday."], {
    id: ["Ice Cream Stand: terbuka di Serving level 6, atau datangi toko es krim dekat pelabuhan", "Pilihan: Tub, Bowl, atau Cone, dengan 14 rasa dan 8 topping untuk dibuka", "Ulang tahun: 3 target bersama di EKEA untuk poster dan trofi"],
    en: ["Ice Cream Stand: unlocks at Serving level 6, or visit the ice cream shop near the port", "Choices: Tub, Bowl or Cone, with 14 flavors and 8 toppings to unlock", "Birthday: 3 global goals in EKEA for posters and a trophy"] }],
  ["2026-08-14T15:00:00Z", ["bounce99"], ["Fun Update, Pt. 1", "Trampolin, conveyor, tangga, dan rak buku rahasia yang bisa dibuka seperti pintu."], ["Fun Update, Pt. 1", "Trampolines, conveyors, ladders, and a hidden bookshelf that opens like a door."]],
  ["2026-08-07T15:00:00Z", ["banana26"], ["Starter Restaurant Update", "Lima restoran awal baru: Banana Leaf Bistro, Classy Bistro, Classy French Café, Lumiere, dan Satsuki."], ["Starter Restaurant Update", "Five new starter restaurants: Banana Leaf Bistro, Classy Bistro, Classy French Café, Lumiere and Satsuki."]],
  ["2026-07-31T15:00:00Z", [], ["Europe Update", "Delapan signature dish Eropa dan empat badge baru."], ["Europe Update", "Eight European signature dishes and four new badges."]],
  ["2026-07-24T15:00:00Z", ["alora"], ["Summer Templates", "Template Alora Grove dan Summer Terrace, plus kode mingguan untuk anggota grup."], ["Summer Templates", "The Alora Grove and Summer Terrace templates, plus weekly codes for group members."]],
  ["2026-07-17T15:00:00Z", ["vivaldi"], ["Classical Music Update", "Ansambel klasik bisa tampil di panggungmu, dan anggota grup mendapat daily reward 2 kali lipat."], ["Classical Music Update", "A classical ensemble can play on your stage, and group members get 2x daily rewards."]],
  ["2026-07-10T15:00:00Z", ["relaxing9"], ["Mid-July Update", "Enam burger combo baru, dan pekerja bisa disuruh istirahat."], ["Mid-July Update", "Six new burger combos, and workers can be sent on a break."]],
  ["2026-07-03T15:00:00Z", ["ube1"], ["Signature Dishes", "Hidangan khas tiap negara yang dibuka lewat badge."], ["Signature Dishes", "A special dish for each country, unlocked through badges."], {
    id: ["Isi: 8 signature dish dengan harga tinggi, yang juga menaikkan rating restoran", "Cara membuka: lihat kemajuanmu di menu milestones"],
    en: ["Contents: 8 high-priced signature dishes that also boost your restaurant rating", "How to unlock: check your progress in the milestones menu"] }],
  ["2026-06-26T15:00:00Z", ["rig2"], ["Mythical customer pertama", "Pelanggan dengan peluang 1 banding 20 ribu, dan tombol undo/redo di build mode."], ["The first mythical customer", "A customer with a 1 in 20k chance, and undo/redo in build mode."]],
  ["2026-06-19T15:00:00Z", ["tiki7"], ["Summer Event", "Makanan, furnitur, dan obby musim panas."], ["Summer Event", "Summer food, furniture and an obby."], {
    id: ["Isi: 8 makanan, 8 furnitur, dan target bersama di EKEA", "Multi-Tasking: kamu bisa menerima pesanan dan mengambil uang sambil menyajikan makanan", "Tombol: semua tugas restoran bisa dilakukan dengan E atau F"],
    en: ["Contents: 8 foods, 8 furniture items and global goals in EKEA", "Multi-Tasking: you can take orders and collect money while serving food", "Keys: every restaurant task can be done with E or F"] }],
  ["2026-06-12T15:00:00Z", ["craig"], ["Restaurant Templates", "Sembilan template restoran jadi dari Construction Craig, seperti French Bistro dan Modern Coffee House."], ["Restaurant Templates", "Nine ready-made restaurant templates from Construction Craig, such as a French Bistro and a Modern Coffee House."]],
  ["2026-06-05T15:00:00Z", ["pizza123"], ["Pizza Stand Update", "Racik pizza sendiri dan cari combo rahasianya."], ["Pizza Stand Update", "Craft your own pizzas and look for the secret combos."], {
    id: ["Pizza Stand: terbuka di Food Mastery level 5, lewat build mode atau supermarket", "Combo rahasia: memberi diamonds, dan petunjuk developernya adalah pizza Hawaii"],
    en: ["Pizza Stand: unlocks at Food Mastery level 5, in build mode or at the supermarket", "Secret combos: pay diamonds, and the developer's hint is a Hawaiian pizza"] }],
  ["2026-05-29T14:00:00Z", ["spoon3"], ["Menu and Cutlery Update", "Menu dan peralatan makan bisa diganti, dan menu makanan bisa dicari menurut negara."], ["Menu and Cutlery Update", "Customizable menus and cutlery, and you can search the food menu by country."]],
  ["2026-05-22T15:00:00Z", ["africa"], ["Africa Event", "Event bertema Afrika. Makanan dan furniturnya kini ada di event history machine."], ["Africa Event", "An Africa-themed event. Its food and furniture are now in the event history machine."]],
  ["2026-05-15T15:00:00Z", ["auto123", "fishyfriday"], ["Summer Drinks Update", "Slushy, Horchata, dan minuman panas baru, plus dua kode uji coba gratis."], ["Summer Drinks Update", "Slushies, Horchata and new hot drinks, plus two free trial codes."]],
  ["2026-05-08T15:00:00Z", ["cookin"], ["Cooking Update", "Dapur level 4 dengan peralatan yang memasak jauh lebih cepat."], ["Cooking Update", "Level 4 kitchens with much faster equipment."], {
    id: ["Peralatan: Barbecue, Pizza Oven, Teppanyaki, Grill, Rotisserie Grill, dan Tandoor", "Chef's Tablet: menyimpan pesanan pelanggan secara digital"],
    en: ["Equipment: Barbecue, Pizza Oven, Teppanyaki, Grill, Rotisserie Grill and Tandoors", "Chef's Tablet: stores customer orders digitally"] }],
  ["2026-05-01T15:00:00Z", ["dineanddash"], ["Dine-And-Dash Update", "Pelanggan yang kabur tanpa membayar, dan upgrade Security dengan kamera CCTV."], ["Dine-And-Dash Update", "Customers who run off without paying, and a Security upgrade with CCTV cameras."], {
    id: ["Peluang: 2% tanpa kamera", "Restoran kecil: 2 kamera menurunkannya jadi 0,6%", "Restoran besar 3 lantai: butuh 10 kamera"],
    en: ["Chance: 2% without cameras", "Small restaurants: 2 cameras bring it down to 0.6%", "Large 3-story restaurants: you need 10 cameras"] }],
  ["2026-04-24T15:00:00Z", ["star2"], ["Restaurant Board Update", "Tema papan menu di depan restoran, dan dua penawaran mingguan di event history machine."], ["Restaurant Board Update", "Themes for the menu board outside, and two weekly offers in the event history machine."]],
  ["2026-04-18T14:30:00Z", [], ["Plates & Bowls Update", "Piring dan mangkuk bisa diganti sesudah membeli upgrade Restaurant Storage."], ["Plates & Bowls Update", "Plates and bowls can be changed after buying the Restaurant Storage upgrade."]],
  ["2026-04-10T15:00:00Z", ["light26"], ["Lighting & Ambience Update", "Gaya cahaya, suasana, dan waktu di restoranmu bisa diatur sendiri."], ["Lighting & Ambience Update", "Set the lighting style, atmosphere and time of day in your restaurant."]],
  ["2026-04-03T15:00:00Z", ["diva"], ["RT3 x Chip Shop Diva", "Pelanggan selebriti yang memberi tip $100 kalau disajikan kentang goreng."], ["RT3 x Chip Shop Diva", "A celebrity customer who tips $100 when you serve her chips or fries."]],
  ["2026-03-27T16:00:00Z", ["easter2026"], ["Easter Update", "Berburu telur dengan teka-teki, untuk 8 furnitur dan 8 makanan Paskah."], ["Easter Update", "An egg hunt with riddles, for 8 Easter furniture items and 8 foods."]],
  ["2026-03-20T16:00:00Z", ["cake3"], ["Food Display Stand Update", "Etalase makanan, kue bertingkat, dan custom dish yang bisa diberi nama."], ["Food Display Stand Update", "Food display stands, tiered cakes, and custom dishes you can rename."]],
  ["2026-03-13T16:00:00Z", ["frosting2"], ["Cake Decoration Update", "Buat kue sendiri dari bentuk, isian, sampai topping."], ["Cake Decoration Update", "Make your own cakes, from the shape and filling to the toppings."], {
    id: ["Cake Stand: terbuka di Baking level 5, lewat build mode atau toko roti", "Badge: Creative Cooking untuk custom dish pertamamu"],
    en: ["Cake Stand: unlocks at Baking level 5, in build mode or at the bakery", "Badge: Creative Cooking for your first custom dish"] }],
  ["2026-03-06T16:00:00Z", ["moon1"], ["Ramadan Festival Event", "Delapan hidangan dan delapan dekorasi untuk menyambut Idulfitri."], ["Ramadan Festival Event", "Eight dishes and eight decorations to get ready for Eid."]],
  ["2026-02-27T16:00:00Z", ["grass99", "UltrawEats"], ["Modern Furniture Set", "Furnitur modern, dan 8 pack rahasia yang dibuka dengan kode kreator."], ["Modern Furniture Set", "Modern furniture, and 8 secret packs unlocked with content creator codes."]],
  ["2026-02-20T16:00:00Z", ["vip123"], ["VIP Tables", "Upgrade Restaurant Controls untuk meja VIP, pintu, dan lift khusus staf."], ["VIP Tables", "The Restaurant Controls upgrade, with VIP tables and staff-only doors and elevators."]],
  ["2026-02-13T16:00:00Z", ["horse2026"], ["Lunar New Year", "Dua belas tantangan obby untuk 12 furnitur Imlek."], ["Lunar New Year", "Twelve obby challenges for 12 Lunar New Year furniture items."]],
  ["2026-02-06T16:00:00Z", ["heart5"], ["Valentine's Day Items", "Furnitur Valentine di EKEA. Pemain kini bisa membawa 4 hidangan sekaligus."], ["Valentine's Day Items", "Valentine's furniture in EKEA. Players can now carry 4 dishes at once."]],
  ["2026-01-30T16:00:00Z", ["toytime"], ["Kids Menu", "Pelanggan anak dengan menu dan mainannya sendiri."], ["Kids Menu", "Kid customers with their own menu and toys."], {
    id: ["Kids Upgrade: membuat anak-anak bisa datang dan memesan dari menu khusus", "Storage Upgrade: untuk membuka mainan, dengan tantangan harian untuk koleksi lainnya"],
    en: ["Kids Upgrade: lets kids visit and order from a dedicated menu", "Storage Upgrade: unlocks toys, with daily challenges for more"] }],
  ["2026-01-23T16:00:00Z", ["soap123"], ["Bathroom Items", "Pelanggan benar-benar memakai wastafel dan pengering tangan, dan ada tiga badge baru."], ["Bathroom Items", "Customers now really use the sinks and dryers, and three new badges arrived."]],
  ["2026-01-16T16:00:00Z", ["classic16"], ["Event History Machine", "Mesin di plaza untuk barang event lama, plus furnitur klasik dari Restaurant Tycoon pertama."], ["Event History Machine", "A machine in the plaza for old event items, plus classic furniture from the original Restaurant Tycoon."]],
  ["2026-01-09T16:00:00Z", ["tuna5"], ["Sushi Update", "Sushi Stand terbuka di Frying level 5, lewat Fishmonger atau build mode."], ["Sushi Update", "The Sushi Stand unlocks at Frying level 5, at the Fishmonger or in build mode."]],
  ["2026-01-02T16:00:00Z", ["gift123"], ["Demolition Update", "Restoran bisa dirobohkan."], ["Demolition Update", "Restaurants can be demolished."]],
  ["2025-12-26T16:00:00Z", [], ["Fireworks", "Berbagai kembang api, dan admin event Boxing Day."], ["Fireworks", "A range of fireworks, and a Boxing Day admin event."]],
  ["2025-12-19T16:00:00Z", [], ["Winter Wonderland, Pt. III", "Arena es dan fitur kirim gamepass ke teman."], ["Winter Wonderland, Pt. III", "Ice rinks and gamepass gifting."]],
  ["2025-12-12T16:00:00Z", [], ["Winter Wonderland, Pt. II", "Menu makanan musim dingin dan pelanggan Natal."], ["Winter Wonderland, Pt. II", "A festive winter food menu and Christmas customers."]],
  ["2025-12-05T16:00:00Z", ["snowball"], ["Winter Wonderland, Pt. I", "Awal event musim dingin 2025."], ["Winter Wonderland, Pt. I", "The start of the 2025 winter event."]],
  ["2025-11-28T16:00:00Z", ["bacon"], ["Burger Update", "Burger Stand terbuka di Chopping level 5, lewat tukang daging atau build mode."], ["Burger Update", "The Burger Stand unlocks at Chopping level 5, at the butcher or in build mode."], {
    id: ["Custom burger: hasil racikanmu masuk ke menu specials", "Tempat: beli standnya di build mode, atau pakai yang ada di tukang daging"],
    en: ["Custom burgers: your creations go on the specials menu", "Where: buy the stand in build mode, or use the one at the butcher"] }],
  ["2025-11-21T16:00:00Z", ["thanks5"], ["Thanksgiving Update 2025", "Makanan dan furnitur Thanksgiving, dibuka dengan kupon dari tantangan."], ["Thanksgiving Update 2025", "Thanksgiving food and furniture, unlocked with coupons from challenges."]],
  ["2025-11-15T16:00:00Z", ["outrage"], ["Rude Customers", "Pelanggan yang marah dan harus ditenangkan."], ["Rude Customers", "Angry customers you have to calm down."]],
  ["2025-11-07T16:00:00Z", [], ["Early November Update", "Friendship boost, dan pekerja bisa ditugaskan ke lantai tertentu."], ["Early November Update", "A friendship boost, and workers can be assigned to floors."]],
  ["2025-11-01T19:00:00Z", [], ["Drive Thru", "Rancang drive thru sendiri untuk pelanggan bermobil."], ["Drive Thru", "Design your own drive thru for customers in cars."]],
  ["2025-10-23T14:11:00Z", ["spotlight"], ["Halloween Update Pt. III (2025)", "Aksesori Halloween untuk pekerja, plus Rune dan Key untuk event Halloween Spotlight di Roblox."], ["Halloween Update Pt. III (2025)", "Halloween worker accessories, plus a Rune and a Key for the Roblox Halloween Spotlight event."]],
  ["2025-10-17T14:00:00Z", ["birthday"], ["Farm Update", "Empat bahan baru, jamur liar di hutan, dan stok toko kebun yang diisi ulang tiap 20 menit."], ["Farm Update", "Four new ingredients, mushroom foraging in the forest, and farm shop restocks every 20 minutes."]],
  ["2025-10-10T14:00:00Z", [], ["Halloween Update Pt. II (2025)", "Cuaca hujan dan hadiah Trick or Treat."], ["Halloween Update Pt. II (2025)", "Rainy weather and Trick or Treat gifts."]],
  ["2025-10-03T17:00:00Z", ["spook1"], ["Halloween Update (2025)", "Event Halloween pertama, dengan kupon untuk furnitur dan makanan."], ["Halloween Update (2025)", "The first Halloween event, with coupons for furniture and food."]],
  ["2025-09-26T17:00:00Z", [], ["Franchising Update", "Cara pertama mendapat uang saat offline, yang dihapus Agustus 2026."], ["Franchising Update", "The first way to earn money offline, removed in August 2026."]],
  ["2025-09-19T17:00:00Z", ["milkshake"], ["Drinks Update", "Mesin minuman, milkshake bar, coffee bar, dan barista."], ["Drinks Update", "A drinks machine, milkshake bar, coffee bar and barista."]],
  ["2025-09-12T17:00:00Z", [], ["Celebrity Customer Update", "Pelanggan selebriti dengan peluang 1 banding 800, terbuka di bintang 3."], ["Celebrity Customer Update", "Celebrity customers with a 1 in 800 chance, unlocked at 3 stars."]],
  ["2025-09-05T14:00:00Z", ["jukebox"], ["Retro Furniture Pack", "Toko EKEA dibuka bersama pack furnitur retro."], ["Retro Furniture Pack", "The EKEA store opened with a retro furniture pack."]],
  ["2025-08-29T17:00:00Z", [], ["Manager Desk Update", "Meja manajer untuk mengatur restoran."], ["Manager Desk Update", "A manager desk for running your restaurant."]],
  ["2025-08-23T19:00:00Z", [], ["Third Floor Update", "Restoran bisa dibangun sampai lantai tiga."], ["Third Floor Update", "Restaurants can be built up to a third floor."]],
  ["2025-08-20T14:00:00Z", [], ["Grand Release", "Restaurant Tycoon 3 resmi dirilis."], ["Grand Release", "Restaurant Tycoon 3 was officially released."]],
  ["2025-08-18T13:34:00Z", [], ["Daily Rush Hour", "Jam sibuk harian dengan bonus cash, dan langkah membumbui masakan dengan garam, lada, atau herba."], ["Daily Rush Hour", "A daily rush hour with cash perks, and a seasoning step with salt, pepper or herbs."]],
  ["2025-07-15T12:29:00Z", [], ["Daily Friendship Meter", "Sumber diamonds harian, sehari sesudah perluasan plot diperbarui."], ["Daily Friendship Meter", "A daily source of diamonds, one day after the plot expansions were improved."]],
  ["2025-07-07T07:22:00Z", ["10million"], ["10 juta kunjungan", "Kode perayaan, dan sistem pemuatan restoran yang mengurangi lag."], ["10 million visits", "A celebration code, and a loading system that cuts down lag."]],
  ["2025-07-02T12:26:00Z", [], ["Farming Update", "Kebun untuk menanam bahan sendiri."], ["Farming Update", "A farm for growing your own ingredients."], {
    id: ["Kebun: tanam sendiri bahan untuk menaikkan harga hidangan", "Boost: sebagian makanan mulai butuh lebih dari satu bahan yang sama", "Menu teleport: ditambahkan di update yang sama"],
    en: ["Farm: grow the ingredients that boost your dishes yourself", "Boosts: some foods started to need more than one of each ingredient", "Teleports menu: added in the same update"] }],
  ["2025-06-24T13:51:00Z", [], ["Beta: map baru", "Gamenya masuk masa beta dengan map baru. Siklus siang dan malam menyusul sehari kemudian."], ["Beta: new map", "The game entered beta with a new map. A day and night cycle followed one day later."]],
  ["2025-06-13T14:18:00Z", [], ["Makan di restoran pemain lain", "Kamu bisa memesan makanan di restoran milik pemain lain."], ["Eating at other restaurants", "You can order food at restaurants owned by other players."]],
  ["2025-06-11T13:16:00Z", ["Alpha"], ["Alpha: tampilan toko baru", "Menu toko yang baru, sehari sesudah menu rating ditambahkan."], ["Alpha: new shop menu", "A new shop menu, one day after the ratings menu was added."]],
  ["2025-05-04T12:35:00Z", ["RT3", "EarlyBird"], ["Alpha: changelog pertama", "Perbaikan pertama yang diumumkan untuk versi alpha, bersama dua kode pertamanya."], ["Alpha: first changelog", "The first announced fixes for the alpha version, along with its first two codes."]],
];

export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: { id: "Bintang 5, Resep & Badge", en: "5 Stars, Recipes & Badges" },
    update: {
      id: "Semua update Restaurant Tycoon 3 sejak masa alpha Mei 2025: stand baru, event, staf, dan kodenya. Diringkas dari pengumuman resminya.",
      en: "Every Restaurant Tycoon 3 update since the May 2025 alpha: new stands, events, staff and codes. Summarised from its official posts.",
    },
    panduan: {
      id: "Syarat bintang 5, racikan termahal, hidangan lewat badge, semua stand, 35 badge, title, dan pelanggan langka.",
      en: "5 star requirements, the most expensive recipes, badge dishes, food stands, 35 badges, titles and rare customers.",
    },
  },
  diperbarui: "2026-12-31T18:25:00Z",
  revisi: [
    { waktu: "2026-12-31T18:25:00Z", di: ["panduan"], id: "Ditambah: syarat enam signature dish Asia dari New Year Update, dan enam combo sushi baru yang totalnya memberi 13 diamonds.", en: "Added: what each of the six Asian signature dishes from the New Year Update needs, and six new sushi combos worth 13 diamonds in total." },
  ],
  ringkas: {
    id: "Restaurant Tycoon 3 adalah game membangun restoran di Roblox dari Ultraw. Kamu merancang bangunannya, memasak, melayani pelanggan, lalu merekrut staf sampai restoranmu bintang 5. Gamenya rilis 20 Agustus 2025 dan sudah dikunjungi 405 juta kali. Kodenya memberi cash, diamonds, atau satu set hiasan dari kreator.",
    en: "Restaurant Tycoon 3 is a restaurant building game on Roblox by Ultraw. You design the building, cook, serve customers and hire staff until you reach 5 stars. It was released on 20 August 2025 and has passed 405 million visits. Its codes give cash, diamonds, or a set of decorations from a content creator.",
  },
  mendatang: [
    {
      sampai: "2026-12-26T18:00:00Z",
      id: ["Ultraw DJ Update, 26 Desember pukul 23.00 WIB", "Ultraw DJ bisa dipesan untuk stage-mu dari menu Music seharga $17.500, dan ada 4 track baru. Sekali sehari, kamu bisa memulai show 5 menit untuk bonus cash 1.25x."],
      en: ["Ultraw DJ Update, 26 December at 16:00 UTC", "You can book the Ultraw DJ for your stage from the Music menu for $17,500, and there are 4 new tracks. Once a day, you can start a 5 minute show for a 1.25x cash bonus."],
    },
  ],
  ejaan: [
    { kode: "ultrawdj", id: "ultraw dan dj disambung, huruf kecil semua", en: "ultraw and dj joined together, all lowercase" },
    { kode: "moneymoneymoney", id: "money ditulis tiga kali tanpa spasi", en: "money written three times without spaces" },
    { kode: "UltrawEats", id: "Ultraw dan Eats disambung", en: "Ultraw and Eats joined together" },
    { kode: "01", id: "cuma angka nol dan satu", en: "just the digits zero and one" },
  ],
  ditolak: {
    id: "Klik ikon keranjang belanja di bawah layar, gulir sampai paling bawah, ketik kodenya di kotak Enter code here, lalu tekan Submit. Kode update biasanya cuma bertahan beberapa minggu, sedangkan kode kreator seperti UltrawEats bertahan jauh lebih lama.",
    en: "Click the shopping basket icon at the bottom of the screen, scroll all the way down, type the code in the Enter code here box and press Submit. Update codes usually last only a few weeks, while creator codes such as UltrawEats last much longer.",
  },
  angka: [
    {
      judul: t("Syarat restoran bintang 5", "What a 5 star restaurant needs"),
      ket: t("Dirangkum dari panduan tqfuz yang ditautkan FAQ resminya, versi 13 September 2026. Ada 5 kategori yang masing-masing memberi maksimal 1 bintang, dan tiap kategori punya sedikit kelebihan poin, jadi satu syarat kecil boleh dilewati.", "Summarised from tqfuz's guide, which the official FAQ links to, as of 13 September 2026. There are 5 categories worth up to 1 star each, and each has a few points to spare, so you can skip one small requirement."),
      baris: [
        { nama: "Service", id: "8 chef dan 8 server dengan rata-rata level 5, upgrade Waiter Tray, Waiter Cart, dan Card Payments, serta pelayanan yang cepat.", en: "8 chefs and 8 servers with an average level of 5, the Waiter Tray, Waiter Cart and Card Payments upgrades, and quick service." },
        { nama: "Food", id: "Dapur level 2 dan 3, 2 order counter, 6 kitchen, 6 oven, dan 200 makanan terbuka. Menunya minimal 10 minuman, 10 starter, 20 main, dan 10 dessert.", en: "Level 2 and 3 kitchens, 2 order counters, 6 kitchens, 6 ovens and 200 unlocked foods. The menu needs at least 10 drinks, 10 starters, 20 mains and 10 desserts." },
        { nama: "Atmosphere", id: "Musik yang menyala, 5 lagu yang dibeli dengan diamonds, 5 atap, 20 barang Art, 15 Electronic, 15 Fun, 15 Outdoor, dan 20 Nature.", en: "Music playing, 5 songs bought with diamonds, 5 roofs, 20 Art items, 15 Electronic, 15 Fun, 15 Outdoor and 20 Nature." },
        { nama: "Expansions", id: "4 upgrade Advertising, Manager Desk, lantai dua dan tiga, 8 perluasan, kursi untuk 100 orang, dan nilai restoran minimal 200 ribu.", en: "4 Advertising upgrades, the Manager Desk, a second and third floor, 8 expansions, seating for 100, and a restaurant value of at least 200k." },
        { nama: "Hygiene", id: "3 wastafel, 3 toilet, dan 12 barang kamar mandi lainnya.", en: "3 sinks, 3 toilets and 12 other bathroom items." },
      ],
    },
    {
      judul: t("Racikan dengan harga tertinggi", "The most expensive custom recipes"),
      ket: t("Dari FAQ di Discord resminya, disalin 19 Desember 2026.", "From the FAQ on the official Discord, copied on 19 December 2026."),
      baris: [
        { nama: "Burger", id: "2 Egg, 2 Bacon, dan 2 Patty.", en: "2 Egg, 2 Bacon and 2 Patty." },
        { nama: "Pizza", id: "Sourdough, cream sauce, 2 tuna, 2 spinach, dan 2 shrimp.", en: "Sourdough, cream sauce, 2 tuna, 2 spinach and 2 shrimp." },
        { nama: "Sushi", id: "1 Nori, 1 Rice, 2 Yellowtail, 1 Crab Stick, dan 2 Tempura Shrimp.", en: "1 Nori, 1 Rice, 2 Yellowtail, 1 Crab Stick and 2 Tempura Shrimp." },
        { nama: t("Kue", "Cake"), id: "Bentuk 3-tier, jenis Strawberry, isian Raspberry atau Lemon curd, frosting yang punya syarat buka, lalu masing-masing 1 gold flakes, marshmallow, chocolate shards, macarons, dan edible flowers. Harganya $16.", en: "3-tier shape, Strawberry type, Raspberry or Lemon curd filling, any frosting with an unlock requirement, then 1 each of gold flakes, marshmallow, chocolate shards, macarons and edible flowers. It sells for $16." },
        { nama: t("Es krim", "Ice cream"), id: "3 es krim selain Chocolate, Strawberry, dan Vanilla, 1 saus Caramel atau Strawberry, lalu Chocolate Flake, Wafer, dan Mini Marshmallows.", en: "3 ice creams other than Chocolate, Strawberry and Vanilla, 1 Caramel or Strawberry sauce, then Chocolate Flake, Wafer and Mini Marshmallows." },
      ],
    },
    {
      judul: t("Hidangan dengan harga terbaik", "The best selling dishes"),
      ket: t("Harga biasa, lalu harga sesudah di-boost dengan bahan. Juga dari FAQ resminya.", "The regular price, then the price once boosted with ingredients. Also from the official FAQ."),
      baris: [
        { nama: t("Starter tanpa event", "Non-event starters"), id: "Rainbow sushi dan smoked salmon, $16 lalu $21.", en: "Rainbow sushi and smoked salmon, $16 then $21." },
        { nama: t("Main tanpa bundle", "Non-bundle mains"), id: "Lobster Stew, Paella, dan Katsu Curry, $21 lalu $27.", en: "Lobster Stew, Paella and Katsu Curry, $21 then $27." },
        { nama: t("Dessert tanpa event", "Non-event desserts"), id: "Trifle, $16 lalu $21.", en: "Trifle, $16 then $21." },
        { nama: t("Minuman", "Drinks"), id: "Banana Milkshake, Red dan Green Slushy, serta Matcha, Chai, dan Pumpkin Spice Latte, $9 lalu $13.", en: "Banana Milkshake, Red and Green Slushy, and the Matcha, Chai and Pumpkin Spice Lattes, $9 then $13." },
        { nama: t("Dari event", "From events"), id: "Charcuterie (Natal) sampai $26, dan Qatayef (Ramadan) sampai $24.", en: "Charcuterie (Christmas) up to $26, and Qatayef (Ramadan) up to $24." },
        { nama: t("Dari bundle berbayar", "From paid bundles"), id: "Haddock and Chips sampai $28, dan pizza Glass Animals sampai $31.", en: "Haddock and Chips up to $28, and the Glass Animals pizzas up to $31." },
      ],
    },
    {
      judul: t("Hidangan yang dibuka lewat badge", "Dishes you unlock with badges"),
      ket: t("Hidangan Amerika Selatan dari update 11 September 2026. Dapatkan badge-nya, dan hidangannya terbuka.", "South American dishes from the 11 September 2026 update. Earn the badge and the dish unlocks."),
      baris: [
        { nama: "Provoleta", id: "Badge Cheese-ception: buat pizza sendiri yang berisi Cheese dan Extra Cheese.", en: "Cheese-ception badge: create a custom pizza with both Cheese and Extra Cheese." },
        { nama: "Pastel de Choclo", id: "Badge The More, The Merrier: layani rombongan berisi 6 pelanggan atau lebih.", en: "The More, The Merrier badge: serve a group of 6 customers or more." },
        { nama: "Suspiro a la Limeña", id: "Badge Sugar Rush: punya lebih dari 100 sugar di inventory bahan.", en: "Sugar Rush badge: have over 100 sugar in your ingredient inventory." },
        { nama: "Pique Macho", id: "Badge Bountiful Harvest: panen tanaman yang sudah tumbuh minimal 90 menit.", en: "Bountiful Harvest badge: harvest a crop that grew for at least 90 minutes." },
        { nama: "Lomo Saltado & Chivito", id: "Bukan dari badge. Keduanya terbuka lewat objectives di atas layar.", en: "Not from badges. Both unlock through the objectives at the top of the screen." },
      ],
    },
    {
      judul: t("Signature dish tiap negara", "Signature dishes by country"),
      ket: t("Harganya tinggi dan menaikkan rating restoran. Syarat tiap hidangan terlihat di menu milestones. Update Eropa pada 31 Juli 2026 menambah 8 lagi, dan enam hidangan Asia menyusul pada 1 Januari 2027 pukul 15.00 WIB. Yang dari Asia dibuka lewat badge: klaim di halaman Badge Rewards di menu milestones. Kalau badge-nya sudah punya, hidangannya bisa langsung diklaim.", "They sell for a high price and boost your restaurant rating. The milestones menu shows what each one needs. The Europe update on 31 July 2026 added 8 more, and six Asian dishes follow on 1 January 2027 at 08:00 UTC. The Asian ones unlock through badges: claim them on the Badge Rewards page in the milestones menu. If you already have the badge, you can claim the dish straight away."),
      baris: [
        { nama: t("Amerika Serikat", "USA"), id: "Boston Cream Pie.", en: "Boston Cream Pie." },
        { nama: t("India", "India"), id: "Lamb Rogan Josh, pengganti Aloo Gobi.", en: "Lamb Rogan Josh, which replaced Aloo Gobi." },
        { nama: t("Italia", "Italy"), id: "Caprese Salad.", en: "Caprese Salad." },
        { nama: t("Brasil", "Brazil"), id: "Coxinha.", en: "Coxinha." },
        { nama: t("Jepang", "Japan"), id: "Temaki Rolls, pengganti Dragon Sushi Roll.", en: "Temaki Rolls, which replaced the Dragon Sushi Roll." },
        { nama: t("Meksiko", "Mexico"), id: "Taquitos.", en: "Taquitos." },
        { nama: t("Inggris", "UK"), id: "Toad in the Hole.", en: "Toad in the Hole." },
        { nama: t("Filipina", "Philippines"), id: "Ube Ice Cream.", en: "Ube Ice Cream." },
        { nama: t("Tiongkok", "China"), id: "Xiao Long Bao: masak 13 hidangan sendiri dalam satu sesi.", en: "Xiao Long Bao: cook 13 dishes yourself in one session." },
        { nama: t("Korea Selatan", "South Korea"), id: "Galbi: gosongkan satu hidangan saat memasak.", en: "Galbi: burn a dish while cooking." },
        { nama: "Vietnam", id: "Bún Chả: selesaikan satu pengantaran sambil naik moped.", en: "Bún Chả: complete a delivery while sat on a moped." },
        { nama: "Malaysia", id: "Ayam Goreng: tenangkan satu pelanggan yang marah.", en: "Ayam Goreng: calm a rude customer." },
        { nama: "Indonesia", id: "Tumpeng: luncurkan firework. Badge-nya baru.", en: "Tumpeng: launch a firework. The badge is new." },
        { nama: t("Singapura", "Singapore"), id: "Hainanese Chicken Rice: buat security guard-mu menangkap pelanggan yang kabur tanpa membayar. Badge-nya baru.", en: "Hainanese Chicken Rice: have your security guard catch a dine-and-dasher. The badge is new." },
      ],
    },
    {
      judul: t("Cara membuka semua stand", "How to unlock every food stand"),
      ket: t("Stand membuatmu bisa meracik hidangan sendiri. Semuanya juga bisa dibeli lewat build mode sesudah terbuka.", "Stands let you create your own dishes. All of them can also be bought in build mode once unlocked."),
      baris: [
        { nama: "Burger Stand", id: "Chopping level 5. Ada juga di tukang daging.", en: "Chopping level 5. There is one at the butcher too." },
        { nama: "Sushi Stand", id: "Frying level 5. Ada juga di Fishmonger.", en: "Frying level 5. There is one at the Fishmonger too." },
        { nama: "Cake Stand", id: "Baking level 5. Ada juga di toko roti.", en: "Baking level 5. There is one at the bakery too." },
        { nama: "Pizza Stand", id: "Food Mastery level 5. Ada juga di supermarket.", en: "Food Mastery level 5. There is one at the supermarket too." },
        { nama: "Ice Cream Stand", id: "Serving level 6. Ada juga di toko es krim dekat pelabuhan.", en: "Serving level 6. There is one at the ice cream shop near the port too." },
      ],
    },
    {
      judul: t("Cara menaikkan tiap milestone", "How to level up each milestone"),
      ket: t("Level milestone membuka stand, hidangan, dan title. Dari FAQ resminya.", "Milestone levels unlock stands, dishes and titles. From the official FAQ."),
      baris: [
        { nama: "Serving", id: "Layani pelanggan: antar ke meja, terima pesanan, sajikan makanan, dan ambil piring.", en: "Serve customers: seat them, take orders, bring food and collect dishes." },
        { nama: "Chopping, Frying & Baking", id: "Masak hidangan yang memakai cara itu.", en: "Cook dishes that use that method." },
        { nama: "Food Mastery", id: "Buka hidangan baru dan beli bahan.", en: "Unlock dishes and buy ingredients." },
        { nama: "Gardening", id: "Tanam di kebun dan taruh barang Nature di restoranmu.", en: "Plant crops at the farm and place nature items on your plot." },
        { nama: "Leadership", id: "Rekrut staf dan naikkan levelnya.", en: "Hire staff and level them up." },
        { nama: "Management", id: "Beli upgrade restoran dan jaga rating tetap tinggi.", en: "Buy restaurant upgrades and keep a high rating." },
        { nama: "Building", id: "Taruh berbagai macam barang di build mode.", en: "Place a wide range of build items." },
      ],
    },
    {
      judul: t("Combo rahasia yang memberi diamonds", "Secret combos that pay diamonds"),
      ket: t("Combo terbuka saat kamu meracik kombinasi bahan yang tepat di stand. Yang ditulis cuma petunjuk dari developernya.", "A combo is discovered when you put the right mix of ingredients together at a stand. These are only the developer's own hints."),
      baris: [
        { nama: "Pizza", id: "Petunjuknya pizza Hawaii, jadi coba nanas.", en: "The hint is a Hawaiian pizza, so try pineapple." },
        { nama: "Burger", id: "Enam combo, masing-masing 2 sampai 3 diamonds.", en: "Six combos, worth 2 to 3 diamonds each." },
        { nama: t("Kue", "Cake"), id: "Enam combo. Petunjuknya Black Forest dan Royal Wedding.", en: "Six combos. The hints are Black Forest and Royal Wedding." },
        { nama: "Sushi", id: "Enam combo baru dari New Year Update, totalnya 13 diamonds. Petunjuknya Dragon Roll, Green Machine, dan Rainbow Roll.", en: "Six new combos from the New Year Update, worth 13 diamonds in total. The hints are Dragon Roll, Green Machine and Rainbow Roll." },
        { nama: t("Semua combo", "Every combo"), id: "Menemukan semuanya memberi title Enthusiast.", en: "Finding all of them gives you the Enthusiast title." },
      ],
    },
    {
      judul: t("Semua title dan cara mendapatkannya", "Every title and how to get it"),
      ket: t("Title tampil di chat dan di atas kepalamu. Daftarnya ada di menu milestones.", "Titles show in chat and above your head. You can find them in the milestones menu."),
      baris: [
        { nama: "RT3 Legend", id: "Capai bintang 5 di 5 restoran.", en: "Reach 5 stars in 5 restaurants." },
        { nama: "5 Star", id: "Capai restoran bintang 5.", en: "Reach a 5 star restaurant." },
        { nama: "Millionaire", id: "Kumpulkan cash $1.000.000.", en: "Reach $1,000,000 cash." },
        { nama: "Gourmet", id: "Buka 200 hidangan.", en: "Unlock 200 dishes." },
        { nama: "Enthusiast", id: "Temukan semua combo custom dish.", en: "Unlock all custom dish combos." },
        { nama: "Chopper & Baker", id: "Capai level 10 chopping atau level 10 baking.", en: "Reach level 10 chopping or level 10 baking." },
        { nama: "Robot Whisperer", id: "Temui Rig.", en: "Meet Rig." },
        { nama: "Fan", id: "Bergabung ke grup Ultraw Games.", en: "Join the Ultraw Games group." },
        { nama: "Visionary & Diva", id: "Visionary dari membuka sandbox mode. Diva dari merekrut Chip Shop Diva, staf berbayar.", en: "Visionary comes from unlocking sandbox mode. Diva comes from hiring the Chip Shop Diva, a paid staff member." },
        { nama: "Wavey & Halloween Hero", id: "Hadiah event Glass Animals dan Halloween 2026.", en: "Rewards from the Glass Animals and Halloween 2026 events." },
      ],
    },
    {
      judul: t("Semua badge, dari yang paling jarang", "Every badge, rarest first"),
      ket: t("Cara mendapatkannya, dengan jumlah pemain yang sudah punya sampai 19 Desember 2026. Badge terbatas dan badge masuk game tidak ditulis.", "How to earn each one, with the number of players who had it on 19 December 2026. Limited badges and the one for simply joining are left out."),
      baris: BADGE.map(([nama, n, id, en]) => ({ nama, id: `${id} Dimiliki ${jumlah(n, true)} pemain.`, en: `${en} Owned by ${jumlah(n, false)} players.` })),
    },
    {
      judul: t("Pelanggan khusus", "Special customers"),
      ket: t("Masing-masing datang dengan risiko atau hadiahnya sendiri.", "Each one brings its own risk or reward."),
      baris: [
        { nama: "Mythical", id: "Yang pertama, sejak Juni 2026, punya peluang 1 banding 20 ribu.", en: "The first one, added in June 2026, has a 1 in 20k chance." },
        { nama: "Ultraw", id: "Mythical kedua, 1 banding 30 ribu. Semua pemain di server mendapat cash 2 kali lipat selama 5 menit, dan catatannya senilai 15 diamonds.", en: "The second mythical, 1 in 30,000. Everyone in the server gets 2x cash for 5 minutes, and his note is worth 15 diamonds." },
        { nama: "Celebrity", id: "Peluang 1 banding 800, terbuka di bintang 3. Membuat pelanggan datang lebih cepat dan menjatuhkan cash saat pergi.", en: "A 1 in 800 chance, unlocked at 3 stars. They bring customers in faster and drop cash when they leave." },
        { nama: "Chip Shop Diva", id: "Sajikan chips atau fries untuk tip $100.", en: "Serve her chips or fries for a $100 tip." },
        { nama: "Dine-and-dash", id: "Tangkap sebelum keluar, atau uangnya hilang semua. Peluangnya 2%, dan 2 kamera menurunkannya jadi 0,6% di restoran kecil. Restoran 3 lantai butuh 10 kamera.", en: "Catch them before they exit, or you lose all the money. The chance is 2%, and 2 cameras bring it down to 0.6% in a small restaurant. A 3-story one needs 10 cameras." },
        { nama: t("Pelanggan marah", "Rude customers"), id: "Menenangkannya memberi hadiah $75.", en: "Calming one down pays $75." },
        { nama: t("Anak-anak", "Kids"), id: "Datang sesudah kamu membeli Kids Upgrade. Mainan menambah tagihan mejanya.", en: "They visit once you buy the Kids Upgrade. Toys add to the table's bill." },
      ],
    },
    {
      judul: t("Staf yang bisa direkrut", "Staff you can hire"),
      ket: t("Dari catatan update resminya. Naikkan levelnya di menu Staff.", "From the official update notes. Level them up in the Staff menu."),
      baris: [
        { nama: "Chef", id: "Level 4 berjalan 30% lebih cepat. Level 5 berjalan 60% lebih cepat dan mengaduk lebih cepat.", en: "Level 4 walks 30% faster. Level 5 walks 60% faster and mixes faster." },
        { nama: "Server", id: "Sampai 10 orang. Yang kesembilan seharga $28.000 dan yang kesepuluh $40.000.", en: "Up to 10 of them. The ninth costs $28,000 and the tenth $40,000." },
        { nama: "Barista", id: "Menyiapkan minuman, ada sejak Drinks Update.", en: "Prepares drinks, added in the Drinks Update." },
        { nama: "Driver", id: "Menjawab telepon dan mengantar pesanan. Levelnya membuat mereka membawa lebih banyak tas dan menyetir lebih cepat.", en: "Answers the phone and delivers orders. Levels let them carry more bags and drive faster." },
        { nama: "Security Guard", id: "$2.000 sesudah upgrade Security. Level 5 menangkap semua pelanggan kabur dan menenangkan semua yang marah.", en: "$2,000 after the Security upgrade. At level 5 he catches every dine-and-dasher and calms every rude customer." },
      ],
    },
    {
      judul: t("Upgrade dan yang dibukanya", "Upgrades and what they unlock"),
      ket: t("Upgrade dibeli dengan cash di dalam game.", "Upgrades are bought with in-game cash."),
      baris: [
        { nama: "Cash Register", id: "Mengambil semua penghasilan offline sekaligus dari manager desk.", en: "Collects all your offline earnings at once from the manager desk." },
        { nama: "Delivery", id: "Delivery Counter, pesanan lewat telepon, moped, dan staf Driver.", en: "The Delivery Counter, phone orders, mopeds and Driver staff." },
        { nama: "Security", id: "Kamera CCTV, monitor, dan Security Guard seharga $2.000.", en: "CCTV cameras, monitors, and the Security Guard for $2,000." },
        { nama: "Restaurant Controls", id: "Meja khusus VIP, serta pintu, tangga, dan lift khusus staf.", en: "VIP-only tables, plus staff-only doors, stairs and elevators." },
        { nama: "Restaurant Storage", id: "Mainan, piring, mangkuk, peralatan makan, menu, dan tema papan menu.", en: "Toys, plates, bowls, cutlery, menus and menu board themes." },
        { nama: t("Dapur level 4", "Level 4 kitchen"), id: "Barbecue, Pizza Oven, Teppanyaki, Grill, Rotisserie Grill, dan Tandoor, yang memasak sangat cepat.", en: "Barbecue, Pizza Oven, Teppanyaki, Grill, Rotisserie Grill and Tandoors, which cook very fast." },
      ],
    },
    {
      judul: t("Fungsi tiap gamepass", "What each gamepass does"),
      ket: t("Supaya kamu tahu bedanya sebelum membeli. Semua isi utama gamenya bisa dimainkan tanpa gamepass.", "So you know the difference before buying. The main game can be played without any of them."),
      baris: [
        { nama: "Auto Money Collection", id: "Semua uang diambil otomatis. Tanpa ini, upgrade kartu memberi peluang 50% per meja untuk terambil sendiri.", en: "Collects all cash automatically. Without it, the card upgrade gives each table a 50% chance to pay by itself." },
        { nama: "3x Customer Luck", id: "Peluang lebih besar untuk pelanggan ulang tahun, food critic, celebrity, dan VIP.", en: "Better odds of birthday customers, food critics, celebrities and VIPs." },
        { nama: "2x Milestone Boost", id: "Semua milestone naik 2 kali lebih cepat.", en: "All milestones progress 2 times faster." },
        { nama: "Sandbox Mode", id: "Semua barang build mode jadi gratis, tapi tidak termasuk upgrade dan pekerja.", en: "Every build mode item becomes free, but not upgrades or workers." },
        { nama: "Precision Build", id: "Memindahkan dan memutar barang dengan bebas, sampai grid 0,1.", en: "Move and rotate items freely, down to a 0.1 grid." },
        { nama: "2x Item Limits", id: "Batas jumlah barang build mode jadi 2 kali lipat.", en: "Doubles the limits on build mode items." },
        { nama: "Allow Build Collisions", id: "Barang bisa saling menembus di build mode.", en: "Items can overlap each other in build mode." },
        { nama: "Faster Cooking", id: "Kamu memasak 50% lebih cepat dan chef 25% lebih cepat. Ada sejak November 2026.", en: "You cook 50% faster and your chefs 25% faster. Added in November 2026." },
      ],
    },
    {
      judul: t("Tombol pintas", "Shortcuts"),
      ket: t("Dari catatan update resminya.", "From the official update notes."),
      baris: [
        { nama: t("Tugas restoran", "Restaurant tasks"), id: "E atau F di PC, X atau Y di gamepad.", en: "E or F on PC, X or Y on a gamepad." },
        { nama: t("Batalkan dan ulangi", "Undo and redo"), id: "Ctrl+Z dan Ctrl+Y, di build mode dan saat meracik custom dish.", en: "Ctrl+Z and Ctrl+Y, in build mode and while making custom dishes." },
        { nama: t("Pintu dan kursi", "Doors and seats"), id: "F di PC, Y di gamepad.", en: "F on PC, Y on a gamepad." },
        { nama: t("Lari", "Sprint"), id: "Q untuk menyalakan dan mematikannya, di luar build mode.", en: "Q turns it on and off, outside build mode." },
        { nama: t("Klakson moped", "Moped horn"), id: "H di keyboard, R3 di gamepad.", en: "H on keyboard, R3 on a gamepad." },
        { nama: t("Masukkan atau keluarkan dari menu", "Add or remove from the menu"), id: "Tahan Shift atau Ctrl sambil mengeklik makanan.", en: "Hold Shift or Ctrl while clicking a food." },
        { nama: t("Foto restoran", "Restaurant photos"), id: "/freecam untuk kamera bebas, /toggleui untuk menyembunyikan tampilan.", en: "/freecam for a free camera, /toggleui to hide the interface." },
        { nama: t("Cari menu menurut negara", "Search dishes by country"), id: "Ketik usa atau Chinese di menu makanan.", en: "Type usa or Chinese in the food menu." },
      ],
    },
  ],
  panduan: {
    ket: t("Ditulis pemain dan ditautkan di FAQ Discord resminya. Semuanya berbahasa Inggris.", "Written by players and linked in the official Discord's FAQ."),
    daftar: [
      { nama: "5 Star Rating Guide", oleh: "tqfuz", waktu: "2026-09", url: "https://docs.google.com/document/d/1Nx1J4vRpycDiQNJ2f0OTrWrBrOMTjg1_0DJTlZ7wRHk", id: "semua syarat bintang 5 beserta poinnya", en: "every 5 star requirement with its points" },
      { nama: "ECO TRUCTION", oleh: "Moon (Shine9436)", url: "https://docs.google.com/presentation/d/1d7AEBQsITQ6Vzr8QdYi4dzjpsI-7aDe-HzVkkMtOL0E", id: "cara mengumpulkan uang untuk pemula tanpa gamepass", en: "a beginner money farm without gamepasses" },
      { nama: "Starting a restaurant", oleh: "Moon (Shine9436)", url: "https://docs.google.com/presentation/d/1snFT_iHJWavsWVj5rPIpLsbhm6D17bYC08WQcFSo5iE", id: "langkah awal membangun restoran", en: "first steps for a new restaurant" },
      { nama: "RT3 Wiki", oleh: t("komunitas, diakui resmi", "the community, officially endorsed"), url: "https://wiki.rt3.ug/", id: "data lengkap hidangan dan barang", en: "full data on dishes and items" },
    ],
  },
  sumberUpdate: {
    url: "https://discord.gg/kqPwm9RmJm",
    id: ["Diringkas dari event resminya di Roblox dan channel #updates di", "Discord Ultraw Games"],
    en: ["Summarised from its official Roblox events and the #updates channel on the", "Ultraw Games Discord"],
  },
  update: UPDATE.map(([waktu, kode, id, en, rincian]) => ({ waktu, kode, ...(rincian ? { besar: true, rincian } : {}), id, en })),
  lain: [
    {
      id: ["Bonus cash sekali sehari dari Ultraw DJ", "Mulai 26 Desember 2026 pukul 23.00 WIB, Ultraw DJ bisa dipesan dari menu Music seharga $17.500. Sekali sehari, mulai show 5 menit untuk bonus cash 1.25x. Tekan F di keyboard, Y di gamepad, atau ketuk Start Show di mobile."],
      en: ["A once a day cash bonus from the Ultraw DJ", "From 26 December 2026 at 16:00 UTC, you can book the Ultraw DJ from the Music menu for $17,500. Once a day, start a 5 minute show for a 1.25x cash bonus. Press F on keyboard, Y on gamepad, or tap Start Show on mobile."],
    },
    {
      soal: "kode",
      id: ["Delapan pack kreator", "Pada Februari 2026 developer menyembunyikan 8 pack yang dibuka dengan kode kreator. Tiap pack berisi satu trofi, satu poster, dan satu patung. Yang diumumkan cuma kode UltrawEats, sisanya harus dicari sendiri."],
      en: ["Eight creator packs", "In February 2026 the developer hid 8 packs that open with content creator codes. Each holds a trophy, a poster and a statue. Only the UltrawEats code was announced, and players had to find the rest."],
    },
    {
      soal: "kode",
      id: ["Kode mingguan dari grup", "Sejak Juli 2026 ada kode mingguan untuk pengali cash selama 10 menit. Developer membagikannya ke anggota grup Roblox-nya."],
      en: ["Weekly codes from the group", "Since July 2026 there have been weekly codes for a 10 minute cash multiplier. The developer shares them with members of its Roblox group."],
    },
    {
      soal: "update",
      id: ["Update biasanya keluar Jumat malam", "Pukul 23.00 WIB, atau 22.00 WIB saat Inggris memakai jam musim panas. Sepanjang 2026 tidak pernah absen seminggu pun."],
      en: ["Updates usually arrive on Fridays", "At 16:00 UTC, or 15:00 UTC during British Summer Time. They have not missed a single week in 2026."],
    },
    {
      id: ["Masakan awal yang paling menguntungkan", "FAQ resminya menyarankan masakan Jepang atau Inggris untuk restoran pertama. Sampai Desember 2026 ada 332 makanan dan 24 minuman, dan 200 di antaranya perlu dibuka untuk bintang 5."],
      en: ["The best starting cuisine", "The official FAQ recommends Japanese or UK cuisine for your first restaurant. As of December 2026 there are 332 foods and 24 drinks, and you need 200 foods unlocked for 5 stars."],
    },
    {
      soal: "kode",
      id: ["Kode yang sering salah tempat", "builder26 dan BikeRide diumumkan untuk Gym Tycoon 2, sedangkan Bugs2026 dan christmasmiracle untuk Restaurant Tycoon 2. Developernya memakai satu channel untuk semua gamenya, jadi kode itu sering ikut tercatat di sini."],
      en: ["Codes that often get mixed up", "builder26 and BikeRide were announced for Gym Tycoon 2, while Bugs2026 and christmasmiracle were for Restaurant Tycoon 2. The developer uses one channel for all of its games, so these codes are often listed here by mistake."],
    },
    {
      id: ["Beli bahan di toko kebun dan toko roti dulu", "Harga bahan di supermarket 30% lebih mahal. Toko kebun dan toko roti mengisi ulang stoknya tiap 20 menit."],
      en: ["Buy ingredients at the farm shop and bakery first", "The same ingredients cost 30% more at the supermarket. The farm shop and bakery restock every 20 minutes."],
    },
    {
      id: ["Barang event lama masih bisa didapat", "Event history machine di plaza menjual makanan dan furnitur dari event yang sudah lewat, seperti Lunar New Year, Ramadan, dan Summer. Ada 2 penawaran yang berganti tiap Senin pukul 07.00 WIB."],
      en: ["Old event items can still be found", "The event history machine in the plaza sells food and furniture from past events such as Lunar New Year, Ramadan and Summer. It has 2 offers that change every Monday at 00:00 GMT."],
    },
    {
      id: ["Cara mengumpulkan diamonds", "Ambil daily reward tujuh hari, temukan combo rahasia, dan pakai kode. Bergabung ke grup developernya membuat cash dan diamonds dari daily reward jadi 2 kali lipat."],
      en: ["How to collect diamonds", "Claim the seven day daily rewards, discover secret combos and use codes. Joining the developer's group doubles the cash and diamonds in your daily rewards."],
    },
    {
      id: ["Tetap untung saat offline", "Sejak Agustus 2026 pelanggan yang ada di restoranmu tetap makan dan membayar sesudah kamu keluar. Jadi isi dulu meja sebelum menutup game."],
      en: ["Earn while you are offline", "Since August 2026, customers in your restaurant keep eating and pay after you leave. So fill your tables before you close the game."],
    },
  ],
  gambar: [],
};
