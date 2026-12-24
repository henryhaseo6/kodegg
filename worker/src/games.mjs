// Registry game ONLINE / live-service — SATU-SATUNYA sumber kebenaran.
// Dipakai worker DAN situs (site/ mengimpor file ini), jadi menambah game cukup
// di satu tempat.
//
// Aturan CLAUDE.md: hanya game online/live-service. Game offline/single-player di-skip.
//
// Field yang tak boleh hilang saat menambah game:
//   isHoyo     true = punya kode HoYoverse (ditarik lewat rantai sumber kode).
//              Kunci per-sumber (seria/ennead) ada di masing-masing adapter,
//              bukan di sini — registry cukup tahu "ini game HoYo".
//   appleId    bundleId App Store  → sumber icon #1 (iTunes Lookup API).
//   androidId  package Play Store  → sumber icon #2 (fallback bila App Store gagal).
//   iconFile   nama berkas hasil fetch di site/public/assets/games/.
//
// Field OPSIONAL:
//   pensiun    { sejak, alasan } — game yang SUMBER KODENYA SUDAH TIDAK ADA.
//              Bukan penghapusan: halaman & arsipnya tetap hidup (URL yang
//              sudah terindeks jangan jadi 404, dan arsip kode = database).
//              Yang berhenti hanyalah klaim "ini aktif": kode aktif yang
//              tersisa diarsipkan (expiredBy "pensiun") karena tak ada lagi
//              sumber yang bisa memverifikasinya, dan halaman game memasang
//              pemberitahuan. Alarm "MOBILE beku" ikut padam dengan sendirinya
//              — ia dihitung dari kode aktif, dan game pensiun tak punya lagi.
//              Mencabutnya kembali = hapus field ini setelah sumbernya pulih.
//
// Icon & kode sama-sama pakai RANTAI banyak sumber (lihat src/chain.mjs) supaya
// tidak bergantung pada satu penyedia.

export const GAMES = {
  gi: {
    name: "Genshin Impact",
    isHoyo: true,
    redeemUrl: "https://genshin.hoyoverse.com/en/gift",
    genres: ["rpg", "action", "gacha"],
    appleId: "com.miHoYo.GenshinImpact",
    androidId: "com.miHoYo.GenshinImpact",
    iconFile: "gi.png",
  },
  hsr: {
    name: "Honkai: Star Rail",
    isHoyo: true,
    redeemUrl: "https://hsr.hoyoverse.com/gift",
    genres: ["rpg", "gacha"],
    appleId: "com.HoYoverse.hkrpgoversea",
    androidId: "com.HoYoverse.hkrpgoversea",
    iconFile: "hsr.png",
  },
  zzz: {
    name: "Zenless Zone Zero",
    isHoyo: true,
    redeemUrl: "https://zenless.hoyoverse.com/redemption",
    genres: ["action", "rpg", "gacha"],
    appleId: "com.HoYoverse.Nap",
    androidId: "com.HoYoverse.Nap",
    iconFile: "zzz.png",
  },
  hi3: {
    name: "Honkai Impact 3rd",
    isHoyo: true,
    redeemUrl: null,
    genres: ["action", "rpg", "gacha"],
    appleId: "com.miHoYo.bh3global",
    androidId: "com.miHoYo.bh3global",
    iconFile: "hi3.png",
  },
  tot: {
    name: "Tears of Themis",
    isHoyo: true, // seria mendukung key "tot"
    redeemUrl: "https://tot.hoyoverse.com/gift/",
    genres: ["otome", "gacha"],
    appleId: "com.miHoYo.tot.glb",
    androidId: "com.miHoYo.tot.glb",
    iconFile: "tot.png",
  },
  // --- Game via wiki (tanpa API resmi; lihat sources/wiki.mjs) ---
  wuwa: {
    name: "Wuthering Waves",
    codeSource: "wiki",
    redeemUrl: null,
    genres: ["rpg", "action", "gacha"],
    appleId: "com.kurogame.wutheringwaves.global",
    androidId: "com.kurogame.wutheringwaves.global",
    iconFile: "wuwa.png",
  },
  r1999: {
    name: "Reverse: 1999",
    codeSource: "wiki",
    redeemUrl: null, // redeem HANYA in-game (Settings → Exchange Code); tak ada halaman web
    genres: ["rpg", "gacha", "strategy"],
    appleId: "com.bluepoch.m.en.reverse1999.ios",
    androidId: "com.bluepoch.reverse1999",
    iconFile: "r1999.png",
  },
  afkj: {
    name: "AFK Journey",
    codeSource: "wiki",
    redeemUrl: null,
    genres: ["idle", "rpg"],
    appleId: "com.farlightgames.igame.ios",
    androidId: "com.farlightgames.igame.gp",
    iconFile: "afkj.png",
  },
  // Infinity Nikki (Infold/Papergames) — via Fandom wiki + crimsonwitch.
  // Redeem HANYA in-game (Settings → Redeem Code); tak ada halaman web resmi.
  nikki: {
    name: "Infinity Nikki",
    codeSource: "wiki",
    redeemUrl: "https://infinitynikki.infoldgames.com/proj/redeem_code.html",
    genres: ["adventure", "gacha"],
    appleId: "com.infoldgames.infinitynikkien",
    androidId: "com.infoldgames.infinitynikki",
    iconFile: "nikki.png",
  },
  // --- Game via redeem-code-tracker (sources/redeemtracker.mjs) ---
  e7: {
    name: "Epic Seven",
    codeSource: "redeemtracker",
    redeemUrl: "https://epic7.onstove.com/en/coupon",
    genres: ["rpg", "gacha"],
    appleId: "com.stove.epic7.ios",
    androidId: "com.stove.epic7.google",
    iconFile: "e7.png",
  },
  endfield: {
    name: "Arknights: Endfield",
    codeSource: "redeemtracker",
    redeemUrl: null,
    genres: ["rpg", "strategy", "gacha"],
    appleId: "com.gryphline.endfield.ios",
    androidId: "com.gryphline.endfield.global",
    iconFile: "endfield.png",
  },
  nte: {
    name: "Neverness to Everness",
    codeSource: "redeemtracker",
    redeemUrl: null,
    genres: ["action", "rpg", "gacha"],
    appleId: "com.hottagames.nte",
    androidId: "com.hottagames.nte",
    iconFile: "nte.png",
  },
  diablo: {
    name: "Diablo Immortal",
    // PENSIUN 29 Agu 2026. redeem-code-tracker tidak menghapus gamenya, tapi
    // MENUTUPNYA di balik login: /games/diablo-immortal membalas 307 ke
    // /login?callbackUrl=... untuk siapa pun tanpa sesi. Diverifikasi dari luar
    // CI (bukan sekadar IP Actions yang diblokir): dari IP rumahan pun halaman
    // ini mendarat di /login sementara /games/genshin-impact tetap 200.
    // Tarikan terakhir yang berhasil 26 Agu 12:00 UTC; gagal beruntun sejak
    // 13:00 UTC hari yang sama — 61 jam saat diputuskan.
    // Bedanya dengan gtales: yang itu 404 (game dicabut), yang ini masih ada
    // tapi berbayar-akses. Sama-sama tak bisa diverifikasi, jadi 2 kode aktif
    // yang tersisa (tanggal terakhir 18 Agu) diarsipkan alih-alih terus
    // dipajang sebagai "aktif" tanpa ada yang bisa mengeceknya.
    // Mencabut pensiun: hapus field ini + pasang balik slug di redeemtracker.mjs.
    pensiun: { sejak: "2026-08-26", alasan: "ditutup di balik login redeem-code-tracker" },
    codeSource: "redeemtracker",
    redeemUrl: "https://diabloimmortalredeem.com/",
    genres: ["action", "rpg", "mmorpg"],
    appleId: "com.blizzard.diablo.immortal",
    androidId: "com.blizzard.diablo.immortal",
    iconFile: "diablo.png",
  },
  afka: {
    name: "AFK Arena",
    codeSource: "redeemtracker",
    redeemUrl: "https://cdkey.lilith.com/afk-global",
    genres: ["idle", "rpg"],
    appleId: "com.lilithgame.hgames.ios",
    androidId: "com.lilithgame.hgame.gp",
    iconFile: "afka.png",
  },
  gtales: {
    name: "Guardian Tales",
    // PENSIUN 27 Agu 2026. redeem-code-tracker menghapus gamenya (slug
    // dicabut 21 Jul 2026, /games/guardian-tales masih 404 saat dicek
    // ulang 27 Agu) dan tak ada sumber pengganti. Sejak itu satu-satunya
    // kode aktifnya ("nemesis", tertarik terakhir 18 Jul) hanya menetap
    // sbg `stale` — dipajang 39 hari tanpa ada yang bisa memverifikasinya.
    // codeSource dibiarkan tertulis: kalau trackernya memuat game ini lagi,
    // cukup pasang balik slug-nya di redeemtracker.mjs.
    //
    // AKTIF LAGI 17 Des 2026: channel #news server Discord resminya di-Follow
    // ke feed KodeGG (src/sources/discord-resmi.mjs) — pengumuman kuponnya
    // menyebut kode + "expires on <t:…>" sendiri, jadi ada sumber yang jujur lagi.
    codeSource: "redeemtracker",
    redeemUrl: null, // halaman kupon lama milik Kakao Games; Kong Studios (penerbit sejak 27 Okt 2026) belum mengumumkan yang baru
    genres: ["action", "adventure", "rpg"],
    appleId: "com.kakaogames.gdts",
    androidId: "com.kakaogames.gdts",
    iconFile: "gtales.png",
  },
  mongil: {
    name: "Mongil: Star Dive",
    codeSource: "redeemtracker",
    redeemUrl: "https://coupon.netmarble.com/monster2",
    genres: ["rpg", "gacha"],
    appleId: "com.netmarble.monster2",
    androidId: "com.netmarble.monster2",
    iconFile: "mongil.png",
  },
  dtrav: {
    name: "Dragon Traveler",
    codeSource: "redeemtracker",
    redeemUrl: null, // redeem in-game (Gift Code)
    genres: ["rpg", "idle", "gacha"],
    appleId: "com.gametree.lhlr.ios",
    androidId: "com.gametree.lhlr.gp",
    iconFile: "dtrav.png",
  },
  sxs: {
    name: "Sword x Staff",
    codeSource: "redeemtracker",
    redeemUrl: "https://webcp01.boltray.com/zjcs/act/202607/exch/?lang=en",
    genres: ["rpg", "idle", "strategy"],
    appleId: "com.zjcs.ios.us",
    androidId: "com.zjcs.android.us",
    iconFile: "sxs.png",
  },
  evernight: {
    name: "Ever Night: Reawakening",
    codeSource: "redeemtracker",
    redeemUrl: null,
    genres: ["rpg", "idle", "gacha"],
    appleId: "com.yongyesea.ios",
    androidId: "com.yongyesea.az",
    iconFile: "evernight.png",
  },
  // --- Ditemukan bot pemantau sumber (discover-sources.mjs) 21 Jul 2026 ---
  drr: {
    name: "Dragon Raja: ReRise",
    codeSource: "redeemtracker", // + cross-check editorial (lihat editorial.mjs)
    redeemUrl: null,
    genres: ["mmorpg", "rpg", "action"],
    appleId: "com.fh.eu.drc.ios",
    androidId: "com.fh.sea.drc.gp",
    iconFile: "drr.png",
  },
  icre: {
    name: "Illusion Connect: Re",
    codeSource: "redeemtracker",
    redeemUrl: null,
    genres: ["rpg", "gacha", "strategy"],
    appleId: "com.sugargame.mjlj",
    androidId: "com.sugargame.mjlj.gp",
    iconFile: "icre.png",
  },
  tlon: {
    name: "The Legend of Neverland",
    // Sejak 18 Des 2026 SATU-SATUNYA sumber kodenya: Discord resmi (The Legend of
    // Neverland Global, discord-sumber.mjs) — redeem-code-tracker berhenti update
    // 19 Nov 2026 dan dicabut. Feed Discord meng-cover game ini (discord-resmi.mjs),
    // jadi kode yang tak diumumkan di sana masuk arsip.
    codeSource: "discord",
    redeemUrl: null,
    genres: ["mmorpg", "rpg", "adventure"],
    appleId: "com.arkgames.tlonglobal",
    androidId: "com.gameark.ggplay.lonsea",
    iconFile: "tlon.png",
  },
  afkac: {
    // Mode "Companions" dilacak terpisah oleh redeem-code-tracker (kodenya beda
    // dari AFK Arena Classic) — aplikasinya sama, jadi id store & ikonnya ikut.
    name: "AFK Arena: Companions",
    // Sejak redeem-code-tracker dicabut (17 Des 2026) kodenya hanya dari Discord
    // resmi AFK Arena (label COMPANIONS) dan dari halaman editorial AFK Arena yang
    // menandai kodenya "(Companions)" — lihat petaPindahLabel (discord-resmi.mjs).
    codeSource: "discord",
    redeemUrl: "https://cdkey.lilith.com/afk-global",
    genres: ["idle", "rpg", "gacha"],
    appleId: "com.lilithgame.hgames.ios",
    androidId: "com.lilithgame.hgame.gp",
    iconFile: "afkac.png",
  },
  // Valorant DI-HOLD: ada di redeem-code-tracker, tapi tak punya listing App
  // Store/Play Store global (Valorant Mobile belum rilis luas) → pipeline ikon
  // tak punya sumber. Tambahkan bila versi mobile-nya sudah tersedia resmi.
  isekai: {
    name: "Isekai: Slow Life",
    codeSource: "redeemtracker",
    redeemUrl: null, // redeem in-game (Settings → Gift Code)
    genres: ["idle", "strategy", "rpg"],
    appleId: "com.iskslow.mislen.ios",
    androidId: "com.iskslowtest.mislen",
    iconFile: "isekai.png",
  },
  loe: {
    name: "Legend of Elements",
    codeSource: "redeemtracker",
    redeemUrl: null, // redeem in-game (Settings → Gift Code)
    genres: ["mmorpg", "rpg", "idle"],
    appleId: "com.us.zzsj.ios",
    androidId: "com.zzsjus.google",
    iconFile: "loe.png",
  },
  starsail: {
    name: "Star Sailors",
    codeSource: "redeemtracker",
    redeemUrl: "https://coupon.withhive.com/3167",
    genres: ["rpg", "gacha", "strategy"],
    appleId: "com.com2usholdings.starsailors.ios.apple.global.normal",
    androidId: "com.com2usholdings.starsailors.android.google.global.normal",
    iconFile: "starsail.png",
  },
  // --- Game via cross-check editorial ≥2 sumber (sources/editorial.mjs) ---
  // Tak ada tracker cepat → NIKKE dilacak situs guide; akurasi dijaga dengan
  // hanya menampilkan kode yang ≥2 sumber sepakat aktif.
  gov: {
    name: "Goddess of Victory: NIKKE",
    codeSource: "editorial",
    redeemUrl: "https://www.blablalink.com/cdk",
    genres: ["rpg", "action", "gacha"],
    appleId: "com.proximabeta.nikke",
    androidId: "com.proximabeta.nikke",
    iconFile: "gov.png",
  },
  mlbb: {
    name: "Mobile Legends: Bang Bang",
    codeSource: "editorial",
    redeemUrl: "https://www.mobilelegends.com/redeem",
    genres: ["moba"],
    appleId: "com.mobile.legends",
    androidId: "com.mobile.legends",
    iconFile: "mlbb.png",
  },
  sdsgc: {
    name: "The Seven Deadly Sins: Grand Cross",
    codeSource: "editorial",
    redeemUrl: "https://coupon.netmarble.com/nanagb", // portal coupon resmi Netmarble
    genres: ["rpg", "gacha"],
    appleId: "com.netmarble.nanagb",
    androidId: "com.netmarble.nanagb",
    iconFile: "sdsgc.png",
  },
  // --- Ditambah Des 2026: game.guide + pocketgamer (editorial cross-check) ---
  // Versi game dicocokkan dengan VERSI KODENYA. Beberapa game punya rilis
  // regional terpisah dengan kode sendiri (dicek 13 Des 2026 di App Store ID/SG
  // & Play Store gl=ID) — catatan versinya ada di site/src/lib/redeem.mjs.
  lom: {
    // Versi GLOBAL (Joy Nice Games) — versi yang daftar kodenya dipakai sumber.
    // App Store ID/SG hanya memuat "Legend of Mushroom: Rush - SEA" (SPARKGAME,
    // com.mxdzz.ios.sea), rilis terpisah; Play Store gl=ID memuat versi global.
    name: "Legend of Mushroom",
    codeSource: "editorial",
    redeemUrl: null, // redeem in-game (profil → Redeem Code)
    genres: ["idle", "rpg"],
    appleId: "com.us.mxdzz.ios",
    androidId: "com.mxdzzus.google",
    iconFile: "lom.png",
  },
  ba: {
    // Blue Archive GLOBAL (NEXON). Dulu di-hold: sumber lama melacak region
    // berbeda (Global vs JP) → irisan 0. game.guide & pocketgamer sama-sama Global.
    name: "Blue Archive",
    codeSource: "editorial",
    redeemUrl: "https://mcoupon.nexon.com/bluearchive",
    genres: ["rpg", "gacha"],
    appleId: "com.nexon.bluearchive",
    androidId: "com.nexon.bluearchive",
    iconFile: "ba.png",
  },
  bsr: {
    // Versi NUVERSE (Asia Tenggara) — satu-satunya versi di App Store ID/SG, dan
    // versi yang ditaut sumber (ada kode "BSRSEAKOL"). Rilis global Crunchyroll
    // (com.crunchyroll.bleachsoulres) adalah aplikasi terpisah.
    name: "BLEACH: Soul Resonance",
    codeSource: "editorial",
    redeemUrl: null, // redeem in-game (Event → Treasure Redeem)
    genres: ["action", "rpg", "gacha"],
    appleId: "com.bladetw.bd",
    androidId: "com.bladetw.bd",
    iconFile: "bsr.png",
  },
  crk: {
    name: "CookieRun: Kingdom",
    // Slug dari ejaan yang DIKETIK orang ("cookie run kingdom"), bukan dari nama
    // resmi "CookieRun" yang menghasilkan "cookierun-kingdom".
    slug: "cookie-run-kingdom",
    codeSource: "editorial",
    redeemUrl: "https://coupon.devplay.com/coupon/ck/en", // halaman kupon resmi DevPlay
    genres: ["rpg", "gacha"],
    appleId: "com.devsisters.ck",
    androidId: "com.devsisters.ck",
    iconFile: "crk.png",
  },
  // --- Whiteout Survival (dulu via whiteoutsurvival-community; kini memuplay, beebom, whiteoutredeem) ---
  wos: {
    name: "Whiteout Survival",
    // Sejak 13 Des 2026 lewat editorial: memuplay, SATU sumber (GAMES_CFG.wos di
    // sources/editorial.mjs). whiteoutsurvival-community dilepas (403 dari bot).
    codeSource: "editorial",
    redeemUrl: "https://wos-giftcode.centurygame.com/",
    genres: ["strategy", "survival"],
    appleId: "com.gof.global",
    androidId: "com.gof.global",
    iconFile: "wos.png",
  },
  // --- Kingshot (Century Games, 23 Des 2026: Kingshot Redeem + beebom) ---
  kingshot: {
    name: "Kingshot",
    codeSource: "editorial",
    redeemUrl: "https://ks-giftcode.centurygame.com/", // Gift Code Center resmi (Player ID + Kingdom)
    genres: ["strategy", "survival"],
    appleId: "com.run.tower.defense",
    androidId: "com.run.tower.defense",
    iconFile: "kingshot.png",
  },
};

/** Jalur publik icon sebuah game (dipakai situs). */
export const ICON_DIR = "/assets/games";
export const iconUrl = (id) => (GAMES[id]?.iconFile ? `${ICON_DIR}/${GAMES[id].iconFile}` : null);

// Slug URL keyword dari NAMA game (mis. "Genshin Impact" → "genshin-impact"),
// dipakai di URL /game/<slug> untuk SEO. `id` internal (gi, mlbb) tetap kunci
// data (codes.json, events, icon). Slug diturunkan dari nama → stabil selama
// nama tak berubah. Semua slug terbukti unik (dicek saat migrasi).
const slugify = (s) => (s ?? "").toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
// `slug` di registry (opsional) mengalahkan slug dari nama — dipakai bila ejaan
// resmi beda dari yang diketik orang (CookieRun → cookie-run-kingdom).
export const GAME_SLUG = Object.fromEntries(Object.keys(GAMES).map((id) => [id, GAMES[id].slug ?? slugify(GAMES[id].name)]));
export const gameSlug = (id) => GAME_SLUG[id] ?? id;
export const gameIdFromSlug = (slug) => Object.keys(GAME_SLUG).find((id) => GAME_SLUG[id] === slug) ?? null;

/**
 * Id game PENSIUN — sumber kodenya sudah tidak ada, jadi tak ada lagi yang bisa
 * memverifikasi status kodenya. Dipakai arsip (kode aktif sisa → diarsipkan,
 * bukan ditahan sbg `stale` selamanya) dan situs (pemberitahuan di halaman game).
 */
export const PENSIUN_IDS = new Set(Object.entries(GAMES).filter(([, m]) => m.pensiun).map(([id]) => id));
/** Id internal semua game HoYoverse (punya rantai sumber kode). */
export const HOYO_IDS = Object.entries(GAMES)
  .filter(([, meta]) => meta.isHoyo)
  .map(([id]) => id);

/**
 * Judul giveaway yang JELAS game offline/single-player → skip (aturan CLAUDE.md).
 * GamerPower type=loot mayoritas live-service, tapi sesekali menyelipkan DLC
 * game offline. Cocokkan sebagai substring, case-insensitive.
 */
export const OFFLINE_DENYLIST = [
  "minecraft", // DLC dunia/skin, bukan live-service
];

export function isOfflineTitle(title = "") {
  const t = title.toLowerCase();
  return OFFLINE_DENYLIST.some((bad) => t.includes(bad));
}
