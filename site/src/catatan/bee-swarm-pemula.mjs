// Bee Swarm Simulator: halaman pemula (/panduan/beginner/), dari bee pertama sampai sekitar 35 bee. Harga, syarat, gerbang, dan peluang dari wiki game-nya (Basic Egg Shop, Noob Shop,
// Pro Shop, Mountain Top Shop, Hive Slot, Royal Jelly, Star Amulet, Diamond Mask, halaman field dan bear; dibaca 1 Jan 2027). Urutan dan saran dari wiki FAQ dan jawaban pemain di Discord
// resminya, ditandai sebagai pendapat. Tak ada yang diuji di dalam game.
import { b, g, n } from "./bee-swarm-alat.mjs";

export const pemula = {
  judul: n("Panduan pemula Bee Swarm Simulator", "Bee Swarm Simulator beginner guide"),
  ket: n(
    "Dari bee pertama sampai sekitar 35 bee: apa yang dibeli, field mana yang dipakai, dan quest siapa yang didahulukan. Harga dan syarat dari wiki game-nya, saran dari pemain berpengalaman, per 1 Januari 2027.",
    "From your first bee to about 35: what to buy, which fields to use and whose quests come first. Prices and requirements come from the game's wiki, advice from experienced players, as of 1 January 2027.",
  ),
  baris: [
    b("10 menit pertama", "Your first 10 minutes", "Permainannya satu putaran: kumpulkan pollen, ubah jadi Honey di hive, lalu belanjakan. Sejak update Desember 2026, tutorial memandumu dan memberi satu telur bee serta satu Royal Jelly.", "The game is one loop: collect pollen, turn it into Honey at your hive, spend it. Since the December 2026 update the tutorial walks you through it and hands you a bee egg and a Royal Jelly.", {
      langkah: [
        ["Dekati hive yang kosong dan klaim. Tarik telurmu dari menu telur ke salah satu sel.", "Walk up to an empty hive and claim it. Drag your egg from the egg menu onto one of the cells."],
        ["Masuk ke Sunflower Field atau Dandelion Field dan klik untuk memanen. Dua field ini tidak dijaga mob.", "Go to the Sunflower Field or Dandelion Field and click to collect. No mobs guard these two."],
        ["Tas penuh? Kembali ke hive dan pilih Make Honey.", "Bag full? Return to your hive and choose Make Honey."],
        ["Ambil quest Black Bear dan Mother Bear. Yang pertama cuma minta 100 pollen.", "Take the quests from Black Bear and Mother Bear. The first one only wants 100 pollen."],
        ["Masukkan kode lewat menu System (ikon gerigi) untuk bonus awal.", "Enter codes in the System menu (the gear icon) for a head start."],
      ],
    }),
    b("Urutan belanja singkat", "The short shopping order", "Aturan paling sederhana dari para pemain: bandingkan harga bee berikutnya dengan alat berikutnya, lalu beli yang lebih murah. Bee membuka area baru, jadi kalau harganya mirip, pilih bee.", "The simplest rule players give: compare the price of your next bee with your next piece of gear and buy the cheaper one. Bees open new areas, so if the prices are close, pick the bee.", {
      butir: [
        ["1 sampai 5 bee: telur, Jar, lalu Backpack dari Noob Shop.", "1 to 5 bees: eggs, then the Jar and the Backpack from the Noob Shop."],
        ["5 sampai 10 bee: Vacuum, Canister, dan telur berikutnya.", "5 to 10 bees: the Vacuum, the Canister and your next eggs."],
        ["10 sampai 15 bee: alat dan tas Pro Shop, lalu Parachute.", "10 to 15 bees: tools and bags from the Pro Shop, then the Parachute."],
        ["15 sampai 25 bee: selesaikan Port-O-Hive, lalu semua Honey ke telur.", "15 to 25 bees: finish the Port-O-Hive, then put all your Honey into eggs."],
        ["25 sampai 35 bee: slot hive, perlengkapan Mountain Top Shop, dan Gifted bee.", "25 to 35 bees: hive slots, Mountain Top Shop gear and Gifted bees."],
      ],
    }),
    b("Harga telur di Basic Egg Shop", "Egg prices at the Basic Egg Shop", "Tokonya ada di dekat Sunflower Field. Harganya naik setiap kali kamu membeli, jadi telur gratis dari quest sangat berharga.", "The shop is near the Sunflower Field. The price rises with every purchase, which makes free eggs from quests very valuable.", {
      pajang: ["Basic Egg"],
      butir: [
        ["Telur ke-1: 1.000 Honey. Ke-5: 10.313. Ke-10: 80.506.", "1st egg: 1,000 Honey. 5th: 10,313. 10th: 80,506."],
        ["Ke-15: 612.527. Ke-20: 4.652.191.", "15th: 612,527. 20th: 4,652,191."],
        ["Ke-22 dan seterusnya selalu 10.000.000.", "From the 22nd on it stays at 10,000,000."],
        ["Isinya biasanya Basic Bee (87%). Ubah dengan Royal Jelly supaya jenis bee-mu bertambah.", "You usually get a Basic Bee (87%). Turn it into something else with a Royal Jelly so you discover more types."],
      ],
      foto: [g("egg-shop", "Basic Egg Shop di dekat Sunflower Field", "The Basic Egg Shop near the Sunflower Field")],
    }),
    b("Gerbang: apa yang terbuka di 5, 10, 15, 25, dan 35 bee", "Gates: what opens at 5, 10, 15, 25 and 35 bees", "Jumlah bee adalah kunci seluruh peta. Inilah alasan telur hampir selalu lebih penting daripada alat baru.", "Your bee count is the key to the whole map. That's why an egg nearly always beats a new tool.", {
      butir: [
        ["5 bee: Strawberry, Spider, dan Bamboo Field, serta Panda Bear.", "5 bees: the Strawberry, Spider and Bamboo Fields, plus Panda Bear."],
        ["10 bee: Pineapple Patch, Stump Field, Pro Shop, Science Bear, dan Yellow Cannon.", "10 bees: the Pineapple Patch, Stump Field, Pro Shop, Science Bear and the Yellow Cannon."],
        ["15 bee: Cactus, Pumpkin, Pine Tree, dan Rose, serta Polar Bear, Robo Bear, dan toko Royal Jelly.", "15 bees: Cactus, Pumpkin, Pine Tree and Rose, plus Polar Bear, Robo Bear and the Royal Jelly Shop."],
        ["25 bee: Mountain Top Field dan Mountain Top Shop, tempat membeli slot hive ke-26.", "25 bees: the Mountain Top Field and the Mountain Top Shop, where you buy your 26th hive slot."],
        ["30 bee: Onett. 35 bee: Spirit Bear, Pepper Patch, dan Coconut Field.", "30 bees: Onett. 35 bees: Spirit Bear, the Pepper Patch and the Coconut Field."],
      ],
    }),
    b("Noob Shop: alat dan tas pertama", "Noob Shop: your first tool and bag", "Ada di samping Dandelion Field. Tas dulu, karena 200 kapasitas awal penuh dalam sekejap.", "It is right next to the Dandelion Field. Buy the bag first, since the 200 capacity you start with fills up in moments.", {
      butir: [
        ["Tas: Jar 650 Honey, Backpack 5.500, Canister 22.000.", "Bags: Jar 650 Honey, Backpack 5,500, Canister 22,000."],
        ["Alat: Rake 800, Clippers 2.200, Magnet 5.500, Vacuum 14.000. Boleh melompati satu atau dua.", "Tools: Rake 800, Clippers 2,200, Magnet 5,500, Vacuum 14,000. It's fine to skip one or two."],
        ["Clippers, Scissors, atau Scythe juga memotong tanaman rambat di dekat Wealth Clock.", "Clippers, Scissors or the Scythe also cut the vines by the Wealth Clock."],
        ["Simpan beberapa Sunflower Seed, Blueberry, dan Pineapple. Sepatu, sabuk, dan helm membutuhkannya.", "Keep some Sunflower Seeds, Blueberries and Pineapples. The boots, belt and helmet need them."],
      ],
    }),
    b("Pro Shop: 10 sampai 25 bee", "Pro Shop: 10 to 25 bees", "Lewati Brave Bee Gate dengan 10 bee. Di sini tasmu melompat dari puluhan ribu ke 250.000.", "Pass the Brave Bee Gate with 10 bees. Here your bag jumps from tens of thousands to 250,000.", {
      butir: [
        ["Tas: Mega-Jug 50.000 Honey (kapasitas 25.000), Compressor 160.000 (50.000), Elite Barrel 650.000 (125.000), Port-O-Hive 1.250.000 (250.000).", "Bags: Mega-Jug 50,000 Honey (25,000 capacity), Compressor 160,000 (50,000), Elite Barrel 650,000 (125,000), Port-O-Hive 1,250,000 (250,000)."],
        ["Alat: Super-Scooper 40.000, Pulsar 125.000, Electro-Magnet 300.000, Scissors 850.000, Honey Dipper 1.500.000.", "Tools: Super-Scooper 40,000, Pulsar 125,000, Electro-Magnet 300,000, Scissors 850,000, Honey Dipper 1,500,000."],
        ["Parachute 500.000: membuka jalan ke banyak Royal Jelly gratis bersama cannon.", "Parachute 500,000: together with the cannons it gets you to many free Royal Jellies."],
        ["Propeller Hat (2.500.000 dan bahan) plus Hiking Boots (2.200.000 dan bahan) membuka toko Dapper Bear.", "The Propeller Hat (2,500,000 and materials) plus the Hiking Boots (2,200,000 and materials) open Dapper Bear's Shop."],
      ],
    }),
    b("Quest bear: urutan yang masuk akal", "Bear quests: an order that works", "Quest memberi telur dan Royal Jelly yang mahal kalau dibeli. Ambil semuanya sekaligus, karena satu kali panen bisa dihitung untuk beberapa quest.", "Quests give eggs and Royal Jellies that would be expensive to buy. Take them all at once, since one trip to a field can count for several.", {
      pajang: ["Black Bear", "Mother Bear", "Brown Bear", "Panda Bear", "Science Bear", "Polar Bear", "Spirit Bear"],
      butir: [
        ["Black Bear: 6 quest menuju Silver Egg, 9 lagi menuju Gold Egg, lalu 20 menuju Diamond Egg.", "Black Bear: 6 quests to a Silver Egg, 9 more to a Gold Egg, then 20 to a Diamond Egg."],
        ["Mother Bear: memberi treat ke bee. Menjelang akhir ada Star Egg, dan quest terakhir memberi Star Treat.", "Mother Bear: feeding treats to your bees. There's a Star Egg near the end, and her last quest pays a Star Treat."],
        ["Panda Bear: mengalahkan mob. 8 quest pertama memberi Silver Egg, 4 berikutnya Gold Egg.", "Panda Bear: defeating mobs. The first 8 quests lead to a Silver Egg, the next 4 to a Gold Egg."],
        ["Polar Bear: mulai 15 bee. Tiga pemain menyarankan quest-nya selalu aktif.", "Polar Bear: from 15 bees. Three players say to keep one of his quests running at all times."],
        ["Brown Bear: quest tanpa akhir tiap jam, hadiahnya Royal Jelly. Santai saja, hasilnya baru besar kemudian.", "Brown Bear: an endless quest every hour that pays Royal Jelly. Take it slow, the good rewards come later."],
      ],
      foto: [g("black-bear-quest", "Quest Mythic Egg Black Bear meminta banyak field", "Black Bear's Mythic Egg quest wants many fields")],
    }),
    b("Science Bear dan Translator", "Science Bear and the Translator", "Quest-nya menaikkan produksi Honey semua bee, jadi jangan ditunda setelah 10 bee. Quest ke-21, 26, dan 31 masing-masing memberi Translator.", "His quests raise the Honey production of all your bees, so don't put them off once you have 10 bees. Quests 21, 26 and 31 each give a Translator.", {
      butir: [
        ["Translator pertama: Riley Bee kalau kamu kuat di merah atau seimbang, Bucko Bee kalau kuat di biru.", "First Translator: Riley Bee if you are strong in red or balanced, Bucko Bee if you are strong in blue."],
        ["Stick Bug terakhir. Tantangannya sering dimulai pemain lain, jadi kamu tetap bisa ikut.", "Stick Bug last. Other players often start his challenge, so you can join in anyway."],
        ["Salah satu quest meminta dispenser khusus anggota grup Roblox game ini. Bergabunglah dulu supaya tidak macet.", "One quest asks you to use the dispenser for members of the game's Roblox group. Join it beforehand so you don't get stuck."],
      ],
    }),
    b("Royal Jelly: cara memakai yang benar", "Royal Jelly: how to use it well", "Royal Jelly mengganti jenis bee secara acak. Levelnya tetap, tapi hasilnya bisa lebih buruk, dan status Gifted ikut hilang.", "Royal Jelly changes a bee into a random type. Its level stays, but the result can be worse and a Gifted status is lost.", {
      butir: [
        ["Peluangnya: Rare 70%, Epic 27%, Legendary 3%, Mythic 0,004%. Itu 1 banding 25.000.", "The odds: Rare 70%, Epic 27%, Legendary 3%, Mythic 0.004%. That's 1 in 25,000."],
        ["Peluang Gifted 0,4%, atau 1 banding 250.", "The chance of a Gifted bee is 0.4%, or 1 in 250."],
        ["Pakai di Basic Bee dan jenis ganda, lalu berhenti di Epic atau Legendary yang belum kamu punya.", "Use it on Basic Bees and duplicates, then stop at an Epic or Legendary you don't have yet."],
        ["Jangan habiskan semuanya sekaligus untuk mengejar Mythic. Satu pemain memakai 85.000 tanpa mendapatkannya.", "Don't burn your whole stock chasing a Mythic. One player used 85,000 without getting one."],
      ],
    }),
    b("Royal Jelly gratis di peta", "Free Royal Jellies on the map", "Masing-masing hanya bisa diambil sekali, tapi di awal permainan satu buah pun terasa.", "Each can be taken only once, but early on every single one counts.", {
      butir: [
        ["Tanpa syarat: di jamur tertinggi Mushroom Field, di atas Ticket Tent, dan di dalam Noob Shop lewat obby di belakang Honey Dispenser.", "No requirement: on the tallest mushroom in the Mushroom Field, on top of the Ticket Tent, and inside the Noob Shop through the obby behind the Honey Dispenser."],
        ["5 bee: di atas bambu di Bamboo Field.", "5 bees: on a bamboo shoot in the Bamboo Field."],
        ["10 bee: di labirin belakang Pro Bear, di dalam Pro Shop.", "10 bees: in the maze behind Pro Bear, inside the Pro Shop."],
        ["15 bee: di balik labu di sudut Pumpkin Patch, dan di tebing kecil di atas Rose Field.", "15 bees: behind a pumpkin in the corner of the Pumpkin Patch, and on a small ledge above the Rose Field."],
        ["Dengan Parachute atau Glider: di dandelion tertinggi, di atas Noob Shop, dan di puncak pohon Pine Tree Forest.", "With a Parachute or Glider: on the tallest dandelion, on top of the Noob Shop and on a tree in the Pine Tree Forest."],
      ],
      foto: [g("red-cannon", "Red Cannon di depan Ticket Tent", "The Red Cannon in front of the Ticket Tent")],
    }),
    b("Tiket: beli Tabby Bee dulu", "Tickets: buy Tabby Bee first", "Ticket Tent ada di belakang Red Cannon. Wiki dan enam pemain sepakat soal yang pertama, karena stack Tabby Love permanen, sampai 1.000: makin cepat mulai, makin cepat penuh.", "The Ticket Tent is behind the Red Cannon. The wiki and six players agree on the first buy, because Tabby Love stacks are permanent, up to 1,000: the sooner you start, the sooner you max it out.", {
      kelas: "event-bees",
      pajang: ["Tabby Bee", "Photon Bee", "Festive Bee", "Puppy Bee", "Cobalt Bee", "Crimson Bee", "Vicious Bee"],
      butir: [
        ["Tabby, Photon, Festive, dan Puppy Bee masing-masing 500 tiket. Cobalt dan Crimson 250.", "Tabby, Photon, Festive and Puppy Bee cost 500 tickets each. Cobalt and Crimson cost 250."],
        ["Yang kedua diperdebatkan: wiki menyebut Photon, dua pemain menyebut Festive.", "The second one is debated: the wiki says Photon, two players say Festive."],
        ["Vicious Bee tidak memakai tiket. Kamu menukarnya dengan 250 Stinger, jadi kumpulkan dari awal.", "Vicious Bee doesn't cost tickets. You claim it with 250 Stingers, so save those from the start."],
        ["Star Treat (1.000 tiket) hanya untuk Event Bee, karena bee lain bisa jadi Gifted lewat Royal Jelly.", "Star Treats (1,000 tickets) are for Event Bees only, since other bees can become Gifted through Royal Jelly."],
      ],
    }),
    b("Hive dengan 20 bee: sudah bagus?", "A 20-bee hive: is it good?", "Yang penting di tahap ini cuma dua: jumlah bee dan keragaman jenisnya. Gifted bee belum perlu kamu kejar.", "Only two things matter at this stage: how many bees you have and how many types. You don't need to chase Gifted bees yet.", {
      butir: [
        ["Usahakan tiap jenis bee satu dulu. Jenis baru membuka tempat seperti lantai dua Blue HQ (4 jenis biru).", "Aim for one of each type. New types open places such as the second floor of the Blue HQ (4 blue types)."],
        ["Campur biru, merah, dan putih. Quest bear meminta ketiga warna.", "Mix blue, red and white. The bears' quests ask for all three colours."],
        ["Menu Bee menunjukkan jenis yang sudah kamu temukan. Bintang gelap berarti versi Gifted-nya sedang ada di hive-mu, bintang pudar berarti pernah kamu temukan.", "The Bee menu shows which types you have discovered. A dark star means the Gifted version is in your hive now, a faded star that you discovered it before."],
      ],
      foto: [g("hive-20-bees", "Hive pemain dengan 20 bee di level 5 dan 6", "A player's hive with 20 bees at levels 5 and 6", 420), g("bee-menu", "Menu Bee: jenis yang ditemukan dan bintang Gifted", "The Bee menu: discovered types and Gifted stars")],
    }),
    b("Slot hive: dari 25 ke 35 bee", "Hive slots: from 25 to 35 bees", "Hive dimulai dengan 25 sel. Sisanya kamu beli di Mountain Top Shop, dan harganya naik makin curam.", "A hive starts with 25 cells. You buy the rest at the Mountain Top Shop, and the price climbs steeply.", {
      butir: [
        ["Slot ke-26: 3.000.000 Honey. Ke-30: 37.085.938. Ke-35: 209.117.953.", "26th slot: 3,000,000 Honey. 30th: 37,085,938. 35th: 209,117,953."],
        ["Semua slot sampai 30 berjumlah sekitar 86 juta, dan sampai 35 sekitar 692 juta.", "All slots up to 30 add up to about 86 million, and up to 35 about 692 million."],
        ["Ke-40 sudah 894.566.712. Karena itu banyak pemain mengejar 35 dulu, lalu melambat.", "The 40th already costs 894,566,712. That's why many players rush to 35 and then slow down."],
        ["Tiap slot juga butuh telur. Dari Basic Egg Shop harganya 10.000.000 per butir di tahap ini.", "Each slot needs an egg as well. From the Basic Egg Shop that's 10,000,000 apiece by now."],
      ],
      foto: [g("hive-32-bees", "Hive campuran dengan 34 bee", "A mixed hive with 34 bees", 420)],
    }),
    b("Mountain Top Shop: beli yang mana?", "Mountain Top Shop: what to buy?", "Satu patokan pemain yang cocok dengan harga di wiki: beli slot sampai slot berikutnya lebih mahal dari Porcelain Dipper, beli Dipper, lalu lakukan hal yang sama untuk tasnya.", "One player rule that fits the wiki prices: buy slots until the next costs more than the Porcelain Dipper, get the Dipper, then do the same for the bag.", {
      butir: [
        ["Porcelain Dipper: 150.000.000 Honey, pas di sekitar 33 bee.", "Porcelain Dipper: 150,000,000 Honey, which lands at about 33 bees."],
        ["Porcelain Port-O-Hive: 250.000.000 Honey, 3 Glitter, 3 Soft Wax, 10 Moon Charm, pas di sekitar 35 bee.", "Porcelain Port-O-Hive: 250,000,000 Honey, 3 Glitter, 3 Soft Wax, 10 Moon Charms, which lands at about 35 bees."],
        ["Lebih awal: Glider 5.000.000, Mondo Belt Bag 12.400.000, Beekeeper's Boots 15.000.000, dan Beekeeper's Mask 20.000.000, tiga yang terakhir ditambah bahan.", "Earlier: the Glider 5,000,000, Mondo Belt Bag 12,400,000, Beekeeper's Boots 15,000,000 and Beekeeper's Mask 20,000,000, the last three plus materials."],
        ["Golden Rake (20.000.000) dan Spark Staff (60.000.000) boleh dilompati, kata satu pemain.", "You can skip the Golden Rake (20,000,000) and Spark Staff (60,000,000), says one player."],
      ],
    }),
    b("Gifted bee dan Star Amulet", "Gifted bees and Star Amulets", "Sesudah 30 bee, kumpulkan jenis Gifted sebanyak mungkin. Setiap jenis membuka Star Amulet yang lebih baik di Star Hall.", "Past 30 bees, collect as many Gifted types as you can. They unlock better Star Amulets in the Star Hall.", {
      butir: [
        ["Bronze: 5 jenis Gifted dan 25 juta Honey. Silver: 10 jenis dan 50 juta.", "Bronze: 5 Gifted types and 25 million Honey. Silver: 10 types and 50 million."],
        ["Gold: 20 jenis dan 250 juta. Diamond: 30 jenis dan 1 miliar.", "Gold: 20 types and 250 million. Diamond: 30 types and 1 billion."],
        ["Supreme: 40 jenis dan 10 miliar. Bagi pemain lama, inilah batas antara awal dan pertengahan permainan.", "Supreme: 40 types and 10 billion. To veteran players, this is the line between early and mid game."],
        ["Simpan Star Egg. Isinya Gifted bee yang belum ada di hive-mu, dan peluang Mythic sangat kecil selama jenis lain masih kurang. Kalau semua Gifted lain selain Event Bee sudah ada di hive, isinya Gifted Mythic.", "Hold on to Star Eggs. They hatch a Gifted bee that isn't in your hive yet, and Mythics are extremely unlikely while other types are missing. Once every other Gifted type except Event Bees is in your hive, you get a Gifted Mythic."],
        ["Gifted Basic Bee hanya dari Basic Egg, sekitar 1 dari 287. Kejar nanti, saat 10 juta per telur terasa murah.", "A Gifted Basic Bee only comes from Basic Eggs, about 1 in 287. Go for it later, when 10 million an egg feels cheap."],
      ],
      foto: [g("star-hall", "Star Hall: Supreme Star Amulet minta 10 miliar Honey", "The Star Hall: a Supreme Star Amulet wants 10 billion Honey"), g("eggs", "Teks tiap telur di dalam game", "What each egg says in the game")],
    }),
    b("Biru, merah, atau campuran?", "Blue, red or mixed?", "Tetap campuran sampai Supreme Star Amulet. Ini nasihat yang paling sering diulang, oleh sekitar 18 pemain.", "Stay mixed until the Supreme Star Amulet. It is the advice repeated most often, by around 18 players.", {
      kelas: "blue-hive",
      butir: [
        ["Dengan hive satu warna, quest Black Bear dan Spirit Bear jadi lambat, karena keduanya minta semua warna.", "A one-colour hive makes Black Bear's and Spirit Bear's quests slow, because they ask for every colour."],
        ["Sesudahnya, biru paling sering disarankan sebagai warna pertama: lebih murah dan lebih mudah dimainkan.", "After that, blue is the usual first colour: cheaper and easier to play."],
        ["Merah terlalu awal dianggap mahal dan sulit. Beberapa pemain tetap membelanya, tapi tanpa angka.", "Going red too early is seen as expensive and hard. A few players defend it, but without numbers."],
        ["Pine Tree Forest tetap bagus untuk hive campuran. Hive biru sering berkumpul di sana, dan kamu ikut menikmati bubble dan sprinkler mereka.", "The Pine Tree Forest works for mixed hives too. Blue hives gather there, and you profit from their bubbles and sprinklers."],
      ],
      foto: [g("hive-35-bees", "Hive campuran level 9 dan 10 dengan tiga Hive Combo", "A mixed hive at levels 9 and 10 with three Hive Combos")],
    }),
    b("Tujuan besar pertama: Diamond Mask", "Your first big goal: the Diamond Mask", "Menurut enam pemain, mask ini didahulukan sebelum Petal Belt. Harganya 5 miliar Honey, jadi yang bisa kamu siapkan sekarang adalah bahannya.", "Six players put this mask ahead of the Petal Belt. It costs 5 billion Honey, so what you can prepare now is the materials.", {
      butir: [
        ["Resepnya: 5.000.000.000 Honey, 250 Blue Extract, 150 Oil, 100 Glitter, 5 Diamond Egg, dan 1 Comforting Vial.", "The recipe: 5,000,000,000 Honey, 250 Blue Extracts, 150 Oil, 100 Glitter, 5 Diamond Eggs and 1 Comforting Vial."],
        ["Jadi simpan 5 Diamond Egg. Enam pemain memperingatkan supaya tidak ditetaskan.", "So keep 5 Diamond Eggs. Six players warn against hatching them."],
        ["Di 35 bee, mulai Spirit Bear. Tiap 10 quest memberi satu Spirit Petal, tiga seluruhnya.", "At 35 bees, start Spirit Bear. Every 10 quests give a Spirit Petal, three in total."],
        ["Petal pertama kebanyakan dipakai untuk Petal Belt. Yang berikutnya untuk Petal Wand dan Windy Bee.", "Most players spend the first Petal on the Petal Belt. The others go to the Petal Wand and Windy Bee."],
      ],
      foto: [g("diamond-mask", "Stat Diamond Mask di dalam game", "The Diamond Mask's stats in the game")],
    }),
    b("Mob pertama dan boss", "First mobs and bosses", "Bee-mu menyerang sendiri. Yang menentukan adalah levelnya: satu level di bawah mob berarti separuh serangan meleset, dua level di bawah tinggal seperempat yang kena.", "Your bees attack on their own. Level decides it: one level below the mob and half the attacks miss, two levels below and only a quarter hit.", {
      kelas: "bosses",
      butir: [
        ["King Beetle (level 7): lewat dinding tembus di Blue Flower Field. Kemenangan pertama memberi 1.000.000 Honey.", "King Beetle (level 7): through the see-through wall in the Blue Flower Field. The first win pays 1,000,000 Honey."],
        ["Tunnel Bear (level 9): di White Tunnel, bawah Instant Converter. Kemenangan pertama pasti memberi telur Gifted.", "Tunnel Bear (level 9): in the White Tunnel under the Instant Converter. The first win guarantees a Gifted egg."],
        ["Stump Snail (level 6): darahnya 30.000.000, tapi kerusakan yang kamu buat tersimpan. Cicil di Stump Field dari awal.", "Stump Snail (level 6): it has 30,000,000 health, but your damage is saved. Chip away at it in the Stump Field early on."],
        ["Commando Chick di belakang tanaman rambat dekat Wealth Clock juga menyimpan kerusakan. Tangkapan ke-10 memberi Gold Egg, dan ke-50 Mythic Egg.", "Commando Chick, behind the vines near the Wealth Clock, keeps its damage too. The 10th capture drops a Gold Egg and the 50th a Mythic Egg."],
        ["Mati berarti kehilangan semua pollen di tas. Ubah dulu jadi Honey sebelum melawan boss.", "Dying costs you all the pollen in your bag. Make Honey before you fight a boss."],
      ],
      foto: [g("snail-amulet", "Hadiah Stump Snail dan Shell Amulet", "Stump Snail rewards and a Shell Amulet")],
    }),
    b("Beesmas untuk pemula", "Beesmas for beginners", "Event ini bagus untuk pemain baru: Gift Box memberi item yang biasanya baru kamu lihat jauh nanti. Tiga quest pertamanya ada di area awal.", "The event is great for new players: Gift Boxes hand out items you'd normally see much later. The first three quests are in the starting area.", {
      kelas: "beesmas",
      butir: [
        ["Mulai dari Black Bear, Mother Bear, dan Brown Bear, lalu buka Flamingo Gift Box.", "Start with Black Bear, Mother Bear and Brown Bear, then open the Flamingo Gift Box."],
        ["Simpan Gingerbread Bear. Kamu hanya dapat sekitar 1 tiap 2 jam dari rumahnya.", "Save your Gingerbread Bears. The house only gives about 1 every 2 hours."],
        ["Satu Hive Combo yang mudah sudah cukup untuk banyak quest. Lihat halaman combo sebelum memakai Royal Jelly lagi.", "One easy Hive Combo is enough for many quests. Check the combo page before you use more Royal Jelly."],
      ],
    }),
    b("Kesalahan yang paling disesali", "The mistakes players regret most", "Hampir semuanya tidak bisa dibatalkan, jadi baca sekali sebelum membuka tasmu.", "Almost none of these can be undone, so read them once before you open your inventory.", {
      butir: [
        ["Memakai Royal Jelly di Gifted bee. Periksa selnya dulu, dan nyalakan opsi berhenti di Mythic pada Auto-Jelly.", "Using Royal Jelly on a Gifted bee. Check the cell first, and turn on the stop for Mythics in Auto-Jelly."],
        ["Menekan All saat memberi makan. Ketik jumlahnya supaya stokmu tidak habis di satu bee.", "Pressing All while feeding. Type an amount so one bee doesn't eat your whole stock."],
        ["Menetaskan Diamond Egg dan Star Egg hanya untuk mengisi sel kosong.", "Hatching Diamond Eggs and Star Eggs just to fill an empty cell."],
        ["Membeli Gummy Mask sebelum Diamond Mask.", "Buying the Gummy Mask before the Diamond Mask."],
        ["Memilih satu warna sebelum 35 bee.", "Picking one colour before 35 bees."],
      ],
      foto: [g("feed-window", "Jendela memberi makan: hati-hati dengan tombol All", "The feeding window: careful with the All button")],
    }),
    b("Kamus kecil istilah pemain", "A small glossary of player terms", "Istilah ini muncul terus di chat, tapi jarang dijelaskan.", "These come up in chat all the time but are rarely explained.", {
      butir: [
        ["Overfill: tasmu penuh terlalu sering saat memanen. Solusinya kapasitas dan Convert Rate, bukan pollen lebih banyak.", "Overfill: your bag fills up too often while you gather. You need capacity and Convert Rate, not more pollen."],
        ["Underfill: kebalikannya, tas tidak pernah penuh. Yang kurang adalah pollen.", "Underfill: the opposite, your bag never fills. You need more pollen."],
        ["SSA: Supreme Star Amulet.", "SSA: Supreme Star Amulet."],
        ["Bond: pengalaman bee. Terkumpul saat memanen dan dari treat, lalu menaikkan level.", "Bond: a bee's experience. It builds up from gathering and treats, then raises the level."],
        ["Boost: waktu singkat saat kamu menumpuk semua bonus pollen di satu field.", "Boost: a short window where you stack every pollen bonus on one field."],
      ],
    }),
  ],
};
