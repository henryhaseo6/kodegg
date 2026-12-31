// Catatan KodeGG untuk Towers of Fortune (Roblox, 900 Pixels). Bahan: #announcements, #sub-announcements, #codes, dan
// #update-log Discord resminya (25 Nov sampai 21 Des 2026, diekspor pemilik situs 21 Des 2026; kodenya di
// worker/src/pengumuman-manual.mjs), serta deskripsi, event, dan badge resminya di Roblox (API publik, 21 Des 2026).
//
// Mace diubah dua kali: nerf-nya dibatalkan di 2.1, lalu diubah lagi di 2.2. Yang ditulis di tabel cuma keadaan 2.2.
// Catatan lengkap Update 4 belum terbit ("Update log soon"), jadi isinya dari pengumuman dan deskripsi event resminya.
// 30 Des 2026: ditambah channel pertanyaan dan obrolan (ekspor 29 Des) untuk tiga halaman topik di towers-fortune-topik.mjs.
// Akhir season pass dihitung dari screenshot 1 Des 04.08 UTC ("Season ends in 30d 19h").
// Sengaja TIDAK ditulis: harga Robux, giveaway, turnamen berhadiah, dan urusan moderator. Tak ada yang diuji di dalam game.
import { topik } from "./towers-fortune-topik.mjs";
const t = (id, en) => ({ id, en });
/** [badge, syarat ID, syarat EN, pemain]. API badge resmi Roblox, 21 Des 2026. */
const BADGE = [
  ["Welcome to Towers of Fortune!", "Pertama kali masuk.", "Join the game once.", 6234694],
  ...[[5, 1513027], [10, 816993], [15, 576510], [20, 375030], [30, 187710], [40, 67184], [50, 20134]].map(([l, n]) => [`Level ${l}`, `Capai level ${l}.`, `Reach level ${l}.`, n]),
];
/** 6234694 → "6,2 juta" / "6.2 million"; 20134 → "20 ribu" / "20 thousand". */
const jumlah = (n, l) => (n >= 1e6 ? `${(Math.floor(n / 1e5) / 10).toLocaleString(l === "id" ? "id-ID" : "en-US")} ${l === "id" ? "juta" : "million"}` : `${Math.floor(n / 1e3)} ${l === "id" ? "ribu" : "thousand"}`);

export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: t("Class, Ranked & Cape", "Classes, Ranked & Capes"),
    update: t(
      "Semua update Towers of Fortune sejak November 2026: Spear dan Lumberjack, Ranked, Trident, Skin Packs, beserta kodenya.",
      "Every Towers of Fortune update since November 2026: Spear and Lumberjack, Ranked, Trident and Skin Packs, with the codes.",
    ),
    panduan: t(
      "Class terbaik, cara pakai Mace dan wind charge, SR untuk tiap rank di Ranked, dan syarat tiap cape.",
      "The best classes, how to use the Mace and wind charges, how much SR each rank needs, and how to get each cape.",
    ),
  },
  diperbarui: "2026-12-31T05:24:00Z",
  revisi: [
    { waktu: "2026-12-31T05:24:00Z", di: ["update"], id: "Dibetulkan: update yang direncanakan untuk 2 Januari batal. Developer menulis mungkin baru Sabtu pekan berikutnya.", en: "Corrected: the update planned for 2 January is off. The developer said maybe the Saturday of the following week." },
    { waktu: "2026-12-30T11:23:00Z", di: ["panduan"], id: "Tiga halaman topik baru membahas class terbaik, cara memakai Mace, wind charge, Trident, dan Spear, serta SR untuk tiap rank di Ranked.", en: "Three new topic pages cover the best classes, how to use the Mace, wind charges, Trident and Spear, and how much SR each Ranked rank needs." },
  ],
  ringkas: t(
    "Towers of Fortune adalah game bertahan hidup di Roblox dari 900 Pixels. Tiap pemain mulai di tiangnya sendiri, mendapat item acak tiap beberapa detik, lalu saling menjatuhkan sampai tersisa satu. Gamenya dibuat 25 Oktober 2026 dan sudah dikunjungi lebih dari 40 juta kali. Kodenya memberi coins, Lucky Spins, atau Class Spins.",
    "Towers of Fortune is a Roblox survival game by 900 Pixels. Everyone starts on their own pillar, gets a random item every few seconds, and fights until one player is left. The game was created on 25 October 2026 and has passed 40 million visits. Its codes give coins, Lucky Spins or Class Spins.",
  ),
  mendatang: [
    {
      sampai: "2027-01-02T00:00:00Z",
      id: ["Season 1 Ranked berakhir 1 Januari", "Hadiahnya mengikuti rank tertinggi yang pernah kamu capai di season ini. Sesudahnya SR semua pemain turun sebagian. Developer tidak menyebut jamnya."],
      en: ["Ranked Season 1 ends on 1 January", "Rewards follow the highest rank you reached this season. Everyone's SR then gets a soft reset. The developer has not given an hour."],
    },
  ],
  ejaan: [
    { kode: "RELEASE", id: "developer menulisnya dengan huruf besar semua", en: "the developer writes it in all capitals" },
    { kode: "BALANCE1", id: "ada angka 1 di belakang", en: "it ends with the number 1" },
  ],
  ditolak: t(
    "RANKED dan UPDATE3 habis 13 Desember pagi WIB, dan FIXES1 habis 1 Desember, sesuai batas waktu dari developer. MACENERF, Shutdown1, dan Shutdown2 beredar di situs lain, tapi tidak tercantum di channel kode resminya.",
    "RANKED and UPDATE3 ran out on 12 December and FIXES1 on 1 December, as the developer announced. MACENERF, Shutdown1 and Shutdown2 appear on other sites but are not listed in the official codes channel.",
  ),
  // Halaman topik di /panduan/<slug>/ (towers-fortune-topik.mjs).
  kelas: {
    topik: true,
    judul: t("Panduan per topik", "Guides by topic"),
    ket: t("Class, senjata, dan Ranked, masing-masing dengan gambar.", "Classes, weapons and Ranked, each with pictures."),
  },
  angka: [
    ...topik,
    {
      judul: t("Jawaban cepat", "Quick answers"),
      ket: t("Yang paling sering ditanyakan di Discord resminya.", "The most common questions on the official Discord."),
      baris: [
        { nama: t("Class terbaik apa?", "What is the best class?"), id: "Engineer untuk bertahan, Mace Wielder untuk menyerang. Itu dua class yang paling sering disebut pemain.", en: "Engineer for defence, Mace Wielder for attack. Those are the two that players name most.", kelas: "best-classes" },
        { nama: t("Bagaimana cara memakai wind charge?", "How do I use wind charges?"), id: "Lihat ke bawah sedikit ke depan, lari, lalu lompat dan klik kanan bersamaan.", en: "Look down and slightly forward, run, then jump and right click together.", kelas: "weapons-combat" },
        { nama: t("Bagaimana cara melawan Mace dan Bouncer?", "How do I beat Mace and Bouncer players?"), id: "Pasang block di belakang dan di sekelilingmu begitu ronde mulai, supaya kamu tidak terdorong jatuh.", en: "Place blocks behind and around you as soon as the round starts, so you can't be knocked off.", kelas: "weapons-combat" },
        { nama: t("Kenapa SR-ku turun padahal juara 2?", "Why did I lose SR in 2nd place?"), id: "Karena potongan High Rank, yang diambil tiap ronde di rank tinggi.", en: "That is the High Rank deduction, which is taken every round at high ranks.", kelas: "ranked" },
        { nama: t("Di mana win effect?", "Where are win effects?"), id: "Di inventory, di tempat yang sama dengan cape. Kamu mendapatkannya dengan coins atau dari season pass premium.", en: "In your inventory, in the same place as capes. You get them with coins or from the premium season pass." },
        { nama: t("Apakah ranknya direset?", "Do ranks reset?"), id: "Ya, sebagian. SR kena soft reset di awal tiap season, dan Season 1 berakhir 1 Januari.", en: "Yes, in part. SR gets a soft reset at the start of each season, and Season 1 ends on 1 January.", kelas: "ranked" },
      ],
    },
    {
      judul: t("Class yang pernah dijelaskan developer", "Classes the developer has explained"),
      ket: t("Dari catatan Update 2.1 sampai 4. Class lain tidak dirinci di sana.", "From the notes of Update 2.1 to 4. Other classes are not detailed there."),
      baris: [
        { nama: "Trident", id: "Class SECRET. Mulai dengan Trident dan Water Bucket. Lemparannya menyambar target dengan petir dan membakarnya.", en: "A SECRET class. Starts with a Trident and a Water Bucket. Thrown hits strike the target with lightning and set them on fire." },
        { nama: "Mace Wielder", id: "Mulai dengan 7 wind charge. Mace pecah setelah 3 smash dan tidak membunuh dalam sekali pukul.", en: "Starts with 7 wind charges. The Mace breaks after 3 smashes and does not one shot.", kelas: "weapons-combat" },
        { nama: "Engineer", id: "Punya Super Item Generator: item rare, legendary, atau mythic tiap 2 detik. Generatornya hancur kalau kamu mati.", en: "Has a Super Item Generator: a rare, legendary or mythic item every 2 seconds. Its generators break when you die.", kelas: "best-classes" },
        { nama: "Bouncer", id: "Menjadi class SECRET sejak Update 2.1.", en: "A SECRET class since Update 2.1." },
        { nama: "Spear", id: "Baru di Update 4, didapat dari spin.", en: "New in Update 4, rolled with spins." },
        { nama: "Lumberjack", id: "Class kapak, juga baru di Update 4.", en: "The axe class, also new in Update 4." },
      ],
    },
    {
      judul: t("Trik Trident", "Trident tricks"),
      ket: t("Dari catatan Update 3 dan 3.1, Desember 2026.", "From the notes of Update 3 and 3.1, December 2026."),
      baris: [
        { nama: t("Melempar", "Throwing"), id: "Tahan untuk mengisi tenaga, lalu lepas.", en: "Hold to charge, then let go." },
        { nama: "Riptide", id: "Lempar di dalam air untuk melontarkan dirimu terbang.", en: "Throw it in water to send yourself flying.", kelas: "weapons-combat" },
        { nama: t("Isi ulang ember", "Bucket refill"), id: "Tiap kill dengan Trident mengisi lagi Bucket yang kosong.", en: "Every Trident kill refills any available Bucket." },
        { nama: t("Tanpa class-nya", "Without the class"), id: "Trident juga bisa keluar sebagai item Mythic di tengah ronde.", en: "The Trident can also drop as a Mythic item during a round." },
      ],
    },
    {
      judul: t("Cara kerja Ranked", "How Ranked works"),
      ket: t("Dari catatan Update 3 dan 3.1, serta pengumuman 14 Desember.", "From the notes of Update 3 and 3.1, plus the 14 December post."),
      baris: [
        { nama: "Mode", id: "Solos, Duos, dan Trios. Teman bisa diundang langsung dari lobby Ranked.", en: "Solos, Duos and Trios. You can invite friends straight from the Ranked lobby." },
        { nama: "SR", id: "Poin yang menaikkan rank-mu. Turun sebagian di awal tiap season.", en: "The points that raise your rank. They soft reset at the start of each season.", kelas: "ranked" },
        { nama: t("Lawan", "Matchmaking"), id: "Duos dan Trios baru mulai kalau timnya penuh, dan lawannya lebih dekat dengan rank-mu.", en: "Duos and Trios only start with full teams, against players closer to your rank." },
        { nama: "Ping", id: "Z, klik tengah mouse, D-pad atas, atau tombol PING di HP.", en: "Z, middle mouse, D-pad up, or the PING button on mobile." },
        { nama: "Top 100", id: "100 pemain teratas mendapat tanda rank di atas kepala dan di chat.", en: "The top 100 players get a rank tag over their head and in chat." },
        { nama: t("Hadiah season", "Season rewards"), id: "Lihat di tab Rewards, lengkap dengan hitung mundurnya.", en: "See the Rewards tab, which also has a countdown." },
      ],
    },
    {
      judul: t("Cape dan cara mendapatkannya", "Capes and how to get them"),
      ket: t("Dari catatan Update 2.2 dan 3.1.", "From the notes of Update 2.2 and 3.1."),
      baris: [
        { nama: t("Cape level", "Level capes"), id: "Satu di level 50, 100, 150, 200, dan 300.", en: "One each at level 50, 100, 150, 200 and 300." },
        { nama: t("Cape rank", "Rank capes"), id: "Untuk tiap rank dari Bronze sampai Grandmaster, plus Top 100. Berubah mengikuti rank-mu saat ini.", en: "One for every rank from Bronze to Grandmaster, plus Top 100. It follows your current rank." },
        { nama: t("Versi Season 1", "Season 1 version"), id: "Yang ini tetap jadi milikmu sesudah season berakhir.", en: "This one stays yours after the season ends." },
        { nama: "Common Cape", id: "Chest-nya bisa dibuka dengan menonton iklan.", en: "Its chest can be opened by watching an ad." },
        { nama: "Watcher", id: "Cape LIMITED ke-4, hanya ada 800 buah.", en: "The 4th LIMITED cape, with only 800 in existence." },
      ],
    },
    {
      judul: t("Tombol dan pengaturan yang berguna", "Handy controls and settings"),
      ket: t("Ditambahkan lewat update November dan Desember 2026.", "Added by the November and December 2026 updates."),
      baris: [
        { nama: t("Tombol C", "C key"), id: "Zoom.", en: "Zooms in." },
        { nama: "Auto Attack", id: "Pengaturan untuk pemain HP.", en: "A setting for mobile players." },
        { nama: "INV", id: "Tombol di HP untuk membuka inventory saat ronde berjalan.", en: "A mobile button that opens your inventory during a round." },
        { nama: "Hotbar", id: "Atur ukurannya, dan slot mana untuk tiap jenis item.", en: "Set its size, and which slot each item type goes to." },
        { nama: "Clouds", id: "Matikan awan supaya game lebih lancar.", en: "Turn the clouds off for better frames." },
        { nama: t("Kunci class", "Class lock"), id: "Class bisa dikunci saat kamu rolling.", en: "Lets you lock classes while rolling." },
      ],
    },
    {
      judul: t("Badge dan berapa pemain yang punya", "Badges and how many players have them"),
      ket: t("Dari halaman badge resminya di Roblox, 21 Desember 2026.", "From the official Roblox badge page, 21 December 2026."),
      baris: BADGE.map(([nama, id, en, n]) => ({ nama, id: `${id} Dimiliki ${jumlah(n, "id")} pemain.`, en: `${en} Owned by ${jumlah(n, "en")} players.` })),
    },
  ],
  lain: [
    {
      id: ["Apakah Towers of Fortune akan dihapus?", "Pertengahan Desember 2026 developer mengabarkan ada permintaan penurunan dari Mojang, pembuat Minecraft, karena combat-nya mirip. Tiga hari kemudian ia menulis bahwa menurutnya game ini tidak akan diturunkan dan update jalan seperti biasa. Per 30 Desember gamenya masih bisa dimainkan. Kalau nanti turun, ia berencana membuat versi yang tidak terlalu mirip."],
      en: ["Is Towers of Fortune being taken down?", "On 15 December 2026 the developer said they had received a takedown request from Mojang, the makers of Minecraft, over the similar combat. Three days later they wrote that they do not think the game will be taken down and that updates continue as usual. As of 30 December it is still playable. If it does go, they plan to make a version that is less alike."],
    },
    {
      soal: "update",
      id: ["Kapan update berikutnya?", "Bukan 2 Januari, seperti rencana awalnya. Pada 31 Desember developer menulis tidak ada update minggu ini, dan mungkin baru Sabtu pekan berikutnya, sekitar 9 atau 10 Januari 2027. Sayap limited baru juga segera hadir. Belum ada tanggal pasti, dan catatan lengkap Update 4 juga belum terbit."],
      en: ["When is the next update?", "Not on 2 January, as first planned. On 31 December the developer said there is no update this week, but maybe the Saturday of the following week, around 9 or 10 January 2027. New limited wings are also coming soon. There is no firm date, and the full Update 4 notes are still missing too."],
    },
    {
      id: ["Season pass berakhir bersama tahun 2026", "Season 1 bernama Sky Brawl dan punya 100 hadiah, dengan jalur gratis dan premium. Menurut hitung mundur di dalam game, season ini berakhir sekitar 1 Januari pukul 07.00 WIB, jadi klaim hadiahmu sebelum itu. Premium hanya berlaku untuk 1 season, menurut seorang pemain."],
      en: ["The season pass ends with 2026", "Season 1 is called Sky Brawl and has 100 rewards, on a free and a premium track. According to the in-game countdown it ends around 1 January at 00:00 UTC, so claim your rewards before then. A premium pass only covers 1 season, according to one player."],
    },
    {
      id: ["Kapan update biasanya keluar?", "Dua update besar terakhir keluar hari Sabtu pukul 17.00 EST, atau Minggu 05.00 WIB. Developer sering membagikan spin gratis di dalam game sekitar jam itu, dan kode barunya diumumkan bersamaan."],
      en: ["When do updates usually come out?", "The last two big updates landed on a Saturday at 5 PM EST, which is 22:00 UTC. The developer often hands out free spins in game around that time, and new codes are announced alongside."],
    },
    {
      id: ["Hadiah harian gratis", "Bergabunglah dengan grup Roblox 900 Pixels untuk mendapat hadiah gratis tiap hari, menurut deskripsi resmi gamenya."],
      en: ["Free daily rewards", "Join the 900 Pixels group on Roblox to get free rewards every day, according to the game's official description."],
    },
  ],
  gambar: [],
  sumberUpdate: {
    url: "https://discord.gg/YFQHd3Dhma",
    id: ["Dirangkum dari pengumuman di", "Discord resmi Towers of Fortune"],
    en: ["Summarised from the announcements on the", "official Towers of Fortune Discord"],
  },
  update: [
    { waktu: "2026-12-19T22:00:00Z", besar: true, kode: ["UPDATE4", "SPEAR"],
      id: ["Update 4: Spear dan Lumberjack", "Dua class baru, satu dengan tombak dan satu dengan kapak. Catatan lengkapnya belum diterbitkan developer."],
      en: ["Update 4: Spear and Lumberjack", "Two new classes, one with a spear and one with an axe. The developer has not published the full notes yet."],
      rincian: {
        id: ["Spear: class baru dari spin", "Lumberjack: class kapak"],
        en: ["Spear: a new class from spins", "Lumberjack: the axe class"],
      } },
    { waktu: "2026-12-18T13:00:00Z", kode: [],
      id: ["Update berlanjut seperti biasa", "Developer menulis bahwa menurutnya game ini tidak akan diturunkan, tiga hari sesudah mengabarkan permintaan dari Mojang."],
      en: ["Updates continue as usual", "The developer wrote that they do not think the game will be taken down, three days after sharing the request from Mojang."] },
    { waktu: "2026-12-14T03:57:00Z", kode: [],
      id: ["Perbaikan Ranked dan cape LIMITED baru", "Duos dan Trios harus penuh sebelum mulai, dan kamu lebih sering bertemu pemain dengan rank yang dekat."],
      en: ["Ranked fixes and a new LIMITED cape", "Duos and Trios must fill before they start, and you are matched with more players of your own rank."] },
    { waktu: "2026-12-10T20:30:00Z", besar: true, kode: [],
      id: ["Update 3.1: Skin Packs dan Season Ranked", "Delapan skin pack, cape baru, dan hadiah di akhir season."],
      en: ["Update 3.1: Skin Packs and Ranked Seasons", "Eight skin packs, new capes and end-of-season rewards."],
      rincian: {
        id: ["Skin Packs: 8 pack di Shop, termasuk Starter gratis dengan skin Noob", "Season 1: berakhir 1 Januari", "Cape level: 50, 100, 150, 200, dan 300", "Cape rank: dari Bronze sampai Grandmaster, plus Top 100", "Trident: tiap kill mengisi ulang Bucket"],
        en: ["Skin Packs: 8 packs in the Shop, including a free Starter pack with the Noob skin", "Season 1: ends 1 January", "Level capes: 50, 100, 150, 200 and 300", "Rank capes: from Bronze to Grandmaster, plus Top 100", "Trident: every kill refills a Bucket"],
      } },
    { waktu: "2026-12-06T20:35:00Z", kode: ["BALANCE1"],
      id: ["Penyesuaian rank", "Perbaikan setelah Ranked dirilis, dengan kode sebagai kompensasi."],
      en: ["Rank adjustments", "Fixes after the Ranked release, with a code as compensation."] },
    { waktu: "2026-12-05T22:00:00Z", besar: true, kode: ["RANKED", "UPDATE3"],
      id: ["Update 3: Ranked dan Trident", "Mode Ranked pertama, bersama class SECRET Trident."],
      en: ["Update 3: Ranked and Trident", "The first Ranked mode, together with the SECRET Trident class."],
      rincian: {
        id: ["Ranked: Solos, Duos, dan Trios untuk mengumpulkan SR", "Trident: petir, api, dan Riptide di air", "Auto Attack: pengaturan baru untuk HP", "Lava: sekarang membakar item yang jatuh", "Reset season pass: 10.000, turun dari 25.000"],
        en: ["Ranked: Solos, Duos and Trios to earn SR", "Trident: lightning, fire and Riptide in water", "Auto Attack: a new setting for mobile", "Lava: now burns dropped items", "Season pass reset: 10,000, down from 25,000"],
      } },
    { waktu: "2026-11-29T01:46:00Z", kode: ["FIXES1"],
      id: ["Update 2.2: Mace diubah lagi", "Mace pecah setelah 3 smash dan tidak lagi membunuh dalam sekali pukul. Kodenya hanya berlaku 2 hari."],
      en: ["Update 2.2: the Mace changes again", "The Mace breaks after 3 smashes and no longer one shots. Its code lasted just 2 days."],
      rincian: {
        id: ["Mace Wielder: mulai dengan 7 wind charge, dari 10", "Watcher: cape LIMITED keempat, 800 buah", "Common Cape: chest-nya bisa dibuka dengan iklan", "Hotbar: ukuran dan slotnya bisa diatur"],
        en: ["Mace Wielder: starts with 7 wind charges, down from 10", "Watcher: the fourth LIMITED cape, 800 made", "Common Cape: its chest can be opened with an ad", "Hotbar: its size and slots can be set"],
      } },
    { waktu: "2026-11-27T06:17:00Z", kode: [],
      id: ["Update 2.1: Super Item Generator", "Engineer diperkuat, Bouncer menjadi class SECRET, dan nerf Mace sempat dibatalkan."],
      en: ["Update 2.1: Super Item Generator", "The Engineer got stronger, Bouncer became a SECRET class, and a Mace nerf was undone for a while."],
      rincian: {
        id: ["Engineer: item rare, legendary, atau mythic tiap 2 detik", "Rolling: class bisa dikunci", "Night toggle: pilih siang atau malam"],
        en: ["Engineer: a rare, legendary or mythic item every 2 seconds", "Rolling: classes can be locked", "Night toggle: choose day or night"],
      } },
    { waktu: "2026-11-24T21:00:00Z", besar: true, kode: ["RELEASE", "UPDATE2"],
      id: ["Win & Death FX", "Efek kemenangan dan kematian baru. Dua kode pertama dibagikan beberapa jam sesudahnya."],
      en: ["Win & Death FX", "New victory and death effects. The first two codes were shared a few hours later."],
      rincian: {
        id: ["Efek kemenangan: Storm, Rift, Comet, Frost, Chrono, dan Sandevistan", "Efek kematian: ikut ditambahkan"],
        en: ["Victory effects: Storm, Rift, Comet, Frost, Chrono and Sandevistan", "Death effects: added as well"],
      } },
    { waktu: "2026-10-25T19:28:00Z", kode: [],
      id: ["Gamenya dibuat", "Tanggal ini dari halaman Roblox-nya."],
      en: ["The game was created", "This date comes from its Roblox page."] },
  ],
};
