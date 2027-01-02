// Wuthering Waves: halaman topik Lynae (/panduan/lynae/). Skill dari pengumuman profil resminya (3842), tanggal banner dari catatan versi 3.0, 3.2, 3.5, dan 3.7, Echo, senjata, dan tim resmi dari Resonator Review (5616, Oktober 2026),
// angka skill dari wiki komunitas (wutheringwaves.fandom.com, Lynae/Combat, halaman senjata, Echo, dan bahannya). Build, rotasi, dan tim dari panduan pemain di Discord resmi, Desember 2025 sampai Oktober 2026 (versi 3.0 sampai 3.7),
// ditambah chat akhir Desember 2026. Hitungan DMG ditandai siapa pembuatnya dan dari versi berapa.
import { b, halaman, n, senjata, v } from "./wuwa-topik-alat.mjs";

const isi = {
  judul: n("Lynae di Wuthering Waves", "Lynae in Wuthering Waves"),
  ket: n(
    "Lynae adalah sub-DPS Spectro yang cocok dengan banyak DPS utama: dia ikut memberi DMG, lalu menguatkan karakter berikutnya. Halaman ini menjelaskan rotasinya langkah demi langkah, cara memilih mode, tim terbaik, senjata murah, dan build-nya.",
    "Lynae is a Spectro sub-DPS who fits with many main DPS characters: she deals damage of her own, then powers up the next character. This page covers her rotation step by step, how to choose her mode, the best teams, cheap weapons and her build."
  ),
  baris: [
    b("Apakah Lynae bisa didapat sekarang?", "Can you get Lynae right now?", "Tidak. Dia tidak ada di banner versi 4.0 yang sudah diumumkan, dan tanggal kembalinya belum ada.", "No. She is not on any of the version 4.0 banners announced so far, and there is no return date yet.", {
      butir: [
        ["Banner terakhirnya di versi 3.7, 22 Oktober sampai 11 November 2026. Itu yang keempat, sesudah versi 3.0, 3.2, dan 3.5.", "Her last banner was in version 3.7, from 22 October to 11 November 2026. That was her fourth, after versions 3.0, 3.2 and 3.5."],
        ["Butuh pengganti sekarang? Anna ada di banner sampai 14 Januari, dan Denia mulai 14 Januari. Di bagian pengganti di bawah ada penjelasan siapa yang cocok untuk tim mana.", "Need someone now? Anna is on banner until 14 January, and Denia starts on 14 January. The replacements section below explains who fits which team."],
      ],
    }),
    b("Siapa yang cocok mengambil dia?", "Who should get her?", "Hampir semua akun bisa memakainya. Nilainya paling tinggi kalau kamu juga punya Mornye.", "Almost any account can use her. She is worth the most if you also own Mornye.", {
      ikon: [["Mornye"], ["Aemeath", "Qingxiao", "Luuk Herssen"], [], []],
      butir: [
        ["Punya Mornye dan satu DPS utama: ambil Lynae. Keduanya jadi pasangan tetap untuk banyak DPS.", "You own Mornye and one main DPS: get Lynae. The two of them make a fixed pair for many DPS characters."],
        ["Punya Aemeath, Qingxiao, atau Luuk Herssen: dia ada di tim yang disarankan Kuro Games untuk ketiganya.", "You own Aemeath, Qingxiao or Luuk Herssen: Kuro Games recommends her on a team with each of them."],
        ["Belum punya DPS utama: ambil DPS dulu. Lynae bisa jadi DPS utama, tapi itu bukan kekuatannya.", "You have no main DPS: get one first. Lynae can be a main DPS, but that is not her strength."],
        ["Sudah punya Anna untuk Aemeath, atau Denia untuk Qingxiao dan Luuk: tidak mendesak.", "You already use Anna with Aemeath, or Denia with Qingxiao or Luuk: no hurry."],
      ],
    }),
    b("Cara kerjanya dalam satu kalimat", "How she works in one sentence", "Isi cat, tahan Basic Attack untuk mulai meluncur, lompat tiga kali, lepaskan satu serangan besar, lalu ganti karakter.", "Fill up on paint, hold Basic Attack to start skating, jump three times, land one big hit, then swap.", {
      pajang: ["Lynae"],
      langkah: [
        ["Overflow: cat yang dikumpulkan dari serangan biasa, paling banyak 120. Intro Skill langsung memberi 100.", "Overflow: paint you collect from normal hits, up to 120. Intro Skill gives 100 at once."],
        ["Overflow penuh: tahan Basic Attack. Cat itu berubah jadi Lumiflow, dan Lynae mulai memakai sepatu roda. Mode ini namanya Kaleidoscopic Parade.", "Overflow full: hold Basic Attack. That paint turns into Lumiflow, and Lynae starts skating. This mode is called Kaleidoscopic Parade."],
        ["Tekan Jump tiga kali. Tiap lompatan memberi 1 True Color selama bertarung.", "Press Jump three times. Each jump gives 1 True Color while in combat."],
        ["Dengan 3 True Color di udara, tekan Basic Attack atau Resonance Skill untuk Visual Impact, serangan terbesarnya.", "With 3 True Color in mid-air, press Basic Attack or Resonance Skill for Visual Impact, her biggest hit."],
      ],
    }),
    b("Rotasi mudah", "The easy rotation", "Dari kartu rotasi rolang, versi 3.x. Urutannya sama di putaran pertama dan seterusnya.", "From rolang's rotation cards, version 3.x. The order is the same in the first loop and every loop after.", {
      langkah: [
        ["Masuk dengan Intro Skill.", "Enter with Intro Skill."],
        ["Resonance Skill. Sekarang Overflow-nya penuh.", "Resonance Skill. Her Overflow is now full."],
        ["Resonance Liberation, untuk bonus DMG seluruh tim.", "Resonance Liberation, for the team's DMG bonus."],
        ["Tahan Basic Attack sampai Overflow habis, dan tekan Echo Skill di tengahnya.", "Hold Basic Attack until the Overflow is used up, and press Echo Skill during it."],
        ["Jump 3 kali.", "Jump 3 times."],
        ["Resonance Skill di udara untuk Visual Impact, lalu ganti karakter.", "Resonance Skill in mid-air for Visual Impact, then swap."],
      ],
      foto: [v("lynae-intro", "Intro Skill-nya", "Her Intro Skill"), v("lynae-outro", "Ganti karakter dengan Outro Skill", "Swapping out with Outro Skill")],
    }),
    b("Masuk tanpa Intro Skill", "Entering without Intro Skill", "Misalnya saat dia membuka pertarungan. Overflow harus diisi dari nol.", "For example, when she opens the fight. You have to fill Overflow from zero.", {
      butir: [
        ["WW Echoes menyarankan Resonance Skill, lalu rangkaian Basic Attack. Begitu Overflow penuh, tahan Basic Attack.", "WW Echoes suggests Resonance Skill, then Basic Attack strings. Once Overflow is full, hold Basic Attack."],
        ["Lebih enak lagi: mulai dari karakter lain, lalu masuk ke Lynae dengan Intro Skill. Di tim dengan Mornye, Mornye yang mulai duluan.", "Easier still: start with another character and enter Lynae with Intro Skill. On a team with Mornye, Mornye goes first."],
      ],
    }),
    b("Menahan Basic Attack: sampai penuh", "Holding Basic Attack: go all the way", "Serangan ini bernama Spark Collision. Lama menahannya menentukan DMG dan jumlah Lumiflow.", "This attack is called Spark Collision. How long you hold decides its damage and how much Lumiflow you get.", {
      butir: [
        ["Mengubah semua Overflow butuh sekitar 1,6 detik. Lepas lebih awal dan DMG-nya turun jauh.", "Turning all your Overflow takes about 1.6 seconds. Let go early and the damage drops a lot."],
        ["Di level 10: 278% ×2 kalau penuh, 167% ×2 kalau setengah lebih, 56% ×2 kalau kurang dari setengah.", "At level 10: 278% ×2 when full, 167% ×2 at half or more, 56% ×2 below half."],
        ["Selama menahan, dia tidak bisa diinterupsi dan menerima DMG 50% lebih kecil. Jadi aman ditahan walau bosnya menyerang.", "While you hold, she cannot be interrupted and takes 50% less DMG. So it is safe to keep holding while the boss attacks."],
      ],
      foto: [v("lynae-spark", "Spark Collision ditahan sampai penuh", "Spark Collision held to full")],
    }),
    b("Tiga lompatan, lalu Visual Impact", "Three jumps, then Visual Impact", "Bagian ini mudah gagal. Tunggu tiap lompatan mengenai musuh sebelum menekan lagi.", "This part is easy to get wrong. Let each jump hit the enemy before you press again.", {
      butir: [
        ["Tiap lompatan memakai sepertiga Lumiflow. Lompatan kedua menarik musuh di dekatnya.", "Each jump uses a third of her Lumiflow. The second one pulls in nearby enemies."],
        ["Ganti karakter di tengah jalan mengulang lompatannya dari awal.", "Swapping out partway resets the jumps to the first one."],
        ["Lompatannya bisa dihitung sebagai Dodge yang berhasil kalau pas dengan serangan musuh.", "A jump can count as a successful Dodge if you time it with an enemy attack."],
        ["Visual Impact memberi sekitar 1.217% di level 10. Cooldown-nya 25 detik.", "Visual Impact deals about 1,217% at level 10. Its cooldown is 25 seconds."],
      ],
      foto: [v("lynae-leap", "Tiga lompatan, lalu Visual Impact", "Three jumps, then Visual Impact")],
    }),
    b("Kenapa Visual Impact tidak keluar?", "Why does Visual Impact not come out?", "Cek cooldown-nya dulu. Selama cooldown yang keluar adalah Iridescent Splash, versi yang lebih kecil.", "Check its cooldown first. While it is on cooldown, you get Iridescent Splash, the smaller version.", {
      butir: [
        ["Iridescent Splash sekitar 304% di level 10, seperempat dari Visual Impact. Dia juga tidak memberi Tune Break Boost ke tim.", "Iridescent Splash deals about 304% at level 10, a quarter of Visual Impact. It also gives the team no Tune Break Boost."],
        ["Belum punya 3 True Color: satu lompatan terlewat. Di luar pertarungan, lompatan tidak memberi True Color.", "You do not have 3 True Color: one jump was missed. Outside combat, jumps give no True Color."],
        ["Kamu sudah mendarat. Serangan ini harus ditekan di udara.", "You already landed. You have to press this attack in mid-air."],
      ],
    }),
    b("Resonance Liberation dan motornya", "Resonance Liberation and the motorbike", "Semua anggota tim mendapat 24% All DMG Bonus selama 30 detik. Jadi pakai di awal gilirannya, bukan di akhir.", "The whole team gets 24% All DMG Bonus for 30 seconds. So use it early in her turn, not at the end.", {
      butir: [
        ["Butuh 125 Resonance Energy, cooldown 25 detik. Kalau belum siap di putaran kedua, naikkan Energy Regen.", "It needs 125 Resonance Energy and has a 25-second cooldown. If it is not ready in the second loop, raise her Energy Regen."],
        ["Sesudahnya, tekan Basic Attack kalau mau serangan motor tambahan, sekitar 201% di level 10. Rotasi mudah tadi tidak memakainya.", "After it, press Basic Attack if you want an extra motorbike attack, about 201% at level 10. The easy rotation does not use it."],
      ],
      foto: [v("lynae-liberation", "Resonance Liberation, lalu serangan motornya", "Resonance Liberation, then the motorbike attack")],
    }),
    b("Concerto Energy belum penuh?", "Concerto Energy not full?", "Tanpa Concerto Energy penuh tidak ada Outro Skill, dan DPS utamamu kehilangan buff-nya.", "Without full Concerto Energy there is no Outro Skill, and your main DPS loses the buff.", {
      butir: [
        ["Penyebab yang disebut pemain: lompatan atau serangan tahannya tidak mengenai bos. Dekati dulu, dan jangan menekan Jump terlalu cepat.", "The cause players name: her jumps or her held attack missed the boss. Get close first, and do not press Jump too fast."],
        ["Resonance Liberation memberi 20 Concerto Energy. Jangan dilewatkan.", "Resonance Liberation gives 20 Concerto Energy. Do not skip it."],
        ["Pakai Resonance Liberation pertamanya di awal giliran, supaya tidak tertunda ke putaran berikutnya.", "Use her first Resonance Liberation early in her turn, so it does not slip into the next loop."],
      ],
    }),
    b("Apa yang didapat karakter berikutnya?", "What does the next character get?", "15% All DMG Amplification dan 25% Resonance Liberation DMG Amplification, selama 14 detik atau sampai dia diganti.", "15% All DMG Amplification and 25% Resonance Liberation DMG Amplification, for 14 seconds or until swapped out.", {
      butir: [
        ["Jadi langsung ganti ke DPS utama, jangan ke healer. Buff-nya hilang begitu karakter itu keluar.", "So swap straight to your main DPS, not to the healer. The buff is gone once that character leaves."],
        ["DPS yang serangannya dihitung sebagai Resonance Liberation DMG mendapat paling banyak, seperti Aemeath, Qingxiao, Hiyuki, dan Iuno.", "A DPS whose hits count as Resonance Liberation DMG gets the most, such as Aemeath, Qingxiao, Hiyuki and Iuno."],
        ["DPS dengan jenis DMG lain, misalnya Hsin dan Yangyang: Xuanling, cuma memakai bagian 15%. Mereka punya teman yang lebih cocok.", "A DPS with another damage type, such as Hsin or Yangyang: Xuanling, only uses the 15% part. They have better partners."],
      ],
    }),
    b("Tune Rupture atau Tune Strain?", "Tune Rupture or Tune Strain?", "Lynae bisa memakai keduanya. Ikuti DPS utamamu, dan atur sebelum bertarung.", "Lynae can use either one. Follow your main DPS, and set it before the fight.", {
      ikon: [["Aemeath"], ["Qingxiao", "Luuk Herssen"], []],
      butir: [
        ["Tune Rupture: untuk Aemeath, dan untuk kebanyakan DPS lain yang tidak punya mode sendiri.", "Tune Rupture: for Aemeath, and for most other DPS characters without a mode of their own."],
        ["Tune Strain: kalau DPS utamamu Qingxiao, Luuk Herssen, atau Denia.", "Tune Strain: if your main DPS is Qingxiao, Luuk Herssen or Denia."],
        ["Semua anggota yang punya mode harus memakai mode yang sama. Mornye tidak perlu diatur, karena dia merespons keduanya.", "Everyone on the team who has a mode must use the same one. Mornye needs no setting, because she responds to both."],
      ],
    }),
    b("Apa bedanya kedua mode itu?", "What is the difference between the two modes?", "Serangannya memberi tanda Shifting ke musuh selama 25 detik. Saat seseorang memakai Tune Break, tanda itu berubah jadi Interfered, dan di situ bonusnya keluar.", "Her attacks put a Shifting mark on enemies for 25 seconds. When someone uses Tune Break, that mark turns into Interfered, and that is when the bonus pays off.", {
      butir: [
        ["Tune Rupture: Lynae langsung menambah satu serangan ekstra, paling sering sekali per 8 detik untuk tiap musuh.", "Tune Rupture: Lynae adds one extra hit at once, no more than once every 8 seconds per enemy."],
        ["Tune Strain: tidak ada serangan ekstra, tapi karakter yang bisa merespons Tune Strain memberi DMG lebih besar selama Interfered berjalan, sampai 30 detik. Lynae juga menaikkan batas tumpukannya sebanyak 1.", "Tune Strain: no extra hit, but characters who respond to Tune Strain deal more damage while Interfered lasts, up to 30 seconds. Lynae also raises its stack limit by 1."],
        ["Keduanya lebih kuat dengan Tune Break Boost. Visual Impact memberi 40 poin ke seluruh tim selama 30 detik.", "Both get stronger with Tune Break Boost. Visual Impact gives the whole team 40 points for 30 seconds."],
      ],
    }),
    b("Tim terbaik", "Best teams", "Lynae dan Mornye, ditambah satu DPS utama. Tiga tim pertama juga disarankan Kuro Games.", "Lynae and Mornye, plus one main DPS. Kuro Games also recommends the first three.", {
      ikon: "awal",
      butir: [
        ["Aemeath, Lynae, Mornye: mode Tune Rupture. Salah satu tim Aemeath terkuat.", "Aemeath, Lynae, Mornye: Tune Rupture mode. One of the strongest Aemeath teams."],
        ["Qingxiao, Lynae, Mornye: mode Tune Strain. Pilihan kalau Denia belum ada.", "Qingxiao, Lynae, Mornye: Tune Strain mode. The choice if you do not have Denia."],
        ["Luuk Herssen, Lynae, Mornye: mode Tune Strain.", "Luuk Herssen, Lynae, Mornye: Tune Strain mode."],
        ["Iuno, Lynae, Mornye: Iuno jadi DPS utamanya.", "Iuno, Lynae, Mornye: with Iuno as the main DPS."],
        ["Hiyuki, Lynae, Mornye: kalau Lucilla, Suisui, atau Chisa belum kamu punya.", "Hiyuki, Lynae, Mornye: if you do not own Lucilla, Suisui or Chisa."],
      ],
    }),
    b("Urutan main di tim Aemeath", "Turn order on the Aemeath team", "Mornye dulu, lalu Lynae, lalu Aemeath. Urutan ini juga berlaku kalau DPS utamanya orang lain.", "Mornye first, then Lynae, then Aemeath. The same order works with another main DPS.", {
      ikon: [["Mornye"], ["Lynae"], ["Aemeath"]],
      butir: [
        ["Mornye memasang areanya dan mengisi Off-Tune Level, lalu ganti ke Lynae.", "Mornye sets up her field and fills Off-Tune Level, then swap to Lynae."],
        ["Lynae menjalankan rotasi mudah tadi, lalu ganti ke Aemeath. Outro Skill-nya jatuh tepat ke DPS utama.", "Lynae runs the easy rotation above, then swap to Aemeath. Her Outro Skill lands right on your main DPS."],
        ["Simpan Tune Break untuk Aemeath, supaya bonusnya keluar di gilirannya.", "Save the Tune Break for Aemeath, so the bonus lands during her turn."],
      ],
    }),
    b("Belum punya Mornye?", "No Mornye yet?", "Timnya tetap jalan dengan healer lain. Angka ini dari tabel Kanen untuk tim Aemeath dan Lynae (Maret 2026, versi 3.1), dengan Mornye sebagai 100%.", "The team still works with another healer. These figures come from Kanen's table for Aemeath and Lynae (March 2026, version 3.1), with Mornye as 100%.", {
      ikon: "awal",
      butir: [
        ["Shorekeeper: 81%. Healer pengganti terbaik.", "Shorekeeper: 81%. The best replacement healer."],
        ["Verina: 76%. Karakter standar, jadi lebih mudah didapat.", "Verina: 76%. A standard character, so easier to get."],
        ["Lupa: untuk tim Aemeath, Kanen menaruhnya sebagai pilihan pertama sesudah Mornye (Juli 2026). Tapi dia bukan healer.", "Lupa: for the Aemeath team, Kanen names her as the first choice after Mornye (July 2026). She is not a healer, though."],
      ],
    }),
    b("Siapa pengganti Lynae?", "Who can replace Lynae?", "Tergantung modenya. Kalau kamu sudah punya Lynae, tidak perlu menarik mereka hanya untuk tim ini.", "It depends on the mode. If you already own Lynae, you do not need to pull them just for these teams.", {
      ikon: [["Anna"], ["Denia"], ["Lucilla"], ["Sanhua"]],
      butir: [
        ["Tune Rupture dengan Aemeath: Anna. Kartu rotasi 4.0 menaruh Anna sedikit di atas Lynae.", "Tune Rupture with Aemeath: Anna. The 4.0 rotation cards put Anna slightly ahead of Lynae."],
        ["Tune Strain dengan Qingxiao atau Luuk Herssen: Denia. Ke satu bos selisihnya sekitar 5% untuk Qingxiao dan 15% untuk Luuk, dan lebih terasa melawan banyak musuh.", "Tune Strain with Qingxiao or Luuk Herssen: Denia. Against one boss she is about 5% ahead for Qingxiao and 15% for Luuk, and you feel it more against groups."],
        ["Tim Hiyuki: Lucilla, sekitar 9% di atas Lynae menurut satu hitungan pemain dari Juni.", "Hiyuki's team: Lucilla, about 9% ahead of Lynae by one player's figures from June."],
        ["Akun baru: Sanhua. Karakter 4★ dengan giliran singkat, tapi jauh lebih lemah.", "New accounts: Sanhua. A 4★ who is quick to play, but far weaker."],
      ],
    }),
    b("Lynae sebagai DPS utama", "Lynae as main DPS", "Bisa, tapi cuma kalau kamu memang suka memainkannya. Dia lebih bernilai di belakang DPS lain.", "It works, but only if you really enjoy playing her. She is worth more behind another DPS.", {
      ikon: [["Lynae", "Sanhua", "Mornye"], ["Lynae"], ["Rite of Gilded Revelation", "Celestial Light"]],
      butir: [
        ["Hitungan Alex & Noela Gaming (Januari 2026, versi 3.0): Lynae, Sanhua, dan Mornye memberi sekitar 1,40 juta DMG per putaran. Iuno, Lynae, dan Mornye 1,82 juta.", "Alex & Noela Gaming's figures (January 2026, version 3.0): Lynae, Sanhua and Mornye deal about 1.40 million DMG per rotation. Iuno, Lynae and Mornye deal 1.82 million."],
        ["Di tim itu, 83% DMG datang dari Lynae. Jadi senjata dan Echo-nya harus bagus.", "On that team, 83% of the damage comes from Lynae. So she needs a good weapon and good Echoes."],
        ["Ganti Echo-nya ke Rite of Gilded Revelation ×5 atau Celestial Light ×5. Pact of Neonlight Leap menguatkan orang lain, bukan dia.", "Change her Echoes to Rite of Gilded Revelation ×5 or Celestial Light ×5. Pact of Neonlight Leap powers up someone else, not her."],
      ],
    }),
    b("Senjata khasnya: Spectrum Blaster", "Her signature weapon: Spectrum Blaster", "Bagus karena menguatkan seluruh tim, bukan cuma Lynae.", "It is good because it powers up the whole team, not only Lynae.", {
      butir: [
        ["Di level 90 memberi Crit. Rate 24,3%. Di Rank 1 ada juga ATK 12%, dan 36% Basic Attack DMG selama 4 detik sesudah Intro Skill atau Basic Attack-nya kena.", "At level 90 it gives 24.3% Crit. Rate. At Rank 1 it also gives 12% ATK, and 36% Basic Attack DMG for 4 seconds after her Intro Skill or a Basic Attack hit."],
        ["Tiap tanda Shifting dari Basic Attack-nya memberi tim 8% DMG selama 30 detik, sampai 3 kali. Jadi 24%.", "Each Shifting mark from her Basic Attacks gives the team 8% DMG for 30 seconds, up to 3 times. That makes 24%."],
        ["Banner-nya selalu bersama banner Lynae, jadi sekarang belum bisa didapat.", "Its banner always runs with Lynae's, so you cannot get it right now."],
      ],
      foto: [senjata("Spectrum Blaster", "Spectrum Blaster, Pistols 5★", "Spectrum Blaster, 5★ Pistols")],
    }),
    b("Senjata lain yang bagus", "Other good weapons", "Dua hitungan berbeda, jadi jangan dicampur. Kanen menghitungnya sebagai sub-DPS, Alex & Noela Gaming menghitung DMG Lynae sendiri.", "These are two different sets of figures, so do not mix them. Kanen rates her as a sub-DPS, Alex & Noela Gaming count only Lynae's own damage.", {
      ikon: [["Spectrum Blaster", "Static Mist", "Phasic Homogenizer"], ["Spectrum Blaster", "Phasic Homogenizer", "The Last Dance", "Static Mist"], ["Static Mist"], ["Phasic Homogenizer"]],
      butir: [
        ["Kanen (Januari 2026): Static Mist 100%, Spectrum Blaster 107%, Phasic Homogenizer 98%.", "Kanen (January 2026): Static Mist 100%, Spectrum Blaster 107%, Phasic Homogenizer 98%."],
        ["DMG Lynae (Alex & Noela Gaming, Januari 2026): Spectrum Blaster 100%, Phasic Homogenizer sekitar 92%, The Last Dance sekitar 88%, Static Mist 85%.", "Lynae's damage (Alex & Noela Gaming, January 2026): Spectrum Blaster 100%, Phasic Homogenizer about 92%, The Last Dance about 88%, Static Mist 85%."],
        ["Static Mist: pilih ini untuk support. Energy Regen 12,8%, dan DPS berikutnya mendapat ATK 10% selama 14 detik.", "Static Mist: pick this for support. It has 12.8% Energy Regen, and the next DPS gets 10% ATK for 14 seconds."],
        ["Phasic Homogenizer: pilih ini kalau Crit. Rate-nya sudah cukup. Memberi Crit. DMG 48,6%, dan 20% DMG sesudah ada yang memakai Tune Break.", "Phasic Homogenizer: pick this if she has enough Crit. Rate. It gives 48.6% Crit. DMG, and 20% DMG after anyone uses Tune Break."],
      ],
    }),
    b("Dari mana senjata 5★ itu?", "Where do those 5★ weapons come from?", "Static Mist dan Phasic Homogenizer ada di banner senjata standar, dan di sana kamu memilih sendiri senjatanya.", "Static Mist and Phasic Homogenizer are on the standard weapon banner, where you choose the weapon yourself.", {
      pajang: ["Static Mist", "Phasic Homogenizer"],
      butir: [
        ["Pakai Lustrous Tide. Radiant Tide dan Forging Tide untuk banner limited, jadi jangan dipakai di sini.", "Use Lustrous Tides. Radiant Tides and Forging Tides are for limited banners, so do not spend those here."],
        ["The Last Dance adalah senjata khas Carlotta. Pakai kalau sudah punya, tapi jangan menariknya untuk Lynae.", "The Last Dance is Carlotta's signature weapon. Use it if you own it, but do not pull it for Lynae."],
      ],
    }),
    b("Senjata 4★", "4★ weapons", "Dua pilihan ini disarankan Kuro Games di Resonator Review-nya.", "Kuro Games recommends these two in her Resonator Review.", {
      ikon: "awal",
      butir: [
        ["Solar Flame: memberi Crit. Rate, dan ATK yang bertumpuk saat Basic Attack mengenai musuh. Datang dari jalur berbayar Pioneer Podcast, sejak versi 2.6.", "Solar Flame: gives Crit. Rate, plus ATK that stacks as Basic Attacks hit. It comes from the paid track of the Pioneer Podcast, since version 2.6."],
        ["Relativistic Jet: memberi ATK dan sedikit Resonance Energy tiap memakai Resonance Skill. Lebih mudah didapat dari Convene.", "Relativistic Jet: gives ATK and a little Resonance Energy each time she uses Resonance Skill. It is easier to get, from Convene."],
      ],
    }),
    b("Set Echo utama", "Main Echo set", "Pact of Neonlight Leap ×5 dengan Hyvatia. Set ini pilihan Kuro Games, WW Echoes, Kanen, dan Haruyuki Noheka untuk peran sub-DPS.", "Pact of Neonlight Leap ×5 with Hyvatia. Kuro Games, WW Echoes, Kanen and Haruyuki Noheka all pick this set for her sub-DPS role.", {
      ikon: [["Pact of Neonlight Leap"], ["Lynae"], ["Hyvatia"]],
      butir: [
        ["Sesudah Outro Skill, DPS berikutnya mendapat ATK 15% selama 15 detik, dan sampai 15% lagi dari Tune Break Boost.", "After Outro Skill, the next DPS gets 15% ATK for 15 seconds, and up to 15% more from Tune Break Boost."],
        ["Visual Impact saja sudah memberi 40 Tune Break Boost, atau 12% dari tambahan itu. Jadi pastikan dia keluar sebelum ganti.", "Visual Impact alone gives 40 Tune Break Boost, which is 12% of that extra. So make sure it comes out before you swap."],
        ["Hyvatia: pakai Echo Skill-nya, lalu Outro Skill dalam 15 detik. DPS berikutnya mendapat 10% DMG lagi.", "Hyvatia: use its Echo Skill, then Outro Skill within 15 seconds. The next DPS gets another 10% DMG."],
      ],
    }),
    b("Echo sementara", "Echoes to start with", "Belum punya set-nya? Pakai set support yang biasa dulu.", "No full set yet? Use the usual support set first.", {
      pajang: ["Moonlit Clouds", "Impermanence Heron"],
      butir: [
        ["Moonlit Clouds ×5 dengan Impermanence Heron. DPS berikutnya mendapat ATK 22,5% selama 15 detik.", "Moonlit Clouds ×5 with Impermanence Heron. The next DPS gets 22.5% ATK for 15 seconds."],
        ["Satu set Moonlit Clouds yang bagus bisa dipakai bergantian oleh banyak support, jadi tidak terbuang.", "Many supports can share one good Moonlit Clouds set, so it is never wasted."],
      ],
    }),
    b("Stat Echo", "Echo stats", "Pola COST 4, 3, 3, 1, 1.", "COST pattern 4, 3, 3, 1, 1.", {
      butir: [
        ["COST 4: Crit. Rate atau Crit. DMG, yang masih kurang.", "COST 4: Crit. Rate or Crit. DMG, whichever you lack."],
        ["COST 3: dua Spectro DMG Bonus.", "COST 3: two Spectro DMG Bonus."],
        ["COST 1: dua ATK%.", "COST 1: two ATK%."],
        ["Substat: Energy Regen dulu sampai Liberation-nya siap tiap putaran. Sesudah itu Crit. Rate dan Crit. DMG, ATK%, lalu Basic Attack DMG Bonus.", "Substats: Energy Regen first, until her Liberation is ready every loop. Then Crit. Rate and Crit. DMG, ATK%, and Basic Attack DMG Bonus."],
      ],
    }),
    b("Target stat", "Stat targets", "Angka di layar karakter, di luar pertarungan. Mulai dari yang ringan dulu.", "Numbers on the character screen, outside combat. Aim for the easier set first.", {
      butir: [
        ["Target ringan (Haruyuki Noheka, versi 3.2): ATK 2.000, Crit. Rate 70%, Crit. DMG 200%, Energy Regen 120%.", "Easier target (Haruyuki Noheka, version 3.2): 2,000 ATK, 70% Crit. Rate, 200% Crit. DMG, 120% Energy Regen."],
        ["Target tinggi (WW Echoes, versi 3.7): ATK 2.200, Crit. Rate 70%, Crit. DMG 270%, Energy Regen 130%.", "High target (WW Echoes, version 3.7): 2,200 ATK, 70% Crit. Rate, 270% Crit. DMG, 130% Energy Regen."],
        ["Target tinggi itu dihitung dengan Spectrum Blaster, yang sudah memberi ATK dan Crit. Rate.", "That high target assumes Spectrum Blaster, which already gives ATK and Crit. Rate."],
        ["Besar buff-nya tidak bergantung pada ATK dan Crit. Jadi kalau Echo bagusmu terbatas, cukupkan Energy Regen-nya dulu, lalu beri sisanya ke DPS utama.", "The size of her buffs does not depend on ATK or Crit. So if good Echoes are scarce, get her enough Energy Regen, then give the rest to your main DPS."],
      ],
    }),
    b("Urutan menaikkan skill", "Skill level order", "Urutan dari Haruyuki Noheka dan Alex & Noela Gaming. Forte Circuit paling dulu, karena sekitar 43% DMG-nya dari sana menurut Kanen.", "The order is from Haruyuki Noheka and Alex & Noela Gaming. Forte Circuit comes first: it deals about 43% of her damage by Kanen's figures.", {
      langkah: [
        ["Forte Circuit.", "Forte Circuit."],
        ["Resonance Liberation.", "Resonance Liberation."],
        ["Normal Attack.", "Normal Attack."],
        ["Resonance Skill dan Intro Skill, terakhir.", "Resonance Skill and Intro Skill, last."],
      ],
    }),
    b("Resonance Chain", "Resonance Chain", "Tanpa Resonance Chain dia sudah cukup. Kalau mau lebih, yang kedua paling terasa di tim.", "She is fine with none. If you want more, the second node matters most to the team.", {
      butir: [
        ["Pertama: lompatannya naik 120%, tidak bisa diinterupsi, dan cat di tanah menarik musuh tiap 6 detik. Di luar pertarungan, Overflow-nya terisi sendiri.", "First: her jumps hit 120% harder and cannot be interrupted, and the paint on the ground pulls enemies every 6 seconds. Outside combat, her Overflow refills by itself."],
        ["Kedua: 25% All DMG Amplification untuk Lynae, dan 25% lagi untuk karakter berikutnya lewat Outro Skill.", "Second: 25% All DMG Amplification for Lynae, and another 25% for the next character through Outro Skill."],
        ["Ketiga: Visual Impact dan Iridescent Splash naik 90%. Additive Color juga jadi lebih kuat.", "Third: Visual Impact and Iridescent Splash hit 90% harder. Additive Color gets stronger too."],
        ["Keempat dan kelima: ATK 20%, lalu Resonance Liberation naik 70%. Tambahannya kecil.", "Fourth and fifth: 20% ATK, then Resonance Liberation hits 70% harder. Both add little."],
        ["Keenam: Visual Impact makin kuat, dan dia tetap di Kaleidoscopic Parade sesudah Outro Skill.", "Sixth: Visual Impact gets stronger again, and she stays in Kaleidoscopic Parade after Outro Skill."],
      ],
    }),
    b("Seberapa besar naiknya?", "How much does each node add?", "Hitungan Kanen dari Januari 2026, sebagai sub-DPS, dengan tanpa Resonance Chain sebagai 100%.", "Kanen's figures from January 2026, as a sub-DPS, with no nodes as 100%.", {
      butir: [
        ["Pertama: 102%. Kedua: 115%. Ketiga: 121%.", "First: 102%. Second: 115%. Third: 121%."],
        ["Keempat: 122%. Kelima: 125%. Keenam: 129%.", "Fourth: 122%. Fifth: 125%. Sixth: 129%."],
        ["Jadi lompatan besarnya di yang kedua. Berhenti di yang pertama hampir tidak menambah DMG.", "So the big jump is at the second one. Stopping at the first adds almost no damage."],
      ],
    }),
    b("Senjata khas atau Resonance Chain dulu?", "Signature weapon or Resonance Chain first?", "Senjata dulu, sesuai WW Echoes, lalu Resonance Chain kedua.", "The weapon first, as WW Echoes says, then the second node.", {
      pajang: ["Spectrum Blaster", "Static Mist"],
      butir: [
        ["Dari Static Mist ke Spectrum Blaster naik sekitar 7% menurut Kanen. Resonance Chain pertama cuma sekitar 2%.", "Going from Static Mist to Spectrum Blaster adds about 7% by Kanen's figures. The first node adds only about 2%."],
        ["Kebanyakan akun lebih untung memakai Astrite untuk karakter yang belum ada di timnya, misalnya Mornye.", "Most accounts gain more by spending Astrite on a character the team still lacks, such as Mornye."],
      ],
    }),
    b("Melawan banyak musuh", "Fighting groups", "Ini kelemahannya. Lompatan keduanya menarik musuh yang dekat, tapi tidak cukup untuk mengumpulkan satu gerombolan.", "This is her weak spot. Her second jump pulls in enemies close by, but not enough to gather a whole crowd.", {
      butir: [
        ["Di Whimpering Wastes, Denia lebih cocok untuk tim Qingxiao dan Luuk Herssen.", "In Whimpering Wastes, Denia fits Qingxiao and Luuk Herssen teams better."],
        ["Tetap memakai Lynae? Berdiri di tengah musuh sebelum melompat, supaya lompatan kedua mengenai sebanyak mungkin.", "Using Lynae anyway? Stand in the middle of the enemies before you jump, so the second jump catches as many as possible."],
      ],
    }),
    b("Cocok untuk Endstate Matrix?", "Is she good in Endstate Matrix?", "Ya. Bosnya datang satu per satu, dan melawan satu musuh memang kekuatannya.", "Yes. Bosses come one at a time there, and a single target is what she does best.", {
      ikon: [["Aemeath", "Lynae", "Mornye"], ["Iuno", "Lynae", "Mornye"], ["Hyvatia"]],
      butir: [
        ["Bersama Aemeath dan Mornye, pilih Power Circuit Tune Break. Totalnya 55%, menurut WiseSam.", "With Aemeath and Mornye, pick the Tune Break Power Circuit. WiseSam puts the total at 55%."],
        ["Bersama Iuno dan Mornye, seorang pemain mencatat 7.063 poin di siklus 4.0.", "With Iuno and Mornye, one player scored 7,063 points in the 4.0 cycle."],
        ["Di siklus 4.0, Hyvatia tahan terhadap DMG Spectro, jadi serangan Lynae sendiri lebih lemah di sana. Mode Tune Rupture bersama Aemeath tetap bagus, karena Hyvatia menerima DMG Tune Rupture 100% lebih besar.", "In the 4.0 cycle, Hyvatia resists Spectro DMG, so Lynae's own hits are weaker there. Tune Rupture mode with Aemeath is still good, because Hyvatia takes 100% more Tune Rupture DMG."],
      ],
    }),
    b("Untuk jelajah map", "For exploring the map", "Dia berguna di luar pertarungan juga. Sepatu rodanya cepat dan tidak langsung memulai pertarungan.", "She is useful outside combat too. Her skates are fast and do not start a fight by themselves.", {
      butir: [
        ["Di luar pertarungan: isi Overflow, tahan Basic Attack, lalu terus bergerak. Dengan 120 Lumiflow dia meluncur lebih cepat lagi, tapi memakai 10 STA per detik.", "Outside combat: fill Overflow, hold Basic Attack, then keep moving. At 120 Lumiflow she skates even faster, but uses 10 STA per second."],
        ["Jangan berhenti lama. Lumiflow berkurang 20% per detik kalau dia diam.", "Do not stop for long. Lumiflow drops by 20% per second while she stands still."],
        ["Saat meluncur, tekan Dodge tanpa arah untuk menyamar selama 15 detik dan lewat dekat musuh. Penyamarannya hilang kalau kamu memakai skill, berinteraksi, atau ganti karakter.", "While skating, press Dodge without a direction to camouflage her for 15 seconds and pass close to enemies. It ends if you use a skill, interact with something or swap."],
        ["Selama Lynae ada di tim, Energy Tank motor bertambah 600 poin.", "With Lynae on the team, the motorbike's Energy Tank grows by 600 points."],
      ],
    }),
    b("Resonance Skill di dua mode", "Resonance Skill in both modes", "Satu tombol dengan dua serangan. Cooldown-nya dipakai bersama, 6 detik.", "One button, two attacks. They share one cooldown of 6 seconds.", {
      butir: [
        ["Sebelum meluncur: Lynae-Style Palettes, yang mengisi Overflow.", "Before skating: Lynae-Style Palettes, which fills Overflow."],
        ["Saat meluncur di tanah: Additive Color, serangan biasa yang tidak mengisi Overflow.", "While skating on the ground: Additive Color, a plain attack that fills no Overflow."],
        ["Jangan ditahan saat meluncur. Menahannya mengakhiri Kaleidoscopic Parade, dan semua Lumiflow hilang.", "Do not hold it while skating. Holding it ends Kaleidoscopic Parade, and all Lumiflow is lost."],
      ],
      foto: [v("lynae-additive", "Additive Color saat meluncur", "Additive Color while skating")],
    }),
    b("Kesalahan yang sering terjadi", "Common mistakes", "Kalau timnya terasa lemah, cek lima hal ini dulu.", "If the team feels weak, check these five things first.", {
      butir: [
        ["Melepas Basic Attack terlalu cepat. Tahan sampai Overflow habis.", "Letting go of Basic Attack too early. Hold it until Overflow runs out."],
        ["Menekan Jump bertubi-tubi sampai lompatannya melewati bos.", "Mashing Jump until she flies past the boss."],
        ["Ganti karakter sebelum Visual Impact, jadi tim kehilangan 40 Tune Break Boost.", "Swapping before Visual Impact, so the team loses 40 Tune Break Boost."],
        ["Memakai Outro Skill ke healer, bukan ke DPS utama.", "Using Outro Skill into the healer instead of the main DPS."],
        ["Mode Lynae berbeda dengan DPS utamanya.", "Lynae is in a different mode from the main DPS."],
      ],
    }),
    b("Bahan level dan skill", "Ascension and skill materials", "Untuk level 1 sampai 90 dan semua skill sampai 10. Kamu bisa mencicilnya sebelum banner-nya kembali.", "For level 1 to 90 and every skill to 10. You can collect these before her banner returns.", {
      ikon: "teks",
      butir: [
        ["Level: Suncoveter's Reach ×46 dan Rimewisp ×60.", "Levels: Suncoveter's Reach ×46 and Rimewisp ×60."],
        ["Skill: Dreamless Feather ×26, dari bos mingguan.", "Skills: Dreamless Feather ×26, from a weekly boss."],
        ["Exoswarm Core untuk level dan skill: LF ×29, MF ×40, HF ×52, FF ×61.", "Exoswarm Core for levels and skills: LF ×29, MF ×40, HF ×52, FF ×61."],
        ["Untuk skill juga: Incomplete Combustor ×25, Aftertune Combustor ×28, Remnant Combustor ×55, Reverb Combustor ×67.", "Also for skills: Incomplete Combustor ×25, Aftertune Combustor ×28, Remnant Combustor ×55, Reverb Combustor ×67."],
        ["Shell Credit sekitar 3,05 juta untuk semuanya.", "About 3.05 million Shell Credits for everything."],
      ],
    }),
    b("Tempat mencari bahan dan Echo-nya", "Where to farm materials and Echoes", "Mulai dari bos Hyvatia. Dia memberi bahan level dan Echo utamanya sekaligus.", "Start with the boss Hyvatia. It gives both her level material and her main Echo.", {
      ikon: "teks",
      butir: [
        ["Suncoveter's Reach: bos Hyvatia di Starward Riseway, tenggara Roya Frostlands.", "Suncoveter's Reach: the boss Hyvatia in Starward Riseway, in the southeast of the Roya Frostlands."],
        ["Rimewisp: sekitar 50 bisa dipetik di Etching Plains, Rebirth Uplands, dan Starward Riseway. Branch of Resonmedical Science di Startorch Academy menjual 15 per minggu, masing-masing 3.000 Shell Credit.", "Rimewisp: about 50 can be picked in Etching Plains, Rebirth Uplands and Starward Riseway. The Branch of Resonmedical Science in Startorch Academy sells 15 per week, at 3,000 Shell Credits each."],
        ["Dreamless Feather: bos mingguan Dreamless di Statue of the Crownless, Norfall Barrens, Huanglong.", "Dreamless Feather: the weekly boss Dreamless at the Statue of the Crownless, Norfall Barrens, Huanglong."],
        ["Incomplete Combustor dan tingkat di atasnya: Forgery Challenge Lesson in Embers di Stagnant Run, bagian barat Roya Frostlands.", "Incomplete Combustor and its higher tiers: the Forgery Challenge Lesson in Embers in Stagnant Run, in the west of the Roya Frostlands."],
        ["Exoswarm Core: musuh di sekitar Spacetrek Observatory. Synth Armament Crafting Bay juga menjual 60 LF dan 20 MF, sekali saja.", "Exoswarm Core: enemies around Spacetrek Observatory. The Synth Armament Crafting Bay also sells 60 LF and 20 MF, one time only."],
      ],
    }),
  ],
};

export const lynae = halaman("lynae", "Lynae", isi, {
  judul: n("Lynae di Wuthering Waves", "Wuthering Waves Lynae Guide"),
  topik: n("Build, Rotasi & Tim", "Build, Rotation & Teams"),
  kartu: n("Rotasi mudah, pilihan mode, tim Mornye, dan senjata murah", "The easy rotation, which mode, Mornye teams, cheap weapons"),
  ringkas: n("Kuasai satu rotasi mudah, pilih mode yang benar, lalu cari tim, senjata, dan Echo yang cocok.", "Learn one easy rotation, set the right mode, then find the right team, weapon and Echoes."),
  utama: { posisi: "50% 30%", id: "Lynae, Spectro 5★, rilis di versi 3.0", en: "Lynae, 5★ Spectro, from Version 3.0" },
  fakta: [
    [n("Peran", "Role"), n("Sub-DPS yang menguatkan DPS utama", "Sub-DPS who powers up the main DPS")],
    [n("Attribute dan senjata", "Attribute and weapon"), n("Spectro, Pistols", "Spectro, Pistols")],
    [n("Mode", "Mode"), n("Tune Rupture. Tune Strain untuk Qingxiao dan Luuk Herssen", "Tune Rupture. Tune Strain for Qingxiao and Luuk Herssen")],
    [n("Senjata", "Weapon"), n("Spectrum Blaster. Gantinya Static Mist", "Spectrum Blaster. Static Mist as the substitute")],
    [n("Echo", "Echoes"), n("Pact of Neonlight Leap ×5 dengan Hyvatia", "Pact of Neonlight Leap ×5 with Hyvatia")],
    [n("Target", "Targets"), n("ATK 2.200, Crit. Rate 70%, Crit. DMG 270%, Energy Regen 130%", "2,200 ATK, 70% Crit. Rate, 270% Crit. DMG, 130% Energy Regen")],
    [n("Tim terbaik", "Best team"), n("Aemeath dan Mornye", "Aemeath and Mornye")],
    [n("Banner", "Banner"), n("Terakhir sampai 11 November 2026. Belum ada tanggal kembali", "Last one ended on 11 November 2026. No return date yet")],
  ],
});
