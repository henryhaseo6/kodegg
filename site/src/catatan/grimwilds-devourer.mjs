// Build Devourer dan Brawler untuk halaman panduan Grimwilds. Bahan: utas #builds "Laced turkish kebab Devourer
// build" (R_ooya1), "super secret Mongolian devourer build", "To all Brawler mains out there" (TheYgents), dan
// "For the wanna be Brawlers to devourer" (ashergaming11), semuanya sesudah Christmas Update kecuali disebut lain.
// Teks efek diambil dari tooltip di screenshot pemain, sisanya pendapat pemain. Tak ada yang diuji di dalam game.
import { g, t } from "./grimwilds-gambar.mjs";

export const devourer = {
  judul: t("Build Devourer", "Devourer build"),
  ket: t(
    "Subclass Brawler yang dirombak total di Christmas Update. Sekarang class penyerang dengan hammer yang cuma butuh Strength, jadi build tank atau healer lama tidak berlaku lagi. Isinya dari panduan R_ooya1 dan obrolan para pemain Devourer, 21 sampai 27 Desember. Angka efeknya dari tooltip di dalam game.",
    "The Brawler subclass, rebuilt from scratch in the Christmas Update. It is now a hammer-wielding damage class that only needs Strength, so old tank and healer builds no longer work. This comes from R_ooya1's guide and the Devourer players' chat, 21 to 27 December. Effect numbers come from in-game tooltips.",
  ),
  baris: [
    {
      nama: t("Cara kerjanya", "How it works"),
      id: "Tumpuk Witchburn di musuh, lalu habiskan sekaligus dengan Great Kindling. Tiap stack membuat musuh menerima 5% damage lebih banyak darimu, dan jatah normalnya 5 stack (7 selama Hexflame). Kuat sekali di party, tapi berat untuk solo karena perlindungan dari apinya sendiri sudah dihapus.",
      en: "Stack Witchburn on enemies, then spend it all at once with Great Kindling. Each stack makes the enemy take 5% more damage from you, and the normal cap is 5 stacks (7 during Hexflame). It is very strong in a party but hard to play solo, because its protection from its own fire was removed.",
      foto: [
        g("devourer-witchburn", "Tooltip Witchburn: damage per giliran, bonus per stack, dan batasnya", "Witchburn tooltip: damage each turn, bonus per stack and the cap"),
        g("devourer-great-kindling", "Tooltip Great Kindling dengan semua node yang mengubahnya", "Great Kindling tooltip with every node that changes it"),
      ],
    },
    {
      nama: t("Fungsi tiap skill", "What each skill does"),
      id: "Biaya mananya terlihat di gambar, dari pemain Kitsune sesudah Christmas Update. Great Kindling di gambar itu 20 mana karena pemainnya memakai Bellows Charm.",
      en: "The picture shows the mana costs, from a Kitsune player after the Christmas Update. Great Kindling costs 20 mana there because the player uses Bellows Charm.",
      butir: {
        id: [
          "Hex Swing (gratis): serangan dasar, memberi 2 Witchburn.",
          "Witchbrand (15 mana): memberi Witchburn ke satu musuh dan bisa melompat ke musuh lain. Node Afterburn bisa membuatnya gratis.",
          "Pyre Sweep (25 mana): memberi Witchburn ke semua musuh. Ini alat utama melawan gerombolan.",
          "Great Kindling (10 mana, cooldown 2 turn): mengayun sekali per stack Witchburn, lalu satu pukulan penutup. Apinya terbakar sekali lagi, lalu padam.",
          "Devour the Flame (15 mana): menyerap Witchburn jadi HP, 5% dari HP yang hilang per stack. Skill ini tidak memberi damage dan memadamkan Hexflame-mu, jadi kebanyakan pemain jarang memakainya.",
          "Hexflame (25 mana): ultimate. Damage dan batas stack naik, tapi kamu ikut terbakar.",
        ],
        en: [
          "Hex Swing (free): the basic attack, applies 2 Witchburn.",
          "Witchbrand (15 mana): puts Witchburn on one enemy and can leap to others. The Afterburn node can make it free.",
          "Pyre Sweep (25 mana): puts Witchburn on every enemy. This is your main tool against groups.",
          "Great Kindling (10 mana, 2-turn cooldown): swings once per Witchburn stack, then finishes with a punch. The fire burns once more, then goes out.",
          "Devour the Flame (15 mana): turns Witchburn into health, 5% of your missing health per stack. It deals no damage and puts out your Hexflame, so most players rarely use it.",
          "Hexflame (25 mana): the ultimate. Your damage and the stack cap go up, but you burn as well.",
        ],
      },
      foto: [g("devourer-skill-costs", "Bar skill dengan biaya mananya. Tombol 2 adalah skill ras Kitsune, dan angka 3 di Hexflame adalah sisa cooldown", "The skill bar with its mana costs. Key 2 is a Kitsune race skill, and the 3 on Hexflame is its remaining cooldown", true)],
    },
    {
      nama: t("Pilih jalur", "Pick a path"),
      id: "Mulai tanpa keystone. Skill tree-nya punya dua sisi, dan mengambil satu keystone mengunci yang lain. Sesudah rework, kebanyakan pemain mengejar Great Kindling tapi melewati keystone-nya.",
      en: "Start without a keystone. The skill tree has two sides, and taking one keystone locks the other. Since the rework, most players go for Great Kindling but skip its keystone.",
      butir: {
        id: [
          "Tanpa keystone: node Great Kindling di kanan, ditambah beberapa node bakar dan crit di kiri. Great Kindling jadi damage utama, dan Witchburn tetap mengurus gerombolan. Paling aman untuk naik level dan solo.",
          "Pyrebreaker dengan keystone Pyre Surge: ayunan Great Kindling lebih keras, tapi Witchburn tidak lagi memberi damage. Pro dan kontranya ada di bagian berikutnya.",
          "Inferno dengan keystone Plaguefire: damage bertahap untuk gerombolan. Kata R_ooya1, versi penuhnya butuh Oath VII. Sebelum itu, mainkan campurannya tanpa keystone.",
        ],
        en: [
          "No keystone: the Great Kindling nodes on the right, plus a few burn and crit nodes on the left. Great Kindling is your main damage, and Witchburn still handles groups. The safest way to level and to play solo.",
          "Pyrebreaker with the Pyre Surge keystone: Great Kindling's swings hit harder, but Witchburn no longer deals damage. The next section has the arguments for and against.",
          "Inferno with the Plaguefire keystone: damage over time for groups. R_ooya1 says the full version needs Oath VII. Before that, play the mix without a keystone.",
        ],
      },
      foto: [
        g("devourer-tree-hybrid", "Skill tree hybrid R_ooya1, 26 Desember, tanpa keystone. Node yang menyala adalah yang diambil", "R_ooya1's hybrid skill tree, 26 December, without a keystone. Lit nodes are the ones taken", true),
        g("devourer-tree-dot", "Skill tree Inferno milik R_ooya1", "R_ooya1's Inferno skill tree", true),
      ],
    },
    {
      nama: t("Pyre Surge: ambil atau lewati?", "Pyre Surge: take it or skip it?"),
      id: "Lewati dulu, kecuali party-mu sudah mengurus gerombolan. Keystone ini memberi +2 damage per ayunan Great Kindling, dengan bayaran seluruh damage bakar Witchburn.",
      en: "Skip it at first, unless your party already handles groups. This keystone gives +2 damage per Great Kindling swing and costs you all of Witchburn's burn damage.",
      butir: {
        id: [
          "Kontra: seorang pemain menghitung apinya memberi 500 damage per tick, dan tick itu keluar dua kali di sekitar Great Kindling. Jadi sekitar 1.000 damage hilang tiap kali.",
          "Kontra: tanpa api, run di hutan jadi lambat karena gerombolan tidak ikut terbakar.",
          "Kontra: di boss terakhir ada minion yang menyembuhkan boss. Witchburn bisa membunuhnya tanpa memakai giliranmu.",
          "Pro: satu pukulannya jadi lebih besar. R_ooya1 memakainya untuk build burst, dan seorang pemain yang selalu main di party tetap puas dengannya.",
        ],
        en: [
          "Against: one player counts 500 damage per burn tick, and that tick goes off twice around Great Kindling. So you lose about 1,000 damage each time.",
          "Against: without the fire, forest runs get slow because groups no longer burn down on the side.",
          "Against: the last boss has a minion that heals it. Witchburn can kill it without costing you a turn.",
          "For: the single hit gets bigger. R_ooya1 uses it for the burst build, and a player who always plays in a party is still happy with it.",
        ],
      },
      foto: [
        g("devourer-pyre-surge", "Keystone Pyre Surge", "The Pyre Surge keystone"),
        g("devourer-tree-burst", "Skill tree Pyrebreaker milik R_ooya1 dengan 9 oath terisi", "R_ooya1's Pyrebreaker skill tree with all 9 oaths sworn", true),
      ],
    },
    {
      nama: t("Skill tree untuk ditiru", "Skill trees to copy"),
      id: "Belum ada pemain yang menulis urutan node satu per satu, walau sudah beberapa kali ditanyakan. Tree ini bisa kamu tiru, dari pemula sampai endgame.",
      en: "Nobody has written a node-by-node order yet, although it has been asked several times. You can copy these trees, from beginner to endgame.",
      butir: {
        id: [
          "Pemula (gambar pertama): 25 poin node dan 6 oath di Dread 30. Ambil Forge, Anvil, dan Cinder di kanan, lalu Burn Bright di atas. Pemain lain menyarankan tree ini untuk yang baru membuka class-nya.",
          "Lanjutan (gambar kedua): 33 poin node dan 7 oath, total 40 poin. Isinya sama, ditambah Hammerfall, satu lengan Sweep di kiri, dan awal Wayfarer di bawah. Pembuatnya menamatkan Dread 50 dengan sekitar 60 ribu damage, hampir tanpa melawan boss.",
          "Hemat 1 poin (gambar ketiga): lepas tiga node yang dicoret, lalu ambil dua yang dilingkari. Kamu sampai di tempat yang sama, dan sisa poinnya cukup untuk Hammerfall.",
          "Endgame tanpa keystone (gambar keempat, 27 Desember): dua poin terakhir ke node yang ditandai merah di Wayfarer, supaya boon Rare yang kamu butuhkan lebih sering muncul. Cabang bawah itu diambil paling akhir.",
          "Build bakar murni (gambar kelima, 27 Desember): urutannya cabang kiri, kiri atas, atas, lalu bawah.",
          "Kalau poinmu masih sedikit, R_ooya1 menyarankan sisi bakar atau campuran, karena sudah jalan dengan poin lebih sedikit. Fokus penuh ke Great Kindling baru terasa di akhir level 30-an. Seorang pemain lain tetap memulai dari Great Kindling di party. Tiap kali batas level naik, reset dan susun ulang menuju node besar berikutnya.",
        ],
        en: [
          "Beginner (first picture): 25 node points and 6 oaths at Dread 30. Take Forge, Anvil and Cinder on the right, then Burn Bright at the top. Other players recommend this tree if you have just unlocked the class.",
          "Later (second picture): 33 node points and 7 oaths, 40 points in total. The same nodes, plus Hammerfall, one arm of Sweep on the left and the start of Wayfarer at the bottom. Its builder cleared Dread 50 with about 60 thousand damage, with almost no boss fights.",
          "Save 1 point (third picture): drop the three crossed-out nodes and take the two circled ones. You reach the same place, and the spare point is enough for Hammerfall.",
          "Endgame without a keystone (fourth picture, 27 December): the last two points go to the Wayfarer nodes marked in red, so the Rare boons you need show up more often. Take that bottom branch last.",
          "Pure burn build (fifth picture, 27 December): take the left branch, then upper left, top, and finally the bottom.",
          "While you have few points, R_ooya1 says to take the burn side or a mix, because it works with fewer points. Building only around Great Kindling pays off from the late level 30s. One other player does start with Great Kindling in a party. Whenever your level cap goes up, reset and rebuild towards the next big node.",
        ],
      },
      foto: [
        g("devourer-tree-beginner", "Tree pemula: node yang menyala diambil, enam oath sudah terisi", "The beginner tree: lit nodes are taken, six oaths are sworn", true),
        g("devourer-tree-kindling", "Tree Great Kindling tanpa keystone. Nama Oath of the Ember di kiri terpotong", "The Great Kindling tree without a keystone. The label of Oath of the Ember on the left is cut off", true),
        g("devourer-tree-save-point", "Lepas yang dicoret, ambil yang dilingkari, hemat 1 poin", "Drop the crossed-out nodes, take the circled ones, save 1 point", true),
        g("devourer-tree-final", "Tree endgame tanpa keystone, 9 oath. Dua node bertanda merah diambil terakhir", "An endgame tree without a keystone, 9 oaths. The two nodes marked in red come last", true),
        g("devourer-tree-plague", "Tree build bakar dengan 9 oath", "The burn build tree with 9 oaths", true),
      ],
    },
    {
      nama: t("Node yang dicari", "Nodes to look for"),
      id: "Node yang paling sering ada di build para pemain, dan apa gunanya:",
      en: "The nodes that show up most in players' builds, and what they are for:",
      butir: {
        id: [
          "Banked Fire: Great Kindling selalu mengayun minimal 3 kali.",
          "Heavy Kindling: damage tiap ayunan 4, dari 3.",
          "Live Coals: Great Kindling menyisakan 2 Witchburn di targetnya.",
          "Afterburn: Witchbrand berikutnya gratis sesudah memadamkan 4 stack atau lebih.",
          "Pyrebreaker: rangkaian penuh Great Kindling ditutup pukulan yang pasti crit.",
          "Searing Edge: crit ke musuh yang terbakar mendapat crit damage +15%. Paling terasa bersama Oath of the Ember, yang membuat apimu bisa crit.",
          "Burn Bright: Hexflame memberi 8% damage per stack di badanmu, dari 6%.",
          "Hammerfall: kill pertama Great Kindling di tiap fight mengembalikan cooldown-nya. Bagus untuk solo di Dread rendah. Pembuat tree pemula hampir tidak merasakannya, karena musuhnya sudah mati atau stack-nya belum penuh lagi.",
          "Cabang Wayfarer sampai Ash Reading: tempat membakar dan mengganti kartu boon. Banyak yang menyebutnya wajib, karena class ini butuh banyak kartu Rare dan Legendary.",
          "Yang diperdebatkan: Kindling Touch, supaya Hex Swing mengembalikan durasi Witchburn. Yang boleh dilewati: cabang Flow.",
        ],
        en: [
          "Banked Fire: Great Kindling always swings at least 3 times.",
          "Heavy Kindling: each swing deals 4 damage, up from 3.",
          "Live Coals: Great Kindling leaves 2 Witchburn on its target.",
          "Afterburn: your next Witchbrand is free after putting out 4 or more stacks.",
          "Pyrebreaker: a full Great Kindling flurry ends in a punch that always crits.",
          "Searing Edge: your crits on burning enemies deal 15% more critical damage. It works best with Oath of the Ember, which lets your fire crit.",
          "Burn Bright: Hexflame gives 8% damage per stack on you, up from 6%.",
          "Hammerfall: the first Great Kindling kill each fight resets its cooldown. Good for solo at low Dread. The builder of the beginner tree barely noticed it, because enemies were already dead or the stacks were not full again.",
          "The Wayfarer branch up to Ash Reading: this is where you burn and redraw boon cards. Many call it a must, because the class needs a lot of Rare and Legendary cards.",
          "Disputed: Kindling Touch, which lets Hex Swing refresh Witchburn's duration. Fine to skip: the Flow branch.",
        ],
      },
    },
    {
      nama: t("Ras", "Race"),
      id: "Ras cuma bonus kecil: ras biasa pun sudah menamatkan Dread 84. Kalau kamu bisa memilih:",
      en: "Race is a small bonus: common races have cleared Dread 84. If you can choose:",
      butir: {
        id: [
          "Hellsworn untuk damage murni, kalau ada Priest atau timnya besar.",
          "Kitsune atau Cerythian untuk solo dan duo, karena lebih tahan. Untuk Cerythian, cuma varian yang mengurangi damage masuk yang berguna di sini, kata R_ooya1.",
          "Jadescale Wyrmkin kalau kamu tidak punya Hellsworn: dodge untuk seluruh party, dan giliran cepat untuk teman sesudah Dragon's Breath.",
        ],
        en: [
          "Hellsworn for pure damage, when you have a Priest or a bigger team.",
          "Kitsune or Cerythian for solo and duo, because they last longer. For Cerythian, only the variant that reduces damage taken is worth it here, says R_ooya1.",
          "Jadescale Wyrmkin if you don't have Hellsworn: dodge for the whole party, and a quick turn for an ally after Dragon's Breath.",
        ],
      },
    },
    {
      nama: t("Stat", "Stats"),
      id: "Damage-mu terutama dari Str, tapi Hexflame membakar HP-mu sendiri. Jadi jumlah Con tergantung siapa yang menyembuhkanmu.",
      en: "Your damage comes mostly from Str, but Hexflame burns your own health. So how much Con you need depends on who heals you.",
      butir: {
        id: [
          "Aman: di hutan 2 Str untuk setiap 1 Con. Di Hollow dibalik, 1 Str untuk setiap 2 Con.",
          "Selalu dengan Priest: 10 Con, sisanya Str.",
          "Paling agresif: 5 Str untuk setiap 1 Con. Seorang pemain menamatkan Dread 50 di party begini, dengan 198 HP. Pemain itu tidak menyarankannya untuk solo atau Dread 84.",
          "Inferno: tambahkan sekitar 10 Dex supaya apinya lebih sering crit, tapi baru sesudah kamu punya Oath of the Ember (Dread 40). Sebelum itu apinya tidak bisa crit.",
          "Jangan dahulukan Faith. Stat utama class ini Str, dan stat lain cuma dihitung setengahnya.",
        ],
        en: [
          "Safe: 2 Str for every 1 Con in the forest. In the Hollow, reverse it to 1 Str for every 2 Con.",
          "Always with a Priest: 10 Con, the rest into Str.",
          "Most aggressive: 5 Str for every 1 Con. One player cleared Dread 50 in a party this way, with 198 health. They don't recommend it for solo or Dread 84.",
          "Inferno: add about 10 Dex so the fire crits more often, but only once you have Oath of the Ember (Dread 40). Before that the fire can't crit.",
          "Don't put Faith first. This class's main stat is Str, and other stats only count at half rate.",
        ],
      },
    },
    {
      nama: t("Urutan skill", "Skill order"),
      id: "Untuk musuh yang tahan lama, dari Hollow ke atas:",
      en: "Against tougher enemies, from the Hollow onwards:",
      langkah: {
        id: ["Focus, atau minum mana potion.", "Hexflame.", "Witchbrand ke target utama.", "Great Kindling waktu stack-nya penuh.", "Pyre Sweep untuk mengisi ulang semua musuh.", "Ulangi dari Witchbrand."],
        en: ["Focus, or drink a mana potion.", "Hexflame.", "Witchbrand on the main target.", "Great Kindling once the stacks are full.", "Pyre Sweep to refill every enemy.", "Repeat from Witchbrand."],
      },
      butir: {
        id: [
          "Mana habis? Isi stack dengan Hex Swing, yang gratis, lalu pakai Great Kindling.",
          "Putaran pertama dengan Hexflame memakan 75 mana, atau 85 dengan Bellows Charm. Simpan Hexflame untuk fight yang berat, dan ambil Afterburn supaya Witchbrand berikutnya gratis.",
        ],
        en: [
          "Out of mana? Fill the stacks with Hex Swing, which is free, then use Great Kindling.",
          "The first round with Hexflame costs 75 mana, or 85 with Bellows Charm. Save Hexflame for hard fights, and take Afterburn so your next Witchbrand is free.",
        ],
      },
    },
    {
      nama: t("Contoh di fight: satu Great Kindling penuh", "In a real fight: one full Great Kindling"),
      id: "Dari klip vastwilt, 24 Desember, sesudah rework. Targetnya Silt Crayback, champion dengan sisa 1.520 HP, dan Witchburn-nya sudah penuh. Biayanya cuma 10 mana.",
      en: "From a clip by vastwilt, 24 December, after the rework. The target is a Silt Crayback, a champion with 1,520 health left, and its Witchburn is already full. It costs just 10 mana.",
      langkah: {
        id: [
          "Ayunan palu datang satu per satu, masing-masing sekitar 81 sampai 337 damage. HP Crayback turun ke 1.058 sesudah dua ayunan.",
          "Tinju penutup: 1.433,5 damage. Lebih besar dari semua ayunannya digabung.",
          "Witchburn terbakar sekali lagi: 627 damage, lalu padam.",
          "Musuhnya mati, jadi node Hammerfall langsung mengisi ulang Great Kindling untuk musuh berikutnya.",
        ],
        en: [
          "The hammer swings land one by one, about 81 to 337 damage each. The Crayback is down to 1,058 after two swings.",
          "The finishing punch: 1,433.5 damage. That is more than all the swings together.",
          "The Witchburn burns once more: 627 damage, then it goes out.",
          "The enemy dies, so the Hammerfall node makes Great Kindling ready again at once for the next one.",
        ],
      },
      butir: {
        id: ["Pelajarannya: tunggu sampai stack penuh.", "Tinju penutup dan bakaran terakhir ikut besar kalau stack-nya banyak, dan di situlah sebagian besar damage-nya."],
        en: ["The lesson: wait for full stacks.", "The finishing punch and the last burn both grow with the number of stacks, and that is where most of the damage is."],
      },
      foto: [
        g("devourer-swing-1", "Sebelum: pilih target yang Witchburn-nya penuh", "Before: pick the target with full Witchburn"),
        g("devourer-swing-2", "Dua ayunan pertama: 228,6 dan 232,9", "The first two swings: 228.6 and 232.9"),
        g("devourer-swing-3", "Ayunan berikutnya sampai 337,4. Angka hijau dari lifesteal", "Later swings reach 337.4. The green numbers are lifesteal"),
        g("devourer-swing-4", "Tinju 1.433,5 dan bakaran 627", "The punch for 1,433.5 and the burn for 627"),
      ],
    },
    {
      nama: t("Supaya tidak mati oleh Hexflame", "How not to die to your own Hexflame"),
      id: "Banyak pemain baru mati oleh apinya sendiri. Jangan pakai Hexflame sebelum kamu punya salah satu dari ini:",
      en: "Many new players die to their own fire. Don't use Hexflame before you have one of these:",
      butir: {
        id: [
          "Drain Touch (Rare). Satu rank saja memulihkan HP hampir penuh dari satu Great Kindling dengan stack penuh. Terutama untuk solo.",
          "Undying Pyre (Legendary): Devour the Flame tidak lagi memadamkan Hexflame, dan api di badanmu turun jadi 1 stack.",
          "Burning Blood, boon yang menurut R_ooya1 selalu perlu diambil untuk masalah ini.",
          "Lifesteal dari gear, misalnya Plunderer's Purse.",
          "Priest di party, atau mercenary Priest kalau solo.",
        ],
        en: [
          "Drain Touch (Rare). Even one rank heals you to nearly full from one Great Kindling with full stacks. Mainly for solo.",
          "Undying Pyre (Legendary): Devour the Flame no longer puts out Hexflame, and the fire on you drops to 1 stack.",
          "Burning Blood, a boon that R_ooya1 says to always take for this problem.",
          "Lifesteal from gear, such as Plunderer's Purse.",
          "A Priest in the party, or a Priest mercenary when solo.",
        ],
      },
    },
    { nama: t("Di hutan dan level awal", "Forest and early levels"), id: "Class ini lemah sampai sekitar level 4-6. Cari boon Tinder sampai rank 3: serangan dasar pertama langsung mengisi stack sampai penuh, lalu tutup dengan Great Kindling. Hexflame belum perlu di hutan.", en: "The class is weak until around level 4 to 6. Look for the Tinder boon up to rank 3: your first basic attack then fills the stacks right away, and Great Kindling finishes the job. You do not need Hexflame in the forest." },
    {
      nama: t("Boon", "Boons"),
      id: "Urut dari yang paling dicari. Boon lebih menentukan daripada stat di class ini. Kalau memakai Pyre Surge, boon yang memperkuat damage bakar tidak berguna, kecuali Flashpoint.",
      en: "Most wanted first. Boons matter more than stats on this class. With Pyre Surge, boons that improve burn damage do nothing, except Flashpoint.",
      butir: {
        id: [
          "Common: Tinder sampai rank 3 dulu, lalu Kindler's Grip (Great Kindling +10% per rank, sampai +30%), Sawtooth, Warmed Up. Slow Burn untuk Inferno.",
          "Rare: Leaping Flame, Kill Shot, Flashpoint, dan Stoke the Pyre, yang menaikkan batas stack ke 6, atau 8 selama Hexflame.",
          "Cara mendapat Stoke the Pyre: Reliquary menulis syarat Devourer level 5, dan R_ooya1 bilang kamu harus level 5 di dalam run sebelum bisa menandainya. Seorang pemain tetap belum bisa di level itu, dan belum ada yang tahu sebabnya.",
          "Drain Touch (Rare) kalau solo atau belum punya lifesteal.",
          "Relic: Spreading Hex.",
          "Legendary: pertama Free Hexcraft, yang membuat Pyre Sweep dan Witchbrand gratis selama Hexflame. Pemain sering menyebutnya Free Hexmancy. Lalu Undying Pyre supaya kamu tidak mati oleh api sendiri, dan Encore untuk satu skill gratis di awal fight.",
          "Yang dibakar: boon penyembuh teman, dan apa pun yang cuma memperkuat Devour the Flame.",
        ],
        en: [
          "Common: Tinder up to rank 3 first, then Kindler's Grip (Great Kindling +10% per rank, up to +30%), Sawtooth, Warmed Up. Slow Burn for Inferno.",
          "Rare: Leaping Flame, Kill Shot, Flashpoint, and Stoke the Pyre, which raises the stack cap to 6, or 8 during Hexflame.",
          "How to get Stoke the Pyre: the Reliquary lists Devourer level 5 as the condition, and R_ooya1 says you must be level 5 in the run before you can mark it. One player still couldn't at that level, and nobody knows why yet.",
          "Drain Touch (Rare) when solo or without lifesteal.",
          "Relic: Spreading Hex.",
          "Legendary: first Free Hexcraft, which makes Pyre Sweep and Witchbrand free during Hexflame. Players often call it Free Hexmancy. Then Undying Pyre so your own fire doesn't kill you, and Encore for one free skill at the start of a fight.",
          "Burn these: boons that heal allies, and anything that only improves Devour the Flame.",
        ],
      },
      foto: [
        g("devourer-boons-common", "Boon Common: Slow Burn, Tinder, Sawtooth", "Common boons: Slow Burn, Tinder, Sawtooth"),
        g("devourer-stoke-the-pyre", "Stoke the Pyre di Reliquary", "Stoke the Pyre in the Reliquary"),
        g("devourer-boons-rare", "Boon Rare: Stoke the Pyre, Leaping Flame, Kill Shot, Flashpoint", "Rare boons: Stoke the Pyre, Leaping Flame, Kill Shot, Flashpoint"),
        g("devourer-boons-legendary", "Undying Pyre, Eternal Pyre, Spreading Hex, dan Mercy Stroke", "Undying Pyre, Eternal Pyre, Spreading Hex and Mercy Stroke"),
      ],
    },
    {
      nama: "Oath",
      id: "Pilihan yang paling sering dipakai di tiap segel:",
      en: "The most common pick at each seal:",
      butir: {
        id: [
          "Oath III (Dread 15): Backdraft untuk burst, Cinderfall untuk Inferno.",
          "Hybrid versi R_ooya1, 26 Desember, dari I sampai IX: Might, Coven, Cinderfall, Ruin, Anvil, Pyre Glow, Ember, Forge, Pyre Queen.",
          "Oath II (Dread 10): Ash Oath membuat musuh yang terkena Witchburn-mu memberi 5% damage lebih sedikit, atau Oath of the Coven. Tree burst memakai Ash Oath, tree hybrid memakai Coven.",
          "Oath V (Dread 25): Oath of the Anvil untuk angka besar di party, Oath of the Witchfire supaya Hexflame cuma 15 mana. Satu pemain solo memilih Witchfire karena lebih stabil.",
          "Oath VI (Dread 30): Pyre Glow, +3% damage per musuh yang terbakar, sampai 12%.",
          "Oath VII (Dread 40): Oath of the Ember untuk hybrid dan Inferno karena apinya jadi bisa crit, Oath of the Bellows untuk burst.",
          "Oath VIII (Dread 50): Oath of the Forge membuat Great Kindling 15% lebih kuat selama Hexflame. Oath of the Hollow Flame cocok untuk Inferno, karena Devour the Flame cuma memakai separuh Witchburn.",
          "Oath IX (Dread 60): Oath of the Breaker kalau pukulan penutupmu sering ditahan, Oath of the Pyre Queen untuk Inferno.",
        ],
        en: [
          "Oath III (Dread 15): Backdraft for burst, Cinderfall for Inferno.",
          "R_ooya1's hybrid as of 26 December, from I to IX: Might, Coven, Cinderfall, Ruin, Anvil, Pyre Glow, Ember, Forge, Pyre Queen.",
          "Oath II (Dread 10): the Ash Oath makes enemies with your Witchburn deal 5% less damage, or take the Oath of the Coven. The burst tree uses the Ash Oath, the hybrid tree the Coven.",
          "Oath V (Dread 25): Oath of the Anvil for big numbers in a party, Oath of the Witchfire to bring Hexflame down to 15 mana. One solo player prefers Witchfire because it is steadier.",
          "Oath VI (Dread 30): Pyre Glow, +3% damage per burning enemy, up to 12%.",
          "Oath VII (Dread 40): Oath of the Ember for hybrid and Inferno because the fire can then crit, Oath of the Bellows for burst.",
          "Oath VIII (Dread 50): Oath of the Forge makes Great Kindling 15% stronger during Hexflame. Oath of the Hollow Flame suits Inferno, because Devour the Flame then uses only half of the Witchburn.",
          "Oath IX (Dread 60): Oath of the Breaker if your finishing punch keeps getting blocked, Oath of the Pyre Queen for Inferno.",
        ],
      },
      foto: [
        g("devourer-oath-5", "Pilihan Oath V: Anvil atau Witchfire", "Oath V choices: Anvil or Witchfire"),
        g("devourer-oath-7", "Pilihan Oath VII: Bellows atau Ember", "Oath VII choices: Bellows or Ember"),
        g("devourer-oath-9", "Pilihan Oath IX: Breaker atau Pyre Queen", "Oath IX choices: Breaker or Pyre Queen"),
        g("devourer-oath-6", "Pilihan Oath VI: Pyre Glow atau Pyre Heart", "Oath VI choices: Pyre Glow or Pyre Heart"),
      ],
    },
    {
      nama: "Heirloom",
      id: "Pilih menurut skill tree-mu:",
      en: "Pick it to match your skill tree:",
      butir: {
        id: [
          "Bellows Charm (level 10) untuk Great Kindling tanpa keystone. Pukulan penutupnya membakar Witchburn target dua kali sebelum padam, dan Great Kindling jadi 10 mana lebih mahal. Seorang pembuat build menyebutnya wajib, tapi R_ooya1 sudah berhenti memakainya dan lebih memilih Coven Ember.",
          "Coven Ember (level 18) untuk Inferno, dan juga pilihan R_ooya1 untuk build tanpa keystone: damage bakar +25%, tapi habis 1 turn lebih cepat.",
          "Dengan Pyre Surge, R_ooya1 tidak memakai heirloom sama sekali.",
          "Wicker Poppet (level 25) hampir tidak pernah disarankan.",
        ],
        en: [
          "Bellows Charm (level 10) for Great Kindling without a keystone. The finishing punch burns the target's Witchburn twice before putting it out, and Great Kindling costs 10 more mana. One builder calls it a necessity, but R_ooya1 has stopped using it and prefers Coven Ember.",
          "Coven Ember (level 18) for Inferno, and R_ooya1's choice for the build without a keystone too: burn damage +25%, but it ends 1 turn sooner.",
          "With Pyre Surge, R_ooya1 runs no heirloom at all.",
          "Wicker Poppet (level 25) is almost never recommended.",
        ],
      },
      foto: [g("devourer-heirlooms", "Tiga heirloom Devourer: Bellows Charm (level 10), Coven Ember (level 18), Wicker Poppet (level 25)", "The three Devourer heirlooms: Bellows Charm (level 10), Coven Ember (level 18), Wicker Poppet (level 25)", true)],
    },
    {
      nama: "Gear",
      id: "Cari physical damage, crit chance, dan crit damage, lalu max health dan lifesteal untuk bertahan. Senjatanya selalu hammer.",
      en: "Look for physical damage, crit chance and crit damage, then max health and lifesteal to stay alive. The weapon is always a hammer.",
      butir: {
        id: [
          "Hutan: armor Pyrebound atau Hexbrand, dari shop atau markas Devourer.",
          "Hollow: set Ashveil, kata R_ooya1, terutama untuk build yang mengandalkan api. Pilihan lainnya Embersoaked: pukulan penutupnya ikut mengenai musuh di sebelah target sebesar 50%. R_ooya1 tidak menyarankan membuatnya.",
          "Lifesteal: Plunderer's Purse sebagai sabuk. Kalau kamu memilih Warboss Rations, pakai Hollowheart Charm sebagai kalung.",
          "Satu susunan untuk crit: jubah Goblin King, Emerald Ring, dan anting Alphafang, dipadukan dengan Embersoaked.",
          "Shrine of Oaths: Oath of the Fang lebih bagus secara umum, kata seorang pembuat build. Oath of the Sun sesekali memberi ward sekitar 50.",
        ],
        en: [
          "Forest: Pyrebound or Hexbrand armour, from the shop or the Devourer stronghold.",
          "Hollow: the Ashveil set, says R_ooya1, above all for builds that rely on burning. Embersoaked is the other choice: the finishing punch also hits enemies beside the target for 50%. R_ooya1 does not recommend making it.",
          "Lifesteal: Plunderer's Purse as the belt. If you pick Warboss Rations instead, wear Hollowheart Charm as the necklace.",
          "One crit setup: the Goblin King's cloak, Emerald Rings and the Alphafang earring, together with Embersoaked.",
          "Shrine of Oaths: Oath of the Fang is better overall, says one builder. Oath of the Sun gives a ward of about 50 now and then.",
        ],
      },
      foto: [
        g("devourer-hexheart-hammer", "Fabled Hexheart Hammer: selama Hexflame, api di badanmu ikut membakar musuh yang terakhir kamu pukul", "Fabled Hexheart Hammer: during Hexflame, your own burn also burns the enemy you last struck"),
        g("devourer-embersoaked", "Embersoaked Harness, armor untuk Hollow", "Embersoaked Harness, armour for the Hollow"),
        g("devourer-pyrebound", "Pyrebound Wraps, armor untuk hutan", "Pyrebound Wraps, armour for the forest"),
      ],
    },
    { nama: "Dread Relic", id: "Grave Tax, karena menurut para pemain Witchburn jadi bertahan lebih lama. Itu menutup kekurangan Coven Ember. Dread Relic paling pasti didapat dari Dread Champion.", en: "Grave Tax, because players say it makes Witchburn last longer. That makes up for Coven Ember's drawback. The most reliable source of Dread Relics is a Dread Champion." },
    { nama: t("Party", "Party"), id: "Teman terbaik adalah Priest (HP dan mana), Paladin, dan Bard. Bard yang jago bisa menambah stack sampai Great Kindling siap di turn pertama. Sepakati siapa yang memecah ward boss, supaya stack-mu tidak hilang sia-sia.", en: "The best partners are Priest (health and mana), Paladin and Bard. A skilled Bard can add enough stacks to have Great Kindling ready on turn one. Agree on who breaks the boss's ward, so your stacks are not wasted." },
    {
      nama: "Solo",
      id: "Bisa, tapi lebih berat daripada di party. Kebanyakan pemain solo merasa nyaman sampai sekitar Dread 40-50. Ada yang menamatkan Dread 60 dan 70, di atas itu sangat tergantung keberuntungan.",
      en: "It works, but it is harder than in a party. Most solo players feel comfortable up to about Dread 40 to 50. Some have cleared Dread 60 and 70, but above that it comes down to luck.",
      butir: {
        id: [
          "Bawa mercenary Priest, atur ke support, dan pilih jalur Grace. Jalur Judgement untuk damage.",
          "Utamakan Con dan lifesteal. Devour the Flame saja tidak cukup menyembuhkanmu di Dread tinggi.",
          "Sering mati di awal run? Cari lifesteal atau Tinder secepatnya supaya fight cepat selesai, dan jangan pakai vow yang memperkuat musuh.",
          "Di Dread tinggi, seorang pembuat build melewati Chasmjaw dan Murkwyrm kalau tidak bersama party tetapnya.",
        ],
        en: [
          "Bring a Priest mercenary, set it to support and pick the Grace path. The Judgement path is for damage.",
          "Prioritise Con and lifesteal. Devour the Flame alone doesn't heal you enough at high Dread.",
          "Dying early in the run? Get lifesteal or Tinder as soon as possible so fights end quickly, and don't use vows that strengthen enemies.",
          "At high Dread, one builder skips Chasmjaw and Murkwyrm unless their usual party is there.",
        ],
      },
    },
    {
      nama: t("Oath of Apothecary dan armor Ashveil", "The Oath of Apothecary and Ashveil armour"),
      id: "Dua hal yang baru dibahas pemain senior sesudah Christmas Update.",
      en: "Two things veteran players brought up after the Christmas Update.",
      butir: {
        id: [
          "Oath of Apothecary: potion membersihkan Witchburn di badanmu tanpa memakan turn, dan potion mana memungkinkan Hexflame di turn pertama. Paling berguna di party tanpa Priest atau Paladin. Jangan pasang vow Spoiled Supplies bersamanya.",
          "Ashveil Wraps: tiap tick Witchburn-mu punya peluang 25% untuk membakar sekali lagi. Dengan dua bagian set, Devour the Flame memberi ward sebesar 5% max HP.",
        ],
        en: [
          "Oath of Apothecary: a potion clears your own Witchburn without costing a turn, and a mana potion allows Hexflame on turn one. Most useful in a party without a Priest or Paladin. Don't pair it with the Spoiled Supplies vow.",
          "Ashveil Wraps: each tick of your Witchburn has a 25% chance to burn a second time. With two pieces of the set, Devour the Flame gives a ward worth 5% of your max health.",
        ],
      },
      foto: [
        g("devourer-ashveil-wraps", "Ashveil Wraps", "Ashveil Wraps"),
      ],
    },
    {
      nama: t("Kesalahan umum", "Common mistakes"),
      id: "Yang paling sering disesali di chat:",
      en: "The regrets that come up most in chat:",
      butir: {
        id: [
          "Menekan Devour the Flame di tengah fight tanpa Undying Pyre. Hexflame padam dan stack-mu habis.",
          "Memakai Great Kindling waktu stack belum penuh.",
          "Menahan stack terlalu lama. Mulai sekitar Dread 50, boss memasang ward di kisaran 66% dan 33% HP yang sejak New Beginnings memotong Witchburn jadi separuh. Dulu semuanya dihapus. Pakai Great Kindling tepat sebelum itu.",
          "Bermain sebagai tank atau healer. Build lama itu jauh lebih lemah sesudah rework, dan cuma sedikit boon yang membagi penyembuhanmu ke teman. Kata R_ooya1 jangan diandalkan, karena yang dibagi cuma 25%.",
          "Memakai skill tree atau poin Faith dari sebelum 21 Desember.",
        ],
        en: [
          "Pressing Devour the Flame in the middle of a fight without Undying Pyre. Hexflame goes out and your stacks are gone.",
          "Using Great Kindling before the stacks are full.",
          "Holding stacks too long. From about Dread 50, bosses raise a ward at around 66% and 33% health that halves your Witchburn since New Beginnings. It used to wipe all of it. Use Great Kindling just before that.",
          "Playing it as a tank or healer. Those old builds are far weaker since the rework, and only a few boons share your healing with allies. R_ooya1 says not to rely on them, because they pass on just 25%.",
          "Using a skill tree or Faith points from before 21 December.",
        ],
      },
    },
    {
      nama: t("Damage yang wajar", "What damage to expect"),
      id: "Angka dari pemain, 23 sampai 26 Desember, supaya kamu tahu apakah build-mu sudah jalan:",
      en: "Numbers from players, 23 to 26 December, so you can tell whether your build is working:",
      butir: {
        id: [
          "Str penuh tapi belum punya boon yang cocok: Great Kindling sekitar 1.000 sampai 1.200.",
          "Build campuran di akhir run: Great Kindling sekitar 4.000, damage bakar kadang sampai 2.000.",
          "Great Kindling tanpa keystone dengan boon lengkap: biasanya 8.000, dengan 200-450 damage bakar per turn. Kalau semua kartunya dapat, sampai 15.000.",
        ],
        en: [
          "Full Str but no fitting boons yet: Great Kindling for about 1,000 to 1,200.",
          "A mixed build late in a run: Great Kindling for about 4,000, with burn damage sometimes up to 2,000.",
          "Great Kindling without a keystone and with its boons: usually 8,000, with 200 to 450 burn damage per turn. With every card in place, up to 15,000.",
        ],
      },
    },
    { nama: t("Sejak Christmas Update", "Since the Christmas Update"), id: "Hotfix 22 Desember menaikkan damage ayunan Great Kindling dari 2,5 ke 3, dan cooldown-nya jadi 2 turn. Great Kindling juga selalu menyelesaikan semua ayunannya walau targetnya sudah mati. Ada 9 hammer yang bisa didapat, dan gear-nya tidak lagi berbagi dengan Brawler.", en: "The 22 December hotfix raised Great Kindling's swing damage from 2.5 to 3 and set its cooldown to 2 turns. Great Kindling also always finishes its swings, even if the target is already dead. There are 9 hammers to find, and its gear is no longer shared with the Brawler." },
  ],
};

export const brawler = {
  judul: t("Build Brawler", "Brawler build"),
  ket: t(
    "Class pemukul satu target yang bertumpu pada satu pukulan besar, Haymaker. Dari dua panduan yang ditulis sesudah Christmas Update: ashergaming11 (peringkat 3 Brawler menurut screenshot-nya) dan TheYgents, ditambah jawaban mereka untuk pemain lain.",
    "A single-target class built around one big punch, Haymaker. From two guides written after the Christmas Update: ashergaming11 (ranked 3rd Brawler in their own screenshot) and TheYgents, plus their answers to other players.",
  ),
  baris: [
    { nama: t("Cara kerjanya", "How it works"), id: "Kumpulkan Momentum dengan Jab dan Slip Counter, lalu habiskan dengan Haymaker. Makin penuh Momentum, makin besar pukulannya, jadi usahakan selalu penuh. Lemah di pertarungan panjang dan melawan gerombolan. Laba-laba adalah musuh terburuknya.", en: "Build Momentum with Jab and Slip Counter, then spend it with Haymaker. The more Momentum, the bigger the punch, so try to stay at the cap. It is weak in long fights and against groups. Spiders are its worst enemy." },
    {
      nama: t("Fungsi tiap skill", "What each skill does"),
      id: "Batas Momentum normalnya 5. Node Unstoppable menaikkannya ke 7, dan pemain senior menghitung sampai 11 dengan boon Champion dan build yang lengkap.",
      en: "The normal Momentum cap is 5. The Unstoppable node raises it to 7, and veteran players count on up to 11 with the Champion boon and a complete build.",
      butir: {
        id: [
          "Jab: gratis, dua pukulan, untuk menambah Momentum.",
          "Slip Counter: memotong damage serangan berikutnya sebesar 75% dan membalasnya, sekaligus menambah Momentum. Pakai waktu kamu jadi target atau HP-mu tinggal sedikit.",
          "Haymaker: menghabiskan Momentum untuk satu pukulan besar.",
          "Uppercut: pasti crit pada musuh yang Dazed. Ada yang jarang memakainya karena Jab gratis.",
          "Ground Pound: serangan ke semua musuh. Sejak patch 1 Januari 2027 ia menghabiskan semua Momentum-mu, dengan 10 damage dasar ditambah 1,5 per Momentum.",
          "Limitbreaker: untuk sementara Momentum tidak habis, dengan damage sedikit lebih kecil. Pakai secepatnya lawan boss. Mana di turn pertama sering belum cukup: Focus dulu dan pakai di turn kedua, atau ambil Oath of Apothecary supaya potion mana tidak memakan turn.",
        ],
        en: [
          "Jab: free, two hits, builds Momentum.",
          "Slip Counter: cuts the next hit on you by 75% and strikes back, and builds Momentum. Use it when you are targeted or low on health.",
          "Haymaker: spends Momentum on one big punch.",
          "Uppercut: always crits a Dazed enemy. Some rarely use it, because Jab is free.",
          "Ground Pound: hits all enemies. Since the 1 January 2027 patch it spends all your Momentum, with 10 base damage plus 1.5 per Momentum.",
          "Limitbreaker: for a while your Momentum is not spent, at slightly lower damage. Use it as early as you can against bosses. You often lack the mana on turn one: Focus first and use it on turn two, or take the Oath of Apothecary so a mana potion costs no turn.",
        ],
      },
    },
    {
      nama: t("Ground Pound sejak patch 1 Januari 2027", "Ground Pound since the 1 January 2027 patch"),
      id: "Melawan kelompok adalah kelemahan Brawler, dan patch ini memberi jawabannya. Semua build di halaman ini ditulis sebelum patch itu, jadi belum ada yang memakai Ground Pound yang baru.",
      en: "Groups are the Brawler's weak spot, and this patch gives it an answer. Every build on this page was written before the patch, so none of them uses the new Ground Pound yet.",
      butir: {
        id: [
          "Damage dasarnya naik dari 6,5 ke 10, ditambah 1,5 untuk tiap Momentum yang dihabiskan. Dengan 5 Momentum, hitungan kami 17,5 damage dasar ke semua musuh.",
          "Habiskan 3 Momentum atau lebih, dan semua musuh yang kena jadi Dazed. Uppercut pasti crit ke musuh Dazed.",
          "Kamu tetap mendapat 1 Momentum untuk tiap musuh yang kena. Makin banyak musuhnya, makin cepat Momentum-mu terisi lagi.",
          "Dengan Earthshaker, Ground Pound selalu memberi Daze, berapa pun Momentum-mu.",
          "Shake It Off juga dirombak. Menghabiskan 3 Momentum atau lebih menyembuhkan 6% per Momentum dari damage yang kamu terima sejak heal terakhirnya. Dengan 5 Momentum, itu 30%.",
        ],
        en: [
          "Base damage went from 6.5 to 10, plus 1.5 for each Momentum you spend. At 5 Momentum we work that out to 17.5 base damage to every enemy.",
          "Spend 3 or more Momentum and every enemy it hits is Dazed. Uppercut always crits a Dazed enemy.",
          "You still gain 1 Momentum for each enemy it hits. The more enemies there are, the faster your Momentum fills up again.",
          "With Earthshaker, Ground Pound always Dazes, however much Momentum you have.",
          "Shake It Off was reworked too. Spending 3 or more Momentum heals 6% per Momentum of the damage you took since its last heal. At 5 Momentum that is 30%.",
        ],
      },
    },
    {
      nama: t("Urutan skill tree", "Skill tree order"),
      id: "Ikuti nomor 1 sampai 4 di gambar ashergaming11. Simpan juga poin untuk oath tiap kali segel Dread baru terbuka. Keystone Go for Broke dan Stonewall tidak sepadan dengan harganya.",
      en: "Follow numbers 1 to 4 in ashergaming11's picture. Keep points for the oaths too, whenever a new Dread seal opens. The keystones Go for Broke and Stonewall are not worth their cost.",
      langkah: {
        id: [
          "Cabang Combo di kiri: Jab memberi lebih banyak Momentum dan sulit dihindari musuh.",
          "Cabang Heavy di kiri atas, sampai Unstoppable.",
          "Cabang Slip di kanan atas, sampai Rope-a-Dope. Slip Counter jadi membalas dua kali, sangat membantu untuk solo.",
          "Cabang Last Round di kanan bawah: Overtime dan Answer the Bell.",
        ],
        en: [
          "The Combo branch on the left: Jab gives more Momentum and is harder to dodge.",
          "The Heavy branch at the top left, up to Unstoppable.",
          "The Slip branch at the top right, up to Rope-a-Dope. Slip Counter then strikes back twice, which helps a lot when solo.",
          "The Last Round branch at the bottom right: Overtime and Answer the Bell.",
        ],
      },
      foto: [
        g("brawler-tree", "Urutan cabang 1 sampai 4 dari ashergaming11. Coretan hitam dibuat penulisnya", "Branch order 1 to 4 by ashergaming11. The black marks were made by the author", true),
        g("brawler-tree-full", "Skill tree 44 poin di Dread 70 dengan 9 oath terisi", "A 44-point skill tree at Dread 70 with all 9 oaths sworn", true),
        g("brawler-tree-tempo", "Tree lain dari utasnya, 28 Desember. Urutannya Combo, Heavy, Tempo, Slip, lalu Last Round", "Another tree from the thread, 28 December. The order is Combo, Heavy, Tempo, Slip, then Last Round", true),
      ],
    },
    {
      nama: t("Build satu pukulan Haymaker, 31 Desember", "One-hit Haymaker build, 31 December"),
      id: "O_Pinguim0 membagikan build ini tidak lama sesudah New Beginnings, jadi pengalamannya sebagian besar dari sebelum update. Screenshot-nya menunjukkan satu Haymaker sebesar 5.045 damage.",
      en: "O_Pinguim0 shared this build shortly after New Beginnings, so most of the experience behind it is from before the update. The author's screenshot shows a single Haymaker for 5,045 damage.",
      butir: {
        id: [
          "Stat: 3:1 Str dan Con di party, tergantung timnya. Solo 2:1, atau kebalikannya.",
          "Boon Legendary: Champion dan Prizefighter.",
          "Boon Rare: Tight Guard, Combo Breaker, dan Showboat. Drain Touch untuk bertahan, karena pukulan besar menyembuhkan banyak HP.",
          "Corner Man dan Counter Rhythm membantu mengisi Momentum lebih cepat.",
          "Gear: kejar crit chance. Penulisnya memakai set Alpha, Emerald Ring, dan helm dengan crit tertinggi. Armor-nya set Moonlit di akhir run.",
        ],
        en: [
          "Stats: 3:1 Str and Con in a party, depending on the team. Solo 2:1, or the reverse.",
          "Legendary boons: Champion and Prizefighter.",
          "Rare boons: Tight Guard, Combo Breaker and Showboat. Drain Touch to survive, because big hits heal a lot of health.",
          "Corner Man and Counter Rhythm help you build Momentum faster.",
          "Gear: go for crit chance. The author wears the Alpha set, Emerald Rings and the helmet with the most crit. The armour is the Moonlit set late in a run.",
        ],
      },
      foto: [g("brawler-tree-haymaker", "Skill tree O_Pinguim0, dengan 9 oath terisi", "O_Pinguim0's skill tree, with all 9 oaths sworn", true)],
    },
    {
      nama: t("Ras", "Race"),
      id: "Hellsworn paling disarankan. Sesudahnya Wyrmkin, Runeborn, Revenant, dan Felari. Untuk solo lawan Ember Eater, pakai Revenant.",
      en: "Hellsworn is the top pick. After that Wyrmkin, Runeborn, Revenant and Felari. For the solo fight against the Ember Eater, use Revenant.",
    },
    { nama: t("Stat", "Stats"), id: "2 Str untuk setiap 1 Con sampai sekitar 12 Con, sisanya Str, kalau ada tank lain atau Priest yang bagus di timmu. Di akhir run, ashergaming11 ingin punya 12 sampai 20 Con. Kalau solo, balik jadi 1 Str untuk setiap 2 Con. Dex dulu disebut stat jebakan oleh ashergaming11 pada 24 Desember. Sejak New Beginnings, Slip Counter naik dengan Dex, dan seorang pemain menyarankan 15 Dex. Usahakan punya minimal 9 Con sebelum Oriel.", en: "2 Str for every 1 Con until about 12 Con, the rest into Str, if your team has another tank or a good Priest. By the end of a run, ashergaming11 wants 12 to 20 Con. For solo, reverse it to 1 Str for every 2 Con. ashergaming11 called Dex a bait stat on 24 December. Since New Beginnings, Slip Counter scales with Dex, and one player suggests 15 Dex. Try to have at least 9 Con before Oriel." },
    {
      nama: t("Urutan skill lawan musuh biasa", "Skill order in normal fights"),
      id: "Kalau kamu yang sedang diincar, dahulukan Slip Counter.",
      en: "If you are the one being targeted, use Slip Counter first.",
      langkah: { id: ["Jab.", "Slip Counter.", "Haymaker begitu Momentum penuh.", "Ulangi."], en: ["Jab.", "Slip Counter.", "Haymaker as soon as Momentum is full.", "Repeat."] },
    },
    {
      nama: t("Urutan skill lawan boss", "Skill order against bosses"),
      id: "Pukul sekuat mungkin di awal, karena Brawler kalah di pertarungan panjang.",
      en: "Hit as hard as you can early on, because the Brawler loses long fights.",
      langkah: { id: ["Limitbreaker di turn pertama.", "Haymaker.", "Slip Counter.", "Haymaker.", "Uppercut.", "Haymaker."], en: ["Limitbreaker on turn one.", "Haymaker.", "Slip Counter.", "Haymaker.", "Uppercut.", "Haymaker."] },
    },
    {
      nama: t("Boon", "Boons"),
      id: "Daftar ashergaming11, ditambah jawaban di utasnya.",
      en: "ashergaming11's list, plus the answers in the thread.",
      butir: {
        id: [
          "Common: Warmed Up, Whetstone Oil, Callused Hands, Payback, Loaded Glove, Keep Swinging, Crowd Pleaser, Thickened Skin.",
          "Rare: Bounty Hunter, Fracture, Sweeping Blow, Thornmail, Shoulder to Shoulder. Drain Touch kalau kamu belum punya penyembuhan sama sekali.",
          "Relic: Wildgrowth, Over the Limit, dan Rootpulse (dibeli dengan Rune).",
          "Legendary: Champion, Title Fight, Prizefighter, Juggernaut, Relentless, Encore.",
          "Knockout (terbuka di Brawler level 20): Haymaker ke musuh Dazed pasti crit. Baru muncul di pilihan kalau kamu sudah punya Loaded Glove dan Dirty Boxing di run yang sama.",
          "Jangan bergantung pada Knockout. Menurut dua pemain, boon ini mestinya tidak bisa didapat lagi: sisa masa tes yang lolos ke versi rilis. Mereka mengira akan segera ditambal. Per 26 Desember masih bisa didapat, dan belum ada catatan resminya.",
          "Showboat terutama untuk Brawler yang jadi tank, karena menarik perhatian musuh. Untuk solo ashergaming11 juga menilainya lumayan, karena kamu mendapat ward 5% max HP.",
        ],
        en: [
          "Common: Warmed Up, Whetstone Oil, Callused Hands, Payback, Loaded Glove, Keep Swinging, Crowd Pleaser, Thickened Skin.",
          "Rare: Bounty Hunter, Fracture, Sweeping Blow, Thornmail, Shoulder to Shoulder. Drain Touch if you have no healing at all.",
          "Relic: Wildgrowth, Over the Limit, and Rootpulse (bought with Runes).",
          "Legendary: Champion, Title Fight, Prizefighter, Juggernaut, Relentless, Encore.",
          "Knockout (unlocks at Brawler level 20): Haymaker on a Dazed enemy always crits. It only shows up once you have Loaded Glove and Dirty Boxing in the same run.",
          "Don't rely on Knockout. Two players say you should not be able to get it anymore: a leftover from testing that slipped into the release version. They expect a patch soon. As of 26 December you can still get it, and there is no official note about it.",
          "Showboat is mainly for a Brawler who tanks, because it draws the enemy's attention. ashergaming11 also calls it decent for solo, where it gives you a ward of 5% of your max health.",
        ],
      },
      foto: [
        g("brawler-knockout", "Boon Knockout dan boon yang cocok dengannya", "The Knockout boon and what it pairs with"),
        g("brawler-boons-rare", "Boon Rare: Showboat, Clinch, Combo", "Rare boons: Showboat, Clinch, Combo"),
        g("brawler-boons-relic", "Flurry, Tight Guard, Second Wave, Over the Limit", "Flurry, Tight Guard, Second Wave, Over the Limit"),
      ],
    },
    {
      nama: "Oath",
      id: "Yang paling terasa, dari Oath III sampai VII:",
      en: "The ones you notice most, from Oath III to VII:",
      butir: {
        id: [
          "Oath III: Glass Jaw, memperkuat Uppercut.",
          "Oath V (Dread 25): Oath of the Knockout. Haymaker jadi 4 sampai 5% lebih kuat untuk setiap Momentum, menurut ashergaming11.",
          "Oath VI (Dread 30): Heavyweight. Semua skill jadi 4 sampai 5% lebih kuat untuk setiap Momentum. Ini oath yang paling disarankan ashergaming11.",
          "Oath VII (Dread 40), solo: Oath of the Cutman, karena Slip Counter jadi menyembuhkanmu.",
          "Oath VII di party: Oath of the Haymaker, untuk crit. Di sana sudah ada teman yang menjaga HP-mu.",
        ],
        en: [
          "Oath III: Glass Jaw, which improves Uppercut.",
          "Oath V (Dread 25): Oath of the Knockout. Haymaker gets 4 to 5% stronger for every Momentum, according to ashergaming11.",
          "Oath VI (Dread 30): Heavyweight. Every skill gets 4 to 5% stronger for each Momentum. This is the oath ashergaming11 recommends most.",
          "Oath VII (Dread 40), solo: Oath of the Cutman, because Slip Counter then heals you.",
          "Oath VII in a party: Oath of the Haymaker, for the crits. There you have allies to keep you healthy.",
        ],
      },
    },
    {
      nama: "Gear",
      id: "Dua yang wajib menurut ashergaming11: Grizzleclaw Gauntlet, karena Haymaker ikut mengenai musuh di sebelah target sebesar 40%, dan armor Tuskbreaker, yang menambah damage Haymaker per Momentum. Untuk boss, ganti ke senjata Plunderer's. Lengkapi dengan Emerald atau Ruby Ring, anting Nightshade atau Alphafang, dan Highwayman Hat. Di Hollow, pakai armor Crayback.",
      en: "ashergaming11's two must-haves: the Grizzleclaw Gauntlet, because Haymaker also hits the enemy beside the target for 40%, and Tuskbreaker armour, which adds Haymaker damage per Momentum. For bosses, switch to the Plunderer's weapon. Add Emerald or Ruby Rings, Nightshade or Alphafang earrings and the Highwayman Hat. In the Hollow, wear Crayback armour.",
      foto: [g("brawler-grizzleclaw", "Grizzleclaw Gauntlet dengan efek Swipe", "Grizzleclaw Gauntlet with its Swipe effect")],
    },
    {
      nama: "Heirloom",
      id: "Loaded Wraps (level 10, 350 Rune) membuat Haymaker lebih mudah memberi Daze, jadi cocok dengan Knockout. Sparring Pads (level 18, 600 Rune) untuk party, karena Slip Counter ikut melindungi teman yang paling terluka. Champion's Belt terbuka di level 25 dan masih diperdebatkan, karena cooldown Limitbreaker jadi lebih lama. Seorang Brawler senior tidak memakai heirloom sama sekali waktu solo.",
      en: "Loaded Wraps (level 10, 350 Runes) makes it easier for Haymaker to Daze, so it goes well with Knockout. Sparring Pads (level 18, 600 Runes) is for parties, because Slip Counter also protects your most wounded ally. Champion's Belt unlocks at level 25 and is disputed, because Limitbreaker's cooldown gets longer. One veteran Brawler uses no heirloom at all when alone.",
      foto: [g("brawler-heirlooms", "Tiga heirloom Brawler dan syarat levelnya", "The three Brawler heirlooms and their level requirements", true)],
    },
    { nama: "Solo", id: "Paling enak bertiga atau berdua. Kalau tetap solo, isi Con lebih banyak, ambil cabang Slip lebih dulu, dan selalu simpan Slip Counter untuk serangan besar. TheYgents menyarankan bisa menamatkan Dread 10 solo dulu sebelum mengambil cabang berikutnya.", en: "It plays best in a group of two or three. If you still go solo, put more into Con, take the Slip branch earlier, and always keep Slip Counter for the big hits. TheYgents suggests clearing Dread 10 solo first, before taking the next branches." },
    {
      nama: t("Kapan Brawler paling kuat", "When the Brawler is strongest"),
      id: "Kata beberapa pemain, antara Dread 25 dan 50, dan oath di Dread 30 adalah titik baliknya. Sebelum itu terasa berat, sesudah itu damage-nya mulai tertinggal. Sebagai patokan, satu Haymaker dengan Momentum penuh rata-rata 1.000 damage, atau 3.000 kalau crit.",
      en: "Several players say between Dread 25 and 50, with the Dread 30 oath as the turning point. Before that it is hard going, and after it the damage starts to fall behind. As a guide, one Haymaker at full Momentum averages 1,000 damage, or 3,000 with a crit.",
    },
    {
      nama: t("Solo lawan Ember Eater (membuka Devourer)", "Solo against the Ember Eater (unlocking Devourer)"),
      id: "Cara ashergaming11 mengalahkan boss pembuka Devourer sendirian, dibagikan 25 Desember. Dia bilang separuhnya keberuntungan, jadi siapkan diri untuk mengulang beberapa kali.",
      en: "How ashergaming11 beat the Devourer unlock boss alone, shared on 25 December. They say half of it is luck, so be ready to restart a few times.",
      langkah: {
        id: [
          "Turn pertama: Jab.",
          "Slip Counter.",
          "Haymaker, lalu ulangi ketiganya bergantian.",
          "Begitu Ember Eater memakai Hexflame Guard, pakai Slip Counter. Dia pasti menyerang sesudah itu, jadi kamu dapat balasan dan Momentum gratis.",
        ],
        en: [
          "Turn one: Jab.",
          "Slip Counter.",
          "Haymaker, then keep rotating the three.",
          "When the Ember Eater uses Hexflame Guard, use Slip Counter. It attacks right after, so you get a free counter and free Momentum.",
        ],
      },
      butir: {
        id: [
          "Dia menunggu di Hedgewood, di Grimwood. Temui dia sebelum ultimate-mu, Limitbreaker, terbuka. ashergaming11 masih level 7 di run itu, dengan 12 Str, 14 Con, dan 105 HP.",
          "Habisi secepat mungkin. Kalau fight-nya berlarut, serangan palunya akan membunuhmu.",
          "Siapkan Deck of Fortune dan ras Revenant, yang bisa bangkit sekali per zona. Sejak New Beginnings varian Vengeful harus membunuh musuh dalam 2 turn sesudah bangkit, kalau tidak kamu tetap mati. Saran ini ditulis sebelum perubahan itu. Lifesteal membantu, tapi tidak wajib.",
          "Cari Stubborn: peluang 8% menepis efek buruk. Api Ember Eater termasuk efek buruk, dan heal-nya datang dari situ.",
          "Jangan pilih vow yang menambah damage musuh. Kalau mau membawa potion, ganti Spoiled Supplies dengan Troll's Toll.",
          "Sesudah menang, tekan V dan pastikan Devourer sudah terbuka. Banyak pemain bilang run-nya tidak perlu ditamatkan. ashergaming11 lebih hati-hati dan mengakhiri run dari api unggun.",
          "Run-nya sendiri harus Dread 25. ashergaming11 menyarankan sudah menamatkan Dread 30. Pemain lain berhasil waktu baru menamatkan Dread 20, tanpa Deck of Fortune, dan ada juga yang menang dengan bantuan merc.",
        ],
        en: [
          "It waits at the Hedgewood in the Grimwood. Meet it before your ultimate, Limitbreaker, opens. ashergaming11 was still level 7 in that run, with 12 Str, 14 Con and 105 health.",
          "Finish it as fast as you can. If the fight drags on, its hammer attack will kill you.",
          "Bring the Deck of Fortune and the Revenant race, which can revive once per zone. Since New Beginnings the Vengeful variant must kill something within 2 turns of reviving or you still die. This advice was written before that change. Lifesteal helps, but you don't need it.",
          "Look for Stubborn: an 8% chance to shrug off a harmful effect. The Ember Eater's flames are one, and it heals from them.",
          "Don't take vows that raise enemy damage. If you want to carry potions, swap Spoiled Supplies for Troll's Toll.",
          "After you win, press V and check that the Devourer is unlocked. Many players say you don't have to finish the run. ashergaming11 plays it safe and ends the run from the campfire.",
          "The run itself has to be Dread 25. ashergaming11 suggests having cleared Dread 30. Another player did it with only Dread 20 cleared and no Deck of Fortune, and someone else won with the help of a merc.",
        ],
      },
      foto: [
        g("brawler-ember-tree", "Skill tree ashergaming11 untuk fight ini. Oath of the Cutman dan sesudahnya tidak wajib", "ashergaming11's skill tree for this fight. Oath of the Cutman and the ones after it are optional", true),
        g("brawler-ember-vows", "Vow yang dipakai di Dread 25. Yang menyala adalah yang dipilih", "The vows used at Dread 25. The lit ones are chosen", true),
        g("brawler-ember-stats", "Stat di level 7. HP-nya 0 karena run-nya sudah selesai", "Stats at level 7. Health is 0 because the run was over"),
      ],
    },
    { nama: t("Sejak Christmas Update", "Since the Christmas Update"), id: "Brawler tidak lagi berbagi gear dengan Devourer. Sejak 16 Desember, Momentum juga terkumpul dari pukulan yang ditahan efek seperti Ward, misalnya Decoy dan Wayside Ward. Loaded Glove sekarang memberi mana, bukan damage Haymaker seperti di panduan lama, kata seorang pemain.", en: "The Brawler no longer shares gear with the Devourer. Since 16 December, Momentum also builds from hits stopped by Ward-style effects, such as Decoy and Wayside Ward. Loaded Glove now gives mana, not Haymaker damage as in older guides, one player says." },
  ],
};
