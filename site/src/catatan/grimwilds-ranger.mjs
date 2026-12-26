// Build Ranger untuk halaman panduan Grimwilds. Bahan: utas #builds "Ranger/Archer 103" (Neqris, 18 Desember, yang
// disebut versi terbaru oleh penulisnya) dan utas "Cooking up" (dibuka Ymer2) dengan obrolan sampai 25 Desember.
// Teks efek dari tooltip di screenshot pemain. Oath of Blood versi lama sengaja tidak dipakai (dirombak 21 Desember).
import { g, t } from "./grimwilds-gambar.mjs";

export const ranger = {
  judul: t("Build Ranger (archer)", "Ranger build (archer)"),
  ket: t(
    "Class pemanah: tandai musuh, lalu habisi dengan satu tembakan besar. Digabung dari panduan Neqris dan 4.400 pesan di utas Ranger terbesar, termasuk jawaban sesudah Christmas Update.",
    "The archer class: mark your enemies, then finish them with one big shot. Combined from Neqris's guide and 4,400 messages in the largest Ranger thread, including answers from after the Christmas Update.",
  ),
  baris: [
    {
      nama: t("Cara kerjanya", "How it works"),
      id: "Semua berputar di Marked, tanda merah di musuh. Ranger lemah di awal dan jadi salah satu class terkuat begitu skill tree dan oath-nya terbuka.",
      en: "Everything runs on Marked, the red sign on an enemy. Ranger is weak early, and becomes one of the strongest classes once its tree and oaths are open.",
      butir: {
        id: [
          "Quick Shot, Fall Back, dan Arrow Rain memasang Mark, paling banyak 3 per musuh.",
          "Aimed Shot dan Marked for Death menghabiskan Mark itu untuk damage besar. Pakai keduanya cuma waktu Mark-nya penuh.",
          "Boss membuang semua efek buruk di beberapa titik HP, termasuk Mark. Habiskan Mark sebelum titik itu, jangan disimpan.",
          "Arrow Rain terbuka di level 6 dan Marked for Death di level 8 dalam satu run, jadi bagian hutan memang terasa paling berat.",
        ],
        en: [
          "Quick Shot, Fall Back and Arrow Rain put Marks on enemies, up to 3 on each.",
          "Aimed Shot and Marked for Death spend those Marks for big damage. Only use them when the Marks are full.",
          "Bosses clear every harmful effect at certain points of their health, Marks included. Spend your Marks before that instead of saving them.",
          "Arrow Rain opens at level 6 and Marked for Death at level 8 within a run, so the forest is the hardest part.",
        ],
      },
    },
    {
      nama: t("Quiver, fitur yang sering terlewat", "The quiver, which many players miss"),
      id: "Setiap musuh yang Mark-nya penuh memberimu satu panah acak, sampai 3. Klik quiver kecil di antara bar HP dan mana, pilih panahnya, lalu pakai skill. Skill itu mendapat efek panahnya. Bear Trap tidak bisa diisi panah.",
      en: "Every enemy that reaches full Marks gives you one random arrow, up to 3. Click the small quiver between the health and mana bars, pick an arrow, then use a skill. That skill gets the arrow's effect. Bear Trap can't take arrows.",
      butir: {
        id: [
          "Untuk Aimed Shot dan Marked for Death: Cluster (3 tembakan ke target acak, masing-masing 30%) atau Grudge (makin keras kalau targetnya baru memberi banyak damage).",
          "Untuk Arrow Rain: Hamstring (memundurkan giliran target 2 langkah), Homing, atau Explosive (40% ke musuh di sekitar target).",
          "Untuk Fall Back: Decoy (menahan satu serangan) atau Tether, karena damage Fall Back paling kecil.",
          "Phantasmal kelihatan kuat, tapi kurang bagus di tembakan besar: panah pertamanya sudah menghabiskan Mark, jadi gemanya mengenai musuh tanpa Mark. Pengecualiannya kalau boon Pin-mu sudah rank 3.",
          "Bounty memberi 2 panah kalau targetnya mati sebelum giliranmu berikutnya.",
        ],
        en: [
          "For Aimed Shot and Marked for Death: Cluster (3 shots at random targets, 30% each) or Grudge (hits harder if the target has just dealt a lot of damage).",
          "For Arrow Rain: Hamstring (pushes the target's turn back by 2), Homing or Explosive (40% to enemies around the target).",
          "For Fall Back: Decoy (blocks one attack) or Tether, because Fall Back does the least damage.",
          "Phantasmal looks strong but is poor on big shots: the first arrow already spends the Marks, so the echo hits an unmarked enemy. The exception is when your Pin boon is at rank 3.",
          "Bounty gives you 2 arrows if its target dies before your next turn.",
        ],
      },
      foto: [
        g("ranger-quiver", "Tombol quiver ada di antara bar HP dan MP", "The quiver button sits between the HP and MP bars"),
        g("ranger-quiver-text", "Penjelasan quiver di dalam game", "The in-game text about the quiver", true),
      ],
    },
    {
      nama: t("Urutan skill tree", "Skill tree order"),
      id: "Oath dari Dread Seal selalu didahulukan, sesudah itu node. Kalau masih baru, mulai dari kiri.",
      en: "Dread Seal oaths always come first, then the nodes. If you are new, start on the left.",
      langkah: {
        id: [
          "Kiri (Quarry): satu Quick Shot langsung mengisi Mark penuh di turn 1 dan memberimu panah.",
          "Kanan bawah (Footwork) sampai Hit and Run: sesudah Fall Back, Arrow Rain berikutnya tidak memakai mana.",
          "Kanan (Volley) sampai Arrow Rain turun 5 kali per pemakaian.",
          "Exposed dan cabang Steady Aim, lalu Predator: 15% damage lebih ke musuh di bawah setengah HP.",
          "Sisanya di Wayfarer (bawah) untuk bertahan, atau Patience (atas) untuk satu target.",
        ],
        en: [
          "Left (Quarry): a single Quick Shot fills an enemy's Marks on turn 1 and gives you an arrow.",
          "Lower right (Footwork) up to Hit and Run: after Fall Back, your next Arrow Rain costs no mana.",
          "Right (Volley) until Arrow Rain falls 5 times per cast.",
          "Exposed and the Steady Aim branch, then Predator: 15% more damage to enemies below half health.",
          "The rest into Wayfarer (bottom) for survival, or Patience (top) for a single target.",
        ],
      },
      foto: [
        g("ranger-tree", "Skill tree penuh dengan 9 oath, dari salah satu Ranger terbaik di utasnya", "The full tree with all 9 oaths, from one of the top Rangers in the thread", true),
        g("ranger-tree-left", "Dua node kiri yang mengisi Mark penuh di turn 1", "The two nodes on the left that fill Marks on turn 1", true),
        g("ranger-tree-footwork", "Jalur 1 ke Hit and Run, jalur 2 ke Volley", "Route 1 to Hit and Run, route 2 to Volley", true),
      ],
    },
    {
      nama: t("Node penting dan yang dilewati", "Nodes to know, and nodes to skip"),
      id: "Dua pasif yang perlu kamu tahu, lalu yang sebaiknya dilewati:",
      en: "Two passives you should know, then what to skip:",
      butir: {
        id: [
          "Steady Aim: 15% crit chance lebih ke musuh yang kamu tembak di turn sebelumnya. Tembak dulu target yang mau dihabisi. Ini salah satu alasan banyak pemain tidak menaruh poin di Dex.",
          "Sesudah Arrow Rain, cuma musuh paling kanan yang dihitung sebagai musuh yang kamu tembak.",
          "Survivalist: pertama kali HP-mu turun di bawah setengah, kamu jadi Evasive dan pulih 14% HP, ditambah 0,3% per poin Dex. Ini satu-satunya penyembuhan bawaan Ranger.",
          "Kebanyakan melewati dua keystone-nya. Single Quarry cuma untung di boss: menambah 15% ke satu musuh tapi mengurangi 15% ke semua yang lain, jadi Arrow Rain malah rugi.",
          "Lewati cabang Bear Trap dan In Stride.",
        ],
        en: [
          "Steady Aim: 15% more crit chance against the enemy you shot on your last turn. Shoot the target you want to kill one turn earlier. It is one reason many players put no points into Dex.",
          "After Arrow Rain, only the enemy furthest to the right counts as the one you shot.",
          "Survivalist: the first time you drop below half health, you become Evasive and heal 14% of your health, plus 0.3% per point of Dex. It is the only healing built into the class.",
          "Most players skip both keystones. Single Quarry only pays off on bosses: it adds 15% to one enemy but takes 15% off all the others, which hurts Arrow Rain.",
          "Skip the Bear Trap branch and In Stride.",
        ],
      },
      foto: [
        g("ranger-steady-aim", "Pasif Steady Aim", "The Steady Aim passive"),
        g("ranger-survivalist", "Pasif Survivalist di cabang Footwork", "The Survivalist passive in the Footwork branch"),
      ],
    },
    {
      nama: t("Oath dari Dread Seal", "Dread Seal Oaths"),
      id: "Urutan yang dipakai Ranger Dread tinggi, dari Dread 5 sampai 60. Lonjakan terbesarnya ada di III, V, VI, VIII, dan IX.",
      en: "The order high Dread Rangers use, from Dread 5 to 60. The biggest jumps are III, V, VI, VIII and IX.",
      butir: {
        id: [
          "I Oath of Might (+3% damage), II Fleet Oath (+5% dodge), IV Oath of Ruin (+6% damage).",
          "III Piercing Shot: Aimed Shot memantul ke musuh lain sebesar 50%.",
          "V Oath of the Hawk, VI Patient Hunter.",
          "VII Oath of the Bead: Aimed Shot +10% crit chance ke musuh dengan Mark penuh.",
          "VIII Oath of the Squall: Arrow Rain mengembalikan 2 mana untuk setiap Mark yang dipasangnya.",
          "IX Oath of the Endless Quiver: Arrow Rain siap 1 turn lebih cepat, jadi hampir bisa dipakai tiap turn.",
        ],
        en: [
          "I Oath of Might (+3% damage), II Fleet Oath (+5% dodge), IV Oath of Ruin (+6% damage).",
          "III Piercing Shot: Aimed Shot bounces to another enemy for 50%.",
          "V Oath of the Hawk, VI Patient Hunter.",
          "VII Oath of the Bead: Aimed Shot gets +10% crit chance against an enemy with full Marks.",
          "VIII Oath of the Squall: Arrow Rain gives back 2 mana for every Mark it applies.",
          "IX Oath of the Endless Quiver: Arrow Rain is ready 1 turn sooner, so you can use it almost every turn.",
        ],
      },
    },
    { nama: t("Ras", "Race"), id: "Kitsune untuk solo, Hellsworn untuk damage di party. Tanpa ras Mythic, Corvin paling bagus: 20% damage lebih ke musuh di bawah setengah HP. Pilih varian Goose untuk party, Gobblevein untuk solo karena sedikit menyembuhkan. Sesudah itu Felari, Feyborn, atau Human.", en: "Kitsune for solo, Hellsworn for damage in a party. Without a Mythic race, Corvin is best: 20% more damage to enemies below half health. Take the Goose variant for parties, Gobblevein for solo because it heals a little. After those, Felari, Feyborn or Human." },
    {
      nama: t("Stat", "Stats"),
      id: "Mayoritas pemain di utasnya sepakat: hanya Str dan Con. Panduan pembuka lama masih menyarankan Dex, tapi crit chance gampang penuh tanpa itu.",
      en: "Most players in the thread agree: only Str and Con. The old opening guide still suggests Dex, but crit chance fills up easily without it.",
      butir: {
        id: [
          "Mulai 1:1 Str dan Con sampai 8-13 Con, sebelum Sable dan Oriel.",
          "Begitu HP terasa aman, atau kalau main di party, pindah ke 2 Str untuk setiap 1 Con.",
          "Di Dread tinggi berhenti di sekitar 15-22 Con. Di atas 20, tiap poin Con menambah HP lebih sedikit.",
          "1 Str memberi 3% physical damage, 1 Dex cuma 2,25%.",
        ],
        en: [
          "Start 1:1 Str and Con until 8 to 13 Con, before Sable and Oriel.",
          "Once your health feels safe, or when you play in a party, move to 2 Str for every 1 Con.",
          "At high Dread, stop at about 15 to 22 Con. Above 20, each point of Con adds less health.",
          "1 Str gives 3% physical damage, 1 Dex only 2.25%.",
        ],
      },
      foto: [g("stat-strength", "Yang didapat dari satu poin Strength", "What one point of Strength gives"), g("stat-dexterity", "Yang didapat dari satu poin Dexterity", "What one point of Dexterity gives")],
    },
    {
      nama: t("Urutan skill", "Skill order"),
      id: "Jawaban yang paling sering muncul, sebelum dan sesudah Christmas Update. Sebelum level 6, pakai Quick Shot sampai Mark penuh, lalu Aimed Shot.",
      en: "The answer that comes up most, before and after the Christmas Update. Before level 6, use Quick Shot until the Marks are full, then Aimed Shot.",
      langkah: {
        id: ["Fall Back (10 mana). Kamu lebih susah kena. Dengan node Hit and Run, Arrow Rain berikutnya gratis.", "Arrow Rain tanpa biaya. Tanpa node itu harganya 25 mana.", "Aimed Shot (15 mana) ke musuh dengan Mark penuh, lebih baik lagi kalau tembakannya mematikan.", "Ulangi. Hindari Focus, kecuali untuk mengisi mana Marked for Death."],
        en: ["Fall Back (10 mana). You are harder to hit. With the Hit and Run node, your next Arrow Rain is free.", "The free Arrow Rain. Without that node it costs 25 mana.", "Aimed Shot (15 mana) on an enemy with full Marks, ideally when it kills.", "Repeat. Avoid Focus, except to charge mana for Marked for Death."],
      },
    },
    {
      nama: t("Menyiapkan Marked for Death", "Setting up Marked for Death"),
      id: "Harganya 50 mana, jadi simpan untuk boss dan musuh tebal. Untuk musuh biasa, Aimed Shot hampir sama kuat dengan harga jauh lebih murah.",
      en: "It costs 50 mana, so save it for bosses and tanky enemies. Against normal enemies, Aimed Shot does nearly as much for far less.",
      butir: {
        id: ["Mark target penuh, dan HP-nya di bawah 50%, lebih baik lagi di bawah 30%.", "Target sedang Vulnerable atau Soaked.", "Cluster atau Grudge sudah terpasang.", "Kamu menembak target yang sama di turn sebelumnya, supaya Steady Aim aktif."],
        en: ["The target has full Marks and is below 50% health, or better, below 30%.", "The target is Vulnerable or Soaked.", "Cluster or Grudge is loaded.", "You shot the same target last turn, so Steady Aim is active."],
      },
    },
    {
      nama: t("Boon yang dicari", "Boons to look for"),
      id: "Urutan ini dari Neqris dan jawabannya di utas:",
      en: "This order comes from Neqris and the answers in the thread:",
      butir: {
        id: [
          "Legendary: Storm of Arrows jauh di depan (Arrow Rain selalu menambah Mark, dan damage-nya dobel ke musuh dengan Mark penuh). Lalu Rootlight Crown, Juggernaut, Relentless. Twin Fates kalau muncul di awal run.",
          "Rare: Drain Touch untuk lifesteal, Pass Through, dan Cloudburst. Lalu Opportunist, Riptide, atau Blightcaller.",
          "Relic: Glowshot dan Deep Wound. Drowned Bell kalau muncul.",
          "Common: Patient Draw dan Pin untuk damage, Thickened Skin untuk HP, lalu True Strike dan Wicked Edge.",
          "Juggernaut lebih terasa di awal run, sebelum Arrow Rain-mu gratis.",
        ],
        en: [
          "Legendary: Storm of Arrows by far (Arrow Rain always adds a Mark, and deals double to enemies with full Marks). Then Rootlight Crown, Juggernaut, Relentless. Twin Fates if it shows up early in the run.",
          "Rare: Drain Touch for lifesteal, Pass Through and Cloudburst. Then Opportunist, Riptide or Blightcaller.",
          "Relic: Glowshot and Deep Wound. Drowned Bell if it shows up.",
          "Common: Patient Draw and Pin for damage, Thickened Skin for health, then True Strike and Wicked Edge.",
          "Juggernaut does more early in a run, before your Arrow Rain is free.",
        ],
      },
      foto: [
        g("ranger-boons-reliquary", "Cloudburst, Parting Shot, Pass Through, dan Glowshot di Reliquary", "Cloudburst, Parting Shot, Pass Through and Glowshot in the Reliquary", true),
        g("ranger-boon-choice", "Contoh pilihan: Split Shot, Drain Touch, atau Juggernaut", "An example choice: Split Shot, Drain Touch or Juggernaut", true),
      ],
    },
    { nama: t("Boon untuk di-burn", "Boons to burn"), id: "Kill Order, Scavenger, Tripline, Sapwell Draught, Spelunker's Haul, Bone Mask, Moored, Second Helping, Thornmail, dan Snare Field. Hunter's Call juga kalau solo, karena cuma menaikkan damage temanmu.", en: "Kill Order, Scavenger, Tripline, Sapwell Draught, Spelunker's Haul, Bone Mask, Moored, Second Helping, Thornmail and Snare Field. Hunter's Call too when you play solo, because it only raises your allies' damage." },
    {
      nama: t("Senjata", "Weapon"),
      id: "Bow adalah barang pertama yang harus kamu buat, karena base damage lompatan terbesarnya.",
      en: "A bow is the first thing to craft, because base damage is the biggest early jump.",
      butir: {
        id: [
          "Di hutan: Fangstring Shortbow, Hornback Recurve, lalu Stag Bone.",
          "Widowmaker di Hollow: setiap pukulan ketiga menyerang lagi setengah damage. Cocok dengan Arrow Rain yang pukulannya banyak.",
          "Ribstring dari The Bone Court: Aimed Shot yang memakai 3 Mark memberi 25% damage lebih dan mengenai semua musuh lain sebesar 30%.",
          "Di Dread tinggi pemainnya terbelah, jadi pakai yang kamu dapat duluan.",
        ],
        en: [
          "In the forest: Fangstring Shortbow, Hornback Recurve, then Stag Bone.",
          "Widowmaker in the Hollow: every third hit strikes again for half its damage. It fits Arrow Rain, which lands many hits.",
          "Ribstring from The Bone Court: an Aimed Shot that spends 3 Marks deals 25% more and hits every other enemy for 30%.",
          "At high Dread players are split, so use whichever you find first.",
        ],
      },
      foto: [g("widowmaker", "Widowmaker", "Widowmaker"), g("ribstring", "Ribstring", "Ribstring")],
    },
    {
      nama: t("Armor dan aksesori", "Armor and accessories"),
      id: "Urutan yang disarankan: bow, dua Iron Stud untuk HP, sumber lifesteal, baru gear damage.",
      en: "The suggested order: a bow, two Iron Studs for health, a source of lifesteal, and only then damage gear.",
      butir: {
        id: [
          "Armor: Falconer's Leathers. Pakai raven feather untuk ini dulu sebelum Hawkeye Hood. Sable selalu menjatuhkan raven feather.",
          "Lifesteal: Plunderer's Purse dari The Waystation, Hollowheart Charm, lalu Orehide Girdle atau Leechhide Girdle.",
          "Anting: dua Nightshade Drop, atau satu dengan Alphafang. Cadangannya Lurelight Charm.",
          "Cincin: dua Emerald Ring. Sunken Signet lebih bagus tapi jarang jatuh.",
          "Kalung untuk damage: Wyrmtooth Charm. Punggung: Packleader's Cloak, atau Crayback di Hollow supaya lebih tahan.",
          "Gilded Hourglass (belt dari toko): sekali per fight, langkah yang seharusnya mengakhiri giliranmu tidak mengakhirinya.",
        ],
        en: [
          "Armor: Falconer's Leathers. Spend raven feathers on it before the Hawkeye Hood. Sable always drops raven feathers.",
          "Lifesteal: Plunderer's Purse from The Waystation, Hollowheart Charm, then Orehide Girdle or Leechhide Girdle.",
          "Earrings: two Nightshade Drops, or one with an Alphafang. The fallback is the Lurelight Charm.",
          "Rings: two Emerald Rings. Sunken Signet is better but rarely drops.",
          "Necklace for damage: Wyrmtooth Charm. Back: Packleader's Cloak, or Crayback in the Hollow for more survival.",
          "Gilded Hourglass (a belt from the shop): once per fight, the move that would end your turn doesn't.",
        ],
      },
      foto: [g("falconers-leathers", "Falconer's Leathers", "Falconer's Leathers"), g("gilded-hourglass", "Gilded Hourglass", "Gilded Hourglass")],
    },
    {
      nama: t("Bonus senjata dari The Hungry Edge", "A weapon bonus from The Hungry Edge"),
      id: "Event ini muncul di Hollow. Pilih pedangnya (Reach for it), bukan memecahkan batunya. Kamu melawan Rootbound yang memegang pedang itu, dan kalau dia mati dalam 5 ronde, senjatamu mendapat Hungering: 8% damage lebih. Risikonya, turn tanpa pukulan memakan 4% HP dan senjatanya tidak bisa dilepas.",
      en: "This event shows up in the Hollow. Take the sword (Reach for it) instead of breaking the stone. You fight the Rootbound who wields it, and if he dies within 5 rounds your weapon gains Hungering: 8% more damage. The catch: a turn without a hit costs you 4% health, and you can't take the weapon off.",
      foto: [g("hungry-edge", "Event The Hungry Edge", "The Hungry Edge event")],
    },
    {
      nama: "Heirloom",
      id: "Fletcher's Satchel (350 Rune, level 10): mulai setiap fight dengan 1 panah acak di quiver, tapi Initiative turun 10. Semua yang menjawab di utasnya memilih ini. Di sebagian boss, panahnya pernah tidak keluar.",
      en: "Fletcher's Satchel (350 Runes, level 10): start each fight with 1 random arrow in your quiver, at the cost of 10 Initiative. Everyone who answers in the thread picks it. On some bosses the arrow has been missing.",
      foto: [g("ranger-heirlooms", "Tiga heirloom Ranger di Runekeeper", "The three Ranger heirlooms at the Runekeeper")],
    },
    {
      nama: "Solo",
      id: "Bisa sampai Dread 60-70, tapi Ranger hampir tidak punya penyembuhan sendiri.",
      en: "It can reach Dread 60 to 70, but Ranger has almost no healing of its own.",
      butir: {
        id: [
          "Kejar lifesteal sebelum hutan selesai. Tanpa itu run solo biasanya gagal.",
          "Sewa mercenary Priest di tavern. Dia ikut permanen. Pilih yang punya oath Wide Mercy, lalu atur perannya jadi support.",
          "Ambil semua vow kecuali yang menaikkan damage musuh.",
          "Fokus ke satu musuh dulu, dan Guard di turn pertama kalau tembakan pembuka musuh mengarah ke kamu.",
          "Belanja camp dulu: Lectern, Shrine of Oaths, lalu Deck of Fortune.",
        ],
        en: [
          "Get lifesteal before the forest ends. Without it a solo run usually fails.",
          "Hire a Priest mercenary at the tavern. The hire is permanent. Pick one with the Wide Mercy oath, then set its role to support.",
          "Take every vow except the ones that raise enemy damage.",
          "Focus one enemy at a time, and Guard on the first turn if the opening shot is aimed at you.",
          "Camp purchases first: Lectern, Shrine of Oaths, then Deck of Fortune.",
        ],
      },
    },
    { nama: "Party", id: "Paling bersinar di sini. Arrow Rain mengenai semua musuh sekaligus, dan buff Priest serta Bard mengalikan tembakan besarmu. Pasangan yang disebut menamatkan Dread 84: Priest dan Berserker, atau Wizard dan Paladin. Boon Hunter's Call berguna untuk tim, bukan untuk kamu.", en: "This is where the class shines. Arrow Rain hits every enemy at once, and Priest and Bard buffs multiply your big shots. Teams reported to clear Dread 84: Priest and Berserker, or Wizard and Paladin. The Hunter's Call boon helps the team, not you." },
    {
      nama: t("Musuh dan encounter", "Enemies and encounters"),
      id: "Dari pemain yang sudah sering lewat jalurnya:",
      en: "From players who know the roads well:",
      butir: {
        id: [
          "The Waystation layak diambil awal, demi Plunderer's Purse. Bunuh satu per satu.",
          "The Lampless: bunuh dia paling dulu, karena dia memasang Mark ke kamu.",
          "Hanging Dark berat untuk Ranger. Masuk cuma kalau mau Gloom-Eye Ring.",
          "Relic Runner yang terbunuh memberi 8 HP, senilai 4 poin Con.",
          "Magister Vael: waktu badainya datang, tetap di dalam cahaya dan jauh dari dia. Bear Trap berguna di sini untuk menunda serangan besarnya.",
        ],
        en: [
          "The Waystation is worth doing early, for Plunderer's Purse. Kill them one by one.",
          "The Lampless: kill it first, because it puts a Mark on you.",
          "Hanging Dark is rough for Ranger. Only go there if you want the Gloom-Eye Ring.",
          "Killing a Relic Runner gives 8 health, worth 4 points of Con.",
          "Magister Vael: when his storm comes, stay inside the light and far from him. Bear Trap is useful here, to delay his big attack.",
        ],
      },
    },
    {
      nama: t("Kesalahan umum", "Common mistakes"),
      id: "Yang paling sering dikoreksi di utasnya:",
      en: "What gets corrected most in the thread:",
      butir: {
        id: ["Tidak pernah membuka quiver, lalu heran damage-nya kecil.", "Menembakkan Aimed Shot di turn 2 padahal musuhnya tidak mati.", "Menaruh poin di Dex sampai 15.", "Mengandalkan dodge. Build dengan dodge hampir 50% pun tetap sering kena."],
        en: ["Never opening the quiver, then wondering why the damage is low.", "Firing Aimed Shot on turn 2 when it doesn't kill.", "Putting points into Dex up to 15.", "Relying on dodge. Even builds with almost 50% dodge still get hit a lot."],
      },
    },
    {
      nama: t("Sejak Christmas Update", "Since the Christmas Update"),
      id: "Hunter's Call 4% → 2% per Mark. Oath of Blood tidak lagi menukar HP dengan mana, jadi untuk Arrow Rain di turn 1 kamu sekarang butuh Fall Back atau Legendary Encore. Kalau panduan lain menyuruh memakai Oath of Blood, itu sebelum update. Vow Ring jadi separuhnya. Dua Alphafang tidak lagi dihitung sebagai satu set.",
      en: "Hunter's Call 4% → 2% per Mark. Oath of Blood no longer trades health for mana, so for Arrow Rain on turn 1 you now need Fall Back or the Legendary Encore. If another guide tells you to take Oath of Blood, it was written before the update. Vow Ring was halved. Two Alphafangs no longer count as a set.",
    },
  ],
};
