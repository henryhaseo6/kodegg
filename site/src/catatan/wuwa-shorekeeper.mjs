// Wuthering Waves: halaman topik Shorekeeper (/panduan/shorekeeper/). Skill dari gambar Combat Guide di pengumuman resminya (1419), angkanya dari wiki komunitas
// (wutheringwaves.fandom.com, Shorekeeper/Combat, halaman senjata dan Echo-nya, dan Outro Skill healer lain). Tanggal banner dari pengumuman resmi (1420, 2452, 3171). Build dan rotasi dari panduan
// pemain di Discord resmi, Oktober 2024 sampai Desember 2026 (versi 1.3, 2.2, 2.6, dan 4.0). Hitungan Energy Regen dan perbandingan buff dihitung sendiri dari angka itu, dan ditandai di teksnya.
import { b, halaman, n, senjata, v } from "./wuwa-topik-alat.mjs";

const isi = {
  judul: n("Shorekeeper di Wuthering Waves", "Shorekeeper in Wuthering Waves"),
  ket: n(
    "Shorekeeper adalah healer yang cocok di hampir semua tim, dan menaikkan Crit. Rate serta Crit. DMG semua orang. Halaman ini menjelaskan apakah dia bisa didapat sekarang, siapa penggantinya kalau kamu tidak punya, lalu rotasi, Energy Regen, senjata, dan timnya.",
    "Shorekeeper is a healer who fits almost any team and raises everyone's Crit. Rate and Crit. DMG. This page explains whether you can get her now, who replaces her if you cannot, and then her rotation, Energy Regen, weapons and teams."
  ),
  baris: [
    b("Apakah Shorekeeper bisa ditarik sekarang?", "Can you pull Shorekeeper right now?", "Tidak. Banner terakhirnya selesai pada 17 September 2025, dan belum ada pengumuman kapan dia kembali.", "No. Her last banner ended on 17 September 2025, and no return has been announced.", {
      butir: [
        ["Dia sudah tiga kali punya banner, semuanya bernama Till the Sea Turns Clear: 29 September 2024, 17 April 2025, dan 28 Agustus 2025.", "She has had three banners, all named Till the Sea Turns Clear: 29 September 2024, 17 April 2025 and 28 August 2025."],
        ["Dua banner Starpath Reverbs di tahun 2026 membawa kembali karakter lama, tapi dia tidak termasuk.", "The two Starpath Reverbs banners in 2026 brought back older characters, but not her."],
        ["Akun baru dulu bisa memilihnya di banner New Voyage. Menurut pemain, pilihan itu sudah hilang, kira-kira sejak versi 3.5.", "New accounts used to be able to choose her on the New Voyage banner. Players say that option is gone, since around version 3.5."],
        ["Beberapa pemain bilang dia juga pernah jadi hadiah di event berbayar. Kami belum menemukan pengumuman resminya, dan kamu tidak perlu mengejarnya: healer pengganti di bawah sudah cukup.", "Several players say she has also been a reward in paid events. We found no official notice for this, and you do not need to chase it: the replacement healers below are enough."],
        ["Ada pemain yang menebak dia kembali di banner Reverb berikutnya atau saat ulang tahun game. Itu cuma tebakan.", "Some players guess she returns on the next Reverb banner or at the game's anniversary. Those are only guesses."],
      ],
    }),
    b("Tidak punya dia? Ini penggantinya", "Do not have her? Use these instead", "Kamu tidak harus punya Shorekeeper. Pemain baru bisa mulai dengan Verina, lalu menambah healer yang cocok dengan DPS utamanya.", "You do not need Shorekeeper. New players can start with Verina, then add a healer who matches their main DPS.", {
      ikon: [["Verina"], ["Mornye"], ["Suisui"], ["Lily"], ["Buling"], ["Lucielle"]],
      butir: [
        ["Verina (5★ standar): semua DMG 15% dan ATK 20%. Menurut pemain di Discord resminya, akun baru mendapatkannya gratis. Dua pemain memperkirakan Shorekeeper rata-rata cuma sekitar 10% lebih baik.", "Verina (standard 5★): 15% to all DMG and 20% ATK. Players on the official Discord say new accounts get her for free. Two players estimate that Shorekeeper is only about 10% better on average."],
        ["Mornye: semua DMG 25%. Dia ada di banner sampai 14 Januari, dan paling kuat di tim Tune Rupture atau Tune Strain.", "Mornye: 25% to all DMG. She is on a banner until 14 January, and is strongest in Tune Rupture or Tune Strain teams."],
        ["Suisui: semua DMG 25%, terutama untuk Hiyuki dan Yangyang: Xuanling. Banner-nya sedang tidak ada.", "Suisui: 25% to all DMG, above all for Hiyuki and Yangyang: Xuanling. She has no banner right now."],
        ["Lily: semua DMG 25%, terutama untuk tim Unison dan Sigrika. Banner-nya juga sedang tidak ada.", "Lily: 25% to all DMG, above all for Unison teams and Sigrika. She has no banner right now either."],
        ["Buling (4★): semua DMG 15%, pilihan hemat untuk Hsin mode Electro Flare.", "Buling (4★): 15% to all DMG, a cheap pick for Hsin in Electro Flare mode."],
        ["Lucielle: healer baru yang datang 14 Januari. Angka skill-nya belum ada saat halaman ini ditulis, jadi belum bisa dibandingkan.", "Lucielle: a new healer arriving on 14 January. Her skill numbers were not out when we wrote this page, so we cannot compare her yet."],
      ],
    }),
    b("Masih bagus di versi 4.0?", "Is she still good in version 4.0?", "Ya. Dia masih healer serbaguna yang kuat. Bedanya, banyak DPS baru sekarang punya healer khusus yang lebih cocok untuk mereka.", "Yes. She is still a strong all-purpose healer. The difference is that many newer DPS characters now have a dedicated healer who suits them better.", {
      ikon: [["Shorekeeper"], ["Mornye", "Suisui", "Lily"], []],
      butir: [
        ["Sudah punya dia: tetap pakai. Kamu tidak perlu menarik healer baru untuk tim yang sudah jalan.", "You own her: keep using her. You do not need a new healer for a team that already works."],
        ["Di tim biasa, seorang pemain menilai Mornye, Lily, dan Suisui setara dengannya. Mereka unggul di tim yang memakai mekanik khusus mereka.", "In ordinary teams, one player rates Mornye, Lily and Suisui as her equals. They pull ahead in teams built on their own mechanics."],
        ["Kalau dia kembali, akun yang belum punya healer limited paling diuntungkan.", "If she returns, accounts without a limited healer gain the most."],
      ],
    }),
    b("Cara kerjanya dalam satu putaran", "How one full cycle works", "Resonance Liberation memasang medan bernama Stellarealm. Medan itu naik tingkat tiap kali temanmu masuk dengan Intro Skill di dalamnya.", "Her Resonance Liberation places a field called the Stellarealm. It goes up a tier each time a teammate uses their Intro Skill inside it.", {
      pajang: ["Shorekeeper"],
      langkah: [
        ["Shorekeeper memasang medannya. Tingkat pertama menyembuhkan tim tiap 3 detik.", "Shorekeeper places the field. The first tier heals the team every 3 seconds."],
        ["Sub-DPS masuk dengan Intro Skill. Medan naik ke tingkat kedua, dan semua orang di dalamnya mendapat Crit. Rate sampai 12,5%.", "Your sub-DPS enters with an Intro Skill. The field reaches its second tier, and everyone inside gets up to 12.5% Crit. Rate."],
        ["Penuhi juga Concerto Energy sub-DPS, lalu DPS utama masuk dengan Intro Skill. Medan naik ke tingkat ketiga, dan Crit. DMG ikut naik sampai 25%.", "Fill your sub-DPS's Concerto Energy too, then your main DPS enters with an Intro Skill. The field reaches its third tier, which adds up to 25% Crit. DMG."],
        ["Medan bertahan 30 detik. Kembali ke Shorekeeper di akhir, lalu ulangi.", "The field lasts 30 seconds. Return to Shorekeeper at the end and repeat."],
      ],
      foto: [v("shorekeeper-stellarealm", "Stellarealm naik tingkat saat Rover dan Shorekeeper masuk", "The Stellarealm going up a tier as Rover and Shorekeeper enter")],
    }),
    b("Tiga bonus yang dia berikan", "The three bonuses she gives", "Semuanya berlaku untuk seluruh tim, apa pun Attribute-nya. Itu sebabnya dia cocok di mana saja.", "All of them cover the whole team, whatever the Attribute. That is why she fits anywhere.", {
      butir: [
        ["Medan Stellarealm: heal, Crit. Rate sampai 12,5%, dan Crit. DMG sampai 25%. Cuma berlaku di dalam lingkarannya, jadi bertarunglah di dekat situ.", "The Stellarealm: healing, up to 12.5% Crit. Rate and up to 25% Crit. DMG. It only works inside the circle, so fight close to it."],
        ["Outro Skill: semua DMG naik 15% selama 30 detik.", "Her Outro Skill: 15% to all DMG for 30 seconds."],
        ["Set Echo dan senjata: ATK tim naik 15% dari Rejuvenating Glow. Echo utamanya menambah 10%, dan Stellar Symphony menambah 14%.", "Echo set and weapon: 15% team ATK from Rejuvenating Glow. Her main Echo adds 10%, and Stellar Symphony adds 14%."],
        ["Urutan masuk itu penting. Kalau DPS utamamu masuk tepat sesudah Shorekeeper, dia belum mendapat bonus Crit. DMG.", "The order matters. If your main DPS comes in right after Shorekeeper, the Crit. DMG bonus is not there yet."],
      ],
    }),
    b("Kapan kembali ke Shorekeeper?", "When should you swap back to Shorekeeper?", "Saat DPS utamamu sudah selesai. Di medan tingkat ketiga, Intro Skill-nya berubah jadi Discernment, dan itu langsung mengakhiri medannya.", "Once your main DPS is done. In a third-tier field her Intro Skill turns into Discernment, which ends the field at once.", {
      butir: [
        ["Kembali terlalu cepat berarti tim kehilangan Crit. Rate dan Crit. DMG sebelum waktunya.", "Going back too early costs the team its Crit. Rate and Crit. DMG before time is up."],
        ["Resonance Liberation punya CD 25 detik, sedangkan medannya 30 detik. Kembali saat skill itu siap, lalu pasang medan baru.", "Her Resonance Liberation has a 25-second cooldown, and the field lasts 30. Go back when it is ready and place a new one."],
        ["Discernment menyembuhkan tim, pasti Crit., dan memberi 20 Concerto Energy. Jadi di akhir putaran justru bagus.", "Discernment heals the team, always lands a Critical Hit, and gives 20 Concerto Energy. At the end of a cycle it is a good thing."],
        ["Mulai dari Resonance Chain pertama, Discernment tidak lagi mengakhiri medan.", "From her first Resonance Chain node on, Discernment no longer ends the field."],
      ],
      foto: [v("shorekeeper-discernment", "Discernment di medan tingkat ketiga", "Discernment in a third-tier field")],
    }),
    b("Rotasi mudah", "The easy rotation", "Tujuannya cuma satu: penuhi Concerto Energy, pasang medan, lalu ganti. Urutan ini dari WW Echoes, dan masih dipakai di tim versi 4.0.", "You only have one goal: fill Concerto Energy, place the field, then swap. This order is from WW Echoes and is still used in version 4.0 teams.", {
      langkah: [
        ["Basic Attack 4 kali. Itu pas untuk mengisi penuh Empirical Data, bar Forte-nya.", "Basic Attack 4 times. That is exactly enough to fill Empirical Data, her Forte gauge."],
        ["Tahan Basic Attack untuk Illation. Musuh tertarik ke satu titik.", "Hold Basic Attack for Illation. It pulls enemies together."],
        ["Ulangi kedua langkah itu sekali lagi.", "Repeat both steps one more time."],
        ["Resonance Skill, Echo Skill, lalu Resonance Liberation.", "Resonance Skill, Echo Skill, then Resonance Liberation."],
        ["Concerto Energy sudah penuh? Ganti. Kalau belum, tambah beberapa Basic Attack dulu.", "Is Concerto Energy full? Swap. If not, add a few Basic Attacks first."],
      ],
      foto: [v("shorekeeper-illation", "Illation menarik musuh", "Illation pulling in an enemy")],
    }),
    b("Versi cepat", "The faster version", "Dari kartu rotasi versi 4.0. Resonance Skill dipakai di tengah, karena sesudahnya Basic Attack langsung mulai dari tahap 2.", "From the version 4.0 rotation cards. Resonance Skill goes in the middle, because her Basic Attack then starts at stage 2.", {
      langkah: [
        ["Awal pertarungan: Basic Attack tahap 1 sampai 3, Dash, tahap 2 dan 3, lalu Illation.", "Start of the fight: Basic Attack stages 1 to 3, Dash, stages 2 and 3, then Illation."],
        ["Resonance Skill, Basic Attack tahap 2 dan 3, Resonance Liberation, tahap 1 dan 2, Echo Skill, lalu Illation. Ganti.", "Resonance Skill, Basic Attack stages 2 and 3, Resonance Liberation, stages 1 and 2, Echo Skill, then Illation. Swap."],
        ["Giliran berikutnya lebih singkat: Basic Attack tahap 1 sampai 3, Resonance Skill, tahap 2 dan 3, Illation, Echo Skill, Resonance Liberation. Ganti.", "Later turns are shorter: Basic Attack stages 1 to 3, Resonance Skill, stages 2 and 3, Illation, Echo Skill, Resonance Liberation. Swap."],
      ],
    }),
    b("Cara cepat mengisi Concerto Energy", "How to fill Concerto Energy quickly", "Tanpa Concerto Energy penuh, Outro Skill-nya tidak keluar dan temanmu masuk tanpa Intro Skill. Bonus DMG 15% hilang, dan medannya tidak naik tingkat.", "If Concerto Energy is not full, her Outro Skill does not trigger and your teammate enters without an Intro Skill. You lose the 15% DMG bonus, and the field does not go up a tier.", {
      butir: [
        ["Resonance Skill dan Resonance Liberation: masing-masing 20.", "Resonance Skill and Resonance Liberation: 20 each."],
        ["Masuk lewat Intro Skill: 10 dari Enlightenment, atau 20 dari Discernment.", "Entering with her Intro Skill: 10 from Enlightenment, or 20 from Discernment."],
        ["Illation: 6 tiap kali.", "Illation: 6 each time."],
        ["Variation atau Stellar Symphony: 8 lagi di R1. Variation R5 memberi 16.", "Variation or Stellar Symphony: 8 more at R1. Variation at R5 gives 16."],
        ["Sisanya dari Basic Attack yang kena musuh. Karena itu, giliran pertama selalu lebih lama.", "The rest comes from Basic Attacks that hit. That is why her first turn always takes longer."],
      ],
      foto: [v("shorekeeper-skill", "Chaos Theory, Resonance Skill-nya", "Chaos Theory, her Resonance Skill")],
    }),
    b("Tim terbaik", "Best teams", "Polanya selalu sama: satu DPS utama, satu sub-DPS yang memperkuatnya, lalu Shorekeeper. Ini pasangan yang sering muncul di panduan dan chat pemain.", "The pattern never changes: one main DPS, one sub-DPS who strengthens them, and Shorekeeper. These pairs come up often in player guides and chat.", {
      ikon: [["Hsin", "Suoming"], ["Jinhsi", "Suoming"], ["Suoming", "Anna"], ["Jingran", "Iuno"], ["Camellya", "Anna"], ["Sigrika", "Qiuyuan"], ["Augusta", "Iuno"], ["Carlotta", "Zhezhi"], ["Zani", "Phoebe"]],
      butir: [
        ["Hsin dan Suoming: tim Unison terkuat.", "Hsin and Suoming: the strongest Unison team."],
        ["Jinhsi dan Suoming: Unison tanpa Hsin.", "Jinhsi and Suoming: Unison without Hsin."],
        ["Suoming dan Anna, kalau Crit. Rate Suoming masih rendah.", "Suoming and Anna, if Suoming's Crit. Rate is still low."],
        ["Jingran dan Iuno: menurut beberapa pemain, di sini dia lebih cocok daripada Mornye.", "Jingran and Iuno: several players prefer her over Mornye here."],
        ["Camellya dan Anna, dengan Anna di mode Tune Concord.", "Camellya and Anna, with Anna in Tune Concord mode."],
        ["Sigrika dan Qiuyuan: Lily juga cocok di tempatnya.", "Sigrika and Qiuyuan: Lily also works in her spot."],
        ["Augusta dan Iuno. Rekomendasi resmi Agustus 2025 memakai Mortefi, karena Iuno belum rilis.", "Augusta and Iuno. The official recommendation from August 2025 uses Mortefi, as Iuno was not out yet."],
        ["Carlotta dan Zhezhi.", "Carlotta and Zhezhi."],
        ["Zani dan Phoebe: tim kedua di rekomendasi resmi yang sama.", "Zani and Phoebe: the second team in the same official recommendation."],
      ],
    }),
    b("Tim untuk akun baru", "Teams for newer accounts", "Dia tidak butuh teman mahal. Sub-DPS 4★ sudah cukup untuk mendapat semua bonusnya.", "She does not need expensive partners. A 4★ sub-DPS is enough to get every bonus.", {
      ikon: [["Rover", "Danjin"], ["Camellya", "Sanhua"], ["Jingran", "Mortefi"], ["Encore", "Sanhua"]],
      butir: [
        ["Rover: Havoc dan Danjin: saat Rover ada di tim, medannya menambah Energy Regen Rover 10%.", "Rover: Havoc and Danjin: with Rover on the team, the field adds 10% to Rover's Energy Regen."],
        ["Camellya dan Sanhua: Sanhua menaikkan Basic Attack DMG.", "Camellya and Sanhua: Sanhua raises Basic Attack DMG."],
        ["Jingran dan Mortefi: Mortefi menaikkan Heavy Attack DMG.", "Jingran and Mortefi: Mortefi raises Heavy Attack DMG."],
        ["Encore dan Sanhua: tim hemat kalau DPS utamamu dari banner standar.", "Encore and Sanhua: a budget team if your main DPS is from the standard banner."],
      ],
    }),
    b("Kapan healer lain lebih baik?", "When is another healer better?", "Saat DPS utamamu sudah punya Crit. Rate 100%, atau memakai mekanik yang cuma dikuatkan healer tertentu.", "When your main DPS already has 100% Crit. Rate, or uses a mechanic that only certain healers strengthen.", {
      ikon: [["Aemeath", "Mornye"], ["Denia", "Mornye"], ["Suisui"], ["Chisa"]],
      butir: [
        ["Aemeath: pakai Mornye. Di tim dengan Lynae, hitungan Kanen untuk versi 3.1 menaruh Mornye sekitar 23% di atas Shorekeeper.", "Aemeath: use Mornye. In a team with Lynae, Kanen's figures for version 3.1 put Mornye about 23% above Shorekeeper."],
        ["Denia: seorang pemain memperkirakan Mornye sekitar 20% lebih baik.", "Denia: one player estimates that Mornye is about 20% better."],
        ["Hiyuki dan Yangyang: Xuanling: Suisui lebih cocok. Shorekeeper tetap aman dipakai, tapi tidak memperkuat efek mereka.", "Hiyuki and Yangyang: Xuanling: Suisui fits better. Shorekeeper is safe, but does not strengthen their effects."],
        ["Chisa: seorang pemain menilai Chisa dan Shorekeeper kurang cocok untuk menemani Hsin.", "Chisa: one player says Chisa and Shorekeeper do not work well together beside Hsin."],
      ],
    }),
    b("Bonus DMG 15% lawan 25%: kenapa dia bisa menang", "15% against 25% DMG bonus: why she can still win", "Mornye, Suisui, dan Lily memberi semua DMG 25%, Shorekeeper cuma 15%. Selisihnya ditutup oleh Crit., selama DPS utamamu belum penuh.", "Mornye, Suisui and Lily give 25% to all DMG, and Shorekeeper only 15%. Crit. makes up the gap, as long as your main DPS has room for it.", {
      butir: [
        ["DPS dengan Crit. Rate 70% dan Crit. DMG 260% saat bertarung: bonus Crit. dan Outro-nya bersama-sama menaikkan DMG sekitar 37%.", "A DPS with 70% Crit. Rate and 260% Crit. DMG in combat: her Crit. bonuses and Outro together raise damage by about 37%."],
        ["DPS yang sudah 100%: totalnya turun ke sekitar 26%, hampir sama dengan bonus 25% healer lain.", "A DPS already at 100%: the total drops to about 26%, close to the 25% other healers give."],
        ["Ini hitungan kami sendiri dari angka skill-nya, dengan medan tingkat ketiga penuh. Bonus khusus healer lain tidak dihitung, jadi pakai ini sebagai gambaran saja.", "This is our own math from the skill numbers, with a full third-tier field. It leaves out the special bonuses of other healers, so treat it as a rough picture."],
      ],
    }),
    b("Atur ulang Crit. DPS utamamu", "Adjust your main DPS for her", "Medannya memberi Crit. Rate 12,5%, jadi DPS utamamu tidak perlu mengejar 100% sendirian.", "Her field gives 12.5% Crit. Rate, so your main DPS does not need to reach 100% alone.", {
      butir: [
        ["Batas di halaman stat: 87,5%. Kurangi lagi dengan Crit. Rate dari set Echo yang baru aktif saat bertarung.", "The limit on the stat page is 87.5%. Lower it further by any Crit. Rate their Echo set adds in combat."],
        ["Contohnya Hsin dan Suoming. Set mereka memberi 15%, jadi bersama Shorekeeper batasnya 72,5%.", "Hsin and Suoming are examples. Their set gives 15%, so with Shorekeeper the limit is 72.5%."],
        ["Sudah dekat batas itu? Ganti Echo COST 4 DPS utamamu ke Crit. DMG.", "Close to that limit? Change your main DPS's COST 4 Echo to Crit. DMG."],
        ["Dipakai juga di tim lain tanpa dia? Jangan pangkas Crit. Rate terlalu banyak.", "Do you also play that DPS without her? Then do not cut too much Crit. Rate."],
      ],
    }),
    b("Energy Regen 250%: stat terpenting", "250% Energy Regen: her most important stat", "Bonus Crit. dari medannya mengikuti Energy Regen Shorekeeper, dan penuh di 250% saat bertarung. Di halaman stat, kejar 240%.", "The Crit. bonuses from her field follow Shorekeeper's Energy Regen and reach their maximum at 250% in combat. Aim for 240% on the stat page.", {
      butir: [
        ["10% terakhir datang dari Inherent Skill Self Gravitation, selama karakter yang bermain ada di dalam medan.", "The last 10% comes from her Inherent Skill Self Gravitation, while the character you are playing stands inside the field."],
        ["230% juga sering dipakai di panduan. Echo utamanya memberi 10% lagi, tapi cuma 20 detik sesudah Echo Skill.", "Guides often use 230% as well. Her main Echo gives another 10%, but only for 20 seconds after you use it."],
        ["Belum sampai? Tiap 10% yang kurang cuma memangkas Crit. Rate 0,5% dan Crit. DMG 1%. Jadi 200% saat bertarung masih memberi 10% dan 20%.", "Not there yet? Every 10% you are short only costs 0.5% Crit. Rate and 1% Crit. DMG. So 200% in combat still gives 10% and 20%."],
        ["Di atas 250%, bonus Crit.-nya berhenti naik. Pindahkan sisanya ke HP.", "Above 250%, the Crit. bonuses stop growing. Put the rest into HP."],
      ],
    }),
    b("Cara mencapai 240%", "How to reach 240%", "Mulai dari 100%, lalu tambah 64% dari dua Echo COST 3 dengan main stat Energy Regen. Sisanya dari senjata dan substat. Angka ini untuk senjata level 90 dan Echo 5★ yang levelnya sudah penuh.", "You start at 100%, and two COST 3 Echoes with Energy Regen as the main stat add 64%. The rest comes from your weapon and substats. These figures are for a level 90 weapon and fully levelled 5★ Echoes.", {
      ikon: [["Stellar Symphony"], ["Variation", "Call of the Abyss", "Rectifier#25"], ["Rectifier of Voyager"], ["Comet Flare"]],
      butir: [
        ["Stellar Symphony: 241%. Tidak perlu substat Energy Regen sama sekali.", "Stellar Symphony: 241%. You need no Energy Regen substats at all."],
        ["Variation, Call of the Abyss, atau Rectifier#25: 215,8%. Cari 24,2% lagi dari substat.", "Variation, Call of the Abyss or Rectifier#25: 215.8%. Find another 24.2% in substats."],
        ["Rectifier of Voyager (3★): 196,4%. Kurang 43,6%, jadi cukup berat.", "Rectifier of Voyager (3★): 196.4%. You are 43.6% short, which is a lot."],
        ["Comet Flare: cuma 164%, karena stat-nya HP.", "Comet Flare: only 164%, because its stat is HP."],
      ],
    }),
    b("Senjata terbaik dan pilihan gratis", "Best weapons and free options", "Variation (4★) sudah cukup untuk kebanyakan akun. Semua angka di sini untuk level 90 dan R1, kecuali kalau ditulis lain.", "Variation (4★) is enough for most accounts. All numbers here are for level 90 and R1 unless noted.", {
      ikon: "awal", foto: [senjata("Stellar Symphony", "Stellar Symphony, senjata khas Shorekeeper. Gambar dari banner resminya.", "Stellar Symphony, Shorekeeper's signature weapon. Artwork from its official banner.")],
      butir: [
        ["Stellar Symphony (5★): Energy Regen 77%, HP 12%, 8 Concerto Energy saat Resonance Liberation, dan ATK tim 14% selama 30 detik saat Resonance Skill.", "Stellar Symphony (5★): 77% Energy Regen, 12% HP, 8 Concerto Energy on Resonance Liberation, and 14% team ATK for 30 seconds on Resonance Skill."],
        ["Variation (4★): Energy Regen 51,8%, dan 8 sampai 16 Concerto Energy saat Resonance Skill. Didapat dari Convene.", "Variation (4★): 51.8% Energy Regen, and 8 to 16 Concerto Energy on Resonance Skill. It comes from Convene."],
        ["Call of the Abyss (4★): Energy Regen 51,8%, dan Healing Bonus 16% selama 15 detik. Dibuat sendiri dengan bahan dari game, lewat quest Shadow of the Towers di Rinascita.", "Call of the Abyss (4★): 51.8% Energy Regen, and 16% Healing Bonus for 15 seconds. You craft it from in-game materials, through the quest Shadow of the Towers in Rinascita."],
        ["Rectifier#25 (4★): Energy Regen 51,8%. Juga dibuat sendiri, tapi efeknya kurang berguna untuknya.", "Rectifier#25 (4★): 51.8% Energy Regen. You craft this one too, but its effect helps her less."],
        ["Rectifier of Voyager (3★): Energy Regen 32,4%, dan 8 Resonance Energy saat Resonance Skill. Cukup untuk sementara.", "Rectifier of Voyager (3★): 32.4% Energy Regen, and 8 Resonance Energy on Resonance Skill. Fine as a stopgap."],
      ],
    }),
    b("Echo terbaik", "Best Echoes", "Rejuvenating Glow ×5 dengan susunan 4-3-3-1-1. Semua panduan versi 2.6 yang kami baca memakai set ini.", "Rejuvenating Glow ×5 in a 4-3-3-1-1 layout. Every version 2.6 guide we read uses this set.", {
      pajang: ["Rejuvenating Glow", "Fallacy of No Return", "Bell-Borne Geochelone", "Moonlit Clouds"], ikon: "teks",
      butir: [
        ["Efek set: Healing Bonus 10%, dan ATK seluruh tim 15% selama 30 detik tiap kali dia menyembuhkan.", "Set effect: 10% Healing Bonus, and 15% ATK for the whole team for 30 seconds whenever she heals."],
        ["Echo utama: Fallacy of No Return. Energy Regen-nya naik 10%, dan ATK tim naik 10%, selama 20 detik. Tekan saja, tidak perlu ditahan.", "Main Echo: Fallacy of No Return. She gains 10% Energy Regen and the team gains 10% ATK for 20 seconds. Just tap it, no need to hold."],
        ["Bell-Borne Geochelone: perisai yang memotong DMG masuk 50% dan menambah DMG 10%. Habis sesudah 15 detik atau 3 serangan. Cocok kalau kamu sering mati.", "Bell-Borne Geochelone: a shield that cuts incoming DMG by 50% and adds 10% DMG. It ends after 15 seconds or 3 hits. Good if you keep dying."],
        ["Moonlit Clouds ×5 dengan Impermanence Heron: pilihan lain di satu panduan. ATK karakter berikutnya naik 22,5% selama 15 detik, tapi cuma untuk satu orang.", "Moonlit Clouds ×5 with Impermanence Heron: another option in one guide. The next character gains 22.5% ATK for 15 seconds, but only that one."],
      ],
    }),
    b("Main stat dan substat", "Main stats and substats", "Patokan: Energy Regen 240%, lalu HP 35.000 sampai 45.000. Crit. Rate tidak perlu dikejar sama sekali.", "Aim for 240% Energy Regen, then 35,000 to 45,000 HP. You can ignore Crit. Rate completely.", {
      butir: [
        ["COST 4: Healing Bonus kalau kamu butuh heal, HP% untuk pilihan tengah, atau Crit. DMG untuk Discernment yang lebih sakit.", "COST 4: Healing Bonus if you need healing, HP% as the middle choice, or Crit. DMG for a harder Discernment."],
        ["COST 3: Energy Regen di keduanya. Sebagian panduan mengganti satu dengan Spectro DMG, tapi lalu kamu butuh jauh lebih banyak substat Energy Regen.", "COST 3: Energy Regen on both. Some guides change one to Spectro DMG, but then you need far more Energy Regen substats."],
        ["COST 1: HP% di keduanya.", "COST 1: HP% on both."],
        ["Substat: Energy Regen sampai cukup, lalu HP%, lalu Crit. DMG, lalu Resonance Liberation DMG Bonus.", "Substats: Energy Regen until you have enough, then HP%, then Crit. DMG, then Resonance Liberation DMG Bonus."],
        ["Kenapa tanpa Crit. Rate? Discernment, serangan terpentingnya, selalu Crit.", "Why no Crit. Rate? Discernment, her most important attack, always lands a Critical Hit."],
      ],
    }),
    b("Urutan menaikkan skill", "Skill level order", "Level 6 sudah cukup untuk mulai. Bonus Crit. dan Outro Skill-nya tidak ikut naik dengan level skill.", "Level 6 is enough to start with. Her Crit. bonuses and Outro Skill do not grow with skill levels.", {
      langkah: [
        ["Buka Inherent Skill Self Gravitation dan Life Entwined dulu, lalu stat HP dan Healing Bonus.", "Unlock the Inherent Skills Self Gravitation and Life Entwined first, then the HP and Healing Bonus stats."],
        ["Resonance Liberation dan Intro Skill. Panduan berbeda soal mana yang pertama.", "Resonance Liberation and Intro Skill. Guides disagree on which comes first."],
        ["Resonance Skill, untuk heal yang lebih besar.", "Resonance Skill, for a bigger heal."],
        ["Forte Circuit, lalu Normal Attack. Keduanya cuma menambah DMG-nya sendiri.", "Forte Circuit, then Normal Attack. Both only raise her own DMG."],
      ],
    }),
    b("Resonance Chain mana yang layak", "Which Resonance Chain is worth it", "Tanpa Resonance Chain pun dia sudah lengkap. WW Echoes menyarankan berhenti di yang kedua atau ketiga kalau kamu mau lebih.", "She is complete without any. WW Echoes suggests stopping at the second or third node if you want more.", {
      butir: [
        ["Pertama: lingkaran medan 150% lebih luas, bertahan 10 detik lebih lama, dan Discernment tidak mengakhirinya. WW Echoes menaruhnya di atas senjata khasnya.", "First: the field's range grows by 150%, it lasts 10 seconds longer, and Discernment does not end it. WW Echoes ranks it above her signature weapon."],
        ["Kedua: medannya juga menaikkan ATK tim 40%. Di panduan versi 1.3, WW Echoes menyebutnya yang paling sepadan.", "Second: the field also raises team ATK by 40%. WW Echoes' version 1.3 guide calls it the best value."],
        ["Ketiga: 20 Concerto Energy lagi saat Resonance Liberation, jadi gilirannya jauh lebih singkat.", "Third: another 20 Concerto Energy on Resonance Liberation, so her turns are much shorter."],
        ["Keempat dan kelima: Healing Bonus 70% untuk Resonance Skill, lalu tarikan yang lebih luas.", "Fourth and fifth: 70% Healing Bonus on Resonance Skill, then a wider pull."],
        ["Keenam: Discernment naik 42%, dan Crit. DMG-nya naik 500%. Cuma untuk yang ingin dia menyerang.", "Sixth: Discernment gains 42%, plus 500% Crit. DMG. Only for people who want her to deal damage."],
      ],
    }),
    b("Senjata khasnya atau Resonance Chain dulu?", "Her signature weapon or Resonance Chain first?", "Resonance Chain pertama dulu, menurut WW Echoes. Tapi keduanya tambahan saja, jadi dahulukan DPS utama yang belum lengkap.", "The first Resonance Chain node, according to WW Echoes. But both are extras, so an unfinished main DPS comes first.", {
      pajang: ["Shorekeeper", "Stellar Symphony", "Variation"],
      butir: [
        ["Ambil Stellar Symphony kalau kamu susah mencapai Energy Regen 240%, atau tidak punya Variation.", "Get Stellar Symphony if you struggle to reach 240% Energy Regen, or do not own Variation."],
        ["Kelebihannya atas Variation R1: Energy Regen 25,2%, HP 12%, dan ATK tim 14%.", "What it adds over Variation R1: 25.2% Energy Regen, 12% HP and 14% team ATK."],
        ["Senjata itu juga harus menunggu. Banner terakhirnya berjalan bersama banner Shorekeeper, Agustus sampai September 2025.", "You have to wait for the weapon too. Its last banner ran alongside Shorekeeper's, from August to September 2025."],
      ],
    }),
    b("Dua penyelamat saat bertarung", "Two lifesavers in combat", "Ini alasan banyak pemain membawanya ke bos yang sulit. Keduanya sering terlewat oleh pemain baru.", "These are a big reason to bring her to hard bosses. New players often miss both.", {
      butir: [
        ["Terpental atau kena pukul? Tekan Dodge. Outro Skill-nya membuatmu langsung pulih, dan itu dihitung sebagai Dodge yang berhasil. Bisa sampai 5 kali dalam 30 detik, tapi cuma sesudah kamu ganti dari Shorekeeper dengan Concerto Energy penuh.", "Hit or launched? Press Dodge. Her Outro Skill lets you recover at once, and it counts as a successful Dodge. It works up to 5 times within 30 seconds, but only after you swap out of Shorekeeper with full Concerto Energy."],
        ["Serangan yang seharusnya mematikan tidak menjatuhkan temanmu. Dia malah pulih sebesar 50% HP Shorekeeper, dan HP Shorekeeper berkurang sebanyak itu.", "A hit that should be fatal does not knock out your teammate. They are healed for 50% of Shorekeeper's HP instead, and Shorekeeper loses that much."],
        ["Penyelamat kedua itu cuma sekali tiap 10 menit, dan tidak berlaku untuk Shorekeeper sendiri.", "That second save works once every 10 minutes, and never for Shorekeeper herself."],
      ],
      foto: [v("shorekeeper-dodge", "Rover pulih dengan Dodge sesudah kena serangan", "Rover recovering with Dodge after being hit")],
    }),
    b("Wujud kupu-kupu untuk eksplorasi", "Butterfly form for exploring", "Tahan Basic Attack saat Empirical Data belum penuh, dan dia terbang sebagai kupu-kupu.", "Hold Basic Attack while Empirical Data is not full, and she flies as a butterfly.", {
      butir: [
        ["Dia bisa menyeberangi air, selama STA masih ada.", "She can cross water for as long as STA lasts."],
        ["Tanaman di dekatnya terkumpul sendiri.", "Plants nearby are collected automatically."],
        ["Saat bertarung, wujud ini juga mengisi Empirical Data pelan-pelan. Tapi Basic Attack lebih cepat.", "In a fight this form also fills Empirical Data slowly. Basic Attack is faster, though."],
      ],
    }),
    b("Kesalahan yang sering terjadi", "Common mistakes", "Kalau bonusnya terasa kecil, cek lima hal ini dulu.", "If her bonuses feel small, check these five things first.", {
      butir: [
        ["Ganti karakter sebelum Concerto Energy penuh.", "Swapping before Concerto Energy is full."],
        ["DPS utama masuk kedua, bukan ketiga.", "Sending in your main DPS second instead of third."],
        ["Kembali ke Shorekeeper saat DPS utama belum selesai.", "Going back to Shorekeeper before the main DPS is done."],
        ["Bertarung di luar lingkaran medannya. Tarik musuh dulu dengan Illation.", "Fighting outside the circle. Pull enemies in with Illation first."],
        ["Memakai senjata ATK atau Crit. Rate. Heal-nya mengikuti HP, dan bonus Crit.-nya mengikuti Energy Regen.", "Giving her an ATK or Crit. Rate weapon. Her healing follows HP, and her Crit. bonuses follow Energy Regen."],
      ],
    }),
    b("Bahan level dan skill", "Ascension and skill materials", "Untuk level 1 sampai 90 dan semua skill sampai 10. Untuk mulai, level skill 6 jauh lebih murah.", "For level 1 to 90 and every skill to 10. Stopping at skill level 6 first is far cheaper.", {
      ikon: "teks",
      butir: [
        ["Level: Topological Confinement ×46 dan Nova ×60.", "Levels: Topological Confinement ×46 and Nova ×60."],
        ["Skill: Sentinel's Dagger ×26, dari bos mingguan.", "Skills: Sentinel's Dagger ×26, from a weekly boss."],
        ["Whisperin Core untuk level dan skill: LF ×29, MF ×40, HF ×52, FF ×61.", "Whisperin Core for levels and skills: LF ×29, MF ×40, HF ×52, FF ×61."],
        ["Helix untuk skill: Lento ×25, Adagio ×28, Andante ×55, Presto ×67.", "Helix for skills: Lento ×25, Adagio ×28, Andante ×55, Presto ×67."],
        ["Shell Credit sekitar 3,05 juta untuk semuanya.", "About 3.05 million Shell Credits for everything."],
      ],
    }),
    b("Tempat mencari bahan dan Echo-nya", "Where to farm materials and Echoes", "Bos Fallacy of No Return memberi bahan level dan Echo utamanya sekaligus. Mulai dari sana.", "The boss Fallacy of No Return gives both her level material and her main Echo. Start there.", {
      ikon: "teks",
      butir: [
        ["Topological Confinement: bos Fallacy of No Return di Tethys' Deep, Black Shores. Terbuka sesudah Main Quest To the Shore's End.", "Topological Confinement: the boss Fallacy of No Return in Tethys' Deep, Black Shores. It unlocks after the Main Quest To the Shore's End."],
        ["Nova: tersebar di Black Shores. KU-Money di Tethys Hub juga menjual 15, masing-masing 3.000 Shell Credit.", "Nova: found around the Black Shores. KU-Money in Tethys Hub also sells 15, at 3,000 Shell Credits each."],
        ["Sentinel's Dagger: bos mingguan Jué.", "Sentinel's Dagger: the weekly boss Jué."],
        ["Helix: Forgery Challenge Misty Forest di Huanglong, atau Abyss of Initiation di Rinascita.", "Helix: the Forgery Challenge Misty Forest in Huanglong, or Abyss of Initiation in Rinascita."],
        ["Whisperin Core: Rocksteady Guardian, Chasm Guardian, Snip Snap, Tick Tack, dan Whiff Whaff. Kelimanya juga bisa memberi Echo Rejuvenating Glow.", "Whisperin Core: Rocksteady Guardian, Chasm Guardian, Snip Snap, Tick Tack and Whiff Whaff. All five can also drop Rejuvenating Glow Echoes."],
      ],
    }),
  ],
};

export const shorekeeper = halaman("shorekeeper", "Shorekeeper", isi, {
  judul: n("Shorekeeper di Wuthering Waves", "Wuthering Waves Shorekeeper Guide"),
  topik: n("Build, Rotasi & Tim", "Build, Rotation & Teams"),
  kartu: n("Healer serbaguna, penggantinya, dan Energy Regen 250%.", "The all-round healer, who replaces her, and 250% Energy Regen."),
  ringkas: n("Build Shorekeeper di Wuthering Waves: status rerun, pengganti, rotasi, Energy Regen 250%, senjata gratis, dan tim.", "Shorekeeper build for Wuthering Waves: rerun status, replacements, rotation, 250% Energy Regen, free weapons and teams."),
  utama: { posisi: 40, id: "Shorekeeper, Spectro 5★, rilis di versi 1.3", en: "Shorekeeper, 5★ Spectro, from Version 1.3" },
  fakta: [
    [n("Peran", "Role"), n("Healer dan support", "Healer and support")],
    [n("Attribute dan senjata", "Attribute and weapon"), n("Spectro, Rectifier", "Spectro, Rectifier")],
    [n("Senjata", "Weapon"), n("Stellar Symphony, atau Variation", "Stellar Symphony, or Variation")],
    [n("Echo", "Echo"), n("Rejuvenating Glow ×5", "Rejuvenating Glow ×5")],
    [n("Target", "Targets"), n("Energy Regen 240%, HP 35.000 atau lebih", "240% Energy Regen, 35,000 HP or more")],
    [n("Pengganti", "Replacements"), n("Verina atau Mornye", "Verina or Mornye")],
    [n("Banner", "Banner"), n("Belum ada jadwal baru", "No new date yet")],
  ],
});
