// Bee Swarm Simulator: halaman Event Bee (/panduan/event-bees/). Harga, kemampuan, bonus Gifted, dan cara mendapatkannya dari wiki game-nya (Ticket Tent, Ticket, Star Treat, Gingerbread Bear,
// Wind Shrine, Spirit Petal, FAQ, dan halaman tiap bee; dibaca 1 Jan 2027). Urutan belinya dari wiki FAQ dan pemain di Discord resminya. Tak ada yang diuji di dalam game.
import { b, g, n } from "./bee-swarm-alat.mjs";

export const eventBees = {
  judul: n("Semua Event Bee di Bee Swarm Simulator", "Every Event Bee in Bee Swarm Simulator"),
  ket: n(
    "Mana yang dibeli dulu, di mana mendapatkannya, apa kemampuannya, dan siapa yang layak mendapat Star Treat. Harga dan angkanya dari wiki game-nya, per 1 Januari 2027.",
    "Which one to buy first, where to get them, what they do and who deserves your Star Treat. Prices and numbers come from the game's wiki, as of 1 January 2027.",
  ),
  baris: [
    b("Apa itu Event Bee", "What an Event Bee is", "Event Bee tidak bisa keluar dari telur biasa atau Royal Jelly. Hampir semuanya kamu beli langsung dengan tiket atau item, tanpa unsur keberuntungan. Namanya bukan berarti sementara: wiki menulis tidak ada rencana menghapusnya.", "Event Bees never come from regular eggs or Royal Jelly. You buy nearly all of them directly with tickets or items, with no luck involved. The name doesn't mean temporary: the wiki says there are no plans to remove them.", {
      butir: [
        ["Kamu hanya bisa punya satu dari tiap jenis.", "You can only have one of each type."],
        ["Mereka tidak punya treat favorit, jadi cuma Star Treat atau Gingerbread Bear yang bisa membuatnya Gifted.", "They have no favourite treat, so only a Star Treat or Gingerbread Bears can make them Gifted."],
        ["Tak sengaja mengubahnya dengan Royal Jelly? Tiap Event Bee datang dengan jelly khusus yang mengembalikannya. Stack Tabby Love juga tetap tersimpan.", "Changed one by accident with a Royal Jelly? Every Event Bee comes with a special jelly that brings it back. Your Tabby Love stacks are kept too."],
      ],
    }),
    b("Di mana mendapatkan semuanya", "Where to get each one", "Enam dijual di Ticket Tent, di belakang Red Cannon. Sisanya butuh item khusus atau area yang lebih tinggi.", "Six are sold at the Ticket Tent, behind the Red Cannon. The others need special items or later areas.", {
      butir: [
        ["Ticket Tent: Tabby Bee, Photon Bee, Festive Bee, dan Puppy Bee, masing-masing 500 tiket.", "Ticket Tent: Tabby Bee, Photon Bee, Festive Bee and Puppy Bee, 500 tickets each."],
        ["Ticket Tent: Cobalt Bee dan Crimson Bee, masing-masing 250 tiket.", "Ticket Tent: Cobalt Bee and Crimson Bee, 250 tickets each."],
        ["Vicious Bee: 250 Stinger di Vicious Bee Egg Claim.", "Vicious Bee: 250 Stingers at the Vicious Bee Egg Claim."],
        ["Gummy Bee: 2.500 Gumdrops di Gummy Bee Egg Claim, dekat Ant Gate.", "Gummy Bee: 2,500 Gumdrops at the Gummy Bee Egg Claim, near the Ant Gate."],
        ["Windy Bee: Spirit Petal lalu Cloud Vial di Wind Shrine.", "Windy Bee: a Spirit Petal, then Cloud Vials at the Wind Shrine."],
        ["Digital Bee: Drive dan Honey di toko Robo Bear.", "Digital Bee: Drives and Honey at Robo Bear's Shop."],
      ],
      foto: [g("red-cannon", "Ticket Tent di belakang Red Cannon", "The Ticket Tent behind the Red Cannon")],
    }),
    b("Urutan beli untuk kebanyakan pemain", "A buying order that suits most players", "Tidak ada satu urutan yang benar, kecuali untuk yang pertama. Sesudah itu pilih berdasarkan hive dan quest-mu.", "There's no single right order, except for the first one. After that, go by your hive and your quests.", {
      langkah: [
        ["Tabby Bee dulu. Dia makin kuat selama kamu memakainya, jadi menunda berarti rugi waktu.", "Tabby Bee first. It gets stronger the longer you use it, so waiting costs you progress."],
        ["Vicious Bee sambil jalan, karena harganya Stinger, bukan tiket.", "Vicious Bee along the way, because it costs Stingers, not tickets."],
        ["Photon Bee atau Festive Bee. Wiki menyebut Photon, sebagian pemain menyebut Festive.", "Photon Bee or Festive Bee. The wiki says Photon, some players say Festive."],
        ["Gummy Bee kalau Gumdrops-mu sudah cukup.", "Gummy Bee once you have enough Gumdrops."],
        ["Puppy Bee, lalu Cobalt dan Crimson Bee saat hive-mu mulai satu warna.", "Puppy Bee, then Cobalt and Crimson Bee when your hive starts to lean towards one colour."],
        ["Windy Bee dan Digital Bee datang belakangan, karena area dan bahannya baru terbuka nanti.", "Windy Bee and Digital Bee come last, since their areas and materials open later."],
      ],
    }),
    b("Tabby Bee: kenapa selalu yang pertama", "Tabby Bee: why it always comes first", "Setiap token Tabby Love menaikkan statistiknya 1% untuk selamanya, sampai 1.000 kali. Di awal dia mengumpulkan 10 pollen per 4 detik, di puncaknya 110.", "Each Tabby Love token raises its stats by 1% for good, up to 1,000 times. At the start it collects 10 pollen in 4 seconds, at the cap it collects 110.", {
      pajang: ["Tabby Bee"],
      butir: [
        ["Scratch mengumpulkan pollen dari 3 baris berisi 4 bunga.", "Scratch collects pollen from 3 lines of 4 flowers."],
        ["Sesudah 1.000 stack, token-nya berubah jadi buff: +1% Critical Chance dan +25% Critical Power selama 20 detik.", "After 1,000 stacks the tokens become a buff: +1% Critical Chance and +25% Critical Power for 20 seconds."],
        ["Gifted: +50% Critical Power untuk seluruh hive.", "Gifted: +50% Critical Power for the whole hive."],
        ["Suka Spider Field dan Clover Field, tidak suka Cactus Field.", "Likes the Spider Field and Clover Field, dislikes the Cactus Field."],
      ],
    }),
    b("Photon Bee: tidak pernah tidur", "Photon Bee: never sleeps", "Energinya tidak terbatas, jadi dia terus bekerja. Beamstorm menembakkan 25 sinar atau lebih yang mengambil semua pollen dari bunga yang kena, lalu menggandakannya.", "It has unlimited energy, so it keeps working. Beamstorm fires 25 or more beams that take all the pollen from every flower they hit and double it.", {
      pajang: ["Photon Bee"],
      butir: [
        ["Memberi token Haste: +10% kecepatan, sampai 10 stack. Ini juga membantu menghindari boss.", "Gives Haste tokens: +10% speed, up to 10 stacks. That helps you dodge bosses too."],
        ["Gifted: +5% Instant Conversion untuk seluruh hive, dan hasil Beamstorm langsung menjadi Honey.", "Gifted: +5% Instant Conversion for the whole hive, and Beamstorm pollen turns into Honey at once."],
        ["Suka Pineapple Patch dan Pumpkin Patch, tidak suka Clover Field.", "Likes the Pineapple Patch and Pumpkin Patch, dislikes the Clover Field."],
      ],
    }),
    b("Festive Bee: hadiah untuk seluruh server", "Festive Bee: gifts for the whole server", "Festive Gift memberi treat, Honey, dan buff ke semua pemain, termasuk kamu. Honey Mark-nya menambah Convert Rate x1,25 selama kamu berdiri di dalamnya.", "Festive Gift hands treats, Honey and a buff to every player, you included. Its Honey Mark adds x1.25 Convert Rate while you stand inside it.", {
      pajang: ["Festive Bee"],
      butir: [
        ["Mengumpulkan 40 pollen per 4 detik. Di level 1 itu yang terbanyak di antara bee dari Ticket Tent, sama dengan Photon Bee.", "Collects 40 pollen in 4 seconds. At level 1 that's the most of the Ticket Tent bees, tied with Photon Bee."],
        ["Gifted: x1,25 Convert Rate di hive, dan hadiahnya lebih langka.", "Gifted: x1.25 Convert Rate at the hive, and its gifts get rarer."],
        ["Bee merah, jadi cocok untuk hive merah.", "It's a red bee, so it fits a red hive."],
        ["Suka Mountain Top Field, Mushroom Field, dan Pine Tree Forest, tidak suka Blue Flower Field.", "Likes the Mountain Top Field, Mushroom Field and Pine Tree Forest, dislikes the Blue Flower Field."],
      ],
    }),
    b("Puppy Bee: untuk menaikkan level", "Puppy Bee: made for levelling", "Puppy Love menambah bond untuk sampai 10 bee di dekatmu. Kalau kamu sedang mengejar bee level 15 ke atas, di sinilah nilainya.", "Puppy Love adds bond to up to 10 nearby bees. If you're pushing bees to level 15 and beyond, this is where it pays off.", {
      pajang: ["Puppy Bee"],
      butir: [
        ["Gifted: +20% Bond dari treat. Jadikan Gifted sebelum menghabiskan banyak treat.", "Gifted: +20% Bond from treats. Make it Gifted before you spend a big pile of treats."],
        ["Fetch: tendang bolanya kembali ke Puppy Bee. Tiap tendangan mengumpulkan lebih banyak, dan kombo memberi Treat.", "Fetch: kick the ball back to Puppy Bee. Each kick collects more, and combos win you Treats."],
        ["Suka Clover Field dan Pumpkin Patch, tidak suka Rose Field.", "Likes the Clover Field and Pumpkin Patch, dislikes the Rose Field."],
      ],
    }),
    b("Cobalt Bee dan Crimson Bee: selalu berpasangan", "Cobalt Bee and Crimson Bee: buy them as a pair", "Masing-masing menembakkan pulse yang melompat antara bee sewarna: biru untuk Cobalt, merah untuk Crimson. Kalau punya keduanya, tiap pulse juga memicu warna yang lain.", "Each one fires a pulse that hops between bees of its colour: blue for Cobalt, red for Crimson. Own both, and each pulse also triggers the other colour.", {
      pajang: ["Cobalt Bee", "Crimson Bee"],
      butir: [
        ["Kekuatan pulse naik di setiap lompatan, jadi makin banyak bee sewarna, makin besar hasilnya. Di hive campuran yang masih kecil, tunggu dulu.", "The pulse gets stronger with every hop, so more bees of one colour means more pollen. In a small mixed hive, wait."],
        ["Bomb Sync membuat bom warna itu juga mengambil dari bunga putih selama 30 detik.", "Bomb Sync lets bombs of that colour collect from white flowers too, for 30 seconds."],
        ["Gifted Cobalt: +15% Instant Blue Conversion. Gifted Crimson: +15% Instant Red Conversion.", "Gifted Cobalt: +15% Instant Blue Conversion. Gifted Crimson: +15% Instant Red Conversion."],
        ["Keduanya punya 7 Attack, lumayan untuk melawan boss.", "Both have 7 Attack, which is decent for boss fights."],
      ],
    }),
    b("Vicious Bee: cara mengumpulkan 250 Stinger", "Vicious Bee: how to get 250 Stingers", "Dia punya 9 Attack dasar, dan tiap duri Impale memberi kerusakan 5% dari darah musuh saat itu. Di atas 1.000 kerusakannya dikurangi, dan duri berikutnya ke musuh yang sama lebih lemah. Ini bee untuk mob dan boss.", "It has 9 base Attack, and each spike of its Impale deals 5% of an enemy's current health. Above 1,000 the damage is reduced, and further spikes on the same enemy are weaker. This is your bee for mobs and bosses.", {
      pajang: ["Vicious Bee", "Stinger", "Translator"],
      butir: [
        ["Kalahkan Rogue Vicious Bee di malam hari: 1 sampai 4 Stinger, ditambah 5 untuk yang pertama tiap hari.", "Beat Rogue Vicious Bees at night: 1 to 4 Stingers, plus 5 for your first one each day."],
        ["Beri Translator ke Riley Bee. Quest-nya bisa memberi Stinger.", "Give a Translator to Riley Bee. Its quests can pay Stingers."],
        ["Commando Chick memberi 10 Stinger di tangkapan ke-30 dan ke-40.", "Commando Chick gives 10 Stingers at captures 30 and 40."],
        ["Jangan membelinya dengan tiket: satu Stinger 10 tiket, jadi 250 buah 2.500 tiket.", "Don't buy them with tickets: one Stinger costs 10, so 250 of them cost 2,500 tickets."],
        ["Sesudah kamu punya, Stinger dari Rogue Vicious Bee bertambah sekitar 50%, atau 100% kalau Gifted.", "Once you own it, Rogue Vicious Bees pay about 50% more Stingers, or 100% more if it's Gifted."],
      ],
    }),
    b("Gummy Bee: Goo untuk Honey lebih banyak", "Gummy Bee: goo for extra Honey", "Dia menutupi bunga dengan goo, dan pollen dari bunga itu memberi Honey tambahan. Goo yang luas lebih menguntungkan daripada bercak kecil.", "It covers flowers in goo, and flowers with goo on them pay bonus Honey. One large puddle is worth more than many small ones.", {
      pajang: ["Gummy Bee", "Gumdrops"],
      butir: [
        ["Harganya 2.500 Gumdrops. Jangan habiskan Gumdrops-mu di field sebelum itu.", "It costs 2,500 Gumdrops, so don't burn through your Gumdrops before that."],
        ["Di level 1 dia mengubah 700 pollen menjadi Honey per 4 detik, lebih banyak per kali kerja daripada Event Bee lain di level 1.", "At level 1 it turns 700 pollen into Honey in 4 seconds, more per trip than the other Event Bees at level 1."],
        ["Gifted: +5% Honey Per Pollen, berlaku untuk hampir semua yang kamu kumpulkan.", "Gifted: +5% Honey Per Pollen, which applies to nearly everything you collect."],
        ["Suka Pineapple Patch, Mountain Top Field, dan Stump Field, tidak suka Pumpkin Patch.", "Likes the Pineapple Patch, Mountain Top Field and Stump Field, dislikes the Pumpkin Patch."],
      ],
    }),
    b("Windy Bee langkah demi langkah", "Windy Bee step by step", "Butuh 35 bee, karena Spirit Bear dan Wind Shrine ada di balik Windy Bee Gate. Ini rute yang panjang, jadi mulai dari favor sambil mengerjakan quest-nya.", "You need 35 bees, because Spirit Bear and the Wind Shrine are behind the Windy Bee Gate. It's a long road, so build up favor while you work on the quests.", {
      pajang: ["Windy Bee", "Spirit Bear"],
      langkah: [
        ["Kerjakan quest Spirit Bear. Quest ke-10, ke-20, dan ke-30 memberi satu Spirit Petal. Enam pemain menyimpan yang terakhir untuk Windy Bee.", "Work through Spirit Bear's quests. Numbers 10, 20 and 30 each pay a Spirit Petal. Six players keep the last one for Windy Bee."],
        ["Sementara itu, sumbangkan item ke Wind Shrine, paling cepat sekali per jam. Setiap sumbangan menaikkan favor, juga sebelum kamu punya petal.", "Meanwhile, donate items to the Wind Shrine, at most once an hour. Every donation raises your favor, even before you have a petal."],
        ["Sumbangkan satu Spirit Petal. Tanpa itu Windy Bee tidak akan menjawab. Hati-hati: kamu cuma mendapat 3, dan Petal Belt serta Petal Wand juga butuh masing-masing satu.", "Donate a Spirit Petal. Without one, Windy Bee never answers. Careful: you only ever get 3, and the Petal Belt and Petal Wand need one each too."],
        ["Kumpulkan Cloud Vial, paling mudah dari Wild Windy Bee. Kamu bisa menyimpan 10.", "Collect Cloud Vials, most easily from Wild Windy Bee. You can hold 10."],
        ["Sumbangkan Cloud Vial. Setiap kali ada peluang mendapat telurnya, dan favor yang tinggi menaikkannya.", "Donate Cloud Vials. Each one has a chance to give the egg, and high favor improves it."],
      ],
    }),
    b("Windy Bee: untuk apa", "Windy Bee: what it's good for", "Dia memanggil awan yang menumbuhkan bunga dan memberi +25% Pollen, lalu mengubah stack Haste-mu menjadi tornado yang mengambil token.", "It summons clouds that regrow flowers and give +25% Pollen, and turns your Haste stacks into a tornado that picks up tokens.", {
      butir: [
        ["Gifted: bonus dari awan menjadi dua kali lipat, dan +15% Instant White Conversion.", "Gifted: cloud bonuses double, and you get +15% Instant White Conversion."],
        ["Awan juga mempercepat planter 8% per awan, sampai 20%.", "Clouds also speed up planters by 8% each, up to 20%."],
        ["White Boost: x1,2 pollen putih selama 15 detik, sampai 10 stack.", "White Boost: x1.2 white pollen for 15 seconds, up to 10 stacks."],
        ["Suka Dandelion Field dan Coconut Field, tidak suka Bamboo Field dan Strawberry Field.", "Likes the Dandelion Field and Coconut Field, dislikes the Bamboo Field and Strawberry Field."],
      ],
    }),
    b("Digital Bee: dari toko Robo Bear", "Digital Bee: from Robo Bear's Shop", "Untuk akhir permainan. Kamu harus membuka Diamond Cog Amulet dulu, tapi tidak perlu memakainya.", "This one is for the late game. You first have to unlock the Diamond Cog Amulet, but you don't need to wear it.", {
      pajang: ["Digital Bee", "Robo Bear"],
      butir: [
        ["Harganya 7.777.777 Honey, 5 Red Drive, 5 Blue Drive, 5 White Drive, dan 5 Glitched Drive.", "It costs 7,777,777 Honey, 5 Red Drives, 5 Blue Drives, 5 White Drives and 5 Glitched Drives."],
        ["Glitch membuat token kemampuan bisa berlipat di field itu. Berdiri 1 detik di bawah token hasil salinan untuk memicunya.", "Glitch gives ability tokens in that field a chance to be duplicated. Stand under a copy for 1 second to trigger it."],
        ["Mind Hack melumpuhkan sampai 3 musuh selama 3 detik atau lebih. Terhadap boss efeknya setengah.", "Mind Hack stuns up to 3 enemies for 3 seconds or more. It's half as effective on bosses."],
        ["Gifted: +1% peluang menyalin kemampuan.", "Gifted: +1% Ability Duplication Chance."],
        ["Sudah punya? Membelinya lagi memberi 1.000 tiket.", "Already own it? Buying it again gives you 1,000 tickets."],
      ],
    }),
    b("Bear Bee: bisakah gratis?", "Bear Bee: can you get it for free?", "Hampir tidak. Dia datang dari Bear Bee Voucher, yang dijual dengan Robux. Tunnel Bear dan Retro Swarm Challenge bisa menjatuhkannya, tapi peluangnya sangat kecil. Kamu tidak memerlukannya untuk maju.", "Barely. It comes from a Bear Bee Voucher, which is sold for Robux. Tunnel Bear and the Retro Swarm Challenge can drop one, but the odds are tiny. You don't need it to progress.", {
      pajang: ["Bear Bee"],
      butir: [
        ["Bear Morph mengubahmu menjadi bear acak dan memberi x2 Pollen.", "Bear Morph turns you into a random bear and gives x2 Pollen."],
        ["Gifted: +10% Pollen untuk seluruh hive.", "Gifted: +10% Pollen for the whole hive."],
      ],
    }),
    b("Siapa yang mendapat Star Treat pertama", "Who gets your first Star Treat", "Satu Star Treat harganya 1.000 tiket, sama dengan dua Event Bee baru. Jadi beli dulu bee yang masih kurang, baru pikirkan Gifted.", "A Star Treat costs 1,000 tickets, as much as two new Event Bees. So buy the bees you're missing first, then think about Gifted.", {
      pajang: ["Star Treat", "Tabby Bee", "Vicious Bee", "Puppy Bee", "Gummy Bee"],
      butir: [
        ["Ingin pollen lebih banyak dari critical: Tabby Bee.", "You want more pollen from critical hits: Tabby Bee."],
        ["Banyak quest mob atau boss: Vicious Bee, karena mob kembali 15% lebih cepat.", "You do lots of mob or boss quests: Vicious Bee, since mobs come back 15% faster."],
        ["Mau menghabiskan banyak treat: Puppy Bee.", "You're about to spend a lot of treats: Puppy Bee."],
        ["Ingin Honey lebih banyak dari semua field: Gummy Bee.", "You want more Honey from every field: Gummy Bee."],
        ["Jangan memakainya untuk bee biasa. Bee itu bisa jadi Gifted lewat Royal Jelly atau treat favoritnya.", "Don't use it on a regular bee. Those can turn Gifted through Royal Jelly or their favourite treat."],
      ],
    }),
    b("Cara mendapat Star Treat tanpa membeli", "Free ways to get a Star Treat", "Beberapa quest panjang pasti memberi satu. Kamu toh mengerjakannya, jadi hitung ini dalam rencanamu.", "Several long quest lines always give one. You'll be doing them anyway, so count them in your plan.", {
      butir: [
        ["Selesaikan semua quest Mother Bear, semua quest Panda Bear, dan semua quest Onett: masing-masing satu.", "Finish all of Mother Bear's quests, all of Panda Bear's and all of Onett's: one each."],
        ["Selama Beesmas 2026, katalog Bee Bear juga menjualnya: 10.000 Snowflake.", "During Beesmas 2026, Bee Bear's Catalog sells one too: 10,000 Snowflakes."],
        ["Tangkap Commando Chick 100 kali.", "Capture Commando Chick 100 times."],
        ["Selesaikan 750 quest Brown Bear, lalu satu lagi tiap 500 quest.", "Finish 750 of Brown Bear's quests, then one more every 500 quests."],
        ["Mondo Chick, Coconut Crab, dan Festive Planter bisa menjatuhkannya, tapi sangat jarang.", "Mondo Chick, Coconut Crab and the Festive Planter can drop one, but very rarely."],
      ],
    }),
    b("Gingerbread Bear: jalan lain ke Gifted", "Gingerbread Bears: another way to Gifted", "Selama Beesmas kamu bisa memberikannya ke bee mana saja, termasuk Event Bee. Peluangnya 1% per buah. Habiskan dulu kebutuhan katalogmu, baru berikan sisanya.", "During Beesmas you can feed them to any bee, Event Bees included. Each has a 1% chance. Buy what you need from the catalog first, then feed the rest.", {
      pajang: ["Gingerbread Bear"],
      butir: [
        ["Peluang totalnya: 50 buah sekitar 39%, 100 buah sekitar 63%.", "Your total odds: about 39% after 50 of them, about 63% after 100."],
        ["200 buah sekitar 87%. Tidak pernah 100%.", "About 87% after 200. It never reaches 100%."],
        ["Tiap buah juga menambah 250 bond, jadi tidak ada yang terbuang.", "Each one also adds 250 bond, so nothing is wasted."],
        ["Sesudah quest Beesmas Mother Bear selesai, Gingerbread House memberi satu untuk tiap 2 jam bermain.", "Once you finish Mother Bear's Beesmas quest, the Gingerbread House gives one for every 2 hours you play."],
      ],
    }),
    b("Cara tercepat mengumpulkan tiket", "The fastest ways to collect tickets", "Enam bee dari Ticket Tent total 2.500 tiket. Sebagian besar datang sendiri kalau kamu rutin mengerjakan ini.", "The six Ticket Tent bees cost 2,500 tickets in total. Most of that comes by itself if you keep up with these.", {
      pajang: ["Ticket", "Ticket Planter", "Ticket Voucher"],
      butir: [
        ["Badge: 5 tiket untuk Cadet, 10 Hotshot, 15 Ace, 25 Master, 40 Grandmaster. Semua badge bersama lebih dari 2.300.", "Badges: 5 tickets for Cadet, 10 Hotshot, 15 Ace, 25 Master, 40 Grandmaster. All badges together pay over 2,300."],
        ["Wealth Clock tiap jam: 1, 2, 3, 4, lalu terus 5 tiket.", "The Wealth Clock every hour: 1, 2, 3, 4, then 5 tickets each time."],
        ["King Beetle 5 dan Tunnel Bear 10, selalu. Tangkapan ke-25 Commando Chick memberi 100.", "King Beetle 5 and Tunnel Bear 10, every time. Your 25th Commando Chick capture pays 100."],
        ["Ticket Planter: selalu 10 atau lebih kalau tumbuh penuh. Ticket Voucher: 100.", "Ticket Planter: always 10 or more when fully grown. Ticket Voucher: 100."],
        ["Kode 38217, Bopmaster, Connoisseur, Crawlers, Roof, dan Wax: 5 tiket per kode.", "The codes 38217, Bopmaster, Connoisseur, Crawlers, Roof and Wax: 5 tickets each."],
      ],
    }),
    b("Tiket gratis yang tergeletak di peta", "Free tickets lying on the map", "Token ini hanya bisa diambil sekali. Glider sangat membantu untuk beberapa di antaranya.", "You can take each of these tokens once. A Glider helps a lot with some of them.", {
      butir: [
        ["Di atas nanas terbesar di Pineapple Patch: 3 tiket.", "On top of the biggest pineapple in the Pineapple Patch: 3 tickets."],
        ["Di belakang pelindung bahu merah Bear Gate, di dalam area 30 bee: 10 tiket.", "Behind the red shoulder guard of the Bear Gate, inside the 30-bee area: 10 tickets."],
        ["Di langkan kecil antara Lion Bee Gate dan Brave Bee Gate: 5 tiket.", "On the small ledge between the Lion Bee Gate and the Brave Bee Gate: 5 tickets."],
        ["Di atas Ant Gate, lewat atap Stinger Shop: 5 tiket.", "On top of the Ant Gate, over the roof of the Stinger Shop: 5 tickets."],
        ["Di Blue Maze, belok kiri lalu kanan pertama: 5 tiket.", "In the Blue Maze, turn left, then take the first right: 5 tickets."],
        ["Di terowongan di belakang Coconut Dispenser, Coconut Cave: 5 tiket.", "In the tunnel behind the Coconut Dispenser in the Coconut Cave: 5 tickets."],
      ],
    }),
    b("Kesalahan yang sering terjadi", "Common mistakes", "Semuanya menghabiskan tiket atau bahan yang nanti kamu butuhkan.", "Each of these costs you tickets or materials you'll miss later.", {
      butir: [
        ["Membeli telur dengan tiket sebelum semua Event Bee ada. Diamond Egg 400 tiket hampir seharga Tabby Bee.", "Buying eggs with tickets before you own the Event Bees. A Diamond Egg at 400 tickets is nearly the price of Tabby Bee."],
        ["Memakai Star Treat untuk bee yang sudah Gifted. Kamu cuma mendapat 1.000 bond.", "Using a Star Treat on a bee that is already Gifted. All you get is 1,000 bond."],
        ["Menghabiskan Stinger sebagai buff sebelum punya Vicious Bee.", "Burning Stingers as a buff before you own Vicious Bee."],
        ["Membeli Cobalt dan Crimson paling awal karena murah. Keduanya baru kuat kalau ada banyak bee sewarna.", "Buying Cobalt and Crimson first because they're cheap. They only get strong next to many bees of their colour."],
      ],
    }),
  ],
};
