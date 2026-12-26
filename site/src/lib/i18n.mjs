// Kamus ID/EN untuk teks chrome (label UI), BUKAN untuk data game.
//
// Data faktual (reward, nama item) tidak pernah lewat sini — CLAUDE.md melarang
// menerjemahkan jargon game sendiri. "Stellar Jade", "Primogem", "Polychrome"
// tetap apa adanya dari sumber.
//
// Tiap bahasa dirender jadi halaman statis terpisah (/id/…, /en/…) + hreflang.
// Toggle bahasa di klien tidak cukup: crawler hanya melihat satu versi.

export const LANGS = ["id", "en"];
export const DEFAULT_LANG = "id";

const DICT = {
  id: {
    "nav.discover": "Jelajah",
    "nav.saved": "Favorit",
    "nav.codes": "Kode",
    "nav.guides": "Panduan",
    "nav.news": "Update & Event",

    "page.title": "Semua kode redeem game mobile",
    "page.desc":
      "Kode aktif dikumpulkan tiap jam dari Discord resmi developer dan situs pencatat kode. Kode yang sudah mati tetap ada di arsip. Kode Roblox ada di halaman Roblox.",

    "stat.active": "kode aktif",
    "stat.games": "game",
    "stat.archived": "kode diarsip",

    "ctl.search": "Cari game, reward, atau kode…",
    "ctl.allGames": "Semua game",
    "ctl.sortNew": "Terbaru",
    "ctl.sortAZ": "Nama A–Z",
    "ctl.shown": "kode aktif ditampilkan",
    "ctl.empty": "Tidak ada kode yang cocok. Coba kata kunci atau game lain.",
    "ctl.more": "Muat lebih banyak",

    "card.active": "AKTIF",
    "card.check": "CEK DULU",
    "card.used": "MUNGKIN HABIS",
    "card.usedHint": "Kuota kode ini kemungkinan besar sudah habis, atau developer sudah menggantinya dengan kode baru, walaupun tanggalnya belum lewat.",
    "card.limit": "KUOTA",
    "card.limited": "KUOTA TERBATAS",
    "card.limitHint": "Hanya bisa ditukar sejumlah pemain ini. Kalau kuotanya habis, kodenya tidak bisa dipakai walaupun tanggalnya belum lewat.",
    "card.checkHint": "Sumber belum konfirmasi ulang kode ini masih works — coba dulu di game, jangan terlalu berharap.",
    "card.new": "BARU",
    "card.expired": "KADALUARSA",
    "card.copy": "Salin",
    "card.copied": "Tersalin ✓",
    "card.claim": "Klaim",
    "card.seen": "Terpantau",
    "card.noReward": "Rincian reward tidak disediakan sumber",
    "card.rewardNote": "Reward apa adanya dari sumber",
    "card.stale": "Sumber sedang tidak dapat dihubungi — data terakhir yang diketahui",

    "arch.title": "Arsip kode kadaluarsa",
    "arch.desc":
      "Kode yang sudah tidak berlaku. Tidak dihapus supaya tetap bisa ditelusuri.",
    "arch.count": "kode diarsipkan",
    "arch.expiredOn": "Kadaluarsa",
    "arch.noMatch": "Tidak ada kode arsip yang cocok dengan filter ini.",
    "arch.emptyTitle": "Arsip masih kosong",
    "arch.emptyDesc":
      "Kode akan pindah ke sini otomatis begitu hilang dari sumber resminya.",

    "how.title": "Cara pakai kode redeem",
    "how.step1": "Salin kode di atas.",
    "how.step2":
      "Buka menu redeem — lewat situs resmi game (mis. HoYoverse) atau langsung di dalam game (Pengaturan → Redeem/Exchange Code), tergantung gamenya.",
    "how.step3": "Login, tempel kode, lalu klaim. Reward masuk lewat in-game mail.",
    "how.note":
      "Kode punya batas wilayah dan level akun. Kalau ditolak, kemungkinan kode sudah habis kuota atau tidak berlaku di server kamu.",

    "cat.metaTitle": "Game Roblox & Mobile Populer: Kode & Panduan | KodeGG",
    "cat.metaDesc":
      "Game Roblox dan mobile yang paling banyak dibuka di KodeGG minggu ini, lengkap dengan jumlah kode aktif dan panduannya. Bisa dicari menurut genre.",
    "cat.title": "Game Roblox & mobile populer",
    "cat.desc":
      "Game yang paling banyak dibuka dan dicari pengunjung KodeGG dalam 7 hari terakhir, lalu daftar semua game mobile yang bisa disaring menurut genre.",
    "cat.search": "Cari nama game…",
    "cat.all": "Semua",
    "cat.sortPop": "Populer",
    "cat.sortNew": "Terbaru",
    "cat.sortRating": "Rating",
    "cat.sortAZ": "A–Z",
    "cat.sortBy": "Urutkan",
    "cat.shown": "game ditampilkan",
    "cat.hasCodes": "Ada kode",
    "cat.viewCodes": "Lihat kode",
    "cat.browseOnly": "Segera hadir",
    "cat.empty": "Tidak ada game yang cocok. Coba kata kunci atau genre lain.",
    "cat.more": "Muat lebih banyak",

    "feed.title": "Update & event terbaru semua game",
    "feed.desc": "Patch, konten baru, event, banner, dan berita semua game di satu tempat, yang terbaru di atas. Semuanya dari pengumuman resmi.",
    "feed.metaTitle": "Update & Event Game Roblox dan Mobile Terbaru | KodeGG",
    "feed.all": "Semua",
    "feed.events": "Event",
    "feed.news": "Berita",
    "feed.archive": "Arsip",
    "feed.open": "Buka",
    "feed.shown": "kabar",
    "feed.cari": "Cari game atau judul",
    "feed.jenis": "Semua jenis",
    "feed.empty": "Belum ada yang cocok. Coba nama game lain atau pilih semua jenis.",

    "news.metaTitle": "Berita Game Online Terbaru — KodeGG",
    "news.metaDesc":
      "Berita & update terbaru game online: Genshin, Honkai, Zenless, Wuthering Waves, Mobile Legends, Free Fire, dan lainnya. Dikurasi dari sumber tepercaya.",
    "news.title": "Berita game online",
    "news.desc": "Update terbaru dari game yang kamu ikuti. Cuplikan singkat — klik untuk baca lengkap di sumbernya.",
    "news.all": "Semua game",
    "news.featured": "Sorotan",
    "news.shown": "berita ditampilkan",
    "news.read": "Baca di sumber",
    "news.empty": "Belum ada berita untuk pilihan ini.",
    "news.more": "Muat lebih banyak",
    "news.via": "via",

    "ev.metaTitle": "Event & Banner Game Online — Countdown | KodeGG",
    "ev.metaDesc":
      "Event & banner gacha yang sedang berlangsung: Genshin, Honkai: Star Rail, Zenless Zone Zero. Lengkap dengan countdown real-time kapan berakhir.",
    "ev.title": "Event & banner",
    "ev.desc": "Yang lagi berlangsung sekarang, plus hitung mundur kapan berakhir. Jangan sampai kelewat.",
    "ev.all": "Semua game",
    "ev.allType": "Semua",
    "ev.banner": "Banner",
    "ev.event": "Event",
    "ev.endsIn": "Berakhir dalam",
    "ev.ended": "Berakhir",
    "ev.starts": "Mulai",
    "ev.shown": "sedang berlangsung",
    "ev.empty": "Tidak ada yang cocok dengan filter ini.",
    "ev.more": "Muat lebih banyak",
    "ev.close": "Tutup",

    "fav.metaTitle": "Game Favorit — KodeGG",
    "fav.metaDesc": "Game yang kamu simpan di KodeGG. Akses cepat ke kode & event game favoritmu.",
    "fav.title": "Game favorit",
    "fav.desc": "Game yang kamu simpan di perangkat ini. Tekan ★ di halaman game, Beranda, atau Jelajah untuk menambah.",
    "fav.empty": "Belum ada favorit. Buka Jelajah atau halaman game mana pun, lalu tekan ★ untuk menyimpan.",
    "fav.browse": "Jelajah Game",

    "foot.updated": "Terakhir diperbarui",
    "foot.sources": "Sumber data",
    "foot.disclaimer":
      "KodeGG adalah situs independen untuk pemain game Roblox dan mobile. Kami tidak berafiliasi dengan dan tidak didukung oleh Roblox Corporation maupun developer atau penerbit game mana pun. Nama game, gambar, dan merek dagang adalah milik pemiliknya masing-masing.",
    "foot.attribution": "Data giveaway disediakan oleh GamerPower.",
  },
  en: {
    "nav.discover": "Discover",
    "nav.saved": "Saved",
    "nav.codes": "Codes",
    "nav.guides": "Guides",
    "nav.news": "Updates & Events",

    "page.title": "All mobile game redeem codes",
    "page.desc":
      "Active codes collected every hour from developers' official Discords and code trackers. Expired codes stay in the archive. Roblox codes have their own page.",

    "stat.active": "active codes",
    "stat.games": "games",
    "stat.archived": "archived codes",

    "ctl.search": "Search game, reward, or code…",
    "ctl.allGames": "All games",
    "ctl.sortNew": "Newest",
    "ctl.sortAZ": "Name A–Z",
    "ctl.shown": "active codes shown",
    "ctl.empty": "No codes match. Try another keyword or game.",
    "ctl.more": "Load more",

    "card.active": "ACTIVE",
    "card.check": "CHECK FIRST",
    "card.used": "MAY BE USED UP",
    "card.usedHint": "This code has most likely reached its limit or been replaced by a newer one, even though its end date has not passed.",
    "card.limit": "LIMIT",
    "card.limited": "LIMITED",
    "card.limitHint": "Only this many players can redeem it. Once the limit is reached, the code stops working before its end date.",
    "card.checkHint": "Source hasn't re-verified this code still works — try it in-game first.",
    "card.new": "NEW",
    "card.expired": "EXPIRED",
    "card.copy": "Copy",
    "card.copied": "Copied ✓",
    "card.claim": "Claim",
    "card.seen": "Seen",
    "card.noReward": "Source lists no reward details",
    "card.rewardNote": "Reward text as provided by the source",
    "card.stale": "Source unreachable — last known data",

    "arch.title": "Expired code archive",
    "arch.desc": "Codes that no longer work. Kept so they stay searchable.",
    "arch.count": "codes archived",
    "arch.expiredOn": "Expired",
    "arch.noMatch": "No archived codes match this filter.",
    "arch.emptyTitle": "Archive is still empty",
    "arch.emptyDesc":
      "Codes move here automatically once they disappear from their official source.",

    "how.title": "How to redeem",
    "how.step1": "Copy a code above.",
    "how.step2":
      "Open the redemption menu — on the game's official site (e.g. HoYoverse) or in-game (Settings → Redeem/Exchange Code), depending on the game.",
    "how.step3": "Sign in, paste the code, and claim. Rewards arrive via in-game mail.",
    "how.note":
      "Codes are region- and level-gated. If one is rejected, it's likely out of quota or invalid on your server.",

    "cat.metaTitle": "Popular Roblox & Mobile Games: Codes & Guides | KodeGG",
    "cat.metaDesc":
      "The Roblox and mobile games people open most on KodeGG this week, with active code counts and guides. Search the list or filter it by genre.",
    "cat.title": "Popular Roblox & mobile games",
    "cat.desc":
      "The games KodeGG visitors opened and searched for most in the last 7 days, followed by every mobile game, which you can filter by genre.",
    "cat.search": "Search game name…",
    "cat.all": "All",
    "cat.sortPop": "Popular",
    "cat.sortNew": "Newest",
    "cat.sortRating": "Rating",
    "cat.sortAZ": "A–Z",
    "cat.sortBy": "Sort",
    "cat.shown": "games shown",
    "cat.hasCodes": "Has codes",
    "cat.viewCodes": "View codes",
    "cat.browseOnly": "Coming soon",
    "cat.empty": "No games match. Try another keyword or genre.",
    "cat.more": "Load more",

    "feed.title": "Latest updates & events for every game",
    "feed.desc": "Patches, new content, events, banners and news for every game in one place, newest first. All of it comes from official announcements.",
    "feed.metaTitle": "Latest Roblox & Mobile Game Updates & Events | KodeGG",
    "feed.all": "All",
    "feed.events": "Events",
    "feed.news": "News",
    "feed.archive": "Archive",
    "feed.open": "Open",
    "feed.shown": "posts",
    "feed.cari": "Search a game or title",
    "feed.jenis": "All types",
    "feed.empty": "Nothing matches. Try another game name or pick all types.",

    "news.metaTitle": "Latest Online Game News — KodeGG",
    "news.metaDesc":
      "Latest news & updates for online games: Genshin, Honkai, Zenless, Wuthering Waves, Mobile Legends, Free Fire, and more. Curated from trusted sources.",
    "news.title": "Online game news",
    "news.desc": "The latest from the games you follow. Short summaries — click to read the full story at the source.",
    "news.all": "All games",
    "news.featured": "Featured",
    "news.shown": "articles shown",
    "news.read": "Read at source",
    "news.empty": "No news for this selection yet.",
    "news.more": "Load more",
    "news.via": "via",

    "ev.metaTitle": "Online Game Events & Banners — Countdown | KodeGG",
    "ev.metaDesc":
      "Ongoing gacha events & banners: Genshin, Honkai: Star Rail, Zenless Zone Zero. With real-time countdowns to when they end.",
    "ev.title": "Events & banners",
    "ev.desc": "What's live right now, with a countdown to when it ends. Don't miss out.",
    "ev.all": "All games",
    "ev.allType": "All",
    "ev.banner": "Banner",
    "ev.event": "Event",
    "ev.endsIn": "Ends in",
    "ev.ended": "Ended",
    "ev.starts": "Starts",
    "ev.shown": "ongoing",
    "ev.empty": "Nothing matches this filter.",
    "ev.more": "Load more",
    "ev.close": "Close",

    "fav.metaTitle": "Saved Games — KodeGG",
    "fav.metaDesc": "The games you saved on KodeGG. Quick access to your favorite games' codes & events.",
    "fav.title": "Saved games",
    "fav.desc": "Games you've saved on this device. Tap ★ on a game page, Home, or Browse to add.",
    "fav.empty": "No saved games yet. Open Browse or any game page and tap ★ to save.",
    "fav.browse": "Browse Games",

    "foot.updated": "Last updated",
    "foot.sources": "Data sources",
    "foot.disclaimer":
      "KodeGG is an independent site for Roblox and mobile game players. We are not affiliated with or endorsed by Roblox Corporation or any game developer or publisher. Game names, artwork, and trademarks belong to their respective owners.",
    "foot.attribution": "Giveaway data provided by GamerPower.",
  },
};

export function t(lang) {
  const table = DICT[lang] ?? DICT[DEFAULT_LANG];
  return (key) => table[key] ?? DICT[DEFAULT_LANG][key] ?? key;
}

export const otherLang = (lang) => (lang === "id" ? "en" : "id");
