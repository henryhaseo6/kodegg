// Entri yang pernah tercatat sebagai kode padahal bukan kode game itu (18 Des 2026). Dibuang dari
// daftar aktif & arsip, bukan diarsip: kode itu tak pernah ada. Hanya yang sudah dicek manusia.
const SALAH_CATAT = {
  // "Launch", "Open", "Type", "Enjoy" = kata pertama langkah redeem di halaman editorial.
  // CourageAndFriendship & HALLOWEEN2026 = kode AFK Journey (hadiahnya Diamonds, Gold, Origami
  // Hamsters), dicatat redeem-code-tracker juga di game ini. Arsip AFK Journey tetap memuatnya.
  tlon: ["Launch", "Open", "Type", "Enjoy", "CourageAndFriendship", "HALLOWEEN2026"],
  // Salah ketik di #cd-keys resminya; yang benar COUNTERS2027GIFT (rangkuman resmi 27 Des 2026).
  gov: ["COUNTER2027GIFT"],
  // Hadiahnya ikut terketik di kolom kode RoCodes; kini dipisah saat dibaca (sources/rocodes.mjs).
  "slayers-2": ["WINTERCUSTOM -5 Customization Tickets", "WINTERBREATHING -Breathing reset"],
  isekai: ["Open", "Select", "Paste", "Enjoy"],
  // Kode afiliasi di tautan toko resminya (store.centurygames.com/wos?code=…), bukan kode hadiah (25 Des 2026).
  wos: ["636b53121e"],
  // Salinan 504980102FKGOVNS yang angka depannya hilang (hadiahnya sama; kode aslinya habis 13 Mei 2026). Dicatat satu situs.
  nte: ["04980102FKGOVNS"],
  // "Crates" & "REVERT2 achievements" = potongan kalimat; LAYERS100K = salah ketik PLAYERS100K (hadiah dan tanggalnya
  // sama persis). Dicocokkan dengan 190 kode di #announcements resminya, 20 Des 2026.
  "attack-on-titan-revolution": ["Crates", "REVERT2 achievements", "LAYERS100K"],
  // Salah ketik di Roblox Den: resminya SmallDelay (tanpa spasi, habis 24 Des) dan LOVEUGUYS / LOVEYAGUYS. Dicocokkan dengan seluruh
  // #announcements dan #updates resminya, 27 Nov sampai 27 Des 2026.
  "ascendia-online": ["Small Delay", "LOVEYOUGUYS"],
  // Potongan $10 untuk tiket LVL UP Expo di tixr.com, bukan kode di dalam game (pengumuman resmi 25 Des 2026).
  "dandy-s-world": ["DANDY"],
};
// Kode yang diumumkan developer untuk game LAIN, jadi ejaan huruf besar/kecilnya tak penting (19 Des 2026).
// Ultraw Games mengumumkan semua gamenya di satu channel #updates, dan situs lain salah menaruhnya:
//   builder26, BikeRide = Gym Tycoon 2; Bugs2026, christmasmiracle = Restaurant Tycoon 2;
//   daftar di Restaurant Tycoon 2 = kode Restaurant Tycoon 3 (tanggal & kutipannya: riwayat-ultraw.mjs).
const MILIK_GAME_LAIN = {
  // Kode Infinity Nikki (hadiahnya Diamond & Bling), dicatat crimsonwitch juga di Honkai: Star Rail (21 Des 2026).
  hsr: ["TOGETHERUNDERMOON", "MOMOWISHESNIKKILISTENS"],
  // Kode AFK Journey (hadiahnya Hamsters), pernah tercatat juga di Mobile Legends (22 Des 2026).
  mlbb: ["E8BESLBQZLZUD"],
  // Kode Treasure Quest (Luck Potion & Speed Potion), diumumkan 5 Jul 2024 di #codes Nosniy Games yang juga dipakai RIVALS (24 Des 2026).
  rivals: ["SUMMERRR", "WRATH"],
  // Diumumkan developer untuk Jungle Life (https://www.roblox.com/events/7055630523357594197), dicatat Roblox Den di Ocean Life (26 Des 2026).
  // LOOKOUT: diumumkan untuk Savannah Life ("The Meerkat is out now in Savannah Life ... Use code LOOKOUT for free coins!", grup NOYO
  // Productions, 1 Jan 2027 16:01 UTC), developer yang sama; dicatat Roblox Den di Ocean Life (2 Jan 2027).
  "ocean-life": ["KINGLOUIE", "LOOKOUT"],
  "restaurant-tycoon-3": ["builder26", "BikeRide", "Bugs2026", "christmasmiracle"],
  "restaurant-tycoon-2": ["UltrawEats", "grass99", "horse2026", "vip123", "heart5", "gift123", "snowball", "bacon", "thanks5", "outrage", "spotlight", "birthday", "spook1", "10million", "RT3", "EarlyBird"],
};
// Halaman sumber milik game LAIN yang pernah tersambung ke game itu: semua kodenya dibuang, kecuali yang juga dicatat halaman yang
// benar. Huss Valley dibuat 31 Agu 2026 (universe 10764627709); "Escape Huss Valley" (10520859168, mata uang Huss Coins) dan
// halaman Den lama "huss-valley" (Jul 2026) game berbeda, 33 kodenya masuk ke arsip Huss Valley (25 Des 2026).
const HALAMAN_GAME_LAIN = {
  "escape-huss-valley": ["https://rocodes.gg/codes/escape-huss-valley", "https://robloxden.com/game-codes/escape-huss-valley", "https://robloxden.com/game-codes/huss-valley"],
};
const dariGameLain = (c) => {
  const lain = HALAMAN_GAME_LAIN[c.game], url = Object.values(c.sourceUrls ?? {});
  return !!lain && url.length > 0 && url.every((u) => lain.includes(u));
};
// Item milik game lain di teks hadiah: "Miracle Summon Scroll" = tiket summon Mobile Legends: Adventure, tapi PocketGamer &
// Dexerto menuliskannya di lima kode Bang Bang (22 Des 2026). Kodenya belum terbukti salah, jadi cuma hadiahnya yang dikosongkan.
const HADIAH_GAME_LAIN = { mlbb: /\bSummon Scrolls?\b/i };
const KUNCI_LAIN = new Set(Object.entries(MILIK_GAME_LAIN).flatMap(([g, d]) => d.map((k) => `${g}:${k.toLowerCase()}`)));
const KUNCI = new Set(Object.entries(SALAH_CATAT).flatMap(([g, d]) => d.map((k) => `${g}:${k}`)));
// Potongan kalimat yang terbaca sebagai hadiah: "Use code SUNNCARN to celebrate with us".
const BUKAN_HADIAH = /^celebrate\b/i;

// Pengunjung Roblox Den mengirim kode hasil salin-tempel bersama tulisan tombolnya: "PROUDFROG" + "Copy"
// (20 Des 2026: 60 dari 49.709 entri, semuanya salah). Yang aslinya sudah dikenal dibuang, sisanya dirapikan.
const TOMBOL = /^(.*[^\s])Copy$/;
// Label "NEW" ikut tersimpan di kodenya: "CHRONOREX NEW" dan "2MIL NEW" di Drag An Egg (2 Jan 2027, satu-satunya dua di semua data dan
// arsip). Hanya yang dipisah spasi dan cuma dicatat Den: COSMETICSNEW dan FLOOR3NEW memang ejaan aslinya.
const LABEL_BARU = /^(.*\S)\s+NEW$/;
const cumaDen = (c) => (c.sources ?? [c.source]).every((s) => s === "Roblox Den");
const kodeBersih = (c) => TOMBOL.exec(c.code)?.[1] ?? (cumaDen(c) ? LABEL_BARU.exec(c.code)?.[1] : undefined);
const kunci = (c) => `${c.game}:${String(c.code).toLowerCase()}`;
function tanpaTombol(daftar, dikenal) {
  if (!daftar.some(kodeBersih)) return daftar;
  const ada = new Set([...daftar, ...dikenal].map(kunci));
  return daftar.flatMap((c) => {
    const code = kodeBersih(c);
    if (!code) return [c];
    const k = kunci({ game: c.game, code });
    if (ada.has(k)) return [];
    ada.add(k);
    return [{ ...c, code }];
  });
}

/** Murni: daftar tanpa entri salah catat; hadiah yang bukan hadiah dikosongkan. `dikenal` = entri lain (mis. arsip) pembanding "…Copy" dan "… NEW". */
export const buangSalahCatat = (daftar, dikenal = []) =>
  tanpaTombol(daftar ?? [], dikenal ?? [])
    .filter((c) => !dariGameLain(c) && !KUNCI.has(`${c.game}:${c.code}`) && !KUNCI_LAIN.has(`${c.game}:${String(c.code).toLowerCase()}`))
    .map((c) => (BUKAN_HADIAH.test(c.reward ?? "") || HADIAH_GAME_LAIN[c.game]?.test(c.reward ?? "") ? { ...c, reward: null } : c));
