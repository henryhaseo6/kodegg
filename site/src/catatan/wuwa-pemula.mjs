// Wuthering Waves: halaman topik untuk pemain baru dan yang kembali (/panduan/beginner/). Angka Data Bank, Waveplate, Activity, SOL3 Phase, dan Echo dari wiki komunitas
// (wutheringwaves.fandom.com: Data_Bank, Waveplate, Guidebook/Activity, Union_Level, Echo/Stats, Echo/Leveling, Weekly_Challenge). Event dari catatan update resmi 2801, 5091, 6037.
// Saran prioritas dari panduan pemain lama (Des 2026), panduan Echo versi 3.6, dan percakapan #gameplay-help 29 sampai 31 Des 2026.
import { b, halaman, n } from "./wuwa-topik-alat.mjs";

const isi = {
  judul: n("Wuthering Waves untuk pemula dan pemain yang kembali", "Wuthering Waves for new and returning players"),
  ket: n(
    "Mulai dari sini kalau kamu baru main atau sudah lama berhenti. Halaman ini menjawab yang paling sering ditanyakan di Discord resminya: apa yang dikerjakan dulu, siapa yang ditarik, untuk apa Astrite dan Tide, dan kapan mulai mencari Echo.",
    "Start here if you are new or have been away for a while. This page answers what people ask most on the official Discord: what to do first, who to pull, how to spend Astrite and Tides, and when to start farming Echoes."
  ),
  baris: [
    b("Hari pertama untuk akun baru", "Day one on a new account", "Ikuti Main Quest dulu. Hampir semua fitur penting terbuka dari sana, dan musuhnya belum butuh build bagus.", "Follow the Main Quest first. It unlocks nearly every important feature, and the enemies do not need a good build yet.", {
      langkah: [
        ["Main sampai Convene terbuka di Main Quest First Resonance, sekitar Union Level 4.", "Play until Convene unlocks in the Main Quest First Resonance, around Union Level 4."],
        ["Klaim mail. Sampai versi 4.0 berakhir ada Radiant Tide ×10 untuk Union Level 2 ke atas.", "Claim your mail. Until version 4.0 ends, it holds Radiant Tide ×10 for Union Level 2 and above."],
        ["Tukarkan kode redeem yang masih aktif.", "Redeem any codes that still work."],
        ["Buka halaman Events dan klaim New Voyage, rangkaian event khusus akun baru.", "Open the Events page and claim New Voyage, a set of events for new accounts."],
        ["Lanjutkan Main Quest sampai Union Level 14. Banyak event 4.0 butuh level itu, tapi beberapa juga butuh progres Chapter V, yang bisa dibuka lebih awal lewat Pioneer Experience.", "Continue the Main Quest to Union Level 14. Many 4.0 events need that level, but several also need Chapter V progress, which Pioneer Experience can open early."],
      ],
    }),
    b("Event New Voyage: hadiah akun baru", "New Voyage events: rewards for new accounts", "Sejak versi 3.5, akun baru mendapat lima event ini. Empat di antaranya permanen, jadi tidak perlu buru-buru.", "Since version 3.5, new accounts get these five events. Four of them are permanent, so there is no rush.", {
      butir: [
        ["New Voyage Login: hadiah login harian.", "New Voyage Login: rewards for logging in each day."],
        ["A New Voyage: hadiah untuk tiap kenaikan Union Level.", "A New Voyage: rewards as your Union Level goes up."],
        ["New Voyage Goals dan Gifts of New Adventure: hadiah dari target, Main Quest, dan Companion Story.", "New Voyage Goals and Gifts of New Adventure: rewards from goals, Main Quests and Companion Stories."],
        ["New Voyage Aid: satu-satunya yang berbatas waktu. Isinya karakter pinjaman, bonus Union EXP, dan New Voyage Convene, banner tempat kamu memilih satu karakter limited lama. Menurut dua pemain, pilihannya Cartethyia, Ciaccona, Zani, Phoebe, Augusta, Iuno, Phrolova, atau Brant. Beberapa pemain menyarankan melewatkannya kalau kamu tidak suka karakternya.", "New Voyage Aid: the only one with a time limit. It lends you a character, boosts Union EXP and opens New Voyage Convene, a banner where you choose one older limited character. Two players list the choices as Cartethyia, Ciaccona, Zani, Phoebe, Augusta, Iuno, Phrolova or Brant. Several players suggest skipping it unless you like the character."],
        ["Menurut pemain di Discord resminya, dari sini kamu juga mendapat Verina gratis serta pilihan karakter dan senjata 5★ standar. Untuk karakternya, mereka paling sering menyarankan Verina lagi.", "Players on the official Discord say these events also give you a free Verina and a choice of standard 5★ character and weapon. For the character, they most often suggest Verina again."],
      ],
    }),
    b("Tim gratis yang cukup untuk cerita", "A free team that carries you through the story", "Rover: Havoc, Sanhua, dan Verina. Ini tim yang paling sering disarankan pemain, dan cukup untuk Main Quest dan eksplorasi.", "Rover: Havoc, Sanhua and Verina. It is the team players suggest most, and it is enough for the Main Quest and exploring.", {
      pajang: ["Rover", "Sanhua", "Verina"],
      butir: [
        ["Rover: Havoc terbuka dari cerita Chapter I. Sebelum itu, pakai Rover: Spectro.", "Rover: Havoc unlocks in the Chapter I story. Use Rover: Spectro until then."],
        ["Sanhua dulu hadiah hari ke-5 dari event login akun baru, jadi cek New Voyage Login. Verina menyembuhkan dan menaikkan DMG tim. Belum punya? Baizhi didapat gratis saat tutorial Convene.", "Sanhua used to be the day 5 gift of the new account login event, so check New Voyage Login. Verina heals and raises team DMG. Do not have her? The Convene tutorial gives you Baizhi for free."],
        ["Sudah punya karakter limited? Jadikan dia pusat tim, lalu isi dua tempat lain dengan Sanhua dan Verina.", "Already have a limited character? Build around them and fill the other two spots with Sanhua and Verina."],
      ],
    }),
    b("Kenali tiga peran dalam tim", "Know the three team roles", "Hampir semua tim berisi satu DPS utama, satu sub-DPS, dan satu support. Dua DPS utama dalam satu tim biasanya saling berebut waktu.", "Almost every team has one main DPS, one sub-DPS and one support. Two main DPS on a team usually compete for time.", {
      butir: [
        ["DPS utama: paling lama di lapangan dan memberi DMG terbesar. Rawat dia lebih dulu.", "Main DPS: on the field longest and deals the most DMG. Build them first."],
        ["Sub-DPS: masuk sebentar, memberi DMG, lalu memperkuat karakter berikutnya.", "Sub-DPS: comes in briefly, deals DMG, then buffs the next character."],
        ["Support: menyembuhkan dan memperkuat seluruh tim. Biasanya cukup dengan Energy Regen.", "Support: heals and buffs the whole team. Energy Regen is usually all they need."],
        ["Attribute-nya tidak harus sama. Cocokkan cara kerjanya, misalnya mode Tune atau Negative Status yang sama. Pengecualiannya tim yang seluruh anggotanya Fusion bersama Lupa.", "Their Attributes do not have to match. Match how they work instead, such as the same Tune mode or Negative Status. The exception is an all-Fusion team with Lupa."],
      ],
    }),
    b("Cara bertarung yang perlu dikuasai", "The combat basics that matter", "Bertukar karakter pada waktu yang tepat lebih penting daripada menekan tombol cepat.", "Swapping at the right time matters more than pressing buttons quickly.", {
      langkah: [
        ["Serang sampai Concerto Energy penuh, baru ganti karakter. Outro Skill yang keluar dan Intro Skill yang masuk langsung aktif.", "Attack until Concerto Energy is full, then swap. The outgoing Outro Skill and incoming Intro Skill both trigger."],
        ["Pelajari Forte Circuit, bar di atas HP. Di situlah DMG utama kebanyakan karakter.", "Learn the Forte Circuit, the gauge above the HP bar. That is where most characters get their DMG."],
        ["Hindari serangan tepat waktu, lalu serang balik.", "Dodge at the last moment, then counterattack."],
        ["Kalau Off-Tune Level musuh penuh, pakai Tune Break. Karakter baru sering dibangun di sekitar ini.", "When the enemy's Off-Tune Level is full, use Tune Break. Many newer characters are built around it."],
        ["Buka Guidebook, lalu Path of Growth, untuk latihan tiap karakter dan tim.", "Open the Guidebook, then Path of Growth, for tutorials on each character and team."],
      ],
    }),
    b("Harus main ceritanya dari awal?", "Do you have to play the story in order?", "Tidak, tapi sebaiknya iya kalau kamu suka ceritanya. Karakter lama terus muncul lagi di Chapter baru.", "No, but do it if you care about the story. Older characters keep coming back in newer Chapters.", {
      butir: [
        ["Urutannya: Jinzhou di Huanglong, Black Shores, Rinascita, Lahai-Roi, Mengzhou yang juga di Huanglong, lalu New Federation.", "The order is Jinzhou in Huanglong, the Black Shores, Rinascita, Lahai-Roi, Mengzhou (also in Huanglong), then New Federation."],
        ["Mau ikut event 4.0 sekarang? Pioneer Experience membuka Prologue Chapter V lebih awal. Progres cerita lamamu tidak berubah, dan kamu bisa kembali kapan saja.", "Want to join the 4.0 events now? Pioneer Experience opens the Chapter V Prologue early. Your older story progress stays as it is, and you can return to it any time."],
        ["New Federation: An Invitation memberi Astrite sampai ×300 dari Chapter V, dan berakhir 1 Februari 2027.", "New Federation: An Invitation gives up to Astrite ×300 from Chapter V, and ends on 1 February 2027."],
      ],
    }),
    b("Siapa yang ditarik pertama?", "Who should you pull first?", "Satu DPS utama yang kamu suka memainkannya. Coba dulu di event trial, karena kamu akan memakainya berbulan-bulan.", "One main DPS you enjoy playing. Try them in the trial event first, because you will use them for months.", {
      butir: [
        ["Kumpulkan sekitar 130 sampai 160 Convene sebelum mulai, kalau kamu harus mendapatkannya. Itu saran satu pemain, dan 160 adalah batas terburuknya.", "Save around 130 to 160 Convenes before you start if you must have someone. That is one player's advice, and 160 is the worst case."],
        ["Lihat temannya juga. Aemeath misalnya, jauh lebih lemah tanpa Mornye, Anna, atau Lynae.", "Check their partners too. Aemeath, for example, is far weaker without Mornye, Anna or Lynae."],
        ["Mengincar karakter yang tidak ada di banner, misalnya Shorekeeper? Akun baru tidak bisa mendapatkannya sekarang. Jadwal rerun baru diketahui dari siaran pratinjau versi berikutnya.", "Want someone who is not on a banner, such as Shorekeeper? New accounts cannot get her right now. Reruns are only announced in the preview stream for the next version."],
        ["Karakter dulu, senjata belakangan. Ini berlaku untuk hampir semua karakter.", "Character first, weapon later. That holds for almost everyone."],
        ["Resonance Chain tidak wajib. Satu karakter baru lebih berguna daripada duplikat.", "You do not need Resonance Chains. A new character helps more than a duplicate."],
      ],
    }),
    b("Banner sampai 14 Januari: Anna, Mornye, Aemeath", "Banners until 14 January: Anna, Mornye, Aemeath", "Ketiganya bisa menjadi satu tim, tapi akun baru jarang sanggup menarik semuanya. Pilih menurut isi akunmu.", "The three work as one team, but a new account can rarely afford them all. Choose by what you own.", {
      ikon: [["Aemeath"], ["Anna"], ["Mornye"], []],
      butir: [
        ["Belum punya DPS utama: Aemeath, kalau kamu juga siap mencari temannya. Kalau tidak, simpan dulu.", "No main DPS yet: Aemeath, if you are ready to get her partners as well. If not, save."],
        ["Mau tim Tune Concord nanti: Anna. Banyak pemain menyarankannya untuk akun baru, bersama Lucielle yang datang 14 Januari.", "Want a Tune Concord team later: Anna. Many players suggest her for new accounts, with Lucielle arriving on 14 January."],
        ["Sudah punya Qingxiao, Luuk Herssen, atau Aemeath: Mornye.", "Already own Qingxiao, Luuk Herssen or Aemeath: Mornye."],
        ["Tidak ada yang menarik? Menunggu itu gratis. Hitungan pity terbawa ke banner karakter limited berikutnya.", "None of them appeal? Waiting is free. Your pity carries over to the next limited character banner."],
      ],
    }),
    b("Cara membaca pity", "How to read your pity", "Karakter 5★ pasti keluar paling lambat di Convene ke-80. Di banner limited, peluangnya 50% dia karakter bannernya.", "A 5★ character comes by the 80th Convene at the latest. On a limited banner, there is a 50% chance it is the featured one.", {
      butir: [
        ["Kalau meleset, 5★ berikutnya pasti karakter banner. Jadi paling buruk butuh 160 Convene, atau Astrite ×25.600.", "If you miss, the next 5★ is guaranteed to be the featured one. The worst case is 160 Convenes, or Astrite ×25,600."],
        ["Sudah 40 Convene tanpa 5★? Paling lambat 40 lagi untuk 5★ berikutnya.", "Made 40 Convenes without a 5★? The next 5★ comes within 40 more."],
        ["Di banner senjata limited, 5★ yang keluar pasti senjata bannernya.", "On a limited weapon banner, the 5★ is always the featured weapon."],
        ["Cek hitunganmu di Convene Records. Banner kolaborasi punya hitungan sendiri.", "Check your count in Convene Records. Collab banners keep a separate count."],
      ],
    }),
    b("Untuk apa Astrite dan tiap Tide?", "What to spend Astrite and each Tide on", "Simpan Astrite untuk karakter limited. Satu Convene butuh Astrite ×160.", "Save Astrite for limited characters. One Convene costs Astrite ×160.", {
      ikon: [["Radiant Tide"], ["Forging Tide"], ["Lustrous Tide"], ["Waveplate"]],
      butir: [
        ["Radiant Tide: banner karakter limited biasa. Banner kolaborasi Lucy dan Rebecca memakai Dreamcatcher Tide, sampai 1 Februari 2027.", "Radiant Tide: regular limited character banners. The Lucy and Rebecca collab banners use Dreamcatcher Tide instead, until 1 February 2027."],
        ["Forging Tide: banner senjata limited biasa. Banner senjata kolaborasi memakai Shadowforge Tide.", "Forging Tide: regular limited weapon banners. The collab weapon banners use Shadowforge Tide."],
        ["Lustrous Tide: banner pemula dan banner standar. Jangan beli ini dengan Astrite.", "Lustrous Tide: beginner and standard banners. Never buy it with Astrite."],
        ["Mengisi Waveplate dengan Astrite tidak disarankan untuk akun baru. Convene lebih berharga.", "Do not refill Waveplates with Astrite on a new account. Convenes are worth more."],
      ],
    }),
    b("Lustrous Tide: banner pemula atau senjata?", "Lustrous Tide: beginner banners or weapons?", "Pemain berbeda pendapat, jadi lihat apa yang kurang di akunmu.", "Players disagree, so look at what your account lacks.", {
      butir: [
        ["Utterance of Marvels: 50 Convene dengan harga 40 Tide, dan satu 5★ standar pasti keluar. Paling murah kalau karaktermu masih sedikit.", "Utterance of Marvels: 50 Convenes for 40 Tides, with one standard 5★ guaranteed. The cheapest option while you have few characters."],
        ["Beginner's Choice Convene: paling banyak 80 Convene untuk satu 5★ pilihanmu, terbuka sesudah Utterance of Marvels selesai. Sejak versi 3.5 akun baru sudah mendapat Verina gratis, jadi beberapa pemain menyarankan melewatkan banner ini.", "Beginner's Choice Convene: up to 80 Convenes for one 5★ you choose, open once Utterance of Marvels is finished. Since version 3.5 new accounts already get Verina for free, so several players suggest skipping this banner."],
        ["Banner senjata standar: kamu memilih senjata 5★-nya. Beberapa pemain lama menaruh semua Lustrous Tide di sini, karena karakter standar jarang dipakai. Simpan dulu sampai kamu tahu senjata apa yang dibutuhkan.", "Standard weapon banner: you choose the 5★ weapon. Several veterans put every Lustrous Tide here, because standard characters see little use. Save them until you know which weapon you need."],
      ],
    }),
    b("Senjata 5★ gratis: jangan dipilih dulu", "Your free 5★ weapon: do not choose yet", "Simpan pilihannya sampai kamu tahu siapa DPS utamamu. Senjata yang tipenya tidak cocok tidak akan terpakai.", "Keep the choice until you know who your main DPS is. A weapon of the wrong type is no use to you.", {
      ikon: [["Emerald of Genesis"], ["Cosmic Ripples"], []],
      butir: [
        ["Pedang: Emerald of Genesis, cocok untuk Aemeath dan banyak DPS lain.", "Sword: Emerald of Genesis, which suits Aemeath and many other DPS."],
        ["Rectifier: Cosmic Ripples, cukup untuk Anna.", "Rectifier: Cosmic Ripples, enough for Anna."],
        ["Healer tidak perlu ini. Senjata 4★ dengan Energy Regen sudah cukup.", "Healers do not need it. A 4★ weapon with Energy Regen is enough."],
      ],
    }),
    b("Rutinitas harian, sekitar 10 menit", "A daily routine of about 10 minutes", "Hadiah Activity hangus kalau dilewatkan. Waveplate yang penuh masih tersimpan sebagai Waveplate Crystal, tapi terisi lebih lambat. Sisanya boleh kapan saja.", "Activity rewards are lost if you skip a day. Full Waveplates still build up as Waveplate Crystals, only more slowly. The rest can wait.", {
      pajang: ["Astrite", "Waveplate"],
      langkah: [
        ["Kumpulkan 100 Activity Points di Guidebook: Astrite ×60 dan banyak Union EXP. Reset tiap jam 4 pagi waktu server.", "Reach 100 Activity Points in the Guidebook: Astrite ×60 and plenty of Union EXP. It resets at 4 in the morning, server time."],
        ["Pakai Waveplate. Terisi 1 tiap 6 menit sampai 240, jadi penuh dalam 24 jam.", "Spend your Waveplates. You gain 1 every 6 minutes up to 240, so they fill in 24 hours."],
        ["Kalau ada waktu: buka peti, kerjakan quest, dan selesaikan event terbatas.", "With time left: open chests, do quests and finish limited events."],
      ],
    }),
    b("Waveplate dipakai untuk apa?", "What to spend Waveplates on", "Untuk satu tim yang sedang kamu pakai. Jangan disebar ke banyak karakter.", "On the one team you are using. Do not spread them over many characters.", {
      butir: [
        ["Bos untuk bahan level karakter (60), mulai Union Level 10.", "Bosses for character level materials (60), from Union Level 10."],
        ["Bos mingguan untuk bahan skill (60), mulai Union Level 15. Hadiahnya paling banyak 3 kali per minggu.", "Weekly bosses for skill materials (60), from Union Level 15. You can claim rewards 3 times a week."],
        ["Forgery Challenge untuk bahan skill dan senjata (40), mulai Union Level 20.", "Forgery Challenge for skill and weapon materials (40), from Union Level 20."],
        ["Tacet Field untuk Echo dan Tuner (60), mulai Union Level 19. Lebih berguna sesudah Union Level 40.", "Tacet Field for Echoes and Tuners (60), from Union Level 19. More useful after Union Level 40."],
        ["Kelebihan Waveplate tersimpan sebagai Waveplate Crystal, sampai 480.", "Extra Waveplates are stored as Waveplate Crystals, up to 480."],
      ],
    }),
    b("Union Level dan cara menaikkannya", "Union Level and how to raise it", "Tiap 10 Union Level membuka SOL3 Phase baru, dengan musuh lebih kuat dan hadiah lebih baik.", "Every 10 Union Levels open a new SOL3 Phase, with tougher enemies and better rewards.", {
      butir: [
        ["Sumber EXP: Activity harian, Waveplate, quest, dan peti di peta.", "EXP comes from daily Activity, Waveplates, quests and chests on the map."],
        ["Di Union Level 20, 40, dan 60 kamu harus menyelesaikan quest kenaikan dulu. Siapkan timmu.", "At Union Level 20, 40 and 60 you must finish an ascension quest first. Get your team ready."],
        ["Naiknya melambat kalau Main Quest sudah habis. Itu normal.", "Progress slows once you run out of Main Quests. That is normal."],
      ],
    }),
    b("Fitur yang terbuka di tiap Union Level", "What unlocks at each Union Level", "Angka ini membantu kamu tahu kenapa sesuatu belum muncul.", "Use these to see why something has not appeared yet.", {
      butir: [
        ["Level 10: Boss Challenge.", "Level 10: Boss Challenge."],
        ["Level 14: banyak event 4.0, tapi beberapa juga butuh progres Chapter V.", "Level 14: many 4.0 events, though several also need Chapter V progress."],
        ["Level 15: bos mingguan dan Tower of Adversity.", "Level 15: weekly bosses and Tower of Adversity."],
        ["Level 19 dan 20: Tacet Field, lalu Forgery Challenge.", "Levels 19 and 20: Tacet Field, then Forgery Challenge."],
        ["Level 30: Whimpering Wastes, sesudah quest Ocean Is a Soul's Rest.", "Level 30: Whimpering Wastes, after the quest Ocean Is a Soul's Rest."],
      ],
    }),
    b("Data Bank menentukan mutu Echo", "The Data Bank decides your Echo quality", "Data Bank naik setiap kamu menyerap jenis Echo baru, atau Echo lama dengan bintang lebih tinggi. Jadi serap keduanya, walau tidak dipakai.", "The Data Bank levels up when you absorb a new kind of Echo, or a higher rarity of one you already have. So absorb both, even if you will not use them.", {
      butir: [
        ["Level 9: batas COST menjadi 12, cukup untuk susunan 4-3-3-1-1.", "Level 9: the COST limit reaches 12, enough for a 4-3-3-1-1 setup."],
        ["Level 15: Echo 5★ mulai keluar, dengan peluang 30%.", "Level 15: 5★ Echoes start to drop, at a 30% rate."],
        ["Level 19 butuh SOL3 Phase 5, yaitu Union Level 40. Peluang 5★ di situ 80%.", "Level 19 needs SOL3 Phase 5, which is Union Level 40. The 5★ rate there is 80%."],
        ["Level 21: semua Echo yang jatuh pasti 5★.", "Level 21: every Echo that drops is a 5★."],
      ],
    }),
    b("Kapan mulai mencari Echo serius?", "When should you farm Echoes seriously?", "Sesudah Union Level 40 dan Data Bank level 21. Sebelum itu, Echo yang kamu rawat akan cepat diganti.", "After Union Level 40 and Data Bank level 21. Before that, you will soon replace any Echo you invest in.", {
      pajang: ["Premium Sealed Tube", "Premium Tuner"],
      butir: [
        ["Sebelumnya, cukup pakai Echo dengan main stat yang benar dan naikkan levelnya sedikit saja.", "Until then, wear Echoes with the right main stat and raise their level only a little."],
        ["Simpan Sealed Tube dan Tuner. Keduanya cepat habis nanti.", "Save your Sealed Tubes and Tuners. You will run through both quickly later."],
        ["Tuner tingkat rendah bisa diubah menjadi Premium Tuner lewat Synthesis.", "You can turn lower-grade Tuners into Premium Tuners through Synthesis."],
        ["Chord Cleansing memberi hadiah dobel dari Tacet Suppression pada 25 Januari sampai 1 Februari 2027.", "Chord Cleansing gives double rewards from Tacet Suppression from 25 January to 1 February 2027."],
      ],
    }),
    b("Echo: COST, main stat, dan Sonata", "Echoes: COST, main stats and Sonata", "Satu karakter memakai lima Echo dengan total COST 12. Susunan yang paling umum 4-3-3-1-1.", "Each character wears five Echoes with 12 total COST. The most common setup is 4-3-3-1-1.", {
      pajang: ["Rejuvenating Glow"],
      butir: [
        ["DPS: Crit. Rate atau Crit. DMG di COST 4, DMG Attribute di COST 3, ATK% di COST 1.", "DPS: Crit. Rate or Crit. DMG on COST 4, Attribute DMG on COST 3, ATK% on COST 1."],
        ["Support: biasanya Energy Regen di COST 3.", "Support: usually Energy Regen on COST 3."],
        ["Lima Echo dari Sonata yang sama membuka bonus set penuh. Healer umumnya mulai dengan Rejuvenating Glow.", "Five Echoes of the same Sonata unlock the full set bonus. Healers usually start with Rejuvenating Glow."],
        ["Hanya Echo di tempat pertama yang bisa dipakai saat bertarung.", "Only the Echo in the first slot can be used in combat."],
      ],
    }),
    b("Substat: kapan lanjut, kapan berhenti", "Substats: when to keep going, when to stop", "Substat terbuka tiap 5 level, sampai lima buah. Naikkan sedikit demi sedikit dan berhenti kalau hasilnya jelek.", "A substat opens every 5 levels, up to five. Level in small steps and stop when the rolls are bad.", {
      langkah: [
        ["Naikkan ke level 5 dan buka satu substat. Tidak berguna untuk karaktermu? Ganti Echo lain.", "Level to 5 and open one substat. Useless for your character? Move on to another Echo."],
        ["Lanjut ke level 10 dan 15 hanya kalau sudah ada Crit. Rate atau Crit. DMG.", "Go on to levels 10 and 15 only if you have Crit. Rate or Crit. DMG."],
        ["Level 25 hanya untuk Echo dengan Crit. Rate dan Crit. DMG sekaligus. Lima level terakhir itu memakan hampir separuh total EXP.", "Level 25 only for Echoes with both Crit. Rate and Crit. DMG. Those last five levels take nearly half of the total EXP."],
        ["Echo gagal yang dibuang mengembalikan 75% EXP dan 30% Tuner.", "Discarding a failed Echo returns 75% of its EXP and 30% of its Tuners."],
      ],
    }),
    b("Konten sulit: kapan mulai?", "Harder content: when to start", "Tidak perlu buru-buru. Kehilangan sedikit Astrite tiap siklus tidak merusak rencanamu.", "There is no hurry. Missing a little Astrite each cycle will not ruin your plans.", {
      butir: [
        ["Tower of Adversity: zona awalnya cukup dengan satu tim yang rapi. Hazard Zone, yang hadiahnya kembali tiap siklus, butuh lebih dari satu.", "Tower of Adversity: one solid team handles the early zones. Hazard Zone, where rewards come back each cycle, needs more than one."],
        ["Whimpering Wastes: tiap tantangan butuh dua tim berbeda. Musuhnya banyak sekaligus, jadi pilih DPS yang serangannya lebar.", "Whimpering Wastes: each challenge needs two separate teams. There are many enemies at once, so bring DPS with wide attacks."],
        ["Endstate Matrix: paling berat. Terbuka sesudah minimal 24 Crest di satu fase Tower of Adversity dan 3.500 poin di satu fase Respawning Waters: Torrents (Whimpering Wastes).", "Endstate Matrix: the hardest. It opens after at least 24 Crests in one Tower of Adversity phase and 3,500 points in one phase of Respawning Waters: Torrents (Whimpering Wastes)."],
        ["Dua tim tidak bisa memakai senjata yang sama di Endstate Matrix, menurut 3 pemain. Satu di antaranya bilang Whimpering Wastes juga begitu, dan satu lagi bilang Tower of Adversity membolehkannya.", "Two teams cannot share a weapon in Endstate Matrix, according to 3 players. One of them says the same about Whimpering Wastes, and another says Tower of Adversity allows it."],
        ["Selesaikan satu tim dulu, lalu mulai tim kedua.", "Finish one team before you start a second."],
      ],
    }),
    b("Peta interaktif, perlu?", "Do you need an interactive map?", "Kalau mau memakainya, pakai sejak awal. Kalau tidak, nanti kamu bolak-balik ke peti yang sudah diambil.", "If you want one, use it from the start. Otherwise you will keep walking back to chests you already opened.", {
      butir: [
        ["Beberapa pemain merasa peta itu berguna di Huanglong, yang petinya sangat banyak.", "Several players find one useful in Huanglong, which has a lot of chests."],
        ["Mulai Rinascita, satu pemain mencapai 100% tanpa peta luar.", "From Rinascita on, one player reached 100% without an outside map."],
      ],
    }),
    b("Kembali main: apa yang dikerjakan dulu", "Returning: what to do first", "Klaim hadiahnya dulu, baru pikirkan banner.", "Claim your rewards first, then think about banners.", {
      langkah: [
        ["Belum login lagi? Terima dulu undangan Journey with Friends dari teman di Discord resminya, sampai 8 Januari 2027. Syaratnya sama dengan Reprise of Tides di bawah.", "Have not logged back in yet? Accept a friend's Journey with Friends invitation on the official Discord first, until 8 January 2027. It has the same requirements as Reprise of Tides below."],
        ["Klaim Radiant Tide ×10 dari mail, lalu login 7 hari untuk Gifts of Wilderness sebelum 1 Februari 2027: Radiant Tide ×5 dan Lustrous Tide ×5. Menurut panduan nek, Radiant Tide-nya keluar di hari ke-3 (×2) dan hari ke-7 (×3).", "Claim Radiant Tide ×10 from your mail, then log in on 7 days for Gifts of Wilderness before 1 February 2027: Radiant Tide ×5 and Lustrous Tide ×5. According to the guide by nek, the Radiant Tides come on day 3 (×2) and day 7 (×3)."],
        ["Buka Reprise of Tides. Syaratnya Union Level 8, minimal 30 hari tidak login, dan minimal 30 hari sejak terakhir kali kamu mengaktifkan event ini. Event ini berjalan 14 hari.", "Open Reprise of Tides. You need Union Level 8, at least 30 days away, and at least 30 days since you last activated this event. It runs for 14 days."],
        ["Pinjam karakter dari event itu. Di versi 4.0 pilihannya Carlotta, Cantarella, Cartethyia, Lupa, dan Phrolova.", "Borrow a character from that event. In version 4.0 the choices are Carlotta, Cantarella, Cartethyia, Lupa and Phrolova."],
        ["Ulangi Skill Training untuk karakter yang tombolnya sudah kamu lupa.", "Redo Skill Training for characters whose buttons you have forgotten."],
        ["Cek Convene Records. Mungkin 5★ berikutnya sudah dijamin.", "Check Convene Records. Your next 5★ may already be guaranteed."],
      ],
    }),
    b("Kembali main: karakter lama masih bisa dipakai?", "Returning: are your old characters still good?", "Untuk cerita dan eksplorasi, ya. Untuk Tower of Adversity, lengkapi satu tim lama sebelum mengejar tim baru.", "For the story and exploring, yes. For Tower of Adversity, complete one old team before you chase a new one.", {
      butir: [
        ["Shorekeeper dan Verina masih support yang bagus untuk banyak tim.", "Shorekeeper and Verina are still good supports in many teams."],
        ["DPS dari versi 1.x dan 2.x bisa kewalahan di Whimpering Wastes, terutama di lantai terakhir. Enam pemain bilang begitu kepada pemain yang dua tim lamanya sudah lengkap: karakternya sudah tua atau kurang cocok untuk mode ini. Lantai sebelumnya masih bisa kamu coba.", "DPS from versions 1.x and 2.x can struggle in Whimpering Wastes, above all on the last floor. Six players said so to someone with two complete old teams: the characters are old or do not suit this mode. The floors before it are still worth trying."],
        ["Punya Aemeath dan Lynae? Mornye melengkapi timnya. Punya Hiyuki? Cari teman seperti Suisui dulu.", "You have Aemeath and Lynae? Mornye completes the team. You have Hiyuki? Look for a partner like Suisui first."],
        ["Cek ulang Sonata-nya. Set baru bermunculan sejak versi 2.0, dan set lama belum tentu masih yang terbaik.", "Check their Sonata again. New sets have kept coming since version 2.0, and your old one may no longer be the best."],
        ["Kelebihan bahan skill bisa ditukar menjadi jenis lain, tapi dua banding satu. Jadi jangan asal menumpuk.", "You can convert spare skill materials into other types, but at two for one. Do not stockpile at random."],
      ],
    }),
    b("Kesalahan yang paling sering disesali", "The mistakes people regret most", "Semuanya mudah dihindari.", "All of them are easy to avoid.", {
      butir: [
        ["Mengerjakan banyak karakter sekaligus. Satu tim yang jadi lebih kuat daripada tiga tim setengah jadi.", "Building many characters at once. One finished team beats three half-built ones."],
        ["Convene sedikit di setiap banner. Kamu bisa saja mendapat 5★ yang tidak kamu mau.", "Doing a few Convenes on every banner. You may end up with a 5★ you did not want."],
        ["Menaikkan Echo 3★ dan 4★ sampai penuh.", "Fully leveling 3★ and 4★ Echoes."],
        ["Memakai Waveplate untuk Shell Credit. Peti, quest, dan event biasanya sudah cukup.", "Spending Waveplates on Shell Credits. Chests, quests and events usually cover it."],
      ],
    }),
  ],
};

export const pemula = halaman("beginner", "Beginner Guide", isi, {
  judul: n("Panduan Pemula Wuthering Waves", "Wuthering Waves Beginner Guide"),
  topik: n("Pemula & Pemain yang Kembali", "New & Returning Players"),
  kartu: n("Hari pertama, siapa yang ditarik, Echo, dan Waveplate.", "Day one, who to pull, Echoes and Waveplates."),
  ringkas: n("Hari pertama, tim gratis, siapa yang ditarik, pity, Waveplate, Data Bank, kapan mencari Echo, dan cara kembali main.", "Day one, a free team, who to pull, pity, Waveplates, Data Bank, when to farm Echoes, and how to come back."),
  utama: { posisi: 50, id: "Artwork resmi Wuthering Waves", en: "Official Wuthering Waves artwork" },
  fakta: [
    [n("Mulai dari", "Start with"), n("Main Quest dan event New Voyage", "The Main Quest and New Voyage events")],
    [n("Tim gratis", "Free team"), n("Rover: Havoc, Sanhua, Verina", "Rover: Havoc, Sanhua, Verina")],
    [n("Jaminan 5★", "5★ guarantee"), n("Paling lambat Convene ke-80", "By the 80th Convene")],
    [n("Satu Convene", "One Convene"), n("Astrite ×160", "Astrite ×160")],
    [n("Tiap hari", "Every day"), n("100 Activity Points dan Waveplate", "100 Activity Points and Waveplates")],
    [n("Echo serius", "Serious Echoes"), n("Mulai Union Level 40", "From Union Level 40")],
  ],
});
