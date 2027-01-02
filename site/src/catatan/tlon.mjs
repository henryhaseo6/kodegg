// Catatan KodeGG untuk The Legend of Neverland (Global). Versi 1.19–1.48 di tlon-versi.mjs, riwayat banner Flower Fairy di tlon-fairy.mjs. Bahan: channel #important, #update-patch-note,
// #developer-feedback, #faq, #verified-guide, #event & #random-giveaway di Discord resminya (disalin
// pemilik situs 18 Des 2026), plus data kode kita (worker/src/riwayat-tlon.mjs). Nama mode, item, skill,
// dan angka verbatim. Tak ada yang diuji di dalam game. Ketersediaan di App Store Indonesia dicek 18 Des
// 2026 lewat iTunes Lookup: yang ada com.gameark.lonsea, sedangkan com.arkgames.tlonglobal tidak ada.
import { FAIRY, POOL, potret, SEASON } from "./tlon-fairy.mjs";
import { bergambar, VERSI_LAMA } from "./tlon-versi.mjs";

export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: { id: "Class, Fitur per Level & Flower Fairy", en: "Classes, Level Unlocks & Flower Fairies" },
    update: {
      id: "Semua versi The Legend of Neverland sejak v1.19 pada Oktober 2022, diringkas dari catatan update resminya. Setelah versi besar, developer biasanya menambah perbaikan kecil tiap Selasa.",
      en: "Every version of The Legend of Neverland since v1.19 in October 2022, summarised from the official update notes. After a major version, the developer usually ships small fixes every Tuesday.",
    },
    panduan: {
      id: "Fitur apa yang terbuka di level berapa, beda tiap class, dan Flower Fairy mana yang ada di Link Pool.",
      en: "Which features open at which level, how the classes differ, and which Flower Fairies are in the Link Pools.",
    },
  },
  diperbarui: "2026-12-31T10:24:00Z",
  // Gambar utama dari App Store (21 Des 2026).
  gambarAtas: { src: "/assets/catatan/tlon-atas.webp", besar: "/assets/catatan/tlon-atas-1200.webp", lebar: 768, tinggi: 355 },
  gambarMilik: "ArkGames",
  ringkas: {
    id: "The Legend of Neverland adalah MMORPG bergaya anime dari ArkGames, dengan Flower Fairy sebagai teman bertarung. Kodenya dibagikan developer di Discord resmi versi Global, paling sering saat hari raya, dan isinya biasanya dye, Sapphires, atau kartu link. Sejak September 2022 tercatat 108 kode resmi di halaman ini.",
    en: "The Legend of Neverland is an anime-style MMORPG by ArkGames where Flower Fairies fight alongside you. The developer shares codes on the official Discord of the Global version, mostly around holidays, and they usually give dyes, Sapphires or link cards. This page has 108 official codes on record since September 2022.",
  },
  mendatang: [
    {
      // "server time" berbeda tiap region; batasnya dilonggarkan sampai region paling barat selesai.
      sampai: "2027-01-02T08:00:00Z",
      id: ["Banner Delphinium kembali, 29 Desember sampai 1 Januari", "Flower Fairy elemen Wind ini terakhir muncul akhir November. Mulai pukul 05.00 dan selesai pukul 23.59 waktu server. Event-nya tidak ada di semua server, jadi cek halaman event di dalam game."],
      en: ["Delphinium's banner is back, 29 December to 1 January", "This Wind Flower Fairy last appeared in late November. It starts at 05:00 and ends at 23:59 server time. The event is not on every server, so check the event page in the game."],
    },
    {
      sampai: "2027-01-01T08:00:00Z",
      id: ["Wind Flower Fairy Selection Pool sampai 31 Desember", "Pilih Almond Blossom, Tranquil Balloon Flower, Edelweiss, Soapberry, atau Spring Radiance - Camellia. Event ini juga tidak ada di semua server."],
      en: ["The Wind Flower Fairy Selection Pool runs until 31 December", "Choose Almond Blossom, Tranquil Balloon Flower, Edelweiss, Soapberry or Spring Radiance - Camellia. This event is not on every server either."],
    },
    {
      sampai: "2026-12-25T08:00:00Z",
      gambar: { src: "/assets/catatan/tlon-borage.webp", lebar: 768, tinggi: 459, milik: "ArkGames", id: "Banner resmi Flower Fairy Borage di The Legend of Neverland", en: "Official banner for the Flower Fairy Borage in The Legend of Neverland" },
      id: ["Banner Borage kembali, 21 sampai 24 Desember", "Flower Fairy elemen Water ini terakhir muncul Agustus. Event-nya tidak ada di semua server, jadi cek halaman event di dalam game."],
      en: ["Borage's banner is back, 21 to 24 December", "This Water Flower Fairy last appeared in August. The event is not on every server, so check the event page in the game."],
    },
    {
      sampai: "2026-12-25T07:59:00Z",
      id: ["Holy Flower Fairy Selection Pool sampai 24 Desember", "Pilih Scarlet Bloom, Nightshade, Peony, atau Poinsettia. Poinsettia baru debut 1 Desember."],
      en: ["The Holy Flower Fairy Selection Pool runs until 24 December", "Choose Scarlet Bloom, Nightshade, Peony or Poinsettia. Poinsettia only debuted on 1 December."],
    },
    {
      // "server time" berbeda tiap region; batasnya dilonggarkan sampai region paling barat selesai.
      sampai: "2026-12-27T08:00:00Z",
      gambar: { src: "/assets/catatan/tlon-orient-express.webp", lebar: 768, tinggi: 459, milik: "ArkGames", id: "Banner resmi mount Orient Express di The Legend of Neverland", en: "Official banner for the Orient Express mount in The Legend of Neverland" },
      id: ["Mount Orient Express kembali, 20 sampai 26 Desember", "Kereta uap yang bisa ditunggangi ini tersedia lagi sampai 26 Desember pukul 23.59 waktu server. Event-nya tidak ada di semua server, jadi cek halaman event di dalam game."],
      en: ["The Orient Express mount is back, 20 to 26 December", "This rideable steam train is available again until 26 December, 23:59 server time. The event is not on every server, so check the event page in the game."],
    },
    {
      sampai: "2027-01-01T00:00:00Z",
      id: ["Tukar kode Natal sebelum 31 Desember berakhir", "Empat kode Natal sebelumnya berlaku sampai 31 Januari, tapi XMAS2026 cuma sampai 31 Desember 2026. GOBBLE26 dari Thanksgiving habis di hari yang sama."],
      en: ["Redeem the Christmas code before 31 December ends", "The four earlier Christmas codes were valid until 31 January, but XMAS2026 only lasts until 31 December 2026. GOBBLE26 from Thanksgiving runs out on the same day."],
    },
    {
      sampai: "2027-01-16T00:00:00Z",
      id: ["Tukar kode Tahun Baru NY2027 sampai 15 Januari", "Kodenya keluar 31 Desember 2026. Keempat kode Tahun Baru sebelumnya berlaku sampai 31 Januari, tapi yang ini cuma sampai 15 Januari 2027."],
      en: ["Redeem the New Year code NY2027 by 15 January", "It came out on 31 December 2026. The four earlier New Year codes were valid until 31 January, but this one only lasts until 15 January 2027."],
    },
    {
      sampai: "2026-12-28T02:00:00Z",
      id: ["Lomba kostum Natal di Discord", "Kirim screenshot karaktermu dengan kostum Natal atau musim dingin ke channel chat-for-event di Discord resmi, lengkap dengan Character ID, Region, dan Server. 30 orang dipilih acak dari Discord dan Facebook untuk mendapat Foxglove Costume Set. Ditutup 28 Desember jam 09.00 WIB."],
      en: ["Christmas outfit event on Discord", "Post a screenshot of your character in a Christmas or winter outfit in the chat-for-event channel of the official Discord, with your Character ID, Region and Server. 30 people from Discord and Facebook are picked at random to win a Foxglove Costume Set. It closes on 28 December at 02:00 UTC."],
    },
  ],
  ejaan: [
    { kode: "NY2027", id: "huruf besar semua, diikuti angka 2027", en: "all capitals, followed by the number 2027" },
    { kode: "XMAS2026", id: "huruf besar semua, diikuti angka 2026", en: "all capitals, followed by the number 2026" },
    { kode: "GOBBLE26", id: "huruf besar semua, diikuti angka 26", en: "all capitals, followed by the number 26" },
  ],
  ditolak: {
    id: "Cek versi game yang terpasang. Kode di halaman ini dari Discord versi Global, yang servernya NA, EU, SA, dan EE. Di App Store Indonesia yang tersedia adalah aplikasi terpisah untuk Asia Tenggara, dan kami belum menemukan pengumuman bahwa kode Global berlaku di sana.",
    en: "Check which version of the game you have. The codes on this page come from the Discord of the Global version, which has NA, EU, SA and EE servers. Southeast Asia has a separate app, and we have not found any announcement saying that Global codes work there.",
  },
  // Halaman /karakter/ (lib/halaman-game.mjs).
  karakter: {
    topik: { id: "Riwayat Banner Flower Fairy & Season", en: "Flower Fairy Banner History & Seasons" },
    ket: {
      id: "Kapan 52 Flower Fairy terakhir dapat banner, isi Selection Pool tiap elemen, dan siapa yang debut di tiap Flower Fairy Season.",
      en: "When each of 52 Flower Fairies last had a banner, what is in every element's Selection Pool, and who debuted in each Flower Fairy Season.",
    },
    tabel: [
      {
        judul: { id: "Riwayat banner tiap Flower Fairy", en: "Banner history of every Flower Fairy" },
        ket: {
          id: "Dihitung dari pengumuman resmi server Global sejak Oktober 2022, urut dari yang terbaru. Yang paling sering kembali adalah Butterfly Orchid dan Snakeberry, masing-masing 10 kali. Kolom Tercatat sejak berisi debutnya di Flower Fairy Season, atau banner pertama yang kami temukan. Tidak semua event ada di semua server.",
          en: "Counted from the official Global announcements since October 2022, newest first. Butterfly Orchid and Snakeberry have come back most often, 10 times each. The Recorded since column has the Flower Fairy Season debut, or the first banner we found. Not every event runs on every server.",
        },
        kolom: { id: ["Flower Fairy", "Elemen", "Banner terakhir", "Kali", "Selection Pool terakhir", "Tercatat sejak"], en: ["Flower Fairy", "Element", "Last banner", "Times", "Last Selection Pool", "Recorded since"] },
        data: FAIRY, ikon: { url: potret, kolom: [0] },
      },
      {
        judul: { id: "Isi Selection Pool terakhir", en: "What was in the latest Selection Pools" },
        ket: {
          id: "Di pool ini kamu memilih sendiri Flower Fairy yang kamu mau. Holy ditulis dua kali karena isinya bergantian.",
          en: "In these pools you choose which Flower Fairy you want. Holy is listed twice because its line-up rotates.",
        },
        kolom: { id: ["Elemen", "Flower Fairy", "Tanggal"], en: ["Element", "Flower Fairies", "Dates"] },
        data: POOL, ikon: { url: potret, kolom: [1] },
      },
      {
        judul: { id: "Debut di Flower Fairy Season", en: "Flower Fairy Season debuts" },
        ket: {
          id: "Tiap season memperkenalkan satu Flower Fairy baru. Selama 2026 season-nya selalu mulai tanggal 1. Season yang tidak diumumkan namanya tidak ditulis.",
          en: "Each season introduces one new Flower Fairy. Throughout 2026 they have always started on the 1st. Seasons without a named announcement are left out.",
        },
        kolom: { id: ["Season", "Flower Fairy", "Mulai"], en: ["Season", "Flower Fairy", "Started"] },
        data: SEASON, ikon: { url: potret, kolom: [1] },
      },
    ],
    sumber: {
      url: "https://discord.gg/tlonglobal",
      id: ["Semuanya dari channel official-news di", "Discord resmi The Legend of Neverland"],
      en: ["All of it comes from the official-news channel on the", "official The Legend of Neverland Discord"],
    },
  },
  angka: [
    {
      soal: "kode",
      judul: { id: "Kapan kode baru biasanya keluar", en: "When new codes usually come out" },
      ket: { id: "Dari 108 pengumuman kode sejak September 2022. Ini pola tahun-tahun sebelumnya, bukan janji developer. Kode yang ditulis di sini sudah kedaluwarsa, kecuali yang ada di daftar aktif di atas.", en: "Based on 108 code announcements since September 2022. This is the pattern of past years, not a promise from the developer. The codes named here have expired, unless they are in the active list above." },
      baris: [
        { nama: { id: "Tahun Baru", en: "New Year" }, id: "Setiap tahun, 31 Desember atau 1 Januari: Year2023, Hi2024, NY2025, HNY2026, NY2027.", en: "Every year, on 31 December or 1 January: Year2023, Hi2024, NY2025, HNY2026, NY2027." },
        { nama: "Valentine", id: "Setiap tahun, 14 Februari: Love2023, LOVE4U, VLTN2025, AMORE26.", en: "Every year, on 14 February: Love2023, LOVE4U, VLTN2025, AMORE26." },
        { nama: { id: "Hari Perempuan", en: "Women's Day" }, id: "Setiap tahun, 8 Maret: Holi2023, HEROINES, QUEENLY, SHE2026.", en: "Every year, on 8 March: Holi2023, HEROINES, QUEENLY, SHE2026." },
        { nama: { id: "Paskah", en: "Easter" }, id: "Setiap tahun, akhir Maret sampai April: EASTER23, Bunnies, EASTRAY, B1W1DYE.", en: "Every year, between late March and April: EASTER23, Bunnies, EASTRAY, B1W1DYE." },
        { nama: { id: "Hari Buruh", en: "Labor Day" }, id: "Setiap tahun, 1 Mei: MayDay, LABOR24, WORK2025, HARDWORK.", en: "Every year, on 1 May: MayDay, LABOR24, WORK2025, HARDWORK." },
        { nama: { id: "Hari Anak", en: "Children's Day" }, id: "Setiap tahun, 1 Juni: HappyKid, KidJoy, CHILDFUN, KIDS0601.", en: "Every year, on 1 June: HappyKid, KidJoy, CHILDFUN, KIDS0601." },
        { nama: { id: "Ulang tahun game", en: "Game anniversary" }, id: "Setiap tahun, 8 September: OneYear, TLON2nd, Bloom3rd, TLON4th.", en: "Every year, on 8 September: OneYear, TLON2nd, Bloom3rd, TLON4th." },
        { nama: "Halloween", id: "Setiap tahun, 31 Oktober atau 1 November: BlackCat, Pumpkin, BOO2024, HAUNT25, EERIE26.", en: "Every year, on 31 October or 1 November: BlackCat, Pumpkin, BOO2024, HAUNT25, EERIE26." },
        { nama: "Thanksgiving", id: "Setiap tahun di akhir November: arigatou, TYVM2023, THANKU, CABALAFE, GOBBLE26.", en: "Every year in late November: arigatou, TYVM2023, THANKU, CABALAFE, GOBBLE26." },
        { nama: { id: "Natal", en: "Christmas" }, id: "Setiap tahun, 24 Desember: XmasGift, Xmas2023, Xmas2024, Santa25, XMAS2026.", en: "Every year, on 24 December: XmasGift, Xmas2023, Xmas2024, Santa25, XMAS2026." },
        { nama: { id: "Kolaborasi", en: "Collaborations" }, id: "Saat kolaborasi anime berjalan: FT100YQ, OVERLORD, OreRebe, bclover.", en: "While an anime collaboration is running: FT100YQ, OVERLORD, OreRebe, bclover." },
      ],
    },
    {
      judul: { id: "Kolaborasi anime", en: "Anime collaborations" },
      ket: { id: "Dari pengumuman resmi server Global. Karakternya bisa didapat dari Collaboration Companion Pool, dan kodenya biasanya ikut keluar.", en: "From the official Global announcements. The characters come from the Collaboration Companion Pool, and a code usually comes out too." },
      baris: [
        { nama: "Black Clover", id: "1 sampai 14 Mei 2026. Asta, Yuno, dan Noelle.", en: "1 to 14 May 2026. Asta, Yuno and Noelle." },
        { nama: "That Time I Got Reincarnated as a Slime", id: "Tiga kali: 1 sampai 14 Januari 2024, 1 sampai 14 Juli 2024, dan 1 sampai 8 Maret 2026. Rimuru, Milim, dan Diablo.", en: "Three times: 1 to 14 January 2024, 1 to 14 July 2024, and 1 to 8 March 2026. Rimuru, Milim and Diablo." },
        { nama: "Solo Leveling", id: "1 sampai 14 November 2025. Sung Jinwoo, Cha Hae-in, dan Lee Joohee.", en: "1 to 14 November 2025. Sung Jinwoo, Cha Hae-in and Lee Joohee." },
        { nama: "FAIRY TAIL: 100 YEARS QUEST", id: "Dua kali: 30 Oktober sampai 13 November 2024, dan 1 sampai 14 Agustus 2025. Natsu dan Erza.", en: "Twice: 30 October to 13 November 2024, and 1 to 14 August 2025. Natsu and Erza." },
        { nama: "OVERLORD", id: "1 sampai 15 Mei 2025. Ainz, Albedo, dan Shalltear.", en: "1 to 15 May 2025. Ainz, Albedo and Shalltear." },
      ],
    },
    {
      judul: { id: "Fitur yang terbuka menurut level", en: "Features unlocked by level" },
      ket: { id: "Dari catatan update resmi. Sejak v1.56 level maksimalnya 280.", en: "From the official update notes. The level cap has been 280 since v1.56." },
      baris: [
        { nama: "Lv.36", id: "Giant Dragon Isles, peta terbang dengan event pulau harian.", en: "Giant Dragon Isles, the flying map with daily island events." },
        { nama: "Lv.98", id: "Fantastic Fashion, lomba kostum yang dinilai sesama pemain.", en: "Fantastic Fashion, an outfit contest voted on by players." },
        { nama: "Lv.102", id: "Lord Trial di Elemental Realm. Perlu minimal 4 Flower Fairy Mythical dari elemen yang sama.", en: "Lord Trial in the Elemental Realm. You need at least 4 Mythical Flower Fairies of the matching element." },
        { nama: "Lv.120", id: "Supply Merchant di Trading Port. Daftar barang yang dicarinya berganti setiap hari jam 5:00.", en: "Supply Merchant at the Trading Port. The list of items he wants refreshes daily at 5:00." },
        { nama: "Lv.125", id: "Shrine Rivalry, pertarungan 1 lawan 1 dari Rabu sampai Jumat.", en: "Shrine Rivalry, 1 vs 1 battles from Wednesday to Friday." },
        { nama: "Lv.140", id: "Altar of Glory, perang guild lintas server setiap dua minggu.", en: "Altar of Glory, the cross-server guild battle held every two weeks." },
        { nama: "Lv.146", id: "Quest City of the Sun: A Promise Beyond Time.", en: "The City of the Sun quest, A Promise Beyond Time." },
        { nama: "Lv.150", id: "Flower Fairy Grafting. Elemen yang sama mengaktifkan 100% atributnya, elemen berbeda hanya 25%.", en: "Flower Fairy Grafting. A fairy of the same element activates 100% of the attributes, a different element only 25%." },
        { nama: "Lv.154", id: "Blossom Manor. Bangun kamar dan undang Flower Fairy untuk mendapat bonus atribut.", en: "Blossom Manor. Build rooms and invite Flower Fairies to gain attribute bonuses." },
      ],
    },
    {
      judul: { id: "Flower Fairy di Link Pool", en: "Flower Fairies in the Link Pools" },
      ket: { id: "Daftar yang ditambahkan sejak November 2024. Sejauh ini Flower Fairy masuk Elemental Link Pool dulu, lalu pindah ke Normal Link Pool sekitar 6 sampai 7 bulan kemudian.", en: "Fairies added since November 2024. So far they join the Elemental Link Pool first, then reach the Normal Link Pool about 6 to 7 months later." },
      baris: [
        { nama: "Normal Link Pool", id: "Rose, Viola, Dandelion, Daisy, Ixora, Lavender, Hyacinth, Foxglove, Hydrangea of Flames, Eichhornia, Edelweiss, Carnation, Winter Cherry, Blue Rose, Almond Blossom, Tulip.", en: "Rose, Viola, Dandelion, Daisy, Ixora, Lavender, Hyacinth, Foxglove, Hydrangea of Flames, Eichhornia, Edelweiss, Carnation, Winter Cherry, Blue Rose, Almond Blossom, Tulip." },
        { nama: "Elemental Link Pool", id: "Tambahan terakhir, 28 Juli 2026: Dahlia, Gardenia, Tranquil Balloon Flower, Disciplinary Officer Erythrina.", en: "Latest additions, 28 July 2026: Dahlia, Gardenia, Tranquil Balloon Flower, Disciplinary Officer Erythrina." },
      ],
    },
    {
      judul: { id: "Class dan perubahan terakhirnya", en: "Classes and their latest changes" },
      ket: { id: "Setiap class punya dua spesialisasi. Perubahannya diambil dari catatan update resmi.", en: "Each class has two specializations. The changes come from the official update notes." },
      baris: [
        { nama: "Warrior", id: "Berserker dan Gladiator. v1.54: selama Rage, durasi efek kontrol yang diterima Berserker berkurang 50%.", en: "Berserker and Gladiator. v1.54: while in Rage, control effects on Berserker last 50% less." },
        { nama: "Ranger", id: "Marksman dan Windchaser. v1.57: [Butterfly Effect] menambah ATK dan Break untuk sementara.", en: "Marksman and Windchaser. v1.57: [Butterfly Effect] raises ATK and Break for a short time." },
        { nama: "Scholar", id: "Judge dan Priest. v1.52: animasi penutup [EM Chain Strike] dipersingkat.", en: "Judge and Priest. v1.52: [EM Chain Strike] has a shorter ending animation." },
        { nama: "Craftsman", id: "Armorer dan Mechanician. v1.57: semua musuh di area [Nether Fire] menerima damage penuh.", en: "Armorer and Mechanician. v1.57: every enemy inside [Nether Fire] takes full damage." },
        { nama: "Lancer", id: "Dragon Knight dan Dragon Fighter. v1.57: [Dragon Roar] memberi kekebalan terhadap Pull, dan tujuan [Dragon Leap] bisa dipilih.", en: "Dragon Knight and Dragon Fighter. v1.57: [Dragon Roar] grants immunity to Pull, and you can choose where [Dragon Leap] lands." },
        { nama: "Ninja", id: "Blazing Owl dan Shadow Owl. v1.55: skill pasifnya bisa dinyalakan atau dimatikan di pengaturan Auto Battle.", en: "Blazing Owl and Shadow Owl. v1.55: its passive skill can be switched on or off in the Auto Battle settings." },
      ],
    },
  ],
  panduan: {
    ket: { id: "Ditulis pemain dan disetujui tim Discord resminya. Semuanya berbahasa Inggris.", en: "Written by players and approved by the team behind the official Discord." },
    daftar: [
      { nama: "Low Spenders FAQ", oleh: "KAE", waktu: "2025-11", url: "https://docs.google.com/document/d/e/2PACX-1vSPbdV-m1U0VMiRe1lXKi-3FQGRyf3n-l-1YFXJpq7zhV6Bi-0JPQUM7bBKuCHpYlK3lN-M0bzMO8Pa/pub", id: "panduan umum untuk pemain baru dan yang jarang top up", en: "a general guide for new players and low spenders" },
      { nama: "Class guide", oleh: "Aner, Dasha & Dahli", waktu: "2026-03", url: "https://docs.google.com/document/d/1-U6ZSE3fShNbpzBuubdcIFcIR_SdsYk9BKZlavSWouQ/edit", id: "cara kerja semua class dan urutan skill untuk PvE dan PvP", en: "how every class works, with skill rotations for PvE and PvP" },
      { nama: "Stats Overview", oleh: "Aner, Dahli & Dasha", waktu: "2026-02", url: "https://docs.google.com/document/d/1xxFBkybA5NauFda0PreyP24TYbzD1TwJ60wR6Pe2DzQ/edit", id: "arti setiap stat dan cara mendapatkannya", en: "what each stat does and how to get it" },
      { nama: "Anima System Guide", oleh: "Aner, Dahli & Dasha", waktu: "2026-11", url: "https://docs.google.com/document/d/1rsVwI00qZUy_sroC-ArhS4lD_CvFq1vsOZheWFufVeg/edit", id: "cara mencari bahan dan memakai Anima", en: "where to find the materials and how to use Animas" },
      { nama: "Blossom Manor", oleh: "Zeneria", waktu: "2026-08", url: "https://docs.google.com/spreadsheets/d/1ZUIguEpgWH5-qwnX9ncrR76jcP_Id6v0Vt9cn6XLkM0/edit", id: "perkembangan tiap kamar dan cara mengoptimalkannya", en: "room progression and how to optimise it" },
      { nama: "Flower Fairy Expedition Guide", oleh: "Aner", waktu: "2026-06", url: "https://docs.google.com/document/d/1V67o8zedsCxHhOShZaQckH3X0eFiCKYaQGJ3KKziXY4/edit", id: "panduan mode Flower Fairy Expedition", en: "a walk-through of the Flower Fairy Expedition mode" },
    ],
  },
  sumberUpdate: {
    url: "https://discord.gg/tlonglobal",
    id: ["Diringkas dari catatan update di", "Discord resmi The Legend of Neverland"],
    en: ["Summarised from the update notes on the", "official The Legend of Neverland Discord"],
  },
  update: [...[
    { waktu: "2026-12-01T08:00:00Z", kode: [], besar: true, rincian: {
        id: ["Remodel Stats Only di Inscription & Order mengacak ulang angka atribut memakai protection materials dan Cabala Tree Essence", "Will yang tersimpan di Will Preset tidak lagi muncul saat memilih bahan Attribute Reroll", "Cross-server Honor Ranking aktif di Elemental Realm selama Flower Fairy Season, dan quest season memakai ranking ini", "Flower Fairy Fragments di Bag bisa dikunci", "Batas level Thunder Soul Awakening naik ke Lv. 400", "Dragon Scale Research, Dragon Resonance, dan Dragon Scale Enchantment naik sampai Tier 16", "Dragon Territory bertambah sampai Floor 36, dan Dragon Soul Awakening sampai +16"],
        en: ["Remodel Stats Only in Inscription & Order rerolls attribute values using protection materials and Cabala Tree Essence", "Wills saved in a Will Preset no longer show up when you pick materials for Attribute Reroll", "Cross-server Honor Ranking opens in the Elemental Realm during a Flower Fairy Season, and season quests are based on it", "Flower Fairy Fragments in the Bag can be locked", "The Thunder Soul Awakening level cap rose to Lv. 400", "Dragon Scale Research, Dragon Resonance and Dragon Scale Enchantment now go up to Tier 16", "Dragon Territory goes up to Floor 36, and Dragon Soul Awakening up to +16"] },
      id: ["v1.60", "Inscription & Order mendapat Remodel Stats Only, yang mengacak ulang angka atributnya saja. Flower Fairy Fragments bisa dikunci supaya tidak terpakai, dan Dragon Territory bertambah sampai Floor 36."],
      en: ["v1.60", "Inscription & Order gained Remodel Stats Only, which rerolls just the values of the attributes. Flower Fairy Fragments can be locked so you do not use them by accident, and Dragon Territory now goes up to Floor 36."] },
    { waktu: "2026-10-27T08:00:00Z", kode: [], besar: true, rincian: {
        id: ["Wilds Sweep: mode terbatas waktu berisi 7 lantai, satu lantai terbuka tiap hari", "Hadiah boss tiap lantai dihitung dari total damage dalam batas waktunya", "Device Equipment yang dikumpulkan terbawa ke lantai berikutnya dan bisa digabung ke tier lebih tinggi", "Treasure Reconstruction: beberapa Treasure dengan kualitas sama menjadi satu Treasure pilihan", "Crystal Battlefield dibatasi 4 kali masuk per hari", "Gloomy Realm berkurang dari 10 lantai menjadi 3", "Guild Clown bisa dipanggil sampai 4 kali tambahan per minggu dengan Crusade Coins", "Hadiah Fashion Contest tidak lagi dibagikan menurut peringkat"],
        en: ["Wilds Sweep: a time-limited mode with 7 floors, one opening each day", "Each floor's boss reward depends on the total damage you deal within the time limit", "The Device Equipment you collect carries over to the next floor and can be combined into higher tiers", "Treasure Reconstruction: several Treasures of the same quality become one Treasure of your choice", "Crystal Battlefield is limited to 4 entries a day", "Gloomy Realm went from 10 floors down to 3", "The Guild Clown can be summoned up to 4 more times a week with Crusade Coins", "Fashion Contest rewards are no longer based on ranking"] },
      id: ["v1.59", "Beberapa Treasure bisa ditukar menjadi satu Treasure pilihan dengan kualitas yang sama. Crystal Battlefield dibatasi 4 kali masuk per hari, dan Gloomy Realm dipangkas dari 10 lantai menjadi 3."],
      en: ["v1.59", "Several Treasures can be turned into one Treasure of your choice with the same quality. Crystal Battlefield is limited to 4 entries a day, and Gloomy Realm went from 10 floors down to 3."] },
    { waktu: "2026-09-15T08:00:00Z", kode: [], besar: true, rincian: {
        id: ["Flower Fairy Season T berjalan dengan siklus tiga bulan, dan season pertamanya dimulai Oktober", "Mengumpulkan Flower Fairy memberi bahan gratis harian dan menaikkan Elemental Energy Bonus", "Anomaly Crisis: pakai Elemental Energy untuk mendapat T-tier Radiance Equipment dan Anima", "Flower Fairy Will ungu dan biru bisa diubah menjadi Enhancement Materials", "Auto Dismantle untuk Fate Card ungu ke bawah", "Disaster Crusade bisa dimulai dengan minimal 2 pemain", "Pemilik Crusade Ticket - Giant Boss bisa mengambil hadiahnya beberapa kali"],
        en: ["Flower Fairy Season T runs on a three-month cycle, with the first season starting in October", "Collecting Flower Fairies gives free daily materials and raises your Elemental Energy Bonus", "Anomaly Crisis: spend Elemental Energy to earn T-tier Radiance Equipment and Anima", "Purple and blue Flower Fairy Will can be turned into Enhancement Materials", "Auto Dismantle for Fate Cards of purple quality and below", "Disaster Crusade can be started with at least 2 players", "With a Crusade Ticket - Giant Boss you can claim the rewards several times"] },
      id: ["v1.58", "Flower Fairy Season T berjalan dengan siklus tiga bulan, bersama mode Anomaly Crisis yang memberi Radiance Equipment dan Anima. Fate Card ungu ke bawah bisa dibongkar otomatis, dan Disaster Crusade bisa dimulai berdua."],
      en: ["v1.58", "Flower Fairy Season T runs on a three-month cycle, together with the Anomaly Crisis mode that gives Radiance Equipment and Animas. Fate Cards of purple quality and below can be dismantled automatically, and two players are enough to start Disaster Crusade."] },
    { waktu: "2026-07-21T08:00:00Z", kode: [], besar: true, rincian: {
        id: ["Altar of Glory diadakan dua minggu sekali, dan pesertanya guild teratas dari tiap divisi Guild League lintas server", "Semua pemain Lv.140 ke atas di server yang diwakili mendapat Glory Rewards menurut peringkat akhirnya", "One-Tap Build Switching menyimpan Flower Fairy Formation, Flower Fairy Will, I&O, Skills, Crystals, dan Treasures", "Batas level Treasure naik ke Lv. 360", "Pindah otomatis ke Auto Battle kalau diam lebih dari 2 menit di Crystal Battlefield", "Flower Fairy Expedition hanya menerima satu Flower Fairy dengan nama yang sama", "Fitur terjemahan di Mail, dan Skip Animation untuk I&O Enhancement serta Fantasy Beast Breeding"],
        en: ["Altar of Glory is held every two weeks between the top guild of each cross-server Guild League division", "Every player at Lv.140 or above on a represented server gets Glory Rewards based on the final ranking", "One-Tap Build Switching stores Flower Fairy Formation, Flower Fairy Will, I&O, Skills, Crystals and Treasures", "The Treasure level cap rose to Lv. 360", "You switch to Auto Battle after being inactive for more than 2 minutes in Crystal Battlefield", "Flower Fairy Expedition accepts only one Flower Fairy of the same name", "A translation feature in Mail, and Skip Animation for I&O Enhancement and Fantasy Beast Breeding"] },
      id: ["v1.57", "Altar of Glory mempertemukan guild terkuat dari tiap grup server. Susunan build bisa disimpan dan diganti dengan sekali ketuk, dan batas level Treasure naik ke 360."],
      en: ["v1.57", "Altar of Glory pits the top guilds of each server group against each other. Builds can be saved and switched with one tap, and the Treasure level cap rose to 360."] },
    { waktu: "2026-06-16T08:00:00Z", kode: [], besar: true, rincian: {
        id: ["Blossom Manor terbuka di Lv.154: bangun kamar dan undang Flower Fairy untuk mendapat bonus atribut", "Kamar bisa dibongkar kapan saja dan semua bahannya kembali penuh", "Equipment dan God Bless Equipment Lv.260 dan Lv.270, beserta dungeon Ancient Ruins-nya", "Boss baru: Lv.260 Crimson Sakura Ronin dan Lv.270 Skeletal Dragon", "Batas Spirit Infusion naik ke 20", "Quick Battle di Elemental Illusion untuk pemain yang Combat Power-nya cukup", "Flower Fairy di mode PvP kebal selama 0.5 detik"],
        en: ["Blossom Manor opens at Lv.154: build rooms and invite Flower Fairies for attribute bonuses", "Rooms can be demolished at any time and every material is returned", "Lv.260 and Lv.270 Equipment and God Bless Equipment, with their Ancient Ruins dungeons", "New bosses: Lv.260 Crimson Sakura Ronin and Lv.270 Skeletal Dragon", "The Spirit Infusion cap rose to 20", "Quick Battle in Elemental Illusion for players with enough Combat Power", "Flower Fairy invincibility in PvP modes is now 0.5 seconds"] },
      id: ["v1.56", "Level maksimal naik ke 280 dan Blossom Manor dibuka. Ada 3 Red Treasure baru: Furcas' Silver Quill, Bifrons' Bone Quill, dan Foras' Quill."],
      en: ["v1.56", "The level cap rose to 280 and Blossom Manor opened. 3 new Red Treasures arrived: Furcas' Silver Quill, Bifrons' Bone Quill and Foras' Quill."] },
    { waktu: "2026-04-28T08:00:00Z", kode: [], besar: true,
      id: ["v1.55", "Quest City of the Sun dibuka. Fantasy Beast Magic Book bisa ditukar menjadi buku pilihan dengan kualitas yang sama, dan Inscription & Order oranye mendapat Blessing saat gagal di atas Lv.9."],
      en: ["v1.55", "The City of the Sun quest opened. Fantasy Beast Magic Books can be rebuilt into a book of your choice with the same quality, and orange Inscription & Order pieces gain Blessing when they fail above Lv.9."] },
    { waktu: "2026-03-24T08:00:00Z", kode: [], besar: true,
      id: ["v1.54", "Fantastic Fashion diperkenalkan, dan Dragon Realm Clash mendapat mode Six Nations Clash. Path of the Fire Sword bertambah sampai Floor 2200."],
      en: ["v1.54", "Fantastic Fashion was introduced, and Dragon Realm Clash gained the Six Nations Clash mode. Path of the Fire Sword now goes up to Floor 2200."] },
    { waktu: "2026-01-27T08:00:00Z", kode: [], besar: true,
      id: ["v1.53", "Realm Trial, mode PvE yang membuat semua karakter mulai dengan atribut dasar yang sama. Class-nya bebas dipilih."],
      en: ["v1.53", "Realm Trial, a PvE mode where every character starts with the same base attributes. You can pick any class."] },
    { waktu: "2025-12-16T08:00:00Z", kode: [], besar: true,
      id: ["v1.52", "Lewat Dual Radiance Bloom, Chestnut Rose, Camellia, Candock, dan Primrose bisa menjadi Flower Fairy dua elemen. Crystal Vein terbuka saat total level Crystal mencapai 250."],
      en: ["v1.52", "Through Dual Radiance Bloom, Chestnut Rose, Camellia, Candock and Primrose can become dual-element Flower Fairies. Crystal Vein unlocks once your Crystals reach a total of Lv.250."] },
    { waktu: "2025-11-20T08:00:00Z", kode: [], besar: true,
      id: ["v1.51", "Radiance Equipment dan Anima ditambahkan, bersama season lintas server Holy Realm Glory. Holy Realm Glory dihapus lagi pada Maret 2026."],
      en: ["v1.51", "Radiance Equipment and Animas were added along with the cross-server season Holy Realm Glory. Holy Realm Glory was removed again in March 2026."] },
    { waktu: "2025-09-25T08:00:00Z", kode: [], besar: true,
      id: ["v1.50", "Dragon Realm Clash, perebutan wilayah antar aliansi guild, dan Crystal Battlefield - Ranked Match."],
      en: ["v1.50", "Dragon Realm Clash, a fight for territory between guild alliances, and Crystal Battlefield - Ranked Match."] },
    { waktu: "2025-08-28T08:00:00Z", kode: [], besar: true,
      id: ["v1.49", "Mount mulai bisa terbang, bersamaan dengan dibukanya Giant Dragon Isles."],
      en: ["v1.49", "Mounts can fly, and the Giant Dragon Isles opened."] },
    { waktu: "2024-12-10T08:00:00Z", kode: [], besar: true,
      id: ["v1.42", "Fantasy Beast diperkenalkan. Sampai 6 Fantasy Beast bisa dibawa sekaligus."],
      en: ["v1.42", "Fantasy Beasts were introduced. You can deploy up to 6 of them at once."] },
    { waktu: "2024-09-03T10:00:00Z", kode: [], besar: true,
      id: ["v1.39", "Ninja menjadi class keenam, dan Flower Fairy Season dimulai."],
      en: ["v1.39", "Ninja became the sixth class, and Flower Fairy Season began."] },
    { waktu: "2023-11-21T03:56:00Z", kode: [],
      id: ["Versi PC", "Versi PC resmi dirilis, seminggu setelah v1.30 membawa class Lancer."],
      en: ["PC version", "The official PC version was released, a week after v1.30 added the Lancer class."] },
    { waktu: "2022-09-08T10:00:00Z", kode: [], besar: true,
      id: ["Rilis Global", "Game dibuka untuk semua negara di Android dan iOS."],
      en: ["Global release", "The game opened to all countries on Android and iOS."] },
  ], ...VERSI_LAMA].sort((a, b) => Date.parse(b.waktu) - Date.parse(a.waktu)).map(bergambar),
  lain: [
    {
      soal: "kode",
      id: ["Berapa lama kodenya berlaku", "Dari 92 kode yang masa berlakunya ditulis developer, 79 berakhir di akhir bulan, dan separuhnya bertahan lebih dari 30 hari. Kode kolaborasi lebih singkat: OVERLORD, OreRebe, dan bclover habis dalam 6 sampai 7 hari."],
      en: ["How long codes last", "Of the 92 codes with an official end date, 79 ended at the end of a month, and half lasted more than 30 days. Collaboration codes are shorter: OVERLORD, OreRebe and bclover ran out within 6 to 7 days."],
    },
    {
      soal: "kode",
      id: ["RiderVel pernah diisi ulang berkali-kali", "RiderVel memberi mount Velociraptor dan tidak punya masa berlaku, tapi jumlahnya terbatas. Developer mengumumkannya 20 kali antara September 2022 dan Maret 2025, dengan 500 sampai 5.000 mount setiap kali. Sekarang tercatat habis, tapi layak dicoba lagi kalau ada pengumuman baru."],
      en: ["RiderVel was refilled many times", "RiderVel gives the Velociraptor mount. It has no end date, but the number is limited. The developer announced it 20 times between September 2022 and March 2025, with 500 to 5,000 mounts each time. It is listed as used up now, but worth another try if a new announcement appears."],
    },
    {
      id: ["Karakter lama bisa terhapus", "Saat server digabung, karakter di bawah Lv.100 yang tidak login selama sebulan dan belum pernah melakukan pembelian akan dihapus. Kalau karaktermu tidak terlihat setelah penggabungan, ketuk Tap to change di layar judul, lalu My Characters."],
      en: ["Old characters can be deleted", "When servers merge, characters below Lv.100 that have not logged in for a month and never made a purchase are deleted. If you cannot find your character after a merge, tap Tap to change on the title screen, then My Characters."],
    },
    {
      soal: "update",
      id: ["Jadwal maintenance", "Maintenance rutin berlangsung setiap Selasa jam 05:00 sampai 05:15 waktu server. Kalau ada versi baru, semua server tutup dari jam 12 siang sampai 3 sore WIB."],
      en: ["Maintenance schedule", "Regular maintenance takes place every Tuesday from 05:00 to 05:15 server time. When a new version comes out, all servers close from 05:00 to 08:00 UTC."],
    },
    {
      id: ["Main di PC", "Versi PC hanya menerima akun ArkGames atau akun tamu. Kalau di HP kamu masuk lewat Google atau Facebook, ikat dulu akunnya ke akun ArkGames. Spesifikasi minimalnya RAM 10 GB dan GTX 550 Ti 2GB."],
      en: ["Playing on PC", "The PC version only accepts ArkGames or guest accounts. If you sign in with Google or Facebook on your phone, bind that account to an ArkGames account first. The minimum specs are 10 GB of RAM and a GTX 550 Ti 2GB."],
    },
    {
      id: ["Situs resmi dan wilayah", "Developer menyebut tlon.arkgames.com sebagai satu-satunya situs resminya dan memperingatkan soal situs tiruan. Sejak Agustus 2026 gamenya tidak tersedia di toko aplikasi Rusia, Belarus, Ukraina, Kuba, Iran, Suriah, dan Korea Utara."],
      en: ["Official site and regions", "The developer says tlon.arkgames.com is its only official website and has warned about imitations. Since August 2026 the game is not available in the app stores of Russia, Belarus, Ukraine, Cuba, Iran, Syria and North Korea."],
    },
    {
      id: ["Permintaan pemain yang ditolak developer", "Holy Realm Glory tidak akan kembali, dan warna animasi Lotus tidak akan bisa dipilih. Belum ada rencana untuk mengembalikan bintang yang sudah dipakai di Costume Ascension."],
      en: ["Player requests the developer turned down", "Holy Realm Glory will not return, and you will not be able to choose the colour of the Lotus animation. There are no plans to give back stars already spent on Costume Ascension."],
    },
  ],
  gambar: [],
};
