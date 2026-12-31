// Catatan KodeGG untuk Roll for Cars (Roblox, Triple Fox Games). Bahan: #announcements, #sub-announcements, dan #codes
// Discord studionya (29 Nov sampai 20 Des 2026, diekspor pemilik situs 21 Des 2026; kodenya di
// worker/src/pengumuman-manual.mjs); panduan tim studio di forum Discord-nya beserta dua rekaman layar (ditempel pemilik
// situs hari yang sama); serta deskripsi, event, dan badge resminya di Roblox (API publik, 21 Des 2026). Update 2.7 dari
// #announcements (22 Des), Update 2.9 dari event resminya di Roblox (dibaca 27 Des 2026), Update 2.9.1 dari #announcements (28 Des).
// Update 2.9.5 dan New Year Container dari #announcements (30 Des); soal trading dari #sub-announcements (29 Des); jadwal dari event resminya di Roblox (30 Des 2026).
// Update 2.9.5 rilis lebih awal: #announcements 31 Des 2026, 19:42 UTC. Update 2.9.1 di riwayat: #announcements 28 Des 2026.
//
// Panduan forum menulis 5 mobil untuk tiap merge. Rekaman layarnya memperlihatkan pilihan 3 dan 4 mobil dengan peluang 60%
// dan 80%, jadi ketiganya ditulis. Perkiraan mobil yang hilang juga dari layar itu (17 merge x 4 x 20% = 14; 31 x 3 x 40% = 37). Undangan Discord-nya tidak tetap, jadi sumbernya menaut halaman gamenya di Roblox.
// Sengaja TIDAK ditulis: harga Robux dan nama penulis panduan. Tak ada yang diuji di dalam game.
const t = (id, en) => ({ id, en });
const ribu = (n, l) => n.toLocaleString(l === "id" ? "id-ID" : "en-US");
/** [keluarga, pemain yang punya badge koleksi lengkapnya]. Urutan badge resminya; "Exclusive" = Exotic (lima keluarga pertama di badge 24 Okt sama dengan lima di layar Chances lama). */
const KELUARGA = [["Street", 101055], ["Drift", 57454], ["Sport", 108979], ["Rally", 99931], ["Exotic", 130511], ["Supercars", 69386], ["Hypercar", 88610], ["Prototypes", 47882], ["Ultimate", 32180], ["Flagships", 12788], ["Track Kings", 7330]];
/** [jumlah roll, pemain]. */
const ROLL = [[1000, 277017], [5000, 41924], [10000, 17820], [50000, 2710], [100000, 1093], [250000, 224], [500000, 45]];

export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: t("Merge, Truck Luck & Drag Race", "Merging, Truck Luck & Drag Racing"),
    update: t(
      "Semua update Roll for Cars sejak Merge Update: Update 1 sampai 2.9.5, tiga Admin Abuse pertama, dan jadwal Update 3, beserta kodenya.",
      "Every Roll for Cars update since the Merge Update: Update 1 to 2.9.5, the first three Admin Abuse events, and the date of Update 3, with codes.",
    ),
    panduan: t(
      "Peluang merge, cara mengatur Truck Luck, aturan Drag Race, Cash gratis tiap 10 menit, dan semua keluarga mobil.",
      "Merge odds, how to set your Truck Luck, Drag Race rules, free Cash every 10 minutes, and every car family.",
    ),
  },
  diperbarui: "2026-12-31T20:26:00Z",
  revisi: [
    { waktu: "2026-12-31T20:26:00Z", di: ["panduan"], id: "Dibetulkan: Update 2.9.5 rilis lebih awal, jadi Auto-Merge sudah bisa membuat Celestial dari mobil Void simpananmu. Ditambah: filter, Bulk Selling, Car Locking, dan harga baru warna parkir.", en: "Corrected: Update 2.9.5 came out early, so Auto-Merge can already make Celestial cars from your saved Void cars. Added: filters, Bulk Selling, Car Locking and the new parking color prices." },
    { waktu: "2026-12-30T20:23:00Z", di: ["panduan"], id: "Dibetulkan: Update 3 dan perombakan Drag Race diundur developer dari 3 ke 10 Januari. Ditambah: Celestial masuk Auto-Merge di Update 2.9.5, dan gamenya belum punya sistem trading.", en: "Corrected: the developer moved Update 3 and its Drag Race revamp from 3 to 10 January. Added: Celestial joins Auto-Merge in Update 2.9.5, and the game currently has no trading system." },
    { waktu: "2026-12-28T16:39:00Z", di: ["panduan"], id: "Ditambah: enam Limited Car, Daily Rewards 20 hari, dan pemberian booster ke teman dari Update 2.9.1.", en: "Added: the six Limited Cars, the 20-day Daily Rewards and gifting boosters to friends from Update 2.9.1." },
  ],
  ringkas: t(
    "Roll for Cars adalah simulator di Roblox dari Triple Fox Games. Kamu roll untuk mendapat container, membuka mobil dari dalamnya, lalu menaruhnya di track supaya menghasilkan Cash. Gamenya dibuat 9 Oktober 2026 dan sudah dikunjungi 22 juta kali. Banyak kodenya keluar saat Admin Abuse dan hanya berlaku 24 jam.",
    "Roll for Cars is a Roblox simulator by Triple Fox Games. You roll for containers, unbox the cars inside, then put them on your track to earn Cash. The game was created on 9 October 2026 and has passed 22 million visits. Many of its codes come out during Admin Abuse and last only 24 hours.",
  ),
  // Jadwal dari event resminya di Roblox (dibaca 30 Des 2026) dan #announcements 30 Des. Update 3 semula 27 Des, diundur ke 3 Jan pada 23 Des, lalu ke 10 Jan.
  mendatang: [
    {
      sampai: "2027-01-10T15:00:00Z",
      id: ["New Year Container, 1 Januari 07.00 WIB sampai 10 Januari 22.00 WIB", "Container berbayar berisi 5 mobil eksklusif, dan bisa kamu berikan ke teman. Instant Garage berhenti dijual permanen saat container ini mulai tersedia, dan yang sudah punya tetap memilikinya."],
      en: ["New Year Container, 1 January 00:00 UTC to 10 January 15:00 UTC", "A paid container with 5 exclusive cars, and you can gift it to friends. Instant Garage goes off sale permanently when this container becomes available, and owners keep it."],
    },
    {
      sampai: "2027-01-03T16:20:00Z",
      id: ["Admin Abuse 5, 3 Januari 22.00 WIB", "Event resminya menulis gift, kode, dan admin yang hadir langsung, sampai 23.20 WIB."],
      en: ["Admin Abuse 5, 3 January 15:00 UTC", "The official event lists gifts, codes and a live admin, until 16:20 UTC."],
    },
    {
      sampai: "2027-01-13T15:00:00Z",
      id: ["Update 3, 10 Januari 22.00 WIB", "Diundur dari 3 Januari. Drag Racing dirombak total, ditambah Season dengan hadiah unik dan Car Mastery."],
      en: ["Update 3, 10 January 15:00 UTC", "Moved from 3 January. A full Drag Racing revamp, plus Seasons with unique rewards and Car Mastery."],
    },
  ],
  ejaan: [
    { kode: "Force88", id: "hanya huruf F yang besar, dan angkanya di belakang", en: "only the F is a capital, and the number comes last" },
    { kode: "12MILLIONSVISITS", id: "MILLIONS dengan huruf S. Kode 8MILLIONVISITS tidak memakainya", en: "MILLIONS has an S. The code 8MILLIONVISITS does not" },
    { kode: "GARAGEBOOST3", id: "ini kode lain, bukan MOREGARAGEBOOST", en: "this is a different code from MOREGARAGEBOOST" },
  ],
  ditolak: t(
    "Kotak kodenya ada di Settings, ikon gerigi di kanan atas. Penyebab tersering adalah waktunya sudah habis: kode Admin Abuse hanya berlaku 24 jam.",
    "The code box is in Settings, the gear icon at the top right. The most common reason is time: Admin Abuse codes last only 24 hours.",
  ),
  angka: [
    {
      judul: t("Peluang merge dan hasilnya", "Merge odds and what you get"),
      ket: t("Gabungkan mobil dengan model dan tingkat yang sama. Dari panduan studio dan rekaman layarnya, 20 Desember 2026.", "Combine cars of the same model and tier. From the studio's guide and its screen recording, 20 December 2026."),
      baris: [
        { nama: t("5 mobil", "5 cars"), id: "Pasti berhasil, 100%.", en: "Always works, 100%." },
        { nama: t("4 mobil", "4 cars"), id: "Peluang 80%. Contoh di layarnya: dari 68 mobil, sekitar 14 akan hilang.", en: "80% chance. An example on the screen: out of 68 cars, about 14 will be lost." },
        { nama: t("3 mobil", "3 cars"), id: "Peluang 60%. Dari 93 mobil, sekitar 37 akan hilang, jadi simpan cara ini untuk mobil murah.", en: "60% chance. Out of 93 cars, about 37 will be lost, so keep this for cheap ones." },
        { nama: "Golden", id: "Pendapatan 3x mobil Normal.", en: "Earns 3x a Normal car." },
        { nama: "Diamond", id: "Pendapatan 10x. Dibuat dari mobil Golden.", en: "Earns 10x. Made from Golden cars." },
        { nama: "Void", id: "Pendapatan 30x. Dibuat dari mobil Diamond.", en: "Earns 30x. Made from Diamond cars." },
        { nama: "Celestial", id: "Pendapatan 100x. Hadir sejak Update 2.9, 27 Desember. Sejak Update 2.9.5, Auto-Merge bisa membuatnya dari mobil Void simpananmu. Hapus centang opsinya kalau kamu mau menyimpan mobil itu.", en: "Earns 100x. Added in Update 2.9 on 27 December. Since Update 2.9.5, Auto-Merge can make it from your saved Void cars. Uncheck the option if you want to keep them." },
        { nama: "Auto-Merge", id: "Terbuka di Rebirth 1. Pilih targetnya, dan tentukan apakah mobil di track ikut dipakai.", en: "Unlocks at Rebirth 1. Pick your targets and choose whether cars on your track are used." },
      ],
    },
    {
      judul: t("Limited Cars dan Daily Rewards", "Limited Cars and Daily Rewards"),
      ket: t("Dari Update 2.9.1, 28 Desember 2026. Stok Limited Cars terbatas.", "From Update 2.9.1, 28 December 2026. Limited Cars have limited stock."),
      baris: [
        { nama: "Formula Star & Formula Fuse", id: "Pendapatan 10x. Masing-masing 250.", en: "Earn 10x. 250 of each." },
        { nama: "Nissin GTR & BWM CSL M3", id: "Pendapatan 7x. Masing-masing 500.", en: "Earn 7x. 500 of each." },
        { nama: "Saudi Hyper Cop & Roma Ultra Cop", id: "Pendapatan 3x. Masing-masing 1.000.", en: "Earn 3x. 1,000 of each." },
        { nama: "Limited Boutique", id: "Tiap kunjungan menampilkan Limited Cars baru yang belum kamu punya.", en: "Every visit shows new Limited Cars that you do not own yet." },
        { nama: "Daily Rewards", id: "Berjalan 20 hari, dengan mobil di hari ke-3, 7, 10, 15, dan 20. Melewatkan satu hari tidak mengulang progress-mu.", en: "Lasts 20 days, with cars on days 3, 7, 10, 15 and 20. Missing a day does not reset your progress." },
      ],
    },
    {
      judul: t("Mengatur Truck Luck supaya dapat container incaranmu", "Setting your Truck Luck to get the container you want"),
      ket: t("Luck tertinggi tidak selalu paling pas. Dari panduan studio, 8 dan 14 Desember 2026, sebelum Update 2.9 menyeimbangkan ulang Luck.", "Maximum luck is not always the best choice. From the studio's guide, 8 and 14 December 2026, before Update 2.9 rebalanced Luck."),
      baris: [
        { nama: t("Tempatnya", "Where to go"), id: "Dekati truck, lalu ketuk Truck Luck untuk membuka daftar peluangnya.", en: "Go to the truck and tap Truck Luck to open the list of chances." },
        { nama: t("Cara manual", "By hand"), id: "Naikkan atau turunkan luck dengan tombol panah, dan lihat peluang tiap keluarga berubah.", en: "Raise or lower the luck with the arrows and watch each family's odds change." },
        { nama: t("Cara cepat", "The quick way"), id: "Ketuk container yang kamu mau, dan luck-nya menyesuaikan sendiri.", en: "Tap the container you want and the luck adjusts by itself." },
        { nama: t("Contohnya", "An example"), id: "Dengan luck 31.364% dari maksimal 78.466%, peluang Prototypes 21% dan Hypercar 17%.", en: "With luck at 31,364% out of a maximum of 78,466%, Prototypes sit at 21% and Hypercars at 17%." },
      ],
    },
    {
      judul: t("Dari mana Luck-mu berasal", "Where your Luck comes from"),
      ket: t("Semua angka ini saling dikalikan. Ini contoh satu pemain dari panduan studio, 8 Desember 2026, sebelum Update 2.9 menyeimbangkan ulang Luck.", "These all multiply each other. This is one player's example from the studio's guide, 8 December 2026, before Update 2.9 rebalanced Luck."),
      baris: [
        { nama: "Truck", id: "x1500. Ini pengali terbesar, dan naik lewat level truck-mu.", en: "x1500. This is the biggest multiplier, and it grows with your truck level." },
        { nama: "Rebirth", id: "x5. Batas rebirth-nya 20 sampai Update 2.9 menambah 10 level pada 27 Desember.", en: "x5. The rebirth cap was 20 until Update 2.9 added 10 levels on 27 December." },
        { nama: "Index", id: "x2,1. Ini dari koleksi mobil di menu Index.", en: "x2.1. This comes from your car collection in the Index menu." },
        { nama: "Friends", id: "x1,05 saat bermain bareng teman. Di contoh lain bonusnya 10%.", en: "x1.05 when playing with friends. In another example the bonus is 10%." },
        { nama: "Gamepass", id: "x3,9. Pass 2x Luck dan 3x Luck tidak menumpuk, yang berlaku hanya 3x.", en: "x3.9. The 2x Luck and 3x Luck passes do not stack, only the 3x counts." },
        { nama: t("Hasilnya", "The result"), id: "Luck 64.496%. Ketuk Luck di layar untuk melihat rincian punyamu.", en: "64,496% Luck. Tap Luck on the screen to see your own breakdown." },
      ],
    },
    {
      judul: t("Aturan Drag Race", "Drag Race rules"),
      ket: t("Dari panduan studio dan Update 2.5. Mode ini dirombak total di Update 3, 10 Januari 2027.", "From the studio's guide and Update 2.5. The mode gets a full revamp in Update 3, on 10 January 2027."),
      baris: [
        { nama: t("Kecepatan", "Speed"), id: "Semua mobil sama cepat, apa pun model, mutation, atau kategorinya.", en: "Every car is equally fast, whatever its model, mutation or category." },
        { nama: t("Lawan pemain", "Racing players"), id: "Tantang siapa saja di server yang sama. Pemenangnya mendapat mobil lawan, jadi jangan pertaruhkan yang terbaik.", en: "Challenge anyone in your server. The winner takes the other player's car, so do not bet your best one." },
        { nama: t("Lawan bot", "Racing bots"), id: "Hadiahnya sampai 30 kemenangan per hari, dengan bot sekuat Track Kings.", en: "Rewards for up to 30 wins a day, with bots as strong as Track Kings." },
        { nama: "Rank", id: "Tiap kemenangan memberi 1 Trophy. Rank baru membuka hadiah baru.", en: "Each win gives 1 Trophy. A new rank unlocks new rewards." },
        { nama: t("Tidak mau ditantang?", "Do not want invites?"), id: "Matikan Drag Invites di Settings.", en: "Turn off Drag Invites in Settings." },
      ],
    },
    {
      judul: t("Cash gratis dan pendapatan tambahan", "Free Cash and extra income"),
      ket: t("Dari panduan studio dan deskripsi resmi gamenya.", "From the studio's guide and the official game description."),
      baris: [
        { nama: "Free Cash", id: "Like dan favoritkan gamenya, lalu gabung grup Roblox Triple Fox Games. Klaimnya tiap 10 menit, di dekat track.", en: "Like and favorite the game, then join the Triple Fox Games group on Roblox. You can claim every 10 minutes, next to your track." },
        { nama: "Offline", id: "Mobil di track tetap menghasilkan Cash saat kamu tidak bermain.", en: "Cars on your track keep earning while you are away." },
        { nama: t("Kursi penonton", "Spectator seats"), id: "Upgrade kursinya untuk menambah Cash.", en: "Upgrade the seats for more Cash." },
        { nama: "Weekend Rush", id: "Event akhir pekan dengan boost x2, termasuk untuk Cash dan Luck.", en: "A weekend event with x2 boosts, including Cash and Luck." },
      ],
    },
    {
      judul: t("Track, parkir, dan garasi", "Track, parking and garage"),
      ket: t("Dari catatan Update 1 sampai 2.9.5.", "From the notes of Update 1 to 2.9.5."),
      baris: [
        { nama: "Track", id: "Dulu sampai 20 lantai, lalu Update 2.9 menambah 10 lantai pada 27 Desember. Batas mobilnya naik lewat upgrade, dan sebagian upgrade meminta rebirth, misalnya 120 ke 140 mobil di Rebirth 5.", en: "It went up to 20 floors, then Update 2.9 added 10 more on 27 December. Upgrades raise the car limit, and some need rebirths, such as 120 to 140 cars at Rebirth 5." },
        { nama: "Parking", id: "9 lantai gratis dengan 572 tempat.", en: "9 free floors with 572 spaces." },
        { nama: "Container Storage", id: "Simpan container sekarang, buka kapan saja. Sejak Update 2.9.1, container tier tinggi butuh waktu lebih lama untuk dibuka. Sejak Update 2.9.5, Auto Open membuka satu container tiap 4 detik, dari sebelumnya 8.", en: "Save containers now and open them whenever you like. Since Update 2.9.1, high-tier containers take longer to open. Since Update 2.9.5, Auto Open opens one every 4 seconds, down from 8." },
        { nama: t("Warna parkir", "Parking colors"), id: "Ada 10 warna baru, dibeli dengan Cash. Sejak Update 2.9.5 harganya mulai dari 3 jam pendapatan, turun dari 10, kecuali LAVA dan GOLD yang harganya tetap.", en: "There are 10 new colors, bought with Cash. Since Update 2.9.5 prices start at 3 hours of income, down from 10, except LAVA and GOLD, which keep their original prices." },
        { nama: t("Filter mobil", "Car filters"), id: "Saring mobil menurut Family, Rarity, dan Mutation di MY CARS dan MERGE.", en: "Filter cars by Family, Rarity and Mutation in MY CARS and MERGE." },
        { nama: "Bulk Selling", id: "Jual mobil duplikat langsung dari MY CARS. Satu dari tiap mobil tetap disimpan.", en: "Sell duplicate cars straight from MY CARS. One copy of each is kept." },
        { nama: "Car Locking", id: "Kunci mobil favoritmu supaya tidak ikut dipindah atau dijual.", en: "Lock your favorite cars so they are not moved or sold." },
        { nama: t("Awas dicuri", "Watch for thieves"), id: "Sejak Update 2.5, mobil di Parking dan Showroom Podium juga bisa dicuri.", en: "Since Update 2.5, cars in Parking and on Showroom Podiums can be stolen too." },
      ],
    },
    {
      judul: t("Memberi mobil ke teman", "Giving a car to a friend"),
      ket: t("Dari panduan studio, 8 Desember 2026, Update 2.9.1 dan 2.9.5, serta peringatan di Discord-nya.", "From the studio's guide, 8 December 2026, Update 2.9.1 and 2.9.5, and a warning on its Discord."),
      baris: [
        { nama: t("Langkah 1", "Step 1"), id: "Pegang mobil yang mau kamu berikan.", en: "Hold the car you want to give away." },
        { nama: t("Langkah 2", "Step 2"), id: "Dekati temanmu, dan dua pilihan akan muncul.", en: "Walk up to your friend and two options appear." },
        { nama: t("Langkah 3", "Step 3"), id: "Pilih Gift car. Jangan salah ketuk Drag race, karena di sana mobilmu bisa hilang.", en: "Choose Gift car. Do not tap Drag race by mistake, because you can lose your car there." },
        { nama: t("Selain mobil", "Besides cars"), id: "Sejak Update 2.9.1 kamu juga bisa memberi booster Cash, Luck, dan Garage Speed, serta Christmas Container. New Year Container dari Update 2.9.5 juga bisa diberikan.", en: "Since Update 2.9.1 you can also gift Cash, Luck and Garage Speed boosters, as well as Christmas Containers. The New Year Container from Update 2.9.5 can be gifted too." },
        { nama: "Trading", id: "Saat ini belum ada sistem trading, hanya gift. Studionya meminta pemain menolak tawaran \"trade\", karena hampir selalu penipuan.", en: "There is currently no trading system, only gifting. The studio asks players not to accept any \"trades\", because they are almost always scams." },
      ],
    },
    {
      judul: t("Semua keluarga mobil dan berapa pemain yang melengkapinya", "Every car family and how many players completed it"),
      ket: t("Mengikuti urutan badge resminya. Tiap keluarga punya rarity Common, Rare, Epic, Legendary, dan Mythic. Jumlahnya dari badge resmi Roblox, 21 Desember 2026. Update 2.9 menambah 5 keluarga pada 27 Desember, 3 di antaranya Police.", "In the order of the official badges. Each one has Common, Rare, Epic, Legendary and Mythic cars. Counts come from the official Roblox badges, 21 December 2026. Update 2.9 added 5 families on 27 December, 3 of them Police."),
      baris: [
        ...KELUARGA.map(([nama, n]) => ({ nama, id: `Dilengkapi ${ribu(n, "id")} pemain.`, en: `Completed by ${ribu(n, "en")} players.` })),
        { nama: t("Semuanya", "All of them"), id: `Badge MASTER COLLECTOR! dimiliki ${ribu(5898, "id")} pemain.`, en: `The MASTER COLLECTOR! badge belongs to ${ribu(5898, "en")} players.` },
      ],
    },
    {
      judul: t("Seberapa jauh pemain lain sudah roll", "How far other players have rolled"),
      ket: t("Dari badge resmi Roblox, 21 Desember 2026.", "From the official Roblox badges, 21 December 2026."),
      baris: ROLL.map(([r, n]) => ({ nama: t(`${ribu(r, "id")} roll`, `${ribu(r, "en")} rolls`), id: `${ribu(n, "id")} pemain.`, en: `${ribu(n, "en")} players.` })),
    },
  ],
  lain: [
    {
      id: ["HP-mu lag?", "Nyalakan Potato Mode di Settings. Update 1 dan 2.1 juga membuat gamenya lebih ringan di perangkat yang lemah."],
      en: ["Lagging on your phone?", "Turn on Potato Mode in Settings. Update 1 and 2.1 also made the game lighter on weaker devices."],
    },
    {
      id: ["Awas DM penipuan", "Tim moderatornya memperingatkan soal pesan pribadi yang menawarkan jual beli atau hadiah. Jangan percaya tautan dari orang tak dikenal, dan matikan Direct Messages dari server itu lewat pengaturan privasi Discord."],
      en: ["Watch out for scam DMs", "The moderators warn about private messages offering deals or rewards. Do not trust links from strangers, and turn off Direct Messages from the server in your Discord privacy settings."],
    },
  ],
  gambar: [],
  sumberUpdate: {
    url: "https://www.roblox.com/games/88061837741961",
    id: ["Dirangkum dari pengumuman di Discord studionya dan event resmi di", "halaman Roll for Cars di Roblox"],
    en: ["Summarised from the announcements on the studio's Discord and the official events on the", "Roll for Cars page on Roblox"],
  },
  update: [
    { waktu: "2026-12-31T19:42:31Z", besar: true, kode: [], url: "https://discord.com/channels/1561382357146144938/1561382360916688908/1588281220658237663",
      id: ["Update 2.9.5: Community Requests & QoL", "Dirilis lebih awal sebagai kejutan Tahun Baru. Auto-Merge sekarang bisa membuat Celestial, dan koleksi mobilmu lebih mudah disaring, dijual, dan dikunci."],
      en: ["Update 2.9.5: Community Requests & QoL", "Released early as a New Year's surprise. Auto-Merge can now make Celestial cars, and your collection is easier to filter, sell and lock."],
      rincian: {
        id: ["New Year Container: container berbayar dengan 5 mobil eksklusif, bisa diberikan ke teman", "Celestial Auto-Merge: bisa memakai mobil Void simpananmu, jadi hapus centang opsinya kalau mau menyimpannya", "Filter: Family, Rarity, dan Mutation di MY CARS dan MERGE", "Bulk Selling: jual duplikat dari MY CARS, satu dari tiap mobil disimpan", "Car Locking: mobil yang dikunci tidak ikut dipindah atau dijual", "Cash Display: saldo pemain lain terlihat di atas Money Pads mereka", "Chat: menampilkan gift dan mobil yang didapat dari container", "Auto Open: tiap 4 detik, dari sebelumnya 8", "Warna parkir: mulai dari 3 jam pendapatan, dari sebelumnya 10. LAVA dan GOLD tetap", "Giant: Santa diganti ROLL for CARS Giant", "Perbaikan: Boutique, pencahayaan mobil, dan performa"],
        en: ["New Year Container: a paid container with 5 exclusive cars, and you can gift it to friends", "Celestial Auto-Merge: it can use your saved Void cars, so uncheck the option if you want to keep them", "Filters: Family, Rarity and Mutation in MY CARS and MERGE", "Bulk Selling: sell duplicates from MY CARS, with one copy of each kept", "Car Locking: locked cars are not moved or sold", "Cash Display: other players' balances show above their Money Pads", "Chat: shows gifts and cars obtained from containers", "Auto Open: every 4 seconds, down from 8", "Parking colors: from 3 hours of income, down from 10. LAVA and GOLD stay the same", "Giant: Santa was replaced by the ROLL for CARS Giant", "Fixes: the Boutique, car lighting and performance"],
      } },
    { waktu: "2026-12-28T14:16:39Z", besar: true, kode: [], url: "https://discord.com/channels/1561382357146144938/1561382360916688908/1587112050046541948",
      id: ["Update 2.9.1: Limited Cars & More", "Enam Limited Car dengan stok terbatas dan pendapatan sampai 10x, ditambah Limited Boutique dan Daily Rewards 20 hari."],
      en: ["Update 2.9.1: Limited Cars & More", "Six Limited Cars with limited stock and up to 10x earnings, plus the Limited Boutique and 20-day Daily Rewards."],
      rincian: {
        id: ["Limited Cars: pendapatan 3x, 7x, dan 10x", "Limited Boutique: tiap kunjungan menampilkan Limited Cars baru", "Daily Rewards: mobil di hari ke-3, 7, 10, 15, dan 20", "Gift: booster Cash, Luck, dan Garage Speed, serta Christmas Container", "Parking: 10 warna baru, dan tampilan dari atas dirombak", "Car Inspection: lihat mobilmu dari dekat dan atur pencahayaannya", "Keseimbangan: container tier tinggi lebih lama dibuka, dan harga Finish Now disesuaikan", "Tampilan: loading screen baru, container preview, dan MERGE yang diperbarui", "Perbaikan: performa HP, controller, dan gift"],
        en: ["Limited Cars: 3x, 7x and 10x earnings", "Limited Boutique: every visit shows new Limited Cars", "Daily Rewards: cars on days 3, 7, 10, 15 and 20", "Gifting: Cash, Luck and Garage Speed boosters, as well as Christmas Containers", "Parking: 10 new colors and a redesigned overhead view", "Car Inspection: take a closer look at your cars and set the lighting", "Balance: high-tier containers take longer to open, and Finish Now prices were adjusted", "Interface: a new loading screen, container previews and an updated MERGE display", "Fixes: mobile performance, controllers and gifting"],
      } },
    { waktu: "2026-12-27T15:00:37Z", besar: true, kode: [], url: "https://www.roblox.com/events/4979015862328623789",
      id: ["Update 2.9: New Cars and More", "125 mobil dan 23 container baru, dengan mutation Celestial yang pendapatannya 100x. Jadwalnya bersamaan dengan Admin Abuse 4."],
      en: ["Update 2.9: New Cars and More", "125 new cars and 23 new containers, with a Celestial mutation that earns 100x. It was scheduled at the same time as Admin Abuse 4."],
      rincian: {
        id: ["Mobil: 125 mobil baru", "Container: 23 jenis baru", "Keluarga mobil: 5 baru, 3 di antaranya Police", "Rebirth: 10 level baru", "Track: 10 lantai tambahan", "Mutation: Celestial, dengan pendapatan 100x", "Keseimbangan: progression dan Luck disetel ulang", "Perbaikan: bug dan optimasi"],
        en: ["Cars: 125 new ones", "Containers: 23 new ones", "Car families: 5 new, 3 of them Police", "Rebirth: 10 new levels", "Track: 10 additional floors", "Mutation: Celestial, with 100x earnings", "Balance: progression and Luck were rebalanced", "Fixes: bugs and optimizations"],
      } },
    { waktu: "2026-12-22T13:57:46Z", besar: true, kode: [], url: "https://discord.com/channels/1561382357146144938/1561382360916688908/1584932969108213760",
      id: ["Update 2.7: Christmas Store", "Store dirombak, dengan container Natal dan booster permanen."],
      en: ["Update 2.7: Christmas Store", "A redesigned Store, with a Christmas container and permanent boosters."],
      rincian: {
        id: ["Store: tampilan baru", "Christmas Container: container musiman", "Permanent Boosters: boost yang bertahan untuk Cash, Luck, dan Garage Speed", "Instant Garage: developer menulis item ini akan berhenti dijual, dan yang sudah punya tetap memilikinya", "Christmas Tree: pohon baru dengan gift untuk Natal dan Tahun Baru. Timer gift-nya mulai belakangan", "Perbaikan: bug"],
        en: ["Store: a brand-new look", "Christmas Container: a seasonal container", "Permanent Boosters: lasting boosts to Cash, Luck and Garage Speed", "Instant Garage: the developer said it would go off sale, and owners keep it", "Christmas Tree: a new tree with gifts for Christmas and New Year's. Its gift timer starts later", "Fixes: bugs"],
      } },
    { waktu: "2026-12-21T18:15:00Z", kode: ["10KMEMBERS", "BESTCOMMUNITY", "ADVENT22"],
      id: ["Kode 10 ribu anggota Discord", "Tiga kode berlaku sampai 29 Desember, 01.30 WIB. Sesudahnya developer menulis ulang daftar kodenya, dan empat kode lama tidak tercantum lagi."],
      en: ["Codes for 10,000 Discord members", "Three codes, valid until 28 December, 18:30 UTC. The developer then rewrote the code list, and the four older codes are no longer on it."] },
    { waktu: "2026-12-20T17:23:00Z", besar: true, kode: [],
      id: ["Update 2.5: Christmas Update", "Suasana musim dingin, mobil event 88 FORCE, dan mobil di Parking kini bisa dicuri."],
      en: ["Update 2.5: Christmas Update", "A winter look, the 88 FORCE event car, and cars in Parking can now be stolen."],
      rincian: {
        id: ["Admin Abuse: raksasa di atas map memberi Cash x20 untuk semua", "Mobil event: 88 FORCE", "Mobil Premium: Dubai Cop, Doge Daytona, dan Formula Ultra", "Drag Racing: bot sampai Track Kings, dengan hadiah untuk 30 kemenangan per hari", "Curi mobil: sekarang juga dari Parking dan Showroom Podium", "Player Tag: status VIP, titel, dan peringkat di atas kepala", "Tombol baru: TAKE dan PARK", "Container: buka otomatis, gift, dan kotak kode diperbaiki", "Cuaca: salju turun dan tampilan garasi diperbarui"],
        en: ["Admin Abuse: a giant above the map gives everyone x20 Cash", "Event car: 88 FORCE", "Premium cars: Dubai Cop, Doge Daytona and Formula Ultra", "Drag Racing: bots up to Track Kings, with rewards for 30 wins a day", "Stealing: now also from Parking and Showroom Podiums", "Player Tags: VIP status, titles and rank above your head", "New buttons: TAKE and PARK", "Containers: better auto-opening, gifting and code box", "Weather: snowfall and an improved garage look"],
      } },
    { waktu: "2026-12-20T15:00:00Z", kode: ["Force88", "GIANT", "ROLLFORCARS", "ADMINABUSE3", "INEEDMORELUCK", "GARAGEBOOST3", "50KPLAYERS", "MOREGARAGEBOOST", "8MILLIONVISITS", "12MILLIONSVISITS", "100KMEMBERS", "5KCOMMUNITY"],
      id: ["Admin Abuse III", "Diundur sehari dari jadwal awalnya. Delapan kode 24 jam dibagikan, dan hari itu developer juga menulis daftar semua kodenya."],
      en: ["Admin Abuse III", "Pushed back a day from its original date. Eight 24-hour codes were shared, and the developer also posted a list of every code that day."] },
    { waktu: "2026-12-16T14:36:00Z", besar: true, kode: [],
      id: ["Update 2.1: Auto-Merge", "Merge banyak mobil sekaligus sambil bermain, dan parkir yang jauh lebih luas."],
      en: ["Update 2.1: Auto-Merge", "Merge cars in batches while you play, with far more parking."],
      rincian: {
        id: ["Auto-Merge: terbuka di Rebirth 1", "Parking: 9 lantai gratis dengan 572 tempat", "Peluang: ketuk container untuk menaikkan luck-nya", "Garasi: tampilan lebih stabil", "HP: gamenya lebih mulus"],
        en: ["Auto-Merge: unlocks at Rebirth 1", "Parking: 9 free floors with 572 spaces", "Odds: tap a container to boost its luck", "Garage: a steadier display", "Mobile: smoother gameplay"],
      } },
    { waktu: "2026-12-13T15:00:00Z", besar: true, kode: [],
      id: ["Update 2: New Cars", "Enam keluarga mobil baru, dirilis bersama Admin Abuse II."],
      en: ["Update 2: New Cars", "Six new car families, released together with Admin Abuse II."],
      rincian: {
        id: ["Mobil: 6 keluarga dan lebih dari 75 mobil baru", "Container: 14 jenis baru", "Car Podium: pamerkan mobil favoritmu", "Parking Upgrades: lantai parkir tambahan, dan mobil lebih mudah dipindahkan dari track", "Container Storage: simpan container untuk dibuka nanti", "Gift: kirim Game Pass ke pemain lain", "Badge: pencapaian baru untuk lantai, truck, rebirth, dan roll"],
        en: ["Cars: 6 families and over 75 new cars", "Containers: 14 new ones", "Car Podium: show off your favourite car", "Parking Upgrades: extra parking floors, and cars are easier to move off your track", "Container Storage: save containers for later", "Gifting: send Game Passes to other players", "Badges: new ones for floors, trucks, rebirths and rolls"],
      } },
    { waktu: "2026-12-06T14:00:00Z", kode: [],
      id: ["Admin Abuse pertama", "Setelah acaranya, kotak kode dibuka di Settings."],
      en: ["First Admin Abuse", "After the event, the code box opened in Settings."] },
    { waktu: "2026-12-04T19:13:00Z", besar: true, kode: [],
      id: ["Update 1.2: Console", "Roll for Cars bisa dimainkan di console, dan batas rebirth naik jadi 20."],
      en: ["Update 1.2: Console", "Roll for Cars runs on console, and the rebirth cap went up to 20."],
      rincian: {
        id: ["Console: didukung penuh", "Rebirth: batasnya jadi 20", "Track: batas lantainya juga 20", "Autoroll: harga container terlihat di menunya"],
        en: ["Console: supported", "Rebirth: the cap is now 20", "Track: the floor cap is also 20", "Autoroll: container prices are shown in its menu"],
      } },
    { waktu: "2026-12-03T19:21:00Z", kode: [],
      id: ["Rebirth dan lantai baru", "Update kecil sehari sebelum versi console."],
      en: ["New rebirths and floors", "A small update one day before the console version."] },
    { waktu: "2026-11-30T02:00:00Z", besar: true, kode: [],
      id: ["Update 1: Merge", "Gabungkan mobil yang sama jadi Golden, Diamond, lalu Void."],
      en: ["Update 1: Merge", "Combine matching cars into Golden, Diamond, then Void."],
      rincian: {
        id: ["Merge: Golden 3x, Diamond 10x, dan Void 30x pendapatan", "Track: sampai 10 lantai", "Rebirth: 10 level baru", "Kartu mobil: desain baru", "Pembelian: efek baru", "Perangkat lemah: gamenya lebih ringan"],
        en: ["Merging: Golden 3x, Diamond 10x and Void 30x earnings", "Track: up to 10 floors", "Rebirth: 10 new levels", "Car cards: a new design", "Purchases: new effects", "Low-end devices: smoother gameplay"],
      } },
    { waktu: "2026-10-09T17:50:00Z", kode: [],
      id: ["Gamenya dibuat", "Tanggal ini dari halaman Roblox-nya. Badge pertamanya menyusul 24 Oktober."],
      en: ["The game was created", "This date comes from its Roblox page. The first badges followed on 24 October."] },
  ],
};
