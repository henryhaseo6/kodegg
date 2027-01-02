// Bee Swarm Simulator: halaman Planter dan Nectar (/panduan/planters-nectar/). Harga, waktu tumbuh, bonus, hadiah khusus, dan rumus Nectar dari wiki game-nya (Planter, Nectar, Nectar Pot,
// Nectar Condenser, dan halaman tiap planter; dibaca 1 Jan 2027). Nilai di "Berapa kuat buff-nya" dihitung dari rumus wiki: min + (maks - min) x (sisa waktu / 24 jam)^0,7.
// Tak ada yang diuji di dalam game.
import { b, g, n } from "./bee-swarm-alat.mjs";

export const planters = {
  judul: n("Planter dan Nectar di Bee Swarm Simulator", "Planters and Nectar in Bee Swarm Simulator"),
  ket: n(
    "Planter mana yang dibeli dulu, field mana yang memberi Nectar apa, dan item yang pasti didapat dari kombinasi tertentu. Angkanya dari wiki game-nya, per 1 Januari 2027.",
    "Which planter to buy first, which field gives which Nectar, and the items certain combinations always drop. The numbers come from the game's wiki, as of 1 January 2027.",
  ),
  baris: [
    b("Cara kerjanya dalam satu menit", "How it works in one minute", "Tanam planter di field, biarkan tumbuh, lalu panen. Kamu mendapat item, pollen, dan Nectar: buff yang jenisnya ditentukan oleh field-nya, bukan oleh planter-nya.", "Place a planter in a field, let it grow, harvest it. You get items, pollen and Nectar: a buff whose type depends on the field, not on the planter.", {
      pajang: ["Paper Planter", "Plastic Planter", "Candy Planter", "Blue Clay Planter", "Red Clay Planter"],
      butir: [
        ["Paling banyak 3 planter sekaligus, satu per field, dan satu dari tiap jenis.", "You can have 3 planters at once, one per field and one of each type."],
        ["Planter hanya tumbuh selama kamu bermain. Dengan Offline Voucher, planter terus tumbuh sampai 24 jam sesudah kamu keluar.", "Planters only grow while you play. With an Offline Voucher they keep growing for up to 24 hours after you leave."],
        ["Planter menunggu sampai kamu mengambilnya, jadi tidak ada yang hilang kalau kamu terlambat.", "They wait until you collect them, so being late costs you nothing."],
      ],
      foto: [g("planter-pesticide", "Pesticide Planter (hijau) dan Candy Planter (merah muda) di titik yang sama", "A Pesticide Planter (green) and a Candy Planter (pink) in the same spot")],
    }),
    b("Planter pertamamu", "Your first planter", "Paper Planter dijual di Pro Shop seharga 25.000 Honey dan 1 Sunflower Seed. Sekali pakai, tapi tumbuh dalam 1 jam, jadi cocok untuk mencoba dan untuk quest Nectar yang kecil.", "The Paper Planter costs 25,000 Honey and 1 Sunflower Seed at the Pro Shop. It's single-use, but it grows in 1 hour, which makes it good for trying things out and for small Nectar quests.", {
      langkah: [
        ["Beli beberapa Paper Planter. Kamu bisa menyimpan 100.", "Buy a few Paper Planters. You can hold 100."],
        ["Berdiri di field yang Nectar-nya kamu butuhkan, lalu pakai planter dari inventory atau hotbar.", "Stand in the field whose Nectar you need and use the planter from your inventory or hotbar."],
        ["Panen pollen di field yang sama. Bee yang minum dari planter mempercepatnya dan memberi sedikit Nectar.", "Collect pollen in that same field. Bees that sip from the planter speed it up and give you a little Nectar."],
        ["Ambil sesudah tumbuh penuh. Di bawah itu hadiahnya lebih sedikit.", "Harvest once it's fully grown. Before that you get less."],
      ],
    }),
    b("Planter permanen: harga untuk awal permainan", "Reusable planters: early prices", "Ini cuma dibeli sekali dan bisa dipakai terus. Plastic Planter sangat murah untuk sesuatu yang kamu pakai selamanya, jadi ambil begitu toko Dapper Bear terbuka.", "You buy these once and use them forever. The Plastic Planter is very cheap for something permanent, so get it as soon as you can reach Dapper Bear's Shop.", {
      pajang: ["Plastic Planter", "Candy Planter", "Blue Clay Planter", "Red Clay Planter", "Tacky Planter"],
      butir: [
        ["Plastic Planter, toko Dapper Bear: 750.000 Honey, 3 Magic Bean, 1 Soft Wax.", "Plastic Planter, Dapper Bear's Shop: 750,000 Honey, 3 Magic Beans, 1 Soft Wax."],
        ["Candy Planter, toko Dapper Bear: 5.000.000 Honey, 5 Magic Bean, 30 Gumdrops, 3 Jelly Beans, 5 Soft Wax.", "Candy Planter, Dapper Bear's Shop: 5,000,000 Honey, 5 Magic Beans, 30 Gumdrops, 3 Jelly Beans, 5 Soft Wax."],
        ["Blue Clay Planter, Blue HQ: 10.000.000 Honey, 5 Magic Bean, 15 Blue Extract, 20 Soft Wax.", "Blue Clay Planter, Blue HQ: 10,000,000 Honey, 5 Magic Beans, 15 Blue Extracts, 20 Soft Wax."],
        ["Red Clay Planter, Red HQ: 10.000.000 Honey, 5 Magic Bean, 15 Red Extract, 20 Soft Wax.", "Red Clay Planter, Red HQ: 10,000,000 Honey, 5 Magic Beans, 15 Red Extracts, 20 Soft Wax."],
        ["Tacky Planter, toko Dapper Bear: 50.000.000 Honey, 10 Magic Bean, 1 Purple Potion, 5 Hard Wax, 20 Soft Wax.", "Tacky Planter, Dapper Bear's Shop: 50,000,000 Honey, 10 Magic Beans, 1 Purple Potion, 5 Hard Wax, 20 Soft Wax."],
      ],
    }),
    b("Planter permanen: harga untuk akhir permainan", "Reusable planters: late prices", "Mulai dari sini bahannya lebih sulit daripada Honey-nya. Kumpulkan wax dan Magic Bean dari planter yang lebih murah.", "From here on the materials are harder than the Honey. Collect wax and Magic Beans from your cheaper planters.", {
      pajang: ["Pesticide Planter", "Heat-Treated Planter", "Hydroponic Planter", "Petal Planter", "The Planter Of Plenty"],
      butir: [
        ["Pesticide Planter: 750 juta Honey, 25 Magic Bean, 25 Neonberry, 15 Glue, 3 Caustic Wax, 10 Hard Wax.", "Pesticide Planter: 750 million Honey, 25 Magic Beans, 25 Neonberries, 15 Glue, 3 Caustic Wax, 10 Hard Wax."],
        ["Hydroponic Planter: 750 miliar Honey, 75 Magic Bean, 750 Blue Extract, 500 Soft Wax, 25 Caustic Wax, 1 Turpentine. Butuh 150 quest Bucko Bee.", "Hydroponic Planter: 750 billion Honey, 75 Magic Beans, 750 Blue Extracts, 500 Soft Wax, 25 Caustic Wax, 1 Turpentine. Needs 150 Bucko Bee quests."],
        ["Heat-Treated Planter: 750 miliar Honey, 75 Magic Bean, 750 Red Extract, 150 Hard Wax, 25 Swirled Wax, 1 Turpentine. Butuh 150 quest Riley Bee.", "Heat-Treated Planter: 750 billion Honey, 75 Magic Beans, 750 Red Extracts, 150 Hard Wax, 25 Swirled Wax, 1 Turpentine. Needs 150 Riley Bee quests."],
        ["Petal Planter: 5 triliun Honey, 100 Magic Bean, 100 Glitter, 250 Soft Wax, 50 Swirled Wax, 25 Super Smoothie.", "Petal Planter: 5 trillion Honey, 100 Magic Beans, 100 Glitter, 250 Soft Wax, 50 Swirled Wax, 25 Super Smoothies."],
        ["The Planter Of Plenty: 100 triliun Honey, 500 Magic Bean, 100 Super Smoothie, 100 Swirled Wax, 100 Caustic Wax, 25 Turpentine.", "The Planter Of Plenty: 100 trillion Honey, 500 Magic Beans, 100 Super Smoothies, 100 Swirled Wax, 100 Caustic Wax, 25 Turpentine."],
      ],
      foto: [g("petal-planter-toko", "Petal Planter di Petal Shop", "The Petal Planter in the Petal Shop")],
    }),
    b("Waktu tumbuh dan field yang paling cepat", "Growth times and the fastest fields", "Waktunya dihitung tanpa bonus. Taruh planter di field yang cocok, dan kamu menghemat jam bermain.", "These are times without any bonus. Put a planter in a field that suits it and you save hours of playing.", {
      butir: [
        ["Paper 1 jam, Ticket 2 jam, Plastic 2 jam, Sticker 3 jam, Festive 4 jam: tidak punya field favorit.", "Paper 1 hour, Ticket 2 hours, Plastic 2 hours, Sticker 3 hours, Festive 4 hours: no favourite field."],
        ["Candy 4 jam: 25% lebih cepat di Strawberry Field, Pineapple Patch, dan Coconut Field.", "Candy 4 hours: 25% faster in the Strawberry Field, Pineapple Patch and Coconut Field."],
        ["Red Clay dan Blue Clay 6 jam: 25% lebih cepat di field yang punya bunga merah atau biru.", "Red Clay and Blue Clay 6 hours: 25% faster in fields with red or blue flowers."],
        ["Tacky 8 jam: 25% lebih cepat di lima field pertama. Pesticide 10 jam: 30% lebih cepat di Strawberry, Spider, dan Bamboo Field.", "Tacky 8 hours: 25% faster in the first five fields. Pesticide 10 hours: 30% faster in the Strawberry, Spider and Bamboo Fields."],
        ["Heat-Treated dan Hydroponic 12 jam, Petal 14 jam: sampai 50% lebih cepat di bunga merah, biru, dan putih.", "Heat-Treated and Hydroponic 12 hours, Petal 14 hours: up to 50% faster on red, blue and white flowers."],
        ["The Planter Of Plenty 16 jam: 50% lebih cepat di Pepper Patch, Stump, Coconut, dan Mountain Top Field.", "The Planter Of Plenty 16 hours: 50% faster in the Pepper Patch, Stump, Coconut and Mountain Top Fields."],
      ],
    }),
    b("Cara membuat planter tumbuh lebih cepat", "How to make planters grow faster", "Cara yang gratis adalah memanen di field tempat planter-nya berdiri. Bee dengan energi lebih besar menambah pertumbuhan lebih banyak per tegukan.", "The free way is to farm in the field where your planter stands. Bees with more energy add more growth per sip.", {
      pajang: ["Glitter", "Shy Bee", "Cloud Vial"],
      butir: [
        ["Glitter di field itu: 25% lebih cepat sampai dipanen.", "Glitter on that field: 25% faster until you harvest."],
        ["Awan: 8% lebih cepat per awan, sampai 20%. Pakai Cloud Vial atau Windy Bee.", "Clouds: 8% faster each, up to 20%. Use a Cloud Vial or Windy Bee."],
        ["Shy Bee dua kali lebih sering minum, dan menyumbang dua kali lebih banyak.", "Shy Bee sips twice as often and adds twice as much growth."],
        ["Blue Clay dihindari bee merah, Red Clay dihindari bee biru. Pilih sesuai warna hive-mu.", "Red bees avoid the Blue Clay Planter, blue bees avoid the Red Clay Planter. Pick the one that fits your hive."],
      ],
    }),
    b("Kenapa planter-mu makin lambat", "Why your planters keep getting slower", "Setiap panen membuat field itu lelah, paling sedikit 1 jam. Lelahnya menumpuk sampai paling banyak 48 jam. Di field yang lelah, planter berikutnya tumbuh lebih lambat. Tandanya: planter-nya cokelat, bukan hijau.", "Every harvest wears the field out by at least 1 hour. The wear adds up, to 48 hours at most. In a worn field the next planter grows more slowly. You can tell by the colour: the planter looks brown instead of green.", {
      butir: [
        ["Pindahkan planter ke field lain sesudah tiap panen.", "Move your planter to another field after every harvest."],
        ["Tiap jenis Nectar ada di minimal tiga field, jadi kamu bisa berganti tanpa kehilangan jenisnya.", "Every Nectar type comes from at least three fields, so you can rotate without losing the type."],
        ["Warnanya bisa kembali hijau, tapi field-nya tetap lelah. Hitung waktunya, jangan percaya warnanya saja.", "The colour can turn green again while the field is still worn. Go by time, not by colour alone."],
      ],
    }),
    b("Field mana memberi Nectar apa", "Which field gives which Nectar", "Simpan daftar ini untuk quest. Dapper Bear dan beberapa quest Beesmas meminta jenis tertentu.", "Keep this list for quests. Dapper Bear and several Beesmas quests ask for a specific type.", {
      butir: [
        ["Comforting: Dandelion Field, Bamboo Field, dan Pine Tree Forest.", "Comforting: Dandelion Field, Bamboo Field and Pine Tree Forest."],
        ["Motivating: Mushroom Field, Spider Field, Stump Field, dan Rose Field.", "Motivating: Mushroom Field, Spider Field, Stump Field and Rose Field."],
        ["Satisfying: Sunflower Field, Pineapple Patch, dan Pumpkin Patch.", "Satisfying: Sunflower Field, Pineapple Patch and Pumpkin Patch."],
        ["Refreshing: Blue Flower Field, Strawberry Field, dan Coconut Field.", "Refreshing: Blue Flower Field, Strawberry Field and Coconut Field."],
        ["Invigorating: Clover Field, Cactus Field, Mountain Top Field, dan Pepper Patch.", "Invigorating: Clover Field, Cactus Field, Mountain Top Field and Pepper Patch."],
      ],
    }),
    b("Apa yang diberikan tiap Nectar", "What each Nectar does", "Angka pertama berlaku saat buff hampir habis, angka kedua saat penuh 24 jam. Semua jenis juga memberi x1,01 sampai x1,05 Honey Per Pollen.", "The first number applies when the buff is nearly gone, the second at a full 24 hours. Every type also gives x1.01 to x1.05 Honey Per Pollen.", {
      butir: [
        ["Comforting: x1,1 sampai x1,5 Blue Pollen, x1,1 sampai x2 Convert Rate di hive, dan x1,2 sampai x2 Convert Rate untuk bee tanpa warna.", "Comforting: x1.1 to x1.5 Blue Pollen, x1.1 to x2 Convert Rate at the hive and x1.2 to x2 Convert Rate for colourless bees."],
        ["Motivating: x1,1 sampai x1,5 Blue Pollen dan Convert Rate, serta +1% sampai +5% Bee Ability Rate.", "Motivating: x1.1 to x1.5 Blue Pollen and Convert Rate, plus +1% to +5% Bee Ability Rate."],
        ["Satisfying: x1,2 sampai x2 White Pollen dan Red Convert Rate, serta x1,05 sampai x1,5 Honey di hive.", "Satisfying: x1.2 to x2 White Pollen and Red Convert Rate, plus x1.05 to x1.5 Honey at the hive."],
        ["Refreshing: x1,1 sampai x1,5 Red Pollen, x1,2 sampai x2 Blue Convert Rate, dan +5% sampai +20% Unique Instant Conversion.", "Refreshing: x1.1 to x1.5 Red Pollen, x1.2 to x2 Blue Convert Rate and +5% to +20% Unique Instant Conversion."],
        ["Invigorating: x1,1 sampai x1,5 Red Pollen dan Convert Rate, serta x1,02 sampai x1,1 Bee Attack.", "Invigorating: x1.1 to x1.5 Red Pollen and Convert Rate, plus x1.02 to x1.1 Bee Attack."],
      ],
    }),
    b("Nectar terbaik untuk warna hive-mu", "The best Nectar for your hive colour", "Perhatikan: field merah seperti Strawberry memberi Refreshing, dan field biru seperti Stump memberi Motivating. Warna field tidak menentukan segalanya, jadi pilih berdasarkan buff-nya.", "Careful: a red field like Strawberry gives Refreshing, and a blue one like Stump gives Motivating. Field colour doesn't decide everything, so pick by the buff.", {
      butir: [
        ["Hive biru: Comforting, Motivating, dan Satisfying, kata empat pemain.", "Blue hive: Comforting, Motivating and Satisfying, say four players."],
        ["Hive merah: Invigorating dan Refreshing dulu, lalu Motivating.", "Red hive: Invigorating and Refreshing first, then Motivating."],
        ["Hive putih atau campuran: Satisfying.", "White or mixed hive: Satisfying."],
        ["Melawan boss: Invigorating, karena itu satu-satunya yang menambah Bee Attack.", "Boss fights: Invigorating, the only one that adds Bee Attack."],
      ],
    }),
    b("Planter mana memberi Nectar lebih banyak", "Which planters give more Nectar", "Field menentukan jenisnya, planter menentukan jumlahnya. Dengan pasangan yang cocok, kamu butuh lebih sedikit panen untuk quest.", "The field sets the type, the planter sets the amount. With a good match you need fewer harvests per quest.", {
      butir: [
        ["Comforting: Blue Clay x1,2, Tacky x1,25, Hydroponic x1,4, Petal x1,5.", "Comforting: Blue Clay x1.2, Tacky x1.25, Hydroponic x1.4, Petal x1.5."],
        ["Motivating: Candy x1,2, Pesticide x1,3, Heat-Treated x1,4.", "Motivating: Candy x1.2, Pesticide x1.3, Heat-Treated x1.4."],
        ["Satisfying: Red Clay x1,2, Tacky x1,25, Pesticide x1,3, Petal x1,5.", "Satisfying: Red Clay x1.2, Tacky x1.25, Pesticide x1.3, Petal x1.5."],
        ["Refreshing: Blue Clay x1,2, Hydroponic x1,4.", "Refreshing: Blue Clay x1.2, Hydroponic x1.4."],
        ["Invigorating: Red Clay x1,2, Heat-Treated x1,4.", "Invigorating: Red Clay x1.2, Heat-Treated x1.4."],
        ["Semua jenis: Paper cuma x0,75, The Planter Of Plenty x1,5, Ticket dan Sticker x2, Festive x3.", "Every type: Paper only x0.75, The Planter Of Plenty x1.5, Ticket and Sticker x2, Festive x3."],
      ],
    }),
    b("Berapa kuat buff-nya kalau belum penuh", "How strong a partly filled Nectar is", "Kamu tidak perlu selalu 24 jam. Jam pertama memberi kenaikan paling besar, jadi dua jenis yang setengah penuh sering lebih berguna daripada satu yang penuh.", "You don't always need 24 hours. The first hours add the most, so two half-full types are often more useful than one full one.", {
      butir: [
        ["Contoh Comforting, Blue Pollen: 6 jam memberi sekitar x1,25.", "Comforting's Blue Pollen as an example: 6 hours give about x1.25."],
        ["12 jam: sekitar x1,35. 18 jam: sekitar x1,43.", "12 hours: about x1.35. 18 hours: about x1.43."],
        ["24 jam: x1,5. Lebih dari 24 jam tidak bisa.", "24 hours: x1.5. You can't go above 24 hours."],
        ["Nectar terus berkurang walaupun kamu keluar dari game.", "Nectar keeps running out even while you're offline."],
      ],
    }),
    b("Simpan Nectar di Nectar Pot", "Save Nectar in the Nectar Pot", "Ada di area 30 bee. Harganya 5 tiket per simpanan, dan isinya tidak berkurang selama di dalam. Simpan sebelum keluar dari game, lalu ambil saat kamu mau boost.", "It's in the 30-bee area. Each deposit costs 5 tickets, and what's inside doesn't run out. Store it before you log off and take it out when you boost.", {
      butir: [
        ["Hanya satu jenis pada satu waktu. Ambil dulu yang lama sebelum menyimpan yang baru.", "It holds one type at a time. Take out the old one before you store another."],
        ["Simpan jumlah yang besar, karena biayanya sama untuk 2 jam atau 20 jam.", "Store large amounts, since 2 hours cost as much as 20."],
        ["Mengambil dari pot tidak dihitung untuk quest Nectar.", "Taking Nectar out of the pot doesn't count for Nectar quests."],
      ],
    }),
    b("Nectar Condenser: ubah 12 jam menjadi vial", "Nectar Condenser: turn 12 hours into a vial", "Di area 35 bee, dekat Wind Shrine. 12 jam Nectar menjadi satu vial berisi 4 jam, jadi kamu kehilangan dua pertiga. Lakukan ini hanya kalau kamu butuh vial-nya.", "In the 35-bee area, near the Wind Shrine. 12 hours of Nectar become one vial with 4 hours, so you lose two thirds. Only do this if you need the vial itself.", {
      pajang: ["Comforting Vial", "Invigorating Vial"],
      butir: [
        ["Comforting Vial: untuk Diamond Mask (1) dan Tide Popper (3).", "Comforting Vial: for the Diamond Mask (1) and the Tide Popper (3)."],
        ["Invigorating Vial: untuk Demon Mask (1) dan Dark Scythe (3).", "Invigorating Vial: for the Demon Mask (1) and the Dark Scythe (3)."],
        ["Satisfying Vial: untuk Gummy Mask (1) dan Gummyballer (3).", "Satisfying Vial: for the Gummy Mask (1) and the Gummyballer (3)."],
        ["Kamu bisa menyimpan 10 vial per jenis. Tiap kali ada peluang 4% mendapat sticker.", "You can hold 10 vials per type. Each use has a 4% chance to drop a sticker."],
      ],
    }),
    b("Kombinasi yang pasti memberi item langka", "Combinations that always give rare items", "Sebagian planter memberi hadiah khusus di field tertentu, asal tumbuh penuh. Jadikan ini tujuan kalau kamu belum butuh Nectar tertentu.", "Some planters give a special reward in certain fields, as long as they're fully grown. Aim for these when you don't need a specific Nectar.", {
      butir: [
        ["10 Stinger: Red Clay di Clover, lalu Spider, lalu Cactus Field. Bisa diulang tiap 2 minggu.", "10 Stingers: Red Clay in the Clover, then Spider, then Cactus Field. Repeatable every 2 weeks."],
        ["10 Glue: Candy di Stump Field, 3 kali berturut-turut. Tiap 1 minggu.", "10 Glue: Candy in the Stump Field, 3 times in a row. Every 1 week."],
        ["10 Micro-Converter atau lebih: Blue Clay di Spider Field.", "10 or more Micro-Converters: Blue Clay in the Spider Field."],
        ["25 Neonberry: Pesticide di Stump, lalu Mountain Top, lalu Coconut Field. Tiap 1 minggu.", "25 Neonberries: Pesticide in the Stump, then Mountain Top, then Coconut Field. Every 1 week."],
        ["Minimal 1 Loaded Dice: Tacky di Mountain Top Field. Tiap 1 bulan.", "At least 1 Loaded Dice: Tacky in the Mountain Top Field. Every 1 month."],
        ["1 sampai 5 Oil: Paper di Sunflower Field. 1 sampai 7 Enzymes: Paper di Pineapple Patch.", "1 to 5 Oil: Paper in the Sunflower Field. 1 to 7 Enzymes: Paper in the Pineapple Patch."],
      ],
    }),
    b("Swirled Wax dan Caustic Wax dari planter murah", "Swirled and Caustic Wax from cheap planters", "Kamu membutuhkan keduanya untuk alat akhir. Dengan planter murah kamu bisa mendapat beberapa tiap bulan, asal tumbuh penuh dan di field yang tepat.", "You need both for endgame gear. Cheap planters give you several a month, as long as they're fully grown and in the right field.", {
      pajang: ["Swirled Wax", "Caustic Wax"],
      butir: [
        ["Plastic: Swirled di Coconut Field, Caustic di Rose Field.", "Plastic: Swirled in the Coconut Field, Caustic in the Rose Field."],
        ["Candy: Swirled di Cactus Field, Caustic di Mountain Top Field.", "Candy: Swirled in the Cactus Field, Caustic in the Mountain Top Field."],
        ["Red Clay: Swirled di Sunflower Field, Caustic di Clover Field.", "Red Clay: Swirled in the Sunflower Field, Caustic in the Clover Field."],
        ["Blue Clay: Swirled di Spider Field, Caustic di Clover Field.", "Blue Clay: Swirled in the Spider Field, Caustic in the Clover Field."],
        ["Tacky: Swirled di Pumpkin Patch, Caustic di Bamboo Field.", "Tacky: Swirled in the Pumpkin Patch, Caustic in the Bamboo Field."],
        ["Tiap pasangan bisa diulang sesudah sekitar satu bulan. Untuk Candy, wiki juga menyebut 36 hari, jadi lebih aman menunggu selama itu.", "Each pair can be repeated after about a month. For Candy the wiki also mentions 36 days, so wait that long to be safe."],
      ],
    }),
    b("Rantai 100 Extract dan hadiah besar lain", "The 100 Extract chains and other big rewards", "Untuk pemilik planter mahal. Urutan field-nya harus tepat.", "For owners of the expensive planters. The order of the fields matters.", {
      butir: [
        ["100 Blue Extract: Hydroponic di Blue Flower, Bamboo, Pine Tree, lalu Stump. Tiap 1 bulan.", "100 Blue Extracts: Hydroponic in Blue Flower, Bamboo, Pine Tree, then Stump. Every 1 month."],
        ["100 Red Extract: Heat-Treated di Mushroom, Strawberry, Rose, lalu Pepper. Tiap 1 bulan.", "100 Red Extracts: Heat-Treated in Mushroom, Strawberry, Rose, then Pepper. Every 1 month."],
        ["100 Oil: Hydroponic 3 kali berturut-turut di Sunflower Field. Tiap 1 bulan.", "100 Oil: Hydroponic 3 times in a row in the Sunflower Field. Every 1 month."],
        ["100 Enzymes: Heat-Treated 3 kali berturut-turut di Pineapple Patch. Tiap 1 bulan.", "100 Enzymes: Heat-Treated 3 times in a row in the Pineapple Patch. Every 1 month."],
        ["1 Loaded Dice sekitar tiap 22 jam: Hydroponic di Blue Flower Field, atau Heat-Treated di Mushroom Field.", "1 Loaded Dice about every 22 hours: Hydroponic in the Blue Flower Field, or Heat-Treated in the Mushroom Field."],
        ["10 Super Smoothie: The Planter Of Plenty di Bamboo Field. Tiap 1 bulan.", "10 Super Smoothies: The Planter Of Plenty in the Bamboo Field. Every 1 month."],
      ],
    }),
    b("Planter berasap: Puffshroom", "Smoking planters: Puffshrooms", "Mulai dari pertumbuhan 95%, planter bisa mulai berasap. Panen planter yang berasap setelah penuh, dan satu Puffshroom muncul. Kalahkan dengan mengumpulkan pollen di sekitarnya, bukan dengan serangan.", "From 95% growth on, a planter may start to smoke. Harvest a smoking planter at full growth and a Puffshroom appears. You beat it by collecting pollen around it, not by attacking.", {
      butir: [
        ["Ticket Planter dan Sticker Planter selalu berasap.", "Ticket Planters and Sticker Planters always smoke."],
        ["Paper dan Festive: peluang 10%. Plastic dan Candy: sekitar 14%.", "Paper and Festive: a 10% chance. Plastic and Candy: about 14%."],
        ["Red Clay dan Blue Clay: sekitar 17%. Tacky dan Pesticide: 20%. Petal: 25%.", "Red Clay and Blue Clay: about 17%. Tacky and Pesticide: 20%. Petal: 25%."],
        ["Puffshroom pertama bertahan 5 menit, jadi siapkan tas kosong sebelum memanen.", "The first Puffshroom lasts 5 minutes, so empty your bag before you harvest."],
      ],
    }),
    b("Ticket, Sticker, dan Festive Planter: kapan dipakai", "Ticket, Sticker and Festive Planters: when to use them", "Ketiganya sekali pakai dan memberi Nectar jauh lebih banyak. Simpan untuk field yang Nectar-nya sedang kamu butuhkan.", "All three are single-use and give much more Nectar. Keep them for a field whose Nectar you need right now.", {
      pajang: ["Ticket Planter", "Sticker Planter", "Festive Planter"],
      butir: [
        ["Ticket Planter: 2 jam, Nectar x2, dan pasti 10 tiket.", "Ticket Planter: 2 hours, x2 Nectar and a sure 10 tickets."],
        ["Sticker Planter: 3 jam, Nectar x2, pasti sticker, dan Puffshroom Rare atau lebih.", "Sticker Planter: 3 hours, x2 Nectar, sure stickers and a Puffshroom of Rare or better."],
        ["Festive Planter: 4 jam, Nectar x3, pasti 15 tiket. Hanya ada selama Beesmas.", "Festive Planter: 4 hours, x3 Nectar and a sure 15 tickets. Only available during Beesmas."],
        ["Lima pemain menaruh Festive Planter di Stump Field, karena berharap item langka seperti Diamond Egg. Wiki tidak menyebut field yang terbaik.", "Five players put the Festive Planter in the Stump Field, hoping for rare items such as a Diamond Egg. The wiki doesn't name a best field."],
      ],
    }),
    b("Rutinitas tiga planter yang mudah", "An easy three-planter routine", "Kamu boleh punya tiga sekaligus, jadi jangan biarkan satu tempat kosong. Contoh ini memakai planter murah saja.", "You can have three at a time, so don't leave a slot empty. This example only uses cheap planters.", {
      langkah: [
        ["Mulai bermain: tanam Plastic, Candy, dan satu Clay di tiga field yang berbeda.", "When you start playing, place Plastic, Candy and one Clay planter in three different fields."],
        ["Pilih field berdasarkan quest-mu. Tidak ada quest? Ambil pasangan wax atau Stinger di atas.", "Choose the fields by your quests. No quest? Use the wax or Stinger combinations above."],
        ["Panen pollen di field dengan planter paling lambat, supaya bee-mu mempercepatnya.", "Farm in the field with your slowest planter so your bees speed it up."],
        ["Panen Plastic sesudah 2 jam dan pindahkan ke field baru.", "Harvest Plastic after 2 hours and move it to a new field."],
        ["Sebelum keluar: simpan Nectar terbesar di Nectar Pot kalau kamu sudah punya 30 bee.", "Before you log off, store your largest Nectar in the Nectar Pot if you have 30 bees."],
      ],
    }),
    b("Kesalahan yang sering terjadi", "Common mistakes", "Kebanyakan berasal dari memikirkan planter-nya, bukan field-nya.", "Most of them come from thinking about the planter instead of the field.", {
      butir: [
        ["Memakai field yang sama terus. Sesudah beberapa panen, waktunya jauh lebih lama.", "Using the same field again and again. After a few harvests it takes much longer."],
        ["Memanen terlalu cepat untuk hadiah khusus. Semua kombinasi di atas butuh pertumbuhan penuh.", "Harvesting early when you want a special reward. All the combinations above need full growth."],
        ["Memakai Paper Planter untuk quest Nectar besar. Nectar-nya cuma x0,75.", "Using Paper Planters for a big Nectar quest. They only give x0.75."],
        ["Berharap planter tumbuh semalaman. Tanpa Offline Voucher, planter berhenti saat kamu keluar.", "Expecting planters to grow overnight. Without an Offline Voucher they stop when you leave."],
      ],
    }),
  ],
};
