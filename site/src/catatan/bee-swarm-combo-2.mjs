// Bee Swarm Simulator: paruh kedua halaman Hive Combo: pilihan per warna hive, lob, Mutation, Robo Bear Challenge, dan kesalahan umum.
// Sumber dan aturannya sama dengan bee-swarm-combo.mjs. Pilihan "terbaik" adalah pendapat pemain di minggu pertama fitur ini, bukan hitungan resmi.
import { b, g } from "./bee-swarm-alat.mjs";

const s = (kunci, nama) => g(`combo-${kunci}`, `Susunan ${nama}`, `The ${nama.replace(/^The /, "")} layout`);

export const combosLanjut = [
  b("Combo untuk hive biru", "Combos for a blue hive", "Tiga nama muncul di hampir semua saran pemain: Emboldening Song, Hyper Pop, dan Furry Friends. Mulai dari Emboldening Song kalau kamu sudah punya Buoyant Bee, bee Mythic. Cuma combo itu yang tidak meminta Gifted, Mutation, atau Event Bee.", "Three names show up in nearly every player's advice: Emboldening Song, Hyper Pop and Furry Friends. Start with Emboldening Song if you own a Buoyant Bee, which is Mythic. It is the only one that needs no Gifted bees, no Mutations and no Event Bees.", {
    butir: [
      ["Emboldening Song (Bumble, Buoyant, Music): Melody memberi 25% Capacity.", "Emboldening Song (Bumble, Buoyant, Music): Melody grants 25% Capacity."],
      ["Hyper Pop (Gifted Stubborn, Tadpole, dan Music, semuanya dengan Mutation Energy): Melody memberi 20% Bubble Pollen dan memunculkan 2 Bubble.", "Hyper Pop (Gifted Stubborn, Tadpole and Music, all with an Energy Mutation): Melody grants 20% Bubble Pollen and spawns 2 Bubbles."],
      ["Furry Friends (Tabby, Bear, Puppy): +10% Event Bee Pollen dan +10% Capacity.", "Furry Friends (Tabby, Bear, Puppy): +10% Event Bee Pollen and +10% Capacity."],
      ["Blue Team Go! menambah 15% Blue Pollen hanya dengan 3 bee. Rest Azured (Exhausted, Diamond, Ninja dengan Mutation Gather Amount): +10% Blue Pollen, Blue Bomb Pollen, dan Bee Energy.", "Blue Team Go! adds 15% Blue Pollen with just 3 bees. Rest Azured (Exhausted, Diamond, Ninja with Gather Amount Mutations): +10% Blue Pollen, Blue Bomb Pollen and Bee Energy."],
      ["Floating Wish (Gifted Buoyant, Shocked, Bumble, dan Tadpole dengan Mutation Ability Rate) selalu memberi +10% Capacity. Efek keduanya, Shooting Star, butuh Tidal Wave dari Tide Popper.", "Floating Wish (Gifted Buoyant, Shocked, Bumble and Tadpole with Ability Rate Mutations) always gives +10% Capacity. Its second effect, Shooting Stars, needs the Tidal Wave from the Tide Popper."],
    ],
    foto: [s("emboldening-song", "Emboldening Song"), s("hyper-pop", "Hyper Pop"), s("rest-azured", "Rest Azured"), g("hive-blue-18", "Hive biru level 18 dengan lima combo, termasuk Furry Friends, Hyper Pop, dan Emboldening Song", "A level 18 blue hive with five combos, including Furry Friends, Hyper Pop and Emboldening Song", 340)],
  }),
  b("True Blue: perlu atau tidak?", "True Blue: worth it or not?", "Pemain masih berselisih soal ini. True Blue memberi +10% Blue Pollen, Blue Bomb Pollen, dan kapasitas field biru, tapi memakan enam slot.", "Players still disagree on this one. True Blue gives +10% Blue Pollen, Blue Bomb Pollen and Blue Field Capacity, but it takes up six slots.", {
    butir: [
      ["Hive kecil sampai menengah: wajar dipakai. Keenam bee-nya (Frosty, Bubble, Bucko, Diamond, Ninja, Cool) memang isi hive biru di tahap itu.", "Small to mid-size hives: fine to use. Its six bees (Frosty, Bubble, Bucko, Diamond, Ninja, Cool) are what a blue hive holds at that stage anyway."],
      ["Hive besar: sebagian besar pemain yang berpendapat menyarankan melepasnya. Blue Team Go! memberi Blue Pollen lebih besar dengan tiga bee.", "Big hives: most players who gave an opinion say to drop it. Blue Team Go! gives more Blue Pollen with three bees."],
    ],
    foto: [s("true-blue", "True Blue"), g("hive-true-blue", "True Blue di hive level 9", "True Blue in a level 9 hive")],
  }),
  b("Combo untuk hive merah", "Combos for a red hive", "Favorit pemain hive merah berputar di Flame dan Rage, dan hampir semuanya butuh Gifted. Sebelum sampai sana, Red Team Go! sudah memberi +15% Red Pollen.", "Red hive favourites revolve around Flames and Rage, and nearly all of them want Gifted bees. Until you get there, Red Team Go! already gives +15% Red Pollen.", {
    butir: [
      ["Flames of Fury (2 Gifted Spicy dan Gifted Rage dengan Mutation Critical Chance): +10% Flame Pollen, dan Rage menambah +10% lagi per stack.", "Flames of Fury (2 Gifted Spicy and a Gifted Rage with Critical Chance Mutations): +10% Flame Pollen, and each Rage stack adds another +10%."],
      ["Fervent Wish (2 Gifted Spicy, Gifted Fire, Gifted Diamond, Mutation Ability Rate): +10% Dark Flame Pollen dan peluang Shooting Star. Mahal, tapi cocok di samping Flames of Fury.", "Fervent Wish (2 Gifted Spicy, Gifted Fire, Gifted Diamond, Ability Rate Mutations): +10% Dark Flame Pollen and a chance of Shooting Stars. Expensive, but it goes well with Flames of Fury."],
      ["Red Faction (Gifted Precise, Riley, dan Rad): batas stack Red Boost naik satu.", "Red Faction (Gifted Precise, Riley and Rad): one more maximum Red Boost stack."],
      ["Getting Revenge (Vector, Bucko, Precise): +15% White dan Red Pollen, tapi Blue Pollen turun 30%.", "Getting Revenge (Vector, Bucko, Precise): +15% White and Red Pollen, but 30% less Blue Pollen."],
      ["Walk On The Wild Side memberi x1,2 Capacity dan x1,05 Pollen per stack Haste, tapi memotong durasi Haste jadi separuh. Pemain memakainya hanya kalau punya banyak sumber Haste.", "Walk On The Wild Side gives x1.2 Capacity and x1.05 Pollen per Haste stack, but halves how long Haste lasts. Players only run it with plenty of Haste sources."],
    ],
    foto: [s("flames-of-fury", "Flames of Fury"), s("walk-on-the-wild-side", "Walk On The Wild Side"), g("hive-red-18", "Hive merah level 18 dengan Myth-O-Logy di tengah", "A level 18 red hive with Myth-O-Logy in the middle", 340)],
  }),
  b("Combo untuk hive campuran dan putih", "Combos for mixed and white hives", "Hive campuran paling bebas memilih, karena bee-nya beragam. Cari bonus yang berlaku untuk semua warna.", "Mixed hives have the most freedom, since they hold so many different bees. Look for bonuses that cover every colour.", {
    butir: [
      ["Evapor-Hate (Cool, Demon, Bucko): Blue Boost memberi +5% Unique Instant Conversion per stack. Murah, dan disarankan untuk awal permainan.", "Evapor-Hate (Cool, Demon, Bucko): each Blue Boost stack grants +5% Unique Instant Conversion. Cheap, and recommended for the early game."],
      ["Fusion Bomb (Bubble, Bomber, Fire): +20% Unique Instant Bomb Conversion. Bersama Evapor-Hate, kamu lebih jarang pulang ke hive.", "Fusion Bomb (Bubble, Bomber, Fire): +20% Unique Instant Bomb Conversion. Together with Evapor-Hate it means fewer trips back to the hive."],
      ["Better Off Alone (Gifted Diamond, Lion, dan Demon): +5% ke sepuluh stat sekaligus. Ini target jangka panjang hive campuran.", "Better Off Alone (Gifted Diamond, Lion and Demon): +5% to ten stats at once. This is the long-term goal for a mixed hive."],
      ["White Pollen: The Undyed +10%, Greyscale (Brave, Vector, Shy) +10% plus kapasitas field putih dan Bomb Pollen.", "White Pollen: The Undyed for +10%, Greyscale (Brave, Vector, Shy) for +10% plus White Field Capacity and Bomb Pollen."],
    ],
    foto: [s("evapor-hate", "Evapor-Hate"), s("fusion-bomb", "Fusion Bomb")],
  }),
  b("Apa itu lob", "What lobs are", "Banyak combo melempar lob: token bulat yang melambung ke udara, bukan jatuh di tanah. Kamu harus berdiri di bawahnya untuk menangkapnya.", "Many combos throw lobs: round tokens that fly through the air instead of landing on the ground. You have to stand under one to catch it.", {
    butir: [
      ["Lob hanya bisa ditangkap saat turun, dan sampai di tanah dalam 2 detik.", "You can only catch a lob on its way down, and it reaches the ground in 2 seconds."],
      ["Secara bawaan lob tidak memantul. Combo pemantul memberi kesempatan kedua.", "By default lobs don't bounce. A bounce combo gives you a second chance."],
      ["Lob membawa Ability Token, bom, atau item. Karena itu combo lob lebih cocok untuk main aktif daripada ditinggal diam.", "Lobs carry Ability Tokens, bombs or items. That makes lob combos better for active play than for standing around."],
      ["Lob Pollen naik lewat badge Hive Combo, sampai +50%.", "Hive Combo badges raise Lob Pollen, up to +50%."],
    ],
  }),
  b("Menyelesaikan quest lob", "Getting the lob quests done", "Dua quest Beesmas meminta lob dalam jumlah gila: 400 pantulan untuk Spirit Bear dan 5.000 lob bom untuk Gummy Bear. Jawaban pemain hampir selalu sama: Mischief Maker di Ant Challenge.", "Two Beesmas quests want silly numbers of lobs: 400 bounces for Spirit Bear and 5,000 bomb lobs for Gummy Bear. Players nearly always give the same answer: Mischief Maker in the Ant Challenge.", {
    butir: [
      ["Mischief Maker (3 Rascal) menambah satu pantulan, dan tiap musuh yang kalah di field melempar Red Bomb. Ant Challenge penuh musuh.", "Mischief Maker (3 Rascal) adds a bounce, and every enemy defeated on a field lobs a Red Bomb. The Ant Challenge is full of enemies."],
      ["400 pantulan selesai dalam 2 sampai 4 ronde, menurut pemain. Untuk 5.000 lob, satu pemain memperkirakan 20 sampai 30 ronde.", "Players finished the 400 bounces in 2 to 4 runs. For the 5,000 lobs, one player estimates 20 to 30 runs."],
      ["Tambahkan Bounce Brigade (Demo, Buoyant, Precise, Bomber) untuk +2 pantulan dan +20% Lob Pollen.", "Add Bounce Brigade (Demo, Buoyant, Precise, Bomber) for +2 bounces and +20% Lob Pollen."],
      ["999 lob Honey Gift untuk Honey Bee: pakai The Handsome. Satu pemain selesai dalam 40 menit dengan tambahan Liquid Gold.", "For Honey Bee's 999 Honey Gift lobs, use The Handsome. One player was done in 40 minutes by adding Liquid Gold."],
    ],
    foto: [s("bounce-brigade", "Bounce Brigade"), s("the-handsome", "The Handsome")],
  }),
  b("Cara mendapat Mutation untuk combo", "How to get Mutations for combos", "Lebih dari 50 dari 204 combo meminta Mutation jenis tertentu, sedangkan jenis yang kamu dapat acak. Siapkan bahannya dulu, baru berburu.", "More than 50 of the 204 combos want one certain type of Mutation, and the type you get is random. Save up first, then go hunting.", {
    butir: [
      ["Bitterberry: peluang 1 banding 1.000 per buah. Kalau bee sedang radioaktif, naik jadi 1 banding 100.", "Bitterberry: a 1 in 1,000 chance each. While the bee is radioactive, that rises to 1 in 100."],
      ["Neonberry membuat bee radioaktif. Jadi beri satu Neonberry dulu, baru Bitterberry sampai Mutation muncul.", "A Neonberry makes the bee radioactive. So feed one Neonberry first, then Bitterberries until a Mutation appears."],
      ["Atomic Treat selalu memberi Mutation, tapi jenisnya tetap acak.", "An Atomic Treat always gives a Mutation, but the type is still random."],
      ["Royal Jelly atau telur di bee yang sudah bermutasi hampir pasti menghapus Mutation-nya.", "A Royal Jelly or an egg on a mutated bee almost certainly wipes the Mutation."],
      ["Mengejar satu jenis tertentu bisa mahal. Seorang pemain menghabiskan 2.000 Bitterberry untuk satu Mutation Energy.", "Chasing one type can get expensive. One player used 2,000 Bitterberries for a single Energy Mutation."],
    ],
  }),
  b("Combo di Robo Bear Challenge", "Combos in the Robo Bear Challenge", "Di sini kamu memilih bee satu per satu, jadi combo dari hive-mu harus dirakit ulang tiap kali main. Bee yang menyambung combo diberi gambar kecil di sebelah kanan.", "Here you pick your bees a few at a time, so each run has to put your hive's combos together again. A bee that continues a combo has a small picture on its right.", {
    butir: [
      ["Di round pertama kamu memilih 3 bee, lalu 2 bee di tiap round berikutnya. Combo 3 bee jauh lebih mudah selesai daripada yang 5 atau 6.", "You pick 3 bees in the first round and 2 in each round after that. Combos of 3 bees are far easier to finish than those of 5 or 6."],
      ["Upgrade Autocomplete membuat salah satu pilihan bee selalu menyambung sebuah combo.", "The Autocomplete upgrade makes one of your bee options always continue a combo."],
      ["Monetize memberi +1 Cog per round untuk tiap combo aktif, dan Multi-Core x1,04 Pollen dan Capacity per combo.", "Monetize gives +1 Cog per round for each active combo, and Multi-Core x1.04 Pollen and Capacity per combo."],
      ["Jangan memakai Slot-Swapper, Royal Jelly, atau telur di tengah challenge. Itu langsung mengakhirinya.", "Don't use a Slot-Swapper, Royal Jelly or egg during the challenge. That ends it right away."],
    ],
    foto: [g("robo-pilih", "Cool Bee melanjutkan sebuah combo", "Cool Bee continues a combo"), g("autocomplete", "Upgrade Autocomplete", "The Autocomplete upgrade")],
  }),
  b("Combo di Retro Swarm Challenge", "Combos in the Retro Swarm Challenge", "Quest Onett meminta satu combo di Retro Swarm Challenge lalu Round 10 atau lebih. Banyak pemain mengira questnya rusak, padahal hitungannya baru masuk di akhir.", "Onett's quest asks for one combo in the Retro Swarm Challenge and then Round 10 or higher. Many players thought it was broken, but it only counts at the end.", {
    butir: [
      ["Sesudah Round 10 selesai, akhiri challenge-nya. Selama masih berjalan, quest tidak bergerak.", "Once Round 10 is done, end the challenge. The quest doesn't move while it is still running."],
      ["Menurut satu pemain, kamu harus mengambil persis bee yang ada di dalam combo, bukan bee lain yang sejenis.", "According to one player, you have to pick the very bee that sits in the combo, not another one of the same type."],
    ],
  }),
  b("Kesalahan yang paling disesali", "The mistakes players regret", "Fitur ini baru berumur seminggu, dan pemain masih menguji mana yang terbaik. Jangan membongkar hive bagus demi daftar orang lain.", "The feature is a week old and players are still testing what works best. Don't tear down a good hive for someone else's list.", {
    butir: [
      ["Memakai Royal Jelly di bee Gifted saat mengejar combo. Status Gifted-nya hilang dan tidak bisa dikembalikan.", "Using Royal Jellies on Gifted bees while chasing a combo. The Gifted status is gone for good."],
      ["Mengganti bee Mythic atau bee utama dengan bee Rare hanya supaya sebuah combo menyala.", "Swapping a Mythic or a key bee for a Rare just to light up a combo."],
      ["Memborong Slot-Swapper sampai harganya 100 Ticket, padahal Anomaly memberikannya gratis.", "Buying Slot-Swappers until they cost 100 Tickets, when Anomalies give them away."],
      ["Memasang combo lob lalu meninggalkan karaktermu diam. Lob yang tidak ditangkap tidak memberi apa pun.", "Running lob combos and then standing still. A lob nobody catches gives nothing."],
    ],
  }),
];
