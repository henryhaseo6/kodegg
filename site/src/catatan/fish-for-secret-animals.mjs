// Catatan KodeGG untuk Fish for Secret Animals (Roblox, grup Chill Shark 340532193, dulu bernama Catch Rare Fish). Bahan: #codes,
// #announcement, #game-updates, dan #question Discord resminya (18 Nov sampai 30 Des 2026, diekspor pemilik situs; kodenya di
// worker/src/pengumuman-manual.mjs), serta deskripsi, badge, dan event resminya di Roblox (API publik, 25 Des 2026).
//
// Developer tidak menulis daftar rod, area, mutation, dan umpan, jadi itu dirangkum dari panduan pemain yang dicocokkan satu sama lain
// (tautannya di `panduan`). Pengali Gold, Ruby, Big, dan Pirate sudah dihitung ulang dari tangkapan yang terekam di satu panduan
// (Cyber Catfish $144M/s, Ruby Big $360M/s, Pirate Golden $864M/s): cocok. Harga Storm, Kraken, dan Galaxy Rod memakai angka terbaru.
// Sengaja TIDAK ditulis: harga Robux, nama pemain dan clan. Halaman topiknya di fish-secret-topik.mjs. Tak ada yang diuji di dalam game.
import { topik, g } from "./fish-secret-topik.mjs";
const t = (id, en) => ({ id, en });
const gambar = (nama, id, en) => ({ src: `/assets/catatan/fish-for-secret-animals/${nama}.webp`, lebar: 768, tinggi: 432, id, en });
// "$1,700, x1.61" → "$1.700, x1,61"
const angkaId = (s) => s.replace(/[.,](?=\d)/g, (c) => (c === "." ? "," : "."));
const duaBahasa = (baris) => ({ id: baris.map((r) => r.map(angkaId)), en: baris });

const BADGE = { "Welcome!": "welcome", "First Catch": "first-catch", "Perfect Cast": "perfect-cast", "Mythic Catch": "mythic-catch", "Secret Catch": "secret-catch" };
const badge = (nama) => (BADGE[nama] ? `/assets/catatan/fish-for-secret-animals/badge/${BADGE[nama]}.webp` : null);

const ROD = [
  ["Wooden Rod", "Free, x1"], ["Steel Gold Rod", "Tutorial, x1.27"], ["Gold Rod", "$1,700, x1.61"], ["Crystal Rod", "$6,500, x2.04"],
  ["Ruby Rod", "$25,000, x2.59"], ["Emerald Rod", "$100,000, x3.29"], ["Frozen Rod", "$410,000, x4.18"], ["Toxic Rod", "$1.8M, x5.3"],
  ["Obsidian Rod", "$6.5M, x6.72"], ["Disco Rod", "$26M, x8.53"], ["Angel Rod", "$100M, x10.83"], ["Magma Rod", "$400M, x13.74"],
  ["Diamond Rod", "$1.6B, x17.43"], ["Storm Rod", "$14B, x22.12"], ["Kraken Rod", "$62B, x28.07"], ["Galaxy Rod", "$240B, x35.62"],
  ["Solar Rod", "$1.2T, x45.2"], ["Void Rod", "$6.3T, x57.36"], ["Prismatic Rod", "$31T, x72.79"], ["Celestial Rod", "$130T, x92.37"],
  ["Amber Rod", "$500T, x117.21"], ["Unicorn Rod", "$1.9Qd, x148.74"], ["Thunder Rod", "$7Qd, x188.74"], ["Shadow Rod", "$26Qd, x239.5"],
  ["Abyssal Rod", "$97Qd, x303.92"], ["Leviathan Rod", "$360Qd, x385.66"], ["Dragon Rod", "$1.3Qn, x489.39"], ["Cosmic Rod", "$4.8Qn, x621.02"],
  ["Infinity Rod", "$18Qn, x788.05"], ["Rainbow Rod", "$52Qn, x1,000"], ["Rocket Rod", "$17Sx, x10,000"], ["UFO Rod", "$250Sx, x100,000"],
  ["Fossil Rod", "$13Sp, x150,000"], ["Bonecrusher Rod", "$180Sp, x250,000"], ["Atlantean Rod", "$8.9Oc, x400,000"], ["Leviathan's Crown Rod", "$120Oc, x650,000"],
];
const AREA = [
  ["Pond", "0 m, $5/s"], ["Savanna Watering Hole", "165 m, $18/s"], ["Jungle River", "345 m, $87/s"], ["Coral Reef", "541 m, $490/s"],
  ["Desert Oasis", "754 m, $3.2K/s"], ["Frozen Lake", "986 m, $24K/s"], ["Neon Pool", "1,239 m, $220K/s"], ["Lava Lake", "1,515 m, $2.5M/s"],
  ["Cyber Sea", "1,815 m, $36M/s"], ["Prehistoric Swamp", "2,142 m, $630M/s"], ["Mythic Lagoon", "2,499 m, $14B/s"], ["Shadow Depths", "2,888 m, $440B/s"],
  ["The Abyss", "3,311 m, $18T/s"], ["Celestial Heaven", "3,772 m, $1Qd/s"], ["Cosmic Sea", "4,274 m, $86Qd/s"], ["Titan Graveyard", "4,822 m, $11Qn/s"],
  ["Lost Atlantis", "5,419 m, $2Sx/s"], ["Anomaly Sea", "6,070 m, $620Sx/s"],
];
const rod = duaBahasa(ROD), area = duaBahasa(AREA);
rod.id[0] = ["Wooden Rod", "Gratis, x1"];

export default {
  halaman: {
    topik: t("World 2, Leviathan & Rod", "World 2, Leviathans & Rods"),
    update: t(
      "Update Fish for Secret Animals terbaru: Update 8, Dragon Update, World 2, dan riwayat patch sejak November.",
      "The latest Fish for Secret Animals updates: Update 8, the Dragon Update, World 2 and every patch since November.",
    ),
    panduan: t(
      "Panduan Fish for Secret Animals: cara masuk World 2, menangkap Leviathan, Prestige, harga 36 rod, dan jarak 18 area.",
      "Fish for Secret Animals guide: how to enter World 2, catch Leviathans and Prestige, plus 36 rod prices and 18 zones.",
    ),
  },
  gambarMilik: "Chill Shark",
  gambarAsal: t("dari halaman, badge, dan event resminya di Roblox", "comes from its official Roblox page, badges and events"),
  diperbarui: "2026-12-30T09:46:00Z",
  revisi: [
    { waktu: "2026-12-30T09:46:00Z", di: ["panduan", "update"], id: "Cara masuk World 2 lewat portal sekarang ada. Tiga halaman topik baru membahas Leviathan, World 2, dan Prestige. Update 8, empat kode barunya, dan event Tahun Baru juga ditambahkan.", en: "How to enter World 2 through the portal is now covered. Three new topic pages explain Leviathans, World 2 and Prestige. We also added Update 8, its four codes and the New Year's event." },
  ],
  ringkas: t(
    "Fish for Secret Animals adalah game memancing di Roblox dari Chill Shark, yang dulu bernama Catch Rare Fish. Latih Power di pull-up bar supaya lemparanmu makin jauh, tangkap Sea Beast, lalu taruh di pen supaya menghasilkan Cash tiap detik. Kode memberi umpan langka seperti Rainbow Worms dan Jackpot Bait.",
    "Fish for Secret Animals is a Roblox fishing game by Chill Shark, formerly called Catch Rare Fish. Train Power on the pull-up bar to cast further, catch Sea Beasts, and keep them in your pen to earn Cash every second. Codes give rare bait such as Rainbow Worms and Jackpot Bait.",
  ),
  mendatang: [
    {
      sampai: "2027-01-03T15:00:51Z",
      id: ["NEW YEARS EVENT, mulai 2 Januari pukul 22.00 WIB", "Itu jadwal event resminya di Roblox, dan berlangsung sehari penuh. Developer belum menulis isinya. Pemain sudah menyebut event Tahun Baru dengan leaderboard di dalam game sejak 27 Desember."],
      en: ["NEW YEARS EVENT, from 2 January at 15:00 UTC", "That is the time of the official Roblox event, which runs for a full day. The developer has not said what is in it. Players have mentioned a New Year's event with a leaderboard in the game since 27 December."],
    },
  ],
  ejaan: [
    { kode: "Update4", id: "di Discord tertulis dengan huruf kecil: Update4. Coba UPDATE4 kalau ditolak", en: "Discord spells it with lowercase letters: Update4. Try UPDATE4 if it is rejected" },
    { kode: "GhostSea", id: "huruf G dan S besar, tanpa spasi", en: "capital G and S, no space" },
  ],
  ditolak: t(
    "Salin kodenya persis, termasuk huruf besar dan kecilnya. Kalau tetap ditolak, coba di server yang baru.",
    "Copy the code exactly, including upper and lower case. If it is still rejected, try a new server.",
  ),
  tabel: [
    {
      judul: t("Harga dan Luck semua 36 rod", "Price and Luck of all 36 rods"),
      ket: t(
        "Dicatat pemain, dari yang termurah. Rod harus dibeli berurutan dan hanya menaikkan Luck, bukan jarak lempar. Developer kadang mengubah harganya. Rod dari update sesudah 21 November, seperti Enchanted Rod dan Skull King Rod, belum ada datanya. Qd, Qn, Sx, Sp, dan Oc adalah singkatan angka di atas T (triliun).",
        "Noted by players, cheapest first. You have to buy rods in order, and they only raise Luck, not casting distance. The developer sometimes changes prices. We have no numbers yet for rods added after 21 November, such as the Enchanted Rod and Skull King Rod. Qd, Qn, Sx, Sp and Oc are the steps above T (trillion).",
      ),
      kolom: { id: ["Rod", "Harga dan Luck"], en: ["Rod", "Price and Luck"] },
      data: rod,
    },
    {
      judul: t("Jarak dan penghasilan 18 area World 1", "Distance and income of the 18 World 1 zones"),
      ket: t(
        "Jarak minimal supaya umpanmu jatuh di area itu, dan Cash per detik dari tangkapan paling umum di sana. Dicatat pemain pada akhir November 2026. Sesudah Anomaly Sea masih ada 3 area: Pirate Cove (area ke-19), area kartun dari awal Desember, dan Enchanted Sea dari Dragon Update. Jaraknya belum diketahui.",
        "The minimum distance for your line to land in that zone, and the Cash per second of its most common catch. Players noted these in late November 2026. Another 3 come after the Anomaly Sea: Pirate Cove (zone 19), the cartoon zone from early December and the Enchanted Sea from the Dragon Update. Their distances are not known yet.",
      ),
      kolom: { id: ["Area", "Jarak dan Cash"], en: ["Zone", "Distance and Cash"] },
      data: area,
    },
    {
      judul: t("Badge resmi dan jumlah pemiliknya", "Official badges and how many players have them"),
      ket: t("Dari halaman badge resminya di Roblox, 25 Desember 2026.", "From the official Roblox badges on 25 December 2026."),
      kolom: { id: ["Badge", "Syarat"], en: ["Badge", "Requirement"] },
      ikon: { url: badge, kolom: [0] },
      data: {
        id: [
          ["Welcome!", "Masuk ke game pertama kali. Didapat 14 juta kali."],
          ["First Catch", "Menangkap Sea Beast pertama. Didapat 12,9 juta kali."],
          ["Perfect Cast", "Melempar dengan hasil PERFECT. Didapat 10,1 juta kali."],
          ["Mythic Catch", "Menangkap Sea Beast Mythic. Didapat 6,2 juta kali."],
          ["Secret Catch", "Menangkap Sea Beast Secret. Didapat 4,1 juta kali."],
        ],
        en: [
          ["Welcome!", "Join the game for the first time. Earned 14 million times."],
          ["First Catch", "Catch your first Sea Beast. Earned 12.9 million times."],
          ["Perfect Cast", "Land a PERFECT cast. Earned 10.1 million times."],
          ["Mythic Catch", "Catch a Mythic Sea Beast. Earned 6.2 million times."],
          ["Secret Catch", "Catch a Secret Sea Beast. Earned 4.1 million times."],
        ],
      },
    },
  ],
  // Halaman topik di /panduan/<slug>/ (fish-secret-topik.mjs).
  kelas: {
    topik: true,
    judul: t("Panduan per topik", "Guides by topic"),
    ket: t("Tiga hal yang paling sering ditanyakan pemain, masing-masing dengan halaman sendiri.", "The three things players ask about most, each with its own page."),
  },
  angka: [
    ...topik,
    {
      judul: t("Jawaban cepat", "Quick answers"),
      ket: t("Pertanyaan yang paling sering muncul di Discord resminya, November dan Desember 2026.", "The questions that come up most on the official Discord, November and December 2026."),
      baris: [
        { nama: t("Bagaimana cara masuk World 2?", "How do I get to World 2?"), id: "Lewat portal di ujung kanan daratan. Menurut seorang pemain, syaratnya 20T Power atau 1 kali Prestige.", en: "Through the portal on the far right of the land. One player says you need 20T Power or 1 Prestige.", kelas: "world-2" },
        { nama: t("Bagaimana cara menangkap Leviathan?", "How do I catch a Leviathan?"), id: "Tunggu kemunculannya tiap jam, lalu lempar terus di area mana pun dengan umpan apa pun.", en: "Wait for the hourly spawn, then keep casting in any zone with any bait.", kelas: "leviathans" },
        { nama: t("Lane Legends itu area apa?", "Where is Lane Legends?"), id: "Itu bukan area. Lane Legends hanya bagian Index untuk Leviathan dan tangkapan langka lain.", en: "It is not a zone. Lane Legends is only the Index section for Leviathans and other rare catches.", kelas: "leviathans" },
        { nama: t("Apa yang hilang saat Prestige?", "What do I lose when I Prestige?"), id: "Cash, Power, pull-up bar, upgrade pen, Index, dan Sea Beast di luar 10 pilihanmu. Leviathan, SHINY, dan yang limited aman.", en: "Your Cash, Power, pull-up bar, pen upgrades, Index and any Sea Beast beyond your 10 picks. Leviathans, SHINY ones and limiteds are safe.", kelas: "prestige" },
        { nama: t("Bagaimana cara membuka trading?", "How do I unlock trading?"), id: "Capai Cosmic Sea, area ke-15 di World 1. Crate juga terbuka di sana.", en: "Reach the Cosmic Sea, zone 15 in World 1. Crates open there too." },
        { nama: t("Di mana relic-ku?", "Where are my relics?"), id: "Buka tas, lalu tab Relics.", en: "Open your bag, then the Relics tab." },
      ],
    },
    {
      judul: t("Semua mutation dan pengalinya", "Every mutation and its multiplier"),
      ket: t(
        "Mutation mengalikan Cash per detik dari sebuah Sea Beast. KING dari catatan update resmi, sisanya dicatat pemain. Ukuran tubuhnya dikalikan lagi: Big x1,25, Huge x1,5, Colossal x2, dan Infinite x3.",
        "A mutation multiplies the Cash per second of a Sea Beast. KING comes from the official update notes, players noted the rest. Size multiplies it again: Big x1.25, Huge x1.5, Colossal x2 and Infinite x3.",
      ),
      baris: [
        { nama: "KING (x50)", id: "Mutation paling langka, ditambahkan di Update 6. Developer tidak menulis peluangnya. Menurut seorang pemain, Kaiju Potion tidak bisa dipakai di Sea Beast yang sudah KING.", en: "The rarest mutation, added in Update 6. The developer has not shared its odds. One player says a Kaiju Potion can't be used on a Sea Beast that is already KING." },
        { nama: "Kaiju (x25)", id: "Dari lemparan biasa saat event Kaiju Storm, yang muncul waktu admin abuse, atau dari Kaiju Potion di Pirate Shop.", en: "From normal casts during the Kaiju Storm event, which appears in admin abuse, or from a Kaiju Potion at the Pirate Shop." },
        { nama: "Singularity (x15)", id: "Hanya saat event Singularity, dari lemparan biasa atau Secret Cast.", en: "Only during the Singularity event, from a normal cast or a Secret Cast." },
        { nama: "Omnipotent (x10)", id: "Lemparan biasa dan Secret Cast. Jackpot Bait juga bisa memberikannya.", en: "Normal casts and Secret Casts. Jackpot Bait can give it too." },
        { nama: "Rainbow (x5)", id: "Lemparan biasa dan Secret Cast.", en: "Normal casts and Secret Casts." },
        { nama: "Charged (x5)", id: "Hanya saat event Charged.", en: "Only during the Charged event." },
        { nama: "Shiny (x4)", id: "Peluangnya 1 banding 5.000 dari lemparan biasa, atau 1 banding 120 saat Shiny Storm.", en: "1 in 5,000 on a normal cast, or 1 in 120 during a Shiny Storm." },
        { nama: "Pirate (x4)", id: "Hanya saat event Pirate Invasion.", en: "Only during the Pirate Invasion event." },
        { nama: "Diamond (x3)", id: "Lemparan biasa dan Secret Cast.", en: "Normal casts and Secret Casts." },
        { nama: "Ruby (x2)", id: "Lemparan biasa dan Secret Cast.", en: "Normal casts and Secret Casts." },
        { nama: t("Gold (x1,5)", "Gold (x1.5)"), id: "Lemparan biasa dan Secret Cast.", en: "Normal casts and Secret Casts." },
      ],
    },
    {
      judul: t("Umpan dan item dari kode", "Bait and code items"),
      ket: t(
        "Efeknya dari teks toko di dalam game dan panduan pemain, November dan Desember 2026. Simpan umpan langka untuk area terjauh yang bisa kamu capai.",
        "Effects come from the in-game shop text and player guides, November and December 2026. Save rare bait for the furthest zone you can reach.",
      ),
      baris: [
        { nama: "Rainbow Worms", id: "Luck x100 untuk rarity dan mutation, Luck ukuran x10, dan lemparannya selalu PERFECT. Berlaku satu lemparan per cacing.", en: "x100 rarity and mutation Luck, x10 size Luck, and the cast is always PERFECT. One worm covers one cast." },
        { nama: "Jackpot Bait", id: "Mengubah lemparan berikutnya menjadi Secret Cast yang bisa mengenai JACKPOT: Secret, Infinite, dan Omnipotent sekaligus.", en: "Turns your next cast into a Secret Cast that can hit the JACKPOT: Secret, Infinite and Omnipotent all at once." },
        { nama: "Neptune's Pearls", id: "Luck x25, mutation dijamin muncul, dan lemparannya PERFECT, menurut satu wiki pemain.", en: "x25 Luck, a guaranteed mutation and a PERFECT cast, according to one player wiki." },
        { nama: "Presents Baits", id: "Umpan event Natal. Pemain juga mendapatkannya dari Little Present yang ikut terpancing. Efeknya belum kami temukan.", en: "Christmas event bait. Players also get it from a Little Present that comes up with a catch. We have not found its effect yet." },
        { nama: t("Umpan toko", "Shop bait"), id: "Worm gratis dan tidak habis (x1). Cricket x1,15 dan Shrimp x1,3 dijual per 10 dengan Cash. Rainbow Lure x2 seharga $16B.", en: "Worm is free and never runs out (x1). Cricket x1.15 and Shrimp x1.3 are sold in packs of 10 for Cash. Rainbow Lure x2 costs $16B." },
      ],
    },
    {
      judul: t("Cara main dari awal", "How to play from the start"),
      ket: t(
        "Dari panduan pemain dan catatan update resmi, November dan Desember 2026.",
        "From player guides and the official update notes, November and December 2026.",
      ),
      baris: [
        { nama: "Power", id: "Masuk ke lingkaran di pull-up bar dan karaktermu berlatih sendiri. Hanya Power dan timing lemparan yang menentukan jarak, jadi berlatihlah lagi kalau umpanmu terus jatuh di area yang sama.", en: "Step into the circle at the pull-up bar and your character trains on its own. Only Power and cast timing decide distance, so train more if your line keeps landing in the same zone." },
        { nama: "Pen", id: "Muat sampai 16 Sea Beast sesudah semua upgrade, dan semuanya menghasilkan Cash tiap detik. Tombol Equip Best mengisi pen dengan yang terbaik. Yang sudah dijual tidak bisa kembali.", en: "Holds up to 16 Sea Beasts once fully upgraded, and they all earn Cash every second. Equip Best fills it with your top earners. You can't get a sold one back." },
        { nama: "Fusion Machine", id: "Ada di lobby, sesudah air mancur. Gabungkan 5 Sea Beast yang sama persis untuk naik satu tingkat mutation, misalnya dari Normal ke Golden.", en: "In the lobby, past the fountain. Combine 5 identical Sea Beasts to go up one mutation step, for example from Normal to Golden." },
        { nama: "Index", id: "Mencatat tiap tangkapan baru per area. Hadiahnya cair sekali saat satu area lengkap, jadi selesaikan area dekat sebelum lemparanmu terlalu jauh.", en: "Logs every new catch by zone. It pays out once when a zone is complete, so finish the near zones before your casts go too far." },
        { nama: "Secret Cast", id: "Muncul acak saat melempar: tiga gulungan untuk rarity, ukuran, dan mutation. Hasilnya dijamin untuk tangkapan berikutnya. Tanda ??? memberi satu putaran gratis yang selalu lebih bagus dari putaran yang digantikannya.", en: "Appears at random when you cast: three reels for rarity, size and mutation. The result is guaranteed on your next catch. A ??? gives one free spin that always lands better than the spin it replaced." },
        { nama: "Prestige", id: "Butuh Index 80% lengkap, tanpa menghitung Leviathan dan Legends. Kamu menyimpan 10 Sea Beast pilihanmu dan semua yang limited. Batasnya Prestige 50.", en: "Needs an 80% complete Index, not counting Leviathans and Legends. You keep 10 Sea Beasts of your choice and all limited ones. The cap is Prestige 50.", kelas: "prestige" },
      ],
    },
    {
      judul: t("Harga pull-up bar akhir permainan", "Late game pull-up bar prices"),
      ket: t(
        "XP yang didapat tiap repetisi, dari screenshot panduan pemain, 30 November dan 24 Desember 2026. Dragon Update menambah 2 bar lagi di tiap world, tapi harganya belum kami temukan.",
        "XP you get per rep, from screenshots in player guides on 30 November and 24 December 2026. The Dragon Update added 2 more bars in each world, but we have not found their prices.",
      ),
      baris: [
        { nama: "Kraken Bar ($41B)", id: "+65,5K XP.", en: "+65.5K XP." },
        { nama: "Galaxy Bar ($160B)", id: "+131K XP.", en: "+131K XP." },
        { nama: "Solar Bar ($630B)", id: "+262K XP.", en: "+262K XP." },
        { nama: t("Void Bar ($2,7T)", "Void Bar ($2.7T)"), id: "+524K XP.", en: "+524K XP." },
        { nama: "Prismatic Bar ($11T)", id: "+1,04M XP. Di sekitar level 180, satu level butuh kira-kira satu menit.", en: "+1.04M XP. Around level 180, one level takes about a minute." },
      ],
    },
    {
      judul: t("World 2 dan event server", "World 2 and server events"),
      ket: t("Ringkasan dari catatan update resmi dan jawaban pemain, Desember 2026. Hitung mundur event ada di bagian atas layar.", "A summary of the official update notes and player answers, December 2026. The event countdowns are at the top of the screen."),
      baris: [
        { nama: "Sea of Legends", id: "World 2 punya mata uang, pen, rod, dan area sendiri. Tangkapan di sana memberi poin clan 3x.", en: "World 2 has its own currency, pen, rods and zones. Catches there give 3x clan points.", kelas: "world-2" },
        { nama: t("Leviathan tiap jam", "Hourly Leviathans"), id: "Satu di World 1 dan satu di World 2, pada jam yang sama. Sejak 7 Desember peluangnya 2x lebih besar.", en: "One in World 1 and one in World 2, at the same time. Since 7 December they are 2x easier to catch.", kelas: "leviathans" },
        { nama: "Pirate Invasion", id: "Kapal bajak laut membuka Ghost Sea dan Pirate Shop, tempat kamu membeli Leviathan Incense dan Kaiju Potion dengan Gold.", en: "The pirate ship opens the Ghost Sea and the Pirate Shop, where you buy Leviathan Incense and Kaiju Potions with Gold.", kelas: "leviathans" },
        { nama: "Mystery Animals", id: "Muncul di area acak, dan pemain pertama yang mengaitnya menang. Ada 5 jenis.", en: "Appear in random zones, and the first player to hook one wins it. There are 5 of them.", kelas: "world-2" },
      ],
    },
    {
      judul: t("Pet, telur, dan memancing dari punggung pet", "Pets, eggs and fishing from a pet's back"),
      ket: t(
        "Dari catatan dan screenshot pemain, 30 November sampai 24 Desember 2026. Bonus semua pet yang dipakai dijumlahkan, dan slot awalnya 3.",
        "From player notes and screenshots, 30 November to 24 December 2026. The bonuses of all equipped pets add up, and you start with 3 slots.",
      ),
      baris: [
        { nama: t("Cara naik pet", "How to ride"), id: "Bicara dengan Fisherman di dermaga, pilih pet, lalu pancing dari tengah jalur air. Dari sana kamu bisa sampai ke area yang lebih jauh dan mendapat telur.", en: "Talk to the Fisherman on the pier, pick a pet and fish from the middle of the lane. You reach further zones that way, and you can hook eggs." },
        { nama: "Golden Merlion", id: "Dari Divine Egg, peluang 4%. Cash +500%, Luck +500%, Mutation +200%. Bonus tertinggi yang kami temukan di luar Limited Dragons.", en: "From the Divine Egg, 4% chance. +500% Cash, +500% Luck, +200% Mutation. The highest bonus we have found outside the Limited Dragons." },
        { nama: "Frost Kraken", id: "Rarity Divine, dari telur event Frozen Depths yang selesai pada 12 Desember. Cash +240%, Luck +240%, Mutation +96%.", en: "Divine rarity, from the egg of the Frozen Depths event, which ended on 12 December. +240% Cash, +240% Luck, +96% Mutation.", foto: [g("pet-divine", "Bonus Treasure Crab dan Frost Kraken di menu Pets.", "The bonuses of the Treasure Crab and Frost Kraken in the Pets menu.")] },
        { nama: "Treasure Crab", id: "Rarity Rare. Cash +85%, Luck +85%, Mutation +34%.", en: "Rare rarity. +85% Cash, +85% Luck, +34% Mutation." },
        { nama: "Sea Dog", id: "Dari Pirate Egg. Cash +40%, Luck +40%, Mutation +16%. Lebih bagus dari Narwhal walau rarity-nya Common.", en: "From the Pirate Egg. +40% Cash, +40% Luck, +16% Mutation. Better than the Narwhal, even though it is Common." },
        { nama: "Narwhal", id: "Dari Deep Egg. Cash +18%, Luck +18%, Mutation +7%.", en: "From the Deep Egg. +18% Cash, +18% Luck, +7% Mutation." },
        { nama: "Hammerhead Shark", id: "Dari Deep Egg. Cash +12%, Luck +12%, Mutation +5%.", en: "From the Deep Egg. +12% Cash, +12% Luck, +5% Mutation." },
        { nama: t("Waktu menetas", "Hatch time"), id: "Pirate Egg sekitar 10 menit, Deep Egg sekitar 20 menit.", en: "About 10 minutes for a Pirate Egg, about 20 minutes for a Deep Egg." },
      ],
    },
    {
      judul: t("Clan dan Clan War", "Clans and Clan War"),
      ket: t(
        "Dari pengumuman resmi. Hadiahnya milik Clan War 7 sampai 13 Desember 2026, dan bisa berubah di minggu lain.",
        "From the official announcements. The prizes are from the Clan War of 7 to 13 December 2026 and can differ in other weeks.",
      ),
      baris: [
        { nama: t("Poin", "Points"), id: "Tiap lemparan memberi poin untuk clan. Kumpulkan minimal 300 poin dalam seminggu supaya kamu ikut mendapat hadiahnya.", en: "Every throw earns points for your clan. Get at least 300 points in the week to receive the prizes." },
        { nama: t("Poin clan 1 juta", "1 million clan points"), id: "Obsidian Ghost Horse untuk seluruh anggota.", en: "Obsidian Ghost Horse for the whole clan." },
        { nama: "Top 100", id: "Obsidian Clan Leviathan. Untuk 10 besar versinya SHINY.", en: "Obsidian Clan Leviathan. The top 10 get the SHINY version." },
        { nama: "Top 3", id: "Title Clan Champion. Peringkat 1 juga mendapat trail Obsidian Flame.", en: "Clan Champion title. Number 1 also gets the Obsidian Flame trail." },
        { nama: "Clan Leviathan", id: "Sejak 16 Desember nilainya x15 Sea Beast terbaikmu, atau x22 dengan KAIJU.", en: "Since 16 December it earns x15 your best Sea Beast, or x22 with KAIJU." },
      ],
    },
  ],
  lain: [
    {
      soal: "kode",
      id: ["Hadiah MEGAFISH dan KRAKEN tercatat tertukar", "Developer tidak menulis hadiahnya. Sebagian daftar mencatat Neptune's Pearls untuk KRAKEN dan Jackpot Bait untuk MEGAFISH, sebagian lagi sebaliknya. Tukarkan keduanya dan kamu mendapat dua-duanya."],
      en: ["Lists swap the MEGAFISH and KRAKEN rewards", "The developer never said what they give. Some lists say Neptune's Pearls for KRAKEN and Jackpot Bait for MEGAFISH, others say the opposite. Redeem both and you get both."],
    },
    {
      soal: "kode",
      id: ["TREASURY mungkin sudah mati", "Satu situs mencatatnya mati sejak 9 Desember, sedangkan daftar lain masih menulisnya aktif sampai 25 Desember."],
      en: ["TREASURY may have expired", "One site marked it as expired on 9 December, while other lists still had it as active on 25 December."],
    },
    {
      soal: "panduan",
      id: ["Cara memakai title belum ketemu", "Banyak pemain menanyakannya di Discord, termasuk untuk title event Natal, tapi belum ada yang menjawab. Kami tambahkan begitu ada sumbernya."],
      en: ["How to equip titles is still unclear", "Many players asked on Discord, also about the Christmas event title, but nobody has answered yet. We will add it once there is a source."],
    },
    {
      id: ["Limited Dragons hanya 1.000 ekor per jenis", "Obsidian Dragon bernilai 2X pet terbaikmu, White Dragon 3X, dan Blazing Bone Dragon 5X. Developer tidak menulis cara mendapatkannya."],
      en: ["Only 1,000 of each Limited Dragon", "The Obsidian Dragon is worth 2X your best pet, the White Dragon 3X and the Blazing Bone Dragon 5X. The developer didn't write how to get them."],
    },
    {
      id: ["Mau mulai lagi dari awal?", "Sejak Dragon Update, World 1 atau World 2 bisa di-reset dari Settings. Pet, skin, trail, relic, dan semua yang limited tetap kamu simpan."],
      en: ["Want a fresh start?", "Since the Dragon Update you can reset World 1 or World 2 in Settings. You keep your pets, skins, trails, relics and limiteds."],
    },
  ],
  panduan: {
    judul: t("Panduan lengkap dari pemain", "Full guides by players"),
    ket: t(
      "Angka di halaman ini kami cocokkan dengan panduan berikut. Semuanya berbahasa Inggris.",
      "We checked the numbers on this page against these guides.",
    ),
    daftar: [
      { nama: "Dragon Update: the Enchanted Sea", url: "https://allthings.how/dragon-update-fish-for-secret-animals-in-the-enchanted-sea/", oleh: "All Things How", waktu: "2026-12", id: "screenshot tiap langkah menuju area baru", en: "screenshots of every step to the new seas" },
      { nama: "Bar and rod prices, Fusion Machine", url: "https://allthings.how/fish-for-secret-animals-new-update-kraken-rod-and-deep-water-eggs/", oleh: "All Things How", waktu: "2026-11", id: "isi toko dan cara naik pet", en: "the shops and how to ride a pet" },
      { nama: "All 36 rods", url: "https://bloxdaily.com/fish-for-secret-animals/rods/", oleh: "Blox Daily", waktu: "2026-12", id: "daftar rod dan pass-nya", en: "the rod list and passes" },
      { nama: "All 18 biomes", url: "https://fishsecretanimals.wiki/biomes", oleh: "Fish for Secret Animals Wiki", waktu: "2026-11", id: "jarak tiap area", en: "the distance of every zone" },
      { nama: "Beginner Guide", url: "https://bloxodes.com/articles/fish-for-secret-animals-beginner-guide", oleh: "Bloxodes", waktu: "2026-11", id: "langkah pertama untuk pemain baru", en: "first steps for new players" },
    ],
  },
  gambar: [],
  sumberUpdate: {
    url: "https://discord.gg/YDtxawD8wW",
    id: ["Dirangkum dari pengumuman di", "Discord resmi Fish for Secret Animals"],
    en: ["Summarised from the announcements on the", "official Fish for Secret Animals Discord"],
  },
  update: [
    { waktu: "2026-12-29T09:03:18Z", kode: [],
      id: ["Penyesuaian event dan hadiah clan", "Developer menyeimbangkan kemajuan event dan mengatur hadiah Clan War untuk minggu ini. Rinciannya tidak ditulis."],
      en: ["Event balance and clan rewards", "The developer balanced the event progression and set the Clan War rewards for this week. No details were given."] },
    { waktu: "2026-12-26T15:00:00Z", besar: true, kode: ["BOOM", "ROCKET", "FIREWORKS", "SPARKLER"],
      id: ["Update 8", "Dibuka bersama Christmas Admin Abuse saat 4X Weekend sudah berjalan sejak 25 Desember, disusul 4 kode bertema kembang api. Developer tidak menulis catatan isinya, tapi pemain menyebut event Tahun Baru dengan leaderboard."],
      en: ["Update 8", "It opened with the Christmas Admin Abuse while the 4X Weekend had been running since 25 December, followed by 4 firework-themed codes. The developer posted no patch notes, but players mention a New Year's event with a leaderboard."] },
    { waktu: "2026-12-24T05:41:41Z", besar: true, kode: [],
      gambar: gambar("naga", "Gambar resmi game: siluet naga hitam menyambar umpan daging, ditarik seorang pemancing yang kewalahan", "Official game art: the black silhouette of a dragon biting a piece of meat while a struggling angler pulls the rod"),
      id: ["The Dragon Update", "Dua laut baru di ujung tiap world, naga limited, dan crate yang bisa dibuka dengan Cash."],
      en: ["The Dragon Update", "Two new seas at the end of each world, limited dragons and crates you can open with Cash."],
      rincian: {
        id: ["Enchanted Sea (World 1): 12 naga baru sampai Dragon Emperor, dengan rarity Enchanted dan Ascended", "World 1: Enchanted Rod, Dragon Lord Rod, dan 2 pull-up bar baru", "Undead Sea (World 2): 12 Sea Beast baru dari Bone Fish sampai Undead Dragon, dengan rarity Cursed dan Undying", "World 2: Zombie Rod, Skull King Rod, dan 2 pull-up bar baru", "Rod Mastery: 2 level tambahan untuk Luck, Mutation, dan Size", "Bait, Rod, Trail, dan Monster Crate: dibuka dengan Cash sesudah kamu mencapai Cosmic Sea", "27 skin rod dan 15 trail baru: semuanya memberi boost di kedua world", "Limited Dragons: Obsidian (2X pet terbaikmu), White (3X), dan Blazing Bone (5X), masing-masing 1.000 ekor", "Reset World 1 atau World 2 dari Settings", "Banyak bug dari laporan pemain diperbaiki"],
        en: ["Enchanted Sea (World 1): 12 new dragons up to the Dragon Emperor, with the Enchanted and Ascended rarities", "World 1: Enchanted Rod, Dragon Lord Rod and 2 new pull-up bars", "Undead Sea (World 2): 12 new Sea Beasts from the Bone Fish to the Undead Dragon, with the Cursed and Undying rarities", "World 2: Zombie Rod, Skull King Rod and 2 new pull-up bars", "Rod Mastery: 2 more levels of Luck, Mutation and Size", "Bait, Rod, Trail and Monster Crates: open them with Cash once you reach the Cosmic Sea", "27 new rod skins and 15 new trails: every one gives boosts in both worlds", "Limited Dragons: Obsidian (2X your best pet), White (3X) and Blazing Bone (5X), only 1,000 of each", "Reset World 1 or World 2 in Settings", "Lots of bug fixes from player reports"],
      } },
    { waktu: "2026-12-19T15:00:00Z", besar: true, kode: ["SANTA", "CHRISTMAS", "SNOWDAY"],
      id: ["Update 7", "Dibuka bersama admin abuse, disusul tiga kode Natal. Developer tidak menulis catatan isinya, tapi pemain mencatat event Natal dengan Candy Canes dan Presents Baits."],
      en: ["Update 7", "It opened with admin abuse, and three Christmas codes followed. The developer posted no patch notes, but players noted a Christmas event with Candy Canes and Presents Baits."] },
    { waktu: "2026-12-16T00:48:59Z", kode: [],
      id: ["Perbaikan bug dan perubahan clan", "Perbaikan untuk pet, umpan, dan tampilan di HP, ditambah hadiah clan yang lebih kuat."],
      en: ["Bug fixes and clan changes", "Fixes for pets, bait and the phone screen, plus stronger clan rewards."],
      rincian: {
        id: ["Klik yang macet sesudah meletuskan bubble x2 diperbaiki", "Yin Yang Mega Fish: kamu menaiki Leviawhale atau Megalodon secara acak, dan yang satu lagi mengikutimu", "Mystery Animals: hadiahnya bisa diambil dari Index di kedua world", "Jackpot Bait: bar umpan tetap tampil selama melempar, dan umpan yang kamu lepas tidak terpakai", "HP: pesan tidak lagi menutupi hitung mundur event", "Sea Beast limited tidak lagi dihitung dalam batas 100 Sea Beast", "Free Spin ???: sekarang menampilkan peluang tiap hasil", "EPIC dihapus dari Upgraded Secret Cast", "Clan Leviathan: x15 Sea Beast terbaikmu, atau x22 dengan KAIJU", "Chat tag baru untuk 25 clan teratas minggu itu dan peringkat leaderboard terbaikmu"],
        en: ["Clicks no longer stop working after you pop a x2 bubble", "Yin Yang Mega Fish: you ride the Leviawhale or the Megalodon at random, and the other one follows you", "Mystery Animals: the reward can be claimed from the Index in both worlds", "Jackpot Baits: the bait bar stays up for the whole cast, and a bait you take off isn't used up", "Phones: messages no longer cover the event timers", "Limited Sea Beasts no longer count toward the 100 Sea Beast limit", "??? Free Spin: now shows the chance of each outcome", "EPIC is gone from the Upgraded Secret Cast", "Clan Leviathans: x15 your best Sea Beast, or x22 with KAIJU", "New chat tags for the top 25 clans of the week and your best leaderboard spot"],
      } },
    { waktu: "2026-12-12T14:00:00Z", besar: true, kode: ["UPDATE6", "MEGAFISH", "KRAKEN"],
      id: ["Update 6", "Empat area World 2 baru, mutation KING, dan Relics. Isinya diambil dari pengumuman developer dua hari sebelumnya."],
      en: ["Update 6", "Four new World 2 zones, the KING mutation and Relics. The contents come from the developer's announcement two days earlier."],
      rincian: {
        id: ["Area World 2 baru: Kraken Deep, Storm Sea, Sky Sea, dan Sea of Gods", "Mutation KING: paling langka, menghasilkan x50", "Mystery Animals: muncul di area acak, dan pengait pertama yang menang", "Relics untuk dikoleksi", "Legend Baits, skin rod, pull-up bar, dan Luck Rod Mastery baru", "Luck Bubble x100", "Efek baru untuk rod dan Sea Beast paling langka", "Clan War mingguan: clan peringkat 1 mendapat Sea King Leviathan"],
        en: ["New World 2 zones: Kraken Deep, Storm Sea, Sky Sea and Sea of Gods", "KING mutation: the rarest ever, worth x50 money", "Mystery Animals: they appear in random biomes, and the first to hook one wins it", "Relics to collect", "New Legend Baits, rod skins, pull-up bars and Rod Mastery luck", "x100 Luck Bubbles", "New effects for rods and the rarest Sea Beasts", "Weekly Clan War: the number 1 clan wins the Sea King Leviathan"],
      } },
    { waktu: "2026-12-10T06:34:26Z", kode: [],
      id: ["Perbaikan lag", "Terutama di World 2, dengan pengaturan grafis baru untuk FPS lebih tinggi."],
      en: ["Lag fixes", "Mostly in World 2, with new graphics settings for more FPS."],
      rincian: {
        id: ["Lag berkurang di seluruh map, dan crash ikut ditangani", "Efek yang jauh darimu tidak lagi memperlambat game", "Bubble Luck x2 tidak lagi membuat lag", "Settings: Animations, Shadows, dan Weather bisa dimatikan"],
        en: ["Less lag all over the map, with fixes for crashes", "Effects far away from you no longer slow the game down", "The x2 Luck Bubble no longer causes lag", "Settings: you can turn off Animations, Shadows and Weather"],
      } },
    { waktu: "2026-12-06T15:00:00Z", besar: true, kode: ["UPDATE5", "FROZEN", "LEGENDS"],
      id: ["Update 5: Sea of Legends", "World 2 dan event Frozen Depths. Catatan lengkapnya menyusul pada 7 Desember."],
      en: ["Update 5: Sea of Legends", "World 2 and the Frozen Depths event. The full notes followed on 7 December."],
      rincian: {
        id: ["Legend Leviathan: muncul tiap jam di Sea of Legends, bernilai x8 Sea Beast terbaikmu", "Semua Leviathan per jam: 2x lebih mudah ditangkap", "World 2: pet bisa dinaiki, dan Legend Coins mendapat semua boost Cash", "Sea Beast limited: bisa masuk pen World 2 dan sekarang bisa ditukar antar pemain", "Tangkapan World 2: poin clan 3x", "Frozen Depths: event terbatas sampai 12 Desember, dengan Ice Shop dan Frost Coins", "Clan: rank ELDER, undangan sekali tap, dan poin tiap anggota per hari atau minggu", "Memancing AFK di World 1 berfungsi lagi"],
        en: ["Legend Leviathan: rises every hour in the Sea of Legends, worth x8 your best Sea Beast", "Every hourly Leviathan: 2x easier to catch", "World 2: you can ride pets, and Legend Coins get every cash boost", "Limited Sea Beasts: they fit in your World 2 pen and can now be traded", "World 2 catches: 3x clan points", "Frozen Depths: a limited event until 12 December, with an Ice Shop and Frost Coins", "Clans: an ELDER rank, one tap invites, and points per member for the day or week", "AFK fishing works again in World 1"],
      } },
    { waktu: "2026-12-04T02:35:52Z", kode: [],
      id: ["Perbaikan slot clan", "Clan yang slotnya sudah ditambah tidak lagi turun ke 30 anggota."],
      en: ["Clan slot fixes", "Clans with extra slots no longer drop back to 30 members."],
      rincian: {
        id: ["Slot 40 anggota tetap tersimpan sesudah Leader membelinya", "Daftar clan: jumlah slot kosongnya sekarang benar", "Pop-up dan banner berita tidak lagi muncul di Ghost Sea", "Clan bisa diperluas sampai 50 anggota"],
        en: ["The 40 member slots stay after the Leader buys them", "Clan list: it now shows the right number of open spots", "Pop-ups and news banners no longer show up in the Ghost Sea", "Clans can grow to 50 members"],
      } },
    { waktu: "2026-12-02T13:30:00Z", kode: [],
      id: ["Admin abuse tengah minggu", "Sesi singkat bersama map baru. Sesudahnya, mutation Kaiju bisa dipasang pada Sea Beast limited."],
      en: ["Mid week admin abuse", "A short session together with a new map. Afterwards, the Kaiju mutation could be put on limited Sea Beasts."] },
    { waktu: "2026-11-30T19:37:33Z", kode: [],
      id: ["Leviathan kembali tiap jam", "Anomaly Leviathan atau Leviathan asli muncul tiap jam dengan peluang tangkap lebih tinggi. Hari itu juga nama clan mulai bisa diganti dari Settings."],
      en: ["Leviathans are back every hour", "Either the Anomaly or the original Leviathan spawns every hour with higher catch rates. The same day, clans could be renamed in Settings."] },
    { waktu: "2026-11-28T15:00:00Z", besar: true, kode: ["Update4", "GhostSea", "Pirates"],
      id: ["Update 4: Pirates", "Pirate Shop dan sistem Prestige. Prestige diubah beberapa jam kemudian sesudah banyak keluhan pemain."],
      en: ["Update 4: Pirates", "The Pirate Shop and the Prestige system. Prestige was changed a few hours later after many complaints."],
      rincian: {
        id: ["Prestige: dibatasi sampai 50", "Syarat Prestige: Index 80% lengkap, tanpa Leviathan dan Legends", "Sesudah Prestige: 10 Sea Beast terbaik dan semua yang limited tetap disimpan", "Doubloon yang tersisa otomatis menjadi Gold untuk Pirate Shop", "Bone Pirate Leviathan Incense menggantikan pemanggilan untuk satu server", "Hadiah clan ditingkatkan, dan clan teratas mendapat title", "Pembelian di Pirate Shop dan tab Items di inventory diperbaiki"],
        en: ["Prestige: capped at 50", "Prestige requirement: 80% Index completion, without Leviathans and Legends", "After a Prestige: you keep your 10 best Sea Beasts and all limited ones", "Leftover Doubloons were turned into Gold for the Pirate Shop", "Bone Pirate Leviathan Incense replaced the server-wide summon", "Better clan rewards, and titles for the top clans", "Fixes for Pirate Shop purchases and the Items tab in the inventory"],
      } },
    { waktu: "2026-11-21T15:00:00Z", besar: true, kode: ["UPDATE3", "ANOMALYSEA", "TREASURY"],
      gambar: gambar("anomaly-sea", "Gambar event resmi 21 November: laut ungu gelap di depan kastel saat gerhana, dengan tiga tanda tanya putih", "Official event image of 21 November: a dark purple sea in front of a castle under an eclipse, with three white question marks"),
      id: ["Update 3: Anomaly Sea", "Area baru di ujung World 1, clan, dan trading, dibuka bersama admin abuse."],
      en: ["Update 3: Anomaly Sea", "A new zone at the end of World 1, clans and trading, opened with admin abuse."],
      rincian: {
        id: ["Anomaly Sea: 12 Sea Beast baru, dengan rod dan alat latihan baru", "Sunken Treasury: event putri duyung lewat jalan rahasia", "Clan", "Trading: terbuka sesudah kamu mencapai area tertentu", "Divine Egg baru", "5 pet baru yang bisa dinaiki"],
        en: ["Anomaly Sea: 12 new Sea Beasts, with new rods and training gear", "Sunken Treasury: a mermaid event behind a secret passage", "Clans", "Trading: unlocks after you reach a certain area", "New Divine Eggs", "5 new rideable pets"],
      } },
    { waktu: "2026-11-20T07:04:07Z", kode: ["FISHFORANIMALS"],
      id: ["Kode pertama", "Developer membuka channel kode di Discord dengan FISHFORANIMALS."],
      en: ["The first code", "The developer opened the Discord codes channel with FISHFORANIMALS."] },
    { waktu: "2026-11-14T14:00:04Z", besar: true, kode: [],
      gambar: gambar("atlantis", "Gambar event resmi 14 November: jalan masuk Atlantis di bawah laut, dengan tiga tanda tanya putih", "Official event image of 14 November: the underwater road into Atlantis, with three white question marks"),
      id: ["Atlantis dan Graveyard", "Dua map baru dan rarity Divine, menurut halaman event resminya."],
      en: ["Atlantis and Graveyard", "Two new maps and the Divine rarity, according to the official event page."],
      rincian: {
        id: ["2 map baru: Atlantis dan Graveyard", "20 makhluk baru", "Rarity Divine", "Admin abuse"],
        en: ["2 new maps: Atlantis and Graveyard", "20 new creatures", "Divine rarity", "Admin abuse"],
      } },
  ],
};
