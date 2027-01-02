// Wuthering Waves: halaman topik Suisui (/panduan/suisui/). Skill dan rekomendasi resminya dari profil (5200, Juli 2026) dan Resonator Review (5811, Desember 2026),
// tanggal banner dari catatan versi 3.5 dan 3.8, angka skill dari wiki komunitas (wutheringwaves.fandom.com, Suisui/Combat, halaman senjata, Echo, dan bahannya).
// Build, rotasi, dan tim dari panduan pemain di Discord resmi, Juli sampai Desember 2026 (versi 3.5 sampai 4.0), ditambah chat akhir Desember 2026. Hitungan kami sendiri ditandai di teksnya.
import { b, halaman, n, senjata, v } from "./wuwa-topik-alat.mjs";

const isi = {
  judul: n("Suisui di Wuthering Waves", "Suisui in Wuthering Waves"),
  ket: n(
    "Suisui adalah healer dan support untuk tim Negative Status, seperti Glacio Chafe dan Havoc Bane. Gilirannya singkat, tapi buff-nya baru penuh kalau kamu keluar di saat yang tepat. Halaman ini menjelaskan tombolnya satu per satu, kenapa semua orang menyebut Energy Regen 260%, tim terbaik dan tim murahnya, serta senjata yang cukup.",
    "Suisui is a healer and support for Negative Status teams, such as Glacio Chafe and Havoc Bane. Her turn is short, but her buffs are only complete if you leave at the right moment. This page covers her buttons one by one, why everyone talks about 260% Energy Regen, her best and cheaper teams, and which weapons are enough."
  ),
  baris: [
    b("Apakah Suisui bisa didapat sekarang?", "Can you get Suisui right now?", "Tidak. Banner terakhirnya selesai 21 Desember 2026, dan tanggal kembalinya belum diumumkan.", "No. Her last banner ended on 21 December 2026, and no return date has been announced.", {
      butir: [
        ["Banner-nya baru dua kali: 30 Juli sampai 19 Agustus 2026 di versi 3.5, dan 3 sampai 21 Desember 2026 di versi 3.8.", "She has had two banners so far: 30 July to 19 August 2026 in version 3.5, and 3 to 21 December 2026 in version 3.8."],
        ["Butuh healer sekarang? Lihat tim yang kamu bangun. Mornye untuk tim Tune ada di banner sampai 14 Januari.", "Need a healer now? Look at the team you are building. Mornye, for Tune teams, is on banner until 14 January."],
      ],
    }),
    b("Apakah dia layak ditarik saat kembali?", "Is she worth pulling when she returns?", "Ya, kalau kamu punya Hiyuki atau Yangyang: Xuanling. Untuk tim lain, dia support yang nyaman, tapi bukan keharusan.", "Yes, if you own Hiyuki or Yangyang: Xuanling. For other teams she is a comfortable support, but not a must.", {
      ikon: [["Hiyuki", "Yangyang: Xuanling"], ["Shorekeeper"], []],
      butir: [
        ["Dengan keduanya, hampir semua buff Suisui terpakai.", "With either of them, nearly all of Suisui's buffs get used."],
        ["A Silent Grantbeat (Juli 2026) menyebutnya Shorekeeper untuk tim Negative Status: bisa masuk ke banyak tim, tapi bukan pilihan terbaik di semua tim Negative Status. Cartethyia dengan Ciaccona, misalnya, tetap lebih cocok dengan Chisa.", "A Silent Grantbeat (July 2026) calls her the Shorekeeper of Negative Status teams: she fits many teams, but is not the best pick on every Negative Status team. Cartethyia with Ciaccona, for example, still prefers Chisa."],
        ["Dia sudah kuat tanpa Resonance Chain, dan senjata 4★ sudah cukup.", "She is strong without Resonance Chain, and a 4★ weapon is enough."],
      ],
    }),
    b("Siapa yang cocok memakai dia?", "Who should use her?", "Lihat DPS utamamu. Suisui menolong yang memasang Negative Status, dan paling menolong yang memakainya habis.", "Look at your main DPS. Suisui helps those who inflict Negative Status, and helps most those who consume it.", {
      ikon: [["Hiyuki"], ["Yangyang: Xuanling"], ["Hsin"], ["Aemeath"], ["Zani", "Cartethyia"], ["Qingxiao", "Luuk Herssen"]],
      butir: [
        ["Hiyuki: pasangan terbaiknya, lewat Glacio Chafe.", "Hiyuki: her best match, through Glacio Chafe."],
        ["Yangyang: Xuanling: sama baiknya kalau Chisa juga ada, lewat Havoc Bane.", "Yangyang: Xuanling: just as good if you also have Chisa, through Havoc Bane."],
        ["Hsin: di tim Electro Flare bersama Electro Rover.", "Hsin: on the Electro Flare team with Electro Rover."],
        ["Aemeath: hanya di mode Fusion Burst, bersama Denia.", "Aemeath: only in Fusion Burst mode, with Denia."],
        ["Zani dan Cartethyia: bisa, lewat Spectro Frazzle dan Aero Erosion.", "Zani and Cartethyia: possible, through Spectro Frazzle and Aero Erosion."],
        ["DPS Tune seperti Qingxiao dan Luuk Herssen: pilih Mornye atau Shorekeeper saja.", "Tune DPS such as Qingxiao and Luuk Herssen: choose Mornye or Shorekeeper instead."],
      ],
    }),
    b("Cara kerjanya dalam satu kalimat", "How she works in one sentence", "Isi bar pertama, berubah bentuk, isi bar kedua, pasang area, lalu keluar selagi bar itu penuh.", "Fill the first gauge, change form, fill the second gauge, place her field, then leave while that gauge is full.", {
      pajang: ["Suisui"],
      langkah: [
        ["Bar pertama bernama Cloud Breath. Basic Attack mengisinya.", "The first gauge is Cloud Breath. Basic Attacks fill it."],
        ["Saat penuh, Resonance Skill mengubahnya ke Drizzle Stance. Intro Skill langsung membawanya ke sana.", "When it is full, Resonance Skill moves her into Drizzle Stance. Her Intro Skill takes her there directly."],
        ["Bar kedua bernama Floral Epistle, juga diisi Basic Attack.", "The second gauge is Floral Epistle, also filled by Basic Attacks."],
        ["Resonance Liberation memasang area. Keluar dengan Outro Skill, dan dia terus membantu dari luar lapangan.", "Resonance Liberation places a field. Leave with her Outro Skill, and she keeps helping while off the field."],
      ],
    }),
    b("Rotasi mudah: giliran pertama", "The easy rotation: her first turn", "Dari WW Echoes, versi 3.5. Ini untuk awal pertarungan, saat dia masuk tanpa Intro Skill. Kartu rolang cuma memakai 3 Basic Attack di langkah pertama, jadi tekan Resonance Skill begitu ikonnya berubah.", "From WW Echoes, version 3.5. Use this at the start of a fight, when she enters without an Intro Skill. rolang's cards use only 3 Basic Attacks in the first step, so press Resonance Skill as soon as its icon changes.", {
      langkah: [
        ["Basic Attack 4 kali. Cloud Breath penuh.", "Basic Attack 4 times. Cloud Breath is full."],
        ["Resonance Skill. Namanya sekarang Awakening Spring, dan Suisui pindah ke Drizzle Stance.", "Resonance Skill. It is now called Awakening Spring, and Suisui moves into Drizzle Stance."],
        ["Basic Attack sekali. Dia menukik ke tanah.", "Basic Attack once. She plunges to the ground."],
        ["Basic Attack 4 kali. Floral Epistle penuh.", "Basic Attack 4 times. Floral Epistle is full."],
        ["Resonance Liberation, lalu ganti karakter begitu Concerto Energy penuh.", "Resonance Liberation, then swap as soon as Concerto Energy is full."],
      ],
      foto: [v("suisui-basic", "Basic Attack di Zephyr Stance", "Basic Attacks in Zephyr Stance"), v("suisui-awakening", "Awakening Spring, pintu masuk ke Drizzle Stance", "Awakening Spring, her way into Drizzle Stance")],
    }),
    b("Rotasi mudah: giliran berikutnya", "The easy rotation: every later turn", "Lebih singkat, karena Intro Skill melewati bar pertama.", "Shorter, because her Intro Skill skips the first gauge.", {
      langkah: [
        ["Masuk dengan Intro Skill dari teman yang Concerto Energy-nya penuh.", "Enter with Intro Skill, from a teammate with full Concerto Energy."],
        ["Basic Attack sekali untuk menukik.", "Basic Attack once to plunge."],
        ["Basic Attack 4 kali.", "Basic Attack 4 times."],
        ["Resonance Liberation, lalu ganti karakter.", "Resonance Liberation, then swap."],
      ],
      foto: [v("suisui-intro", "Intro Skill-nya, Tinkling Jade", "Her Intro Skill, Tinkling Jade")],
    }),
    b("Kapan memakai Echo Skill dan Resonance Skill?", "When do Echo Skill and Resonance Skill go in?", "Selipkan keduanya tepat sebelum Resonance Liberation. Kartu rotasi rolang untuk versi 3.x memakai urutan ini.", "Put both in right before Resonance Liberation. rolang's rotation cards for version 3.x use this order.", {
      butir: [
        ["Jadi akhir gilirannya: 4 Basic Attack, Echo Skill, Resonance Skill, Resonance Liberation.", "So the end of her turn becomes: 4 Basic Attacks, Echo Skill, Resonance Skill, Resonance Liberation."],
        ["Resonance Skill memberi 100 Floral Epistle, jadi sekaligus menutup kekurangan kalau ada pukulan yang meleset.", "Resonance Skill gives 100 Floral Epistle, so it also covers the gap if one of your hits missed."],
        ["Pakai Variation? Jangan lewatkan Resonance Skill ini di giliran yang dimulai dengan Intro Skill. Efek Concerto Energy senjatanya keluar dari sana.", "Using Variation? Do not skip this Resonance Skill on turns that start with her Intro Skill. It triggers the weapon's Concerto Energy."],
      ],
    }),
    b("Dua bentuknya: Zephyr dan Drizzle", "Her two forms: Zephyr and Drizzle", "Suisui selalu mulai di Zephyr Stance. Kekuatannya ada di Drizzle Stance, yang berjalan 15 detik.", "Suisui always starts in Zephyr Stance. Her strength is in Drizzle Stance, which lasts 15 seconds.", {
      butir: [
        ["Zephyr Stance: cuma untuk mengisi Cloud Breath, sampai 120.", "Zephyr Stance: only there to fill Cloud Breath, up to 120."],
        ["Drizzle Stance: mengisi Floral Epistle, sampai 600, dan dia lebih sulit diinterupsi.", "Drizzle Stance: fills Floral Epistle, up to 600, and she is harder to interrupt."],
        ["Lewat 15 detik, dia kembali ke Zephyr Stance dan Floral Epistle kosong. Jadi jangan menunda Outro Skill.", "After 15 seconds she returns to Zephyr Stance and Floral Epistle is empty. So do not delay her Outro Skill."],
      ],
    }),
    b("Basic Attack di Drizzle Stance", "Basic Attacks in Drizzle Stance", "Selesaikan keempatnya. Dua serangan terakhir yang paling berguna.", "Finish all four. The last two do the real work.", {
      butir: [
        ["Serangan ketiga terus menarik musuh di dekatnya.", "The third attack keeps pulling in nearby enemies."],
        ["Serangan keempat memasang 1 Glacio Chafe, dan memberi 159,05% di level 10.", "The fourth attack inflicts 1 Glacio Chafe and deals 159.05% at level 10."],
        ["Dodge tepat waktu? Tekan Basic Attack sesudahnya, dan rangkaiannya mulai dari serangan pertama.", "Dodged at the right time? Press Basic Attack afterwards, and the string starts from the first attack."],
      ],
      foto: [v("suisui-drizzle", "Basic Attack di Drizzle Stance", "Basic Attacks in Drizzle Stance")],
    }),
    b("Awakening Spring dan Intro Skill", "Awakening Spring and Intro Skill", "Dua serangan ini melakukan hal yang sama, dan jauh lebih besar dari serangannya yang lain.", "These two attacks do the same job, and they hit far harder than anything else she has.", {
      butir: [
        ["DMG-nya 28,63% dari Max HP Suisui di level 10, bukan dari ATK.", "They deal 28.63% of Suisui's Max HP at level 10, not ATK."],
        ["Musuh di sekitarnya tertarik, dan terkena 1 Glacio Chafe.", "Nearby enemies are pulled in and take 1 Glacio Chafe."],
        ["Tiap 25 detik, satu dari keduanya mendapat Crit. Rate 80% dan Glacio DMG 240%, plus 18 Concerto Energy dan 13 Resonance Energy. Ini dari Inherent Skill Sky Over Water.", "Once every 25 seconds, one of them gets 80% Crit. Rate and 240% Glacio DMG, plus 18 Concerto Energy and 13 Resonance Energy. This comes from her Inherent Skill, Sky Over Water."],
        ["Karena Crit. Rate-nya sudah ada, kamu cuma perlu menambah Crit. DMG.", "Since the Crit. Rate is already there, you only need to add Crit. DMG."],
      ],
    }),
    b("Serangan menukik", "Her plunge attacks", "Di Drizzle Stance ada dua. Di rotasi mudah, kamu cuma memakai yang kedua.", "She has two in Drizzle Stance. The easy rotation only uses the second one.", {
      butir: [
        ["Illuminating Dew: tahan Basic Attack sesudah Heavy Attack. 104,98% di level 10.", "Illuminating Dew: keep holding Basic Attack after a Heavy Attack. 104.98% at level 10."],
        ["Swallow's Cut: lepas tombolnya saat Heavy Attack, atau tekan Basic Attack di udara. 107,65% di level 10.", "Swallow's Cut: release the button during a Heavy Attack, or press Basic Attack in mid-air. 107.65% at level 10."],
        ["Masing-masing memakai 30 STA, dan Heavy Attack-nya sendiri 20. Jadi cek STA dulu kalau kamu sering Dodge.", "Each costs 30 STA, and the Heavy Attack itself costs 20. So check your STA first if you dodge a lot."],
      ],
      foto: [v("suisui-swallow", "Swallow's Cut", "Swallow's Cut")],
    }),
    b("Dodge yang mengisi bar", "A dodge that fills her gauge", "Tekan Dodge di tengah serangan di darat. Dia memakai Parting Mist, dengan biaya 20 STA.", "Press Dodge in the middle of a ground attack. She uses Parting Mist, at a cost of 20 STA.", {
      butir: [
        ["Kalau tepat waktu, kamu dapat 35 Cloud Breath di Zephyr Stance, atau 102 Floral Epistle di Drizzle Stance.", "If you time it right, you get 35 Cloud Breath in Zephyr Stance, or 102 Floral Epistle in Drizzle Stance."],
        ["Di Drizzle Stance, Dodge ini tidak mengulang rangkaian Basic Attack dari awal kalau kamu cepat melanjutkannya.", "In Drizzle Stance, this dodge does not reset her Basic Attack string if you carry on quickly."],
      ],
      foto: [v("suisui-dodge", "Parting Mist", "Parting Mist")],
    }),
    b("Apa yang dilakukan areanya?", "What does her field do?", "Resonance Liberation memasang Ceaseless Landscape selama 30 detik. Cooldown-nya 25 detik, jadi bisa aktif terus, asalkan 175 Resonance Energy-nya siap dan kamu kembali sebelum 30 detik itu habis.", "Resonance Liberation places Ceaseless Landscape for 30 seconds. Its cooldown is 25 seconds, so it can stay up all the time, as long as her 175 Resonance Energy is ready and you return before those 30 seconds end.", {
      butir: [
        ["Batas tumpukan Glacio Chafe, Fusion Burst, Spectro Frazzle, atau Aero Erosion naik 3 selama 15 detik, tiap kali temanmu memasangnya atau memberi DMG-nya.", "The stack limit of Glacio Chafe, Fusion Burst, Spectro Frazzle or Aero Erosion goes up by 3 for 15 seconds whenever a teammate inflicts it or deals its damage."],
        ["Untuk Electro Flare, batas Electro Rage juga naik 3.", "For Electro Flare, the Electro Rage limit also goes up by 3."],
        ["Havoc Bane berbeda. Batasnya tidak naik. Yang memakai tumpukannya membuat Havoc DMG miliknya mengabaikan 6% DEF dan 12% Havoc RES selama 30 detik.", "Havoc Bane is different. Its limit does not go up. Whoever consumes the stacks has their own Havoc DMG ignore 6% DEF and 12% Havoc RES for 30 seconds."],
        ["Area ini juga membuka semua tambahan di Outro Skill. Tanpa area, kamu cuma dapat buff dasarnya.", "The field also unlocks every extra on her Outro Skill. Without it, you only get the basic buff."],
      ],
      foto: [v("suisui-liberation", "Song of Thoroughfare", "Song of Thoroughfare")],
    }),
    b("Apa yang didapat tim saat dia keluar?", "What does the team get when she leaves?", "Selalu 25% All DMG Amplification untuk seluruh tim, selama 30 detik. Sisanya mengikuti isi Floral Epistle, asalkan areanya aktif.", "Always 25% All DMG Amplification for the whole team, for 30 seconds. The rest depends on Floral Epistle, as long as her field is active.", {
      butir: [
        ["Berapa pun isinya: Reflecting Shadows selama 6 detik, supaya tim lebih sulit diinterupsi.", "Any amount: Reflecting Shadows for 6 seconds, which makes the team harder to interrupt."],
        ["200: Suisui melakukan satu Plume Step dari luar lapangan.", "200: Suisui performs one Plume Step from off the field."],
        ["400: Plume Step kedua, dan DMG karakter aktif naik sampai 12% selama punya Reflecting Shadows.", "400: a second Plume Step, and the active character deals up to 12% more DMG while they have Reflecting Shadows."],
        ["600: Plume Step ketiga, dan ATK sampai 50% untuk karakter yang masuk sesudah Outro Skill berikutnya.", "600: a third Plume Step, and up to 50% ATK for the character who enters after the next Outro Skill."],
        ["Tiap Plume Step memasang 1 Glacio Chafe, menyembuhkan karakter aktif, dan memperbarui Reflecting Shadows.", "Each Plume Step inflicts 1 Glacio Chafe, heals the active character and refreshes Reflecting Shadows."],
      ],
      foto: [v("suisui-outro", "Suisui keluar dengan Outro Skill, dan areanya tetap terpasang", "Suisui leaves with her Outro Skill, and her field stays up")],
    }),
    b("Kenapa DPS utama harus masuk ketiga?", "Why should the main DPS go third?", "Karena ATK 50% itu tidak jatuh ke karakter yang masuk tepat sesudah Suisui. Bonus itu menunggu satu Outro Skill lagi.", "Because that 50% ATK does not go to the character who comes in right after Suisui. It waits for one more Outro Skill.", {
      langkah: [
        ["Suisui keluar dengan Floral Epistle penuh, yaitu 600.", "Suisui leaves with full Floral Epistle, which is 600."],
        ["Sub-DPS menjalankan gilirannya, sementara Plume Step pertama keluar.", "Your sub-DPS plays their turn while the first Plume Step goes off."],
        ["Sub-DPS keluar dengan Outro Skill. DPS utama yang masuk mendapat Undulating Mist selama 14 detik.", "Your sub-DPS leaves with their Outro Skill. The main DPS coming in gets Undulating Mist for 14 seconds."],
        ["Tiap kali DPS utama memakai tumpukan Negative Status atau Electro Rage di musuh, ATK-nya naik selama 6 detik.", "Whenever the main DPS consumes Negative Status or Electro Rage stacks on the enemy, their ATK goes up for 6 seconds."],
      ],
    }),
    b("Karakter mana yang mendapat ATK itu?", "Which characters get that ATK bonus?", "Hanya yang memakai habis tumpukannya. Cuma memasang atau memberi DMG belum cukup tanpa Resonance Chain pertama.", "Only those who consume the stacks. Merely inflicting them or dealing their damage is not enough without her first Resonance Chain node.", {
      ikon: [["Hiyuki", "Yangyang: Xuanling", "Cartethyia"], ["Anna", "Qingxiao"]],
      butir: [
        ["Tabel yang dibagikan Flareinvain menyebut Hiyuki, Xuanling, dan Cartethyia sebagai contoh.", "The table Flareinvain shared names Hiyuki, Xuanling and Cartethyia as examples."],
        ["Di tim tanpa Negative Status, hitung cuma dua buff dari skill-nya: 25% dari Outro Skill, dan sampai 12% dari Reflecting Shadows. ATK tim dari set Echo dan senjata khasnya tetap jalan.", "On a team without Negative Status, count on just two buffs from her skills: 25% from her Outro Skill, and up to 12% from Reflecting Shadows. The team ATK from her Echo set and signature weapon still works."],
      ],
    }),
    b("Kenapa Energy Regen 260%?", "Why 260% Energy Regen?", "Dua buff besarnya dihitung dari Energy Regen di atas 200%, dan berhenti naik di 260%.", "Her two big buffs are counted from Energy Regen above 200%, and stop growing at 260%.", {
      butir: [
        ["200% atau kurang: DMG 0%, ATK 0%.", "200% or less: 0% DMG, 0% ATK."],
        ["230%: DMG 6%, ATK 25%.", "230%: 6% DMG, 25% ATK."],
        ["260%: DMG 12%, ATK 50%. Lebih dari ini tidak menambah kedua buff itu.", "260%: 12% DMG, 50% ATK. Going higher adds nothing to these two buffs."],
        ["Yang tetap jalan di bawah 200%: 25% All DMG Amplification, heal, dan batas tumpukan dari areanya.", "What still works below 200%: the 25% All DMG Amplification, her healing, and the stack limits from her field."],
      ],
    }),
    b("Bagaimana cara kerja heal-nya?", "How does her healing work?", "Heal-nya keluar saat kamu ganti karakter, bukan saat Suisui memukul.", "Her healing triggers when you swap characters, not when Suisui lands hits.", {
      langkah: [
        ["Awakening Spring atau Intro Skill memberi tiap anggota tim 1 Enrichment, sekali tiap 25 detik.", "Awakening Spring or Intro Skill gives every team member 1 Enrichment, once every 25 seconds."],
        ["Karakter yang masuk ke lapangan memakainya dan langsung sembuh.", "A character who comes onto the field uses it up and is healed at once."],
        ["Sesudah itu dia mendapat 10 Spring's Birth: heal kecil tiap 2 detik selama HP-nya belum penuh.", "They then get 10 Spring's Birth: a small heal every 2 seconds while their HP is not full."],
        ["Plume Step menyembuhkan karakter aktif, sampai 3 kali.", "Plume Steps heal the active character, up to 3 times."],
      ],
    }),
    b("Heal-nya terasa kecil?", "Does her healing feel small?", "Wajar. Heal-nya datang sedikit demi sedikit, dan ukurannya mengikuti Max HP Suisui.", "That is normal. It comes in small amounts, and it scales with Suisui's Max HP.", {
      butir: [
        ["Satu Spring's Birth menyembuhkan 62 ditambah 0,34% Max HP Suisui. Dengan 30.000 HP, itu 164 tiap 2 detik, atau 1.640 dari semuanya.", "One Spring's Birth heals 62 plus 0.34% of Suisui's Max HP. At 30,000 HP that is 164 every 2 seconds, or 1,640 in total."],
        ["Heal terbesarnya dari Plume Step: 2.755 tiap kali, dengan 30.000 HP dan Resonance Liberation level 10.", "Her biggest heal is Plume Step: 2,755 each time, at 30,000 HP and level 10 Resonance Liberation."],
        ["Ada teman yang sekarat? Masukkan dia ke lapangan, supaya Enrichment-nya terpakai.", "Is a teammate almost down? Bring them onto the field so their Enrichment gets used."],
        ["Masih kurang? Ganti satu Energy Regen yang berlebih dengan HP%, lalu naikkan Resonance Liberation dan Resonance Skill.", "Still not enough? Trade any spare Energy Regen for HP%, then level Resonance Liberation and Resonance Skill."],
      ],
    }),
    b("Dia bisa menyelamatkan teman yang hampir kalah", "She can save a teammate from defeat", "Inherent Skill Glimmering Gold bekerja sendiri, tapi cuma sekali tiap 10 menit.", "Her Inherent Skill Glimmering Gold works by itself, but only once every 10 minutes.", {
      butir: [
        ["Teman yang kena pukulan mematikan tidak kalah. Dia mendapat HP sebesar 50% HP Suisui saat itu.", "A teammate who takes a fatal hit is not knocked out. They get HP equal to 50% of Suisui's current HP."],
        ["Suisui kehilangan jumlah yang sama, tapi tidak pernah di bawah 1.", "Suisui loses the same amount, but never drops below 1."],
        ["Efek ini tidak menolong Suisui sendiri. Kalau HP-nya rendah sesudahnya, sembuhkan dia dulu.", "It does not protect Suisui herself. If her HP is low afterwards, heal her first."],
      ],
    }),
    b("Concerto Energy tidak penuh?", "Concerto Energy not full?", "Beberapa pemain di chat resminya mengalami ini. Biasanya cuma kurang sedikit.", "Some players in the official chat run into this. She usually misses it by just a little.", {
      butir: [
        ["Pastikan semua Basic Attack kena. Serangan yang meleset tidak memberi apa-apa.", "Make sure every Basic Attack lands. A missed hit gives nothing."],
        ["Tambahkan Echo Skill dan Resonance Skill sebelum Resonance Liberation.", "Add Echo Skill and Resonance Skill before Resonance Liberation."],
        ["Cek senjatanya. Firstlight's Herald, Stellar Symphony, dan Variation memberi 8 Concerto Energy tiap 20 detik di Rank 1. Call of the Abyss tidak.", "Check her weapon. Firstlight's Herald, Stellar Symphony and Variation give 8 Concerto Energy every 20 seconds at Rank 1. Call of the Abyss does not."],
        ["Masih kurang? Satu atau dua Basic Attack lagi sebelum keluar. Lebih baik begitu daripada keluar tanpa Outro Skill.", "Still short? Add one or two Basic Attacks before you leave. That beats leaving without her Outro Skill."],
      ],
    }),
    b("Resonance Liberation belum siap?", "Resonance Liberation not ready?", "Biayanya besar, 175 Resonance Energy. Kalau belum siap di giliran pertama, biasanya Energy Regen-nya masih rendah.", "It costs a lot: 175 Resonance Energy. If it is not ready on her first turn, her Energy Regen is usually still too low.", {
      butir: [
        ["Pakai Energy Regen di kedua Echo COST 3. Ini tambahan terbesar dari Echo.", "Use Energy Regen on both COST 3 Echoes. That is the biggest boost Echoes can give."],
        ["Belum siap juga? Jalankan giliran kedua temanmu dulu, lalu kembali ke Suisui.", "Still not ready? Play both teammates' turns first, then come back to Suisui."],
      ],
    }),
    b("Dia terus diinterupsi?", "Does she keep getting interrupted?", "Bagian paling rawan adalah Zephyr Stance, sebelum dia berubah bentuk.", "Zephyr Stance is the risky part, before she changes form.", {
      butir: [
        ["Masuklah dengan Intro Skill kapan pun bisa. Dia langsung ada di Drizzle Stance, yang lebih sulit diinterupsi.", "Enter with Intro Skill whenever you can. She goes straight into Drizzle Stance, where she is harder to interrupt."],
        ["Di awal pertarungan, tunggu serangan pertama bos lewat dulu, atau hindari dengan Parting Mist.", "At the start of a fight, let the boss's first attack pass, or avoid it with Parting Mist."],
        ["Resonance Chain pertama membantu, tapi hanya di Drizzle Stance: serangannya di sana kebal interupsi.", "Her first Resonance Chain node helps, but only in Drizzle Stance: her attacks there cannot be interrupted."],
      ],
    }),
    b("Boleh keluar di tengah gilirannya?", "Can you swap out in the middle of her turn?", "Boleh. Yang penting Floral Epistle penuh saat dia keluar dengan Outro Skill, bukan saat kamu bolak-balik.", "Yes. What matters is that Floral Epistle is full when she leaves with her Outro Skill, not every time you switch.", {
      butir: [
        ["Flareinvain menyebut tiga celah: sesudah Basic Attack ketiga, sesudah Awakening Spring, dan selama putaran Basic Attack ketiga di Drizzle Stance.", "Flareinvain points to three openings: after the third Basic Attack, after Awakening Spring, and during the spin of her third Basic Attack in Drizzle Stance."],
        ["Kembalilah sebelum Drizzle Stance 15 detiknya habis.", "Come back before the 15 seconds of Drizzle Stance run out."],
        ["Baru belajar? Lewati dulu. Rotasi tanpa bolak-balik lebih aman.", "New to her? Skip this at first. The rotation without switching is safer."],
      ],
    }),
    b("Tim terbaik", "Best teams", "Dua tim pertama dan tim Hsin juga disarankan Kuro Games. Sisanya dari panduan pemain.", "Kuro Games also recommends the first two teams and the Hsin team. The rest come from player guides.", {
      ikon: [["Hiyuki", "Lucilla", "Suisui"], ["Yangyang: Xuanling", "Chisa", "Suisui"], ["Hsin", "Rover", "Suisui"], ["Aemeath", "Denia", "Suisui"], ["Zani", "Phoebe", "Suisui"]],
      butir: [
        ["Hiyuki, Lucilla, Suisui: Glacio Chafe. Tim terbaiknya menurut beberapa panduan versi 3.5.", "Hiyuki, Lucilla, Suisui: Glacio Chafe. Her best team according to several version 3.5 guides."],
        ["Yangyang: Xuanling, Chisa, Suisui: Havoc Bane.", "Yangyang: Xuanling, Chisa, Suisui: Havoc Bane."],
        ["Hsin, Rover, Suisui: Electro Flare. Pakai Electro Rover.", "Hsin, Rover, Suisui: Electro Flare. Use Electro Rover."],
        ["Aemeath, Denia, Suisui: Fusion Burst. Punya Chisa? Dia lebih disarankan di tim ini.", "Aemeath, Denia, Suisui: Fusion Burst. Own Chisa? She is the preferred pick on this team."],
        ["Zani, Phoebe, Suisui: Spectro Frazzle.", "Zani, Phoebe, Suisui: Spectro Frazzle."],
      ],
    }),
    b("Urutan main dengan Hiyuki dan Lucilla", "Turn order with Hiyuki and Lucilla", "Urutannya dari WW Echoes, versi 3.5. Giliran Lucilla dari kartu rolang, versi 3.x.", "The order is from WW Echoes, version 3.5. Lucilla's turn is from rolang's cards, version 3.x.", {
      pajang: ["Suisui", "Lucilla", "Hiyuki"],
      langkah: [
        ["Suisui: rotasi mudah di atas.", "Suisui: the easy rotation above."],
        ["Lucilla: Intro Skill, tahan Resonance Skill, Resonance Liberation, Echo Skill, lalu tahan Basic Attack.", "Lucilla: Intro Skill, hold Resonance Skill, Resonance Liberation, Echo Skill, then hold Basic Attack."],
        ["Hiyuki: gilirannya sampai selesai. Langkahnya ada di halaman Hiyuki.", "Hiyuki: play her whole turn. The steps are on the Hiyuki page."],
        ["Kembali ke Suisui, lalu ulangi.", "Back to Suisui, then repeat."],
      ],
    }),
    b("Kenapa tim itu begitu kuat?", "Why is that team so strong?", "Glacio Bite milik Hiyuki mengikuti batas maksimum tumpukannya, dan area Suisui menaikkan batas itu.", "Hiyuki's Glacio Bite follows the maximum stack limit, and Suisui's field raises that limit.", {
      butir: [
        ["Satu giliran Suisui memasang sampai 5 Glacio Chafe: 1 dari Awakening Spring atau Intro Skill, 1 dari Basic Attack keempat, dan 3 dari Plume Step.", "One Suisui turn inflicts up to 5 Glacio Chafe: 1 from Awakening Spring or Intro Skill, 1 from the fourth Basic Attack, and 3 from Plume Steps."],
        ["Lucilla menurunkan Glacio RES musuh dan menaikkan DMG Glacio Chafe yang mereka terima.", "Lucilla lowers the enemy's Glacio RES and raises the Glacio Chafe DMG they take."],
        ["Hiyuki memakai habis tumpukannya, jadi dia mendapat ATK 50% dari Suisui.", "Hiyuki consumes the stacks, so she gets the 50% ATK from Suisui."],
      ],
    }),
    b("Urutan main dengan Xuanling dan Chisa", "Turn order with Xuanling and Chisa", "Urutannya dari WW Echoes, versi 3.5. Giliran Chisa dari kartu rolang, versi 3.x.", "The order is from WW Echoes, version 3.5. Chisa's turn is from rolang's cards, version 3.x.", {
      pajang: ["Suisui", "Chisa", "Yangyang: Xuanling"],
      langkah: [
        ["Suisui: rotasi mudah di atas.", "Suisui: the easy rotation above."],
        ["Chisa: Intro Skill, Resonance Skill, 4 Basic Attack, Echo Skill, Resonance Liberation, Resonance Skill, lalu tahan Basic Attack.", "Chisa: Intro Skill, Resonance Skill, 4 Basic Attacks, Echo Skill, Resonance Liberation, Resonance Skill, then hold Basic Attack."],
        ["Xuanling: gilirannya sampai selesai. Langkahnya ada di halaman Yangyang: Xuanling.", "Xuanling: play her whole turn. The steps are on the Yangyang: Xuanling page."],
        ["Kembali ke Suisui, lalu ulangi.", "Back to Suisui, then repeat."],
      ],
    }),
    b("Urutan main dengan Aemeath dan Denia", "Turn order with Aemeath and Denia", "Dari WW Echoes, versi 3.5. Pasang Aemeath dan Denia di mode Fusion Burst dulu.", "From WW Echoes, version 3.5. Put both Aemeath and Denia in Fusion Burst mode first.", {
      pajang: ["Suisui", "Denia", "Aemeath"],
      langkah: [
        ["Suisui: rotasi mudah di atas.", "Suisui: the easy rotation above."],
        ["Denia: Intro Skill, 1 Basic Attack, Resonance Skill, Resonance Liberation, 4 Basic Attack, Resonance Skill 2 kali, lalu Resonance Liberation lagi.", "Denia: Intro Skill, 1 Basic Attack, Resonance Skill, Resonance Liberation, 4 Basic Attacks, Resonance Skill 2 times, then Resonance Liberation again."],
        ["Aemeath: gilirannya sampai selesai. Langkahnya ada di halaman Aemeath.", "Aemeath: play her whole turn. The steps are on the Aemeath page."],
      ],
    }),
    b("Bisa dipakai untuk Aemeath sekarang?", "Can you use her with Aemeath now?", "Bisa, tapi cuma kalau kamu belum punya Mornye bersama Lynae atau Anna. Tim Tune Rupture tidak butuh Suisui.", "Yes, but only if you lack a full team of Lynae or Anna with Mornye. The Tune Rupture team has no use for Suisui.", {
      ikon: [["Aemeath"], ["Denia"], []],
      butir: [
        ["Aemeath ada di banner sampai 14 Januari 2027.", "Aemeath is on banner until 14 January 2027."],
        ["Denia kembali 14 Januari sampai 1 Februari 2027. Tanpa Denia, tim Fusion Burst ini belum jalan.", "Denia returns from 14 January to 1 February 2027. Without Denia, this Fusion Burst team does not really work."],
        ["Di mode Tune Rupture, tidak ada tumpukan Negative Status yang bisa dipakai, jadi ATK 50% dan batas tumpukannya terbuang.", "In Tune Rupture mode there are no Negative Status stacks to use, so the 50% ATK and the stack limits are wasted."],
      ],
    }),
    b("Tim murah", "Budget teams", "Tim pertama dari panduan RoseZayd, Desember 2026. Yang kedua dari Haruyuki Noheka, versi 3.5.", "The first team is from RoseZayd's guide, December 2026. The second is from Haruyuki Noheka, version 3.5.", {
      ikon: "awal",
      butir: [
        ["Hiyuki, Sanhua, Suisui: Sanhua karakter 4★, dan gilirannya singkat.", "Hiyuki, Sanhua, Suisui: Sanhua is a 4★, and her turn is short."],
        ["Rover, Buling, Suisui: pakai Electro Rover. Suisui satu-satunya karakter terbatas di sini, jadi anggap ini tim untuk mulai.", "Rover, Buling, Suisui: use Electro Rover. Suisui is the only limited character here, so treat it as a team to get started."],
      ],
    }),
    b("Belum punya Lucilla atau Chisa?", "No Lucilla or Chisa yet?", "Lynae pengganti yang disarankan kartu rolang untuk Hiyuki. Urutannya tetap: Suisui dulu, DPS utama terakhir.", "Lynae is the replacement rolang's cards suggest for Hiyuki. The order stays the same: Suisui first, main DPS last.", {
      ikon: [["Hiyuki", "Lynae", "Suisui"], ["Hiyuki", "Anna", "Suisui"], ["Yangyang: Xuanling", "Mortefi", "Suisui"]],
      butir: [
        ["Hiyuki, Lynae, Suisui: ada di kartu rolang untuk versi 3.x, dan masih dipakai pemain di akhir Desember.", "Hiyuki, Lynae, Suisui: on rolang's cards for version 3.x, and players still used it in late December."],
        ["Hiyuki, Anna, Suisui: bisa dipakai, tapi seorang pemain di chat resminya menilai Anna jauh di bawah Lucilla.", "Hiyuki, Anna, Suisui: playable, but one player in the official chat rates Anna well below Lucilla."],
        ["Yangyang: Xuanling, Mortefi, Suisui: kalau Chisa belum ada. Mortefi karakter 4★.", "Yangyang: Xuanling, Mortefi, Suisui: if you lack Chisa. Mortefi is a 4★."],
      ],
    }),
    b("Suisui atau Chisa?", "Suisui or Chisa?", "Dua support ini mirip, tapi membantu dengan cara berbeda. Angkanya dari tabel yang dibagikan Flareinvain dan wiki komunitasnya.", "These two supports look alike but help in different ways. The numbers are from the table Flareinvain shared and the community wiki.", {
      ikon: [["Chisa"], ["Suisui"], ["Yangyang: Xuanling"], ["Hiyuki"]],
      butir: [
        ["Chisa: batas semua Negative Status naik 3, termasuk Havoc Bane, dan 18% DEF musuh diabaikan.", "Chisa: raises the limit of every Negative Status by 3, including Havoc Bane, and 18% of enemy DEF is ignored."],
        ["Suisui: juga menaikkan batasnya 3, kecuali Havoc Bane. Ditambah DMG 25% untuk seluruh tim, sampai 12% lagi, dan ATK sampai 50%.", "Suisui: also raises the limits by 3, except Havoc Bane. On top of that: 25% DMG for the whole team, up to 12% more, and up to 50% ATK."],
        ["Cuma bisa pilih satu untuk Xuanling? Chisa.", "Can you only pick one for Xuanling? Chisa."],
        ["Untuk Hiyuki, pemain di akhir Desember menyebut keduanya bisa. Selisihnya kecil, jadi pakai yang sudah kamu punya.", "For Hiyuki, players in late December name either one. The gap is small, so use whichever you already own."],
      ],
    }),
    b("Suisui atau Shorekeeper?", "Suisui or Shorekeeper?", "Lihat apakah timmu memakai Negative Status.", "Check whether your team uses Negative Status.", {
      ikon: [["Suisui"], ["Shorekeeper"], []],
      butir: [
        ["Tim Negative Status: Suisui. Buff-nya lebih besar di sana.", "Negative Status teams: Suisui. Her buffs are bigger there."],
        ["Tim lain: Shorekeeper lebih aman. Dia memberi Crit dan heal yang tidak bergantung pada jenis tim.", "Other teams: Shorekeeper is safer. She gives Crit stats and healing that do not depend on the type of team."],
        ["Punya keduanya? Jangan rebutan senjata. Beri Stellar Symphony ke Shorekeeper, dan Variation ke Suisui.", "Own both? Do not let them fight over a weapon. Give Stellar Symphony to Shorekeeper, and Variation to Suisui."],
      ],
    }),
    b("Senjata khasnya: Firstlight's Herald", "Her signature weapon: Firstlight's Herald", "Senjata terbaiknya. Yang paling berharga adalah Energy Regen 77% di level 90.", "Her best weapon. The most valuable part is its 77% Energy Regen at level 90.", {
      butir: [
        ["Di Rank 1: HP 12%, dan 8 Concerto Energy sesudah Resonance Liberation, sekali tiap 20 detik.", "At Rank 1: 12% HP, and 8 Concerto Energy after Resonance Liberation, once every 20 seconds."],
        ["ATK seluruh tim naik 20% selama dia punya dua efek: satu dari memasang Glacio Chafe, satu dari menyembuhkan. Masing-masing 6 detik.", "The whole team gains 20% ATK while she has two effects: one from inflicting Glacio Chafe, one from healing. Each lasts 6 seconds."],
        ["Kalau dia sudah melakukan keduanya di lapangan, Outro Skill-nya memberi kedua efek itu lagi selama 6 detik.", "If she did both while on the field, her Outro Skill gives her both effects again for 6 seconds."],
      ],
      foto: [senjata("Firstlight's Herald", "Firstlight's Herald, Rectifier 5★", "Firstlight's Herald, 5★ Rectifier")],
    }),
    b("Senjata lain", "Other weapons", "Tiga ini yang disarankan Kuro Games selain senjata khasnya.", "These are the three that Kuro Games recommends besides her signature.", {
      ikon: "awal",
      butir: [
        ["Variation, 4★: pilihan murah terbaik menurut WW Echoes. Energy Regen 51,8%, dan 8 Concerto Energy dari Resonance Skill tiap 20 detik di Rank 1.", "Variation, 4★: the best budget choice according to WW Echoes. 51.8% Energy Regen, and 8 Concerto Energy from Resonance Skill every 20 seconds at Rank 1."],
        ["Stellar Symphony, 5★: senjata khas Shorekeeper. Energy Regen-nya juga 77%. Pakai kalau menganggur.", "Stellar Symphony, 5★: Shorekeeper's signature weapon. It also has 77% Energy Regen. Use it if nobody else needs it."],
        ["Call of the Abyss, 4★: Energy Regen 51,8% dan heal lebih besar, tapi tidak memberi Concerto Energy. Gilirannya jadi sedikit lebih lama.", "Call of the Abyss, 4★: 51.8% Energy Regen and stronger healing, but no Concerto Energy. Her turn takes a little longer."],
      ],
    }),
    b("Perlu senjata khasnya?", "Do you need her signature?", "Tidak. A Silent Grantbeat (Juli 2026) menyarankan Variation saja, dan banyak buff-nya tidak bergantung pada senjata.", "No. A Silent Grantbeat (July 2026) says to just use Variation, and many of her buffs do not depend on the weapon.", {
      ikon: [["Variation"], ["Firstlight's Herald"], ["Cosmic Ripples"]],
      butir: [
        ["Dengan Variation, kamu cuma butuh lebih banyak Energy Regen dari substat.", "With Variation, you simply need more Energy Regen from substats."],
        ["Tarik senjata khasnya kalau DPS utamamu sudah punya senjatanya sendiri.", "Pull for her signature only once your main DPS has their own weapon."],
        ["Jangan pakai Cosmic Ripples. ATK-nya hampir tidak berguna untuk Suisui.", "Do not use Cosmic Ripples. Its ATK does almost nothing for Suisui."],
      ],
    }),
    b("Dari mana senjatanya?", "Where do these weapons come from?", "Dua senjata 4★ itu yang paling mudah didapat.", "The two 4★ weapons are the easiest to get.", {
      pajang: ["Variation", "Call of the Abyss"],
      butir: [
        ["Variation: dari hampir semua banner, termasuk banner standar.", "Variation: from nearly every banner, including the standard ones."],
        ["Call of the Abyss: dibuat sendiri. Resepnya dari Shadow of the Towers.", "Call of the Abyss: you craft it. The recipe comes from Shadow of the Towers."],
        ["Firstlight's Herald: keluar bersama banner Suisui, jadi sekarang belum bisa didapat.", "Firstlight's Herald: comes with Suisui's banner, so you cannot get it right now."],
      ],
    }),
    b("Set Echo utama", "Main Echo set", "Song of Feathered Trace ×5 dengan Forbidden Bastion di slot utama. Panduan pemain dan Kuro Games sama-sama menyarankan set ini.", "Song of Feathered Trace ×5 with Forbidden Bastion in the main slot. Player guides and Kuro Games both recommend this set.", {
      ikon: [["Song of Feathered Trace"], [], ["Forbidden Bastion"], ["Thousand-Puppet Pavilion"]],
      butir: [
        ["Energy Regen naik 10% dari 2 potong.", "10% Energy Regen from 2 pieces."],
        ["Dengan 5 potong, memasang Glacio Chafe menaikkan ATK tim selama 10 detik: 0,1% untuk tiap 1% Energy Regen, paling tinggi 25%. Batas itu tercapai di 250%.", "With 5 pieces, inflicting Glacio Chafe raises the team's ATK for 10 seconds: 0.1% for every 1% Energy Regen, up to 25%. You reach that cap at 250%."],
        ["Forbidden Bastion di slot utama. Echo ini COST 3, bukan COST 4.", "Forbidden Bastion in the main slot. This Echo is COST 3, not COST 4."],
        ["Thousand-Puppet Pavilion untuk COST 4, karena cuma itu yang ada di set ini.", "Thousand-Puppet Pavilion for COST 4, because it is the only one in this set."],
      ],
    }),
    b("Stat Echo", "Echo stats", "Pola COST 4, 3, 3, 1, 1.", "COST pattern 4, 3, 3, 1, 1.", {
      butir: [
        ["COST 4: HP% atau Healing Bonus.", "COST 4: HP% or Healing Bonus."],
        ["COST 3: dua-duanya Energy Regen.", "COST 3: Energy Regen on both."],
        ["COST 1: dua-duanya HP%.", "COST 1: HP% on both."],
        ["Substat: Energy Regen sampai 260%, lalu HP%, lalu Crit. DMG.", "Substats: Energy Regen up to 260%, then HP%, then Crit. DMG."],
      ],
    }),
    b("HP atau Healing Bonus di COST 4?", "HP or Healing Bonus on COST 4?", "Keduanya benar. HP% lebih serbaguna, dan pemain yang menjawab di chat resminya memilih HP%.", "Both are fine. HP% does more, and the players who answered in the official chat picked HP%.", {
      butir: [
        ["HP%: menaikkan heal, DMG, dan HP yang dia berikan saat menyelamatkan teman.", "HP%: raises her healing, her damage, and the HP she hands over when she saves a teammate."],
        ["Healing Bonus: cuma untuk heal. Ini saran Kuro Games, dan cocok kalau timmu sering sekarat.", "Healing Bonus: for healing only. Kuro Games suggests it, and it suits you if your team often runs low."],
      ],
    }),
    b("Cara mencapai Energy Regen 260%", "How to reach 260% Energy Regen", "Hitungannya dengan dua Echo COST 3 Energy Regen dan set-nya lengkap. Semua senjata di level 90.", "These sums assume two Energy Regen COST 3 Echoes and the full set. All weapons are at level 90.", {
      ikon: [["Firstlight's Herald", "Stellar Symphony"], ["Variation", "Call of the Abyss"], []],
      butir: [
        ["Senjata 5★: 100% dasar, 77% senjata, 60% dari COST 3, 10% dari set. Totalnya 247%, jadi kurang 13% dari substat.", "5★ weapon: 100% base, 77% weapon, 60% from COST 3, 10% from the set. That is 247%, so you need 13% from substats."],
        ["Senjata 4★: 100%, 51,8%, 60%, dan 10%. Totalnya 221,8%, jadi kurang 38,2% dari substat.", "4★ weapon: 100%, 51.8%, 60% and 10%. That is 221.8%, so you need 38.2% from substats."],
        ["Belum sampai? Tiap 1% di atas 200% tetap berguna. Jangan menunggu sempurna untuk memakainya.", "Not there yet? Every 1% above 200% still counts. Do not wait for a perfect build before you use her."],
      ],
    }),
    b("Target stat", "Stat targets", "Energy Regen dulu, selalu. HP dan Crit. DMG menyusul.", "Energy Regen always comes first. HP and Crit. DMG come after.", {
      butir: [
        ["Target ringan (Haruyuki Noheka, versi 3.5): Energy Regen 260%, HP 30.000, Crit. Rate 40%, Crit. DMG 160%.", "Easier target (Haruyuki Noheka, version 3.5): 260% Energy Regen, 30,000 HP, 40% Crit. Rate, 160% Crit. DMG."],
        ["Target tinggi (WW Echoes, versi 3.5): Energy Regen 260%, HP 40.000, Crit. DMG 220%.", "High target (WW Echoes, version 3.5): 260% Energy Regen, 40,000 HP, 220% Crit. DMG."],
        ["Dia support, jadi target ringan sudah cukup. Simpan Echo terbaikmu untuk DPS utama.", "She is a support, so the easier target is enough. Save your best Echoes for your main DPS."],
      ],
    }),
    b("Echo sementara", "Echoes to start with", "Rejuvenating Glow ×5, set heal yang mungkin sudah kamu punya.", "Rejuvenating Glow ×5, a healing set you may already own.", {
      ikon: [["Rejuvenating Glow"], ["Fallacy of No Return"], []],
      butir: [
        ["Healing Bonus 10%, dan menyembuhkan teman menaikkan ATK tim 15% selama 30 detik.", "10% Healing Bonus, and healing a teammate raises the team's ATK by 15% for 30 seconds."],
        ["Fallacy of No Return di slot utama, sebagai Echo COST 4.", "Fallacy of No Return in the main slot, as the COST 4 Echo."],
        ["Energy Regen 10% dari set utamanya hilang, tapi Echo Skill Fallacy of No Return memberi 10% selama 20 detik, plus ATK tim 10%. Pakai sebelum dia keluar.", "You lose the 10% Energy Regen of her main set, but Fallacy of No Return's Echo Skill gives 10% for 20 seconds, plus 10% team ATK. Use it before she leaves."],
      ],
    }),
    b("Urutan menaikkan skill", "Skill level order", "Langkah pertama dari Haruyuki Noheka, sisanya dari WW Echoes, versi 3.5. Haruyuki Noheka menaikkan Forte Circuit sampai 10, dan Intro Skill cukup 6.", "The first step is from Haruyuki Noheka, the rest from WW Echoes, version 3.5. Haruyuki Noheka takes Forte Circuit to 10, and Intro Skill only to 6.", {
      langkah: [
        ["Buka kedua Inherent Skill dulu. Bonus Concerto Energy dan penyelamat temannya ada di sana.", "Unlock both Inherent Skills first. Her bonus Concerto Energy and the teammate save are there."],
        ["Resonance Liberation ke 10.", "Resonance Liberation to 10."],
        ["Resonance Skill dan Intro Skill ke 10.", "Resonance Skill and Intro Skill to 10."],
        ["Forte Circuit ke 6.", "Forte Circuit to 6."],
        ["Normal Attack ke 6.", "Normal Attack to 6."],
      ],
    }),
    b("Resonance Chain", "Resonance Chain", "Tanpa Resonance Chain dia sudah lengkap. Kalau mau lebih, berhentilah di yang kedua.", "She is complete without any nodes. If you want more, stop at the second.", {
      butir: [
        ["Pertama: ATK 50% juga aktif dari memasang Negative Status atau memberi DMG-nya, dan serangan Drizzle Stance kebal interupsi.", "First: the 50% ATK also triggers from inflicting Negative Status or dealing its damage, and her Drizzle Stance attacks cannot be interrupted."],
        ["Kedua: teman di dalam areanya mendapat Crit. DMG 50% selama 30 detik sesudah memasang Negative Status atau memakai Havoc Bane.", "Second: teammates inside her field get 50% Crit. DMG for 30 seconds after inflicting Negative Status or consuming Havoc Bane."],
        ["Ketiga: di Drizzle Stance, Resonance Skill langsung menyambung ke Basic Attack keempat, yang memberi 20 Concerto Energy dan 350 Floral Epistle tiap 25 detik.", "Third: in Drizzle Stance, Resonance Skill leads straight into the fourth Basic Attack, which gives 20 Concerto Energy and 350 Floral Epistle every 25 seconds."],
        ["Keempat: heal dari Enrichment dan Spring's Birth naik 50%.", "Fourth: healing from Enrichment and Spring's Birth goes up by 50%."],
        ["Kelima: DMG Multiplier Basic Attack dan Heavy Attack di Drizzle Stance naik 100%.", "Fifth: the DMG Multiplier of her Basic Attacks and Heavy Attack in Drizzle Stance goes up by 100%."],
        ["Keenam: Crit. DMG Intro Skill dan Awakening Spring naik 500%.", "Sixth: Crit. DMG of her Intro Skill and Awakening Spring goes up by 500%."],
      ],
    }),
    b("Senjata khas atau Resonance Chain dulu?", "Signature weapon or Resonance Chain first?", "Senjata khas dulu, kata WW Echoes. Tapi lengkapi timnya sebelum keduanya.", "Signature weapon first, says WW Echoes. But complete the team before either.", {
      ikon: [["Hiyuki", "Lucilla", "Chisa"], ["Firstlight's Herald"], []],
      butir: [
        ["Teman yang tepat membuat buff-nya terpakai. Ini langkah pertama.", "The right partners are what put her buffs to use. That is step one."],
        ["Lalu senjata khasnya, kalau Energy Regen-mu masih sulit dikejar.", "Then her signature, if Energy Regen is still hard to reach."],
        ["Baru Resonance Chain kedua. WW Echoes dan Haruyuki Noheka sama-sama menganggapnya titik berhenti yang bagus.", "Only then the second node. WW Echoes and Haruyuki Noheka both see it as a good place to stop."],
      ],
    }),
    b("Melawan banyak musuh", "Fighting groups", "Ini kelebihannya. Dia menarik musuh beberapa kali dalam gilirannya, jadi DPS utamamu tinggal memukul.", "This is a strong point. She pulls enemies in more than once per turn, so your main DPS only has to hit.", {
      butir: [
        ["Mulai di tengah gerombolan, lalu pakai Awakening Spring atau Intro Skill.", "Start in the middle of the crowd, then use Awakening Spring or Intro Skill."],
        ["Basic Attack ketiganya menjaga mereka tetap berkumpul.", "Her third Basic Attack keeps them together."],
        ["Pasang areanya di situ juga. Plume Step mengenai semua musuh di dalamnya.", "Place her field there too. Plume Steps hit every enemy inside it."],
      ],
    }),
    b("Cocok untuk Endstate Matrix?", "Is she good in Endstate Matrix?", "Sangat cocok. Di fase 4.0 dia punya 2 Vigor, jadi bisa masuk ke dua tim.", "Very much so. In the 4.0 phase she has 2 Vigor, so she can join two teams.", {
      ikon: [["Hiyuki", "Lucilla"], ["Hsin", "Rover"], []],
      butir: [
        ["Tim pertama: Hiyuki dan Lucilla, atau Xuanling dan Chisa.", "First team: Hiyuki and Lucilla, or Xuanling and Chisa."],
        ["Tim kedua: Hsin dan Electro Rover, atau DPS lain yang butuh healer.", "Second team: Hsin and Electro Rover, or any other DPS who needs a healer."],
        ["Pilih Power Circuit Negative Status: DMG 25%, dan Fusion Burst 80%.", "Pick the Negative Status Power Circuit: 25% DMG, and 80% for Fusion Burst."],
      ],
    }),
    b("Kesalahan yang sering terjadi", "Common mistakes", "Buff-nya terasa tidak ada? Cek lima hal ini dulu.", "Does it feel like she gives no buffs? Check these five things first.", {
      butir: [
        ["Energy Regen-nya di bawah 200%, jadi dua buff besarnya nol.", "Her Energy Regen is below 200%, so her two big buffs are zero."],
        ["Keluar sebelum Floral Epistle penuh.", "Leaving before Floral Epistle is full."],
        ["Keluar sebelum memakai Resonance Liberation. Tanpa areanya, Floral Epistle tidak berguna.", "Leaving before using Resonance Liberation. Without her field, Floral Epistle does nothing."],
        ["DPS utama masuk tepat sesudah Suisui, jadi ATK 50% jatuh ke karakter yang salah.", "The main DPS comes in right after Suisui, so the 50% ATK goes to the wrong character."],
        ["Kembali ke Suisui terlalu cepat. Selama dia di lapangan, Plume Step berhenti.", "Coming back to Suisui too soon. While she is on the field, her Plume Steps stop."],
      ],
    }),
    b("Bahan level dan skill", "Ascension and skill materials", "Untuk level 1 sampai 90 dan semua skill sampai 10. Kamu bisa mencicilnya sebelum banner-nya kembali.", "For level 1 to 90 and every skill to 10. You can collect these before her banner returns.", {
      ikon: "teks",
      butir: [
        ["Level: Solidarity's Loneflame ×46 dan Flowborne Dream ×60.", "Levels: Solidarity's Loneflame ×46 and Flowborne Dream ×60."],
        ["Skill: Skyward Glazed Heart ×26, dari bos mingguan.", "Skills: Skyward Glazed Heart ×26, from a weekly boss."],
        ["Autopuppet Kernel untuk level dan skill: LF ×29, MF ×40, HF ×52, FF ×61.", "Autopuppet Kernel for levels and skills: LF ×29, MF ×40, HF ×52, FF ×61."],
        ["String untuk skill: Spliced ×25, Broken ×28, Solidified ×55, Melodic ×67.", "String for skills: Spliced ×25, Broken ×28, Solidified ×55, Melodic ×67."],
        ["Shell Credit sekitar 3,05 juta untuk semuanya.", "About 3.05 million Shell Credits for everything."],
      ],
    }),
    b("Tempat mencari bahannya", "Where to farm her materials", "Hampir semuanya ada di Mengzhou, dan banyak yang sama dengan bahan Xuanling dan Hsin.", "Nearly everything is in Mengzhou, and much of it is shared with Xuanling and Hsin.", {
      ikon: "teks",
      butir: [
        ["Solidarity's Loneflame: bos Myriad Snare: Rustfire Chassis di Western Fang Peaks.", "Solidarity's Loneflame: the boss Myriad Snare: Rustfire Chassis in Western Fang Peaks."],
        ["Skyward Glazed Heart: bos mingguan Thousand-Puppet Pavilion di Court of Shackled Souls. Echo COST 4-nya juga dari bos ini.", "Skyward Glazed Heart: the weekly boss Thousand-Puppet Pavilion in the Court of Shackled Souls. Her COST 4 Echo comes from the same boss."],
        ["Flowborne Dream: ada 42 yang bisa dipetik di sekitar Xuanfang Hold, Eastern Xuan Peaks, dan Southern Yuan Hills. Huaxu Apothecary di Xuanfang Hold menjual 15 tiap minggu, masing-masing 3.000 Shell Credit.", "Flowborne Dream: 42 to collect around Xuanfang Hold, Eastern Xuan Peaks and Southern Yuan Hills. Huaxu Apothecary in Xuanfang Hold sells 15 each week, at 3,000 Shell Credits apiece."],
        ["Autopuppet Kernel: musuh Autopuppet. Forbidden Bastion di Censure Court memberinya juga, jadi kamu sekaligus mencari Echo utamanya.", "Autopuppet Kernel: Autopuppet enemies. Forbidden Bastion in the Censure Court drops it too, so you farm her main Echo at the same time."],
        ["String: Forgery Challenge Lesson in Sunset atau Silent Chasm.", "String: the Forgery Challenge Lesson in Sunset, or Silent Chasm."],
      ],
    }),
  ],
};

export const suisui = halaman("suisui", "Suisui", isi, {
  judul: n("Suisui di Wuthering Waves", "Wuthering Waves Suisui Guide"),
  topik: n("Build, Rotasi & Tim", "Build, Rotation & Teams"),
  kartu: n("Rotasi mudah, Energy Regen 260%, dan tim terbaiknya", "The easy rotation, 260% Energy Regen, best teams"),
  ringkas: n("Kuasai gilirannya yang singkat, kejar Energy Regen 260%, lalu pilih tim Negative Status yang tepat.", "Learn her short turn, reach 260% Energy Regen, then pick the right Negative Status team."),
  utama: { posisi: "50% 22%", id: "Suisui, Glacio 5★, rilis di versi 3.5", en: "Suisui, 5★ Glacio, from Version 3.5" },
  fakta: [
    [n("Peran", "Role"), n("Healer dan support Negative Status", "Healer and Negative Status support")],
    [n("Attribute dan senjata", "Attribute and weapon"), n("Glacio, Rectifier", "Glacio, Rectifier")],
    [n("Buff utama", "Main buff"), n("25% All DMG Amplification untuk tim, 30 detik", "25% All DMG Amplification for the team, 30 seconds")],
    [n("Senjata", "Weapon"), n("Firstlight's Herald. Gantinya Variation", "Firstlight's Herald. Variation as the substitute")],
    [n("Echo", "Echoes"), n("Song of Feathered Trace ×5 dengan Forbidden Bastion", "Song of Feathered Trace ×5 with Forbidden Bastion")],
    [n("Target", "Targets"), n("Energy Regen 260%, lalu HP 30.000", "260% Energy Regen, then 30,000 HP")],
    [n("Tim terbaik", "Best team"), n("Hiyuki dan Lucilla, atau Xuanling dan Chisa", "Hiyuki and Lucilla, or Xuanling and Chisa")],
    [n("Banner", "Banner"), n("Terakhir sampai 21 Desember 2026. Belum ada tanggal kembali", "Last one ended on 21 December 2026. No return date yet")],
  ],
});
