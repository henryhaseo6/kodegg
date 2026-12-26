// Build Devourer dan Brawler untuk halaman panduan Grimwilds. Bahan: utas #builds "Laced turkish kebab Devourer
// build" (R_ooya1), "super secret Mongolian devourer build", "To all Brawler mains out there" (TheYgents), dan
// "For the wanna be Brawlers to devourer" (ashergaming11), semuanya sesudah Christmas Update kecuali disebut lain.
// Teks efek diambil dari tooltip di screenshot pemain, sisanya pendapat pemain. Tak ada yang diuji di dalam game.
import { g, t } from "./grimwilds-gambar.mjs";

export const devourer = {
  judul: t("Build Devourer", "Devourer build"),
  ket: t(
    "Subclass Brawler yang dirombak total di Christmas Update. Sekarang class penyerang dengan hammer yang cuma butuh Strength, jadi build tank atau healer lama tidak berlaku lagi. Isinya dari panduan R_ooya1 dan obrolan para pemain Devourer, 21 sampai 26 Desember. Angka efeknya dari tooltip di dalam game.",
    "The Brawler subclass, rebuilt from scratch in the Christmas Update. It is now a hammer-wielding damage class that only needs Strength, so old tank and healer builds no longer work. This comes from R_ooya1's guide and the Devourer players' chat, 21 to 26 December. Effect numbers come from in-game tooltips.",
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
      id: "Nomor tombolnya sama dengan urutan di gambar.",
      en: "The key numbers match the picture.",
      butir: {
        id: [
          "Hex Swing (gratis): serangan dasar, memberi 2 Witchburn.",
          "Witchbrand (gratis): memberi Witchburn ke satu musuh dan bisa melompat ke musuh lain.",
          "Pyre Sweep (gratis): memberi Witchburn ke semua musuh. Ini alat utama melawan gerombolan.",
          "Great Kindling (10 mana): mengayun sekali per stack Witchburn, lalu satu pukulan penutup. Apinya terbakar sekali lagi, lalu padam.",
          "Devour the Flame (15 mana): menyerap Witchburn jadi HP, tapi memadamkan Hexflame-mu. Kebanyakan pemain jarang memakainya.",
          "Hexflame (25 mana): ultimate. Damage dan batas stack naik, tapi kamu ikut terbakar.",
        ],
        en: [
          "Hex Swing (free): the basic attack, applies 2 Witchburn.",
          "Witchbrand (free): puts Witchburn on one enemy and can leap to others.",
          "Pyre Sweep (free): puts Witchburn on every enemy. This is your main tool against groups.",
          "Great Kindling (10 mana): swings once per Witchburn stack, then finishes with a punch. The fire burns once more, then goes out.",
          "Devour the Flame (15 mana): turns Witchburn into health, but puts out your Hexflame. Most players rarely use it.",
          "Hexflame (25 mana): the ultimate. Your damage and the stack cap go up, but you burn as well.",
        ],
      },
      foto: [g("devourer-skill-bar", "Bar skill Devourer. Dragon's Breath di tombol 2 adalah skill ras Wyrmkin, bukan skill class", "The Devourer skill bar. Dragon's Breath on key 2 is a Wyrmkin race skill, not a class skill", true)],
    },
    {
      nama: t("Pilih jalur", "Pick a path"),
      id: "Skill tree-nya punya dua sisi, dan mengambil satu keystone mengunci yang lain. Untuk pemain baru dan solo, saran yang paling sering muncul adalah hybrid tanpa keystone.",
      en: "The skill tree has two sides, and taking one keystone locks the other. For new and solo players, the most common advice is a hybrid without a keystone.",
      butir: {
        id: [
          "Hybrid: ambil node Great Kindling di kanan, ditambah beberapa node bakar dan crit di kiri. Paling aman untuk naik level.",
          "Pyrebreaker (keystone Pyre Surge): tiap ayunan Great Kindling +2 damage, tapi Witchburn tidak lagi memberi damage sendiri. Kuat melawan boss, lemah melawan gerombolan. Ambil kalau teman satu tim sudah mengurus gerombolannya.",
          "Inferno (keystone Plaguefire): damage bertahap untuk gerombolan. R_ooya1 menyarankan jalur ini baru dipakai sesudah punya Oath VII.",
        ],
        en: [
          "Hybrid: take the Great Kindling nodes on the right, plus a few burn and crit nodes on the left. The safest way to level.",
          "Pyrebreaker (Pyre Surge keystone): each Great Kindling swing deals +2 damage, but Witchburn no longer deals damage on its own. Strong against bosses, weak against groups. Take it when your teammates already handle the groups.",
          "Inferno (Plaguefire keystone): damage over time for groups. R_ooya1 only recommends it once you have Oath VII.",
        ],
      },
      foto: [
        g("devourer-tree-hybrid", "Skill tree hybrid dari utas R_ooya1, tanpa keystone. Node yang menyala adalah yang diambil", "Hybrid skill tree from R_ooya1's thread, without a keystone. Lit nodes are the ones taken", true),
        g("devourer-tree-burst", "Skill tree Pyrebreaker milik R_ooya1 dengan 9 oath terisi", "R_ooya1's Pyrebreaker skill tree with all 9 oaths sworn", true),
        g("devourer-tree-dot", "Skill tree Inferno milik R_ooya1", "R_ooya1's Inferno skill tree", true),
        g("devourer-pyre-surge", "Keystone Pyre Surge", "The Pyre Surge keystone"),
      ],
    },
    {
      nama: t("Node yang dicari", "Nodes to look for"),
      id: "Tidak ada pemain yang menulis urutan node satu per satu, jadi ini node yang paling sering ada di build mereka.",
      en: "No player wrote down a node-by-node order, so these are the nodes that show up most in their builds.",
      butir: {
        id: [
          "Hammerfall: kill pertama Great Kindling di tiap pertarungan mengembalikan cooldown-nya. Habisi musuh kecil dulu, lalu hantam yang besar.",
          "Banked Fire: Great Kindling selalu mengayun minimal 3 kali.",
          "Heavy Kindling: damage tiap ayunan 4, dari 3.",
          "Live Coals: Great Kindling menyisakan 2 Witchburn di targetnya.",
          "Afterburn: Witchbrand berikutnya gratis sesudah memadamkan 4 stack atau lebih.",
          "Pyrebreaker: rangkaian penuh Great Kindling ditutup pukulan yang pasti crit.",
          "Cabang Wayfarer di bawah: tempat membakar dan mengganti kartu boon. Banyak yang menyebutnya wajib, karena boon Devourer penuh kartu penyembuhan yang tidak lagi berguna.",
        ],
        en: [
          "Hammerfall: the first Great Kindling kill each fight resets its cooldown. Finish a small enemy first, then hit the big one.",
          "Banked Fire: Great Kindling always swings at least 3 times.",
          "Heavy Kindling: each swing deals 4 damage, up from 3.",
          "Live Coals: Great Kindling leaves 2 Witchburn on its target.",
          "Afterburn: your next Witchbrand is free after putting out 4 or more stacks.",
          "Pyrebreaker: a full Great Kindling flurry ends in a punch that always crits.",
          "The Wayfarer branch at the bottom: this is where you burn and redraw boon cards. Many call it a must, because the Devourer's boon pool is full of healing cards that no longer help.",
        ],
      },
    },
    { nama: t("Ras", "Race"), id: "Hellsworn untuk damage murni kalau ada Priest atau timnya besar. Kitsune atau Cerythian untuk solo dan duo, karena lebih tahan. Beberapa pemain mengingatkan bahwa ras cuma bonus kecil: ras biasa pun sudah menamatkan Dread 84.", en: "Hellsworn for pure damage when you have a Priest or a bigger team. Kitsune or Cerythian for solo and duo, because they last longer. Several players point out that race is a small bonus: common races have cleared Dread 84." },
    { nama: t("Stat", "Stats"), id: "Di hutan, 2 Str untuk setiap 1 Con. Di Hollow dibalik, 1 Str untuk setiap 2 Con. Kalau selalu ditemani Priest, Str boleh lebih banyak. Build Inferno bisa menambah sekitar 10 Dex supaya apinya bisa crit. Jangan isi Faith sama sekali.", en: "In the forest, 2 Str for every 1 Con. In the Hollow, reverse it to 1 Str for every 2 Con. With a Priest at your side you can keep more Str. Inferno builds can add about 10 Dex so the fire can crit. Put nothing into Faith." },
    {
      nama: t("Urutan skill", "Skill order"),
      id: "Untuk musuh yang tahan lama, dari Hollow ke atas:",
      en: "Against tougher enemies, from the Hollow onwards:",
      langkah: {
        id: ["Focus, atau minum mana potion.", "Hexflame.", "Witchbrand ke target utama.", "Great Kindling waktu stack-nya penuh.", "Pyre Sweep untuk mengisi ulang semua musuh.", "Ulangi dari Witchbrand."],
        en: ["Focus, or drink a mana potion.", "Hexflame.", "Witchbrand on the main target.", "Great Kindling once the stacks are full.", "Pyre Sweep to refill every enemy.", "Repeat from Witchbrand."],
      },
    },
    { nama: t("Di hutan dan level awal", "Forest and early levels"), id: "Class ini lemah sampai sekitar level 4-6. Cari boon Tinder sampai rank 3: serangan dasar pertama langsung mengisi stack sampai penuh, lalu tutup dengan Great Kindling. Hexflame belum perlu di hutan.", en: "The class is weak until around level 4 to 6. Look for the Tinder boon up to rank 3: your first basic attack then fills the stacks right away, and Great Kindling finishes the job. You do not need Hexflame in the forest." },
    {
      nama: t("Boon", "Boons"),
      id: "Urut dari yang paling dicari. Kalau memakai Pyre Surge, boon yang memperkuat damage bakar tidak berguna, kecuali Flashpoint.",
      en: "Most wanted first. With Pyre Surge, boons that improve burn damage do nothing, except Flashpoint.",
      butir: {
        id: [
          "Common: Tinder dulu, lalu Kindler's Grip, Sawtooth, Warmed Up. Slow Burn untuk Inferno.",
          "Rare: Flashpoint, Stoke the Pyre, Leaping Flame, Kill Shot. Ambil Drain Touch kalau belum punya lifesteal.",
          "Relic: Spreading Hex.",
          "Legendary: Undying Pyre supaya tidak mati oleh api sendiri, Encore untuk satu skill gratis di awal pertarungan.",
          "Yang dibakar: boon penyembuh teman, dan apa pun yang memperkuat Devour the Flame.",
        ],
        en: [
          "Common: Tinder first, then Kindler's Grip, Sawtooth, Warmed Up. Slow Burn for Inferno.",
          "Rare: Flashpoint, Stoke the Pyre, Leaping Flame, Kill Shot. Take Drain Touch if you have no lifesteal yet.",
          "Relic: Spreading Hex.",
          "Legendary: Undying Pyre so your own fire doesn't kill you, Encore for one free skill at the start of a fight.",
          "Burn these: boons that heal allies, and anything that only improves Devour the Flame.",
        ],
      },
      foto: [
        g("devourer-boons-common", "Boon Common: Slow Burn, Tinder, Sawtooth", "Common boons: Slow Burn, Tinder, Sawtooth"),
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
          "Oath V (Dread 25): Oath of the Anvil untuk angka besar di party, Oath of the Witchfire supaya Hexflame cuma 15 mana. Satu pemain solo memilih Witchfire karena lebih stabil.",
          "Oath VI (Dread 30): Pyre Glow, +3% damage per musuh yang terbakar, sampai 12%.",
          "Oath VII (Dread 40): Oath of the Ember untuk hybrid dan Inferno karena apinya jadi bisa crit, Oath of the Bellows untuk burst.",
          "Oath IX (Dread 60): Oath of the Breaker kalau pukulan penutupmu sering ditahan, Oath of the Pyre Queen untuk Inferno.",
        ],
        en: [
          "Oath III (Dread 15): Backdraft for burst, Cinderfall for Inferno.",
          "Oath V (Dread 25): Oath of the Anvil for big numbers in a party, Oath of the Witchfire to bring Hexflame down to 15 mana. One solo player prefers Witchfire because it is steadier.",
          "Oath VI (Dread 30): Pyre Glow, +3% damage per burning enemy, up to 12%.",
          "Oath VII (Dread 40): Oath of the Ember for hybrid and Inferno because the fire can then crit, Oath of the Bellows for burst.",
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
      id: "Tergantung jalurnya. Untuk burst dengan Pyre Surge, R_ooya1 tidak memakai heirloom sama sekali. Untuk hybrid dan Inferno, paling banyak yang memakai Coven Ember: damage bakar +25%, tapi habis 1 turn lebih cepat. Wicker Poppet hampir tidak pernah disarankan.",
      en: "It depends on the path. For burst with Pyre Surge, R_ooya1 runs no heirloom at all. For hybrid and Inferno, most players use Coven Ember: burn damage +25%, but it ends 1 turn sooner. Wicker Poppet is almost never recommended.",
      foto: [g("devourer-heirlooms", "Tiga heirloom Devourer: Bellows Charm (level 10), Coven Ember (level 18), Wicker Poppet (level 25)", "The three Devourer heirlooms: Bellows Charm (level 10), Coven Ember (level 18), Wicker Poppet (level 25)", true)],
    },
    {
      nama: "Gear",
      id: "Cari physical damage, crit chance, dan crit damage, lalu max health dan lifesteal untuk bertahan. Senjatanya selalu hammer. Di hutan, armor Pyrebound atau Hexbrand (dari shop atau markas Devourer). Di Hollow ganti ke Embersoaked: pukulan penutupnya ikut mengenai musuh di sebelah target sebesar 50%.",
      en: "Look for physical damage, crit chance and crit damage, then max health and lifesteal to stay alive. The weapon is always a hammer. In the forest, wear Pyrebound or Hexbrand armour (from the shop or the Devourer stronghold). In the Hollow, switch to Embersoaked: the finishing punch also hits enemies beside the target for 50%.",
      foto: [
        g("devourer-hexheart-hammer", "Fabled Hexheart Hammer: selama Hexflame, api di badanmu ikut membakar musuh yang terakhir kamu pukul", "Fabled Hexheart Hammer: during Hexflame, your own burn also burns the enemy you last struck"),
        g("devourer-embersoaked", "Embersoaked Harness, armor untuk Hollow", "Embersoaked Harness, armour for the Hollow"),
        g("devourer-pyrebound", "Pyrebound Wraps, armor untuk hutan", "Pyrebound Wraps, armour for the forest"),
      ],
    },
    { nama: "Dread Relic", id: "Grave Tax, karena menurut para pemain Witchburn jadi bertahan lebih lama. Itu menutup kekurangan Coven Ember. Dread Relic paling pasti didapat dari Dread Champion.", en: "Grave Tax, because players say it makes Witchburn last longer. That makes up for Coven Ember's drawback. The most reliable source of Dread Relics is a Dread Champion." },
    { nama: t("Party", "Party"), id: "Teman terbaik adalah Priest (HP dan mana), Paladin, dan Bard. Bard yang jago bisa menambah stack sampai Great Kindling siap di turn pertama. Sepakati siapa yang memecah ward boss, supaya stack-mu tidak hilang sia-sia.", en: "The best partners are Priest (health and mana), Paladin and Bard. A skilled Bard can add enough stacks to have Great Kindling ready on turn one. Agree on who breaks the boss's ward, so your stacks are not wasted." },
    { nama: "Solo", id: "Pemain yang bermain solo hampir selalu membawa mercenary Priest dengan jalur support, dan merasa nyaman sampai sekitar Dread 40-50. Ada yang menamatkan Dread 60 dan 70, tapi di atas itu sangat tergantung keberuntungan. Utamakan Con dan lifesteal, dan jangan memakai Hexflame kalau lifesteal-mu masih kecil.", en: "Solo players almost always bring a Priest mercenary on a support path, and feel comfortable up to about Dread 40 to 50. Some have cleared Dread 60 and 70, but above that it comes down to luck. Prioritise Con and lifesteal, and don't cast Hexflame while your lifesteal is low." },
    {
      nama: t("Kesalahan umum", "Common mistakes"),
      id: "Yang paling sering disesali di chat:",
      en: "The regrets that come up most in chat:",
      butir: {
        id: [
          "Menekan Devour the Flame di tengah pertarungan. Hexflame padam dan stack-mu habis.",
          "Memakai Great Kindling waktu stack belum penuh.",
          "Menahan stack terlalu lama. Mulai sekitar Dread 50, boss memasang ward di kisaran 66% dan 33% HP yang menghapus semua Witchburn. Pakai Great Kindling tepat sebelum itu.",
          "Memakai skill tree atau poin Faith dari sebelum 21 Desember.",
        ],
        en: [
          "Pressing Devour the Flame in the middle of a fight. Hexflame goes out and your stacks are gone.",
          "Using Great Kindling before the stacks are full.",
          "Holding stacks too long. From about Dread 50, bosses raise a ward at around 66% and 33% health that wipes all Witchburn. Use Great Kindling just before that.",
          "Using a skill tree or Faith points from before 21 December.",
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
      id: "Batas Momentum normalnya 5. Node Unstoppable menaikkannya ke 7.",
      en: "The normal Momentum cap is 5. The Unstoppable node raises it to 7.",
      butir: {
        id: [
          "Jab: gratis, dua pukulan, untuk menambah Momentum.",
          "Slip Counter: memotong damage serangan berikutnya sebesar 75% dan membalasnya, sekaligus menambah Momentum. Pakai waktu kamu jadi target atau HP-mu tinggal sedikit.",
          "Haymaker: menghabiskan Momentum untuk satu pukulan besar.",
          "Uppercut: pasti crit pada musuh yang Dazed. Ada yang jarang memakainya karena Jab gratis.",
          "Ground Pound: serangan ke semua musuh, jarang dipakai.",
          "Limitbreaker: untuk sementara Momentum tidak habis, dengan damage sedikit lebih kecil. Pakai di turn pertama lawan boss.",
        ],
        en: [
          "Jab: free, two hits, builds Momentum.",
          "Slip Counter: cuts the next hit on you by 75% and strikes back, and builds Momentum. Use it when you are targeted or low on health.",
          "Haymaker: spends Momentum on one big punch.",
          "Uppercut: always crits a Dazed enemy. Some rarely use it, because Jab is free.",
          "Ground Pound: hits all enemies, rarely used.",
          "Limitbreaker: for a while your Momentum is not spent, at slightly lower damage. Use it on turn one against bosses.",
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
      ],
    },
    { nama: t("Ras", "Race"), id: "Hellsworn paling disarankan. Sesudahnya Wyrmkin, Runeborn, Revenant, dan Felari.", en: "Hellsworn is the top pick. After that Wyrmkin, Runeborn, Revenant and Felari." },
    { nama: t("Stat", "Stats"), id: "2 Str untuk setiap 1 Con sampai sekitar 12 Con, sisanya Str. Kalau solo, balik jadi 1 Str untuk setiap 2 Con. Dex paling banyak 5-10. Usahakan punya minimal 9 Con sebelum Oriel.", en: "2 Str for every 1 Con until about 12 Con, the rest into Str. For solo, reverse it to 1 Str for every 2 Con. Dex at 5 to 10 at most. Try to have at least 9 Con before Oriel." },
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
          "Knockout (terbuka di Brawler level 20): Haymaker ke musuh Dazed pasti crit. Baru muncul di pilihan kalau kamu sudah punya Loaded Glove dan Dirty Boxing di run yang sama. Ada pemain yang menduga boon ini akan dihapus karena terlalu kuat.",
        ],
        en: [
          "Common: Warmed Up, Whetstone Oil, Callused Hands, Payback, Loaded Glove, Keep Swinging, Crowd Pleaser, Thickened Skin.",
          "Rare: Bounty Hunter, Fracture, Sweeping Blow, Thornmail, Shoulder to Shoulder. Drain Touch if you have no healing at all.",
          "Relic: Wildgrowth, Over the Limit, and Rootpulse (bought with Runes).",
          "Legendary: Champion, Title Fight, Prizefighter, Juggernaut, Relentless, Encore.",
          "Knockout (unlocks at Brawler level 20): Haymaker on a Dazed enemy always crits. It only shows up once you have Loaded Glove and Dirty Boxing in the same run. Some players expect it to be removed for being too strong.",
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
      id: "Empat yang paling terasa damage-nya. Glass Jaw di Oath III memperkuat Uppercut, dan Oath of the Knockout di Oath V (Dread 25) memperbesar Haymaker selama Momentum penuh. Di Oath VI (Dread 30) pilih Heavyweight, dan di Oath VII pilih Oath of the Haymaker.",
      en: "The four that add the most damage. Glass Jaw at Oath III improves Uppercut, and Oath of the Knockout at Oath V (Dread 25) makes Haymaker bigger while Momentum is full. At Oath VI (Dread 30) pick Heavyweight, and at Oath VII pick Oath of the Haymaker.",
    },
    {
      nama: "Gear",
      id: "Dua yang wajib menurut ashergaming11: Grizzleclaw Gauntlet, karena Haymaker ikut mengenai musuh di sebelah target sebesar 40%, dan armor Tuskbreaker, yang menambah damage Haymaker per Momentum. Untuk boss, ganti ke senjata Plunderer's. Lengkapi dengan Emerald atau Ruby Ring, anting Nightshade atau Alphafang, dan Highwayman Hat. Di Hollow, pakai armor Crayback.",
      en: "ashergaming11's two must-haves: the Grizzleclaw Gauntlet, because Haymaker also hits the enemy beside the target for 40%, and Tuskbreaker armour, which adds Haymaker damage per Momentum. For bosses, switch to the Plunderer's weapon. Add Emerald or Ruby Rings, Nightshade or Alphafang earrings and the Highwayman Hat. In the Hollow, wear Crayback armour.",
      foto: [g("brawler-grizzleclaw", "Grizzleclaw Gauntlet dengan efek Swipe", "Grizzleclaw Gauntlet with its Swipe effect")],
    },
    {
      nama: "Heirloom",
      id: "Loaded Wraps (level 10, 350 Rune) membuat Haymaker lebih mudah memberi Daze, jadi cocok dengan Knockout. Sparring Pads (level 18, 600 Rune) untuk party, karena Slip Counter ikut melindungi teman yang paling terluka. Champion's Belt terbuka di level 25.",
      en: "Loaded Wraps (level 10, 350 Runes) makes it easier for Haymaker to Daze, so it goes well with Knockout. Sparring Pads (level 18, 600 Runes) is for parties, because Slip Counter also protects your most wounded ally. Champion's Belt unlocks at level 25.",
      foto: [g("brawler-heirlooms", "Tiga heirloom Brawler dan syarat levelnya", "The three Brawler heirlooms and their level requirements", true)],
    },
    { nama: "Solo", id: "Paling enak bertiga atau berdua. Kalau tetap solo, isi Con lebih banyak, ambil cabang Slip lebih dulu, dan selalu simpan Slip Counter untuk serangan besar. TheYgents menyarankan bisa menamatkan Dread 10 solo dulu sebelum mengambil cabang berikutnya.", en: "It plays best in a group of two or three. If you still go solo, put more into Con, take the Slip branch earlier, and always keep Slip Counter for the big hits. TheYgents suggests clearing Dread 10 solo first, before taking the next branches." },
    { nama: t("Sejak Christmas Update", "Since the Christmas Update"), id: "Brawler tidak lagi berbagi gear dengan Devourer. Sejak 16 Desember, Momentum juga terkumpul dari pukulan yang ditahan efek seperti Ward, misalnya Decoy dan Wayside Ward. Angka Loaded Glove di panduan lama sudah tidak cocok, jadi baca dulu kartunya di dalam game.", en: "The Brawler no longer shares gear with the Devourer. Since 16 December, Momentum also builds from hits stopped by Ward-style effects, such as Decoy and Wayside Ward. Loaded Glove numbers in older guides no longer match, so read the card in the game first." },
  ],
};
