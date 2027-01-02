// Wuthering Waves: halaman topik Luuk Herssen (/panduan/luuk-herssen/). Skill dan rekomendasi resminya dari profil (4302, Februari 2026) dan Resonator Review (5044, Juli 2026),
// tanggal banner dari catatan versi 3.1 dan 3.5, angka skill dari wiki komunitas (wutheringwaves.fandom.com, Luuk Herssen/Combat, halaman senjata, Echo, dan bahannya). Jumlah bahannya dari gambar bahan di panduan pemain.
// Build, rotasi, dan tim dari panduan pemain di Discord resmi, Februari sampai Juli 2026 (versi 3.1 sampai 3.5), ditambah chat akhir Desember 2026. Hitungan DMG ditandai siapa pembuatnya dan dari versi berapa.
import { b, halaman, n, senjata, v } from "./wuwa-topik-alat.mjs";

const isi = {
  judul: n("Luuk Herssen di Wuthering Waves", "Luuk Herssen in Wuthering Waves"),
  ket: n(
    "Luuk Herssen adalah DPS utama Spectro yang bertarung di udara dan mengandalkan Tune Strain. Tombolnya sederhana, tapi timnya harus tepat. Halaman ini menjelaskan rotasinya tombol demi tombol, tim terbaik dan tim murahnya, senjata pengganti, dan apakah dia masih layak dipakai.",
    "Luuk Herssen is a Spectro main DPS who fights in the air and relies on Tune Strain. His buttons are simple, but he needs the right team. This page covers his rotation button by button, his best and cheaper teams, replacement weapons, and whether he is still worth using."
  ),
  baris: [
    b("Apakah Luuk Herssen bisa didapat sekarang?", "Can you get Luuk Herssen right now?", "Tidak. Dia tidak ada di banner versi 4.0 yang sudah diumumkan, dan tanggal kembalinya belum ada.", "No. He is not on any of the version 4.0 banners announced so far, and there is no return date yet.", {
      butir: [
        ["Banner-nya baru dua kali: 26 Februari sampai 18 Maret 2026 di versi 3.1, dan 10 sampai 30 Juli 2026 di versi 3.5.", "He has had two banners so far: 26 February to 18 March 2026 in version 3.1, and 10 to 30 July 2026 in version 3.5."],
        ["Butuh DPS Tune Strain sekarang? Qingxiao kembali 14 Januari, dan dia memakai teman yang sama: Mornye, Denia, atau Lynae.", "Need a Tune Strain DPS now? Qingxiao returns on 14 January, and she uses the same partners: Mornye, Denia or Lynae."],
      ],
    }),
    b("Masih layak dipakai?", "Is he still worth using?", "Ya, kalau kamu sudah punya dia dan timnya lengkap. Tanpa teman yang tepat, hasilnya jauh turun.", "Yes, if you already own him and have his full team. Without the right partners, he drops off a lot.", {
      butir: [
        ["Di tabel Kanen (Mei 2026, versi 3.3), tim Luuk Herssen dengan Denia dan Mornye ada sedikit di atas tim Aemeath dengan Lynae dan Mornye.", "In Kanen's table (May 2026, version 3.3), Luuk Herssen with Denia and Mornye sits slightly above Aemeath with Lynae and Mornye."],
        ["Tapi itu sebelum banyak DPS baru keluar. Di chat akhir Desember, ada pemain yang menyebutnya ketinggalan, dan ada yang masih memakainya sebagai tim utama.", "But that was before many newer DPS characters came out. In chat in late December, some players call him outdated, while others still use him as their main team."],
        ["Jadi jangan membuang Luuk yang sudah jadi. Tapi kalau mulai dari nol, bandingkan dulu dengan Qingxiao.", "So do not throw away a finished Luuk. But if you are starting from zero, compare him with Qingxiao first."],
      ],
    }),
    b("Siapa yang cocok memakai dia?", "Who should use him?", "Lihat temanmu dulu, bukan Luuk-nya.", "Look at the partners you own, not at Luuk.", {
      ikon: [["Denia", "Mornye"], ["Lynae", "Mornye"], ["Qingxiao"], []],
      butir: [
        ["Punya Denia dan Mornye: ini tim terbaiknya. Naikkan dia.", "You own Denia and Mornye: this is his best team. Build him."],
        ["Punya Lynae dan Mornye: juga bagus, sekitar 15% di bawah tim dengan Denia.", "You own Lynae and Mornye: also good, about 15% below the team with Denia."],
        ["Qingxiao-mu sudah jadi: Luuk berebut teman yang sama, jadi tidak mendesak.", "Your Qingxiao is already built: Luuk competes for the same partners, so there is no hurry."],
        ["Tidak punya Denia, Lynae, atau Mornye: dahulukan karakter lain. Tim murahnya lemah.", "You have none of Denia, Lynae and Mornye: build someone else first. His cheap team is weak."],
      ],
    }),
    b("Cara kerjanya dalam satu kalimat", "How he works in one sentence", "Keluarkan tiga serangan emas berurutan, banting dari udara, lalu tutup dengan Resonance Liberation.", "Land three golden attacks in a row, slam down from the air, then finish with Resonance Liberation.", {
      pajang: ["Luuk Herssen"],
      langkah: [
        ["Selesaikan rangkaian Basic Attack. Resonance Skill-nya berubah menjadi Aureole of Execution, serangan emasnya.", "Finish a Basic Attack string. His Resonance Skill turns into Aureole of Execution, his golden attack."],
        ["Ulangi sampai tiga bentuknya keluar: Ring, Breach, lalu Glare.", "Repeat until all three forms come out: Ring, Breach, then Glare."],
        ["Sesudah Glare, tekan Basic Attack di udara untuk membanting ke tanah. Serangan ini bernama Gavel of Earthshaker.", "After Glare, press Basic Attack in the air to slam down. This attack is called Gavel of Earthshaker."],
        ["Pakai Resonance Liberation, yang makin kuat dari tiap Aureole tadi.", "Use Resonance Liberation, which got stronger with each Aureole."],
      ],
    }),
    b("Rotasi mudah", "The easy rotation", "Dari panduan WW Echoes, versi 3.1 dan 3.3. Masuklah dari Outro Skill teman satu tim, supaya semua seranganmu diperkuat.", "From the WW Echoes guides, versions 3.1 and 3.3. Enter from a teammate's Outro Skill, so that all your attacks are powered up.", {
      langkah: [
        ["Masuk dengan Intro Skill. Luuk langsung ada di udara.", "Enter with Intro Skill. Luuk is already in the air."],
        ["Basic Attack 2 kali, lalu Resonance Skill. Ini Aureole pertama, Ring.", "Basic Attack 2 times, then Resonance Skill. This is the first Aureole, Ring."],
        ["Basic Attack 4 kali, lalu Resonance Skill. Ini yang kedua, Breach.", "Basic Attack 4 times, then Resonance Skill. This is the second one, Breach."],
        ["Basic Attack 4 kali, lalu Resonance Skill. Ini yang ketiga, Glare.", "Basic Attack 4 times, then Resonance Skill. This is the third one, Glare."],
        ["Basic Attack sekali lagi untuk membanting ke tanah.", "One more Basic Attack to slam into the ground."],
        ["Resonance Liberation dan Echo Skill, lalu ganti karakter.", "Resonance Liberation and Echo Skill, then swap."],
      ],
      foto: [v("luuk-intro", "Intro Skill-nya", "His Intro Skill"), v("luuk-aureole", "Awal rangkaian Aureole of Execution", "The start of the Aureole of Execution chain")],
    }),
    b("Kenapa 2 kali, lalu 4 kali?", "Why 2 attacks, then 4?", "Hafalkan alasannya, bukan angkanya. Aureole terbuka sesudah serangan udara ketiga.", "Remember the reason, not the numbers. Aureole unlocks after his third mid-air attack.", {
      butir: [
        ["Intro Skill melanjutkan ke serangan udara kedua. Jadi kamu cuma butuh 2 tekanan untuk sampai ke yang ketiga.", "Intro Skill leads into the second mid-air attack. So you only need 2 presses to reach the third."],
        ["Sesudah Ring dan Breach, urutannya mulai lagi dari awal. Tekanan pertama menjadi Golden Impale, serangan cepat ke arah musuh, lalu tiga serangan udara biasa.", "After Ring and Breach, the string starts over. The first press becomes Golden Impale, a quick dash at the enemy, followed by three normal mid-air attacks."],
        ["Tekan pendek saja. Kalau Basic Attack ditahan di udara, Luuk langsung jatuh ke tanah dan memakai STA.", "Keep the presses short. If you hold Basic Attack in the air, Luuk plunges to the ground and spends STA."],
      ],
      foto: [v("luuk-basic", "Rangkaian Basic Attack-nya", "His Basic Attack string")],
    }),
    b("Kenapa harus masuk lewat Outro Skill teman?", "Why enter through a teammate's Outro Skill?", "Karena bar Ichor Flow-nya langsung penuh. Bar ini yang menguatkan ketiga Aureole.", "Because it fills his Ichor Flow gauge at once. That gauge is what powers up all three Aureoles.", {
      butir: [
        ["Outro Skill teman memberi 200 Ichor Flow dan 12 Concerto Energy. Intro Skill Luuk menambah 100, jadi totalnya 300, pas penuh.", "A teammate's Outro Skill gives 200 Ichor Flow and 12 Concerto Energy. Luuk's Intro Skill adds 100, which makes 300, exactly full."],
        ["Saat penuh, dia masuk ke mode Aureate Judge. DMG Multiplier ketiga Aureole naik 110%, dan bantingan sesudahnya juga.", "When it is full, he enters Aureate Judge. The DMG Multiplier of all three Aureoles goes up by 110%, and so does the slam that follows."],
        ["Tiap Aureole memakai 100. Jadi satu giliran penuh pas untuk ketiganya.", "Each Aureole uses 100. So one full gauge covers exactly three of them."],
        ["Bonus 200 itu tidak berlaku di Co-op.", "The extra 200 does not apply in Co-op."],
      ],
    }),
    b("Bar-nya tidak penuh saat masuk?", "Gauge not full when he enters?", "Bonus dari teman punya jeda 24 detik, dihitung sejak Luuk terakhir masuk lewat Outro Skill. Kalau dia kembali lebih cepat dari itu, dia cuma dapat 100 dari Intro Skill.", "The teammate bonus has a 24-second wait, counted from the last time Luuk entered through an Outro Skill. If he comes back sooner than that, he only gets 100 from Intro Skill.", {
      butir: [
        ["Selesaikan dulu giliran kedua temannya. Jangan langsung kembali ke Luuk.", "Finish both teammates' turns first. Do not jump straight back to Luuk."],
        ["Sudah terlanjur masuk? Basic Attack, Resonance Skill, dan serangan emasnya juga mengisi bar saat kena musuh, tapi lebih lambat.", "Already in? Basic Attacks, Resonance Skill and his golden attacks also fill the gauge on hit, only more slowly."],
        ["Aureole tetap bisa keluar tanpa bar penuh, tapi Aureole dan bantingannya kehilangan bonus 110%.", "Aureole still works without a full gauge, but it and the slam lose the 110% bonus."],
      ],
    }),
    b("Memulai pertarungan", "Starting a fight", "Jangan mulai dengan Luuk. Tanpa Intro Skill, bar-nya kosong dan belum ada buff dari tim.", "Do not open with Luuk. Without Intro Skill his gauge is empty and no team buffs are up.", {
      butir: [
        ["Mulai dengan Mornye atau Shorekeeper, lanjut ke Denia atau Lynae, baru Luuk.", "Start with Mornye or Shorekeeper, move on to Denia or Lynae, and only then Luuk."],
        ["Terpaksa mulai dengan dia? Selesaikan 4 Basic Attack di tanah, atau pakai Heavy Attack untuk naik ke udara lalu serang 3 kali. Dua-duanya membuka Aureole.", "Forced to open with him? Finish 4 Basic Attacks on the ground, or use Heavy Attack to get airborne and attack 3 times. Both unlock Aureole."],
      ],
    }),
    b("Tiga bentuk Aureole of Execution", "The three forms of Aureole of Execution", "Tombolnya sama, serangannya berbeda. Angka ini di level 10, tanpa bonus 110%.", "Same button, different attacks. These numbers are at level 10, without the 110% bonus.", {
      butir: [
        ["Ring: 26,56% ×5 + 88,53%, atau sekitar 221%.", "Ring: 26.56% ×5 + 88.53%, or about 221%."],
        ["Breach: 95,91% ×3, atau sekitar 288%. Luuk menerjang ke depan dan mengenai musuh di jalurnya.", "Breach: 95.91% ×3, or about 288%. Luuk dashes forward and hits enemies along the way."],
        ["Glare: 354,11%. Serangan ini meninggalkan Ichor Deposit di tanah.", "Glare: 354.11%. It leaves an Ichor Deposit on the ground."],
        ["Semuanya dihitung sebagai Basic Attack DMG, walau tombolnya Resonance Skill. Jadi carilah Basic Attack DMG Bonus, bukan Resonance Skill DMG.", "All of them count as Basic Attack DMG, even though you press Resonance Skill. So look for Basic Attack DMG Bonus, not Resonance Skill DMG."],
      ],
      foto: [v("luuk-aureole-akhir", "Akhir rangkaiannya, sampai bantingan ke tanah", "The end of the chain, up to the slam")],
    }),
    b("Bantingan sesudah Glare", "The slam after Glare", "Gavel of Earthshaker memberi 306,90% di level 10, dan meledakkan Ichor Deposit untuk 153,45% lagi.", "Gavel of Earthshaker deals 306.90% at level 10, and sets off the Ichor Deposit for another 153.45%.", {
      butir: [
        ["Tekan Basic Attack selagi Luuk masih di udara. Bantingan ini juga memulihkan semua STA dan memberi 10 Concerto Energy.", "Press Basic Attack while Luuk is still in the air. The slam also restores all STA and gives 10 Concerto Energy."],
        ["Banting dulu, baru Resonance Liberation. Kalau dibalik, kesempatan membanting hilang.", "Slam first, then Resonance Liberation. The other way round, you lose the slam."],
        ["Ichor Deposit meledak sendiri sesudah 5 detik. Jadi kalau bantingannya terlewat, kamu masih dapat ledakannya.", "The Ichor Deposit goes off by itself after 5 seconds. So if you miss the slam, you still get the explosion."],
      ],
      foto: [v("luuk-gavel", "Gavel of Earthshaker", "Gavel of Earthshaker")],
    }),
    b("Resonance Liberation selalu terakhir", "Resonance Liberation always comes last", "Namanya Rewritten in Winter's Margins. DMG Multiplier-nya naik 25% untuk tiap Aureole yang sudah keluar, sampai 75%.", "It is called Rewritten in Winter's Margins. Its DMG Multiplier goes up by 25% for each Aureole already used, up to 75%.", {
      butir: [
        ["Ganti karakter menghapus tumpukan itu dan mengulang Aureole dari Ring. Jadi selesaikan gilirannya sebelum keluar.", "Swapping out removes those stacks and resets Aureole to Ring. So finish his turn before you leave."],
        ["Butuh 125 Resonance Energy, memberi 20 Concerto Energy, dan cooldown-nya 25 detik.", "It costs 125 Resonance Energy, gives 20 Concerto Energy and has a 25-second cooldown."],
        ["DMG-nya juga dihitung sebagai Basic Attack DMG. Senjata atau Echo yang menaikkan Resonance Liberation DMG tidak membantu.", "Its damage also counts as Basic Attack DMG. Weapons or Echoes that raise Resonance Liberation DMG do not help."],
      ],
      foto: [v("luuk-liberation", "Rewritten in Winter's Margins", "Rewritten in Winter's Margins")],
    }),
    b("Serang dengan Basic Attack atau Jump?", "Attack with Basic Attack or Jump?", "Serangan udara kedua dan ketiga bisa ditekan dengan dua tombol itu. Keduanya membuka Aureole.", "You can press either button for his second and third mid-air attacks. Both unlock Aureole.", {
      butir: [
        ["Jump: memberi tanda Tune Strain - Shifting selama 25 detik, dan Luuk menerima DMG 15% lebih kecil selama 1 detik.", "Jump: marks the enemy with Tune Strain - Shifting for 25 seconds, and Luuk takes 15% less DMG for 1 second."],
        ["Basic Attack: lebih mudah dihafal, karena kamu cuma memakai satu tombol. Intro Skill, Resonance Skill, dan Aureole juga memberi Shifting, jadi tandanya tetap ada.", "Basic Attack: easier to remember, since you only use one button. Intro Skill, Resonance Skill and Aureole also apply Shifting, so the mark is there anyway."],
      ],
    }),
    b("Resonance Skill biasa", "His normal Resonance Skill", "Golden Reflux membuat Luuk meluncur ke musuh, juga dari udara. Ada 2 pemakaian, cooldown-nya 8 detik, dan di level 10 DMG-nya 201,20%.", "Golden Reflux makes Luuk dash to the enemy, even in mid-air. It has 2 charges, an 8-second cooldown, and deals 201.20% at level 10.", {
      butir: [
        ["Pakai untuk mengejar bos yang menjauh.", "Use it to catch a boss that moves away."],
        ["Masih ada waktu sesudah Resonance Liberation? Pakai sekali sebelum ganti karakter, seperti di rotasi Alex & Noela Gaming.", "Time left after Resonance Liberation? Use it once before you swap, as Alex & Noela Gaming do in their rotation."],
        ["Lihat ikonnya dulu. Kalau Aureole sudah siap, tombol yang sama mengeluarkan Aureole.", "Check the icon first. Once Aureole is ready, the same button uses Aureole instead."],
      ],
    }),
    b("Bertahan di udara", "Staying safe in the air", "Luuk tidak bisa menyembuhkan diri, tapi dia punya dua perlindungan.", "Luuk cannot heal himself, but he has two kinds of protection.", {
      butir: [
        ["Dawnlit Keep: satu pukulan dikurangi 60%, dan dia tidak bisa diinterupsi selama 1 detik. Kamu dapat satu tiap kali masuk dengan Intro Skill.", "Dawnlit Keep: one hit is cut by 60%, and he cannot be interrupted for 1 second. You get one each time he enters with Intro Skill."],
        ["Dodge di udara membuat dia melayang sebentar dan melempar Ichor Blade. Bisa sampai 3 kali sebelum mendarat, dan memakai 5 STA per detik.", "Dodging in the air makes him hover for a moment and throw an Ichor Blade. It works up to 3 times before he lands, and costs 5 STA per second."],
        ["Dodge-nya tepat waktu? Tekan Basic Attack, dan dia langsung meluncur ke musuh. Golden Impale yang sudah siap hilang kalau kamu melakukan ini.", "Perfectly timed dodge? Press Basic Attack, and he dashes straight at the enemy. If Golden Impale was ready, you lose it."],
      ],
      foto: [v("luuk-hover", "Melayang sesudah Dodge di udara", "Hovering after a mid-air Dodge")],
    }),
    b("Tune Strain untuk Luuk Herssen", "Tune Strain for Luuk Herssen", "Tandai musuh dengan Shifting, lalu pakai Tune Break. Tandanya berubah menjadi Interfered selama 30 detik, dan di situlah DMG Luuk naik.", "Mark the enemy with Shifting, then use Tune Break. The mark becomes Interfered for 30 seconds, and that is when Luuk's damage goes up.", {
      butir: [
        ["Tiap tumpukan Interfered: 0,12% total DMG untuk tiap poin Tune Break Boost-nya. Misalnya 60 poin dan 2 tumpukan memberi 14,4%.", "Each Interfered stack: 0.12% total DMG for every point of his Tune Break Boost. For example, 60 points and 2 stacks give 14.4%."],
        ["Ditambah 5% DMG Amplification ke musuh itu untuk tiap 10 poin Tune Break Boost, sampai 30%. Jadi bagian ini penuh di 60 poin.", "Plus 5% DMG Amplification against that enemy for every 10 points of Tune Break Boost, up to 30%. So this part is full at 60 points."],
        ["Selama Luuk ada di tim, batas tumpukan Interfered naik 1.", "While Luuk is on the team, the Interfered stack limit goes up by 1."],
        ["ATK-nya naik 25% selama 20 detik tiap kali ada anggota tim yang memberi Shifting atau DMG Tune Break.", "His ATK goes up by 25% for 20 seconds whenever someone on the team applies Shifting or deals Tune Break DMG."],
      ],
    }),
    b("Dari mana Tune Break Boost-nya?", "Where does Tune Break Boost come from?", "Dari temannya. Inilah alasan tim Luuk sulit diganti.", "From his partners. This is why his team is hard to replace.", {
      ikon: [["Denia"], ["Reel of Spliced Memories"], ["Lynae"]],
      butir: [
        ["Denia di mode Tune Strain: 10 poin untuk tim, dan sampai 40 lagi dari Off-Tune Buildup Rate. Area Mornye sudah cukup untuk mencapai batas itu.", "Denia in Tune Strain mode: 10 points for the team, plus up to 40 more from Off-Tune Buildup Rate. Mornye's field alone is enough to reach that cap."],
        ["Set Reel of Spliced Memories ×5 di Denia: 20 lagi untuk tim. Dengan itu Luuk melewati 60 poin.", "Reel of Spliced Memories ×5 on Denia: another 20 for the team. That takes Luuk past 60 points."],
        ["Lynae: 40 poin dari Visual Impact selama 30 detik. Ganti mode Lynae ke Tune Strain.", "Lynae: 40 points from Visual Impact for 30 seconds. Switch Lynae to Tune Strain mode."],
      ],
    }),
    b("Kapan memakai Tune Break?", "When should you use Tune Break?", "Begitu tersedia, asalkan musuhnya sudah punya tanda Shifting. Siapa pun di tim boleh memakainya.", "As soon as it is available, as long as the enemy already has the Shifting mark. Anyone on the team can use it.", {
      butir: [
        ["Interfered berjalan 30 detik. Kalau kamu memakainya tepat sebelum atau di awal giliran Luuk, seluruh gilirannya kebagian.", "Interfered lasts 30 seconds. Use it right before or early in Luuk's turn, and it covers the whole turn."],
        ["Kalau anggota tim mengalahkan musuh yang terkena Interfered, Luuk menyimpan sampai 2 tumpukan. Tune Break berikutnya memindahkannya ke musuh lain yang punya tanda Shifting.", "When a team member defeats an enemy under Interfered, Luuk saves up to 2 stacks. The next Tune Break moves them to another enemy with the Shifting mark."],
      ],
    }),
    b("Tim terbaik", "Best teams", "Dua tim pertama disarankan Kuro Games. Yang ketiga dari WW Echoes.", "Kuro Games recommends the first two. The third comes from WW Echoes.", {
      ikon: "awal",
      butir: [
        ["Luuk Herssen, Denia, Mornye: tim terkuatnya. Denia menarik musuh dan menguatkan Luuk, Mornye mempercepat Tune Break dan menyembuhkan.", "Luuk Herssen, Denia, Mornye: his strongest team. Denia pulls enemies and powers up Luuk, while Mornye speeds up Tune Break and heals."],
        ["Luuk Herssen, Lynae, Mornye: kalau Denia belum ada.", "Luuk Herssen, Lynae, Mornye: if you do not have Denia."],
        ["Luuk Herssen, Denia, Lynae: tanpa healer. Hanya untuk kamu yang jago menghindar.", "Luuk Herssen, Denia, Lynae: no healer. Only for players who dodge well."],
      ],
    }),
    b("Seberapa jauh bedanya?", "How big is the gap?", "Persentasenya kami hitung dari tabel DPS Kanen (Mei 2026, versi 3.3), dengan Denia dan Mornye sebagai 100%.", "We worked out these percentages from Kanen's DPS table (May 2026, version 3.3), with Denia and Mornye as 100%.", {
      ikon: "awal",
      butir: [
        ["Lynae dan Mornye: 85%.", "Lynae and Mornye: 85%."],
        ["Lynae dan Shorekeeper: 81%.", "Lynae and Shorekeeper: 81%."],
        ["Denia dan Shorekeeper: 78%.", "Denia and Shorekeeper: 78%."],
        ["Lynae dan Sanhua, tanpa healer: 74%.", "Lynae and Sanhua, no healer: 74%."],
        ["Lynae dan Verina: 70%.", "Lynae and Verina: 70%."],
        ["Denia dan Verina: 68%.", "Denia and Verina: 68%."],
      ],
    }),
    b("Urutan main dengan Denia dan Mornye", "Turn order with Denia and Mornye", "Dari WW Echoes, versi 3.3. Pakai mode Tune Strain untuk Denia.", "From WW Echoes, version 3.3. Put Denia in Tune Strain mode.", {
      langkah: [
        ["Mornye: pasang areanya, jalankan gilirannya sampai Concerto Energy penuh, lalu ganti ke Denia.", "Mornye: place her field, play her turn until Concerto Energy is full, then swap to Denia."],
        ["Denia: Intro Skill, 1 Basic Attack, Resonance Skill, Resonance Liberation, 4 Basic Attack, Resonance Skill 2 kali, lalu Resonance Liberation lagi.", "Denia: Intro Skill, 1 Basic Attack, Resonance Skill, Resonance Liberation, 4 Basic Attacks, Resonance Skill 2 times, then Resonance Liberation again."],
        ["Luuk Herssen: rotasi mudah di atas.", "Luuk Herssen: the easy rotation above."],
        ["Kembali ke Mornye, lalu ulangi.", "Back to Mornye, then repeat."],
      ],
      pajang: ["Mornye", "Denia", "Luuk Herssen"],
    }),
    b("Buff Denia bisa hilang", "You can lose Denia's buff", "Outro Skill Denia memberi Luuk 15% All DMG Amplification, lalu 40% sesudah Luuk memberi Shifting.", "Denia's Outro Skill gives Luuk 15% All DMG Amplification, and 40% once Luuk applies Shifting.", {
      butir: [
        ["Kamu tidak perlu menekan apa-apa untuk itu. Intro Skill Luuk sudah memberi Shifting.", "You do not need to do anything for that. Luuk's Intro Skill already applies Shifting."],
        ["Buff-nya berjalan 16 detik, dan berakhir kalau Luuk diganti. Jadi jangan keluar di tengah rotasi.", "The buff lasts 16 seconds and ends if you swap Luuk out. So do not leave in the middle of his rotation."],
        ["Gilirannya lebih dari 16 detik? Kurangi jeda di antara tekanan, dan jangan melayang kalau tidak perlu menghindar.", "Does his turn take longer than 16 seconds? Leave less time between presses, and do not hover unless you need to dodge."],
      ],
    }),
    b("Urutan main dengan Lynae", "Turn order with Lynae", "Urutannya dari WW Echoes, versi 3.1: healer, sub-DPS, lalu Luuk. Giliran Lynae dari kartu rolang, versi 3.x.", "The order is from WW Echoes, version 3.1: healer, sub-DPS, then Luuk. Lynae's turn is from rolang's cards, version 3.x.", {
      langkah: [
        ["Mornye atau Shorekeeper dulu, sampai Concerto Energy penuh.", "Mornye or Shorekeeper first, until Concerto Energy is full."],
        ["Lynae: Intro Skill, Resonance Skill, Resonance Liberation, tahan Basic Attack, Jump 3 kali, lalu Visual Impact.", "Lynae: Intro Skill, Resonance Skill, Resonance Liberation, hold Basic Attack, Jump 3 times, then Visual Impact."],
        ["Luuk Herssen: rotasi mudah di atas.", "Luuk Herssen: the easy rotation above."],
      ],
      pajang: ["Mornye", "Shorekeeper", "Lynae"],
    }),
    b("Belum punya Mornye?", "No Mornye yet?", "Shorekeeper pengganti terbaiknya. Dengan Lynae, bedanya kecil.", "Shorekeeper is the best substitute. With Lynae, the gap is small.", {
      ikon: [["Shorekeeper"], ["Lynae", "Denia"], ["Verina"]],
      butir: [
        ["Kanen menjelaskan kenapa: Luuk agak kekurangan Crit, dan Shorekeeper memberinya. Mornye tetap sedikit lebih baik dan lebih nyaman.", "Kanen explains why: Luuk runs a little short on Crit stats, and Shorekeeper provides them. Mornye is still slightly better and more comfortable."],
        ["Kalau healer-nya Shorekeeper, pilih Lynae daripada Denia: 81% berbanding 78%.", "If Shorekeeper is your healer, choose Lynae over Denia: 81% against 78%."],
        ["Verina pilihan terakhir. Dia karakter standar, jadi lebih mudah didapat.", "Verina is the last choice. She is a standard character, so easier to get."],
      ],
    }),
    b("Tim murah dengan Sanhua", "The cheap team with Sanhua", "Sanhua karakter 4★. Outro Skill-nya memberi Luuk 38% Basic Attack DMG Amplification selama 14 detik atau sampai dia diganti, tapi Sanhua tidak memberi Tune Break Boost.", "Sanhua is a 4★. Her Outro Skill gives Luuk 38% Basic Attack DMG Amplification for 14 seconds or until he is swapped out, but she gives no Tune Break Boost.", {
      ikon: [["Sanhua", "Mornye"], ["Sanhua", "Shorekeeper", "Verina"], ["Sanhua"]],
      butir: [
        ["Dengan Mornye: sekitar 74% dari tim Lynae dan Mornye, kalau keduanya punya senjata khas. Itu hitungan Alex & Noela Gaming (Februari 2026, versi 3.1).", "With Mornye: about 74% of the Lynae and Mornye team, if those two have their signature weapons. That is from Alex & Noela Gaming's figures (February 2026, version 3.1)."],
        ["Haruyuki Noheka juga memakai Shorekeeper, atau Verina untuk yang termurah. Tapi A Silent Grantbeat (Juli 2026) menilai tim gratisnya lemah, jadi anggap ini sementara.", "Haruyuki Noheka also uses Shorekeeper, or Verina for the cheapest version. But A Silent Grantbeat (July 2026) rates his free team as weak, so treat it as temporary."],
        ["Giliran Sanhua singkat, dari WW Echoes: Intro Skill, Resonance Skill, Resonance Liberation, Heavy Attack, lalu Basic Attack.", "Sanhua's turn is short, as WW Echoes lists it: Intro Skill, Resonance Skill, Resonance Liberation, Heavy Attack, then Basic Attack."],
      ],
    }),
    b("Cocok dengan Anna?", "Does he work with Anna?", "Kurang cocok. Anna cuma punya Tune Concord dan Tune Rupture, sedangkan Luuk merespons Tune Strain.", "Not really. Anna only has Tune Concord and Tune Rupture, while Luuk responds to Tune Strain.", {
      ikon: [["Anna"], ["Denia"]],
      butir: [
        ["Pemain di chat resminya tidak sepakat. Ada yang bilang hasilnya dekat dengan Lynae, ada yang menganggapnya sama saja dengan Sanhua.", "Players in the official chat disagree. One says she comes close to Lynae, another says she is just a second Sanhua."],
        ["Jadi jangan menarik Anna untuk Luuk. Simpan untuk Denia, yang kembali 14 Januari.", "So do not pull Anna for Luuk. Save for Denia, who returns on 14 January."],
      ],
    }),
    b("Denia-nya perlu apa?", "What does his Denia need?", "Tidak banyak. Denia tanpa Resonance Chain dan tanpa senjata khasnya sudah cukup untuk tim ini.", "Not much. Denia with no Resonance Chain and no signature weapon is enough for this team.", {
      ikon: [["Denia"], ["Reel of Spliced Memories"], ["Luuk Herssen"]],
      butir: [
        ["Pastikan modenya Tune Strain. Di mode Fusion Burst, Outro Skill-nya tidak menguatkan Luuk.", "Make sure she is in Tune Strain mode. In Fusion Burst mode, her Outro Skill does not power up Luuk."],
        ["Pakai set Reel of Spliced Memories ×5.", "Give her Reel of Spliced Memories ×5."],
        ["Echo terbaikmu untuk Luuk dulu. Dia yang memberi sebagian besar DMG tim.", "Your best Echoes go to Luuk first. He deals most of the team's damage."],
      ],
    }),
    b("Punya Aemeath juga?", "Do you own Aemeath too?", "Keduanya berebut Mornye, Lynae, dan Denia. Dari tabel Kanen (versi 3.3), dua pembagian ini totalnya hampir sama.", "They compete for Mornye, Lynae and Denia. In Kanen's table (version 3.3), these two splits add up to nearly the same total.", {
      ikon: [["Denia", "Mornye", "Lynae", "Shorekeeper"], ["Lynae", "Mornye", "Denia", "Lupa"], ["Anna"]],
      butir: [
        ["Luuk dengan Denia dan Mornye, Aemeath dengan Lynae dan Shorekeeper.", "Luuk with Denia and Mornye, Aemeath with Lynae and Shorekeeper."],
        ["Luuk dengan Lynae dan Mornye, Aemeath dengan Denia dan Lupa.", "Luuk with Lynae and Mornye, Aemeath with Denia and Lupa."],
        ["Punya Anna? Pakai dia untuk Aemeath, jadi Lynae bebas untuk Luuk.", "Do you own Anna? Use her with Aemeath, which frees Lynae for Luuk."],
      ],
    }),
    b("Senjata khasnya: Daybreaker's Spine", "His signature weapon: Daybreaker's Spine", "Senjata terbaiknya. Di level 90 memberi 587 ATK dan Crit. Rate 24,3%.", "His best weapon. At level 90 it gives 587 ATK and 24.3% Crit. Rate.", {
      butir: [
        ["Di Rank 1: ATK 12%, lalu 20% Spectro DMG selama 4 detik sesudah memberi Basic Attack DMG.", "At Rank 1: 12% ATK, then 20% Spectro DMG for 4 seconds after dealing Basic Attack DMG."],
        ["Tiap memberi Shifting: 20% Basic Attack DMG Amplification dan mengabaikan 10% DEF musuh, selama 6 detik. Tiap Aureole memperbaruinya.", "Each time he applies Shifting: 20% Basic Attack DMG Amplification and ignores 10% of enemy DEF, for 6 seconds. Every Aureole refreshes it."],
        ["Zani juga bisa memakainya, tapi hasilnya kurang maksimal, kata Haruyuki Noheka.", "Zani can use it too, though less effectively, says Haruyuki Noheka."],
      ],
      foto: [senjata("Daybreaker's Spine", "Daybreaker's Spine, Gauntlets 5★", "Daybreaker's Spine, 5★ Gauntlets")],
    }),
    b("Senjata 5★ lain", "Other 5★ weapons", "Hitungan Alex & Noela Gaming dari Februari 2026 (versi 3.1), dengan senjata khasnya sebagai 100%.", "Alex & Noela Gaming's figures from February 2026 (version 3.1), with his signature as 100%.", {
      ikon: "awal",
      butir: [
        ["Pulsation Bracer: 85%. Juga Crit. Rate 24,3% dan ATK 12%. Melawan musuh yang terkena Interfered, Basic Attack DMG naik 6%, sampai 4 kali.", "Pulsation Bracer: 85%. Also 24.3% Crit. Rate and 12% ATK. Against enemies under Interfered, it adds 6% Basic Attack DMG, up to 4 times."],
        ["Blazing Justice: 84%. Ini senjata khas Zani. Pakai kalau sudah punya.", "Blazing Justice: 84%. This is Zani's signature weapon. Use it if you already own it."],
        ["Abyss Surges: 74%. Memberi ATK 36,4% dan Energy Regen 12,8%, tapi tidak memberi Crit.", "Abyss Surges: 74%. It gives 36.4% ATK and 12.8% Energy Regen, but no Crit stats."],
      ],
    }),
    b("Dari mana senjata 5★ itu?", "Where do those 5★ weapons come from?", "Pulsation Bracer dan Abyss Surges ada di banner senjata standar, dan di sana kamu memilih sendiri senjatanya.", "Pulsation Bracer and Abyss Surges are on the standard weapon banner, where you choose the weapon yourself.", {
      pajang: ["Pulsation Bracer", "Lustrous Tide"],
      butir: [
        ["Pilih Pulsation Bracer, dan pakai Lustrous Tide untuk menariknya.", "Choose Pulsation Bracer, and use Lustrous Tides to pull for it."],
        ["Daybreaker's Spine keluar bersama banner Luuk, jadi sekarang belum bisa didapat.", "Daybreaker's Spine comes with Luuk's banner, so you cannot get it right now."],
        ["Sudah punya Pulsation Bracer? Haruyuki Noheka menyarankan melewatkan senjata khasnya.", "Already own Pulsation Bracer? Haruyuki Noheka suggests skipping his signature."],
      ],
    }),
    b("Senjata 4★", "4★ weapons", "Dua yang pertama disarankan Kuro Games. Panduan pemain tidak sepakat mana yang lebih baik.", "Kuro Games recommends the first two. Player guides disagree on which one is better.", {
      ikon: "awal",
      butir: [
        ["Aether Strike: pilihan 4★ pertama WW Echoes, karena memberi Crit. DMG 40,5%. Bonus Resonance Liberation DMG-nya tidak berguna untuk Luuk.", "Aether Strike: WW Echoes' first 4★ choice, because it gives 40.5% Crit. DMG. Its Resonance Liberation DMG bonus does nothing for Luuk."],
        ["Celestial Spiral: ATK 18,2%, dan 10% lagi selama 16 detik sesudah Resonance Skill. Lebih menarik kalau Rank-nya sudah tinggi.", "Celestial Spiral: 18.2% ATK, and 10% more for 16 seconds after Resonance Skill. More attractive at a high Rank."],
        ["Hollow Mirage: ATK-nya hilang sedikit demi sedikit tiap kali kena pukul. Hanya kalau kamu jarang kena.", "Hollow Mirage: you lose some of its ATK each time you get hit. Only if you rarely do."],
      ],
    }),
    b("Set Echo utama", "Main Echo set", "Rite of Gilded Revelation ×5 dengan Twin Nova: Nebulous Cannon. Semua panduan yang kami baca sepakat soal set ini.", "Rite of Gilded Revelation ×5 with Twin Nova: Nebulous Cannon. Every guide we read agrees on this set.", {
      ikon: [["Rite of Gilded Revelation"], [], ["Twin Nova: Nebulous Cannon"], ["Hyvatia"]],
      butir: [
        ["Spectro DMG naik 10%, lalu 10% lagi sampai 3 kali dari Basic Attack DMG.", "10% Spectro DMG, then 10% more up to 3 times from dealing Basic Attack DMG."],
        ["Dengan 3 tumpukan, Resonance Liberation memberi 40% Basic Attack DMG Bonus.", "With 3 stacks, Resonance Liberation gives 40% Basic Attack DMG Bonus."],
        ["Nebulous Cannon di slot utama: 12% Spectro DMG dan 12% Basic Attack DMG. Echo ini COST 3, bukan COST 4.", "Nebulous Cannon in the main slot: 12% Spectro DMG and 12% Basic Attack DMG. This Echo is COST 3, not COST 4."],
        ["Hyvatia untuk COST 4, karena cuma itu yang ada di set ini.", "Hyvatia for COST 4, because it is the only one in this set."],
      ],
    }),
    b("Perlu Collapsar Blade juga?", "Do you need Collapsar Blade too?", "Tidak wajib. Kalau Twin Nova: Collapsar Blade ada di slot lain, Echo Skill-nya bergantian antara dua robot itu.", "It is optional. With Twin Nova: Collapsar Blade in another slot, the Echo Skill alternates between the two robots.", {
      butir: [
        ["Kanen sudah mengujinya, dan DPS-nya hampir sama.", "Kanen tested it, and the DPS is almost the same."],
        ["Jadi pilih COST 3 dengan substat terbaik, apa pun namanya, asalkan set-nya sama.", "So take whichever COST 3 has the best substats, as long as it is from the same set."],
      ],
    }),
    b("Echo sementara", "Echoes to start with", "Belum punya set-nya? Celestial Light ×5, set Spectro yang lama, sudah cukup untuk mulai.", "No full set yet? Celestial Light ×5, the older Spectro set, is enough to start with.", {
      pajang: ["Celestial Light"],
      butir: [
        ["Slot utama, kali ini COST 4: Jué menurut WW Echoes, atau Mourning Aix menurut Haruyuki Noheka.", "Main slot, COST 4 this time: Jué according to WW Echoes, or Mourning Aix according to Haruyuki Noheka."],
        ["Jangan habiskan banyak bahan di sini. Kamu akan menggantinya.", "Do not spend much on these. You will replace them."],
      ],
    }),
    b("Stat Echo", "Echo stats", "Pola COST 4, 3, 3, 1, 1. Dengan Rite of Gilded Revelation, Echo COST 3 yang ada di slot utama.", "COST pattern 4, 3, 3, 1, 1. With Rite of Gilded Revelation, a COST 3 Echo goes in the main slot.", {
      butir: [
        ["COST 4: Crit. Rate atau Crit. DMG, yang masih kurang.", "COST 4: Crit. Rate or Crit. DMG, whichever you lack."],
        ["COST 3: dua Spectro DMG Bonus, atau satu Spectro DMG Bonus dan satu ATK%. Kuro Games menyarankan kedua stat itu.", "COST 3: two Spectro DMG Bonus, or one Spectro DMG Bonus and one ATK%. Kuro Games recommends both stats."],
        ["COST 1: dua ATK%.", "COST 1: two ATK%."],
        ["Substat: Crit. Rate dan Crit. DMG, lalu ATK%, Basic Attack DMG Bonus, dan Energy Regen.", "Substats: Crit. Rate and Crit. DMG, then ATK%, Basic Attack DMG Bonus and Energy Regen."],
      ],
    }),
    b("Target stat", "Stat targets", "Angka di layar karakter, di luar pertarungan. Mulai dari yang ringan dulu.", "Numbers on the character screen, outside combat. Aim for the easier set first.", {
      butir: [
        ["Target ringan (Haruyuki Noheka, versi 3.1): ATK 2.200, Crit. Rate 70%, Crit. DMG 250%, Energy Regen 120%.", "Easier target (Haruyuki Noheka, version 3.1): 2,200 ATK, 70% Crit. Rate, 250% Crit. DMG, 120% Energy Regen."],
        ["Target tinggi (WW Echoes, versi 3.1 dan 3.5): ATK 2.400, Crit. Rate 70%, Crit. DMG 260%, Energy Regen 130%.", "High target (WW Echoes, versions 3.1 and 3.5): 2,400 ATK, 70% Crit. Rate, 260% Crit. DMG, 130% Energy Regen."],
        ["Dengan Daybreaker's Spine dan semua node stat, dia sudah punya Crit. Rate 37,3% sebelum Echo. Jadi dari Echo kamu butuh sekitar 33% lagi.", "With Daybreaker's Spine and all stat nodes, he already has 37.3% Crit. Rate before Echoes. So you need about 33% more from Echoes."],
        ["Resonance Liberation tidak siap di tiap giliran? Tambah Energy Regen dulu. Celestial Spiral juga membantu, karena memberi 6 Resonance Energy tiap Resonance Skill.", "Resonance Liberation not ready every turn? Add Energy Regen first. Celestial Spiral also helps, because it gives 6 Resonance Energy on each Resonance Skill."],
      ],
    }),
    b("Urutan menaikkan skill", "Skill level order", "Urutan dan levelnya dari WW Echoes. Panduan lain berbeda, misalnya Haruyuki Noheka menaikkan Forte Circuit sampai 10. Intro Skill selalu paling akhir.", "The order and levels are from WW Echoes. Other guides differ: Haruyuki Noheka, for example, takes Forte Circuit to 10. Intro Skill always comes last.", {
      langkah: [
        ["Buka kedua Inherent Skill dulu, saran Haruyuki Noheka. Penguat Tune Strain dan ATK 25%-nya ada di sana.", "Unlock both Inherent Skills first, as Haruyuki Noheka suggests. His Tune Strain boost and 25% ATK are there."],
        ["Resonance Liberation ke 10.", "Resonance Liberation to 10."],
        ["Resonance Skill ke 10. Ketiga Aureole ikut naik dari sini.", "Resonance Skill to 10. All three Aureoles level up with it."],
        ["Normal Attack ke 8.", "Normal Attack to 8."],
        ["Forte Circuit ke 8, untuk bantingannya.", "Forte Circuit to 8, for the slam."],
        ["Intro Skill ke 6.", "Intro Skill to 6."],
      ],
    }),
    b("Resonance Chain", "Resonance Chain", "Tanpa Resonance Chain dia sudah bisa dipakai. Kalau mau lebih, berhentilah di yang kedua atau ketiga, saran WW Echoes.", "He works without any nodes. If you want more, stop at the second or third node, as WW Echoes suggests.", {
      butir: [
        ["Pertama: serangan udara mendapat 150% DMG Bonus. Tiap Aureole yang diperkuat juga memberi satu Dawnlit Keep, jadi dia lebih sulit diinterupsi.", "First: mid-air attacks get 150% DMG Bonus. Each powered-up Aureole also gives a Dawnlit Keep, so he is harder to interrupt."],
        ["Kedua: DMG Multiplier Resonance Liberation naik 60%, dan DMG Amplification dari Tune Break Boost menjadi dua kali lipat, sampai 60%.", "Second: Resonance Liberation's DMG Multiplier goes up by 60%, and his DMG Amplification from Tune Break Boost doubles, up to 60%."],
        ["Ketiga: Aureole dan bantingannya naik 136% lagi selama Aureate Judge, dan tumpukan Interfered yang bisa dia simpan menjadi 4.", "Third: Aureoles and the slam go up by another 136% during Aureate Judge, and he can save up to 4 Interfered stacks."],
        ["Keempat: seluruh tim memberi DMG 20% lebih besar selama 20 detik sesudah Tune Break.", "Fourth: the whole team deals 20% more DMG for 20 seconds after a Tune Break."],
        ["Kelima: Intro Skill dan Outro Skill naik 80%, dan Golden Reflux naik 50%, dapat 1 pemakaian lagi, dan cooldown-nya 2 detik lebih singkat.", "Fifth: Intro Skill and Outro Skill go up by 80%, and Golden Reflux goes up by 50%, gets 1 more charge, and has a 2-second shorter cooldown."],
        ["Keenam: Aureole dan bantingan naik 30% sesudah Tune Break, Resonance Liberation naik sampai 120%, dan Interfered bertambah 2 tumpukan di atas batasnya.", "Sixth: Aureoles and the slam go up by 30% after a Tune Break, Resonance Liberation by up to 120%, and Interfered gains 2 stacks beyond its limit."],
      ],
    }),
    b("Senjata khas atau Resonance Chain dulu?", "Signature weapon or Resonance Chain first?", "Teman dulu, lalu senjata, baru Resonance Chain.", "Partners first, then the weapon, then Resonance Chain.", {
      ikon: [["Denia", "Mornye"], ["Daybreaker's Spine"], []],
      butir: [
        ["Mengganti Sanhua dengan Lynae menaikkan DMG tim sekitar 19% kalau Lynae dan Mornye memakai senjata murah, atau 36% dengan senjata khas mereka, dari hitungan Alex & Noela Gaming (versi 3.1). Jadi lengkapi timnya dulu.", "Replacing Sanhua with Lynae raises team damage by about 19% if Lynae and Mornye use cheap weapons, or 36% with their signatures, by Alex & Noela Gaming's figures (version 3.1). So complete his team first."],
        ["WW Echoes menaruh senjata khasnya di atas Resonance Chain pertama.", "WW Echoes ranks his signature weapon above the first node."],
        ["Kalau lanjut ke Resonance Chain, Alex & Noela Gaming menilai yang kedua paling bernilai, lalu yang ketiga.", "If you go on to Resonance Chain, Alex & Noela Gaming value the second node most, then the third."],
      ],
    }),
    b("Melawan banyak musuh", "Fighting groups", "Ini kelemahannya. Serangannya terpusat di satu musuh, dan dia tidak bisa mengumpulkan gerombolan.", "This is his weak spot. His attacks focus on one enemy, and he cannot gather a crowd.", {
      ikon: [["Denia"], ["Lynae"], []],
      butir: [
        ["Denia menutupinya. Areanya terus menarik musuh dan menjaga Interfered, juga saat dia di luar lapangan.", "Denia covers for that. Her field keeps pulling enemies and keeps Interfered going, even while she is off the field."],
        ["Dengan Lynae saja, Whimpering Wastes terasa berat, kata seorang pemain di chat resminya. Pakai tim lain di sana kalau ada.", "With only Lynae, Whimpering Wastes feels rough, says one player in the official chat. Use another team there if you have one."],
        ["Arahkan Breach supaya melewati beberapa musuh sekaligus.", "Aim Breach so it passes through several enemies at once."],
      ],
    }),
    b("Cocok untuk Endstate Matrix?", "Is he good in Endstate Matrix?", "Bisa, asalkan kamu memilih bosnya. Tapi jangan berharap skor tertinggi: di chat akhir Desember, pemain menaruhnya di bawah tim lain untuk siklus 4.0.", "He can work, as long as you pick the boss. Do not expect a top score, though: in chat in late December, players put him below other teams for the 4.0 cycle.", {
      ikon: [["Hyvatia"], ["Mornye"], ["Mornye", "Shorekeeper"], []],
      butir: [
        ["Hindari Hyvatia di siklus 4.0. Dia tahan terhadap DMG Spectro.", "Avoid Hyvatia in the 4.0 cycle. It resists Spectro DMG."],
        ["Menurut kami, Feilian Beringal lebih cocok. Tiap Tune Break menaikkan DMG 12,5%, sampai 4 kali, dan area Mornye mempercepatnya.", "We think Feilian Beringal suits him better. Each Tune Break raises DMG by 12.5%, up to 4 times, and Mornye's field speeds this up."],
        ["Mornye dan Shorekeeper punya 2 Vigor di fase ini, jadi bisa dipakai lagi di tim lain sesudah tim Luuk.", "Mornye and Shorekeeper have 2 Vigor this phase, so they can join another team after Luuk's."],
        ["Pilih Power Circuit Tune Break: 25% untuk seluruh tim sesudah memberi Shifting.", "Pick the Tune Break Power Circuit: 25% for the whole team after applying Shifting."],
      ],
    }),
    b("Gilirannya terasa lama?", "Does his turn feel slow?", "Seorang pemain butuh 15 detik untuk ketiga Aureole. Kalau kamu juga begitu, coba tiga hal ini.", "One player needed 15 seconds for all three Aureoles. If you do too, try these three things.", {
      butir: [
        ["Tetap di udara. Selama dia tidak menyentuh tanah, rangkaian serangannya tidak kembali ke awal.", "Stay in the air. His attack string does not reset while he is airborne."],
        ["Tekan Resonance Skill begitu ikonnya berubah. Jangan menunggu animasi Basic Attack selesai semua.", "Press Resonance Skill as soon as the icon changes. Do not wait for the whole Basic Attack animation."],
        ["Seorang pemain menyarankan Dodge untuk memotong animasi Basic Attack yang diperkuat, yang kami pahami sebagai Golden Impale. Coba sesudah rotasi biasanya lancar.", "One player suggests using Dodge to cut his enhanced Basic Attack short, which we take to mean Golden Impale. Try it once the normal rotation feels smooth."],
      ],
    }),
    b("Kesalahan yang sering terjadi", "Common mistakes", "Kalau DMG-nya terasa kecil, cek lima hal ini dulu.", "If his damage feels low, check these five things first.", {
      butir: [
        ["Resonance Liberation dipakai sebelum tiga Aureole keluar.", "Using Resonance Liberation before all three Aureoles."],
        ["Ganti karakter di tengah rangkaian, jadi Aureole mulai lagi dari Ring.", "Swapping in the middle of the chain, so Aureole starts again from Ring."],
        ["Kembali ke Luuk sebelum 24 detik, jadi bar-nya tidak penuh.", "Coming back to Luuk before 24 seconds have passed, so his gauge is not full."],
        ["Denia atau Lynae tidak di mode Tune Strain.", "Denia or Lynae is not in Tune Strain mode."],
        ["Echo atau senjatanya menaikkan Resonance Skill atau Resonance Liberation DMG. Hampir semua DMG Luuk adalah Basic Attack DMG.", "His Echoes or weapon raise Resonance Skill or Resonance Liberation DMG. Nearly all of Luuk's damage is Basic Attack DMG."],
      ],
    }),
    b("Bahan level dan skill", "Ascension and skill materials", "Untuk level 1 sampai 90 dan semua skill sampai 10. Kamu bisa mencicilnya sebelum banner-nya kembali.", "For level 1 to 90 and every skill to 10. You can collect these before his banner returns.", {
      ikon: "teks",
      butir: [
        ["Level: Suncoveter's Reach ×46 dan Edelschnee ×60.", "Levels: Suncoveter's Reach ×46 and Edelschnee ×60."],
        ["Skill: Gold in Memory ×26, dari bos mingguan.", "Skills: Gold in Memory ×26, from a weekly boss."],
        ["Exoswarm Pendant untuk level dan skill: Fractured ×29, Worn ×40, Chipped ×52, Intact ×61.", "Exoswarm Pendant for levels and skills: Fractured ×29, Worn ×40, Chipped ×52, Intact ×61."],
        ["Waveworn Shard untuk skill: LF ×25, MF ×28, HF ×55, FF ×67.", "Waveworn Shard for skills: LF ×25, MF ×28, HF ×55, FF ×67."],
        ["Shell Credit sekitar 3,05 juta untuk semuanya.", "About 3.05 million Shell Credits for everything."],
      ],
    }),
    b("Tempat mencari bahan dan Echo-nya", "Where to farm materials and Echoes", "Mulai dari bos Hyvatia. Dia memberi bahan level dan Echo COST 4-nya sekaligus.", "Start with the boss Hyvatia. It gives both his level material and his COST 4 Echo.", {
      ikon: "teks",
      butir: [
        ["Suncoveter's Reach: bos Hyvatia di Starward Riseway, tenggara Roya Frostlands.", "Suncoveter's Reach: the boss Hyvatia in Starward Riseway, in the southeast of the Roya Frostlands."],
        ["Edelschnee: 65 tempat di Lahai-Roi, menurut wiki komunitasnya. N.A.N.A. juga menjual 15, masing-masing 3.000 Shell Credit.", "Edelschnee: 65 spots in Lahai-Roi, according to the community wiki. N.A.N.A. also sells 15, at 3,000 Shell Credits each."],
        ["Gold in Memory: bos mingguan Sigillum di Gate of the Lost Star.", "Gold in Memory: the weekly boss Sigillum at the Gate of the Lost Star."],
        ["Exoswarm Pendant: musuh Roya Outcasts, misalnya Outcast Executioner dan Kronaclaw.", "Exoswarm Pendant: Roya Outcasts enemies, such as the Outcast Executioner and Kronaclaw."],
        ["Waveworn Shard: Forgery Challenge Lesson in Void.", "Waveworn Shard: the Forgery Challenge Lesson in Void."],
      ],
    }),
  ],
};

export const luuk = halaman("luuk-herssen", "Luuk Herssen", isi, {
  judul: n("Luuk Herssen di Wuthering Waves", "Wuthering Waves Luuk Herssen Guide"),
  topik: n("Build, Rotasi & Tim", "Build, Rotation & Teams"),
  kartu: n("Rotasi mudah, tim Denia dan Mornye, dan senjata pengganti", "The easy rotation, teams with Denia, other weapons"),
  ringkas: n("Kuasai rotasi tiga Aureole, pilih tim yang tepat, lalu cari senjata dan Echo yang cocok.", "Learn the three-Aureole rotation, pick the right team, then find the right weapon and Echoes."),
  utama: { posisi: "50% 30%", id: "Luuk Herssen, Spectro 5★, rilis di versi 3.1", en: "Luuk Herssen, 5★ Spectro, from Version 3.1" },
  fakta: [
    [n("Peran", "Role"), n("DPS utama Tune Strain", "Tune Strain main DPS")],
    [n("Attribute dan senjata", "Attribute and weapon"), n("Spectro, Gauntlets", "Spectro, Gauntlets")],
    [n("DMG utama", "Main damage"), n("Basic Attack DMG, mengikuti ATK", "Basic Attack DMG, scales with ATK")],
    [n("Senjata", "Weapon"), n("Daybreaker's Spine. Gantinya Pulsation Bracer", "Daybreaker's Spine. Pulsation Bracer as the substitute")],
    [n("Echo", "Echoes"), n("Rite of Gilded Revelation ×5 dengan Twin Nova: Nebulous Cannon", "Rite of Gilded Revelation ×5 with Twin Nova: Nebulous Cannon")],
    [n("Target", "Targets"), n("ATK 2.400, Crit. Rate 70%, Crit. DMG 260%, Energy Regen 130%", "2,400 ATK, 70% Crit. Rate, 260% Crit. DMG, 130% Energy Regen")],
    [n("Tim terbaik", "Best team"), n("Denia dan Mornye", "Denia and Mornye")],
    [n("Banner", "Banner"), n("Terakhir sampai 30 Juli 2026. Belum ada tanggal kembali", "Last one ended on 30 July 2026. No return date yet")],
  ],
});
