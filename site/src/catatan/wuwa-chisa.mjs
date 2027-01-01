// Wuthering Waves: halaman topik Chisa (/panduan/chisa/). Skill dan rekomendasi resminya dari profil (3595, November 2025) dan Resonator Review (5498, September 2026),
// tanggal banner dari catatan versi 2.8, 3.1, 3.3, dan 3.7, angka skill dari wiki komunitas (wutheringwaves.fandom.com, Chisa/Combat, halaman senjata, Echo, dan bahannya).
// Build, rotasi, dan tim dari panduan pemain di Discord resmi, November 2025 sampai Desember 2026 (versi 2.8 sampai 4.0), ditambah chat akhir Desember 2026. Hitungan kami sendiri ditandai di teksnya.
import { b, halaman, n, senjata, v } from "./wuwa-topik-alat.mjs";

const isi = {
  judul: n("Chisa di Wuthering Waves", "Chisa in Wuthering Waves"),
  ket: n(
    "Chisa adalah support Havoc yang menyembuhkan, memberi Shield, dan membuat tim Negative Status memukul lebih keras. Tombolnya terlihat banyak, tapi polanya selalu sama: isi bar, nyalakan gergaji, lalu tahan satu tombol. Halaman ini menjelaskan pola itu, siapa yang cocok ditemani Chisa, tim terbaik dan tim murahnya, serta apakah senjata khasnya perlu.",
    "Chisa is a Havoc support who heals, gives Shields and makes Negative Status teams hit harder. She seems to have a lot of buttons, but the pattern never changes: fill the gauge, start the chainsaw, then hold one button. This page explains that pattern, who she fits with, her best and cheaper teams, and whether you need her signature weapon."
  ),
  baris: [
    b("Apakah Chisa bisa didapat sekarang?", "Can you get Chisa right now?", "Tidak. Banner terakhirnya selesai 22 Oktober 2026, dan tanggal kembalinya belum diumumkan.", "No. Her last banner ended on 22 October 2026, and no return date has been announced.", {
      butir: [
        ["Banner-nya sudah empat kali: mulai 20 November 2025 (versi 2.8), 5 Februari 2026 (3.1), 21 Mei 2026 (3.3), dan 30 September 2026 (3.7).", "She has had four banners so far, starting on 20 November 2025 (version 2.8), 5 February 2026 (3.1), 21 May 2026 (3.3) and 30 September 2026 (3.7)."],
        ["Jadi dia termasuk yang sering kembali, tapi jarak itu bukan janji.", "So she comes back fairly often, but that pattern is not a promise."],
      ],
    }),
    b("Apakah dia layak ditarik saat kembali?", "Is she worth pulling when she returns?", "Ya, kalau kamu punya DPS Negative Status. Kalau tidak, support lain lebih berguna.", "Yes, if you own a Negative Status DPS. If not, another support will do more for you.", {
      ikon: [["Yangyang: Xuanling"], ["Cartethyia", "Aemeath", "Hiyuki"], []],
      butir: [
        ["Punya Xuanling? Chisa adalah teman terpentingnya.", "Own Xuanling? Chisa is her most important partner."],
        ["WW Echoes (versi 3.7) sangat menyarankannya untuk pemain lama dengan tim Cartethyia atau Aemeath. Untuk pemain baru, mereka menyebutnya pilihan, bukan keharusan.", "WW Echoes (version 3.7) highly recommends her to veteran players with a Cartethyia or Aemeath team. For new players they call her optional."],
        ["Dia sudah bekerja penuh tanpa Resonance Chain, dan senjata 4★ bisa dipakai.", "She does her full job without Resonance Chain, and a 4★ weapon is fine."],
      ],
    }),
    b("Siapa yang cocok ditemani Chisa?", "Who does she fit with?", "Tanya satu hal: apakah DPS utamamu memasang Negative Status, atau memberi DMG darinya? Kalau ya, Chisa cocok.", "Ask one question: does your main DPS inflict Negative Status, or deal its damage? If so, Chisa fits.", {
      ikon: [["Yangyang: Xuanling"], ["Cartethyia"], ["Hiyuki"], ["Aemeath"], ["Hsin"], ["Zani"], ["Qingxiao", "Luuk Herssen"]],
      butir: [
        ["Yangyang: Xuanling, lewat Havoc Bane.", "Yangyang: Xuanling, through Havoc Bane."],
        ["Cartethyia, lewat Aero Erosion.", "Cartethyia, through Aero Erosion."],
        ["Hiyuki, lewat Glacio Chafe.", "Hiyuki, through Glacio Chafe."],
        ["Aemeath, hanya di mode Fusion Burst bersama Denia.", "Aemeath, only in Fusion Burst mode with Denia."],
        ["Hsin, di tim Electro Flare bersama Electro Rover.", "Hsin, on the Electro Flare team with Electro Rover."],
        ["Zani: bisa, tapi dia tidak memakai semua buff Chisa. Ada penjelasannya di bawah.", "Zani: possible, but she does not use all of Chisa's buffs. More on that below."],
        ["DPS Tune seperti Qingxiao dan Luuk Herssen: pilih Mornye atau Shorekeeper.", "Tune DPS such as Qingxiao and Luuk Herssen: choose Mornye or Shorekeeper."],
      ],
    }),
    b("Cara kerjanya dalam satu kalimat", "How she works in one sentence", "Tandai musuh, isi bar sampai 100, nyalakan gergaji, tahan Basic Attack sampai ledakan terakhir, lalu keluar.", "Mark the enemy, fill the gauge to 100, start the chainsaw, hold Basic Attack until the final blast, then leave.", {
      pajang: ["Chisa"],
      langkah: [
        ["Resonance Skill menandai musuh. Tandanya bernama Unseen Snare.", "Resonance Skill marks the enemy. The mark is called Unseen Snare."],
        ["Basic Attack mengisi Ring of Chainsaw, sampai 100.", "Basic Attacks fill Ring of Chainsaw, up to 100."],
        ["Saat penuh, Resonance Skill berubah menjadi Serrated Loop. Tekan, dan Chisa masuk Chainsaw Mode.", "When it is full, Resonance Skill becomes Serrated Loop. Press it, and Chisa enters Chainsaw Mode."],
        ["Tahan Basic Attack. Bar-nya dipakai habis, lalu Sawring - Eradication keluar sendiri.", "Hold Basic Attack. It burns the gauge, then Sawring - Eradication comes out by itself."],
        ["Keluar dengan Outro Skill. Buff untuk timnya berjalan 20 detik.", "Leave with her Outro Skill. Her team buff runs for 20 seconds."],
      ],
    }),
    b("Rotasi mudah: giliran pertama", "The easy rotation: her first turn", "Dari kartu rolang, versi 3.x. Ini untuk awal pertarungan, saat Chisa masuk tanpa Intro Skill.", "From rolang's cards, version 3.x. Use this at the start of a fight, when Chisa enters without an Intro Skill.", {
      langkah: [
        ["Resonance Skill. Musuh ditandai.", "Resonance Skill. The enemy is marked."],
        ["Basic Attack 4 kali.", "Basic Attack 4 times."],
        ["Lompat, lalu Basic Attack sekali.", "Jump, then Basic Attack once."],
        ["Echo Skill, lalu Resonance Liberation. Ring of Chainsaw dapat 40 darinya.", "Echo Skill, then Resonance Liberation, which gives 40 Ring of Chainsaw."],
        ["Resonance Skill lagi, sekarang Serrated Loop.", "Resonance Skill again, now Serrated Loop."],
        ["Tahan Basic Attack sampai Sawring - Eradication selesai, lalu ganti karakter.", "Hold Basic Attack until Sawring - Eradication is done, then swap."],
      ],
      foto: [v("chisa-normal", "Rangkaian Basic Attack dan Heavy Attack-nya", "Her Basic Attack string and Heavy Attack"), v("chisa-forte", "Serrated Loop, lalu menahan Basic Attack sampai Sawring - Eradication", "Serrated Loop, then holding Basic Attack through to Sawring - Eradication")],
    }),
    b("Rotasi mudah: giliran berikutnya", "The easy rotation: every later turn", "Lebih singkat satu langkah, karena Intro Skill sudah memberi 20 Ring of Chainsaw.", "One step shorter, because her Intro Skill already gives 20 Ring of Chainsaw.", {
      langkah: [
        ["Masuk dengan Intro Skill dari teman yang Concerto Energy-nya penuh.", "Enter with Intro Skill, from a teammate with full Concerto Energy."],
        ["Resonance Skill, lalu Basic Attack 4 kali.", "Resonance Skill, then Basic Attack 4 times."],
        ["Echo Skill, Resonance Liberation, Resonance Skill.", "Echo Skill, Resonance Liberation, Resonance Skill."],
        ["Tahan Basic Attack sampai selesai, lalu ganti karakter.", "Hold Basic Attack until it ends, then swap."],
      ],
      foto: [v("chisa-intro", "Intro Skill-nya, Reverberance - Return", "Her Intro Skill, Reverberance - Return")],
    }),
    b("Resonance Skill kedua belum menyala?", "Second Resonance Skill not ready?", "Berarti Ring of Chainsaw belum 100, atau Chisa sedang di udara. Serrated Loop cuma bisa dipakai di tanah.", "Then Ring of Chainsaw is not at 100, or Chisa is in the air. Serrated Loop only works on the ground.", {
      butir: [
        ["Tambah Basic Attack sampai ikonnya berubah. Draugwen (versi 2.8) menyarankan cara ini untuk pemula, daripada menghitung pukulan.", "Add Basic Attacks until the icon changes. Draugwen (version 2.8) suggests this for beginners instead of counting hits."],
        ["Pukulan yang meleset tidak mengisi apa-apa, jadi berdirilah dekat musuhnya.", "Hits that miss fill nothing, so stand close to the enemy."],
        ["Yang mengisinya: Basic Attack, Resonance Skill pertama, Resonance Liberation (40), dan Intro Skill (20).", "What fills it: Basic Attacks, the first Resonance Skill, Resonance Liberation (40) and Intro Skill (20)."],
      ],
    }),
    b("Rangkaian Basic Attack", "Her Basic Attack string", "Namanya banyak, tapi kamu cuma perlu menekan tombol yang sama terus.", "There are many names, but you just keep pressing the same button.", {
      butir: [
        ["Dua serangan biasa, lalu Rending Lunge, lalu Death Snip.", "Two normal hits, then Rending Lunge, then Death Snip."],
        ["Death Snip yang paling berguna: dia menyembuhkan seluruh tim. Tekan lagi saat guntingnya terbuka untuk menambah DMG, dan sekali lagi untuk langsung menutupnya.", "Death Snip is the one that matters: it heals the whole team. Press again while the scissors are open for extra DMG, and once more to close them at once."],
        ["Sesudah Resonance Skill, rangkaiannya mulai langsung dari Rending Lunge. Itu sebabnya rotasinya dibuka dengan Resonance Skill.", "After Resonance Skill, the string starts straight from Rending Lunge. That is why the rotation opens with Resonance Skill."],
      ],
    }),
    b("Heavy Attack, perlu dipakai?", "Do you need her Heavy Attack?", "Tidak di rotasi mudah. Tapi dia jalan pintas ke Death Snip kalau kamu butuh heal.", "Not in the easy rotation. But it is a shortcut to Death Snip when you need healing.", {
      langkah: [
        ["Tahan Basic Attack. Chisa melompat dan menyerang dari udara.", "Hold Basic Attack. Chisa leaps up and attacks from the air."],
        ["Terus tahan sampai mendarat.", "Keep holding until she lands."],
        ["Tekan Basic Attack sampai Death Snip keluar.", "Press Basic Attack until Death Snip comes out."],
      ],
    }),
    b("Tanda di musuh: Unseen Snare", "The mark: Unseen Snare", "Semua buff DEF Chisa bergantung pada tanda ini. Lamanya 30 detik.", "All of Chisa's DEF effects depend on this mark. It lasts 30 seconds.", {
      butir: [
        ["Cara paling mudah: kenai musuh dengan Resonance Skill.", "The easiest way: hit the enemy with Resonance Skill."],
        ["Serangan sesaat sesudah Serrated Loop juga menandai, jadi tandanya diperbarui di akhir giliran.", "Hits shortly after Serrated Loop mark too, so it is refreshed near the end of her turn."],
        ["Mengunci musuh (lock on) juga menandainya.", "Locking on to an enemy also marks it."],
        ["Yang keempat: menahan Dodge sesudah Dodge yang tepat waktu.", "The fourth: holding Dodge after a well-timed dodge."],
      ],
      foto: [v("chisa-skill", "Eye of Unraveling menandai musuh, lalu Serrated Loop menariknya", "Eye of Unraveling marks the enemy, then Serrated Loop pulls it in")],
    }),
    b("Apa gunanya Havoc Bane?", "What does Havoc Bane do?", "Musuh yang ditandai mendapat 1 Havoc Bane tiap 2 detik saat kena serangan langsung dari timmu. Chisa tidak perlu ada di lapangan.", "A marked enemy gets 1 Havoc Bane every 2 seconds while your team hits it directly. Chisa does not need to be on the field.", {
      butir: [
        ["Tiap tumpukan menurunkan DEF musuh 2%.", "Each stack lowers the enemy's DEF by 2%."],
        ["Batasnya 3, jadi 6%. Dengan Outro Skill Chisa batasnya 6, jadi 12%.", "The limit is 3, so 6%. With Chisa's Outro Skill the limit is 6, so 12%."],
        ["Semua DPS dapat ini, apa pun jenis timnya.", "Every DPS benefits from this, whatever the team."],
      ],
    }),
    b("Apa yang didapat tim saat dia keluar?", "What does the team get when she leaves?", "Outro Skill-nya memberi Resonant Thread of Closure ke seluruh tim selama 20 detik. Isinya dua.", "Her Outro Skill gives the whole team Resonant Thread of Closure for 20 seconds. It does two things.", {
      butir: [
        ["Batas tumpukan semua Negative Status dan Electro Rage di musuh naik 3 selama 15 detik, asalkan serangannya kena.", "The stack limit of every Negative Status and Electro Rage on the enemy goes up by 3 for 15 seconds, as long as your hits land."],
        ["Yang memasang Negative Status atau memberi DMG darinya mendapat Thread of Bane selama 15 detik: serangannya mengabaikan 18% DEF musuh yang ditandai.", "Whoever inflicts Negative Status or deals its damage gets Thread of Bane for 15 seconds: their attacks ignore 18% of a marked enemy's DEF."],
      ],
      foto: [v("chisa-outro", "Chisa keluar dengan Outro Skill, dan Rover membawa buff-nya", "Chisa leaves with her Outro Skill, and Rover carries the buff")],
    }),
    b("Kenapa dia tidak cocok di semua tim?", "Why does she not fit every team?", "Karena 18% DEF itu harus dipicu oleh temannya sendiri, lewat Negative Status.", "Because teammates have to trigger that 18% DEF themselves, through Negative Status.", {
      butir: [
        ["DPS tanpa Negative Status tidak mendapat Thread of Bane, dan tidak memakai batas tumpukan yang naik.", "A DPS without Negative Status gets no Thread of Bane, and has no use for the higher stack limits."],
        ["Yang tersisa cuma 12% dari Havoc Bane, heal, Shield, dan tarikannya.", "All that is left is the 12% from Havoc Bane, her healing, the Shield and the pull."],
      ],
    }),
    b("Serrated Loop: menarik musuh", "Serrated Loop: pulling enemies in", "Resonance Skill kedua menahan musuh di tempat dan menariknya ke satu titik.", "Her second Resonance Skill holds enemies in place and drags them to one spot.", {
      butir: [
        ["Musuhnya berpencar? Tahan Resonance Skill untuk menarik lebih lama.", "Are they spread out? Hold Resonance Skill to keep pulling."],
        ["Cuma satu bos? Tekan saja sekali, lalu langsung tahan Basic Attack.", "Just one boss? Tap it once, then hold Basic Attack right away."],
      ],
    }),
    b("Di dalam Chainsaw Mode", "Inside Chainsaw Mode", "Tahan Basic Attack dari awal sampai akhir. Kalau cuma ditekan, tiap tahap harus kamu lanjutkan sendiri.", "Hold Basic Attack from start to finish. If you only tap it, you have to trigger each stage yourself.", {
      butir: [
        ["Urutannya: Sawring - Blitz tahap 2, tahap 3, lalu Sawring - Eradication. Semuanya keluar sendiri selama tombolnya ditahan.", "The order: Sawring - Blitz stage 2, stage 3, then Sawring - Eradication. It all follows by itself while you hold."],
        ["Semua DMG di sini dihitung sebagai Resonance Liberation DMG.", "All damage here counts as Resonance Liberation DMG."],
        ["Lepas tombolnya untuk berhenti dan menghindar. Sesudah itu tekan Basic Attack untuk melanjutkan.", "Release the button to stop and dodge. Then press Basic Attack to carry on."],
      ],
    }),
    b("Jangan keluar sebelum Sawring - Eradication", "Do not leave before Sawring - Eradication", "Pukulan terakhir ini adalah inti gilirannya. Di sinilah DMG, Shield, dan Concerto Energy-nya keluar sekaligus.", "This last hit is what her whole turn builds up to. Damage, Shield and Concerto Energy all arrive here.", {
      butir: [
        ["Shield untuk seluruh tim selama 30 detik.", "A Shield for the whole team, for 30 seconds."],
        ["45 Concerto Energy sekaligus.", "45 Concerto Energy at once."],
        ["Tiap 1 Ring of Chainsaw yang terpakai menambah kekuatannya. Hitungan kami di level 10, tanpa Resonance Liberation: 257,67% kalau kosong, 516,67% kalau 100 terpakai semua.", "Every 1 Ring of Chainsaw you burn makes it stronger. By our count at level 10, without Resonance Liberation: 257.67% with none, 516.67% with all 100."],
      ],
    }),
    b("Kenapa gergajinya mati sendiri?", "Why does the chainsaw stop by itself?", "Karena Chisa terlalu lama tidak memukul. Chainsaw Fever turun ke 0, dan dia keluar dari Chainsaw Mode.", "Because Chisa went too long without hitting anything. Chainsaw Fever drops to 0, and she leaves Chainsaw Mode.", {
      butir: [
        ["Sesudah itu dia masuk Burnout, dan Ring of Chainsaw terkuras cepat. Bar-nya harus penuh lagi sebelum gergajinya bisa dinyalakan.", "She then enters Burnout, and Ring of Chainsaw drains quickly. The gauge must be full again before you can restart the chainsaw."],
        ["Pukul musuh secepatnya untuk menghentikannya. Resonance Liberation dan Intro Skill juga bisa.", "Hit an enemy quickly to stop it. Resonance Liberation and Intro Skill also work."],
        ["Bos mau terbang atau pindah? Tunda Serrated Loop sampai dia kembali.", "Is the boss about to fly off or move? Save Serrated Loop until it is back."],
      ],
    }),
    b("Resonance Liberation: pakai sebelum gergaji", "Resonance Liberation: use it before the chainsaw", "Moment of Nihility menguatkan gergajinya selama 15 detik. Jadi dia harus keluar sebelum Serrated Loop, bukan sesudah Eradication.", "Moment of Nihility powers up the chainsaw for 15 seconds. So it goes in before Serrated Loop, never after Eradication.", {
      butir: [
        ["DMG Multiplier serangan gergaji dan Eradication naik 120%. Tambahan dari Ring of Chainsaw juga naik 120%.", "The DMG Multipliers of her chainsaw attacks and Eradication go up by 120%. The bonus from Ring of Chainsaw also goes up by 120%."],
        ["Dia juga menyembuhkan tim, dan memberi 40 Ring of Chainsaw serta 20 Concerto Energy.", "It also heals the team, and gives 40 Ring of Chainsaw and 20 Concerto Energy."],
        ["Biayanya 125 Resonance Energy, dengan cooldown 25 detik.", "It costs 125 Resonance Energy, with a 25 second cooldown."],
      ],
      foto: [v("chisa-liberation", "Moment of Nihility", "Moment of Nihility")],
    }),
    b("Seberapa besar heal dan Shield-nya?", "How big are her heals and Shield?", "Semuanya mengikuti ATK Chisa, bukan HP. Hitungan kami dengan 2.300 ATK, skill level 10, tanpa Healing Bonus:", "They all scale with Chisa's ATK, not HP. Our count at 2,300 ATK, level 10 skills and no Healing Bonus:", {
      butir: [
        ["Resonance Liberation: 5.365 untuk tiap anggota tim di dekatnya.", "Resonance Liberation: 5,365 for each nearby team member."],
        ["Death Snip: 2.299.", "Death Snip: 2,299."],
        ["Shield dari Sawring - Eradication: 7.664.", "Shield from Sawring - Eradication: 7,664."],
        ["Chisa sendiri mendapat 20% Healing Bonus dan 20% Havoc DMG selama 12 detik dari Intro Skill atau Resonance Liberation, lewat Inherent Skill All Ends Here.", "Chisa herself gets 20% Healing Bonus and 20% Havoc DMG for 12 seconds from Intro Skill or Resonance Liberation, through her Inherent Skill All Ends Here."],
      ],
    }),
    b("Heal-nya kurang?", "Not enough healing?", "Chisa cuma menyembuhkan saat dia di lapangan. Sesudah keluar, yang menjaga tim adalah Shield-nya.", "Chisa only heals while she is on the field. Once she leaves, her Shield is what protects the team.", {
      butir: [
        ["Temanmu sekarat? Pakai Resonance Liberation dulu, baru lanjutkan rotasinya.", "Is a teammate almost down? Use Resonance Liberation first, then carry on."],
        ["Pastikan Death Snip selesai, jangan dipotong terlalu awal.", "Let Death Snip finish instead of cutting it short."],
        ["Masih kurang? Ganti set Echo-nya ke Rejuvenating Glow. Caranya ada di bawah.", "Still not enough? Switch her Echo set to Rejuvenating Glow, explained below."],
      ],
    }),
    b("Dodge di udara dan dodge yang menandai", "Her mid-air dodge, and the dodge that marks", "Dua gerakan ini tidak wajib, tapi sangat membantu melawan bos yang rajin menyerang.", "Neither is required, but both help a lot against bosses that keep attacking.", {
      butir: [
        ["Lifethread - Glide: tekan Dodge saat Chisa di udara, misalnya di tengah Heavy Attack atau saat terlempar. Biayanya 50 dari 100 Lifethread - Jetstream, jadi dua kali berturut-turut kalau penuh. Musuh yang ditandai ikut tertarik.", "Lifethread - Glide: press Dodge while Chisa is in the air, for example during her Heavy Attack or when she is launched. It costs 50 of her 100 Lifethread - Jetstream, so two in a row when full. Marked enemies get pulled along."],
        ["Retraction: sesudah Dodge yang tepat waktu di darat, terus tahan Dodge. Dia menahan musuh dan menandainya, dengan 178,93% di level 10.", "Retraction: after a well-timed dodge on the ground, keep holding Dodge. It holds the enemy in place and marks it, for 178.93% at level 10."],
        ["Glide tidak bisa dipakai di Chainsaw Mode. Di sana, lepaskan Basic Attack lalu Dodge biasa.", "Glide does not work in Chainsaw Mode. There, release Basic Attack and dodge normally."],
      ],
    }),
    b("Dia terus diinterupsi?", "Does she keep getting interrupted?", "Gergajinya bisa dihentikan musuh. Ini keluhan yang hilang dengan Resonance Chain pertama, tapi ada cara tanpa itu.", "Enemies can break up her chainsaw. Her first Resonance Chain node fixes that, but you can manage without it.", {
      butir: [
        ["Mulai Serrated Loop tepat sesudah serangan besar bos lewat.", "Start Serrated Loop right after the boss's big attack has passed."],
        ["Melihat serangan datang? Lepas tombolnya, Dodge, lalu tahan Basic Attack lagi.", "See an attack coming? Release, dodge, then hold Basic Attack again."],
      ],
    }),
    b("Concerto Energy tidak penuh?", "Concerto Energy not full?", "Biasanya karena dia keluar sebelum Eradication, yang memberi 45.", "Usually because she left before Eradication, which gives 45.", {
      butir: [
        ["Dari tiga sumber terbesarnya kamu dapat 75: 45 dari Eradication, 20 dari Resonance Liberation, 10 dari Intro Skill. Sisanya dari pukulan.", "Her three biggest sources add up to 75: 45 from Eradication, 20 from Resonance Liberation, 10 from Intro Skill. The rest comes from hits."],
        ["Di giliran pertama tidak ada Intro Skill. Lompat dan Basic Attack di rotasi pembuka menutup kekurangannya.", "Her first turn has no Intro Skill. The jump and extra Basic Attack in the opener help cover that."],
        ["Masih kurang sedikit? Beri satu atau dua Basic Attack lagi sebelum keluar.", "Still just short? Add one or two Basic Attacks before you leave."],
      ],
    }),
    b("Resonance Liberation belum siap?", "Resonance Liberation not ready?", "Naikkan Energy Regen dulu. Panduan versi 3.7 menyebut 120% sampai 130%.", "Raise her Energy Regen first. Version 3.7 guides name 120% to 130%.", {
      ikon: [["Lustrous Razor"], []],
      butir: [
        ["Lustrous Razor sudah memberi 12,8% di Rank 1.", "Lustrous Razor already gives 12.8% at Rank 1."],
        ["Belum siap juga? Tahan Serrated Loop sebentar, dan pukul sampai energinya cukup. Gergaji tanpa Resonance Liberation jauh lebih lemah.", "Still not ready? Hold back Serrated Loop and keep hitting until you have the energy. The chainsaw is far weaker without Resonance Liberation."],
      ],
    }),
    b("Tim terbaik", "Best teams", "Empat tim pertama juga disarankan Kuro Games. Sisanya dari panduan pemain.", "Kuro Games also recommends the first four teams. The rest come from player guides.", {
      ikon: [["Yangyang: Xuanling", "Chisa", "Suisui"], ["Hiyuki", "Lucilla", "Chisa"], ["Aemeath", "Denia", "Chisa"], ["Hsin", "Rover", "Chisa"], ["Cartethyia", "Ciaccona", "Chisa"], ["Zani", "Phoebe", "Chisa"]],
      butir: [
        ["Yangyang: Xuanling, Chisa, Suisui: Havoc Bane.", "Yangyang: Xuanling, Chisa, Suisui: Havoc Bane."],
        ["Hiyuki, Lucilla, Chisa: Glacio Chafe.", "Hiyuki, Lucilla, Chisa: Glacio Chafe."],
        ["Aemeath, Denia, Chisa: Fusion Burst.", "Aemeath, Denia, Chisa: Fusion Burst."],
        ["Hsin, Rover, Chisa: Electro Flare. Pakai Electro Rover.", "Hsin, Rover, Chisa: Electro Flare. Use Electro Rover."],
        ["Cartethyia, Ciaccona, Chisa: Aero Erosion.", "Cartethyia, Ciaccona, Chisa: Aero Erosion."],
        ["Zani, Phoebe, Chisa: Spectro.", "Zani, Phoebe, Chisa: Spectro."],
      ],
    }),
    b("Urutan main dengan Xuanling dan Suisui", "Turn order with Xuanling and Suisui", "Dari kartu rolang, versi 3.x. Chisa di tengah, supaya buff-nya baru saat Xuanling masuk.", "From rolang's cards, version 3.x. Chisa goes in the middle, so her buff is fresh when Xuanling comes in.", {
      pajang: ["Suisui", "Chisa", "Yangyang: Xuanling"],
      langkah: [
        ["Suisui: gilirannya sampai Resonance Liberation. Langkahnya ada di halaman Suisui.", "Suisui: play her turn up to Resonance Liberation. The steps are on the Suisui page."],
        ["Chisa: rotasi giliran berikutnya di atas, karena dia masuk dengan Intro Skill.", "Chisa: the later-turn rotation above, because she enters with Intro Skill."],
        ["Xuanling: gilirannya sampai selesai. Langkahnya ada di halaman Yangyang: Xuanling.", "Xuanling: play her whole turn. The steps are on the Yangyang: Xuanling page."],
        ["Kembali ke Suisui, lalu ulangi.", "Back to Suisui, then repeat."],
      ],
    }),
    b("Urutan main dengan Hiyuki dan Lucilla", "Turn order with Hiyuki and Lucilla", "Dari kartu rolang, versi 3.x. Di tim ini Chisa membuka.", "From rolang's cards, version 3.x. Chisa opens on this team.", {
      pajang: ["Chisa", "Lucilla", "Hiyuki"],
      langkah: [
        ["Chisa: rotasi giliran pertama di atas.", "Chisa: the first-turn rotation above."],
        ["Lucilla: Intro Skill, tahan Resonance Skill, Resonance Liberation, Echo Skill, lalu tahan Basic Attack.", "Lucilla: Intro Skill, hold Resonance Skill, Resonance Liberation, Echo Skill, then hold Basic Attack."],
        ["Hiyuki: gilirannya sampai selesai. Langkahnya ada di halaman Hiyuki.", "Hiyuki: play her whole turn. The steps are on the Hiyuki page."],
        ["Kembali ke Chisa, sekarang dengan Intro Skill.", "Back to Chisa, now with Intro Skill."],
      ],
    }),
    b("Urutan main dengan Aemeath dan Denia", "Turn order with Aemeath and Denia", "Dari kartu rolang, versi 3.x. Pasang Aemeath dan Denia di mode Fusion Burst dulu.", "From rolang's cards, version 3.x. Put both Aemeath and Denia in Fusion Burst mode first.", {
      pajang: ["Chisa", "Denia", "Aemeath"],
      langkah: [
        ["Chisa: rotasi giliran pertama di atas.", "Chisa: the first-turn rotation above."],
        ["Denia: Intro Skill, 1 Basic Attack, Resonance Skill, Resonance Liberation, 4 Basic Attack, Resonance Skill 2 kali, Echo Skill, lalu Resonance Liberation lagi.", "Denia: Intro Skill, 1 Basic Attack, Resonance Skill, Resonance Liberation, 4 Basic Attacks, Resonance Skill 2 times, Echo Skill, then Resonance Liberation again."],
        ["Aemeath: gilirannya sampai selesai. Langkahnya ada di halaman Aemeath.", "Aemeath: play her whole turn. The steps are on the Aemeath page."],
        ["Kembali ke Chisa, sekarang dengan rotasi giliran berikutnya.", "Back to Chisa, now with the later-turn rotation."],
      ],
    }),
    b("Urutan main dengan Cartethyia dan Ciaccona", "Turn order with Cartethyia and Ciaccona", "Dari versi mudah di panduan Draugwen, versi 2.8.", "From the easy version in Draugwen's guide, version 2.8.", {
      pajang: ["Chisa", "Ciaccona", "Cartethyia"],
      langkah: [
        ["Chisa: rotasi giliran pertama di atas juga bisa dipakai. Versi Draugwen tanpa lompat, dengan 4 Basic Attack lagi sesudah Resonance Liberation, dan Echo Skill di akhir.", "Chisa: the first-turn rotation above works too. Draugwen's version skips the jump, adds 4 more Basic Attacks after Resonance Liberation, and puts Echo Skill at the end."],
        ["Ciaccona: Intro Skill, 2 Basic Attack, lompat, 3 Basic Attack, Resonance Skill, 3 Basic Attack, Heavy Attack, Resonance Liberation.", "Ciaccona: Intro Skill, 2 Basic Attacks, jump, 3 Basic Attacks, Resonance Skill, 3 Basic Attacks, Heavy Attack, Resonance Liberation."],
        ["Cartethyia: Intro Skill, 3 Basic Attack, Echo Skill, Resonance Skill, serangan menukik, Resonance Liberation, Resonance Skill, Basic Attack, lalu Resonance Liberation lagi.", "Cartethyia: Intro Skill, 3 Basic Attacks, Echo Skill, Resonance Skill, plunge attack, Resonance Liberation, Resonance Skill, Basic Attacks, then Resonance Liberation again."],
        ["Kembali ke Chisa, lalu ulangi.", "Back to Chisa, then repeat."],
      ],
    }),
    b("Chisa atau Aero Rover untuk Cartethyia?", "Chisa or Aero Rover for Cartethyia?", "Keduanya berguna. Perhitungan Kanen (Desember 2025 dan Januari 2026) menaruh mereka hampir setara.", "Both work. Kanen's calculations (December 2025 and January 2026) put them almost level.", {
      ikon: [["Chisa"], ["Rover"], ["Cartethyia", "Rover", "Chisa"]],
      butir: [
        ["Chisa dengan senjata khasnya: setara, atau sampai 6% lebih baik. Tanpa senjata khas: setara, atau sekitar 6% di bawah.", "Chisa with her signature weapon: level, or up to 6% better. Without it: level, or about 6% behind."],
        ["Aero Rover gratis, jadi mulai dari dia kalau Chisa belum ada.", "Aero Rover is free, so start there if you lack Chisa."],
        ["Jangan pakai keduanya sekaligus sebagai pengganti Ciaccona. Di hitungan yang sama, tim itu jauh lebih lemah.", "Do not use both at once in place of Ciaccona. In the same calculations, that team is far weaker."],
      ],
    }),
    b("Apakah dia cocok dengan Zani?", "Does she work with Zani?", "Bisa, tapi cuma sebagian buff-nya yang sampai. Panduan pemain juga tidak sepakat soal ini.", "She does, but only part of her buffs get through. Player guides also disagree on this one.", {
      ikon: [["Zani"], ["Kumokiri"], ["Zani", "Phoebe", "Rover"]],
      butir: [
        ["Zani langsung mengubah Spectro Frazzle menjadi Heliacal Ember, jadi batas tumpukan yang naik tidak berguna.", "Zani instantly turns Spectro Frazzle into Heliacal Ember, so the higher stack limit does nothing."],
        ["Buff tim dari Kumokiri juga tidak keluar di sini, karena butuh Negative Status.", "Kumokiri's team buff does not work here either, because it needs Negative Status."],
        ["Alex & Noela (versi 2.8) tetap menaruh Spectro Rover dan Phoebe di depan. Anto_Crasher555 (Maret 2026) menghitung Chisa di atas Shorekeeper, asalkan kamu sering berganti karakter.", "Alex & Noela (version 2.8) still prefer Spectro Rover and Phoebe. Anto_Crasher555 (March 2026) calculated Chisa ahead of Shorekeeper, as long as you swap characters often."],
      ],
    }),
    b("Tim murah", "Budget teams", "Dua tim dengan karakter yang mungkin sudah kamu punya.", "Two teams built from characters you may already own.", {
      ikon: [["Danjin", "Rover", "Chisa"], ["Danjin", "Shorekeeper", "Chisa"], ["Yangyang: Xuanling", "Mortefi", "Chisa"]],
      butir: [
        ["Danjin, Havoc Rover, Chisa: dari Draugwen, versi 2.8. Chisa jadi satu-satunya healer, dan DMG timnya di bawah tim utamanya.", "Danjin, Havoc Rover, Chisa: from Draugwen, version 2.8. Chisa is the only healer, and the team stays behind her main ones."],
        ["Danjin, Shorekeeper, Chisa: dari Haruyuki Noheka, versi 3.7.", "Danjin, Shorekeeper, Chisa: from Haruyuki Noheka, version 3.7."],
        ["Punya Xuanling tapi belum ada Suisui? Mortefi, karakter 4★, bisa mengisi.", "Own Xuanling but not Suisui? Mortefi, a 4★, can step in."],
      ],
    }),
    b("Chisa atau Suisui?", "Chisa or Suisui?", "Kalau bisa, pakai keduanya untuk Xuanling. Kalau harus memilih satu, lihat DPS utamamu.", "Run both for Xuanling if you can. If you have to pick one, look at your main DPS.", {
      ikon: [["Yangyang: Xuanling", "Aemeath"], ["Hiyuki"], ["Hsin"]],
      butir: [
        ["Xuanling dan Aemeath di mode Fusion Burst: Chisa. Pemain di akhir Desember menjawab sama.", "Xuanling, and Aemeath in Fusion Burst mode: Chisa. Players said the same in late December."],
        ["Hiyuki: keduanya bagus, dan selisihnya kecil. Pakai yang sudah kamu punya.", "Hiyuki: both are good, and the gap is small. Use the one you own."],
        ["Hsin dengan Electro Rover: Suisui lebih dulu, Chisa penggantinya.", "Hsin with Electro Rover: Suisui first, Chisa as the replacement."],
      ],
    }),
    b("Chisa atau Shorekeeper?", "Chisa or Shorekeeper?", "Untuk tim Negative Status: Chisa. Untuk tim lain: Shorekeeper.", "For Negative Status teams: Chisa. For everything else: Shorekeeper.", {
      ikon: [["Aemeath", "Denia"], ["Hiyuki", "Lynae"], ["Shorekeeper"]],
      butir: [
        ["Dengan Aemeath dan Denia, Kanen menghitung tim Shorekeeper di 84% dari tim Chisa.", "With Aemeath and Denia, Kanen calculated the Shorekeeper team at 84% of the Chisa team."],
        ["Dengan Hiyuki dan Lynae, Alex & Noela (versi 3.3) menghitung tim Chisa 2,20 juta, dan tim Shorekeeper 1,69 juta.", "With Hiyuki and Lynae, Alex & Noela (version 3.3) calculated 2.20 million for the Chisa team and 1.69 million for Shorekeeper's."],
        ["Shorekeeper lebih singkat dan lebih mudah dimainkan. Giliran Chisa lebih panjang.", "Shorekeeper is quicker and easier to play. Chisa's turn is longer."],
      ],
    }),
    b("Bisa jadi DPS utama?", "Can she be your main DPS?", "Bisa dimainkan, tapi bukan kekuatannya. Kanen tidak menyarankannya sebagai hypercarry.", "You can play her that way, but it is not her strength. Kanen does not recommend her as a hypercarry.", {
      butir: [
        ["Di tim Cartethyia, Kanen menghitung bagian DMG Chisa sekitar 10%, dan Cartethyia 50%.", "On a Cartethyia team, Kanen counted about 10% of the damage from Chisa and 50% from Cartethyia."],
        ["Mau bermain begitu? Kejar Resonance Chain ketiga, dan pakai set Echo utamanya.", "Want to play her that way anyway? Aim for the third Resonance Chain node, and use her main Echo set."],
      ],
    }),
    b("Senjata khasnya: Kumokiri", "Her signature weapon: Kumokiri", "Yang terbaik untuk Chisa, dan buff timnya berguna untuk semua tim Negative Status.", "Her best weapon, and its team buff helps every Negative Status team.", {
      butir: [
        ["ATK 500 dan Crit. Rate 36% di level 90.", "500 ATK and 36% Crit. Rate at level 90."],
        ["Di Rank 1: ATK 12%. Intro Skill dan memasang Negative Status memberi 8% Resonance Liberation DMG, sampai 3 kali, selama 15 detik.", "At Rank 1: 12% ATK. Intro Skill and inflicting Negative Status give 8% Resonance Liberation DMG, up to 3 times, for 15 seconds."],
        ["Sesudah penuh, teman yang memasang Negative Status mendapat 24% All-Attribute DMG selama 15 detik.", "Once it is full, teammates who inflict Negative Status get 24% All-Attribute DMG for 15 seconds."],
      ],
      foto: [senjata("Kumokiri", "Kumokiri, Broadblade 5★", "Kumokiri, 5★ Broadblade")],
    }),
    b("Senjata lain", "Other weapons", "Urutannya dari WW Echoes, versi 3.7. Autumntrace dan Wildfire Mark dari Haruyuki Noheka, juga versi 3.7.", "The order is from WW Echoes, version 3.7. Autumntrace and Wildfire Mark are from Haruyuki Noheka, also version 3.7.", {
      ikon: "awal",
      butir: [
        ["Lustrous Razor, 5★: ATK 36,4%, Energy Regen 12,8%, dan Resonance Liberation DMG sampai 21%. Dari banner senjata standar.", "Lustrous Razor, 5★: 36.4% ATK, 12.8% Energy Regen and up to 21% Resonance Liberation DMG. From the standard weapon banner."],
        ["Aureate Zenith, 4★: Crit. DMG 40,5%, dan ATK 7,2% sesudah Resonance Liberation.", "Aureate Zenith, 4★: 40.5% Crit. DMG, and 7.2% ATK after Resonance Liberation."],
        ["Meditations on Mercy, 4★: ATK sampai 16% saat melawan musuh dengan Negative Status.", "Meditations on Mercy, 4★: up to 16% ATK against enemies with Negative Status."],
        ["Autumntrace, 4★: Crit. Rate 20,2%.", "Autumntrace, 4★: 20.2% Crit. Rate."],
        ["Wildfire Mark, 5★: senjata khas Lupa, dengan Crit. DMG 48,6%. Pakai kalau menganggur, jangan ditarik khusus untuk Chisa.", "Wildfire Mark, 5★: Lupa's signature, with 48.6% Crit. DMG. Use it if it is idle, but do not pull it just for Chisa."],
      ],
    }),
    b("Perlu senjata khasnya?", "Do you need her signature?", "Tidak untuk mulai. Kanen (akhir 2025) membandingkan senjatanya, dan selisihnya tidak besar.", "Not to get started. Kanen (late 2025) compared her weapons, and the gaps are not large.", {
      ikon: [["Lustrous Razor"], ["Meditations on Mercy"], ["Wildfire Mark"], ["Kumokiri"], []],
      butir: [
        ["Lustrous Razor: 100%, jadi patokannya.", "Lustrous Razor: 100%, the baseline."],
        ["Meditations on Mercy di Rank 5: 98,46%.", "Meditations on Mercy at Rank 5: 98.46%."],
        ["Wildfire Mark: 100,84%.", "Wildfire Mark: 100.84%."],
        ["Kumokiri: 108,11%.", "Kumokiri: 108.11%."],
        ["Kumokiri paling terasa kalau Chisa sering kamu pakai di tim Negative Status.", "Kumokiri pays off most if you often use Chisa on Negative Status teams."],
      ],
    }),
    b("Dari mana senjata murahnya?", "Where do the cheaper weapons come from?", "Tiga senjata 4★ ini tidak butuh gacha.", "None of these three 4★ weapons needs a pull.", {
      ikon: [["Meditations on Mercy"], ["Aureate Zenith", "Autumntrace"]],
      butir: [
        ["Meditations on Mercy: dibuat sendiri. Resepnya ada di Treasure Spot di timur Nimbus Sanctum, lalu butuh 2 Standard Weapon Mold dan 100 Resonant Calcite.", "Meditations on Mercy: you craft it. The recipe is at a Treasure Spot in eastern Nimbus Sanctum, and it takes 2 Standard Weapon Mold and 100 Resonant Calcite."],
        ["Aureate Zenith dan Autumntrace: pilihan di peti senjata Pioneer Podcast berbayar, Insider Channel.", "Aureate Zenith and Autumntrace: choices in the weapon chest of the paid Pioneer Podcast, the Insider Channel."],
      ],
    }),
    b("Set Echo utama", "Main Echo set", "Thread of Severed Fate ×3 ditambah 2 potong Havoc. WW Echoes, Haruyuki Noheka, dan Kuro Games sama-sama menyarankan ini.", "Thread of Severed Fate ×3 plus 2 Havoc pieces. WW Echoes, Haruyuki Noheka and Kuro Games all recommend this.", {
      ikon: [["Thread of Severed Fate"], ["Havoc Eclipse", "Midnight Veil"], ["Reminiscence: Threnodian - Leviathan"], []],
      butir: [
        ["Thread of Severed Fate ×3: memasang Havoc Bane memberi ATK 20% dan Resonance Liberation DMG 30% selama 5 detik.", "Thread of Severed Fate ×3: inflicting Havoc Bane gives 20% ATK and 30% Resonance Liberation DMG for 5 seconds."],
        ["Havoc Eclipse ×2 atau Midnight Veil ×2: sama-sama Havoc DMG 10%. Pakai yang Echo-nya lebih bagus.", "Havoc Eclipse ×2 or Midnight Veil ×2: both give 10% Havoc DMG. Use whichever has better Echoes."],
        ["Reminiscence: Threnodian - Leviathan di slot utama: Havoc DMG 12% dan Resonance Liberation DMG 12%. Echo ini dari bos mingguan Threnodian: Leviathan.", "Reminiscence: Threnodian - Leviathan in the main slot: 12% Havoc DMG and 12% Resonance Liberation DMG. It comes from the weekly boss Threnodian: Leviathan."],
        ["Pilihan COST 3 di set ini: Nightmare: Roseshroom dan Abyssal Gladius. COST 1: Nightmare: Tick Tack, Nightmare: Dwarf Cassowary, dan Havoc Drake.", "COST 3 options in this set: Nightmare: Roseshroom and Abyssal Gladius. COST 1: Nightmare: Tick Tack, Nightmare: Dwarf Cassowary and Havoc Drake."],
      ],
    }),
    b("Kalau kamu butuh heal dan buff tim", "If you want healing and team buffs instead", "Ada dua set lain yang membuat Chisa lebih support dan kurang DPS.", "Two other sets make Chisa more of a support and less of a damage dealer.", {
      ikon: [["Rejuvenating Glow"], ["Moonlit Clouds"], ["Fallacy of No Return"]],
      butir: [
        ["Rejuvenating Glow ×5: Healing Bonus 10%, dan menyembuhkan teman menaikkan ATK tim 15% selama 30 detik. Lewati kalau temanmu sudah memakainya, atau kalau DPS-nya Cartethyia, yang DMG-nya dari HP.", "Rejuvenating Glow ×5: 10% Healing Bonus, and healing a teammate raises the team's ATK by 15% for 30 seconds. Skip it if a teammate already runs it, or if your DPS is Cartethyia, who scales with HP."],
        ["Moonlit Clouds ×5: ATK 22,5% untuk karakter yang masuk sesudah Chisa, selama 15 detik. Kanen memakainya saat Chisa masuk tepat sebelum Xuanling.", "Moonlit Clouds ×5: 22.5% ATK for the character who comes in after Chisa, for 15 seconds. Kanen uses it when Chisa goes right before Xuanling."],
        ["Fallacy of No Return di slot utama untuk Rejuvenating Glow. Echo Skill-nya menambah ATK tim 10% selama 20 detik.", "Fallacy of No Return in the main slot for Rejuvenating Glow. Its Echo Skill adds 10% team ATK for 20 seconds."],
      ],
    }),
    b("Stat Echo", "Echo stats", "Pola COST 4, 3, 3, 1, 1.", "COST pattern 4, 3, 3, 1, 1.", {
      butir: [
        ["COST 4: Crit. DMG kalau senjatamu memberi Crit. Rate. Crit. Rate kalau senjatamu memberi Crit. DMG atau ATK.", "COST 4: Crit. DMG if your weapon gives Crit. Rate. Crit. Rate if it gives Crit. DMG or ATK."],
        ["COST 3: satu Havoc DMG dan satu ATK% menurut Kanen. WW Echoes memakai Havoc DMG, Haruyuki Noheka memakai ATK%.", "COST 3: one Havoc DMG and one ATK% according to Kanen. WW Echoes uses Havoc DMG, Haruyuki Noheka uses ATK%."],
        ["COST 1: dua-duanya ATK%.", "COST 1: ATK% on both."],
        ["Substat: Crit. Rate dan Crit. DMG, lalu ATK%, lalu Resonance Liberation DMG, lalu Energy Regen secukupnya.", "Substats: Crit. Rate and Crit. DMG, then ATK%, then Resonance Liberation DMG, then just enough Energy Regen."],
      ],
    }),
    b("Target stat", "Stat targets", "Angka di layar karakter, di level 90.", "The numbers on the character screen, at level 90.", {
      butir: [
        ["Target ringan (Haruyuki Noheka, versi 3.7): ATK 2.300, Crit. Rate 70%, Crit. DMG 255%, Energy Regen 120%.", "Easier target (Haruyuki Noheka, version 3.7): 2,300 ATK, 70% Crit. Rate, 255% Crit. DMG, 120% Energy Regen."],
        ["Target tinggi (WW Echoes, versi 3.7): ATK 2.200, Crit. Rate 80%, Crit. DMG 260%, Energy Regen 130%.", "High target (WW Echoes, version 3.7): 2,200 ATK, 80% Crit. Rate, 260% Crit. DMG, 130% Energy Regen."],
        ["Build support (Flareinvain, versi 2.8): ATK 2.700 sampai 3.000, Energy Regen 130% sampai 150%, dan Crit. Rate 30% sampai 50% sudah cukup.", "Support build (Flareinvain, version 2.8): 2,700 to 3,000 ATK, 130% to 150% Energy Regen, and 30% to 50% Crit. Rate is enough."],
        ["Belum sampai? Dia tetap berguna. Batas tumpukan dan DEF yang diabaikan tidak bergantung pada stat.", "Not there yet? She still does her job. The stack limits and the ignored DEF do not depend on stats."],
      ],
    }),
    b("Urutan menaikkan skill", "Skill level order", "WW Echoes dan Haruyuki Noheka, versi 3.7, memakai urutan yang sama.", "WW Echoes and Haruyuki Noheka, version 3.7, use the same order.", {
      langkah: [
        ["Buka kedua Inherent Skill dulu.", "Unlock both Inherent Skills first."],
        ["Forte Circuit ke 10. Semua DMG gergajinya ada di sini.", "Forte Circuit to 10. All her chainsaw damage is here."],
        ["Resonance Liberation ke 10.", "Resonance Liberation to 10."],
        ["Normal Attack, lalu Resonance Skill, lalu Intro Skill. Berhenti di 8 sudah cukup menurut Haruyuki Noheka.", "Normal Attack, then Resonance Skill, then Intro Skill. Stopping at 8 is enough according to Haruyuki Noheka."],
      ],
    }),
    b("Resonance Chain", "Resonance Chain", "Tanpa Resonance Chain dia sudah lengkap. Kalau mau lebih, yang kedua paling berguna untuk tim.", "She is complete without any nodes. If you want more, the second one does the most for the team.", {
      butir: [
        ["Pertama: gergajinya kebal interupsi, dan menandai musuh memberi ATK 30% selama 15 detik. Tiap musuh juga kena 61.803 Havoc DMG sekali.", "First: her chainsaw cannot be interrupted, and marking an enemy gives 30% ATK for 15 seconds. Each enemy also takes 61,803 Havoc DMG once."],
        ["Kedua: teman yang punya Thread of Bane mendapat 50% All-Attribute DMG, dan serangan Chisa mengabaikan 10% Havoc RES.", "Second: teammates with Thread of Bane get 50% All-Attribute DMG, and Chisa's attacks ignore 10% Havoc RES."],
        ["Ketiga: DMG Multiplier gergajinya naik 120% lagi.", "Third: her chainsaw's DMG Multipliers go up by another 120%."],
        ["Keempat: Havoc Bane dipasang tiap 1 detik, bukan 2.", "Fourth: Havoc Bane is applied every 1 second instead of 2."],
        ["Kelima: Moment of Nihility mendapat 100% DMG Bonus, dan Lifethread - Glide memakai separuh biayanya.", "Fifth: Moment of Nihility gets a 100% DMG Bonus, and Lifethread - Glide costs half as much."],
        ["Keenam: HP Chisa tidak bisa di bawah 1 selama serangan gergajinya, dan musuh yang ditandai menerima 30% lebih banyak Negative Status DMG, dan 40% lebih banyak dari Chisa.", "Sixth: Chisa's HP cannot drop below 1 during her chainsaw attacks, and marked enemies take 30% more Negative Status DMG, and 40% more DMG from Chisa."],
      ],
    }),
    b("Senjata khas atau Resonance Chain dulu?", "Signature weapon or Resonance Chain first?", "Senjata khasnya lebih dulu daripada Resonance Chain pertama, kata WW Echoes. Tapi lengkapi timnya sebelum keduanya.", "Her signature comes before the first node, says WW Echoes. But complete the team before either.", {
      ikon: [["Yangyang: Xuanling", "Hiyuki", "Cartethyia"], ["Kumokiri"], []],
      butir: [
        ["DPS Negative Status dan temannya lebih penting dari apa pun di sini.", "A Negative Status DPS and their partner matter more than anything else here."],
        ["Lalu Kumokiri, kalau Chisa akan sering kamu pakai.", "Then Kumokiri, if you plan to use Chisa a lot."],
        ["Mau lanjut? WW Echoes menyebut berhenti di yang kedua atau ketiga. Haruyuki Noheka memilih yang ketiga.", "Going further? WW Echoes says to stop at the second or third. Haruyuki Noheka picks the third."],
      ],
    }),
    b("Melawan banyak musuh", "Fighting groups", "Chisa kuat di sini, karena tandanya bisa menyebar dan Resonance Skill-nya cepat kembali.", "Chisa is strong here, because her mark can spread and her Resonance Skill comes back fast.", {
      butir: [
        ["Musuh yang ditandai kalah? Cooldown Resonance Skill pertamanya langsung selesai, paling sering tiap 3 detik.", "Did a marked enemy go down? The cooldown of her first Resonance Skill resets, at most once every 3 seconds."],
        ["Teman dengan Thread of Bane yang mengalahkannya juga membuat tandanya menyebar ke musuh lain yang mereka pukul, selama 3 detik.", "If a teammate with Thread of Bane lands that kill, the mark also spreads to other enemies they hit, for 3 seconds."],
        ["Tahan Serrated Loop untuk mengumpulkan semuanya sebelum gergajinya menyala.", "Hold Serrated Loop to gather everything before the chainsaw starts."],
      ],
    }),
    b("Cocok untuk Endstate Matrix?", "Is she good in Endstate Matrix?", "Ya, tapi cuma untuk satu tim. Di fase 4.0 dia punya 1 Vigor.", "Yes, but for one team only. In the 4.0 phase she has 1 Vigor.", {
      ikon: [["Yangyang: Xuanling", "Aemeath"], [], ["Suisui"]],
      butir: [
        ["Putuskan dulu siapa yang paling membutuhkannya. Biasanya Xuanling, lalu Aemeath di mode Fusion Burst.", "Decide first who needs her most. Usually that is Xuanling, then Aemeath in Fusion Burst mode."],
        ["Pilih Power Circuit Negative Status: DMG 25%, dan Fusion Burst 80%.", "Pick the Negative Status Power Circuit: 25% DMG, and 80% for Fusion Burst."],
        ["Tim kedua butuh support Negative Status? Suisui punya 2 Vigor.", "Does a second team need a Negative Status support? Suisui has 2 Vigor."],
      ],
    }),
    b("Kesalahan yang sering terjadi", "Common mistakes", "DMG-nya terasa kecil, atau timnya tidak terbantu? Cek lima hal ini.", "Does her damage feel low, or the team feel unchanged? Check these five things.", {
      butir: [
        ["Keluar sebelum Sawring - Eradication. Shield dan 45 Concerto Energy hilang.", "Leaving before Sawring - Eradication. You lose the Shield and 45 Concerto Energy."],
        ["Resonance Liberation dipakai sesudah gergajinya selesai, jadi bonus 120% terbuang.", "Using Resonance Liberation after the chainsaw is done, which wastes the 120% bonus."],
        ["Serrated Loop dipakai saat bos sedang pindah, lalu Chainsaw Fever habis.", "Using Serrated Loop while the boss moves away, so Chainsaw Fever runs out."],
        ["DPS utamanya tidak memasang Negative Status, jadi 18% DEF tidak pernah aktif.", "The main DPS does not inflict Negative Status, so the 18% DEF never turns on."],
        ["Musuh barunya belum ditandai. Kunci musuh itu, atau kenai dengan Resonance Skill.", "The new enemy is not marked yet. Lock on to it, or hit it with Resonance Skill."],
      ],
    }),
    b("Bahan level dan skill", "Ascension and skill materials", "Untuk level 1 sampai 90 dan semua skill sampai 10. Kamu bisa mencicilnya sebelum banner-nya kembali.", "For level 1 to 90 and every skill to 10. You can collect these before her banner returns.", {
      ikon: "teks",
      butir: [
        ["Level: Abyssal Husk ×46 dan Summer Flower ×60.", "Levels: Abyssal Husk ×46 and Summer Flower ×60."],
        ["Skill: When Irises Bloom ×26, dari bos mingguan.", "Skills: When Irises Bloom ×26, from a weekly boss."],
        ["Polygon Core untuk level dan skill: LF ×29, MF ×40, HF ×52, FF ×61.", "Polygon Core for levels and skills: LF ×29, MF ×40, HF ×52, FF ×61."],
        ["Waveworn Residue untuk skill: 210 ×25, 226 ×28, 235 ×55, 239 ×67.", "Waveworn Residue for skills: 210 ×25, 226 ×28, 235 ×55, 239 ×67."],
        ["Shell Credit sekitar 3,05 juta untuk semuanya.", "About 3.05 million Shell Credits for everything."],
      ],
    }),
    b("Tempat mencari bahannya", "Where to farm her materials", "Dari rute WW Echoes dan wiki komunitasnya. Mulai dari Summer Flower, karena tokonya cuma menjual sedikit tiap minggu.", "From WW Echoes' route and the community wiki. Start with Summer Flower, because the shop sells only a few each week.", {
      ikon: "teks",
      butir: [
        ["Summer Flower: 37 bisa dipetik di Chronorift Metropolis, The Black Shores. KU-Money di Tethys Hub menjual 15 tiap minggu, masing-masing 3.000 Shell Credit.", "Summer Flower: 37 to collect in the Chronorift Metropolis, The Black Shores. KU-Money at Tethys Hub sells 15 each week, at 3,000 Shell Credits apiece."],
        ["Abyssal Husk: bos Lady of the Sea di Capitoline Hill, Septimont, Rinascita.", "Abyssal Husk: the boss Lady of the Sea at Capitoline Hill, Septimont, Rinascita."],
        ["When Irises Bloom: bos mingguan Fleurdelys di Holy Spire of Confluence, Avinoleum.", "When Irises Bloom: the weekly boss Fleurdelys at the Holy Spire of Confluence, Avinoleum."],
        ["Waveworn Residue: Forgery Challenge Garden of Adoration di Shores of Last Breath, Rinascita. Di sini Polygon Core juga keluar, jadi ini pilihan terbaiknya.", "Waveworn Residue: the Forgery Challenge Garden of Adoration at the Shores of Last Breath, Rinascita. It drops Polygon Core too, so this is the best choice."],
      ],
    }),
  ],
};

export const chisa = halaman("chisa", "Chisa", isi, {
  judul: n("Chisa di Wuthering Waves", "Wuthering Waves Chisa Guide"),
  topik: n("Build, Rotasi & Tim", "Build, Rotation & Teams"),
  kartu: n("Rotasi mudah, tim Negative Status, dan senjata murahnya", "The easy rotation, Negative Status teams, cheap weapons"),
  ringkas: n("Kuasai gergajinya dengan satu tombol, lalu pilih tim Negative Status dan senjata yang cukup.", "Run her chainsaw with one button, then pick the right Negative Status team and a good enough weapon."),
  utama: { posisi: "50% 30%", id: "Chisa, Havoc 5★, rilis di versi 2.8", en: "Chisa, 5★ Havoc, from Version 2.8" },
  fakta: [
    [n("Peran", "Role"), n("Support dan healer Negative Status", "Negative Status support and healer")],
    [n("Attribute dan senjata", "Attribute and weapon"), n("Havoc, Broadblade", "Havoc, Broadblade")],
    [n("Buff utama", "Main buff"), n("Batas Negative Status naik 3, dan 18% DEF diabaikan", "3 more Negative Status stacks, and 18% of DEF ignored")],
    [n("Senjata", "Weapon"), n("Kumokiri. Gantinya Lustrous Razor", "Kumokiri. Lustrous Razor as the substitute")],
    [n("Echo", "Echoes"), n("Thread of Severed Fate ×3 dan Havoc Eclipse ×2, dengan Leviathan", "Thread of Severed Fate ×3 and Havoc Eclipse ×2, with Leviathan")],
    [n("Target", "Targets"), n("ATK 2.300, Crit 70% / 255%, Energy Regen 120%", "2,300 ATK, 70% / 255% Crit, 120% Energy Regen")],
    [n("Tim terbaik", "Best team"), n("Xuanling dan Suisui, atau Hiyuki dan Lucilla", "Xuanling and Suisui, or Hiyuki and Lucilla")],
    [n("Banner", "Banner"), n("Terakhir sampai 22 Oktober 2026. Belum ada tanggal kembali", "Last one ended on 22 October 2026. No return date yet")],
  ],
});
