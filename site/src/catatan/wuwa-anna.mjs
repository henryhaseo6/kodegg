// Wuthering Waves: halaman topik Anna (/panduan/anna/). Skill: teks resmi di gambar pengumumannya (artikel 6027 dan 6037), angkanya dari panduan pemain di
// Discord resmi (22 sampai 30 Des 2026) karena wiki belum punya halaman skill Anna. Pendapat dan pertanyaan pemain: channel gameplay-help, 29 sampai 31 Des 2026.
import { b, halaman, n, senjata, v } from "./wuwa-topik-alat.mjs";

const isi = {
  judul: n("Anna di Wuthering Waves", "Anna in Wuthering Waves"),
  ket: n(
    "Anna adalah sub-DPS Fusion yang memperkuat karakter sesudahnya. Halaman ini berisi build, rotasi, tim, dan bahan levelnya, plus jawaban soal perlu ditarik atau tidak. Nama skill dari Kuro Games, sedangkan angka dan build dari panduan pemain di Discord resminya.",
    "Anna is a Fusion sub-DPS who powers up whoever comes in after her. This page covers her build, rotation, teams and materials, and whether you should pull her. Skill names come from Kuro Games; the numbers and builds come from player guides on the official Discord."
  ),
  baris: [
    b("Perlu tarik Anna?", "Should you pull Anna?", "Tarik kalau dia mengisi tempat yang kosong di timmu. Dia pendukung, jadi nilainya bergantung pada DPS utama yang kamu punya. Bannernya, Night Drowned in Crimson, berakhir 14 Januari 2027.", "Pull her if she fills a gap in your team. She is a supporter, so her value depends on the main DPS you own. Her banner, Night Drowned in Crimson, ends on 14 January 2027.", {
      butir: [
        ["Tarik kalau kamu punya Aemeath tapi belum punya Lynae. Ini alasan yang paling sering disebut pemain.", "Pull if you have Aemeath but no Lynae. This is the reason players give most often."],
        ["Tarik kalau kamu memainkan Suoming atau Camellya, karena keduanya memakai buff Basic Attack dari Anna.", "Pull if you play Suoming or Camellya, since both use Anna's Basic Attack buff."],
        ["Boleh lewati kalau Lynae sudah menemani Aemeath-mu. Selisihnya kecil.", "You can skip if Lynae already supports your Aemeath. The difference is small."],
        ["Lewati dulu kalau kamu belum punya DPS utama. Anna paling berguna saat ada karakter lain yang menerima buff-nya.", "Skip for now if you have no main DPS. Anna is at her best when someone else receives her buffs."],
        ["Jangan menarik hanya demi karakter yang belum rilis. Skill Amethyst dan yang lain belum diumumkan, jadi cocok atau tidaknya masih tebakan.", "Do not pull only for characters who are not out yet. The kits of Amethyst and others are unknown, so any fit is a guess."],
      ],
    }),
    b("Cara kerjanya: dua wujud dan dua bar", "How she works: two forms, two gauges", "Anna mulai sebagai Rosed Silverthorn, wujud bertopi. Isi bar pertama untuk berubah, isi bar kedua untuk serangan besarnya, lalu ganti karakter.", "Anna starts as Rosed Silverthorn, the form with the hat. Fill the first gauge to transform, fill the second for her big hit, then swap out.", {
      langkah: [
        ["Gluttony adalah bar pertama, paling banyak 100. Intro Skill memberi 70 dan Resonance Skill pertama memberi 30, jadi dua gerakan itu langsung memenuhinya.", "Gluttony is the first gauge, up to 100. Her Intro Skill gives 70 and the first Resonance Skill gives 30, so those two moves fill it at once."],
        ["Tekan Resonance Skill saat Gluttony penuh untuk memakai Pyre of Desire. Anna berubah ke wujud Eclipse Phantom dan memulihkan 2.000 HP.", "Press Resonance Skill at full Gluttony to use Pyre of Desire. Anna turns into Eclipse Phantom and heals 2,000 HP."],
        ["Di wujud ini, Voracity: Thorncage dan Basic Attack mengubah Gluttony menjadi Blood Frenzy, bar kedua.", "In this form, Voracity: Thorncage and her Basic Attacks turn Gluttony into Blood Frenzy, the second gauge."],
        ["Tekan Resonance Skill lagi saat Blood Frenzy penuh. Voracity: Eclipse menghabiskan seluruh bar dan memberi DMG terbesarnya.", "Press Resonance Skill again at full Blood Frenzy. Voracity: Eclipse spends the whole gauge for her biggest hit."],
      ],
      foto: [
        v("anna-pyre", "Pyre of Desire: Anna berubah ke wujud Eclipse Phantom", "Pyre of Desire: Anna turns into Eclipse Phantom"),
        v("anna-eclipse", "Voracity: Eclipse, dipakai saat Blood Frenzy penuh", "Voracity: Eclipse, used when Blood Frenzy is full"),
      ],
    }),
    b("Rotasi dasar Anna", "Anna's basic rotation", "Masuklah lewat Intro Skill, jadi isi penuh Concerto Energy karakter sebelumnya dulu. E adalah Resonance Skill, R Resonance Liberation, dan Q Echo Skill.", "Enter with her Intro Skill, so fill the previous character's Concerto Energy first. E is Resonance Skill, R is Resonance Liberation and Q is Echo Skill.", {
      langkah: [
        ["Intro Skill. Gluttony naik ke 70.", "Intro Skill. Gluttony goes to 70."],
        ["E sekali. Gluttony penuh.", "E once. Gluttony is full."],
        ["Q, lalu R.", "Q, then R."],
        ["E untuk Pyre of Desire. Anna berganti wujud.", "E for Pyre of Desire. Anna changes form."],
        ["E lagi untuk Voracity: Thorncage, yang menarik musuh dan menahannya.", "E again for Voracity: Thorncage, which pulls enemies in and holds them."],
        ["Lanjutkan Basic Attack sampai tiga serangan selesai. Sesudah Thorncage hitungannya mulai dari serangan kedua, bukan pertama.", "Keep using Basic Attack for three hits. After Thorncage the combo starts at its second hit instead of the first."],
        ["E untuk Voracity: Eclipse, lalu ganti ke DPS utama begitu tombol gantinya bisa ditekan.", "E for Voracity: Eclipse, then swap to your main DPS as soon as the game lets you."],
      ],
      foto: [
        v("anna-thorncage", "Voracity: Thorncage menarik musuh ke satu titik", "Voracity: Thorncage pulls enemies to one spot"),
        v("anna-crescent", "Crescent Moon Waltz, rangkaian Basic Attack di wujud Eclipse Phantom", "Crescent Moon Waltz, her Basic Attack chain as Eclipse Phantom"),
      ],
    }),
    b("Kiat supaya rotasinya mulus", "Tips for a smooth rotation", "Rotasi dasarnya sudah cukup untuk kebanyakan konten. Hal-hal kecil ini membuat buff-nya tidak terbuang.", "The basic rotation is enough for most content. These small things keep her buffs from going to waste.", {
      butir: [
        ["Selesaikan serangan keempat Crescent Moon Waltz sebelum mengganti karakter. Serangan itu yang menyiapkan buff Bloodbathed untuk temanmu, dan Outro Skill harus menyusul dalam 8 detik.", "Finish the fourth hit of Crescent Moon Waltz before you swap. That hit prepares the Bloodbathed buff for your teammate, and the Outro Skill must follow within 8 seconds."],
        ["R boleh dipakai sebelum atau sesudah Pyre of Desire. Satu pembuat panduan menulis: Pyre dulu membuat buff bertahan lebih lama, R dulu memberi DMG lebih besar.", "R works before or after Pyre of Desire. One guide author says Pyre first keeps the buffs up longer, while R first deals more DMG."],
        ["Kalau Anna akan masuk lagi tanpa Intro Skill, tahan R di akhir gilirannya. Itu mengeluarkannya dari Eclipse Phantom.", "If Anna will come back without her Intro Skill, hold R at the end of her turn. That takes her out of Eclipse Phantom."],
        ["Jangan menahan R di tengah rotasi. Kedua barnya langsung kosong.", "Do not hold R in the middle of a rotation. It empties both gauges."],
        ["Untuk pemain yang sudah terbiasa: ketuk Basic Attack tepat waktu sesudah serangan kedua untuk Overture, dan sesudah serangan ketiga untuk Finale. Selama Finale, Anna kebal sebentar.", "Once you are comfortable, tap Basic Attack with good timing after the second hit for Overture and after the third for Finale. Anna is briefly immune during Finale."],
      ],
    }),
    b("Tune Concord atau Tune Rupture?", "Tune Concord or Tune Rupture?", "Ikuti DPS utamamu. Modenya dipilih di halaman skill Anna sebelum bertarung, dan salah mode berarti sebagian buff tidak terpakai.", "Follow your main DPS. You choose the mode on Anna's skill page before a fight, and the wrong one wastes part of her buffs.", {
      butir: [
        ["Tune Rupture untuk Aemeath. Outro Skill memberi 15% All DMG Amplification, dan naik jadi 40% begitu Aemeath memberi Tune Rupture - Shifting ke musuh.", "Tune Rupture for Aemeath. The Outro Skill gives 15% All DMG Amplification, which rises to 40% once Aemeath inflicts Tune Rupture - Shifting."],
        ["Tune Concord untuk DPS yang mengandalkan Basic Attack, seperti Suoming dan Camellya. Outro Skill memberi 15% All DMG Amplification dan 25% Basic Attack DMG Amplification.", "Tune Concord for carries built on Basic Attacks, such as Suoming and Camellya. The Outro Skill gives 15% All DMG Amplification and 25% Basic Attack DMG Amplification."],
        ["Efek Outro Skill berjalan 16 detik di kedua mode, dan hilang kalau DPS-mu keluar arena.", "The Outro Skill effect lasts 16 seconds in both modes and ends if your DPS leaves the field."],
        ["Jangan memasang Anna Tune Concord dengan Aemeath Tune Rupture. Mode keduanya harus sama.", "Do not pair a Tune Concord Anna with a Tune Rupture Aemeath. Their modes need to match."],
      ],
    }),
    b("Buff yang diterima timmu", "The buffs your team gets", "Selain Outro Skill, ada dua hal yang membuat Anna kuat sebagai pendukung. Keduanya sudah aktif tanpa Resonance Chain.", "Besides the Outro Skill, two things make Anna a strong supporter. Both work without any Resonance Chain.", {
      butir: [
        ["Bloodthirst: R memberi 40 stack, dan teman yang merespons Off-Tune menambah stack lagi. Serangan keempat Crescent Moon Waltz menukar sampai 40 stack menjadi Bloodbathed.", "Bloodthirst: R gives 40 stacks, and teammates who respond to Off-Tune effects add more. The fourth hit of Crescent Moon Waltz turns up to 40 stacks into Bloodbathed."],
        ["Bloodbathed: karakter berikutnya mendapat DMG Bonus 1% per stack, sampai 40%, selama 16 detik.", "Bloodbathed: the next character gains 1% DMG Bonus per stack, up to 40%, for 16 seconds."],
        ["Penerima Bloodbathed juga mendapat Tune Break Boost selama 30 detik saat pertama kali memberi Shifting. Besarnya mengikuti Off-Tune Buildup Rate-nya di atas 100%.", "The Bloodbathed character also gains Tune Break Boost for 30 seconds the first time they inflict Shifting. It scales with their Off-Tune Buildup Rate above 100%."],
      ],
    }),
    b("Kemampuan bertahan hidupnya", "How she stays alive", "Anna menyembuhkan dirinya sendiri, tapi tidak menyembuhkan tim. Kamu tetap butuh healer.", "Anna heals herself but not the team. You still need a healer.", {
      butir: [
        ["Pyre of Desire memulihkan 2.000 HP dan R memulihkan 3.000 HP. Angkanya tetap, jadi HP atau ATK tidak mengubahnya.", "Pyre of Desire restores 2,000 HP and R restores 3,000 HP. Both are fixed amounts, so HP and ATK do not change them."],
        ["Di wujud Eclipse Phantom dengan Blood Frenzy minimal 20, dia selamat dari satu serangan mematikan. Cooldown-nya 20 menit, jadi anggap ini sekali per pertarungan.", "As Eclipse Phantom with at least 20 Blood Frenzy, she survives one fatal hit. The cooldown is 20 minutes, so treat it as once per fight."],
        ["Pyre of Desire dan Voracity: Eclipse membuatnya kebal sebentar. Simpan sesaat kalau bos sedang bersiap menyerang.", "Pyre of Desire and Voracity: Eclipse make her briefly immune. Hold one for a moment when a boss is winding up."],
      ],
    }),
    b("Senjata terbaik dan pengganti murahnya", "Best weapon and cheaper options", "Cosmic Ripples sudah cukup, dan itu jawaban yang paling sering diberikan pemain. Hitungan pembuat panduan berbeda-beda: selisihnya dengan Nightmare's Desire antara 8% dan 14%.", "Cosmic Ripples is good enough, and that is the answer players give most. Guide authors calculate the gap to Nightmare's Desire differently, from 8% to 14%.", {
      ikon: "awal", foto: [senjata("Nightmare's Desire", "Nightmare's Desire, senjata khas Anna. Gambar dari pengumuman banner resminya.", "Nightmare's Desire, Anna's signature weapon. Artwork from its official banner notice.")],
      butir: [
        ["Nightmare's Desire (5★): memberi Crit. Rate 24,3%, dan seluruh tim memberi DMG 24% lebih besar selama 30 detik sesudah Anna memberi Shifting (rank pertama).", "Nightmare's Desire (5★): gives 24.3% Crit. Rate, and the whole team deals 24% more DMG for 30 seconds after Anna inflicts Shifting (at the first rank)."],
        ["Whispers of Sirens (5★): sekitar 11% di bawahnya menurut Alex & Noela Gaming.", "Whispers of Sirens (5★): about 11% behind by Alex & Noela Gaming's figures."],
        ["Cosmic Ripples (5★ standar): sekitar 12% di bawahnya di hitungan yang sama. ATK-nya besar, jadi pilih Echo COST 4 dengan Crit. Rate.", "Cosmic Ripples (standard 5★): about 12% behind in the same figures. It brings a lot of ATK, so use a COST 4 Echo with Crit. Rate."],
        ["Rime-Draped Sprouts (5★): pilihan kedua di panduan WW Echoes, karena menambah Crit. DMG dan Basic Attack DMG.", "Rime-Draped Sprouts (5★): the second pick in the WW Echoes guide, for its Crit. DMG and Basic Attack DMG."],
        ["Radiant Dawn (4★): Crit. DMG 40,5%, dan E menambah ATK serta Basic Attack DMG selama 10 detik.", "Radiant Dawn (4★): 40.5% Crit. DMG, and E adds ATK and Basic Attack DMG for 10 seconds."],
        ["Augment (4★): Crit. Rate 20,2%, dan R menambah ATK selama 15 detik.", "Augment (4★): 20.2% Crit. Rate, and R adds ATK for 15 seconds."],
      ],
    }),
    b("Echo untuk mode Tune Concord", "Echoes for Tune Concord", "Pakai Thorns of Ambition ×5 dengan Echo utama Polemos, susunan 4-3-3-1-1. Empat panduan sepakat soal ini.", "Use Thorns of Ambition ×5 with Polemos as the main Echo, in a 4-3-3-1-1 layout. Four guides agree on it.", {
      butir: [
        ["Kenapa cocok: set ini butuh dua syarat, yaitu menyembuhkan diri sendiri dan memberi Tune Concord - Shifting. Anna memenuhi keduanya sendirian.", "Why it fits: the set needs two things, healing yourself and inflicting Tune Concord - Shifting. Anna does both on her own."],
        ["Hasilnya, ATK karakter berikutnya naik 40% selama 15 detik.", "The result is 40% more ATK for the next character for 15 seconds."],
        ["Kedua syaratnya hanya bertahan 10 detik. Jangan menunda Outro Skill sesudah Voracity: Eclipse.", "Both conditions only last 10 seconds. Do not delay the Outro Skill after Voracity: Eclipse."],
        ["Set ini tidak bekerja di mode Tune Rupture, karena syarat keduanya tidak pernah terpenuhi.", "This set does nothing in Tune Rupture mode, because the second condition is never met."],
      ],
    }),
    b("Echo untuk mode Tune Rupture", "Echoes for Tune Rupture", "Panduan pemain terbelah antara dua set, dan belum ada yang menunjukkan hitungan perbandingannya. Di chat Discord resminya, 6 pemain memilih Pact of Neonlight Leap. Kalau Echo Reel of Spliced Memories-mu sudah bagus, itu tetap bisa dipakai.", "Player guides are split between two sets, and nobody has shown numbers comparing them. In the official Discord chat, 6 players pick Pact of Neonlight Leap. If you already have good Reel of Spliced Memories Echoes, those still work.", {
      ikon: "awal",
      butir: [
        ["Pact of Neonlight Leap ×5 dengan Hyvatia, susunan 4-3-3-1-1. Outro Skill menaikkan ATK karakter berikutnya 15%, ditambah sampai 15% lagi mengikuti Tune Break Boost, selama 15 detik. Set Lynae bisa dipindah ke Anna.", "Pact of Neonlight Leap ×5 with Hyvatia, 4-3-3-1-1. The Outro Skill raises the next character's ATK by 15%, plus up to 15% more based on Tune Break Boost, for 15 seconds. You can move Lynae's set over to Anna."],
        ["Reel of Spliced Memories ×5 dengan Voidwing Moth sebagai Echo utama. Echo ini COST 3, jadi susunannya 3-4-3-1-1 dan Echo COST 4 dipasang di slot lain. Memberi Shifting menambah Tune Break Boost seluruh tim 20 poin selama 30 detik.", "Reel of Spliced Memories ×5 with Voidwing Moth as the main Echo. It is a COST 3 Echo, so the layout is 3-4-3-1-1 and your COST 4 Echo goes in another slot. Inflicting Shifting gives the whole team 20 points of Tune Break Boost for 30 seconds."],
        ["Efek Reel of Spliced Memories yang sama tidak bertumpuk. Kalau temanmu sudah memakainya, pilih Pact of Neonlight Leap.", "The Reel of Spliced Memories effect does not stack with itself. If a teammate already wears it, take Pact of Neonlight Leap."],
        ["Belum punya keduanya? Pakai Moonlit Clouds ×5 dengan Impermanence Heron untuk sementara.", "Have neither? Use Moonlit Clouds ×5 with Impermanence Heron for now."],
      ],
    }),
    b("Main stat, substat, dan target", "Main stats, substats and targets", "Dahulukan Crit. Rate dan Crit. DMG. Targetnya di bawah ini gabungan dari beberapa panduan, jadi anggap sebagai tujuan akhir, bukan syarat untuk mulai memakainya.", "Put Crit. Rate and Crit. DMG first. The targets below combine several guides, so treat them as a long-term goal rather than a requirement to start using her.", {
      butir: [
        ["COST 4: Crit. Rate atau Crit. DMG, mana yang masih kurang. Patokan pemain: Crit. DMG kalau senjatanya memberi Crit. Rate (misalnya Nightmare's Desire), Crit. Rate kalau senjatanya memberi ATK (misalnya Cosmic Ripples).", "COST 4: Crit. Rate or Crit. DMG, whichever you lack. Players go by this: Crit. DMG if your weapon gives Crit. Rate (such as Nightmare's Desire), Crit. Rate if it gives ATK (such as Cosmic Ripples)."],
        ["COST 3: Fusion DMG Bonus di keduanya. ATK% hampir sama bagusnya, selisihnya cuma sekitar 0,5% menurut satu panduan.", "COST 3: Fusion DMG Bonus on both. ATK% is almost as good, only about 0.5% behind in one guide."],
        ["COST 1: ATK% di keduanya.", "COST 1: ATK% on both."],
        ["Substat: Crit. Rate dan Crit. DMG, lalu ATK%, Basic Attack DMG Bonus, Energy Regen, dan ATK.", "Substats: Crit. Rate and Crit. DMG, then ATK%, Basic Attack DMG Bonus, Energy Regen and flat ATK."],
        ["Target: Crit. Rate 70%, Crit. DMG 260%, ATK 2.200 sampai 2.300 dengan senjata khasnya. Satu panduan yang lebih longgar cukup dengan ATK 1.700.", "Targets: 70% Crit. Rate, 260% Crit. DMG, and 2,200 to 2,300 ATK with her signature weapon. One more relaxed guide settles for 1,700 ATK."],
        ["Energy Regen sekitar 120%. Panduannya menyebut 110% sampai 130%. Naikkan kalau R belum siap saat gilirannya datang lagi.", "Energy Regen around 120%. Guides range from 110% to 130%. Add more if R is not ready when her next turn comes."],
      ],
    }),
    b("Urutan menaikkan skill", "Skill level order", "Forte Circuit dulu, karena sekitar 64% DMG Anna datang dari sana.", "Forte Circuit first, since about 64% of Anna's DMG comes from it.", {
      langkah: [
        ["Buka kedua Inherent Skill dulu, lalu Forte Circuit sampai 10.", "Unlock both Inherent Skills first, then Forte Circuit to 10."],
        ["Resonance Liberation sampai 10. Sumbangannya sekitar 17%.", "Resonance Liberation to 10. It adds about 17%."],
        ["Normal Attack dan Resonance Skill sampai 8.", "Normal Attack and Resonance Skill to 8."],
        ["Intro Skill sampai 6, paling akhir.", "Intro Skill to 6, last of all."],
      ],
    }),
    b("Tim terbaik dengan Aemeath", "Best team with Aemeath", "Aemeath, Anna, dan Mornye, dengan Aemeath dan Anna di mode Tune Rupture. Masing-masing punya banner sendiri, dan ketiganya berjalan sampai 14 Januari.", "Aemeath, Anna and Mornye, with Aemeath and Anna in Tune Rupture mode. Each has her own banner, and all three run until 14 January.", {
      pajang: ["Aemeath", "Anna", "Mornye"],
      langkah: [
        ["Mulai dengan Aemeath: satu rangkaian Basic Attack penuh, lalu ganti ke Mornye.", "Start with Aemeath: one full Basic Attack chain, then swap to Mornye."],
        ["Mornye menyiapkan area dan buff timnya sampai Concerto Energy penuh. Rotasi lengkapnya ada di halaman Mornye.", "Mornye sets up her field and team buffs until her Concerto Energy is full. Her full rotation is on the Mornye page."],
        ["Anna masuk dan memainkan rotasi dasarnya.", "Anna comes in and plays her basic rotation."],
        ["Aemeath menerima semua buff. Pakai Tune Break kalau Off-Tune musuh sudah penuh, lalu keluarkan serangan besarnya.", "Aemeath receives every buff. Use Tune Break if the enemy's Off-Tune gauge is full, then unleash her big attacks."],
      ],
      butir: [
        ["Belum punya Mornye? Lupa, Verina, dan Shorekeeper bisa menggantikannya. Lupa menambah serangan, dua lainnya menyembuhkan.", "No Mornye? Lupa, Verina and Shorekeeper can take the slot. Lupa adds offense, the other two heal."],
        ["Dengan Lupa tidak ada healer di tim ini. Pakai kalau kamu sudah hafal cara menghindar, atau ambil salah satu dari dua yang menyembuhkan.", "With Lupa this team has no healer. Use it once you can dodge reliably, or take one of the two healers instead."],
      ],
    }),
    b("Tim dengan Suoming atau Camellya", "Teams with Suoming or Camellya", "Pasang Anna di mode Tune Concord. Healer-nya bebas: Mornye, Shorekeeper, atau Suisui.", "Set Anna to Tune Concord. The healer is up to you: Mornye, Shorekeeper or Suisui.", {
      pajang: ["Suoming", "Camellya", "Anna", "Mornye", "Shorekeeper", "Suisui"],
      butir: [
        ["Urutannya sama: healer dulu, lalu Anna, lalu DPS utama.", "The order stays the same: healer first, then Anna, then the main DPS."],
        ["Selesaikan giliran Suoming dalam 14 detik. Sesudah itu buff Anna mulai habis.", "Finish Suoming's turn within 14 seconds. After that Anna's buffs start to run out."],
        ["Camellya: sesudah Intro Skill, terus pakai Basic Attack, lalu Enhanced Resonance Skill, lalu Basic Attack lagi.", "Camellya: after her Intro Skill keep using Basic Attack, then the Enhanced Resonance Skill, then Basic Attack again."],
        ["Per versi 4.0 belum ada DPS utama yang dirancang khusus untuk Tune Concord. Suoming dan Camellya cocok karena buff Basic Attack-nya.", "As of Version 4.0 no main DPS is designed specifically for Tune Concord. Suoming and Camellya fit because of the Basic Attack buff."],
      ],
    }),
    b("Tim murah untuk akun baru", "Cheap teams for new accounts", "Anna tetap berguna dengan anggota 4★ dan Resonator standar. DMG-nya memang lebih kecil, tapi cukup untuk menamatkan cerita dan mengumpulkan bahan.", "Anna still works with 4★ units and standard Resonators. The DMG is lower, but fine for the story and for farming.", {
      ikon: "awal",
      butir: [
        ["Anna, Sanhua, dan Verina: Anna jadi penyerang utamanya. Tim ini ada di panduan Haruyuki Noheka.", "Anna, Sanhua and Verina: Anna is the main attacker here. The team comes from Haruyuki Noheka's guide."],
        ["Verina, Anna, dan Aemeath: Verina cukup untuk menggantikan Mornye. Beberapa pemain menyebutnya aman.", "Verina, Anna and Aemeath: Verina is enough in place of Mornye. Several players call this fine."],
        ["Verina, Anna, dan Rover: Havoc di mode Tune Concord: pembuatnya sendiri menulis DMG-nya belum diuji. Kelebihannya mengumpulkan banyak musuh sekaligus.", "Verina, Anna and Rover: Havoc in Tune Concord mode: its author notes that the DMG is untested. Its strength is grouping many enemies at once."],
      ],
    }),
    b("Karakter yang kurang cocok", "Characters who do not fit well", "Mereka tetap bisa satu tim, tapi sebagian besar buff Anna tidak terpakai.", "You can still put them on one team, but most of Anna's buffs go unused.", {
      ikon: [["Qingxiao", "Denia", "Luuk Herssen"], ["Aemeath"], ["Hiyuki"], ["Galbrena"]],
      butir: [
        ["Qingxiao, Denia, dan Luuk Herssen memakai Tune Strain, sedangkan Anna hanya punya Tune Concord dan Tune Rupture.", "Qingxiao, Denia and Luuk Herssen use Tune Strain, while Anna only has Tune Concord and Tune Rupture."],
        ["Aemeath di mode Fusion Burst. Ubah dulu ke Tune Rupture.", "Aemeath in Fusion Burst mode. Switch her to Tune Rupture first."],
        ["Hiyuki bisa, tapi Lucilla lebih baik untuknya karena Hiyuki tidak memakai buff Basic Attack dari Anna.", "Hiyuki works, but Lucilla is better for her because Hiyuki does not use Anna's Basic Attack buff."],
        ["Galbrena masih diperdebatkan. Dua panduan memasukkannya, sementara seorang pemain mengingatkan bahwa DMG-nya termasuk Echo Skill DMG.", "Galbrena is debated. Two guides list her, while one player points out that her DMG counts as Echo Skill DMG."],
      ],
    }),
    b("Perbandingan DMG tim", "Team DMG comparison", "Hitungan Alex & Noela Gaming per rotasi 25 sampai 30 detik, tanpa Resonance Chain dan dengan senjata khas masing-masing. Ini kalkulasi seorang pembuat panduan, jadi pakai untuk membandingkan, bukan sebagai angka pasti.", "Alex & Noela Gaming's figures per 25 to 30 second rotation, with no Resonance Chain and signature weapons. This is one author's calculation, so use it to compare teams rather than as exact numbers.", {
      ikon: "awal",
      butir: [
        ["Suoming, Anna, Mornye: 2,34 juta.", "Suoming, Anna, Mornye: 2.34 million."],
        ["Aemeath, Anna, Lupa: 2,32 juta.", "Aemeath, Anna, Lupa: 2.32 million."],
        ["Aemeath, Anna, Mornye: 2,17 juta.", "Aemeath, Anna, Mornye: 2.17 million."],
        ["Galbrena, Anna, Lupa: 2,01 juta.", "Galbrena, Anna, Lupa: 2.01 million."],
      ],
    }),
    b("Resonance Chain mana yang layak", "Which Resonance Chain is worth it", "Berhenti tanpa Resonance Chain sudah cukup. Astrite-mu lebih berguna untuk DPS utama atau healer yang belum kamu punya.", "Stopping at none is fine. Your Astrite does more on a main DPS or a healer you still lack.", {
      butir: [
        ["Pertama: menambah DMG Crescent Moon Waltz dan membuatnya sulit terputus. DMG Anna hanya naik sekitar 2%.", "First: more Crescent Moon Waltz DMG and harder to interrupt. Anna's own DMG only rises by about 2%."],
        ["Kedua: memperkuat Bloodbathed. Ini yang dipilih WW Echoes kalau kamu memakainya sebagai pendukung.", "Second: a stronger Bloodbathed. WW Echoes picks this one if you play her as a supporter."],
        ["Ketiga: DMG Voracity: Eclipse naik 80%. Dua panduan lain menyebutnya titik berhenti terbaik.", "Third: Voracity: Eclipse deals 80% more DMG. Two other guides call it the best stopping point."],
        ["Keenam: karakter yang menerima Bloodbathed mendapat 25% All DMG Amplification. Hanya untuk penggemar beratnya.", "Sixth: the Bloodbathed character gains 25% All DMG Amplification. For dedicated fans only."],
      ],
    }),
    b("Bahan level dan skill", "Ascension and skill materials", "Jumlah ini untuk level 1 sampai 90 dan semua skill sampai 10.", "These totals cover level 1 to 90 and every skill to 10.", {
      ikon: "teks",
      butir: [
        ["Level: Cagebreaker's Slough ×46 dan Blood and Marrow ×60.", "Levels: Cagebreaker's Slough ×46 and Blood and Marrow ×60."],
        ["Skill: To Tomorrow ×26, dari bos mingguan.", "Skills: To Tomorrow ×26, from the weekly boss."],
        ["Warborn Core untuk level dan skill: LF ×29, MF ×40, HF ×52, FF ×61.", "Warborn Core for levels and skills: LF ×29, MF ×40, HF ×52, FF ×61."],
        ["Etched Stone untuk skill: Rain ×25, Drizzle ×28, Shower ×55, Storm ×67.", "Etched Stone for skills: Rain ×25, Drizzle ×28, Shower ×55, Storm ×67."],
        ["Shell Credit sekitar 3,05 juta untuk semuanya.", "About 3.05 million Shell Credits for everything."],
      ],
    }),
    b("Tempat mencari bahannya", "Where to farm the materials", "Hampir semuanya ada di Sierra Buffalo, dan Old Eden terbuka lewat Chapter V. Chapter V butuh Chapter IV Act V selesai. Belum sampai sana? Pakai jalur cepat Pioneer Experience begitu syaratnya terpenuhi.", "Almost everything is in Sierra Buffalo, and Old Eden opens through Chapter V. Chapter V needs Chapter IV Act V finished. Not there yet? Use the Pioneer Experience fast track once you meet its requirements.", {
      ikon: "teks",
      butir: [
        ["Cagebreaker's Slough: bos Ceto di Archspring Depths.", "Cagebreaker's Slough: the boss Ceto in Archspring Depths."],
        ["Blood and Marrow: gua Old Eden dan Archspring Waterpath. Bar di Buffalo Rock juga menjual 15 per minggu seharga 45.000 Shell Credit sesudah Prologue Chapter V.", "Blood and Marrow: the caves of Old Eden and the Archspring Waterpath. The bar in Buffalo Rock also sells 15 per week for 45,000 Shell Credits after the Chapter V Prologue."],
        ["Warborn Core: Tacet Discord di sekitar Battlefield Ruins, Tridacna Pass, dan Bronze Spine. Toko Fixin' Time di Buffalo Rock menjual sedikit.", "Warborn Core: Tacet Discords around Battlefield Ruins, Tridacna Pass and Bronze Spine. The Fixin' Time shop in Buffalo Rock sells a few."],
        ["Etched Stone: Forgery Challenge Midnight Tempest di Saltcoral Springs, memakai Waveplate.", "Etched Stone: the Midnight Tempest Forgery Challenge in Saltcoral Springs, which costs Waveplates."],
        ["To Tomorrow: bos mingguan di Battlefield Ruins. Kumpulkan dari sekarang, karena jatahnya terbatas tiap minggu.", "To Tomorrow: the weekly boss in Battlefield Ruins. Start early, because weekly rewards are limited."],
      ],
    }),
    b("Kesalahan yang sering terjadi", "Common mistakes", "Kalau DMG timmu terasa kecil, periksa daftar ini dulu sebelum mengganti senjata.", "If your team's DMG feels low, go through this list before you change weapons.", {
      butir: [
        ["Mode Anna berbeda dengan mode DPS utamanya.", "Anna's mode differs from the main DPS's mode."],
        ["Thorns of Ambition dipakai di mode Tune Rupture.", "Thorns of Ambition is used in Tune Rupture mode."],
        ["Anna diganti sebelum serangan keempat Crescent Moon Waltz mengenai musuh.", "Anna swaps out before the fourth hit of Crescent Moon Waltz lands."],
        ["E ditekan sebelum Blood Frenzy penuh, jadi yang keluar bukan Voracity: Eclipse.", "E is pressed before Blood Frenzy is full, so Voracity: Eclipse does not come out."],
        ["DPS utama berganti di tengah buff. Outro Skill dan Bloodbathed langsung hilang begitu dia keluar arena.", "The main DPS swaps out mid-buff. The Outro Skill effect and Bloodbathed end the moment they leave the field."],
      ],
    }),
    b("Anna atau Lynae untuk Aemeath?", "Anna or Lynae for Aemeath?", "Keduanya dekat. Pembuat kartu rotasi menulis Anna sedikit lebih baik saat ini, sementara kebanyakan pemain bilang tidak perlu mengganti Lynae yang sudah jadi. Lynae lebih cepat mengisi Off-Tune, jadi Anna lebih jarang mendapat dua Tune Rupture dalam satu rotasi. Punya keduanya? Pakai Anna dengan Aemeath dulu, lalu kembalikan Lynae ke Aemeath kalau Anna kamu butuhkan di tim Tune Concord.", "They are close. The author of the rotation cards rates Anna slightly higher right now, while most players say a finished Lynae does not need replacing. Lynae builds Off-Tune faster, so Anna gets two Tune Ruptures in one rotation less often. Own both? Use Anna with Aemeath for now, and give Lynae back to Aemeath once you need Anna in a Tune Concord team.", { pajang: ["Anna", "Lynae"] }),
    b("Anna atau Lucielle dulu?", "Anna or Lucielle first?", "Kalau cuma bisa satu, pemain di Discord resminya lebih sering menyarankan Anna. Lucielle baru rilis 14 Januari, jadi belum ada yang bisa mencobanya. Tim Anna sekarang sudah lengkap dengan Mornye, Shorekeeper, atau Verina. Lucielle paling menarik untuk rencana tim Tune Concord, dan peran resminya juga mencakup Tune Rupture.", "If you can only get one, players on the official Discord suggest Anna more often. Lucielle arrives on 14 January, so nobody can test her yet. Anna's teams already work with Mornye, Shorekeeper or Verina. Lucielle is most interesting for a Tune Concord plan, and her official roles also include Tune Rupture.", { pajang: ["Anna", "Lucielle"] }),
    b("Bisa jadi DPS utama?", "Can she be the main DPS?", "Bisa untuk cerita, tapi tidak dirancang untuk itu. Beberapa pemain baru menganggapnya mungkin dengan tiga atau enam Resonance Chain. Kalau kamu baru mulai dan hanya punya Anna, mainkan saja bersama Sanhua dan Verina sampai DPS utamamu datang.", "Fine for the story, but she is not designed for it. Some players only consider it with three or six Resonance Chain nodes. If you are new and Anna is all you have, play her with Sanhua and Verina until a main DPS arrives."),
  ],
};

export const anna = halaman("anna", "Anna", isi, {
  judul: n("Anna di Wuthering Waves", "Wuthering Waves Anna Guide"),
  topik: n("Build, Tim, Rotasi, Perlu Ditarik?", "Build, Teams, Rotation, Pull or Skip"),
  kartu: n("Build, rotasi, tim, dan bahan sub-DPS Fusion baru di 4.0.", "Build, rotation, teams and materials for the new 4.0 sub-DPS."),
  ringkas: n("Build Anna di Wuthering Waves 4.0: senjata, Echo, mode Tune, rotasi, tim murah, bahan, dan perlu ditarik atau tidak.", "Anna build for Wuthering Waves 4.0: weapons, Echoes, Tune modes, rotation, budget teams, materials, and whether to pull."),
  utama: { posisi: 50, id: "Anna, Resonator Fusion 5★ yang rilis di versi 4.0", en: "Anna, the 5★ Fusion Resonator released in Version 4.0" },
  fakta: [
    [n("Peran", "Role"), n("Sub-DPS, memperkuat karakter berikutnya", "Sub-DPS who buffs the next character")],
    [n("Attribute dan senjata", "Attribute and weapon"), n("Fusion, Rectifier", "Fusion, Rectifier")],
    [n("Senjata", "Weapon"), n("Nightmare's Desire. Murah: Cosmic Ripples, Radiant Dawn", "Nightmare's Desire. Cheaper: Cosmic Ripples, Radiant Dawn")],
    [n("Echo", "Echo"), n("Tune Concord: Thorns of Ambition ×5, Polemos. Tune Rupture: Pact of Neonlight Leap atau Reel of Spliced Memories ×5", "Tune Concord: Thorns of Ambition ×5, Polemos. Tune Rupture: Pact of Neonlight Leap or Reel of Spliced Memories ×5")],
    [n("Tim terbaik", "Best team"), n("Aemeath, Anna, Mornye", "Aemeath, Anna, Mornye")],
    [n("Banner", "Banner"), n("Sampai 14 Januari 2027", "Until 14 January 2027")],
  ],
});
