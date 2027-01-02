// Build Rogue untuk halaman panduan Grimwilds. Bahan: utas #builds "Floodgate and Coiled knives/backstab" (zutokaka,
// postingan pembuka disunting 18 Desember, obrolan sampai 26 Desember) dan "Rogue of belief and crits" (Aleccx07).
// Teks efek dari tooltip di screenshot pemain. Efek Blood Scent dan Rootfang dari catatan patch resmi 21 Desember.
import { g, t } from "./grimwilds-gambar.mjs";

export const rogue = {
  judul: t("Build Rogue", "Rogue build"),
  ket: t(
    "Class stealth yang paling dekat dengan gaya assassin: Bleed, pisau, dan crit besar. Digabung dari dua utas Rogue terbesar di Discord resminya, tulisan zutokaka dan Aleccx07, termasuk obrolan sesudah Christmas Update.",
    "The stealth class, and the closest thing to an assassin: Bleed, knives and big crits. Combined from the two largest Rogue threads on the official Discord, by zutokaka and Aleccx07, including the talk after the Christmas Update.",
  ),
  baris: [
    {
      nama: t("Pilih build", "Which build"),
      id: "Ada dua build, dan keduanya memakai stat dan gear yang hampir sama. Kalau baru mulai, pakai Coiled.",
      en: "There are two builds, and they share almost the same stats and gear. If you are new, start with Coiled.",
      butir: {
        id: [
          "Coiled (keystone kiri): menunggu di Stealth, lalu satu Backstab besar ke satu musuh. Enak di awal, untuk solo, dan kalau kamu satu-satunya sumber damage di tim.",
          "Floodgate (keystone kanan): melempar Fan of Blades untuk menumpuk Bleed dan memicu Hemorrhage ke satu gerombolan. Lemah di awal, tapi jadi pembersih gerombolan terbaik di party Dread tinggi.",
          "Pindah ke Floodgate kalau Dread 30 seal sudah terbuka dan tim punya damage dealer lain. Build ini baru benar-benar jalan dengan heirloom Surgeon's Roll, Deck of Fortune tier II, dan Oath of the Crimson Tally dari Dread 50.",
        ],
        en: [
          "Coiled (left keystone): wait in Stealth, then land one huge Backstab on a single enemy. Good early, for solo runs, and when you are the team's only damage dealer.",
          "Floodgate (right keystone): throw Fan of Blades to stack Bleed and set off Hemorrhages across a whole wave. Weak early, but the best wave clearer in a high Dread party.",
          "Move to Floodgate once your Dread 30 seal is broken and the team has another damage dealer. It only really works with the Surgeon's Roll heirloom, Deck of Fortune tier II and the Oath of the Crimson Tally from Dread 50.",
        ],
      },
    },
    {
      nama: t("Cara kerja Bleed dan pisau", "How Bleed and knives work"),
      id: "Hampir semua damage Rogue berputar di sini, jadi pahami bagian ini dulu.",
      en: "Almost all Rogue damage runs through this, so learn this part first.",
      butir: {
        id: [
          "Bleed bertumpuk sampai 7, atau 5 kalau kamu memakai Floodgate (tooltip-nya menulis batasnya turun 2). Kalau tumpukannya sudah penuh, Bleed berikutnya memicu Hemorrhage: damage Bleed-nya keluar saat itu juga.",
          "Hemorrhage ketiga adalah Major Hemorrhage. Damage-nya paling besar, lalu Bleed di musuh itu habis dan kamu mulai lagi dari nol.",
          "Pisau yang dilempar dari Stealth punya peluang 60% memantul ke satu musuh lain di dekatnya.",
          "Pisau terisi dari awal giliranmu, dodge, Focus, membunuh musuh, dan Hemorrhage kalau kamu punya Surgeon's Roll.",
          "Tiap pisau memakai 2,5 mana. Lemparan penuh berisi 6 pisau berarti 15 mana.",
          "Stack Bleed dihitung bersama satu tim. Teman yang memberi Bleed membantu, tapi bisa juga memicu Hemorrhage sebelum bonusmu siap.",
        ],
        en: [
          "Bleed stacks up to 7, or 5 with Floodgate (its tooltip lowers the limit by 2). Once the stack is full, the next Bleed sets off a Hemorrhage: the Bleed damage lands right away.",
          "The third Hemorrhage is a Major Hemorrhage. It hits hardest, then the Bleed on that enemy is used up and you start from zero.",
          "Knives thrown from Stealth have a 60% chance to bounce to one other enemy nearby.",
          "Knives come back at the start of your turn, from dodging, Focus and kills, and from Hemorrhages if you own Surgeon's Roll.",
          "Each knife costs 2.5 mana. A full throw of 6 knives means 15 mana.",
          "Bleed stacks are shared by the whole team. A teammate's Bleed helps, but it can also set off the Hemorrhage before your bonuses are ready.",
        ],
      },
    },
    {
      nama: t("Skill tree Coiled", "Coiled skill tree"),
      id: "Urutan nomor di gambarnya, dibuat zutokaka. Nama node-nya kami cocokkan dari daftar node di utas yang sama. Gambarnya dari 21 Desember, beberapa jam sebelum Christmas Update. Aleccx07 sudah mengubah tree Coiled-nya sesudah itu, tapi belum membagikannya.",
      en: "The order of the numbers in the picture, drawn by zutokaka. We matched the node names with the node lists in the same thread. The picture is from 21 December, a few hours before the Christmas Update. Aleccx07 has changed their Coiled tree since then but hasn't shared it.",
      langkah: {
        id: [
          "Cabang Ambush di kiri: Twist the Knife dan Cheap Shot (1 dan 2).",
          "Cabang Veil di kiri atas: Shadowstep dan Vanishing Act (3 dan 4).",
          "Keystone Coiled Strike (5). Tiap giliran menunggu di Stealth menambah 20% damage, sampai 3 kali. Gantinya, Stealth tidak lagi memberi dodge. Sejak patch 1 Januari 2027, kalau Backstab dari Stealth membunuh musuh, kamu tetap di Stealth, stack-mu tidak hilang, dan kamu dapat giliran lagi.",
          "Ujung cabang Hemorrhage: Exsanguinate (6).",
          "Cabang Bloodscent: Blood Scent dan Serrated Knives (7 dan 8).",
          "Cabang Wayfarer sampai Ash Reading (9).",
        ],
        en: [
          "The Ambush branch on the left: Twist the Knife and Cheap Shot (1 and 2).",
          "The Veil branch at the top left: Shadowstep and Vanishing Act (3 and 4).",
          "The Coiled Strike keystone (5). Each turn you wait in Stealth adds 20% damage, up to 3 times. In return, Stealth no longer gives dodge. Since the 1 January 2027 patch, a Backstab from Stealth that kills keeps you in Stealth with your stacks, and you go again.",
          "The end of the Hemorrhage branch: Exsanguinate (6).",
          "The Bloodscent branch: Blood Scent and Serrated Knives (7 and 8).",
          "The Wayfarer branch up to Ash Reading (9).",
        ],
      },
      foto: [
        g("rogue-tree-coiled", "Urutan skill tree Coiled dari zutokaka, 1 sampai 9", "zutokaka's Coiled skill tree order, 1 to 9", true),
        g("rogue-twist-the-knife", "Twist the Knife: Backstab dari Stealth menambah 2 Bleed", "Twist the Knife: Backstab from Stealth adds 2 Bleed"),
        g("rogue-cheap-shot", "Cheap Shot: Backstab memukul lagi sebesar 40%", "Cheap Shot: Backstab strikes again for 40%"),
        g("rogue-vanishing-act", "Vanishing Act: cooldown Stealth berkurang 1 turn", "Vanishing Act: 1 turn off Stealth's cooldown"),
      ],
    },
    {
      nama: t("Coiled lain: Backstab 14.000", "Another Coiled tree: a 14,000 Backstab"),
      id: "Pemain ini mencatat Backstab 14.021 tanggal 24 Desember, naik dari 7.159 empat hari sebelumnya. Untuk angka itu dia butuh persiapan dan seorang Bard di party. Dia tidak menjelaskan alasannya, jadi pakai ini sebagai pembanding.",
      en: "This player recorded a 14,021 Backstab on 24 December, up from 7,159 four days earlier. That number took preparation and a Bard in the party. They didn't explain the reasons, so use this as a comparison.",
      butir: {
        id: [
          "Tree: cabang Ambush, keystone Coiled Strike, lalu Lacerate dan Hemorrhage sampai kedua ujungnya. Tanpa Bloodscent dan Wayfarer.",
          "Oath yang berbeda dari urutan di atas: Oath of the Crimson Tally di VIII dan Oath of the Executioner di IX.",
          "Pemain Coiled lain, yang menamatkan Dread 70, bilang build ini di Dread tinggi butuh Deep Sheath, One More for the Road, Gloomblade, Bleedout, dan heirloom Surgeon's Roll. Tujuannya melempar Fan of Blades penuh dari Stealth di tiap turn.",
        ],
        en: [
          "Tree: the Ambush branch, the Coiled Strike keystone, then Lacerate and both ends of Hemorrhage. No Bloodscent and no Wayfarer.",
          "Oaths that differ from the order above: Oath of the Crimson Tally at VIII and Oath of the Executioner at IX.",
          "Another Coiled player, who cleared Dread 70, says that at high Dread the build needs Deep Sheath, One More for the Road, Gloomblade, Bleedout and the Surgeon's Roll heirloom. The aim is a full Fan of Blades from Stealth every turn.",
        ],
      },
      foto: [g("rogue-tree-coiled-14k", "Skill tree Coiled dari pemain dengan Backstab 14.021", "The Coiled tree of the player with the 14,021 Backstab", true)],
    },
    {
      nama: t("Skill tree Floodgate", "Floodgate skill tree"),
      id: "Ambil keystone Floodgate di tengah secepatnya, kira-kira sesudah 15 poin di jalur merah. Sisanya ikuti nomor di gambar. Versi penuh di gambar ini butuh 44 poin, yang tercapai di level 41.",
      en: "Take the Floodgate keystone in the middle as soon as you can, after about 15 points in the red path. For the rest, follow the numbers in the picture. The full version shown here needs 44 points, which you reach at level 41.",
      langkah: {
        id: [
          "Cabang Bloodscent di kanan bawah: Blood Scent dan Serrated Knives (1 dan 2).",
          "Cabang Hemorrhage di kanan: Exsanguinate dan Deep Veins (3 dan 4).",
          "Cabang Lacerate di kanan atas: Cutthroat, Deep Cuts, dan Open Artery (5 sampai 7).",
          "Cabang Wayfarer di bawah sampai Ash Reading (8).",
          "Cabang Tempo sampai Blade Dance (9). Ambil paling akhir, karena baru terasa di gerombolan yang lama mati dan di boss.",
        ],
        en: [
          "The Bloodscent branch at the bottom right: Blood Scent and Serrated Knives (1 and 2).",
          "The Hemorrhage branch on the right: Exsanguinate and Deep Veins (3 and 4).",
          "The Lacerate branch at the top right: Cutthroat, Deep Cuts and Open Artery (5 to 7).",
          "The Wayfarer branch at the bottom up to Ash Reading (8).",
          "The Tempo branch up to Blade Dance (9). Take it last, because it only shows in waves that take long to die and on bosses.",
        ],
      },
      foto: [
        g("rogue-tree-floodgate", "Urutan skill tree Floodgate dari zutokaka. Dua oath yang dilingkari adalah yang terpenting", "zutokaka's Floodgate skill tree order. The two circled oaths matter most", true),
        g("rogue-floodgate", "Tooltip Floodgate: Hemorrhage kecil memberi dua tick, tapi batas Bleed turun 2", "The Floodgate tooltip: smaller Hemorrhages tick twice, but the Bleed limit drops by 2", true),
        g("find-the-flow", "Find the Flow: cara mengisi bar Flow", "Find the Flow: how to fill the Flow bar"),
        g("rogue-blade-dance", "Blade Dance: tiap Peak memasukkanmu ke Stealth", "Blade Dance: each Peak slips you into Stealth"),
      ],
    },
    {
      nama: t("Kenapa Ash Reading wajib", "Why Ash Reading is a must"),
      id: "Rogue bergantung pada satu boon, Deep Sheath. Ash Reading mengganti kartu yang kamu bakar dengan kartu baru, dengan peluang 20% naik satu rarity. Jadi jangan refund cabang ini demi sedikit damage.",
      en: "Rogue depends on one boon, Deep Sheath. Ash Reading replaces a card you burn with a new one, with a 20% chance to be one rarity higher. So don't refund this branch for a bit of damage.",
      foto: [g("ash-reading", "Tooltip Ash Reading", "Ash Reading tooltip")],
    },
    {
      nama: t("Oath di skill tree", "Oaths on the skill tree"),
      id: "Tiap oath terbuka sesudah kamu menamatkan run di Dread seal-nya. Yang paling penting untuk kedua build adalah Unseen, karena tiap kill mengembalikanmu ke Stealth tanpa memakai giliran.",
      en: "Each oath opens after you clear a run at its Dread seal. The most important one for both builds is Unseen, because every kill puts you back into Stealth without spending a turn.",
      butir: {
        id: [
          "Oath III: Open Veins, Backstab memberi 1,5 damage lebih per stack Bleed. Veil of Night cuma berguna untuk solo.",
          "Oath V (Dread 25): Oath of the Ambush untuk Coiled, Oath of the Red Hand untuk Floodgate.",
          "Oath VI (Dread 30): Unseen.",
          "Oath VIII (Dread 50): Oath of the Hidden Edge untuk Coiled, Oath of the Crimson Tally untuk Floodgate.",
          "Oath IX (Dread 60): Oath of the Deluge. Harganya 2.000 Rune, jadi beli paling akhir.",
        ],
        en: [
          "Oath III: Open Veins, Backstab deals 1.5 more damage per Bleed stack. Veil of Night is only useful for solo runs.",
          "Oath V (Dread 25): Oath of the Ambush for Coiled, Oath of the Red Hand for Floodgate.",
          "Oath VI (Dread 30): Unseen.",
          "Oath VIII (Dread 50): Oath of the Hidden Edge for Coiled, Oath of the Crimson Tally for Floodgate.",
          "Oath IX (Dread 60): Oath of the Deluge. It costs 2,000 Runes, so buy it last.",
        ],
      },
      foto: [
        g("rogue-oath-3", "Pilihan Oath III", "The Oath III choice"),
        g("rogue-oath-5", "Pilihan Oath V", "The Oath V choice"),
        g("rogue-oath-6", "Pilihan Oath VI, ambil Unseen", "The Oath VI choice, take Unseen"),
        g("rogue-oath-8", "Pilihan Oath VIII", "The Oath VIII choice"),
      ],
    },
    {
      nama: t("Ras", "Race"),
      id: "Pilihannya tergantung build dan Dread:",
      en: "It depends on your build and Dread:",
      butir: {
        id: [
          "Kitsune untuk solo dan untuk Dread tinggi, karena mengurangi damage dan menghapus debuff. Aleccx07 menyebutnya terbaik di semua keadaan.",
          "Hellsworn atau Corvin untuk Coiled di bawah Dread 70, kata zutokaka.",
          "Corvin untuk Floodgate di party: burungnya ikut memberi Bleed dan bisa memicu Hemorrhage. Varian Goosevin paling dicari, karena mengalihkan musuh dan memberi 5% crit chance.",
        ],
        en: [
          "Kitsune for solo runs and high Dread, because it reduces damage and clears debuffs. Aleccx07 calls it the best in every case.",
          "Hellsworn or Corvin for Coiled below Dread 70, says zutokaka.",
          "Corvin for Floodgate in a party: its birds add Bleed too and can set off a Hemorrhage. The Goosevin variant is the one to look for, because it distracts enemies and gives 5% crit chance.",
        ],
      },
    },
    {
      nama: t("Stat", "Stats"),
      id: "Sejak New Beginnings Rogue adalah class Dex. Damage-nya naik dengan Finesse, yaitu Dex, dan Str cuma dihitung setengah. Penulis salah satu build menulis bahwa Str tidak bisa dipakai lagi. Panduan lama yang menyuruh mengisi Str sudah tidak berlaku.",
      en: "Since New Beginnings the Rogue is a Dex class. Its damage grows with Finesse, which is Dex, and Str only counts for half. One build's author writes that Str no longer works at all. Older guides that tell you to fill Str are out of date.",
      butir: {
        id: [
          "Saran penulis itu pada 31 Desember: 2 Dex untuk setiap 1 Con.",
          "Dari build zutokaka sebelum update, dengan Dex di tempat Str: 2 banding 1 di bawah Dread 50, lalu 1 banding 1 dari Dread 50.",
          "Dari build Aleccx07 sebelum update, juga dengan Dex: 2 banding 1 sampai HP sekitar 120-130, sesudah itu semuanya ke Dex.",
          "Kalau sering mati di awal, kejar 20 Con dulu, baru Dex.",
          "Target HP: 100 saat masuk Hollow, 120 ke atas di Dread 50, dan sekitar 150 di Dread 70.",
          "Target crit damage sekitar 140%. Lewat dari itu tambahannya dipotong, jadi ganti gear crit damage ke physical damage.",
        ],
        en: [
          "That author's advice on 31 December: 2 Dex for every 1 Con.",
          "From zutokaka's build before the update, with Dex in place of Str: 2 to 1 below Dread 50, then 1 to 1 from Dread 50.",
          "From Aleccx07's build before the update, also with Dex: 2 to 1 until about 120 to 130 health, then everything into Dex.",
          "If you die a lot early on, get 20 Con first, then Dex.",
          "Health targets: 100 when you enter the Hollow, 120 or more at Dread 50, and about 150 at Dread 70.",
          "Aim for about 140% crit damage. Beyond that the gains are cut, so swap crit damage gear for physical damage.",
        ],
      },
      foto: [g("rogue-stats", "Stat Rogue Floodgate level 20 milik zutokaka, 23 Desember", "zutokaka's level 20 Floodgate Rogue stats, 23 December")],
    },
    {
      nama: t("Boon", "Boons"),
      id: "Deep Sheath nomor satu, tanpa perdebatan. Pemain di utasnya menyebut run tanpa Deep Sheath sebagai run gagal.",
      en: "Deep Sheath comes first, and nobody disputes it. Players in the thread call a run without Deep Sheath a dead run.",
      butir: {
        id: [
          "Legendary: Deep Sheath, lalu One More for the Road (Backstab gratis sesudah lemparan 5 pisau). Backstab gratis ini tidak mendapat bonus Stealth maupun 60% dari Coiled, kata dua pemain: sekitar 2.000 damage, dibanding sekitar 6.000 dari Backstab biasa dengan 5 Bleed.",
          "Relic: Gloomblade untuk Floodgate, Sunless Step untuk dua build (Stealth cuma 5 mana dan menambah 2 Bleed).",
          "Rare: Drain Touch untuk lifesteal, Second Shadow, Killing Edge, Crimson Fan, Open Wound, dan Opportunist.",
          "Common: Razor Kiss sampai penuh di Floodgate, Wicked Edge di dua build. Wicked Edge dan True Strike rank 2 juga membuka Killing Edge, yang sejak New Beginnings cuma memberi 3 mana di crit pertama tiap skill.",
          "Lewati atau bakar boon untuk Thousand Cuts (Final Cut, Thousand Wounds) dan boon yang cuma memperkuat Strike.",
          "Boon Fan of Blades baru muncul sesudah kamu punya skill-nya di level 6. Gloomblade dan Sunless Step butuh Rogue level 25.",
        ],
        en: [
          "Legendary: Deep Sheath, then One More for the Road (a free Backstab after a 5-knife throw). This free Backstab gets neither the Stealth bonus nor the 60% from Coiled, two players say: about 2,000 damage, against about 6,000 from a normal Backstab with 5 Bleed.",
          "Relic: Gloomblade for Floodgate, Sunless Step for both builds (Stealth costs only 5 mana and adds 2 Bleed).",
          "Rare: Drain Touch for lifesteal, Second Shadow, Killing Edge, Crimson Fan, Open Wound and Opportunist.",
          "Common: Razor Kiss to the maximum on Floodgate, Wicked Edge on both builds. Wicked Edge and True Strike at rank 2 also unlock Killing Edge, which since New Beginnings only gives 3 mana on the first crit of each skill.",
          "Skip or burn boons for Thousand Cuts (Final Cut, Thousand Wounds) and boons that only improve Strike.",
          "Fan of Blades boons only appear once you have the skill at level 6. Gloomblade and Sunless Step need Rogue level 25.",
        ],
      },
      foto: [
        g("rogue-boons-legendary", "Lima Legendary Rogue di Deck of Fortune", "Five Rogue Legendaries in the Deck of Fortune", true),
        g("rogue-gloomblade", "Gloomblade, relic terbaik untuk Floodgate", "Gloomblade, the best relic for Floodgate"),
        g("rogue-boons-rare", "Rare damage yang umum dipakai", "Common Rare damage picks"),
        g("rogue-killing-edge", "Killing Edge sebelum New Beginnings. Sekarang cuma crit pertama tiap skill yang memberi 3 mana", "Killing Edge before New Beginnings. Now only the first crit of each skill gives 3 mana"),
      ],
    },
    {
      nama: t("Cara mendapat Deep Sheath", "How to find Deep Sheath"),
      id: "Menurut zutokaka cara ini hampir selalu berhasil sebelum masuk Hollow.",
      en: "According to zutokaka this works almost every time before you enter the Hollow.",
      langkah: {
        id: [
          "Tandai Deep Sheath di Deck of Fortune. Menandai Legendary butuh tier II.",
          "Simpan burn dan reroll untuk draft boon dari boss, karena di sana Legendary jauh lebih sering muncul. Di hutan itu boss gua tambang, Yeti, dan boss terakhir zone-nya. Di Hollow semua boss.",
          "Bakar tiap Legendary yang salah di draft itu. Dengan Ash Reading, gantinya minimal serarity.",
          "Kalau belum keluar, biarkan draft-nya terbuka sampai camp berikutnya, lalu pakai reroll dari Lectern.",
        ],
        en: [
          "Mark Deep Sheath at the Deck of Fortune. Marking Legendaries needs tier II.",
          "Keep your burns and rerolls for boon drafts from bosses, where Legendaries show up far more often. In the forest those are the mine boss, the Yeti and the zone's last boss. In the Hollow it is every boss.",
          "Burn every wrong Legendary in that draft. With Ash Reading the replacement usually has at least the same rarity, but it can also be a Bargain.",
          "If it still doesn't show up, leave the draft open until the next camp and use the Lectern's reroll.",
        ],
      },
    },
    {
      nama: t("Urutan skill Coiled", "Coiled rotation"),
      id: "Backstab dari Stealth selalu crit, jadi hampir semua Backstab harus keluar dari sana.",
      en: "Backstab from Stealth always crits, so nearly every Backstab should come from there.",
      langkah: {
        id: [
          "Stealth.",
          "Focus. Kamu tetap di Stealth, dapat satu pisau, dan mengisi mana.",
          "Fan of Blades. Kalau ada yang mati, kamu masuk Stealth lagi: lempar lagi kalau pisaunya penuh, kalau tidak Backstab musuh dengan Bleed terbanyak.",
          "Kalau tidak ada yang mati: Stealth, lalu Backstab.",
          "Lawan boss sendirian: ulangi Stealth dan Backstab. Kalau boss punya anak buah, bunuh satu dengan pisau untuk masuk Stealth, lalu Backstab boss-nya.",
        ],
        en: [
          "Stealth.",
          "Focus. You stay in Stealth, gain a knife and refill mana.",
          "Fan of Blades. If something died you are in Stealth again: throw again if your knives are full, otherwise Backstab the enemy with the most Bleed.",
          "If nothing died: Stealth, then Backstab.",
          "Against a boss alone: loop Stealth and Backstab. If the boss has minions, kill one with knives to get into Stealth, then Backstab the boss.",
        ],
      },
    },
    {
      nama: t("Urutan skill Floodgate", "Floodgate rotation"),
      id: "Memilih target lebih penting daripada memilih skill. Backstab manual tidak dipakai di build ini.",
      en: "Picking the target matters more than picking the skill. You don't use Backstab yourself on this build.",
      langkah: {
        id: [
          "Stealth. Tambah satu Focus kalau pisaumu sedikit.",
          "Fan of Blades ke musuh yang paling berbahaya. Klik musuhnya di daftar kanan atas untuk mengatur tujuan tiap pisau.",
          "Hemorrhage dan kill mengisi pisau dan mengembalikanmu ke Stealth. Lempar lagi.",
          "Kalau cuma dapat 2 atau 3 pisau, jangan dilempar satu-satu. Pakai Pin Pointed Strikes ke musuh dengan Bleed terbanyak supaya Hemorrhage keluar dan pisaumu terisi.",
          "Sebar pisau hanya kalau yakin ada yang mati. Kalau ragu, taruh semua di satu musuh.",
        ],
        en: [
          "Stealth. Add a Focus if you are low on knives.",
          "Fan of Blades on the most dangerous enemy. Click enemies in the list at the top right to choose where each knife goes.",
          "Hemorrhages and kills refill your knives and put you back into Stealth. Throw again.",
          "If you only get 2 or 3 knives back, don't throw them one by one. Use Pin Pointed Strikes on the enemy with the most Bleed to force a Hemorrhage and refill.",
          "Only spread knives when you are sure something will die. If in doubt, put them all on one enemy.",
        ],
      },
    },
    {
      nama: t("Cara membagi pisau ke beberapa musuh", "How to split your knives between enemies"),
      id: "Fan of Blades tidak langsung terlempar waktu kamu klik. Kamu bisa membagi pisaunya dulu ke beberapa musuh, dan beberapa pemain di diskusi baru tahu ini belakangan.",
      en: "Fan of Blades does not fly off as soon as you click it. You can split the knives between several enemies first, and some players in the thread only found this out late.",
      langkah: {
        id: [
          "Klik Fan of Blades. Di atas bar skill muncul tulisan send knives (0 of 6).",
          "Klik musuh satu kali untuk tiap pisau. Di atas musuhnya tertulis nomor pisau terakhir yang kamu kirim ke dia, misalnya Knife 4 of 6.",
          "Klik Fan of Blades sekali lagi untuk melempar semuanya.",
        ],
        en: [
          "Click Fan of Blades. The line send knives (0 of 6) appears above the skill bar.",
          "Click an enemy once for each knife. The text above it shows the number of the last knife you sent there, for example Knife 4 of 6.",
          "Click Fan of Blades once more to throw them all.",
        ],
      },
      butir: {
        id: ["Saran zutokaka tanggal 25 Desember: kirim hampir semua pisau ke target pertama, dan sisakan satu untuk musuh yang terlalu jauh untuk kena pantulan.", "Contoh di gambar, dari klip zutokaka 4 Desember: enam pisau dibagi ke tiga musuh yang sudah penuh Bleed. Ketiganya mati dalam satu lemparan. Angka damage-nya dari sebelum Christmas Update."],
        en: ["zutokaka's advice of 25 December: send nearly all your knives to the first target, and keep one for an enemy too far away to be hit by a bounce.", "The example in the pictures, from a clip by zutokaka on 4 December: six knives split between three enemies that already carry Bleed. All three die in one throw. The damage numbers are from before the Christmas Update."],
      },
      foto: [
        g("rogue-knives-bar", "Tulisan di atas bar skill waktu membagi pisau", "The line above the skill bar while you split the knives"),
        g("rogue-knives-1", "Nomor pisau di atas tiap musuh", "The knife number above each enemy"),
        g("rogue-knives-2", "Hasilnya: Hemorrhage di semua musuh sekaligus", "The result: Hemorrhages on every enemy at once"),
      ],
    },
    { nama: t("Sebelum level 6", "Before level 6"), id: "Kamu belum punya Fan of Blades, jadi ulangi saja Stealth dan Backstab. Kalau tetap memakai jalur Bleed: Focus, Pin Pointed Strikes, lalu Backstab.", en: "You don't have Fan of Blades yet, so just loop Stealth and Backstab. If you are on the Bleed path anyway: Focus, Pin Pointed Strikes, then Backstab." },
    {
      nama: t("Heirloom dan oath Shrine", "Heirloom and Shrine oath"),
      id: "Tabung Rune untuk heirloom ketiga, Surgeon's Roll: terbuka di Rogue level 25 dan menjadi inti dua build ini. Karena kapasitas pisaumu turun 1, One More for the Road baru jalan kalau kamu juga punya Deep Sheath. Karena itu juga, cari Deep Sheath dulu.",
      en: "Save Runes for the third heirloom, Surgeon's Roll: it opens at Rogue level 25 and both builds are made around it. Since it lowers your knife capacity by 1, One More for the Road only works if you also have Deep Sheath. That is one more reason to look for Deep Sheath first.",
      butir: {
        id: [
          "Shrine untuk Floodgate: Oath of the Fang (350 Rune). Aleccx07 juga memakai Giantslayer.",
          "Shrine untuk Coiled: zutokaka dulu memakai Oath of Blood, yang dirombak 21 Desember, atau Apothecary.",
          "Oath yang kamu beli muncul acak di dalam run, jadi belum tentu langsung kelihatan.",
        ],
        en: [
          "Shrine oath for Floodgate: Oath of the Fang (350 Runes). Aleccx07 also uses Giantslayer.",
          "Shrine oath for Coiled: zutokaka used Oath of Blood, which was reworked on 21 December, or Apothecary.",
          "An oath you bought shows up at random during a run, so you may not see it right away.",
        ],
      },
      foto: [
        g("rogue-heirlooms", "Tiga heirloom Rogue", "The three Rogue heirlooms", true),
        g("shrine-oaths", "Enam oath Shrine dengan efek, syarat, dan harganya, 25 Desember", "Six Shrine oaths with their effects, requirements and prices, 25 December", true),
      ],
    },
    {
      nama: t("Gear di Grimwood", "Gear in the Grimwood"),
      id: "Gabungan daftar dari dua penulisnya.",
      en: "Combined from both authors' lists.",
      butir: {
        id: [
          "Senjata: Venomfang Dagger dari boss laba-laba, lalu Crownthief's Talon atau Frostgilt Talon dari Sable.",
          "Kepala: Bloodletting, Highwayman Hat, atau Silk Cowl. Badan: Cutthroat's Leathers, supaya Bleed bertahan 1 turn lebih lama.",
          "Anting: 2 Iron Studs di camp pertama, lalu Nightshade.",
          "Cincin: 2 Emerald Ring. Taruh Emerald di cincin, bukan di dagger.",
          "Leher: Hollowheart Charm. Sabuk: Plunderer's Purse atau Orehide.",
          "Punggung: Packleader's Cloak kalau punya anting Alpha, kalau tidak Highwayman's Cape.",
        ],
        en: [
          "Weapon: Venomfang Dagger from the spider boss, then Crownthief's Talon or Frostgilt Talon from Sable.",
          "Head: Bloodletting, Highwayman Hat or Silk Cowl. Chest: Cutthroat's Leathers, so Bleed lasts 1 turn longer.",
          "Earrings: 2 Iron Studs at the first camp, then Nightshade.",
          "Rings: 2 Emerald Rings. Put Emeralds into rings, not into the dagger.",
          "Neck: Hollowheart Charm. Belt: Plunderer's Purse or Orehide.",
          "Back: Packleader's Cloak if you have the Alpha earring, otherwise Highwayman's Cape.",
        ],
      },
      foto: [
        g("crownthiefs-talon", "Crownthief's Talon, senjata utama Coiled", "Crownthief's Talon, the main Coiled weapon"),
        g("severed-tether", "Severed Tether, pengganti Emerald Ring", "Severed Tether, an alternative to the Emerald Ring"),
      ],
    },
    {
      nama: t("Gear di Hollow", "Gear in the Hollow"),
      id: "Kejar set Gloamweave dulu: serangan dari Stealth jadi 15% lebih sakit dan musuhnya kena Blighted. Bahan yang paling susah adalah Blightseed, jadi ambil bounty tendril di camp Hollow pertama.",
      en: "Go for the Gloamweave set first: attacks from Stealth hit 15% harder and leave the target Blighted. Blightseed is the bottleneck, so take the tendril bounty at the first Hollow camp.",
      butir: {
        id: [
          "Senjata Floodgate: Rootfang Dagger tier IV. Dagger dari boss mimic di Delver Hoard juga bagus, tapi langka.",
          "Senjata Coiled: Crownthief's Talon yang dinaikkan ke tier IV di Eclipse Forge.",
          "Cincin: Sunken Signet kalau dapat. Tidak bisa dibuat, dan peluang terbaiknya dari Sealed Delver Cache. Pasangannya Emerald Ring, atau Gloom-Eye Ring kalau punya One More for the Road.",
          "Alternatif badan untuk Coiled: The Unworthy's Coat. Sekarang cuma jatuh dari Sable dengan peluang 6%, tidak bisa dibuat lagi.",
        ],
        en: [
          "Floodgate weapon: a tier IV Rootfang Dagger. The dagger from the mimic boss in the Delver Hoard is also great, but rare.",
          "Coiled weapon: Crownthief's Talon, raised to tier IV at the Eclipse Forge.",
          "Rings: Sunken Signet if it drops. You can't craft it, and the Sealed Delver Cache is your best chance. Pair it with an Emerald Ring, or a Gloom-Eye Ring if you have One More for the Road.",
          "Another chest for Coiled: The Unworthy's Coat. It can no longer be crafted, and drops from Sable with a 6% chance.",
        ],
      },
      foto: [
        g("rogue-loadout", "Loadout zutokaka sesudah update, dengan efek baru Rootfang Dagger", "zutokaka's loadout after the update, with the new Rootfang Dagger effect"),
        g("sunken-signet", "Sunken Signet yang sudah ditingkatkan penuh", "A fully upgraded Sunken Signet"),
      ],
    },
    {
      nama: t("Rute", "Route"),
      id: "Prioritas saat memilih jalan di peta.",
      en: "What to prioritise when you pick a path on the map.",
      butir: {
        id: [
          "Grimwood menurut Aleccx07: Mother Spider dan Waystation dulu untuk gear awal, lalu Rootmaw dan Alpha.",
          "Grimwood menurut zutokaka: Alpha paling dulu, tapi dia tidak pernah muncul di stage 1 sampai 4. Lalu Rootmaw untuk Emerald dan draft boon, dan Hedgewood untuk Nightshade.",
          "Sejak Christmas Update, gua Rootmaw bernama Ironsnout's Mine dengan peta dan boss baru, dan boss serigalanya Blood Moon Wolf.",
          "Hollow: Delver Hoard, Sealed Delver Cache kalau punya kuncinya, lalu sebanyak mungkin boss, karena tiap boss memberi draft boon yang bagus.",
        ],
        en: [
          "Grimwood in Aleccx07's order: Mother Spider and the Waystation first for early gear, then Rootmaw and the Alpha.",
          "Grimwood in zutokaka's order: the Alpha first, though it never appears on stages 1 to 4. Then Rootmaw for Emeralds and a boon draft, and Hedgewood for Nightshade.",
          "Since the Christmas Update, Rootmaw's cave is called Ironsnout's Mine, with a new map and boss, and the wolf boss is the Blood Moon Wolf.",
          "Hollow: Delver Hoard, the Sealed Delver Cache if you have the key, then as many bosses as you can, since each one gives a strong boon draft.",
        ],
      },
    },
    {
      nama: t("Solo dan party", "Solo and party"),
      id: "Rogue lebih lemah dari class lain waktu solo sampai Unseen terbuka di Dread 30, dan menurut Aleccx07 sesudahnya cuma sedikit lebih baik.",
      en: "Rogue is weaker than other classes in solo runs until Unseen opens at Dread 30, and according to Aleccx07 only a little better after that.",
      butir: {
        id: [
          "Solo: pakai Coiled dan sewa mercenary Priest atau Paladin. zutokaka biasa solo sampai sekitar Dread 40. Batas yang disebut pemain terbaiknya sekitar Dread 75, sebelum update menghapus heal dari Bleed.",
          "Party: Priest atau Paladin adalah teman terbaik, karena menutup awal run-mu yang lemah.",
          "Stealth mengalihkan serangan musuh ke temanmu. Tim tanpa tank atau healer bisa kehilangan orang tiap kali kamu menghilang.",
        ],
        en: [
          "Solo: play Coiled and hire a Priest or Paladin mercenary. zutokaka comfortably solos up to about Dread 40. The limit named by the best players is around Dread 75, from before the update removed healing through Bleed.",
          "Party: a Priest or Paladin is the best partner, because they cover your weak early run.",
          "Stealth sends enemy attacks to your teammates. A team without a tank or healer can lose someone every time you vanish.",
        ],
      },
    },
    {
      nama: t("Kesalahan umum", "Common mistakes"),
      id: "Yang paling sering dikoreksi di dua utasnya:",
      en: "What gets corrected most often in the two threads:",
      butir: {
        id: [
          "Backstab ke musuh tanpa Bleed.",
          "Bermain Floodgate terlalu cepat, tanpa oath Dread 30, Surgeon's Roll, atau Deep Sheath.",
          "Menunggu Stealth habis baru menyerang. Semua bonusnya butuh kamu masih tersembunyi.",
          "Lupa Guard saat serangan besar Magister Vael mengarah ke kamu. Guard menahan semuanya.",
        ],
        en: [
          "Using Backstab on an enemy without Bleed.",
          "Playing Floodgate too early, without the Dread 30 oath, Surgeon's Roll or Deep Sheath.",
          "Waiting for Stealth to end before attacking. Every bonus needs you to still be hidden.",
          "Forgetting to Guard when Magister Vael's big attack targets you. Guard blocks all of it.",
        ],
      },
    },
    {
      nama: t("Yang masih diperdebatkan", "Still being debated"),
      id: "Pemain terbaiknya belum sepakat soal ini, jadi coba sendiri.",
      en: "The best players don't agree on these yet, so test them yourself.",
      butir: {
        id: [
          "Coiled sebelum Dread 50: zutokaka menyarankannya untuk pemula. Aleccx07 menganggap Coiled baru jalan sesudah Hidden Edge dari Dread 50.",
          "Build terkuat di akhir: sejak update keduanya condong ke Bleed (Floodgate). Pemain lain merasa Coiled tetap lebih sakit ke satu musuh.",
          "Oath Shrine sesudah update: Aleccx07 memilih Oath of the Fang atau Giantslayer tergantung Dread, pemain lain memakai Spore.",
          "Dread Relic: sesudah keduanya dilemahkan, zutokaka menilai Crown of Thorns jauh lebih baik daripada Vow Ring. Satu Rogue lain tetap memilih Vow Ring.",
          "Floodgate atau Coiled di akhir run: zutokaka sekarang mencatat sekitar 10.000 damage dari lemparan 6 pisau Floodgate, dibanding sekitar 5.000 dengan Coiled. Rogue senior lain tidak setuju.",
        ],
        en: [
          "Coiled before Dread 50: zutokaka recommends it to beginners. Aleccx07 thinks Coiled only works after Hidden Edge from Dread 50.",
          "The strongest endgame build: since the update both lean towards Bleed (Floodgate). Other players feel Coiled still hits a single enemy harder.",
          "Shrine oath after the update: Aleccx07 picks Oath of the Fang or Giantslayer depending on the Dread, others use Spore.",
          "Dread Relic: since both were weakened, zutokaka rates Crown of Thorns far above Vow Ring. One other Rogue still picks Vow Ring.",
          "Floodgate or Coiled late in a run: zutokaka now sees about 10,000 damage from a 6-knife Floodgate throw, against about 5,000 with Coiled. The other veteran Rogue disagrees.",
        ],
      },
    },
    {
      nama: t("Sejak Christmas Update", "Since the Christmas Update"),
      id: "Bleed tidak lagi menyembuhkanmu. Isi gantinya dengan lifesteal dari Drain Touch, Plunderer's Purse, dan Hollowheart Charm.",
      en: "Bleed no longer heals you. Make up for it with lifesteal from Drain Touch, Plunderer's Purse and Hollowheart Charm.",
      butir: {
        id: [
          "Blood Scent: Major Hemorrhage menambah 1 Bleed ke semua musuh lain yang sedang berdarah. Inilah yang membuat Floodgate di party makin kuat.",
          "Rootfang Dagger: damage Bleed jadi dua kali lipat di bawah 20% HP. Pada boss 33% lebih besar.",
          "Node Execution menembus ward: Backstab memberi 100% damage lebih ke ward.",
          "Oath of the Executioner (Dread 60): Thousand Cuts +25% damage, dan dari Stealth mengeksekusi musuh di bawah 40% HP. Di utasnya, build Execution masih dianggap lemah.",
          "Backstab dari Stealth selalu crit lagi sejak 16 Desember.",
        ],
        en: [
          "Blood Scent: a Major Hemorrhage adds 1 Bleed to every other bleeding enemy. This is what made Floodgate stronger in parties.",
          "Rootfang Dagger: Bleed damage is doubled below 20% health. On bosses it is 33% higher instead.",
          "Execution nodes break wards: Backstab deals 100% more to wards.",
          "Oath of the Executioner (Dread 60): Thousand Cuts +25% damage, and from Stealth it executes enemies below 40% health. The threads still rate Execution builds as weak.",
          "Backstab from Stealth always crits again since 16 December.",
        ],
      },
    },
  ],
};
