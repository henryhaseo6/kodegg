// Bee Swarm Simulator: halaman boss (/panduan/bosses/). Darah, level, waktu kembali, hadiah, dan pola serangan dari wiki game-nya (Mobs, King Beetle, Tunnel Bear, Mondo Chick, Commando Chick,
// Stump Snail, Shell Amulet, Coconut Crab, Rogue Vicious Bee, Wild Windy Bee, Stick Bug Challenge; dibaca 1 Jan 2027). Trik yang memakai bug sengaja tidak ditulis. Tak ada yang diuji di dalam game.
import { b, g, n } from "./bee-swarm-alat.mjs";

export const bosses = {
  judul: n("Semua boss di Bee Swarm Simulator", "Every boss in Bee Swarm Simulator"),
  ket: n(
    "Letak, darah, waktu kembali, pola serangan, dan hadiah tiap boss, serta level bee yang kamu butuhkan. Angkanya dari wiki game-nya, per 1 Januari 2027.",
    "Location, health, respawn time, attack pattern and rewards for every boss, plus the bee level you need. The numbers come from the game's wiki, as of 1 January 2027.",
  ),
  baris: [
    b("Semua boss dalam satu daftar", "Every boss at a glance", "Lihat levelnya dulu, baru darahnya. Level itu adalah level bee yang kamu butuhkan supaya serangannya tidak meleset.", "Look at the level first, then at the health. The level tells you which bee level you need so your attacks don't miss.", {
      pajang: ["Mondo Chick", "Commando Chick", "Coconut Crab", "Stick Bug", "Vicious Bee", "Windy Bee"],
      butir: [
        ["King Beetle: level 7, 2.500 darah, kembali tiap 24 jam.", "King Beetle: level 7, 2,500 health, back every 24 hours."],
        ["Tunnel Bear: level 9, 10.000 darah, kembali tiap 48 jam.", "Tunnel Bear: level 9, 10,000 health, back every 48 hours."],
        ["Commando Chick: level 3 sampai 25, darahnya 150 sampai 10.000.000, kembali tiap 30 menit.", "Commando Chick: level 3 to 25, 150 to 10,000,000 health, back every 30 minutes."],
        ["Mondo Chick: level 8, 300.000 darah, muncul tiap awal jam.", "Mondo Chick: level 8, 300,000 health, spawns on the hour."],
        ["Stump Snail: level 6, 30.000.000 darah, kembali tiap 96 jam.", "Stump Snail: level 6, 30,000,000 health, back every 96 hours."],
        ["Coconut Crab: level 12, 250.000 darah, kembali tiap 36 jam.", "Coconut Crab: level 12, 250,000 health, back every 36 hours."],
      ],
    }),
    b("Kenapa bee-mu terus meleset", "Why your bees keep missing", "Ini penyebab paling umum boss terasa mustahil. Bee yang levelnya di bawah boss sering meleset, dan makin jauh selisihnya, makin parah. Bee dengan level sama atau lebih tinggi tidak pernah meleset.", "This is the most common reason a boss feels impossible. Bees below the boss's level often miss, and the bigger the gap, the worse it gets. Bees at the same level or higher never miss.", {
      butir: [
        ["King Beetle butuh bee level 7, Mondo Chick level 8, Tunnel Bear level 9, Coconut Crab level 12.", "King Beetle wants level 7 bees, Mondo Chick level 8, Tunnel Bear level 9 and Coconut Crab level 12."],
        ["Precise Bee dihitung 1 level lebih tinggi saat menyerang, atau 2 level kalau Gifted.", "A Precise Bee counts as 1 level higher when it attacks, or 2 levels if it's Gifted."],
        ["Saat Mondo Chick atau Commando Chick bersembunyi di telurnya, hampir semua serangan tertahan. Itu bukan salah level bee-mu.", "While Mondo Chick or Commando Chick hides in its egg, nearly every hit is blocked. That isn't your bees' level."],
      ],
    }),
    b("Cara menambah kerusakan sebelum melawan", "How to hit harder before a fight", "Kamu tidak perlu mengganti seluruh hive. Beberapa bee dan item ini sudah terasa bedanya.", "You don't need to rebuild your hive. A few bees and items already make a clear difference.", {
      pajang: ["Vicious Bee", "Rage Bee", "Lion Bee", "Precise Bee", "Spicy Bee", "Stinger", "Oil"],
      butir: [
        ["Bee penyerang: Vicious Bee, Rage Bee, Lion Bee, Precise Bee, dan Spicy Bee.", "Fighting bees: Vicious Bee, Rage Bee, Lion Bee, Precise Bee and Spicy Bee."],
        ["Semua bee Gifted menyerang x1,5 lebih kuat daripada versi biasanya.", "Every Gifted bee hits x1.5 harder than its normal version."],
        ["Satu Stinger memberi x1,5 Bee Attack selama 30 detik. Simpan dulu kalau kamu belum punya Vicious Bee, karena telurnya butuh 250.", "One Stinger gives x1.5 Bee Attack for 30 seconds. Save them if you don't have a Vicious Bee yet, since its egg costs 250."],
        ["Oil menambah kecepatanmu dan bee-mu x1,2 selama 10 menit.", "Oil makes you and your bees x1.2 faster for 10 minutes."],
        ["Fire Mask memberi +15% Bee Attack, Demon Mask +25%.", "The Fire Mask gives +15% Bee Attack, the Demon Mask +25%."],
        ["Kosongkan tasmu sebelum melawan. Kalau kalah, pollen di dalamnya hilang.", "Empty your bag first. If you die, you lose the pollen in it."],
      ],
    }),
    b("King Beetle: letak dan cara mengalahkannya", "King Beetle: where he is and how to win", "Pintu sarangnya ada di dinding antara Blue Flower Field dan Clover Field, di atas bunga biru yang paling dekat dengan Blue HQ. Dindingnya transparan dan bisa ditembus.", "The way into his lair is in the wall between the Blue Flower Field and the Clover Field, above the blue flower closest to the Blue HQ. The wall is see-through and you can walk right into it.", {
      langkah: [
        ["Masuk dengan tas kosong. Untuk pertama kali, wiki menyarankan 20 sampai 25 bee dengan level 7.", "Go in with an empty bag. For a first win the wiki suggests 20 to 25 bees at level 7."],
        ["Berhenti sebentar di tepi sarang. Dia butuh sekitar 3 detik untuk membidik, lalu menerjang.", "Stop for a moment at the edge of the lair. He takes about 3 seconds to aim, then lunges."],
        ["Lari begitu dia membidik. Terjangannya menuju tempatmu tadi, bukan tempatmu sekarang.", "Run as soon as he has aimed. He lunges at where you were, not at where you are."],
        ["Tetap cukup dekat. Kalau terlalu jauh, bee-mu kembali kepadamu dan berhenti menyerang.", "Stay fairly close. If you run too far, your bees fly back to you and stop attacking."],
        ["Jangan sampai mati: darahnya kembali penuh.", "Don't die: his health resets."],
      ],
    }),
    b("Hadiah King Beetle dan peluang amulet", "King Beetle rewards and amulet odds", "Peluang King Beetle Amulet selalu 1 banding 7, dan Loot Luck tidak mengubahnya. Yang naik adalah kualitasnya: makin sering kamu menang, makin baik amulet-nya, sampai 100 kemenangan.", "The King Beetle Amulet always has a 1 in 7 chance, and Loot Luck doesn't change that. What does improve is its quality: the more wins you have, the better the amulet, up to 100 wins.", {
      butir: [
        ["Kemenangan pertama: 100 Treat, 5 tiket, dan 1 sampai 5 Royal Jelly.", "First win: 100 Treats, 5 tickets and 1 to 5 Royal Jellies."],
        ["Sesudahnya selalu ada 3 Royal Jelly, 5 Gumdrops, 5 tiket, dan Moon Charm.", "After that you always get 3 Royal Jellies, 5 Gumdrops, 5 tickets and Moon Charms."],
        ["Yang langka: Star Jelly, Night Bell, Gold Egg, dan Diamond Egg.", "Rare drops: Star Jelly, Night Bell, Gold Egg and Diamond Egg."],
        ["Amulet-nya bisa memberi bonus pollen untuk field tertentu, Convert Rate, atau Bee Attack. Sejak update 25 Desember ada stat baru, misalnya Max Blue Boost Stacks di gambar.", "The amulet can give bonus pollen in certain fields, Convert Rate or Bee Attack. Since the 25 December update there are new stats, such as the Max Blue Boost Stacks in the picture."],
        ["King Beetle dan Tunnel Bear ikut diubah di update itu. Wiki belum menulis rinciannya, jadi pertarungan dan hadiahnya bisa sedikit berbeda dari halaman ini.", "King Beetle and Tunnel Bear changed in that update too. The wiki doesn't have the details yet, so their fights and rewards may differ a little from this page."],
      ],
      foto: [g("amulet-king-beetle", "King Beetle Amulet yang bagus untuk hive biru", "A King Beetle Amulet that suits a blue hive")],
    }),
    b("Tunnel Bear: cara masuk dan bertahan", "Tunnel Bear: how to get in and survive", "Sentuhannya memberi 1.000 kerusakan, jadi langsung mematikan. Untungnya jalannya lambat, lurus, dan kecepatannya tidak pernah berubah. Waktumu 2 menit 30 detik.", "His touch deals 1,000 damage, which kills you outright. Luckily he walks slowly, in a straight line and at a constant speed. You get 2 minutes and 30 seconds.", {
      langkah: [
        ["Masuk lewat cerobong di atas Instant Converter dekat Pineapple Patch.", "Drop through the chimney on top of the Instant Converter near the Pineapple Patch."],
        ["Lewati dinding putih yang setengah transparan, lalu segera menjauh. Dia jatuh dari atap dekat pintu masuk.", "Walk through the half see-through white wall, then move away at once. He drops from the roof near the entrance."],
        ["Berjalanlah di depannya. Kalau bee-mu mulai kembali kepadamu, kamu terlalu jauh: melambatlah sedikit.", "Walk ahead of him. If your bees start flying back to you, you're too far away: slow down a little."],
        ["Jangan mengambil token di dekat badannya. Area yang mematikan lebih lebar daripada badannya.", "Never grab tokens near his body. The deadly area is wider than he is."],
        ["Keluar lewat Teleport Pad abu-abu di tengah terowongan. Kamu muncul di dekat Sunflower Field.", "Leave through the grey Teleport Pad in the middle of the tunnel. It takes you back near the Sunflower Field."],
      ],
    }),
    b("Hadiah Tunnel Bear: satu Gifted Egg pasti", "Tunnel Bear rewards: one sure Gifted egg", "Kemenangan pertamamu pasti memberi satu telur Gifted. Inilah alasan terbaik untuk menaikkan level bee-mu sejak awal.", "Your first win always gives one Gifted egg. That's the best reason to level your bees up early.", {
      pajang: ["Gifted Silver Egg", "Gifted Gold Egg", "Star Egg"],
      butir: [
        ["Pertama kali: Gifted Silver Egg, Gifted Gold Egg, Gifted Diamond Egg, atau Star Egg, serta 5.000.000 Honey.", "First time: a Gifted Silver Egg, Gifted Gold Egg, Gifted Diamond Egg or Star Egg, plus 5,000,000 Honey."],
        ["Sesudahnya selalu 5.000.000 Honey, 5 Royal Jelly, 10 tiket, dan 20 Moon Charm.", "After that always 5,000,000 Honey, 5 Royal Jellies, 10 tickets and 20 Moon Charms."],
        ["Sering juga ada Robo Pass, Ant Pass, dan Glitter.", "Robo Passes, Ant Passes and Glitter are common extras."],
        ["Tokennya jatuh dalam satu garis lurus. Yang tidak terjangkau diambil otomatis sebelum hilang.", "His tokens drop in one straight line. The ones you can't reach are collected for you before they vanish."],
      ],
    }),
    b("Mondo Chick: boss bersama tiap jam", "Mondo Chick: the hourly group boss", "Muncul di Mountain Top Field tepat di awal jam, dan hadiahnya untuk semua yang ikut menyerang. Jadi kamu tidak perlu hive yang kuat, cukup hadir tepat waktu.", "It appears in the Mountain Top Field on the hour, and everyone who joins in gets rewards. You don't need a strong hive, you just need to be there on time.", {
      butir: [
        ["Lihat hitungan mundurnya di samping Mountain Top Shop. Kamu butuh 25 bee untuk sampai ke sana.", "Check the countdown on the side of the Mountain Top Shop. You need 25 bees to get up there."],
        ["Sentuhannya memberi 75 kerusakan dan arahnya sering berubah, jadi jaga jarak.", "Its touch deals 75 damage and it changes direction a lot, so keep your distance."],
        ["Kalau masuk ke telurnya, pecahkan dengan 7.500 kerusakan. Kalau tidak, telurnya pecah sendiri sesudah 23 detik.", "When it hides in its egg, break the shell with 7,500 damage. Otherwise it cracks by itself after 23 seconds."],
        ["Kalau sesudah 15 menit belum kalah, dia kabur.", "If it's still standing after 15 minutes, it runs away."],
        ["Mythic Egg dan Star Treat bisa jatuh, tapi sangat langka.", "A Mythic Egg and a Star Treat can drop, but they're extremely rare."],
      ],
    }),
    b("Mondo Chick Blessing: makin cepat, makin banyak", "Mondo Chick Blessing: the faster, the better", "Selain item, kamu mendapat buff yang jumlahnya bergantung pada waktu. Di server yang ramai, angkanya jauh lebih tinggi.", "Besides items you get a buff, and the number of stacks depends on the time. Busy servers score far higher.", {
      butir: [
        ["Di bawah 5 detik: x10. 11 sampai 15 detik: x8.", "Under 5 seconds: x10. 11 to 15 seconds: x8."],
        ["21 sampai 30 detik: x6. 31 sampai 59 detik: x5.", "21 to 30 seconds: x6. 31 to 59 seconds: x5."],
        ["1 menit sampai 2 menit 30 detik: x4. Sampai 5 menit: x3.", "1 minute to 2 minutes 30 seconds: x4. Up to 5 minutes: x3."],
        ["Sampai 10 menit: x2. Lebih lama dari itu: x1.", "Up to 10 minutes: x2. Anything longer: x1."],
        ["Hive kuat? Kalahkan dia tepat sebelum boost-mu, karena Blessing menambah Capacity x1,02 sampai x1,2.", "Strong hive? Beat it right before your boost, since the Blessing gives x1.02 to x1.2 Capacity."],
        ["Blessing baru selalu menggantikan yang lama, juga kalau jumlahnya lebih kecil.", "A new Blessing always replaces the old one, even if it's smaller."],
      ],
    }),
    b("Commando Chick: buka tempat persembunyiannya", "Commando Chick: open its hideout", "Ada di sebelah kiri Brown Bear dan Wealth Clock, di balik tanaman rambat. Kamu cukup memotongnya sekali, tanamannya tidak tumbuh lagi.", "It's to the left of Brown Bear and the Wealth Clock, behind some vines. You only cut them once, they never grow back.", {
      langkah: [
        ["Pakai Clippers, Scissors, Scythe, atau Dark Scythe. Clippers paling murah: 2.200 Honey di Noob Shop.", "Equip the Clippers, Scissors, Scythe or Dark Scythe. The Clippers are the cheapest: 2,200 Honey at the Noob Shop."],
        ["Berdiri di depan tanaman dan tekan E. Sesudah itu kamu boleh memakai alat lain.", "Stand in front of the vines and press E. After that you can use any tool you like."],
        ["Selesaikan rintangan kecil di dalamnya sampai ke ruang utama.", "Finish the small obstacle course inside to reach the main room."],
        ["Jauhi granat yang dilemparnya: 50 kerusakan, dibanding 20 untuk sentuhan biasa.", "Stay away from the grenades: 50 damage, against 20 for a normal touch."],
        ["Sesudah sekitar 12 detik dia masuk ke telur selama kira-kira 22 detik. Tunggu, lalu serang lagi.", "After about 12 seconds it hides in its egg for roughly 22 seconds. Wait, then attack again."],
      ],
    }),
    b("Hadiah Commando Chick per jumlah tangkapan", "Commando Chick rewards by capture count", "Makin banyak tangkapanmu, makin kuat dia, tapi kerusakanmu tersimpan kalau kamu pergi. Hadiah besarnya datang di jumlah tangkapan tertentu, jadi cicil saja.", "It gets stronger as your captures add up, but your damage is saved when you leave. The big prizes come at set capture counts, so chip away at it.", {
      pajang: ["Gold Egg", "Star Jelly", "Ticket", "Stinger", "Mythic Egg", "Star Treat", "Commander Bee"],
      butir: [
        ["Tangkapan ke-5: Glue. Ke-10: Gold Egg. Ke-15: Star Jelly.", "5th capture: Glue. 10th: a Gold Egg. 15th: a Star Jelly."],
        ["Ke-20: 3 Blue Extract. Ke-25: 100 tiket. Ke-30: 10 Stinger.", "20th: 3 Blue Extracts. 25th: 100 tickets. 30th: 10 Stingers."],
        ["Ke-40: 10 Ant Pass dan 10 Stinger.", "40th: 10 Ant Passes and 10 Stingers."],
        ["Ke-50: Mythic Egg. Ke-100: Star Treat. Ke-200: Commander Bee Egg.", "50th: a Mythic Egg. 100th: a Star Treat. 200th: a Commander Bee Egg."],
        ["Darahnya 150.000 sesudah 23 tangkapan, 1.000.000 sesudah 72, dan berhenti di 10.000.000 mulai dari 119.", "Its health is 150,000 after 23 captures, 1,000,000 after 72, and it stops at 10,000,000 from 119 on."],
      ],
    }),
    b("Stump Snail: cicil selama berhari-hari", "Stump Snail: chip at it for days", "Darahnya 30 juta, tapi dia tidak menyerangmu. Dia cuma mengelilingi Stump Field, dan semua kerusakanmu tersimpan. Panen di Stump Field sesekali, lalu biarkan bee-mu bekerja.", "It has 30 million health, but it doesn't attack you. It just circles the Stump Field, and all your damage is saved. Farm the Stump Field now and then and let your bees work on it.", {
      butir: [
        ["Cuma kepalanya yang berbahaya: 30 kerusakan. Berdiri di belakangnya aman.", "Only its head is dangerous: 30 damage. Standing behind it is safe."],
        ["Selalu dapat: 30.000.000 Honey, satu Shell Amulet, 1 sampai 100 Glue, dan 1 sampai 10 Star Jelly.", "You always get 30,000,000 Honey, a Shell Amulet, 1 to 100 Glue and 1 to 10 Star Jellies."],
        ["Mungkin dapat: 50 sampai 250 tiket, Gold Egg, Diamond Egg, dan sangat jarang Mythic Egg.", "You may get 50 to 250 tickets, a Gold Egg, a Diamond Egg and, very rarely, a Mythic Egg."],
        ["Selama Robo Bear Challenge, bee-mu tidak menyerangnya.", "During a round of the Robo Bear Challenge your bees ignore it."],
      ],
    }),
    b("Shell Amulet: berapa kali menang untuk tiap tingkat", "Shell Amulet: wins needed per tier", "Setiap kemenangan atas Stump Snail memberi satu amulet. Peluang tingkat yang lebih tinggi naik bersama jumlah kemenanganmu, jadi jangan kecewa kalau yang pertama cuma Bronze.", "Every Stump Snail win gives an amulet. Your odds of a higher tier grow with your number of wins, so don't worry if the first one is only Bronze.", {
      butir: [
        ["Bronze dan Silver: mulai dari kemenangan pertama.", "Bronze and Silver: from your first win."],
        ["Gold: minimal 5 kemenangan. Diamond: minimal 7.", "Gold: at least 5 wins. Diamond: at least 7."],
        ["Supreme: minimal 15 kemenangan, jadi sekitar dua bulan kalau kamu selalu tepat waktu.", "Supreme: at least 15 wins, so about two months if you're always on time."],
        ["Semua Shell Amulet menambah Goo dan pollen dari Stump Field.", "Every Shell Amulet adds Goo and pollen from the Stump Field."],
      ],
      foto: [g("snail-amulet", "Hadiah Stump Snail dan Diamond Shell Amulet", "Stump Snail rewards and a Diamond Shell Amulet")],
    }),
    b("Coconut Crab: kenali dua serangannya", "Coconut Crab: learn its two attacks", "Penjaga Coconut Field ini bergantian memakai dua serangan. Kamu tidak boleh keluar dari field: darahnya langsung kembali penuh dan dia masuk lagi ke guanya.", "The guard of the Coconut Field switches between two attacks. You can't leave the field: its health resets at once and it goes back into its cave.", {
      butir: [
        ["Capit: 7 tusukan, tiga kali berturut-turut, 40 kerusakan per tusukan. Terus bergerak melewatinya, jangan berdiri diam di depannya.", "Claws: 7 jabs, three times in a row, 40 damage each. Keep moving past it and don't stand still in front of it."],
        ["Kelapa: dia melompat 8 kali, dan tiap lompatan menjatuhkan satu kelapa dengan 150 kerusakan. Yang pertama selalu ke arahmu.", "Coconuts: it jumps 8 times, and each jump drops one coconut for 150 damage. The first always aims at you."],
        ["Badannya sendiri memberi 180 kerusakan. Jangan berada di tengah field saat serangan kelapa selesai.", "Touching its body costs 180 health. Don't be in the middle of the field when the coconuts stop."],
        ["Kamu punya 2 jam untuk mengalahkannya, lalu darahnya kembali penuh.", "You have 2 hours to beat it, then its health resets."],
      ],
    }),
    b("Coconut Crab: persiapan dan hadiah", "Coconut Crab: preparation and rewards", "Butuh 35 bee untuk masuk ke areanya. Wiki menyarankan bee level 10 ke atas supaya lawannya selesai dalam waktu wajar, dan level 12 supaya tidak pernah meleset.", "You need 35 bees to enter its area. The wiki suggests bees at level 10 or above to finish in reasonable time, and level 12 so they never miss.", {
      butir: [
        ["Gifted Vicious Bee level 11 ke atas paling membantu, karena Impale-nya selalu mengenai.", "A Gifted Vicious Bee at level 11 or higher helps the most, because its Impale always lands."],
        ["Lempar Coconut: badannya besar, jadi sering kena. Sebagian besar kembali sebagai hadiah.", "Throw Coconuts: it's a big target, so they often hit. You get most of them back as loot."],
        ["Bee dengan Token Link mengambil token tanpa kamu harus mendekat.", "Bees with Token Link pick up tokens without you having to get close."],
        ["Selalu dapat Coconut, Micro-Converter, Tropical Drink, Bitterberry, dan satu Star Jelly. Makin cepat, makin banyak.", "You always get Coconuts, Micro-Converters, Tropical Drinks, Bitterberries and a Star Jelly. Faster wins pay more."],
        ["Kalau sudah kalah, kamu bebas memanen Coconut Field dan masuk ke toko di Coconut Cave.", "Once it's down you can farm the Coconut Field freely and use the shop in the Coconut Cave."],
      ],
    }),
    b("Rogue Vicious Bee: cari durinya di malam hari", "Rogue Vicious Bee: find its spike at night", "Dia bersembunyi di dalam field, dan cuma satu duri perak kecil yang terlihat. Mendekatinya memulai pertarungan. Peluangnya paling besar saat malam tiba di dalam game.", "It hides inside a field, and all you see is one small silver spike. Walking up to it starts the fight. Your best chance is when night falls in the game.", {
      butir: [
        ["Clover Field: level 1 sampai 3. Spider Field: 2 sampai 4.", "Clover Field: level 1 to 3. Spider Field: 2 to 4."],
        ["Cactus Field: level 4 sampai 7. Rose Field: 5 sampai 7.", "Cactus Field: level 4 to 7. Rose Field: 5 to 7."],
        ["Mountain Top Field: level 6 sampai 8. Pepper Patch: 9 sampai 12.", "Mountain Top Field: level 6 to 8. Pepper Patch: 9 to 12."],
        ["Duri emas berarti versi Gifted: darahnya dua kali lipat, tapi Stinger-nya jauh lebih banyak.", "A gold spike means the Gifted version: twice the health, but many more Stingers."],
        ["Durinya hilang sesudah 5 menit. Night Bell menjamin satu muncul.", "The spike vanishes after 5 minutes. A Night Bell guarantees one."],
      ],
    }),
    b("Rogue Vicious Bee: cara melawan dan jumlah Stinger", "Rogue Vicious Bee: fighting it and Stingers", "Lingkaran merah menunjukkan tempat duri berikutnya muncul. Kamu tetap dapat Stinger walaupun cuma menyumbang sedikit kerusakan, jadi ikut saja kalau pemain lain menemukannya.", "Red circles show where the next spikes come up. Any damage at all earns you Stingers, so join in when another player finds one.", {
      butir: [
        ["Kalau dia menghadapmu, teruslah bergerak. Durinya mengincarmu.", "When it faces you, keep moving. Those spikes are aimed at you."],
        ["Kalau dia berputar, diamlah. Bergerak hanya kalau ada lingkaran tepat di bawahmu.", "When it spins, stand still. Only move if a circle is right under you."],
        ["Level 1 sampai 3 memberi 1 Stinger, level 4 sampai 6 memberi 2, level 7 sampai 9 memberi 3, level 10 sampai 12 memberi 4.", "Levels 1 to 3 give 1 Stinger, 4 to 6 give 2, 7 to 9 give 3 and 10 to 12 give 4."],
        ["Yang Gifted memberi 6, 9, 12, atau 15 Stinger.", "Gifted ones give 6, 9, 12 or 15 Stingers."],
        ["Yang pertama tiap hari memberi 5 Stinger tambahan. Bonus ini kembali sesudah 22 jam.", "Your first one each day gives 5 extra Stingers. That bonus is back after 22 hours."],
      ],
    }),
    b("Wild Windy Bee: kejar selama 5 menit", "Wild Windy Bee: chase it for 5 minutes", "Cari awan yang melayang di atas field dengan jejak putih, lalu sentuh. Setiap kali kalah, dia pindah ke field lain, naik satu level, dan meninggalkan hadiah yang lebih baik.", "Look for a cloud with a white trail floating above a field and touch it. Each time you beat it, it moves to another field, gains a level and leaves better loot.", {
      butir: [
        ["Lonceng angin di Wind Shrine bergerak terus kalau dia ada di peta.", "The chimes on the Wind Shrine keep moving while it's on the map."],
        ["Kamu punya 3 menit untuk menemukan awannya, lalu 5 menit untuk mengejarnya.", "You have 3 minutes to find the cloud, then 5 minutes to chase it."],
        ["Darahnya 500 di level 1, 6.500 di level 5, dan 25.250 di level 10.", "It has 500 health at level 1, 6,500 at level 5 and 25,250 at level 10."],
        ["Tornadonya memberi kerusakan tiap 0,5 detik, makin besar kalau kamu makin dekat.", "Its tornadoes deal damage every 0.5 seconds, more the closer you are."],
        ["Persegi merah berarti embusan angin. Tidak ada kerusakan, tapi kamu terlempar keluar.", "A red rectangle means a gust of wind. It deals no damage but throws you out of the field."],
        ["Ikuti dulu ke field berikutnya, baru ambil hadiahnya. Tokennya bertahan cukup lama.", "Follow it to the next field first and pick up the loot later. The tokens last quite a while."],
        ["Di sini Cloud Vial paling mudah didapat, item yang kamu butuhkan untuk Windy Bee-mu sendiri.", "This is the easiest place to get Cloud Vials, the item you need for a Windy Bee of your own."],
      ],
    }),
    b("Stick Bug Challenge: cara memulainya", "Stick Bug Challenge: how to start it", "Ini pertarungan 10 menit untuk seluruh server. Kamu bisa ikut kapan saja, walaupun pemain lain yang memulainya. Selalu dimulai di Sunflower Field.", "This is a 10-minute fight for the whole server. You can join whenever it runs, even if someone else started it. It always begins in the Sunflower Field.", {
      pajang: ["Stick Bug", "Translator", "Ticket"],
      butir: [
        ["Untuk memulainya sendiri, beri satu Translator ke Stick Bug di jamur tertinggi di Mushroom Field.", "To start it yourself, give a Translator to Stick Bug on the tallest mushroom in the Mushroom Field."],
        ["Gratis sekali tiap 36 jam. Kalau belum waktunya, harganya 50 tiket.", "It's free once every 36 hours. Before that it costs 50 tickets."],
        ["Setiap kali kalah, Stick Bug pindah field, naik level, dan meninggalkan lingkaran hadiah.", "Each time you beat him, Stick Bug changes fields, gains a level and leaves a ring of rewards."],
        ["Poinmu = kerusakan dikali level kuadrat. Menyerang di level tinggi jauh lebih berharga, jadi mainlah bersama pemain kuat.", "Your points = damage times his level squared. Hits at high levels are worth far more, so play with strong players."],
      ],
      foto: [g("stick-bug", "Papan di kanan menunjukkan waktu, skor, level Stick Bug, dan field-nya", "The panel on the right shows the time, your score, Stick Bug's level and his field")],
    }),
    b("Stick Bug Challenge: serangan dan totem", "Stick Bug Challenge: attacks and totems", "Dia kadang bersembunyi di bunga atau membangun totem. Di saat itu pollen lebih penting daripada serangan.", "At times he hides in the flowers or builds a totem. That's when pollen matters more than attack.", {
      butir: [
        ["Lingkaran merah besar di sekelilingnya: menjauh sekitar 6 bunga.", "A big red circle around him: back off by about 6 flowers."],
        ["Terjebak ranting? Kumpulkan pollen untuk lepas. Kamu lebih lambat 25% dan kehilangan 3 darah per detik.", "Trapped in twigs? Collect pollen to break free. You're 25% slower and lose 3 health per second."],
        ["Mulai level 6 dia membangun Defense Totem di field sebelah. Tiap totem mengurangi kerusakan 25%, sampai tiga totem.", "From level 6 he builds Defense Totems in a nearby field. Each one cuts damage by 25%, up to three totems."],
        ["Hancurkan totem dengan mengumpulkan pollen di field itu. Kirim pemain yang warna hive-nya cocok.", "Destroy a totem by collecting pollen in that field. Send the player whose hive colour fits."],
        ["Pasang sprinkler di field Stick Bug supaya bunganya tidak habis.", "Place your sprinklers in Stick Bug's field so the flowers don't run out."],
      ],
    }),
    b("Stick Bug Amulet: skor yang kamu butuhkan", "Stick Bug Amulet: the score you need", "Amulet-nya butuh skor dan juga level Stick Bug tertentu. Sendirian ini berat, jadi pilih server yang ramai.", "An amulet needs both a score and a certain Stick Bug level. Alone that's hard, so pick a busy server.", {
      butir: [
        ["Bronze: 1.000.000 poin dan Stick Bug level 5.", "Bronze: 1,000,000 points and a level 5 Stick Bug."],
        ["Silver: 8.000.000 poin dan level 8.", "Silver: 8,000,000 points and level 8."],
        ["Gold: 20.000.000 poin dan level 11.", "Gold: 20,000,000 points and level 11."],
        ["Diamond: 50.000.000 poin dan level 13.", "Diamond: 50,000,000 points and level 13."],
        ["Star Jelly bisa jatuh mulai dari 10.000.000 poin.", "Star Jellies can drop from 10,000,000 points."],
      ],
      foto: [g("amulet-stick-bug", "Contoh Diamond Stick Bug Amulet", "An example of a Diamond Stick Bug Amulet")],
    }),
    b("Gifted Vicious Bee memotong waktu tunggu 15%", "A Gifted Vicious Bee cuts respawns by 15%", "Bonus ini berlaku selama bee itu ada di hive-mu. Mondo Chick tetap tiap jam.", "The bonus works as long as the bee is in your hive. Mondo Chick still comes every hour.", {
      butir: [
        ["Commando Chick: dari 30 menit ke 25 menit 30 detik.", "Commando Chick: from 30 minutes to 25 minutes 30 seconds."],
        ["King Beetle: dari 24 jam ke 20 jam 24 menit.", "King Beetle: from 24 hours to 20 hours 24 minutes."],
        ["Coconut Crab: dari 36 jam ke 30 jam 36 menit.", "Coconut Crab: from 36 hours to 30 hours 36 minutes."],
        ["Tunnel Bear: dari 48 jam ke 40 jam 48 menit.", "Tunnel Bear: from 48 hours to 40 hours 48 minutes."],
        ["Stump Snail: dari 96 jam ke 81 jam 36 menit.", "Stump Snail: from 96 hours to 81 hours 36 minutes."],
      ],
    }),
  ],
};
