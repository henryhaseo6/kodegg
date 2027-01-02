// Bee Swarm Simulator: halaman Beesmas 2026 (/panduan/beesmas/). Syarat quest, hadiah, harga katalog, dan cooldown dari wiki game-nya (halaman tiap NPC tab 2026,
// Gift Boxes/2026, Bee Bear's Catalog/2026, Present/2026, Snowbear; dibaca 1 Jan 2027). Jadwal aura dan peluncuran dari #game-news di Discord resminya.
// Syarat Polar Bear, Honey Bee, dan Gummy Bear belum ada di wiki per 1 Jan 2027: dibaca dari tampilan quest di dalam game (quest-*.webp). Stick Bug dan Bee Bear belum lengkap di mana pun.
// Tanggal akhir event: hitung mundur di dalam game (screenshot 1 Jan 2027 17.38 UTC), bisa diperpanjang Onett.
// Tak ada yang diuji di dalam game.
import { b, g, n } from "./bee-swarm-alat.mjs";

export const beesmas = {
  judul: n("Beesmas 2026 di Bee Swarm Simulator", "Beesmas 2026 in Bee Swarm Simulator"),
  ket: n(
    "Beesmas dimulai 25 Desember 2026. Halaman ini berisi urutan quest, letak Gift Box, belanja katalog, dan mesin yang layak dipakai tiap hari. Syarat dan angkanya dari wiki game-nya, per 1 Januari 2027.",
    "Beesmas started on 25 December 2026. This page covers the quest order, Gift Box locations, what to buy from the catalog and which machines to use every day. Requirements and numbers come from the game's wiki, as of 1 January 2027.",
  ),
  baris: [
    b("Mulai dari sini", "Start here", "Beesmas berputar di satu hal: bantu bear menyelesaikan dekorasinya. Setiap quest membuka sebuah mesin, dan jumlah quest yang selesai membuka Gift Box di seluruh peta.", "Beesmas comes down to one thing: helping the bears finish their decorations. Each quest unlocks a machine, and the number of quests you finish opens Gift Boxes around the map.", {
      langkah: [
        ["Selesaikan quest Black Bear, Mother Bear, lalu Brown Bear. Ketiganya ada di area awal.", "Finish the quests of Black Bear, Mother Bear and then Brown Bear. All three are in the starting area."],
        ["Buka Flamingo Gift Box di antara Black Bear dan Sunflower Field. Kotak pertama ini butuh 3 quest selesai.", "Open the Flamingo Gift Box between Black Bear and the Sunflower Field. This first box needs 3 finished quests."],
        ["Ambil Gingerbread Bear di Gingerbread House setiap kali kamu lewat.", "Collect Gingerbread Bears from the Gingerbread House whenever you pass by."],
        ["Ambil semua quest yang sudah bisa kamu ambil, lalu kerjakan yang fieldnya sama sekaligus.", "Accept every quest you can, then work on the ones that share a field together."],
        ["Simpan Snowflake. Hampir semua barang bagus di katalog memakainya, dan Snowflake hilang sesudah event.", "Save your Snowflakes. Almost everything good in the catalog costs them, and they are gone after the event."],
      ],
      foto: [g("gift-box", "Flamingo Gift Box bergaris di area awal", "The striped Flamingo Gift Box in the starting area")],
    }),
    b("Honeyday x2 sampai 4 Januari", "x2 Honeyday until 4 January", "Honeyday x2 sudah aktif sejak 2 Januari: Pollen dan Convert Rate x2 untuk semua orang di waktu yang sama. Onett menulis event ini berlangsung sampai Minggu tengah malam waktu CST, yang jatuh pada 4 Januari.", "x2 Honeyday has been live since 2 January: x2 Pollen and Convert Rate for everyone at the same time. Onett wrote that it lasts until midnight on Sunday, CST, which falls on 4 January.", {
      butir: [
        ["Kerjakan sekarang quest yang meminta pollen dalam jumlah besar, misalnya milik Bucko Bee, Riley Bee, dan Dapper Bear.", "Work now on the quests that want a lot of pollen, such as Bucko Bee's, Riley Bee's and Dapper Bear's."],
        ["Aura-nya tidak bergantung pada kapan kamu klaim hive, jadi tidak bisa disimpan untuk nanti.", "The aura doesn't depend on when you claim your hive, so you can't save it for later."],
      ],
    }),
    b("Quest yang mudah", "The easy quests", "Kerjakan tiga ini di hari pertama. Syaratnya ringan, bahkan untuk hive kecil.", "Do these three on your first day. The requirements are light, even for a small hive.", {
      pajang: ["Black Bear", "Mother Bear", "Brown Bear"],
      butir: [
        ["Black Bear (Honey Wreath): buat 5.000 Honey, 2.500 White Pollen, tangkap 25 Bloom Petal, 25 Honey Token, 10 token dari Leaves, dan 10 Snowflake.", "Black Bear (Honey Wreath): make 5,000 Honey, 2,500 White Pollen, catch 25 Bloom Petals, 25 Honey Tokens, 10 tokens from Leaves and 10 Snowflakes."],
        ["Mother Bear (Gingerbread House): 10.000 Pollen dari Sunflower Field, 100 Treat, 100 Strawberry, 100 Blueberry, 100 Gumdrops, dan 10 Moon Charm.", "Mother Bear (Gingerbread House): 10,000 Pollen from the Sunflower Field, 100 Treats, 100 Strawberries, 100 Blueberries, 100 Gumdrops and 10 Moon Charms."],
        ["Brown Bear (Stockings): 1.000.000 Pollen dari Clover Field, 500 Ability Token, 250 token dari Sprout, 25 Bitterberry, 5 Field Dice, dan 5 Micro-Converter. Hadiahnya termasuk Star Jelly dan Slot-Swapper.", "Brown Bear (Stockings): 1,000,000 Pollen from the Clover Field, 500 Ability Tokens, 250 tokens from Sprouts, 25 Bitterberries, 5 Field Dice and 5 Micro-Converters. The rewards include a Star Jelly and a Slot-Swapper."],
      ],
    }),
    b("Quest menengah", "The medium quests", "Tiga quest ini butuh beberapa fitur yang mungkin belum pernah kamu sentuh: Mutation, Nectar, dan Hive Combo.", "These three need features you may not have touched yet: Mutations, Nectar and Hive Combos.", {
      pajang: ["Panda Bear", "Science Bear", "Dapper Bear"],
      butir: [
        ["Panda Bear (Snowbear): kalahkan 5 Spider dan 5 Vicious Bee, kumpulkan 5 Gingerbread Bear dan 100 token Snowflake, raih 1 Battle Badge, dan serahkan 6 Blueberry.", "Panda Bear (Snowbear): defeat 5 Spiders and 5 Vicious Bees, collect 5 Gingerbread Bears and 100 Snowflake tokens, earn 1 Battle Badge and hand over 6 Blueberries."],
        ["Science Bear (Beesmas Lights): 400.000 Pollen dengan Pulsar dan 150.000 dengan Electro-Magnet, naikkan Sunflower Beams 10 kali, beri Mutation 5 kali, temukan satu Hive Combo, kejar 77 Firefly, dan serahkan satu jenis sticker.", "Science Bear (Beesmas Lights): 400,000 Pollen with the Pulsar and 150,000 with the Electro-Magnet, level up Sunflower Beams 10 times, give 5 Mutations, discover one Hive Combo, chase 77 Fireflies and hand over one kind of sticker."],
        ["Dapper Bear (Samovar): 25.000.000 Blue Pollen, 8 jam Refreshing Nectar, 8 jam Comforting Nectar, 500 token dari Planter, 50 Green Bloom Petal, Hive Combo Leafy Landmines, dan sticker.", "Dapper Bear (Samovar): 25,000,000 Blue Pollen, 8 hours of Refreshing Nectar, 8 hours of Comforting Nectar, 500 tokens from Planters, 50 Green Bloom Petals, the Leafy Landmines Hive Combo and stickers."],
        ["Mulai Nectar untuk Dapper Bear sejak awal. Planter bekerja sendiri sementara kamu mengerjakan quest lain.", "Start on Dapper Bear's Nectar early. Planters work by themselves while you do other quests."],
      ],
      foto: [g("quest-science", "Quest Science Bear: Beesmas Lights", "Science Bear's quest: Beesmas Lights")],
    }),
    b("Quest Polar Bear: Beesmas Feast", "Polar Bear's quest: Beesmas Feast", "Wiki belum mencatat syaratnya, jadi daftar ini dibaca langsung dari layar quest. Yang lama adalah Puffshroom, bukan pollennya.", "The wiki doesn't list these yet, so they are read straight from the in-game quest. The slow part is the Puffshrooms, not the pollen.", {
      butir: [
        ["10.000.000 Pollen dari Pumpkin Patch dan 2 jam Satisfying Nectar. Tanam Planter di Pumpkin Patch untuk mencicil keduanya.", "10,000,000 Pollen from the Pumpkin Patch and 2 hours of Satisfying Nectar. Put a Planter in the Pumpkin Patch to work on both."],
        ["Pecahkan 10 Puffshroom di Pumpkin Patch, 10 di Strawberry Field, dan 1 Rare Puffshroom di mana saja.", "Pop 10 Puffshrooms in the Pumpkin Patch, 10 in the Strawberry Field and 1 Rare Puffshroom anywhere."],
        ["Kumpulkan 500 Sunflower Seed dan 10 Gingerbread Bear.", "Collect 500 Sunflower Seeds and 10 Gingerbread Bears."],
      ],
      foto: [g("quest-polar", "Quest Polar Bear: Beesmas Feast", "Polar Bear's quest: Beesmas Feast")],
    }),
    b("Quest Bucko Bee dan Riley Bee", "Bucko Bee's and Riley Bee's quests", "Keduanya baru bisa diajak bicara kalau kamu sudah memberi Translator. Syaratnya dibangun di sekitar Anomaly yang baru.", "You can only talk to these two after giving them a Translator. Their requirements are built around the new Anomalies.", {
      pajang: ["Bucko Bee", "Riley Bee"],
      kelas: "anomalies",
      butir: [
        ["Bucko Bee (Snow Machine): 500.000.000 Pollen dari Bamboo Field, 1.000 Snowflake, 500 Blue dan 100 Cyan Bloom Petal, tumbuhkan 50 Bamboo Shoots, 10 Blue Extract dari Bamboo Shoots, serta combo Explosively Cool dan Blue Team Go!", "Bucko Bee (Snow Machine): 500,000,000 Pollen from the Bamboo Field, 1,000 Snowflakes, 500 Blue and 100 Cyan Bloom Petals, grow 50 Bamboo Shoots, 10 Blue Extracts from Bamboo Shoots, and the combos Explosively Cool and Blue Team Go!"],
        ["Riley Bee (Honeyday Candles): 500.000.000 Pollen dari Rose Field, 100 Soft Wax, 1 jam Flame Heat, 10 Fire Ant, 500 Bramble, 10 Red Extract dari Rosebud, serta combo Mischief Maker dan Red Team Go!", "Riley Bee (Honeyday Candles): 500,000,000 Pollen from the Rose Field, 100 Soft Wax, 1 hour of Flame Heat, 10 Fire Ants, 500 Brambles, 10 Red Extracts from the Rosebud, and the combos Mischief Maker and Red Team Go!"],
        ["Kerjakan pollen dan Anomaly-nya bersamaan. Bamboo Shoots bahkan memberi boost Bamboo Field kepada semua yang ikut.", "Do the pollen and the Anomalies together. Bamboo Shoots even give everyone who helps a Bamboo Field boost."],
      ],
      foto: [g("quest-riley", "Quest Riley Bee: Honeyday Candles", "Riley Bee's quest: Honeyday Candles")],
    }),
    b("Quest untuk hive besar", "Quests for big hives", "Jangan mengejar tiga ini kalau hive-mu masih kecil. Sisa Gift Box bisa kamu kejar pelan-pelan selama event.", "Don't chase these three with a small hive. You can work toward the last Gift Boxes slowly while the event lasts.", {
      butir: [
        ["Onett (Lid Art): 100.000.000 Pollen dari Mountain Top Field, 250 stack Inspire, tangkap 250 Lob, aktifkan 25 Anomaly, pakai satu Hive Combo di Retro Swarm Challenge lalu selesaikan Round 10 atau lebih, raih Hive Combo Hotshot, dan serahkan satu sticker bintang.", "Onett (Lid Art): 100,000,000 Pollen from the Mountain Top Field, 250 stacks of Inspire, catch 250 Lobs, activate 25 Anomalies, use one Hive Combo in the Retro Swarm Challenge and finish Round 10 or higher, earn Hive Combo Hotshot and hand over one star sticker."],
        ["Spirit Bear (Galentine's Shrine): 4.000.000.000 White Pollen, 40.000.000 Goo dari Rose Field, 4.000 White Bloom Petal, 1.100 token dari Wild Windy Bee, 400 pantulan Lob, 400 Jelly Bean dibagikan, 80 pasang Memory Match, Rosebud level 10, 1 Star Jelly ke Wind Shrine, dan satu sticker. Selesaikan dulu quest Spirit's Starter.", "Spirit Bear (Galentine's Shrine): 4,000,000,000 White Pollen, 40,000,000 Goo from the Rose Field, 4,000 White Bloom Petals, 1,100 tokens from Wild Windy Bees, 400 Lob bounces, 400 shared Jelly Beans, 80 Memory Match pairs, a level 10 Rosebud, 1 Star Jelly for the Wind Shrine and one sticker. Finish Spirit's Starter first."],
        ["Robo Bear (Party Cake): 134.217.728 Goo, 512 Cog, 64 round dengan nomor 5 ke atas, 32 Hive Combo di Robo Bear Challenge, 8 Golden Cogmower, 8 quest di dalam challenge (4 Make Honey, 2 Pollen Mountain Top Field, 2 Convert Pollen), upgrade Autocomplete dan DDoS, serta satu sticker.", "Robo Bear (Party Cake): 134,217,728 Goo, 512 Cogs, 64 rounds numbered 5 or higher, 32 Hive Combos in the Robo Bear Challenge, 8 Golden Cogmowers, 8 quests inside the challenge (4 Make Honey, 2 Mountain Top Field Pollen, 2 Convert Pollen), the Autocomplete and DDoS upgrades, and one sticker."],
        ["Untuk Onett, rune yang muncul sendiri tiap jam tidak dihitung. Pakai Rune Shard atau rune permanen dari badge Hive Combo.", "For Onett, the runes that appear by themselves every hour don't count. Use Rune Shards or the permanent runes from the Hive Combo badges."],
      ],
      foto: [g("quest-spirit", "Quest Spirit Bear: Galentine's Shrine", "Spirit Bear's quest: Galentine's Shrine"), g("quest-robo", "Quest Robo Bear: Party Cake", "Robo Bear's quest: Party Cake")],
    }),
    b("Quest Honey Bee dan Gummy Bear", "Honey Bee's and Gummy Bear's quests", "Dua quest terpanjang di event ini. Daftarnya dari layar quest di dalam game, karena wiki belum mencatatnya.", "The two longest quests of the event. These lists come from the in-game quest, since the wiki doesn't have them yet.", {
      pajang: ["Honey Bee", "Gummy Bear"],
      butir: [
        ["Honey Bee: 999.999.999 Honey, 99.999 Honey Conversion Link, 99.999 Honey Token, 999 Honey Token di Hub Field, 999 Yellow Bloom Petal, 999 lob Honey Gift, combo The Handsome, dan 1 Honey Bee Bear Sticker.", "Honey Bee: 999,999,999 Honey, 99,999 Honey Conversion Links, 99,999 Honey Tokens, 999 Honey Tokens in the Hub Field, 999 Yellow Bloom Petals, 999 Honey Gift lobs, the combo The Handsome and 1 Honey Bee Bear Sticker."],
        ["Yang paling lama di sana: 9.999 token dari Honeystorm. Tiga pemain menyarankan mulai sejak hari pertama, karena Honeystorm punya cooldown.", "The slowest part there: 9,999 tokens from Honeystorms. Three players say to start on day one, because Honeystorms have a cooldown."],
        ["Gummy Bear, goo dan bom: 1.000.000.000.000 Goo dari bunga putih, 2.500 Gumdrops, 1.000 ability Gummy Bee, 500 lob dari Bubblegum Grenade, dan 5.000 lob bom.", "Gummy Bear, goo and bombs: 1,000,000,000,000 Goo from white flowers, 2,500 Gumdrops, 1,000 Gummy Bee abilities, 500 lobs from Bubblegum Grenades and 5,000 bomb lobs."],
        ["Gummy Bear, sisanya: naikkan Sunflower Beams 250 kali dan capai level 13, 2.500.000 damage dengan Rocket Launcher, 10 quest Collect Goo di Robo Bear Challenge, tiap cannon 25 kali, dan combo Goo Unit.", "Gummy Bear, the rest: level up Sunflower Beams 250 times and reach level 13, 2,500,000 damage with the Rocket Launcher, 10 Collect Goo quests in the Robo Bear Challenge, each cannon 25 times and the combo Goo Unit."],
        ["Kamu harus bisa masuk ke Gummy Lair dulu untuk mengambil quest Gummy Bear.", "You need access to the Gummy Lair before you can pick up Gummy Bear's quest."],
      ],
      foto: [g("quest-honey", "Quest Honey Bee: Honey Wreath?", "Honey Bee's quest: Honey Wreath?"), g("quest-gummy", "Quest Gummy Bear: Goo Years Beacon", "Gummy Bear's quest: Goo Years Beacon")],
    }),
    b("Sticker yang diminta quest", "The stickers that quests ask for", "Banyak quest dekorasi meminta satu sticker, dan ini syarat yang paling banyak dikeluhkan. Sticker-nya berbeda tiap pemain, jadi jangan meniru daftar orang lain.", "Many decoration quests want a sticker, and it's the requirement players complain about most. The sticker differs from player to player, so don't copy someone else's list.", {
      butir: [
        ["Dua pemain misalnya diminta sticker yang berbeda untuk quest Robo Bear yang sama.", "Two players, for example, were asked for different stickers in the same Robo Bear quest."],
        ["Game memberi peringatan sebelum sticker diserahkan. Baca dulu, karena sticker itu hilang.", "The game warns you before you hand a sticker over. Read it first, because the sticker is gone afterwards."],
        ["Sticker-nya tidak ada? Lanjutkan quest lain. Yang dihitung Gift Box hanya jumlah NPC.", "Don't have it? Move on to another quest. Gift Boxes only count the number of NPCs."],
      ],
    }),
    b("Mesin Beesmas dan cooldown-nya", "The Beesmas machines and their cooldowns", "Semua mesin ini gratis sesudah questnya selesai. Jadikan rute keliling setiap kamu masuk.", "All of these are free once the quest is done. Make them a round trip every time you log in.", {
      butir: [
        ["Honey Wreath, 30 menit: mengubah seluruh isi tas jadi Honey di tempat. Letaknya di antara 35 Bee Zone dan Ticket Tent.", "Honey Wreath, 30 minutes: turns everything in your bag into Honey on the spot. It is between the 35 Bee Zone and the Ticket Tent."],
        ["Stockings, 1 jam: satu Beequip acak dan dua item. Di kaki bukit Brown Bear, dekat Clover Field.", "Stockings, 1 hour: one random Beequip and two items. At the bottom of Brown Bear's hill, by the Clover Field."],
        ["Beesmas Feast, 90 menit: bond untuk semua bee dan berbagai treat. Di belakang Polar Bear.", "Beesmas Feast, 90 minutes: bond for all your bees and various treats. Behind Polar Bear."],
        ["Snowbear Summoner, 90 menit: memanggil Snowbear di Spider Field.", "Snowbear Summoner, 90 minutes: calls a Snowbear to the Spider Field."],
        ["Gingerbread House: 1 Gingerbread Bear per 2 jam bermain, dan jatahnya menumpuk.", "Gingerbread House: 1 Gingerbread Bear per 2 hours of playtime, and it stacks up."],
        ["Snow Machine, 2 jam: badai salju 30 detik di seluruh peta. Di atas Blue HQ.", "Snow Machine, 2 hours: a 30-second snow storm across the map. On top of the Blue HQ."],
        ["Honeyday Candles, 4 jam: 3 wax dan 3 bee merah level 10 selama 30 menit. Di dekat tangga dalam Red HQ.", "Honeyday Candles, 4 hours: 3 waxes and 3 level 10 red bees for 30 minutes. Next to the ladder inside the Red HQ."],
        ["Samovar, 6 jam: Nectar acak. Onett's Lid Art dan Gummy Beacon, 8 jam: bee sementara dan item.", "Samovar, 6 hours: random Nectar. Onett's Lid Art and the Gummy Beacon, 8 hours: temporary bees and items."],
      ],
    }),
    b("Gift Box untuk 3 sampai 7 quest", "Gift Boxes for 3 to 7 quests", "Yang dihitung adalah jumlah NPC yang sudah kamu bantu, siapa pun mereka. Jadi pilih saja quest yang paling mudah untukmu.", "What counts is how many NPCs you have helped, no matter which ones. So pick whichever quests are easiest for you.", {
      butir: [
        ["3 quest, Flamingo: di antara Black Bear dan Sunflower Field. 3 Pink Balloon, 5 Neonberry, 1 Slot-Swapper, 25 Gumdrops, 30 Snowflake.", "3 quests, Flamingo: between Black Bear and the Sunflower Field. 3 Pink Balloons, 5 Neonberries, 1 Slot-Swapper, 25 Gumdrops, 30 Snowflakes."],
        ["4 quest, Pistachio: di atas Blue HQ. 10 Jelly Beans, 5 Micro-Converter, 3 Magic Bean, 1 Slot-Swapper, 2 Gingerbread Bear.", "4 quests, Pistachio: on top of the Blue HQ. 10 Jelly Beans, 5 Micro-Converters, 3 Magic Beans, 1 Slot-Swapper, 2 Gingerbread Bears."],
        ["5 quest, Lilac: di samping Brave Bee Gate, depan Pro Shop. 1 Rune Shard, 1 Purple Potion, 5 Bloom Shaker, 10 Neonberry, 40 Snowflake.", "5 quests, Lilac: next to the Brave Bee Gate, in front of the Pro Shop. 1 Rune Shard, 1 Purple Potion, 5 Bloom Shakers, 10 Neonberries, 40 Snowflakes."],
        ["6 quest, Saffron: di atas pintu masuk toko Dapper Bear. 1 Ticket Voucher, 20 Enzymes, 40 Honeysuckle, 1 Slot-Swapper, 4 Gingerbread Bear.", "6 quests, Saffron: on top of the entrance to Dapper Bear's Shop. 1 Ticket Voucher, 20 Enzymes, 40 Honeysuckle, 1 Slot-Swapper, 4 Gingerbread Bears."],
        ["7 quest, Azure: di antara dua balok Cloud Obby, belakang Polar Bear. 1 Gifted Silver Egg, 20 Blue Extract, 1 Swirled Wax, 1 Comforting Vial, 100 Blueberry, 50 Snowflake.", "7 quests, Azure: between two blocks of the Cloud Obby, behind Polar Bear. 1 Gifted Silver Egg, 20 Blue Extracts, 1 Swirled Wax, 1 Comforting Vial, 100 Blueberries, 50 Snowflakes."],
      ],
    }),
    b("Gift Box untuk 8 sampai 16 quest", "Gift Boxes for 8 to 16 quests", "Hadiah terbaiknya ada di sini: Mythic Egg di kotak ke-12 dan Offline Voucher di kotak ke-14.", "The best prizes are here: a Mythic Egg in the box for 12 quests and the Offline Voucher in the box for 14.", {
      butir: [
        ["8 quest, Puffy: di kanan Ant Challenge, lewat tangga di belakang. 3 Rune Shard, 1 Black Balloon, 3 Loaded Dice, 25 Coconut, 6 Gingerbread Bear, 1 Festive Pufferfish Sticker.", "8 quests, Puffy: to the right of the Ant Challenge, up a ladder at the back. 3 Rune Shards, 1 Black Balloon, 3 Loaded Dice, 25 Coconuts, 6 Gingerbread Bears, 1 Festive Pufferfish Sticker."],
        ["9 quest, Pectin: di gua dekat tempat klaim Gummy Bee Egg. 500 Gumdrops, 10 Glue, 5 Caustic Wax, 3 Slot-Swapper, 25 Neonberry, 50 Snowflake.", "9 quests, Pectin: in a cave near the Gummy Bee Egg claim. 500 Gumdrops, 10 Glue, 5 Caustic Wax, 3 Slot-Swappers, 25 Neonberries, 50 Snowflakes."],
        ["10 quest, Rainbow: di samping Spirit Bear. 5 Swirled Wax, 3 Nectar Shower Vial, 3 Sticker Planter, 3 Rune Shard, 25 Jelly Beans, 50 Snowflake.", "10 quests, Rainbow: next to Spirit Bear. 5 Swirled Wax, 3 Nectar Shower Vials, 3 Sticker Planters, 3 Rune Shards, 25 Jelly Beans, 50 Snowflakes."],
        ["11 quest, Forest: di antara Badge Bearer's Guild dan Sticker Stack. 20 Magic Bean, 20 Bloom Shaker, 50 Whirligig, 1 Pinecone, 3 Slot-Swapper, 5 Gingerbread Bear.", "11 quests, Forest: between the Badge Bearer's Guild and the Sticker Stack. 20 Magic Beans, 20 Bloom Shakers, 50 Whirligigs, 1 Pinecone, 3 Slot-Swappers, 5 Gingerbread Bears."],
        ["12 quest, Mythic: di dalam Red HQ, samping Riley Bee. 1 Mythic Egg, 10 Purple Potion, 1 Peppermint Antennas, 3 Rune Shard, 10 Blue Extract, 10 Red Extract, 5 Gingerbread Bear.", "12 quests, Mythic: inside the Red HQ, next to Riley Bee. 1 Mythic Egg, 10 Purple Potions, 1 Peppermint Antennas, 3 Rune Shards, 10 Blue Extracts, 10 Red Extracts, 5 Gingerbread Bears."],
        ["13 quest, Festive: di belakang Onett's Lid Art. 1 Festive Bean, 1 Festive Planter, 1 Festive Wreath, 10 Enzymes, 10 Oil, 100 Snowflake.", "13 quests, Festive: behind Onett's Lid Art. 1 Festive Bean, 1 Festive Planter, 1 Festive Wreath, 10 Enzymes, 10 Oil, 100 Snowflakes."],
        ["14 quest, Corrugated: di ujung obby Hive Hub. 1 Offline Voucher, 1 Gifted Gold Egg, 3 Ticket Planter, 3 Rune Shard, 3 Slot-Swapper, 10 Hard Wax, 5 Gingerbread Bear.", "14 quests, Corrugated: at the end of the obby in the Hive Hub. 1 Offline Voucher, 1 Gifted Gold Egg, 3 Ticket Planters, 3 Rune Shards, 3 Slot-Swappers, 10 Hard Wax, 5 Gingerbread Bears."],
        ["16 quest, Mondo: di atas Mountain Top Shop. Isinya belum tercatat di wiki.", "16 quests, Mondo: on top of the Mountain Top Shop. The wiki has no list of its contents yet."],
      ],
    }),
    b("Present: siapa yang diberi dulu", "Presents: who gets one first", "Tiap NPC hanya menerima satu Present, dan membalasnya dengan Ornament di Beesmas Tree plus item. Ornament memberi bonus selama event, jadi beri lebih awal ke NPC yang fieldnya kamu pakai.", "Each NPC takes only one Present and pays you back with an Ornament on the Beesmas Tree plus items. Ornaments give bonuses during the event, so give early to the NPC whose field you use.", {
      butir: [
        ["NPC Onett memberimu Present dan beberapa hal lain saat kamu klaim hive, di server versi 632 ke atas.", "The Onett NPC gives you a Present and some other things when you claim your hive, on servers version 632 and up."],
        ["Black Bear: +25% Convert Rate, +25% kapasitas di Sunflower Field, dan +5% Honey Per Pollen.", "Black Bear: +25% Convert Rate, +25% capacity in the Sunflower Field and +5% Honey Per Pollen."],
        ["Spirit Bear: +25% Convert Rate, +25% kapasitas di Stump Field, dan +5% Bee Ability Pollen, plus 3 Glitter dan 3 Bloom Shaker.", "Spirit Bear: +25% Convert Rate, +25% capacity in the Stump Field and +5% Bee Ability Pollen, plus 3 Glitter and 3 Bloom Shakers."],
        ["Bucko Bee: +25% Convert Rate, kapasitas +25% di Blue Flower Field dan Pine Tree Forest, serta +15% Bubble Pollen. Cocok untuk hive biru.", "Bucko Bee: +25% Convert Rate, +25% capacity in the Blue Flower Field and Pine Tree Forest, and +15% Bubble Pollen. A good fit for blue hives."],
        ["Riley Bee: +25% Convert Rate, kapasitas +25% di Mushroom Field dan Rose Field, serta +15% Flame Pollen. Cocok untuk hive merah.", "Riley Bee: +25% Convert Rate, +25% capacity in the Mushroom Field and Rose Field, and +15% Flame Pollen. A good fit for red hives."],
        ["Honey Bee: +10% Honey From Tokens dan 3 Slot-Swapper. Kamu harus memakai Honey Mask.", "Honey Bee: +10% Honey From Tokens and 3 Slot-Swappers. You have to wear the Honey Mask."],
        ["Stick Bug langsung memulai Stick Bug Challenge begitu menerima Present, jadi siapkan dirimu dulu.", "Stick Bug starts a Stick Bug Challenge as soon as he gets his Present, so be ready first."],
        ["Bubble Bee Man baru menerima Present sesudah semua NPC lain mendapatkannya.", "Bubble Bee Man only takes a Present after every other NPC has one."],
        ["Salah memberi tidak bisa dibatalkan. Periksa nama NPC-nya sebelum menekan.", "You can't take a Present back. Check which NPC you are talking to before you press."],
      ],
      foto: [g("present", "Present di tas: tukarkan ke NPC", "A Present in the inventory: trade it to an NPC")],
    }),
    b("Katalog Bee Bear: beli ini dulu", "Bee Bear's Catalog: buy these first", "Katalog memakai Snowflake dan Gingerbread Bear. Gingerbread Bear jauh lebih lambat didapat, jadi hitung harganya dari sana.", "The catalog takes Snowflakes and Gingerbread Bears. Gingerbread Bears come in far more slowly, so judge prices by those.", {
      pajang: ["Snowflake", "Gingerbread Bear"],
      butir: [
        ["3 Slot-Swapper, 33 Snowflake dan 3 Gingerbread Bear: murah, dan kamu butuh banyak untuk menyusun Hive Combo.", "3 Slot-Swappers, 33 Snowflakes and 3 Gingerbread Bears: cheap, and you need plenty of them to build Hive Combos."],
        ["Festive Planter, 750 Snowflake: tumbuh sekitar 4 jam dan memberi Nectar x3. Tidak memakai Gingerbread Bear.", "Festive Planter, 750 Snowflakes: grows in about 4 hours and gives x3 Nectar. It costs no Gingerbread Bears."],
        ["Diamond Egg, 1.000 Snowflake: Legendary atau Mythic, tanpa Gingerbread Bear. Bagus untuk hive yang masih berisi Rare dan Epic.", "Diamond Egg, 1,000 Snowflakes: a Legendary or Mythic for no Gingerbread Bears. Good for a hive that still holds Rares and Epics."],
        ["Mythic Egg, 500 Snowflake dan 100 Gingerbread Bear: tiga pemain menganggapnya terlalu mahal. Satu Mythic Egg sudah ada di Gift Box ke-12.", "Mythic Egg, 500 Snowflakes and 100 Gingerbread Bears: three players call it a poor buy. The Gift Box for 12 quests already holds one."],
        ["Star Treat, 10.000 Snowflake: pasti membuat satu bee jadi Gifted, termasuk Event Bee.", "Star Treat, 10,000 Snowflakes: makes one bee Gifted for certain, Event Bees included."],
        ["Gifted Mythic Egg, 10.000 Snowflake dan 150 Gingerbread Bear: untuk pemain yang sudah jauh.", "Gifted Mythic Egg, 10,000 Snowflakes and 150 Gingerbread Bears: for late-game players."],
      ],
    }),
    b("Isi bundle yang layak dilirik", "Bundles worth a look", "Bundle kecil sering lebih hemat daripada item satuannya. Cocokkan dengan kebutuhanmu, jangan beli semua.", "Small bundles are often better value than single items. Match them to what you need instead of buying them all.", {
      butir: [
        ["Moondust Bundle, 25 Snowflake: 1 Glitter, 10 Moon Charm, 1 Royal Jelly. Moon Charm-nya pas untuk quest Mother Bear.", "Moondust Bundle, 25 Snowflakes: 1 Glitter, 10 Moon Charms, 1 Royal Jelly. The Moon Charms are just what Mother Bear's quest asks for."],
        ["Season's Assortment, 50 Snowflake dan 5 Gingerbread Bear: masing-masing 5 Oil, Enzymes, Hard Wax, Field Dice, dan Micro-Converter.", "Season's Assortment, 50 Snowflakes and 5 Gingerbread Bears: 5 each of Oil, Enzymes, Hard Wax, Field Dice and Micro-Converters."],
        ["Runes of Ruin, 200 Gingerbread Bear: 10 Rune Shard, 10 Caustic Wax, 10 Atomic Treat, 1 Invigorating Vial, dan 1 Demon Bee Jelly.", "Runes of Ruin, 200 Gingerbread Bears: 10 Rune Shards, 10 Caustic Wax, 10 Atomic Treats, 1 Invigorating Vial and 1 Demon Bee Jelly."],
        ["Winter Princess Pack, 3.000 Snowflake: Snow Tiara, 3 Star Jelly, 3 White Balloon, 1 Nectar Shower Vial, 1 Diamond Bee Jelly.", "Winter Princess Pack, 3,000 Snowflakes: a Snow Tiara, 3 Star Jellies, 3 White Balloons, 1 Nectar Shower Vial, 1 Diamond Bee Jelly."],
        ["Beesmas Tree Bundle, 150 Snowflake dan 150 Gingerbread Bear: Beesmas Tree Hat, 10 Super Smoothie, 10 Glitter, 50 Whirligig, 50 Neonberry. Pemain berbeda pendapat soal nilainya.", "Beesmas Tree Bundle, 150 Snowflakes and 150 Gingerbread Bears: a Beesmas Tree Hat, 10 Super Smoothies, 10 Glitter, 50 Whirligigs, 50 Neonberries. Players disagree on whether it's worth it."],
        ["Wonderful Turpentine, 25.000 Snowflake dan 250 Gingerbread Bear: 1 Turpentine dan 25 Rune Shard, untuk akhir event.", "Wonderful Turpentine, 25,000 Snowflakes and 250 Gingerbread Bears: 1 Turpentine and 25 Rune Shards, for the end of the event."],
      ],
      foto: [g("katalog-tree", "Beesmas Tree Bundle di katalog", "The Beesmas Tree Bundle in the catalog")],
    }),
    b("Cara mendapat Gingerbread Bear", "How to get Gingerbread Bears", "Sumber tetap yang utama adalah Gingerbread House. Seratus buah untuk satu Mythic Egg berarti 200 jam bermain dari rumah itu saja, jadi tambah dari sumber lain.", "The main steady source is the Gingerbread House. A hundred for one Mythic Egg means 200 hours of playtime from the house alone, so add other sources.", {
      butir: [
        ["Hadiah quest dekorasi, Gift Box, dan sebagian Present.", "Rewards from decoration quests, Gift Boxes and some Presents."],
        ["Drop umum dari Aphid, Stump Snail, Coconut Crab, King Beetle, dan Tunnel Bear. Drop langka dari Scorpion, Ladybug, dan Werewolf.", "A common drop from Aphids, Stump Snail, Coconut Crab, King Beetle and Tunnel Bear. A rare drop from Scorpions, Ladybugs and Werewolves."],
        ["Festive Planter, Festive Sprout, Winter Memory Match, dan Onett's Lid Art tiap 8 jam.", "Festive Planters, Festive Sprouts, the Winter Memory Match and Onett's Lid Art every 8 hours."],
        ["Jangan diberikan ke bee kalau kamu masih ingin belanja. Peluang membuat bee jadi Gifted hanya 1% per buah, dan 100 buah pun baru sekitar 63%.", "Don't feed them to bees while you still want to shop. The chance to turn a bee Gifted is only 1% each, and even 100 of them reach about 63%."],
        ["Delapan pemain menyarankan menabung 500 buah untuk paket 50 Super Smoothie di katalog. Itu target pemain lama; kalau hive-mu kecil, paket murah lebih terasa.", "Eight players say to save 500 for the catalog pack with 50 Super Smoothies. That's a goal for veterans; with a small hive, cheap bundles do more for you."],
        ["Sisanya tetap ada di tasmu sesudah event, tapi berubah menjadi Aged Gingerbread Bear di Beesmas berikutnya.", "Leftovers stay in your inventory after the event, but turn into Aged Gingerbread Bears at the next Beesmas."],
      ],
    }),
    b("Cara mengumpulkan Snowflake", "How to collect Snowflakes", "Snowflake jatuh di field saat kamu mengumpulkan pollen. Yang membuatmu kaya adalah badai salju dan Snowbear.", "Snowflakes fall in fields while you gather. Snow storms and Snowbear are what make you rich.", {
      butir: [
        ["Selama badai salju, rata-rata 20 Snowflake jatuh per field. Berpindahlah antarfield, jangan diam di satu tempat.", "During a snow storm about 20 Snowflakes fall per field. Move between fields instead of standing in one."],
        ["Badai dipanggil Snow Machine milik Bucko Bee, dan oleh Present untuk Spirit Bear.", "Storms come from Bucko Bee's Snow Machine and from giving Spirit Bear a Present."],
        ["Snowbear menjatuhkannya tiap 25% darah, dan paling banyak saat kalah.", "Snowbear drops them at every 25% of its health, and the most when it dies."],
        ["Mob yang juga menjatuhkannya: Rhino Beetle, Mantis, Spider, Mondo Chick, dan Wild Windy Bee.", "Mobs that drop them too: Rhino Beetles, Mantises, Spiders, Mondo Chick and Wild Windy Bees."],
        ["Jangan dipakai sebagai item. Efek Cool Breeze-nya hanya 9 detik per buah.", "Don't use them as an item. Each one gives just 9 seconds of Cool Breeze."],
      ],
    }),
    b("Snowbear: hadiah per level", "Snowbear: rewards by level", "Kamu punya 60 detik untuk mengalahkannya, dan levelnya naik satu tiap kali menang. Hadiah tetapnya baru muncul di level tertentu.", "You have 60 seconds to beat it, and its level goes up by one with every win. Its fixed rewards come at certain levels.", {
      butir: [
        ["Darahnya 250 di level 1, 20.000 di level 5, 100.000 di level 10, lalu bertambah 5.000 tiap level.", "It has 250 health at level 1, 20,000 at level 5 and 100,000 at level 10, then 5,000 more per level."],
        ["Level 7 Thumbtack, level 10 Invigorating Vial, level 13 memberi 3 Swirled Wax, level 15 Icicles, level 17 memberi 3 Caustic Wax, dan level 20 Snow Tiara.", "Level 7 a Thumbtack, level 10 an Invigorating Vial, level 13 gives 3 Swirled Wax, level 15 Icicles, level 17 gives 3 Caustic Wax and level 20 a Snow Tiara."],
        ["Hindari bola saljunya ke samping, bukan mundur. Kalau kena, kamu beku sekitar 2,5 detik.", "Dodge its snowballs sideways, not backwards. A hit freezes you for about 2.5 seconds."],
        ["Pakai Stinger untuk serangan bee x1,5 selama 30 detik, dan minta pemain lain ikut menyerang.", "Use a Stinger for x1.5 bee attack for 30 seconds, and ask other players to help."],
        ["Sudah di batas kemampuanmu? Dua pemain berhenti saat darahnya tinggal sekitar 25%. Snowbear berikutnya jadi tidak naik level, tapi kamu kehilangan drop Snowflake terbesar, yang keluar saat ia kalah.", "At your limit? Two players stop at about 25% health. The next Snowbear doesn't level up then, but you miss the biggest Snowflake drop, which comes when it dies."],
      ],
    }),
    b("Stockings: peluang Beequip", "Stockings: Beequip odds", "Ambil tiap jam. Kualitas Beequip-nya naik dengan jumlah bee di hive-mu saat mengambil, sampai 50 bee.", "Collect them every hour. The quality of the Beequip rises with the number of bees in your hive when you claim, up to 50.", {
      butir: [
        ["Beesmas Top dan Warm Scarf masing-masing sekitar 29,7%, Single Mitten dan Elf Cap masing-masing sekitar 19,8%.", "Beesmas Top and Warm Scarf are about 29.7% each, Single Mitten and Elf Cap about 19.8% each."],
        ["Electric Candle sekitar 1%, Bubble Light 0,1%, dan Toy Drum 0,05%.", "Electric Candle is about 1%, Bubble Light 0.1% and Toy Drum 0.05%."],
        ["Loot Luck tidak berpengaruh di sini. Peluangnya dari data lama, Desember 2024.", "Loot Luck does nothing here. The odds come from older data, December 2024."],
      ],
    }),
    b("Samovar: jangan putus memakainya", "Samovar: keep using it", "Semakin sering dipakai, semakin besar Nectar-nya. Tiap pemakaian menambah 5 menit, sampai 4 jam.", "The more you use it, the more Nectar it gives. Each use adds 5 minutes, up to 4 hours.", {
      butir: [
        ["Itemnya berputar: Oil, Enzymes, Gumdrops, Glitter, lalu Ticket Planter.", "The item rotates: Oil, Enzymes, Gumdrops, Glitter, then a Ticket Planter."],
        ["Pemakaian ke-25 memberi Turpentine, item langka. Dengan cooldown 6 jam, itu paling cepat sekitar 6 hari.", "Use number 25 gives a Turpentine, a rare item. With a 6-hour cooldown that takes about 6 days at the fastest."],
        ["Nectar dari Samovar ikut dihitung di quest yang meminta Nectar jenis itu.", "Nectar from the Samovar counts for quests that ask for that type of Nectar."],
      ],
    }),
    b("Token gratis yang tersembunyi", "Hidden free tokens", "Semuanya bisa diambil sekali, tanpa quest apa pun.", "You can take each of them once, with no quest needed.", {
      butir: [
        ["Di bawah Beesmas Tree: 1 Whirligig dan 1 Neonberry.", "Under the Beesmas Tree: 1 Whirligig and 1 Neonberry."],
        ["Di puncak batang pohonnya: 1 Slot-Swapper. Di belakangnya: 1 Gingerbread Bear.", "On top of its trunk: 1 Slot-Swapper. Behind it: 1 Gingerbread Bear."],
        ["Di belakang Public Sticker Board: 1 Gingerbread Bear.", "Behind the Public Sticker Board: 1 Gingerbread Bear."],
        ["Di bawah ramp menuju Onett, di 30 Bee Zone: 1 Rune Shard.", "Under the ramp leading to Onett, in the 30 Bee Zone: 1 Rune Shard."],
      ],
    }),
    b("Kapan Beesmas berakhir?", "When does Beesmas end?", "Hitung mundur di dalam game berakhir pada 1 Maret 2027. Itu belum tentu akhirnya: Onett sudah beberapa kali memperpanjang Beesmas di tahun-tahun sebelumnya.", "The in-game timer runs out on 1 March 2027. That may not be the real end: Onett has extended Beesmas several times in earlier years.", {
      butir: [
        ["Sebagai gambaran, Beesmas sebelumnya berjalan dari 25 Desember 2025 sampai 8 Juni 2026, dan quest terakhir Bee Bear baru keluar 23 April.", "For comparison, the last Beesmas ran from 25 December 2025 to 8 June 2026, and Bee Bear's final quests only came out on 23 April."],
        ["Jangan menganggap tahun ini pasti sama panjangnya. Dahulukan yang hanya ada selama event: Snowflake, Ornament, dan Gift Box.", "Don't count on this year being just as long. Put the event-only things first: Snowflakes, Ornaments and Gift Boxes."],
        ["Quest Bee Bear dirilis bertahap. Waktu event mulai 25 Desember, Onett menulis baru ada 3. Sejak 2 Januari ada quest 1 sampai 10, di server versi 631 ke atas.", "Bee Bear's quests come out in parts. When the event started on 25 December, Onett wrote that there were only 3. Since 2 January there are quests 1 to 10, on servers version 631 and up."],
      ],
      foto: [g("beesmas-timer", "Hitung mundur Beesmas (hari, jam, menit, detik) dan Honeyday Blessing pada 1 Januari", "The Beesmas timer (days, hours, minutes, seconds) and the Honeyday Blessing on 1 January")],
    }),
  ],
};
