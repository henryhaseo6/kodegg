// Bee Swarm Simulator: halaman hive merah (/panduan/red-hive/), dengan bagian hive putih dan campuran. Angka dari wiki game-nya (Spicy Bee, Precise Bee, Vector Bee, Flame, Passive Abilities, Dark Scythe,
// Demon Mask, Digital Bee, Rose Field, Pepper Patch, Gummyballer; dibaca 1 Jan 2027). Susunan dan urutannya dari pemain di Discord resminya (30 Des 2026 sampai 1 Jan 2027), ditandai sebagai pendapat.
// Goo dan critical: pengumuman Onett di Discord resminya, 30 Des 2026 22:36 UTC. Tak ada yang diuji di dalam game.
import { b, g, n } from "./bee-swarm-alat.mjs";

export const merah = {
  judul: n("Hive merah di Bee Swarm Simulator", "Red hive in Bee Swarm Simulator"),
  ket: n(
    "Kapan kamu siap untuk merah, bee dan alat yang wajib, dan apa yang membuat boost pertamamu mengecewakan. Juga: apakah hive putih layak. Angkanya dari wiki, susunannya dari pemain di Discord resminya, per 1 Januari 2027.",
    "When you're ready for red, the bees and gear you can't do without, and why your first boost may disappoint. Also: whether a white hive is worth it. Numbers come from the wiki, setups from players on the official Discord, as of 1 January 2027.",
  ),
  baris: [
    b("Kapan kamu siap untuk hive merah", "When you're ready for a red hive", "Jauh lebih lambat daripada biru. Di Discord resminya ada tiga syarat yang terus disebut. Kalau satu belum ada, tetaplah biru atau campuran.", "Much later than for blue. Three conditions come up again and again on the official Discord. If one is missing, stay blue or mixed.", {
      kelas: "blue-hive",
      butir: [
        ["Dark Scythe sudah dibuat. Sembilan pemain: jangan pindah tanpa ini.", "The Dark Scythe is crafted. Nine players say not to switch without it."],
        ["Bee di sekitar level 19 atau 20.", "Your bees are around level 19 or 20."],
        ["Sekitar 1 kuadriliun Honey untuk pindah. Jawabannya berkisar dari 500 triliun sampai 1,5 kuadriliun.", "About 1 quadrillion Honey for the switch. Answers range from 500 trillion to 1.5 quadrillion."],
      ],
    }),
    b("Merah lebih awal: bisakah?", "Going red early: does it work?", "Ini perdebatan terbesar sejak Hive Combo datang. Sebagian pemain bilang hive level 16 atau 17 sekarang sudah bisa, tapi buktinya lemah.", "This is the biggest argument since Hive Combos arrived. Some players say a level 16 or 17 hive works now, but the evidence is thin.", {
      butir: [
        ["Yang mendukung menyebut 150 sampai 200 triliun Honey per boost, dengan Dark Scythe. Angka ini dari mulut ke mulut.", "Supporters quote 150 to 200 trillion Honey per boost with a Dark Scythe. Those numbers are second-hand."],
        ["Pemain yang melaporkan hasilnya sendiri sering menyebut 10 sampai 30 triliun.", "Players who report their own results often name 10 to 30 trillion."],
        ["Delapan pemain tetap menyarankan menunggu.", "Eight players still advise waiting."],
      ],
    }),
    b("Dari mana Honey hive merah datang", "Where a red hive's Honey comes from", "Dari api dan critical hit. Api mengumpulkan pollen dan menaikkan Flame Heat, dan Precise Bee menghabiskan Flame Heat itu untuk mengubah pollen menjadi Honey. Jadi kamu harus terus dekat dengan api.", "From flames and critical hits. Flames collect pollen and raise your Flame Heat, and Precise Bee spends that heat to turn pollen into Honey. So you need to stay close to the flames.", {
      pajang: ["Spicy Bee", "Precise Bee", "Vector Bee", "Fire Bee", "Demon Bee"],
      butir: [
        ["Flame Heat mulai dari x1,2 Red Pollen dan +5% Bee Attack, sampai x2 dan +25%.", "Flame Heat starts at x1.2 Red Pollen and +5% Bee Attack and goes up to x2 and +25%."],
        ["Tiap api mengumpulkan dari 9 bunga per detik selama 4 detik.", "Each flame collects from 9 flowers every second for 4 seconds."],
        ["Api menambah 2% per bee merah dan 4% per bee merah Gifted, kalau kamu yang membuatnya.", "Flames you make yourself gain 2% per red bee and 4% per Gifted red bee."],
      ],
    }),
    b("Susunan hive merah", "What goes into a red hive", "Sekitar 9 sampai 11 dari masing-masing tiga Mythic ini: Spicy, Precise, dan Vector. Sepuluh pemain menyebut kisaran itu, dan hive di gambar juga cocok.", "About 9 to 11 of each of these three Mythics: Spicy, Precise and Vector. Ten players name that range, and the hive in the picture fits it too.", {
      butir: [
        ["Sisanya: Event Bee, beberapa bee Haste, dan bee untuk combo-mu.", "The rest: Event Bees, a few Haste bees and the bees for your combos."],
        ["Sampai 3 Tadpole Bee, tapi cuma yang Gifted. Mereka ada untuk Baby Love: x2 pollen selama 30 detik.", "Up to 3 Tadpole Bees, but only Gifted ones. They're there for Baby Love: x2 pollen for 30 seconds."],
        ["Belum punya Tadpole Gifted? Pakai beberapa Baby Bee.", "No Gifted Tadpoles yet? Use a few Baby Bees."],
      ],
      foto: [g("merah-19", "Hive merah level 19: wajah api = Spicy, segitiga hitam = Vector, merah putih = Precise", "A level 19 red hive: flame face = Spicy, black triangle = Vector, red and white = Precise", 340)],
    }),
    b("Spicy Bee: pabrik api", "Spicy Bee: the flame factory", "Inferno membuat lingkaran berisi 6 api dan memanggil 2 Fire Bee sementara. Makin tinggi Flame Heat-mu, makin cepat Spicy Bee bekerja, sampai dua kali lipat.", "Inferno makes a ring of 6 flames and summons 2 temporary Fire Bees. The higher your Flame Heat, the faster Spicy Bee works, up to twice as fast.", {
      pajang: ["Spicy Bee", "Strawberry", "Pepper Patch"],
      butir: [
        ["Satu yang Gifted memberi +25% Flame Duration untuk seluruh hive.", "One Gifted Spicy Bee gives the whole hive +25% Flame Duration."],
        ["Flame Fuel, hanya dari yang Gifted: api bertahan 50% lebih lama dan langsung mengubah pollen.", "Flame Fuel, from Gifted ones only: flames last 50% longer and convert pollen on the spot."],
        ["Treat favorit: Strawberry. Suka Pepper Patch, tidak suka Stump Field.", "Favourite treat: Strawberry. Likes the Pepper Patch, dislikes the Stump Field."],
      ],
    }),
    b("Precise Bee: injak targetnya", "Precise Bee: step on the targets", "Ini bee yang menuntut permainan aktif. Target Practice menaruh 3 target di field, dan hasilnya bergantung pada apa yang kamu lakukan.", "This bee wants you to play actively. Target Practice puts 3 targets on the field, and what you do with them decides the result.", {
      pajang: ["Precise Bee", "Sunflower Seed"],
      butir: [
        ["Injak semuanya: +2% Super-Crit Chance selama 60 detik, sampai 10 stack.", "Step on all of them: +2% Super-Crit Chance for 60 seconds, up to 10 stacks."],
        ["Berdiri di target saat ditembak: Flame Heat-mu dihabiskan, pollen di tas berubah, dan separuhnya jatuh sebagai token Honey.", "Stand on a target as it's shot: your Flame Heat is spent, the pollen in your bag converts, and half of it drops as Honey tokens."],
        ["Kalau Gifted, mengaktifkan cuma target terjauh memberi Precise Mark: +7% Critical Chance dan Super-Crit Chance, sampai 3 stack.", "If it's Gifted, activating only the farthest target gives a Precise Mark: +7% Critical Chance and Super-Crit Chance, up to 3 stacks."],
        ["Gifted memberi +3% Super-Crit Chance untuk seluruh hive. Treat favorit: Sunflower Seed.", "Gifted gives the whole hive +3% Super-Crit Chance. Favourite treat: Sunflower Seed."],
      ],
    }),
    b("Vector Bee: segitiga di atas mark", "Vector Bee: triangles over marks", "Pollen Mark+ memberi +50% pollen selama kamu berdiri di dalamnya, sampai 3 stack. Triangulate membuat segitiga antara kamu, bee-nya, dan token itu, lalu mengambil token kemampuan dan pollen dari semua bunga di dalamnya.", "Pollen Mark+ gives +50% pollen while you stand in it, up to 3 stacks. Triangulate draws a triangle between you, the bee and the token, then collects the ability tokens and pollen from every flower inside.", {
      pajang: ["Vector Bee", "Sunflower Seed"],
      butir: [
        ["Tiap mark di dalam segitiga menambah 50% pollen.", "Each mark inside the triangle adds 50% pollen."],
        ["Precise Mark di dalam segitiga membuat hasilnya selalu critical.", "A Precise Mark inside the triangle makes it a critical hit every time."],
        ["Gifted memberi +15% Mark Duration untuk seluruh hive.", "Gifted gives the whole hive +15% Mark Duration."],
        ["Suka Spider Field dan Coconut Field, tidak suka Pineapple Patch.", "Likes the Spider Field and Coconut Field, dislikes the Pineapple Patch."],
      ],
    }),
    b("Jadikan Gifted sebelum boost", "Gift your bees before you boost", "Enam pemain bilang hal yang sama: hive merah tanpa bee Gifted hampir tidak menghasilkan. Jadi hitung biaya ini sebelum pindah, bukan sesudahnya.", "Six players say the same: a red hive without Gifted bees barely earns anything. So count that cost before you switch, not after.", {
      butir: [
        ["Urutannya diperdebatkan. Satu usulan: Precise, Spicy, lalu Vector.", "The order is disputed. One suggestion: Precise, Spicy, then Vector."],
        ["Usulan lain: rata dulu sampai 5 Spicy Gifted, lalu Precise dan Vector.", "Another: keep them equal until 5 Spicy Bees are Gifted, then Precise and Vector."],
        ["Strawberry untuk Spicy, Sunflower Seed untuk Precise dan Vector. Kumpulkan dari sekarang.", "Strawberries for Spicy, Sunflower Seeds for Precise and Vector. Start collecting them now."],
      ],
    }),
    b("Dark Scythe: alat yang menentukan", "Dark Scythe: the tool that decides it", "Dia mengubah api menjadi api gelap, yang menambah Super-Crit Power sampai x6 dan Instant Red Ability Conversion sampai 109%. Karena itu hampir tidak ada yang menyarankan merah tanpanya.", "It turns flames into dark flames, which raise your Super-Crit Power up to x6 and your Instant Red Ability Conversion up to 109%. That's why hardly anyone suggests red without it.", {
      pajang: ["Dark Scythe", "Red Extract", "Super Smoothie", "Invigorating Vial"],
      butir: [
        ["Syarat: 250 quest Riley Bee yang Gifted. Mulai sejak kamu masih biru, karena ini butuh waktu paling lama.", "Requirement: 250 quests from Gifted Riley Bee. Start while you're still blue, since this takes the longest."],
        ["Harga: 2,5 triliun Honey, 1.500 Red Extract, 150 Stinger, 100 Hard Wax, 50 Caustic Wax, 50 Super Smoothie, 3 Invigorating Vial.", "Price: 2.5 trillion Honey, 1,500 Red Extracts, 150 Stingers, 100 Hard Wax, 50 Caustic Wax, 50 Super Smoothies, 3 Invigorating Vials."],
        ["Dijual di Red HQ. Api gelap juga membuat Scorching Star tumbuh 33% lebih cepat.", "Sold at the Red HQ. Dark flames also make Scorching Star grow 33% faster."],
      ],
    }),
    b("Mask: Fire Mask, lalu Demon Mask", "Masks: Fire Mask, then Demon Mask", "Sama seperti di biru, yang kecil tetap perlu: Demon Mask baru mendapat Ignite kalau kamu memiliki Fire Mask.", "As with blue, you still need the small one: the Demon Mask only gets Ignite if you own the Fire Mask.", {
      pajang: ["Fire Mask", "Demon Mask"],
      butir: [
        ["Fire Mask, Red HQ: 100.000.000 Honey, 500 Strawberry, 50 Red Extract, 25 Enzymes, 15 Glue.", "Fire Mask, Red HQ: 100,000,000 Honey, 500 Strawberries, 50 Red Extracts, 25 Enzymes, 15 Glue."],
        ["Demon Mask: 5.000.000.000 Honey, 500 Stinger, 250 Red Extract, 150 Enzymes, 100 Glue, 1 Invigorating Vial.", "Demon Mask: 5,000,000,000 Honey, 500 Stingers, 250 Red Extracts, 150 Enzymes, 100 Glue, 1 Invigorating Vial."],
        ["Demon Mask memberi x1,5 Red Pollen, +25% Bee Attack, dan +50% Instant Flame Conversion.", "The Demon Mask gives x1.5 Red Pollen, +25% Bee Attack and +50% Instant Flame Conversion."],
        ["Letaknya di ujung Lava Obby, di belakang Honey Dispenser.", "It's at the far end of the Lava Obby, behind the Honey Dispenser."],
      ],
    }),
    b("Alat lain yang khusus merah", "Other gear made for red", "Semuanya jauh lebih murah daripada Dark Scythe, dan +Red Pollen-nya juga membantu quest Riley Bee saat hive-mu belum merah.", "All of these are far cheaper than the Dark Scythe, and the extra Red Pollen helps with Riley Bee's quests before your hive is red.", {
      butir: [
        ["Scythe, 3.500.000 Honey: x2 dari bunga merah, dan satu api tiap 20 ayunan.", "Scythe, 3,500,000 Honey: x2 from red flowers and a flame every 20 swings."],
        ["Red Port-O-Hive, 12.500.000 Honey, 2 Red Extract, 2 Soft Wax: +10% Red Pollen dan kapasitas 400.000.", "Red Port-O-Hive, 12,500,000 Honey, 2 Red Extracts, 2 Soft Wax: +10% Red Pollen and 400,000 capacity."],
        ["Riley Guard, 30.000.000 Honey, 10 Red Extract, 100 Strawberry, 5 Glue, 25 Stinger: +35% Red Pollen dan +8% Critical Chance.", "Riley Guard, 30,000,000 Honey, 10 Red Extracts, 100 Strawberries, 5 Glue, 25 Stingers: +35% Red Pollen and +8% Critical Chance."],
        ["Crimson Guard, 200.000.000 Honey, 100 Red Extract, 100 Stinger, 50 Oil, 25 Glitter: +50% Red Pollen dan +10% Critical Chance. Dijual di ruang belakang Badge Bearer's Guild.", "Crimson Guard, 200,000,000 Honey, 100 Red Extracts, 100 Stingers, 50 Oil, 25 Glitter: +50% Red Pollen and +10% Critical Chance. Sold in the back room of the Badge Bearer's Guild."],
      ],
    }),
    b("Star Amulet untuk hive merah", "The Star Amulet for a red hive", "Scorching Star adalah passive yang kamu butuhkan, dan Star Saw pasangannya yang paling disukai. Kebalikan dari biru, di sini Instant Conversion bagus.", "Scorching Star is the passive you need, and Star Saw is its favourite partner. Unlike in a blue hive, Instant Conversion is a good line here.", {
      butir: [
        ["Scorching Star: x2 Red Pollen dan Convert Rate selama 45 detik, sampai x5 kalau kamu tetap dekat dengan api.", "Scorching Star: x2 Red Pollen and Convert Rate for 45 seconds, up to x5 if you stay near flames."],
        ["Saat berakhir, semua pollen di tasmu menjadi Honey.", "When it ends, all the pollen in your bag turns into Honey."],
        ["Baris yang dicari: Red Pollen, Pollen, Instant Conversion, dan Critical Chance.", "Lines to look for: Red Pollen, Pollen, Instant Conversion and Critical Chance."],
        ["Dua passive sekaligus: peluang 1 banding 50 untuk 10 miliar Honey, atau pasti untuk 500 miliar. Passive mana yang keluar tetap acak.", "Two passives at once: a 1 in 50 chance for 10 billion Honey, or guaranteed for 500 billion. Which passives you get is still random."],
        ["Star Saw memakan Stinger selama boost. Satu pemain menghitung 300 Stinger untuk sekitar dua boost.", "Star Saw uses up Stingers during a boost. One player counts 300 Stingers for about two boosts."],
      ],
    }),
    b("Event Bee dan Hive Combo di merah", "Event Bees and Hive Combos in red", "Combo merah banyak yang meminta Gifted. Walk On The Wild Side termasuk yang paling populer, tapi dia memotong durasi Haste, jadi siapkan 5 atau 6 sumber Haste.", "Many red combos want Gifted bees. Walk On The Wild Side is one of the most popular, but it cuts your Haste duration, so bring 5 or 6 sources of Haste.", {
      kelas: "hive-combos",
      butir: [
        ["Vicious Bee kembali dipakai, karena sejak 25 Desember dia menambah Stinger yang kamu dapat.", "Vicious Bee is back in use, because since 25 December it adds to the Stingers you get."],
        ["Windy Bee tidak cocok: tornadonya menghabiskan Haste. Satu pemain tetap memakainya untuk Robo Bear Challenge.", "Windy Bee doesn't fit: its tornado eats your Haste. One player still uses it for the Robo Bear Challenge."],
        ["Photon dan Crimson Bee: kebanyakan saran adalah melepasnya.", "Photon and Crimson Bee: most advice is to drop them."],
      ],
      foto: [g("merah-combo", "Hive merah level 19 dan 20 dengan lima Hive Combo", "A red hive at levels 19 and 20 with five Hive Combos", 340)],
    }),
    b("Digital Bee: peningkatan besar untuk merah", "Digital Bee: the big upgrade for red", "Dia menyalin token kemampuan, dan tiap Drive membuatnya lebih kuat untuk selamanya, sampai 500 dari tiap jenis. Drive hanya bisa dipakai selama Robo Bear Challenge, dan Digital Bee harus aktif saat itu. Jadi simpan Drive-mu sampai kamu punya bee ini.", "It duplicates ability tokens, and every Drive makes it stronger for good, up to 500 of each type. Drives only work during the Robo Bear Challenge, and Digital Bee has to be active at that moment. So save your Drives until you own it.", {
      kelas: "event-bees",
      pajang: ["Digital Bee", "White Drive", "Red Drive", "Glitched Drive", "Blue Drive"],
      butir: [
        ["White Drive: +0,25 Gather Amount. Red Drive: +0,03 Attack.", "White Drive: +0.25 Gather Amount. Red Drive: +0.03 Attack."],
        ["Blue Drive: +2 Convert Amount. Glitched Drive: +0,05% Ability Rate.", "Blue Drive: +2 Convert Amount. Glitched Drive: +0.05% Ability Rate."],
        ["Kebanyakan pemain menyebut White dulu, lalu Red. Satu pemain memilih Red dulu, karena menaikkan Corruption di field merah.", "Most players say White first, then Red. One player prefers Red first, because it raises Corruption in red fields."],
      ],
      foto: [g("digital-kartu", "Digital Bee level 20 dengan jumlah Drive-nya di kanan", "A level 20 Digital Bee with its Drives on the right")],
    }),
    b("Field dan Nectar untuk hive merah", "Fields and Nectar for a red hive", "Pilihannya Rose Field atau Pepper Patch. Di keduanya 85% bunganya merah. Lihat Beequip dan amulet-mu: bonus field di sana biasanya menentukan.", "The choice is the Rose Field or the Pepper Patch. In both, 85% of the flowers are red. Check your Beequips and amulets: their field bonuses usually decide it.", {
      kelas: "planters-nectar",
      pajang: ["Rose Field", "Pepper Patch", "Invigorating Vial"],
      butir: [
        ["Rose Field: 620 bunga, dan disukai Precise Bee. Anomaly di sana memberi Stinger.", "Rose Field: 620 flowers, and Precise Bee likes it. Its Anomaly gives Stingers."],
        ["Pepper Patch: 567 bunga, semuanya bunga tiga lapis, dan disukai Spicy Bee. Butuh 35 bee.", "Pepper Patch: 567 flowers, all of them triple, and Spicy Bee likes it. Needs 35 bees."],
        ["Nectar: Invigorating dan Refreshing dulu, lalu Motivating untuk Ability Rate.", "Nectar: Invigorating and Refreshing first, then Motivating for Ability Rate."],
      ],
    }),
    b("Kenapa boost merah pertamamu lemah", "Why your first red boost is weak", "Itu normal. Pemain lain di Discord resminya mengalami hal yang sama, dan penyebabnya hampir selalu ada di daftar ini.", "That's normal. Others on the official Discord went through the same, and the cause is nearly always on this list.", {
      butir: [
        ["Bee Mythic-mu belum Gifted.", "Your Mythic bees aren't Gifted yet."],
        ["Nectar kosong atau hampir habis.", "Your Nectar is empty or nearly gone."],
        ["Digital Bee belum punya banyak Drive, atau belum ada sama sekali.", "Your Digital Bee has few Drives, or you don't own one."],
        ["Kamu berdiri jauh dari api, jadi Flame Heat dan Scorching Star tidak tumbuh.", "You stand away from the flames, so Flame Heat and Scorching Star don't grow."],
        ["Stinger-mu habis di tengah boost.", "You run out of Stingers halfway through."],
      ],
    }),
    b("Mutation untuk hive merah", "Mutations for a red hive", "Tiga pemain memberi jawaban yang mirip. Pakai Atomic Treat hanya untuk bee yang pasti kamu simpan.", "Three players give similar answers. Only use an Atomic Treat on a bee you're sure to keep.", {
      pajang: ["Atomic Treat", "Bitterberry"],
      butir: [
        ["Precise Bee: Attack. Vector Bee: Gather Amount atau Convert Amount.", "Precise Bee: Attack. Vector Bee: Gather Amount or Convert Amount."],
        ["Bee lainnya: Ability Rate.", "All the others: Ability Rate."],
        ["Bitterberry memberi Mutation dengan peluang 1 banding 1.000, atau 1 banding 100 kalau bee-nya radioaktif.", "A Bitterberry has a 1 in 1,000 chance of a Mutation, or 1 in 100 if the bee is radioactive."],
      ],
    }),
    b("Hive putih: layak atau tidak?", "White hive: worth it or not?", "Warna ini disebut paling mahal dan paling sulit, tapi juga paling seru, oleh delapan pemain. Anggap ini proyek sesudah biru atau merah.", "Eight players call it the most expensive and hardest colour, but also the most fun. Treat it as a project for after blue or red.", {
      pajang: ["Gummyballer", "Digital Bee", "Gummy Bee", "Fuzzy Bee"],
      butir: [
        ["Critical hit tidak menaikkan goo. Itu sudah begitu sejak Mei 2018, kata Onett pada 30 Desember, dan tidak akan diubah. Jadi hive putih tidak menjadi lebih lemah.", "Critical hits don't raise goo. It has been that way since May 2018, Onett said on 30 December, and it won't change. So white hives haven't become weaker."],
        ["Yang dibutuhkan menurut lima pemain: Gummyballer, Digital Bee yang kuat, dan Coconut Belt.", "What you need, according to five players: a Gummyballer, a strong Digital Bee and a Coconut Belt."],
        ["Gummyballer: 10 triliun Honey, 1.500 Glue, 2.000 Gumdrops, 50 Caustic Wax, 50 Super Smoothie, 5 Turpentine, 3 Satisfying Vial.", "Gummyballer: 10 trillion Honey, 1,500 Glue, 2,000 Gumdrops, 50 Caustic Wax, 50 Super Smoothies, 5 Turpentine, 3 Satisfying Vials."],
        ["Field: Coconut Field untuk kebanyakan pemain, Spider Field untuk hive akhir yang bisa menumbuhkan bunganya sendiri.", "Field: the Coconut Field for most players, the Spider Field for endgame hives that can pollinate it themselves."],
      ],
    }),
    b("Masih campuran? Ini yang dikerjakan dulu", "Still mixed? Do this first", "Merah dan putih masih jauh, dan tidak apa-apa. Dengan hive campuran kamu bisa mengerjakan hampir semua quest, dan persiapan di bawah ini berguna untuk warna apa pun.", "Red and white are still a long way off, and that's fine. A mixed hive can do nearly every quest, and the steps below help whatever colour you choose.", {
      kelas: "beginner",
      butir: [
        ["Kumpulkan 40 jenis Gifted untuk Supreme Star Amulet.", "Collect 40 Gifted types for the Supreme Star Amulet."],
        ["Kerjakan quest Riley Bee dan Bucko Bee secara rutin. Tiap 250 quest membuka alat akhirnya.", "Keep doing the quests of Riley Bee and Bucko Bee. 250 quests from each unlock the endgame tools."],
        ["Simpan Super Smoothie, Extract, Stinger, dan wax.", "Save your Super Smoothies, Extracts, Stingers and wax."],
        ["Naikkan Vicious Bee di atas level hive-mu kalau kamu kesulitan dengan boss, seperti pada gambar.", "Level Vicious Bee above the rest of your hive if bosses give you trouble, as in the picture."],
      ],
      foto: [g("campuran-11", "Hive campuran level 11 dengan Vicious Bee di level 14", "A mixed level 11 hive with its Vicious Bee at level 14", 340)],
    }),
  ],
};
