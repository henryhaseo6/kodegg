// Wuthering Waves: halaman topik Denia (/panduan/denia/). Skill dari situs resmi (4613, 4665) dan wiki komunitas (wutheringwaves.fandom.com, Denia/Combat); rerun dari pratinjau versi 4.0.
// Build, rotasi, dan tim dari panduan pemain di Discord resmi, Mei sampai Sept 2026 (belum ada panduan Denia versi 4.0). Persentase tim dihitung dari tabel DPS Kanen, versi 3.3.
import { b, halaman, n, senjata, v } from "./wuwa-topik-alat.mjs";

const isi = {
  judul: n("Denia di Wuthering Waves", "Denia in Wuthering Waves"),
  ket: n(
    "Denia adalah sub-DPS Fusion yang masuk sebentar, mengumpulkan musuh, lalu memperkuat DPS utamamu dari luar lapangan. Halaman ini menjelaskan dua wujudnya, mode mana untuk tim mana, rotasinya, dan apakah dia layak ditarik saat kembali 14 Januari 2027.",
    "Denia is a Fusion sub-DPS who comes in briefly, gathers enemies, then keeps helping your main DPS from off the field. This page explains her two forms, which mode suits which team, her rotation, and whether she is worth pulling when she returns on 14 January 2027."
  ),
  baris: [
    b("Perlu tarik Denia?", "Should you pull Denia?", "Tarik kalau kamu punya DPS utama yang memang membutuhkannya. Dia kembali 14 Januari 2027 bersama Lucielle dan Qingxiao, dan ini rerun keduanya sejak rilis di versi 3.3.", "Pull if you own a main DPS who needs her. She returns on 14 January 2027 alongside Lucielle and Qingxiao, in her second rerun since version 3.3.", {
      butir: [
        ["Tarik kalau kamu punya Qingxiao atau Luuk Herssen, ditambah Mornye. Keduanya memakai Tune Strain, dan bersama Mornye, Denia teman terbaiknya.", "Pull if you own Qingxiao or Luuk Herssen, plus Mornye. Both use Tune Strain, and with Mornye on the team Denia is their best partner."],
        ["Tarik kalau kamu mau memainkan Aemeath di mode Fusion Burst dan sudah punya Chisa, Lupa, atau Suisui.", "Pull if you want to play Aemeath in Fusion Burst mode and already have Chisa, Lupa or Suisui."],
        ["Lewati kalau kamu tidak punya satu pun dari mereka. Denia bukan DPS utama.", "Skip if you own none of them. Denia is not a main DPS."],
        ["Lewati kalau Aemeath-mu sudah bermain Tune Rupture dengan Anna atau Lynae. Denia tidak punya mode itu.", "Skip if your Aemeath already plays Tune Rupture with Anna or Lynae. Denia does not have that mode."],
      ],
    }),
    b("Cara kerjanya: terang, gelap, lalu pergi", "How she works: light, dark, then leave", "Denia punya dua wujud. Stagecraft Form yang terang untuk persiapan, dan Breakdown Form yang gelap untuk menyerang.", "Denia has two forms. The light Stagecraft Form sets up, and the dark Breakdown Form attacks.", {
      langkah: [
        ["Di wujud terang, serang untuk mengisi Void Particle sampai 100. Intro Skill dan Resonance Skill masing-masing memberi 25.", "In the light form, attack to fill Void Particle up to 100. Her Intro Skill and Resonance Skill give 25 each."],
        ["Tekan Resonance Liberation. Dia berubah gelap, dan ATK-nya naik 30% selama 12 detik.", "Press Resonance Liberation. She turns dark, and her ATK rises by 30% for 12 seconds."],
        ["Serang lagi sampai Conformal Charge penuh. Void Particle tadi membuat pengisiannya dua kali lebih cepat.", "Attack again until Conformal Charge is full. The Void Particle you saved makes it fill twice as fast."],
        ["Tekan Resonance Liberation sekali lagi. Serangan besar keluar, dia kembali terang, dan Erosion Field tertinggal di musuh.", "Press Resonance Liberation once more. A big hit lands, she turns light again, and an Erosion Field stays on the enemy."],
      ],
      foto: [
        v("denia-final-stagecraft", "Final Act pertama: Denia berubah dari wujud terang ke gelap", "The first Final Act: Denia changes from her light form to the dark one"),
        v("denia-final-breakdown", "Final Act kedua: serangan besar yang mengembalikannya ke wujud terang", "The second Final Act: the big hit that returns her to the light form"),
      ],
    }),
    b("Erosion Field: bekerja saat Denia sudah pergi", "Erosion Field: works after Denia leaves", "Inilah alasan Denia tidak perlu lama di lapangan. Areanya terus menyerang selama 30 detik, siapa pun yang sedang kamu mainkan.", "This is why Denia does not need to stay on the field. The area keeps attacking for 30 seconds, whoever you are playing.", {
      butir: [
        ["Tiap 4 detik dia menarik musuh di sekitarnya dan memberi DMG.", "Every 4 seconds it pulls in nearby enemies and deals DMG."],
        ["Serangan itu juga memberi Fusion Burst atau Tune Strain - Shifting, jadi efek timmu tidak putus.", "Those hits also inflict Fusion Burst or Tune Strain - Shifting, so your team's effect does not drop."],
        ["Cuma satu Erosion Field yang bisa aktif.", "Only one Erosion Field can be active."],
      ],
      foto: [v("denia-erosion", "Flawless: Erosion Field tertinggal di dekat musuh sesudah Denia kembali terang", "Flawless: the Erosion Field stays near the enemy once Denia is light again")],
    }),
    b("Wujud dan mode itu dua hal berbeda", "Forms and modes are two different things", "Wujud terang dan gelap berganti saat bertarung. Resonance Mode kamu pilih sebelum bertarung, dan ini yang paling sering salah.", "Her light and dark forms change during combat. Her Resonance Mode is something you choose before combat, and this is where players go wrong most.", {
      butir: [
        ["Mode Tune Strain: untuk Qingxiao atau Luuk Herssen.", "Tune Strain mode: for Qingxiao or Luuk Herssen."],
        ["Mode Fusion Burst: untuk Aemeath yang juga di mode Fusion Burst.", "Fusion Burst mode: for an Aemeath who is also in Fusion Burst mode."],
        ["Gantinya di halaman Forte karakter, atau lewat tombol di bawah potretnya saat menyusun tim.", "Change it on the character's Forte page, or with the button under her portrait when you set up a team."],
        ["DMG tim terasa kecil? Cek mode ini dulu sebelum menyalahkan Echo.", "Team DMG feels low? Check this mode first, before you blame your Echoes."],
      ],
    }),
    b("Rotasi mudah untuk semua tim", "The easy rotation for every team", "Satu urutan ini berlaku di kedua mode. Dari kartu build WW Echoes, dan masih dipakai di panduan versi 3.6.", "This one order works in both modes. It comes from the WW Echoes build cards and is still used in the version 3.6 guides.", {
      langkah: [
        ["Intro Skill, lalu Basic Attack sekali. Pukulan terakhir yang besar langsung keluar.", "Intro Skill, then one Basic Attack. It jumps straight to the big last hit."],
        ["Resonance Skill. Gelembungnya menarik musuh.", "Resonance Skill. The bubble pulls enemies in."],
        ["Resonance Liberation. Denia menjadi gelap.", "Resonance Liberation. Denia turns dark."],
        ["Basic Attack 4 kali.", "4 Basic Attacks."],
        ["Resonance Skill 2 kali: yang pertama menarik, yang kedua meledak.", "Resonance Skill 2 times: the first pulls, the second bursts."],
        ["Resonance Liberation. Erosion Field terpasang.", "Resonance Liberation. The Erosion Field is down."],
        ["Echo Skill kalau sempat, lalu ganti karakter untuk memicu Outro Skill.", "Echo Skill if there is time, then swap to trigger the Outro Skill."],
      ],
      foto: [v("denia-banish", "Banish: Resonance Skill di wujud gelap, ditekan dua kali", "Banish: her Resonance Skill in the dark form, pressed twice")],
    }),
    b("Rotasi lebih cepat per mode", "Faster rotations for each mode", "Bedanya cuma di wujud gelap. Dari kumpulan rotasi rolang, versi 3.6.", "The only difference is in the dark form. From rolang's rotation collection, version 3.6.", {
      butir: [
        ["Fusion Burst: tetap 4 Basic Attack di tanah. Serangan di tanah memberi lebih banyak tumpukan Fusion Burst.", "Fusion Burst: keep the 4 Basic Attacks on the ground. Ground hits apply more Fusion Burst stacks."],
        ["Tune Strain: 2 Basic Attack, lompat, lalu 2 Basic Attack di udara. Lebih cepat, dan jumlah tumpukannya tidak penting di sini.", "Tune Strain: 2 Basic Attacks, jump, then 2 more in the air. It is quicker, and stacks do not matter here."],
        ["Banyak gerakannya tetap selesai walau kamu sudah ganti karakter. Pemain mahir memakai ini untuk menghemat waktu.", "Many of her moves finish even after you swap. Advanced players use this to save time."],
      ],
    }),
    b("Kalau rotasinya terasa macet", "When the rotation gets stuck", "Penyebabnya bisa dibaca dari cara kerja skill-nya.", "You can tell the cause from how her skills work.", {
      butir: [
        ["Resonance Liberation kedua tidak keluar: Conformal Charge belum penuh. Banish yang lengkap memberi 40.", "The second Resonance Liberation will not fire: Conformal Charge is not full. A complete Banish gives 40."],
        ["Banish cuma menarik dan tidak meledak: Resonance Skill baru ditekan sekali.", "Banish only pulls and does not burst: you pressed Resonance Skill just once."],
        ["Resonance Liberation pertama belum siap: Energy Regen kurang. Yang kedua tidak memakai Resonance Energy.", "The first Resonance Liberation is not ready: you need more Energy Regen. The second one costs no Resonance Energy."],
        ["Tidak ada buff untuk DPS utama: Concerto Energy belum penuh saat kamu ganti karakter.", "Your main DPS gets no buff: Concerto Energy was not full when you swapped."],
      ],
    }),
    b("Buff di mode Tune Strain", "Her buffs in Tune Strain mode", "Denia memberi tanda Shifting ke musuh, dan Tune Break mengubahnya menjadi Interfered. Makin banyak tumpukan Interfered, makin besar DMG tim Tune Strain.", "Denia marks enemies with Shifting, and a Tune Break turns that into Interfered. The more Interfered stacks, the more DMG a Tune Strain team deals.", {
      butir: [
        ["Batas tumpukan Interfered naik satu selama dia ada di tim.", "The Interfered stack limit goes up by one while she is on the team."],
        ["Outro Skill: DPS berikutnya mendapat 15% All DMG Amplification selama 16 detik. Setelah dia memberi Shifting, angkanya menjadi 40%.", "Outro Skill: the next DPS gets 15% All DMG Amplification for 16 seconds. Once they inflict Shifting, it becomes 40%."],
        ["Buff itu hilang kalau DPS utamamu diganti. Biarkan dia menyelesaikan gilirannya.", "The buff ends if your main DPS is swapped out. Let them finish their turn."],
        ["Tune Break Boost tim naik 10, dan bisa bertambah sampai 40 lagi dari Off-Tune Buildup Rate. Area Mornye sudah cukup untuk mencapai batas itu.", "Team Tune Break Boost rises by 10, plus up to 40 more from Off-Tune Buildup Rate. Mornye's field alone is enough to reach that cap."],
      ],
    }),
    b("Buff di mode Fusion Burst", "Her buffs in Fusion Burst mode", "Di mode ini dia terus menumpuk Fusion Burst, dan buff-nya berlaku untuk siapa pun yang sedang di lapangan.", "In this mode she keeps stacking Fusion Burst, and the buff applies to whoever is on the field.", {
      butir: [
        ["Outro Skill: Fusion Burst DMG di sekitar karakter aktif 60% lebih kuat selama 30 detik.", "Outro Skill: Fusion Burst DMG near the active character is amplified by 60% for 30 seconds."],
        ["Seluruh tim mendapat 30% Fusion DMG selama Entropy Shift aktif.", "The whole team gains 30% Fusion DMG while her Entropy Shift is active."],
        ["Mode ini tidak menunggu Tune Break. Fusion Burst meledak sendiri di 10 tumpuk.", "This mode does not wait for a Tune Break. Fusion Burst goes off by itself at 10 stacks."],
      ],
    }),
    b("Tim terbaik Denia", "Denia's best teams", "Pilih tim dari DPS utamanya, lalu cocokkan mode Denia.", "Start from the main DPS, then match Denia's mode to it.", {
      ikon: "awal",
      butir: [
        ["Qingxiao, Denia, Mornye (Tune Strain): tim yang paling sering disebut panduan pemain.", "Qingxiao, Denia, Mornye (Tune Strain): the team player guides name most."],
        ["Luuk Herssen, Denia, Mornye (Tune Strain).", "Luuk Herssen, Denia, Mornye (Tune Strain)."],
        ["Aemeath, Denia, Chisa (Fusion Burst): Chisa menyembuhkan dan menaikkan batas tumpukan.", "Aemeath, Denia, Chisa (Fusion Burst): Chisa heals and raises the stack limit."],
        ["Aemeath, Denia, Lupa atau Suisui (Fusion Burst). Lupa memberi DMG lebih, tapi tidak menyembuhkan.", "Aemeath, Denia, and Lupa or Suisui (Fusion Burst). Lupa adds DMG but does not heal."],
      ],
    }),
    b("Tim murah", "Budget teams", "Kalau healer-nya belum ada, tim tetap jalan dengan DMG lebih kecil. Persentasenya kami hitung dari tabel DPS Kanen, versi 3.3.", "Without the ideal healer the team still works, with less DMG. We worked out the percentages from Kanen's DPS table, version 3.3.", {
      ikon: "awal",
      butir: [
        ["Aemeath, Denia, Shorekeeper: 84% dari tim dengan Chisa.", "Aemeath, Denia, Shorekeeper: 84% of the team with Chisa."],
        ["Aemeath, Denia, Verina: 78%.", "Aemeath, Denia, Verina: 78%."],
        ["Luuk Herssen, Denia, Shorekeeper: 78% dari tim dengan Mornye. Tanpa Mornye, Lynae sedikit lebih baik daripada Denia di tim ini: 81%.", "Luuk Herssen, Denia, Shorekeeper: 78% of the team with Mornye. Without Mornye, Lynae is slightly better than Denia here: 81%."],
        ["Denia, Encore, Verina: pilihan paling murah dari Haruyuki Noheka.", "Denia, Encore, Verina: Haruyuki Noheka's cheapest suggestion."],
      ],
    }),
    b("Siapa pengganti Denia?", "Who can replace Denia?", "Lynae, untuk hampir semua tim Tune Strain. Kerugiannya paling terasa saat musuhnya banyak, karena Lynae tidak menarik mereka.", "Lynae, for nearly every Tune Strain team. You feel the loss most against groups, because Lynae does not pull them in.", {
      ikon: [["Qingxiao", "Lynae"], ["Luuk Herssen", "Lynae"], ["Aemeath", "Lynae", "Chisa"], []],
      butir: [
        ["Qingxiao dengan Lynae: masih kuat ke satu bos. Satu pemain memperkirakan cuma sekitar 5% lebih lemah.", "Qingxiao with Lynae: still strong against one boss. One player puts the loss at only about 5%."],
        ["Luuk Herssen dengan Lynae: sekitar 15% lebih lemah, dihitung dari tabel Kanen.", "Luuk Herssen with Lynae: about 15% weaker, worked out from Kanen's table."],
        ["Aemeath mode Fusion Burst dengan Lynae dan Chisa: sekitar 19% lebih lemah. Lebih baik pindah ke mode Tune Rupture.", "Aemeath in Fusion Burst mode with Lynae and Chisa: about 19% weaker. Moving to Tune Rupture mode is better."],
        ["Anna bukan pengganti untuk tim Qingxiao. Dia tidak punya mode Tune Strain.", "Anna is no replacement in a Qingxiao team. She has no Tune Strain mode."],
      ],
    }),
    b("Denia, Mornye, atau Qingxiao dulu?", "Denia, Mornye or Qingxiao first?", "Banner Mornye berakhir tepat saat banner Denia dan Qingxiao mulai, jadi rencanakan sebelum 14 Januari.", "Mornye's banner ends just as Denia's and Qingxiao's begin, so plan before 14 January.", {
      pajang: ["Qingxiao", "Mornye", "Denia"],
      butir: [
        ["Punya Qingxiao tanpa keduanya: Mornye lebih mendesak. Denia masih bisa digantikan Lynae.", "You have Qingxiao and neither of them: Mornye is more urgent. Lynae can stand in for Denia."],
        ["Punya Qingxiao dan Mornye: simpan untuk Denia.", "You have Qingxiao and Mornye: save for Denia."],
        ["Belum punya ketiganya: jangan mulai dari Denia. DPS utama dulu.", "You have none of the three: do not start with Denia. Get the main DPS first."],
      ],
    }),
    b("Senjata: tidak perlu yang khas", "Weapons: you can skip the signature", "Cosmic Ripples dari banner standar sudah cukup. Lebih baik Astrite dipakai untuk teman setimnya.", "Cosmic Ripples from the standard banner is enough. Your Astrite is better spent on a teammate.", {
      pajang: ["Cosmic Ripples"], ikon: "awal", foto: [senjata("Forged Dwarf Star", "Forged Dwarf Star, senjata khas Denia. Gambar dari pengumuman banner resminya.", "Forged Dwarf Star, Denia's signature weapon. Artwork from its official banner notice.")],
      butir: [
        ["Forged Dwarf Star (5★): senjata khasnya. Selain Crit. Rate 36%, ATK teman yang memberi Fusion Burst atau Shifting naik 24%.", "Forged Dwarf Star (5★): her signature. Besides 36% Crit. Rate, it raises the ATK of teammates who inflict Fusion Burst or Shifting by 24%."],
        ["Stringmaster (5★): Crit. Rate 36% dan ATK. Setara Cosmic Ripples menurut hitungan Kanen.", "Stringmaster (5★): 36% Crit. Rate and ATK. On par with Cosmic Ripples by Kanen's figures."],
        ["Augment (4★): Crit. Rate dan ATK setelah Resonance Liberation. Hampir setara kalau duplikatnya penuh.", "Augment (4★): Crit. Rate, and ATK after Resonance Liberation. Nearly equal once fully duplicated."],
        ["Radiant Dawn (4★): Crit. DMG dan ATK setelah Resonance Skill.", "Radiant Dawn (4★): Crit. DMG, and ATK after Resonance Skill."],
      ],
    }),
    b("Echo: beda mode, beda set", "Echoes: each mode has its own set", "Kalau kamu memainkan Denia di dua tim, siapkan dua set.", "If you play Denia in both kinds of team, build two sets.", {
      ikon: [["Reel of Spliced Memories"], ["Chromatic Foam", "Reminiscence: Denia"], ["Moonlit Clouds"]],
      butir: [
        ["Tune Strain: Reel of Spliced Memories ×5. Setiap memberi Shifting, Tune Break Boost seluruh tim naik 20 selama 30 detik. Voidwing Moth di tempat pertama, Nameless Explorer sebagai COST 4.", "Tune Strain: Reel of Spliced Memories ×5. Inflicting Shifting raises the whole team's Tune Break Boost by 20 for 30 seconds. Voidwing Moth goes in the first slot, with Nameless Explorer as the COST 4 Echo."],
        ["Fusion Burst: Chromatic Foam ×5 dengan Reminiscence: Denia. Outro Skill memberi karakter berikutnya 25% Fusion DMG selama 15 detik.", "Fusion Burst: Chromatic Foam ×5 with Reminiscence: Denia. Her Outro Skill gives the next character 25% Fusion DMG for 15 seconds."],
        ["Pilihan sementara untuk Tune Strain: Moonlit Clouds ×5.", "Temporary choice for Tune Strain: Moonlit Clouds ×5."],
      ],
    }),
    b("Main stat, substat, dan target", "Main stats, substats and targets", "Patokan: Crit. Rate 70%, Crit. DMG 270%, ATK 2.100, dan Energy Regen 120% sampai 130%.", "Aim for 70% Crit. Rate, 270% Crit. DMG, 2,100 ATK and 120% to 130% Energy Regen.", {
      butir: [
        ["COST 4: Crit. Rate atau Crit. DMG, mana yang masih kurang.", "COST 4: Crit. Rate or Crit. DMG, whichever is lower."],
        ["COST 3: Fusion DMG di keduanya. ATK% di salah satunya juga boleh.", "COST 3: Fusion DMG on both. ATK% on one of them is fine too."],
        ["COST 1: ATK% di keduanya.", "COST 1: ATK% on both."],
        ["Substat: Crit. Rate dan Crit. DMG, ATK%, lalu Resonance Liberation DMG Bonus.", "Substats: Crit. Rate and Crit. DMG, then ATK%, then Resonance Liberation DMG Bonus."],
      ],
    }),
    b("Urutan menaikkan skill", "Skill level order", "Panduan pemain sepakat soal yang pertama dan yang terakhir. Tengahnya berbeda-beda, jadi kami memakai urutan sumbangan DMG dari hitungan Kanen.", "Player guides agree on the first and the last. They differ on the middle, so we use the DMG shares from Kanen's figures.", {
      langkah: [
        ["Buka kedua Inherent Skill. Buff timnya ada di sana.", "Unlock both Inherent Skills. A team buff sits there."],
        ["Resonance Liberation: 32% DMG-nya.", "Resonance Liberation: 32% of her DMG."],
        ["Forte Circuit: 24%.", "Forte Circuit: 24%."],
        ["Resonance Skill: 21%.", "Resonance Skill: 21%."],
        ["Normal Attack: 15%. Intro Skill terakhir.", "Normal Attack: 15%. Intro Skill last."],
      ],
    }),
    b("Resonance Chain mana yang layak", "Which Resonance Chain is worth it", "Tidak ada yang wajib. Angkanya kenaikan total dari hitungan Kanen dibanding tanpa Resonance Chain.", "None is needed. The figures are Kanen's total gains compared with no Resonance Chain.", {
      butir: [
        ["Pertama: 2%. Crit. DMG naik 30% dan beberapa serangannya tidak bisa diganggu, jadi terasa lebih nyaman saja.", "First: 2%. Crit. DMG rises by 30% and some of her attacks cannot be interrupted, so it is mostly comfort."],
        ["Kedua: 13%. Teman yang memberi Fusion Burst atau Shifting mendapat buff tambahan.", "Second: 13%. Teammates who inflict Fusion Burst or Shifting get an extra buff."],
        ["Ketiga: 20%. Dark Core terisi dua kali lebih cepat, dan Resonance Liberation keduanya jauh lebih kuat.", "Third: 20%. Dark Core fills twice as fast, and her second Resonance Liberation hits much harder."],
        ["Keenam: 47%. Untuk penggemar beratnya.", "Sixth: 47%. For people who truly love her."],
      ],
    }),
    b("Bahan level dan skill", "Ascension and skill materials", "Untuk level 1 sampai 90 dan semua skill sampai 10.", "For level 1 to 90 and every skill to 10.", {
      ikon: "teks",
      butir: [
        ["Level: Burning Judgment ×46 dan Dream of Stars ×60.", "Levels: Burning Judgment ×46 and Dream of Stars ×60."],
        ["Skill: We Who Question ×26, dari bos mingguan.", "Skills: We Who Question ×26, from a weekly boss."],
        ["Mech Core untuk level dan skill: LF ×29, MF ×40, HF ×52, FF ×61.", "Mech Core for levels and skills: LF ×29, MF ×40, HF ×52, FF ×61."],
        ["String untuk skill: Spliced ×25, Broken ×28, Solidified ×55, Melodic ×67.", "Strings for skills: Spliced ×25, Broken ×28, Solidified ×55, Melodic ×67."],
        ["Shell Credit sekitar 3,05 juta untuk semuanya.", "About 3.05 million Shell Credits for everything."],
      ],
    }),
    b("Tempat mencari bahannya", "Where to farm the materials", "Kumpulkan sebelum 14 Januari supaya dia langsung bisa dipakai.", "Gather these before 14 January so she is ready on day one.", {
      ikon: "teks",
      butir: [
        ["Burning Judgment: bos Reactor Husk di Roya Frostlands, sama dengan Mornye.", "Burning Judgment: the boss Reactor Husk in the Roya Frostlands, the same as for Mornye."],
        ["We Who Question: bos mingguan Seed of Illusory Origin di Dimmr Deep. Reminiscence: Denia juga dari sini.", "We Who Question: the weekly boss Seed of Illusory Origin in Dimmr Deep, which also drops Reminiscence: Denia."],
        ["Dream of Stars: petik di Dimmr Plains, atau beli 15 per minggu di Branch of Resonmedical Science.", "Dream of Stars: pick it in the Dimmr Plains, or buy 15 per week at the Branch of Resonmedical Science."],
        ["String: Forgery Challenge Lesson in Sunset. Mech Core: Tacet Discord di Lahai-Roi.", "Strings: the Forgery Challenge Lesson in Sunset. Mech Core: Tacet Discords in Lahai-Roi."],
      ],
    }),
    b("Istilah yang sering membingungkan", "Terms that confuse people", "Dua mode Denia memakai istilah yang berbeda.", "Denia's two modes use different words.", {
      butir: [
        ["Off-Tune Level: bar di musuh. Kalau penuh, kamu bisa melakukan Tune Break.", "Off-Tune Level: a gauge on the enemy. When it is full, you can use Tune Break."],
        ["Shifting: tanda yang dipasang sebelum Tune Break. Interfered: hasilnya sesudah Tune Break.", "Shifting: the mark you place before a Tune Break. Interfered: what it turns into after one."],
        ["Fusion Burst: tumpukan di musuh yang meledak sebagai Fusion DMG.", "Fusion Burst: stacks on an enemy that go off as Fusion DMG."],
        ["Tune Break Boost: poin yang membuat efek Tune timmu lebih kuat.", "Tune Break Boost: points that make your team's Tune effects stronger."],
      ],
    }),
  ],
};

export const denia = halaman("denia", "Denia", isi, {
  judul: n("Denia di Wuthering Waves", "Wuthering Waves Denia Guide"),
  topik: n("Build, Mode, Rotasi & Tim", "Build, Modes, Rotation & Teams"),
  kartu: n("Dua wujud, mode tiap tim, rotasi, dan pengganti Denia.", "Two forms, a mode for each team, rotation and replacements."),
  ringkas: n("Build Denia di Wuthering Waves: Tune Strain atau Fusion Burst, rotasi mudah, tim Qingxiao dan Aemeath, dan penggantinya.", "Denia build for Wuthering Waves: Tune Strain or Fusion Burst, easy rotation, Qingxiao and Aemeath teams, replacements."),
  utama: { posisi: 50, id: "Denia, Resonator Fusion 5★ yang rilis di versi 3.3", en: "Denia, the 5★ Fusion Resonator released in Version 3.3" },
  fakta: [
    [n("Peran", "Role"), n("Sub-DPS yang mengumpulkan musuh", "Sub-DPS who gathers enemies")],
    [n("Attribute dan senjata", "Attribute and weapon"), n("Fusion, Rectifier", "Fusion, Rectifier")],
    [n("Senjata", "Weapon"), n("Cosmic Ripples sudah cukup", "Cosmic Ripples is enough")],
    [n("Echo", "Echo"), n("Reel of Spliced Memories ×5 atau Chromatic Foam ×5", "Reel of Spliced Memories ×5 or Chromatic Foam ×5")],
    [n("Target", "Targets"), n("Crit. 70/270, Energy Regen 120% sampai 130%", "70/270 Crit., 120% to 130% Energy Regen")],
    [n("Tim terbaik", "Best teams"), n("Qingxiao dan Mornye, atau Aemeath dan Chisa", "Qingxiao and Mornye, or Aemeath and Chisa")],
    [n("Banner", "Banner"), n("Kembali 14 Januari 2027", "Returns 14 January 2027")],
  ],
});
