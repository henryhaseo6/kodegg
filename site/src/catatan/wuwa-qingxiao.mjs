// Wuthering Waves: halaman topik Qingxiao (/panduan/qingxiao/). Skill dari situs resmi (5357) dan wiki komunitas (wutheringwaves.fandom.com, Qingxiao/Combat); rerun dari pratinjau versi 4.0.
// Build, rotasi, dan tim dari panduan pemain di Discord resmi, Agustus sampai Oktober 2026 (belum ada panduan Qingxiao versi 4.0); angka tim dari obrolan #gameplay-help ditandai pendapat pemain.
import { b, halaman, n, senjata, v } from "./wuwa-topik-alat.mjs";

const isi = {
  judul: n("Qingxiao di Wuthering Waves", "Qingxiao in Wuthering Waves"),
  ket: n(
    "Qingxiao adalah DPS utama Aero yang bertarung dari atas pedang terbangnya. Halaman ini menjelaskan cara bermainnya tombol demi tombol, tim yang wajib disiapkan, build tanpa senjata khasnya, dan apakah dia layak ditarik saat kembali 14 Januari 2027.",
    "Qingxiao is an Aero main DPS who fights from the top of her flying sword. This page covers how to play her button by button, the team you need to prepare, a build without her signature weapon, and whether she is worth pulling when she returns on 14 January 2027."
  ),
  baris: [
    b("Perlu tarik Qingxiao?", "Should you pull Qingxiao?", "Lihat timmu dulu, bukan DMG-nya. Qingxiao kuat, tapi hampir semua kekuatannya butuh teman Tune Strain. Banner-nya kembali 14 Januari 2027, rerun pertamanya sejak versi 3.6.", "Look at your team first, not at her DMG. Qingxiao is strong, but nearly all of that depends on Tune Strain partners. Her banner returns on 14 January 2027, her first rerun since version 3.6.", {
      butir: [
        ["Tarik kalau kamu punya Mornye, ditambah Denia atau Lynae, dan belum punya DPS utama Tune Strain.", "Pull if you own Mornye plus Denia or Lynae, and have no Tune Strain main DPS yet."],
        ["Tarik kalau kamu punya Denia, tapi tidak punya Aemeath atau Luuk Herssen untuk memakainya.", "Pull if you own Denia but have neither Aemeath nor Luuk Herssen to use her with."],
        ["Lewati kalau kamu tidak punya Mornye, Denia, atau Lynae. Menarik tiga karakter sekaligus terlalu berat tanpa top up.", "Skip if you own none of Mornye, Denia and Lynae. Pulling a whole team of three is too much for free players."],
        ["Lewati kalau Luuk Herssen atau Aemeath sudah memakai Mornye dan Lynae-mu. Mereka berebut teman yang sama.", "Skip if Luuk Herssen or Aemeath already uses your Mornye and Lynae. They compete for the same partners."],
      ],
    }),
    b("Qingxiao atau Lucielle?", "Qingxiao or Lucielle?", "Banner keduanya mulai bersamaan, tapi tugasnya berbeda. Per 31 Desember, angka skill Lucielle belum diumumkan.", "Their banners start together, but they do different jobs. As of 31 December, Lucielle's skill numbers are not out yet.", {
      pajang: ["Qingxiao", "Lucielle"],
      butir: [
        ["Butuh DPS utama dan sudah punya teman Tune Strain: Qingxiao.", "You need a main DPS and have the Tune Strain partners: Qingxiao."],
        ["Butuh healer sekaligus support untuk tim Tune Rupture atau Tune Concord: Lucielle. Itu peran resminya.", "You need a healer and support for a Tune Rupture or Tune Concord team: Lucielle. Those are her official roles."],
        ["Masih ragu? Tunggu detail skill Lucielle, baru putuskan. Banner Qingxiao berjalan di waktu yang sama.", "Not sure? Wait for Lucielle's skill details, then decide. Qingxiao's banner runs at the same time."],
      ],
    }),
    b("Cara kerjanya dalam satu putaran", "How one full cycle works", "Isi dua bar di tanah, terbang, isi bar ketiga, lalu keluarkan dua serangan besar berurutan.", "Fill two gauges on the ground, take off, fill a third, then land two big hits in a row.", {
      langkah: [
        ["Serang biasa sampai Qin Heart dan Sword Cadence penuh, masing-masing 100.", "Attack normally until Qin Heart and Sword Cadence are full, 100 each."],
        ["Tahan Basic Attack. Qingxiao terbang dan masuk ke Ephemeral Transcendence.", "Hold Basic Attack. Qingxiao takes off and enters Ephemeral Transcendence."],
        ["Serang dari udara sampai Heart Sword Intent penuh.", "Attack from the air until Heart Sword Intent is full."],
        ["Tahan Basic Attack lagi untuk Heaven's Reckoning, serangan pedang terbesarnya.", "Hold Basic Attack again for Heaven's Reckoning, her biggest sword strike."],
        ["Resonance Liberation, lalu ganti karakter.", "Use Resonance Liberation, then swap out."],
      ],
      foto: [
        v("qingxiao-heavy", "Heavy Attack - Stringblade: Qingxiao memetik kecapinya lalu mulai terbang", "Heavy Attack - Stringblade: Qingxiao plays her zither, then takes off"),
        v("qingxiao-transcendence", "Ephemeral Transcendence: serangan dari atas pedang terbang", "Ephemeral Transcendence: attacks from the top of her flying sword"),
      ],
    }),
    b("Mindlock: kenapa dia butuh tim khusus", "Mindlock: why she needs a certain team", "Mindlock adalah tanda di musuh yang memperkuat serangan Qingxiao, dan sebagian besar datang dari Tune Strain timmu.", "Mindlock is a mark on the enemy that makes Qingxiao hit harder, and most of it comes from your team's Tune Strain.", {
      butir: [
        ["Bertambah satu setiap timmu memberi Tune Strain - Interfered, dan satu lagi di bos kelas Overlord atau Calamity.", "It goes up by one whenever your team inflicts Tune Strain - Interfered, and by one more on Overlord or Calamity class bosses."],
        ["Heavy Attack saat Heaven's Clarity aktif langsung memberi 3 tumpuk.", "A Heavy Attack while Heaven's Clarity is active adds 3 stacks at once."],
        ["Batasnya 15, tapi 7 tumpuk pertama yang paling berpengaruh. Bonus per tumpuknya lebih besar.", "The cap is 15, but the first 7 stacks matter most. Each of them gives a larger bonus."],
        ["Kalau musuhnya mati, tumpukannya disimpan selama 30 detik untuk musuh berikutnya.", "When the enemy dies, she keeps the stacks for 30 seconds and passes them to the next one."],
      ],
    }),
    b("Tune Strain dalam empat langkah", "Tune Strain in four steps", "Tidak ada yang perlu diatur di Qingxiao. Cukup ingat kapan menekan Tune Break.", "There is nothing to set up on Qingxiao herself. You only need to know when to press Tune Break.", {
      langkah: [
        ["Serangannya memasang tanda Shifting di musuh.", "Her hits put a Shifting mark on the enemy."],
        ["Bar Off-Tune musuh terisi selama kamu menyerang.", "The enemy's Off-Tune gauge fills while you attack."],
        ["Saat bar itu penuh, tekan Tune Break.", "When that gauge is full, press Tune Break."],
        ["Shifting berubah menjadi Interfered selama 30 detik. DMG tim naik, dan Mindlock bertambah.", "Shifting turns into Interfered for 30 seconds. Your team deals more DMG, and Mindlock goes up."],
      ],
    }),
    b("Rotasi mudah untuk mulai", "The easy rotation to start with", "Dari kartu build WW Echoes, versi 3.6. Kalau urutannya terasa banyak, tahan saja Basic Attack di tiap bagian serangan biasa. Resonance Skill dan Resonance Liberation tetap ditekan sendiri.", "From the WW Echoes build card, version 3.6. If this looks like a lot, just hold Basic Attack for each normal attack part. You still press Resonance Skill and Resonance Liberation yourself.", {
      langkah: [
        ["Intro Skill, lalu Basic Attack 3 kali di udara.", "Intro Skill, then 3 Basic Attacks in the air."],
        ["Basic Attack 2 kali di tanah, lalu Resonance Skill.", "2 Basic Attacks on the ground, then Resonance Skill."],
        ["Tahan Basic Attack untuk terbang.", "Hold Basic Attack to take off."],
        ["Basic Attack sampai bar ketiga penuh.", "Basic Attack until the third gauge is full."],
        ["Tahan Basic Attack untuk Heaven's Reckoning.", "Hold Basic Attack for Heaven's Reckoning."],
        ["Resonance Liberation, Echo Skill, lalu ganti karakter.", "Resonance Liberation, Echo Skill, then swap out."],
      ],
      foto: [v("qingxiao-reckoning", "Heaven's Reckoning: pedang raksasa menancap di musuh", "Heaven's Reckoning: a giant sword lands on the enemy")],
    }),
    b("Kenapa Resonance Liberation dipakai terakhir", "Why Resonance Liberation goes last", "Resonance Liberation memberi Heaven's Clarity, dan yang memakainya adalah putaran berikutnya. Ini kesimpulan kami dari teks skill-nya.", "Resonance Liberation grants Heaven's Clarity, and it is the next cycle that uses it. This is our reading of the skill text.", {
      butir: [
        ["Dengan Clarity, dua bar pertama terisi dua kali lebih cepat.", "With Clarity, the first two gauges fill twice as fast."],
        ["Clarity juga menggandakan multiplier Heaven's Reckoning berikutnya.", "Clarity also doubles the multiplier of the next Heaven's Reckoning."],
        ["Awal pertarungan sudah memberi Clarity gratis, jadi putaran pertama langsung kuat.", "You start every fight with Clarity for free, so the first cycle is already strong."],
        ["Jangan ganti karakter antara terbang dan Heaven's Reckoning. Bonusnya hilang.", "Do not swap between taking off and Heaven's Reckoning, or that bonus is lost."],
      ],
      foto: [v("qingxiao-liberation", "Billows Beneath Heaven, Resonance Liberation Qingxiao", "Billows Beneath Heaven, Qingxiao's Resonance Liberation")],
    }),
    b("Rotasi cepat dengan tim lengkap", "The fast rotation with a full team", "Dari kumpulan rotasi rolang, versi 3.6. Bagian Qingxiao sama saja dengan Denia maupun Lynae.", "From rolang's rotation collection, version 3.6. Qingxiao's part is the same with Denia or Lynae.", {
      pajang: ["Mornye", "Denia", "Lynae", "Qingxiao"],
      langkah: [
        ["Mornye membuka areanya, lalu ganti ke Denia atau Lynae.", "Mornye sets up her field, then swap to Denia or Lynae."],
        ["Denia memasang Erosion Field dan memicu Outro Skill.", "Denia places her Erosion Field and triggers her Outro Skill."],
        ["Qingxiao masuk. Tahan Basic Attack sampai rangkaian udara dan tanahnya selesai.", "Qingxiao enters. Hold Basic Attack until her air and ground chain is done."],
        ["Tune Break, lalu Resonance Skill.", "Tune Break, then Resonance Skill."],
        ["Tahan Basic Attack, serang 4 kali, lalu tahan lagi.", "Hold Basic Attack, attack 4 times, then hold again."],
        ["Resonance Liberation, Echo Skill, ganti karakter.", "Resonance Liberation, Echo Skill, swap."],
      ],
    }),
    b("Kenapa DMG-nya terasa kecil?", "Why does her DMG feel low?", "Pertanyaan ini sering muncul di Discord resminya. Cek dari atas ke bawah.", "Players ask this a lot on the official Discord. Check from the top down.", {
      butir: [
        ["Mode Denia atau Lynae salah. Keduanya harus di Tune Strain, dan itu diatur sebelum bertarung.", "Denia or Lynae is in the wrong mode. Both must be on Tune Strain, which you set before combat."],
        ["Denia memakai set Fusion Burst. Untuk Qingxiao, setnya Reel of Spliced Memories.", "Denia wears her Fusion Burst set. For Qingxiao, she needs Reel of Spliced Memories."],
        ["Tune Break jarang ditekan, jadi Mindlock sedikit.", "Tune Break is rarely pressed, so there is little Mindlock."],
        ["Energy Regen kurang, jadi Resonance Liberation terlambat.", "Energy Regen is too low, so Resonance Liberation comes late."],
        ["Resonance Skill ditekan di waktu yang salah. Di tengah Basic Attack di tanah, ikonnya berubah sebentar. Tekan saat itu supaya bar pertama dan kedua cepat penuh.", "Resonance Skill gets pressed at the wrong time. Midway through her ground Basic Attacks its icon changes briefly. Press it then, so the first two gauges fill quickly."],
      ],
    }),
    b("Tim terbaik", "Best teams", "Mornye hampir selalu ada di dalamnya. Slot satunya untuk Denia, dan Lynae kalau Denia belum ada.", "Mornye is in nearly all of them. The other slot goes to Denia, or to Lynae if you do not have Denia.", {
      ikon: "awal",
      butir: [
        ["Qingxiao, Denia, Mornye: tim terkuatnya di semua panduan pemain, dan paling enak melawan banyak musuh.", "Qingxiao, Denia, Mornye: her strongest team in every player guide, and the best one against groups."],
        ["Qingxiao, Lynae, Mornye: untuk yang belum punya Denia, atau yang Denia-nya dipakai Aemeath.", "Qingxiao, Lynae, Mornye: if you lack Denia, or if Aemeath is using her."],
        ["Qingxiao, Denia atau Lynae, Shorekeeper: kalau Mornye belum ada.", "Qingxiao, Denia or Lynae, Shorekeeper: if you lack Mornye."],
      ],
    }),
    b("Denia dan Mornye: mana yang lebih penting?", "Denia or Mornye: who matters more?", "Mornye, karena penggantinya lebih jauh di bawah. Angka di bawah ini perkiraan pemain di akhir Desember, bukan hasil hitungan panduan.", "Mornye, because her stand-in is further behind. The figures below are player estimates from late December, not sums from a guide.", {
      butir: [
        ["Mornye diganti Shorekeeper: dua pemain menyebut selisihnya sekitar 20%.", "Mornye replaced by Shorekeeper: two players put the gap at about 20%."],
        ["Denia diganti Lynae: satu pemain menyebut sekitar 5% ke satu musuh. Melawan banyak musuh selisihnya lebih terasa.", "Denia replaced by Lynae: one player says about 5% on a single target. Against groups you feel it more."],
        ["Banner Mornye berakhir 14 Januari, tepat saat Qingxiao mulai. Kalau mau tim ini, tarik Mornye sebelum itu.", "Mornye's banner ends on 14 January, just as Qingxiao's starts. If you want this team, get Mornye before then."],
      ],
    }),
    b("Apa yang dibawa tiap teman", "What each partner brings", "Tiga teman utamanya mengisi lubang yang berbeda.", "Her three main partners fill different gaps.", {
      ikon: "awal",
      butir: [
        ["Denia: menarik musuh, menjaga Interfered saat dia di luar lapangan, dan Outro Skill sampai 40% All DMG Amplification.", "Denia: pulls enemies, keeps Interfered going from off the field, and her Outro Skill gives up to 40% All DMG Amplification."],
        ["Mornye: Tune Break lebih sering, penyembuhan, dan DMG lebih besar ke musuh yang terkena Interfered.", "Mornye: more frequent Tune Breaks, healing, and more DMG against targets with Interfered."],
        ["Lynae: buff All DMG dan Resonance Liberation DMG, tapi tidak menarik musuh.", "Lynae: buffs All DMG and Resonance Liberation DMG, but does not pull enemies."],
      ],
    }),
    b("Tim murah untuk sementara", "Budget teams for now", "Bisa dipakai untuk story dan konten ringan. Tanpa teman Tune Strain, sebagian besar bonusnya tidak jalan.", "Fine for story and light content. Without Tune Strain partners, most of her bonuses never kick in.", {
      ikon: "awal",
      butir: [
        ["Qingxiao, Sanhua, Verina.", "Qingxiao, Sanhua, Verina."],
        ["Qingxiao, Mortefi, Verina.", "Qingxiao, Mortefi, Verina."],
        ["Anna bukan pilihan. Dia tidak punya mode Tune Strain.", "Anna is not an option. She has no Tune Strain mode."],
      ],
    }),
    b("Senjata terbaik dan pilihan gratis", "Best weapons and free options", "Qingxiao tetap bisa dipakai tanpa senjata khasnya. Teman setim didahulukan, baru senjata.", "Qingxiao works without her signature weapon. Get her partners first, then the weapon.", {
      ikon: "awal", foto: [senjata("Glint of Clouds", "Glint of Clouds, senjata khas Qingxiao. Gambar dari pengumuman banner resminya.", "Glint of Clouds, Qingxiao's signature weapon. Artwork from its official banner notice.")],
      butir: [
        ["Glint of Clouds (5★): senjata khasnya, dengan Crit. Rate, ATK, Aero DMG, dan menembus DEF. Sekitar 19% sampai 25% di atas Emerald of Genesis menurut panduan pemain.", "Glint of Clouds (5★): her signature, with Crit. Rate, ATK, Aero DMG and DEF ignore. Player guides put it about 19% to 25% ahead of Emerald of Genesis."],
        ["Emerald of Genesis (5★ standar): pilihan gratis terbaik. Crit. Rate, ATK, dan Energy Regen yang dia butuhkan.", "Emerald of Genesis (standard 5★): the best free pick. Crit. Rate, ATK and the Energy Regen she needs."],
        ["Endless Collapse (4★): sekitar 13% di bawah Emerald of Genesis kalau duplikatnya penuh, menurut Kanen.", "Endless Collapse (4★): about 13% below Emerald of Genesis at full duplicates, according to Kanen."],
        ["Feather Edge (4★): pilihan 4★ terbaik di kartu WW Echoes. ATK dan Resonance Liberation DMG.", "Feather Edge (4★): the best 4★ on the WW Echoes card. ATK and Resonance Liberation DMG."],
      ],
    }),
    b("Echo terbaik", "Best Echoes", "Satu set untuk semua tim, dan Qingxiao mengaktifkannya sendiri.", "One set for every team, and Qingxiao activates it by herself.", {
      pajang: ["Heart of Evil's Purge", "Calamity Effigy"], ikon: "teks",
      butir: [
        ["Heart of Evil's Purge ×5: memberi Shifting menaikkan Crit. DMG 20% dan Aero DMG 30% selama 15 detik.", "Heart of Evil's Purge ×5: inflicting Shifting raises Crit. DMG by 20% and Aero DMG by 30% for 15 seconds."],
        ["Echo utama: Calamity Effigy, bos di Xuanfang Hold.", "Main Echo: Calamity Effigy, a boss in Xuanfang Hold."],
        ["COST 4-3-3-1-1 untuk DMG terbesar. 4-4-1-1-1 boleh kalau kamu kesulitan mencapai Crit. Rate.", "COST 4-3-3-1-1 for the most DMG. 4-4-1-1-1 is fine if you struggle to reach enough Crit. Rate."],
        ["Sementara: Sierra Gale ×5.", "Temporary: Sierra Gale ×5."],
      ],
    }),
    b("Main stat, substat, dan target", "Main stats, substats and targets", "Patokan: Crit. Rate 70% sampai 75%, Crit. DMG 270%, ATK 2.100 sampai 2.300, dan Energy Regen 120%.", "Aim for 70% to 75% Crit. Rate, 270% Crit. DMG, 2,100 to 2,300 ATK and 120% Energy Regen.", {
      butir: [
        ["COST 4: Crit. DMG atau Crit. Rate, mana yang masih kurang.", "COST 4: Crit. DMG or Crit. Rate, whichever is lower."],
        ["COST 3: Aero DMG di keduanya, atau satu diganti ATK%.", "COST 3: Aero DMG on both, or ATK% on one of them."],
        ["COST 1: ATK% di keduanya.", "COST 1: ATK% on both."],
        ["Substat: Crit. Rate dan Crit. DMG, ATK%, ATK angka biasa, lalu Heavy Attack DMG Bonus.", "Substats: Crit. Rate and Crit. DMG, then ATK%, flat ATK, and Heavy Attack DMG Bonus last."],
      ],
    }),
    b("Berapa Energy Regen yang cukup?", "How much Energy Regen is enough?", "Kejar 120%. Resonance Liberation harus siap di setiap putaran, karena Clarity untuk putaran berikutnya datang dari sana.", "Go for 120%. Her Resonance Liberation has to be ready every cycle, because that is where the next Clarity comes from.", {
      butir: [
        ["Dengan Emerald of Genesis, sekitar 13% sudah datang dari senjata. Satu substat Energy Regen biasanya cukup.", "With Emerald of Genesis, about 13% comes from the weapon. One Energy Regen substat is usually enough."],
        ["Dengan Glint of Clouds, 20% itu harus dari Echo.", "With Glint of Clouds, all 20% has to come from Echoes."],
        ["Kurang 2% atau 3% bukan masalah selama Resonance Liberation-nya tetap siap.", "Being 2% or 3% short is no problem as long as Resonance Liberation is still ready."],
      ],
    }),
    b("Urutan menaikkan skill", "Skill level order", "Empat panduan pemain sepakat dengan urutan ini. Persentasenya sumbangan DMG menurut hitungan Kanen.", "Four player guides agree on this order. The percentages are DMG shares from Kanen's figures.", {
      langkah: [
        ["Buka kedua Inherent Skill. Salah satunya menggandakan manfaat Mindlock.", "Unlock both Inherent Skills. One of them doubles what Mindlock does for her."],
        ["Forte Circuit: 43%.", "Forte Circuit: 43%."],
        ["Resonance Liberation: 30%.", "Resonance Liberation: 30%."],
        ["Normal Attack: 14%.", "Normal Attack: 14%."],
        ["Resonance Skill dan Intro Skill cukup belakangan. Keduanya di bawah 2%.", "Resonance Skill and Intro Skill can wait. Both are below 2%."],
      ],
    }),
    b("Resonance Chain mana yang layak", "Which Resonance Chain is worth it", "Tanpa Resonance Chain pun dia lengkap. Kalau masih mau menambah, ambil senjatanya dulu. Hitungan para pemain cukup berbeda, jadi kami tulis rentangnya.", "She is complete without any. If you want more, get her weapon first. Player figures differ quite a bit, so we list the range.", {
      butir: [
        ["Pertama: Crit. Rate naik 16%. Total sekitar 9% sampai 13%.", "First: 16% more Crit. Rate. About 9% to 13% in total."],
        ["Kedua: batas Mindlock naik menjadi 25. Total sekitar 17% sampai 26%.", "Second: the Mindlock cap rises to 25. About 17% to 26% in total."],
        ["Ketiga: titik berhenti yang paling sering disarankan. Total sekitar 40% sampai 62%.", "Third: the stopping point guides suggest most. About 40% to 62% in total."],
        ["Keenam: hampir dua kali lipat dibanding tanpa Resonance Chain, menurut Kanen.", "Sixth: nearly double her output without any, according to Kanen."],
      ],
    }),
    b("Cocok untuk konten apa?", "What content does she suit?", "Paling kuat melawan satu bos. Untuk musuh yang banyak, siapkan Denia.", "She is best against a single boss. For groups, bring Denia.", {
      butir: [
        ["Tower of Adversity: pilihan bagus, terutama melawan bos yang sering terbang.", "Tower of Adversity: a good pick, especially against bosses that fly a lot."],
        ["Whimpering Wastes: pakai Denia. Dengan Lynae musuhnya lebih sulit dikumpulkan.", "Whimpering Wastes: use Denia. With Lynae it is harder to gather the enemies."],
        ["Endstate Matrix versi 4.0: buff Tune-nya cocok untuk timnya. Hindari bos yang tahan Aero.", "Endstate Matrix in version 4.0: the Tune buff suits her team. Avoid the boss that resists Aero."],
      ],
    }),
    b("Bahan level dan skill", "Ascension and skill materials", "Untuk level 1 sampai 90 dan semua skill sampai 10.", "For level 1 to 90 and every skill to 10.", {
      ikon: "teks",
      butir: [
        ["Level: Forged Empyrean's Sigh ×46 dan Blade Blossom ×60.", "Levels: Forged Empyrean's Sigh ×46 and Blade Blossom ×60."],
        ["Skill: We Who Question ×26, dari bos mingguan. Sama dengan Denia.", "Skills: We Who Question ×26, from a weekly boss. The same as Denia."],
        ["Autopuppet Kernel untuk level dan skill: LF ×29, MF ×40, HF ×52, FF ×61.", "Autopuppet Kernel for levels and skills: LF ×29, MF ×40, HF ×52, FF ×61."],
        ["Polarizer untuk skill: Broken Wing ×25, Monowing ×28, Polywing ×55, Layered Wing ×67.", "Polarizer for skills: Broken Wing ×25, Monowing ×28, Polywing ×55, Layered Wing ×67."],
        ["Shell Credit sekitar 3,05 juta untuk semuanya.", "About 3.05 million Shell Credits for everything."],
      ],
    }),
    b("Tempat mencari bahannya", "Where to farm the materials", "Hampir semuanya ada di Mengzhou, jadi buka wilayah itu dulu.", "Nearly all of it is in Mengzhou, so open that region first.", {
      ikon: "teks",
      butir: [
        ["Forged Empyrean's Sigh: bos Calamity Effigy di Xuanfang Hold. Echo utamanya juga dari sini.", "Forged Empyrean's Sigh: the boss Calamity Effigy in Xuanfang Hold, which also drops her main Echo."],
        ["We Who Question: bos mingguan Seed of Illusory Origin di Dimmr Deep.", "We Who Question: the weekly boss Seed of Illusory Origin in Dimmr Deep."],
        ["Blade Blossom: beli 15 per minggu di Huaxu Apothecary, atau petik di Eastern Xuan Peaks dan Southern Yuan Hills.", "Blade Blossom: buy 15 per week at the Huaxu Apothecary, or pick it in the Eastern Xuan Peaks and Southern Yuan Hills."],
        ["Polarizer: Forgery Challenge Fallen Sanctum atau Wingfall Chasm. Autopuppet Kernel: Autopuppet di Mengzhou.", "Polarizer: the Forgery Challenges Fallen Sanctum or Wingfall Chasm. Autopuppet Kernel: Autopuppets in Mengzhou."],
      ],
    }),
  ],
};

export const qingxiao = halaman("qingxiao", "Qingxiao", isi, {
  judul: n("Qingxiao di Wuthering Waves", "Wuthering Waves Qingxiao Guide"),
  topik: n("Build, Rotasi, Tim & Mindlock", "Build, Rotation, Teams & Mindlock"),
  kartu: n("Tim yang wajib, rotasi tombol demi tombol, dan build gratis.", "The team she needs, a button by button rotation, a free build."),
  ringkas: n("Build Qingxiao di Wuthering Waves: perlu ditarik atau tidak, tim Denia dan Mornye, rotasi, senjata gratis, dan target stat.", "Qingxiao build for Wuthering Waves: pull or skip, teams with Denia and Mornye, rotation, free weapons and stat targets."),
  utama: { posisi: 50, id: "Qingxiao, Resonator Aero 5★ yang rilis di versi 3.6", en: "Qingxiao, the 5★ Aero Resonator released in Version 3.6" },
  fakta: [
    [n("Peran", "Role"), n("DPS utama Tune Strain", "Tune Strain main DPS")],
    [n("Attribute dan senjata", "Attribute and weapon"), n("Aero, Sword", "Aero, Sword")],
    [n("Senjata", "Weapon"), n("Glint of Clouds, atau Emerald of Genesis gratis", "Glint of Clouds, or Emerald of Genesis for free")],
    [n("Echo", "Echo"), n("Heart of Evil's Purge ×5", "Heart of Evil's Purge ×5")],
    [n("Target", "Targets"), n("Crit. 70/270, Energy Regen 120%", "70/270 Crit., 120% Energy Regen")],
    [n("Tim terbaik", "Best team"), n("Denia dan Mornye", "Denia and Mornye")],
    [n("Banner", "Banner"), n("Kembali 14 Januari 2027", "Returns 14 January 2027")],
  ],
});
