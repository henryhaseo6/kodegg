// Wuthering Waves: halaman topik Mornye (/panduan/mornye/). Angka skill dari wiki komunitas (wutheringwaves.fandom.com, Mornye/Combat) dan gambar resmi 3.0; efek set
// Echo dari catatan update resmi (3920). Build, rotasi, dan tim dari panduan pemain di Discord resmi, Jan sampai Des 2026. Substat yang dibutuhkan untuk 260% Energy Regen hitungan kami.
import { b, halaman, n, senjata, v } from "./wuwa-topik-alat.mjs";

const isi = {
  judul: n("Mornye di Wuthering Waves", "Mornye in Wuthering Waves"),
  ket: n(
    "Mornye adalah healer Fusion yang memperkuat seluruh tim, terutama tim yang memakai Tune Rupture atau Tune Strain. Halaman ini menjelaskan kenapa dia butuh 260% Energy Regen, cara memainkannya di udara, timnya, dan bedanya dengan healer lain di versi 4.0.",
    "Mornye is a Fusion healer who buffs the whole team, above all teams built on Tune Rupture or Tune Strain. This page explains why she wants 260% Energy Regen, how to play her in the air, her teams, and how she compares with other healers in version 4.0."
  ),
  baris: [
    b("Perlu tarik Mornye?", "Should you pull Mornye?", "Lihat DPS utamamu. Mornye paling berharga di tim Tune Rupture dan Tune Strain, dan biasa saja di luar itu. Bannernya, Distant May the Starlights Be, berakhir 14 Januari 2027.", "Look at your main DPS. Mornye is most valuable in Tune Rupture and Tune Strain teams, and ordinary outside them. Her banner, Distant May the Starlights Be, ends on 14 January 2027.", {
      butir: [
        ["Tarik kalau kamu punya atau mengincar Qingxiao atau Luuk Herssen. Keduanya memakai Tune Strain, dan belum ada healer lain untuk itu.", "Pull if you own or want Qingxiao or Luuk Herssen. Both use Tune Strain, and no other healer covers it yet."],
        ["Aemeath-mu masih ditemani Verina atau Shorekeeper? Mornye menaikkan DMG-nya sekarang juga. Tapi kalau cuma Aemeath alasannya, kamu juga bisa menunggu Lucielle dulu.", "Does your Aemeath still play with Verina or Shorekeeper? Mornye raises her DMG right away. But if Aemeath is your only reason, you can also wait for Lucielle first."],
        ["Tunggu Lucielle kalau rencanamu tim Tune Concord. Mornye tidak punya respons Tune Concord.", "Wait for Lucielle if you plan a Tune Concord team. Mornye has no Tune Concord response."],
        ["Lewati kalau tim utamamu memakai efek seperti Aero Erosion atau Spectro Frazzle, misalnya Cartethyia dan Zani.", "Skip if your main team runs on effects like Aero Erosion or Spectro Frazzle, such as Cartethyia and Zani."],
      ],
    }),
    b("Cara kerjanya: darat, udara, lalu tandai musuh", "How she works: ground, air, then mark the enemy", "Tugasnya cuma satu setiap giliran: naik ke udara, pasang area penyembuh, tandai musuh, lalu keluar.", "She has one job each turn: get into the air, place a healing field, mark the enemy and leave.", {
      langkah: [
        ["Di darat, Basic Attack mengisi Rest Mass Energy sampai 100. Tahan Basic Attack saat penuh untuk Geopotential Shift.", "On the ground, Basic Attacks fill Rest Mass Energy up to 100. Hold Basic Attack when it is full to use Geopotential Shift."],
        ["Mornye naik ke Wide Field Observation Mode dan meninggalkan Syntony Field di tanah. Kalau dia masuk lewat Intro Skill, langkah di darat tadi dilewati.", "Mornye rises into Wide Field Observation Mode and leaves a Syntony Field on the ground. If she enters with her Intro Skill, she skips the ground part."],
        ["Di udara, serangannya mengisi Relative Momentum sampai 100. Tahan Basic Attack lagi untuk Inversion, yang menandai musuh selama 30 detik.", "In the air, her attacks fill Relative Momentum up to 100. Hold Basic Attack again for Inversion, which marks the enemy for 30 seconds."],
        ["Resonance Liberation mengubah area di tanah menjadi High Syntony Field, yang menyembuhkan 40% lebih banyak dan menambah DEF tim 20%.", "Resonance Liberation turns the field into a High Syntony Field, which heals 40% more and raises team DEF by 20%."],
        ["Ganti karakter. Outro Skill memberi seluruh tim 25% All DMG Amplification selama 30 detik.", "Swap out. The Outro Skill gives the whole team 25% All DMG Amplification for 30 seconds."],
      ],
      foto: [
        v("mornye-intro", "Convergence, Intro Skill-nya, langsung membawa Mornye ke udara", "Convergence, her Intro Skill, takes Mornye straight into the air"),
        v("mornye-forte", "Mass-Energy Equivalence: dari darat ke udara, lalu Inversion", "Mass-Energy Equivalence: from the ground into the air, then Inversion"),
      ],
    }),
    b("Buff 40% yang membuatnya spesial", "The 40% buff that makes her special", "Musuh yang sudah ditandai Mornye bisa menerima DMG sampai 40% lebih besar. Syaratnya ada dua, dan keduanya mudah terlewat.", "Enemies marked by Mornye can take up to 40% more DMG. There are two conditions, and both are easy to miss.", {
      butir: [
        ["Lakukan Tune Break sesudah Inversion, bukan sebelumnya. Bonusnya berjalan 8 detik sejak Tune Break itu.", "Use Tune Break after Inversion, not before. The bonus lasts 8 seconds from that Tune Break."],
        ["Musuh harus sedang terkena Tune Rupture - Interfered atau Tune Strain - Interfered. Mornye tidak bisa memberinya sendiri, jadi kamu butuh teman seperti Aemeath, Anna, Lynae, Denia, atau Qingxiao.", "The enemy must be under Tune Rupture - Interfered or Tune Strain - Interfered. Mornye cannot set that up alone, so you need a partner like Aemeath, Anna, Lynae, Denia or Qingxiao."],
        ["Kalau musuh bertanda mati, serangan tim berikutnya memindahkan tanda ke musuh lain di dekatnya. Waktunya cuma 3 detik.", "When a marked enemy dies, the team's next hits pass the mark on to other targets. You have only 3 seconds for it."],
        ["Simpan serangan besar DPS utama untuk 8 detik itu.", "Save your main DPS's big hits for those 8 seconds."],
      ],
    }),
    b("Kenapa Energy Regen harus 260%", "Why she needs 260% Energy Regen", "Semua buff-nya yang mengikuti Energy Regen berhenti naik tepat di 260%. Lebih dari itu tidak menambah buff lagi.", "Every buff that follows her Energy Regen stops growing at exactly 260%. Going past that adds no more to those buffs.", {
      butir: [
        ["DMG tim ke musuh bertanda: 25% di 200%, 35% di 240%, dan 40% di 260%.", "Team DMG against marked enemies: 25% at 200%, 35% at 240% and 40% at 260%."],
        ["Resonance Liberation-nya sendiri: Crit. Rate bertambah sampai 80% dan Crit. DMG sampai 160% di titik yang sama.", "Her own Resonance Liberation: Crit. Rate rises by up to 80% and Crit. DMG by up to 160% at the same point."],
        ["Yang tidak ikut naik: Outro Skill 25%, penyembuhan, dan Off-Tune Buildup Rate 50% dari areanya.", "What does not scale with it: the 25% Outro Skill, her healing, and the 50% Off-Tune Buildup Rate from her field."],
        ["Baru sampai 240%? Sudah boleh dipakai. Selisihnya cuma 5% DMG tim.", "Only at 240%? You can use her already. The difference is just 5% team DMG."],
      ],
    }),
    b("Cara mencapai 260%", "How to reach 260%", "Hampir semuanya datang dari senjata dan dua Echo COST 3. Ini hitungan kami untuk senjata level 90, dengan bonus 10% dari Inherent Skill Blueprint.", "Nearly all of it comes from the weapon and two COST 3 Echoes. This is our own calculation for a level 90 weapon, including 10% from her Inherent Skill Blueprint.", {
      butir: [
        ["Starfield Calibrator memberi 77%. Totalnya 251%, jadi substat cukup menambah 9%.", "Starfield Calibrator gives 77%. That totals 251%, so substats only need to add 9%."],
        ["Discord memberi 51,8%. Totalnya 225,8%, jadi kamu butuh 34,2% dari substat, atau sekitar empat baris Energy Regen.", "Discord gives 51.8%. That totals 225.8%, so you need 34.2% from substats, or about four Energy Regen lines."],
        ["Senjata tanpa Energy Regen berhenti di 174%. Substat tidak sanggup menutup sisanya.", "A weapon without Energy Regen stops at 174%. Substats cannot make up the rest."],
      ],
    }),
    b("Rotasi pembuka", "Opening rotation", "Urutan ini dari kartu rotasi 4.0 di Discord resminya. Di tim Aemeath, Aemeath biasanya memakai satu rangkaian Basic Attack dulu sebelum Mornye masuk.", "This order comes from the 4.0 rotation cards on the official Discord. In an Aemeath team, Aemeath usually does one Basic Attack chain before Mornye comes in.", {
      langkah: [
        ["Tiga Basic Attack di darat sampai Rest Mass Energy penuh.", "Three Basic Attacks on the ground until Rest Mass Energy is full."],
        ["Tahan Basic Attack untuk naik ke udara.", "Hold Basic Attack to go into the air."],
        ["Resonance Liberation, sesudah areanya ada di tanah.", "Resonance Liberation, now that the field is on the ground."],
        ["Tiga Basic Attack di udara, lalu Resonance Skill.", "Three Basic Attacks in the air, then Resonance Skill."],
        ["Tahan Basic Attack untuk Inversion.", "Hold Basic Attack for Inversion."],
        ["Echo Skill, lalu langsung ganti karakter.", "Echo Skill, then swap out right away."],
      ],
    }),
    b("Rotasi berikutnya dan cara termudahnya", "Later turns, and the easiest way to play", "Mulai putaran kedua Mornye masuk lewat Intro Skill, jadi dia langsung di udara. Satu putaran di udara makan waktu sekitar 5 sampai 6 detik menurut hitungan seorang pemain.", "From the second loop Mornye enters with her Intro Skill, so she starts in the air. One air turn takes about 5 to 6 seconds, by one player's stopwatch.", {
      langkah: [
        ["Resonance Liberation.", "Resonance Liberation."],
        ["Tahan Basic Attack dan jangan dilepas. Serangannya berjalan sendiri.", "Hold Basic Attack and do not let go. The attacks come out on their own."],
        ["Tekan Resonance Skill saat bar-nya sekitar 40%, sambil tetap menahan Basic Attack.", "Press Resonance Skill when the gauge is around 40%, while you keep holding Basic Attack."],
        ["Inversion keluar sendiri begitu bar penuh. Sesudah itu Echo Skill dan ganti karakter.", "Inversion comes out by itself once the gauge is full. Then use Echo Skill and swap out."],
      ],
      foto: [v("mornye-liberation", "Critical Protocol, Resonance Liberation yang memperkuat areanya", "Critical Protocol, the Resonance Liberation that upgrades her field")],
    }),
    b("Hal yang menghentikan mode udaranya", "What ends her air mode", "Mode udaranya paling lama 30 detik. Kalau berakhir sebelum Inversion, musuh tidak tertandai dan buff 40% hilang.", "Her air mode lasts 30 seconds at most. If it ends before Inversion, the enemy is not marked and the 40% buff is gone.", {
      butir: [
        ["Jangan mengganti karakter, melompat, menghindar tanpa arah, atau memakai Grapple sebelum Inversion.", "Do not swap, jump, dodge without a direction, or use Grapple before Inversion."],
        ["Bergerak di udara memakai 5 STA per detik, dan STA tidak pulih. Diam saja kalau tidak perlu menghindar.", "Moving in the air costs 5 STA per second, and STA does not recover. Stay still unless you need to dodge."],
        ["Kalau kena pukul sampai terlempar, langsung tekan Dodge. Dia kembali ke posisinya, paling banyak 3 kali per mode.", "If a hit launches her, press Dodge at once. She recovers, up to 3 times per mode."],
      ],
    }),
    b("Penyembuhan dan perlindungannya", "Her healing and protection", "Semua penyembuhannya mengikuti DEF, jadi HP dan ATK tidak membantu.", "All of her healing scales with DEF, so HP and ATK do not help.", {
      butir: [
        ["Syntony Field menyembuhkan tiap 3 detik selama 25 detik dan membuat karaktermu lebih sulit terganggu saat menyerang.", "Syntony Field heals every 3 seconds for 25 seconds and makes your character harder to interrupt."],
        ["Resonance Skill di darat juga menyembuhkan tim, dan menangkis serangan tanpa DMG. Tekan tepat saat musuh memukul untuk membalas.", "Her ground Resonance Skill also heals the team and parries with no DMG taken. Time it with an enemy hit to counterattack."],
        ["Resonance Skill juga memberi tim perlindungan selama 60 detik: serangan yang melebihi 30% Max HP dikurangi menjadi 30%, sampai 3 kali, dan satu serangan mematikan ditahan. Cooldown-nya 5 menit.", "Resonance Skill also protects the team for 60 seconds: a hit above 30% of Max HP is cut to 30%, up to 3 times, and one fatal blow is survived. The cooldown is 5 minutes."],
      ],
      foto: [v("mornye-skill", "Resolution, Resonance Skill di darat: menyembuhkan sambil bersiap menangkis", "Resolution, her ground Resonance Skill: heals and gets ready to parry")],
    }),
    b("Senjata: Discord sudah cukup", "Weapons: Discord is enough", "Cari Energy Regen, bukan ATK. Discord adalah senjata 4★ dan sedang naik peluangnya di banner senjata paruh pertama 4.0.", "Look for Energy Regen, not ATK. Discord is a 4★ weapon and has a boosted rate on the weapon banners in the first half of 4.0.", {
      ikon: [["Starfield Calibrator"], ["Discord"], ["Broadblade#41", "Broadblade of Voyager"], ["Radiance Cleaver", "Dauntless Evernight"]], foto: [senjata("Starfield Calibrator", "Starfield Calibrator, senjata khas Mornye. Gambar dari pengumuman banner resminya.", "Starfield Calibrator, Mornye's signature weapon. Artwork from its official banner notice.")],
      butir: [
        ["Starfield Calibrator (5★): Energy Regen 77%, DEF, dan Crit. DMG tim 20% setiap kali dia menyembuhkan. Hitungan dua pembuat panduan: 4% sampai 7% lebih baik dari Discord.", "Starfield Calibrator (5★): 77% Energy Regen, DEF, and 20% team Crit. DMG whenever she heals. Two guide authors put it 4% to 7% ahead of Discord."],
        ["Discord (4★): Energy Regen 51,8%, dan Resonance Skill mengisi Concerto Energy. Cukup bahkan tanpa duplikat.", "Discord (4★): 51.8% Energy Regen, and Resonance Skill restores Concerto Energy. Good enough even without duplicates."],
        ["Broadblade#41 (4★) atau Broadblade of Voyager (3★): pilihan Energy Regen lain kalau Discord belum ada.", "Broadblade#41 (4★) or Broadblade of Voyager (3★): other Energy Regen options until you get Discord."],
        ["Radiance Cleaver dan Dauntless Evernight tidak memberi Energy Regen, jadi buff 40%-nya tidak akan penuh.", "Radiance Cleaver and Dauntless Evernight give no Energy Regen, so the 40% buff never reaches its cap."],
      ],
    }),
    b("Echo dan Sonata", "Echoes and Sonata", "Halo of Starry Radiance ×5 dengan Echo utama Reactor Husk, susunan 4-3-3-1-1. Set ini dibuat untuk healer seperti dia.", "Halo of Starry Radiance ×5 with Reactor Husk as the main Echo, 4-3-3-1-1. The set is made for healers like her.", {
      pajang: ["Halo of Starry Radiance", "Reactor Husk"], ikon: "teks",
      butir: [
        ["Setiap menyembuhkan, ATK seluruh tim naik sampai 25% selama 4 detik. Areanya menyembuhkan tiap 3 detik, jadi buff-nya terus menyala.", "Each heal raises the whole team's ATK by up to 25% for 4 seconds. Her field heals every 3 seconds, so the buff stays on."],
        ["Besarnya mengikuti Off-Tune Buildup Rate, dan area Mornye sendiri sudah menambah 50%. Itu lebih dari cukup untuk batas maksimalnya.", "It scales with Off-Tune Buildup Rate, and Mornye's own field already adds 50%. That is more than enough to reach the cap."],
        ["Efek ini tidak bertumpuk. Healer kedua di tim yang sama sebaiknya memakai set lain.", "The effect does not stack. A second healer on the same team should wear another set."],
        ["Pilihan sementara: Rejuvenating Glow ×5 dengan Fallacy of No Return.", "Temporary option: Rejuvenating Glow ×5 with Fallacy of No Return."],
      ],
    }),
    b("Main stat, substat, dan target", "Main stats, substats and targets", "Kejar Energy Regen dulu sampai 260%, baru DEF.", "Get Energy Regen to 260% first, then DEF.", {
      butir: [
        ["COST 4: DEF%. Menurut pemain, panduan di dalam game menyarankan Healing Bonus, tapi 5 pemain tetap memilih DEF%. Pilih Healing Bonus kalau timmu sering mati, Crit. DMG kalau kamu ingin DMG-nya lebih besar.", "COST 4: DEF%. Players say the in-game guide suggests Healing Bonus, but 5 players still pick DEF%. Take Healing Bonus if your team keeps dying, Crit. DMG if you want more of her own DMG."],
        ["COST 3: Energy Regen di keduanya. COST 1: DEF% di keduanya.", "COST 3: Energy Regen on both. COST 1: DEF% on both."],
        ["Substat: Energy Regen sampai 260%, lalu DEF%, Resonance Liberation DMG Bonus, dan Crit. DMG.", "Substats: Energy Regen up to 260%, then DEF%, Resonance Liberation DMG Bonus and Crit. DMG."],
        ["Target dari panduan 4.0: Energy Regen 260% dan DEF 3.200. Kartu build lain sudah puas dengan DEF 2.500.", "Targets from the 4.0 guide: 260% Energy Regen and 3,200 DEF. Another build card is happy with 2,500 DEF."],
        ["Crit. Rate tidak wajib. Dengan 260% Energy Regen, Resonance Liberation-nya sudah mendapat 80%.", "Crit. Rate is optional. At 260% Energy Regen her Resonance Liberation already gains 80%."],
      ],
    }),
    b("Urutan menaikkan skill", "Skill level order", "Mornye murah dirawat, karena buff timnya tidak bertambah dengan level skill. Level hanya menaikkan penyembuhan dan DMG-nya sendiri.", "Mornye is cheap to build, because her team buffs do not grow with skill levels. Levels only raise her healing and her own DMG.", {
      langkah: [
        ["Buka kedua Inherent Skill dulu. Blueprint memberi Energy Regen 10% dan Concerto Energy, jadi gilirannya lebih singkat.", "Unlock both Inherent Skills first. Blueprint gives 10% Energy Regen and Concerto Energy, so her turns get shorter."],
        ["Resonance Liberation dan Forte Circuit. Panduan berbeda soal mana yang dulu.", "Resonance Liberation and Forte Circuit. Guides differ on which goes first."],
        ["Resonance Skill untuk penyembuhan, sampai 8 kalau bahannya ada.", "Resonance Skill for healing, up to 8 if you have the materials."],
        ["Normal Attack dan Intro Skill cukup sampai 6.", "Normal Attack and Intro Skill are fine at 6."],
      ],
    }),
    b("Tim terbaiknya", "Her best teams", "Tiga tim ini memakai semua buff Mornye. DPS dan sub-DPS-nya harus di mode Tune Rupture atau Tune Strain yang sama.", "These three teams use all of Mornye's buffs. The DPS and sub-DPS must share the same mode, Tune Rupture or Tune Strain.", {
      ikon: "awal",
      butir: [
        ["Aemeath, Anna atau Lynae, dan Mornye: Tune Rupture. Tim yang paling sering disebut pemain di 4.0.", "Aemeath, Anna or Lynae, and Mornye: Tune Rupture. The team players name most in 4.0."],
        ["Qingxiao, Denia, dan Mornye: Tune Strain. Beberapa panduan menyebut Mornye hampir wajib di sini.", "Qingxiao, Denia and Mornye: Tune Strain. Several guides call Mornye close to mandatory here."],
        ["Luuk Herssen, Denia, dan Mornye: Tune Strain juga.", "Luuk Herssen, Denia and Mornye: also Tune Strain."],
      ],
    }),
    b("Tim lain yang masih cocok", "Other teams that still work", "Di sini dia tetap healer yang bagus dengan 25% All DMG Amplification, tapi buff 40%-nya tidak menyala.", "Here she is still a good healer with 25% All DMG Amplification, but the 40% buff stays off.", {
      ikon: [["Suoming", "Anna", "Mornye"], [], ["Jingran"], ["Aemeath"]],
      butir: [
        ["Suoming, Anna, dan Mornye: Anna di mode Tune Concord.", "Suoming, Anna and Mornye: Anna in Tune Concord mode."],
        ["Lucy, Rebecca, dan Mornye: seorang pemain memperkirakan hanya 5% sampai 10% lebih baik dari Shorekeeper.", "Lucy, Rebecca and Mornye: one player estimates only 5% to 10% better than Shorekeeper."],
        ["Jingran bisa memakainya, tapi Shorekeeper lebih sering disarankan.", "Jingran can use her, but players recommend Shorekeeper more often."],
        ["Aemeath di mode Fusion Burst tidak cocok. Pakai mode Tune Rupture, atau ganti healer-nya.", "Aemeath in Fusion Burst mode does not fit. Use Tune Rupture mode or change the healer."],
      ],
    }),
    b("Mornye, Shorekeeper, Verina, atau Suisui?", "Mornye, Shorekeeper, Verina or Suisui?", "Semuanya healer yang bagus. Pilih berdasarkan mekanik DPS utamamu.", "They are all good healers. Choose by the mechanic your main DPS uses.", {
      ikon: [["Mornye"], ["Shorekeeper"], ["Verina"], ["Suisui"]],
      butir: [
        ["Tune Rupture dan Tune Strain: Mornye. Dengan Aemeath dan Lynae, hitungan Kanen (Maret 2026, versi 3.1) menaruhnya sekitar 23% di atas Shorekeeper dan 32% di atas Verina.", "Tune Rupture and Tune Strain: Mornye. With Aemeath and Lynae, Kanen's figures (March 2026, version 3.1) put her about 23% above Shorekeeper and 32% above Verina."],
        ["Tim lain: Shorekeeper cocok di mana saja, dan selisihnya dengan Mornye kecil.", "Other teams: Shorekeeper fits anywhere, and the gap to Mornye is small."],
        ["Akun baru: Verina. Dia ada di Convene standar dan gilirannya singkat.", "New accounts: Verina. She is in the Standard Convene and her turns are short."],
        ["Hiyuki dan Yangyang: Xuanling: Suisui, karena dia memperkuat efek seperti Glacio Chafe dan Havoc Bane.", "Hiyuki and Yangyang: Xuanling: Suisui, because she strengthens effects like Glacio Chafe and Havoc Bane."],
      ],
    }),
    b("Mornye atau tunggu Lucielle?", "Mornye or wait for Lucielle?", "Lucielle datang 14 Januari, hari yang sama dengan berakhirnya banner Mornye. Peran resminya healer dengan respons Tune Concord dan Tune Rupture. Angka skill-nya belum terbit per 31 Desember, jadi belum ada yang tahu siapa yang lebih kuat.", "Lucielle arrives on 14 January, the day Mornye's banner ends. Her official roles are healer with Tune Concord and Tune Rupture responses. Her skill numbers were not out as of 31 December, so nobody knows who is stronger yet.", {
      pajang: ["Mornye", "Lucielle"],
      butir: [
        ["Punya Qingxiao atau Luuk Herssen: ambil Mornye. Peran resmi Lucielle tidak menyebut Tune Strain.", "You have Qingxiao or Luuk Herssen: get Mornye. Lucielle's official roles do not mention Tune Strain."],
        ["Mau tim Tune Concord: tunggu Lucielle.", "You want a Tune Concord team: wait for Lucielle."],
        ["Hanya punya Aemeath: Mornye sudah cocok dengannya sekarang, tapi peran resmi Lucielle juga mencakup Tune Rupture. Di chat sekitar Tahun Baru, lebih banyak pemain menyarankan menabung untuk Lucielle. Sambil menunggu, Shorekeeper bisa mengisi tempatnya. Cek lagi menjelang 14 Januari, siapa tahu detail Lucielle sudah keluar.", "You only have Aemeath: Mornye already works with her now, but Lucielle's official roles also include Tune Rupture. In chat around New Year, more players suggested saving for Lucielle. Shorekeeper can hold the spot while you wait. Check again shortly before 14 January in case Lucielle's details are out."],
      ],
    }),
    b("Resonance Chain mana yang layak", "Which Resonance Chain is worth it", "Tanpa Resonance Chain sudah cukup. Kalau punya Astrite lebih, ambil yang pertama sebelum senjata khasnya.", "None is needed. If you have Astrite to spare, take the first one before her signature weapon.", {
      butir: [
        ["Pertama: buff 40% berlaku walau musuh tidak terkena Interfered, dan bertahan 150% lebih lama. Ini membuatnya kuat di tim apa pun.", "First: the 40% buff works even on enemies without Interfered and lasts 150% longer. That makes her strong in any team."],
        ["Kedua: Crit. DMG tim naik sampai 32% ke musuh bertanda, juga di 260% Energy Regen. Panduan Haruyuki Noheka berhenti di sini.", "Second: team Crit. DMG rises by up to 32% against marked enemies, again at 260% Energy Regen. Haruyuki Noheka's guide stops here."],
        ["Ketiga dan seterusnya: lebih banyak Concerto Energy, penyembuhan, dan DMG pribadi. Tidak perlu untuk pendukung.", "Third and beyond: more Concerto Energy, healing and personal DMG. Not needed on a supporter."],
      ],
    }),
    b("Bahan level dan skill", "Ascension and skill materials", "Untuk level 1 sampai 90 dan semua skill sampai 10. Kalau hemat, Normal Attack dan Intro Skill boleh ditunda.", "For level 1 to 90 and every skill to 10. On a budget, you can put off Normal Attack and Intro Skill.", {
      ikon: "teks",
      butir: [
        ["Level: Burning Judgment ×46 dan Gemini Spore ×60.", "Levels: Burning Judgment ×46 and Gemini Spore ×60."],
        ["Skill: The Netherworld's Stare ×26, dari bos mingguan.", "Skills: The Netherworld's Stare ×26, from a weekly boss."],
        ["Mech Core untuk level dan skill: LF ×29, MF ×40, HF ×52, FF ×61.", "Mech Core for levels and skills: LF ×29, MF ×40, HF ×52, FF ×61."],
        ["Carved Crystal untuk skill: LF ×25, MF ×28, HF ×55, FF ×67.", "Carved Crystal for skills: LF ×25, MF ×28, HF ×55, FF ×67."],
        ["Shell Credit sekitar 3,05 juta untuk semuanya.", "About 3.05 million Shell Credits for everything."],
      ],
    }),
    b("Tempat mencari bahannya", "Where to farm the materials", "Hampir semuanya di Lahai-Roi dan Roya Frostlands, wilayah Chapter III.", "Almost everything is in Lahai-Roi and the Roya Frostlands, the Chapter III regions.", {
      ikon: "teks",
      butir: [
        ["Burning Judgment: bos Reactor Husk di Fangspire Chasm. Bos ini juga menjatuhkan Echo utamanya, jadi lawan dia dulu.", "Burning Judgment: the boss Reactor Husk in Fangspire Chasm. It also drops her main Echo, so fight it first."],
        ["Gemini Spore: sekitar 50 bisa dipetik di Fangspire Chasm, Etching Plains, dan Stagnant Run. Toko di Startorch Academy menjual 15 per minggu.", "Gemini Spore: about 50 can be picked in Fangspire Chasm, Etching Plains and Stagnant Run. A shop in Startorch Academy sells 15 per week."],
        ["The Netherworld's Stare: bos mingguan Beyond the Crimson Curtain, di barat laut Ragunna, Rinascita.", "The Netherworld's Stare: the weekly boss Beyond the Crimson Curtain, northwest of Ragunna in Rinascita."],
        ["Mech Core dan Carved Crystal: Tacet Discord dan Forgery Challenge di Roya Frostlands. Yang memakai Waveplate hanya Forgery Challenge.", "Mech Core and Carved Crystal: Tacet Discords and Forgery Challenges in the Roya Frostlands. Only the challenges cost Waveplates."],
      ],
    }),
    b("Kesalahan yang sering terjadi", "Common mistakes", "Periksa ini dulu kalau timmu terasa lebih lemah dari seharusnya.", "Check these first if your team feels weaker than it should.", {
      butir: [
        ["Berhenti di 150% atau 200% Energy Regen, jadi buff terbesarnya baru terpakai sebagian.", "Stopping at 150% or 200% Energy Regen, which leaves her biggest buff only partly used."],
        ["Resonance Liberation ditekan sebelum areanya ada. High Syntony Field tidak akan muncul.", "Pressing Resonance Liberation before the field exists. No High Syntony Field appears."],
        ["Tune Break dipakai sebelum Inversion.", "Using Tune Break before Inversion."],
        ["Resonance Liberation ditekan terlalu cepat sesudah Resonance Skill. Tunggu sampai laser meriamnya muncul, kalau tidak skill-nya batal.", "Pressing Resonance Liberation too soon after Resonance Skill. Wait until the cannon lasers appear, or the skill is cancelled."],
      ],
    }),
  ],
};

export const mornye = halaman("mornye", "Mornye", isi, {
  judul: n("Mornye di Wuthering Waves", "Wuthering Waves Mornye Guide"),
  topik: n("Build 260% Energy Regen, Tim & Rotasi", "260% ER Build, Teams & Rotation"),
  kartu: n("Build 260% Energy Regen, rotasi udara, tim, dan pembandingnya.", "260% Energy Regen build, air rotation, teams and comparisons."),
  ringkas: n("Build Mornye di Wuthering Waves: kenapa 260% Energy Regen, senjata F2P, rotasi, tim, dan bedanya dengan healer lain.", "Mornye build for Wuthering Waves: why 260% Energy Regen, F2P weapons, rotation, teams, and how other healers compare."),
  utama: { posisi: 50, id: "Mornye, Resonator Fusion 5★ yang rilis di versi 3.0", en: "Mornye, the 5★ Fusion Resonator released in Version 3.0" },
  fakta: [
    [n("Peran", "Role"), n("Healer yang memperkuat seluruh tim", "Healer who buffs the whole team")],
    [n("Attribute dan senjata", "Attribute and weapon"), n("Fusion, Broadblade", "Fusion, Broadblade")],
    [n("Senjata", "Weapon"), n("Starfield Calibrator. Murah: Discord (4★)", "Starfield Calibrator. Cheaper: Discord (4★)")],
    [n("Echo", "Echo"), n("Halo of Starry Radiance ×5, Reactor Husk", "Halo of Starry Radiance ×5, Reactor Husk")],
    [n("Stat utama", "Key stat"), n("Energy Regen 260%, lalu DEF", "260% Energy Regen, then DEF")],
    [n("Tim terbaik", "Best teams"), n("Aemeath dan Anna, atau Qingxiao dan Denia", "Aemeath and Anna, or Qingxiao and Denia")],
    [n("Banner", "Banner"), n("Sampai 14 Januari 2027", "Until 14 January 2027")],
  ],
});
