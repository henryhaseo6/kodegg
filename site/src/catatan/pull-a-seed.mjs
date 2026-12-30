// Catatan KodeGG untuk Pull a Seed (Roblox, Grows Underground). Bahan, dibaca 28 dan 30 Des 2026: 10 pengumuman resmi di grup Roblox
// developernya (8 sampai 29 Des 2026), deskripsi game (versi 25, 27, dan 30 Des), dan event resminya. Discord resminya belum ditemukan.
//
// Catatannya tampil di halaman kode saja, tanpa halaman Update dan Panduan sendiri. LUCKY disebut "Old code" di deskripsi sejak
// 27 Des, dan PULL menyusul 30 Des 22:39 UTC ("Old codes: LUCKY, PULL", bersama kode 2027), tapi developer tak menulis bahwa kodenya
// mati, jadi di sini juga tidak. Tak ada yang diuji di dalam game.
const t = (id, en) => ({ id, en });

export default {
  diperbarui: "2026-12-30T23:25:00Z",
  ringkas: t(
    "Pull a Seed adalah game simulator di Roblox dari Grows Underground. Tanam benih misterius, biarkan tumbuh, lalu tarik untuk melihat hasilnya. Makin lama tumbuh, makin besar keberuntunganmu, sampai x10.000 Luck. Gamenya dibuat 3 Desember 2026.",
    "Pull a Seed is a simulator game on Roblox by Grows Underground. Plant a mystery seed, let it grow, then pull it out to see what you got. The longer it grows, the luckier you get, up to x10,000 Luck. The game was created on 3 December 2026.",
  ),
  ejaan: [{ kode: "2027", id: "empat angka, tanpa spasi", en: "four digits, no spaces" }],
  ditolak: t(
    "Coba 2027 dulu. Developer sekarang menulis LUCKY dan PULL sebagai kode lama, jadi keduanya mungkin sudah ditolak. Kalau tombol kodenya belum muncul, selesaikan dulu tutorial di awal game.",
    "Try 2027 first. The developer now lists LUCKY and PULL as old codes, so both may be rejected. If you cannot see the code button yet, finish the tutorial at the start of the game first.",
  ),
  angka: [
    {
      judul: t("Cara dapat tanaman yang lebih langka", "How to pull rarer plants"),
      ket: t("Dari deskripsi dan pengumuman resminya, Desember 2026.", "From the official description and announcements, December 2026."),
      baris: [
        { nama: t("Biarkan tumbuh lama", "Let it grow longer"), id: "Luck naik selama benih tumbuh, paling tinggi x10.000. Jangan buru-buru menariknya kalau mengejar yang langka.", en: "Luck rises while the seed grows, up to x10,000. Do not pull it early if you want something rare." },
        { nama: t("Siram benihnya", "Water the seed"), id: "Benih yang disiram tumbuh jauh lebih cepat. Seberapa cepat tergantung embermu, lihat tabel di bawah.", en: "A watered seed grows much faster. How much depends on your bucket, see the table below." },
        { nama: t("Saat kamu offline", "While you are offline"), id: "Benih tetap tumbuh dan tetap mengumpulkan Luck, jadi tanam sebelum keluar dari game.", en: "Seeds keep growing and keep earning Luck, so plant before you leave the game." },
        { nama: t("Lapisan tanah", "Soil layers"), id: "Ada 12 lapisan, dari Topsoil sampai Diamond Core. Tiap lapisan punya tanaman sendiri.", en: "There are 12 layers, from Topsoil down to the Diamond Core. Each layer has its own plants." },
        { nama: "Index", id: "Lengkapi Index untuk bonus permanen +10% Luck.", en: "Fill the Index for a permanent +10% Luck." },
        { nama: t("Jangan salah jual", "Protect your best plants"), id: "Kunci tanaman langka supaya tidak ikut terjual. Tanaman terbaik yang disimpan terus menghasilkan uang.", en: "Lock rare plants so you do not sell them. The best plants earn cash for as long as you keep them." },
      ],
    },
    {
      judul: t("Kecepatan tumbuh tiap ember", "Growth speed of each bucket"),
      ket: t("Sesudah buff 25 Desember 2026. Angka kedua adalah batas sesudah upgrade.", "After the buff of 24 December 2026. The second number is the limit after upgrades."),
      baris: [
        { nama: t("Ember gratis", "Free bucket"), id: "5x sampai 25x", en: "5x up to 25x" },
        { nama: "Gold", id: "10x sampai 40x", en: "10x up to 40x" },
        { nama: "Diamond", id: "15x sampai 70x", en: "15x up to 70x" },
        { nama: "Rainbow", id: "25x sampai 100x", en: "25x up to 100x" },
      ],
    },
    {
      judul: t("Mutation dan event cuaca", "Mutations and weather events"),
      ket: t("Cara kerjanya sejak Update 2.", "How they work since Update 2."),
      baris: [
        { nama: "Mutation", id: "Melipatgandakan nilai tanaman. Umumnya datang dari cuaca. Dazzled (x30) terbatas, dari percikan roket kembang api di event Tahun Baru.", en: "Multiplies the value of a plant. Most come from the weather. Dazzled (x30) is limited and comes from the sparks of the firework rocket in the New Year event." },
        { nama: t("Event cuaca", "Weather events"), id: "Ada 16, satu untuk tiap cuaca yang membawa mutation. Contohnya melawan Sand Worm raksasa atau menunggangi lebah.", en: "There are 16, one for each weather that brings a mutation. Examples are fighting a giant Sand Worm and riding a bee." },
        { nama: "Mutation Fruit", id: "Hadiah kalau menang di event cuaca. Beri ke tanaman yang sedang tumbuh untuk peluang 25% sampai 50% mendapat mutation cuaca itu. Tiap tanaman bisa menerima 2. Sekarang buahnya juga bisa diberikan ke telur.", en: "The prize for winning a weather event. Feed it to a growing plant for a 25% to 50% chance at that weather's mutation. Each plant can take 2. You can now feed the fruit to your eggs too." },
      ],
    },
    {
      judul: t("Hadiah gratis yang jangan dilewatkan", "Free rewards worth collecting"),
      ket: t("Dari pengumuman 20 sampai 26 Desember 2026.", "From the announcements of 19 to 26 December 2026."),
      baris: [
        { nama: "Zeph the Sky Traveler", id: "Datang tiap 15 menit membawa quest baru. Hadiahnya antara lain 10x growth dan Luck.", en: "Lands every 15 minutes with new quests. The rewards include 10x growth and Luck." },
        { nama: "Sky Egg", id: "Selesaikan satu quest tiap hari untuk mengisi kartu 7 hari milik Zeph. Telur ini membawa 3 pet baru dan tidak dijual.", en: "Finish one quest each day to fill Zeph's 7-day card. The egg comes with 3 new pets and is not sold." },
        { nama: "Daily Rewards", id: "Sesudah hari ke-7 diambil, minggu baru langsung mulai.", en: "Once day 7 is claimed, a new week begins." },
        { nama: "Bloom Pass", id: "30 tingkat dengan hadiah gratis dan premium. XP didapat dengan bermain biasa. Pass ini berjalan sampai 15 Januari 2027.", en: "30 tiers with free and premium rewards. You earn XP just by playing. It runs through 15 January 2027." },
        { nama: "Pet", id: "Beli telur di toko SEEDS, tab EGGS. Tanam di kebunmu, lalu ketuk untuk menetaskannya. Pet yang dipakai menambah Luck, growth, atau uang.", en: "Buy eggs in the SEEDS shop, under the EGGS tab. Plant them in your garden, then tap to crack them. Equipped pets boost Luck, growth or cash." },
      ],
    },
  ],
  lain: [
    {
      id: ["Kapan kode berikutnya keluar", "Developer menulis kode berikutnya keluar saat gamenya mencapai 10.000 like. Target sebelumnya 5.000 like."],
      en: ["When the next code comes out", "The developer says the next code comes at 10,000 likes. The previous target was 5,000 likes."],
    },
    {
      id: ["Kalau gamenya terasa berat", "Nyalakan Potato Mode di Settings. Mode ini dibuat untuk mengurangi lag di perangkat yang kurang kuat. Di Settings juga ada Skip Cutscenes."],
      en: ["If the game runs slowly", "Turn on Potato Mode in Settings. It was added to reduce lag on lower-end devices. Settings also has Skip Cutscenes."],
    },
  ],
  gambar: [],
  sumberUpdate: {
    url: "https://www.roblox.com/communities/528251375/Grows-Underground",
    id: ["Dirangkum dari pengumuman resmi di", "grup Roblox Grows Underground"],
    en: ["Summarised from the official announcements in the", "Grows Underground Roblox group"],
  },
  update: [
    { waktu: "2026-12-26T16:22:00Z", besar: true, kode: ["PULL"],
      id: ["Update 2: event cuaca, Zeph, dan Sky Egg", "Tiap cuaca pembawa mutation sekarang punya event sendiri, dan Zeph datang membawa quest."],
      en: ["Update 2: weather events, Zeph and the Sky Egg", "Every weather that brings a mutation now has its own event, and Zeph arrives with quests."],
      rincian: {
        id: ["16 event cuaca, dengan Mutation Fruit sebagai hadiahnya", "Zeph the Sky Traveler datang tiap 15 menit", "Sky Egg dengan 3 pet baru dari kartu 7 hari Zeph", "Daily Rewards mulai lagi sesudah 7 hari", "Opsi Skip Cutscenes di Settings", "Barang yang dipilih di inventory masuk ke toolbar", "Tombol info baru yang menjelaskan benih Gen", "Chat menyala di konsol, dan tampilan di HP lebih bersih"],
        en: ["16 weather events, with Mutation Fruits as the prize", "Zeph the Sky Traveler lands every 15 minutes", "A Sky Egg with 3 new pets from Zeph's 7-day card", "Daily Rewards restart after 7 days", "A Skip Cutscenes option in Settings", "Items picked in the inventory go to the toolbar", "A new info button explaining Gen seeds", "Chat is on for console, and the phone screen is cleaner"],
      } },
    { waktu: "2026-12-24T19:26:00Z", besar: true, kode: [],
      id: ["Buff besar untuk ember air", "Semua ember menyiram lebih cepat. Kode LUCKY juga diumumkan di sini, lewat deskripsi game."],
      en: ["A big buff for water buckets", "Every bucket waters faster. The code LUCKY was also announced here, through the game description."],
      rincian: {
        id: ["Ember gratis: 5x sampai 25x", "Gold: 10x sampai 40x", "Diamond: 15x sampai 70x", "Rainbow: 25x sampai 100x", "Potato Mode untuk mengurangi lag"],
        en: ["Free bucket: 5x up to 25x", "Gold: 10x up to 40x", "Diamond: 15x up to 70x", "Rainbow: 25x up to 100x", "Potato Mode to reduce lag"],
      } },
    { waktu: "2026-12-21T20:59:00Z", kode: [],
      id: ["Event pohon Natal", "Semua pemain menyiram satu pohon bersama untuk membuka hadiah. Penyiramannya selesai saat Natal, dan hadiah yang belum dibuka masuk ke inventory begitu kamu bermain lagi."],
      en: ["The Christmas tree event", "All players watered one tree together to unlock presents. Watering ended on Christmas Day, and unopened presents go to your inventory the next time you join."] },
    { waktu: "2026-12-19T17:22:00Z", besar: true, kode: [],
      id: ["Update 1: telur dan pet", "Update Natal dengan 32 pet, Bloom Pass, dan potion."],
      en: ["Update 1: eggs and pets", "The Christmas update, with 32 pets, the Bloom Pass and potions."],
      rincian: {
        id: ["32 pet baru dari telur yang ditanam di kebun", "Bloom Pass dengan 30 tingkat", "Potion x2 untuk Luck, Growth, dan Cash", "Diamond Vein Seed", "Skin pagar"],
        en: ["32 new pets from eggs planted in your garden", "A Bloom Pass with 30 tiers", "x2 potions for Luck, Growth and Cash", "The Diamond Vein Seed", "Fence skins"],
      } },
    { waktu: "2026-12-14T17:37:00Z", kode: [],
      id: ["Christmas Seed dan kunci tanaman", "Benih terbatas dengan 12 tanaman baru, dijual sampai 26 Desember."],
      en: ["The Christmas Seed and plant locking", "A limited seed with 12 new plants, on sale until 26 December."],
      rincian: {
        id: ["Tombol untuk memasang tanaman terbaik", "Kunci tanaman supaya yang langka tidak terjual", "Penghasilan offline menampilkan mutation yang terjadi selama kamu pergi", "Posisi dan alatmu disimpan saat server dimulai ulang"],
        en: ["A button to equip your best plants", "Plant locking, so rare ones are not sold", "Offline earnings show mutations that happened while you were away", "Your position and tool are saved when servers restart"],
      } },
    { waktu: "2026-12-11T15:12:00Z", kode: [],
      id: ["Mini game saat menyiram", "Permainan kecil yang bisa dimainkan sambil menyiram benih."],
      en: ["Watering mini games", "Small games you can play while you water your seeds."] },
    { waktu: "2026-12-08T20:46:00Z", kode: [],
      id: ["Upgrade ember dan cutscene baru", "Ember air bisa di-upgrade, tarikan langka punya cutscene baru, dan beberapa bug di Android diperbaiki."],
      en: ["Bucket upgrades and new cutscenes", "Water buckets can be upgraded, rare pulls have new cutscenes, and several Android bugs were fixed."] },
  ],
};
