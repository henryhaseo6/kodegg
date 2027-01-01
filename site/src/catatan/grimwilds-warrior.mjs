// Build Warrior untuk halaman panduan Grimwilds. Bahan: utas #builds "I GLAZE WARRIOR" (SinonPFS, build Retribution, 22 sampai
// 26 Desember) dan "WARRIOR BUILD gyro zeppeli" (mewtwo1690, build Whirlwind, 19 sampai 26 Desember), plus jawaban di kedua utas.
// Teks efek dari tooltip di screenshot pemain, perubahan angka dari catatan patch resmi 16, 21, dan 23 Desember. Tak ada yang diuji.
import { g, t } from "./grimwilds-gambar.mjs";

export const warrior = {
  judul: t("Build Warrior", "Warrior build"),
  ket: t(
    "Petarung baris depan yang makin kuat waktu diserang: block mengisi mana, lalu Whirlwind Slashes menghabiskannya dalam satu putaran besar. Digabung dari dua panduan di Discord resminya, build Whirlwind dari mewtwo1690 dan build Retribution dari SinonPFS, ditambah jawaban di kedua utas sampai 27 Desember.",
    "A front-line fighter that gets stronger when attacked: blocks fill your mana, then Whirlwind Slashes spends it all in one big spin. Combined from two guides on the official Discord, the Whirlwind build by mewtwo1690 and the Retribution build by SinonPFS, plus the answers in both threads up to 27 December.",
  ),
  baris: [
    {
      nama: t("Cara kerjanya", "How it works"),
      id: "Warrior memang harus kena serangan. Dari situ datang mana, tambahan damage, dan bahan untuk membalas.",
      en: "A Warrior is supposed to get hit. That is where your mana, your extra damage and your counterattack come from.",
      butir: {
        id: [
          "Mana: tiap serangan yang kamu block memberi sekitar 4 mana dari pasif class ini. Gear dan boon menambahnya.",
          "Grit: terisi waktu kamu kena serangan, dan menaikkan damage-mu. Dengan node Grit di skill tree batasnya sampai 40%.",
          "Block gratis: serangan pertama ke kamu di tiap fight pasti ter-block, jadi turn pertama sering aman untuk Focus.",
          "Taunt: Defensive Strike membuat musuh lebih sering memilih kamu daripada temanmu.",
        ],
        en: [
          "Mana: every attack you block gives about 4 mana from the class passive. Gear and boons add to it.",
          "Grit: fills when you get hit and raises your damage. With the Grit node in the skill tree the limit is 40%.",
          "Free block: the first attack on you in each fight is always blocked, so turn one is often safe for Focus.",
          "Taunt: Defensive Strike makes enemies pick you more often than your allies.",
        ],
      },
    },
    {
      nama: t("Fungsi tiap skill", "What each skill does"),
      id: "Level di sini adalah level dalam satu run, yang mulai dari awal lagi di tiap run.",
      en: "Levels here are levels within a run, which start over every run.",
      butir: {
        id: [
          "Strike: gratis, tapi lemah. Cuma untuk menghabisi musuh yang HP-nya tinggal sedikit.",
          "Charged Strike: 12 physical damage dan membuat target Vulnerable selama 2 turn, artinya target menerima damage lebih besar. Cooldown 1 turn.",
          "Defensive Strike (15 mana): Taunt selama 2 turn. Peluangmu diserang naik, tapi tidak pasti.",
          "Second Wind (20 mana): kedua panduan tidak menjelaskannya, jadi baca tooltip-nya di dalam game.",
          "Whirlwind Slashes (20 mana, level 6): 20 mana pertama memberi 2 tebasan, lalu sisa mana-mu ikut habis jadi tebasan tambahan. Mengenai target dan musuh di sebelahnya.",
          "Retribution (30 mana, level 8): dua tebasan yang makin besar sesuai damage yang kamu terima atau block sejak turn terakhirmu, sampai batas tertentu. Pakai untuk menghabisi musuh di 40% HP ke bawah.",
        ],
        en: [
          "Strike: free, but weak. Only for finishing enemies with very little health left.",
          "Charged Strike: 12 physical damage, and it leaves the target Vulnerable for 2 turns, which means it takes more damage. The cooldown is 1 turn.",
          "Defensive Strike (15 mana): Taunt for 2 turns. You are more likely to be attacked, but it is not certain.",
          "Second Wind (20 mana): neither guide explains it, so read its tooltip in the game.",
          "Whirlwind Slashes (20 mana, level 6): the first 20 mana gives 2 slashes, then the rest of your mana is spent on extra slashes. It hits your target and the enemies beside it.",
          "Retribution (30 mana, level 8): two slashes that grow with the damage you took or blocked since your last turn, up to a limit. Use it to finish enemies at 40% health or less.",
        ],
      },
      foto: [
        g("warrior-skill-bar", "Semua skill dan biaya mananya. Retribution masih terkunci sampai level 8", "All skills and their mana cost. Retribution is still locked until level 8", true),
        g("warrior-charged-strike", "Charged Strike dengan oath Unyielding Charge: 10 mana dan tidak bisa di-dodge", "Charged Strike with the Unyielding Charge oath: 10 mana and it can't be dodged"),
      ],
    },
    {
      nama: t("Build mana yang cocok untukmu", "Which build suits you"),
      id: "Skill tree dan ketahanannya hampir sama. Bedanya ada di skill yang jadi sumber damage. Kalau baru mulai, pilih Whirlwind.",
      en: "The skill tree and toughness are almost the same. The difference is which skill does the damage. If you are new, pick Whirlwind.",
      butir: {
        id: [
          "Whirlwind + Reaver's Spur (mewtwo1690): kumpulkan mana, lalu berputar. Paling mudah dan kuat lawan gerombolan. Cocok untuk pemula sampai party di Dread 60-70.",
          "Retribution (SinonPFS): terima serangan, Guard, lalu balas dengan satu pukulan besar. Whirlwind dipakai untuk gerombolan. Cocok sesudah level 40 dan oath IX di Dread 60, juga untuk Dread 84.",
          "Full tank: Con, Guard, dan Defensive Strike, tanpa Whirlwind. Cuma untuk party, dan paling berguna di Dread 84.",
          "SinonPFS sendiri menyarankan build mewtwo1690 untuk pemain yang levelnya masih rendah.",
          "Berserker, subclass Warrior yang lebih agresif, terbuka dari level 25 lewat Red Cairn. Caranya ada di halaman Berserker.",
        ],
        en: [
          "Whirlwind + Reaver's Spur (mewtwo1690): save up mana, then spin. The easiest one, and strong against groups. Good for beginners and for parties up to Dread 60 to 70.",
          "Retribution (SinonPFS): take hits, Guard, then answer with one big blow. Whirlwind is there for groups. Good after level 40 and oath IX at Dread 60, and for Dread 84.",
          "Full tank: Con, Guard and Defensive Strike, without Whirlwind. Only for parties, and most useful at Dread 84.",
          "SinonPFS also points players with a low level to the build by mewtwo1690.",
          "Berserker, the more aggressive Warrior subclass, opens from level 25 through the Red Cairn. The Berserker page explains how.",
        ],
      },
    },
    {
      nama: t("Untuk pemula: level 1 sampai 10", "For beginners: level 1 to 10"),
      id: "Ini level di dalam run. Warrior lemah sebelum Whirlwind Slashes terbuka di level 6, dan kebanyakan run gagal di situ. Tujuanmu di awal cuma bertahan.",
      en: "These are levels within a run. Warrior is weak before Whirlwind Slashes opens at level 6, and most runs fail there. Early on, your only goal is to survive.",
      langkah: {
        id: [
          "Level 1-2: Guard, lalu Charged Strike, dan ulangi. Taruh semua poin stat di Con dulu.",
          "Camp pertama: ambil dua anting Iron Stud untuk HP. Beli semua Iron yang dijual trader, karena gear Warrior banyak memakainya.",
          "Level 3-5: tetap sama. Tambahkan Defensive Strike kalau ada musuh yang menandai kamu atau temanmu.",
          "Lewati boss opsional sampai level 6. Pilih boon Drain Touch, Cleaving Arc, dan Battle Rhythm kalau muncul.",
          "Level 6-7: Focus 2 kali, lalu Whirlwind Slashes. Dengan Mana Tonic kamu bisa berputar lebih cepat.",
          "Level 8-10: Whirlwind untuk musuh yang HP-nya penuh, Retribution untuk menghabisi yang sekarat. Sekarang kamu siap untuk boss opsional.",
        ],
        en: [
          "Level 1 to 2: Guard, then Charged Strike, and repeat. Put every stat point into Con first.",
          "First camp: get two Iron Stud earrings for health. Buy all the Iron the trader has, because Warrior gear uses a lot of it.",
          "Level 3 to 5: the same. Add Defensive Strike when an enemy marks you or an ally.",
          "Skip optional bosses until level 6. Pick the boons Drain Touch, Cleaving Arc and Battle Rhythm when they show up.",
          "Level 6 to 7: Focus 2 times, then Whirlwind Slashes. With a Mana Tonic you can spin sooner.",
          "Level 8 to 10: Whirlwind for enemies at full health, Retribution to finish the ones almost dead. Now you are ready for optional bosses.",
        ],
      },
      butir: {
        id: [
          "Sering mati sendirian? Sewa merc Priest.",
          "Begitu class Warrior-mu level 10, pakai heirloom Grandsire's Whetstone. Serangan sesudah Guard jadi pasti crit, dan itu sangat menolong sebelum Whirlwind terbuka.",
        ],
        en: [
          "Dying a lot on your own? Hire a Priest merc.",
          "Once your Warrior class is level 10, carry the Grandsire's Whetstone heirloom. Your attack after a Guard always crits, which helps a lot before Whirlwind opens.",
        ],
      },
    },
    {
      nama: t("Stat", "Stats"),
      id: "HP dulu, baru damage. Kedua panduan sepakat soal ini.",
      en: "Health first, then damage. Both guides agree on this.",
      butir: {
        id: [
          "Awal run: semua poin ke Con sampai 9-12.",
          "Sesudahnya: 2 Str untuk setiap 1 Con.",
          "Dread 60 ke atas: 1 Str untuk setiap 1 Con.",
          "Int: 3-6 poin, sesudah Str sekitar 30. Ini saran SinonPFS supaya mana-mu lewat dari 70.",
          "Target HP menurut SinonPFS: 150 sampai Dread 60, dan 250 ke atas di Dread yang lebih tinggi. Con di atas 20 memberi HP lebih sedikit per poin.",
          "Pada 26 Desember SinonPFS menjawab lebih tegas: berhenti di 30 Str, 3 sampai 6 Int, sisanya Con. Untuk tank murni, semuanya ke Con.",
          "Jangan mengejar crit chance. Crit pentingmu datang dari heirloom dan oath, jadi crit damage lebih berguna.",
        ],
        en: [
          "Start of the run: every point into Con until 9 to 12.",
          "After that: 2 Str for every 1 Con.",
          "Dread 60 and up: 1 Str for every 1 Con.",
          "Int: 3 to 6 points, once Str is around 30. This is SinonPFS's advice for getting past 70 mana.",
          "Health targets by SinonPFS: 150 up to Dread 60, and 250 or more on higher Dread. Con above 20 gives less health per point.",
          "On 26 December SinonPFS gave a firmer answer: stop at 30 Str, 3 to 6 Int, the rest into Con. For a pure tank, everything into Con.",
          "Don't chase crit chance. Your important crits come from the heirloom and an oath, so crit damage is worth more.",
        ],
      },
    },
    {
      nama: t("Ras", "Race"),
      id: "Ras tidak menentukan. Kata SinonPFS, pukulan 8.000 miliknya tercapai dengan Human. Kalau punya pilihan:",
      en: "Race does not decide much. SinonPFS says their 8,000 hit was made as a Human. If you have a choice:",
      butir: {
        id: [
          "Awal: Stoneborn, karena menerima 10% damage lebih sedikit. Pakai sampai sekitar level 30.",
          "Terbaik untuk damage: Hellsworn, varian apa pun. Kedua penulis menyarankannya, walaupun keduanya belum punya ras ini sampai 25 Desember.",
          "Dread 84 dan tank: Runeborn varian Runeward. Ward gratisnya menahan 2-3 serangan sebelum pecah.",
          "Runeward untuk main sendiri, Runemend kalau kamu main di party, kata SinonPFS.",
          "Pilihan bagus lain: Kitsune untuk bertahan, lalu Vespertil, Revenant, dan Cerythian.",
        ],
        en: [
          "Early: Stoneborn, because it takes 10% less damage. Use it until about level 30.",
          "Best for damage: Hellsworn, any variant. Both authors recommend it, although neither of them had it yet by 25 December.",
          "Dread 84 and tanks: Runeborn, the Runeward variant. Its free ward holds 2 to 3 attacks before it breaks.",
          "Runeward when you play alone, Runemend when you play in a party, says SinonPFS.",
          "Other good picks: Kitsune for defence, then Vespertil, Revenant and Cerythian.",
        ],
      },
    },
    {
      nama: t("Urutan skill tree", "Skill tree order"),
      id: "Urutan SinonPFS dari 23 Desember. Nomornya sama dengan angka hijau di gambar pertama.",
      en: "The order by SinonPFS from 23 December. The numbers match the green ones in the first picture.",
      langkah: {
        id: [
          "Shieldwall di kanan atas, node bawah: Guard ikut melepas efek buruk.",
          "Masih di Shieldwall: Hold the Line dan Iron Wall.",
          "Wide Swing di kiri atas: Tempest, Bladestorm, dan Reaping Spin. Ini tiga node Whirlwind.",
          "Bladework di atas: dua node yang memperkuat Retribution.",
          "Reprisal di kanan bawah: node Grit, batas Grit naik 10%.",
          "Bear the Brunt, keystone di dekat tengah. Butuh 15 poin di sisi Guardian. Lewati kalau kamu mengisi cabang Tempo sampai Peak: poinnya tidak cukup untuk keduanya.",
        ],
        en: [
          "Shieldwall at the upper right, the lower node: Guard also shakes off a harmful effect.",
          "Still in Shieldwall: Hold the Line and Iron Wall.",
          "Wide Swing at the upper left: Tempest, Bladestorm and Reaping Spin. These are the three Whirlwind nodes.",
          "Bladework at the top: the two nodes that improve Retribution.",
          "Reprisal at the lower right: the Grit node, which raises the Grit limit by 10%.",
          "Bear the Brunt, the keystone near the centre. It needs 15 points on the Guardian side. Skip it if you fill the Tempo branch up to Peak: there are not enough points for both.",
        ],
      },
      butir: {
        id: [
          "Di Dread rendah, dahulukan Wide Swing, lalu Bladework. Musuh di sana mati sebelum Grit sempat menumpuk, jadi langkah 5 dan 6 bisa menunggu.",
          "Tiap oath juga memakai 1 poin. Batas level-mu mulai dari 25 dan naik sampai 40 lewat Dread Seal.",
        ],
        en: [
          "On low Dread, take Wide Swing first, then Bladework. Enemies there die before Grit can build up, so steps 5 and 6 can wait.",
          "Every oath uses 1 point too. Your level cap starts at 25 and rises to 40 through the Dread Seals.",
        ],
      },
      foto: [
        g("warrior-tree-order", "Tree lengkap SinonPFS dengan urutan 1 sampai 6 dan 9 oath", "The full tree by SinonPFS with the order 1 to 6 and 9 oaths", true),
        g("warrior-tree-full", "Contoh 25 poin dan 6 oath di Dread 32. Panel kanan menulis nama node pentingnya. Pemain ini mengambil Tempo, yang sekarang kurang berguna", "An example with 25 points and 6 oaths at Dread 32. The panel on the right names the key nodes. This player took Tempo, which is worth less now", true),
      ],
    },
    {
      nama: t("Node Whirlwind", "Whirlwind nodes"),
      id: "mewtwo1690 mengambil Shieldwall dulu untuk bertahan, lalu langsung ke tiga node ini:",
      en: "mewtwo1690 takes Shieldwall first to survive, then goes straight for these three nodes:",
      butir: {
        id: [
          "Bladestorm: kalau Whirlwind Slashes mengenai 3 musuh atau lebih, cooldown-nya 1 turn lebih pendek.",
          "Tempest: menurut catatan mewtwo1690 di gambar, node ini menghemat mana.",
          "Reaping Spin: semua musuh yang kena Whirlwind Slashes jadi Vulnerable selama 2 turn.",
          "Sesudahnya node Grit untuk damage, atau Wayfarer di bawah kalau kamu mau membakar kartu supaya boon yang dicari lebih sering muncul.",
          "Tulisan \"Flow primes 4th\" di gambar sudah usang. Sejak 21 Desember Peak tidak lagi memotong cooldown, jadi dahulukan Grit.",
        ],
        en: [
          "Bladestorm: when Whirlwind Slashes hits 3 or more enemies, its cooldown is 1 turn shorter.",
          "Tempest: according to the notes by mewtwo1690 in the picture, this node saves mana.",
          "Reaping Spin: every enemy hit by Whirlwind Slashes becomes Vulnerable for 2 turns.",
          "After that the Grit node for damage, or Wayfarer at the bottom if you want to burn cards so the boons you need show up more often.",
          "The note \"Flow primes 4th\" in the picture is out of date. Since 21 December Peak no longer cuts a cooldown, so take Grit first.",
        ],
      },
      foto: [
        g("warrior-tree-whirlwind", "Tree Whirlwind mewtwo1690, 19 Desember. Kata pembuatnya sekarang: jangan ambil Bear the Brunt di tree ini, karena totalnya melebihi 35 poin", "mewtwo1690's Whirlwind tree, 19 December. The author now says to leave out Bear the Brunt here, because the total goes over 35 points", true),
        g("warrior-tree-krampus", "Tree dari pemain yang menamatkan Dread 84 dengan Krampus, 26 Desember: Bear the Brunt, tanpa Tempo", "The tree of a player who cleared Dread 84 with Krampus, 26 December: Bear the Brunt, no Tempo", true),
        g("warrior-reaping-spin", "Tooltip Reaping Spin", "The Reaping Spin tooltip"),
        g("warrior-bladestorm", "Tooltip Bladestorm", "The Bladestorm tooltip"),
      ],
    },
    {
      nama: t("Oath dari Dread Seal", "Dread Seal oaths"),
      id: "Tiap Dread Seal yang kamu buka memberi pilihan dua oath. Ini pilihan untuk damage, dari I sampai IX:",
      en: "Each Dread Seal you break offers a choice of two oaths. These are the damage picks, from I to IX:",
      butir: {
        id: [
          "I Oath of Might (+3% damage), II Keen Oath (+5% crit chance), dan IV Oath of Ruin (+6% damage).",
          "III Unyielding Charge: Charged Strike berbiaya 10 mana dan tidak bisa di-dodge. Serangannya masih bisa meleset.",
          "V: Oath of the Bulwark enak di awal, karena tiap block membalas setengah damage yang kamu block. Nanti ganti ke Oath of the Warlord, yang memicu Warrior's Spirit sekali lagi waktu HP-mu tinggal seperempat. Isi Warrior's Spirit belum pernah dibagikan, jadi baca tooltip-nya di dalam game.",
          "VI Onslaught: 20% damage lebih ke musuh di atas setengah HP. Kata mewtwo1690, solo terasa sulit sampai oath ini terbuka di Dread 30.",
          "VII: Oath of the Blade, 20% crit damage lebih ke musuh Vulnerable. mewtwo1690 memakai Oath of the Wall, yang memasang Sundered 2 turn ke penyerangmu selama Taunt.",
          "VIII: Oath of Slaughter di party, damage naik 5% per kill sampai 15%. Oath of the Anvil kalau solo, Grit terisi 25% lebih cepat dari block selama Taunt.",
          "IX Oath of Ending: tebasan kedua Retribution pasti crit ke musuh di bawah 40% HP. Dari sinilah build Retribution benar-benar jalan.",
        ],
        en: [
          "I Oath of Might (+3% damage), II Keen Oath (+5% crit chance) and IV Oath of Ruin (+6% damage).",
          "III Unyielding Charge: Charged Strike costs 10 mana and can't be dodged. It can still miss.",
          "V: Oath of the Bulwark is nice early, because each block strikes back for half the damage you blocked. Later change to Oath of the Warlord, which triggers Warrior's Spirit once more when you are down to a quarter of your health. Nobody has shared what Warrior's Spirit does, so read its tooltip in the game.",
          "VI Onslaught: 20% more damage to enemies above half health. mewtwo1690 says solo feels hard until this oath opens at Dread 30.",
          "VII: Oath of the Blade, 20% more crit damage against Vulnerable enemies. mewtwo1690 uses Oath of the Wall, which puts Sundered on your attackers for 2 turns while you Taunt.",
          "VIII: Oath of Slaughter in a party, damage goes up 5% per kill to a maximum of 15%. Oath of the Anvil when solo, blocks build 25% more Grit while you Taunt.",
          "IX Oath of Ending: the second slash of Retribution always crits enemies below 40% health. This is where the Retribution build really starts to work.",
        ],
      },
      foto: [
        g("warrior-oath-5", "Oath V, Dread 25", "Oath V, Dread 25"),
        g("warrior-oath-6", "Oath VI, Dread 30", "Oath VI, Dread 30"),
        g("warrior-oath-7", "Oath VII, Dread 40", "Oath VII, Dread 40"),
        g("warrior-oath-8", "Oath VIII, Dread 50", "Oath VIII, Dread 50"),
        g("warrior-oath-9", "Oath IX, Dread 60", "Oath IX, Dread 60"),
      ],
    },
    {
      nama: t("Oath di Shrine of Oaths", "Oaths at the Shrine of Oaths"),
      id: "Ini oath per run dari bangunan camp, terpisah dari Dread Seal.",
      en: "These are the per-run oaths from the camp building, separate from the Dread Seals.",
      butir: {
        id: [
          "SinonPFS (24 Desember) memakai Tithe dan Apothecary.",
          "Oath of the Tithe: bayar 6% HP maksimal sebelum bertindak. Tiap Mark memberi 3% damage dan 1,5% lifesteal, jadi kamu tidak perlu gear lifesteal.",
          "Apothecary: kata SinonPFS, Whirlwind siap 1-2 turn lebih cepat.",
          "mewtwo1690 memakai Oath of the Sun sesudah punya lifesteal, lalu Focus, lalu Wheel. Itu dari 20 Desember, dan sehari kemudian ward dari Sun dipotong jauh.",
        ],
        en: [
          "SinonPFS (24 December) uses Tithe and Apothecary.",
          "Oath of the Tithe: pay 6% of your max health before you act. Each Mark gives 3% damage and 1.5% lifesteal, so you don't need lifesteal gear.",
          "Apothecary: SinonPFS says Whirlwind is ready 1 to 2 turns sooner.",
          "mewtwo1690 used Oath of the Sun once they had lifesteal, then Focus, then Wheel. That was on 20 December, and a day later the ward from Sun was cut a lot.",
        ],
      },
    },
    {
      nama: t("Heirloom dan Dread Relic", "Heirloom and Dread Relic"),
      id: "Mulai dengan Whetstone, lalu pindah ke Spur begitu tiga node Whirlwind sudah terbuka.",
      en: "Start with the Whetstone, then change to the Spur once your three Whirlwind nodes are open.",
      butir: {
        id: [
          "Grandsire's Whetstone (level 10): sesudah Guard, serangan berikutnya pasti crit. Pakai sampai sekitar level 30.",
          "Reaver's Spur (level 18, 600 Rune): tiap tebasan Whirlwind 15% lebih keras dari yang sebelumnya, sampai 60%. mewtwo1690 menyebutnya wajib untuk build-nya.",
          "Crit dari Whetstone cuma berlaku untuk satu tebasan, sedangkan bonus Spur terus naik. Karena itu Spur lebih baik untuk Whirlwind, kecuali kamu tank.",
          "Dread Relic di bawah Dread 50: The Lampless Lamp. Musuh yang bertindak terakhir di satu ronde menerima 20% damage lebih, tapi kamu tidak bisa Guard di ronde pertama.",
          "Dread Relic dari Dread 50: Vow Ring. Damage dan HP-nya naik per Dread, tapi angkanya sudah dipotong separuh pada 21 Desember.",
        ],
        en: [
          "Grandsire's Whetstone (level 10): after you Guard, your next attack always crits. Use it until about level 30.",
          "Reaver's Spur (level 18, 600 Runes): each Whirlwind slash hits 15% harder than the one before, up to 60%. mewtwo1690 calls it required for their build.",
          "The Whetstone crit only counts for one slash, while the Spur bonus keeps growing. That is why the Spur is better for Whirlwind, unless you are a tank.",
          "Dread Relic below Dread 50: The Lampless Lamp. Enemies that act last in a round take 20% more damage, but you can't Guard in the first round.",
          "Dread Relic from Dread 50: Vow Ring. It adds damage and health per Dread, but its numbers were cut in half on 21 December.",
        ],
      },
      foto: [g("warrior-heirlooms", "Grandsire's Whetstone dan Reaver's Spur. Baris Cost adalah kekurangannya", "Grandsire's Whetstone and Reaver's Spur. The Cost line is the drawback", true)],
    },
    {
      nama: t("Boon Common", "Common boons"),
      id: "Yang pertama paling penting untuk kedua build. Angka Deep Well, Sawtooth, Thickened Skin, Iron Grip, Steady Hands, dan Catch Your Breath di bawah ini untuk rank 3. Satu kartu memberi sepertiganya:",
      en: "The first one matters most for both builds. The numbers for Deep Well, Sawtooth, Thickened Skin, Iron Grip, Steady Hands and Catch Your Breath below are for rank 3. One card gives a third of that:",
      butir: {
        id: [
          "Cleaving Arc: tebasan tambahan Whirlwind lebih murah 3 mana, sampai paling rendah 5. Ambil dua kali. Lebih dari itu percuma karena sudah kena batas.",
          "Battle Rhythm: sejak New Beginnings, setiap putaran ketiga memberi 25%, 50%, atau 75% damage lebih besar. Mana-nya sudah tidak ada.",
          "Deep Well (+24% mana maksimal) dan Sawtooth (+12% untuk tiap tebasan sesudah yang pertama).",
          "Thickened Skin (+18% HP maksimal) dan Iron Grip (+9% block chance).",
          "Steady Hands (Guard mengembalikan 9 mana) dan Catch Your Breath (12 mana di awal fight).",
          "Stillwater: block atau dodge mengembalikan 9 mana, sekali per turn. Baru muncul di area kedua. mewtwo1690 menyebutnya boon mana yang sangat kuat.",
          "Paid in Kind: Retribution juga menambah 10%, 20%, atau 30% dari damage yang kamu berikan sejak turn terakhirmu.",
        ],
        en: [
          "Cleaving Arc: extra Whirlwind slashes cost 3 less mana, down to 5. Take it twice. More than that is wasted, because of the limit.",
          "Battle Rhythm: since New Beginnings, every third spin deals 25%, 50% or 75% more damage. It no longer gives mana.",
          "Deep Well (+24% max mana) and Sawtooth (+12% on every slash after the first).",
          "Thickened Skin (+18% max health) and Iron Grip (+9% block chance).",
          "Steady Hands (Guard restores 9 mana) and Catch Your Breath (12 mana at the start of a fight).",
          "Stillwater: a block or dodge restores 9 mana, once per turn. It only shows up in the second area. mewtwo1690 calls it a very strong mana boon.",
          "Paid in Kind: Retribution also adds 10%, 20% or 30% of the damage you dealt since your last turn.",
        ],
      },
      foto: [
        g("warrior-cleaving-arc", "Cleaving Arc, boon terpenting", "Cleaving Arc, the most important boon"),
        g("warrior-battle-rhythm", "Battle Rhythm di tiga rank, sebelum New Beginnings", "Battle Rhythm at its three ranks, before New Beginnings"),
      ],
    },
    {
      nama: t("Boon Rare, Relic, dan Legendary", "Rare, Relic and Legendary boons"),
      id: "Drain Touch paling dulu. Kartu pertama memberi 2% lifesteal, dan kartu kedua menaikkannya jadi 4%. Itu sangat menolong di awal.",
      en: "Drain Touch comes first. The first card gives 2% lifesteal and the second raises it to 4%. That helps a great deal early on.",
      butir: {
        id: [
          "Rare di hutan: Opportunist, Grim Tally, Fracture, Piercing Strikes, Sweeping Blow, dan Shoulder to Shoulder.",
          "Rare di Hollow: Blightcaller, Twin Tides, dan Riptide.",
          "Relic Rootpulse, dibeli dengan Rune di lobby: tiap turn keempat, skill-mu tidak memakai mana dan 15% lebih keras.",
          "Relic Cyclone: Whirlwind mengenai semua musuh. Bagus di party, tidak perlu waktu solo karena musuhnya sedikit.",
          "Relic Iron Tide: damage untuk Retribution terus menumpuk antar turn, dan batasnya jadi dua kali lipat. Dengan ini Retribution kuat di build mana pun.",
          "Legendary Encore: skill pertama yang memakai mana di tiap fight jadi gratis. Ambil begitu muncul. Baru muncul sesudah kamu membuka Oath VI, dari segel Dread 30.",
          "Legendary lain: Juggernaut, Rootlight Crown, Relentless, dan Warpath.",
        ],
        en: [
          "Rare in the forest: Opportunist, Grim Tally, Fracture, Piercing Strikes, Sweeping Blow and Shoulder to Shoulder.",
          "Rare in the Hollow: Blightcaller, Twin Tides and Riptide.",
          "Relic Rootpulse, bought with Runes in the lobby: every fourth turn your skills cost no mana and hit 15% harder.",
          "Relic Cyclone: Whirlwind hits every enemy. Good in a party, not needed solo because you face few enemies.",
          "Relic Iron Tide: damage for Retribution keeps building up across turns, and its limit doubles. With it, Retribution is strong in either build.",
          "Legendary Encore: the first skill that costs mana in each fight is free. Take it as soon as it shows up. It only shows up once you have unlocked Oath VI, from the Dread 30 seal.",
          "Other Legendaries: Juggernaut, Rootlight Crown, Relentless and Warpath.",
        ],
      },
      foto: [
        g("warrior-iron-tide", "Relic Iron Tide", "The Iron Tide relic"),
        g("warrior-cyclone", "Relic Cyclone", "The Cyclone relic"),
      ],
    },
    {
      nama: t("Bargain dan boon tersembunyi", "Bargains and hidden boons"),
      id: "Bargain memberi efek besar dengan harga tetap. Boon tersembunyi baru muncul kalau kamu sudah punya dua boon tertentu.",
      en: "A Bargain gives a big effect at a lasting price. Hidden boons only show up once you hold two certain boons.",
      butir: {
        id: [
          "Lantern of Vael: skill dibayar dengan HP, bukan mana. Menurut SinonPFS ini Bargain terbaik untuk kebanyakan build.",
          "Drowned Oath: +10% crit chance dan +30% crit damage. Harganya dodge separuh, dan 10% damage lebih yang kamu terima dalam keadaan tertentu. Syaratnya terpotong di gambar, jadi baca kartunya. Kata mewtwo1690 tetap layak, karena Warrior mengandalkan block.",
          "Spendthrift: jangan untuk build Whirlwind dengan mana besar. Biaya skill turun 40%, tapi regen mana ikut turun 40% dan tebasan tambahan tidak ikut lebih murah.",
          "Whirling Edge (class level 20): Whirlwind mendapat 10% crit chance, dan sejak New Beginnings tiap putaran yang crit memberi +5% crit damage untuk Whirlwind itu, sampai +30%. Mana-nya sudah tidak ada. Pancing dengan Honed Strike dan Cleaving Arc.",
          "Heavy Hand dan Shatterguard memancing satu boon lagi di class level 20. Kata seorang pemain, isinya Charged Strike pasti crit ke musuh Vulnerable.",
        ],
        en: [
          "Lantern of Vael: you pay for skills with health instead of mana. SinonPFS calls it the best Bargain for most builds.",
          "Drowned Oath: +10% crit chance and +30% crit damage. The price is halved dodge, and 10% more damage taken in a certain situation. The condition is cut off in the pictures, so read the card. mewtwo1690 still finds it worth it, because a Warrior relies on blocking.",
          "Spendthrift: not for a Whirlwind build with a big mana bar. Skill costs drop 40%, but mana regen also drops 40% and the extra slashes don't get cheaper.",
          "Whirling Edge (class level 20): Whirlwind gets 10% crit chance, and since New Beginnings each spin that crits gives +5% crit damage for that Whirlwind, up to +30%. It no longer gives mana. Lead into it with Honed Strike and Cleaving Arc.",
          "Heavy Hand and Shatterguard lead to one more boon at class level 20. One player says it makes Charged Strike always crit Vulnerable enemies.",
        ],
      },
    },
    {
      nama: t("Gear di Grimwood", "Gear in the Grimwood"),
      id: "Prioritasnya HP, armor, lalu senjata sungguhan.",
      en: "In order: health, armor, then a real weapon.",
      butir: {
        id: [
          "Anting: dua Iron Stud di camp pertama.",
          "Armor: Ironbound Plate, dengan +15 HP, +3% block chance, dan 4 mana tiap kali kamu block. Reforge sampai dapat awalan yang bagus. Wardstone untuk membuatnya kadang didapat di gua tambang.",
          "Shield: Trollhide Bulwark dari troll di jembatan. Threat +200 menarik serangan ke kamu, dan 50% damage yang kamu block kembali ke penyerang. Kalau peranmu DPS, jaga supaya Threat-mu tidak terlalu tinggi.",
          "Senjata: jangan bertahan dengan pedang awal. Boss Waystation bisa menjatuhkan pedang yang bagus untuk solo maupun party.",
          "Helm: Highwayman's Hat dari Waystation. Silt-Shell Helm biasanya baru didapat di area kedua, kecuali kamu bertemu musuh Rootbound lebih awal.",
          "Kalung: Fang Charm untuk HP, atau Pilgrim's Locket untuk mana.",
        ],
        en: [
          "Earrings: two Iron Studs at the first camp.",
          "Armor: Ironbound Plate, with +15 health, +3% block chance and 4 mana every time you block. Reforge it until you get a good prefix. The Wardstone you need for it sometimes comes from the mine cave.",
          "Shield: Trollhide Bulwark from the troll at the bridge. Its +200 Threat draws attacks to you, and 50% of the damage you block goes back to the attacker. If your role is DPS, keep your Threat from getting too high.",
          "Weapon: don't stay on the starter sword. The Waystation boss can drop a sword that is good both solo and in a party.",
          "Helmet: the Highwayman's Hat from the Waystation. The Silt-Shell Helm normally comes in the second area, unless you meet Rootbound enemies earlier.",
          "Necklace: Fang Charm for health, or Pilgrim's Locket for mana.",
        ],
      },
      foto: [
        g("warrior-ironbound-plate", "Ironbound Plate, armor terpenting", "Ironbound Plate, the key armor"),
        g("warrior-trollhide-bulwark", "Trollhide Bulwark", "Trollhide Bulwark"),
      ],
    },
    {
      nama: t("Gear di Hollow", "Gear in the Hollow"),
      id: "Tetap pakai Ironbound Plate kalau mana-mu bergantung padanya. Sisanya boleh diganti pelan-pelan:",
      en: "Keep the Ironbound Plate if your mana depends on it. Replace the rest bit by bit:",
      butir: {
        id: [
          "Senjata: Thornheart Blade, 16 damage dan +12% crit damage. Penyerang yang kamu block jadi Rooted 1 turn.",
          "Kalung: Glowsap Phial, sekitar 18 mana. Dengan Whetstone, Dread Forge, dan tempering di camp bisa sampai 29.",
          "Anting: Glowcap dulu untuk 8 mana, lalu Veinglass Stud untuk 4 mana dan 8 HP.",
          "Punggung: Crayback Shell Cloak, +10% block amount dan +6% block chance.",
          "Belt: Leechhide Girdle atau Orehide Girdle. Sepatu: Rootbreaker Greaves, supaya kamu tidak bisa kena Rooted atau Dazed.",
          "Cincin: Emerald Ring untuk crit damage.",
          "SinonPFS menyarankan Wyrmscale Coif dan armor Wyrmscale dulu. Sisanya menurut dia tidak wajib, termasuk Hollowheart Charm di daftarnya.",
        ],
        en: [
          "Weapon: Thornheart Blade, 16 damage and +12% crit damage. An attacker you block is Rooted for 1 turn.",
          "Necklace: Glowsap Phial, about 18 mana. With the Whetstone, Dread Forge and tempering at camp it can reach 29.",
          "Earrings: Glowcap first for 8 mana, then Veinglass Stud for 4 mana and 8 health.",
          "Back: Crayback Shell Cloak, +10% block amount and +6% block chance.",
          "Belt: Leechhide Girdle or Orehide Girdle. Boots: Rootbreaker Greaves, so you can't be Rooted or Dazed.",
          "Ring: Emerald Ring for crit damage.",
          "SinonPFS suggests the Wyrmscale Coif and Wyrmscale armor first. They call the rest optional, including the Hollowheart Charm on their list.",
        ],
      },
      foto: [g("warrior-thornheart-blade", "Thornheart Blade", "Thornheart Blade")],
    },
    {
      nama: t("Mana dan jumlah tebasan", "Mana and number of slashes"),
      id: "Mana yang lebih banyak berarti tebasan yang lebih banyak. Isi sampai 70-80 dulu, baru berputar.",
      en: "More mana means more slashes. Fill up to 70 to 80 first, then spin.",
      butir: {
        id: [
          "20 mana cuma jadi 2 tebasan. Dengan Cleaving Arc di batasnya, tiap 5 mana sesudah itu menambah 1 tebasan.",
          "70 mana jadi 12 tebasan, 100 mana jadi 18. Pemain yang mengejar burst memakai 90-130 mana.",
          "Encore dan Rootpulse cuma menggratiskan 20 mana pertama. Hasilnya 4 tebasan lebih, dan sisa mana-mu tetap terpakai.",
          "Cara mengisi: block, Mana Tonic, Focus, Ironbound Plate, dan boon mana.",
          "Pakai Whirlwind waktu Grit-mu sudah menumpuk juga. Keduanya terisi dari serangan yang kamu terima.",
        ],
        en: [
          "20 mana is only 2 slashes. With Cleaving Arc at its limit, every 5 mana after that adds 1 slash.",
          "70 mana gives 12 slashes, 100 mana gives 18. Players who want burst run 90 to 130 mana.",
          "Encore and Rootpulse only make the first 20 mana free. You get 4 more slashes, and the rest of your mana is still spent.",
          "Ways to refill: blocks, Mana Tonic, Focus, Ironbound Plate and mana boons.",
          "Spin when your Grit has built up as well. Both fill from the attacks you take.",
        ],
      },
    },
    {
      nama: t("Urutan skill di fight biasa", "Skill order in normal fights"),
      id: "Untuk level 6 ke atas. Ini urutan solo dari mewtwo1690, dan cukup untuk kebanyakan fight.",
      en: "For level 6 and up. This is the solo order by mewtwo1690, and it is enough for most fights.",
      langkah: {
        id: ["Focus.", "Guard.", "Focus lagi, atau Mana Tonic.", "Whirlwind Slashes.", "Retribution ke musuh yang tersisa di 40% HP ke bawah."],
        en: ["Focus.", "Guard.", "Focus again, or a Mana Tonic.", "Whirlwind Slashes.", "Retribution on whoever is left at 40% health or less."],
      },
      butir: {
        id: [
          "Kalau mana-mu sudah cukup, taruh Guard tepat sebelum Whirlwind. Mana dari block dan Grit masuk di saat yang sama.",
          "Kalau musuh menandai kamu di turn pertama, mulai dengan Guard.",
          "Jangan Focus waktu tiga musuh mengincarmu sekaligus atau HP-mu rendah.",
          "Di party kamu boleh terus Focus sampai Whirlwind siap.",
          "Kalau temanmu biasanya sudah menghabisi musuh sebelum kamu siap, simpan Mana Tonic untuk boss.",
        ],
        en: [
          "If you already have enough mana, put Guard right before Whirlwind. The mana from blocks and the Grit come in at the same moment.",
          "If an enemy marks you on turn one, start with Guard.",
          "Don't Focus when three enemies target you at once or your health is low.",
          "In a party you can keep using Focus until Whirlwind is ready.",
          "If your allies usually kill everything before you are ready, keep the Mana Tonic for bosses.",
        ],
      },
    },
    {
      nama: t("Contoh di fight: tiga turn sampai Whirlwind", "In a real fight: three turns to Whirlwind"),
      id: "Dari klip mewtwo1690, 19 Desember, dengan alasannya untuk tiap turn. Lawannya Grim Huntsman (480 HP) dan serigalanya.",
      en: "From a clip by mewtwo1690, 19 December, with their reason for each turn. The enemies are the Grim Huntsman (480 health) and his wolf.",
      langkah: {
        id: [
          "Turn 1, Focus. Aman, karena serangan pertama ke Warrior selalu kena block. Tooltip Focus menulis kamu menerima 25% damage lebih selama 1 turn.",
          "Turn 2, Guard. Peluang block naik 100% untuk 1 turn. Serangan yang kamu tahan mengisi mana sampai 55 dari 55 dan Grit sampai 40.",
          "Turn 3, Whirlwind Slashes. Mana turun dari 55 ke 5, damage-nya 40% lebih besar dari Grit, dan kedua musuh mati.",
        ],
        en: [
          "Turn 1, Focus. It is safe, because the first attack on a Warrior is always blocked. The Focus tooltip says you take 25% more damage for 1 turn.",
          "Turn 2, Guard. Block chance goes up by 100% for 1 turn. The attacks you hold off fill your mana to 55 of 55 and your Grit to 40.",
          "Turn 3, Whirlwind Slashes. Mana drops from 55 to 5, Grit makes it deal 40% more damage, and both enemies die.",
        ],
      },
      butir: {
        id: [
          "Aturan mewtwo1690: jangan pakai Whirlwind kalau Grit atau mana-mu masih rendah, karena hasilnya kecil.",
          "Sebelum Guard, perkirakan dulu berapa mana yang akan masuk dari block, supaya tidak ada yang terbuang.",
        ],
        en: [
          "mewtwo1690's rule: don't use Whirlwind while your Grit or mana is low, because it does very little then.",
          "Before you Guard, estimate how much mana the blocks will bring in, so none of it goes to waste.",
        ],
      },
      foto: [
        g("warrior-turn-1", "Turn 1: Focus", "Turn 1: Focus"),
        g("warrior-turn-2", "Turn 2: Guard, serangan musuh hampir tidak terasa", "Turn 2: Guard, the enemy attacks barely hurt"),
        g("warrior-grit", "Grit sesudah Guard: 40% damage lebih", "Grit after the Guard: 40% more damage"),
        g("warrior-turn-3", "Turn 3: Whirlwind Slashes", "Turn 3: Whirlwind Slashes"),
      ],
    },
    {
      nama: t("Urutan skill lawan boss", "Skill order against bosses"),
      id: "Untuk level 8 ke atas. SinonPFS menulisnya sebagai urutan umum, dan urutan ini paling berguna lawan boss:",
      en: "For level 8 and up. SinonPFS wrote it as a general order, and it is most useful against bosses:",
      langkah: {
        id: ["Mana Tonic.", "Guard.", "Whirlwind Slashes dengan mana penuh.", "Guard, lalu Charged Strike. Ulangi sampai boss di sekitar 40% HP.", "Guard, lalu Retribution."],
        en: ["Mana Tonic.", "Guard.", "Whirlwind Slashes with full mana.", "Guard, then Charged Strike. Repeat until the boss is at about 40% health.", "Guard, then Retribution."],
      },
      butir: {
        id: [
          "Retribution boleh lebih awal waktu kamu sedang Taunt dan baru menerima banyak damage.",
          "Punya Rootpulse? Hitung turn, dan simpan Whirlwind untuk turn keempat.",
          "Simpan Guard untuk pukulan besar. Di Ossarch, Tithe-Keeper, dan boss kembar, satu Guard yang salah waktu bisa langsung membunuhmu.",
        ],
        en: [
          "Retribution can come earlier while you Taunt and have just taken a lot of damage.",
          "Got Rootpulse? Count the turns and save Whirlwind for the fourth one.",
          "Keep Guard for the big hits. Against Ossarch, the Tithe-Keeper and the twin bosses, one badly timed Guard can kill you outright.",
        ],
      },
    },
    {
      nama: "Solo",
      id: "Warrior bisa solo, dan kebanyakan run yang gagal berakhir di area pertama.",
      en: "Warrior can play solo, and most failed runs end in the first area.",
      butir: {
        id: [
          "Sewa merc Priest. mewtwo1690 bilang merc apa pun membantu, dan Priest pilihan pertamanya.",
          "Beli Deck of Fortune lebih awal, karena build ini bergantung pada beberapa boon tertentu.",
          "Batas solo yang bisa diandalkan sekitar Dread 70-75, kata pemain senior. Dread 80 dan 84 butuh banyak keberuntungan, misalnya Twin Fates di awal.",
          "Tamatkan Dread 20 dulu sebelum Dread 25. Lompatan dari 15 ke 25 paling berat, sesudahnya lebih mudah.",
          "Vow untuk Dread 25: mewtwo1690 tidak memakai Gilded Hunt, Sharpened Fangs, Elder Wilds, dan Cold Embers II. Kalau totalmu belum sampai 25, dia menyarankan menambah Waning Light dan Spoiled Supplies.",
          "Oath VIII diganti ke Anvil, dan boon Cyclone boleh dilewati.",
        ],
        en: [
          "Hire a Priest merc. mewtwo1690 says any merc helps, and Priest is their first choice.",
          "Buy the Deck of Fortune early, because this build depends on a few certain boons.",
          "The reliable solo limit is around Dread 70 to 75, veteran players say. Dread 80 and 84 need a lot of luck, such as an early Twin Fates.",
          "Clear Dread 20 before Dread 25. The jump from 15 to 25 is the hardest, after that it gets easier.",
          "Vows for Dread 25: mewtwo1690 leaves out Gilded Hunt, Sharpened Fangs, Elder Wilds and Cold Embers II. If your total falls short of 25, they suggest adding Waning Light and Spoiled Supplies.",
          "Change oath VIII to Anvil, and you can skip the Cyclone boon.",
        ],
      },
    },
    {
      nama: t("Membagi 7 tanda di Deck of Fortune", "How to spend 7 marks at the Deck of Fortune"),
      id: "Rencana mewtwo1690 dengan Deck level 1, 27 Desember.",
      en: "mewtwo1690's plan with a level 1 Deck, 27 December.",
      butir: {
        id: [
          "2 di Cleaving Arc, 2 di lifesteal (Drain Touch).",
          "1 di boon yang menyebarkan 15% damage-mu ke musuh lain, 1 di Wayfarer's Luck.",
          "Sisanya di Thickened Skin, Stillwater, atau boon damage.",
        ],
        en: [
          "2 on Cleaving Arc, 2 on lifesteal (Drain Touch).",
          "1 on the boon that spreads 15% of your damage to other enemies, 1 on Wayfarer's Luck.",
          "The rest on Thickened Skin, Stillwater or a damage boon.",
        ],
      },
    },
    {
      nama: t("HP cuma 120-130 di Dread 45?", "Only 120 to 130 health at Dread 45?"),
      id: "Pemain yang bertanya mati sekali pukul di Hollow, dan ternyata belum pernah mengambil boon HP.",
      en: "The player who asked died to one hit in the Hollow, and had never taken a health boon.",
      butir: {
        id: [
          "Thickened Skin sampai 3/3: +18% max HP.",
          "Rootlight Crown: +4% damage dan max HP per relic, sampai 20%. Taproot juga membantu di Hollow.",
          "Kalau masih kurang, ganti satu Dread Seal Oath ke pilihan yang memberi HP.",
        ],
        en: [
          "Thickened Skin up to 3/3: +18% max health.",
          "Rootlight Crown: +4% damage and max health per relic, up to 20%. Taproot helps in the Hollow as well.",
          "If that isn't enough, swap one Dread Seal Oath to the option that gives health.",
        ],
      },
    },
    {
      nama: "Party",
      id: "Bawa teman yang kuat di awal, karena damage Warrior datang belakangan.",
      en: "Bring allies who are strong early, because Warrior damage comes later.",
      butir: {
        id: [
          "Untuk Warrior DPS, SinonPFS lebih suka Paladin, Rogue, dan Bard.",
          "Untuk Warrior tank: Priest dan satu DPS. Saran aslinya juga menyebut Soulwarden, yang sekarang menjadi Gravewarden. SinonPFS menghindari Stormslinger dan Berserker di sini.",
          "Pakai Defensive Strike kalau temanmu ditandai. Di turn berikutnya Taunt masih aktif, jadi Guard dan panen mana dari semua serangan itu.",
          "Trollhide Bulwark hampir wajib di party, supaya serangan datang ke kamu.",
        ],
        en: [
          "For a DPS Warrior, SinonPFS prefers Paladin, Rogue and Bard.",
          "For a tank Warrior: a Priest and one DPS. The original advice also named the Soulwarden, which is now the Gravewarden. SinonPFS avoids Stormslinger and Berserker here.",
          "Use Defensive Strike when an ally is marked. On the next turn the Taunt is still active, so Guard and collect mana from all those attacks.",
          "Trollhide Bulwark is close to required in a party, so the attacks come to you.",
        ],
      },
    },
    {
      nama: "Full tank",
      id: "Tugasmu menahan semua serangan, bukan memberi damage. SinonPFS menjanjikan panduan tank, tapi skill tree-nya belum dibagikan sampai 26 Desember.",
      en: "Your job is to hold every attack, damage is up to the others. SinonPFS has promised a tank guide, but had not shared its skill tree by 26 December.",
      butir: {
        id: [
          "Skill: Guard, lalu Charged Strike, dan ulangi supaya musuh terus Vulnerable. Retribution untuk menghabisi.",
          "Lewati Whirlwind. Poinnya lebih berguna di node HP dan block.",
          "Defensive Strike cuma untuk merebut tanda dari teman, atau waktu musuhnya banyak. Kalau dipakai terus, kamu tidak sempat melakukan yang lain.",
          "Gear dengan Threat: Trollhide Bulwark (+200), The Goblin Crown (+50), dan Chieftain's Broadsword.",
          "Boon Stand Firm: selama Taunt kamu menerima 15% damage lebih sedikit.",
          "Block chance tertahan di sekitar 55% tanpa Guard, menurut hitungan seorang pemain. Dengan Guard, tank bisa lewat dari 80%.",
        ],
        en: [
          "Skills: Guard, then Charged Strike, and repeat to keep enemies Vulnerable. Retribution to finish them.",
          "Skip Whirlwind. The points do more in health and block nodes.",
          "Defensive Strike only to take a mark off an ally, or when there are many enemies. If you use it all the time, you have no turns for anything else.",
          "Gear with Threat: Trollhide Bulwark (+200), The Goblin Crown (+50) and Chieftain's Broadsword.",
          "The Stand Firm boon: while Taunting you take 15% less damage.",
          "Block chance stops at about 55% without Guard, by one player's count. With Guard, a tank can go past 80%.",
        ],
      },
    },
    {
      nama: t("Boss dan musuh", "Bosses and enemies"),
      id: "Hampir semua boss opsional sebaiknya menunggu Whirlwind.",
      en: "Almost every optional boss should wait for Whirlwind.",
      butir: {
        id: [
          "Waystation: boss terbaik untuk Warrior karena pedangnya, dan polanya mudah dibaca. Tapi kalau diambil terlalu cepat tanpa Whirlwind, mewtwo1690 menaksir peluang kalahnya 70%.",
          "Gua tambang: banyak Iron dan Emerald. Sejak 21 Desember boss-nya Ironsnout. Seorang pemain bercerita kebanyakan run awalnya berakhir di sini, karena dia melawannya sebelum Whirlwind terbuka.",
          "Troll di jembatan: bahan untuk Trollhide Bulwark.",
          "Tithe-Keeper: mangkuknya mengarah ke pemain yang paling banyak menerima damage, dan itu biasanya kamu. Guard sebelum dia menagih.",
          "Thornseer cuma dengan build yang bagus, dan Tithe Hold cuma kalau kamu sudah mahir.",
          "Crayback: seorang pemain menerima 175 damage sekaligus walau sedang Guard, jadi Guard saja tidak cukup kalau HP-mu sedikit.",
        ],
        en: [
          "Waystation: the best boss for a Warrior because of its sword, and its patterns are easy to read. If you take it too early without Whirlwind, though, mewtwo1690 puts the chance of losing at 70%.",
          "The mine cave: plenty of Iron and Emeralds. Since 21 December its boss is Ironsnout. One player says most of their early runs ended here, because they fought it before Whirlwind was open.",
          "The troll at the bridge: material for the Trollhide Bulwark.",
          "Tithe-Keeper: the bowl turns to the player who has taken the most damage, which is usually you. Guard before it collects.",
          "Thornseer only with a good build, and the Tithe Hold only once you know the class well.",
          "Crayback: one player took 175 damage in one hit while guarding, so Guard alone is not enough if you have little health.",
        ],
      },
    },
    {
      nama: t("Kesalahan umum", "Common mistakes"),
      id: "Kenapa Warrior baru sering kalah:",
      en: "Why new Warriors often lose:",
      butir: {
        id: [
          "Berputar dengan mana 20 atau 30. Itu cuma beberapa tebasan kecil.",
          "Mengambil boss sebelum level 6.",
          "Memakai Strike tiap turn. Lebih baik Guard dan menumpuk Grit.",
          "Langsung meniru build Retribution di Dread rendah, padahal oath yang membuatnya kuat baru terbuka di Dread 60.",
          "Masih memakai pedang awal di akhir area pertama.",
        ],
        en: [
          "Spinning with 20 or 30 mana. That is only a few small slashes.",
          "Taking a boss before level 6.",
          "Using Strike every turn. It is better to Guard and build Grit.",
          "Copying the Retribution build on low Dread, while the oath that makes it strong only opens at Dread 60.",
          "Still using the starter sword at the end of the first area.",
        ],
      },
    },
    {
      nama: t("Yang masih diperdebatkan", "Still being debated"),
      id: "Pemain yang sama-sama kuat belum sepakat soal ini:",
      en: "Equally strong players don't agree on these yet:",
      butir: {
        id: [
          "Int. SinonPFS menaruh 3-6 poin di akhir. Pemain lain cukup mengambil boon mana seperti Deep Well.",
          "Hard Lesson atau Paid in Kind untuk Retribution. SinonPFS memakai yang pertama, mewtwo1690 selalu yang kedua.",
          "Full tank. mewtwo1690 bilang cuma berguna di sekitar Dread 84, pemain lain memakai setengah tank dengan nyaman sampai Dread 50.",
          "Solo dengan Warrior atau Berserker. mewtwo1690 memilih Berserker, sebagian pemain merasa Warrior lebih mudah.",
          "Wyrmkin Dawnscale. Heal-nya disukai sebagian pemain, tapi yang menghitung bilang cuma beberapa HP per Tempest.",
        ],
        en: [
          "Int. SinonPFS puts 3 to 6 points there late. Others just take mana boons such as Deep Well.",
          "Hard Lesson or Paid in Kind for Retribution. SinonPFS uses the first, mewtwo1690 always the second.",
          "Full tank. mewtwo1690 says it is only useful around Dread 84, another player has been comfortable as a half tank up to Dread 50.",
          "Solo as Warrior or Berserker. mewtwo1690 picks Berserker, some players find Warrior easier.",
          "Wyrmkin Dawnscale. Some players like its healing, but those who did the maths say it is only a few health per Tempest.",
        ],
      },
    },
    {
      nama: t("Sejak Christmas Update", "Since the Christmas Update"),
      id: "Catatan resminya tidak memotong Warrior secara langsung, dan kedua penulis tetap memakai build mereka. Yang berubah di sekitarnya:",
      en: "The official notes contain no direct cut for Warrior, and both authors kept their builds. What changed around it:",
      butir: {
        id: [
          "Serangan beruntun seperti Whirlwind tidak lagi berhenti waktu musuh mati di tengahnya (23 Desember).",
          "Peak di cabang Tempo sekarang membuat skill berikutnya 20% lebih kuat, dan tidak lagi memotong cooldown.",
          "Encore tidak lagi terpakai oleh skill yang memang sudah gratis.",
          "Vow Ring dipotong separuh, dan Crown of Thorns butuh 3 kill elite per stack, dulu 1.",
          "Ward dari Oath of the Sun turun dari 50% ke 20% heal-mu.",
        ],
        en: [
          "Multi-hit attacks such as Whirlwind no longer stop when an enemy dies partway through (23 December).",
          "Peak in the Tempo branch now makes your next move 20% stronger and no longer cuts a cooldown.",
          "Encore is no longer used up by a skill that was already free.",
          "Vow Ring was cut in half, and Crown of Thorns needs 3 elite kills per stack, it used to be 1.",
          "The ward from Oath of the Sun fell from 50% to 20% of your healing.",
        ],
      },
    },
  ],
};
