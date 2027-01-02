// Wuthering Waves: halaman topik Cartethyia (/panduan/cartethyia/). Skill dari profil resminya (2755, Juni 2025), saran Echo, senjata, dan tim dari Resonator Review resminya (4918, Juni 2026),
// tanggal banner dari pengumuman banner versi 2.4, 3.0, dan 3.4 (3860 dan 3861). Angka skill dari wiki komunitas (wutheringwaves.fandom.com, Cartethyia/Combat, halaman senjata, Echo, dan bahannya).
// Build, rotasi, dan tim dari panduan pemain di Discord resmi, Juni 2025 sampai Juli 2026, ditambah chat akhir Desember 2026. Hitungan dan kesimpulan kami sendiri ditandai di teksnya.
import { b, halaman, n, senjata, v } from "./wuwa-topik-alat.mjs";

const isi = {
  judul: n("Cartethyia di Wuthering Waves", "Cartethyia in Wuthering Waves"),
  ket: n(
    "Cartethyia adalah DPS utama Aero yang DMG-nya dihitung dari HP, bukan ATK. Dia mengumpulkan tiga pedang, berubah menjadi Fleurdelys, lalu menutup gilirannya dengan satu tebasan besar. Halaman ini menjelaskan rotasi mudahnya, cara menjaga stack Aero Erosion, build yang tepat, dan timnya dengan atau tanpa Ciaccona.",
    "Cartethyia is an Aero main DPS whose damage is based on HP, not ATK. She collects three swords, turns into Fleurdelys, then ends her turn with one huge slash. This page covers her easy rotation, how to keep Aero Erosion stacks up, the right build, and her teams with or without Ciaccona."
  ),
  baris: [
    b("Apakah Cartethyia bisa didapat sekarang?", "Can you get Cartethyia right now?", "Tidak dari banner biasa. Banner terakhirnya selesai 9 Juli 2026, dan tanggal kembalinya belum diumumkan.", "Not from a regular banner. Her last one ended on 9 July 2026, and no return date has been announced.", {
      butir: [
        ["Banner pertama: Dance in the Storm's Wake, 12 Juni sampai 3 Juli 2025, di versi 2.4.", "First banner: Dance in the Storm's Wake, 12 June to 3 July 2025, in version 2.4."],
        ["Banner kedua: 25 Desember 2025 sampai 15 Januari 2026, di versi 3.0.", "Second banner: 25 December 2025 to 15 January 2026, in version 3.0."],
        ["Banner ketiga: 18 Juni sampai 9 Juli 2026, di versi 3.4.", "Third banner: 18 June to 9 July 2026, in version 3.4."],
        ["Akun baru punya jalan lain: New Voyage Convene. Menurut daftar dari pemain, Cartethyia termasuk pilihannya.", "New accounts have another way: New Voyage Convene. Going by players' lists, Cartethyia is one of the choices."],
      ],
    }),
    b("Pemula: pilih dia di New Voyage Convene?", "New players: pick her in New Voyage Convene?", "Hanya kalau kamu memang ingin membangun tim Aero dan berniat menarik Ciaccona nanti. Dari banner itu kamu cuma mendapat satu karakter.", "Only if you really want to build an Aero team and plan to pull Ciaccona later. You get just one character from that banner.", {
      ikon: [["Phrolova", "Iuno", "Augusta"], ["Cartethyia"], []],
      butir: [
        ["A Silent Grantbeat (Juli 2026) tidak menyarankannya untuk pemula. Pilihannya: Phrolova, Iuno, atau Augusta.", "A Silent Grantbeat (July 2026) does not recommend her for beginners. Their picks are Phrolova, Iuno or Augusta."],
        ["Seorang pemain di Discord resmi menilai dia cukup untuk cerita dan eksplorasi, bahkan tanpa tim khusus. Beberapa pemain lain tetap tidak menyarankannya.", "One player on the official Discord finds her fine for the story and exploring, even without a special team. Several others still advise against her."],
        ["Saran kami: kalau kamu suka karakternya, ambil. Tim awalnya gratis atau 4★, lihat bagian Sanhua di bawah.", "Our advice: if you like her, take her. Her starter team is free or 4★, see the Sanhua section below."],
      ],
    }),
    b("Apakah dia layak ditarik saat kembali?", "Is she worth pulling when she returns?", "Ya, kalau kamu punya Ciaccona atau mau menarik keduanya. Tanpa Ciaccona dia tetap bisa dipakai, tapi jauh lebih lemah.", "Yes, if you have Ciaccona or want to pull both. She still works without Ciaccona, but is a lot weaker.", {
      butir: [
        ["WW Echoes (versi 3.4) sangat menyarankannya untuk siapa saja yang ingin tim Aero Erosion.", "WW Echoes (version 3.4) highly recommends her for anyone who wants an Aero Erosion team."],
        ["Sudah punya beberapa DPS yang lebih baru? Tidak mendesak. Di chat akhir Desember 2026 pendapat pemain terbelah.", "Already own several newer DPS characters? Not urgent. In late December 2026, players in chat were split on her."],
        ["Kamu tidak perlu S1 atau lebih. S0 sudah cukup.", "You do not need S1 or higher. S0 is enough."],
      ],
    }),
    b("Cara kerjanya dalam satu kalimat", "How she works in one sentence", "Kumpulkan tiga pedang sebagai Cartethyia, ambil semuanya dengan serangan menukik, berubah menjadi Fleurdelys, kumpulkan 120 Conviction, lalu tekan Resonance Liberation lagi.", "Collect three swords as Cartethyia, pick them all up with a plunge attack, turn into Fleurdelys, build 120 Conviction, then press Resonance Liberation again.", {
      butir: [
        ["Cartethyia: wujud kecilnya. Tugasnya menyiapkan pedang dan stack Aero Erosion.", "Cartethyia: her small form. Her job is to set up the swords and Aero Erosion stacks."],
        ["Fleurdelys: wujud dewasanya. Di sinilah sebagian besar DMG-nya.", "Fleurdelys: her adult form. This is where most of her damage is."],
      ],
    }),
    b("Rotasi mudah", "The easy rotation", "Dari WW Echoes, untuk tim dengan Ciaccona atau Sanhua. Tim Phoebe punya urutan sendiri yang lebih panjang.", "From WW Echoes, for the teams with Ciaccona or Sanhua. The Phoebe team has its own, longer order.", {
      langkah: [
        ["Masuk dengan Intro Skill. Pedang biru muncul.", "Enter with Intro Skill. The blue sword appears."],
        ["Basic Attack sampai tahap 4. Pedang hijau muncul.", "Basic Attack up to stage 4. The green sword appears."],
        ["Resonance Skill. Pedang ungu muncul.", "Resonance Skill. The purple sword appears."],
        ["Lompat, lalu Basic Attack untuk menukik. Ketiga pedang terambil.", "Jump, then Basic Attack to plunge. All three swords are picked up."],
        ["Echo Skill, lalu Resonance Liberation. Sekarang kamu Fleurdelys.", "Echo Skill, then Resonance Liberation. You are now Fleurdelys."],
        ["5 Basic Attack, sebanyak 2 kali.", "5 Basic Attacks, 2 times."],
        ["Resonance Skill 2 kali.", "Resonance Skill 2 times."],
        ["Conviction sudah 120? Tekan Resonance Liberation lagi.", "Conviction at 120? Press Resonance Liberation again."],
      ],
    }),
    b("Hemat satu Basic Attack", "Save one Basic Attack", "Tekan Basic Attack segera sesudah Intro Skill, dan rangkaiannya langsung mulai dari tahap 2. Jadi 3 kali tekan sudah cukup untuk pedang hijau.", "Press Basic Attack right after Intro Skill, and the combo starts at stage 2. So 3 presses are enough for the green sword.", {
      foto: [v("cartethyia-basic", "Empat Basic Attack Cartethyia", "Cartethyia's four Basic Attacks")],
      butir: [
        ["Yang penting tahap 4 keluar. Tahap itu yang memberi pedang hijau dan 1 stack Aero Erosion.", "What matters is reaching stage 4. That one gives the green sword and 1 Aero Erosion stack."],
        ["Hal yang sama berlaku sesudah serangan menukik.", "The same goes for after her plunge attack."],
      ],
    }),
    b("Tiga pedang: dari mana asalnya?", "Three swords: where do they come from?", "Tiap pedang bertahan 20 detik, dan cuma bisa ada satu dari tiap warna. Cara di bawah ini juga memberi stack Aero Erosion, kecuali Heavy Attack.", "Each sword lasts 20 seconds, and you can only have one of each color. The ways below also add Aero Erosion stacks, except for Heavy Attack.", {
      butir: [
        ["Hijau, Sword of Divinity's Shadow: Basic Attack tahap 4. Aero Erosion +1.", "Green, Sword of Divinity's Shadow: Basic Attack stage 4. Aero Erosion +1."],
        ["Biru, Sword of Discord's Shadow: Intro Skill, Aero Erosion +2. Heavy Attack juga bisa.", "Blue, Sword of Discord's Shadow: Intro Skill, Aero Erosion +2. Heavy Attack works too."],
        ["Ungu, Sword of Virtue's Shadow: Resonance Skill. Aero Erosion +2.", "Purple, Sword of Virtue's Shadow: Resonance Skill. Aero Erosion +2."],
      ],
    }),
    b("Apa yang diberikan tiap pedang?", "What does each sword give?", "Efeknya baru terasa saat kamu menjadi Fleurdelys. Jadi ambil ketiganya sebelum menekan Resonance Liberation.", "You only feel the effects once you are Fleurdelys. So pick up all three before pressing Resonance Liberation.", {
      butir: [
        ["Hijau: DMG Aero Erosion di dekat Fleurdelys naik 50% (Amplification), dan jedanya jadi setengah.", "Green: Aero Erosion damage near Fleurdelys is Amplified by 50%, and its interval is halved."],
        ["Biru: beberapa serangan Fleurdelys menyamakan stack Aero Erosion semua musuh di dekatnya dengan yang tertinggi. Paling berguna lawan banyak musuh.", "Blue: some of Fleurdelys' attacks raise every nearby enemy to the highest Aero Erosion stack count among them. Most useful against groups."],
        ["Ungu: Fleurdelys lebih sulit diinterupsi, dan Basic Attack tahap 4 membuat medan yang menahan musuh.", "Purple: Fleurdelys is harder to interrupt, and her Basic Attack stage 4 makes a field that holds enemies in place."],
        ["Ketiganya hilang saat wujud Fleurdelys berakhir. Giliran berikutnya kamu kumpulkan lagi.", "All three are gone when her Fleurdelys state ends. You collect them again next turn."],
      ],
    }),
    b("Ambil pedangnya dengan serangan menukik", "Pick up the swords with a plunge", "Lompat, lalu Basic Attack. Makin banyak pedang yang terambil, makin besar DMG-nya.", "Jump, then Basic Attack. The more swords you pick up, the harder it hits.", {
      foto: [v("cartethyia-three-swords", "Ketiga pedang diambil sekaligus", "All three swords picked up at once")],
      butir: [
        ["1 pedang: 5,65% dari HP, di level 10.", "1 sword: 5.65% of HP, at level 10."],
        ["2 pedang: sekitar 9,9%.", "2 swords: about 9.9%."],
        ["3 pedang: sekitar 33,9%. Karena itu tunggu sampai ketiganya ada.", "3 swords: about 33.9%. That is why you wait for all three."],
        ["Gerakan ini memakai 30 STA. Kalau STA habis karena berlari atau menghindar, kamu tidak bisa menukik.", "The move costs 30 STA. If you ran out from sprinting or dodging, you cannot plunge."],
      ],
    }),
    b("Masuk tanpa Intro Skill?", "Entered without Intro Skill?", "Pakai Heavy Attack untuk pedang birunya. Ini yang biasanya kamu butuhkan kalau Cartethyia membuka pertarungan.", "Use Heavy Attack to get the blue sword. You usually need this when Cartethyia opens the fight.", {
      foto: [v("cartethyia-heavy", "Heavy Attack memanggil pedang biru", "Heavy Attack calls the blue sword")],
      butir: [
        ["Memakai 20 STA, dan bisa dilakukan di udara.", "It costs 20 STA, and can be done in mid-air."],
        ["Tidak memberi Aero Erosion. Jadi kamu mulai dengan 2 stack lebih sedikit.", "It adds no Aero Erosion. So you start with 2 fewer stacks."],
      ],
    }),
    b("Resonance Skill-nya", "Her Resonance Skill", "Memberi pedang ungu dan 2 stack Aero Erosion. Bisa dipakai di udara, dengan cooldown 14 detik.", "Gives the purple sword and 2 Aero Erosion stacks. It works in mid-air, and has a 14-second cooldown.", {
      foto: [v("cartethyia-skill", "Resonance Skill memanggil pedang ungu", "Resonance Skill calls the purple sword")],
      butir: [
        ["DMG-nya dihitung sebagai Basic Attack DMG, bukan Resonance Skill DMG.", "Its damage counts as Basic Attack DMG, not Resonance Skill DMG."],
        ["Pakai sedini mungkin di gilirannya. Dengan begitu kamu bisa memakainya lagi lebih cepat.", "Use it as early as you can in her turn. That way it comes back sooner."],
      ],
    }),
    b("Intro Skill-nya", "Her Intro Skill", "Memberi pedang biru dan 2 stack Aero Erosion tanpa memakai STA. Pastikan karakter sebelumnya keluar dengan Concerto Energy penuh.", "Gives the blue sword and 2 Aero Erosion stacks without costing STA. Make sure the character before her leaves with full Concerto Energy.", {
      foto: [v("cartethyia-intro", "Intro Skill: Sword to Mark Tide's Trace", "Intro Skill: Sword to Mark Tide's Trace")],
      butir: [
        ["Lanjutkan segera dengan Basic Attack, supaya rangkaiannya mulai dari tahap 2.", "Follow up with Basic Attack right away, so the combo starts at stage 2."],
        ["Kalau dia keluar sebagai Fleurdelys, Intro Skill berikutnya milik Fleurdelys. Yang itu memberi Conviction, bukan pedang.", "If she left as Fleurdelys, her next Intro Skill is Fleurdelys' own. That one gives Conviction, not a sword."],
      ],
    }),
    b("Resonance Liberation pertama: berubah jadi Fleurdelys", "First Resonance Liberation: turn into Fleurdelys", "A Knight's Heartfelt Prayers memulai Manifest selama 12 detik. Selama itu kamu mengumpulkan Conviction.", "A Knight's Heartfelt Prayers starts Manifest for 12 seconds. You build Conviction during that time.", {
      butir: [
        ["Butuh 125 Resonance Energy, dan cooldown-nya 20 detik.", "It costs 125 Resonance Energy, and its cooldown is 20 seconds."],
        ["HP-nya turun ke 50%. Kalau HP-nya sudah di bawah itu, tidak berkurang lagi.", "Her HP drops to 50%. If it is already below that, she loses nothing more."],
        ["Conviction selalu mulai lagi dari 0.", "Conviction always starts again from 0."],
        ["Bisa ditekan di udara.", "You can press it in mid-air."],
      ],
    }),
    b("Basic Attack Fleurdelys", "Fleurdelys' Basic Attack", "Rangkaian lima tahap. Tahap 5 adalah yang terbesar: 36% dari HP di level 10.", "A five-stage combo. Stage 5 is the big one: 36% of HP at level 10.", {
      foto: [v("fleurdelys-basic", "Lima Basic Attack Fleurdelys", "Fleurdelys' five Basic Attacks")],
      butir: [
        ["Tahap 5 juga langsung memicu DMG Aero Erosion sekali, dan memakai 1 stack.", "Stage 5 also triggers Aero Erosion damage once right away, and uses up 1 stack."],
        ["Jangan berhenti di tahap 3 atau 4. Kamu kehilangan pukulan terbaiknya.", "Do not stop at stage 3 or 4. You would miss the best hit."],
      ],
    }),
    b("Resonance Skill Fleurdelys: tekan dua kali", "Fleurdelys' Resonance Skill: press it twice", "Tekanan pertama menarik musuh, tekanan kedua memukul mereka. Keduanya bisa dipakai di udara.", "The first press pulls enemies in, the second one hits them. Both work in mid-air.", {
      foto: [v("fleurdelys-skill", "Medan di tanah, lalu pedang dari atas", "A field on the ground, then a sword from above")],
      butir: [
        ["Tekanan kedua juga memicu DMG Aero Erosion sekali, dan memakai 1 stack.", "The second press also triggers Aero Erosion damage once, and uses up 1 stack."],
        ["Jangan ganti karakter di antaranya. Tekanan kedua hilang, dan cooldown-nya langsung berjalan.", "Do not swap in between. The second press is lost, and the cooldown starts."],
        ["Sesudahnya, Basic Attack langsung lanjut ke tahap 3.", "After it, your Basic Attack goes straight to stage 3."],
      ],
    }),
    b("Resonance Liberation kedua: tebasan penutup", "Second Resonance Liberation: the finisher", "Blade of Howling Squall keluar kalau Conviction sudah 120. Besarnya sekitar 91,8% dari HP di level 10, sebelum bonus stack.", "Blade of Howling Squall comes out once Conviction is at 120. It deals about 91.8% of HP at level 10, before the stack bonus.", {
      foto: [v("cartethyia-final", "Blade of Howling Squall", "Blade of Howling Squall")],
      butir: [
        ["Tiap stack Aero Erosion di musuh menambah 20% DMG, sampai 5 stack.", "Each Aero Erosion stack on the target adds 20% damage, up to 5 stacks."],
        ["Semua stack di musuh itu hilang sesudahnya.", "All of that target's stacks are gone afterwards."],
        ["HP-nya kembali sebanyak 50% dari HP maksimal.", "She gets back 50% of her max HP."],
        ["Wujud Fleurdelys berakhir, dan giliran Cartethyia selesai.", "Her Fleurdelys state ends, and so does Cartethyia's turn."],
      ],
    }),
    b("Kenapa tebasannya tidak keluar?", "Why did the finisher not come out?", "Conviction-nya belum 120. Kalau ditekan sebelum itu, tombol yang sama cuma mengembalikanmu ke Cartethyia.", "Conviction was not at 120 yet. Pressed before that, the same button just turns you back into Cartethyia.", {
      butir: [
        ["Tenang, waktu Manifest berhenti selama kamu jadi Cartethyia.", "Don't worry, the Manifest timer is paused while you are Cartethyia."],
        ["Tekan Resonance Liberation lagi untuk kembali. Kali ini gratis.", "Press Resonance Liberation again to go back. This time it is free."],
        ["Ada jeda 1,5 detik sebelum bisa berganti lagi.", "There is a 1.5-second wait before you can switch again."],
      ],
    }),
    b("Apa itu Aero Erosion?", "What is Aero Erosion?", "Efek Aero yang menempel di musuh dan memukul terus dengan sendirinya. Makin banyak stack-nya, makin sakit.", "An Aero effect that sticks to enemies and keeps hitting them on its own. The more stacks, the more it hurts.", {
      butir: [
        ["Batas biasanya 3 stack. Aero Rover atau Chisa bisa menaikkannya jadi 6.", "The normal limit is 3 stacks. Aero Rover or Chisa can raise it to 6."],
        ["Menurut Kanen, DMG Aero Erosion tidak bisa Crit.", "According to Kanen, Aero Erosion damage cannot Crit."],
        ["Untuk Cartethyia, DMG-nya sendiri bukan yang terpenting. Yang penting jumlah stack-nya.", "For Cartethyia, its own damage is not the main point. The number of stacks is."],
      ],
    }),
    b("Kenapa jumlah stack begitu penting?", "Why does the stack count matter so much?", "Dua bonus bergantung padanya: satu untuk semua serangannya, satu lagi untuk tebasan penutupnya.", "Two bonuses depend on it: one for all of her attacks, and one for her finisher.", {
      butir: [
        ["1 sampai 3 stack: musuh menerima 30% lebih banyak DMG darinya. Ini dari Inherent Skill.", "1 to 3 stacks: the target takes 30% more damage from her. This comes from an Inherent Skill."],
        ["4 stack: 40%. Lalu 5 stack: 50%, dan 6 stack: 60%.", "4 stacks: 40%. Then 5 stacks: 50%, and 6 stacks: 60%."],
        ["Tebasan penutup: 20% lagi per stack, paling banyak 100% di 5 stack.", "The finisher: another 20% per stack, up to 100% at 5 stacks."],
        ["Contoh dari satu panduan di versi 2.4: 219 ribu dengan 2 stack, 381 ribu dengan 6 stack.", "An example from one version 2.4 guide: 219 thousand with 2 stacks, 381 thousand with 6 stacks."],
      ],
    }),
    b("Serangan mana yang memakai stack?", "Which attacks use up stacks?", "Tiga serangan Fleurdelys masing-masing memakai 1 stack. Dengan Ciaccona kamu tidak perlu memikirkannya.", "Three of Fleurdelys' attacks use up 1 stack each. With Ciaccona you do not need to think about it.", {
      butir: [
        ["Basic Attack tahap 5.", "Basic Attack stage 5."],
        ["Serangan udara tahap 2.", "Mid-air Attack stage 2."],
        ["Tekanan kedua Resonance Skill.", "The second press of Resonance Skill."],
      ],
    }),
    b("Tanpa Ciaccona: isi ulang stack sebelum tebasan", "No Ciaccona: refill stacks before the finisher", "Lihat jumlah stack di musuh sebelum menekan Resonance Liberation kedua. Kalau tinggal sedikit, kembali dulu ke Cartethyia.", "Check the stack count on the enemy before your second Resonance Liberation. If it is low, go back to Cartethyia first.", {
      langkah: [
        ["Selagi Conviction di bawah 120, tekan Resonance Liberation untuk kembali ke Cartethyia.", "While Conviction is below 120, press Resonance Liberation to go back to Cartethyia."],
        ["Kalau Resonance Skill-nya sudah siap, pakai. Stack +2.", "If her Resonance Skill is ready, use it. Stacks +2."],
        ["Kembali jadi Fleurdelys, penuhi Conviction, lalu tebas.", "Turn back into Fleurdelys, fill up Conviction, then finish."],
      ],
    }),
    b("HP-nya turun terus. Apakah perlu healer?", "Her HP keeps dropping. Do you need a healer?", "Tidak wajib. Tebasan penutupnya mengembalikan 50% HP, dan Aero Rover atau Chisa di timnya juga menyembuhkan.", "Not strictly. Her finisher gives back 50% HP, and the Aero Rover or Chisa on her team heals as well.", {
      butir: [
        ["Paling rawan selama 12 detik sebagai Fleurdelys. Menghindar tetap lebih penting daripada menyelesaikan rangkaian.", "She is most at risk in those 12 seconds as Fleurdelys. Dodging still matters more than finishing a combo."],
        ["Inherent Skill-nya menaikkan penyembuhan yang diterima anggota tim lain sebesar 20%, tapi tidak untuk dirinya sendiri.", "Her Inherent Skill raises the healing her teammates receive by 20%, but not her own."],
      ],
    }),
    b("Outro Skill-nya", "Her Outro Skill", "Karakter aktif lain mendapat 17,5% Aero DMG Amplification selama 20 detik, tapi cuma ke musuh yang punya Negative Status.", "Other active characters gain 17.5% Aero DMG Amplification for 20 seconds, but only against enemies with a Negative Status.", {
      butir: [
        ["Aero Erosion termasuk Negative Status. Tapi tebasan penutup menghapusnya, jadi karakter berikutnya perlu memasangnya lagi dulu.", "Aero Erosion is a Negative Status. Her finisher removes it, though, so the next character has to put it back first."],
        ["Bonus ini kecil untuk timnya. Jangan menunda keluar cuma demi Outro Skill.", "This is a small bonus for her team. Do not stay longer just for the Outro Skill."],
      ],
    }),
    b("Rotasi lanjutan: serangan udara", "Advanced rotation: mid-air attacks", "Dari Kanen. Resonance Skill di udara mengulang rangkaian udaranya, jadi serangan udara tahap 2 keluar dua kali. Hitungan kami, urutan ini memakai 4 stack, jadi paling aman dengan Ciaccona.", "From Kanen. Using Resonance Skill in the air restarts the mid-air combo, so Mid-air Attack stage 2 comes out twice. By our count this uses up 4 stacks, so it is safest with Ciaccona.", {
      langkah: [
        ["Kumpulkan ketiga pedang, lalu menukik.", "Collect all three swords, then plunge."],
        ["Lompat, lalu Resonance Liberation di udara.", "Jump, then Resonance Liberation in mid-air."],
        ["2 Basic Attack di udara, lalu Resonance Skill.", "2 Basic Attacks in mid-air, then Resonance Skill."],
        ["2 Basic Attack di udara lagi, lalu Resonance Skill lagi.", "2 more Basic Attacks in mid-air, then Resonance Skill again."],
        ["Basic Attack tahap 3 sampai 5, lalu tebasan penutup.", "Basic Attack stages 3 to 5, then the finisher."],
      ],
    }),
    b("Target stat", "Stat targets", "Kejar Crit dulu. HP sebagian besar sudah datang dari stat utama Echo dan senjatanya.", "Go for Crit first. Most of your HP already comes from Echo main stats and her weapon.", {
      butir: [
        ["Crit. Rate: 70%, tanpa menghitung bonus set-nya.", "Crit. Rate: 70%, not counting her set bonus."],
        ["Crit. DMG: 260%.", "Crit. DMG: 260%."],
        ["HP: 45.000 sampai 50.000 dengan Defier's Thorn. Dengan senjata lain angkanya jauh lebih rendah, dan itu wajar.", "HP: 45,000 to 50,000 with Defier's Thorn. It is much lower with other weapons, and that is normal."],
        ["Energy Regen: 115 sampai 130%.", "Energy Regen: 115 to 130%."],
      ],
    }),
    b("Hati-hati: Crit. Rate bisa kelebihan", "Careful: you can have too much Crit. Rate", "Set Windward Pilgrimage memberi 10% Crit. Rate di pertarungan. Jadi lebih dari 90% di layar karakter terbuang.", "The Windward Pilgrimage set gives 10% Crit. Rate in combat. So anything above 90% on the character screen is wasted.", {
      butir: [
        ["Ini mudah terjadi dengan Emerald of Genesis atau Red Spring, karena keduanya memberi Crit. Rate.", "This happens easily with Emerald of Genesis or Red Spring, because both give Crit. Rate."],
        ["Kalau begitu, pakai Crit. DMG di kedua Echo COST 4.", "In that case, use Crit. DMG on both COST 4 Echoes."],
      ],
    }),
    b("Energy Regen: berapa yang cukup?", "Energy Regen: how much is enough?", "Kanen menyarankan 1 sampai 2 substat Energy Regen. Tesnya sederhana: apakah Resonance Liberation selalu siap saat gilirannya tiba?", "Kanen suggests 1 to 2 Energy Regen substats. The test is simple: is her Resonance Liberation ready every time her turn comes?", {
      butir: [
        ["Selalu siap: cukup. Jangan tambah lagi.", "Always ready: you have enough. Do not add more."],
        ["Kadang belum siap: tukar satu Echo COST 1 dengan yang punya Energy Regen dan dua Crit.", "Sometimes not ready: swap one COST 1 Echo for one with Energy Regen and both Crit stats."],
      ],
    }),
    b("Set Echo terbaik", "Best Echo set", "Windward Pilgrimage ×5. Set ini dibuat untuk Aero Erosion, dan Cartethyia memenuhi syaratnya sendiri.", "Windward Pilgrimage ×5. This set is built for Aero Erosion, and Cartethyia meets its condition by herself.", {
      pajang: ["Windward Pilgrimage"],
      butir: [
        ["2 buah: Aero DMG 10%.", "2 pieces: 10% Aero DMG."],
        ["5 buah: sesudah mengenai musuh dengan Aero Erosion, Crit. Rate 10% dan Aero DMG 30% selama 10 detik.", "5 pieces: after hitting an enemy with Aero Erosion, 10% Crit. Rate and 30% Aero DMG for 10 seconds."],
      ],
    }),
    b("Echo utama dan pasangannya", "Main Echo and its partner", "Pasang Reminiscence: Fleurdelys di slot utama. Echo itu memberi Cartethyia 20% Aero DMG, dua kali lipat dari karakter lain.", "Put Reminiscence: Fleurdelys in the main slot. It gives Cartethyia 20% Aero DMG, twice as much as most characters get.", {
      ikon: [["Reminiscence: Fleurdelys"], ["Nightmare: Kelpie"], ["Glacio Drake", "Fusion Drake", "Spectro Drake", "Havoc Drake", "Sacerdos", "Devotee's Flesh"]],
      butir: [
        ["Slot utama: Reminiscence: Fleurdelys. Echo Skill-nya punya cooldown 20 detik.", "Main slot: Reminiscence: Fleurdelys. Its Echo Skill has a 20-second cooldown."],
        ["COST 4 kedua: Nightmare: Kelpie. Di slot ini bonus Aero 12% miliknya tidak aktif, jadi yang penting cuma stat-nya.", "Second COST 4: Nightmare: Kelpie. Its 12% Aero bonus is not active in this slot, so only its stats matter."],
        ["COST 1: tiga yang berbeda dari Glacio Drake, Fusion Drake, Spectro Drake, Havoc Drake, Sacerdos, atau Devotee's Flesh.", "COST 1: three different ones from Glacio Drake, Fusion Drake, Spectro Drake, Havoc Drake, Sacerdos or Devotee's Flesh."],
      ],
    }),
    b("4-4-1-1-1 atau 4-3-3-1-1?", "4-4-1-1-1 or 4-3-3-1-1?", "4-4-1-1-1. Di hitungan Kanen selisihnya sekitar 8%, karena stat HP di COST 1 sangat kuat untuknya.", "4-4-1-1-1. Kanen's figures put the gap at about 8%, because the HP stat on COST 1 Echoes is so strong for her.", {
      butir: [
        ["4-4-1-1-1: 100%, sebagai patokan.", "4-4-1-1-1: 100%, as the baseline."],
        ["4-1-1-1-1: sekitar 94%.", "4-1-1-1-1: about 94%."],
        ["4-3-3-1-1 dengan dua Aero DMG: sekitar 92%.", "4-3-3-1-1 with two Aero DMG: about 92%."],
        ["Belum punya dua Echo COST 4 yang bagus? 4-3-3-1-1 tetap bisa dipakai untuk sementara.", "No two good COST 4 Echoes yet? 4-3-3-1-1 is fine for now."],
      ],
    }),
    b("Stat utama Echo", "Echo main stats", "Stat COST 4 tergantung senjatanya. COST 1 selalu HP%, jangan pernah ATK%.", "Her COST 4 stats depend on the weapon. COST 1 is always HP%, never ATK%.", {
      ikon: [["Defier's Thorn"], ["Emerald of Genesis", "Red Spring"], []],
      butir: [
        ["Dengan Defier's Thorn: satu COST 4 Crit. Rate, satu lagi Crit. DMG.", "With Defier's Thorn: one COST 4 with Crit. Rate, the other with Crit. DMG."],
        ["Dengan Emerald of Genesis atau Red Spring: Crit. DMG di kedua COST 4.", "With Emerald of Genesis or Red Spring: Crit. DMG on both COST 4 Echoes."],
        ["Kalau terpaksa memakai COST 3: Aero DMG.", "If you have to use COST 3: Aero DMG."],
      ],
    }),
    b("Substat", "Substats", "Cari Crit. Rate dan Crit. DMG di tiap Echo. Sesudah itu HP%. ATK tidak berguna untuknya.", "Look for both Crit. Rate and Crit. DMG on every Echo. After that, HP%. ATK does nothing for her.", {
      butir: [
        ["Crit. Rate dan Crit. DMG: satu substat menambah sekitar 5% DMG di hitungan Kanen.", "Crit. Rate and Crit. DMG: one substat adds about 5% damage in Kanen's figures."],
        ["HP%: sekitar 2,7%.", "HP%: about 2.7%."],
        ["Basic Attack DMG: sekitar 1,8%. Banyak serangannya dihitung sebagai Basic Attack, termasuk Resonance Skill-nya.", "Basic Attack DMG: about 1.8%. Many of her attacks count as Basic Attacks, including her Resonance Skill."],
        ["Resonance Liberation DMG dan HP biasa: sekitar 1%.", "Resonance Liberation DMG and flat HP: about 1%."],
        ["Heavy Attack DMG: 0.", "Heavy Attack DMG: 0."],
      ],
    }),
    b("Belum punya set-nya?", "Don't have the set yet?", "Haruyuki Noheka menyarankan dua set kecil sebagai pengganti sementara.", "Haruyuki Noheka suggests two small sets as a stand-in.", {
      ikon: "awal",
      butir: [
        ["Gusts of Welkin ×2: Aero DMG 10%.", "Gusts of Welkin ×2: 10% Aero DMG."],
        ["Sierra Gale ×2: Aero DMG 10%.", "Sierra Gale ×2: 10% Aero DMG."],
      ],
    }),
    b("Senjata khasnya: Defier's Thorn", "Her signature weapon: Defier's Thorn", "Pilihan terbaiknya. Stat HP 72,2% cocok sekali, dan efeknya aktif dengan sendirinya di rotasi biasa.", "Her best choice. Its 72.2% HP stat suits her perfectly, and its effect runs by itself in a normal rotation.", {
      foto: [senjata("Defier's Thorn", "Defier's Thorn, senjata khas Cartethyia", "Defier's Thorn, Cartethyia's signature weapon")],
      butir: [
        ["HP maksimal naik 12%.", "Max HP goes up by 12%."],
        ["Sesudah Intro Skill atau Basic Attack: mengabaikan 8% DEF musuh selama 15 detik.", "After Intro Skill or a Basic Attack: ignores 8% of the target's DEF for 15 seconds."],
        ["Kalau musuh punya Aero Erosion: DMG 20% lebih besar (Amplification).", "If the target has Aero Erosion: damage is Amplified by 20%."],
        ["Datang dan pergi bersama banner Cartethyia, jadi sekarang tidak tersedia.", "It comes and goes with Cartethyia's banner, so it is not available right now."],
      ],
    }),
    b("Senjata pengganti", "Substitute weapons", "Persentasenya dari kartu Kanen, dengan Emerald of Genesis sebagai 100%.", "Percentages are from Kanen's card, with Emerald of Genesis as 100%.", {
      ikon: "awal",
      butir: [
        ["Defier's Thorn: 113%.", "Defier's Thorn: 113%."],
        ["Emerald of Genesis: 100%. Dari banner senjata standar, dengan Crit. Rate dan Energy Regen.", "Emerald of Genesis: 100%. From the standard weapon banner, with Crit. Rate and Energy Regen."],
        ["Red Spring: 100%. Senjata khas Camellya, dengan Crit. Rate dan Basic Attack DMG.", "Red Spring: 100%. Camellya's signature weapon, with Crit. Rate and Basic Attack DMG."],
        ["Guardian Sword: 90% di R5. Cuma 3★, dan bisa dibuat sendiri.", "Guardian Sword: 90% at R5. Only a 3★, and you can craft it."],
      ],
    }),
    b("Pedang lain yang bisa dipakai", "Other swords that work", "Disebut di panduan pemain, tapi tanpa angka di kartu Kanen. Pakai kalau kamu kebetulan punya.", "Named in player guides, but without a figure on Kanen's card. Use them if you happen to own them.", {
      ikon: "awal",
      butir: [
        ["Unflickering Valor: senjata khas Brant, dengan Energy Regen besar, Crit. Rate, dan Basic Attack DMG.", "Unflickering Valor: Brant's signature weapon, with a lot of Energy Regen, plus Crit. Rate and Basic Attack DMG."],
        ["Blazing Brilliance: senjata khas Changli. Yang berguna cuma Crit. DMG-nya.", "Blazing Brilliance: Changli's signature weapon. Only its Crit. DMG helps."],
        ["Overture: 4★ dengan Energy Regen. Berguna kalau Resonance Liberation sering terlambat.", "Overture: a 4★ with Energy Regen. Helpful if her Resonance Liberation is often late."],
      ],
    }),
    b("Guardian Sword: jangan langsung dimaksimalkan", "Guardian Sword: do not max it right away", "Kenapa pedang 3★ bisa sebagus itu? Karena stat keduanya HP.", "Why is a 3★ sword this good? Because its second stat is HP.", {
      pajang: ["Guardian Sword"],
      butir: [
        ["Kanen menyarankan berhenti di level 60 sampai 70, lalu menunggu Emerald of Genesis.", "Kanen suggests stopping at level 60 to 70, then waiting for Emerald of Genesis."],
        ["Bonus Resonance Skill DMG miliknya hampir tidak terpakai, karena serangan Cartethyia dihitung sebagai Basic Attack. Ini kesimpulan kami.", "Its Resonance Skill DMG bonus is mostly wasted, because Cartethyia's attacks count as Basic Attacks. This is our own reading."],
      ],
    }),
    b("Ciaccona atau senjata khasnya dulu?", "Ciaccona or her signature weapon first?", "Ciaccona. Di hitungan Kanen dia menambah sekitar 30% DPS dibanding Sanhua, sedangkan Defier's Thorn sekitar 14%.", "Ciaccona. In Kanen's figures she adds about 30% DPS over Sanhua, while Defier's Thorn adds about 14%.", {
      ikon: [["Ciaccona"], ["Defier's Thorn"], []],
      butir: [
        ["Pertama: Ciaccona S0, tanpa senjata khasnya.", "First: Ciaccona at S0, without her signature weapon."],
        ["Kedua: Defier's Thorn. WW Echoes juga menaruhnya di atas S1.", "Second: Defier's Thorn. WW Echoes also ranks it above S1."],
        ["Terakhir: Resonance Chain.", "Last: Resonance Chain."],
      ],
    }),
    b("Urutan menaikkan skill", "Skill priority", "Forte Circuit dan Resonance Liberation dulu. Keduanya memuat serangan Fleurdelys dan tebasan penutupnya.", "Forte Circuit and Resonance Liberation first. They hold Fleurdelys' attacks and the finisher.", {
      butir: [
        ["Forte Circuit: sekitar 39% dari DMG-nya di hitungan Kanen. Naikkan ke 10.", "Forte Circuit: about 39% of her damage in Kanen's figures. Take it to 10."],
        ["Resonance Liberation: sekitar 29%. Naikkan ke 10.", "Resonance Liberation: about 29%. Take it to 10."],
        ["Normal Attack: sekitar 23%. Cukup 8 dulu.", "Normal Attack: about 23%. 8 is enough at first."],
        ["Resonance Skill: sekitar 6%. Intro Skill: sekitar 2%. Keduanya paling akhir.", "Resonance Skill: about 6%. Intro Skill: about 2%. Leave these two for last."],
        ["Buka kedua Inherent Skill sebelum semuanya. Yang satu memberi bonus DMG 30 sampai 60% tadi.", "Unlock both Inherent Skills before any of this. One of them is the 30 to 60% damage bonus from above."],
      ],
    }),
    b("Tim terbaik", "Best teams", "Dua tim pertama juga disarankan Kuro Games. Sisanya dari panduan pemain.", "Kuro Games also recommends the first two teams. The rest come from player guides.", {
      ikon: [["Cartethyia", "Ciaccona", "Rover"], ["Cartethyia", "Ciaccona", "Chisa"], ["Cartethyia", "Sanhua", "Rover"], ["Cartethyia", "Phoebe", "Rover"], ["Cartethyia", "Shorekeeper", "Rover"]],
      butir: [
        ["Cartethyia, Ciaccona, Aero Rover: tim utamanya sejak rilis.", "Cartethyia, Ciaccona, Aero Rover: her main team since release."],
        ["Cartethyia, Ciaccona, Chisa: kekuatannya hampir sama.", "Cartethyia, Ciaccona, Chisa: almost equally strong."],
        ["Cartethyia, Sanhua, Aero Rover: tim murah, cocok untuk pemula.", "Cartethyia, Sanhua, Aero Rover: the budget team, good for beginners."],
        ["Cartethyia, Phoebe, Aero Rover: kalau kamu punya Phoebe dan tidak punya Ciaccona.", "Cartethyia, Phoebe, Aero Rover: if you own Phoebe but not Ciaccona."],
        ["Cartethyia, Shorekeeper, Aero Rover: paling aman, dengan dua penyembuh.", "Cartethyia, Shorekeeper, Aero Rover: the safest, with two healers."],
      ],
    }),
    b("Seberapa besar bedanya?", "How big is the gap?", "DPS tim di hitungan Kanen, versi 3.x. Ini hitungan di atas kertas. Kanen juga tidak menyebut senjata di angka pertama, jadi jangan dibaca terlalu persis.", "Team DPS in Kanen's version 3.x figures. These are calculations on paper. Kanen also does not say which weapons the first one uses, so do not read them too exactly.", {
      ikon: [["Ciaccona"], ["Rover", "Chisa"], ["Rover", "Sanhua"]],
      butir: [
        ["Dengan Ciaccona, ditambah Aero Rover atau Chisa: 77.944.", "With Ciaccona, plus Aero Rover or Chisa: 77,944."],
        ["Dengan Aero Rover dan Chisa, yang memakai senjata khasnya: 57.886.", "With Aero Rover and Chisa, who has her signature weapon: 57,886."],
        ["Dengan Aero Rover dan Sanhua: 52.970.", "With Aero Rover and Sanhua: 52,970."],
      ],
    }),
    b("Kenapa Ciaccona begitu penting?", "Why is Ciaccona so important?", "Dia terus memasang Aero Erosion, bahkan sesudah keluar. Jadi Cartethyia bebas memakai semua serangannya tanpa kehabisan stack.", "She keeps applying Aero Erosion, even after she leaves the field. So Cartethyia can use all of her attacks without running out of stacks.", {
      butir: [
        ["Outro Skill-nya menaikkan DMG Aero Erosion sebesar 100% (Amplification) selama 30 detik.", "Her Outro Skill Amplifies Aero Erosion damage by 100% for 30 seconds."],
        ["Resonance Liberation-nya tetap berjalan saat Cartethyia bermain. Jangan tekan tombol kuning sebelum mengganti karakter: yang itu memasang Spectro Frazzle, bukan Aero Erosion.", "Her Resonance Liberation keeps going while Cartethyia plays. Do not press the yellow button before you swap: that one applies Spectro Frazzle, not Aero Erosion."],
        ["Serangan menukik Cartethyia juga dihitung sebagai DMG Aero Erosion, jadi ikut naik.", "Cartethyia's plunge attack counts as Aero Erosion damage too, so it goes up as well."],
      ],
    }),
    b("Urutan main dengan Ciaccona dan Aero Rover", "Turn order with Ciaccona and Aero Rover", "Dari WW Echoes, versi 2.4. Tiap orang keluar dengan Concerto Energy penuh.", "From WW Echoes, version 2.4. Everyone leaves with full Concerto Energy.", {
      pajang: ["Rover", "Ciaccona", "Cartethyia"],
      langkah: [
        ["Aero Rover: Resonance Skill lalu 2 Basic Attack, diulang 3 kali. Resonance Skill 2 kali (sekarang Unbound Flow, versi kuatnya), Echo Skill, lalu Resonance Liberation.", "Aero Rover: Resonance Skill then 2 Basic Attacks, repeated 3 times. Resonance Skill 2 times (now Unbound Flow, the stronger version), Echo Skill, then Resonance Liberation."],
        ["Ciaccona: Intro Skill, 2 Basic Attack, menghindar, 4 Basic Attack, Resonance Skill, Heavy Attack khususnya, Resonance Liberation.", "Ciaccona: Intro Skill, 2 Basic Attacks, dodge, 4 Basic Attacks, Resonance Skill, her enhanced Heavy Attack, Resonance Liberation."],
        ["Cartethyia: rotasi mudah di atas, sampai tebasan penutup.", "Cartethyia: the easy rotation above, up to the finisher."],
        ["Kembali ke Aero Rover, lalu ulangi.", "Back to Aero Rover, then repeat."],
      ],
    }),
    b("Apa tugas Aero Rover di sini?", "What does Aero Rover do here?", "Karakter gratis yang menaikkan batas stack dari 3 ke 6, menyembuhkan tim, dan menambah Aero DMG lewat senjata gratisnya.", "A free character who raises the stack limit from 3 to 6, heals the team, and adds Aero DMG through a free weapon.", {
      butir: [
        ["Outro Skill-nya memberi efek 30 detik. Selama itu, tiap musuh yang kamu pukul punya batas +3 selama 10 detik.", "The Outro Skill gives a 30-second effect. During it, every enemy you hit gets a +3 limit for 10 seconds."],
        ["Resonance Skill di udara mengubah Spectro Frazzle dan beberapa efek lain menjadi Aero Erosion.", "The mid-air Resonance Skill turns Spectro Frazzle and several other effects into Aero Erosion."],
        ["Cartethyia memberinya 25 Windstrings tambahan saat Resonance Liberation, jadi Unbound Flow lebih cepat siap.", "Cartethyia gives Rover 25 extra Windstrings on Resonance Liberation, so Unbound Flow is ready sooner."],
      ],
    }),
    b("Chisa sebagai pengganti Aero Rover", "Chisa in place of Aero Rover", "Chisa juga menaikkan batas stack sebanyak 3. Pilih yang lebih nyaman untukmu.", "Chisa raises the stack limit by 3 too. Pick whichever feels better to play.", {
      ikon: [["Chisa"], ["Rover"], []],
      butir: [
        ["Chisa: lebih nyaman dimainkan, kata Kanen. Dengan senjata khasnya, sampai sekitar 6% lebih kuat.", "Chisa: more comfortable to play, says Kanen. With her signature weapon, up to about 6% stronger."],
        ["Aero Rover: gratis, dan rotasinya lebih cepat.", "Aero Rover: free, with a faster rotation."],
        ["Urutan main dengan Chisa dan Ciaccona ada di halaman Chisa.", "The turn order with Chisa and Ciaccona is on the Chisa page."],
      ],
    }),
    b("Tim murah: Sanhua dan Aero Rover", "Budget team: Sanhua and Aero Rover", "Outro Skill Sanhua menaikkan Basic Attack DMG sebesar 38% selama 14 detik, selama Cartethyia tidak keluar.", "Sanhua's Outro Skill Amplifies Basic Attack DMG by 38% for 14 seconds, as long as Cartethyia stays in.", {
      pajang: ["Rover", "Sanhua", "Cartethyia"],
      langkah: [
        ["Aero Rover: sama seperti di tim Ciaccona.", "Aero Rover: the same as on the Ciaccona team."],
        ["Sanhua: Intro Skill, Resonance Skill, Resonance Liberation, Heavy Attack, Basic Attack.", "Sanhua: Intro Skill, Resonance Skill, Resonance Liberation, Heavy Attack, Basic Attack."],
        ["Cartethyia: rotasi mudah. Lihat stack-nya sebelum tebasan penutup.", "Cartethyia: the easy rotation. Check your stacks before the finisher."],
      ],
    }),
    b("Tim Phoebe dan Aero Rover", "The Phoebe and Aero Rover team", "Phoebe memasang Spectro Frazzle, lalu Aero Rover mengubahnya menjadi Aero Erosion. Rotasinya paling panjang di halaman ini.", "Phoebe applies Spectro Frazzle, then Aero Rover turns it into Aero Erosion. It has the longest rotation on this page.", {
      pajang: ["Phoebe", "Rover", "Cartethyia"],
      butir: [
        ["WW Echoes menyarankannya sebagai pilihan kedua sesudah Ciaccona.", "WW Echoes recommends it as the next option after Ciaccona."],
        ["Satu panduan tanpa Ciaccona justru menilainya terlalu lambat untuk hasilnya. Coba tim Sanhua dulu.", "One no-Ciaccona guide finds it too slow for what it gives. Try the Sanhua team first."],
      ],
    }),
    b("Urutan main dengan Phoebe dan Aero Rover", "Turn order with Phoebe and Aero Rover", "Dari WW Echoes, versi 2.4. Cartethyia masuk dua kali: sekali untuk mengumpulkan Conviction, sekali untuk tebasan penutup.", "From WW Echoes, version 2.4. Cartethyia comes in twice: once to build Conviction, once for the finisher.", {
      langkah: [
        ["Phoebe: tahan Resonance Skill, Echo Skill, lalu Resonance Liberation.", "Phoebe: hold Resonance Skill, Echo Skill, then Resonance Liberation."],
        ["Aero Rover: Resonance Skill 2 kali, lalu sama seperti di tim Ciaccona.", "Aero Rover: Resonance Skill 2 times, then the same as on the Ciaccona team."],
        ["Cartethyia: rotasi mudah, tapi cukup 5 Basic Attack sekali dan Resonance Skill 2 kali. Lalu Resonance Liberation untuk kembali ke wujud kecilnya.", "Cartethyia: the easy rotation, but with 5 Basic Attacks once and Resonance Skill 2 times. Then Resonance Liberation to return to her small form."],
        ["Phoebe: 3 Basic Attack lalu Heavy Attack, diulang 2 kali.", "Phoebe: 3 Basic Attacks then Heavy Attack, repeated 2 times."],
        ["Aero Rover: Intro Skill, lalu Resonance Skill 2 kali.", "Aero Rover: Intro Skill, then Resonance Skill 2 times."],
        ["Cartethyia: Resonance Liberation, Resonance Skill 2 kali, lalu tebasan penutup.", "Cartethyia: Resonance Liberation, Resonance Skill 2 times, then the finisher."],
      ],
    }),
    b("Siapa yang kurang cocok?", "Who does not fit?", "Support yang buff-nya untuk jenis DMG lain. Cartethyia butuh Aero DMG, Basic Attack DMG, Crit, atau stack Aero Erosion.", "Supports whose buffs are for other damage types. Cartethyia wants Aero DMG, Basic Attack DMG, Crit or Aero Erosion stacks.", {
      ikon: [["Lynae"], ["Mornye"]],
      butir: [
        ["Lynae: tidak cocok untuknya, kata Kanen. Ciaccona jauh lebih baik.", "Lynae: not a good fit for her, says Kanen. Ciaccona is far better."],
        ["Mornye: lebih cocok untuk tim lain. Alasannya ada di halaman Mornye.", "Mornye: better on other teams. The Mornye page explains why."],
      ],
    }),
    b("Build untuk Aero Rover", "Building Aero Rover", "Pakai Bloodpact's Pledge, senjata gratis dari cerita. Di R1, karakter aktif mendapat 10% Aero DMG Amplification selama 30 detik sesudah Unbound Flow, yaitu Resonance Skill saat Windstrings penuh.", "Use Bloodpact's Pledge, a free weapon from the story. At R1, the active character gains 10% Aero DMG Amplification for 30 seconds after Unbound Flow, the Resonance Skill at full Windstrings.", {
      pajang: ["Rover", "Bloodpact's Pledge"],
      ikon: [["Rejuvenating Glow"], ["Bell-Borne Geochelone"], ["Gusts of Welkin"]],
      butir: [
        ["Hampir di semua tim: Rejuvenating Glow. Bonus ATK-nya tidak berguna untuk Cartethyia, tapi set ini mudah dikumpulkan dan bisa memuat Bell-Borne Geochelone. Menurut Kanen, Windward Pilgrimage cuma sekitar 1% lebih baik.", "On almost every team: Rejuvenating Glow. Its ATK bonus does nothing for Cartethyia, but the set is easy to build and fits Bell-Borne Geochelone. Kanen puts Windward Pilgrimage only about 1% ahead."],
        ["Echo utama: Bell-Borne Geochelone. Tim mendapat DMG 10% dan perlindungan selama 15 detik, atau sampai terkena 3 pukulan.", "Main Echo: Bell-Borne Geochelone. The team gets 10% damage and protection for 15 seconds, or until hit 3 times."],
        ["Hanya dengan Phoebe: Gusts of Welkin dan Reminiscence: Fleurdelys. Bonus Aero DMG 15% untuk tim baru aktif kalau Aero Rover sendiri memasang Aero Erosion, dan tanpa efek untuk diubah dia tidak bisa.", "Only with Phoebe: Gusts of Welkin and Reminiscence: Fleurdelys. The team's 15% Aero DMG bonus only starts when Aero Rover inflicts Aero Erosion, and without an effect to convert, Rover cannot."],
      ],
    }),
    b("Build untuk Ciaccona", "Building Ciaccona", "Jangan menghabiskan terlalu banyak di sini. Tugasnya memasang stack, dan DMG-nya sendiri kecil.", "Do not spend too much here. Her job is to apply stacks, and her own damage is small.", {
      ikon: [["Gusts of Welkin", "Reminiscence: Fleurdelys"], [], ["Woodland Aria", "Static Mist", "Romance in Farewell"], []],
      butir: [
        ["Echo: Gusts of Welkin ×5 dengan 4-3-3-1-1. Echo utamanya Reminiscence: Fleurdelys atau Nightmare: Kelpie.", "Echoes: Gusts of Welkin ×5 in 4-3-3-1-1. Main Echo: Reminiscence: Fleurdelys or Nightmare: Kelpie."],
        ["Stat utama: Crit, Aero DMG, lalu ATK%. Berbeda dari Cartethyia, Ciaccona memakai ATK.", "Main stats: Crit, Aero DMG, then ATK%. Unlike Cartethyia, Ciaccona uses ATK."],
        ["Senjata: Woodland Aria, Static Mist, atau Romance in Farewell.", "Weapon: Woodland Aria, Static Mist or Romance in Farewell."],
        ["Skill: Resonance Liberation ke 8 sampai 10. Sisanya cukup 6 sampai 8.", "Skills: Resonance Liberation to 8 to 10. 6 to 8 is fine for the rest."],
      ],
    }),
    b("Build untuk Sanhua", "Building Sanhua", "Pakai Moonlit Clouds ×5 dengan Impermanence Heron. Keduanya memberi bonus untuk karakter yang masuk sesudahnya.", "Use Moonlit Clouds ×5 with Impermanence Heron. Both give a bonus to the next character who comes in.", {
      pajang: ["Moonlit Clouds", "Impermanence Heron"],
      butir: [
        ["WW Echoes memilih Bell-Borne Geochelone di Sanhua. Lakukan itu kalau Aero Rover tidak memakainya.", "WW Echoes puts Bell-Borne Geochelone on Sanhua. Do that if Aero Rover is not using it."],
        ["Keluarkan Sanhua dengan Concerto Energy penuh, lalu langsung masuk ke Cartethyia.", "Leave Sanhua with full Concerto Energy, then go straight to Cartethyia."],
        ["Bonus ATK dari Moonlit Clouds tidak berguna untuk Cartethyia. Yang membantu cuma DMG dari Impermanence Heron dan Outro Skill-nya. Ini kesimpulan kami.", "The ATK bonus from Moonlit Clouds does nothing for Cartethyia. Only the damage from Impermanence Heron and the Outro Skill help. This is our own reading."],
      ],
    }),
    b("Resonance Chain: mana yang berharga?", "Resonance Chain: which ones are worth it?", "S0 sudah cukup. Kalau mau lebih, WW Echoes menyebut S2, S3, dan S6 sebagai yang utama.", "S0 is enough. If you want more, WW Echoes names S2, S3 and S6 as the key ones.", {
      butir: [
        ["S1: Crit. DMG Fleurdelys naik 25% di tiap 30 Conviction, sampai 100%. Tiap kenaikan bertahan 15 detik, dan semuanya hilang sesudah tebasan penutup.", "S1: Fleurdelys gains 25% Crit. DMG at every 30 Conviction, up to 100%. Each step lasts 15 seconds, and all of it is gone after the finisher."],
        ["S2: batas stack +3, dan serangan Cartethyia jauh lebih kuat.", "S2: stack limit +3, and Cartethyia's own attacks hit much harder."],
        ["S3: Fleurdelys memasang 2 stack sendiri, dan tebasan penutupnya +100%.", "S3: Fleurdelys applies 2 stacks by herself, and her finisher gets +100%."],
        ["S4: seluruh tim mendapat DMG 20% selama 20 detik sesudah memasang Negative Status.", "S4: the whole team gains 20% damage for 20 seconds after applying a Negative Status."],
        ["S5: biaya HP turun ke 25%, dan sekali tiap 10 menit dia selamat dari pukulan mematikan.", "S5: the HP cost drops to 25%, and once every 10 minutes she survives a fatal hit."],
        ["S6: tebasan penutup tidak lagi menghapus stack, dan musuh menerima 40% lebih banyak DMG dari Fleurdelys.", "S6: the finisher no longer removes stacks, and targets take 40% more damage from Fleurdelys."],
      ],
    }),
    b("Resonance Chain dalam angka", "Resonance Chain in numbers", "DMG-nya dibanding S0, dari kartu Kanen. Haruyuki Noheka menyebut S3 sebagai tempat berhenti terbaik.", "Her damage compared with S0, from Kanen's card. Haruyuki Noheka calls S3 the best place to stop.", {
      butir: [
        ["S1: 109%.", "S1: 109%."],
        ["S2: 126%.", "S2: 126%."],
        ["S3: 150%.", "S3: 150%."],
        ["S4 dan S5: 160%.", "S4 and S5: 160%."],
        ["S6: 213%.", "S6: 213%."],
        ["Di S3 kamu tidak lagi bergantung pada Ciaccona. Tapi timnya tetap lebih kuat dengan dia.", "At S3 you no longer depend on Ciaccona. The team is still stronger with her, though."],
      ],
    }),
    b("Cartethyia di konten endgame", "Cartethyia in endgame modes", "Resonance Skill Fleurdelys menarik musuh, jadi kelompok kecil juga bukan masalah. Yang menentukan biasanya timnya.", "Fleurdelys' Resonance Skill pulls enemies in, so small groups are no problem either. What decides it is usually her team.", {
      butir: [
        ["Tower of Adversity: seorang pemain menyelesaikan Hazard Zone sendirian dengan S0 dan Emerald of Genesis (Juni 2025).", "Tower of Adversity: one player cleared the Hazard Zone solo with S0 and Emerald of Genesis (June 2025)."],
        ["Whimpering Wastes: sulit tanpa Ciaccona. Kanen bahkan menulis Cartethyia tidak bisa menyelesaikannya tanpa dia.", "Whimpering Wastes: hard without Ciaccona. Kanen even writes that Cartethyia cannot clear it without her."],
        ["Di mode yang sama, lihat stack dan HP musuh sebelum tebasan. Jangan membuangnya ke musuh yang hampir kalah.", "In the same mode, check enemy stacks and HP before the finisher. Do not waste it on enemies that are almost down."],
        ["Endstate Matrix versi 4.0: hindari Feilian Beringal, yang Aero juga. Pakai tim Cartethyia lawan Matrix Mimic.", "Endstate Matrix in version 4.0: avoid Feilian Beringal, who is Aero too. Use Cartethyia's team against Matrix Mimic."],
      ],
    }),
    b("Kesalahan yang paling sering", "The most common mistakes", "Kalau DMG-nya terasa rendah, cek ini dulu sebelum mencari Echo baru.", "If her damage feels low, check these before farming new Echoes.", {
      butir: [
        ["Memakai ATK% di Echo. Dia butuh HP% dan Crit.", "Using ATK% on Echoes. She needs HP% and Crit."],
        ["Berubah jadi Fleurdelys sebelum mengambil ketiga pedang.", "Turning into Fleurdelys before picking up all three swords."],
        ["Menekan Resonance Liberation kedua saat musuh hampir tidak punya stack.", "Pressing the second Resonance Liberation when the enemy has almost no stacks."],
        ["Membiarkan 12 detik habis sebelum Conviction sampai 120.", "Letting the 12 seconds run out before Conviction reaches 120."],
      ],
    }),
    b("Bahan untuk menaikkannya", "Materials to raise her", "Dari level 1 ke 90, dengan semua skill ke 10.", "From level 1 to 90, with every skill at 10.", {
      ikon: "teks",
      butir: [
        ["Level: Unfading Glory ×46 dan Bamboo Iris ×60.", "Levels: Unfading Glory ×46 and Bamboo Iris ×60."],
        ["Skill: When Irises Bloom ×26, dari bos mingguan.", "Skills: When Irises Bloom ×26, from a weekly boss."],
        ["Tidal Residuum untuk level dan skill: LF ×29, MF ×40, HF ×52, FF ×61.", "Tidal Residuum for levels and skills: LF ×29, MF ×40, HF ×52, FF ×61."],
        ["Metallic Drip untuk skill: Inert ×25, Reactive ×28, Polarized ×55, Heterized ×67.", "Metallic Drip for skills: Inert ×25, Reactive ×28, Polarized ×55, Heterized ×67."],
        ["Shell Credit sekitar 3,05 juta untuk semuanya.", "About 3.05 million Shell Credits for everything."],
      ],
    }),
    b("Tempat mencari bahannya", "Where to farm her materials", "Hampir semuanya di Rinascita. Dari rute WW Echoes dan wiki komunitas.", "Almost all of it is in Rinascita. From WW Echoes' route and the community wiki.", {
      ikon: "teks",
      butir: [
        ["Unfading Glory: bos Lioness of Glory di Titanbone Expanse, Septimont. Sekali ambil 60 Waveplate.", "Unfading Glory: the boss Lioness of Glory in Titanbone Expanse, Septimont. 60 Waveplates per claim."],
        ["Bamboo Iris: 48 bisa dipetik di Titanbone Expanse. Danvers di Silver Helmet, Septimont menjual 15 tiap minggu, masing-masing 3.000 Shell Credit.", "Bamboo Iris: you can pick 48 in Titanbone Expanse. Danvers at the Silver Helmet in Septimont sells 15 each week, at 3,000 Shell Credits apiece."],
        ["When Irises Bloom: bos mingguan Fleurdelys di Avinoleum.", "When Irises Bloom: the weekly boss Fleurdelys in Avinoleum."],
        ["Tidal Residuum: dari musuh jenis Dark Tide. Toko Masked Reverie di Ragunna juga menjual 60 LF dan 20 MF, sekali saja.", "Tidal Residuum: from Dark Tide enemies. The Masked Reverie store in Ragunna also sells 60 LF and 20 MF, one time only."],
        ["Metallic Drip: Forgery Challenge Flaming Remnants atau Garden of Salvation.", "Metallic Drip: the Forgery Challenges Flaming Remnants or Garden of Salvation."],
      ],
    }),
    b("Tempat mencari Echo-nya", "Where to farm her Echoes", "Kedua Echo COST 4 ada di Rinascita. Jangan bawa tim Aero ke Nightmare: Kelpie, karena Aero RES-nya 40%.", "Both COST 4 Echoes are in Rinascita. Do not bring an Aero team to Nightmare: Kelpie, which has 40% Aero RES.", {
      ikon: "awal",
      butir: [
        ["Reminiscence: Fleurdelys: bos Fleurdelys di Avinoleum, yang juga memberi When Irises Bloom.", "Reminiscence: Fleurdelys: the boss Fleurdelys in Avinoleum, who also drops When Irises Bloom."],
        ["Nightmare: Kelpie: Mournfell Canyon, Septimont.", "Nightmare: Kelpie: Mournfell Canyon, Septimont."],
        ["Kerasaur, Capitaneus, dan Pilgrim's Shell: Echo COST 3, hanya kalau kamu memakai 4-3-3-1-1.", "Kerasaur, Capitaneus and Pilgrim's Shell: the COST 3 Echoes, only if you use 4-3-3-1-1."],
        ["Kanen menyarankan menunggu Data Bank level 21 sebelum serius mencari Echo.", "Kanen suggests waiting for Data Bank level 21 before you farm Echoes seriously."],
      ],
    }),
  ],
};

export const cartethyia = halaman("cartethyia", "Cartethyia", isi, {
  judul: n("Cartethyia di Wuthering Waves", "Wuthering Waves Cartethyia Guide"),
  topik: n("Build, Rotasi & Tim", "Build, Rotation & Teams"),
  kartu: n("Tiga pedang, wujud Fleurdelys, tim dengan dan tanpa Ciaccona", "Three swords, Fleurdelys form, teams with and without Ciaccona"),
  ringkas: n("Ambil tiga pedang, jadi Fleurdelys, lalu tutup dengan tebasan di 120 Conviction.", "Pick up three swords, become Fleurdelys, then finish with a slash at 120 Conviction."),
  utama: { posisi: "50% 35%", id: "Cartethyia dan Fleurdelys, Aero 5★, rilis di versi 2.4", en: "Cartethyia and Fleurdelys, 5★ Aero, from Version 2.4" },
  fakta: [
    [n("Peran", "Role"), n("DPS utama Aero Erosion, dihitung dari HP", "Aero Erosion main DPS, scales with HP")],
    [n("Attribute dan senjata", "Attribute and weapon"), n("Aero, Sword", "Aero, Sword")],
    [n("Senjata", "Weapon"), n("Defier's Thorn. Gantinya Emerald of Genesis atau Red Spring", "Defier's Thorn. Emerald of Genesis or Red Spring as substitutes")],
    [n("Echo", "Echoes"), n("Windward Pilgrimage ×5, Reminiscence: Fleurdelys dan Nightmare: Kelpie", "Windward Pilgrimage ×5, Reminiscence: Fleurdelys and Nightmare: Kelpie")],
    [n("Target", "Targets"), n("Crit. Rate 70%, Crit. DMG 260%, HP 45.000 sampai 50.000", "70% Crit. Rate, 260% Crit. DMG, 45,000 to 50,000 HP")],
    [n("Tim terbaik", "Best team"), n("Ciaccona, dengan Aero Rover atau Chisa", "Ciaccona, with Aero Rover or Chisa")],
    [n("Banner", "Banner"), n("Terakhir sampai 9 Juli 2026. Belum ada tanggal kembali", "Last one ended on 9 July 2026. No return date yet")],
  ],
});
