// Wuthering Waves: halaman topik Aemeath (/panduan/aemeath/). Skill dari situs resmi (4140, 4188) dan wiki komunitas (wutheringwaves.fandom.com, Aemeath/Combat); banner dari 6027.
// Build, rotasi, dan tim dari panduan pemain di Discord resmi, Feb sampai Des 2026. Persentase antartim dihitung dari tabel DPS Kanen (sebelum Anna rilis).
import { b, halaman, n, senjata, v } from "./wuwa-topik-alat.mjs";

const isi = {
  judul: n("Aemeath di Wuthering Waves", "Aemeath in Wuthering Waves"),
  ket: n(
    "Aemeath adalah DPS utama Fusion yang bergantian memakai dua tubuh: manusia dan Mech. Halaman ini menjelaskan rotasinya tombol demi tombol, cara memilih antara Tune Rupture dan Fusion Burst, timnya di versi 4.0, dan siapa yang sebaiknya menariknya.",
    "Aemeath is a Fusion main DPS who switches between two bodies, human and Mech. This page walks through her rotation button by button, how to choose between Tune Rupture and Fusion Burst, her teams in version 4.0, and who should pull her."
  ),
  baris: [
    b("Perlu tarik Aemeath?", "Should you pull Aemeath?", "Tarik kalau kamu butuh DPS utama dan sudah punya temannya. Banner Take Flight in Spring berakhir 14 Januari 2027. Ini rerun keduanya sejak dia rilis di versi 3.1.", "Pull if you need a main DPS and already have her partners. Her banner, Take Flight in Spring, ends on 14 January 2027. It is her second rerun since her debut in version 3.1.", {
      butir: [
        ["Tarik kalau kamu punya Mornye dengan Lynae atau Anna, atau Denia dengan Chisa atau Lupa.", "Pull if you have Mornye with Lynae or Anna, or Denia with Chisa or Lupa."],
        ["Tarik kalau kamu mau satu DPS untuk bos dan juga kelompok musuh. Dia punya mode untuk keduanya.", "Pull if you want one DPS for both bosses and groups. She has a mode for each."],
        ["Tahan dulu kalau kamu belum punya satu pun teman limited. Dengan teman gratis, DMG timnya sekitar separuh tim terbaiknya.", "Hold off if you own none of her limited partners. With free teammates, her team deals about half the DMG of her best one."],
        ["Tahan juga kalau kamu menarik Anna untuk tim Tune Concord. Aemeath tidak memakai mode itu.", "Hold off too if you pulled Anna for a Tune Concord team. Aemeath does not use that mode."],
      ],
    }),
    b("Cara kerjanya: dua tubuh, satu serangan besar", "How she works: two bodies, one big hit", "Selesaikan rangkaian Basic Attack, tekan Resonance Skill untuk bertukar tubuh, ulangi sekali lagi, lalu lepaskan Resonance Liberation keduanya.", "Finish a Basic Attack chain, press Resonance Skill to switch bodies, do it once more, then fire her second Resonance Liberation.", {
      butir: [
        ["Tubuh manusia dan Mech punya rangkaian empat Basic Attack masing-masing.", "The human and Mech bodies each have their own four-hit Basic Attack chain."],
        ["Synchronization Rate terisi dari serangan. Paling banyak 200, dan satu pertukaran besar (Seraphic Duet) memakai 100.", "Synchronization Rate fills as she attacks. It holds up to 200, and one big switch (Seraphic Duet) uses 100."],
        ["Resonance Rate terisi satu dari tiap Seraphic Duet dan dari Resonance Liberation pertama. Kamu butuh 4.", "Resonance Rate goes up by one from each Seraphic Duet and from her first Resonance Liberation. You need 4."],
        ["Kalau keduanya penuh, tombol Resonance Liberation berubah menjadi serangan penutup, Heavenfall Edict: Finale.", "With both full, Resonance Liberation becomes her finisher, Heavenfall Edict: Finale."],
      ],
      foto: [v("aemeath-skill", "Shared Voyage: Resonance Skill menukar tubuh manusia dan Mech", "Shared Voyage: Resonance Skill switches between the human and Mech bodies")],
    }),
    b("Resonance Skill punya tiga hasil", "Resonance Skill does three different things", "Tombolnya sama, tapi hasilnya tergantung kapan kamu menekannya. Yang kamu mau hampir selalu yang ketiga.", "The button is the same, but the result depends on when you press it. You almost always want the third one.", {
      butir: [
        ["Kapan saja: Form Switch, pertukaran biasa.", "Any time: Form Switch, a plain switch."],
        ["Sesaat setelah Basic Attack kedua, ketiga, atau keempat: Sync Strike, pertukaran dengan serangan.", "Right after the second, third or fourth Basic Attack: Sync Strike, a switch with an attack."],
        ["Dalam 5 detik setelah Basic Attack keempat, dengan Synchronization Rate minimal 100: Seraphic Duet, yang DMG-nya jauh lebih besar.", "Within 5 seconds of the fourth Basic Attack, with at least 100 Synchronization Rate: Seraphic Duet, which deals far more DMG."],
        ["Setelah Seraphic Duet, tubuh barunya langsung mulai dari Basic Attack kedua. Jadi cukup tekan tiga kali, bukan empat.", "After a Seraphic Duet, the new body starts at its second Basic Attack. So you press three times, not four."],
      ],
      foto: [v("aemeath-forte", "To Sculpt the Silence: pertukaran yang diperkuat setelah Basic Attack keempat", "To Sculpt the Silence: the enhanced switch after the fourth Basic Attack")],
    }),
    b("Rotasi untuk pemula", "Beginner rotation", "Mulai sebagai manusia dan masuk lewat Intro Skill. Hafalkan ini dulu sebelum mencoba teknik ganti cepat.", "Start in human form and enter with the Intro Skill. Learn this before you try any quick swapping.", {
      langkah: [
        ["Intro Skill, lalu Basic Attack 2 kali. Intro langsung melompat ke pukulan ketiga.", "Intro Skill, then 2 Basic Attacks. The Intro skips straight to the third hit."],
        ["Resonance Liberation pertama. Kamu sekarang menjadi Mech.", "First Resonance Liberation. You are now the Mech."],
        ["Basic Attack 3 kali, lalu Resonance Skill. Kembali ke manusia.", "3 Basic Attacks, then Resonance Skill. Back to human."],
        ["Basic Attack 3 kali, lalu Resonance Skill. Menjadi Mech lagi, dan Resonance Rate sudah 4.", "3 Basic Attacks, then Resonance Skill. Mech again, and Resonance Rate is now 4."],
        ["Tahan Basic Attack sampai Heavy Attack tahap dua keluar. Synchronization Rate langsung penuh.", "Hold Basic Attack until the second-stage Heavy Attack comes out. Synchronization Rate fills at once."],
        ["Resonance Liberation kedua, Echo Skill, lalu ganti karakter.", "Second Resonance Liberation, Echo Skill, then swap out."],
      ],
      foto: [v("aemeath-liberation", "Towards the Daybreak: serangan penutup yang jadi tujuan rotasinya", "Towards the Daybreak: the finisher her whole rotation builds towards")],
    }),
    b("Kalau serangan penutupnya tidak mau keluar", "When the finisher will not come out", "Hampir selalu salah satu dari empat hal ini.", "It is nearly always one of these four things.", {
      butir: [
        ["Resonance Liberation pertama terlambat. Dalam 15 detik setelah Intro Skill dia memberi satu Resonance Rate tambahan. Lewat dari itu, kamu butuh satu Seraphic Duet lagi.", "The first Resonance Liberation came too late. Within 15 seconds of the Intro Skill it gives one extra Resonance Rate. After that, you need one more Seraphic Duet."],
        ["Resonance Skill ditekan sebelum Basic Attack keempat selesai, jadi yang keluar pertukaran biasa.", "Resonance Skill was pressed before the fourth Basic Attack finished, so you got a plain switch."],
        ["Heavy Attack dilewati. Tanpa itu, Synchronization Rate belum 200.", "You skipped the Heavy Attack. Without it, Synchronization Rate is not at 200."],
        ["Sudah lebih dari 60 detik sejak Resonance Liberation pertama. Kesempatannya hangus.", "More than 60 seconds have passed since the first Resonance Liberation. The chance is gone."],
      ],
    }),
    b("Rotasi pertama dan cara mempercepatnya", "The first loop, and how to speed it up", "Di awal pertarungan belum ada Intro Skill, jadi urutannya sedikit berbeda.", "At the start of a fight there is no Intro Skill yet, so the order changes a little.", {
      butir: [
        ["Buka dengan empat Basic Attack Aemeath, lalu ganti ke kedua temannya. Kembali ke dia saat Concerto Energy mereka penuh.", "Open with Aemeath's four Basic Attacks, then play her two teammates. Return to her when their Concerto Energy is full."],
        ["Potong akhir gerakan Basic Attack keempat dengan Resonance Skill atau Resonance Liberation.", "Cut the end of the fourth Basic Attack short with Resonance Skill or Resonance Liberation."],
        ["Kalau harus menghindar, serang balik. Rangkaiannya langsung lanjut ke pukulan keempat.", "If you have to dodge, counterattack. Her chain continues at the fourth hit."],
        ["Pemain mahir menambah satu Seraphic Duet lewat ganti cepat. Menurut kartu rotasi rolang, ini terasa di Whimpering Wastes, tapi biasa saja di Tower of Adversity.", "Advanced players fit in an extra Seraphic Duet with quick swaps. rolang's rotation cards say it pays off in Whimpering Wastes but is only average in Tower of Adversity."],
      ],
    }),
    b("Tune Rupture atau Fusion Burst?", "Tune Rupture or Fusion Burst?", "Aemeath selalu berada di salah satu Resonance Mode ini. Pilih berdasarkan temannya, karena build dan rotasinya sendiri sama di keduanya.", "Aemeath is always in one of these two Resonance Modes. Choose by her teammates, because her own build and rotation are the same in both.", {
      butir: [
        ["Tune Rupture dengan Anna, Lynae, atau Mornye. Lupa cocok di kedua mode. Pemain lebih menyukai Tune Rupture untuk satu bos.", "Tune Rupture with Anna, Lynae or Mornye. Lupa fits both modes. Players prefer Tune Rupture against a single boss."],
        ["Fusion Burst dengan Denia, Chisa, Lupa, atau Suisui. Pemain lebih menyukainya untuk banyak musuh, misalnya di Whimpering Wastes.", "Fusion Burst with Denia, Chisa, Lupa or Suisui. Players prefer it against many enemies, such as in Whimpering Wastes."],
        ["Pilih modenya sebelum bertarung. Bonus Crit. DMG-nya hilang kalau mode diganti.", "Set the mode before the fight. She loses her Crit. DMG stacks when it changes."],
      ],
    }),
    b("Cara kerja mode Tune Rupture", "How Tune Rupture mode works", "Mode ini butuh Tune Break, jadi timmu harus cepat mengisi Off-Tune Level musuh.", "This mode needs Tune Breaks, so your team has to fill the enemy's Off-Tune Level quickly.", {
      langkah: [
        ["Serangan Aemeath dan temannya memberi musuh Tune Rupture - Shifting.", "Attacks from Aemeath and her partner put Tune Rupture - Shifting on the enemy."],
        ["Lakukan Tune Break. Musuh terkena Tune Rupture - Interfered selama 8 detik.", "Use Tune Break. The enemy is under Tune Rupture - Interfered for 8 seconds."],
        ["Respons dari timmu meninggalkan Rupturous Trail di musuh, sampai 30 tumpuk selama 30 detik.", "Your team's responses leave Rupturous Trail on the enemy, up to 30 stacks for 30 seconds."],
        ["Seraphic Duet berikutnya memberi serangan Tune Rupture tambahan, dan tiap tumpuk Rupturous Trail membuat serangan tambahan itu 4% lebih kuat.", "The next Seraphic Duet adds extra Tune Rupture hits, and each Rupturous Trail stack makes those hits 4% stronger."],
      ],
    }),
    b("Cara kerja mode Fusion Burst", "How Fusion Burst mode works", "Mode ini tidak butuh Tune Break. Yang penting, teman setimnya terus memberi Fusion Burst ke musuh.", "This mode does not need Tune Breaks. What matters is teammates who keep putting Fusion Burst on the enemy.", {
      butir: [
        ["Setiap Fusion Burst dari tim menambah Fusion Trail, sampai 30 tumpuk selama 30 detik.", "Every Fusion Burst your team inflicts adds Fusion Trail, up to 30 stacks for 30 seconds."],
        ["Seraphic Duet lalu meledakkan Fusion Burst seolah tumpukannya penuh, tanpa menghabiskannya.", "Seraphic Duet then sets off Fusion Burst as if it were at full stacks, without using them up."],
        ["Tiap tumpuk Fusion Trail menambah ledakan itu 10% pada musuh utama.", "Each stack of Fusion Trail makes that burst 10% stronger on the main target."],
        ["Outro Skill Denia memperkuat Fusion Burst DMG 60% selama 30 detik. Karena itu dia teman utamanya di mode ini.", "Denia's Outro Skill amplifies Fusion Burst DMG by 60% for 30 seconds. That makes her the key partner in this mode."],
      ],
    }),
    b("Tim terbaik di versi 4.0", "Best teams in version 4.0", "Pasang mode yang sama pada semua anggota tim. Anna di mode Tune Concord justru melemahkan Aemeath.", "Set every team member to the same mode. Anna in Tune Concord mode makes Aemeath weaker.", {
      ikon: "awal",
      butir: [
        ["Aemeath, Anna, Mornye (Tune Rupture). Kartu rotasi 4.0 menaruh Anna sedikit di atas Lynae.", "Aemeath, Anna, Mornye (Tune Rupture). The 4.0 rotation cards put Anna slightly ahead of Lynae."],
        ["Aemeath, Lynae, Mornye (Tune Rupture). Lynae mengisi Off-Tune Level lebih cepat.", "Aemeath, Lynae, Mornye (Tune Rupture). Lynae fills Off-Tune Level faster."],
        ["Aemeath, Denia, Chisa (Fusion Burst). Chisa menaikkan batas tumpukan Fusion Burst. Lupa dan Suisui penggantinya.", "Aemeath, Denia, Chisa (Fusion Burst). Chisa raises the Fusion Burst stack limit. Lupa and Suisui can fill in for her."],
        ["Aemeath, Anna, Lupa (Tune Rupture). DMG-nya bagus, tapi tidak ada healer.", "Aemeath, Anna, Lupa (Tune Rupture). Good DMG, but there is no healer."],
      ],
    }),
    b("Anna atau Lynae untuk Aemeath?", "Anna or Lynae for Aemeath?", "Pakai yang sudah kamu punya. Sebagian besar pemain menyebut keduanya setara, dengan Anna sedikit di atas.", "Use the one you own. Most players call them equal, with Anna slightly ahead.", {
      pajang: ["Anna", "Lynae"],
      butir: [
        ["Sudah punya Lynae: tidak perlu menarik Anna hanya untuk Aemeath.", "You have Lynae: no need to pull Anna just for Aemeath."],
        ["Punya keduanya: beri Anna ke Aemeath, dan Lynae bebas untuk tim lain. Kalau nanti kamu butuh Anna di tim Tune Concord, tukar saja.", "You have both: give Anna to Aemeath and use Lynae elsewhere. If a Tune Concord team needs Anna later, just swap them."],
        ["Belum punya dua-duanya: Anna sedang ada di banner sampai 14 Januari, Lynae tidak.", "You have neither: Anna is on banner until 14 January, and Lynae is not."],
      ],
    }),
    b("Tim murah dan pengganti", "Budget teams and replacements", "Persentasenya kami hitung dari tabel DPS Kanen, tanpa Resonance Chain, sebelum Anna rilis. Lynae dengan Mornye dihitung 100%.", "We worked out these percentages from Kanen's DPS table, without Resonance Chain, from before Anna came out. Lynae with Mornye counts as 100%.", {
      ikon: "awal",
      butir: [
        ["Denia dan Lupa: 97%.", "Denia and Lupa: 97%."],
        ["Denia dan Chisa: 93%.", "Denia and Chisa: 93%."],
        ["Lupa dan Mornye: 86%. Pilihan bagus kalau baru punya Mornye.", "Lupa and Mornye: 86%. A good choice if Mornye is the only partner you have."],
        ["Lynae dan Shorekeeper: 81%.", "Lynae and Shorekeeper: 81%."],
        ["Lynae dan Verina: 76%.", "Lynae and Verina: 76%."],
        ["Sanhua dan Verina: 46%. Cukup untuk story, terasa berat di Tower of Adversity.", "Sanhua and Verina: 46%. Fine for the story, hard work in Tower of Adversity."],
      ],
    }),
    b("Senjata", "Weapons", "Emerald of Genesis dari banner standar sudah cukup. Crit. Rate-nya sama dengan senjata khasnya, jadi Echo tidak perlu disusun ulang kalau nanti kamu ganti.", "Emerald of Genesis from the standard banner is enough. It has the same Crit. Rate as her signature weapon, so you can switch later without rebuilding your Echoes.", {
      ikon: "awal", foto: [senjata("Everbright Polestar", "Everbright Polestar, senjata khas Aemeath. Gambar dari pengumuman banner resminya.", "Everbright Polestar, Aemeath's signature weapon. Artwork from its official banner notice.")],
      butir: [
        ["Everbright Polestar (5★): senjata khasnya. Resonance Liberation-nya mengabaikan 32% DEF. Panduan pemain memberi selisih 12% sampai 22% dari Emerald of Genesis.", "Everbright Polestar (5★): her signature. Her Resonance Liberation ignores 32% DEF. Player guides put it 12% to 22% ahead of Emerald of Genesis."],
        ["Emerald of Genesis (5★ standar): Crit. Rate 24,3%, plus ATK dan Energy Regen.", "Emerald of Genesis (standard 5★): 24.3% Crit. Rate, plus ATK and Energy Regen."],
        ["Feather Edge (4★): Crit. Rate dan bonus Resonance Liberation DMG. Pilihan 4★ terbaik di panduan 4.0.", "Feather Edge (4★): Crit. Rate and a Resonance Liberation DMG bonus. The top 4★ in the 4.0 guide."],
        ["Endless Collapse (4★): ATK dan Resonance Energy kalau kamu belum punya yang lain.", "Endless Collapse (4★): ATK and Resonance Energy if you have nothing else."],
      ],
    }),
    b("Echo dan Sonata", "Echoes and Sonata", "Trailblazing Star ×5 dengan Sigillum, susunan 4-3-3-1-1. Set ini dipakai di kedua mode.", "Trailblazing Star ×5 with Sigillum, 4-3-3-1-1. She wears it in both modes.", {
      pajang: ["Trailblazing Star", "Sigillum"], ikon: "teks",
      butir: [
        ["Set ini memberi Crit. Rate 20% dan Fusion DMG 20% selama 8 detik setelah memberi Fusion Burst atau Tune Rupture - Shifting. Basic Attack-nya membuat bonus ini terus menyala.", "The set gives 20% Crit. Rate and 20% Fusion DMG for 8 seconds after inflicting Fusion Burst or Tune Rupture - Shifting. Her Basic Attacks keep it active."],
        ["Sigillum dijatuhkan bos mingguan di Gate of the Lost Star, Roya Frostlands. Belum terbuka? Lanjutkan Main Quest.", "Sigillum drops from the weekly boss at Gate of the Lost Star in the Roya Frostlands. Not open yet? Continue the Main Quest."],
        ["Sementara itu, pakai Molten Rift ×5 dengan Inferno Rider.", "Until then, use Molten Rift ×5 with Inferno Rider."],
      ],
    }),
    b("Main stat, substat, dan target", "Main stats, substats and targets", "Patokan aman: ATK 2.000, Crit. Rate 70%, Crit. DMG 260%, dan Energy Regen 120%. Panduan 4.0 sedikit lebih tinggi: ATK 2.300 dan Energy Regen 130%.", "Safe targets: 2,000 ATK, 70% Crit. Rate, 260% Crit. DMG and 120% Energy Regen. The 4.0 guide aims a little higher: 2,300 ATK and 130% Energy Regen.", {
      butir: [
        ["COST 4: Crit. Rate atau Crit. DMG, mana yang masih kurang.", "COST 4: Crit. Rate or Crit. DMG, whichever is lower."],
        ["COST 3: Fusion DMG atau ATK%. Hitungan Kanen menunjukkan selisih semua kombinasinya cuma sekitar 1%, jadi pilih yang substat-nya lebih bagus.", "COST 3: Fusion DMG or ATK%. Kanen's figures put every combination within about 1%, so keep the piece with better substats."],
        ["COST 1: ATK% di keduanya.", "COST 1: ATK% on both."],
        ["Substat: Crit. Rate dan Crit. DMG, ATK%, lalu Resonance Liberation DMG Bonus.", "Substats: Crit. Rate and Crit. DMG, then ATK%, then Resonance Liberation DMG Bonus."],
        ["Jangan mengejar Crit. Rate di atas 80%. Set Echo-nya menambah 20% saat bertarung.", "Do not chase Crit. Rate above 80%. Her Echo set adds 20% in combat."],
      ],
    }),
    b("Urutan menaikkan skill", "Skill level order", "Menurut hitungan Kanen, Resonance Liberation menyumbang sekitar separuh DMG-nya, dan Forte Circuit hampir sepertiga.", "By Kanen's figures, Resonance Liberation makes up about half of her DMG and Forte Circuit nearly a third.", {
      langkah: [
        ["Resonance Liberation sampai 10.", "Resonance Liberation to 10."],
        ["Forte Circuit sampai 10.", "Forte Circuit to 10."],
        ["Resonance Skill sampai 8. Ini juga menaikkan Basic Attack Mech.", "Resonance Skill to 8. It also raises the Mech's Basic Attacks."],
        ["Normal Attack sampai 8. Ini cuma menaikkan Basic Attack tubuh manusia.", "Normal Attack to 8. It only raises the human body's Basic Attacks."],
        ["Intro Skill terakhir. Sumbangannya di bawah 1%.", "Intro Skill last. It adds less than 1%."],
      ],
    }),
    b("Resonance Chain mana yang layak", "Which Resonance Chain is worth it", "Tanpa Resonance Chain dia sudah lengkap. Kalau mau lebih, tujuan berikutnya langsung yang ketiga.", "She is complete without any. If you want more, the next stop is the third.", {
      butir: [
        ["Pertama dan kedua: sekitar 7% lalu 16% lebih kuat menurut hitungan Kanen. Teman tim yang tepat memberi lebih banyak.", "First and second: about 7%, then 16% stronger by Kanen's figures. The right teammate gives you more."],
        ["Ketiga: serangan penutupnya dua kali lebih kuat, dan bonus Crit. DMG-nya penuh dari satu orang saja. Kamu jadi lebih bebas memilih tim.", "Third: her finisher's multiplier doubles, and one trigger is enough for her full Crit. DMG bonus. You get more freedom in teams."],
        ["Keempat dan kelima: hampir tidak terasa sendirian.", "Fourth and fifth: barely noticeable on their own."],
        ["Keenam: lonjakan terbesar, untuk penggemar beratnya.", "Sixth: the biggest jump, for people who truly love her."],
      ],
    }),
    b("Aemeath dulu, temannya, atau senjatanya?", "Aemeath, her partner or her weapon first?", "Lengkapi tim dulu. Teman yang tepat menaikkan DMG jauh lebih banyak daripada senjata khas.", "Complete the team first. The right partner raises DMG far more than the signature weapon does.", {
      pajang: ["Aemeath", "Mornye", "Anna", "Everbright Polestar"],
      langkah: [
        ["Aemeath tanpa Resonance Chain.", "Aemeath with no Resonance Chain."],
        ["Teman yang belum ada. Mornye dan Anna sama-sama di banner sampai 14 Januari.", "The partner you are missing. Mornye and Anna are both on banner until 14 January."],
        ["Everbright Polestar, kalau Astrite masih ada.", "Everbright Polestar, if you still have Astrite."],
        ["Resonance Chain ketiga. Berhenti di pertama atau kedua kurang sepadan.", "The third Resonance Chain. Stopping at the first or second is poor value."],
      ],
    }),
    b("Bahan level dan skill", "Ascension and skill materials", "Untuk level 1 sampai 90 dan semua skill sampai 10.", "For level 1 to 90 and every skill to 10.", {
      ikon: "teks",
      butir: [
        ["Level: Our Choice ×46 dan Moss Amber ×60.", "Levels: Our Choice ×46 and Moss Amber ×60."],
        ["Skill: Gold in Memory ×26, dari bos mingguan.", "Skills: Gold in Memory ×26, from a weekly boss."],
        ["Exoswarm Core untuk level dan skill: LF ×29, MF ×40, HF ×52, FF ×61.", "Exoswarm Core for levels and skills: LF ×29, MF ×40, HF ×52, FF ×61."],
        ["Polarizer untuk skill: Broken Wing ×25, Monowing ×28, Polywing ×55, Layered Wing ×67.", "Polarizer for skills: Broken Wing ×25, Monowing ×28, Polywing ×55, Layered Wing ×67."],
        ["Shell Credit sekitar 3,05 juta untuk semuanya.", "About 3.05 million Shell Credits for everything."],
      ],
    }),
    b("Tempat mencari bahannya", "Where to farm the materials", "Semuanya di Roya Frostlands, wilayah Chapter III.", "All of it is in the Roya Frostlands, a Chapter III region.", {
      ikon: "teks",
      butir: [
        ["Our Choice: bos Nameless Explorer di SkyArk Space Station, Starblind Crashsite.", "Our Choice: the boss Nameless Explorer at SkyArk Space Station, Starblind Crashsite."],
        ["Gold in Memory: bos mingguan di Gate of the Lost Star. Sigillum juga dari sini.", "Gold in Memory: the weekly boss at Gate of the Lost Star, which also drops Sigillum."],
        ["Moss Amber: 45 bisa dipetik di sekitar Starblind Crashsite dan Mount Gjallar, dan 15 per minggu dari toko Branch of Resonmedical Science di Startorch Academy.", "Moss Amber: 45 can be picked around Starblind Crashsite and Mount Gjallar, and the Branch of Resonmedical Science in Startorch Academy sells 15 per week."],
        ["Exoswarm Core: musuh di sekitar Spacetrek Observatory. Polarizer: Forgery Challenge Fallen Sanctum.", "Exoswarm Core: enemies around Spacetrek Observatory. Polarizer: the Forgery Challenge Fallen Sanctum."],
      ],
    }),
    b("Aemeath untuk pemain baru", "Aemeath for new players", "Bisa jadi DPS pertamamu, tapi dia butuh teman yang tepat. Pemain di Discord resminya terbagi soal ini, dan banyak yang menyarankan menunggu.", "She can be your first DPS, but she needs the right partners. Players on the official Discord are split on this, and many suggest waiting.", {
      butir: [
        ["Coba dulu di trial Ascendant Aces. Rotasinya lebih panjang daripada kebanyakan DPS.", "Try her in the Ascendant Aces trial first. Her rotation is longer than most."],
        ["Mulai dengan Sanhua dan Verina, lalu ganti Sanhua dengan Anna atau Lynae begitu kamu punya.", "Start with Sanhua and Verina, then replace Sanhua with Anna or Lynae when you get one."],
        ["Kamu tidak perlu dua DPS utama di awal. Astrite berikutnya lebih baik untuk Mornye atau Anna.", "You do not need two main DPS early on. Your next Astrite is better spent on Mornye or Anna."],
      ],
    }),
    b("Kesalahan yang sering terjadi", "Common mistakes", "Periksa ini kalau DMG-nya terasa kecil.", "Check these if her DMG feels low.", {
      butir: [
        ["Anna atau Lynae berada di mode yang berbeda dengan Aemeath.", "Anna or Lynae is in a different mode from Aemeath."],
        ["Mencampur teman Tune Rupture dan Fusion Burst, misalnya Lynae dengan Denia.", "Mixing Tune Rupture and Fusion Burst partners, such as Lynae with Denia."],
        ["Di mode Tune Rupture, Tune Break dipakai oleh orang lain saat Aemeath belum siap. Simpan untuk gilirannya.", "In Tune Rupture mode, someone else uses the Tune Break before Aemeath is ready. Save it for her turn."],
        ["Mengisi Resonance Chain pertama sebelum punya healer yang cocok.", "Getting the first Resonance Chain before you have a healer who fits."],
      ],
    }),
  ],
};

export const aemeath = halaman("aemeath", "Aemeath", isi, {
  judul: n("Aemeath di Wuthering Waves", "Wuthering Waves Aemeath Guide"),
  topik: n("Build, Rotasi, Mode & Tim Terbaik", "Build, Rotation, Modes & Best Teams"),
  kartu: n("Rotasi dua tubuh, Tune Rupture atau Fusion Burst, dan timnya.", "Two-body rotation, Tune Rupture or Fusion Burst, and teams."),
  ringkas: n("Build Aemeath di Wuthering Waves 4.0: rotasi langkah demi langkah, Tune Rupture atau Fusion Burst, tim, dan senjata.", "Aemeath build for Wuthering Waves 4.0: step-by-step rotation, Tune Rupture or Fusion Burst, best teams and weapons."),
  utama: { posisi: 50, id: "Aemeath, Resonator Fusion 5★ yang rilis di versi 3.1", en: "Aemeath, the 5★ Fusion Resonator released in Version 3.1" },
  fakta: [
    [n("Peran", "Role"), n("DPS utama", "Main DPS")],
    [n("Attribute dan senjata", "Attribute and weapon"), n("Fusion, Sword", "Fusion, Sword")],
    [n("Senjata", "Weapon"), n("Everbright Polestar. Murah: Emerald of Genesis", "Everbright Polestar. Cheaper: Emerald of Genesis")],
    [n("Echo", "Echo"), n("Trailblazing Star ×5, Sigillum", "Trailblazing Star ×5, Sigillum")],
    [n("Target", "Targets"), n("ATK 2.000, Crit. 70/260, Energy Regen 120%", "2,000 ATK, 70/260 Crit., 120% Energy Regen")],
    [n("Tim terbaik", "Best teams"), n("Anna atau Lynae dan Mornye, atau Denia dan Chisa", "Anna or Lynae and Mornye, or Denia and Chisa")],
    [n("Banner", "Banner"), n("Sampai 14 Januari 2027", "Until 14 January 2027")],
  ],
});
