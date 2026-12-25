// Catatan KodeGG untuk Chop a Tree and Grow an Egg (Roblox, CloudyHouse Studio). Bahan: #announcements, #updates, #events,
// #codes, dan #tips-and-guides Discord resminya (30 Nov sampai 19 Des 2026, diekspor pemilik situs 21 Des 2026; kodenya
// di worker/src/pengumuman-manual.mjs), serta deskripsi dan event resminya di Roblox (API publik, 21 Des 2026).
// Update 25 Des 2026 (Galaxy Graveyard) dari #updates; bagian "QOL & IMPROVEMENTS" di pesannya kosong.
//
// Yang berubah ditulis versi terakhirnya: cash dihapus dari Market 14 Des (Update 14 masih menyebut Cash or Points), dan
// akhir event Natal jadi 2 Jan di pengumuman 19 Des (sebelumnya 7 Jan, yang masih tertulis di deskripsi gamenya).
// Angka peluang dan boost mutation dari #tips-and-guides, terakhir diedit 7 Des. Bloom, Nebula, dan Candy Cane datang
// sesudahnya, jadi angkanya belum ada dan ditulis begitu. Jumlah zona tidak ditotal: deskripsinya masih menulis 17.
// Sengaja TIDAK ditulis: harga Robux, kontes video berhadiah Robux, urusan staff. Tak ada yang diuji di dalam game.
const t = (id, en) => ({ id, en });
/** [nama, 1 banding berapa, boost]. Developer menulis angka Inggris. */
const MUTASI = [
  ["Divine", "23,040", "50"], ["Astral", "11,520", "40"], ["Void", "960", "20"], ["Frozen", "300", "12"], ["Dark Matter", "733", "10"], ["Volcanic", "250", "10"], ["Rainbow", "600", "6"],
  ["Diamond", "300", "4"], ["Toxic", "100", "2.5"], ["Gold", "125", "2"], ["Chocolate", "62", "1.9"], ["Electric", "75", "1.8"], ["Shiny", "50", "1.4"], ["Wet", "60", "1.4"],
];

export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: t("Mutation, Giant Egg & Event Natal", "Mutations, Giant Egg & Christmas"),
    update: t(
      "Update Chop a Tree and Grow an Egg sejak event Natal dimulai: Update 12, 13, 14, Christmas Update, Galaxy Graveyard, dan patch di antaranya, beserta kodenya.",
      "Chop a Tree and Grow an Egg updates since the Christmas event began: Updates 12, 13 and 14, the Christmas Update, Galaxy Graveyard and the patches in between, with codes.",
    ),
    panduan: t(
      "Peluang dan boost semua mutation, cara ikut Giant Egg, isi event Natal, aturan Market, dan pengaturan untuk HP lemah.",
      "Odds and boost of every mutation, how the Giant Egg works, the Christmas event, Market rules and settings for weak phones.",
    ),
  },
  diperbarui: "2026-12-25T14:30:00Z",
  ringkas: t(
    "Chop a Tree and Grow an Egg adalah simulator di Roblox dari CloudyHouse Studio. Kamu menebang pohon buah, membawa buahnya pulang sebelum dicuri, lalu memberikannya ke telur supaya menetas jadi pet yang lebih bagus. Gamenya dibuat November 2026 dan sudah dikunjungi 67 juta kali. Semua kodenya memberi boost Strength dan Cash sementara.",
    "Chop a Tree and Grow an Egg is a Roblox simulator by CloudyHouse Studio. You chop fruit trees, run the fruit home before someone steals it, then feed it to your egg so it hatches into a better pet. The game was created in November 2026 and has passed 67 million visits. Every code gives a temporary Strength and Cash boost.",
  ),
  mendatang: [
    {
      sampai: "2026-12-26T13:00:00Z",
      id: ["Save the Snowman berakhir 26 Desember 20.00 WIB", "Event ini cuma 24 jam. Susun keenam bagian tubuh Puddles sebelum itu untuk mendapat Jolly Chestnut. Admin Abuse Natal ketiga dijadwalkan mulai di jam yang sama."],
      en: ["Save the Snowman ends on 26 December at 13:00 UTC", "The event lasts only 24 hours. Rebuild all 6 parts of Puddles before then to get the Jolly Chestnut. The third Christmas Admin Abuse is scheduled to start at the same time."],
    },
    {
      sampai: "2026-12-29T15:00:00Z",
      id: ["Event CHRISTMAS UPDATE sampai 29 Desember 22.00 WIB", "Itu jadwal di halaman Roblox resminya, mulai 25 Desember. Christmas Present dari Giant Christmas Tree juga dijadwalkan bisa dibuka sejak tanggal 25."],
      en: ["CHRISTMAS UPDATE event until 29 December, 15:00 UTC", "That is the schedule on the official Roblox page, starting on 25 December. The Christmas Present from the Giant Christmas Tree was also set to open from the 25th."],
    },
    {
      sampai: "2027-01-02T23:59:00Z",
      id: ["Event Natal sampai 2 Januari", "Itu tanggal di pengumuman 19 Desember. Deskripsi gamenya masih menulis 7 Januari, jadi lebih aman pakai cokelatmu sebelum tanggal 2."],
      en: ["The Christmas event runs until 2 January", "That is the date in the 19 December announcement. The game description still says 7 January, so it is safer to spend your chocolate before the 2nd."],
    },
  ],
  ejaan: [
    { kode: "200FRUITS", id: "angka 200 di depan, dan FRUITS dengan huruf S", en: "200 comes first, and FRUITS ends in an S" },
    { kode: "CHOCOTRADE", id: "CHOCO dan TRADE disambung, bukan CHOCOLATETRADE", en: "CHOCO and TRADE joined together, not CHOCOLATETRADE" },
    { kode: "GIANTEGG", id: "GIANT dan EGG disambung, dengan dua huruf G di ujung", en: "GIANT and EGG joined together, ending in a double G" },
  ],
  ditolak: t(
    "Ketik kodenya di kotak paling bawah menu Shop. Tidak satu pun kodenya diumumkan dengan batas waktu, jadi penyebab yang paling mungkin adalah salah ketik atau kodenya sudah pernah kamu tukar.",
    "Type the code in the box at the very bottom of the Shop. None of the codes were announced with an end date, so the most likely causes are a typo or a code you have already redeemed.",
  ),
  angka: [
    {
      judul: t("Semua mutation, peluang, dan boost-nya", "Every mutation, its odds and its boost"),
      ket: t("Dari channel tips Discord resminya, terakhir diedit 7 Desember 2026. Aurora dan Jolly dari update 25 Desember. Boost ditulis sebagai pengali.", "From the tips channel on the official Discord, last edited on 7 December 2026. Aurora and Jolly come from the 25 December update. The boost is a multiplier."),
      baris: [
        { nama: "Aurora", id: "150x Cash, dan bisa digabung dengan mutation lain. Eksklusif dari Cosmic Aurora Whale, yang stoknya hanya 2.500.", en: "150x Cash, and it stacks with other mutations. Exclusive to the Cosmic Aurora Whale, limited to 2,500." },
        { nama: "Jolly", id: "75x Cash. Dari Jolly Chestnut, hadiah menyelesaikan Save the Snowman.", en: "75x Cash. From the Jolly Chestnut, the reward for finishing Save the Snowman." },
        ...MUTASI.map(([nama, n, x]) => ({ nama, id: `Boost ${x.replace(".", ",")}x. Peluang 1 banding ${n.replace(",", ".")}.`, en: `${x}x boost. Odds of 1 in ${n}.` })),
        { nama: "Giant", id: "Boost 150% sampai 1.000%. Peluang 1 banding 33.", en: "150% to 1,000% boost. Odds of 1 in 33." },
        { nama: "Bloom, Nebula, Candy Cane", id: "Datang di Christmas Update, dan angkanya belum diumumkan.", en: "Arrived in the Christmas Update, with no numbers announced yet." },
      ],
    },
    {
      judul: t("Supaya buah dan telurmu tidak dicuri", "Keeping your fruit and egg safe"),
      ket: t("Urutannya dari channel tips Discord resminya.", "The order comes from the tips channel on the official Discord."),
      baris: [
        { nama: t("1. Kumpulkan dulu", "1. Gather first"), id: "Simpan semua buah bermutasi yang kamu mau sebelum memberi makan telur. Tasnya muat 200 buah.", en: "Collect all the mutated fruit you want before feeding your egg. The bag holds 200 fruits." },
        { nama: t("2. Beri makan pelan-pelan", "2. Feed slowly"), id: "Tunggu buahnya hilang sebelum memberi yang berikutnya. Memberi makan terlalu cepat memicu bug telur.", en: "Wait for each fruit to disappear before giving the next. Spam feeding triggers an egg bug." },
        { nama: t("3. Angkat telurnya", "3. Pick up the egg"), id: "Begitu semuanya masuk, ambil telurmu supaya aman.", en: "Once everything is in, pick up your egg to keep it safe." },
        { nama: "Bear trap", id: "Pasang untuk menangkap pencuri. Pentunganmu juga bisa menjatuhkan orang yang membawa buah.", en: "Set one to catch thieves. Your bat can also knock down anyone carrying fruit." },
        { nama: "Mutation Garden", id: "Tanam satu buah di base, dan buah itu mendapat mutation selama kamu bermain. Tingkatkan dengan Time Points.", en: "Plant a fruit in your base and it rolls mutations while you play. Upgrade it with Time Points." },
      ],
    },
    {
      judul: t("Cara ikut Giant Egg di Admin Abuse", "How the Giant Egg works in Admin Abuse"),
      ket: t("Dari penjelasan developer untuk event pertamanya, 5 Desember 2026. Giant Egg kembali lagi 12 Desember.", "From the developer's guide to the first event on 5 December 2026. The Giant Egg returned on 12 December."),
      baris: [
        { nama: t("1. Langit menggelap", "1. The sky turns dark"), id: "Pohon dikunci dan semua pemain dikembalikan ke base.", en: "Trees are locked and everyone is sent back to their base." },
        { nama: t("2. Meteor jatuh", "2. The meteor lands"), id: "Telurnya muncul di tengah plaza, dan semua pohon di semua zona menumbuhkan Meteor Fruit.", en: "The egg appears in the middle of the plaza, and every tree in every zone grows Meteor Fruits." },
        { nama: t("3. Beri makan telurnya", "3. Feed the egg"), id: "Bawa Meteor Fruit ke telur dan tahan tombolnya. 1 buah bernilai 1 poin, tanpa batas.", en: "Bring Meteor Fruits to the egg and hold to feed. 1 fruit is worth 1 point, with no limit." },
        { nama: t("4. Menetas serentak", "4. It hatches everywhere"), id: "Semua server mengisi telur yang sama, paling lama 10 menit.", en: "Every server fills the same egg, for 10 minutes at most." },
        { nama: t("Hadiah", "Rewards"), id: "Pet Giant untuk semua yang memberi minimal 1 buah, semua telur di pen langsung siap menetas, dan peluang mutation 10x selama 20 menit.", en: "A Giant pet for everyone who fed at least 1 fruit, every egg in your pen ready to hatch, and 10x mutation odds for 20 minutes." },
        { nama: t("Persiapan", "Getting ready"), id: "Masuk sebelum mulai dan penuhi pen dengan telur. Meteor Fruit hilang begitu telurnya menetas.", en: "Join before it starts and fill your pen with eggs. Meteor Fruits disappear when the egg hatches." },
      ],
    },
    {
      judul: t("Cara menyelesaikan Save the Snowman", "How to finish Save the Snowman"),
      ket: t("Dari update 25 Desember 2026. Event ini berakhir 26 Desember jam 20.00 WIB.", "From the 25 December 2026 update. The event ends on 26 December at 13:00 UTC."),
      baris: [
        { nama: t("1. Kumpulkan Snow", "1. Collect Snow"), id: "Tebang Snowy Trees di semua zona. Pohon yang bercahaya memberi Snow tambahan.", en: "Chop Snowy Trees across every zone. Glowing trees grant extra Snow." },
        { nama: t("2. Susun Puddles", "2. Rebuild Puddles"), id: "Ada 6 bagian tubuh. Hadiahnya antara lain 2x Strength Potion baru, Cash, dan Void Chestnut.", en: "He has 6 body parts. Rewards include new 2x Strength Potions, Cash and a Void Chestnut." },
        { nama: t("3. Hadiah akhirnya", "3. The final reward"), id: "Jolly Chestnut, yang memberi mutation Jolly senilai 75x Cash.", en: "The Jolly Chestnut, which grants the Jolly mutation worth 75x Cash." },
      ],
    },
    {
      judul: t("Isi event Natal", "What the Christmas event has"),
      ket: t("Dari Update 12 dan Christmas Update, 19 Desember 2026.", "From Update 12 and the Christmas Update on 19 December 2026."),
      baris: [
        { nama: "Lucky Wheel", id: "Satu putaran gratis tiap jam, dengan 2 sleigh mount yang bisa dimenangkan.", en: "One free spin every hour, with 2 sleigh mounts to win." },
        { nama: "Giant Christmas Tree", id: "Tebang bersama satu server untuk boost x2 dan Christmas Present, yang bisa dibuka mulai 25 Desember.", en: "Chop it with the whole server for x2 boosts and a Christmas Present, which opens from 25 December." },
        { nama: "Sleigh Crash & Santa's Night", id: "Salah satunya muncul tiap 3 jam.", en: "One of them happens every 3 hours." },
        { nama: "Gift", id: "Buka di pen untuk mendapat Chestnut yang bermutasi.", en: "Open them in your pen for a mutated Chestnut." },
        { nama: "The Goblin", id: "Masukkan kunci ke potnya, dan kamu mendapat pet dengan cash sampai +50%.", en: "Put a key in his pot to get a pet with up to +50% cash." },
        { nama: "Christmas Shop", id: "Tukarkan cokelat dari pohon Chocolate dengan mount Yule Reindeer, kapak Natal, base skin, dan lainnya.", en: "Trade chocolate from Chocolate trees for the Yule Reindeer mount, a Christmas axe, a base skin and more." },
        { nama: "Primal Altar", id: "Tetaskan salah satu dari 6 Primal Titan, yang nilainya sampai 5x pet terbaikmu.", en: "Hatch one of 6 Primal Titans, worth up to 5x your best pet." },
      ],
    },
    {
      judul: t("Aturan Market dan trade", "Market and trading rules"),
      ket: t("Dari pengumuman 7 sampai 14 Desember 2026.", "From announcements between 7 and 14 December 2026."),
      baris: [
        { nama: "Market", id: "Kios di lobby untuk jual beli pet, telur, dan buah dengan pemain dari semua server.", en: "A stall in the lobby where you buy and sell pets, eggs and fruits with players from every server." },
        { nama: t("Mata uangnya", "Its currency"), id: "Hanya Points ($P). Cash sudah dihapus dari Market, dan developer bilang tidak akan kembali.", en: "Points ($P) only. Cash was removed from the Market, and the developer says it will never return." },
        { nama: t("Pajak titip", "Deposit tax"), id: "Ada biaya saat menaruh barang, untuk menahan spam dan inflasi.", en: "Listing an item costs a fee, which limits spam and inflation." },
        { nama: t("Harga termurah", "Lowest price"), id: "Barang yang sama dikelompokkan, dan harga terendahnya langsung terlihat saat kamu menjual.", en: "Identical items are grouped, and you see the lowest price when you sell." },
        { nama: t("Cokelat Natal", "Christmas chocolate"), id: "Bisa ikut ditukar lewat trade.", en: "Can be included in trades." },
      ],
    },
    {
      judul: t("Boost yang gampang terlewat", "Boosts that are easy to miss"),
      ket: t("Dari catatan update dan deskripsi resmi gamenya.", "From the update notes and the official game description."),
      baris: [
        { nama: t("Main bareng teman", "Playing with friends"), id: "+10% untuk tiap teman di server yang sama, sampai +30%.", en: "+10% for each friend in your server, up to +30%." },
        { nama: t("Kapak", "Axes"), id: "Bonusnya x1,2 sampai x2,75, dan tertulis di toko kapak.", en: "They give x1.2 to x2.75, shown in the axe shop." },
        { nama: t("Mount dan trail", "Mounts and trails"), id: "Yang terbaik selalu memberi boost, walau sedang tidak dipakai. Mount menaikkan Strength sampai x100.", en: "Your best ones always boost you, even when not in use. Mounts raise Strength up to x100." },
        { nama: t("Latihan AFK", "AFK training"), id: "Kamu tidak lagi dikeluarkan sesudah 20 menit di log, kecuali sendirian di private server.", en: "You are no longer kicked after 20 minutes at your log, unless you are alone in a private server." },
        { nama: "Giant pet", id: "Hadiah Giant Egg menghasilkan 100% dari pet terbaikmu, 1 per pen.", en: "The Giant Egg reward earns 100% of your best pet, 1 per pen." },
      ],
    },
    {
      judul: t("Zona dan pet yang datang belakangan", "Later zones and pets"),
      ket: t("Dari catatan Update 13, 14, Christmas Update, dan update 25 Desember.", "From the notes of Update 13, 14, the Christmas Update and the 25 December update."),
      baris: [
        { nama: "Update 13", id: "Thunder Peaks, Abyssal Reef, Ember Wastes, Frozen Throne, dan Cosmic Gate, masing-masing dengan buah dan telur baru.", en: "Thunder Peaks, Abyssal Reef, Ember Wastes, Frozen Throne and Cosmic Gate, each with a new fruit and egg." },
        { nama: "Cosmic", id: "Rarity baru dengan Void Megalodon, Nebula Serpent, Solar Scarab, Eclipse Dragon, Aurora Mantis, dan Galaxy Colossus.", en: "A new rarity with Void Megalodon, Nebula Serpent, Solar Scarab, Eclipse Dragon, Aurora Mantis and Galaxy Colossus." },
        { nama: "Gen 2", id: "Zona Mechanical 23 sampai 25, dengan Brass Acorn, Neon Avocado, Iron Pinecone, serta telur Steam, Neon, dan Mecha.", en: "Mechanical zones 23 to 25, with Brass Acorn, Neon Avocado, Iron Pinecone, plus the Steam, Neon and Mecha eggs." },
        { nama: "Christmas Update", id: "3 zona lagi, 3 buah dan telur, 18 pet Gen 2, dan incubator sampai level 45.", en: "3 more zones, 3 fruits and eggs, 18 Gen 2 pets, and incubators up to level 45." },
        { nama: "Galaxy Graveyard", id: "Zona sesudah Quantum Core, dengan buah Gravity Papaya. Quantum Egg berevolusi jadi Black Hole Egg, dan ada 6 pet baru, termasuk Planetback Turtle, Starlure Anglerfish, dan Cosmic Black Hole Cyclops.", en: "The zone beyond Quantum Core, with the Gravity Papaya fruit. The Quantum Egg evolves into the Black Hole Egg, and there are 6 new pets, including the Planetback Turtle, Starlure Anglerfish and Cosmic Black Hole Cyclops." },
        { nama: t("Latihan dan incubator", "Training and incubator"), id: "Sejak 25 Desember ada 2 level latihan baru, Planet Crusher dan Galaxy Breaker, dan incubator bisa sampai Level 46.", en: "Since 25 December there are 2 new training levels, Planet Crusher and Galaxy Breaker, and the incubator goes up to Level 46." },
      ],
    },
    {
      judul: t("Pengaturan untuk HP yang lemah", "Settings for weaker phones"),
      ket: t("Semuanya ada di tombol pengaturan di dalam game.", "All of them are under the settings button in the game."),
      baris: [
        { nama: "Low graphics", id: "Menyala sendiri kalau HP-mu lag, atau nyalakan sendiri.", en: "Turns on by itself when your phone lags, or switch it on yourself." },
        { nama: "Mutation effects", id: "Matikan supaya gamenya lebih mulus.", en: "Turn it off for a smoother game." },
        { nama: "Small pets", id: "Pet Giant ditampilkan lebih kecil.", en: "Shows Giant pets smaller." },
        { nama: "Hide others' pets", id: "Menyembunyikan pet pemain lain.", en: "Hides other players' pets." },
        { nama: "Pet alerts", id: "Mematikan pengumuman pet langka. Kabarnya tetap ada di tab Pets di chat.", en: "Turns off rare pet announcements. They still show in the Pets chat tab." },
        { nama: "Legacy lighting", id: "Mengembalikan pencahayaan sebelum 15 Desember.", en: "Brings back the lighting from before 15 December." },
      ],
    },
  ],
  lain: [
    {
      id: ["Awas tautan Roblox palsu saat trade", "Developer mendapat laporan soal tautan private server palsu yang meminta pembeli login. Undangan yang asli diawali https://www.roblox.com/share, dan alamatnya harus persis www.roblox.com. Jangan pernah memasukkan data login lewat tautan dari orang lain."],
      en: ["Beware of fake Roblox links when trading", "The developer received reports of fake private server links that ask buyers to log in. A real invite starts with https://www.roblox.com/share, and the address must be exactly www.roblox.com. Never enter your login details through someone else's link."],
    },
    {
      id: ["Script auto-farm bisa bikin akunmu diblokir", "Teleport ke zona pohon dan terbang sudah diblokir, dan script auto-farm terkena ban otomatis. Developer juga menulis bahwa pemain yang mengajukan banding padahal memang memakai cheat akan diblokir permanen."],
      en: ["Auto-farm scripts can get you banned", "Teleporting into tree zones and flying are blocked, and auto-farm scripts are banned automatically. The developer also says that players who appeal a ban while knowing they cheated will be banned for good."],
    },
  ],
  gambar: [],
  sumberUpdate: {
    url: "https://discord.gg/JcaRBhhFWg",
    id: ["Dirangkum dari pengumuman di", "Discord resmi Chop a Tree and Grow an Egg"],
    en: ["Summarised from the announcements on the", "official Chop a Tree and Grow an Egg Discord"],
  },
  update: [
    { waktu: "2026-12-25T13:45:00Z", besar: true, kode: [], url: "https://discord.com/channels/1576877261209206834/1576877890530975805/1586016978529820764",
      id: ["Galaxy Graveyard & Save the Snowman", "Zona baru sesudah Quantum Core, bersama event 24 jam yang berakhir 26 Desember jam 20.00 WIB."],
      en: ["Galaxy Graveyard & Save the Snowman", "A new zone beyond Quantum Core, together with a 24-hour event that ends on 26 December at 13:00 UTC."],
      rincian: {
        id: ["Galaxy Graveyard: buah Gravity Papaya, Black Hole Egg, dan 6 pet baru", "Save the Snowman: tebang Snowy Trees dan susun 6 bagian tubuh Puddles", "Jolly: mutation baru senilai 75x Cash, dari Jolly Chestnut", "Latihan: Planet Crusher dan Galaxy Breaker", "Incubator: sekarang sampai Level 46", "Cosmic Aurora Whale: +90% Cash Boost untuk seluruh pen dan mutation Aurora senilai 150x Cash, stoknya 2.500"],
        en: ["Galaxy Graveyard: the Gravity Papaya fruit, the Black Hole Egg and 6 new pets", "Save the Snowman: chop Snowy Trees and rebuild all 6 parts of Puddles", "Jolly: a new mutation worth 75x Cash, from the Jolly Chestnut", "Training: Planet Crusher and Galaxy Breaker", "Incubator: now up to Level 46", "Cosmic Aurora Whale: +90% Cash Boost for your entire pen and the Aurora mutation worth 150x Cash, limited to 2,500"],
      } },
    { waktu: "2026-12-24T13:00:00Z", kode: [], url: "https://discord.com/channels/1576877261209206834/1576877880351391764/1585642488406999141",
      id: ["Christmas Admin Abuse", "Admin Abuse tiga hari berturut-turut, 24 sampai 26 Desember, mulai jam 20.00 WIB, dengan DOUBLE $P."],
      en: ["Christmas Admin Abuse", "Admin Abuse three days in a row, 24 to 26 December, starting at 13:00 UTC, with DOUBLE $P."] },
    { waktu: "2026-12-19T15:11:00Z", besar: true, kode: ["CHRISTMAS"],
      id: ["Christmas Update", "Update terbesarnya sejauh ini, dengan acara Natal baru, 3 zona, dan Primal Titan."],
      en: ["Christmas Update", "Its biggest update so far, with new Christmas activities, 3 zones and the Primal Titans."],
      rincian: {
        id: ["Natal: Lucky Wheel, Giant Christmas Tree, Gift, The Goblin, serta Sleigh Crash atau Santa's Night tiap 3 jam", "Konten: 3 zona, 3 buah dan telur, dan 18 pet Gen 2", "Primal Altar: 6 Primal Titan", "Mutation: Bloom, Nebula, dan Candy Cane", "Incubator: sekarang sampai level 45", "Boost: trail dan mount terbaikmu selalu aktif"],
        en: ["Christmas: Lucky Wheel, Giant Christmas Tree, Gifts, The Goblin, plus Sleigh Crash or Santa's Night every 3 hours", "Content: 3 zones, 3 fruits and eggs, and 18 Gen 2 pets", "Primal Altar: 6 Primal Titans", "Mutations: Bloom, Nebula and Candy Cane", "Incubators: now up to level 45", "Boosts: your best trail and mount are always active"],
      } },
    { waktu: "2026-12-15T22:22:00Z", kode: [],
      id: ["Performa dan keamanan", "Masalah server dibereskan, FPS naik, dan pencahayaannya jadi lebih terang."],
      en: ["Performance and security", "Server issues were fixed, FPS improved, and the lighting became brighter."] },
    { waktu: "2026-12-14T14:06:00Z", kode: [],
      id: ["Cash dihapus dari Market", "Pemain baru bisa sampai zona terakhir dalam 24 jam tanpa memahami mutation, jadi Market kini hanya memakai Points."],
      en: ["Cash removed from the Market", "New players could reach the last zones within 24 hours without learning mutations, so the Market now uses Points only."] },
    { waktu: "2026-12-13T13:02:00Z", kode: ["BOB"],
      id: ["Market 2.0", "Barang yang sama dikelompokkan, dan pengumuman pet langka pindah ke tab chat sendiri."],
      en: ["Market 2.0", "Identical items are grouped, and rare pet alerts moved to their own chat tab."],
      rincian: {
        id: ["Market: harga terendah, pencarian, dan filter mutation", "Garden: tahan tombolnya untuk membeli, jadi tidak ada lagi pembelian tak sengaja", "Pengaturan: Mutation effects bisa dimatikan"],
        en: ["Market: lowest price, search and mutation filters", "Garden: hold the button to buy, so no more accidental purchases", "Settings: Mutation effects can be turned off"],
      } },
    { waktu: "2026-12-12T12:56:00Z", besar: true, kode: ["GIANTEGG"],
      id: ["Update 14: Giant Egg kembali", "Generasi pet kedua datang bersama Market dan Giant Egg yang kedua."],
      en: ["Update 14: The Giant Egg returns", "A second generation of pets arrived together with the Market and the second Giant Egg."],
      rincian: {
        id: ["Gen 2: 3 zona Mechanical, yaitu 23 sampai 25", "Telur: Steam, Neon, dan Mecha", "Market: jual beli dengan pemain dari semua server", "The Frost King: mount terbatas di Christmas Shop", "Equip Best: pasang pet terbaik sekali tekan"],
        en: ["Gen 2: 3 Mechanical zones, 23 to 25", "Eggs: Steam, Neon and Mecha", "Market: trade with players from every server", "The Frost King: a limited mount in the Christmas Shop", "Equip Best: fill your pen with your best pets in one tap"],
      } },
    { waktu: "2026-12-07T11:41:00Z", kode: ["CHOCOTRADE"],
      id: ["Minor Update #2", "Cokelat Natal bisa ditukar, dan jendela trade-nya dibuat ulang."],
      en: ["Minor Update #2", "Christmas chocolate can be traded, and the trade window was remade."],
      rincian: {
        id: ["Trade: cari barang menurut nama, rarity, mutation, atau Giant", "Latihan AFK: tidak lagi dikeluarkan sesudah 20 menit", "Boost teman: +10% per teman, sampai +30%", "Pengaturan: Pet alerts dan Small pets"],
        en: ["Trading: search by name, rarity, mutation or Giant", "AFK training: no more kick after 20 minutes", "Friend boost: +10% per friend, up to +30%", "Settings: Pet alerts and Small pets"],
      } },
    { waktu: "2026-12-06T11:34:00Z", kode: ["200FRUITS"],
      id: ["Minor Update #1", "Tas buah jadi muat 200, dan anti-cheat-nya diperketat."],
      en: ["Minor Update #1", "The fruit bag now holds 200, and the anti-cheat got stricter."],
      rincian: {
        id: ["Tas buah: dari 100 jadi 200", "Titel: 100 teratas di Cash atau Playtime tampil di atas kepala", "Dupe: tiap telur, pet, dan buah punya ID sendiri, dan salinannya dihapus", "Anti-cheat: teleport dan terbang diblokir"],
        en: ["Fruit bag: from 100 to 200", "Titles: the top 100 in Cash or Playtime show above your head", "Dupes: every egg, pet and fruit has its own ID, and copies are removed", "Anti-cheat: teleporting and flying are blocked"],
      } },
    { waktu: "2026-12-05T13:00:00Z", kode: [],
      id: ["Admin Abuse pertama", "Giant Egg pertama jatuh di plaza, dan semua server mengisinya bersama."],
      en: ["First Admin Abuse", "The first Giant Egg crashed into the plaza, and every server filled it together."] },
    { waktu: "2026-12-05T12:50:00Z", besar: true, kode: ["METEOR"],
      id: ["Update 13", "Lima zona baru, rarity Cosmic, dan kebun untuk memutasi buah."],
      en: ["Update 13", "Five new zones, the Cosmic rarity, and a garden that mutates your fruit."],
      rincian: {
        id: ["Zona: Thunder Peaks, Abyssal Reef, Ember Wastes, Frozen Throne, dan Cosmic Gate", "Cosmic: 6 pet baru", "Astral: mutation baru, hanya kalah langka dari Divine", "Mutation Garden: tanam buah di base", "Inventory: kunci, hapus, dan urungkan"],
        en: ["Zones: Thunder Peaks, Abyssal Reef, Ember Wastes, Frozen Throne and Cosmic Gate", "Cosmic: 6 new pets", "Astral: a new mutation, only Divine is rarer", "Mutation Garden: plant fruit in your base", "Inventory: lock, delete and undo"],
      } },
    { waktu: "2026-11-30T14:17:00Z", besar: true, kode: ["SANTA"],
      id: ["Update 12: Christmas Event", "Map bersalju, mutation Chocolate, dan animasi menetas yang baru."],
      en: ["Update 12: Christmas Event", "A snowy map, the Chocolate mutation and new hatch animations."],
      rincian: {
        id: ["Chocolate: mutation terbatas yang tetap menempel sesudah event selesai", "Christmas Shop: belanjakan cokelatmu untuk mount, kapak, dan base skin", "Gift: beli barang toko untuk teman satu server", "Menetas: dari LUCKY sampai INSANE LUCK, dengan peluang asli di layar"],
        en: ["Chocolate: a limited mutation that stays after the event", "Christmas Shop: spend chocolate on mounts, an axe and a base skin", "Gifts: buy shop items for a friend in your server", "Hatching: from LUCKY to INSANE LUCK, with the real odds on screen"],
      } },
    { waktu: "2026-11-04T12:34:00Z", kode: [],
      id: ["Gamenya dibuat", "Tanggal ini dari halaman Roblox-nya. Server Discord-nya baru dibuka 30 November, jadi isi Update 1 sampai 11 tidak tercatat di sana."],
      en: ["The game was created", "This date comes from its Roblox page. The Discord server only opened on 30 November, so Updates 1 to 11 are not documented there."] },
  ],
};
