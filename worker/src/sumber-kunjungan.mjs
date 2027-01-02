// Dari mana pengunjung datang (Des 2026): nama situs asal → nama sumber pendek.
// Dipakai penghitung anonim (hitung-core.mjs) untuk jenis "masuk" & "masuk-salin".
//
// Browser hanya mengirim NAMA SITUS asalnya, tak pernah alamat lengkap (kata
// kunci atau halaman yang sedang dibaca orang di situs lain bukan urusan kita).
// Bentuk kiriman yang diterima:
//   "langsung"            tanpa situs asal (diketik, bookmark, atau aplikasi yang
//                         tak memberi tahu asalnya: WhatsApp, Discord, dll.)
//   "aplikasi"            KodeGG dibuka sebagai aplikasi terpasang
//   "www.google.com"      nama situs asal
//   "app:com.discord"     aplikasi Android yang memberi tahu namanya
//   "utm:chatgpt.com"     tanpa situs asal, tapi tautannya bertanda utm_source;
//                         hanya dipercaya bila sumbernya dikenal di sini
//
// Murni, tanpa dependensi: jalan di Workers & Node (tes).

/** [nama sumber, pola nama situs, nama aplikasi Android]. Urutan penting: yang khusus di atas. */
const DIKENAL = [
  ["gemini", /^gemini\.google\.com$/, /^com\.google\.android\.apps\.bard$/],
  ["google", /^google\.(com|[a-z]{2}|com?\.[a-z]{2})$/, /^com\.google\.android\.googlequicksearchbox$/],
  ["copilot", /^copilot\.(microsoft\.com|com)$/, /^com\.microsoft\.copilot$/],
  ["bing", /^([a-z0-9]+\.)?bing\.com$/, /^com\.microsoft\.bing$/],
  ["yahoo", /^([a-z0-9-]+\.)*yahoo\.(com|co\.jp)$/],
  ["duckduckgo", /^([a-z]+\.)?duckduckgo\.com$/, /^com\.duckduckgo\.mobile\.android$/],
  ["yandex", /^((([a-z0-9]+\.)?yandex\.(com|ru|by|kz|uz|eu|com\.tr))|ya\.ru)$/],
  ["brave", /^search\.brave\.com$/],
  ["ecosia", /^ecosia\.org$/],
  ["baidu", /^([a-z]+\.)?baidu\.com$/],
  ["naver", /^([a-z.]+\.)?naver\.com$/],
  ["startpage", /^startpage\.com$/],
  ["qwant", /^qwant\.com$/],
  ["chatgpt", /^(chatgpt\.com|chat\.openai\.com)$/, /^com\.openai\.chatgpt$/],
  ["perplexity", /^perplexity\.ai$/, /^ai\.perplexity\.app\.android$/],
  ["claude", /^claude\.ai$/, /^com\.anthropic\.claude$/],
  ["youtube", /^(([a-z]+\.)?youtube\.com|youtu\.be)$/, /^com\.google\.android\.youtube$/],
  ["discord", /^((canary|ptb)\.)?(discord\.com|discordapp\.com)$/, /^com\.discord$/],
  ["reddit", /^([a-z]+\.)?reddit\.com$/, /^com\.reddit\.frontpage$/],
  ["x", /^(t\.co|([a-z]+\.)?x\.com|([a-z]+\.)?twitter\.com)$/, /^com\.twitter\.android$/],
  ["facebook", /^(([a-z]+\.)?facebook\.com|fb\.com|fb\.me)$/, /^com\.facebook\.(katana|lite|orca)$/],
  ["instagram", /^([a-z]+\.)?instagram\.com$/, /^com\.instagram\.android$/],
  ["tiktok", /^([a-z]+\.)?tiktok\.com$/, /^com\.(zhiliaoapp\.musically|ss\.android\.ugc\.trill)$/],
  ["whatsapp", /^(([a-z]+\.)?whatsapp\.com|wa\.me)$/, /^com\.whatsapp(\.w4b)?$/],
  ["telegram", /^(t\.me|([a-z]+\.)?telegram\.org)$/, /^org\.telegram\.messenger$/],
  ["pinterest", /^([a-z]+\.)?pinterest\.(com|[a-z]{2}|com?\.[a-z]{2})$/, /^com\.pinterest$/],
  ["roblox", /^([a-z]+\.)?roblox\.com$/, /^com\.roblox\.client$/],
];

const SITUS = /^(?=.{4,60}$)([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z][a-z0-9-]*[a-z0-9]$/;
const PAKET = /^(?=.{3,60}$)[a-z][a-z0-9_]*(\.[a-z0-9_]+)+$/;
const cariSitus = (h) => DIKENAL.find(([, situs]) => situs.test(h))?.[0];

/** Kiriman browser → nama sumber, atau null bila bentuknya tak sah. */
export function namaSumber(s) {
  if (typeof s !== "string" || s.length > 100) return null;
  const t = s.toLowerCase();
  if (t === "langsung" || t === "aplikasi") return t;
  if (t.startsWith("app:")) {
    const p = t.slice(4);
    if (!PAKET.test(p)) return null;
    return DIKENAL.find(([, , app]) => app?.test(p))?.[0] ?? `app:${p}`;
  }
  // Tanda utm bisa ditulis siapa saja di tautan: yang tak dikenal dianggap langsung.
  if (t.startsWith("utm:")) {
    const u = t.slice(4).replace(/^www\./, "");
    return cariSitus(u) ?? DIKENAL.find(([nama]) => nama === u)?.[0] ?? "langsung";
  }
  const h = t.replace(/^www\./, "");
  return SITUS.test(h) ? (cariSitus(h) ?? h) : null;
}

const NAMA = new Set(["langsung", "aplikasi", ...DIKENAL.map(([nama]) => nama)]);
/** Sama, tapi situs yang tak ada di daftar di atas menjadi "lain" (kunci rincian jumlahnya harus terbatas). */
export function sumberRingkas(s) {
  const n = namaSumber(s);
  return n && (NAMA.has(n) ? n : "lain");
}

/** Kode negara dari Cloudflare (dua huruf; T1 = Tor), "XX" bila tak diketahui. */
export const kodeNegara = (c) => (typeof c === "string" && /^[A-Z][A-Z0-9]$/.test(c) ? c : "XX");
