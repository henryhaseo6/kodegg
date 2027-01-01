// Build Stormslinger dan Mistwalker untuk halaman panduan Grimwilds. Bahan: utas #builds "phys dps stormslinger
// build" (ire7687), "the health stormslinger build", BootTheSnoot (Desember); "Aurafarming Mistwalker" dan Google
// Doc-nya (kzuda), "solo mistwalker" (SlumpedGod). Teks efek dari tooltip di screenshot pemain.
import { g, t } from "./grimwilds-gambar.mjs";

export const stormslinger = {
  judul: t("Build Stormslinger", "Stormslinger build"),
  ket: t(
    "Subclass Ranger dengan pistol, yang mengejar banyak giliran dalam satu ronde. Dari panduan ire7687 (physical) dan utas build health, ditambah panduan BootTheSnoot. Urutan skill di bawah sudah versi sesudah Christmas Update.",
    "The Ranger subclass with pistols, which aims for several turns each round. From ire7687's guide (physical) and the health build thread, plus BootTheSnoot's guide. The skill order below is the version from after the Christmas Update.",
  ),
  baris: [
    { nama: t("Cara kerjanya", "How it works"), id: "Tembakan memakai peluru, dan reload memperkuat skill sesudahnya. Kuncinya adalah Discharge: tiap stack membuat skill-mu lebih keras. Fan the Hammer adalah sumber damage utama, Arc Round yang kedua. Kuat untuk solo dan duo. Di party penuh terasa lebih lemah, karena musuh sering mati sebelum counter-mu keluar.", en: "Your shots use rounds, and reloading strengthens the next skill. The key is Discharge: each stack makes your skills hit harder. Fan the Hammer is your main damage, Arc Round the second. It is strong solo and in a duo. In a full party it feels weaker, because enemies often die before your counter goes off." },
    {
      nama: t("Cara menjaga Discharge", "How to keep your Discharge"),
      id: "Bagian yang paling sering ditanyakan di utasnya. Kehilangan Discharge berarti kehilangan damage dan giliran tambahanmu sekaligus.",
      en: "The question that comes up most in the threads. Losing your Discharge costs you both damage and your extra turns.",
      butir: {
        id: [
          "Bertambah kalau kamu memakai skill yang belum dipakai di isi peluru ini, dan waktu Live Wire membalas serangan.",
          "Hilang waktu kamu reload, mengulang skill yang sama sebelum reload, atau memakai Guard, Focus, atau potion. Cuma reload dari boon Endless Volley yang tidak menghabiskan Discharge.",
          "Hilang juga kalau Live Wire tidak sempat membalas serangan. Jadi jangan pakai Live Wire kalau giliran berikutnya masih punyamu.",
          "Dapat dua turn berturut-turut? Pakai Arc Round atau Thunderclap di turn pertama, lalu Live Wire di turn kedua. Giliran teman di antaranya tidak menolong.",
          "Teman bisa membuatmu kehilangan stack, kalau mereka membunuh musuh yang seharusnya menyerangmu.",
        ],
        en: [
          "You gain it by using a skill you haven't used yet with this load of rounds, and when Live Wire counters an attack.",
          "You lose it when you reload, when you repeat a skill before reloading, and when you use Guard, Focus or a potion. Only the reload inside the Endless Volley boon costs no Discharge.",
          "You also lose it when Live Wire doesn't get to counter an attack. So don't use Live Wire when the next turn is still yours.",
          "Two turns in a row? Use Arc Round or Thunderclap on the first and Live Wire on the second. A teammate's turn in between doesn't help.",
          "Teammates can cost you stacks by killing the enemy that was about to attack you.",
        ],
      },
    },
    {
      nama: t("Skill penting", "Key skills"),
      id: "Biaya mananya terlihat di gambar pertama, dari akhir Desember. Oath dan heirloom bisa mengubahnya.",
      en: "The first picture shows the mana costs, from late December. Oaths and heirlooms can change them.",
      butir: {
        id: [
          "Twin Shot (gratis): cuma pengisi di level awal.",
          "Live Wire (10 mana): reload, lalu seluruh party jadi Charged selama 1 turn. Musuh pertama yang memukulmu, atau yang serangannya kamu hindari, disambar petir, dan kamu langsung dapat giliran lagi. Damage petirnya naik dari 4 ke 6 di Christmas Update.",
          "Arc Round (15 mana): 12 magic damage, melompat ke musuh lain sebesar 75%, dan 15% lebih keras per Discharge. Sejak New Beginnings, skill ini naik 60% dengan Arcane (Int) dan 40% dengan Finesse (Dex).",
          "Fan the Hammer (15 mana, terbuka di level 8): menembakkan sisa pelurumu sekaligus. Damage utama build physical.",
          "Dengan node Hammer Down, Fan the Hammer juga membuat seluruh party Charged. Selang-seling dengan Live Wire, kamu bisa sering dapat giliran tambahan.",
          "Thunderclap (25 mana, atau 30 dengan heirloom Tin Weathervane): 8 magic damage ke semua musuh dan memundurkan giliran mereka. Damage-nya kecil, jadi pakai kalau giliran yang kamu butuhkan.",
          "Stormbringer (30 mana): ultimate. Giliranmu datang lebih cepat, tiap hit memanggil petir sebesar 57,5% damage dasarnya, dan kill mengisi ulang peluru.",
          "Mana kurang untuk Stormbringer di turn kedua? Itu normal di level awal. Jangan jadikan pembuka: pakai Fan the Hammer dan Arc Round dulu. Node Slick Hands memberi 5 mana tiap reload.",
        ],
        en: [
          "Twin Shot (free): just a filler for early levels.",
          "Live Wire (10 mana): you reload and leave the whole party Charged for 1 turn. The first enemy to hit you, or that you dodge, is struck by lightning, and you get to act right after it. The lightning's damage rose from 4 to 6 in the Christmas Update.",
          "Arc Round (15 mana): 12 magic damage, arcing to another enemy for 75%, and 15% harder per Discharge. Since New Beginnings, it scales 60% with Arcane (Int) and 40% with Finesse (Dex).",
          "Fan the Hammer (15 mana, opens at level 8): fires the rounds you have left in one go. The main damage of the physical build.",
          "With the Hammer Down node, Fan the Hammer leaves the whole party Charged too. Alternate it with Live Wire and you get extra turns often.",
          "Thunderclap (25 mana, or 30 with the Tin Weathervane heirloom): 8 magic damage to every enemy, and it pushes their turns back. The damage is low, so use it when you need the turns.",
          "Stormbringer (30 mana): the ultimate. Your turns come faster, every hit calls lightning for 57.5% of its base damage, and kills reload your guns.",
          "Not enough mana for Stormbringer on turn two? That is normal early on. Don't open with it: use Fan the Hammer and Arc Round first. The Slick Hands node gives 5 mana on every reload.",
        ],
      },
      foto: [
        g("stormslinger-skill-bar", "Bar skill dengan biaya mananya, 26 Desember. Tombol 2 adalah skill ras Kitsune, bukan skill class", "The skill bar with its mana costs, 26 December. Key 2 is a Kitsune race skill, not a class skill", true),
        g("stormslinger-charged", "Buff Charged dari Live Wire", "The Charged buff from Live Wire"),
        g("stormslinger-arc-round", "Tooltip Arc Round sesudah Christmas Update", "Arc Round tooltip after the Christmas Update"),
        g("stormslinger-thunderclap", "Tooltip Thunderclap", "Thunderclap tooltip"),
        g("stormslinger-slick-hands", "Node Slick Hands", "The Slick Hands node"),
      ],
    },
    {
      nama: t("Pilih build", "Pick a build"),
      id: "Kalau baru mulai, pakai physical. Pertimbangkan hybrid sesudah segel Oath V (Dread 25) terbuka, karena build itu bergantung pada Oath of the Gun.",
      en: "Start with physical if you are new. Consider hybrid once the seal for Oath V (Dread 25) is open, because that build depends on Oath of the Gun.",
      butir: {
        id: [
          "Physical: total damage paling tinggi dan paling disarankan untuk solo. Puncaknya baru terasa sesudah skill tree-nya penuh.",
          "Hybrid (Dex dan Int, tanpa keystone): Live Wire dan Arc Round ikut memukul keras, jadi damage-nya lebih merata. Paling kuat di party, waktu musuh menyerang banyak orang. Build lengkapnya ada di bagian Hybrid di bawah.",
          "Health: Dex semua, HP dari gear dan boon, lalu bertahan lewat lifesteal. Dipakai penulisnya untuk run yang lebih aman.",
          "Kapan pindah ke hybrid masih diperdebatkan. Yang mencobanya di level 17 merasa lemah dan baru puas di level 31. Yang lain bilang awal permainannya justru mudah, karena Arc Round terbuka cepat.",
          "Magic penuh masih diperdebatkan. BootTheSnoot menyebutnya tidak efisien dan menyarankan berhenti di hybrid, tapi sesudah Fan the Hammer dilemahkan ada pemain yang lebih suka magic di Dread tinggi. Build-nya ada di bawah.",
        ],
        en: [
          "Physical: the highest total damage and the usual advice for solo. It only peaks once the skill tree is full.",
          "Hybrid (Dex and Int, no keystone): Live Wire and Arc Round hit hard as well, so the damage is spread more evenly. Strongest in a party, when enemies attack many people. The full build is in the Hybrid sections below.",
          "Health: all Dex, with health from gear and boons, staying alive through lifesteal. Its author uses it for safer runs.",
          "When to move to hybrid is still debated. A player who tried it at level 17 found it weak and was only happy at level 31. Others say the early game is easy, because Arc Round opens so soon.",
          "Full magic is still debated. BootTheSnoot calls it inefficient and says to stop at hybrid, but since Fan the Hammer was weakened one player prefers magic at high Dread. That build is further down.",
        ],
      },
    },
    {
      nama: t("Urutan skill tree", "Skill tree order"),
      id: "Urutan untuk physical dan health. Dua-duanya mulai dari cabang Hammer di kiri, lalu node besar dulu dan node kecil belakangan. Urutan hybrid ada di bagiannya sendiri.",
      en: "The orders for physical and health. Both start with the Hammer branch on the left, then take the big nodes first and the small ones later. Hybrid has its own section.",
      butir: {
        id: [
          "Physical (gambar pertama, nomor 1 sampai 11): Hammer sampai ujung, cabang Arc di kanan sampai node besar pertamanya, Cylinder, keystone Cold Iron, Tempest, sisa Arc, lalu Quickdraw. Untuk solo, penulisnya tidak memakai Grounded, Tempo, atau Wayfarer.",
          "Health (gambar kedua, nomor 1 sampai 18): Hammer, lalu Grounded di kanan atas (8 sampai 13), lalu Cylinder di kiri atas.",
          "Cold Iron menaikkan physical tapi menurunkan magic, jadi Arc Round ikut melemah. Di build health, ambil paling akhir.",
          "Untuk party, penulis build physical mendahulukan Grounded sebelum Tempest, karena teman yang terkena serangan ikut memberimu Discharge, sekali per turn.",
          "Overcharge di ujung Quickdraw memberi +20% crit damage kalau kamu menambah Discharge waktu sudah penuh. Bagus, tapi bukan prioritas.",
        ],
        en: [
          "Physical (first picture, numbers 1 to 11): Hammer to the end, the Arc branch on the right up to its first big node, Cylinder, the Cold Iron keystone, Tempest, the rest of Arc, then Quickdraw. For solo, the author skips Grounded, Tempo and Wayfarer.",
          "Health (second picture, numbers 1 to 18): Hammer, then Grounded at the top right (8 to 13), then Cylinder at the top left.",
          "Cold Iron raises physical but lowers magic, so Arc Round gets weaker too. In the health build, take it last.",
          "For parties, the physical author takes Grounded before Tempest, because allies who get hit give you Discharge as well, once per turn.",
          "Overcharge at the end of Quickdraw gives +20% crit damage when you gain Discharge while it is already full. Good, but no priority.",
        ],
      },
      foto: [
        g("stormslinger-tree-physical", "Build physical: urutan 1 sampai 11, ditulis penulisnya", "The physical build: order 1 to 11, written by its author", true),
        g("stormslinger-tree-order", "Build health: urutan node 1 sampai 18, ditulis tangan oleh pemain", "The health build: node order 1 to 18, written by hand by a player", true),
        g("stormslinger-tree", "Skill tree penuh dengan 9 oath terisi", "The full skill tree with all 9 oaths sworn", true),
      ],
    },
    {
      nama: t("Ras", "Race"),
      id: "Hellsworn untuk damage, Kitsune untuk solo dan build health. Sesudah itu Corvin, lalu Revenant.",
      en: "Hellsworn for damage, Kitsune for solo and the health build. After those, Corvin, then Revenant.",
      butir: {
        id: [
          "Revenant: kebangkitannya jarang terpakai kalau kamu punya Priest yang bagus.",
          "Jadescale Wyrmkin: dodge untuk seluruh party, dan Dragon's Breath membuat teman berikutnya langsung dapat giliran. Seorang pemain bilang run solo jadi jauh lebih mudah.",
          "Stormscale Wyrmkin tidak cocok: efek Shocked-nya sudah kamu punya dari Arc Round.",
          "Cinderscale masih ada di daftar BootTheSnoot, tapi bonus damage tetap Wyrmkin sudah dihapus di Christmas Update. Efek barunya ada di panduan utama, bagian ras.",
        ],
        en: [
          "Revenant: its revive is rarely used when you have a good Priest.",
          "Jadescale Wyrmkin: dodge for the whole party, and Dragon's Breath gives the next ally a turn right away. One player says it makes solo runs much easier.",
          "Stormscale Wyrmkin is a poor fit: you already apply its Shocked effect with Arc Round.",
          "Cinderscale is still on BootTheSnoot's list, but Wyrmkin lost its flat damage bonus in the Christmas Update. The race section of the main guide explains what it does now.",
        ],
      },
    },
    {
      nama: t("Stat", "Stats"),
      id: "Sejak New Beginnings Stormslinger adalah class Dex. Untuk physical dan health, tujuan akhirnya sama: cukup Con supaya tidak mati, sisanya Dex. Stat hybrid ada di bagiannya sendiri.",
      en: "Since New Beginnings the Stormslinger is a Dex class. For physical and health the end point is the same: enough Con to stay alive, the rest into Dex. Hybrid stats have their own section.",
      butir: {
        id: [
          "Sesudah update, dari penulis build satu stat di bawah: 10 sampai 15 Con, sisanya Dex.",
          "Physical, versi terbaru dari ire7687: 15-20 Con dulu, sesudah itu semuanya ke Dex. Con boleh naik sampai 25. Aman untuk pemula, karena zone pertama yang paling sering membunuh.",
          "Physical, urutan yang lebih agresif, dari sebelum update dengan Dex di tempat Str: 2 Dex untuk setiap 1 Con di party. Untuk solo atau Dread tinggi, 1:1.",
          "Health, dari sebelum update dengan Dex di tempat Str: sekitar 10 Con, sisanya Dex. Kalau solo, 15 Con.",
          "HP yang dikejar: 150-170 sebelum Hollow, dan di atas 200 untuk Undercoil.",
          "Panduan yang menyuruh melewati Dex ditulis sebelum 31 Desember. Saran itu sudah tidak berlaku.",
        ],
        en: [
          "After the update, from the author of the one-stat build below: 10 to 15 Con, the rest into Dex.",
          "Physical, the latest version from ire7687: 15 to 20 Con first, and everything into Dex after that. Con can go up to 25. Safe for beginners, because the first zone kills most runs.",
          "Physical, the more aggressive order, from before the update with Dex in place of Str: 2 Dex for every 1 Con in a party. For solo or high Dread, 1:1.",
          "Health, from before the update with Dex in place of Str: about 10 Con, the rest into Dex. For solo, 15 Con.",
          "Health to aim for: 150 to 170 before the Hollow, and above 200 for Undercoil.",
          "Guides that tell you to skip Dex were written before 31 December. That advice no longer holds.",
        ],
      },
    },
    {
      nama: t("Urutan skill", "Skill order"),
      id: "Untuk build physical dan health. Sebelum level 8, waktu Fan the Hammer belum terbuka: Live Wire lalu Arc Round. Sesudahnya, putaran dasarnya:",
      en: "For the physical and health builds. Before level 8, while Fan the Hammer is still locked: Live Wire, then Arc Round. After that, the basic loop:",
      langkah: {
        id: ["Fan the Hammer.", "Arc Round.", "Ulangi. Selipkan Live Wire kalau giliran berikutnya milik musuh.", "Stormbringer kalau kamu perlu maju giliran. Tidak wajib, dan jarang perlu dipakai ulang."],
        en: ["Fan the Hammer.", "Arc Round.", "Repeat. Slip in Live Wire when the next turn belongs to an enemy.", "Stormbringer when you need to move up in the turn order. It is optional, and you rarely need to recast it."],
      },
      butir: {
        id: [
          "Pembuka dengan Encore (ire7687): Thunderclap, Stormbringer, Live Wire, Fan the Hammer, Arc Round, Live Wire, Fan the Hammer. Thunderclap gratis itu memberi sekitar 2 turn tambahan.",
          "Pembuka tanpa Encore: Twin Shot (atau Hellbrand kalau Hellsworn), Stormbringer, Live Wire, Fan the Hammer, lalu lanjut seperti di atas.",
          "Di Dread tinggi, Thunderclap tetap berguna untuk menjaga Discharge kalau counter-mu tidak keluar.",
          "Level 1 sampai 2, sebelum Arc Round terbuka: Live Wire, Twin Shot, Twin Shot, Live Wire.",
        ],
        en: [
          "Opening with Encore (ire7687): Thunderclap, Stormbringer, Live Wire, Fan the Hammer, Arc Round, Live Wire, Fan the Hammer. That free Thunderclap gives you about 2 extra turns.",
          "Opening without Encore: Twin Shot (or Hellbrand as a Hellsworn), Stormbringer, Live Wire, Fan the Hammer, then continue as above.",
          "At high Dread, Thunderclap is still useful to hold your Discharge when the counter doesn't go off.",
          "Level 1 to 2, before Arc Round opens: Live Wire, Twin Shot, Twin Shot, Live Wire.",
        ],
      },
    },
    {
      nama: t("Boon", "Boons"),
      id: "Di antara kartu boon di toko Rune, beli Twin Fates dan Taproot lebih dulu. Boon khusus hybrid ada di bagiannya sendiri.",
      en: "Of the boon cards in the Rune shop, buy Twin Fates and Taproot first. Boons for hybrid have their own section.",
      butir: {
        id: [
          "Legendary: Twin Fates seawal mungkin. Encore kalau muncul (baru terbuka lewat Oath VI). Relentless memberi 6% damage lebih tiap turn berturut-turut ke target yang sama, sampai 30%.",
          "Endless Volley diperdebatkan. Fan the Hammer mengisi ulang dan menembak sampai jatah penuh, tapi tembakan sesudah reload 20% lebih lemah. Seorang pemain merasa damage-nya kurang tanpa boon ini, ire7687 menganggapnya lemah.",
          "Relic: Bottomless Cylinder (+2 peluru). Butuh Stormslinger level 25 dan cuma muncul di Hollow.",
          "Rare: Sweeping Blow, Drain Touch, Bounty Hunter, Opportunist, Fracture. Chain Arc juga layak sejak Arc Round diperkuat: lompatannya mengenai 1 musuh lagi.",
          "Piercing Strikes (Rare): hit physical-mu mengabaikan 25% block dan ward. Pakai untuk memecah ward boss.",
          "Common: Hot Barrels, Warmed Up, Thickened Skin, Catch Your Breath, Sawtooth.",
          "Yang dibakar: Scavenger dan boon Twin Shot.",
          "Gathering Clouds kuat kalau Discharge-mu terjaga, kata ire7687. Peringatan dari 27 November: petirnya, juga petir Riven Sky, tetap keluar waktu Undercoil menatap pemain, dan itu mematikan. Belum ada yang bilang apakah ini sudah diperbaiki, jadi hati-hati kalau kamu mau sampai boss terakhir.",
        ],
        en: [
          "Legendary: Twin Fates as early as possible. Encore if it shows up (it only unlocks with Oath VI). Relentless gives 6% more damage for each turn in a row on the same target, up to 30%.",
          "Endless Volley is disputed. Fan the Hammer reloads and fires a full load, but shots after the reload are 20% weaker. One player finds their damage too low without it, ire7687 calls it weak.",
          "Relic: Bottomless Cylinder (+2 rounds). It needs Stormslinger level 25 and only appears in the Hollow.",
          "Rare: Sweeping Blow, Drain Touch, Bounty Hunter, Opportunist, Fracture. Chain Arc is worth it too since Arc Round was buffed: it arcs to 1 more enemy.",
          "Piercing Strikes (Rare): your physical hits ignore 25% of block and wards. Use it to break boss wards.",
          "Common: Hot Barrels, Warmed Up, Thickened Skin, Catch Your Breath, Sawtooth.",
          "Burn these: Scavenger and the Twin Shot boons.",
          "Gathering Clouds is strong while you keep your Discharge up, says ire7687. A warning from 27 November: its lightning, and that of Riven Sky, still went off while the Undercoil was gazing at the player, and that is deadly. Nobody has said whether this is fixed, so be careful if you plan to reach the last boss.",
        ],
      },
      foto: [
        g("mark-your-cards", "Layar Deck of Fortune: contoh kartu yang ditandai di build health", "The Deck of Fortune screen: example cards marked for the health build", true),
        g("stormslinger-relics", "Riven Sky dan Gathering Clouds, dua relic yang berbahaya di boss terakhir", "Riven Sky and Gathering Clouds, two relics that are dangerous on the last boss", true),
        g("stormslinger-bottomless-cylinder", "Relic Bottomless Cylinder", "The Bottomless Cylinder relic"),
        g("stormslinger-boons-legendary", "Encore dan Relentless", "Encore and Relentless"),
      ],
    },
    {
      nama: "Oath",
      id: "Sembilan oath di build physical: Might, Thunder, Grounding Wire, Ruin, Tempest, Last Spark, Draw, Smoking Barrel, Iron Sights.",
      en: "The nine oaths of the physical build: Might, Thunder, Grounding Wire, Ruin, Tempest, Last Spark, Draw, Smoking Barrel, Iron Sights.",
      butir: {
        id: [
          "Tiap oath memakan Rune dan 1 skill point, jadi dari 44 poin di tree yang penuh, 9 dipakai oath.",
          "Seorang pemain senior mendahulukan poin tree, terutama Arc Round dan node magic, dan baru mengisi oath belakangan. Menurutnya cuma oath III, V, dan VIII yang lompatannya besar. Yang lain menganggap VI dan VII sekadar pengisi.",
          "Dua pilihan di satu segel boleh ditukar gratis di lobi, jadi oath tidak menghalangimu mencoba hybrid.",
          "Oath V: Tempest untuk physical, Gun untuk hybrid. Penulis build health bilang dua-duanya boleh.",
          "Oath IX (Dread 60), Iron Sights: +10% crit chance untuk Twin Shot dan Fan the Hammer di 3 Discharge atau lebih.",
          "Di Shrine of Oaths, build health memakai Oath of the Reaper di hutan, lalu Oath of the Hollow Crown di Hollow atau kalau ada Priest.",
          "Pengganti Oath of Blood sesudah dilemahkan, kata seorang pemain senior: Apothecary selalu kuat, Torrent juga jalan, dan Fang kalau kamu memakai set Alpha.",
        ],
        en: [
          "Every oath takes Runes and 1 skill point, so out of the 44 points in a full tree, 9 go to oaths.",
          "One veteran player puts tree points first, above all Arc Round and the magic nodes, and swears oaths later. In their view only oaths III, V and VIII are big jumps. Others call VI and VII filler.",
          "You can swap between the two options of a seal for free in the lobby, so oaths won't stop you from trying hybrid.",
          "Oath V: Tempest for physical, Gun for hybrid. The health build's author says either works.",
          "Oath IX (Dread 60), Iron Sights: +10% crit chance for Twin Shot and Fan the Hammer at 3 or more Discharge.",
          "At the Shrine of Oaths, the health build takes Oath of the Reaper in the forest, then Oath of the Hollow Crown in the Hollow or with a Priest.",
          "What replaces Oath of Blood since it was weakened, one veteran player says: Apothecary is always strong, Torrent works too, and Fang if you wear the Alpha set.",
        ],
      },
      foto: [
        g("stormslinger-oath-5", "Pilihan Oath V: Gun atau Tempest", "Oath V choices: Gun or Tempest"),
        g("stormslinger-oath-8", "Pilihan Oath VIII: Smoking Barrel atau Live Line", "Oath VIII choices: Smoking Barrel or Live Line"),
        g("stormslinger-oath-9", "Pilihan Oath IX: Iron Sights atau Storm King", "Oath IX choices: Iron Sights or Storm King"),
      ],
    },
    {
      nama: "Heirloom",
      id: "Pemainnya terbelah antara yang kedua dan ketiga. Yang pertama hampir tidak pernah disebut.",
      en: "Players are split between the second and the third. The first is hardly ever mentioned.",
      butir: {
        id: [
          "Tin Weathervane (level 18): musuh yang kamu dorong atau beri Shock menerima 10% damage lebih banyak dari semua orang. Harganya: Thunderclap jadi 5 mana lebih mahal. Dipakai ire7687 di physical dan hybrid, karena bonus Hair Trigger-nya tetap penuh.",
          "Hair-Trigger Spring (level 25): skill pertama sesudah reload cuma setengah mana, tapi bonus Hair Trigger turun dari 25% ke 15%. Pilih ini kalau mana selalu kurang, terutama di awal run.",
          "Beberapa pemain mulai dengan Spring, lalu pindah ke Weathervane sesudah boon mananya lengkap. Pemain yang menamatkan Dread 84 solo dengan hybrid tetap memakai Spring.",
        ],
        en: [
          "Tin Weathervane (level 18): enemies you push back or Shock take 10% more damage from everyone. The price: Thunderclap costs 5 more mana. ire7687 uses it for physical and hybrid, because it keeps the full Hair Trigger bonus.",
          "Hair-Trigger Spring (level 25): the first skill after a reload costs half its mana, but Hair Trigger's bonus drops from 25% to 15%. Take this if you are always short on mana, especially early in a run.",
          "Some players start with the Spring and move to the Weathervane once their mana boons are in. The player who cleared Dread 84 solo with hybrid kept the Spring.",
        ],
      },
      foto: [g("stormslinger-heirlooms-all", "Ketiga heirloom Stormslinger dengan efek, biaya, dan level terbukanya", "All three Stormslinger heirlooms with their effect, cost and unlock level", true)],
    },
    {
      nama: "Gear",
      id: "Berlaku untuk semua build. Yang dicari: crit chance, crit damage, HP, lalu lifesteal.",
      en: "This works for every build. Look for crit chance, crit damage and health, then lifesteal.",
      butir: {
        id: [
          "Senjata di hutan: Grizzlebore Flintlocks atau Tooth and Fang. Damage dasarnya sama, tapi Tooth and Fang memberi magic damage dan tembakan 15% lebih keras ke musuh yang ditandainya, jadi lebih cocok untuk hybrid.",
          "Senjata berikutnya: Usurper's Flintlocks atau Mirejaw. Deepstorm Flintlocks kalau kamu memakai Tin Weathervane, karena sama-sama memanfaatkan Shock.",
          "Armor: set Courier untuk build health. Untuk physical, mulai dengan Stormglass dan ganti ke set Courier kalau bisa kamu dapat, kecuali charm-nya. BootTheSnoot memecah setnya kalau mendapat The Unworthy's Coat.",
          "Kalung: Hollowheart Charm untuk lifesteal, atau Deepvein Pendant supaya HP dan heal-mu lebih besar.",
          "Sabuk: Orehide Girdle atau Plunderer's Purse. Punggung: Packleader's Cloak, yang satu set dengan anting Alphafang.",
          "Cincin dan anting: Emerald Ring, lalu Nightshade atau Veinglass.",
        ],
        en: [
          "Forest weapon: Grizzlebore Flintlocks or Tooth and Fang. Their base damage is the same, but Tooth and Fang adds magic damage and 15% harder shots at the enemy it marks, so it suits hybrid better.",
          "Next weapon: Usurper's Flintlocks or Mirejaw. Deepstorm Flintlocks if you use Tin Weathervane, because both work with Shock.",
          "Armour: the Courier set for the health build. For physical, start with Stormglass and switch to the Courier set if you can get it, except its charm. BootTheSnoot breaks up the set for The Unworthy's Coat.",
          "Necklace: Hollowheart Charm for lifesteal, or Deepvein Pendant for more health and bigger heals.",
          "Belt: Orehide Girdle or Plunderer's Purse. Back: Packleader's Cloak, which forms a set with the Alphafang earring.",
          "Rings and earrings: Emerald Rings, then Nightshade or Veinglass.",
        ],
      },
      foto: [
        g("stormslinger-forest-guns", "Dua pistol untuk hutan: Grizzlebore Flintlocks (kiri) dan Tooth and Fang (kanan)", "Two forest guns: Grizzlebore Flintlocks (left) and Tooth and Fang (right)", true),
        g("stormslinger-flintlocks", "Usurper's Flintlocks dan Deepstorm Flintlocks berdampingan", "Usurper's Flintlocks and Deepstorm Flintlocks side by side", true),
      ],
    },
    {
      nama: t("Build satu stat yang tamat Dread 84 sendirian", "The one-stat build that cleared Dread 84 alone"),
      id: "Dibagikan seorang pemain pada 27 Desember, bersama layar hasil run-nya: Dread 84 solo dalam 43 turn dan 1 jam 27 menit, dengan pukulan terbesar 282 dari Arc Round.",
      en: "Shared by one player on 27 December together with the result screen: Dread 84 solo in 43 turns and 1 hour 27 minutes, with a biggest hit of 282 from Arc Round.",
      butir: {
        id: [
          "Stat: 10 sampai 15 Con, sisanya Dex, kata penulisnya sesudah update. Waktu run itu sisanya masih Str. Kalau gear-mu belum ada, mulai 1:1 Con dan stat damage-mu.",
          "Oath: Vigor, Quickdraw, Grounding Wire, Iron, Gun, Last Spark, Endless Sky, Smoking Barrel, Iron Sights. Smoking Barrel membuat cooldown Fan the Hammer jadi 1 turn.",
          "Boon yang ditandai: Catch Your Breath III, lifesteal II, Twin Fates, Thickened Skin III, Piercing Strikes, Spell Sap.",
          "Gear: The Unworthy Crown atau helm Courier, armor dan kalung Courier, 2 Veinglass Earring, 2 Emerald Ring, senjata Epic, dan jubah yang menambah max HP.",
          "Ras: Kitsune supaya tahan lama, Hellsworn di party atau bersama Priest. Oath Shrine: Hollow Crown.",
          "Encounter yang dihindari di Dread 84: Goblin Fort, Rootwarren karena terlalu lama, Tithe Hold, Lure Pools, dan Silt Beds. Jangan pakai Arc Round ke Wraith.",
        ],
        en: [
          "Stats: 10 to 15 Con, the rest into Dex, says the author since the update. In the run itself the rest was still Str. Without gear, start with Con and your damage stat 1:1.",
          "Oaths: Vigor, Quickdraw, Grounding Wire, Iron, Gun, Last Spark, Endless Sky, Smoking Barrel, Iron Sights. Smoking Barrel brings Fan the Hammer down to a 1-turn cooldown.",
          "Boons to mark: Catch Your Breath III, lifesteal II, Twin Fates, Thickened Skin III, Piercing Strikes, Spell Sap.",
          "Gear: The Unworthy Crown or a Courier helmet, Courier armour and necklace, 2 Veinglass Earrings, 2 Emerald Rings, an Epic weapon and a cape with max health.",
          "Race: Kitsune to last longer, Hellsworn in a party or with a Priest. Shrine oath: Hollow Crown.",
          "Encounters to skip at Dread 84: Goblin Fort, the Rootwarren because it takes too long, Tithe Hold, Lure Pools and Silt Beds. Don't use Arc Round on Wraiths.",
        ],
      },
      foto: [
        g("stormslinger-tree-strength", "Tree build satu stat. Nomor 12 sampai 18 muncul dua kali karena salah ketik. Yang sudah dipastikan penulisnya: cabang Arc di kanan (18 sampai 23) diambil paling akhir", "The one-stat tree. Numbers 12 to 18 appear twice by mistake. The author has only confirmed that the Arc branch on the right (18 to 23) comes last", true),
        g("unworthy-crown", "The Unworthy Crown", "The Unworthy Crown"),
      ],
    },
    {
      nama: t("Build magic untuk Dread tinggi", "A magic build for high Dread"),
      id: "Dari satu pemain yang banyak menjawab di dua utas. Dia sampai ke Undercoil sendirian di Dread 84, belum tamat. Ini build untuk belakangan: pemain lain yang memakai Int penuh sejak awal butuh sekitar 50 turn untuk satu boss.",
      en: "From one player who answers a lot in two threads. They reached the Undercoil alone at Dread 84, not a clear. It is a late build: another player who went full Int from the start needed about 50 turns for one boss.",
      butir: {
        id: [
          "Stat: 2 Con untuk tiap 1 Int kalau solo atau di Dread tinggi, dan kebalikannya di Dread rendah.",
          "Oath: Vigor, Thunder, Grounding Wire, Iron, Gun, Last Spark, Draw, Smoking Barrel, Storm King.",
          "Cara main: selang-seling Live Wire dan Fan the Hammer supaya terus Charged dan dapat giliran tambahan, lalu habiskan giliran itu untuk Arc Round dan Fan the Hammer.",
          "Ambil Return Fire dan Static Charge dulu, supaya Conductor bisa muncul.",
        ],
        en: [
          "Stats: 2 Con for every 1 Int when solo or at high Dread, and the other way round at low Dread.",
          "Oaths: Vigor, Thunder, Grounding Wire, Iron, Gun, Last Spark, Draw, Smoking Barrel, Storm King.",
          "How to play: alternate Live Wire and Fan the Hammer to stay Charged and get extra turns, then spend those turns on Arc Round and Fan the Hammer.",
          "Take Return Fire and Static Charge first, so that Conductor can show up.",
        ],
      },
      foto: [
        g("stormslinger-tree-magic", "Tree build magic dengan 9 oath. Garis merah dan biru adalah coretan pemainnya", "The magic tree with all 9 oaths. The red and blue lines were drawn by the player", true),
      ],
    },
    {
      nama: t("Hybrid: untuk siapa", "Hybrid: who it suits"),
      id: "Build ini membagi poin ke Dex dan Int. Fan the Hammer sedikit lebih lemah, tapi counter Live Wire dan Arc Round jadi sumber damage yang sama pentingnya. Dari utas hybrid ire7687 (disunting 24 Desember), build BootTheSnoot, dan obrolannya sampai 26 Desember. ire7687 sudah mengganti Str dengan Dex di stat-nya.",
      en: "This build splits its points between Dex and Int. Fan the Hammer gets a little weaker, but Live Wire's counter and Arc Round become just as important. From ire7687's hybrid thread (edited 24 December), BootTheSnoot's build and the talk up to 26 December. ire7687 has since replaced Str with Dex in the stats.",
      butir: {
        id: [
          "Cocok kalau kamu bermain di party atau berdua dengan Mistwalker, sudah punya Oath of the Gun, dan ingin rotasi yang lebih bervariasi.",
          "Kurang cocok kalau kamu solo dan mudah mati: Dex, Int, dan Con berebut poin yang sama. ire7687 menyarankan physical untuk solo.",
          "Solo tetap bisa. Satu pemain menamatkan Dread 84 sendirian dengan hybrid, 25 Desember.",
          "Damage yang wajar menurut BootTheSnoot: Arc Round 200-400 per hit, dengan rekor 800. Seorang pemain Dread 40 mengakhiri run dengan 64 ribu damage, terbanyak di timnya.",
        ],
        en: [
          "Good if you play in a party or as a duo with a Mistwalker, already have Oath of the Gun, and want a more varied rotation.",
          "Less good if you play solo and die easily: Dex, Int and Con compete for the same points. ire7687 recommends physical for solo.",
          "Solo is still possible. One player cleared Dread 84 alone with hybrid on 25 December.",
          "Normal damage according to BootTheSnoot: Arc Round for 200 to 400 a hit, with a record of 800. One Dread 40 player finished with 64 thousand damage, the most in their team.",
        ],
      },
    },
    {
      nama: t("Hybrid: urutan skill tree", "Hybrid: skill tree order"),
      id: "Urutan ire7687, dengan nomor yang sama seperti di gambar. Tidak ada keystone: Cold Iron menurunkan magic, dan itu separuh dari build ini.",
      en: "ire7687's order, with the same numbers as in the picture. There is no keystone: Cold Iron lowers magic, and that is half of this build.",
      langkah: {
        id: [
          "Hammer di kiri sampai ujung, untuk Fan the Hammer.",
          "Arc di kanan sampai ujung, sekaligus. Physical memecahnya jadi dua tahap, hybrid tidak.",
          "Cylinder di kiri atas, cuma lengan atasnya.",
          "Grounded di kanan atas, untuk Live Wire. Ini didahulukan sebelum Tempest.",
          "Tempest di kanan bawah, untuk Stormbringer.",
          "Quickdraw di atas, berakhir di Overcharge.",
          "Sisa poin: satu node kecil di samping Tempest.",
        ],
        en: [
          "Hammer on the left to the end, for Fan the Hammer.",
          "Arc on the right to the end, in one go. Physical splits it into two stages, hybrid doesn't.",
          "Cylinder at the upper left, only its upper arm.",
          "Grounded at the upper right, for Live Wire. It comes before Tempest.",
          "Tempest at the lower right, for Stormbringer.",
          "Quickdraw at the top, ending at Overcharge.",
          "Leftover point: one small node next to Tempest.",
        ],
      },
      butir: {
        id: [
          "Banyak yang bertanya soal lengan Cylinder satunya, yang memberi mana waktu reload. ire7687 melewatinya, karena boon Mana Leech sudah menutup kebutuhan mana.",
          "Sudah punya tree physical? Lepas Cold Iron dan lengan luar Cylinder (yang memberi mana saat reload), ambil Grounded, dan selesaikan Arc.",
        ],
        en: [
          "Many ask about the other Cylinder arm, the one that gives mana on a reload. ire7687 skips it, because the Mana Leech boon already covers your mana.",
          "Already have the physical tree? Drop Cold Iron and the outer Cylinder arm (the one that gives mana on a reload), take Grounded and finish Arc.",
        ],
      },
      foto: [g("stormslinger-tree-hybrid", "Tree hybrid dari utas ire7687: ikuti nomor 1 sampai 7. Nama oath-nya ada di lingkaran luar", "The hybrid tree from ire7687's thread: follow numbers 1 to 7. The oath names are on the outer ring", true)],
    },
    {
      nama: t("Hybrid: oath", "Hybrid: oaths"),
      id: "Might, Thunder, Grounding Wire, Ruin, Oath of the Gun, Last Spark, Draw, Oath of the Live Line, Oath of the Storm King. Yang berbeda dari physical cuma V, VIII, dan IX:",
      en: "Might, Thunder, Grounding Wire, Ruin, Oath of the Gun, Last Spark, Draw, Oath of the Live Line, Oath of the Storm King. Only V, VIII and IX differ from physical:",
      butir: {
        id: [
          "V, Oath of the Gun (Dread 25): tiap tembakan Twin Shot dan Fan the Hammer dapat 1 magic damage. Ini wajib. Tanpa oath ini, Int-mu cuma menguatkan Fan the Hammer dengan setengah nilainya.",
          "VIII, Oath of the Live Line: Live Wire jadi gratis. Smoking Barrel tidak perlu, karena di rotasi hybrid Fan the Hammer memang cuma keluar tiap dua turn.",
          "IX, Oath of the Storm King (Dread 60): petir dari Stormbringer bisa crit.",
          "VII hampir tidak berpengaruh, kata ire7687. Draw sedikit membantu menghabisi musuh di awal.",
        ],
        en: [
          "V, Oath of the Gun (Dread 25): every Twin Shot and Fan the Hammer shot gains 1 magic damage. This one is a must. Without it your Int only strengthens Fan the Hammer at half its rate.",
          "VIII, Oath of the Live Line: Live Wire becomes free. You don't need Smoking Barrel, because the hybrid rotation only uses Fan the Hammer every two turns anyway.",
          "IX, Oath of the Storm King (Dread 60): the lightning from Stormbringer can crit.",
          "VII hardly matters, says ire7687. Draw helps a little to finish off enemies early on.",
        ],
      },
    },
    {
      nama: t("Hybrid: stat", "Hybrid: stats"),
      id: "ire7687 dan BootTheSnoot memakai pola yang sama, dan pola ini diulang sampai run selesai:",
      en: "ire7687 and BootTheSnoot use the same pattern, and you repeat it until the run ends:",
      langkah: {
        id: [
          "10 Dex dulu.",
          "8-10 Con kalau kamu mudah mati. Ini juga pilihan.",
          "Level-up pertama: 3 poin lagi ke Dex.",
          "Level-up berikutnya: 1 poin ke Con dan 2 poin ke Int. Lalu kembali ke langkah 3.",
        ],
        en: [
          "10 Dex first.",
          "8 to 10 Con if you die easily. This is optional too.",
          "First level-up: 3 more points into Dex.",
          "Next level-up: 1 point into Con and 2 points into Int. Then go back to step 3.",
        ],
      },
      butir: {
        id: [
          "Di party dengan healer, satu pemain Dread 60 memakai Str dan Int 1:1 tanpa Con tambahan. Itu sebelum update, jadi sekarang pakai Dex.",
          "Solo: pemain yang menamatkan Dread 84 punya 10 Con di zone pertama dan 20 Con di Hollow, dengan 2 Str untuk setiap 1 Int. Sekarang Dex menggantikan Str.",
          "Sesudah update pendapatnya terbagi. Seorang pemain bilang hybrid sudah mati, yang lain menduga hybrid mungkin lebih bagus di party.",
          "Jangan ambil tawaran +30% damage dengan bayaran 35% max HP. Seorang pemain cuma punya 108 HP di level 17 karena itu, padahal biasanya sekitar 160.",
        ],
        en: [
          "In a party with a healer, one Dread 60 player ran Str and Int 1:1 without extra Con. That was before the update, so use Dex now.",
          "Solo: the player who cleared Dread 84 had 10 Con in the first zone and 20 Con in the Hollow, with 2 Str for every 1 Int. Dex now takes the place of Str.",
          "Opinions are split since the update. One player says hybrid is dead, another thinks it might be better in a party.",
          "Don't take the deal that gives +30% damage for 35% of your max health. It left one player with only 108 health at level 17, when about 160 is normal.",
        ],
      },
    },
    {
      nama: t("Hybrid: boon", "Hybrid: boons"),
      id: "Dua hal yang dikejar: mana yang tidak habis, dan Live Wire yang mengenai semua musuh.",
      en: "You are after two things: mana that doesn't run out, and a Live Wire that hits every enemy.",
      butir: {
        id: [
          "Mana Leech (Rare): hit magic mengambil 2 mana dari target untukmu. Live Wire, Fan the Hammer, dan Arc Round bisa mengenai banyak musuh, jadi satu boon ini hampir menyelesaikan soal mana. Pemain sering menyebutnya mana siphon.",
          "Conductor (Rare): counter Live Wire mengenai semua musuh. Boon ini baru muncul sesudah kamu punya Return Fire dan Static Charge.",
          "Return Fire (Common): counter Live Wire +20%, +40%, lalu +60%. Static Charge (Rare): mulai fight dengan 1 Discharge.",
          "Legendary: Twin Fates kalau dapatnya awal, lalu Encore atau Mana Mantle. Mana Mantle mengubah 30% damage yang kamu terima jadi mana, dan memberi +10% magic damage di atas setengah mana.",
          "Rare lain: Drain Touch untuk bertahan, Chain Arc, dan Storm Surge, yang menaikkan petir Stormbringer dari 57,5% ke 75%.",
          "Common lain: Thickened Skin, Catch Your Breath, Live Round (Arc Round mengembalikan 7 mana di rank 3), Spellthread, Arcane Focus, dan Wide Weave.",
          "Untuk ward boss: Spell Sap, yang menurut ire7687 membuat magic damage dua kali lipat ke ward, dan Piercing Strikes.",
          "Yang dibakar ire7687: Ride the Lightning dan Living Battery.",
        ],
        en: [
          "Mana Leech (Rare): magic hits take 2 mana from the target and give it to you. Live Wire, Fan the Hammer and Arc Round can all hit many enemies, so this one boon nearly solves your mana. Players often call it mana siphon.",
          "Conductor (Rare): Live Wire's counter hits every enemy. It only shows up once you have Return Fire and Static Charge.",
          "Return Fire (Common): Live Wire's counter +20%, +40%, then +60%. Static Charge (Rare): start a fight with 1 Discharge.",
          "Legendary: Twin Fates if you find it early, then Encore or Mana Mantle. Mana Mantle turns 30% of the damage you take into mana and gives +10% magic damage above half mana.",
          "Other Rares: Drain Touch to stay alive, Chain Arc, and Storm Surge, which raises Stormbringer's lightning from 57.5% to 75%.",
          "Other Commons: Thickened Skin, Catch Your Breath, Live Round (Arc Round gives back 7 mana at rank 3), Spellthread, Arcane Focus and Wide Weave.",
          "For boss wards: Spell Sap, which ire7687 says doubles magic damage against wards, and Piercing Strikes.",
          "ire7687 burns Ride the Lightning and Living Battery.",
        ],
      },
      foto: [
        g("stormslinger-conductor", "Conductor, dan boon magic yang cocok dengannya. Titik di kanan menunjukkan rank-nya", "Conductor, and the magic boons that go with it. The dots on the right show the rank", true),
        g("stormslinger-cards-hybrid", "Kartu yang ditandai pemain hybrid: Return Fire rank 3, Storm Surge, dan Mana Mantle", "Cards marked by a hybrid player: Return Fire rank 3, Storm Surge and Mana Mantle", true),
      ],
    },
    {
      nama: t("Hybrid: kalau mana kurang", "Hybrid: when you run out of mana"),
      id: "Masalah paling sering di awal run, sebelum boon mananya datang.",
      en: "The most common problem early in a run, before the mana boons arrive.",
      butir: {
        id: [
          "Pakai Focus di turn 1. Discharge-mu masih kosong, jadi tidak ada yang hilang, kecuali kamu punya boon Static Charge, yang memberimu 1 sejak awal.",
          "Tunda Stormbringer. Biayanya 30 mana, dan putaran dasarnya jalan tanpa skill itu.",
          "Di camp, seorang pemain dua kali memilih rest untuk +4 mana sebelum mencari Mana Leech atau Live Round.",
          "Catch Your Breath rank 3 membuatmu mulai dengan sekitar 22 mana. Itu cukup untuk sebagian besar skill di turn 1, tapi belum untuk Stormbringer, yang biayanya 30 dengan Oath of the Gun.",
          "Kalau masih kurang, pakai Hair-Trigger Spring dulu, bukan Tin Weathervane.",
        ],
        en: [
          "Use Focus on turn 1. You have no Discharge yet, so nothing is lost, unless you hold the Static Charge boon, which starts you with 1.",
          "Hold back Stormbringer. It costs 30 mana, and the basic loop works without it.",
          "At camp, one player rests twice for +4 mana before looking for Mana Leech or Live Round.",
          "Catch Your Breath at rank 3 starts you with about 22 mana. That covers most of your skills on turn 1, but not Stormbringer, which costs 30 with Oath of the Gun.",
          "If that is still not enough, start with Hair-Trigger Spring instead of Tin Weathervane.",
        ],
      },
    },
    {
      nama: t("Hybrid: urutan tiap turn", "Hybrid: turn by turn"),
      id: "Di hybrid, Live Wire yang membuka tiap putaran. Dengan urutan ini Fan the Hammer juga dapat Hair Trigger, bonus 25% yang muncul sesudah reload.",
      en: "With hybrid, Live Wire opens every loop. In this order Fan the Hammer also gets Hair Trigger, the 25% bonus that comes after a reload.",
      langkah: {
        id: [
          "Live Wire. Dengan Static Charge dan counter-nya, kamu sudah punya 3 Discharge di giliran berikutnya.",
          "Fan the Hammer.",
          "Arc Round, selama dua skill tadi masih cooldown.",
          "Ulangi dari Live Wire. Pakai Twin Shot cuma kalau tidak ada skill lain.",
        ],
        en: [
          "Live Wire. With Static Charge and its counter, you already hold 3 Discharge on your next turn.",
          "Fan the Hammer.",
          "Arc Round, while the other two are on cooldown.",
          "Repeat from Live Wire. Only use Twin Shot when nothing else is ready.",
        ],
      },
      butir: {
        id: [
          "Fight panjang dan boss: buka dengan Stormbringer, lalu Fan the Hammer, lalu Arc Round. Satu pemain menghabisi boss dalam 2 sampai 3 turn dengan ini.",
          "Dengan Encore: Thunderclap (gratis), Stormbringer, Fan the Hammer, Arc Round, Live Wire.",
          "ire7687 memakai Stormbringer setiap kali siap. Pemain lain merasa satu turn untuk menyiapkannya terlalu mahal di fight pendek. Keduanya tidak pernah memakai recast-nya.",
          "Jangan menunda Fan the Hammer cuma demi Hair Trigger, kata seorang pemain. Turn yang hilang lebih mahal daripada bonusnya.",
          "Sebelum level 8: Live Wire dan Arc Round, bergantian.",
        ],
        en: [
          "Long fights and bosses: open with Stormbringer, then Fan the Hammer, then Arc Round. One player finishes bosses in 2 to 3 turns this way.",
          "With Encore: Thunderclap (free), Stormbringer, Fan the Hammer, Arc Round, Live Wire.",
          "ire7687 uses Stormbringer whenever it is ready. Another player finds the turn it takes too expensive in short fights. Neither ever uses the recast.",
          "Don't delay Fan the Hammer just for Hair Trigger, says one player. The lost turn costs more than the bonus gives.",
          "Before level 8: Live Wire and Arc Round, one after the other.",
        ],
      },
    },
    {
      nama: t("Hybrid: gear dan oath shrine", "Hybrid: gear and shrine oath"),
      id: "Gear-nya sama dengan physical. Yang boleh kamu ubah:",
      en: "The gear is the same as for physical. What you can change:",
      butir: {
        id: [
          "Cincin: satu Emerald Ring dan satu Sapphire Ring, atau cincin Quartz, yang memberi stat keduanya dengan angka sedikit lebih kecil. ire7687 tetap memilih Emerald untuk crit.",
          "Anting: dua Nightshade, atau Raven Quill.",
          "Quartz didapat dari menambang, tapi kamu harus turun sampai ke vault, kata seorang pemain.",
          "Mirejaw Flintlocks (Epic, 16 base damage) memberi magic damage. Tembakan pertamamu tiap turn meninggalkan gumpalan yang meledak di giliran musuh itu, sebesar 50% dari tembakannya.",
          "Thunderwick Coat: dapat 1 Discharge tiap kamu meninggalkan musuh dalam keadaan Shocked. Belum ada yang membandingkannya dengan set Courier.",
          "Shrine of Oaths menurut BootTheSnoot: Hollow Crown cuma di zone pertama, lalu Torrent, atau Gilded Hand kalau kamu memegang 500 gold. Reaper atau Tithe kalau belum punya lifesteal.",
        ],
        en: [
          "Rings: one Emerald Ring and one Sapphire Ring, or a Quartz ring, which gives the stats of both with slightly smaller numbers. ire7687 still prefers Emerald for the crit.",
          "Earrings: two Nightshade, or Raven Quill.",
          "Quartz comes from mining, but you have to go all the way down to the vault, says one player.",
          "Mirejaw Flintlocks (Epic, 16 base damage) add magic damage. Your first shot each turn leaves a glob that bursts on that enemy's turn, for 50% of the shot.",
          "Thunderwick Coat: gain 1 Discharge whenever you leave an enemy Shocked. Nobody has compared it with the Courier set yet.",
          "Shrine of Oaths according to BootTheSnoot: Hollow Crown in the first zone only, then Torrent, or Gilded Hand if you hold 500 gold. Reaper or Tithe while you have no lifesteal.",
        ],
      },
    },
    {
      nama: "Party",
      id: "Class ini paling terasa sendirian atau berdua. Di party empat orang di Dread 84, dua pemain yang sudah mencobanya bilang damage-nya terlalu kecil. Salah satunya menyarankan Ranger atau class lain.",
      en: "The class shines alone or in a duo. In a party of four at Dread 84, two players who tried it say it deals too little damage. One of them suggests a Ranger or another class instead.",
      butir: {
        id: [
          "Mistwalker: pasangan yang paling sering dipuji. Riposte dan Live Wire sama-sama membalas tiap serangan musuh, dan Mistwalker menambah crit damage.",
          "Priest untuk ward dan heal, supaya kamu bisa mengurangi Con. Ranger juga cocok.",
          "Sebagai satu-satunya penyerang di party, Dread 60 sampai 70 masih sanggup. Dread 80 terlalu berat, kata para pemain.",
          "Simpan Thunderclap untuk teman yang butuh satu giliran lagi, misalnya waktu ultimate-nya baru habis.",
          "Twinroot Ring tidak perlu dikejar lagi, karena sejak Christmas Update tidak membagi penyembuhan ke teman.",
        ],
        en: [
          "Mistwalker: the partner players praise most. Riposte and Live Wire both answer every enemy attack, and the Mistwalker adds crit damage.",
          "A Priest for wards and healing, so you can cut back on Con. A Ranger fits as well.",
          "As the only damage dealer in a party, Dread 60 to 70 is manageable. Dread 80 is too much, players say.",
          "Save Thunderclap for a teammate who needs one more turn, for example when their ultimate has just run out.",
          "Twinroot Ring is no longer worth chasing, because since the Christmas Update it does not share healing with allies.",
        ],
      },
    },
    {
      nama: t("Solo di Dread tinggi", "Solo at high Dread"),
      id: "Saran dari pemain yang menamatkan Dread 84 sendirian, 25-26 Desember. Bagian terberatnya adalah awal run, jadi pilih vow yang baru terasa belakangan.",
      en: "Advice from the player who cleared Dread 84 alone, 25 to 26 December. The start of the run is the hardest part, so pick vows that only bite later.",
      butir: {
        id: [
          "Hindari Swarming Wilds (satu musuh tambahan masuk sesudah yang pertama mati) dan Deeper Woods (XP 20% lebih sedikit).",
          "Vow Eclipse yang ungu kebanyakan murah: ambil itu dulu.",
          "Bloodscent memberi +3 Dread untuk musuh yang memukul paling banyak 15% lebih keras. Dia lebih suka itu daripada Sharpened Fangs rank 3, yang +30% damage musuh untuk +1 Dread.",
          "Rasnya Kitsune. BootTheSnoot menambahkan: jangan ambil boss sebelum punya Hollowheart Charm atau Plunderer's Purse, kecuali di party.",
        ],
        en: [
          "Avoid Swarming Wilds (one more enemy joins after the first one dies) and Deeper Woods (20% less XP).",
          "Most of the purple Eclipse vows are cheap: take those first.",
          "Bloodscent gives +3 Dread for enemies that hit at most 15% harder. They prefer it to Sharpened Fangs rank 3, which is +30% enemy damage for +1 Dread.",
          "Their race was Kitsune. BootTheSnoot adds: skip bosses until you have Hollowheart Charm or Plunderer's Purse, unless you are in a party.",
        ],
      },
    },
    { nama: t("Kelemahan yang perlu diingat", "Weak spots to remember"), id: "Lintah menghabiskan lifesteal-mu, jadi hindari di awal. Affix Shrouded dan Tithing yang dulu menyulitkan class ini sudah diganti di New Beginnings. Waktu melawan boss pembuka class ini, putuskan langkahmu sebelum giliranmu tiba: menunggu sekitar 3 detik saja bisa membuatmu langsung mati.", en: "Leeches eat your lifesteal, so avoid them early on. The Shrouded and Tithing affixes that used to trouble this class were replaced in New Beginnings. When you fight the boss that unlocks this class, decide your move before your turn comes: waiting about 3 seconds can get you killed outright." },
    {
      nama: t("Membuka class ini sebagai Ranger", "Unlocking it as a Ranger"),
      id: "Langkah menuju boss-nya ada di panduan utama, bagian Cara membuka subclass. Untuk fight-nya sendiri, para pemain menyarankan:",
      en: "The steps to reach the boss are in the main guide, under How to unlock the subclasses. For the fight itself, players suggest:",
      butir: {
        id: [
          "Solo: hampir semua poin ke Con, 20 sampai 23 waktu kamu tiba, dan cuma 5 sampai 10 ke stat damage. Damage-nya datang dari boon.",
          "Jangan memakai vow yang menaikkan damage musuh di run itu.",
          "Kitsune atau Revenant paling aman untuk solo. Boon Dueling Step membantu: +40% crit chance sesudah kamu dodge.",
          "Kumpulkan 3 Mark, lalu habiskan boss-nya secepat mungkin.",
          "Berdua dengan Priest jauh lebih mudah.",
        ],
        en: [
          "Solo: almost every point into Con, 20 to 23 by the time you arrive, and only 5 to 10 in your damage stat. The damage comes from boons.",
          "Don't use vows that raise enemy damage on that run.",
          "Kitsune or Revenant are the safest for solo. The Dueling Step boon helps: +40% crit chance after you dodge.",
          "Build up 3 Marks, then finish the boss as fast as you can.",
          "A duo with a Priest is much easier.",
        ],
      },
    },
    { nama: t("Sejak Christmas Update", "Since the Christmas Update"), id: "Hair-Trigger Spring sekarang memberi biaya setengah mana, bukan gratis, dan bonus Hair Trigger-nya 15%. Tanpa heirloom itu, bonusnya turun dari 35% ke 25%. Hot Lead turun dari 0,24 ke 0,22 per Discharge. Catatan update menulis Arc Round dan Thunderclap membuatmu Charged, tapi menurut pemain efek itu dicabut sekitar satu jam kemudian, dan tooltip terbaru memang tidak menyebutnya.", en: "Hair-Trigger Spring now gives half mana cost instead of a free cast, with its Hair Trigger bonus at 15%. Without that heirloom the bonus fell from 35% to 25%. Hot Lead fell from 0.24 to 0.22 per Discharge. The update notes say Arc Round and Thunderclap make you Charged, but players say that was removed about an hour later, and the latest tooltips indeed don't mention it." },
  ],
};

