// Wuthering Waves: halaman topik Hsin (/panduan/hsin/). Skill dari gambar Combat Guide di pengumuman resminya (5492) dan angkanya dari wiki komunitas
// (wutheringwaves.fandom.com, Hsin/Combat, Suoming/Combat, Lily/Combat, Buling/Combat, Rumbling Thunders). Tanggal banner dari pengumuman resmi. Build, rotasi, dan tim dari
// panduan pemain di Discord resmi, September sampai November 2026 (versi 3.7 dan 3.8). Hitungan DMG dari versi 3.7 dan ditandai di teksnya. Jumlah persen skill dihitung sendiri dari angka level 10.
import { b, halaman, n, senjata, v } from "./wuwa-topik-alat.mjs";

const isi = {
  judul: n("Hsin di Wuthering Waves", "Hsin in Wuthering Waves"),
  ket: n(
    "Hsin adalah DPS utama Electro dengan dua wujud dan dua mode: Unison bersama Suoming atau Jinhsi, dan Electro Flare bersama Electro Rover. Halaman ini untuk yang sudah punya dia dan yang menunggu banner-nya: pilih mode, rotasi, tim gratis, senjata, dan build.",
    "Hsin is an Electro main DPS with two forms and two modes: Unison with Suoming or Jinhsi, and Electro Flare with Electro Rover. This page is for players who own her and players waiting for her banner: which mode to pick, rotations, a free team, weapons and build."
  ),
  baris: [
    b("Apakah Hsin bisa ditarik sekarang?", "Can you pull Hsin right now?", "Tidak. Dia baru sekali punya banner, dan tanggal kembalinya belum diumumkan.", "No. She has had only one banner so far, and no return date has been announced.", {
      butir: [
        ["Versi 3.7: 30 September sampai 22 Oktober 2026, dengan nama banner As Full as Tonight, Forever.", "Version 3.7: 30 September to 22 October 2026, on the banner As Full as Tonight, Forever."],
        ["Paruh kedua versi 4.0 diisi Lucielle, Qingxiao, dan Denia, jadi dia juga tidak ada di sana.", "The second half of version 4.0 has Lucielle, Qingxiao and Denia, so she is not there either."],
        ["Beberapa pemain menebak versi 4.1. Itu cuma tebakan, belum ada pengumuman dari Kuro Games.", "Several players guess version 4.1. That is only a guess, with nothing announced by Kuro Games."],
      ],
    }),
    b("Layak ditunggu?", "Is she worth waiting for?", "Ya, kalau Astrite-mu cukup untuk dia dan senjatanya. Dengan senjata standar, DMG-nya turun jauh.", "Yes, if you have enough Astrite for both her and her weapon. With a standard weapon her damage drops a lot.", {
      butir: [
        ["Timnya tidak harus mahal. Electro Rover dan Buling sudah bisa dipakai, tanpa karakter terbatas lain.", "Her team does not have to be expensive. Electro Rover and Buling already work, with no other limited character."],
        ["Tim terkuatnya butuh Suoming, yang banner-nya juga sudah lewat dan belum dijadwalkan lagi.", "Her strongest team needs Suoming, whose banner is also over and has no new date."],
        ["Tunda dulu kalau jatah tarikmu cuma cukup untuk karakternya, kecuali kamu sudah punya Lethean Elegy. Senjata itu cuma sekitar 8% di bawah Blooming Jadehaven.", "Hold off if you can only afford the character, unless you already own Lethean Elegy. That weapon is only about 8% behind Blooming Jadehaven."],
      ],
    }),
    b("Sudah punya dia: tarik apa berikutnya?", "You own her: what should you pull next?", "Senjatanya dulu, baru temannya. Urutan ini sama dengan kartu build pemain untuk versi 3.7.", "Her weapon first, then her partner. A player's build card for version 3.7 gives the same order.", {
      pajang: ["Blooming Jadehaven", "Suoming", "Lily", "Shorekeeper"],
      langkah: [
        ["Blooming Jadehaven, senjata khasnya.", "Blooming Jadehaven, her signature weapon."],
        ["Suoming, untuk mode Unison.", "Suoming, for Unison mode."],
        ["Lily atau Shorekeeper. Kalau sudah punya Shorekeeper, Lily tidak mendesak.", "Lily or Shorekeeper. If you already have Shorekeeper, Lily can wait."],
        ["Resonance Chain ketiga, kalau masih ada sisa.", "Her third Resonance Chain node, if you have pulls left."],
      ],
    }),
    b("Mode Unison atau Electro Flare?", "Unison or Electro Flare mode?", "Yang menentukan adalah temannya. Punya Suoming berarti Unison. Tanpa Suoming, mulai dari Electro Flare.", "Her teammates decide this. With Suoming, use Unison. Without Suoming, start with Electro Flare.", {
      ikon: [["Suoming"], ["Rover", "Buling"], ["Jinhsi"], [], []],
      butir: [
        ["Unison: dia keluar masuk dua kali per putaran, dan temannya menyerang di antaranya. Batas DMG-nya lebih tinggi.", "Unison: she comes in twice per cycle, and her partner attacks in between. The damage ceiling is higher."],
        ["Electro Flare: teman mengisi energi dulu, lalu Hsin menyelesaikan semuanya dalam satu giliran panjang. Lebih mudah dipelajari.", "Electro Flare: teammates charge up first, then Hsin does everything in one long turn. It is easier to learn."],
        ["Dengan Jinhsi, Unison juga jalan, tapi pendapat pemain terbagi. Ada yang menilai tim Electro Flare lebih kuat.", "Unison also works with Jinhsi, but players are divided. Some rate the Electro Flare team higher."],
        ["Unison Response miliknya tidak jalan di Co-op. Pakai Electro Flare saat main bareng.", "Her Unison Response does not work in Co-op. Use Electro Flare when you play with others."],
        ["Cek lagi modenya tiap kali kamu mengganti tim. Mode yang salah mematikan sebagian besar bonusnya.", "Check the mode again whenever you change teams. The wrong mode switches off most of her bonuses."],
      ],
    }),
    b("Cara kerjanya dalam satu putaran", "How one full cycle works", "Isi bar di wujud pertama, pindah ke wujud kedua, kosongkan barnya, lalu tutup dengan Resonance Liberation besar.", "Fill the gauge in her first form, change to the second form, empty that gauge, then finish with the big Resonance Liberation.", {
      langkah: [
        ["Answering Form, wujud awalnya: kumpulkan 100 Answering Heart. Intro Skill langsung memberi 60.", "Answering Form, her starting form: collect 100 Answering Heart. Her Intro Skill gives 60 at once."],
        ["Tahan Basic Attack untuk Heavy Attack yang diperkuat. Ini membuka Resonance Liberation pertama.", "Hold Basic Attack for the empowered Heavy Attack. This unlocks her first Resonance Liberation."],
        ["Resonance Liberation pertama, Formshift, mengubahnya ke Illumining Form.", "The first Resonance Liberation, Formshift, changes her to Illumining Form."],
        ["Kumpulkan 300 Illumining Heart, lalu tekan Resonance Skill. Selama 13 detik, Basic Attack-nya berubah jadi lebih kuat.", "Collect 300 Illumining Heart, then press Resonance Skill. For 13 seconds her Basic Attack turns into a stronger one."],
        ["Basic Attack 4 kali sampai bar kosong, lalu tahan Basic Attack sekali lagi.", "Use 4 Basic Attacks to empty the gauge, then hold Basic Attack once more."],
        ["Resonance Liberation kedua, Pillars Across Heaven. Ini serangan terbesarnya, dan dia kembali ke Answering Form.", "The second Resonance Liberation, Pillars Across Heaven. It is her biggest hit, and it returns her to Answering Form."],
      ],
      foto: [
        v("hsin-realm", "Heavy Attack yang diperkuat di Answering Form", "The empowered Heavy Attack in Answering Form"),
        v("hsin-mechanism", "Pillars Aligned: Resonance Skill saat Illumining Heart penuh", "Pillars Aligned: Resonance Skill when Illumining Heart is full"),
        v("hsin-dominion", "Basic Attack yang lebih kuat sesudahnya", "The stronger Basic Attack that follows"),
        v("hsin-pillars", "Pillars Across Heaven, Resonance Liberation kedua", "Pillars Across Heaven, the second Resonance Liberation"),
      ],
    }),
    b("Serangan mana yang paling besar?", "Which of her attacks hit hardest?", "Tiga serangan ini menentukan DMG-nya. Jumlahnya dari angka skill level 10.", "These three attacks decide her damage. The totals come from the level 10 skill numbers.", {
      butir: [
        ["Pillars Across Heaven: sekitar 2.010% ATK. Butuh 125 Resonance Energy.", "Pillars Across Heaven: about 2,010% ATK. It needs 125 Resonance Energy."],
        ["Heavy Attack Answering Form: sekitar 1.240% ATK untuk versi kuatnya, dan 570% untuk versi biasanya.", "Answering Form Heavy Attack: about 1,240% ATK for the strong version and 570% for the normal one."],
        ["Heavy Attack Illumining Form: sekitar 1.080% ATK untuk versi kuatnya, dan 410% untuk versi biasanya.", "Illumining Form Heavy Attack: about 1,080% ATK for the strong version and 410% for the normal one."],
        ["Tiap versi kuat cuma keluar sekali tiap 24 detik. Jangan membuangnya saat bos sedang kebal atau akan mati.", "Each strong version only comes out once every 24 seconds. Do not waste it while a boss is immune or about to die."],
      ],
    }),
    b("Apa itu Unison?", "What is Unison?", "Unison mengizinkan kamu berganti karakter dengan Outro dan Intro Skill tanpa menunggu Concerto Energy penuh.", "Unison lets you swap with an Outro and Intro Skill without waiting for full Concerto Energy.", {
      pajang: ["Hsin", "Suoming", "Jinhsi"],
      butir: [
        ["Hsin mendapatnya dari Formshift, asal sebelumnya dia masuk dengan Intro Skill. Waktunya cuma 5 detik, jadi langsung ganti karakter.", "Hsin gets it from Formshift, as long as she entered with her Intro Skill first. It lasts only 5 seconds, so swap at once."],
        ["Saat temannya yang punya Unison lalu kamu kembali ke Hsin, Intro Skill-nya jadi lebih kuat. Ini yang disebut Unison Response. Satu Intro Skill berikutnya tetap versi kuat, walau temannya tidak punya Unison.", "When her partner has Unison and you swap back to Hsin, her Intro Skill gets stronger. This is called Unison Response. One more Intro Skill after that is still the strong version, even if her partner has no Unison."],
        ["Kalau dia masuk di Illumining Form, barnya langsung penuh 300. Kamu bisa langsung memakai 4 Basic Attack yang diperkuat.", "If she comes in while in Illumining Form, the gauge fills to 300 right away. You can go straight to the 4 empowered Basic Attacks."],
        ["Intro Skill yang diperkuat itu juga menaikkan ATK-nya 50% selama 8 detik. Bonusnya hilang kalau dia keluar.", "That stronger Intro Skill also raises her ATK by 50% for 8 seconds. She loses it when she leaves."],
        ["Cuma Hsin, Suoming, dan Jinhsi yang membawa Unison sendiri. Lily memperkuat efeknya, tapi tidak bisa memicunya.", "Only Hsin, Suoming and Jinhsi bring Unison themselves. Lily makes it stronger but cannot trigger it."],
      ],
    }),
    b("Rotasi Unison dengan Suoming", "The Unison rotation with Suoming", "Putaran ini dari panduan WW Echoes. Hsin dan Suoming masing-masing masuk dua kali.", "This cycle is from WW Echoes' guide. Hsin and Suoming each come in twice.", {
      pajang: ["Shorekeeper", "Suoming", "Hsin"],
      langkah: [
        ["Shorekeeper: isi Concerto Energy sampai penuh, lalu ganti.", "Shorekeeper: fill Concerto Energy, then swap."],
        ["Suoming: Intro Skill, Resonance Liberation, lalu langsung ganti.", "Suoming: Intro Skill, Resonance Liberation, then swap at once."],
        ["Hsin: Intro Skill, 2 Basic Attack, tahan Basic Attack, Formshift, lalu langsung ganti.", "Hsin: Intro Skill, 2 Basic Attacks, hold Basic Attack, Formshift, then swap at once."],
        ["Suoming: Intro Skill, serang sampai barnya penuh, Resonance Skill yang diperkuat, lalu serangan penutupnya. Ganti ke Hsin dalam 8 detik supaya bonusnya ikut.", "Suoming: Intro Skill, attack until the gauge is full, empowered Resonance Skill, then the finisher. Swap to Hsin within 8 seconds so the bonus carries over."],
        ["Hsin: Intro Skill, 4 Basic Attack, tahan Basic Attack, Pillars Across Heaven.", "Hsin: Intro Skill, 4 Basic Attacks, hold Basic Attack, Pillars Across Heaven."],
      ],
    }),
    b("Kalau belum punya Suoming: rotasi Jinhsi", "No Suoming yet: the Jinhsi rotation", "Urutannya lebih pendek, karena Hsin yang membuka. Jinhsi membawa Unison, tapi tidak menaikkan DMG Hsin.", "The order is shorter, because Hsin opens. Jinhsi brings Unison but does not raise Hsin's damage.", {
      pajang: ["Shorekeeper", "Hsin", "Jinhsi"],
      langkah: [
        ["Shorekeeper: isi Concerto Energy sampai penuh, lalu ganti. Verina atau Buling juga bisa.", "Shorekeeper: fill Concerto Energy, then swap. Verina or Buling also works."],
        ["Hsin: Intro Skill, 2 Basic Attack, tahan Basic Attack, Formshift, lalu langsung ganti.", "Hsin: Intro Skill, 2 Basic Attacks, hold Basic Attack, Formshift, then swap at once."],
        ["Jinhsi: lanjutkan sampai Illuminous Epiphany keluar. Skill itu yang memberinya Unison, sekali tiap 25 detik.", "Jinhsi: play until Illuminous Epiphany comes out. That skill gives her Unison, once every 25 seconds."],
        ["Hsin: Intro Skill, 4 Basic Attack, tahan Basic Attack, Pillars Across Heaven.", "Hsin: Intro Skill, 4 Basic Attacks, hold Basic Attack, Pillars Across Heaven."],
      ],
    }),
    b("Rotasi Electro Flare", "The Electro Flare rotation", "Hsin masuk terakhir dan tidak keluar sampai selesai. Isi Concerto Energy kedua temannya dulu.", "Hsin comes in last and stays until she is done. Fill both teammates' Concerto Energy first.", {
      pajang: ["Buling", "Rover", "Hsin"],
      langkah: [
        ["Buling, Suisui, atau Chisa: isi Concerto Energy, lalu ganti ke Electro Rover.", "Buling, Suisui or Chisa: fill Concerto Energy, then swap to Electro Rover."],
        ["Electro Rover: harus masuk dengan Intro Skill, supaya Electro DMG dia dan Hsin naik 20% selama 30 detik. Isi Concerto Energy, lalu ganti.", "Electro Rover: must enter with the Intro Skill, so both they and Hsin gain 20% Electro DMG for 30 seconds. Fill Concerto Energy, then swap."],
        ["Hsin: Intro Skill, Basic Attack sampai Answering Heart penuh, tahan Basic Attack, Formshift.", "Hsin: Intro Skill, Basic Attack until Answering Heart is full, hold Basic Attack, Formshift."],
        ["Basic Attack sekali, lalu Resonance Skill. Pasangan ini memberi tambahan 150 Illumining Heart, sekali tiap Formshift.", "One Basic Attack, then Resonance Skill. This pair gives an extra 150 Illumining Heart, once per Formshift."],
        ["Resonance Skill lagi, 4 Basic Attack, tahan Basic Attack, Pillars Across Heaven.", "Resonance Skill again, 4 Basic Attacks, hold Basic Attack, Pillars Across Heaven."],
      ],
    }),
    b("Apa yang dilakukan Electro Flare untuknya?", "What does Electro Flare do for her?", "Makin sering tim memasang Electro Flare, makin besar ledakan Resonance Skill-nya.", "The more Electro Flare your team applies, the bigger the burst on her Resonance Skill.", {
      butir: [
        ["Normalnya Electro Flare berkurang separuh tiap kali menyerang. Di dekat Hsin, tumpukannya tidak berkurang.", "Electro Flare normally loses half its stacks each time it deals damage. Near Hsin, it loses none."],
        ["Kalau tumpukannya sudah penuh, kelebihannya jadi Electro Rage. Hsin menyerapnya sebagai Heart of Thunder, sampai 100.", "Once the stacks are full, the extra becomes Electro Rage. Hsin absorbs it as Heart of Thunder, up to 100."],
        ["Resonance Skill-nya memakai Heart of Thunder untuk memicu Electro Flare yang jauh lebih besar. Jangan ganti karakter sebelum pukulan terakhirnya.", "Her Resonance Skill spends Heart of Thunder to trigger a far bigger Electro Flare. Do not swap before its last hit."],
        ["Electro DMG Hsin naik 25% untuk tiap Resonator yang memasang Electro Flare, paling banyak dua kali.", "Hsin gains 25% Electro DMG for each Resonator who applies Electro Flare, up to twice."],
      ],
    }),
    b("Kenapa DMG-nya terasa kecil?", "Why does her DMG feel low?", "Biasanya karena giliran atau modenya, bukan karena substat. Cek lima hal ini.", "It is usually the turn order or the mode, not your substats. Check these five things.", {
      butir: [
        ["Modenya tidak cocok dengan timnya, misalnya Unison tanpa Suoming atau Jinhsi.", "The mode does not match the team, for example Unison without Suoming or Jinhsi."],
        ["Kamu mengisi barnya sambil berganti karakter. Bar Hsin cuma terisi saat dia di lapangan.", "You try to fill her gauge while swapping. Hsin's gauge only fills while she is on the field."],
        ["Di mode Unison, kamu terlambat berganti sesudah Formshift. Waktunya cuma 5 detik.", "In Unison mode, you swap too late after Formshift. You only have 5 seconds."],
        ["Resonance Energy belum 125 saat Pillars Across Heaven terbuka. Tambah Energy Regen.", "Resonance Energy is not at 125 when Pillars Across Heaven unlocks. Add Energy Regen."],
        ["Senjatanya belum cocok. Ini selisih terbesar sesudah rotasinya benar.", "The weapon does not fit. Once the rotation is right, this is the biggest gap."],
      ],
    }),
    b("Tim terbaik", "Best teams", "Suoming dengan Shorekeeper atau Lily adalah tim terkuatnya di panduan pemain. Semua tim lain di sini dipakai kalau Suoming belum ada.", "Suoming with Shorekeeper or Lily is her strongest team in player guides. Every other team here is for when you lack Suoming.", {
      ikon: [["Hsin", "Suoming", "Shorekeeper"], ["Hsin", "Suoming", "Lily"], ["Hsin", "Rover", "Suisui"], ["Hsin", "Rover", "Chisa"], ["Hsin", "Jinhsi", "Shorekeeper"]],
      butir: [
        ["Hsin, Suoming, Shorekeeper: Unison terbaik sejak versi 3.7.", "Hsin, Suoming, Shorekeeper: the best Unison team since version 3.7."],
        ["Hsin, Suoming, Lily: pilihan WW Echoes di versi 3.8. Menurut seorang pemain, hasilnya hampir sama dengan Shorekeeper.", "Hsin, Suoming, Lily: WW Echoes' pick in version 3.8. One player says the result is very close to Shorekeeper's."],
        ["Hsin, Electro Rover, Suisui: Electro Flare terbaik untuk saat ini.", "Hsin, Electro Rover, Suisui: the best Electro Flare team for now."],
        ["Hsin, Electro Rover, Chisa: kalau Suisui dipakai tim lain.", "Hsin, Electro Rover, Chisa: if another team needs Suisui."],
        ["Hsin, Jinhsi, Shorekeeper: Unison tanpa Suoming, dengan DMG yang lebih rendah.", "Hsin, Jinhsi, Shorekeeper: Unison without Suoming, with lower damage."],
      ],
    }),
    b("Tim gratis: Electro Rover dan Buling", "The free team: Electro Rover and Buling", "Cukup untuk konten biasa. Seorang pemain menaksir DMG-nya sekitar 30% di bawah tim Suoming.", "Enough for normal content. One player puts its damage about 30% below the Suoming team.", {
      ikon: [["Rover"], ["Flash of Electric Reflection"], ["Buling"], ["Verina"]],
      butir: [
        ["Electro Rover: gratis, karena dia karakter utamamu. Senjatanya Emerald of Genesis, atau Feather Edge yang 4★.", "Electro Rover: free, because they are your main character. Use Emerald of Genesis, or the 4★ Feather Edge."],
        ["Flash of Electric Reflection ×5: set Echo Electro Rover di panduan WW Echoes, dengan Echo utama yang sama seperti Hsin.", "Flash of Electric Reflection ×5: Electro Rover's Echo set in WW Echoes' guide, with the same main Echo as Hsin."],
        ["Buling: 4★, memasang Electro Flare terus-menerus selama 24 detik sambil menyembuhkan tim.", "Buling: 4★, keeps applying Electro Flare for 24 seconds while healing the team."],
        ["Verina: pengganti Buling kalau kamu belum punya dia.", "Verina: takes Buling's place if you do not have that one."],
      ],
    }),
    b("Siapa memberi apa", "What each partner brings", "Serangan besarnya dihitung sebagai Resonance Skill DMG. Cari teman yang menaikkan itu, Electro DMG, atau semua DMG.", "Her big hits count as Resonance Skill DMG. Look for partners who raise that, Electro DMG, or all DMG.", {
      ikon: [["Hsin"], ["Suoming"], ["Rover"], ["Shorekeeper"], ["Lily"], ["Buling"], ["Suisui"], ["Chisa"], ["Lynae"]],
      butir: [
        ["Hsin sendiri: Outro Skill-nya memberi semua DMG 20% selama 30 detik ke teman yang sudah mendapat Unison. Di mode Electro Flare, Electro DMG teman naik 20% selama 20 detik.", "Hsin herself: her Outro Skill gives teammates who have gained Unison 20% to all DMG for 30 seconds. In Electro Flare mode, teammates gain 20% Electro DMG for 20 seconds."],
        ["Suoming: Electro DMG 20%, Resonance Skill DMG 25%, dan Electro DMG Bonus sampai 70% dari Inherent Skill-nya. Semuanya cuma 8 detik dan hilang kalau Hsin keluar.", "Suoming: 20% Electro DMG, 25% Resonance Skill DMG, and up to 70% Electro DMG Bonus from an Inherent Skill. All of it lasts only 8 seconds and ends if Hsin leaves."],
        ["Electro Rover: semua DMG 25% selama 14 detik, mulai saat Hsin memasang Electro Flare. Hilang kalau Hsin keluar.", "Electro Rover: 25% to all DMG for 14 seconds, starting when Hsin applies Electro Flare. It ends if Hsin leaves."],
        ["Shorekeeper: semua DMG 15%, heal, dan penyelamat saat kamu terpental. Medannya menambah Crit. Rate sampai 12,5% dan Crit. DMG sampai 25%.", "Shorekeeper: 15% to all DMG, healing, and a save when you get knocked up. The healing field adds up to 12.5% Crit. Rate and 25% Crit. DMG."],
        ["Lily: semua DMG 25% selama 30 detik, ditambah ATK di mode Unison kalau Energy Regen-nya di atas 190%.", "Lily: 25% to all DMG for 30 seconds, plus ATK in Unison mode if Lily's Energy Regen is above 190%."],
        ["Buling: semua DMG 15% selama 30 detik. Resonance Skill DMG naik 10%, lalu 25% sesudah dua Intro Skill.", "Buling: 15% to all DMG for 30 seconds. Resonance Skill DMG rises by 10%, then 25% after two Intro Skills."],
        ["Suisui: semua DMG 25% selama 30 detik, dan batas Electro Flare serta Electro Rage naik 3.", "Suisui: 25% to all DMG for 30 seconds, and 3 more stacks of Electro Flare and Electro Rage."],
        ["Chisa: batas yang sama naik 3, dan 18% DEF musuh diabaikan.", "Chisa: the same 3 extra stacks, and 18% of enemy DEF ignored."],
        ["Lynae: semua DMG 15%. Bonus Resonance Liberation DMG-nya terbuang di Hsin.", "Lynae: 15% to all DMG. The Resonance Liberation DMG bonus is wasted on Hsin."],
      ],
    }),
    b("Senjata terbaik dan pilihan gratis", "Best weapons and free options", "Ini karakter yang sangat terbantu senjata khasnya. Angkanya dari hitungan Kanen, versi 3.7, dengan Cosmic Ripples sebagai patokan.", "This is a character who gains a lot from her signature weapon. The figures are Kanen's, version 3.7, measured against Cosmic Ripples.", {
      ikon: "awal", foto: [senjata("Blooming Jadehaven", "Blooming Jadehaven, senjata khas Hsin. Gambar dari banner resminya.", "Blooming Jadehaven, Hsin's signature weapon. Artwork from its official banner.")],
      butir: [
        ["Blooming Jadehaven (5★): 34% di atas patokan. Crit. Rate 24,3%, Resonance Skill DMG 36%, dan 10% Electro RES musuh diabaikan. Kartu build lain bahkan menghitung 47%.", "Blooming Jadehaven (5★): 34% ahead. 24.3% Crit. Rate, 36% Resonance Skill DMG, and 10% of enemy Electro RES ignored. Another build card even puts it at 47%."],
        ["Lethean Elegy (5★): 23% di atas patokan. Pakai Echo Skill di awal giliran supaya bonusnya aktif selama 12 detik.", "Lethean Elegy (5★): 23% ahead. Use Echo Skill at the start of her turn so its bonus runs for 12 seconds."],
        ["Stringmaster (5★): 11% di atas patokan, dan Crit. Rate-nya membantu.", "Stringmaster (5★): 11% ahead, and its Crit. Rate helps."],
        ["Cosmic Ripples (5★ standar): patokannya. Bonus Basic Attack DMG-nya hampir tidak terpakai.", "Cosmic Ripples (standard 5★): the baseline. Its Basic Attack DMG bonus is barely used."],
        ["Waltz in Masquerade (4★): cuma 3% di bawah patokan dengan duplikat penuh, dan bisa dibuat sendiri. Bonusnya butuh Electro Flare di musuh, jadi jangan dipakai di mode Unison.", "Waltz in Masquerade (4★): only 3% behind at full duplicates, and you can craft it. Its bonus needs Electro Flare on the enemy, so do not use it in Unison mode."],
        ["Augment (4★): pilihan 4★ WW Echoes, cocok untuk kedua mode. Crit. Rate, ditambah ATK 15% sampai 48% selama 15 detik sesudah Resonance Liberation. Dari Pioneer Podcast.", "Augment (4★): WW Echoes' 4★ pick, and it suits both modes. Crit. Rate, plus 15% to 48% ATK for 15 seconds after Resonance Liberation. It comes from the Pioneer Podcast."],
      ],
    }),
    b("Echo terbaik", "Best Echoes", "Heart of Sworn Vigil ×5 untuk kedua modenya. Susunannya 4-3-3-1-1.", "Heart of Sworn Vigil ×5 for both modes. The layout is 4-3-3-1-1.", {
      pajang: ["Heart of Sworn Vigil", "Reminiscence: Suhsin the Inevitable"], ikon: "teks",
      butir: [
        ["Memasang Electro Flare atau memakai Unison memberi Crit. Rate 15% dan Electro DMG 22,5% selama 30 detik.", "Applying Electro Flare or using Unison gives 15% Crit. Rate and 22.5% Electro DMG for 30 seconds."],
        ["Echo utama: Reminiscence: Suhsin the Inevitable, dari bos mingguan di Simulacrum Nexus. Electro DMG naik 10%, lalu 10% lagi dengan cara yang sama.", "Main Echo: Reminiscence: Suhsin the Inevitable, from the weekly boss in Simulacrum Nexus. It gives 10% Electro DMG, then 10% more from the same triggers."],
        ["Sementara: Void Thunder ×5 dengan Nightmare: Tempest Mephis.", "Temporary: Void Thunder ×5 with Nightmare: Tempest Mephis."],
      ],
    }),
    b("Main stat, substat, dan target", "Main stats, substats and targets", "Patokan: Crit. Rate 70% sampai 75% di halaman stat, Crit. DMG 260%, ATK 2.000 sampai 2.300, dan Energy Regen 110% sampai 120%.", "Aim for 70% to 75% Crit. Rate on the stat page, 260% Crit. DMG, 2,000 to 2,300 ATK and 110% to 120% Energy Regen.", {
      butir: [
        ["Kenapa cuma 75%? Set Echo-nya menambah 15% saat bertarung, jadi lebih dari 85% terbuang. Shorekeeper bisa menambah 12,5% lagi, jadi bersamanya batasnya sekitar 72,5%.", "Why only 75%? Her Echo set adds 15% in combat, so anything above 85% is wasted. Shorekeeper can add another 12.5%, which lowers that limit to about 72.5%."],
        ["COST 4: Crit. DMG kalau memakai Blooming Jadehaven, karena senjatanya sudah memberi Crit. Rate. Crit. Rate kalau masih kurang.", "COST 4: Crit. DMG with Blooming Jadehaven, because the weapon already gives Crit. Rate. Use Crit. Rate if you are short."],
        ["COST 3: Electro DMG di keduanya, atau satu Electro DMG dan satu ATK%. Panduan pemain menerima dua-duanya, jadi pakai yang substat-nya lebih bagus.", "COST 3: Electro DMG on both, or one Electro DMG and one ATK%. Player guides accept either, so use whichever has better substats."],
        ["COST 1: ATK% di keduanya.", "COST 1: ATK% on both."],
        ["Substat: Crit. Rate dan Crit. DMG, lalu ATK% dan Resonance Skill DMG Bonus. Energy Regen secukupnya sampai target tercapai.", "Substats: Crit. Rate and Crit. DMG, then ATK% and Resonance Skill DMG Bonus. Take Energy Regen only until you reach the target."],
      ],
    }),
    b("Substat yang tidak perlu dikejar", "Substats you can ignore", "Tombolnya Heavy Attack dan Resonance Liberation, tapi DMG-nya dihitung sebagai Resonance Skill DMG.", "The buttons are Heavy Attack and Resonance Liberation, but the damage counts as Resonance Skill DMG.", {
      butir: [
        ["Resonance Liberation DMG Bonus: tidak menaikkan Pillars Across Heaven.", "Resonance Liberation DMG Bonus: does nothing for Pillars Across Heaven."],
        ["Heavy Attack DMG Bonus: tidak menaikkan kedua Heavy Attack yang diperkuat.", "Heavy Attack DMG Bonus: does nothing for her two empowered Heavy Attacks."],
        ["Basic Attack DMG Bonus: kecil. Semua Normal Attack cuma sekitar 8% dari DMG-nya menurut Kanen.", "Basic Attack DMG Bonus: small. Kanen puts all her Normal Attacks at only about 8% of her damage."],
      ],
    }),
    b("Urutan menaikkan skill", "Skill level order", "Naikkan Forte Circuit dan Resonance Liberation sampai 10 lebih dulu. Persentasenya sumbangan DMG menurut hitungan Kanen, versi 3.7.", "Take Forte Circuit and Resonance Liberation to 10 first. The percentages are DMG shares from Kanen's figures, version 3.7.", {
      langkah: [
        ["Buka kedua Inherent Skill.", "Unlock both Inherent Skills."],
        ["Forte Circuit: 45%.", "Forte Circuit: 45%."],
        ["Resonance Liberation: 34%.", "Resonance Liberation: 34%."],
        ["Normal Attack dan Intro Skill: masing-masing 8%. Di mode Unison, dahulukan Intro Skill. Di mode Electro Flare, dahulukan Normal Attack.", "Normal Attack and Intro Skill: 8% each. In Unison mode, do Intro Skill first. In Electro Flare mode, do Normal Attack first."],
        ["Resonance Skill: paling akhir, cuma 2%. Serangan besarnya ikut level Forte Circuit.", "Resonance Skill: last, at only 2%. Its big version follows the Forte Circuit level."],
      ],
    }),
    b("Resonance Chain mana yang layak", "Which Resonance Chain is worth it", "Dia lengkap tanpa Resonance Chain. Ambil Blooming Jadehaven dulu. Angkanya kenaikan total dari hitungan Kanen, versi 3.7.", "She is complete without any. Get Blooming Jadehaven first. The figures are Kanen's total gains, version 3.7.", {
      butir: [
        ["Pertama: 3%. Serangannya lebih susah terganggu.", "First: 3%. Her attacks are harder to interrupt."],
        ["Kedua: 21%. Kedua Heavy Attack besar naik 60%, dan barnya sudah penuh saat pertarungan dimulai.", "Second: 21%. Both big Heavy Attacks gain 60%, and her gauge is already full when a fight starts."],
        ["Ketiga: 44%. Pillars Across Heaven naik 70%. Tempat berhenti yang disarankan Haruyuki Noheka.", "Third: 44%. Pillars Across Heaven gains 70%. Haruyuki Noheka suggests stopping here."],
        ["Keempat: 51%. Seluruh tim mendapat DMG 20% selama 30 detik. Yang kelima tidak menambah DMG.", "Fourth: 51%. The whole team gains 20% DMG for 30 seconds. The fifth adds no damage."],
        ["Keenam: 128%, atau sekitar 2,3 kali DMG awal. Alex & Noela Gaming menghitungnya sekitar 3,7 kali.", "Sixth: 128%, or about 2.3 times the starting damage. Alex & Noela Gaming put it at about 3.7 times."],
      ],
    }),
    b("Cocok untuk konten apa?", "Which content suits her?", "Paling kuat di pertarungan yang memberinya satu putaran penuh. Hindari musuh Electro, kecuali yang satu ini.", "She is strongest in fights that give her time for a full cycle. Avoid Electro enemies, with one exception.", {
      butir: [
        ["Suhsin the Inevitable di Endstate Matrix tahan Electro, tapi ketahanannya hilang sesudah Unison memberinya 2 tumpuk Paradox. Simpan tim Unison Hsin untuk bos itu.", "Suhsin the Inevitable in Endstate Matrix resists Electro, but it loses that resistance once Unison has given it 2 stacks of Paradox. Save Hsin's Unison team for that boss."],
        ["Di Power Circuit, beberapa pemain memilih General untuknya: DMG 20%, ditambah 20% untuk Resonance Skill DMG.", "In Power Circuit, several players pick General for her: 20% DMG, plus 20% for Resonance Skill DMG."],
        ["Bos yang banyak bergerak merugikannya, karena barnya cuma terisi kalau serangannya kena.", "Bosses that move a lot hurt her, because her gauge only fills when her attacks land."],
      ],
    }),
    b("Dipakai untuk menjelajah", "Using her for exploration", "Wujud rubahnya berguna di luar pertarungan, apa pun build-nya.", "Her fox form is useful outside combat, whatever your build.", {
      butir: [
        ["Di Answering Form, tekan Resonance Skill di tanah, lalu langsung bergerak untuk menjadi Moon Fox.", "In Answering Form, press Resonance Skill on the ground, then move right away to turn into the Moon Fox."],
        ["Sebagai Moon Fox, dia bisa melewati musuh tanpa memulai pertarungan, dan HP-nya pulih 6% tiap 3 detik.", "As the Moon Fox she can pass enemies without starting a fight, and she recovers 6% HP every 3 seconds."],
        ["Di Illumining Form, dia bisa berjalan di atas air. Di air yang dalam, STA-nya terus berkurang.", "In Illumining Form she can walk on water. Deep water keeps draining STA."],
      ],
      foto: [v("hsin-fox", "Moon Fox, sesudah Resonance Skill di Answering Form", "The Moon Fox, after Resonance Skill in Answering Form"), v("hsin-coord", "Serangan bantuan Hsin sesudah Formshift, saat temannya di lapangan", "Hsin's Coordinated Attack after Formshift, while a teammate is on the field")],
    }),
    b("Bahan level dan skill", "Ascension and skill materials", "Untuk level 1 sampai 90 dan semua skill sampai 10. Kamu bisa mencicilnya sebelum banner-nya kembali.", "For level 1 to 90 and every skill to 10. You can collect these before her banner returns.", {
      ikon: "teks",
      butir: [
        ["Level: Solidarity's Loneflame ×46 dan Bloom of Hearkening ×60.", "Levels: Solidarity's Loneflame ×46 and Bloom of Hearkening ×60."],
        ["Skill: Remnant of the Wheel ×26, dari bos mingguan.", "Skills: Remnant of the Wheel ×26, from a weekly boss."],
        ["Autopuppet Kernel untuk level dan skill: LF ×29, MF ×40, HF ×52, FF ×61.", "Autopuppet Kernel for levels and skills: LF ×29, MF ×40, HF ×52, FF ×61."],
        ["String untuk skill: Spliced ×25, Broken ×28, Solidified ×55, Melodic ×67.", "String for skills: Spliced ×25, Broken ×28, Solidified ×55, Melodic ×67."],
        ["Shell Credit sekitar 3,05 juta untuk semuanya.", "About 3.05 million Shell Credits for everything."],
      ],
    }),
    b("Tempat mencari bahannya", "Where to farm the materials", "Semuanya ada di Mengzhou. Suoming memakai bahan bos mingguan yang sama.", "All of it is in Mengzhou. Suoming uses the same weekly boss material.", {
      ikon: "teks",
      butir: [
        ["Solidarity's Loneflame: bos Myriad Snare: Rustfire Chassis di Western Fang Peaks.", "Solidarity's Loneflame: the boss Myriad Snare: Rustfire Chassis at Western Fang Peaks."],
        ["Bloom of Hearkening: petik di Simulacrum Nexus, sekitar 50 dalam satu rute, atau beli 15 per minggu di Huaxu Apothecary, Xuanfang Hold.", "Bloom of Hearkening: pick it in Simulacrum Nexus, about 50 in one route, or buy 15 per week at Huaxu Apothecary in Xuanfang Hold."],
        ["Remnant of the Wheel: bos mingguan Ordinance of the Inevitable di Simulacrum Nexus. Echo utamanya juga dari sini.", "Remnant of the Wheel: the weekly boss Ordinance of the Inevitable in Simulacrum Nexus. Her main Echo drops here too."],
        ["Spliced String dan tingkat di atasnya: Forgery Challenge Silent Chasm di Southern Yuan Hills.", "Spliced String and the tiers above it: the Forgery Challenge Silent Chasm in Southern Yuan Hills."],
        ["Autopuppet Kernel: musuh Autopuppet, atau beli 60 LF per minggu di Ministry of Development Crafting Bay, Xuanfang Hold.", "Autopuppet Kernel: Autopuppet enemies, or buy 60 LF per week at the Ministry of Development Crafting Bay in Xuanfang Hold."],
      ],
    }),
  ],
};

export const hsin = halaman("hsin", "Hsin", isi, {
  judul: n("Hsin di Wuthering Waves", "Wuthering Waves Hsin Guide"),
  topik: n("Build, Rotasi & Tim", "Build, Rotation & Teams"),
  kartu: n("Unison atau Electro Flare, tim gratis, dan senjatanya.", "Unison or Electro Flare, a free team, and weapons."),
  ringkas: n("Build Hsin di Wuthering Waves: mode Unison atau Electro Flare, rotasi, tim Suoming, tim gratis, senjata, Echo, dan banner.", "Hsin build for Wuthering Waves: Unison or Electro Flare, rotations, Suoming team, free team, weapons, Echoes and banner."),
  utama: { posisi: 40, id: "Hsin, Electro 5★, rilis di versi 3.7", en: "Hsin, 5★ Electro, from Version 3.7" },
  fakta: [
    [n("Peran", "Role"), n("DPS utama Unison atau Electro Flare", "Unison or Electro Flare main DPS")],
    [n("Attribute dan senjata", "Attribute and weapon"), n("Electro, Rectifier", "Electro, Rectifier")],
    [n("Senjata", "Weapon"), n("Blooming Jadehaven, atau Lethean Elegy", "Blooming Jadehaven, or Lethean Elegy")],
    [n("Echo", "Echo"), n("Heart of Sworn Vigil ×5", "Heart of Sworn Vigil ×5")],
    [n("Target", "Targets"), n("Crit. 70/260, Energy Regen 110%", "70/260 Crit., 110% Energy Regen")],
    [n("Tim terbaik", "Best team"), n("Suoming dan Shorekeeper", "Suoming and Shorekeeper")],
    [n("Banner", "Banner"), n("Belum ada jadwal baru", "No new date yet")],
  ],
});
