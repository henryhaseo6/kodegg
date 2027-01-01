// Bee Swarm Simulator: halaman hive biru (/panduan/blue-hive/). Angka bee, alat, amulet, dan passive dari wiki game-nya (Buoyant Bee, Tadpole Bee, Diamond Bee, Bubble, Balloon, Passive Abilities,
// Diamond Mask, Tide Popper, Coconut Canister, Hive Slot, Pine Tree Forest; dibaca 1 Jan 2027). Susunan hive dan urutannya dari pemain di Discord resminya (30 Des 2026 sampai 1 Jan 2027),
// ditandai sebagai pendapat. Tak ada yang diuji di dalam game.
import { b, g, n } from "./bee-swarm-alat.mjs";

export const biru = {
  judul: n("Hive biru di Bee Swarm Simulator", "Blue hive in Bee Swarm Simulator"),
  ket: n(
    "Kapan pindah ke biru, bee mana yang dipakai dan dilepas, alat yang dibeli dulu, dan cara mengatasi tas yang terlalu cepat penuh. Angkanya dari wiki, susunannya dari pemain di Discord resminya, per 1 Januari 2027.",
    "When to go blue, which bees to use and drop, what gear to buy first and what to do when your bag fills too fast. Numbers come from the wiki, hive setups from players on the official Discord, as of 1 January 2027.",
  ),
  baris: [
    b("Kapan pindah ke hive biru", "When to go blue", "Sesudah kamu punya Supreme Star Amulet. Ini jawaban yang paling sering muncul di Discord resminya. Sebelum itu hive campuran lebih baik, karena amulet-nya sendiri meminta 40 jenis bee Gifted.", "Once you own the Supreme Star Amulet. That's the most common answer on the official Discord. Before that a mixed hive works better, because the amulet itself asks for 40 types of Gifted bees.", {
      kelas: "beginner",
      butir: [
        ["Kenapa biru dulu: menurut enam pemain, warna ini paling murah, paling mudah dimainkan, dan tidak butuh amulet yang sempurna.", "Why blue first: six players call it the cheapest colour, the easiest to play and the one that doesn't need a perfect amulet."],
        ["Banyak yang memakai biru untuk mengumpulkan Honey, lalu pindah ke merah jauh kemudian.", "Many use blue to build up Honey and switch to red much later."],
        ["Sisi lemahnya: kerusakan. Robo Bear Challenge, Stick Bug, dan quest Riley Bee terasa berat.", "The weak side is damage. The Robo Bear Challenge, Stick Bug and Riley Bee's quests feel heavy."],
      ],
    }),
    b("Dari mana Honey hive biru datang", "Where a blue hive's Honey comes from", "Dari bubble dan balon, bukan dari tasmu. Bubble mengumpulkan pollen biru, balon menyimpannya, dan hive mengubahnya menjadi Honey dengan bonus besar.", "From bubbles and balloons, not from your bag. Bubbles collect blue pollen, balloons store it, and your hive turns it into Honey with a big bonus.", {
      pajang: ["Buoyant Bee", "Tadpole Bee", "Bubble Bee", "Diamond Bee", "Diamond Mask"],
      butir: [
        ["Satu bubble mengumpulkan 8 pollen biru, 6 putih, dan 4 merah dari 29 bunga saat pecah. Tiap jenis bee biru Gifted menambahnya 15%.", "One bubble collects 8 blue, 6 white and 4 red pollen from 29 flowers when it pops. Each type of Gifted blue bee adds 15%."],
        ["Kamu memecahkannya dengan berjalan melewatinya, jadi terus bergerak di field.", "You pop them by running through them, so keep moving around the field."],
        ["Balon menyerap pollen dari bunga di bawahnya, lalu terbang ke hive saat penuh atau waktunya habis.", "Balloons soak up pollen from the flowers below them and fly to your hive when they're full or time runs out."],
        ["Berdiri di bawah balon memberi pollen dan Honey dari token, sampai 10 stack.", "Standing under balloons gives bonus pollen and Honey from tokens, up to 10 stacks."],
      ],
    }),
    b("Langkah pertama sesudah Supreme Star Amulet", "First steps after the Supreme Star Amulet", "Kamu tidak perlu mengganti 50 bee sekaligus. Ganti sedikit demi sedikit, dan mulai dari alat yang paling terasa.", "You don't have to swap 50 bees at once. Change a few at a time and start with the gear that matters most.", {
      langkah: [
        ["Buat Diamond Mask. Tujuh pemain menyebutnya pembelian pertama untuk biru.", "Craft the Diamond Mask. Seven players name it the first buy for blue."],
        ["Ganti bee Mythic merah dan putih (Spicy, Precise, Vector) dengan Buoyant dan Tadpole Bee.", "Replace the red and white Mythic bees (Spicy, Precise, Vector) with Buoyant and Tadpole Bees."],
        ["Simpan bee biru Gifted yang berbeda jenis. Tiap jenis membuat bubble-mu lebih kuat.", "Keep Gifted blue bees of different types. Every type makes your bubbles stronger."],
        ["Isi 50 slot dan naikkan level ke 14 dulu, lalu pelan-pelan menuju 20.", "Fill all 50 slots and reach level 14 first, then work towards level 20."],
      ],
    }),
    b("Berapa Buoyant dan berapa Tadpole", "How many Buoyants and how many Tadpoles", "Mulai dari sekitar 2 banding 1, misalnya 16 Buoyant dan 8 Tadpole. Ini titik awal, bukan aturan: pemain yang kuat memakai angka yang berbeda, dan sejak update 25 Desember belum ada susunan yang disepakati.", "Start at about 2 to 1, for example 16 Buoyants and 8 Tadpoles. That's a starting point, not a rule: strong players use different numbers, and since the 25 December update nobody agrees on one setup.", {
      butir: [
        ["Contoh dari pemain: 17 dan 9, 16 dan 10, 15 dan 9, 14 dan 10.", "Examples from players: 17 and 9, 16 and 10, 15 and 9, 14 and 10."],
        ["Jangan meniru angka orang lain persis. Statistikmu sendiri yang menentukan, dan cara mengeceknya ada di bagian berikut.", "Don't copy someone's numbers exactly. Your own stats decide, and the next section shows how to check."],
      ],
      foto: [g("biru-17", "Hive biru level 16 dan 17 dengan tiga Hive Combo", "A blue hive at levels 16 and 17 with three Hive Combos", 340)],
    }),
    b("Overfill dan underfill: apa artinya", "Overfilling and underfilling explained", "Dua kata ini ada di hampir setiap percakapan soal hive biru. Overfill berarti tas dan balonmu penuh terlalu cepat, jadi pollen terbuang. Underfill berarti keduanya tidak pernah penuh.", "These two words come up in nearly every talk about blue hives. Overfilling means your bag and balloons fill too fast, so pollen is wasted. Underfilling means they never get full.", {
      butir: [
        ["Lihat balonnya, bukan tasnya. Satu pemain memakai patokan 70% penuh selama Pop Star.", "Watch the balloons, not the bag. One player aims for 70% full during Pop Star."],
        ["Overfill: tambah kapasitas. Jadikan Buoyant Gifted, pakai Nectar yang lebih baik, dan kumpulkan Bubble Bloat serta Balloon Blessing.", "Overfilling: add capacity. Get a Gifted Buoyant, use better Nectar, and build up Bubble Bloat and Balloon Blessing."],
        ["Underfill: tambah pollen. Pakai lebih banyak Tadpole Gifted, dan lepas Diamond Bee lebih dulu.", "Underfilling: add pollen. Use more Gifted Tadpoles and drop Diamond Bees first."],
        ["Ubah satu atau dua bee, lalu coba lagi satu sesi. Mengganti banyak sekaligus membuatmu tidak tahu apa yang membantu.", "Change one or two bees, then play another session. If you swap many at once, you won't know what helped."],
      ],
    }),
    b("Buoyant Bee: kapasitas dan balon", "Buoyant Bee: capacity and balloons", "Ini inti hive biru. Dia menambah isi balon di field-mu dan memanggil balon baru, dan pollen dari balon diubahnya tiga kali lipat dari jumlah biasanya.", "This is the heart of a blue hive. It fills the balloons on your field, summons new ones, and converts pollen from balloons at three times its normal amount.", {
      pajang: ["Buoyant Bee", "Blueberry"],
      butir: [
        ["Satu yang Gifted sudah memberi x1,2 Capacity untuk seluruh hive.", "A single Gifted one already gives the whole hive x1.2 Capacity."],
        ["Yang Gifted juga bisa memanggil Gold Balloon: kapasitasnya dua kali lipat.", "Gifted ones can also summon a Gold Balloon with twice the capacity."],
        ["Yang Gifted juga punya Surprise Party: Gold Balloon untuk semua pemain, paling cepat tiap 8 menit.", "Gifted ones also have Surprise Party, which summons Gold Balloons for every player, at most once every 8 minutes."],
        ["Treat favorit: Blueberry. Suka Blue Flower, Bamboo, Mountain Top, dan Coconut Field.", "Favourite treat: Blueberry. Likes the Blue Flower, Bamboo, Mountain Top and Coconut Fields."],
      ],
    }),
    b("Tadpole Bee: bubble dan Baby Love", "Tadpole Bee: bubbles and Baby Love", "Setiap kali mengumpulkan, peluangnya 65% untuk membuat bubble, atau 85% kalau Gifted. Kataknya membuat lebih banyak lagi.", "Every time it gathers, it has a 65% chance to make a bubble, or 85% if it's Gifted. Its frogs make even more.", {
      pajang: ["Tadpole Bee", "Blueberry"],
      butir: [
        ["Gifted memberi Baby Love: x2 pollen dan +50% Loot Luck selama 30 detik.", "Gifted ones give Baby Love: x2 pollen and +50% Loot Luck for 30 seconds."],
        ["Karena itu delapan pemain menyarankan menjadikan 5 sampai 7 Tadpole Gifted dulu, baru Buoyant. Dua pemain memilih urutan sebaliknya.", "That's why eight players say to gift 5 to 7 Tadpoles first, then your Buoyants. Two players prefer the other order."],
        ["Baby Bee boleh pergi kalau kamu sudah punya sekitar 4 Tadpole Gifted.", "Baby Bees can go once you have about 4 Gifted Tadpoles."],
        ["Suka Pine Tree Forest dan Stump Field, tidak suka Cactus Field.", "Likes the Pine Tree Forest and Stump Field, dislikes the Cactus Field."],
      ],
    }),
    b("Bee yang dilepas dan bee yang disimpan", "Bees to drop and bees to keep", "Sekitar dua belas pemain sepakat soal yang pertama: Cobalt, Crimson, dan Photon Bee keluar begitu kamu punya bee yang lebih baik.", "About twelve players agree on the first part: Cobalt, Crimson and Photon Bee go as soon as you have better bees.", {
      pajang: ["Tabby Bee", "Festive Bee", "Puppy Bee", "Bear Bee", "Music Bee"],
      butir: [
        ["Simpan Tabby, Festive, dan Puppy Bee, serta Bear Bee kalau kamu memilikinya. Gummy Bee boleh, boleh juga tidak.", "Keep Tabby, Festive and Puppy Bee, plus Bear Bee if you own it. Gummy Bee is optional."],
        ["Simpan 3 atau 4 Music Bee.", "Keep 3 or 4 Music Bees."],
        ["Lepas Windy Bee. Tornadonya menghabiskan stack Haste-mu, kata enam pemain.", "Drop Windy Bee. Its tornado uses up your Haste stacks, as six players point out."],
        ["Vicious Bee hanya untuk boss dan Robo Bear Challenge.", "Vicious Bee is only for bosses and the Robo Bear Challenge."],
        ["Fuzzy Bee diperdebatkan: 1 atau 2 berguna kalau kamu bermain sendirian di field, tidak perlu kalau pemain lain sudah ada.", "Fuzzy Bee is disputed: 1 or 2 help when you're alone in the field, and you don't need any when others are there."],
      ],
    }),
    b("Diamond Bee: jangan terlalu cepat", "Diamond Bee: not too early", "Bonus Honey-nya besar: 25% saat mengubah di hive, ditambah 2,5% per level, dan dua kali lipat kalau Gifted. Tapi tiap Diamond Bee mengambil tempat bee yang mengumpulkan pollen.", "The Honey bonus is big: 25% when it converts at the hive, plus 2.5% per level, doubled if it's Gifted. But each one takes the place of a bee that gathers pollen.", {
      pajang: ["Diamond Bee"],
      butir: [
        ["Kebanyakan menyebut 3 sampai 7, mulai dari sekitar level 16 sampai 18.", "Most players say 3 to 7, from about level 16 to 18."],
        ["Hive penuh Diamond Bee hanya berhasil dengan Balloon Blessing yang tinggi, sekitar 65 stack atau lebih.", "A hive full of Diamond Bees only works with a high Balloon Blessing, about 65 stacks or more."],
        ["Satu pemain turun dari 1 triliun ke 300 miliar per jam sesudah mengganti Mythic dengan Diamond Bee.", "One player dropped from 1 trillion to 300 billion an hour after swapping Mythics for Diamond Bees."],
        ["Banyak yang menaruhnya di tengah hive, dekat balonnya. Wiki tidak menyebut efeknya.", "Many put them in the middle of the hive, close to the balloon. The wiki doesn't mention any effect."],
      ],
      foto: [g("biru-diamond", "Hive biru level 17 dengan Diamond Bee di tengah", "A level 17 blue hive with its Diamond Bees in the middle", 340)],
    }),
    b("Hive Combo untuk hive biru", "Hive Combos for a blue hive", "Emboldening Song, Hyper Pop, dan Furry Friends paling sering disarankan. Jangan mengorbankan terlalu banyak Mythic untuk combo: tiap slot yang dipakai combo adalah satu Buoyant atau Tadpole yang hilang.", "Emboldening Song, Hyper Pop and Furry Friends are suggested most. Don't give up too many Mythics for combos: every slot a combo takes is one Buoyant or Tadpole less.", {
      kelas: "hive-combos",
      butir: [
        ["Emboldening Song adalah yang termudah kalau kamu sudah punya Buoyant Bee.", "Emboldening Song is the easiest once you have a Buoyant Bee."],
        ["Hyper Pop butuh Stubborn, Tadpole, dan Music Bee yang Gifted.", "Hyper Pop needs a Gifted Stubborn, Tadpole and Music Bee."],
        ["Furry Friends butuh Bear Bee. Belum punya? Lewati saja combo ini.", "Furry Friends needs a Bear Bee. Don't own one? Skip this combo."],
        ["Hitung dulu: combo dengan tiga bee yang toh ada di hive-mu hampir tidak ada ruginya.", "Count first: a combo made of three bees you already use costs you almost nothing."],
      ],
    }),
    b("Star Amulet untuk hive biru", "The Star Amulet for a blue hive", "Yang wajib adalah passive Pop Star. Star Hall memberimu satu dari enam passive, jadi peluangnya 1 banding 6 per amulet.", "The one thing you need is the Pop Star passive. The Star Hall gives you one of six passives, so your odds are 1 in 6 per amulet.", {
      butir: [
        ["Pop Star: 10% Instant Blue Conversion dan x2 Blue Pollen selama 45 detik. Tiap bubble menambah 1%, sampai x4,5.", "Pop Star: 10% Instant Blue Conversion and x2 Blue Pollen for 45 seconds. Each bubble adds 1%, up to x4.5."],
        ["Dia aktif tiap 30 token boost, dengan jeda 1 menit.", "It triggers every 30 boost tokens, with a 1 minute cooldown."],
        ["Baris yang dicari: Blue Pollen, Pollen, Critical Chance, Convert Rate, dan Bee Ability Rate. Kalau lima-limanya ada, pemain menyebutnya 5/5.", "Lines to look for: Blue Pollen, Pollen, Critical Chance, Convert Rate and Bee Ability Rate. With all of them, players call it a 5/5."],
        ["Instant Conversion justru kurang bagus di sini: pollen-nya tidak masuk ke balon.", "Instant Conversion is a weak line here: that pollen never reaches your balloons."],
        ["Passive kedua bisa menunggu. Star Shower disukai karena memberi x1,25 Capacity permanen, dan Guiding Star memberi bonus yang sama.", "A second passive can wait. Star Shower is popular for its permanent x1.25 Capacity, and Guiding Star gives the same bonus."],
      ],
      foto: [g("amulet-dua", "Kiri: amulet biru dengan Pop Star. Kanan: amulet merah dengan Scorching Star", "Left: a blue amulet with Pop Star. Right: a red one with Scorching Star")],
    }),
    b("Bubble Bloat dan Balloon Blessing", "Bubble Bloat and Balloon Blessing", "Dua buff ini membedakan hive biru biasa dari yang kuat, dan keduanya bertahan lama. Kumpulkan sebelum boost, bukan saat boost.", "These two buffs separate an average blue hive from a strong one, and both last a long time. Build them up before a boost, not during it.", {
      butir: [
        ["Bubble Bloat: sampai x6 Blue Field Capacity dan Convert Rate di hive, selama 2,5 jam paling lama.", "Bubble Bloat: up to x6 Blue Field Capacity and Convert Rate at the hive, for 2.5 hours at most."],
        ["Selama Pop Star aktif, tiap bubble-mu menambah 4 detik Bubble Bloat, dan tiap bubble emas 6 detik.", "While Pop Star is active, each of your bubbles adds 4 seconds of Bubble Bloat, and each gold bubble 6 seconds."],
        ["Balloon Blessing: muncul saat kamu mengubah Hive Balloon sampai habis. 100 stack memberi x4 Capacity dan x2,5 Honey di hive.", "Balloon Blessing: you get it by converting the Hive Balloon completely. 100 stacks give x4 Capacity and x2.5 Honey at the hive."],
        ["Jangan biarkan Hive Balloon menunggu: isinya berkurang, dan makin besar balonnya, makin cepat.", "Don't leave the Hive Balloon waiting: it shrinks, and the bigger it is, the faster it goes."],
      ],
      foto: [g("balloon-blessing", "Balloon Blessing dengan 38 stack", "Balloon Blessing at 38 stacks")],
    }),
    b("Mask: Bubble Mask, lalu Diamond Mask", "Masks: Bubble Mask, then Diamond Mask", "Beli Bubble Mask walaupun kamu langsung mengincar yang lebih besar. Diamond Mask baru mendapat Bubble Bombs kalau kamu sudah memiliki Bubble Mask.", "Buy the Bubble Mask even if you're aiming for the bigger one. The Diamond Mask only gets Bubble Bombs if you already own the Bubble Mask.", {
      pajang: ["Bubble Mask", "Diamond Mask"],
      butir: [
        ["Bubble Mask, Blue HQ: 100.000.000 Honey, 500 Blueberry, 50 Blue Extract, 25 Oil, 15 Glitter.", "Bubble Mask, Blue HQ: 100,000,000 Honey, 500 Blueberries, 50 Blue Extracts, 25 Oil, 15 Glitter."],
        ["Diamond Mask: 5.000.000.000 Honey, 250 Blue Extract, 150 Oil, 100 Glitter, 5 Diamond Egg, 1 Comforting Vial.", "Diamond Mask: 5,000,000,000 Honey, 250 Blue Extracts, 150 Oil, 100 Glitter, 5 Diamond Eggs, 1 Comforting Vial."],
        ["Diamond Mask memberi x3 Capacity, x1,5 Blue Pollen, dan x1,5 Bubble Pollen.", "The Diamond Mask gives x3 Capacity, x1.5 Blue Pollen and x1.5 Bubble Pollen."],
        ["Ruangannya ada di dekat akhir Cloud Obby. Dengan Glider kamu bisa melewati sebagian besar rintangannya.", "Its room is near the end of the Cloud Obby. With a Glider you can skip most of the course."],
        ["Di dalamnya ada pijakan bulan yang hanya padat di malam hari, dan hanya kalau kamu punya Moon Amulet. Dengan Glider dan kecepatan yang cukup, kamu bisa terbang melewatinya.", "Inside are moon platforms that are only solid at night, and only if you have a Moon Amulet. With a Glider and enough speed you can fly past them."],
      ],
    }),
    b("Alat lain yang khusus biru", "Other gear made for blue", "Yang murah ini bisa kamu beli jauh sebelum Diamond Mask, dan sebagian tetap berguna di hive campuran.", "You can buy these cheaper pieces long before the Diamond Mask, and some of them help a mixed hive too.", {
      butir: [
        ["Bubble Wand, 3.500.000 Honey: x2 dari bunga biru, dan satu bubble tiap 10 ayunan.", "Bubble Wand, 3,500,000 Honey: x2 from blue flowers and a bubble every 10 swings."],
        ["Blue Port-O-Hive, 12.500.000 Honey, 2 Blue Extract, 2 Soft Wax: +10% Blue Pollen dan kapasitas 400.000.", "Blue Port-O-Hive, 12,500,000 Honey, 2 Blue Extracts, 2 Soft Wax: +10% Blue Pollen and 400,000 capacity."],
        ["Bucko Guard, 30.000.000 Honey, 10 Blue Extract, 100 Blueberry, 5 Glue, 75 Moon Charm: +35% Blue Pollen.", "Bucko Guard, 30,000,000 Honey, 10 Blue Extracts, 100 Blueberries, 5 Glue, 75 Moon Charms: +35% Blue Pollen."],
        ["Cobalt Guard, 200.000.000 Honey, 100 Blue Extract, 100 Stinger, 50 Enzymes, 25 Glitter: +50% Blue Pollen. Dijual di ruang belakang Badge Bearer's Guild, butuh 15 badge, salah satunya Ace.", "Cobalt Guard, 200,000,000 Honey, 100 Blue Extracts, 100 Stingers, 50 Enzymes, 25 Glitter: +50% Blue Pollen. Sold in the back room of the Badge Bearer's Guild, which needs 15 badges, one of them Ace."],
      ],
    }),
    b("Sesudah Diamond Mask: belt, tas, dan sepatu", "After the Diamond Mask: belt, bag and boots", "Enam pemain menaruh Petal Belt sebelum Petal Wand untuk biru, dan sebagian melewati wand-nya sama sekali. Satu pemain memilih wand dulu.", "Six players put the Petal Belt before the Petal Wand for blue, and some skip the wand completely. One player prefers the wand first.", {
      pajang: ["Petal Belt", "Spirit Petal", "Coconut"],
      butir: [
        ["Petal Belt: 15 miliar Honey, 1 Spirit Petal, 25 Star Jelly, 50 Glitter, 100 Glue.", "Petal Belt: 15 billion Honey, 1 Spirit Petal, 25 Star Jellies, 50 Glitter, 100 Glue."],
        ["Coconut Clogs: 10 miliar Honey, 150 Coconut, 50 Tropical Drink, 100 Glue, 100 Oil, 1 Refreshing Vial.", "Coconut Clogs: 10 billion Honey, 150 Coconuts, 50 Tropical Drinks, 100 Glue, 100 Oil, 1 Refreshing Vial."],
        ["Coconut Canister: 25 miliar Honey, 250 Coconut, 150 Tropical Drink, 150 Red Extract, 150 Blue Extract, 2 Refreshing Vial.", "Coconut Canister: 25 billion Honey, 250 Coconuts, 150 Tropical Drinks, 150 Red Extracts, 150 Blue Extracts, 2 Refreshing Vials."],
        ["Extract-mu masih sedikit? Ambil Coconut Clogs dulu.", "Short on Extracts? Take the Coconut Clogs first."],
        ["Gummy Boots (100 miliar Honey) berguna untuk semua warna, kata lima pemain.", "Gummy Boots (100 billion Honey) are good in every colour, say five players."],
      ],
    }),
    b("Tide Popper: alat akhir hive biru", "Tide Popper: the blue endgame tool", "Layak kalau kamu mau tetap biru untuk waktu yang lama. Dua pemain melewatinya, karena 50 Super Smoothie-nya juga dibutuhkan untuk Dark Scythe di hive merah.", "Worth it if you plan to stay blue for a long time. Two players skip it, because the 50 Super Smoothies are also needed for a red hive's Dark Scythe.", {
      pajang: ["Tide Popper", "Super Smoothie"],
      butir: [
        ["Syarat: 250 quest Bucko Bee yang Gifted.", "Requirement: 250 quests from Gifted Bucko Bee."],
        ["Harga: 2,5 triliun Honey, 1.500 Blue Extract, 150 Stinger, 150 Tropical Drink, 75 Swirled Wax, 50 Super Smoothie, 3 Comforting Vial.", "Price: 2.5 trillion Honey, 1,500 Blue Extracts, 150 Stingers, 150 Tropical Drinks, 75 Swirled Wax, 50 Super Smoothies, 3 Comforting Vials."],
        ["Tiap bubble memberi Tide Power. Pada 500 stack, tiap ayunan melepas gelombang besar selama 10 detik.", "Every bubble gives Tide Power. At 500 stacks, each swing releases a large wave for 10 seconds."],
      ],
    }),
    b("Field dan Nectar untuk hive biru", "Fields and Nectar for a blue hive", "Pine Tree Forest adalah rumah hive biru: 85% bunganya biru. Hive-mu masih lemah? Bergabunglah dengan pemain biru yang kuat di sana, karena bubble dan sprinkler-nya juga membantumu.", "The Pine Tree Forest is home to blue hives: 85% of its flowers are blue. Still weak? Join a strong blue player there, since their bubbles and sprinklers help you too.", {
      kelas: "planters-nectar",
      pajang: ["Pine Tree Forest", "Stump Field", "Bamboo Field", "Comforting Vial"],
      butir: [
        ["Nectar yang paling penting: Comforting, Motivating, dan Satisfying, lalu Refreshing.", "The Nectars that matter most: Comforting, Motivating and Satisfying, then Refreshing."],
        ["Tiga planter yang cocok: Tacky di Sunflower Field, Pesticide di Spider Field, Blue Clay di Pine Tree Forest.", "Three planters that fit: Tacky in the Sunflower Field, Pesticide in the Spider Field, Blue Clay in the Pine Tree Forest."],
        ["Jangan mengejar lima jenis dengan planter kecil. Tiga yang kuat lebih mudah dijaga.", "Don't chase all five types with small planters. Three strong ones are easier to keep up."],
        ["Satu pemain naik dari 550 ke 800 miliar Honey per jam hanya dengan Nectar yang lebih baik.", "One player went from 550 to 800 billion Honey an hour with better Nectar alone."],
      ],
    }),
    b("Persiapan sebelum boost", "Getting ready for a boost", "Urutan ini diambil dari beberapa pemain hive biru. Kamu tidak perlu semuanya, tapi dua langkah pertama membuat perbedaan terbesar.", "This order comes from several blue hive players. You don't need all of it, but the first two steps make the biggest difference.", {
      langkah: [
        ["Kumpulkan Bubble Bloat selama bermain biasa.", "Build up Bubble Bloat while you play normally."],
        ["Ubah Hive Balloon sampai Balloon Blessing-mu sekitar 30 stack.", "Convert your Hive Balloon until Balloon Blessing reaches about 30 stacks."],
        ["Ikut melawan Mondo Chick di awal jam untuk tambahan Capacity.", "Join the Mondo Chick fight on the hour for extra Capacity."],
        ["Pakai Blue Field Booster. Field biru yang mendapat boost acak, dan Glitter atau dadu bisa menaikkannya.", "Use the Blue Field Booster. Which blue field gets the boost is random, and Glitter or dice can raise it."],
        ["Minum Purple Potion, lalu mulai.", "Drink a Purple Potion and start."],
      ],
    }),
    b("Beequip dan Mutation yang disebut pemain", "Beequips and Mutations players mention", "Tidak ada daftar yang disepakati, jadi pakai ini sebagai petunjuk saat kamu memilih mana yang disimpan.", "There's no agreed list, so treat this as a hint when you decide what to keep.", {
      butir: [
        ["Beequip: Camphor Lip Balm, Candy Ring, Reindeer Antlers, dan Pinecone. Elf Cap dan Beesmas Tree Hat untuk Diamond Bee.", "Beequips: Camphor Lip Balm, Candy Ring, Reindeer Antlers and Pinecone. Elf Cap and Beesmas Tree Hat for Diamond Bees."],
        ["Pinecone pada gambar memberi +13% kapasitas dan +10% pollen di Pine Tree Forest untuk seluruh hive.", "The Pinecone in the picture gives the whole hive +13% capacity and +10% pollen in the Pine Tree Forest."],
        ["Mutation: Movespeed atau Ability Rate untuk Tadpole dan Buoyant, Convert Amount untuk Diamond Bee.", "Mutations: Movespeed or Ability Rate for Tadpoles and Buoyants, Convert Amount for Diamond Bees."],
      ],
      foto: [g("pinecone", "Pinecone dengan lima bintang", "A five-star Pinecone")],
    }),
    b("Berapa Honey per jam yang normal", "How much Honey an hour is normal", "Laporan pemain berbeda sampai sepuluh kali lipat di level yang sama, jadi bandingkan dengan dirimu sendiri minggu lalu. Ini hanya gambaran.", "Reports differ by ten times at the same level, so compare yourself with your own numbers from last week. This is only a rough idea.", {
      butir: [
        ["Hive biru level 16 atau 17 yang cukup baik: sekitar 500 sampai 600 miliar per jam.", "A decent blue hive at level 16 or 17: about 500 to 600 billion an hour."],
        ["Level 17 atau 18: sekitar 1 sampai 2 triliun per jam.", "Level 17 or 18: about 1 to 2 trillion an hour."],
        ["Jauh di bawah itu? Periksa Nectar dulu, lalu jumlah Tadpole Gifted, baru mengganti bee.", "Far below that? Check your Nectar first, then your Gifted Tadpoles, and only then swap bees."],
      ],
    }),
  ],
};
