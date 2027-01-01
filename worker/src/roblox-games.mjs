// Registry game ROBLOX — vertikal terpisah dari GAMES (game mobile).
// Sumber kode: RoCodes.gg (lihat sources/rocodes.mjs). Menambah game = 1 entri
// { slug (path /codes/<slug> di RoCodes), name, genres }. universeId/placeId,
// howTo, dan status verified ditarik OTOMATIS dari payload RoCodes saat fetch,
// jadi tak perlu ditulis manual di sini.
//
// Aturan CLAUDE.md: game online/live-service. Roblox experience = online.

// Batas atas jumlah game. HARUS ≥ ukuran semesta "populer + punya kode" dari
// discoverPopularWithCodes (~367), kalau tidak prevGames (data run lalu) mengunci
// semua slot dan game HOT baru tak pernah bisa masuk (bug: game 9.9K pemain +
// featured RoCodes kejebak di luar karena cap 250 keburu penuh oleh prevGames).
// Game tanpa kode aktif tetap gugur → angka final natural di bawah cap ini.
// Dinaikkan 400 → 600 (3 Agu 2026) karena cap-nya SUDAH mengikat: game tercatat
// 385, semesta discovery memuat 20 game yang benar-benar belum dipantau, jadi 5
// tertahan — termasuk Catalog Avatar Creator (86.329 pemain). Perhatikan cap ini
// hanya membatasi jalur discovery (lihat `break` di buildGameSet, fetch-roblox.mjs);
// prevGames masuk TANPA batas, jadi makin penuh daftar kita, makin sempit jatah
// game baru.
// Itulah kenapa gejalanya muncul perlahan lalu mendadak menutup total.
//
// TIDAK dilepas sepenuhnya: cap ini satu-satunya rem kalau discovery/den-scout
// suatu saat memuntahkan ribuan game.
//
// 600 → 800 (11 Agu 2026). Cap-nya mengikat lagi: 597 game tercatat, jadi jalur
// discovery praktis tinggal 3 slot — gejala yang sama persis dengan 3 Agu, dan
// muncul dengan cara yang sama (prevGames masuk tanpa batas, jatah game baru
// menyempit perlahan lalu menutup mendadak).
//
// ANGKA BEBAN DI KOMENTAR LAMA SUDAH USANG. Ia ditulis saat RoCodes ditarik tiap
// run tanpa gerbang (600 game ≈ 14.400 permintaan/hari). Rotasi kemudian
// dipasang ke RoCodes dengan aturan yang sama dengan Den — game ≥5.000 pemain
// tiap jam, sisanya tiap 6 jam. Diukur 11 Agu 2026 pada 597 game (121 ramai,
// 476 biasa): 121×24 + 476×4 = 4.808 permintaan/hari, sepertiga dari perkiraan
// lama. Naik ke 800 menambah ~812 (+17%), bukan melipatgandakan.
//
// RENCANA MENGGERBANGI ROCODES DENGAN <lastmod> DIBATALKAN — datanya sudah
// masuk dan jawabannya TIDAK. Dari 313 sampel lastmod-probe.json, saat kode BARU
// terdeteksi stempel RoCodes cuma 32% yang berusia <60 menit; mediannya 2.319
// menit (1,6 hari) dan 13% lebih tua dari 30 hari. Menggerbanginya berarti
// melewatkan mayoritas kode baru — dan kecepatan deteksi adalah jualan utama
// KodeGG. Rotasi menurut jumlah pemain sudah memberi penghematan yang dicari,
// tanpa bergantung pada stempel yang terbukti tak jujur.
//
// 800 → 900 (27 Agu 2026). BELUM mengikat — 705 game tercatat, jadi jalur
// discovery masih punya ~95 slot. Dinaikkan lebih awal justru karena dua
// kenaikan sebelumnya baru ketahuan SETELAH cap-nya menutup: gejalanya diam
// (game baru sekadar tak pernah muncul), bukan error. Beban tambahannya kecil
// dan tak dibayar di muka — satu game "biasa" = 4 permintaan/hari pada rotasi
// sekarang, jadi 100 slot ekstra ≈ +400/hari di atas 4.808 terukur (+8%), dan
// hanya kalau slotnya benar-benar terisi.
//
// CAP DIHAPUS 16 Des 2026 (audit masalah 10). Katalog sudah 1.282 game — jauh
// lewat 900 — karena tiga pencari (panen, den-scout, rocodes-scout) tak pernah
// tunduk pada cap ini. Akibatnya cap cuma mematikan SATU jalur: game populer
// dari explore-api & unggulan RoCodes tak pernah masuk lagi, sementara
// permintaannya (±10/run) tetap dibayar lalu hasilnya dibuang. Penggantinya
// batas per RUN untuk jalur discovery, seperti pencari lain (den-scout 15/run).
export const DISCOVERY_PER_RUN = 10;

export const ROBLOX_GAMES = {
  bloxfruits: { slug: "blox-fruits", name: "Blox Fruits", genres: ["rpg", "adventure", "anime"] },
  bluelock: { slug: "blue-lock-rivals", name: "Blue Lock Rivals", genres: ["sports", "anime", "fighting"] },
  typesoul: { slug: "type-soul", name: "Type Soul", genres: ["rpg", "anime", "fighting"] },
  animevanguards: { slug: "anime-vanguards", name: "Anime Vanguards", genres: ["td", "anime", "rpg"] },
  growagarden: { slug: "grow-a-garden", name: "Grow a Garden", genres: ["simulator", "casual"] },
  nights99: { slug: "99-nights-in-the-forest", name: "99 Nights in the Forest", genres: ["survival", "adventure"] },
  fisch: { slug: "fisch", name: "Fisch", genres: ["simulator", "adventure"] },
  bladeball: { slug: "blade-ball", name: "Blade Ball", genres: ["fighting", "sports"] },
  animeadventures: { slug: "anime-adventures", name: "Anime Adventures", genres: ["td", "anime", "rpg"] },
  kinglegacy: { slug: "king-legacy", name: "King Legacy", genres: ["rpg", "adventure", "anime"] },
  basketballzero: { slug: "basketball-zero", name: "Basketball Zero", genres: ["sports", "anime"] },
  volleyballlegends: { slug: "volleyball-legends", name: "Volleyball Legends", genres: ["sports", "anime"] },
  dresstoimpress: { slug: "dress-to-impress", name: "Dress to Impress", genres: ["casual", "roleplay"] },
  petsim99: { slug: "pet-simulator-99", name: "Pet Simulator 99", genres: ["simulator", "casual"] },
  adoptme: { slug: "adopt-me", name: "Adopt Me!", genres: ["roleplay", "casual"] },
};

// Override NAMA saja (slug/URL TAK berubah) — utk game auto-discover yg nama
// sumbernya kurang tepat / nyesatin. Mis. RoCodes judulin "The Strongest
// Battlegrounds Music" padahal kode-nya Kill Sound Effect (bukan lagu) → pakai
// "Sound" biar visitor gak ngerasa ketipu. Keyed by game id.
export const ROBLOX_NAME_OVERRIDE = {
  // Halaman RoCodes yang benar (universeId sama) menamainya "Just Brainrot Tower Defense", karena
  // nama polosnya di sana dipakai game lain yang sudah mati. Nama resmi di Roblox tanpa "Just".
  "brainrot-tower-defense": "Brainrot Tower Defense",
  "the-strongest-battlegrounds": "The Strongest Battlegrounds Sound",
  // Judul resmi di Roblox "Anime Crusaders X" (universe 7660436108, kreator 32x;
  // deskripsi: "Dive into Anime Crusaders X"), RoCodes/Den masih "Anime Crusaders".
  // Dicek 17 Des 2026. Slug/URL tetap anime-crusaders (sudah terindeks Google).
  "anime-crusaders": "Anime Crusaders X",
};

// Game yang videonya TETAP berbahasa utama Indonesia walau VIDEO_BAHASA=en (17 Des
// 2026): game buatan/bertema Indonesia yang dicari dengan kueri Indonesia ("kode
// redeem ontel purwodadi terbaru" = kata kunci YouTube teratas 28 hari s.d. 16 Des).
// Tujuh terakhir ditambah 31 Des 2026 dari uji bahasa YouTube (terbit 18-29 Des):
// sekitar 60-99% tayangan video dengan penonton terbanyaknya datang dari Indonesia.
export const ROBLOX_BAHASA_ID = new Set([
  "onthel-purwodadi", "car-driving-indonesia",
  "drag-drive-simulator", "malam-sama-opah", "train-your-pigeons", "fish-it", "roblox-go-fishing",
  "pentolan", "tukang-parkir-simulator",
]);

// Judul playlist YouTube yang DIPERTAHANKAN saat nama game diganti lewat override
// di atas. Video masuk playlist lewat judul "<nama> — Kode Redeem" (video/upload.mjs
// → ensurePlaylist), jadi nama baru akan membuat playlist KEMBAR dan membelah
// videonya. Kunci = slug game. Hapus entrinya setelah playlist itu diganti nama di
// YouTube Studio (judul baru: "<nama baru> — Kode Redeem").
export const ROBLOX_PLAYLIST_NAMA = {
  "anime-crusaders": "Anime Crusaders",
};

// ALIAS PENCARIAN per-game — nama Indonesia & singkatan komunitas.
//
// Diukur dari YouTube Analytics 4 Agu 2026 (kueri yang BENAR-BENAR membawa
// penonton, bukan tebakan): pemain Indonesia mencari game dengan nama
// TERJEMAHAN, dan judul kita seluruhnya Inggris.
//   Throw a Coin      → 6 dari 6 kueri teratas berbahasa Indonesia, NOL Inggris
//                       ("kode lempar koin" 171, "kode di lempar koin" 160, …)
//   Catch a Monster   → "kode redeem tangkap monster" 48, "kode terbaru
//                       tangkap monster" 28 — bercampur dengan kueri Inggris
//   Drag Drive Sim    → "kode ddc terbaru" 87, "kode redeem dds" 27
//                       (DDC & DDS = singkatan komunitas, tak ada di judul kita)
//
// SENGAJA manual & berbasis bukti. Menerjemahkan 435 nama game otomatis akan
// menghasilkan omong kosong untuk sebagian besar (dan melanggar aturan
// fidelitas: jangan mengarang istilah). Tambahkan hanya bila datanya
// menunjukkan orang memang mencarinya begitu.
//
// Dipakai untuk TAG & deskripsi video — bukan judul, supaya judul tetap bersih.
export const ROBLOX_ALIAS = {
  // Orang mengetiknya TUNGGAL ("capybara vs plant", 28 tayangan dlm 7 hari)
  // sedangkan nama resminya jamak — cukup untuk meleset dari pencocokan.
  "capybaras-vs-plants": ["capybara vs plant", "capybara vs plants"],
  "throw-a-coin": ["lempar koin"],
  "catch-a-monster": ["tangkap monster"],
  "drag-drive-simulator": ["ddc", "dds"],
  // Ditemukan oleh laporan harian 4 Agu 2026 sbg "kueri belum dikenali":
  // "kode redeem tds terbaru" (26 tayangan).
  "tower-defense-simulator": ["tds"],
};

// PIN sumber langkah redeem per-game. Default: RoCodes menang, Den mengisi bila
// RoCodes kosong (lihat fetch-roblox.mjs). Default itu dipertahankan karena
// disurvei 3 Agu 2026 pada 40 game teratas, Den TIDAK lebih baru secara umum —
// dari 19 game yang punya keduanya, 7 pada dasarnya sama dan di beberapa sisanya
// RoCodes justru lebih lengkap (mis. fish-it: RoCodes mencantumkan syarat "must
// be Level 10", Den tidak). Tak ada sumber yang menstempel kapan panduannya
// ditulis, jadi "paling baru" tak bisa dideteksi otomatis — makanya pin ini
// MANUAL, hanya untuk kasus yang sudah diverifikasi mata.
// Nilai: "den" | "rocodes".
export const ROBLOX_HOWTO_PIN = {
  // RoCodes masih menyuruh "Verify your Twitter account after following
  // @NosniyRBLX"; alur sebenarnya sekarang + → More → Codes (dicek 3 Agu 2026).
  rivals: "den",
  // 23 Des 2026: RoCodes dan Den menunjuk tombol yang berbeda, dicocokkan dengan situs
  // ketiga (Beebom, Pocket Gamer, Gamer Guides; tanggal = pembaruan halaman mereka).
  nights99: "den", // + di kiri bawah lalu Codes; RoCodes masih menyuruh ke NPC Currency Shop
  evade: "den", // tombol Codes di main menu sudah dihapus, kolomnya pindah ke Shop
  "dandy-s-world": "den", // komputer di toko Dyle
  "practical-basketball": "den", // Store lalu Codes
  "steal-a-brainrot": "den", // tombol Codes di sisi kiri + Submit (Beebom 4 Okt, Pocket Gamer)
  neighbors: "den", // Settings lalu Codes (Beebom 8 Des)
  bloxstrike: "den", // sisi kanan, bukan kiri (Beebom 8 Des)
  "slap-battles": "den", // ikon burung Twitter di kiri (Beebom 16 Okt, Pocket Gamer 3 Okt)
  baddies: "den", // Rewards lalu "Redeem Code" (Pocket Gamer 19 Des)
  "da-hood": "den", // ikon peti di kiri bawah (Pocket Gamer 19 Des)
  "azure-latch": "den", // Menu lalu Rewards (Pocket Gamer 19 Des)
  // Kebalikannya: langkah Den yang berbeda sendirian.
  "sonic-speed-simulator": "rocodes", // Shop lalu Redeem Codes (Beebom 1 Des, Pocket Gamer)
  // Den menyebut dua cara sekaligus; cara lewat chat lebih singkat dan ada di keduanya.
  "heroes-battlegrounds": "rocodes",
  ryujin: "rocodes", // langkah Den memutar lewat pencarian di GPS
};

// SYARAT redeem per-game — hal yang bikin kode GAGAL walau kodenya benar & masih
// aktif (mis. wajib follow developer, wajib join grup, wajib level tertentu).
// Ditulis manual & diverifikasi ke sumber, TIDAK ditarik otomatis: parser howTo
// kita cuma menangkap daftar langkah, sedangkan syarat begini ditulis sumber
// sebagai catatan terpisah di luar daftar itu.
//
// `en` = VERBATIM dari sumber (aturan fidelitas CLAUDE.md). `id` = terjemahan
// kalimat penghubungnya saja; nama akun/developer TIDAK diterjemahkan.
// Keyed by game id.
export const ROBLOX_REDEEM_NOTE = {
  // RoCodes menulis semua kodenya butuh grup. Halaman Codes di wiki (27 Des 2026), yang ditunjuk Discord resminya sebagai daftar semua kode, hanya menandai
  // 15MMembers, ClubBean, dan GumdropsForScience "Exclusive to club members". ThreeBeeVee juga: dicoba di dalam game 1 Jan 2027,
  // "You must be in the group "Bee Swarm Simulator Club" to redeem this code."
  "bee-swarm-simulator": {
    en: "15MMembers, ClubBean, ThreeBeeVee and GumdropsForScience only work for members of the Bee Swarm Simulator Club group on Roblox. Join the group before you redeem them. The other codes work without it.",
    id: "15MMembers, ClubBean, ThreeBeeVee, dan GumdropsForScience cuma bisa ditukar anggota grup Roblox Bee Swarm Simulator Club. Bergabung dulu dengan grupnya sebelum menukar empat kode itu. Kode lainnya tidak butuh grup.",
    links: [{ label: "Bee Swarm Simulator Club", url: "https://www.roblox.com/communities/3982592" }],
  },
  // Dari catatan RoCodes, yang cuma berbahasa Inggris.
  volleyballlegends: {
    en: "You must be at least level 15 in the game before you can use codes.",
    id: "Kamu harus mencapai level 15 dulu di dalam game sebelum bisa memakai kode.",
  },
  // "Kryg Studio members only — KRYGSTUDIO · 150KMOTEROS" (deskripsi resmi v1.39, 28 Des 2026); v1.38 menulis 100KMOTEROS di tempat 150KMOTEROS.
  "build-a-moto-garage": {
    en: "KRYGSTUDIO, 100KMOTEROS and 150KMOTEROS only work for members of the Kryg Studio group on Roblox. Join the group before you redeem them.",
    id: "KRYGSTUDIO, 100KMOTEROS, dan 150KMOTEROS cuma bisa ditukar anggota grup Roblox Kryg Studio. Bergabung dulu dengan grupnya sebelum menukar kode itu.",
    links: [{ label: "Kryg Studio", url: "https://www.roblox.com/communities/671761724" }],
  },
  // "make sure you've joined our Roblox group, liked the game, and entered a new server (or your Private Gym)" (#announcements, 3 Nov 2026).
  "practical-basketball": {
    en: "You must join the Practical's Games group on Roblox and like the game. If a new code fails, enter a new server or your Private Gym.",
    id: "Kamu harus bergabung dengan grup Roblox Practical's Games dan memberi like pada gamenya. Kalau kode baru ditolak, masuk ke server baru atau Private Gym milikmu.",
    links: [{ label: "Practical's Games", url: "https://www.roblox.com/communities/16701350" }],
  },
  // "be sure to be in a new server and in the group to use" (#announcements, 6 Des 2026); "Must join group to redeem codes." (#update-log).
  "road-to-area-51": {
    en: "You must join the Road to Area 51 group on Roblox to redeem codes. If a new code fails, try a new server.",
    id: "Kamu harus bergabung dengan grup Roblox Road to Area 51 dulu. Kalau kode baru ditolak, coba masuk ke server yang baru.",
    links: [{ label: "Road to Area 51", url: "https://www.roblox.com/communities/51718762" }],
  },
  // "(level req 15)" pada dua dari tiga kode (#codes, 26 Des 2026).
  "meme-defense": {
    en: "100KFAVOURITES and 10KLIKES need level 15.",
    id: "100KFAVOURITES dan 10KLIKES butuh level 15.",
  },
  // Angka 5 dari Roblox Den; developer menulis "a certain amount of wins in-game" (#announcements, 2 Mar 2025).
  "skibidi-tower-defense": {
    en: "You need at least 5 wins before you can redeem codes.",
    id: "Kamu harus menang minimal 5 kali dulu sebelum bisa menukar kode.",
  },
  // #common-questions (8 Des 2026) dan papan kode #codes (26 Des 2026) di Discord resminya.
  "survive-dr-doom": {
    en: "Press CODES in the lobby and type a code in. You must be level 5 to redeem codes. Some codes need you to be in our Roblox group.",
    id: "Tekan CODES di lobby, lalu ketik kodenya. Kamu harus level 5 dulu untuk menukar kode. Sebagian kode mengharuskan kamu bergabung dengan grup Roblox-nya.",
    links: [{ label: "Highlands St", url: "https://www.roblox.com/communities/41864646" }],
  },
  // Sumber: robloxden.com/game-codes/rivals (dicek 3 Agu 2026). Ketiga akun
  // diverifikasi ada di Roblox: Nosniy Games (communities/3461453),
  // SenseiWarrior (users/15941965), Nosniy (users/20349956).
  rivals: {
    en: "You must follow the developers Nosniy Games, SenseiWarrior and Nosniy to redeem codes.",
    id: "Kamu harus follow developer Nosniy Games, SenseiWarrior, dan Nosniy dulu supaya kode bisa di-redeem.",
    // Tautan langsung ke akun yang harus di-follow — syaratnya jadi bisa
    // DIKERJAKAN, bukan cuma dibaca. URL diambil dari Roblox sendiri (bukan dari
    // situs kode), jadi identitasnya pasti.
    links: [
      { label: "Nosniy Games", url: "https://www.roblox.com/communities/3461453/Nosniy-Games" },
      { label: "SenseiWarrior", url: "https://www.roblox.com/users/15941965/profile" },
      { label: "Nosniy", url: "https://www.roblox.com/users/20349956/profile" },
    ],
  },
  // Dua syarat. Grup: Roblox Den (en verbatim). React: #codes Discord resminya, hampir di tiap pengumuman sejak
  // 5 Sep 2026 ("You must react so @Appy can verify you!", "NEEDS USERNAME"), disalin 20 Des 2026 (riwayat-trench.mjs).
  "trench-decay": {
    en: "To use codes in TRENCH: DECAY, you must join the studio rook. Roblox Community. Most codes also need you to react to their post in #codes on the official Discord, so the Appy bot can verify you.",
    id: "Kamu harus bergabung dengan komunitas Roblox studio rook. Kebanyakan kode juga baru bisa dipakai sesudah kamu react di pengumumannya di #codes Discord resmi, supaya bot Appy bisa memverifikasi kamu.",
    links: [
      { label: "studio rook. Roblox Community", url: "https://www.roblox.com/communities/680573053" },
      { label: "Discord TRENCH: DECAY", url: "https://discord.gg/trenchdecay" },
    ],
  },
  // #change-logs Discord resminya, UPDATE 1 (19 Des 2026): "Codes now require you to be in the game's Roblox group."
  "shinobi-origins": {
    en: "You must join the Anime Core Studio group on Roblox. Since Update 1, codes only work for its members.",
    id: "Kamu harus bergabung dengan grup Roblox Anime Core Studio. Sejak Update 1, kode hanya bisa dipakai anggotanya.",
    links: [{ label: "Anime Core Studio", url: "https://www.roblox.com/communities/175661976" }],
  },
};

// Slug URL keyword dari NAMA (mis. "Blox Fruits" -> "blox-fruits") untuk /roblox/<slug>.
const slugify = (s) => (s ?? "").toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
export const ROBLOX_SLUG = Object.fromEntries(Object.keys(ROBLOX_GAMES).map((id) => [id, slugify(ROBLOX_GAMES[id].name)]));
export const robloxSlug = (id) => ROBLOX_SLUG[id] ?? id;
export const robloxIdFromSlug = (slug) => Object.keys(ROBLOX_SLUG).find((id) => ROBLOX_SLUG[id] === slug) ?? null;

// Game yang nama Roblox-nya memang JAUH beda dari nama katalog kita, dan sudah
// DIPERIKSA MATA bahwa itu game yang sama. Dipakai audit nama (fetch-roblox.mjs)
// supaya temuan yang sudah dinyatakan aman berhenti berteriak tiap pagi —
// peringatan yang selalu muncul dan selalu tak perlu adalah peringatan yang
// akhirnya tak dibaca, dan itu justru menutupi temuan yang sungguhan.
//
// Isi hanya setelah benar-benar diverifikasi: kreator, pola kode, deskripsi.
// Kunci = id game kita, nilai = alasan singkat (agar bisa ditinjau ulang nanti).
export const NAMA_BEDA_OK = {
  // Ganti judul jadi "🚚 drive and fight" (keyword stuffing khas Roblox).
  // Diverifikasi 4 Agu 2026: kreator sama (646 Studios), deskripsinya menyebut
  // kode milestone "25KLIKES" — pola yang sama dengan kode kita (15000LIKES,
  // 500LIKES, release). Game yang sama, cuma judulnya dirombak.
  haulers: "ganti judul jadi '🚚 drive and fight', kreator & pola kode sama",
};
