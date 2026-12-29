// Catatan KodeGG untuk Paper To Plane (Roblox, BH STUDIO GAME). Bahan: ekspor Discord resminya dari pemilik situs (#announcements,
// #update-game, #code-game, #questions, #chat, 5 Nov sampai 28 Des 2026, dibaca lengkap 30 Des), event resmi di Roblox, dan deskripsi game.
// Angkanya dibaca dari layar game di screenshot pemain (14 sampai 29 Nov 2026, jendela Natal 27 Des); nama pemain tidak ditulis.
//
// Satu halaman Panduan saja, tanpa halaman topik: pemainnya sekitar 200-350 sehari dan chat Desember hampir tak membahas gamenya.
// Pesan kode resminya menulis REALEASE, salah ketik; yang diterima game RELEASE. Sengaja tidak ditulis: trik membatalkan lipatan
// (dilaporkan sebagai bug), harga Robux, peluang aura Witchlight (dua angka berbeda di layar yang sama), dan toko permen Halloween.
// Belum diketahui: isi Daily Spin, kegunaan token, akhir event Natal, batas rebirth World 6. Tak ada yang diuji di dalam game.
const t = (id, en) => ({ id, en });
const UKURAN = {
  "christmas-window": [1280, 774],
  "world-teleport": [937, 661],
  "flight-screen": [1280, 732],
  "dark-zone": [1280, 729],
  "trainers-w4": [1045, 370],
  "paper-odds": [970, 735],
  "paper-shop": [1280, 702],
  "planes-early": [1280, 709],
  "planes-late": [920, 915],
  "index-w6": [1280, 793],
  "plane-fuse": [1157, 700],
  "all-skills": [1205, 1003],
  "heaven-splitter": [1280, 710],
  "pets-w6": [1075, 710],
  "update-1": [1280, 720],
  "release": [767, 432],
};
const g = (nama, id, en, penuh = true) => ({ src: `/assets/catatan/paper-to-plane/${nama}.webp`, lebar: UKURAN[nama][0], tinggi: UKURAN[nama][1], id, en, penuh });

export default {
  halaman: {
    topik: t("World, Pesawat & Rebirth", "Worlds, Planes & Rebirths"),
    update: t(
      "Semua update Paper To Plane: update Natal, World 6, skill pesawat, Reward Portal, dan kodenya.",
      "Every Paper To Plane update: the Christmas update, World 6, plane skills, the Reward Portal and the codes.",
    ),
    panduan: t(
      "Cara melewati tiap world, tempat latihan, batas rebirth, peluang pesawat Mythic, Plane Fuse, dan skill.",
      "How to pass each world, trainers, rebirth limits, Mythic plane odds, Plane Fuse and skills.",
    ),
  },
  gambarMilik: "BH STUDIO GAME",
  gambarAsal: t("dari halaman Roblox dan Discord resminya", "comes from its official Roblox page and Discord"),
  kreditGambar: {
    id: "Screenshot di halaman ini diambil pemain dan dibagikan di Discord resmi Paper To Plane, jadi sebagian tulisannya berbahasa Vietnam. Gambar gamenya milik BH STUDIO GAME. Ketuk gambar untuk ukuran penuh.",
    en: "The screenshots on this page were taken by players and shared on the official Paper To Plane Discord, so some of the text is in Vietnamese. The game art belongs to BH STUDIO GAME. Tap a picture to see it at full size.",
  },
  diperbarui: "2026-12-29T22:01:00Z",
  ringkas: t(
    "Paper To Plane adalah game simulator di Roblox dari BH STUDIO GAME. Lipat kertas jadi pesawat, kumpulkan Power, lalu lempar pesawatmu sejauh mungkin melewati 10 stage di tiap world. Gamenya rilis 14 November 2026 dan sekarang punya 6 world. Update Natalnya masuk 27 Desember.",
    "Paper To Plane is a simulator game on Roblox by BH STUDIO GAME. Fold paper into planes, build up Power, then throw your plane as far as you can through 10 stages in each world. The game launched on 14 November 2026 and now has 6 worlds. Its Christmas update arrived on 27 December.",
  ),
  mendatang: [
    {
      sampai: "2027-01-01T23:59:00Z",
      id: ["New Year Gift pada 1 Januari", "Ada kembang api tengah malam, lalu hadiah gratis di Santa's Workshop. Zona waktunya tidak ditulis di dalam game."],
      en: ["New Year Gift on 1 January", "Fireworks at midnight, then a free gift at Santa's Workshop. The game does not say which time zone it uses."],
    },
  ],
  ejaan: [
    { kode: "RELEASE", id: "bukan REALEASE. Pengumuman resminya salah ketik, kelebihan satu huruf A", en: "not REALEASE. The official post has a typo with one extra A" },
    { kode: "26KCCU", id: "angkanya 26. Kode 25KCCU yang beredar di chat tidak pernah diumumkan developer", en: "the number is 26. The 25KCCU that goes around in chat was never announced by the developer" },
    { kode: "BIDAITHAN", id: "satu kata, tanpa spasi", en: "one word, no spaces" },
  ],
  ditolak: t(
    "Kotak kodenya ada di dalam Shop, bukan di Settings. Tekan Shop di sisi kiri layar, lalu geser sampai paling bawah.",
    "The code box is inside the Shop, not in Settings. Press Shop on the left side of the screen, then scroll all the way down.",
  ),
  tabel: [
    {
      judul: t("Tempat latihan gratis dan rebirth yang dibutuhkan", "Free trainers and the rebirths they need"),
      ket: t("Angka di depan adalah pengali Power, angka di dalam kurung jumlah rebirth. Dibaca dari papannya: World 1, 2, dan 4 pada hari rilis, World 3 pada 16 November, World 5 dan 6 sesudah Update 1. Tanda – berarti kami belum melihat papannya.", "The first number is the Power multiplier, the number in brackets is the rebirths needed. Read from the signs: Worlds 1, 2 and 4 on launch day, World 3 on 16 November, Worlds 5 and 6 after Update 1. A – means we have not seen that sign."),
      kolom: { id: ["World", "Pertama", "Kedua", "Ketiga", "Terakhir"], en: ["World", "First", "Second", "Third", "Last"] },
      data: [["1. Nature World", "0.9x (0)", "1.04x (2)", "1.17x (4)", "1.35x (6)"], ["2. School World", "1.22x (0)", "1.4x (–)", "1.58x (12)", "1.82x (16)"], ["3. Aero City", "–", "–", "–", "2.46x (–)"], ["4. Elemental World", "2.21x (0)", "2.55x (33)", "2.88x (38)", "3.32x (44)"], ["5. Celestial Kingdom", "2.99x (0)", "3.44x (49)", "3.89x (55)", "4.48x (62)"], ["6. Grand Aquarium", "4.62x (0)", "5.31x (68)", "6.01x (72)", "6.93x (77)"]],
    },
    {
      judul: t("Pesawat terbaik di tiap world", "The best planes in each world"),
      ket: t("Base Power tanpa bintang, dari layar Planes pada November 2026. Kalau sebuah rarity punya beberapa pesawat, yang ditulis adalah yang terkuat yang kami lihat.", "Base Power without stars, from the Planes screen in November 2026. Where a rarity has several planes, this is the strongest one we have seen."),
      kolom: { id: ["World", "Epic", "Legendary", "Mythic"], en: ["World", "Epic", "Legendary", "Mythic"] },
      data: [["1. Nature World", "Origami Pteranodon, 19", "Origami Phoenix, 23", "Origami Dragon, 25"], ["2. School World", "Scholar Crest, 56", "Quill Kite, 66", "Deans Aurora, 72"], ["3. Aero City", "UFO, 160", "Skyline Phantom, 190", "Hyperion X, 210"], ["4. Elemental World", "Tide Fold, 450", "Cloud Tray, 490", "VOID ECLIPSE, 590"], ["5. Celestial Kingdom", "Star Mandate, 1200", "Heavenly Qilin, 1600", "Celestial Sovereign, 1700"], ["6. Grand Aquarium", "–", "Oceanic Blade, 4000", "Poseidon's Dominion, 4300"]],
    },
  ],
  angka: [
    {
      judul: t("Update Natal: yang perlu dikerjakan sekarang", "Christmas update: what to do now"),
      ket: t("Dari jendela CHRISTMAS UPDATE di dalam game, 27 Desember 2026. Dua acaranya bertanda 7 DAYS, tapi tanggal akhirnya tidak ditulis.", "From the CHRISTMAS UPDATE window in the game, 27 December 2026. Two of its events are marked 7 DAYS, but no end date is given."),
      baris: [
        { nama: "Christmas Wish", id: "Kerjakan ini dulu. Buka kotak hadiahnya dan pilih satu permintaan tiap hari. Setelah 5 permintaan kamu mendapat pesawat limited Santa's Sleigh gratis. Kalau 7 DAYS dihitung dari 27 Desember, acaranya selesai sekitar 3 Januari, jadi mulai secepatnya.", en: "Do this first. Open the gift box and pick one wish a day. After 5 wishes you get the limited plane Santa's Sleigh for free. If the 7 DAYS count from 27 December, the event ends around 3 January, so start as soon as you can.", foto: [g("christmas-window", "Isi update Natal di dalam game, 27 Desember 2026", "What the Christmas update adds, in the game on 27 December 2026")] },
        { nama: "Santa's Workshop", id: "Kumpulkan permen saat terbang, lalu tukar menjadi 5 pesawat Natal. Kami belum melihat berapa permen yang dibutuhkan dan berapa Power pesawatnya.", en: "Collect sweets while you fly, then craft them into 5 Christmas planes. We have not seen how many sweets they cost or how much Power they have." },
        { nama: "New Year Gift", id: "Pada 1 Januari ada kembang api tengah malam, lalu hadiah gratis di Workshop.", en: "On 1 January there are fireworks at midnight, then a free gift at the Workshop." },
        { nama: "Christmas Legends", id: "Lima pesawat yang makin kuat di tiap world. Kartunya bertanda Shop, jadi kemungkinan berbayar.", en: "Five planes that get stronger with every world. The card is marked Shop, so they are probably a paid extra." },
      ],
    },
    {
      judul: t("Power yang dibutuhkan tiap world", "Power needed for each world"),
      ket: t("Finish Power adalah Power untuk sampai ke garis akhir. Angkanya dari menu World Teleport, dan World 6 dari seorang pemain yang membacanya di gerbangnya. Developer menaikkan angka ini pada 15 November, jadi saran dari hari rilis sudah tidak berlaku.", "Finish Power is the Power it takes to reach the finish line. The numbers come from the World Teleport menu, and World 6 from a player who read it at its gate. The developer raised them on 15 November, so advice from launch day is outdated."),
      baris: [
        { nama: "1. Nature World", id: "60K", en: "60K" },
        { nama: "2. School World", id: "500K", en: "500K" },
        { nama: "3. Aero City", id: "10M", en: "10M" },
        { nama: "4. Elemental World", id: "500M", en: "500M" },
        { nama: "5. Celestial Kingdom", id: "10B", en: "10B", foto: [g("world-teleport", "Menu World Teleport dengan Finish Power World 1 sampai 5", "The World Teleport menu with the Finish Power of Worlds 1 to 5")] },
        { nama: "6. Grand Aquarium", id: "62.1B. Dibuka di Update 1.", en: "62.1B. Added in Update 1." },
        { nama: t("Pesawat berhenti di tengah jalan", "Your plane stops halfway"), id: "Itu bukan bug. Kalau Power-mu di bawah Finish Power, dorongannya habis sebelum garis akhir. Latihan dulu, baru lempar lagi.", en: "That is not a bug. Below the Finish Power, your plane runs out of push before the finish line. Train more first, then throw again." },
        { nama: t("Power cukup, tapi tetap gagal", "Enough Power, but you still fail"), id: "Finish Power cuma memberi jarak. Rintangannya tetap harus kamu hindari. Seorang pemain dengan hampir 12B Power tetap jatuh di Stage 8 World 5.", en: "Finish Power only gives you the distance. You still have to dodge the obstacles. One player with almost 12B Power still went down in Stage 8 of World 5." },
        { nama: t("Gerbang World 6 tetap tertutup", "The World 6 gate stays closed"), id: "Kamu perlu 62 rebirth di World 5 dan sudah pernah memenangkannya. Seorang pemain sudah menang dengan 61 rebirth, tapi gerbangnya baru terbuka setelah satu rebirth lagi. Kalau tetap tertutup, menangkan World 5 sekali lagi, saran dua pemain lain.", en: "You need 62 rebirths in World 5 and a win there. One player had won with 61 rebirths, but the gate only opened after one more rebirth. If it stays closed, win World 5 again, two other players advise." },
      ],
    },
    {
      judul: t("Cara melewati rintangan tiap world", "How to get past the obstacles in each world"),
      ket: t("Dari layar game dan pengalaman pemain di Discord resminya, November 2026. Bisa berubah sesudah update.", "From game screens and player experience on the official Discord, November 2026. Updates can change this."),
      baris: [
        { nama: t("Bawa pesawat yang tahan tabrakan", "Bring a plane that survives crashes"), id: "Angka Destruction di bawah layar adalah jumlah tabrakan yang bisa ditahan: Mythic 5 dan Legendary 3. Itu cuma berlaku di world asal pesawatnya, jadi lipat pesawat baru di tiap world.", en: "The Destruction number at the bottom of the screen is how many crashes you survive: 5 for Mythic and 3 for Legendary. It only works in the world the plane comes from, so fold a new plane in each world.",
          foto: [g("flight-screen", "Layar terbang di World 6: Destruction 5/5 di bawah, dan Reward Portal di Stage 8", "The flight screen in World 6: Destruction 5/5 at the bottom, and a Reward Portal in Stage 8")] },
        { nama: t("Pesawat dari kode BIDAITHAN", "The plane from the code BIDAITHAN"), id: "Dua screenshot dari 15 November menunjukkan pesawat ini dengan Destruction 5/5 di World 3. Pemain lain bilang perlindungannya tidak jalan di luar World 1. Coba dulu sebelum kamu mengandalkannya.", en: "Two screenshots from 15 November show this plane with Destruction 5/5 in World 3. Other players say the protection does not work outside World 1. Test it before you rely on it." },
        { nama: "World 3, Aero City", id: "World yang paling sering ditanyakan pemain. Laser, api, dan mesin penembak bisa membakar pesawatmu.", en: "The world players ask about most. Lasers, fire and shooting machines can burn your plane.",
          butir: { id: ["Mesin penembak masih menembak dari belakang setelah kamu lewat. Terus berbelok sekali atau dua kali lagi, kata seorang pemain.", "Tempat yang sering disebut sulit: Stage 4, lalu Stage 8 dan 9.", "Pesawat Epic World 3 sudah cukup menurut pemain yang sama, asal Power-nya 150 ke atas (Skyline Glider atau UFO) dan kamu mengambil boost di jalan."], en: ["The shooting machines still fire at you from behind after you pass. Keep swerving once or twice more, says one player.", "The spots players mention most: Stage 4, then Stages 8 and 9.", "An Epic plane from World 3 is enough according to the same player, if it has 150 Power or more (Skyline Glider or UFO) and you pick up the boosts on the way."] } },
        { nama: "World 4, Elemental World", id: "Jalurnya sempit. Stage 9 mendorong pesawatmu, dan stage salju sulit dilihat. Seorang pemain lebih mudah lewat dengan pesawat Rare yang kecil, tapi pesawat Rare langsung habis di tabrakan pertama.", en: "The path is narrow. Stage 9 pushes your plane around, and the snow stage is hard to see. One player found it easier with a small Rare plane, but a Rare is gone at the first crash." },
        { nama: "World 5, Celestial Kingdom", id: "Stage 4 gelap, dan cuma garis tepi rintangannya yang terlihat. Ikuti garis tepi itu. Seorang pemain HP tersendat di Stage 9 dan 10, jadi coba turunkan grafik dulu.", en: "Stage 4 is dark, and you only see the outlines of the obstacles. Follow those outlines. One phone player had stutter in Stages 9 and 10, so try lowering the graphics first.", foto: [g("dark-zone", "Zona gelap di World 5: ikuti garis tepinya", "The dark zone in World 5: follow the outlines")] },
        { nama: "World 6, Grand Aquarium", id: "Rintangannya lebih sedikit, tapi pada 21 dan 22 November tiga pemain langsung gagal saat menyentuh gerbang hijau atau biru atau semburan air, meski Destruction masih tersisa. Laser hiu juga begitu, kata pemain lain. Pada 25 November seorang pemain bilang World 6 sudah jauh lebih mudah.", en: "There are fewer obstacles, but on 21 and 22 November three players failed at once when they touched the green or blue gate or the water jet, even with Destruction left. The shark laser does the same, says another. On 25 November one player said World 6 had become much easier." },
        { nama: "The Octopus King", id: "Bos di Stage 9 World 6. Kamu tidak bisa mengalahkannya, dan ia tidak memberi hadiah. Hindari batunya sampai lewat.", en: "The boss in Stage 9 of World 6. You cannot defeat it, and it gives no reward. Dodge its rocks until you are past." },
        { nama: "Smart Flight", id: "Tombol di samping Auto Throw, yang berbayar. Resminya, ia terbang otomatis sampai Stage 6, tapi masih bisa menabrak. Untuk World 6 laporannya berbeda: tidak jalan pada 21 November, tapi sehari kemudian seorang pemain bilang ia terbang hampir sampai ujung map.", en: "The switch next to Auto Throw, which is a paid extra. Officially it flies by itself up to Stage 6, but it can still crash. Reports on World 6 differ: it did not work on 21 November, but a day later one player said it flew almost the whole map." },
      ],
    },
    {
      judul: t("Latihan dan rebirth", "Training and rebirths"),
      ket: t("Cara menaikkan Power tanpa membuang waktu, dari layar game dan pemain pada November 2026.", "How to raise your Power without wasting time, from game screens and players in November 2026."),
      baris: [
        { nama: t("Berdiri di alas latihannya", "Stand on the trainer pad"), id: "Power cuma naik saat kamu berdiri di alasnya. Tekan tombol x2 POWER! yang kadang muncul. Kamu tidak bisa menetaskan telur sambil latihan.", en: "Power only rises while you stand on the pad. Press the x2 POWER! button that pops up now and then. You cannot hatch eggs while training.", foto: [g("trainers-w4", "Tempat latihan World 4: angka putih adalah rebirth yang dibutuhkan", "The World 4 trainers: the white number is the rebirths you need")] },
        { nama: "Rebirth", id: "Level dan Power kembali dari awal. Coins, pesawat, pet, dan item tetap ada. Tiap rebirth menambah pengali Power 0,05 dan pengali Coins 0,1.", en: "Your level and Power start over. Coins, planes, pets and items stay. Each rebirth adds 0.05 to your Power multiplier and 0.1 to your Coins multiplier." },
        { nama: t("Batas pengali Power", "The Power multiplier cap"), id: "Pengali Power berhenti di x6, yang tercapai di 100 rebirth. Pengali Coins naik terus.", en: "The Power multiplier stops at x6, which you reach at 100 rebirths. The Coins multiplier keeps rising." },
        { nama: t("Batas rebirth tiap world", "Rebirth limits in each world"), id: "Di World 3 tombol Rebirth menunjukkan MAX di 29. Pemain menyebut 16 di World 2 dan 62 di World 5, tapi satu screenshot dari 20 November menunjukkan 102 rebirth di World 5. Kalau tombolnya berhenti, pindah ke world berikutnya.", en: "In World 3 the Rebirth button shows MAX at 29. Players name 16 in World 2 and 62 in World 5, but one screenshot from 20 November shows 102 rebirths in World 5. If the button stops, move on to the next world." },
        { nama: t("Jangan rebirth tepat sebelum mencoba finish", "Do not rebirth right before you try to finish"), id: "Power-mu kembali dari awal. Dua pemain yang tadinya sampai Stage 4 dan 6 cuma sampai Stage 2 dan 4 sesudahnya.", en: "Your Power starts over. Two players who had reached Stages 4 and 6 only got to Stages 2 and 4 afterwards." },
        { nama: t("Power mentok di 10B di World 6", "Stuck at 10B Power in World 6"), id: "Empat pemain melaporkannya pada 21 sampai 26 November. Level maksimal bukan batas Power: salah satu dari mereka punya 74.76B di MAX LEVEL tiga hari kemudian. Tetap berdiri di tempat latihan dan jangan rebirth, karena rebirth mengembalikan Power dari awal.", en: "Four players reported this between 21 and 26 November. The level cap is not a Power cap: one of them had 74.76B at MAX LEVEL three days later. Stay on the trainer and do not rebirth, because a rebirth starts your Power over." },
        { nama: t("Rute di World 6", "The route in World 6"), id: "Naik sampai 77 rebirth untuk membuka tempat latihan 6.93x, lalu berhenti rebirth dan latih Power sampai 62.1B. Ini saran dua pemain. Salah satunya terlanjur sampai 179 rebirth.", en: "Go up to 77 rebirths to open the 6.93x trainer, then stop rebirthing and train to 62.1B Power. Two players advise this. One of them had already gone to 179 rebirths." },
      ],
    },
    {
      judul: t("Kertas, lipatan, dan pesawat", "Paper, folding and planes"),
      ket: t("Peluang dan harganya dari layar World 5 pada 16 November 2026. World lain punya harga sendiri.", "The odds and prices are from the World 5 screens on 16 November 2026. Other worlds have their own prices."),
      baris: [
        { nama: t("Seberapa penting melipat dengan rapi", "How much a clean fold matters"), id: "Dengan Mythical Paper, pengaruhnya kecil: lipatan di bawah 60% memberi peluang Mythic 20,0%, dan lipatan sempurna 23,9%. Jadi lipatan 100% yang bukan Mythic itu normal. Di kertas yang lebih murah pengaruhnya bisa lebih besar, karena lipatan sempurna mengalikan bobot Mythic x1.85. Cek tombol Plane Odds.", en: "With Mythical Paper it matters little: a fold under 60% gives a 20.0% chance of a Mythic, and a perfect fold 23.9%. So a 100% fold without a Mythic is normal. On cheaper paper it can matter more, because a perfect fold multiplies the Mythic weight by x1.85. Check the Plane Odds button.", foto: [g("paper-odds", "Peluang tiap pesawat dari Mythical Paper World 5", "The odds of each plane from World 5 Mythical Paper")] },
        { nama: t("Lipat cepat atau pelan?", "Fold fast or slow?"), id: "Punya banyak kertas: lipat cepat saja. Cuma punya satu lembar: lipat pelan dan rapi. Itu saran seorang pemain.", en: "With lots of sheets, just fold fast. With only one, take your time. That is one player's advice." },
        { nama: t("Harga kertas di World 5", "Paper prices in World 5"), id: "Uncommon 96M, Rare 210M, Epic 490M, Legendary 860M, dan Mythical 1.1B Coins.", en: "Uncommon 96M, Rare 210M, Epic 490M, Legendary 860M and Mythical 1.1B Coins.", foto: [g("paper-shop", "Paper Shop World 5: Legendary dan Mythical sering habis", "The World 5 Paper Shop: Legendary and Mythical are often out of stock")] },
        { nama: t("Stok kertas", "Paper stock"), id: "Paper Shop diisi ulang tiap 5 menit. Legendary dan Mythical Paper jarang muncul, jadi sisihkan Coins untuk saat keduanya ada.", en: "The Paper Shop restocks every 5 minutes. Legendary and Mythical Paper rarely show up, so keep some Coins ready for when they do." },
        { nama: t("Pindah world lebih menguntungkan", "Moving on beats farming"), id: "Pesawat Rare di world baru sering lebih kuat daripada Mythic world sebelumnya. Contohnya EarthWing, Rare World 4, punya 290 Power. Hyperion X, Mythic World 3, cuma 210.", en: "A Rare plane in a new world often beats the Mythic of the world before. EarthWing, a World 4 Rare, has 290 Power. Hyperion X, the World 3 Mythic, has only 210.", foto: [g("planes-early", "Pesawat Epic dan Rare dari World 1 sampai 4", "Epic and Rare planes from Worlds 1 to 4"), g("planes-late", "Pesawat Mythic World 1 sampai 6. Celestial Sovereign di sini punya 1 bintang, jadi 1870", "The Mythic planes of Worlds 1 to 6. Celestial Sovereign has 1 star here, so it shows 1870")] },
        { nama: "Collection Index", id: "Menemukan semua 12 pesawat World 6 memberi 3 Star Protection. Simpan untuk Fuse yang mahal.", en: "Finding all 12 World 6 planes gives you 3 Star Protection. Save them for the expensive Fuses.", foto: [g("index-w6", "Pesawat World 6 di Collection Index", "The World 6 planes in the Collection Index")] },
      ],
    },
    {
      judul: t("Plane Fuse: kapan menaikkan bintang", "Plane Fuse: when to add stars"),
      ket: t("Dari layar Plane Fuse sesudah Update 1, November 2026.", "From the Plane Fuse screens after Update 1, November 2026."),
      baris: [
        { nama: t("Isi satu Fuse", "What a Fuse takes"), id: "5 pesawat dan Coins untuk satu bintang, paling banyak 5 bintang. Tiap bintang menambah Power 10% dari angka dasar, jadi 5 bintang memberi x1.50.", en: "5 planes and Coins for one star, up to 5 stars. Each star adds 10% of the base Power, so 5 stars give x1.50.", foto: [g("plane-fuse", "Fuse dari 1 ke 2 bintang dengan lima Legendary World 5: peluang 28.75%", "A Fuse from 1 to 2 stars with five World 5 Legendaries: a 28.75% chance")] },
        { nama: t("Pakai bahan dari world yang sama", "Use planes from the same world"), id: "Untuk pesawat World 6, satu Legendary World 6 menambah peluang 7,5%. Legendary World 5 cuma 3,75%. Itu untuk naik dari 1 ke 2 bintang. Bintang kelima jauh lebih sulit: seorang pemain melihat 3% pada 21 November.", en: "For a World 6 plane, one World 6 Legendary adds 7.5% to your chance. A World 5 Legendary adds only 3.75%. That is for going from 1 to 2 stars. The fifth star is much harder: one player saw 3% on 21 November." },
        { nama: t("Kalau gagal", "If it fails"), id: "Pesawat dan Coins tetap habis, dan bintangmu bisa kembali ke 0. Nyalakan Star Protection dulu supaya bintangnya aman.", en: "The planes and Coins are gone anyway, and your stars can drop to 0. Turn on Star Protection first to keep them." },
        { nama: t("Kapan Fuse layak", "When a Fuse is worth it"), id: "Simpan Fuse untuk pesawat di world terakhirmu. Mythic World 5 dengan 5 bintang punya 2550 Power, sedangkan Legendary World 6 tanpa bintang sudah 3700.", en: "Save Fuses for planes in your last world. A World 5 Mythic with 5 stars has 2550 Power, while a World 6 Legendary without stars already has 3700." },
      ],
    },
    {
      judul: t("Skill dan Reward Portal", "Skills and the Reward Portal"),
      ket: t("Ditambahkan di Update 1, 21 November 2026.", "Added in Update 1 on 21 November 2026."),
      baris: [
        { nama: "Skill Rolls", id: "Satu tiket memberi satu dari 10 skill. Shockwave dan Wind Burst paling sering keluar, masing-masing 25%. Dimensional Highway dan Heaven Splitter paling langka, masing-masing 0,75%.", en: "One ticket gives one of 10 skills. Shockwave and Wind Burst are the most common at 25% each. Dimensional Highway and Heaven Splitter are the rarest at 0.75% each.", foto: [g("all-skills", "Semua 10 skill dan peluangnya. Shockwave tertulis dalam bahasa Vietnam", "All 10 skills and their odds. Shockwave is shown in Vietnamese")] },
        { nama: "Heaven Splitter", id: "Pedang yang meledakkan semua rintangan di depan sampai tengah stage berikutnya. Sekali pakai tiap penerbangan.", en: "A sword that blows up every obstacle ahead, up to the middle of the next stage. One use per flight.", foto: [g("heaven-splitter", "Heaven Splitter di inventory skill", "Heaven Splitter in the skill inventory")] },
        { nama: t("Pasang skill langka belakangan", "Equip rare skills last"), id: "Skill menempel di satu pesawat dan tidak bisa dilepas. Kalau kamu ganti pesawat, skill itu tinggal di pesawat lama. Kalau kamu memasang skill lain, skill lamanya hilang, kata tiga pemain. Simpan skill langka di inventory sampai kamu punya pesawat yang akan lama dipakai.", en: "A skill sticks to one plane and cannot be taken off. If you change planes, it stays on the old one. If you equip a different skill, the old one is lost, three players say. Keep rare skills in your inventory until you have a plane you will use for a long time." },
        { nama: "Reward Portal", id: "Kotak ungu di layar menunjukkan stage dan sisa waktunya. Di layar dari 25 November ada dua kotak: ikon hadiah dan ikon tiket. Untuk tiket skill, coba dulu yang berikon tiket. Terbang ke dalam portalnya dan ambil tiketnya. Kalau menabrak di dalam, kamu langsung keluar.", en: "A purple box on screen shows the stage and the time left. Screens from 25 November have two boxes: a gift icon and a ticket icon. For skill tickets, try the ticket icon first. Fly into the portal and collect the tickets. If you crash inside, you are sent out." },
        { nama: t("Berapa sering portalnya muncul", "How often the portal opens"), id: "Satu portal tiap 30 menit, dengan paling banyak 3 tiket sekali main, kata seorang pemain.", en: "One portal every 30 minutes, with up to 3 tickets per run, says one player." },
      ],
    },
    {
      judul: t("Aura dan pet", "Auras and pets"),
      ket: t("Dari layar game pada November 2026.", "From the game screens in November 2026."),
      baris: [
        { nama: t("Kunci aura yang mau disimpan", "Lock the aura you want to keep"), id: "Roll baru menimpa aura di slot yang tidak dikunci. Seorang pemain kehilangan aura berbayar karena ini. Kunci slotnya sebelum menekan Roll.", en: "A new roll overwrites the aura in any unlocked slot. One player lost a paid aura this way. Lock the slot before you press Roll." },
        { nama: t("Aura tidak terlihat", "Your aura does not show"), id: "Pastikan auranya sudah di-Equip, lalu nyalakan VFX Effects di Settings.", en: "Make sure the aura is equipped, then turn on VFX Effects in Settings." },
        { nama: t("Pet dari world tertinggi", "Pets from your highest world"), id: "Pet dari world yang lebih tinggi jauh lebih kuat. Kekuatannya tetap penuh di semua world, kata seorang pemain. Leviathan, Mythic World 6, memberi x31.12 Power dan x44.02 Coins. Tekan Equip Best setelah menetaskan telur.", en: "Pets from higher worlds are much stronger. They keep their full strength in every world, says one player. Leviathan, a World 6 Mythic, gives x31.12 Power and x44.02 Coins. Press Equip Best after hatching.", foto: [g("pets-w6", "Pet World 6. Semua slot di gambar ini sudah terbuka", "World 6 pets. All slots in this picture are unlocked")] },
        { nama: t("Slot pet", "Pet slots"), id: "Paling banyak 7 pet sekaligus. Slot tambahannya berbayar.", en: "Up to 7 pets at once. The extra slots are a paid extra." },
      ],
    },
    {
      judul: t("Hadiah gratis di dalam game", "Free rewards in the game"),
      ket: t("Selain dari kode, menurut layar game pada November 2026.", "On top of the codes, from the in-game screens in November 2026."),
      baris: [
        { nama: "Free Reward", id: "Gabung ke grup Roblox BH STUDIO GAME dan jadikan gamenya favorit untuk 5.000 Coins dan x2 Power selama 5 menit.", en: "Join the BH STUDIO GAME Roblox group and favourite the game for 5,000 Coins and x2 Power for 5 minutes." },
        { nama: "Free Rolls", id: "Tiga tugas harian untuk gacha aura gratis: lempar 30 pesawat, terbang 3.600 studs, dan tetaskan 10 telur pet.", en: "Three daily tasks for free aura rolls: throw 30 planes, fly 3,600 studs and hatch 10 pet eggs." },
        { nama: "Quests", id: "Tombolnya di sisi kiri layar. Salah satunya bermain 20 menit bersama teman untuk 25M Coins, dilihat di World 6. Jumlahnya mungkin berbeda di world lain.", en: "The button is on the left side of the screen. One quest is to play with friends for 20 minutes for 25M Coins, as seen in World 6. The amount may differ in other worlds." },
        { nama: "Friend Boost", id: "Tiap teman di server yang sama menambah 10%.", en: "Each friend on the same server adds 10%." },
      ],
    },
    {
      judul: t("Masalah yang sering muncul", "Common problems"),
      ket: t("Saran dari pemain di Discord resminya dan dari menu Settings. Tidak semuanya pasti berhasil.", "Tips from players on the official Discord and from the Settings menu. Not all of them are sure to work."),
      baris: [
        { nama: t("Lag atau pesawat tertarik mundur", "Lag, or your plane jumps back"), id: "Sering karena ping tinggi. Turunkan grafik, nyalakan Reduce Visual Effects dan Hide Players di Settings, atau pindah server.", en: "Often a high ping. Lower the graphics, turn on Reduce Visual Effects and Hide Players in Settings, or switch servers." },
        { nama: t("Kamera terkunci saat terbang", "The camera is stuck in flight"), id: "Matikan Lock Flight Camera di Settings.", en: "Turn off Lock Flight Camera in Settings." },
        { nama: t("Map atau rintangan tidak muncul", "The map or obstacles do not load"), id: "Keluar, lalu masuk lagi. Cara yang sama membantu kalau pesawat tidak bisa dilempar setelah latihan lama.", en: "Leave and rejoin. The same helps when you cannot throw after a long training session." },
        { nama: t("Mengatur kontrol di HP", "Setting up the controls on a phone"), id: "Mobile Assist membuat belokan lebih stabil, Quick Turn membuat pesawat langsung berganti arah, dan Wide Camera memperlihatkan rintangan lebih awal. Kontrolnya bisa geser, joystick, atau tombol.", en: "Mobile Assist steadies your turns, Quick Turn lets you switch direction instantly, and Wide Camera shows obstacles sooner. You can steer by dragging, with a joystick or with buttons." },
      ],
    },
  ],
  lain: [
    {
      soal: "kode",
      id: ["Apakah ada kode Natal?", "Belum ada yang kami temukan. Update Natalnya masuk 27 Desember 2026 dengan Christmas Wish, Santa's Workshop, dan hadiah Tahun Baru, tapi tanpa kode baru. Kode terakhir di Discord resminya keluar 21 November 2026."],
      en: ["Is there a Christmas code?", "We have not found one. The Christmas update arrived on 27 December 2026 with a Christmas Wish, Santa's Workshop and a New Year gift, but no new code. The last code on the official Discord came out on 21 November 2026."],
    },
  ],
  gambar: [],
  sumberUpdate: {
    url: "https://discord.gg/7szYB8yzgc",
    id: ["Dirangkum dari pengumuman resmi di", "Discord BH STUDIO GAME"],
    en: ["Summarised from the official announcements on the", "BH STUDIO GAME Discord"],
  },
  update: [
    { waktu: "2026-12-27T15:35:00Z", besar: true, kode: [], gambar: g("christmas-window", "Jendela update Natal di dalam game", "The Christmas update window in the game"),
      id: ["Update Natal", "Developer tidak mengumumkannya di Discord. Isinya dari jendela di dalam game, yang pertama kali dibagikan pemain pada 27 Desember."],
      en: ["Christmas update", "The developer did not announce it on Discord. The list comes from the window in the game, first shared by a player on 27 December."],
      rincian: {
        id: ["Santa's Workshop: kumpulkan permen saat terbang dan buat 5 pesawat Natal, 7 DAYS", "Christmas Wish: buka kotak hadiah dan pilih satu permintaan tiap hari, 7 DAYS", "Santa's Sleigh: pesawat limited gratis setelah 5 permintaan", "Christmas Legends: 5 pesawat di Shop yang makin kuat di tiap world", "New Year Gift: kembang api dan hadiah gratis di Workshop pada 1 Januari", "Snowy Lobbies: pohon, manusia salju, dan lampu di semua 6 world"],
        en: ["Santa's Workshop: collect sweets in flight and craft 5 Christmas planes, 7 DAYS", "Christmas Wish: open the gift box and pick a wish every day, 7 DAYS", "Santa's Sleigh: a free limited plane after 5 wishes", "Christmas Legends: 5 planes in the Shop that get stronger with every world", "New Year Gift: fireworks and a free gift at the Workshop on 1 January", "Snowy Lobbies: trees, snowmen and lights in all 6 worlds"],
      } },
    { waktu: "2026-11-21T12:45:00Z", besar: true, kode: ["UPDATE1", "DELAY", "P2W", "1M5VISIT"], gambar: g("update-1", "Gambar resmi Update 1 dengan The Octopus King", "Official Update 1 art with The Octopus King"),
      id: ["Update 1: World 6, skill, dan Reward Portal", "World baru Grand Aquarium dengan pesawat dan bos baru. Ini update besar pertama sejak gamenya rilis."],
      en: ["Update 1: World 6, skills and the Reward Portal", "The new world Grand Aquarium with new planes and a boss. This was the first big update since launch."],
      rincian: {
        id: ["World 6, Grand Aquarium, dengan 12 pesawat baru", "The Octopus King di Stage 9", "10 skill pesawat dan tiketnya", "Reward Portal di tengah penerbangan", "Daily Spin dan Daily Question", "Cutscene lempar pesawat yang baru", "Aura dan Nitro dirombak"],
        en: ["World 6, Grand Aquarium, with 12 new planes", "The Octopus King in Stage 9", "10 plane skills and their tickets", "A Reward Portal in the middle of a flight", "Daily Spin and Daily Question", "A new plane throw cutscene", "Auras and Nitro reworked"],
      } },
    { waktu: "2026-11-20T02:48:00Z", kode: [],
      id: ["Trailer Update 1", "Developer memperlihatkan world, pesawat, sistem Nitro, dan bos baru sehari sebelum updatenya."],
      en: ["Update 1 trailer", "The developer showed the new world, planes, Nitro system and boss a day before the update."] },
    { waktu: "2026-11-18T12:50:00Z", kode: [],
      id: ["Batas rebirth World 5 turun", "Dari 66 menjadi 62 rebirth, menurut seorang pemain. Tempat latihan terakhirnya terbuka di angka yang sama."],
      en: ["Lower rebirth limit in World 5", "It went from 66 to 62 rebirths, according to one player. The last trainer there opens at the same number."] },
    { waktu: "2026-11-15T13:49:00Z", kode: [],
      id: ["Pengaturan baru untuk HP", "Lock Flight Camera, Mobile Assist, Quick Turn, Wide Camera, pilihan Flight Controls, dan Mobile Sensitivity. Khusus untuk pemain di HP."],
      en: ["New settings for phones", "Lock Flight Camera, Mobile Assist, Quick Turn, Wide Camera, a choice of Flight Controls and Mobile Sensitivity. For mobile players only."] },
    { waktu: "2026-11-15T13:37:00Z", kode: [],
      id: ["Mini Update: Auto Throw lebih jauh", "Dengan Smart Flight menyala, Auto Throw terbang otomatis sampai Stage 6 di semua world. Sebelumnya bantuan ini cuma 15 detik."],
      en: ["Mini Update: Auto Throw goes further", "With Smart Flight on, Auto Throw flies by itself up to Stage 6 in every world. Before this, the help lasted only 15 seconds."] },
    { waktu: "2026-11-15T08:23:00Z", kode: [],
      id: ["Finish Power dinaikkan", "World 5 naik dari 1B menjadi 10B sehari setelah rilis, kata seorang pemain. World lain juga dibuat lebih sulit."],
      en: ["Finish Power goes up", "World 5 went from 1B to 10B a day after launch, one player says. The other worlds became harder too."] },
    { waktu: "2026-11-14T18:53:00Z", kode: [],
      id: ["Tampilan di HP dirapikan", "Tombol dan menunya dibuat lebih bersih dan lebih nyaman dipakai."],
      en: ["A cleaner look on phones", "Buttons and menus were made cleaner and more comfortable to use."] },
    { waktu: "2026-11-14T12:00:00Z", besar: true, kode: ["RELEASE", "BIDAITHAN", "20KCCU", "26KCCU"], gambar: g("release", "Gambar resmi rilis: Starter, Phoenix, dan Void Eclipse", "Official launch art: Starter, Phoenix and Void Eclipse"),
      id: ["Paper To Plane rilis", "Di hari pertama, 26.000 orang bermain bersamaan, dan developer membagikan empat kode."],
      en: ["Paper To Plane launches", "On day one, 26,000 people played at the same time, and the developer shared four codes."] },
    { waktu: "2026-11-11T04:18:00Z", kode: [],
      id: ["Batas umur 16+ dicabut", "Roblox mencabut batas umurnya, dan rilis 14 November pun dipastikan."],
      en: ["The 16+ age limit is lifted", "Roblox removed the age limit, which confirmed the launch on 14 November."] },
    { waktu: "2026-11-07T04:58:00Z", kode: [],
      id: ["Rilis ditunda", "Gamenya batal rilis 7 November karena masih dibatasi untuk umur 16+. Developer menunggu pemeriksaan Roblox."],
      en: ["The launch is delayed", "The game could not launch on 7 November because it was still limited to ages 16+. The developer had to wait for a Roblox review."] },
    { waktu: "2026-11-05T11:46:00Z", kode: [],
      id: ["Tanggal rilis pertama diumumkan", "Trailer pertama memperlihatkan gacha pesawat dan lebih dari 10 cutscene aura. Rencananya rilis 7 November."],
      en: ["The first launch date is announced", "The first trailer showed plane rolls and more than 10 aura cutscenes. The plan was to launch on 7 November."] },
  ],
};
