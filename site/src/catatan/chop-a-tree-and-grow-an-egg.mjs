// Catatan KodeGG untuk Chop a Tree and Grow an Egg (Roblox, CloudyHouse Studio). Bahan: #announcements, #updates, #events,
// #codes, dan #tips-and-guides Discord resminya (30 Nov sampai 19 Des 2026, diekspor pemilik situs 21 Des 2026; kodenya
// di worker/src/pengumuman-manual.mjs), serta deskripsi dan event resminya di Roblox (API publik, 21 Des 2026).
// Update 25 Des 2026 (Galaxy Graveyard) dari #updates; bagian "QOL & IMPROVEMENTS" di pesannya kosong.
// 30 Des 2026: obrolan pemain 29 dan 30 Des beserta screenshot-nya, dan angka zona dari papan di dalam game. Halaman topiknya di
// chop-a-tree-topik.mjs, bersama catatan mana yang dihitung dari screenshot.
//
// 2 Jan 2027: Eternal Dunes & New Year's Update dari #announcements (13.30 UTC), dan event NEXT UPDATE 9 Jan 13:00 UTC dari Roblox.
// Entri Update-nya dari bot. Jam berakhir New Year's Party (16 Jan) dan Christmas Shop (7 Jan) tidak disebut, jadi bagiannya tanpa `selesai`.
//
// Yang berubah ditulis versi terakhirnya: cash dihapus dari Market 14 Des (Update 14 masih menyebut Cash or Points), dan
// akhir event Natal jadi 2 Jan di pengumuman 19 Des, sedangkan deskripsi gamenya dan hitungan mundur Christmas Shop (30 Des) menunjuk 7 Jan.
// Angka peluang dan boost mutation dari #tips-and-guides, terakhir diedit 7 Des. Bloom dari papan di dalam game. Nebula, Candy Cane,
// dan Glitched dihitung dari XP di screenshot. Deskripsinya masih menulis 17 zona, padahal zona 29 sudah ada di dalam game.
// Sengaja TIDAK ditulis: harga Robux, kontes video berhadiah Robux, urusan staff. Tak ada yang diuji di dalam game.
import { topik } from "./chop-a-tree-topik.mjs";
const t = (id, en) => ({ id, en });
/** [mutation, boost, peluang]. Developer menulis angka Inggris. */
const MUTASI = [
  ["Aurora", "150x", "–"], ["Glitched", "100x", "–"], ["Skyburst", "100x", "–"], ["Jolly", "75x", "–"], ["Divine", "50x", "1/23,040"], ["Nebula", "45x", "–"], ["Astral", "40x", "1/11,520"], ["Rocket", "25x", "–"], ["Void", "20x", "1/960"],
  ["Frozen", "12x", "1/300"], ["Dark Matter", "10x", "1/733"], ["Volcanic", "10x", "1/250"], ["Rainbow", "6x", "1/600"], ["Diamond", "4x", "1/300"], ["Candy Cane", "3x", "–"], ["Toxic", "2.5x", "1/100"],
  ["Gold", "2x", "1/125"], ["Chocolate", "1.9x", "1/62"], ["Electric", "1.8x", "1/75"], ["Bloom", "1.6x", "1/65"], ["Shiny", "1.4x", "1/50"], ["Wet", "1.4x", "1/60"], ["Sugarplum", "1.1x", "–"], ["Giant", "2.4x – 10x", "1/33"],
];
/** [nomor, zona, buah, Recommended Strength, XP buah biasa]. */
const ZONA = [
  ["1", "Apple Orchard", "Apple", "–", "7.8K"], ["2", "Banana Beach", "Banana", "–", "180K"], ["3", "Strawberry Garden", "Strawberry", "–", "950K"], ["4", "Grape Vineyard", "Grapes", "–", "2.4M"],
  ["5", "Bramble Woods", "Blackberry", "–", "6.7M"], ["6", "Zen Garden", "Pear", "–", "18M"], ["7", "Mango Jungle", "Mango", "–", "42M"], ["8", "Pepper Canyon", "Pepper", "700M", "170M"],
  ["9", "Pineapple Island", "Pineapple", "2.5B", "2.1B"], ["10", "Watermelon Farm", "Watermelon", "7B", "4.9B"], ["11", "Dragon Volcano", "Dragonfruit", "20B", "10B"], ["12", "Golden Temple", "Golden Apple", "400B", "20B"],
  ["13", "Sky Kingdom", "Golden Pepper", "110T", "2.1T"], ["14", "Starfall Orchard", "Starfruit", "1.1Qa", "20T"], ["15", "Celestial Palace", "Durian", "11Qa", "4Qa"], ["16", "Crystal Roots", "Crystal Pomegranate", "150Qa", "100Qa"],
  ["17", "Spirit Forest", "Spirit Plum", "25Qi", "2Qi"], ["18", "Thunder Peaks", "–", "38Sx", "80Qi"], ["19", "Abyssal Reef", "–", "57Sp", "3.2Sx"], ["20", "Ember Wastes", "–", "85Oc", "128Sx"],
  ["21", "Frozen Throne", "Frost Peach", "130No", "5.1Sp"], ["22", "Cosmic Gate", "Star Coconut", "200Dc", "205Sp"], ["23", "Mechanical", "Brass Acorn", "290Ud", "8.2Oc"], ["24", "Mechanical", "Neon Avocado", "–", "328Oc"],
  ["25", "Mechanical", "Iron Pinecone", "–", "13.1No"], ["26", "–", "Plasma Lemon", "–", "524No"], ["27", "Orbital Station", "–", "–", "20.9Dc"], ["28", "Quantum Core", "Quantum Berry", "–", "837Dc"], ["29", "Galaxy Graveyard", "Gravity Papaya", "450Vg", "33.6Ud"],
];

export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: t("Zona, Mutation & Telur", "Zones, Mutations & Eggs"),
    update: t(
      "Update Chop a Tree and Grow an Egg sejak event Natal dimulai: Update 12, 13, 14, Christmas Update, Galaxy Graveyard, dan New Year's Update, beserta kodenya.",
      "Chop a Tree and Grow an Egg updates since the Christmas event began: Updates 12, 13 and 14, the Christmas Update, Galaxy Graveyard and the New Year's Update, with codes.",
    ),
    panduan: t(
      "XP dan Strength zona 1 sampai 29, pengali mutation, telur level 29, Primal Titan, harga di Market, dan event Tahun Baru.",
      "XP and Strength for zones 1 to 29, mutation multipliers, level 29 eggs, Primal Titans, Market prices and New Year's.",
    ),
  },
  gambarMilik: "CloudyHouse Studio",
  gambarAsal: t("dari halaman Roblox dan Discord resminya", "comes from its Roblox page and official Discord"),
  diperbarui: "2027-01-02T14:23:00Z",
  revisi: [
    { waktu: "2027-01-02T14:23:00Z", di: ["panduan"], id: "Ditambah: event New Year's Party, Mystery Balloons, dan Wishing Grove dari update 2 Januari, mutation Skyburst (100x) dan Rocket (25x), serta zona Eternal Dunes.", en: "Added: the New Year's Party event, Mystery Balloons and the Wishing Grove from the 2 January update, the Skyburst (100x) and Rocket (25x) mutations, and the Eternal Dunes zone." },
    { waktu: "2027-01-02T14:23:00Z", di: ["zones-strength", "eggs-xp", "mutations"], id: "Ditambah: isi update 2 Januari, yaitu zona Eternal Dunes, Hourglass Egg, dan mutation baru.", en: "Added: what the 2 January update brought, meaning the Eternal Dunes zone, the Hourglass Egg and the new mutations." },
    { waktu: "2027-01-01T10:07:00Z", di: ["panduan"], id: "Panduan event Save the Snowman dikembalikan. Event-nya sudah selesai, jadi tempatnya di bagian Event yang sudah selesai.", en: "The Save the Snowman guide is back. The event is over, so it now sits under Past events." },
    { waktu: "2026-12-30T07:29:00Z", di: ["panduan"], id: "Ditambah: lima halaman topik (mutation, telur, Strength, Primal Titan, Points), tabel 29 zona, dan pengali Glitched, Nebula, dan Candy Cane. Cara menyelesaikan Save the Snowman dilepas karena event-nya selesai.", en: "Added: five topic pages (mutations, eggs, Strength, Primal Titans, Points), a table of 29 zones, and the Glitched, Nebula and Candy Cane multipliers. The Save the Snowman steps are gone because that event is over." },
  ],
  ringkas: t(
    "Chop a Tree and Grow an Egg adalah simulator di Roblox dari CloudyHouse Studio. Kamu menebang pohon buah, membawa buahnya pulang sebelum dicuri, lalu memberikannya ke telur supaya menetas jadi pet yang lebih bagus. Gamenya dibuat November 2026 dan sudah dikunjungi lebih dari 173 juta kali. Semua kodenya memberi boost Strength dan Cash sementara.",
    "Chop a Tree and Grow an Egg is a Roblox simulator by CloudyHouse Studio. You chop fruit trees, run the fruit home before someone steals it, then feed it to your egg so it hatches into a better pet. The game was created in November 2026 and has passed 173 million visits. Every code gives a temporary Strength and Cash boost.",
  ),
  mendatang: [
    {
      sampai: "2027-01-09T13:00:00Z",
      id: ["Update berikutnya mulai 9 Januari, 20.00 WIB", "Jadwalnya dari event NEXT UPDATE di halaman Roblox-nya. Isinya belum diumumkan."],
      en: ["The next update starts on 9 January, 13:00 UTC", "The time comes from the NEXT UPDATE event on its Roblox page. The content has not been announced."],
    },
    {
      sampai: "2027-01-06T23:00:00Z",
      id: ["Christmas Shop tutup sekitar 7 Januari", "Developer menyebut tanggal ini lagi di update 2 Januari. Cokelat yang tersisa otomatis berubah jadi Cash."],
      en: ["The Christmas Shop closes around 7 January", "The developer repeated this date in the 2 January update. Leftover chocolate automatically turns into Cash."],
    },
    {
      sampai: "2027-01-16T23:59:00Z",
      id: ["New Year's Party sampai 16 Januari", "Giant Rocket jatuh tiap 30 menit, dan Party Popper-nya dari Rocket Tree. Jam berakhirnya belum disebut."],
      en: ["The New Year's Party runs until 16 January", "Giant Rockets crash every 30 minutes, and Rocket Trees give Party Poppers. The exact end time has not been given."],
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
  // Halaman topik di /panduan/<slug>/ (chop-a-tree-topik.mjs).
  kelas: {
    topik: true,
    judul: t("Panduan per topik", "Guides by topic"),
    ket: t("Halaman yang lebih rinci, dengan gambar dari dalam game.", "More detailed pages, with pictures from the game."),
  },
  tabel: [
    {
      judul: t("Zona 1 sampai 29: Strength dan XP buah", "Zones 1 to 29: Strength and fruit XP"),
      ket: t("Strength adalah angka di gerbangnya, bukan kunci: kamu tetap bisa masuk. XP untuk buah tanpa mutation, sebagian kami hitung dari buah bermutasi di screenshot pemain. Tanda – berarti gerbangnya tidak menulis angka atau kami belum melihatnya. Eternal Dunes dari update 2 Januari belum masuk tabel.", "Strength is the number on the gate, not a lock: you can still walk in. XP is for fruit without mutations, and we worked some of it out from mutated fruit in player screenshots. A – means the gate shows no number or we have not seen it. Eternal Dunes from the 2 January update is not in the table yet."),
      kolom: { id: ["Zona", "Nama", "Buah", "Strength", "XP"], en: ["Zone", "Name", "Fruit", "Strength", "XP"] },
      data: ZONA,
    },
    {
      judul: t("Semua mutation, boost, dan peluangnya", "Every mutation, its boost and its odds"),
      ket: t("Peluang dari channel tips resmi (7 Desember 2026), Bloom dari papan di dalam game. Boost Glitched, Nebula, dan Candy Cane kami hitung dari screenshot, dan Sugarplum menurut pemain. Tanda – berarti peluangnya belum diumumkan atau mutation-nya tidak muncul di pohon. Starlit, Moonlit, Comet, dan Miracle belum masuk tabel karena boost-nya belum disebut.", "Odds come from the official tips channel (7 December 2026), Bloom from a board in the game. We worked out Glitched, Nebula and Candy Cane from screenshots, and Sugarplum is what players say. A – means the odds are not announced or the mutation does not appear on trees. Starlit, Moonlit, Comet and Miracle are not in the table because their boosts have not been given."),
      kolom: { id: ["Mutation", "Boost", "Peluang"], en: ["Mutation", "Boost", "Odds"] },
      data: MUTASI,
    },
  ],
  angka: [
    ...topik,
    {
      judul: t("Jawaban cepat", "Quick answers"),
      ket: t("Pertanyaan yang paling sering muncul di Discord resminya, 29 dan 30 Desember 2026.", "The questions asked most on the official Discord on 29 and 30 December 2026."),
      baris: [
        { nama: t("Apakah semua mutation di buah menambah XP?", "Do all mutations on a fruit add XP?"), id: "Tidak. Cuma yang terbaik, dikalikan ukurannya. Di telur, semuanya dikalikan.", en: "No. Only the best one counts, multiplied by its size. On an egg, they all multiply.", kelas: "mutations" },
        { nama: t("Berapa XP untuk telur level 29?", "How much XP does a level 29 egg take?"), id: "85Dd dari level 28. Itu 13 Gravity Papaya Void berukuran 1.000%, atau 6 yang Divine.", en: "85Dd from level 28. That is 13 Void Gravity Papayas at 1,000%, or 6 Divine ones.", kelas: "eggs-xp" },
        { nama: t("Apa yang harus di-upgrade dulu?", "What should I upgrade first?"), id: "Log latihan, lalu trail. Semua pengali Strength saling dikalikan.", en: "The training log, then the trail. All Strength multipliers multiply each other.", kelas: "zones-strength" },
        { nama: t("Kenapa Titan-ku $0/s?", "Why does my Titan show $0/s?"), id: "Cuma satu Titan yang bekerja di tiap pen, yaitu yang terbaik.", en: "Only one Titan works in each pen, the best one.", kelas: "primal-titans" },
        { nama: t("Berapa harga buahku?", "What is my fruit worth?"), id: "XP fruit laku sekitar 750-1.500P per 1Dd. Belum ada daftar harga resmi.", en: "XP fruit goes for about 750-1,500P per 1Dd. There is no official price list.", kelas: "points-market" },
      ],
    },
    {
      judul: t("Isi event New Year's Party", "What the New Year's Party has"),
      ket: t("Dari pengumuman update 2 Januari 2027. Ini Part 1, dan event-nya berlangsung sampai 16 Januari.", "From the 2 January 2027 update announcement. This is Part 1, and the event runs until 16 January."),
      baris: [
        { nama: "Giant Rockets", id: "Jatuh di 6 zona acak tiap 30 menit.", en: "They crash into 6 random zones every 30 minutes." },
        { nama: "Party Poppers", id: "Tebang Rocket Trees untuk mengumpulkannya.", en: "Chop Rocket Trees to collect them." },
        { nama: "Rocket & Skyburst", id: "Dua mutation baru: Rocket 25x dan Skyburst 100x.", en: "Two new mutations: Rocket at 25x and Skyburst at 100x." },
        { nama: t("Hadiah milestone", "Milestone rewards"), id: "Salah satunya Cosmic Superstar Moose. Jumlah yang dibutuhkan belum disebut.", en: "One of them is the Cosmic Superstar Moose. The amounts you need have not been given." },
        { nama: "New Year's Shop", id: "Berisi pet, mount, kapak, base skin, dan mutation Cupcakes.", en: "It has pets, mounts, an axe, a base skin and mutation Cupcakes." },
      ],
    },
    {
      judul: t("Mystery Balloons dan New Year's Wheel", "Mystery Balloons and the New Year's Wheel"),
      ket: t("Juga dari update 2 Januari 2027. Tanggal berakhirnya tidak disebut.", "Also from the 2 January 2027 update. No end date was given."),
      baris: [
        { nama: "Mystery Balloons", id: "Balloon Pump menggantikan Holiday Goblin. Satu balon butuh 12 jam untuk mengembang, juga saat kamu offline. Ada 6 pet eksklusif yang bisa membawa mutation.", en: "The Balloon Pump replaces the Holiday Goblin. A balloon takes 12 hours to inflate, even while you are offline. There are 6 exclusive pets that can come with mutations." },
        { nama: "New Year's Wheel", id: "Tetap ada putaran gratis tiap jam. Mount barunya Disco Ball dan Firework Chariot, dan Firework Chariot dijamin sesudah 150 putaran.", en: "You still get a free spin every hour. The new mounts are the Disco Ball and Firework Chariot, and the Firework Chariot is guaranteed after 150 spins." },
      ],
    },
    {
      judul: t("Wishing Grove: cara kerjanya", "How the Wishing Grove works"),
      ket: t("Dari pengumuman update 2 Januari 2027. Ini questline permanen, bukan bagian dari event.", "From the 2 January 2027 update announcement. This is a permanent questline, not part of the event."),
      baris: [
        { nama: t("1. Buka grove-nya", "1. Unlock the grove"), id: "Ikuti questline-nya untuk membuka grove rahasia ini.", en: "Follow the questline to unlock this secret grove." },
        { nama: t("2. Kumpulkan Stars", "2. Collect Stars"), id: "Tebang Grove Trees untuk mendapat Stars, lalu pakai untuk membuat wish.", en: "Chop Grove Trees to get Stars, then use them to make wishes." },
        { nama: t("3. Wish kelima", "3. The fifth wish"), id: "Tiap wish kelima menjamin Comet Fruit atau yang lebih baik.", en: "Every fifth wish guarantees a Comet Fruit or better." },
        { nama: t("Mutation barunya", "Its new mutations"), id: "Starlit, Moonlit, Comet, dan Miracle. Boost-nya belum disebut.", en: "Starlit, Moonlit, Comet and Miracle. Their boosts have not been given." },
      ],
    },
    {
      judul: t("Urutan untuk pemain baru", "What to do as a new player"),
      ket: t("Disusun dari saran pemain di Discord resminya.", "Put together from player advice on the official Discord."),
      baris: [
        { nama: t("1. Tukarkan kode", "1. Redeem the codes"), id: "Boost-nya cuma sekitar 10 menit (BOB 20 menit), jadi tukar satu per satu tepat sebelum latihan.", en: "The boosts last only about 10 minutes (BOB: 20), so redeem them one by one right before training." },
        { nama: t("2. Upgrade log latihan", "2. Upgrade the training log"), id: "Tinggalkan karaktermu berlatih saat kamu tidak main.", en: "Leave your character training while you are away." },
        { nama: t("3. Tebang zona tertinggi yang kuat kamu tebang", "3. Chop the highest zone you can handle"), id: "Pohon direset tiap 5 menit. Kalau pohonnya belum tumbang saat itu, turun satu zona.", en: "Trees reset every 5 minutes. If a tree is still standing by then, go down one zone." },
        { nama: t("4. Beli pet murah di Market", "4. Buy a cheap pet on the Market"), id: "Pet dengan pendapatan Sx/s dijual sekitar 10-20P, dan cash-nya membiayai upgrade berikutnya.", en: "Pets that earn Sx/s sell for about 10-20P, and their cash pays for your next upgrades." },
        { nama: t("5. Buka Mutation Garden", "5. Unlock the Mutation Garden"), id: "Harganya 50P. Tanam buah terbaikmu, dan biarkan bermutasi selama kamu main.", en: "It costs 50P. Plant your best fruit and let it mutate while you play." },
      ],
    },
    {
      judul: t("Arti huruf di belakang angka", "What the letters after numbers mean"),
      ket: t("Tiap huruf 1.000 kali yang sebelumnya. Urut dari kecil ke besar.", "Each one is 1,000 times the one before. From small to large."),
      baris: [
        { nama: t("Awal", "Early"), id: "K, M, B, T.", en: "K, M, B, T." },
        { nama: t("Tengah", "Middle"), id: "Qa, Qi, Sx, Sp, Oc, No.", en: "Qa, Qi, Sx, Sp, Oc, No." },
        { nama: t("Akhir", "Late"), id: "Dc, Ud, Dd, Td, dan seterusnya sampai Vg, UVg, DVg, TVg.", en: "Dc, Ud, Dd, Td, and so on up to Vg, UVg, DVg, TVg." },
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
        { nama: "Mutation Garden", id: "Tanam satu buah di base, dan buah itu mendapat mutation selama kamu bermain. Tingkatkan dengan Points.", en: "Plant a fruit in your base and it rolls mutations while you play. Upgrade it with Points.", kelas: "mutations" },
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
      judul: t("Isi event Natal", "What the Christmas event has"),
      ket: t("Dari catatan update resmi dan layar di dalam game per 30 Desember 2026. Developer menulis event ini berjalan sampai 2 Januari, dan update hari itu membuang dekorasi Natal dan Christmas Egg. Christmas Shop tetap buka sampai sekitar 7 Januari.", "From the official update notes and in-game screens as of 30 December 2026. The developer listed this event until 2 January, and that day's update removed the Christmas decorations and the Christmas Egg. The Christmas Shop stays open until around 7 January."),
      baris: [
        { nama: "Lucky Wheel", id: "Berjalan sampai sekitar 2 Januari, lalu datang New Year's Wheel. Hadiahnya waktu itu antara lain 2 sleigh mount dan Goblin Key, yang peluangnya 2%.", en: "It ran until about 2 January, when the New Year's Wheel arrived. Its prizes included 2 sleigh mounts and the Goblin Key, which had a 2% chance." },
        { nama: "Giant Christmas Tree", id: "Pohon besar di tengah map. Selama Santa's Night, seluruh server memukulnya sampai 500 kali, dan semua orang mendapat hadiah.", en: "The big tree in the middle of the map. During Santa's Night the whole server hit it until the counter reached 500, and everyone got a present." },
        { nama: "Sleigh Crash & Santa's Night", id: "Selama event, salah satunya muncul tiap 3 jam.", en: "During the event, one of them happened every 3 hours." },
        { nama: "Gift", id: "Datang dari Sleigh Crash dan Santa's Night. Buka di pen untuk mendapat Chestnut yang bermutasi.", en: "They come from Sleigh Crash and Santa's Night. Open them in your pen for a mutated Chestnut." },
        { nama: "The Goblin", id: "Digantikan Balloon Pump di update 2 Januari. Sebelumnya, Goblin Key di potnya memberi pet yang menaikkan cash. Yang terbaik Crystal Fox, +50%.", en: "Replaced by the Balloon Pump in the 2 January update. Before that, a Goblin Key in his pot gave a pet that raises your cash. The best one was the Crystal Fox, +50%." },
        { nama: "Christmas Shop", id: "Tukarkan cokelat dari pohon Chocolate dengan Yule Reindeer (250), Christmas Skin (150), Candy Cane Axe (100), dan Chestnut.", en: "Trade chocolate from Chocolate trees for the Yule Reindeer (250), Christmas Skin (150), Candy Cane Axe (100) and Chestnuts." },
      ],
    },
    {
      judul: t("Aturan Market dan trade", "Market and trading rules"),
      ket: t("Dari pengumuman 7 sampai 14 Desember 2026.", "From announcements between 7 and 14 December 2026."),
      baris: [
        { nama: "Market", id: "Kios di lobby untuk jual beli pet, telur, dan buah dengan pemain dari semua server.", en: "A stall in the lobby where you buy and sell pets, eggs and fruits with players from every server." },
        { nama: t("Mata uangnya", "Its currency"), id: "Hanya Points ($P). Cash sudah dihapus dari Market, dan developer bilang tidak akan kembali.", en: "Points ($P) only. Cash was removed from the Market, and the developer says it will never return." },
        { nama: t("Pajak titip", "Deposit tax"), id: "Ada biaya saat menaruh barang, untuk menahan spam dan inflasi.", en: "Listing an item costs a fee, which limits spam and inflation." },
        { nama: t("Harga termurah", "Lowest price"), id: "Barang yang sama dikelompokkan, dan harga terendahnya langsung terlihat saat kamu menjual. Yang lebih mahal menunggu.", en: "Identical items are grouped, and you see the lowest price when you sell. Pricier listings wait." },
        { nama: t("Cokelat Natal", "Christmas chocolate"), id: "Bisa ikut ditukar lewat trade.", en: "Can be included in trades." },
      ],
    },
    {
      judul: t("Boost yang gampang terlewat", "Boosts that are easy to miss"),
      ket: t("Dari catatan update dan deskripsi resmi gamenya.", "From the update notes and the official game description."),
      baris: [
        { nama: t("Main bareng teman", "Playing with friends"), id: "+10% untuk tiap teman di server yang sama, sampai +30%.", en: "+10% for each friend in your server, up to +30%." },
        { nama: t("Kapak", "Axes"), id: "Bonusnya x1,2 sampai x2,75, dan tertulis di toko kapak.", en: "They give x1.2 to x2.75, shown in the axe shop." },
        { nama: t("Mount dan trail", "Mounts and trails"), id: "Yang terbaik selalu memberi boost, walau sedang tidak dipakai. Daftar harganya ada di halaman Strength.", en: "Your best ones always boost you, even when not in use. Prices are on the Strength page." },
        { nama: t("Latihan AFK", "AFK training"), id: "Kamu tidak lagi dikeluarkan sesudah 20 menit di log, kecuali sendirian di private server.", en: "You are no longer kicked after 20 minutes at your log, unless you are alone in a private server." },
        { nama: "Giant pet", id: "Hadiah Giant Egg menghasilkan 100% dari pet terbaikmu, 1 per pen.", en: "The Giant Egg reward earns 100% of your best pet, 1 per pen." },
      ],
    },
    {
      judul: t("Zona dan pet yang datang belakangan", "Later zones and pets"),
      ket: t("Dari catatan Update 13, 14, Christmas Update, serta update 25 Desember dan 2 Januari.", "From the notes of Update 13, 14, the Christmas Update, and the 25 December and 2 January updates."),
      baris: [
        { nama: "Update 13", id: "Thunder Peaks, Abyssal Reef, Ember Wastes, Frozen Throne, dan Cosmic Gate, masing-masing dengan buah dan telur baru.", en: "Thunder Peaks, Abyssal Reef, Ember Wastes, Frozen Throne and Cosmic Gate, each with a new fruit and egg." },
        { nama: "Cosmic", id: "Rarity baru dengan Void Megalodon, Nebula Serpent, Solar Scarab, Eclipse Dragon, Aurora Mantis, dan Galaxy Colossus.", en: "A new rarity with Void Megalodon, Nebula Serpent, Solar Scarab, Eclipse Dragon, Aurora Mantis and Galaxy Colossus." },
        { nama: "Gen 2", id: "Zona Mechanical 23 sampai 25, dengan Brass Acorn, Neon Avocado, Iron Pinecone, serta telur Steam, Neon, dan Mecha.", en: "Mechanical zones 23 to 25, with Brass Acorn, Neon Avocado, Iron Pinecone, plus the Steam, Neon and Mecha eggs." },
        { nama: "Christmas Update", id: "3 zona lagi, 3 buah dan telur, 18 pet Gen 2, dan incubator sampai level 45.", en: "3 more zones, 3 fruits and eggs, 18 Gen 2 pets, and incubators up to level 45." },
        { nama: "Primal Altar", id: "Tetaskan salah satu dari 6 Primal Titan. Yang paling umum setara pet terbaikmu, dan yang terlangka 5x.", en: "Hatch one of 6 Primal Titans. The most common one equals your best pet, and the rarest earns 5x.", kelas: "primal-titans" },
        { nama: "Galaxy Graveyard", id: "Zona sesudah Quantum Core, dengan buah Gravity Papaya. Quantum Egg berevolusi jadi Black Hole Egg, dan ada 6 pet baru, termasuk Planetback Turtle, Starlure Anglerfish, dan Cosmic Black Hole Cyclops.", en: "The zone beyond Quantum Core, with the Gravity Papaya fruit. The Quantum Egg evolves into the Black Hole Egg, and there are 6 new pets, including the Planetback Turtle, Starlure Anglerfish and Cosmic Black Hole Cyclops." },
        { nama: "Eternal Dunes", id: "Zona baru dari update 2 Januari, dengan Hourglass Fig, Hourglass Egg, 6 pet baru, dan koleksi Pet Index baru.", en: "A new zone from the 2 January update, with the Hourglass Fig, the Hourglass Egg, 6 new pets and a new Pet Index collection." },
        { nama: t("Latihan dan incubator", "Training and incubator"), id: "Update 25 Desember menambah 2 level latihan, Planet Crusher dan Galaxy Breaker, dan incubator sampai Level 46. Update 2 Januari menambah 2 level latihan dan 1 level incubator lagi.", en: "The 25 December update added 2 training levels, Planet Crusher and Galaxy Breaker, and incubators up to Level 46. The 2 January update added 2 more training levels and 1 more incubator level." },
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
    {
      judul: t("Cara menyelesaikan Save the Snowman", "How to finish Save the Snowman"),
      selesai: "2026-12-26T13:00:00Z",
      ket: t("Dari update 25 Desember 2026. Event 24 jam ini berakhir 26 Desember jam 20.00 WIB.", "From the 25 December 2026 update. This 24-hour event ended on 26 December at 13:00 UTC."),
      baris: [
        { nama: t("1. Kumpulkan Snow", "1. Collect Snow"), id: "Tebang Snowy Trees di semua zona. Pohon yang bercahaya memberi Snow tambahan.", en: "Chop Snowy Trees across every zone. Glowing trees grant extra Snow." },
        { nama: t("2. Susun Puddles", "2. Rebuild Puddles"), id: "Ada 6 bagian tubuh. Hadiahnya antara lain 2x Strength Potion baru, Cash, dan Void Chestnut.", en: "He has 6 body parts. Rewards include new 2x Strength Potions, Cash and a Void Chestnut." },
        { nama: t("3. Hadiah akhirnya", "3. The final reward"), id: "Jolly Chestnut, yang memberi mutation Jolly senilai 75x Cash.", en: "The Jolly Chestnut, which grants the Jolly mutation worth 75x Cash." },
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
        id: ["Natal: Lucky Wheel, Giant Christmas Tree, Gift, The Goblin, serta Sleigh Crash atau Santa's Night tiap 3 jam", "Konten: 3 zona, 3 buah dan telur, dan 18 pet Gen 2", "Primal Altar: 6 Primal Titan", "Mutation: Bloom, Nebula, dan Candy Cane", "Incubator: sekarang sampai level 45", "Latihan: 5 log baru", "Mount: War Rhino, Grizzly Bear, Woolly Mammoth, serta Solstice dan Glacier Dragon yang stoknya terbatas", "Boost: trail dan mount terbaikmu selalu aktif"],
        en: ["Christmas: Lucky Wheel, Giant Christmas Tree, Gifts, The Goblin, plus Sleigh Crash or Santa's Night every 3 hours", "Content: 3 zones, 3 fruits and eggs, and 18 Gen 2 pets", "Primal Altar: 6 Primal Titans", "Mutations: Bloom, Nebula and Candy Cane", "Incubators: now up to level 45", "Training: 5 new logs", "Mounts: War Rhino, Grizzly Bear, Woolly Mammoth, plus Solstice and Glacier Dragon in limited stock", "Boosts: your best trail and mount are always active"],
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
