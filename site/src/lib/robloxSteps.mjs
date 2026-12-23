// Langkah redeem Roblox — DITULIS SENDIRI, memakai fakta dari sumber.
//
// Kenapa tidak menyalin langkah sumber apa adanya: 443 dari 473 halaman game
// dulu menampilkan kalimat Roblox Den/RoCodes utuh, tanpa atribusi, dan sama
// persis di versi ID maupun EN. Kode redeem sendiri adalah FAKTA dan bebas
// dipakai siapa pun — tapi kalimat yang mereka karang adalah ekspresi, dan itu
// satu-satunya bagian dari situs ini yang benar-benar bisa diklaim orang lain.
// Menyalinnya juga membuat pembaca Indonesia disuguhi instruksi berbahasa
// Inggris, jadi memperbaikinya menutup dua masalah sekaligus.
//
// Yang diambil dari sumber hanya SASARAN aksinya — nama tombol/menu seperti
// "Settings", "Codes", "Enter code..." — dan itu fakta antarmuka game, bukan
// karangan siapa pun. Kalimatnya kita rangkai sendiri, dalam dua bahasa.
//
// Kalau ekstraksi gagal (2 dari 443 saat diukur), jatuh ke langkah standar yang
// memang sudah kita tulis sendiri sejak awal — jadi tak pernah ada halaman yang
// kehilangan panduan.

/** Nama tombol/menu yang disebut sumber, urut kemunculan, tanpa duplikat. */
export function sasaranUI(howTo = [], nama = "") {
  const out = [];
  for (const langkah of howTo) {
    // "Tap the Settings button (gear icon) on the left" — keterangan dalam kurung memutus nama tombolnya.
    const s = String(langkah ?? "").replace(/\s*\([^()]*\)/g, "");
    // "Open A Dusty Trip on Roblox." = menjalankan gamenya, bukan menu. Langkah itu sudah kita tulis sendiri.
    if (/^\s*(?:first,?\s+)?(?:open|launch|start|join|run|load|boot up|play)\b[^"“]*\b(?:on|in|through|via)\s+(?:the\s+)?roblox\b/i.test(s)) continue;
    // Teks dalam kutip hampir selalu label tombol persis ("Enter Code...").
    const kutip = [...s.matchAll(/["“']([^"”']{2,28})["”']/g)].map((m) => m[1].trim());
    if (kutip.length) { out.push(...kutip); continue; }
    // Tombol keyboard: "Press M to open the in-game Menu."
    const tuts = s.match(/\b(?:press|hit|tap)\s+(?:the\s+)?["“']?([A-Z])["”']?(?:\s+key)?\s+to\s+open\b/i);
    if (tuts && tuts[1] === tuts[1].toUpperCase()) { out.push(`[${tuts[1]}]`); continue; }
    // Tombol keyboard untuk hal lain ("Press V to activate your cursor", "Press E to talk to him"): bukan menu.
    if (/\b(?:[Pp]ress|[Hh]it|[Tt]ap)\s+(?:the\s+)?["“']?[A-Z]["”']?(?:\s+key)?\s+to\s/.test(s)) continue;
    // Kalau tak ada kutip, ambil frasa setelah verba aksi.
    const m = s.match(/\b(?:click|press|tap|open|select|hit)\s+(?:on\s+)?(?:the\s+)?([A-Za-z0-9 '/-]{2,34}?)(?:\s+(?:button|icon|tab|menu|box))?(?:\s+(?:at|on|in|inside|within|from|located|to\s+(?:claim|collect|receive|get|redeem|open|obtain|unlock))\b|[,.]|$)/i);
    if (m) out.push(m[1].trim());
  }
  // Bersihkan sisa kalimat yang ikut terbawa. Ekstraksi mentah menghasilkan
  // "Claim to claim it" (anak kalimat ikut) dan "settings or gear" (huruf kecil
  // di tengah kalimat) — keduanya terbaca seperti salah tempel kalau dibiarkan.
  const bersih = out
    .map((x) => String(x).replace(/\s+/g, " ").trim())
    // buang anak kalimat "to redeem/claim/get ..." yang menempel di belakang
    .map((x) => x.replace(/\s+to\s+(redeem|claim|get|use|open|enter).*$/i, "").trim())
    // "Settings or gear", "P key or click the gear" — sumber menyebut dua cara.
    // Diambil yang PERTAMA saja: kalimat kita jadi instruksi, bukan daftar pilihan.
    .map((x) => x.replace(/\s+or\s+.*$/i, "").trim())
    // buang kata benda generik di ekor ("... button", "... icon")
    .map((x) => x.replace(/\s+(button|icon|tab|menu|box|option)$/i, "").trim())
    // label UI ditulis kapital di gamenya; huruf kecil datang dari tengah kalimat
    .map((x) => (x === x.toLowerCase() ? x.charAt(0).toUpperCase() + x.slice(1) : x))
    // "Codes" SENGAJA tidak dibuang: itu justru nama tombol paling umum di game
    // Roblox — 161 game menyebutnya. Sebelumnya ikut daftar buangan bersama kata
    // sambung, sehingga langkah terpentingnya hilang tanpa jejak.
    .filter((x) => x.length >= 2 && x.length <= 30 && !/^(it|the|then|and|your|here|this|that)$/i.test(x));
  // Nama gamenya sendiri bukan menu ("Open Roblox Fisch.").
  const polos = (x) => x.toLowerCase().replace(/^roblox\s+/, "").trim();
  return [...new Set(bersih)].filter((x) => !nama || polos(x) !== polos(nama));
}

// Kode yang ditukar di sebuah TEMPAT di dalam map, bukan lewat menu: ATM (Jailbreak), telepon CODES (The Phone).
const TEMPAT = /\b(?:head|go|walk)\s+(?:over\s+)?to\s+(?:one\s+of\s+)?the\s+([A-Za-z0-9 '/-]{2,32}?)(?:\s+(?:which|that|in|at|on|near|next|located|found|inside|and|then)\b|[,.]|$)|\bapproach\s+the\s+([A-Za-z0-9 '/-]{2,32}?)(?:\s+(?:in|at|on|near|and)\b|[,.]|$)/gi;
export function tempatTukar(howTo = []) {
  for (const l of howTo) {
    // "main spawn area" & "lobby" terlalu umum: tunggu tempat yang lebih jelas di kalimat berikutnya.
    for (const m of String(l ?? "").replace(/\s*\([^()]*\)/g, "").matchAll(TEMPAT)) {
      const x = (m[1] ?? m[2] ?? "").trim();
      if (/\b(?:atms?|codes?|promocodes?|rewards?|gift|npc|chest|phone|machine|board|shop|stand|computer)\b/i.test(x)) return x.replace(/^ATMs$/, "ATM");
    }
  }
  return null;
}

// Tombol yang menutup proses penukaran, bukan menu yang dibuka lebih dulu.
const TOMBOL_AKHIR = /^(?:redeem(?:\s+code)?|submit|ok|confirm|enter|claim(?:\s+rewards?)?|verify)$/i;

/**
 * Susun langkah redeem versi kita sendiri.
 * @param {string} nama   nama game
 * @param {string[]} howTo langkah mentah dari sumber (hanya dipakai sbg fakta)
 * @param {{id:string[],en:string[]}} standar langkah cadangan milik kita
 */
/**
 * LANGKAH YANG DIVERIFIKASI SENDIRI DI DALAM GAME — mengalahkan turunan sumber.
 *
 * Ekstraksi dari howTo sumber bekerja untuk mayoritas game, tapi ia cuma bisa
 * sebaik sumbernya. Saat sumber menyebut sasaran yang KELIRU, hasil turunannya
 * ikut keliru dan tak ada cara mendeteksinya dari teks saja — perlu orang yang
 * benar-benar membuka gamenya.
 *
 * Drag Drive Simulator (diperiksa user 9 Agu 2026, dengan tangkapan layar):
 * kedua sumber menulis "Tap the Shop button" lalu "Press the Redeem button to
 * navigate to the codes page". Kenyataannya tombolnya ikon KERANJANG di sudut
 * kiri bawah — panelnya bernama Store, bukan Shop — dan REDEEM itu TAB di dalam
 * panel tersebut, berjajar dengan GAMEPASS/CASH/GIFT/MEMBERSHIP, bukan tombol
 * yang memindahkan halaman. Pembaca yang mencari tombol "Shop" tak akan
 * menemukannya.
 *
 * Isi entri = { id: [...], en: [...] }, ditulis sendiri dalam dua bahasa.
 * Tambahkan game lain HANYA setelah benar-benar dibuka dan dilihat alurnya;
 * menebak di sini lebih buruk daripada membiarkan turunan sumber, karena entri
 * manual tak pernah dikoreksi otomatis saat sumber memperbaiki diri.
 */
/** Langkah baku Roblox — dipakai saat sumber tak memberi langkah spesifik.
 *  DIEKSPOR supaya halaman game DAN video memakai kalimat yang sama persis;
 *  sebelumnya teks ini hidup inline di [game].astro, dan video yang menyalinnya
 *  akan diam-diam menyimpang begitu salah satunya diperbaiki. */
export const LANGKAH_STANDAR = {
  id: [
    "Buka game-nya di Roblox",
    "Cari tombol Codes — biasanya di layar utama, atau lewat ikon Twitter/burung atau menu Settings",
    "Tempel kode dari daftar di atas (case-sensitive — salin persis)",
    "Tekan Redeem — hadiah langsung masuk",
  ],
  en: [
    "Open the game in Roblox",
    "Find the Codes button — usually on the main screen, or via a Twitter/bird icon or the Settings menu",
    "Paste a code from the list above (case-sensitive — copy exactly)",
    "Press Redeem — the reward is granted instantly",
  ],
};

export const LANGKAH_MANUAL = {
  // Dari FAQ resmi developernya (biggames.io/faq/pet-simulator-99, 23 Des 2026), bukan dari membuka gamenya.
  petsim99: {
    id: [
      "Jalankan Pet Simulator 99 di Roblox dan main minimal 5 menit",
      "Buka Exclusive Shop",
      "Pilih Official Merch, lalu tekan Redeem",
      "Ketik kodenya persis seperti tertulis. Merch code hanya bisa ditukar di komputer, tidak di HP atau tablet",
    ],
    en: [
      "Launch Pet Simulator 99 on Roblox and play for at least 5 minutes",
      "Open the Exclusive Shop",
      "Go to Official Merch, then press Redeem",
      "Type the code exactly as written. Merch codes only work on a computer, not on a phone or tablet",
    ],
  },
  "drag-drive-simulator": {
    id: [
      "Jalankan Drag Drive Simulator di Roblox dan tunggu sampai masuk sepenuhnya",
      "Ketuk ikon keranjang belanja di sudut kiri bawah untuk membuka panel Store",
      "Di dalam panel Store, pilih tab REDEEM",
      "Ketuk kolom \"Enter Code Here\", lalu tempel kodenya",
      "Tekan tombol REDEEM — hadiahnya langsung masuk",
    ],
    en: [
      "Launch Drag Drive Simulator on Roblox and wait until you are fully in-game",
      "Tap the shopping cart icon in the bottom-left corner to open the Store panel",
      "Inside the Store panel, switch to the REDEEM tab",
      "Tap the \"Enter Code Here\" field, then paste your code",
      "Press the REDEEM button — the reward is granted instantly",
    ],
  },
};

export function langkahRedeem(nama, howTo, standar, gameId = null) {
  // Langkah manual menang atas apa pun: ia lahir dari melihat gamenya langsung,
  // sedangkan sisanya menebak dari kalimat sumber.
  const manual = gameId && LANGKAH_MANUAL[gameId];
  if (manual) return { ...manual, sendiri: true, manual: true };
  const t = sasaranUI(howTo, nama).filter((x, i) => i === 0 || !/^\[[A-Z]\]$/.test(x));
  if (!t.length) return { ...standar, sendiri: false };

  // Sumber cuma menyebut tombol akhirnya ("Press Submit"): cara membuka kolom kodenya memakai langkah baku.
  const tanpaMenu = t.length === 1 && TOMBOL_AKHIR.test(t[0]);
  const buka = t[0];
  // "Codes" di urutan terakhir = tab yang dibuka, bukan tombol penutup: sumbernya menulis tombol Redeem di kalimat yang sama (Mechanic Legends).
  const tabKode = !tanpaMenu && t.length > 1 && /^codes?$/i.test(t[t.length - 1]);
  const akhir = !tabKode && (tanpaMenu || t.length > 1) ? t[t.length - 1] : null;
  const tengah = t.slice(1, tabKode ? undefined : -1);

  const id = [`Jalankan ${nama} di Roblox dan tunggu sampai masuk sepenuhnya`];
  const en = [`Launch ${nama} on Roblox and wait until you are fully in-game`];

  const tempat = tanpaMenu ? tempatTukar(howTo) : null, tuts = buka.match(/^\[([A-Z])\]$/)?.[1];
  id.push(tempat ? `Pergi ke ${tempat} di dalam game` : tanpaMenu ? LANGKAH_STANDAR.id[1] : tuts ? `Tekan ${tuts} untuk membuka menu` : `Buka menu lewat ${buka}`);
  en.push(tempat ? `Go to the ${tempat} in the game` : tanpaMenu ? LANGKAH_STANDAR.en[1] : tuts ? `Press ${tuts} to open the menu` : `Open the menu via ${buka}`);
  for (const m of tengah) {
    id.push(`Pilih ${m}`);
    en.push(`Select ${m}`);
  }
  if (akhir) {
    id.push(`Tempel kodenya, lalu tekan ${akhir}`);
    en.push(`Paste the code, then press ${akhir}`);
  } else {
    id.push("Tempel kodenya di kolom kode, lalu konfirmasi");
    en.push("Paste the code into the code box, then confirm");
  }
  // Peringatan yang selalu relevan dan memang temuan kita sendiri: kode Roblox
  // peka huruf besar/kecil, dan itu penyebab kegagalan paling sering.
  id.push("Salin PERSIS — kode Roblox peka huruf besar/kecil");
  en.push("Copy it EXACTLY — Roblox codes are case-sensitive");
  return { id, en, sendiri: true };
}
