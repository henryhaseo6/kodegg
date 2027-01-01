// Bee Swarm Simulator: halaman Hive Combo (/panduan/hive-combos/). Syarat, hadiah penemuan, bonus, lob, badge, dan peluang Mutation dari wiki game-nya
// (halaman Hive Combo, Lobs, Slot-Swapper, Badges, Mutation, Bitterberry, Robo Bear Challenge; dibaca 1 Jan 2027). Saran memilih combo dari pemain di Discord resminya
// (30 Des 2026 sampai 1 Jan 2027) dan ditulis sebagai saran. Gambar susunan digambar sendiri. Hive di foto milik pemain, tanpa nama. Tak ada yang diuji di dalam game.
import { b, g, n, BADGE } from "./bee-swarm-alat.mjs";
import { combosLanjut } from "./bee-swarm-combo-2.mjs";

const s = (kunci, nama) => g(`combo-${kunci}`, `Susunan ${nama}`, `The ${nama.replace(/^The /, "")} layout`);

export const combos = {
  judul: n("Hive Combo di Bee Swarm Simulator", "Hive Combos in Bee Swarm Simulator"),
  ket: n(
    "Hive Combo datang bersama update 25 Desember 2026: 204 susunan bee yang memberi bonus ke seluruh hive. Angkanya dari wiki game-nya, per 1 Januari 2027. Onett masih bisa mengubahnya, dan menu di dalam game juga menulis begitu.",
    "Hive Combos arrived with the 25 December 2026 update: 204 bee layouts that give your whole hive a bonus. Numbers come from the game's wiki, as of 1 January 2027. Onett can still change them, and the in-game menu says so too.",
  ),
  baris: [
    b("Apa itu Hive Combo", "What a Hive Combo is", "Taruh bee tertentu bersebelahan dengan bentuk tertentu, dan hive-mu mendapat bonus. Combo terkecil memakai 3 bee, yang terbesar 6. Daftarnya ada di tombol di bagian atas menu bee.", "Put certain bees next to each other in a certain shape and your hive gets a bonus. The smallest combos use 3 bees, the largest 6. The list is behind a button at the top of the bee menu.", {
      butir: [
        ["Bonus hanya berlaku selama susunannya utuh. Pindahkan satu bee, dan bonusnya hilang.", "The bonus only lasts while the layout is intact. Move one bee and it is gone."],
        ["Setiap combo memberi hadiah satu kali saat pertama kali kamu temukan. Hadiah ini tetap milikmu walaupun susunannya kamu bongkar lagi.", "Every combo pays a one-time reward when you first discover it. You keep it even if you take the layout apart again."],
        ["Kotak pencarian di menunya menerima nama combo, nama bee, dan isi bonus. Ketik Capacity untuk melihat semua combo yang menambah kapasitas.", "The search box in the menu takes combo names, bee names and bonus text. Type Capacity to see every combo that adds capacity."],
      ],
      foto: [g("combo-daftar", "Menu Hive Combo dengan kotak pencarian", "The Hive Combo menu with its search box")],
    }),
    b("Cara membaca kartu combo", "How to read a combo card", "Gambar di atas kartu adalah bentuk yang harus kamu tiru, lengkap dengan letak tiap bee. Dua tanda kecil di atas bee mudah terlewat.", "The picture on top of the card is the exact shape to copy, including where each bee goes. Two small marks on the bees are easy to miss.", {
      butir: [
        ["Bintang: bee itu harus Gifted. Tanpa bintang, bee biasa dan bee Gifted sama-sama boleh.", "A star: that bee has to be Gifted. Without a star, both normal and Gifted bees work."],
        ["Lambang radiasi: bee itu harus punya Mutation. Jenisnya tertulis di kartu, misalnya Gather Amount.", "A radiation sign: that bee needs a Mutation. The card names the type, for example Gather Amount."],
        ["Kotak kanan atas: hadiah penemuan. Warna kartu yang pudar berarti combo itu belum kamu temukan.", "The box on the top right: the discovery reward. A faded card means you haven't discovered it yet."],
      ],
      foto: [
        g("kartu-dazzling", "Dazzling Drain: keempat bee harus Gifted", "Dazzling Drain: all four bees must be Gifted"),
        g("kartu-blunter", "Blunter Gatherers: ketiganya butuh Mutation Gather Amount", "Blunter Gatherers: all three need a Gather Amount Mutation"),
      ],
    }),
    b("Aturan yang sering bikin bingung", "The rules that confuse people", "Kalau combo-mu tidak menyala, penyebabnya hampir selalu salah satu dari ini.", "If your combo doesn't light up, it is almost always one of these.", {
      butir: [
        ["Satu bee hanya bisa dipakai satu combo. Dua susunan tidak boleh berbagi bee, walaupun bentuknya pas.", "One bee can only serve one combo. Two layouts can't share a bee, even if both shapes fit."],
        ["Bee yang sudah masuk combo aktif tidak bisa membentuk combo lain. Bongkar yang lama dulu.", "Bees in an active combo can't form another one. Break up the old combo first."],
        ["Mutation harus ada di semua bee bertanda, dan jenisnya harus tepat. Di Hyper Pop, yang sering salah adalah Mutation di Music Bee.", "Every marked bee needs the Mutation, and it must be the right type. In Hyper Pop, the Music Bee is the one players most often get wrong."],
        ["Combo yang sama boleh dipasang lebih dari sekali. Satu pemain melaporkan delapan salinan sekaligus, tapi belum jelas apakah semua efeknya menumpuk penuh.", "You can run the same combo more than once. One player reports eight copies at a time, but it isn't clear whether every effect stacks in full."],
      ],
    }),
    b("Combo pertama yang mudah", "Easy first combos", "Enam combo ini cuma memakai bee Common, Rare, dan Epic, tanpa Gifted dan tanpa Mutation. Hive berisi 25 bee biasanya sudah punya sebagian besar bahannya.", "These six only use Common, Rare and Epic bees, with no Gifted bees and no Mutations. A 25-bee hive usually has most of the pieces already.", {
      butir: [
        ["Blue Team Go! (Bucko, Bumble, Cool): +15% Blue Pollen, dan 3 Blue Extract.", "Blue Team Go! (Bucko, Bumble, Cool): +15% Blue Pollen, and 3 Blue Extracts."],
        ["Red Team Go! (Rad, Rascal, Riley): +15% Red Pollen, dan 3 Red Extract.", "Red Team Go! (Rad, Rascal, Riley): +15% Red Pollen, and 3 Red Extracts."],
        ["Microboosters (Cool, Basic, Rad): +5% Pollen untuk semua warna, dan 3 Field Dice.", "Microboosters (Cool, Basic, Rad): +5% Pollen of every colour, and 3 Field Dice."],
        ["Bumble Buddies (2 Bumble, Basic): +10% Capacity, dan 3 Pink Balloon.", "Bumble Buddies (2 Bumble, Basic): +10% Capacity, and 3 Pink Balloons."],
        ["The Undyed (Hasty, Brave, Bomber): +10% White Pollen, dan 5 Gumdrops.", "The Undyed (Hasty, Brave, Bomber): +10% White Pollen, and 5 Gumdrops."],
        ["TNT Time (2 Bomber, Demo): +20% Bomb Pollen, dan 3 Oil.", "TNT Time (2 Bomber, Demo): +20% Bomb Pollen, and 3 Oil."],
      ],
      foto: [s("blue-team-go", "Blue Team Go!"), s("red-team-go", "Red Team Go!"), s("microboosters", "Microboosters"), s("bumble-buddies", "Bumble Buddies"), s("the-undyed", "The Undyed"), s("tnt-time", "TNT Time")],
    }),
    b("Tiga combo ini di hive sungguhan", "What they look like in a real hive", "Di dalam game, combo aktif diberi garis tebal di sekeliling bee-nya. Hive pertama ini rata-rata level 7 dan sudah memakai Blue Team Go!, jadi kamu tidak perlu menunggu akhir game.", "In the game, an active combo gets a thick outline around its bees. This first hive averages level 7 and already runs Blue Team Go!, so there is no need to wait for the late game.", {
      butir: [
        ["Hive kiri: satu combo saja, garis merah di tengah. Sisanya bebas untuk bee yang kamu butuhkan.", "Left hive: just one combo, the red outline in the middle. Everything else stays free for the bees you need."],
        ["Hive kanan: empat combo di hive campuran level 8. Garisnya berdampingan, tapi tidak pernah berbagi bee.", "Right hive: four combos in a mixed level 8 hive. The outlines touch, but they never share a bee."],
      ],
      foto: [g("hive-blue-team", "Hive level 7 dengan Blue Team Go!", "A level 7 hive with Blue Team Go!", 340), g("hive-mixed", "Hive campuran level 8 dengan empat combo", "A mixed level 8 hive with four combos", 340)],
    }),
    b("Combo besar tanpa bee Gifted", "Bigger combos without Gifted bees", "Empat atau lima bee terdengar mahal, tapi susunan ini pun tidak meminta Gifted. Rare Squad bahkan membayar satu Star Jelly untuk lima bee Rare.", "Four or five bees sounds expensive, but none of these ask for Gifted bees either. Rare Squad even pays a Star Jelly for five Rare bees.", {
      butir: [
        ["Rare Squad (Brave, Cool, Stubborn, Rad, Looker): +20% Rare Bee Pollen, dan 1 Star Jelly.", "Rare Squad (Brave, Cool, Stubborn, Rad, Looker): +20% Rare Bee Pollen, and 1 Star Jelly."],
        ["Normies (Brave, Bumble, Bomber, Stubborn, Hasty): +10% Pollen, +10% Capacity, dan 5 Field Dice. Bentuknya satu kolom lurus.", "Normies (Brave, Bumble, Bomber, Stubborn, Hasty): +10% Pollen, +10% Capacity, and 5 Field Dice. It is one straight column."],
        ["Safari (Hasty, Looker, Shocked, Lion): +10% Pollen, dan 5 Field Dice.", "Safari (Hasty, Looker, Shocked, Lion): +10% Pollen, and 5 Field Dice."],
        ["Sillies (Rascal, Basic, Bubble, Bumble): +25% Capacity, dan 5 Jelly Beans.", "Sillies (Rascal, Basic, Bubble, Bumble): +25% Capacity, and 5 Jelly Beans."],
        ["The Three Kings (3 Lion): +10% Pollen, +10% Capacity, dan 100 Pineapple.", "The Three Kings (3 Lion): +10% Pollen, +10% Capacity, and 100 Pineapples."],
      ],
      foto: [s("rare-squad", "Rare Squad"), s("safari", "Safari"), s("sillies", "Sillies"), s("the-three-kings", "The Three Kings"), s("normies", "Normies")],
    }),
    b("Hadiah penemuan yang paling berharga", "The discovery rewards worth chasing", "Kamu boleh menyusun sebuah combo sekali saja demi hadiahnya, lalu membongkarnya. Dahulukan yang tidak meminta Gifted.", "You can build a combo once just for its reward and then take it apart. Start with the ones that don't ask for Gifted bees.", {
      butir: [
        ["Star Jelly tanpa Gifted: Rare Squad, Epic Squad (Bubble, Riley, Honey, Bucko, Fire), Legendary Squad (Music, Lion, Baby, Ninja, Carpenter), dan Basic Squad (5 Basic).", "A Star Jelly without Gifted bees: Rare Squad, Epic Squad (Bubble, Riley, Honey, Bucko, Fire), Legendary Squad (Music, Lion, Baby, Ninja, Carpenter) and Basic Squad (5 Basic)."],
        ["Super Smoothie: The Main Event (Tabby, Gummy, Bear, Festive, Puppy, Photon), Myth-O-Logy, Mythic Trio (Tadpole, Vector, Spicy), dan Colors Of The World Unite (Lion, Crimson, Cobalt, Demo).", "A Super Smoothie: The Main Event (Tabby, Gummy, Bear, Festive, Puppy, Photon), Myth-O-Logy, Mythic Trio (Tadpole, Vector, Spicy) and Colors Of The World Unite (Lion, Crimson, Cobalt, Demo)."],
        ["Loaded Dice: Molotovers (Rascal, Demo, Demon) dan Tri-Toss (Vector, Commander, Demo).", "Loaded Dice: Molotovers (Rascal, Demo, Demon) and Tri-Toss (Vector, Commander, Demo)."],
        ["Mau mengganti Event Bee-mu? Temukan The Main Event dulu. Dua pemain menyarankan ini, karena hadiahnya gratis selama keenam bee itu masih ada.", "About to replace your Event Bees? Discover The Main Event first. Two players suggest it, since the reward is free while you still have all six."],
      ],
      foto: [g("kartu-myth", "Myth-O-Logy: cincin enam bee Mythic", "Myth-O-Logy: a ring of six Mythic bees")],
    }),
    b("Cara memakai Slot-Swapper", "How to use Slot-Swappers", "Slot-Swapper menukar tempat dua bee. Level, Beequip, dan semua stat ikut pindah, jadi aman dipakai di bee terbaikmu.", "A Slot-Swapper trades the places of two bees. Level, Beequip and all stats move along, so it is safe to use on your best bees.", {
      langkah: [
        ["Buka kartu combo dan catat letak tiap bee.", "Open the combo card and note where each bee goes."],
        ["Cari dua bee yang sudah bersebelahan dengan benar. Biasanya tinggal satu bee yang perlu dipindah.", "Look for two bees that already sit next to each other correctly. Often just one bee has to move."],
        ["Klik Slot-Swapper lalu pilih dua bee, atau seret item itu ke bee pertama lalu pilih bee kedua.", "Click the Slot-Swapper and pick two bees, or drag it onto the first bee and then pick the second."],
        ["Kerjakan semua combo dari satu sudut hive ke sudut lain, supaya combo baru tidak merusak yang sudah jadi.", "Work from one corner of the hive to the other, so a new combo doesn't break a finished one."],
      ],
    }),
    b("Dari mana Slot-Swapper didapat", "Where to get Slot-Swappers", "Jangan borong di toko. Harga di Mountain Top Shop naik setiap kali kamu membeli, sementara Anomaly memberikannya gratis.", "Don't buy them in bulk. The Mountain Top Shop raises its price with every purchase, while Anomalies give them away.", {
      kelas: "anomalies",
      butir: [
        ["Anomaly dari rune permanenmu: 1 Slot-Swapper pasti di tiap rank, sampai rank 15.", "Anomalies from your permanent runes: 1 guaranteed Slot-Swapper at every rank, up to rank 15."],
        ["Beesmas: 1 dari quest Brown Bear, 1 di puncak Beesmas Tree, dan total 12 dari enam Gift Box.", "Beesmas: 1 from Brown Bear's quest, 1 on top of the Beesmas Tree, and 12 in total from six Gift Boxes."],
        ["Katalog Bee Bear: 3 buah untuk 33 Snowflake dan beberapa Gingerbread Bear.", "Bee Bear's Catalog: 3 for 33 Snowflakes and a few Gingerbread Bears."],
        ["Mountain Top Shop: 5 Ticket untuk yang pertama, lalu naik 5 tiap pembelian sampai 100.", "Mountain Top Shop: 5 Tickets for the first one, then 5 more with each purchase, up to 100."],
        ["Satu pemain memperkirakan sekitar 25 buah untuk menata ulang seluruh hive.", "One player reckons about 25 of them to rearrange a whole hive."],
      ],
    }),
    b("Badge Hive Combo: kenapa jumlah penemuan penting", "Hive Combo badges: why discoveries count", "Badge dihitung dari berapa combo yang pernah kamu temukan, bukan yang sedang aktif. Tiga tingkat pertama membuka rune permanen untuk Anomaly.", "Badges count how many combos you have ever discovered, not how many are active. The first three tiers unlock permanent runes for Anomalies.", {
      kelas: "anomalies",
      butir: [
        ["Cadet, 5 combo: +10% Lob Pollen, 5 Ticket, dan rune permanen di Bamboo Field.", "Cadet, 5 combos: +10% Lob Pollen, 5 Tickets and a permanent rune at the Bamboo Field."],
        ["Hotshot, 20 combo: +20% Lob Pollen, 10 Ticket, dan rune permanen di Sunflower Field.", "Hotshot, 20 combos: +20% Lob Pollen, 10 Tickets and a permanent rune at the Sunflower Field."],
        ["Ace, 50 combo: +30% Lob Pollen, 15 Ticket, dan rune permanen di Rose Field.", "Ace, 50 combos: +30% Lob Pollen, 15 Tickets and a permanent rune at the Rose Field."],
        ["Master, 100 combo: +40% Lob Pollen dan 25 Ticket. Grandmaster, 200 combo: +50% Lob Pollen dan 40 Ticket.", "Master, 100 combos: +40% Lob Pollen and 25 Tickets. Grandmaster, 200 combos: +50% Lob Pollen and 40 Tickets."],
      ],
      pajang: BADGE,
    }),
    b("Cara cepat menemukan banyak combo", "How to discover a lot of combos quickly", "Jangan menata ulang hive utamamu. Sisihkan satu sudut kecil untuk percobaan, lalu ganti isinya terus.", "Don't rebuild your main hive for this. Keep one small corner for experiments and keep changing what sits in it.", {
      langkah: [
        ["Pilih sudut berisi 4 sampai 6 bee yang memang ingin kamu ganti: tidak Gifted, tanpa Mutation.", "Pick a corner with 4 to 6 bees you want to replace anyway: not Gifted, no Mutation."],
        ["Pakai Royal Jelly di sana, dan cek setiap hasilnya dengan kotak pencarian di menu combo.", "Use Royal Jellies there and check each result with the search box in the combo menu."],
        ["Pakai Slot-Swapper hanya kalau tinggal satu perpindahan lagi.", "Only spend a Slot-Swapper when a single move finishes the combo."],
        ["Ambil hadiah penemuannya, lalu lanjut ke combo berikutnya di tempat yang sama.", "Take the discovery reward, then go for the next combo in the same spot."],
      ],
      foto: [s("the-defenders", "The Defenders"), s("the-observed", "The Observed"), s("leafy-landmines", "Leafy Landmines"), s("mischief-maker", "Mischief Maker")],
    }),
    b("Combo yang diminta quest Beesmas", "Combos the Beesmas quests ask for", "Beberapa bear meminta combo tertentu. Cukup temukan sekali, lalu kamu boleh membongkarnya.", "Several bears want a certain combo. Discovering it once is enough, then you can take it apart.", {
      kelas: "beesmas",
      butir: [
        ["Dapper Bear: Leafy Landmines (Looker, Bomber, Rascal).", "Dapper Bear: Leafy Landmines (Looker, Bomber, Rascal)."],
        ["Bucko Bee: Explosively Cool (2 Cool, Bomber) dan Blue Team Go!", "Bucko Bee: Explosively Cool (2 Cool, Bomber) and Blue Team Go!"],
        ["Riley Bee: Mischief Maker (3 Rascal) dan Red Team Go!", "Riley Bee: Mischief Maker (3 Rascal) and Red Team Go!"],
        ["Honey Bee: The Handsome (3 Honey). Gummy Bear: Goo Unit (Honey, Brave, Gummy).", "Honey Bee: The Handsome (3 Honey). Gummy Bear: Goo Unit (Honey, Brave, Gummy)."],
        ["Gummy Bear juga meminta 500 lob dari Bubblegum Grenades (Gummy, Bubble, Demo, Gifted Stubborn). Lob milik pemain lain di field yang sama ikut dihitung, kata beberapa pemain.", "Gummy Bear also wants 500 lobs from Bubblegum Grenades (Gummy, Bubble, Demo, Gifted Stubborn). Lobs from another player in the same field count too, according to several players."],
      ],
      foto: [s("explosively-cool", "Explosively Cool"), s("leafy-landmines", "Leafy Landmines"), s("mischief-maker", "Mischief Maker")],
    }),
    ...combosLanjut,
  ],
};
