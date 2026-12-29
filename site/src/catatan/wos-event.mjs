// Halaman /event/ Whiteout Survival. Bahan utama: halaman event di wiki resminya (whiteoutsurvival.wiki/event/<nama>,
// dibaca 22 Des 2026) dan catatan update resmi di #patch_notes. Yang tak ada di wiki diambil dari panduan pemain di
// Discord resminya (#guide_submission, #event-guide, #other-guide, #wiki-guide-submission) dan ditulis tahunnya di `ket`.
// Beda sumber: wiki menang atas panduan pemain yang lebih tua (jam Alliance Championship, lama perang Sunfire Castle 5 jam).
// Sejak update 21 Des 2026 misi Chief Gear & Charm menghitung bahan yang dipakai, bukan skor, jadi angka poin skornya
// (2024) sengaja tak ditulis. Total Gems Hall of Heroes dan harga Orb ke-5 Mia's Fortune berbeda antarsumber, jadi juga tidak.
// `soal: "event"` + `grup` = kelompok di halaman Event. Harga pack tak ditulis. Tak ada yang diuji di dalam game.

const b = (nama, id, en) => ({ nama: Array.isArray(nama) ? { id: nama[0], en: nama[1] } : nama, id, en });
const ev = (grup, judul, ket, baris, lain = {}) => ({ soal: "event", grup, judul: Array.isArray(judul) ? { id: judul[0], en: judul[1] } : { id: judul, en: judul }, ket: { id: ket[0], en: ket[1] }, baris, ...lain });
const WIKI = ["Dari wiki resminya, dibaca 22 Desember 2026.", "From the official wiki, read on 22 December 2026."];
export const potret = (nama) => `/assets/catatan/wos-hero/${nama.toLowerCase().replaceAll(" ", "-")}.webp`;

export const event = {
  topik: { id: "Jadwal, Poin SvS & Hero Bear Hunt", en: "Schedule, SvS Points & Bear Hunt Heroes" },
  ket: { id: "Jadwal dan syarat tiap event, poin State of Power, hero untuk Bear Hunt, dan kapan memakai bahan.", en: "When each event runs and who can join, State of Power points, Bear Hunt heroes and when to spend." },
  jadwal: {
    judul: { id: "Jadwal dan syarat event", en: "Event schedule and requirements" },
    ket: { id: "Semua jam memakai UTC, sama dengan jam di dalam game. Tambah 7 jam untuk WIB. Event yang terbuka tetap bergantung pada umur state kamu.", en: "All times are UTC, the same as the in-game clock. Which events you see still depends on the age of your state." },
    kolom: { id: ["Event", "Kapan", "Syarat"], en: ["Event", "When", "Requirement"] },
    data: {
      id: [
        ["State of Power (SvS)", "Persiapan 5 hari, perang di hari ke-6 mulai 10.00 UTC", "State berumur sekitar 80 hari"],
        ["King of Icefield", "Sebulan sekali, Senin sampai Minggu", "State berumur sekitar 80 hari"],
        ["Hall of Chiefs", "Sekitar tiap 2 minggu, 6 atau 7 hari", "State muda"],
        ["Alliance Showdown", "Tiap 4 minggu, setelah minggu SvS", "Alliance 20 besar di state"],
        ["Sunfire Castle", "Tiap 2 minggu, 12.00 UTC, selama 5 jam", "–"],
        ["Bear Hunt", "Bisa dibuka lagi setelah 47,5 jam", "Alliance Lv. 5"],
        ["Crazy Joe", "Selasa dan Kamis, di minggu SvS, King of Icefield, atau Hall of Chiefs", "Alliance punya HQ"],
        ["Canyon Clash", "Voting Senin, perang Sabtu", "Furnace Lv. 16, alliance 20 besar"],
        ["Foundry Battle", "Persiapan 6 hari, lalu perang 1 jam", "Alliance 20 besar"],
        ["Frostfire Mine", "Pilih 1 dari 7 jam di hari event", "Furnace Lv. 16"],
        ["Alliance Championship", "Tiap minggu, daftar Senin dan Selasa", "Furnace Lv. 10"],
        ["Alliance Mobilization", "Senin sampai Sabtu, 1 atau 2 kali sebulan", "–"],
        ["Brothers in Arms", "Sebulan sekali, Jumat 00.00 sampai Minggu 00.00 UTC", "–"],
        ["Lucky Wheel", "Selasa sampai Kamis", "–"],
        ["Hall of Heroes", "Tiap minggu, Minggu sampai Selasa", "–"],
        ["Hero's Mission", "Tiap 2 minggu, 3 hari", "Hero Gen 4"],
        ["Mia's Fortune Hut", "Sebulan sekali, 2 hari", "–"],
        ["Crystal Reactivation", "Jumat dan Sabtu, di minggu Sunfire Castle biasa", "–"],
        ["Flame and Fangs", "Senin dan Selasa, saat persiapan SvS", "–"],
        ["Fishing Tournament", "Sebulan sekali", "–"],
        ["Snowbusters", "Sebulan sekali", "–"],
        ["The Labyrinth", "Tiap hari, zonanya bergantian", "Furnace Lv. 19"],
        ["Wild Brawl", "2 hari", "Furnace Lv. 25, hero Gen 3"],
        ["Icefire Warhymn League", "Satu minggu, daftar Senin dan Selasa", "Furnace Lv. 30"],
      ],
      en: [
        ["State of Power (SvS)", "5 days of preparation, battle on day 6 from 10:00 UTC", "State about 80 days old"],
        ["King of Icefield", "Once a month, Monday to Sunday", "State about 80 days old"],
        ["Hall of Chiefs", "About every 2 weeks, for 6 or 7 days", "Young states"],
        ["Alliance Showdown", "Every 4 weeks, after the SvS week", "Top 20 alliance in the state"],
        ["Sunfire Castle", "Every 2 weeks at 12:00 UTC, for 5 hours", "–"],
        ["Bear Hunt", "Can be started again after 47.5 hours", "Alliance Lv. 5"],
        ["Crazy Joe", "Tuesday and Thursday, in SvS, King of Icefield or Hall of Chiefs weeks", "Alliance with an HQ"],
        ["Canyon Clash", "Voting on Monday, battle on Saturday", "Furnace Lv. 16, top 20 alliance"],
        ["Foundry Battle", "6 days of preparation, then a 1-hour battle", "Top 20 alliance"],
        ["Frostfire Mine", "Pick 1 of 7 times on the event day", "Furnace Lv. 16"],
        ["Alliance Championship", "Every week, sign up on Monday and Tuesday", "Furnace Lv. 10"],
        ["Alliance Mobilization", "Monday to Saturday, 1 or 2 times a month", "–"],
        ["Brothers in Arms", "Once a month, Friday 00:00 to Sunday 00:00 UTC", "–"],
        ["Lucky Wheel", "Tuesday to Thursday", "–"],
        ["Hall of Heroes", "Every week, Sunday to Tuesday", "–"],
        ["Hero's Mission", "Every 2 weeks, 3 days", "Gen 4 heroes"],
        ["Mia's Fortune Hut", "Once a month, 2 days", "–"],
        ["Crystal Reactivation", "Friday and Saturday, in a regular Sunfire Castle week", "–"],
        ["Flame and Fangs", "Monday and Tuesday of SvS preparation", "–"],
        ["Fishing Tournament", "Once a month", "–"],
        ["Snowbusters", "Once a month", "–"],
        ["The Labyrinth", "Every day, with rotating zones", "Furnace Lv. 19"],
        ["Wild Brawl", "2 days", "Furnace Lv. 25, Gen 3 heroes"],
        ["Icefire Warhymn League", "One week, sign up on Monday and Tuesday", "Furnace Lv. 30"],
      ],
    },
  },
  kelompok: [
    { kunci: "state", judul: { id: "Event antar-state", en: "State events" } },
    { kunci: "alliance", judul: { id: "Event alliance", en: "Alliance events" } },
    { kunci: "hadiah", judul: { id: "Event hadiah dan shard", en: "Reward and shard events" } },
    { kunci: "mode", judul: { id: "Mode sendiri dan turnamen", en: "Solo modes and tournaments" } },
  ],
  sumber: {
    url: "https://www.whiteoutsurvival.wiki/event/",
    id: ["Daftar event lengkap beserta gambar hadiahnya ada di", "wiki resmi Whiteout Survival", "."],
    en: ["The full list of events, with pictures of the rewards, is on the", "official Whiteout Survival wiki", "."],
  },
};

export const ANGKA_EVENT = [
  // ---- antar-state ----
  ev("state", ["State of Power (SvS): cara kerjanya", "State of Power (SvS): how it works"], WIKI, [
    b(["Lawan", "Matchmaking"], "Sabtu dan Minggu. State dengan Troop Power 100 besar yang mirip dipasangkan, dan lawannya terlihat di hari ke-2.", "Saturday and Sunday. States with similar Troop Power among their top 100 are paired, and you see your opponent on day 2."),
    b(["Fase persiapan", "Preparation"], "5 hari mengumpulkan poin. State dengan total lebih tinggi mendapat State Bonus dan menyerang di wilayah lawan.", "5 days of collecting points. The state with the higher total gets the State Bonus and attacks on enemy ground."),
    b(["Poin untuk state", "Points for the state"], "Fire Crystal 4 ke atas menyumbang 100%, FC 2 dan 3 menyumbang 50%, dan Lv. 16 sampai FC 1 tidak menyumbang. Poin pribadi dan alliance tetap penuh.", "Fire Crystal 4 and above adds 100%, FC 2 and 3 add 50%, and Lv. 16 to FC 1 adds nothing. Your personal and alliance points still count in full."),
    b(["Fase perang", "Battle"], "Portal antar-state terbuka 10.00 UTC dan perebutan kastel mulai 12.00 UTC selama 5 jam. Pasang Shield sebelum 10.00 kalau tidak online.", "The cross-state portal opens at 10:00 UTC and the castle battle starts at 12:00 UTC for 5 hours. Put up a Shield before 10:00 if you will be offline."),
    b(["Siapa yang bisa diserang", "Who you can attack"], "Pemain dengan selisih Furnace paling banyak 3 level. HQ dan banner alliance lawan tidak bisa diserang.", "Players within 3 Furnace levels of yours. Enemy HQs and banners cannot be attacked."),
    b("Supreme President", "Diberikan kalau satu state menang di dua fase. Kalau masing-masing menang satu, kedua state tetap punya President sendiri.", "Awarded when one state wins both phases. If each side wins one, both keep their own President."),
    b("Field Triage", "Pasukan yang gugur bisa dihidupkan lagi 30% sampai 90%. Tiap pemain punya 20 Rebirth Tome untuk membantu anggota lain.", "You can revive 30% to 90% of the troops you lost. Each player has 20 Rebirth Tomes to help others."),
    b(["Jangan keluar alliance", "Do not leave your alliance"], "Hadiah alliance hangus kalau kamu keluar di tengah event.", "You lose the alliance rewards if you leave during the event."),
    b(["Aturan baru, 21 Desember 2026", "New rules, 21 December 2026"], "Misi Chief Gear dan Charm menghitung bahan yang dipakai, bukan kenaikan skor. Membatalkan upgrade atau riset yang sudah memberi poin akan memotong poin itu lagi.", "Chief Gear and Charm missions count the materials you spend, not the score increase. Cancelling an upgrade or research that already earned points takes those points away again."),
  ], {
    pendek: { id: "State of Power (SvS)", en: "State of Power (SvS)" },
    tabel: {
      judul: { id: "Poin persiapan SvS per hari", en: "SvS preparation points by day" },
      ket: { id: "Harinya sesuai wiki. Angka poinnya dari panduan pemain tahun 2024, jadi cocokkan dengan layar event sebelum memakai bahan mahal.", en: "The days match the wiki. The point values come from a 2024 player guide, so check them on the event screen before spending rare materials." },
      kolom: { id: ["Yang dipakai", "Poin", "Hari"], en: ["What you use", "Points", "Day"] },
      data: {
        id: [
          ["1 Refined Fire Crystal", "30.000", "1, 2, 5"], ["1 Fire Crystal", "2.000", "1, 2, 5"], ["1 Fire Crystal Shard", "1.000", "1, 2, 5"], ["Speedup 1 menit", "30", "1, 2, 5"],
          ["1 putaran Lucky Wheel", "8.000", "2, 3"], ["1 Mythic Shard", "3.040", "2, 3"], ["1 Epic Shard", "1.220", "2, 3"], ["1 Rare Shard", "350", "2, 3"],
          ["Rally 1 Polar Terror", "30.000", "3"], ["1 Beast Lv. 26–30", "12.000", "3"], ["1 Beast Lv. 1–10", "9.000", "3"], ["1 Advanced Wild Mark", "15.000", "3, 5"], ["1 Common Wild Mark", "1.150", "3, 5"],
          ["1 Mithril", "40.000", "4, 5"], ["1 widget Exclusive Gear", "8.000", "4, 5"], ["1 Essence Stone", "4.000", "4, 5"],
          ["Melatih 1 pasukan Lv. 11", "75", "4"], ["Melatih 1 pasukan Lv. 10", "60", "4"], ["Melatih 1 pasukan Lv. 8", "35", "4"], ["Melatih 1 pasukan Lv. 6", "18", "4"],
        ],
        en: [
          ["1 Refined Fire Crystal", "30,000", "1, 2, 5"], ["1 Fire Crystal", "2,000", "1, 2, 5"], ["1 Fire Crystal Shard", "1,000", "1, 2, 5"], ["1 minute of speedup", "30", "1, 2, 5"],
          ["1 Lucky Wheel spin", "8,000", "2, 3"], ["1 Mythic Shard", "3,040", "2, 3"], ["1 Epic Shard", "1,220", "2, 3"], ["1 Rare Shard", "350", "2, 3"],
          ["1 Polar Terror rally", "30,000", "3"], ["1 Beast Lv. 26–30", "12,000", "3"], ["1 Beast Lv. 1–10", "9,000", "3"], ["1 Advanced Wild Mark", "15,000", "3, 5"], ["1 Common Wild Mark", "1,150", "3, 5"],
          ["1 Mithril", "40,000", "4, 5"], ["1 Exclusive Gear widget", "8,000", "4, 5"], ["1 Essence Stone", "4,000", "4, 5"],
          ["Train 1 Lv. 11 troop", "75", "4"], ["Train 1 Lv. 10 troop", "60", "4"], ["Train 1 Lv. 8 troop", "35", "4"], ["Train 1 Lv. 6 troop", "18", "4"],
        ],
      },
    },
  }),
  ev("state", ["Hari terbaik untuk memakai bahan", "Best day to use each material"], ["Menurut pemain, dari lembar perencanaan alliance di Discord resminya. Jadwal President di state kamu bisa menggeser harinya.", "Player advice from an alliance planning sheet on the official Discord. Your President's schedule can shift the day."], [
    b(["Patokan umum", "Rule of thumb"], "Simpan bahan mahal untuk hari terbaiknya, lalu pakai secukupnya untuk hadiah harian.", "Save expensive materials for their best day, then use only what the daily reward needs."),
    b(["Tanpa membuang bahan", "Without wasting materials"], "Mulai gathering dan latihan pasukan sehari sebelumnya, supaya selesai lewat 00.00 UTC dan poinnya masuk hari berikutnya.", "Start gathering and troop training the day before, so they finish after 00:00 UTC and count for the next day."),
  ], {
    tabel: {
      judul: { id: "Hari terbaik di tiga event", en: "Best day in three events" },
      kolom: { id: ["Bahan", "King of Icefield", "SvS", "Alliance Showdown"], en: ["Material", "King of Icefield", "SvS", "Alliance Showdown"] },
      data: {
        id: [["Fire Crystal dan Refined", "1", "1", "1"], ["Speedup Construction", "1", "1", "1"], ["Fire Crystal Shard", "2", "2", "2"], ["Speedup Research", "2", "2", "2"], ["Lucky Wheel", "2", "2", "–"], ["Hero shard", "7", "2", "2"], ["Chief Charm", "3", "1 atau 3", "4"], ["Beast dan Polar Terror", "–", "3", "–"], ["Speedup Training", "4", "4", "4"], ["Essence Stone dan widget", "5", "5", "6"], ["Mithril", "5", "5", "4"], ["Pet dan Wild Mark", "3 atau 7", "5", "3"], ["Chief Gear", "6", "5", "6"], ["Gathering", "7", "2", "1 atau 3"]],
        en: [["Fire Crystals and Refined", "1", "1", "1"], ["Construction speedup", "1", "1", "1"], ["Fire Crystal Shards", "2", "2", "2"], ["Research speedup", "2", "2", "2"], ["Lucky Wheel", "2", "2", "–"], ["Hero shards", "7", "2", "2"], ["Chief Charms", "3", "1 or 3", "4"], ["Beasts and Polar Terrors", "–", "3", "–"], ["Training speedup", "4", "4", "4"], ["Essence Stones and widgets", "5", "5", "6"], ["Mithril", "5", "5", "4"], ["Pets and Wild Marks", "3 or 7", "5", "3"], ["Chief Gear", "6", "5", "6"], ["Gathering", "7", "2", "1 or 3"]],
      },
    },
  }),
  ev("state", "King of Icefield", ["Tahap dan hadiahnya dari wiki resmi. Target poinnya dari panduan pemain 30 Juli 2026.", "Stages and rewards from the official wiki. The point targets come from a player guide of 30 July 2026."], [
    b(["Medali harian", "Daily medals"], "Ada 2 medali per hari selama 7 hari. Medali membuka hadiah tambahan, termasuk shard hero musim itu.", "There are 2 medals a day for 7 days. Medals unlock extra rewards, including shards of the season's hero."),
    b(["Hemat di hari 2 dan 3", "Saving on days 2 and 3"], "40 putaran Lucky Wheel memberi 320.000 poin di hari 2. Di hari 3, 30 putaran memberi 240.000.", "40 Lucky Wheel spins give 320,000 points on day 2. On day 3, 30 spins give 240,000."),
    b(["Latihan pasukan", "Troop training"], "Mulai latihan di hari 3 dan 5, lalu ambil hasilnya di hari 4 dan 6. Minta posisi Minister of Education dulu.", "Start training on days 3 and 5, then collect on days 4 and 6. Apply for Minister of Education first."),
  ], {
    tabel: {
      judul: { id: "Tahap, hadiah, dan target per hari", en: "Stage, reward and target by day" },
      kolom: { id: ["Hari", "Tahap", "Hadiah", "Target poin"], en: ["Day", "Stage", "Reward", "Point target"] },
      data: {
        id: [["1", "City Construction", "Fire Crystal", "333.000"], ["2", "Hero Development", "Essence Stone", "312.000"], ["3", "Basic Skills Up", "Charm Design", "362.000"], ["4", "Combat Training", "Charm Guide", "250.000"], ["5", "Basic Skills Up", "Fire Crystal", "289.000"], ["6", "Combat Training", "Design Plan", "380.000"], ["7", "Hero Development", "Mythic Shard", "345.000"]],
        en: [["1", "City Construction", "Fire Crystals", "333,000"], ["2", "Hero Development", "Essence Stones", "312,000"], ["3", "Basic Skills Up", "Charm Designs", "362,000"], ["4", "Combat Training", "Charm Guides", "250,000"], ["5", "Basic Skills Up", "Fire Crystals", "289,000"], ["6", "Combat Training", "Design Plans", "380,000"], ["7", "Hero Development", "Mythic Shards", "345,000"]],
      },
    },
  }),
  ev("state", "Hall of Chiefs", WIKI, [
    b(["Lawan", "Opponents"], "Hanya pemain di state sendiri, dan datang sekitar tiap 2 minggu.", "Only players in your own state, about every 2 weeks."),
    b(["Musim 1, Jeronimo", "Season 1, Jeronimo"], "6 hari: City Construction, Hero Development, Troop Training, Resource Gathering, Power Boost, lalu Chief Gear.", "6 days: City Construction, Hero Development, Troop Training, Resource Gathering, Power Boost, then Chief Gear."),
    b(["Musim 2, Philly", "Season 2, Philly"], "7 hari, mulai minggu ke-3 state: Power Boost, Hero Development, Troop Training, Charm atau Gathering, Power Boost, Chief Gear, lalu Hero Development.", "7 days, from the state's 3rd week: Power Boost, Hero Development, Troop Training, Charm or Gathering, Power Boost, Chief Gear, then Hero Development."),
  ]),
  ev("state", "Alliance Showdown", ["Aturannya dari wiki resmi. Cara mencapai 125.000 poin dari panduan pemain 21 Juli 2026.", "Rules from the official wiki. The route to 125,000 points comes from a player guide of 21 July 2026."], [
    b(["Syarat", "Requirement"], "Alliance masuk 20 besar di state, dan kamu sudah bergabung sebelum event mulai.", "Your alliance is in the state's top 20 and you joined before the event started."),
    b(["Cara menang", "How to win"], "Kumpulkan 7 dari 13 poin kemenangan. Hari 1 bernilai 1, hari 2 sampai 5 masing-masing 2, dan hari 6 bernilai 4.", "Collect 7 of the 13 victory points. Day 1 is worth 1, days 2 to 5 are worth 2 each, and day 6 is worth 4."),
    b(["Hari ke-6", "Day 6"], "Lebih panjang 12 jam, sampai hari Minggu.", "It runs 12 hours longer, into Sunday."),
    b(["Hadiah untuk Daybreak Island", "Rewards for Daybreak Island"], "Giant Horn butuh total 300.000 poin pribadi. Tundra Truck didapat dari bintang alliance, dan hadiahnya mentok di 10 bintang.", "Giant Horn needs 300,000 personal points in total. Tundra Truck comes from alliance stars, with rewards topping out at 10 stars."),
    b(["Poin dari truk", "Points from trucks"], "Mengawal 4 truk memberi 40.000 poin dan merampas 4 truk memberi 40.000 lagi.", "Escorting 4 trucks gives 40,000 points and raiding 4 trucks gives another 40,000."),
    b(["Trik hari 1 dan 4", "Trick for days 1 and 4"], "Berangkatkan 2 truk tambahan, tapi ambil hasilnya besok supaya poinnya masuk hari berikutnya.", "Send 2 extra trucks but claim them tomorrow, so the points count for the next day."),
    b(["Menutup 25.000 poin sisanya", "Covering the last 25,000 points"], "Cukup salah satu: 20 Fire Crystal, 40 Fire Crystal Shard, 14 Mythic Shard, 34 Epic Shard, atau 1.400 menit speedup.", "Any one of these is enough: 20 Fire Crystals, 40 Fire Crystal Shards, 14 Mythic Shards, 34 Epic Shards, or 1,400 minutes of speedups."),
  ]),
  ev("state", "Tundra Trade Route", WIKI, [
    b(["Jatah harian", "Daily limit"], "4 truk sendiri dan 4 kali merampas. Truk yang belum dikirim terbawa ke hari berikutnya.", "4 trucks of your own and 4 raids. Trucks you did not send carry over to the next day."),
    b(["Refresh truk", "Truck refresh"], "Refresh ke-6 pasti memberi truk SSR. Pakai tiket dari Alliance Showdown, karena dengan Gems harganya naik dari 100 sampai 500.", "The 6th refresh always gives an SSR truck. Use tickets from Alliance Showdown, because the Gems price climbs from 100 to 500."),
    b(["Kalau dirampas", "If you get raided"], "Satu truk bisa dirampas 2 kali dan paling banyak kehilangan 50% isinya.", "A truck can be raided 2 times and loses at most 50% of its cargo."),
    b(["Merampas", "Raiding"], "Gagal tidak memotong jatah, tapi target yang sama baru bisa diserang lagi setelah 10 menit. Mencari target lain gratis.", "A failed raid does not use an attempt, but you wait 10 minutes to attack the same target again. Finding new targets is free."),
    b(["Pengawal", "Guards"], "Hero yang menjaga truk teman tetap bisa dipakai seperti biasa. Kamu mendapat hadiah untuk menjaga sampai 3 truk per hari.", "Heroes guarding a friend's truck can still be used as usual. You are rewarded for guarding up to 3 trucks a day."),
  ]),
  // ---- alliance ----
  ev("alliance", ["Bear Hunt: aturan dan rally", "Bear Hunt: rules and rallies"], WIKI, [
    b(["Membuka", "Starting it"], "R4 atau R5 bisa membuka lagi setelah 47,5 jam. Sekali buka berlangsung 30 menit. Jadwalnya juga bisa diatur otomatis.", "An R4 or R5 can start it again after 47.5 hours. Each hunt lasts 30 minutes. You can also set it to start automatically."),
    b(["Mata panah", "Arrowheads"], "Dikumpulkan dari Beast. Di Lv. 5 damage semua orang naik 25%, jadi penuhi sebelum mulai.", "Collected from beasts. At Lv. 5 everyone deals 25% more damage, so fill it before you start."),
    b(["Ikut rally teman", "Joining a rally"], "Yang dihitung hanya skill Expedition kanan atas dari hero pertamamu. Rally memakai 4 skill dengan level tertinggi.", "Only the top-right Expedition skill of your first hero counts. A rally uses the 4 skills with the highest level."),
    b(["Hero untuk ikut rally", "Heroes for joining"], "Jessie, Jasser, atau Jeronimo, masing-masing +25% damage. Empat sekaligus menjadi +100%.", "Jessie, Jasser or Jeronimo, each worth +25% damage. Four together add up to +100%."),
    b(["Kalau tidak punya mereka", "If you do not have them"], "Taruh hero biru di posisi pertama, supaya skill Jessie Lv. 5 milik orang lain tidak tergeser.", "Put a blue hero first, so you do not push out someone else's Lv. 5 Jessie skill."),
    b(["Rasio pasukan", "Troop ratio"], "Makin tinggi generasinya, makin banyak Marksman. Mulai Gen 7 rasionya 10/10/80, dan pemain juga memakai 1/1/98.", "The higher the generation, the more Marksmen. From Gen 7 the ratio is 10/10/80, and players also use 1/1/98."),
  ], {
    pendek: { id: "Bear Hunt", en: "Bear Hunt" },
    tabel: {
      judul: { id: "Hero ketua rally Bear Hunt per generasi", en: "Bear Hunt rally heroes by generation" },
      ket: { id: "Rasionya Infantry/Lancer/Marksman dalam persen. Kolom gratis untuk pemain yang tidak membeli hero.", en: "Ratios are Infantry/Lancer/Marksman in percent. The free column is for players who do not buy heroes." },
      kolom: { id: ["Gen", "Hero utama", "Rasio", "Hero gratis", "Rasio"], en: ["Gen", "Main heroes", "Ratio", "Free heroes", "Ratio"] },
      ikon: { url: potret, kolom: [1, 3] },
      data: [
        ["1", "Jeronimo, Molly, Bahiti", "30/30/40", "Sergey, Molly, Bahiti", "30/30/40"],
        ["2", "Jeronimo, Philly, Alonso", "20/30/50", "Flint, Molly, Bahiti", "30/30/40"],
        ["3", "Natalia, Mia, Alonso", "10/20/70", "Flint, Mia, Bahiti", "20/40/40"],
        ["4", "Jeronimo, Reina, Alonso", "10/30/60", "Flint, Mia, Lynn", "10/10/80"],
        ["5", "Jeronimo, Reina, Gwen", "10/30/60", "Hector, Mia, Lynn", "10/10/80"],
        ["6", "Jeronimo, Reina, Wayne", "10/30/60", "Hector, Renee, Lynn", "10/20/70"],
        ["7–9", "Jeronimo, Mia, Bradley", "10/10/80", "Hector, Mia, Bradley", "10/10/80"],
        ["10", "Jeronimo, Mia, Blanchette", "10/10/80", "Hector, Mia, Blanchette", "10/10/80"],
        ["11–12", "Jeronimo, Mia, Rufus", "10/10/80", "Hector, Mia, Blanchette", "10/10/80"],
      ],
    },
  }),
  ev("alliance", "Crazy Joe", WIKI, [
    b(["Jalannya", "How it runs"], "Sekitar 40 menit dan 20 gelombang. Gelombang 10 dan 20 menyerang HQ, sisanya menyerang kota. Ada 21 tingkat kesulitan.", "About 40 minutes and 20 waves. Waves 10 and 20 hit the HQ, the rest hit cities. There are 21 difficulty levels."),
    b(["Cara dapat poin", "How to score"], "Kirim pasukanmu ke kota teman, dan mereka mengirim ke kotamu. Shield tidak berfungsi.", "Send your troops to friends' cities while they send theirs to yours. Shields do not work."),
    b(["Batas kalah", "Defeat limit"], "Setelah 2 kali kalah bertahan, sebuah kota tidak memberi poin lagi.", "Once a city loses 2 defenses, it gives no more points."),
    b(["Pasukan", "Troops"], "Kirim Infantry saja ke kota. Untuk HQ, 90% Infantry dan 10% Lancer.", "Send only Infantry to cities. For the HQ, use 90% Infantry and 10% Lancers."),
    b(["Jangan teleport", "Do not teleport"], "Teleport saat event berjalan membatalkan bagian yang sedang kamu jalani.", "Teleporting during the event cancels the part you are in."),
    b(["Hadiah", "Rewards"], "Dikirim besoknya jam 12.00 UTC, untuk alliance tempat kamu berada jam 10.00 UTC. Skor pribadi terbaikmu tetap tersimpan.", "Sent the next day at 12:00 UTC, for the alliance you are in at 10:00 UTC. Your best personal score is kept."),
  ]),
  ev("alliance", "Canyon Clash", WIKI, [
    b(["Jadwal", "Schedule"], "Voting Senin dan Selasa, pendaftaran Rabu dan Kamis, pencarian lawan Jumat, perang Sabtu.", "Voting on Monday and Tuesday, registration on Wednesday and Thursday, matchmaking on Friday, battle on Saturday."),
    b(["Peserta", "Participants"], "30 petarung dan 10 cadangan per Legion, minimal 15 orang supaya mendapat lawan. Yang offline 5 hari tidak bisa dikirim.", "30 combatants and 10 substitutes per Legion, with at least 15 people to get a match. Members offline for 5 days cannot be sent."),
    b(["Legion kedua", "Second Legion"], "Butuh alliance Lv. 6 dan 40 anggota yang login minggu itu.", "Needs an Lv. 6 alliance and 40 members who logged in that week."),
    b(["Tahap perang", "Battle stages"], "3 alliance bertarung selama satu jam: persiapan 3 menit, Seize & Conquer 17 menit, Fortress Occupation 20 menit, dan Citadel Onslaught 20 menit.", "3 alliances fight for an hour: 3 minutes of preparation, 17 of Seize & Conquer, 20 of Fortress Occupation and 20 of Citadel Onslaught."),
    b(["Regu dan fuel", "Squads and fuel"], "Kamu membawa 3 regu. Hampir semua gerakan memakai fuel, yang terisi sendiri seiring waktu. Guardian mengisi lebih cepat.", "You bring 3 squads. Almost every move costs fuel, which refills over time. Guardians refill faster."),
    b(["Bonus yang tidak berlaku", "Bonuses that do not count"], "March Speed dan Deployment Capacity.", "March Speed and Deployment Capacity."),
  ]),
  ev("alliance", "Frostfire Mine", WIKI, [
    b(["Jam", "Times"], "02.00, 05.00, 11.00, 14.00, 16.00, 18.00, atau 21.00 UTC. Satu putaran 30 menit, dan pasukan tidak mati.", "02:00, 05:00, 11:00, 14:00, 16:00, 18:00 or 21:00 UTC. A round lasts 30 minutes and troops do not die."),
    b(["Hasil Vein", "Vein output"], "Lv. 1 memberi 8 Orichalcum per detik, Lv. 2 memberi 16, dan Lv. 3 memberi 32.", "Lv. 1 gives 8 Orichalcum per second, Lv. 2 gives 16 and Lv. 3 gives 32."),
    b("Outburst", "Muncul di menit 8, 9, 10, lalu 18, 19, 20, dan memberi 200 per detik sampai 4.000. Tarik semua march 20 sampai 30 detik sebelumnya.", "Appears at minutes 8, 9, 10 and again at 18, 19, 20, giving 200 per second up to 4,000. Recall every march 20 to 30 seconds before."),
    b("Smelter", "Terbuka di menit 7:30. Peringkat 1 mendapat 100.000 dan peringkat 10 mendapat 20.000.", "Opens at 7:30. Rank 1 gets 100,000 and rank 10 gets 20,000."),
    b(["Pilihan skill", "Skill path"], "Kanan, kanan, kiri, kiri, kanan. Wiki dan panduan pemain 2026 menyarankan urutan yang sama.", "Right, right, left, left, right. The wiki and a 2026 player guide suggest the same path."),
    b(["Kalau kalah", "If you lose"], "Hero yang dipakai istirahat 5 menit.", "The heroes you used rest for 5 minutes."),
  ]),
  ev("alliance", "Foundry Battle", ["Dari FAQ Foundry Battle di Discord resminya (2023), dicocokkan dengan wiki resmi pada 22 Desember 2026.", "From the Foundry Battle FAQ on the official Discord (2023), checked against the official wiki on 22 December 2026."], [
    b(["Syarat", "Requirement"], "Alliance harus masuk 20 besar Alliance Power tepat sebelum tahap voting dimulai.", "Your alliance must be in the top 20 for Alliance Power right before voting starts."),
    b(["Persiapan", "Preparation"], "Voting jam selama 2 hari, pendaftaran oleh R4 dan R5 selama 2 hari, lalu pencarian lawan selama 2 hari.", "2 days of voting on the time, 2 days of registration by R4 and R5, then 2 days of matchmaking."),
    b(["Peserta", "Participants"], "Sampai 30 petarung dan 10 cadangan per Legion, maksimal 2 Legion. Pertarungannya berlangsung satu jam.", "Up to 30 combatants and 10 substitutes per Legion, with at most 2 Legions. The battle lasts one hour."),
    b(["Sebelum masuk", "Before you enter"], "Tarik semua march dan scout, kosongkan Infirmary, padamkan api di Barricade, dan lepaskan bala bantuan dari Embassy.", "Recall all marches and scouts, empty the Infirmary, put out Barricade fires and send back reinforcements in your Embassy."),
    b(["Urutan bangunan", "Building order"], "Phase 1: Prototype Site, Repair Facility, Boiler Room, dan Transit Station. Phase 2: Imperial Foundry, Munitions Warehouse, dan Mercenary Camp. Phase 3: Weapon Workshop di tempat acak.", "Phase 1: Prototype Sites, Repair Facilities, Boiler Rooms and the Transit Station. Phase 2: the Imperial Foundry, Munitions Warehouse and Mercenary Camp. Phase 3: Weapon Workshops in random places."),
    b(["Pasukan yang terluka", "Wounded troops"], "Sembuh sendiri begitu event selesai.", "They recover on their own when the event ends."),
    b(["Tips poin", "Points tip"], "Incar bangunan yang sudah lama dikuasai satu pihak. Saat pemiliknya berganti, poin yang terkumpul berserakan di sekitarnya dan bisa diambil siapa saja.", "Watch buildings that one side has held for a long time. When the owner changes, the collected points scatter around it and anyone can pick them up."),
  ]),
  {
    soal: "event",
    grup: "alliance",
    judul: { id: "Frostdragon Tyrant", en: "Frostdragon Tyrant" },
    ket: { id: "Dari FAQ resmi bulan September 2024, saat event ini pertama kali diadakan. Jam perangnya dari wiki resmi.", en: "From the official FAQ of September 2024, when the event was first held. Battle times from the official wiki." },
    baris: [
      { nama: { id: "Perang", en: "Battle" }, id: "Medan perang terbuka 7 jam. Capital baru bisa direbut satu jam setelah medan perang dibuka, lalu diperebutkan selama 5 jam. Yang dihitung hanya waktu ketua rally.", en: "The battlefield is open for 7 hours. The Capital opens to attack one hour after the battlefield opens, then stays contested for 5 hours. Only the rally captain's time counts." },
      { nama: "Spire", id: "4 Spire di sekitar Capital bergantian terbuka 30 menit dan terlindung 30 menit. Alliance yang paling lama menguasainya mendapat bonus.", en: "The 4 Spires around the Capital switch between 30 minutes open and 30 minutes protected. The alliance that holds one the longest gets a bonus." },
      { nama: { id: "Lawan", en: "Matchmaking" }, id: "State dengan progres mirip masuk zona yang sama, dilihat dari level Fire Crystal, generasi hero, Chief Gear, Charm, dan Pet.", en: "States with similar progress share a zone, judged by Fire Crystal level, hero generation, Chief Gear, Charms and Pets." },
      { nama: { id: "Peserta", en: "Participants" }, id: "R4 dan R5 memilih sampai 60 anggota. Kamu harus sudah di alliance itu sebelum Phase 1: Alliance Sign-Up selesai.", en: "R4 and R5 members pick up to 60 members. You must be in the alliance before Phase 1: Alliance Sign-Up ends." },
      { nama: { id: "Yang tidak ikut bertarung", en: "Members who stay behind" }, id: "Masih bisa membantu menyembuhkan pasukan peserta.", en: "They can still help heal the participants' troops." },
      { nama: { id: "Korban", en: "Losses" }, id: "Menyerang bangunan atau bertahan hanya melukai pasukan, tapi menyerang kota pemain membuat pasukan mati. Infirmary di medan perang tidak ada batasnya. Kosongkan dulu setelah keluar, karena cedera berikutnya bisa membuat pasukan mati kalau Infirmary penuh.", en: "Attacking buildings or defending only injures troops, but attacking a player's city kills some of them. The Infirmary has no cap inside the battlefield. Empty it after you leave, because new injuries can kill troops while it is full." },
    ],
  },
  ev("alliance", "Alliance Championship", ["Dari wiki resmi. Trik mengatur jalurnya dari panduan pemain tahun 2025.", "From the official wiki. The lane trick comes from a 2025 player guide."], [
    b(["Pendaftaran", "Sign-up"], "Senin 00.00 sampai Selasa 23.00 UTC. Alliance butuh minimal 10 peserta.", "Monday 00:00 to Tuesday 23:00 UTC. An alliance needs at least 10 participants."),
    b(["Perang", "Battle"], "6 alliance bertanding dalam 5 ronde. Tiap ronde terdiri dari 11 jam persiapan dan 1 jam perang, selesai Jumat 12.00 UTC.", "6 alliances play 5 rounds. Each round is 11 hours of preparation and 1 hour of battle, ending on Friday at 12:00 UTC."),
    b(["Rasio pasukan", "Troop ratio"], "50% Infantry, 20% Lancer, dan 30% Marksman.", "50% Infantry, 20% Lancers and 30% Marksmen."),
    b(["Bonus saat mendaftar", "Buffs when signing up"], "Skor dihitung dengan bonus yang aktif saat kamu mendaftar. Jangan mendaftar ulang tanpa bonus itu.", "Your score uses the buffs that are active when you register. Do not register again without them."),
    b(["Mengatur jalur", "Setting the lanes"], "Hanya 20 terkuat per jalur yang bertarung, jadi taruh 40 orang terkuat di 2 jalur. Semua bisa mendaftar di jalur tengah dulu, lalu R4 memindahkan setelah lawan diketahui.", "Only the 20 strongest per lane fight, so put your 40 strongest in 2 lanes. Everyone can sign up in the middle first, then R4 moves them once the opponents are known."),
    b(["Patung", "Statue"], "Tersedia mulai tier Silver III.", "Available from tier Silver III."),
  ]),
  ev("alliance", "Alliance Mobilization", WIKI, [
    b(["Tier", "Tiers"], "Rookie, Junior, Senior, Elite, dan Legendary. 3 alliance teratas naik dan 3 terbawah turun.", "Rookie, Junior, Senior, Elite and Legendary. The top 3 alliances move up and the bottom 3 move down."),
    b(["Pilih misi", "Choosing missions"], "Misi bernilai 120% sampai 200%. Ungu lebih baik daripada biru, dan oranye paling tinggi.", "Missions are worth 120% to 200%. Purple beats blue, and orange is the best."),
    b(["Ganti misi", "Refreshing"], "R4 dan R5 bisa mengganti misi alliance tiap 30 menit.", "R4 and R5 can refresh alliance missions every 30 minutes."),
    b("Custom Mission Voucher", "Memberi misi 200% kalau hari itu kamu belum menyelesaikan misi, dan 120% kalau sudah.", "Gives a 200% mission if you have not finished one that day, and 120% if you have."),
    b(["Pact Shop, sejak 21 Desember 2026", "Pact Shop, since 21 December 2026"], "Tiap 1 poin pribadi memberi 1 Pact Sigil untuk ditukar hadiah. Habiskan sebelum event ditutup, karena sisanya diubah menjadi resource.", "Every 1 personal point gives 1 Pact Sigil to trade for rewards. Spend them before the event closes, because leftovers turn into resources."),
  ]),
  ev("alliance", "Mercenary Prestige", WIKI, [
    b(["Tingkat", "Tiers"], "Champions, Epic, Legends, dan Fearless, masing-masing Easy, Normal, Hard, Nightmare, dan Insane.", "Champions, Epic, Legends and Fearless, each with Easy, Normal, Hard, Nightmare and Insane."),
    b(["Membuka tingkat berikutnya", "Unlocking the next one"], "Kalahkan semua 25 Mercenary di tingkat sekarang, lalu pilih yang lebih sulit di event berikutnya.", "Defeat all 25 Mercenaries on the current one, then pick a harder one at the next event."),
    b("Stamina", "Scout 15, serangan sendiri 10 (8 dengan Gina bintang 4), dan rally 25 (20 dengan Gina).", "Scouting costs 15, a solo attack 10 (8 with a 4-star Gina), and a rally 25 (20 with Gina)."),
    b(["Cara paling hemat", "Cheapest way"], "5 bantuan gratis dan 20 serangan sendiri: 575 Stamina, atau 535 dengan Gina. Semuanya lewat rally menghabiskan 1.000.", "5 free help requests and 20 solo attacks: 575 Stamina, or 535 with Gina. Doing everything by rally costs 1,000."),
    b(["Melawan Captain", "Fighting the Captain"], "R4 atau R5 yang memanggilnya, dan hanya bisa dikalahkan sekali per event. Sepakati jamnya, lalu serang dengan 1 pasukan dulu supaya semua sempat memukul.", "An R4 or R5 summons it, and it can only be beaten once per event. Agree on a time, then hit it with 1 troop first so everyone lands a hit."),
  ]),
  ev("alliance", "Brothers in Arms", WIKI, [
    b(["Cara dapat poin", "How to score"], "Dari pasukan lawan yang kamu kalahkan dan pasukanmu yang jatuh. Pasukan Lv. 11 bernilai 15 poin, Lv. 10 bernilai 13, Lv. 1 cuma 1.", "From enemy troops you beat and troops you lose. An Lv. 11 troop is worth 15 points, Lv. 10 is worth 13, and Lv. 1 only 1."),
    b(["Kalau seranganmu gagal", "If your attack fails"], "35% pasukan mati, 10% luka berat, dan 55% luka ringan.", "35% of the troops die, 10% are injured and 55% are lightly injured."),
    b(["Kalau pertahananmu gagal", "If your defense fails"], "35% luka berat dan 65% luka ringan. Tidak ada yang mati selama Infirmary cukup.", "35% are injured and 65% lightly injured. None die as long as your Infirmary has room."),
    b(["Aman dari serangan", "Staying safe"], "Pakai Shield dan jangan gathering di sekitar 00.00 UTC hari Jumat. Banyak state punya aturan damai sendiri, jadi tanya alliance kamu.", "Use a Shield and avoid gathering around 00:00 UTC on Friday. Many states have their own truce rules, so ask your alliance."),
  ]),
  // ---- hadiah ----
  ev("hadiah", "Lucky Wheel", WIKI, [
    b(["Harga", "Price"], "1.500 Gems sekali putar atau 13.500 untuk 10 putaran. Ada 1 tiket gratis per hari dan batasnya 150 putaran per hari.", "1,500 Gems per spin or 13,500 for 10. You get 1 free ticket a day, and the limit is 150 spins a day."),
    b(["Hadiah pasti", "Guaranteed shards"], "5, 10, 20, 30, dan 50 shard di putaran ke-5, 15, 35, 70, dan 120.", "5, 10, 20, 30 and 50 shards at spin 5, 15, 35, 70 and 120."),
    b(["Rata-rata", "Average"], "Sekitar 180 shard dari 120 putaran, jadi hero bintang 5 butuh sekitar 6 event.", "About 180 shards from 120 spins, so a 5-star hero takes about 6 events."),
    b(["Kapan memutar", "When to spin"], "Hari 2 atau 3 SvS dan King of Icefield, karena tiap putaran juga memberi poin di sana.", "Day 2 or 3 of SvS and King of Icefield, because every spin also scores there."),
    b(["Pilihan hero", "Hero choice"], "Hero event sekarang dan 2 event sebelumnya bisa dipilih sejak update Desember 2025.", "Since the December 2025 update you can pick the current hero or those of the previous 2 events."),
  ]),
  ev("hadiah", "Hall of Heroes", WIKI, [
    b(["Gratis", "Free"], "100 Gems per hari dan 1 Mark of Valor per event.", "100 Gems a day and 1 Mark of Valor per event."),
    b("Mark of Valor", "Bisa dibeli seharga 150 Gems, sampai 99 per event. Tidak kedaluwarsa, tapi hanya bisa dibeli untuk generasi yang sedang berjalan.", "Costs 150 Gems, up to 99 per event. It never expires, but you can only buy it for the current generation."),
    b(["Widget hero lama", "Older hero widgets"], "Peti widget generasi sebelumnya seharga 18 Mark, lalu 2 lebih murah tiap mundur satu generasi, paling murah 10.", "A widget chest from the previous generation costs 18 Marks, 2 fewer for each older generation, down to 10."),
  ]),
  ev("hadiah", ["Hero's Mission dan Gina's Revenge", "Hero's Mission and Gina's Revenge"], ["Hero's Mission dari wiki resmi, Gina's Revenge dari panduan pemain tahun 2024.", "Hero's Mission from the official wiki, Gina's Revenge from a 2024 player guide."], [
    b("Gina's Revenge", "Untuk state sampai Gen 3. Panggil dan kalahkan 10 Berserk Cryptid lewat rally dalam 3 hari.", "For states up to Gen 3. Summon and beat 10 Berserk Cryptids by rally within 3 days."),
    b("Hero's Mission", "Menggantikannya mulai Gen 4. Kumpulkan Scattered Parts dari Beast untuk memanggil Reaper.", "Replaces it from Gen 4. Collect Scattered Parts from beasts to summon Reapers."),
    b(["Hadiah shard", "Shard rewards"], "1, 2, 2, 2, dan 3 shard Mythic setelah mengalahkan 1, 3, 5, 7, dan 10 Reaper.", "1, 2, 2, 2 and 3 Mythic Shards after beating 1, 3, 5, 7 and 10 Reapers."),
    b(["Ikut rally teman", "Joining rallies"], "Hadiah bantuan sampai 50 kali per hari.", "Help rewards up to 50 times a day."),
    b(["Sisa bahan", "Leftovers"], "Scattered Parts tersimpan untuk event berikutnya.", "Scattered Parts are kept for the next event."),
  ]),
  ev("hadiah", "Mia's Fortune Hut", ["Aturannya dari wiki resmi. Hitungan Token dari simulasi pemain, Juli 2026.", "Rules from the official wiki. The Token math comes from a player simulation, July 2026."], [
    b(["Cara main", "How to play"], "Ada 10 bola dan satu berisi Wish Reward pilihanmu. Harga membuka bola naik dari 1 sampai 25 Token.", "There are 10 orbs and one holds the Wish Reward you picked. The price per orb rises from 1 to 25 Tokens."),
    b(["Token gratis", "Free Tokens"], "Sampai 23 per hari: 22 dari Daily Activity Chest dan 1 dari shop event.", "Up to 23 a day: 22 from Daily Activity Chests and 1 from the event shop."),
    b(["Reset atau lanjut", "Reset or keep going"], "Simulasi pemain: terus membuka butuh rata-rata 67 Token per Wish Reward, reset setelah 6 bola butuh 138. Wiki masih menyarankan reset setelah 6.", "Player simulation: opening on takes 67 Tokens per Wish Reward on average, resetting after 6 orbs takes 138. The wiki still suggests resetting after 6."),
    b(["Hadiah jumlah buka", "Milestones"], "Di 20, 100, 250, dan 750 bola.", "At 20, 100, 250 and 750 orbs."),
  ]),
  ev("hadiah", "Crystal Reactivation", WIKI, [
    b(["Cara dapat Ember", "How to get Embers"], "Belanjakan 500 Gems (15 kali), habiskan 10 Stamina (5 kali), atau gathering 5 juta resource (5 kali).", "Spend 500 Gems (15 times), use 10 Stamina (5 times), or gather 5 million resources (5 times)."),
    b(["Harga peti", "Chest prices"], "Common 4 Ember, Uncommon 50, Rare 100, Epic 200, Mythic 500, dan Lucky 50 mulai FC 4.", "Common 4 Embers, Uncommon 50, Rare 100, Epic 200, Mythic 500, and Lucky 50 from FC 4."),
    b(["Sisa Ember", "Leftover Embers"], "Tersimpan di Backpack untuk event berikutnya, jadi bisa ditabung untuk peti besar.", "They stay in your Backpack for the next event, so you can save up for a big chest."),
  ]),
  ev("hadiah", "Flame and Fangs", WIKI, [
    b("Core", "Tiap Fire Beast memberi 10 dan tiap misi Intel memberi 1.", "Each Fire Beast gives 10 and each Intel mission gives 1."),
    b(["Trik Intel", "Intel trick"], "Selesaikan Intel jam 08.00 UTC sehari sebelumnya, tapi ambil hadiahnya setelah event mulai. Totalnya naik dari 168 menjadi 184.", "Finish the 08:00 UTC Intel the day before but claim it after the event starts. That lifts the total from 168 to 184."),
    b(["Sisa Core", "Leftover Cores"], "Ada satu hari tambahan untuk menukar. Setelah itu tiap Core menjadi 10.000 Meat.", "You get one extra day to exchange. After that each Core becomes 10,000 Meat."),
  ]),
  ev("hadiah", "Treasure Hunter", ["Dari wiki resmi. Rata-rata dan jumlah Pickaxe gratis dari panduan pemain tahun 2025.", "From the official wiki. The averages and free Pickaxe count come from a 2025 player guide."], [
    b(["Hadiah pasti", "Guaranteed find"], "Ultimate Treasure pasti ketemu di galian ke-14 di lantai biasa dan ke-22 di lantai supreme.", "The Ultimate Treasure is guaranteed by dig 14 on common floors and dig 22 on supreme floors."),
    b(["Rata-rata", "Average"], "Sekitar 13 galian di lantai biasa dan 16 di supreme, yaitu tiap kelipatan 5.", "About 13 digs on common floors and 16 on supreme ones, which are every multiple of 5."),
    b("Pickaxe", "16 gratis per hari dari misi: 5 dari Polar Terror, 5 dari kontribusi alliance, dan 6 dari menaikkan 30.000 power lewat latihan.", "16 free a day from missions: 5 from a Polar Terror, 5 from alliance contributions and 6 from training 30,000 power."),
    b(["Kapan berhenti", "When to stop"], "Setelah lantai kelipatan 5. Sisa Pickaxe terbawa ke event berikutnya.", "After a multiple of 5. Leftover Pickaxes carry over to the next event."),
  ]),
  ev("hadiah", "Fishing Tournament", WIKI, [
    b(["Kesempatan", "Attempts"], "Bertambah 1 tiap 3 jam, dan ada 1 peta Frost Prospect gratis per hari.", "You gain 1 every 3 hours, plus 1 free Frost Prospect map a day."),
    b(["Urutan upgrade", "Upgrade order"], "Line dan Hook dulu, baru Sinker. Semuanya sampai Lv. 10.", "Line and Hook first, then the Sinker. All of them go up to Lv. 10."),
    b(["Barang bantuan", "Helper items"], "300 Gems per buah. Yang tidak dipakai tersimpan untuk event berikutnya.", "300 Gems each. Anything you do not use is kept for the next event."),
    b(["Baru, 21 Desember 2026", "New, 21 December 2026"], "Sejak Fire Crystal Age ada 10x Power Cast dan alat langsung level maksimal. Mulai Gen 3, Fast Fishing menyelesaikan tahap seketika dengan Bait atau Treasure Chart.", "From the Fire Crystal Age you get the 10x Power Cast and gear at max level. From Gen 3, Fast Fishing completes stages instantly with Bait or Treasure Charts."),
  ]),
  ev("hadiah", "Snowbusters", WIKI, [
    b("Fuel", "Terisi 12 tiap 5 menit. Coal yang tersisa di akhir level berubah menjadi Fuel.", "Refills by 12 every 5 minutes. Coal left at the end of a level turns into Fuel."),
    b(["Prioritas", "Priority"], "Selamatkan Survivor dulu, karena masing-masing memperlebar jangkauan alatmu.", "Rescue Survivors first, because each one widens your weapon's range."),
    b(["Menutup level", "Finishing a level"], "Setelah 95% salju bersih, Rocket menyapu sisanya.", "Once 95% of the snow is cleared, a Rocket sweeps up the rest."),
    b(["Kalau tumbang", "If you go down"], "Semua Coal jatuh dan hanya 90% yang bisa diambil lagi.", "You drop all your Coal and can only recover 90%."),
    b(["Pasangan item", "Item pairs"], "Super Snowbuster dengan Infini-Fuel, Rocket dengan Ultra Magnet, dan Portable Snowshield dengan Medkit.", "Super Snowbuster with Infini-Fuel, Rocket with Ultra Magnet, and Portable Snowshield with Medkit."),
  ]),
  // ---- mode ----
  ev("mode", "The Labyrinth", WIKI, [
    b(["Senin dan Selasa", "Monday and Tuesday"], "Land of Heroes, memakai stat hero, Hero Gear, dan Exclusive Gear.", "Land of Heroes, using hero, Hero Gear and Exclusive Gear stats."),
    b(["Rabu dan Kamis", "Wednesday and Thursday"], "Cave of Monsters untuk pet, dan Charm Mine untuk Chief Charm mulai Furnace Lv. 25.", "Cave of Monsters for pets, and Charm Mine for Chief Charms from Furnace Lv. 25."),
    b(["Jumat dan Sabtu", "Friday and Saturday"], "Research Center untuk riset, dan Gear Forge untuk Chief Gear mulai Furnace Lv. 22.", "Research Center for tech, and Gear Forge for Chief Gear from Furnace Lv. 22."),
    b(["Minggu", "Sunday"], "Gaia Heart. Semua stat dihitung dan kamu memakai pasukan sendiri, tanpa korban.", "Gaia Heart. All stats count and you use your own troops, with no losses."),
    b(["Kesempatan", "Attempts"], "5 per zona per hari, kembali penuh jam 00.00 UTC.", "5 per zone per day, refilled at 00:00 UTC."),
    b("Raid", "Terbuka setelah stage 1 sampai 10. Progres diulang tiap Senin, jadi stage lama bisa di-raid lagi untuk hadiah.", "Unlocks after stages 1 to 10. Progress resets every Monday, so you can raid old stages again for rewards."),
  ]),
  ev("mode", "Wild Brawl", ["Dari panduan pemain Maret 2026 di Discord resminya. Jumlah kesempatannya mengikuti update 30 Juli 2026.", "From a March 2026 player guide on the official Discord. The number of attempts follows the 30 July 2026 update."], [
    b(["Pertandingan", "Match"], "10 pemain saling melawan selama 10 menit. Event berlangsung 2 hari dengan 4 sesi pencarian lawan per hari, masing-masing 2 jam.", "10 players fight each other for 10 minutes. The event lasts 2 days with 4 matchmaking sessions a day, 2 hours each."),
    b(["Kesempatan", "Attempts"], "10 per event.", "10 per event."),
    b(["Bangunan", "Buildings"], "1 Twilight Citadel dan 3 Boulder Fortress. Tahan 10 detik untuk menguasainya. Citadel memberi poin paling banyak.", "1 Twilight Citadel and 3 Boulder Fortresses. Hold one for 10 seconds to capture it. The Citadel gives the most points."),
    b(["Bantuan dari udara", "Airdrops"], "Turun di tengah peta mulai menit 1:30, lalu tiap 2 menit.", "They land in the middle of the map from 1:30, then every 2 minutes."),
    b("Destroyer Rocket", "Melukai 30.000 pasukan di kota atau bangunan lawan.", "Severely injures 30,000 troops in an enemy city or building."),
    b("Frost Bomb", "Lawan tidak bisa mengirim pasukan selama 10 detik.", "Stops an enemy city from sending troops for 10 seconds."),
    b("Battlefield Medkit", "Menyembuhkan 30% pasukan di Infirmary, sampai 500.000.", "Heals 30% of the troops in your Infirmary, up to 500,000."),
    b("Smoke Bomb", "Kotamu tidak terlihat selama 20 detik. Hilang begitu kamu mengirim pasukan.", "Hides your city for 20 seconds. It ends when you send troops."),
  ]),
  ev("mode", "Icefire Warhymn League", WIKI, [
    b(["Senin dan Selasa", "Monday and Tuesday"], "Pendaftaran. Atur 3 formasi dengan hero dan pasukan. Tidak ada pasukan yang mati selama liga.", "Registration. Set 3 formations with heroes and troops. No troops die during the league."),
    b(["Rabu", "Wednesday"], "Kualifikasi, sampai 10 ronde antara 12.00 dan 21.00 UTC. Kalah 3 kali berarti gugur, dan 64 teratas tiap zona lolos.", "Qualifier, up to 10 rounds between 12:00 and 21:00 UTC. You are out after 3 defeats, and the top 64 in each zone advance."),
    b(["Kamis", "Thursday"], "Babak gugur jam 10.00, 16.00, dan 22.00 UTC. Yang menang 2 dari 3 pertandingan lolos, sampai tersisa 8 pemain.", "Elimination at 10:00, 16:00 and 22:00 UTC. Win 2 of 3 matches to advance, until 8 players remain."),
    b(["Jumat dan Sabtu", "Friday and Saturday"], "Final jam 11.00 dan 23.00 UTC hari Jumat, lalu 11.00 UTC hari Sabtu.", "Finals at 11:00 and 23:00 UTC on Friday, then 11:00 UTC on Saturday."),
    b(["Tebak pemenang", "Predictions"], "Tebakan benar mengembalikan 2 kali Warhymn Testament yang dipakai. Tebakan salah dikembalikan utuh, jadi tidak ada ruginya.", "A correct prediction pays 2 times the Warhymn Testaments used. A wrong one is refunded in full, so there is nothing to lose."),
  ]),
  ev("mode", "Tundra Arms League", ["Dari wiki resmi. Batas tebakannya dari pengumuman 8 Oktober 2025.", "From the official wiki. The prediction limits come from the announcement of 8 October 2025."], [
    b(["Bentuknya", "Format"], "Versi turnamen dari Foundry Battle selama 18 hari, untuk 64 Legion terkuat di tiap zona.", "An 18-day tournament version of Foundry Battle for the 64 strongest Legions in each zone."),
    b(["Peserta", "Participants"], "30 petarung dan 20 cadangan. Pemain dari alliance lain di state yang sama boleh ikut.", "30 combatants and 20 substitutes. Players from other alliances in the same state can join."),
    b(["Poin selisih", "Net points"], "Selisih poin dengan lawan ikut menentukan peringkat akhir, jadi kejar poin sampai akhir walau sudah unggul.", "The point difference counts toward the final ranking, so keep scoring even when you are ahead."),
    b(["Tebak pemenang", "Predictions"], "Maksimal 3 pertandingan per ronde dan 10.000 Match Stake per pertandingan. Tebakan benar mengembalikan 2 kali lipat.", "At most 3 matches per round and 10,000 Match Stakes per match. A correct prediction pays back 2 times."),
  ]),
];

// Tabel rasio pasukan di halaman Panduan (panduan pemain #guide_submission, 25 Juli 2026).
export const PVP = {
  judul: { id: "Hero dan rasio pasukan untuk PvP, Gen 4 sampai 10", en: "PvP heroes and troop ratios, Gen 4 to 10" },
  ket: { id: "Saran pemain di Discord resminya, Juli 2026. Rasionya Infantry/Lancer/Marksman dalam persen. Sampai Gen 3, 50/20/30 sudah cukup.", en: "Player advice on the official Discord, July 2026. Ratios are Infantry/Lancer/Marksman in percent. Up to Gen 3, 50/20/30 is enough." },
  kolom: { id: ["Gen", "Menyerang", "Rasio", "Bertahan", "Rasio"], en: ["Gen", "Attack", "Ratio", "Defense", "Ratio"] },
  ikon: { url: potret, kolom: [1, 3] },
  data: [
    ["4", "Jeronimo, Reina, Greg", "60/40/0", "Ahmose, Molly, Lynn", "58/4/38"],
    ["5", "Hector, Norah, Greg", "60/40/0", "Hector, Norah, Lynn", "60/40/0"],
    ["6", "Wu Ming, Renee, Greg", "60/40/0", "Wu Ming, Norah, Wayne", "60/40/0"],
    ["7", "Edith, Gordon, Greg", "60/40/0", "Edith, Norah, Bradley", "60/40/0"],
    ["8", "Gatot, Gordon, Bradley", "60/40/0", "Gatot, Sonya, Bradley", "60/40/0"],
    ["9", "Magnus, Mia, Hendrik", "48/4/48", "Gatot, Molly, Xura", "58/4/38"],
    ["10", "Gregory, Mia, Blanchette", "48/4/48", "Gregory, Molly, Xura", "58/4/38"],
  ],
};
