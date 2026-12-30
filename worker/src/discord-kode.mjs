// Kode RESMI dari teks pengumuman Discord developer (Des 2026).
//
// Berbeda dengan kandidatKode() (sources/discord.mjs) yang sengaja longgar
// untuk laporan, pembaca ini menghasilkan kode yang BOLEH TAMPIL di situs, jadi
// hanya mengenali bentuk yang terlihat di pengumuman resmi asli:
//   Whiteout Survival #giftcodes   "📌Code: 4EmrNaz4a" + "⏰Valid Until: Dec. 20, 23:59 (UTC+0)"
//   Anime Pixel Legends #codes      "CONTRACTQUEEN - 50K gems, 500 crest tokens. LEVEL REQ: 25"
//   Anime Pixel Legends #update-log "🎁 NEW CODES" lalu "• JUSTICEFORCRYUX! - 100,000 gems, …"
//   Fish It #game-updates           "Redeem CHRISTMAS26 to claim your FREE Candy Cane Halo!",
//                                   "New Code!: ***ELEMENTAL26***"
//   Honkai: Star Rail #twitter-feed kartu tweet: "The redemption codes for this special program are:"
//                                   lalu satu kode per baris, + "will expire on September 21 at 23:59 (UTC+8)"
//   HoYoverse                       tautan halaman tukar resmi "…/gift?code=XXXX"
//   Wuthering Waves #twitter-feed   "redemption codes for …: [NEWFEDERATION], [MECHREADY],
//                                   valid until 2026-12-13 08:00 (PT)"
//   Infinity Nikki #newsfeed        "Redeem Code 1:" / "Redemption Code:" lalu kode, lalu
//                                   "Reward: Diamond 126" + "Redemption Period: … – … (UTC-7)"
//   Infinity Nikki #redeem-codes    "Expires: <t:…>" lalu kotak kode ```KODE``` per hadiah
//   Tears of Themis (tweet)         "Day 2: S-Chip ×80, …" lalu "RC: 0TP747VVER" + "Valid until:
//                                   2026/10/20 23:59 (UTC+9)"; 'Redeem the "Judgment" code for …'
//   Diablo Immortal #announcements  "Use code HELLSPAWN to recieve:" + daftar berpoin hadiah,
//                                   "redeem the code HELLOBEYSME", "From Sep 17 through Oct 31"
//   Guardian Tales #news            'Claim "GTBF2025" to receive …', 'redeem the "GT5forever" code',
//                                   "Here's another code for all of you:" lalu **specialxmastream**
//   NIKKE #game-news (tweet)        "Redemption Code:" lalu "1. TOTHEFRONTLINE" / "「WAVETOYOU2026」",
//                                   "Redemption Period" + "Until 24 Nov, 23:59 (UTC+9)" / "~ 7/22 23:59 (UTC+9)"
// Hadiah ditulis VERBATIM dari baris yang sama (aturan proyek: data spesifik
// tidak diparafrasa). Pengumuman "Old codes are expired" ditandai semuaLamaMati:
// kode Discord game itu dari pengumuman sebelumnya dianggap mati.

import { bahasaTeks, keInggris, hurufBiasa, BAHASA_SITUS, ZONA_BAHASA } from "./discord-bahasa.mjs";
import { kembaranTanpaSeru } from "./seru-ganda.mjs";
import { semuaBerlaku as semuaTanggal, tanggalBerlaku as tanggalTeks, selisihZona } from "./discord-tanggal.mjs";

// Panjang kode maksimal (dinaikkan 40 → 60 atas permintaan pemilik situs, 17 Des
// 2026: kode lelucon Evade "TrollgeTungTungEyelessBaldiBacteriaPacmanDefect" = 47).
// Batas yang sama dipakai vote, laporan & scraper sumber. Kode yang lebih panjang
// lagi tak ditebak: dicatat `kepanjangan` → alarm cek-kode (GitHub Issue → email).
export const KODE_MAKS = 60;
// Kode tanpa masa berlaku menurut developer ("(permanent)", "permanent code, will never expire!").
const PERMANEN = /\(\s*permanent\b|\bpermanent\s+codes?\b|\bnever\s+expires?\b|\bno\s+expir(?:y|ation)\b|\b(?:does(?:n'?t|\s+not)|won'?t|will\s+not)\s+expire\b/i;
const KODE = `[A-Za-z0-9][A-Za-z0-9_!.\\-]{2,${KODE_MAKS - 1}}`;
const BUKAN_KODE = new Set(
  "code codes redeem redeemed new free roblox update updates event events here now discord link gems the and for you with use this enjoy limited time reward rewards today live game games server servers patch notes announcement announcements everyone sale valid until redemption page center level".split(" "),
);
// Penanda hadiah di sisi kanan "KODE - hadiah" (jalur baris tanpa kata "code").
const HADIAH = /\b(koin|permata|berlian|tiket|kunci|emas|poin|hadiah|gems?|coins?|cash|spins?|rolls?|rerolls?|tokens?|crystals?|diamonds?|rewards?|potions?|boosts?|chests?|keys?|tickets?|gold|exp|xp|luck|stamina|points?|wisps?|cubes?|remnants?)\b|×|\bx\d|\d\s*[km]\b/i;
// Kata biasa yang bisa muncul sesudah "use the code …" tapi bukan kode.
const KATA_BIASA = new Set("provided listed attached tomorrow ingame itself instead before after during within inside above below again shown given whenever anytime quickly".split(" "));
const KONTEKS = /\bcodes?\b|\bredeem|gift ?code|kode|\bcoupons?\b|\bcd-?k(?:eys?)?\b|兑换|コード|리딤코드|\bRC\s*[:：]/i;
// Nama menu & kata antarmuka yang sering ditebalkan/di-backtick di petunjuk tukar
// ("go to `Settings` > `Account` > `Redeem Code`") — tak pernah kode.
// Channel yang isinya memang kode: "#🎁giftcodes", "#redeem-codes", "#redemption-code", "#cd-keys".
export const KANAL_KODE = /#.*(?:code|gift|redeem|coupon|cdk|cd-key|โค้ด|コード|クーポン|코드|쿠폰|兑换|兌換|礼包|禮包|序號)/i;
const MENU = new Set("settings setting account accounts profile redeem exchange confirm submit enter claim copy paste menu mailbox mail inbox store shop more options option promo coupon coupons avatar home notice support twitter youtube facebook instagram tiktok website lobby character system others other basic general button okay cancel next play start login logout gift gifts giftcode benefits benefit activity activities codes redemption user information info preferences security privacy language version social community official quests mission missions inventory backpack bag friends guild chat world".split(" "));
// Kata umum yang ditulis KAPITAL di pengumuman; hanya diterima sebagai kode bila
// berlabel/bertanda, bukan sebagai tebakan ("CHRISTMAS UPDATE IS HERE").
const KAPITAL_UMUM = new Set("christmas halloween thanksgiving easter update updates weekend winter summer spring autumn holiday holidays season event events prizes prize friends community players player important attention warning maintenance released release releases available reminder congratulations winners winner giveaway giveaways server servers discord roblox exclusive limited special bonus double triple tonight tomorrow everyone shutdown restart rewards anniversary birthday milestone merry happy please thanks sorry notice breaking official verified developer developers development collab collaboration version global battle royale legendary mythic secret common epic rare expired active inactive working invalid boosts boost fixes fixed fix changes change features feature added additions notes note bugs bug bugfix bugfixes balance balancing balances content contents info information games game links link socials social credits news maps map modes mode units unit characters character weapons weapon items item quests quest shops shop passes battlepass improvements improvement general misc quality other others rules faq warning controls badges badge trading trades trade gamepass gamepasses premium leaderboard leaderboards robux raids raid bosses boss evolutions evolution skins skin rates rate drops drop hotfix hotfixes patches patch compensation apology list table schedule period date time details what where when how here soon today livestream stream program creators creator support join play redeem claim free codes code gift gifts included includes contents gacha banner banners login daily weekly monthly sale sales bundle bundles download android steam mobile console desktop north america europe asia global region regions".split(" "));
// Nama BENDA hadiah sebagai kata utuh ("Gems", "BOOSTS") — bukan kode walau huruf besar.
const KATA_HADIAH = /^(?:koin|permata|berlian|tiket|emas|poin|hadiah|gems?|coins?|cash|spins?|rolls?|rerolls?|tokens?|crystals?|diamonds?|rewards?|potions?|boosts?|chests?|keys?|tickets?|gold|exp|xp|luck|stamina|points?|wisps?|cubes?|remnants?)$/i;
/**
 * Bentuk kode gift card Roblox: 16 huruf besar dan angka, diawali "RB". Developer kadang membagikannya di channel
 * pengumuman untuk satu pemain tercepat (Fisch, 24 Des 2026: RBJPUGQ9UWEQ3RQC). Ditukar di roblox.com, sekali pakai,
 * jadi bukan kode game. Tak ada kode game yang pernah kita catat berbentuk begini.
 */
export const giftCardRoblox = (k) => /^RB(?=[A-Z0-9]*\d)[A-Z0-9]{14}$/.test(String(k ?? ""));

/** Sebab sebuah kata jelas BUKAN kode walau bentuknya mirip, atau null. `lepas` = tanpa label/tanda. */
export function bukanKode(k, { lepas = false } = {}) {
  const x = String(k ?? "");
  if (/^[x×✕]\d[\d.,]*$/i.test(x)) return "jumlah hadiah";
  if (/^(?:20\d{2})[-/.]\d{1,2}[-/.]\d{1,2}$|^\d{1,2}[-/.]\d{1,2}[-/.](?:20)?\d{2}$/.test(x)) return "tanggal";
  if (/^(?:UTC|GMT)[+-]?\d*$/i.test(x) || /\.(?:png|jpe?g|gif|webp|mp4|exe|zip|com|net|org|gg|io|link)$/i.test(x)) return "zona waktu / berkas / alamat";
  if (/^other-id$/i.test(x)) return "bukan kode hadiah";
  if (!lepas) return null;
  if (/^\d+(?:[.,]\d+)?(?:k|m|b|x|h|hr|hrs|d|s|min|mins|am|pm|fps|gb|mb|st|nd|rd|th|pcs|p|v\d*)$/i.test(x)) return "satuan / jumlah";
  if (/^(?:v|ver|version|s|season|ep|episode|ch|chapter|lv|lvl|level|rank|tier|stage|floor|part|day|week|no|ps|act|phase|patch|top|vol)[._-]?\d+(?:[._-]\d+)*[a-z]?$/i.test(x)) return "nomor versi / level";
  if (/^(?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec|january|february|march|april|june|july|august|september|october|november|december)[-_.]?\d{1,4}(?:st|nd|rd|th)?$/i.test(x)) return "tanggal";
  if (KAPITAL_UMUM.has(x.toLowerCase().replace(/[!.]+$/, ""))) return "kata umum";
  return null;
}
/** Kata biasa (menu, judul, nama hadiah) yang tak boleh jadi kode hanya karena letaknya. */
export const kataUmum = (x) => KAPITAL_UMUM.has(String(x).toLowerCase()) || MENU.has(String(x).toLowerCase()) || BUKAN_KODE.has(String(x).toLowerCase()) || KATA_HADIAH.test(x);
/** Teks (bahasa apa pun) memang bicara soal kode hadiah? */
export const menyebutKode = (teks, asal = "", bahasa) => KONTEKS.test(siapkanTeks(teks, asal, bahasa).s.replace(/https?:\/\/\S+/g, " "));
/** Bentuk yang jelas kode walau tanpa label. */
const jelasLepas = (k) => {
  const inti = k.replace(/!+$/, ""); // "enjoy!"/"back!" bukan kode hanya karena bertanda seru
  return (/\d/.test(inti) || (inti.length >= 5 && inti === inti.toUpperCase()) || /[a-z][A-Z]/.test(inti)) && !bukanKode(inti, { lepas: true }) && !MENU.has(inti.toLowerCase());
};

const MATI_SEMUA = /\b(all\s+)?(old|older|previous|current)\s+codes?\s+(are|have|has been|have been)?\s*(now\s+)?(?:getting\s+|being\s+|all\s+)?(expired|gone|removed|invalid|wiped|reset|disabled|deleted)|\bcodes?\s+(are|have)\s+(all\s+)?expired/i;

/**
 * Buang tanda format Discord (**tebal**, *miring*, __garis__, ~~coret~~, `kode`)
 * dan emoji khusus (<:nama:id>) dari sebaris teks. Bintang yang di-escape ("Bling \\*12,600" = ×12.600) tetap
 * ada sebagai bintang biasa. Italic yang membungkus label ("*Reward: Diamond* 126")
 * ikut hilang karena seluruh baris dibersihkan sekaligus.
 */
export const tanpaFormat = (x) =>
  String(x ?? "")
    .replace(/<a?:\w+:\d+>/g, "") // emoji khusus Discord (ikon item di sebelah hadiah)
    .replace(/[ \t]{2,}/g, " ")
    .replace(/\*\*|__|~~|`/g, "")
    .replace(/(?<!\\)\*(?=\S)([^*\n]*?\S)(?<!\\)\*/g, "$1")
    .replace(/\\([*_~`])/g, "$1");

// Kurung pojok 「KODE」 (NIKKE) ikut dibuang.
const rapikan = (x) => String(x ?? "").trim().replace(/^[*_~`"'“”「『【]+|[*_~`"'“”,;:」』】]+$/g, "").replace(/\.$/, "");
function layak(k, { angka = false, pendek = false } = {}) {
  if (angka && /^\d{3,10}$/.test(k)) return true;
  // Kode 3 huruf BESAR di daftar "NEW CODES" (Volleyball Legends "MVP = 5 Lucky Ability Spin").
  if (pendek && /^(?=.*[A-Z])[A-Z0-9_]{3}$/.test(k)) return !BUKAN_KODE.has(k.toLowerCase());
  if (!new RegExp(`^${KODE}$`).test(k) || k.length < 4) return false;
  if (!/[A-Za-z]/.test(k) || /^\d+$/.test(k)) return false;
  if (/^https?|discord\.gg|\.(com|gg|net)$/i.test(k)) return false;
  return !BUKAN_KODE.has(k.toLowerCase());
}
// Untuk baris "KODE - hadiah" yang tak menyebut kata "code": bentuknya harus
// jelas kode (ada angka, HURUF BESAR semua ≥5, diakhiri "!", atau campuran
// huruf besar-kecil di tengah kata seperti gogoWOS), bukan kata biasa.
const jelasKode = (k) => /\d/.test(k) || (k.length >= 5 && k === k.toUpperCase()) || /!$/.test(k) || /[a-z][A-Z]/.test(k);

// Daftar kode dengan kolom tanggal: "**`KODE`** | <t:1798123080:D> | <t:1798123080:R>" (Ascendia Online, 22 Des 2026).
// Barisnya cuma kode dan satu waktu yang sama; waktu yang berbeda (mulai | selesai) tak ditebak.
const BARIS_STEMPEL = new RegExp(`^([^\\p{L}\\p{N}]*)(${KODE}[\`*_"”'’]*)[ \\t]*[|｜][ \\t]*<t:(\\d{9,11})(?::[a-zA-Z])?>(?:[ \\t]*[|｜(]?[ \\t]*<t:(\\d{9,11})(?::[a-zA-Z])?>[ \\t]*\\)?)?[ \\t]*$`, "u");
const LAMA_KODE = /^(.*?)((?=[^\s(]*[A-Z0-9])[A-Za-z0-9][A-Za-z0-9_!.-]{2,}[`*_"”'’]*)[ \t]*[-–—]?[ \t]*\([ \t]*(?:it[ \t]+|this[ \t]+code[ \t]+)?(?:only[ \t]+|will[ \t]+)*lasts?[ \t]+(?:for[ \t]+|only[ \t]+)*(\d{1,3}[ \t]*(?:minutes?|mins?|hours?|hrs?|days?|weeks?))[^()\n]{0,20}\)/;

// Batas waktu yang ditulis tanpa kata "expires" (Shinobi Origins, 22 Des 2026: empat kode "1 DAY ONLY" tayang tanpa
// tanggal berakhir). Hanya yang menempel ke kode: "Limited banner, 3 days only" dan "2x Luck (30 minutes)" bukan
// masa berlaku kode. Menit tak dibaca, karena hampir selalu lama hadiahnya.
const LAMA = "(?:\\d{1,3}|one|two|three|four|five|six|seven|ten|fourteen)[ \\t-]*(?:hours?|hrs?|days?|weeks?)";
const HANYA = `(?:(?:only[ \\t]+)?(?:available|valid|active|usable|works?|lasts?)?[ \\t]*(?:only[ \\t]+)?(?:for[ \\t]+)?(${LAMA})[ \\t]+(?:only|limit))`;
const BARIS_HANYA = new RegExp(`^[^\\p{L}\\p{N}]*${HANYA}[^\\p{L}\\p{N}]*$`, "iu"); // seluruh barisnya: "1 DAY ONLY."
const BATAS_KODE = new RegExp(`\\bcodes?[ \\t]+(?:time[ \\t]+)?limit[*_ \\t]*[:：][*_ \\t]*(${LAMA})(?![ \\t]*[\\p{L}\\p{N}])`, "giu"); // "Code Limit: 3 Days"
const KURUNG_HANYA = new RegExp(`[ \\t]*(?:\\([ \\t]*|[;,][ \\t]*|[ \\t]+(?=(?:only[ \\t]+)?(?:available|valid|active|usable)\\b))${HANYA}[ \\t]*\\)`, "iu"); // "(1 Day Limit)", "(40 Race Spins; available for 3 days only)"
const UNTUK_HANYA = new RegExp(`(\\bcodes?[ \\t]*[:：]?[ \\t]*[*_\`"“'‘]*${KODE}[*_\`"”'’]*)[ \\t]+for[ \\t]+(${LAMA})[ \\t]+only\\b`, "iu"); // "Use code PURPLEMOON for ONE DAY ONLY"
const AWAL_KODE = new RegExp(`^[^\\p{L}\\p{N}]*(?:(?:new[ \\t]+|use[ \\t]+)?codes?[ \\t]*[:：]?[ \\t]*[*_\`"“'‘]*)?(${KODE})[*_\`"”'’]*[ \\t]*(?:$|[-–—:：=(|]|\\bfor\\b)`, "iu");
/** Kode di awal baris daftar ("**60KDC - 30 MINUTES 2X DROP**"), atau null. */
const kodeBaris = (l) => { const k = rapikan(String(l).match(AWAL_KODE)?.[1]); return k && jelasKode(k) && layak(k) ? k : null; };
function batasWaktu(s) {
  if (!/\b(?:only|limit)\b/i.test(s)) return s;
  const b = s.split("\n").map((l) => {
    l = l.replace(BATAS_KODE, "Codes expire in $1").replace(UNTUK_HANYA, "$1 (expires in $2)");
    if (!kodeBaris(l) || !KURUNG_HANYA.test(l)) return l;
    return l.replace(KURUNG_HANYA, (u, lama) => (/^[ \t]*\(/.test(u) ? ` (expires in ${lama})` : `) (expires in ${lama})`));
  });
  for (let i = 1; i < b.length; i++) {
    const lama = b[i].match(BARIS_HANYA)?.[1];
    if (!lama) continue;
    // Tepat di bawah daftar kode → milik daftar itu. Terpisah baris kosong → milik semua kode di atasnya, sampai baris yang bukan kode.
    const jauh = !b[i - 1].trim(), milik = [];
    for (let j = i - 1; j >= 0; j--) {
      if (!b[j].trim()) { if (jauh) continue; break; }
      if (!kodeBaris(b[j])) break;
      milik.push(j);
    }
    if (!milik.length) continue;
    for (const j of milik) if (!/\b(?:expires?|until|permanent)\b/i.test(b[j])) b[j] = `${b[j].trimEnd()} (expires in ${lama})`;
    b[i] = "";
  }
  return b.join("\n");
}

// Papan kode dengan keterangan di bawah tiap kode (Survive Dr Doom, 26 Des 2026): "`GOODLUCK` — 5 Lucky Spins" lalu
// "ends <t:…:R>" di baris sendiri, dan di blok lain "`12KLIKES` — …" lalu "ends at 14,000 likes". Tanggal GOODLUCK
// sempat menempel ke semua kode, jadi kode like yang masih hidup ikut diarsipkan. Tanggalnya milik kode di
// bloknya sendiri, tapi hanya bila susunannya jelas: ada blok kode lain SESUDAHNYA, atau blok kode lain menulis batasnya
// sendiri. Tanggal di ujung pesan tanpa tanda itu tetap berlaku untuk semua kode.
const BARIS_BERAKHIR = /^[^\p{L}\p{N}<]*(?:(?:it|this[ \t]+code|code)[ \t]+)?(?:ends?|expires?|(?:(?:valid|available|active|works?)[ \t]+)?until|valid[ \t]+(?:through|till?))\b(?![^\n]*\b(?:likes?|visits?|favou?rites?|members?|ccu)\b)[^\n]*(?:\d|<t:)[^\n]*$/iu;
const BATAS_SENDIRI = /^[^\p{L}\p{N}<]*(?:[^\n]*[,;(][ \t]*)?(?:(?:ends?|expires?|until)\b|no[ \t]+expir|never[ \t]+expire|permanent\b)/iu;
const SUDAH_BERBATAS = /\b(?:expires?|ends?|until|permanent)\b/i;
/** Baris tanggal yang cuma milik kode di bloknya: Map(nomor baris tanggal, dari 0 → Set kode huruf kecil). */
function tanggalPerBlok(s) {
  const b = s.split("\n"), blok = [];
  for (let i = 0; i < b.length; i++) {
    if (!b[i].trim()) continue;
    const mulai = i;
    while (i + 1 < b.length && b[i + 1].trim()) i++;
    const baris = Array.from({ length: i - mulai + 1 }, (_, n) => mulai + n);
    blok.push({ kode: baris.filter((j) => kodeBaris(b[j])), berakhir: baris.filter((j) => !kodeBaris(b[j]) && BARIS_BERAKHIR.test(b[j])), berbatas: baris.some((j) => !kodeBaris(b[j]) && (BATAS_SENDIRI.test(b[j]) || BARIS_BERAKHIR.test(b[j]))) });
  }
  return new Map(blok.filter((x, i) => x.kode.length && x.berakhir.length === 1 && x.kode.every((j) => j < x.berakhir[0] && !SUDAH_BERBATAS.test(b[j]))
    && blok.some((y, n) => n !== i && y.kode.length && (n > i || y.berbatas))).map((x) => [x.berakhir[0], new Set(x.kode.map((j) => kodeBaris(b[j]).toLowerCase()))]));
}

/**
 * Teks siap baca: huruf hias → biasa, label/tanggal/kuota bahasa lain → Inggris
 * (discord-bahasa.mjs), jam 12 → 24, dan frasa yang memuat kata "code" tapi bukan
 * kode hadiah disingkirkan ("error code", "creator code", "Code of Conduct").
 * Hanya untuk MEMBACA. Aman dipanggil berulang.
 */
export function siapkanTeks(teks, asal = "", bahasa = bahasaTeks(teks, asal)) {
  // Tabel di kotak kode: kolom dipisah ≥2 spasi → "|" (spasi ganda hilang saat dinormalkan).
  teks = String(teks ?? "").replace(/```[\s\S]*?```/g, (b) => b.split("\n").map((l) => (/\S\s{2,}\S/.test(l) ? l.trim().replace(/\s{2,}/g, " | ") : l)).join("\n"));
  teks = String(teks ?? "").replace(/\\([!"#$%&'()+,\-./:;<=>?@[\]^{|}])/g, "$1"); // "\:" → ":" (TweetShift); \* \_ \~ dibiarkan
  // Tautan disimpan dulu: "wos-giftcode…/?code=X" tak boleh ikut dinormalkan.
  const tautan = [];
  let s = keInggris(teks, bahasa).replace(/https?:\/\/\S+/g, (u) => `\uE010${tautan.push(u) - 1}\uE011`)
    .replace(/(?<![\d:./-])(1[0-2]|0?[1-9])(?::([0-5]\d))?(?::[0-5]\d)?[ \t]*([ap])\.?[ \t]?m\b\.?/gi, (_, j, m, x) => `${(Number(j) % 12) + (/p/i.test(x) ? 12 : 0)}:${m ?? "00"}`)
    .replace(/\b(?:12:00|12|at)?[ \t]*midnight\b/gi, "23:59");
  // Nama event/operasi: "The limited event **CODE: PERMAFROST** is now open".
  s = s.replace(/\b((?:event|operation|project|story|chapter|season|stage|mission|episode|banner|collab(?:oration)?|series)[ \t]+[*_"'“‘]*)codes?(?=\s*[:：])/gi, "$1other-id");
  // "(in uppercase)", "(in Großbuchstaben)", "(en majuscules)" sesudah kode.
  s = s.replace(/\s*[(（][^()（）\n]{0,24}(?:uppercase|capital|caps|case[- ]sensitive|gro(?:ß|ss)buchstaben|majuscules?|mayúsculas?|maiúsculas?|maiuscol[oe]|huruf\s+(?:besar|kapital)|大文字|大寫|大写|대문자|büyük\s+harf|заглавн)[^()（）\n]{0,24}[)）]/giu, " ");
  // Kode kreator: "Support your streamer by using their code when you top up".
  s = s.split("\n").map((l) => (KREATOR.test(l) && DUKUNG.test(l) && !/\b(?:gift|redeem|redemption)\b/i.test(l) ? l.replace(/\bcodes?\b/gi, "other-id") : l)).join("\n");
  s = s.replace(BUKAN_KODE_HADIAH, (x) => (/^\s/.test(x) ? " " : "") + "other-id")
    // "coupon", "CDK", "gift key" berdiri sendiri = kode ("The coupon is ready", "CDK: X").
    // Bukan bila ia barang hadiah: "10 Summon Coupons", "Coupon ×5".
    .replace(/(\d[\d.,]*\s*[x×]?\s+(?:[\p{L}'’-]+\s+){0,3})?\b(?:gift\s+|redeem\s+|redemption\s+)?(?:coupons?|cd-?keys?|cdks?|gift\s?keys?|(?:gift|promo|redeem|bonus)codes?)\b(?!\s+codes?\b)(?!\s*[×x]\s?\d)(?:\s+(?:number|no\.?))?/giu, (u, brg) => (brg ? u : "code"))
    .replace(/\bcode[ -]codes?\b/gi, "code")
    .replace(/\b(codes?)\s*(?:[①-⑳❶-❿]|#\d{1,2}\b)\s*[:：]?\s*/gi, "$1: ")
    .replace(/\uE010(\d+)\uE011/g, (_, i) => tautan[i]);
  // "Code: 12KLIKES (lasts 3 days)", "SMALLFIX (only lasts 2 hours)" (Grimwilds) = masa berlaku KODENYA.
  // Hanya tepat sesudah kode, di baris yang menyebut "code" atau yang isinya cuma itu: "the maintenance
  // will last 1 hour" dan "2x Luck (lasts 2 hours)" bukan masa berlaku kode.
  s = s.split("\n").map((l) => l.replace(LAMA_KODE, (u, depan, kode, lama) => (/(?:^|\bcodes?\s*[:：]?\s*)[^\p{L}\p{N}]*$/iu.test(depan) ? `${depan}${kode} (expires in ${lama})` : u))).join("\n");
  s = s.split("\n").map((l) => l.replace(BARIS_STEMPEL, (u, depan, kode, a, b) => (!b || a === b ? `${depan}${kode} (expires <t:${a}:f>)` : u))).join("\n");
  s = batasWaktu(s);
  return { s, bahasa };
}
const KREATOR = /(?<![\p{L}])(?:streamers?|creators?|criador\p{L}*|créateur\p{L}*|creador\p{L}*|influencer\p{L}*|parceir\p{L}*|kreator\p{L}*|youtubers?|크리에이터|スト리머|クリエイター|ストリーマー|創作者|创作者|主播)/iu;
const DUKUNG = /(?<![\p{L}])(?:support\p{L}*|apoi\p{L}*|apoy\p{L}*|sout[ei]n\p{L}*|unterstütz\p{L}*|dukung\p{L}*|mendukung|sostien\p{L}*|sosten\p{L}*|destekle\p{L}*|поддерж\p{L}*|ủng\s+hộ|후원|応援|支持)/iu;
// Peringatan penipuan: kode yang disebut di baris itu palsu.
const PENIPUAN = /(?<![\p{L}])(?:scam\p{L}*|fake|phishing|fraud\p{L}*|hoax|impersonat\p{L}*|estafas?|falsos?|falsas?|golpes?|fraudes?|betrug\p{L}*|gefälscht\p{L}*|arnaques?|fausse?s?|truff\p{L}*|penipu\p{L}*|palsu|hoaks|lừa\s+đảo|giả\s+mạo|sahte|dolandır\p{L}*)(?![\p{L}])|мошен|фейк|поддел|詐欺|偽(?:の|物|サイト)|诈骗|詐騙|假(?:的|冒)|사기|가짜|มิจฉาชีพ|ของปลอม/iu;
const BUKAN_KODE_HADIAH = /\b(?:error|status|exit|source|area|zip|postal|friend|creator|star|qr|room|lobby|party|invite|invitation|referral|verification|login|log-in|otp|2fa|auth(?:entication|enticator)?|security|(?:private|vip|game|reserved)\s+server|server|join|joining|session|match|lobby|country|dress|bar|morse|colou?r|hex|affiliate|partner|support(?:er)?|island|team|player|transfer|discount|penal|building|genetic|cheat)[ -]?codes?\b|\bsupport[ -]a[ -]creator(?:\s+codes?)?\b|\bcodes?\s+(?:of\s+(?:conduct|honou?r|ethics)|names?(?!\w)|base|block|review|freeze|editor)\b|\bcode(?:name|base|block)s?\b/gi;

/** Masa berlaku pertama dalam teks pengumuman (bahasa apa pun), atau null. */
export function tanggalBerlaku(teks, waktuPesan, asal = "", kode = []) {
  const { s, bahasa } = siapkanTeks(teks, asal);
  const o = { zona: ZONA_BAHASA[bahasa] ?? 0, kode, asing: bahasa !== "en" };
  if (kode.length !== 1) return tanggalTeks(s, waktuPesan, o);
  // Satu kode dari daftar: tanggal di barisnya sendiri menang, dan tanggal di baris kode lain bukan miliknya.
  const k = String(kode[0]).toLowerCase(), semua = semuaTanggal(s, waktuPesan, o);
  const milik = tanggalPerBlok(s);
  const pemilik = (x) => milik.get(s.slice(0, x.i).split("\n").length - 1);
  return (semua.find((x) => x.baris.toLowerCase().includes(k)) ?? semua.find((x) => pemilik(x)?.has(k)) ?? semua.find((x) => !kodeBaris(x.baris) && !pemilik(x)))?.iso ?? null;
}
/** SEMUA pernyataan masa berlaku dalam teks, urut posisi (pada teks siap baca): [{ i, iso }]. */
export function semuaBerlaku(teks, waktuPesan, asal = "") {
  const { s, bahasa } = siapkanTeks(teks, asal);
  return semuaTanggal(s, waktuPesan, { zona: ZONA_BAHASA[bahasa] ?? 0, asing: bahasa !== "en" });
}

/**
 * Kode resmi dari satu pengumuman. `asal` = nama pengirim webhook Follow
 * ("Anime Pixel Legends #codes") — nama channel asal ikut jadi konteks.
 * `konteks` = pengumuman ini memang bicara soal kode (kata code/redeem/gift di
 * teks atau nama channel) — syarat gambarnya dibaca OCR bila teks tak memuat kode.
 * @returns {{ kode: {code:string, reward:string|null, endsAt:string|null}[], semuaLamaMati: boolean, konteks: boolean }}
 */
// Hadiah generik yang bukan rincian ("FOR REWARDS", "for loot!").
const HADIAH_KOSONG = /^(?:(?:a|some|lots\s+of|tons\s+of)\s+)?(?:free\s+|cool\s+|awesome\s+|amazing\s+|great\s+|nice\s+|special\s+|exclusive\s+|epic\s+|sweet\s+)*(?:rewards?|loot|gifts?|goodies|freebies|prizes?|items?|jump\s*start|head\s*start)$/i;

/**
 * Hadiah samar tanpa angka ("some points", "even more points", "some Wisps (Event
 * Currency)") — tetap dicatat (verbatim), tapi kalah dari hadiah berangka sumber lain.
 */
// Juga "free candy", "free gems and coins" (Huss Valley) — tanpa angka = kalah dari
// rincian berangka sumber ("500 Coins, 150 Candy Corn").
export const hadiahSamar = (r) => r != null && !/\d/.test(r) && /^(?:some|even\s+more|more|extra|a\s+few|a\s+bunch\s+of|lots\s+of|plenty\s+of|bonus|free)\b/i.test(String(r).trim());

/**
 * Hadiah dari sisa kalimat dipotong di akhir kalimat & basa-basi (Evade: "60 points
 * for your troubles, very sorry on our end …", "10 points btw in return for the
 * shutdown", "even more points as an apology for the wait"). Daftar berkoma tetap
 * utuh bila sesudah komanya item/angka ("40 gems, coins and spins", "100 gems, 5 keys").
 */
function potongHadiah(h) {
  h = String(h ?? "").replace(/\s*[—–|-]\s*(?:~\s*)?(?:valid\s+until|until|ends?|expires?|s\/d)\b[\s\S]*$/i, "");
  // Kata pemanis di depan ("for a whooping 10,000 gems", "for a pathetic 30 points")
  // dan keterangan dalam kurung tanpa angka di belakang ("( This is for the milestone … )").
  // Keterangan berlaku/penerapan dalam kurung ("(Applied in new servers) (Valid until 11/4/26)",
  // Practical Basketball) bukan hadiah — tanggalnya dibaca tanggalBerlaku.
  let s = String(h ?? "").replace(/\s*\(\s*(?:valid|expires?|applied|available|only|ends?|until)\b[^)]*\)/gi, "").replace(/^\s*(?:a\s+)?(?:who+pp?ing|massive|huge|pathetic|juicy|nice|sweet)\s+(?=\S*\d)/i, "").replace(/\s*\((?![^)]*\d)[^)]*\)?\s*$/, "");
  s = s.replace(/\s+(?:btw|as\s+(?:an?\s+)?(?:apology|thank(?:s|\s*you))|in\s+return|for\s+(?:your|the|our)\s+(?:troubles?|patience|support|wait|inconvenience)|(?:subscribe|sub)\s+to)\b[\s\S]*$/i, "");
  s = s.replace(/[.!?]+(?=\s+\p{L}{2,})[\s\S]*$/u, "");
  s = s.replace(/\s+[-–—]\s+(?=\p{Ll})[\s\S]*$/u, ""); // "50k - congrats to FreshRambo"
  // Potong di koma hanya bila klausa sesudahnya bukan item (tanpa angka & tanpa
  // kata hadiah): ACX "150 Rerolls, 10k Anniversary stars, stat cubes and so much more" utuh.
  const koma = [...s.matchAll(/,\s+(\p{Ll}[^,.;!?]*)/gu)].find((m) => !HADIAH.test(m[1]) && !/\d/.test(m[1]) && !/^(?:and|plus)\b/i.test(m[1]));
  if (koma) s = s.slice(0, koma.index);
  return s;
}

/**
 * Daftar hadiah berpoin sesudah baris kode (Diablo Immortal: "Use code HELLSPAWN
 * to recieve:" lalu "• 1x Legendary Crest", "• 3x Rare Crest", …). Dicari dalam
 * 6 baris berikutnya; dipakai bila sedikitnya satu butir menyebut jumlah.
 */
function daftarHadiah(baris, i) {
  const POIN = /^\s*(?:[•\-*·▸►]|\d{1,2}[.)])\s+(.+)$/;
  let j = i + 1;
  while (j < baris.length && j <= i + 6 && !POIN.test(baris[j])) j++;
  const butir = [];
  for (; j < baris.length && butir.length < 10; j++) {
    const m = baris[j].match(POIN);
    if (!m) break;
    const b = rapikan(tanpaFormat(m[1]));
    // "- Registration deadline: 12/31 …" di daftar yang sama bukan hadiah.
    if (/\b(?:deadline|expir\w*|valid(?:ity)?|until|period|redeem|how\s+to)\b/i.test(b)) continue;
    butir.push(b.replace(/^(?:contents?|rewards?|includes?)\s*[:：]\s*/i, ""));
  }
  return butir.length && butir.some((b) => /\d/.test(b)) ? butir.join(", ") : null;
}

/**
 * Daftar berpoin TEPAT di bawah baris kode (Practical Basketball: "Code: **100KLIKES**" lalu
 * "- 5,000 Coins", "- 25 Tickets", …) — paling jauh satu baris kosong di antaranya; bukan
 * daftar yang menyebut kode lain.
 */
function butirLangsung(baris, i) {
  let j = i + 1;
  if (j < baris.length && !baris[j].trim()) j++;
  if (!/^\s*(?:[•\-*·▸►]|\d{1,2}[.)])\s+\S/.test(baris[j] ?? "")) return null;
  const h = daftarHadiah(baris, j - 1);
  return h && !/\bcodes?\b/i.test(h) ? h : null;
}

// "has expired", "is no longer valid", "doesn't work anymore" — kode di kalimat itu mati.
// Kode diskon TOKO (merch, checkout), bukan kode hadiah di game.
const KODE_TOKO = /\d+\s?%\s*(?:off|discount|de\s+(?:desconto|descuento|réduction|remise|reducción)|rabatt|di\s+sconto|indirim|diskon|скидк\p{L}*|割引|オフ|할인|折|ส่วนลด|giảm)|(?:ลด|giảm|diskon|rabatt\s+von|discount\s+of)\s*\d+\s?%|\b(?:at\s+)?checkout\b|\b(?:carrinho|carrito|panier|warenkorb|carrello|sepet\p{L}*|shopping\s+cart|keranjang)\b|корзин|カート|장바구니|購物車|购物车|ตะกร้า|giỏ\s+hàng/iu;
const KATA_MATI = /\b(?:ha(?:s|ve)|is|are|was|were|got)\s+(?:(?:now|already|been|officially|all|just|sadly|unfortunately|since)\s+)*(?:expired|invalid|disabled|deactivated|removed|deleted|inactive|ended|closed|exhausted|sold\s+out|used\s+up|fully\s+(?:redeemed|claimed|used)|maxed\s+out|no\s+longer\s+(?:\w+\s+)?(?:valid|working|active|available|redeemable|usable))\b|\bcan(?:not|['’]t|\s+no\s+longer)\s+be\s+(?:redeemed|used|claimed)\b(?:\s+any\s?more)?|\b(?:reached|hit)\s+(?:its|the|their)\s+(?:\w+\s+)?(?:limit|maximum|cap)\b|\bran\s+out\b|\bno\s+longer\s+(?:valid|works?|working|active|available|redeemable)\b|\bdo(?:es)?(?:n['’]?t|\s+not)\s+work\s+any\s?more\b|\b(?:posted|shared|announced|published|sent)\s+(?:by\s+(?:mistake|accident)|in\s+error|accidentally)\b|^[^\p{L}\p{N}]*(?:expired|inactive|invalid|dead)\s*[:：-]|[→➜=:：–—-]\s*\**(?:expired|dead|invalid|inactive)\b|[(\[]\s*expired\s*[)\]]/iu;
const SYARAT = /\b(?:if|when|once|after|before|until|unless|in\s+case|says?|saying|shows?|error)\b/i;
const token = (x) => [...String(x).matchAll(new RegExp(`(?<![A-Za-z0-9_/.@#-])(${KODE})(?![A-Za-z0-9_/@-])`, "g"))].map((m) => rapikan(m[1]));

/**
 * Pisahkan kode yang MATI/SALAH menurut pengumuman itu sendiri dari teksnya: yang
 * dicoret (~~KODE~~), "X has expired", daftar di bawah judul "Expired codes", "X, not
 * Y", "replaced X with Y". Kalimatnya dibuang supaya tak terbaca sebagai kode baru.
 */
function pisahMati(s) {
  const mati = new Set(), toko = new Set();
  const catat = (x, semua = false) => { for (const k of token(x)) if (layak(k) && (semua ? jelasKode(k) : jelasLepas(k))) mati.add(k); };
  s = s.replace(/~~([^~]+)~~/g, (_, x) => { catat(x, true); return " "; });
  const M = "[*_`\"'“”‘’]*";
  const K = `${M}(${KODE})${M}`;
  // Ralat bertanda: "7DSGYEOL30 (X)" / "7DSGYEOUL30 (O)", "❌ KODE" / "✅ KODE".
  s = s.replace(new RegExp(`${K}[ \\t]*(?:[(（][ \\t]*(?:[X×✕✖❌]|wrong|incorrect|old)[ \\t]*[)）]|[❌✖])`, "gu"), (u, k) => { if (!jelasKode(rapikan(k))) return u; mati.add(rapikan(k)); return " "; });
  s = s.replace(new RegExp(`^([^\\p{L}\\p{N}\\n]*)❌[ \\t]*${K}[ \\t]*$`, "gmu"), (u, _, k) => { if (!jelasKode(rapikan(k))) return u; mati.add(rapikan(k)); return " "; });
  s = s.replace(new RegExp(`${K}[ \\t]*[(（][ \\t]*(?:[O○◯✅✓]|correct|right|new)[ \\t]*[)）]`, "gu"), (u, k) => (jelasKode(rapikan(k)) ? `code: ${rapikan(k)} ` : u));
  s = s.replace(new RegExp(`\\breplac(?:ed|ing|e)\\s+(?:the\\s+)?(?:old\\s+|wrong\\s+|previous\\s+)?(?:codes?\\s+)?${K}(?=\\s+(?:with|by)\\s)`, "gi"), (u, k) => { if (!jelasKode(rapikan(k))) return u; mati.add(rapikan(k)); return " "; });
  s = s.replace(new RegExp(`${K}\\s+(?:has\\s+been|was|is(?:\\s+now)?)\\s+replaced(?:\\s+(?:with|by))?`, "gi"), (u, k) => { if (!jelasKode(rapikan(k))) return u; mati.add(rapikan(k)); return " new code: "; });
  if (/\bcodes?\b/i.test(s)) {
    s = s.replace(new RegExp(`(?:,\\s*|\\(\\s*|\\band\\s+|\\s)(?:not|instead\\s+of|rather\\s+than)\\s+(?:the\\s+(?:code\\s+)?)?${K}`, "gi"), (u, k) => { if (!jelasKode(rapikan(k))) return u; mati.add(rapikan(k)); return " "; });
  }
  // "**`MEGABOOST`** | 400/400 claimed" (Ascendia Online, 22 Des 2026): kuotanya sudah penuh.
  s = s.replace(new RegExp(`^([^\\p{L}\\p{N}\\n]*)${K}[ \\t]*[|｜:：–—-]+[ \\t]*(\\d[\\d.,]*)[ \\t]*/[ \\t]*\\3[ \\t]+(?:claimed|redeemed|used|uses)\\b.*$`, "gimu"), (u, _, k) => { if (!jelasLepas(rapikan(k))) return u; mati.add(rapikan(k)); return " "; });
  // "wrong: X" (誤）X) / "correct is Y, not X".
  s = s.replace(new RegExp(`\\bwrong(?:\\s+code)?\\s*[:：]\\s*${K}`, "gi"), (u, k) => { if (!jelasKode(rapikan(k))) return u; mati.add(rapikan(k)); return " "; });
  s = s.replace(/\b(?:the\s+)?(?:correct|right|actual|real|fixed)\s+(?:code|one|spelling)?\s*(?:is|should\s+be|[:：])\s*/gi, " code: ");
  const keluar = [];
  let daftarMati = false;
  let lainBawah = false; // baris "Creator code:" → token di baris berikutnya bukan kode hadiah
  for (const baris of s.split("\n")) {
    const polos = tanpaFormat(baris).trim();
    if (PENIPUAN.test(polos) && token(polos).some((k) => jelasKode(k))) { for (const k of token(polos)) if (jelasKode(k)) toko.add(k); continue; }
    if (lainBawah && polos) { if (token(polos).length && !/\bcodes?\b/i.test(polos)) { for (const k of token(polos)) if (jelasKode(k)) toko.add(k); continue; } lainBawah = false; }
    if (/\bother-id\b[^\p{L}\p{N}]*$/u.test(polos) || (/\bother-id\b[^\n]*[:：]\s*$/.test(polos) && KREATOR.test(polos))) lainBawah = true;
    if (/^[^\p{L}\p{N}]*(?:recently\s+)?(?:expired|inactive|old|previous|past|invalid|(?:fully|already|all)\s+(?:claimed|redeemed|used))\s+codes?\s*(?:\([^)]*\))?\s*[:：]?\s*$/iu.test(polos) || /^[^\p{L}\p{N}]*fully\s+(?:claimed|redeemed|used)\s*[:：]?\s*$/iu.test(polos)) { daftarMati = true; continue; }
    if (daftarMati) {
      const t = token(polos);
      if (polos && t.length && !/\b(?:new|active|working|current|latest)\b/i.test(polos)) { catat(polos, true); continue; }
      if (polos) daftarMati = false;
    }
    // "The following codes have expired:" + daftar di bawahnya.
    if (/[:：][*_\s]*$/.test(baris) && /\bcodes\b/i.test(polos) && KATA_MATI.test(polos) && !token(polos).some((k) => jelasLepas(k))) { daftarMati = true; continue; }
    // Per kalimat: "SANTA25 has expired. New code: SANTA26".
    const sisa = baris.split(/(?<=[!?。！？]|[^\d\s][.])\s+/).filter((kal) => {
      if (KODE_TOKO.test(kal) && token(kal).some((k) => jelasKode(k))) { for (const k of token(kal)) if (jelasLepas(k)) toko.add(k); return false; }
      return true;
    }).map((kal) => {
      // "Creator codes such as ROVERCAST", "error code `LOGIN_4012`": bukan kode hadiah.
      if (/\bother-id\b/.test(kal)) {
        const p = tanpaFormat(kal);
        for (const [, k] of p.matchAll(new RegExp(`\\bother-id\\b[\\s:："'“‘(]*(?:(?:such\\s+as|like|is|e\\.g\\.|named?|called)\\s+)?["'“‘(]*(${KODE})`, "g"))) if (jelasKode(rapikan(k))) toko.add(rapikan(k));
        if (!/\b(?:codes?|redeem\w*)\b/i.test(p)) { for (const k of token(p)) if (jelasKode(k)) toko.add(k); return " "; }
      }
      const polosK = KATA_MATI.test(kal) ? kal : tanpaFormat(kal);
      const m = polosK.match(KATA_MATI);
      if (!m || SYARAT.test(polosK.replace(KATA_MATI, ""))) return kal;
      // Yang mati = kode DI DEPAN "has expired" (sejak "but"/";" terakhir); selebihnya tetap
      // dibaca: "SANTA25 has expired, but SANTA26 is still active".
      const depan = polosK.slice(0, m.index), belakang = polosK.slice(m.index + m[0].length);
      const balikan = [...depan.matchAll(/;|\b(?:but|while|whereas|however|although|though|so)\b/gi)].at(-1);
      const potong = balikan ? balikan.index + balikan[0].length : 0;
      if (token(tanpaFormat(depan.slice(potong))).some((k) => jelasKode(k))) { catat(tanpaFormat(depan.slice(potong)), true); return `${depan.slice(0, potong)} ${belakang}`; }
      const stop = belakang.search(/;|[,.]?\s*\b(?:but|while|however|use|try|instead|new|here)\b/i);
      catat(tanpaFormat(stop < 0 ? belakang : belakang.slice(0, stop)), true);
      return stop < 0 ? depan : `${depan} ${belakang.slice(stop)}`;
    });
    keluar.push(sisa.join(" "));
  }
  return { s: keluar.join("\n"), mati: [...mati], toko: [...toko] };
}

/** Sebaris hadiah tanpa label: jumlah + nama barang ("x80 Gems", "500 Coins", "Astrite ×100"). */
const butirPolos = (l) => l.length <= 60 && HADIAH.test(l)
  && (/^[^\p{L}\p{N}]*(?:[x×]\s?\d[\d.,]*[KM]?|\d[\d.,]*[KM]?\s*[x×]?)\s+\p{L}/iu.test(l) || /\p{L}[^\n]*\s[x×]\s?\d[\d.,]*[KM]?$/iu.test(l))
  && !/\b(?:codes?|likes?|visits?|members?|followers?|players?|days?|hours?|minutes?|until|valid|expires?|events?|weekends?|updates?|new|maps?|when|if|chance|rates?|off|damage|buff\w*|nerf\w*|increased?|fix\w*)\b/i.test(l);

/**
 * Baris ini butir daftar, dan baris berikutnya butir sejajar bertanda sama? "-NEW CODES" di antara
 * "-EGG DROPS" dan "-BOOSTS" (event Jump to Animals, 19 Des 2026) adalah isi promosi, bukan judul
 * daftar kode; BOOSTS sempat terbaca sebagai kode. Judul yang kodenya menjorok atau bertanda lain
 * ("• Codes" lalu "  - ABC123") tetap judul. Murni.
 */
const TANDA_BUTIR = /^(\s*)([*•▸►–—-])\s*(?=[\p{L}\p{N}\p{Extended_Pictographic}])/u;
export function butirSejajar(baris, i) {
  const a = TANDA_BUTIR.exec(baris[i] ?? ""), b = a && TANDA_BUTIR.exec(baris.slice(i + 1).find((l) => l.trim()) ?? "");
  return !!b && a[1].length === b[1].length && a[2] === b[2];
}

/**
 * Hadiah berlabel di bawah kode: "Rewards: 500 Gems, 3 Keys", "Rewards:" + daftar
 * berpoin/baris polos, "You'll get: …". Berhenti di baris yang menyebut kode lain.
 */
function hadiahBlok(baris, i, kodeLain = []) {
  for (let j = i + 1, isi = 0; j < baris.length && isi < 4; j++) {
    if (kodeLain.some((k) => baris[j].includes(k))) return null;
    const l = tanpaFormat(baris[j]).replace(/<a?:\w+:\d+>/g, "").trim();
    if (!l) continue;
    isi++;
    if (/\bcodes?\b/i.test(l) && !/^[^\p{L}]*(?:code\s+)?rewards?\b/iu.test(l)) return null;
    // "Coupon 1: KODE" lalu "┗ Rare Hammer Box x5".
    if (/^[┗└↳]/.test(l) && isi === 1 && (/[×x]\s?\d/i.test(l) || (/\d/.test(l) && HADIAH.test(l))) && !/\b(?:until|valid|expires?)\b/i.test(l)) return rapikan(l.replace(/^[┗└↳]\s*/, ""));
    const m = l.match(/^[^\p{L}\p{N}]*(?:(?:it|they|this(?:\s+code)?|code|your|the)\s+)?(?:rewards?|contents?|includes?|contains?|grants?|loot|prizes?|you(?:['’]ll|\s+will|\s+can)?\s+(?:get|receive)|gives?(?:\s+you)?)\s*(?:list|include|are|is)?\s*[\]】)]?\s*[:：]?\s*(.*)$/iu);
    // Hadiah TEPAT di bawah kode tanpa label: "Code: FROST26" / "x80 Gems" / "x3 Keys".
    if (!m && j === i + 1 && butirPolos(l)) {
      const daftar = [];
      for (let k = j; k < baris.length && daftar.length < 10; k++) {
        const b = tanpaFormat(baris[k]).replace(/<a?:\w+:\d+>/g, "").trim();
        if (!butirPolos(b) || kodeLain.some((x) => b.includes(x))) break;
        daftar.push(rapikan(b.replace(/^(?:[\p{Extended_Pictographic}\uFE0F\u200D]|[•·▸►>*+-])+\s*/u, "")));
      }
      return daftar.join(", ");
    }
    if (!m) continue;
    const sebaris = rapikan(m[1]).replace(/[!.\s]+$/, "");
    if (sebaris && (/\d/.test(sebaris) || HADIAH.test(sebaris)) && !HADIAH_KOSONG.test(sebaris)) return potongHadiah(sebaris);
    if (sebaris) return null;
    const butir = [];
    for (let k = j + 1; k < baris.length && butir.length < 12; k++) {
      const b = rapikan(tanpaFormat(baris[k]).replace(/<a?:\w+:\d+>/g, "").trim().replace(/^(?:[\p{Extended_Pictographic}\uFE0F\u200D]|[•·▸►>\-*+]|\d{1,2}[.)](?=\s))+\s*/u, ""));
      if (!b) { if (butir.length) break; continue; }
      if (b.length > 70 || /\bcodes?\b|\bvalid\b|\bexpires?\b|\buntil\b|https?:/i.test(b)) break;
      butir.push(b);
    }
    return butir.some((b) => /\d/.test(b)) ? butir.join(", ") : null;
  }
  return null;
}

// "Official Store: https://store.centurygames.com/wos?code=636b53121e" = kode afiliasi toko. Di bawah "Gift code: HappyXmas26"
// ia ikut terbaca dan tayang sebagai kode aktif (Whiteout Survival, 25 Des 2026), jadi ekor tautan toko dibuang sebelum dibaca.
const TAUTAN_TOKO = /(https?:\/\/(?:(?:store|shop|pay)\.|[^\s/?)>\]]+\/(?:store|shop|pay)\b)[^\s?)>\]]*)\?[^\s)>\]]*/gi;
export function kodeDariPengumuman(teks, { asal = "", waktu = null } = {}) {
  const siap = siapkanTeks(teks, asal);
  siap.s = siap.s.replace(TAUTAN_TOKO, "$1");
  const bahasa = siap.bahasa;
  const semuaLamaMati = MATI_SEMUA.test(siap.s);
  const dipisah = pisahMati(siap.s), { mati, toko } = dipisah;
  const kolom = barisKolom(dipisah.s), s = kolom.s;
  // Isi TAUTAN tak dihitung: postingan Facebook Whiteout Survival yang dicerminkan
  // ke #social_media_feed selalu ditutup "Official Store: …/wos?code=636b53121e"
  // (kode afiliasi toko) — dulu membuat tiap postingan bergambar dibaca OCR lalu
  // membuka alarm cek-kode palsu (issue #4, 17 Des 2026). Kode di tautan
  // penukaran resmi tetap dibaca aturan d) di bawah.
  // Dihitung dari teks UTUH: kalimat kode matinya sudah disingkirkan dari `s`.
  const tabelKode = [...s.matchAll(new RegExp(`^[^\\p{L}\\p{N}\\n]*(${KODE})[^\\S\\n]*[|｜][^\\S\\n]*([^|｜\\n]*\\d[^|｜\\n]*)[|｜][^\\n]*\\b(?:until|valid|expires?|ends?)\\b`, "gmu"))].filter((m) => jelasLepas(rapikan(m[1])));
  const MASUKKAN = new RegExp(`\\b(?:[Ee]nter|[Rr]edeem|[Uu]se|[Tt]ype|[Cc]laim)\\s+[*_\`"“'‘]*\\s?([A-Z0-9][A-Z0-9_-]{6,})(?![A-Za-z0-9])[^\\n]*`, "g");
  const ketik = [...s.matchAll(MASUKKAN)].filter((m) => jelasLepas(rapikan(m[1])) && !KATA_HADIAH.test(m[1]) && (/\d\s*\p{L}|\p{L}\s*[×x]\s?\d/u.test(m[0].slice(m[0].indexOf(m[1]) + m[1].length)) || /\d[\d.,]*\s+\p{L}{3,}/u.test(s.slice(Math.max(0, m.index - 160), m.index)) || /\b(?:menu|settings?|window|redemption|exchange|akun|account|einstellungen|paramètres|ajustes|ventana)\b/i.test(m[0])));
  const konteks = tabelKode.length > 0 || kolom.kode.length > 0 || ketik.length > 0 || KONTEKS.test(siap.s.replace(/https?:\/\/\S+/g, " ")) || KONTEKS.test(asal) || /gift/i.test(asal);
  const hasil = [];
  const tambah = (code, reward = null, { angka = false, pendek = false } = {}) => {
    const k = rapikan(code);
    if (!layak(k, { angka, pendek }) || bukanKode(k) || (MENU.has(k.toLowerCase()) && k !== k.toUpperCase())) return;
    if (mati.some((x) => x.toLowerCase() === k.toLowerCase()) || toko.some((x) => x.toLowerCase() === k.toLowerCase())) return;
    const ada = hasil.find((h) => h.code.toLowerCase() === k.toLowerCase());
    if (ada) { ada.reward ??= reward ? rapikan(tanpaFormat(reward)) || null : null; return; }
    // Hadiah tanpa tanda format Discord; kata-katanya verbatim.
    const h = reward ? rapikan(tanpaFormat(reward)) : null;
    hasil.push({ code: k, reward: h || null, endsAt: null });
  };
  // "📦 STORMSYNDROME | Clear Drop ×60 | until Dec 24" — kode | hadiah | masa berlaku.
  for (const m of tabelKode) tambah(m[1], m[2].trim());
  for (const m of kolom.kode) tambah(m.code, m.reward);
  for (const m of ketik) tambah(m[1], hadiahKalimat(m[0], rapikan(m[1])));
  if (konteks) {
    const baris = s.split("\n");
    // Daftar di bawah judul "NEW CODES" (Volleyball Legends, tiap Sabtu):
    // "UPDATE_100 = 5 Lucky Style Spins", "MVP = 5 Lucky Ability Spin". Di dalam
    // daftar ini kode HURUF BESAR pendek (MVP, JINX) diterima bila hadiahnya jelas.
    // Juga "`TripleSpeed` ▯ 3x Speed (1 hour 30 minutes)" (Steal an Anime Pack: kode
    // ber-backtick, simbol pemisah, hadiah) — boleh didahului kalimat pengantar
    // ("These codes will be available as soon as Update 5 goes live!"); baris "↳ …"
    // melanjutkan hadiah kode di atasnya.
    let daftar = false, dapatDaftar = 0, pengantar = 0;
    for (let i = 0; i < baris.length; i++) {
      const l = baris[i].trim();
      const bersih = tanpaFormat(l).trim();
      // T) tabel "Coupon Code / Reward": satu baris kode, satu baris hadiah, berselang
      //    (7DS Origin, semua bahasa). Kodenya kadang kata huruf kecil ("kingforest").
      if (/^[^\p{L}\p{N}]*(?:[\p{L}]+\s+){0,2}codes?\s*(?:\/|\||&|and|,)\s*rewards?[^\p{L}\p{N}]*$/iu.test(bersih)) {
        let j = i + 1, n = 0;
        while (j < baris.length) {
          if (!baris[j].trim()) { if (n) break; j++; continue; }
          const k = rapikan(tanpaFormat(baris[j]).trim().replace(/^[^\p{L}\p{N}]+/u, ""));
          if (!new RegExp(`^${KODE}$`).test(k) || MENU.has(k.toLowerCase())) break;
          const h = tanpaFormat(baris[j + 1] ?? "").trim();
          const berhadiah = h && !new RegExp(`^${KODE}$`).test(h);
          tambah(k, berhadiah ? h : null);
          n++; j += berhadiah ? 2 : 1;
        }
        if (n) { i = j - 1; continue; }
      }
      if (/^[^\p{L}\p{N}]*(?:new|active|current|working|latest|all|exclusive|special|bonus|secret|free)?\s*(?:redeem\s+|redemption\s+|promo\s+)?codes?\s*[^\p{L}\p{N}]*$/iu.test(bersih.replace(/\s*[(（][^()（）]{1,30}[)）]\s*[:：]?\s*$/, "")) && !butirSejajar(baris, i)) { // "Active Codes (level 10+)"
        daftar = true;
        dapatDaftar = 0;
        pengantar = 0;
      } else if (daftar) {
        if (!bersih) {
          if (dapatDaftar) daftar = false;
          continue;
        }
        // "SUNGODVSDRAGON | Level 10", "\"SOULSOCIETY\" | Level 40" (Anime Crusaders X #update-logs, Jan 2026):
        // di kanan garis cuma syarat level, jadi tak ada hadiah yang dicatat. Tanda kutipnya boleh hilang satu.
        const lv = bersih.match(new RegExp(`^[•\\-*·▸►➤▹\\s]*["“”'‘’]?(${KODE})["“”'‘’]?\\s*[|｜]\\s*(?:level|lvl|lv)\\.?\\s*\\d+\\+?\\s*$`, "iu"));
        if (lv && !MENU.has(lv[1].toLowerCase())) { tambah(lv[1], null, { pendek: true }); dapatDaftar++; continue; }
        // "* CODE - HERO" di bawah judul "NEW CODE" (100 Days At Sea, Jul 2026).
        const kd = bersih.match(new RegExp(`^[•\\-*·▸►➤▹\\s]*codes?\\s*[-–—]\\s*["“”]?(${KODE})["“”]?$`, "iu"));
        if (kd && /^[A-Z0-9_!]{4,}$/.test(kd[1]) && !MENU.has(kd[1].toLowerCase())) { tambah(kd[1]); dapatDaftar++; continue; }
        const d = bersih.replace(/((?:[=:–—-]+>?|[→➜➡⇒»:])\s+)rewards?\s*:\s*/iu, "$1").match(new RegExp(`^[•\\-*·▸►➤▹\\s]*(${KODE})\\s*(?:\\s[=:–—-]+>?|[→➜➡⇒»:])\\s+(.+)$`, "u"));
        // Berpanah atau bergaris bawah/berangka boleh huruf kecil ("titan_xmas → Santa Titan Skin").
        const tegasD = d && (HADIAH.test(d[2]) || (/[→➜➡⇒»]/.test(bersih) && (/[\d_]/.test(d[1]) || /^[A-Z0-9_!]{5,}$/.test(d[1]))));
        // Huruf campur ("NewAura: 10 trait rerolls", Case Simulator RNG 19 Des 2026) juga jelas kode di
        // dalam daftar. Kata biasa ("Thanksgiving: 5 Spins") hanya bila daftarnya sudah memuat kode yang
        // jelas dan hadiahnya diawali jumlah.
        const kataD = d && dapatDaftar > 0 && /^[A-Z][a-z]{4,}$/.test(d[1]) && /^\d/.test(d[2]) && !KATA_BIASA.has(d[1].toLowerCase());
        if (d && tegasD && (/^[A-Z0-9][A-Z0-9_!.\-]*$/.test(d[1]) || /[\d_]/.test(d[1]) || /[a-z][A-Z]/.test(d[1]) || kataD) && !/^\d+(?:[.,]\d+)?[a-z]{0,3}$/i.test(d[1]) && !MENU.has(d[1].toLowerCase()) && !(KAPITAL_UMUM.has(d[1].toLowerCase()) && !HADIAH.test(d[2]))) {
          tambah(d[1], d[2], { pendek: true });
          dapatDaftar++;
          continue;
        }
        // `KODE` + simbol pemisah apa pun (emoji khusus → ◆) + hadiah.
        const bt = l.replace(/<a?:\w+:\d+>/g, " ◆ ").match(new RegExp(`^[•\\-*·▸►\\s]*\`(${KODE})\`\\s*(?:[^\\p{L}\\p{N}\\s\`(]{1,4}\\s*)?(\\S.*)$`, "u"));
        if (bt && layak(rapikan(bt[1]))) {
          // AoTR "New code" lalu "`LIKES1M500K` for 300 Spins + … (Expires in 10D)": "for" dan
          // keterangan masa berlaku dalam kurung bukan bagian hadiah.
          tambah(bt[1], tanpaFormat(bt[2]).trim().replace(/^for\s+/i, "").replace(/\s*\(\s*(?:expires?|valid|available|only|permanent|never)\b[^)]*\)/gi, "").trim());
          dapatDaftar++;
          continue;
        }
        // Baris kode polos ("- FIRSTCODEEVER", "# SPOOKYSEASON") di bawah judul "CODES".
        const polosD = bersih.replace(/^#{1,3}\s+/, "").match(new RegExp(`^[•\\-*·▸►\\s]*(${KODE})$`, "u"));
        if (polosD && jelasKode(rapikan(polosD[1]))) {
          tambah(polosD[1]);
          dapatDaftar++;
          continue;
        }
        const lanjut = bersih.match(/^[↳└⤷]\s*(.+)$/u);
        if (lanjut && dapatDaftar) {
          const akhir = hasil.at(-1);
          if (akhir) akhir.reward = akhir.reward ? `${akhir.reward}; ${rapikan(lanjut[1])}` : rapikan(lanjut[1]);
          continue;
        }
        if (dapatDaftar || ++pengantar > 3) daftar = false;
      }
      // a) "Code: X" (boleh diawali emoji/simbol), hadiah sesudah " - " bila ada.
      //    "RC: 0TP747VVER" (Tears of Themis: RC = redemption code) — hadiahnya di
      //    baris SEBELUMNYA ("Day 2: S-Chip ×80, Oracle of Justice III ×30").
      // Mention di depan baris ("<@&peran> New Code: X", ACX @Code Campers) diabaikan.
      // Juga sesudah kalimat pembuka di baris yang sama ("Fixed hill spots in Culling
      // Games map. New Code: **NoHillsBugFixed** (only in new servers)").
      const la = l.replace(/^(?:\s*(?:<@[!&]?\d+>|@everyone|@here))+\s*/, "").replace(/^[^\n]*?[.!?]\s+(?=(?:new\s+|gift\s+|redeem\s+)?codes?\s*[:：])/i, "");
      // TLoN: "Preview Gift Code: **DELPHIN**", "Gift Code for All Adventurers: SUNRISE" —
      // ≤2 kata di depan "gift/redeem code" dan "for <siapa>" sebelum titik dua.
      // Tears of Themis JP/KR: "交換コード: TQR1LHVMAJ", "리딤코드: TQR1LHVMAJ".
      const a = la.match(new RegExp(`^[^\\p{L}\\p{N}]*(?:[^\\x00-\\x7F\\n:：]{1,14}\\s*(?=code))?(?:(?:(?:[\\p{L}'’-]+\\s+){0,2}(?:gift|redeem|redemption)\\s*|new\\s*|free\\s*)?codes?!?(?:\\s+for\\s+(?:all\\s+)?(?:our\\s+)?\\p{L}+)?|rc|交換コード|리딤코드)\\s*[:：]\\s*[*_\`"“'‘\\s]*(${KODE})\\s*[*_\`"”'’]*(?:\\s+[-–—]\\s+(.+)|\\s+for\\s+(.+)|\\s*\\([^)]*\\))?(?:\\s*(?:<@[!&]?\\d+>|<#\\d+>|@[\\p{L}\\p{N}][^\\n]*|<a?:\\w+:\\d+>|[\\p{Extended_Pictographic}\\uFE0F\\u200D]))*\\s*$`, "iu"));
      if (a) {
        // "Reward: …" atau "Redeem it for **1 Ghost Key** and **250 candy**. Go flip…" (Huss Valley).
        const lanjut = /^rewards?\s*[:：]/i.test(baris[i + 1] ?? "") ? baris[i + 1].replace(/^rewards?\s*[:：]\s*/i, "")
          : (tanpaFormat(baris[i + 1] ?? "").match(/^\s*(?:(?:redeem|use)\s+(?:it|this(?:\s+code)?)|(?:new\s+)?code)\s+for\s+(.+)$/i)?.[1] ?? null);
        const kurungA = tanpaFormat(la).slice(tanpaFormat(la).indexOf(rapikan(a[1])) + rapikan(a[1]).length).match(/^\s*[(\[]\s*([^)\]]+)[)\]]/)?.[1];
        const hadiahKurung = kurungA && bukanKeterangan(kurungA) ? bersihHadiah(kurungA) : null;
        const atas = (baris[i - 1] ?? "").trim();
        // Hadiah beraksara Jepang/Korea tak dipakai: situs dwibahasa ID/EN, dan
        // pengumuman globalnya menyusul dengan nama item resmi bahasa Inggris.
        const dariAtas = /[×✕]\s?\d|\sx\d/i.test(atas) && !/\bcodes?\b/i.test(atas) && !/[\u3040-\u30ff\uac00-\ud7af]/.test(atas) && atas.length < 120
          ? atas.replace(/^[^\p{L}\p{N}]*(?:day\s*\d+\s*[:：]\s*)?/iu, "") : null;
        // "CODE: **SPOILER** FOR SECRET DEV PLANE", "CODE: RAMBO for 50k - congrats to …" (Driving Empire).
        const untukA = a[3] ? potongHadiah(a[3]).replace(/^(?:the|an?)\s+/i, "").replace(/[!.:\s*_]+$/, "").replace(/[^\p{L}\p{N})$]+$/gu, "") : null;
        tambah(a[1], a[2] ?? (untukA || null) ?? hadiahKurung ?? (lanjut ? potongHadiah(lanjut).replace(/[!.:\s*_]+$/, "") : null) ?? dariAtas ?? butirLangsung(baris, i) ?? hadiahBlok(baris, i));
        continue;
      }
      // f) baris judul yang menyebut kode dan diakhiri ":" ("The redemption codes
      //    for this special program are:"), lalu SATU KODE PER BARIS sampai baris
      //    pertama yang bukan kode. Hanya bentuk yang jelas kode (ada angka/kapital).
      //    Tweet Infinity Nikki: "🎂 *Redeem Code 2:*" lalu kodenya, lalu
      //    "Reward: Diamond 126" — baris hadiah tepat sesudah kode ikut diambil.
      //    TLoN: kalimat yang menyebut kode diakhiri panah ke bawah ("…redeem code
      //    for all the inconveniences caused. 👇", "Unlimited this time!👇"), atau
      //    baris kodenya diawali panah ("Also, a redeem code for this season! 🌙" lalu
      //    "👉 TalesBND").
      const panahBawah = /\bcodes?\b[^\n]*(?:\u{1F447}|\u2B07|\u2935)[\uFE0F\p{Extended_Pictographic}\s]*$/iu.test(l);
      const panahKanan = /\bcodes?\b/i.test(l) && /^\s*(?:\u{1F449}|\u27A1\uFE0F?|→)\s*\S/u.test(baris.slice(i + 1).find((b) => b.trim()) ?? "");
      if (/\bcodes?\b[^:]*:[*_\s]*$/i.test(l) || panahBawah || panahKanan) {
        let j = i + 1, dapat = 0;
        while (j < baris.length) {
          // "• KODE", "1. 「KODE」" (NIKKE: "Redemption Code:" lalu daftar bernomor)
          const x = rapikan(baris[j].trim().replace(/^#{1,3}\s+/, "").replace(/^(?:[\p{Extended_Pictographic}\uFE0F\u200D]|→)+\s*/u, "").replace(/^[•\-*·▸►\s]+/, "").replace(/^\d{1,2}[.)]\s*/, ""));
          if (!x) { j++; continue; }
          // Baris judul berikutnya ("**Note:**", "Notes:") = daftar kode selesai.
          if (/[:：][*_\s]*$/.test(baris[j].trim())) break;
          // Kode huruf kecil biasa (Guardian Tales "**specialxmastream**") hanya
          // bila barisnya ditebalkan / di dalam `backtick` — tanda kode.
          const tegas = /^(\*\*|__|`)[^*_`\s]+\1$/.test(baris[j].trim());
          if (!new RegExp(`^${KODE}$`).test(x) || !(jelasKode(x) || tegas)) {
            // Kode BERTANDA di awal baris + keterangan (ACX: "\"Thanksfor12kFromAlan\" 35 rrs
            // ( Newest code )", "**WEEKENDEVENTEARLY** if you haven't already!") — hadiah
            // hanya bila keterangannya menyebut item/angka.
            const awal = baris[j].trim().replace(/^[•·▸►-]\s+/, "").match(new RegExp(`^(?:\\*\\*|__|\`|["“'‘])(${KODE})(?:\\*\\*|__|\`|["”'’])\\s+(.+)$`));
            // Beberapa kode sebaris ('"UPDATE1!" | "10KLIKES!"') → biar aturan kutip (h) yang baca.
            if (!awal || (bahasa !== "en" && !HADIAH.test(awal[2]) && !/\d/.test(awal[2])) || !layak(rapikan(awal[1])) || /^[|,;/]/.test(awal[2]) || /["“][^"”\s]{3,}["”]/.test(awal[2])) break;
            // Keterangan masa berlaku dalam kurung ("(Expires in about 24hrs)") bukan hadiah.
            // Simbol pemisah di depan ("`HappyThanksGiving` ➜ …") dibuang.
            const sisa = awal[2].replace(/<a?:\w+:\d+>/g, " ").replace(/^\s*[^\p{L}\p{N}\s("“'‘*_]{1,4}\s*/u, "").replace(/^for\s+/i, "")
              .replace(/\(\s*(?:expires?|valid|available|only|permanent|never)[^)]*\)/gi, "").trim();
            tambah(awal[1], HADIAH.test(sisa) || /\d/.test(sisa) ? potongHadiah(sisa) : null);
            dapat++;
            if (daftar) dapatDaftar++; // baris "↳ …" sesudahnya melanjutkan hadiah (aturan daftar)
            j++;
            continue;
          }
          const hadiah = tanpaFormat(baris[j + 1] ?? "").trim().match(/^rewards?\s*[:：]\s*(.+)$/i);
          tambah(x, hadiah?.[1] ?? null);
          dapat++;
          j += hadiah ? 2 : 1;
        }
        // Satu kode di bawah "here's a code for free gems:" → hadiahnya frasa itu.
        const untuk = tanpaFormat(l).match(/\bcodes?\s+for\s+(?:some\s+|an?\s+)?(.+?)\s*:[*_\s]*$/i);
        if (dapat === 1 && untuk && HADIAH.test(untuk[1])) { const h = hasil.at(-1); if (h && !h.reward) h.reward = rapikan(untuk[1]); }
        // Hanya bila sungguh ada kode: "…redeem code MADETOSUFFER to receive:" lalu
        // daftar hadiah juga diakhiri ":" — biarkan aturan lain membacanya.
        if (dapat) { i = j - 1; continue; }
      }
      // g) kode dalam kurung siku di kalimat yang menyebut kode (tweet Wuthering
      //    Waves: "redemption codes for …: [NEWFEDERATION], [CHAPTEROFTHEYEAR],
      //    and [MECHREADY], valid until …"). Bukan tautan markdown [teks](url).
      if (/\bcodes?\b/i.test(l)) {
        // "[30M]"/"[1H]" (durasi potion AoTR) bukan kode — tanpa layak() baris "Use code
        // `WEBSITE` for … [30M]" terlewati aturan lain.
        const kurung = [...l.matchAll(new RegExp(`\\[(${KODE})\\](?!\\()`, "g"))].map((x) => x[1]).filter((x) => jelasKode(rapikan(x)) && layak(rapikan(x)));
        if (kurung.length) { for (const x of kurung) tambah(x); continue; }
      }
      // k) label + DAFTAR dalam satu baris: "Use code: 8KLikes, 2MVisits , LikeTheObby",
      //    "Codes: MARIO, ICICLE, ROFL, RIZZ". Semua butir harus satu kata berbentuk kode.
      {
        const dft = tanpaFormat(l).match(/\bcodes?\b(?:\s+\p{L}+){0,3}\s*[:：]\s*(.+?)\s*$/iu)?.[1].replace(/[.!\p{Extended_Pictographic}\uFE0F\s]+$/u, (x) => (/^!$/.test(x) ? x : ""));
        const butir = dft?.split(/\s*(?:,|，|、|;|\||·|•|\s\/\s|&|\band\b|\bor\b)\s*/i).map((x) => rapikan(x)).filter(Boolean) ?? [];
        const sah = (x) => new RegExp(`^${KODE}$`).test(x) && !MENU.has(x.toLowerCase()) && !KATA_HADIAH.test(x) && !bukanKode(x, { lepas: true }) && !BUKAN_KODE.has(x.toLowerCase());
        if (butir.length >= 2 && butir.length <= 20 && butir.every(sah) && butir.some((x) => jelasLepas(x)) && butir.every((x) => jelasLepas(x) || /^[A-Z0-9]{3,}$/.test(x) || butir.filter((y) => jelasLepas(y)).length >= butir.length / 2)) {
          for (const x of butir) tambah(x, null, { pendek: true });
          continue;
        }
      }
      // e) kalimat "Redeem KODE to claim your HADIAH!" / "Use code KODE for HADIAH" /
      //    "USE CODE: KODE for HADIAH!".
      //    Hadiah = frasa sesudah claim/get/receive, verbatim, tanpa tanda seru.
      //    Juga "enter the coupon code '777INFINITE' to get 100 Super Awakening Coins" (tweet 7DS).
      //    Guardian Tales: "Claim \"GTBF2025\" to receive 10 Summon Controllers …".
      const e = l.match(new RegExp(`\\b(?:redeem|use|enter|claim)(?:\\s+the)?(?:\\s+(?:coupon|gift|redemption|promo)?\\s*codes?)?\\s*[:：]?\\s+(?:the\\s+)?(?:code\\s+)?[*_\`"“'‘]*(${KODE})[*_\`"”'’]*(?:\\s+codes?)?\\s+(to|for|and)\\b\\s*(.*)$`, "i"));
      // Kata biasa ("Judgment") diterima bila berkutip/bertanda: 'Redeem the "Judgment"
      // code for …', Evade "use the code `iloveevadewinterupdate` for 20 points".
      const depan = e ? e[0].slice(0, e[0].indexOf(e[1])) : "";
      const berkutip = e && /(?:["“'‘`]|\*\*|__)$/.test(depan) && (/\bcodes?\b/i.test(depan) || /^[^A-Za-z]*\s*codes?\b/i.test(l.slice(l.indexOf(e[1]) + e[1].length)) || /^(?:redeem|claim)/i.test(e[0]));
      // Sesudah kata "code" + "for <hadiah>": kode angka (Evade "use code 901 for even
      // more points") dan kata huruf kecil polos ("use the code evadethebirthdayboy
      // for some points") — hanya bila sisa kalimatnya memang menyebut hadiah.
      const kataKode = e && /\bcodes?\s*[:：]?\s*$/i.test(depan) && /^for$/i.test(e[2]) && (HADIAH.test(e[3]) || /\d/.test(e[3]));
      const angka = kataKode && /^\d{3,10}$/.test(e[1]);
      const polos = kataKode && new RegExp(`^[a-z][a-z0-9_]{5,${KODE_MAKS - 1}}$`, "i").test(e[1]) && !KATA_BIASA.has(e[1].toLowerCase()) && !BUKAN_KODE.has(e[1].toLowerCase());
      // Dua kode sekaligus: "use codes `indebt` and `indebt2` for 30 points and 1000
      // tokens" — hadiah dibagi berurutan bila jumlah bagiannya sama (RoCodes/Den:
      // indebt = 30 Points, indebt2 = 1000 Tokens); "… for 50 gems each" = untuk
      // keduanya; selain itu tanpa hadiah.
      const dua = e && /^and$/i.test(e[2]) && e[3].match(new RegExp(`^[*_\`"“'‘]*(${KODE})[*_\`"”'’]*\\s+(?:to|for)\\b\\s*(.*)$`, "i"));
      if (dua && (berkutip || jelasKode(rapikan(e[1]))) && (/^[`"“'‘*_]/.test(e[3]) || jelasKode(rapikan(dua[1])))) {
        const h = rapikan(tanpaFormat(potongHadiah(dua[2]))).replace(/[!.:\s*_]+$/, "").replace(/[^\p{L}\p{N})]+$/gu, "");
        const bagian = h.split(/\s*(?:,|\band\b|&)\s*/).filter(Boolean);
        const tiap = /\beach\b/i.test(h) ? h.replace(/\s*\beach\b/i, "") : null;
        const sama = bagian.length === 2 && bagian.every((x) => /\d/.test(x));
        tambah(e[1], tiap ?? (sama ? bagian[0] : null));
        tambah(dua[1], tiap ?? (sama ? bagian[1] : null));
        continue;
      }
      if (e && (jelasKode(rapikan(e[1])) || /\d/.test(e[1]) || berkutip || polos)) {
        let hadiah = potongHadiah(e[3].replace(/\s*(?:<@[!&]?\d+>|@everyone|@here)[\s\S]*$/i, "")).replace(/^(?:(?:claim|get|rec(?:ei|ie)ve|unlock|earn)\s+)?(?:your\s+|a\s+|an\s+|the\s+)?(?:gift\s+of\s+)?/i, "").replace(/[!.:\s*_]+$/, "")
          .replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N})\]]+$/gu, ""); // ikon emoji di tepi ("🔹 S-Chip ×180 🔹"); "[30M]" utuh (AoTR)
        if (/^(?:claim|get|rec(?:ei|ie)ve|unlock|earn)$/i.test(hadiah) || HADIAH_KOSONG.test(hadiah)) hadiah = "";
        // 'Use code "85KLIKES" and LIKE the game to get 10,000 FREE time!' → hadiahnya sesudah "to get".
        if (/^and$/i.test(e[2])) hadiah = hadiahKalimat(l, rapikan(e[1])) ?? (/^(?:get|receive|claim|earn|unlock)\b/i.test(e[3]) ? hadiah : "");
        const induk = /^(?:\s{2,}|\s*◦)/.test(baris[i]) && /^\s*[-•*]\s+\S/.test(baris[i - 1] ?? "") ? rapikan(tanpaFormat(baris[i - 1]).trim().replace(/^[-•*]\s+/, "")) : null;
        tambah(e[1], hadiah || daftarHadiah(baris, i) || induk, { angka, pendek: berkutip });
        continue;
      }
      // e3) kode di AKHIR kalimat / sebelum tautan (Diablo Immortal): "to redeem the
      //     code HELLOBEYSME @Community Updates", "Redeem the Promocode ZERGRUSH at
      //     https://…" — hadiahnya daftar berpoin di bawahnya bila ada.
      {
        // Emoji sesudah kode boleh ("Use Code: **NEWACPEAKTHANKYOU**🦅", ACX).
        const e3 = l.match(new RegExp(`\\b(?:redeem|use|enter)\\s+(?:the\\s+)?(?:(?:promo|coupon|gift|redemption)\\s*)?codes?\\s*[:：]?\\s+[*_\`"“]*(${KODE})[*_\`"”]*(?=(?:\\s|<a?:\\w+:\\d+>|\\p{Extended_Pictographic}|\\uFE0F|\\u200D)*(?:<@|$|[.!,;]|at\\b|\\(\\s*(?:valid|expires?|available|only|ends?|until)\\b))`, "iu"));
        if (e3 && jelasKode(rapikan(e3[1]))) { const h3 = daftarHadiah(baris, i); tambah(e3[1], h3 && /\bcodes?\b/i.test(h3) ? null : h3); continue; }
      }
      // a3) hadiah DALAM KURUNG tepat sesudah kode (Practical Basketball #updates: "Added code
      //     **100M** (10K Coins, 50 Tickets, 3 2x Coin Tokens, and a free banner)"). Kurung
      //     keterangan berlaku ("(Valid until …)", "(expires in 3 days)") bukan hadiah.
      {
        const kh = tanpaFormat(l).match(new RegExp(`\\b(?:added|new|use|redeem)\\s+(?:the\\s+)?codes?\\s*[:：]?\\s*["“]?(${KODE})["”]?\\s*\\(((?!\\s*(?:valid|expires?|applied|available|only|ends?|until)\\b)[^)]*\\d[^)]*)\\)`, "i"));
        if (kh && jelasKode(rapikan(kh[1]))) { tambah(kh[1], rapikan(kh[2])); continue; }
      }
      // a2) "CODE GOBBLEGOBBLE FOR 10 TUNING KITS", "New code UWU for 75k!", "REMEMBER
      //     **CODE** **USA250** for the ROCKET CAR!" (Driving Empire) — tanpa titik dua:
      //     kode harus jelas (atau 3 huruf besar dengan hadiah berangka).
      {
        const a2 = tanpaFormat(l).match(new RegExp(`\\bcodes?\\s+["“]?(${KODE})["”]?\\s+for\\s+(.+)$`, "i"));
        if (a2) {
          const k2 = rapikan(a2[1]);
          const h2 = potongHadiah(a2[2]).replace(/^(?:the|an?)\s+/i, "").replace(/[!.:\s*_]+$/, "").replace(/[^\p{L}\p{N})$]+$/gu, "");
          const pendek = /^[A-Z0-9]{3}$/.test(k2) && /\d/.test(h2);
          if (jelasKode(k2) || pendek) { tambah(k2, h2 || null, { pendek }); continue; }
        }
      }
      // "2025 Driving Empire Snowball Bike (use code HAPPYXMAS)" — hadiahnya item itu.
      {
        const it = tanpaFormat(l).match(new RegExp(`^[^\\p{L}\\p{N}]*(.+?)\\s*\\(\\s*(?:use|redeem)\\s+(?:the\\s+)?code\\s*:?\\s*["“]?(${KODE})["”]?\\s*\\)`, "iu"));
        if (it && jelasKode(rapikan(it[2]))) { tambah(it[2], rapikan(it[1])); continue; }
      }
      // a4) TLoN: "Get into the Halloween spirit with our special dye code: **DYEWISP** 🕸️" —
      //     kode BERTANDA (tebal/backtick) tepat sesudah "code:" di akhir baris.
      {
        const a4 = l.match(new RegExp(`\\bcodes?\\s*[:：]\\s*(\\*\\*|__|\`)(${KODE})\\1[\\s\\p{Extended_Pictographic}\\uFE0F\\u200D]*$`, "iu"));
        if (a4 && layak(rapikan(a4[2]))) { tambah(a4[2], null); continue; }
      }
      // a5) TLoN: pesan DIBUKA kode tebal sendirian ("**BLKWHT**") lalu kalimat yang
      //     menyebut kode ("White and black dye code for you.").
      {
        const tebal = l.match(new RegExp(`^(\\*\\*|__|\`)(${KODE})\\1$`));
        if (tebal && baris.slice(0, i).every((b) => !b.trim()) && /\bcodes?\b/i.test(baris.slice(i + 1).find((b) => b.trim()) ?? "") && jelasKode(rapikan(tebal[2]))) { tambah(tebal[2], null); continue; }
      }
      // e5) "here's a code for some **free gems and coins:** `SPIKEIT`" (Huss Valley) —
      //     hadiah = frasa antara "code for" dan titik dua, bila menyebut item.
      {
        const e5 = tanpaFormat(l).match(new RegExp(`\\bcodes?\\s+for\\s+(?:some\\s+|an?\\s+)?([^:]{3,60}?)\\s*:\\s*["“]?(${KODE})["”]?(?=\\s|$)`, "i"));
        if (e5 && /`|\*\*/.test(l) && HADIAH.test(e5[1]) && layak(rapikan(e5[2]))) { tambah(e5[2], e5[1]); continue; }
      }
      // e4) hadiah langsung sesudah kode tanpa "for" (ACX: "USE CODE: **APOLOGIESGUYS**
      //     40 rerolls + gems") — hanya bila sesudah titik dua dan hadiahnya berangka.
      {
        const e4 = l.match(new RegExp(`\\b(?:redeem|use|enter)\\s+(?:the\\s+)?codes?\\s*[:：]\\s*[*_\`"“]*(${KODE})[*_\`"”]*\\s+(\\d.*)$`, "i"));
        if (e4 && jelasKode(rapikan(e4[1])) && HADIAH.test(e4[2])) { tambah(e4[1], potongHadiah(e4[2]).replace(/[!.:\s*_]+$/, "")); continue; }
      }
      // e2) "Redeem HBDVyn2026 Rewards>>" (Tears of Themis) — kode berangka/huruf campur saja.
      {
        const e2 = l.match(new RegExp(`\\bredeem\\s+[*_\`"“]*(${KODE})[*_\`"”]*\\s+rewards?\\b`, "i"));
        if (e2 && (/\d/.test(e2[1]) || /[a-z][A-Z]/.test(e2[1]))) { tambah(e2[1]); continue; }
      }
      // h) kode dalam "tanda kutip" (Guardian Tales: 'you can redeem the "GT5forever"
      //    code', 'share today: "nemesis"'). Bentuk jelas kode, atau barisnya
      //    menyebut "code" (kata biasa berkutip di kalimat lain tak diambil).
      {
        const kutip = [...tanpaFormat(l).matchAll(new RegExp(`(?<![\\p{L}\\p{N}])["“'‘]([^"”'’\\s]{4,${KODE_MAKS}})["”'’](?![\\p{L}\\p{N}])`, "gu"))].map((x) => rapikan(x[1]))
          .filter((x) => new RegExp(`^${KODE}$`).test(x) && !MENU.has(x.toLowerCase()) && ((jelasLepas(x) && ((/\bcodes?\b/i.test(l) && /\d/.test(x)) || new RegExp(`\\b(?:use|enter|redeem|type|claim)\\s+(?:the\\s+)?["“'‘]${x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "i").test(tanpaFormat(l)) || (/\bcodes?\b[^\n]*[:：!👇]\s*$/iu.test(baris.slice(0, i).reverse().find((y) => y.trim()) ?? "") && (!/\p{L}{2}/u.test(tanpaFormat(l).replace(/["“'‘][^"”'’\s]+["”'’]/g, " ")) || HADIAH.test(l))) || /^(?=.*\d)[A-Z0-9]{7,}$/.test(x))) || new RegExp(`\\bcodes?\\b(?:[^"“”\\n]{0,40}|[^"“”\\n]{0,120}[:：]\\s*)["“'‘]${x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}["”'’]|["“'‘]${x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}["”'’]\\s+(?:\\w+\\s+){0,2}codes?\\b`, "i").test(tanpaFormat(l))));
        if (kutip.length) { for (const x of kutip) tambah(x); continue; }
      }
      // b2) KODE BERTANDA di awal baris + "for <hadiah>" sesudah kalimat pengantar (AoTR:
      //     "Here's a free code to make up for it" lalu "`FREECODE4` for 100 Spins + 1 2x
      //     Luck Potion [30M] + … (Expires in 7 days)"). Hadiah harus berangka/kata hadiah.
      {
        const b2 = l.match(new RegExp(`^[•\\-*·▸►\\s]*(?:\`|\\*\\*|__)(${KODE})(?:\`|\\*\\*|__)\\s+for\\s+(.+)$`, "u"));
        const sisa = b2?.[2].replace(/\s*\(\s*(?:expires?|valid|available|only|permanent|never)\b[^)]*\)/gi, "").trim();
        if (b2 && layak(rapikan(b2[1])) && (HADIAH.test(sisa) || /\d/.test(sisa))) { tambah(b2[1], potongHadiah(sisa).replace(/[!.:\s*_]+$/, "")); continue; }
      }
      // b) "• KODE - hadiah" / "KODE - hadiah" (daftar kode di pengumuman update).
      const b = l.match(new RegExp(`^[•\\-*·▸►\\s]*[*_\`]*(${KODE})[*_\`]*\\s+[-–—:=➜→]\\s+(.+)$`, "u"));
      if (b && jelasLepas(rapikan(b[1])) && (HADIAH.test(b[2]) || /\d/.test(b[1]))) { tambah(b[1], b[2]); continue; }
      // n1) label + pemisah apa pun + satu kode atau DAFTAR ("Codes: A, B and C", "Code ➜ X",
      //     "The code is X", "Today's code – X (500 gems)").
      const polosL = tanpaFormat(l).replace(/<a?:\w+:\d+>|<@[!&]?\d+>|@(?:everyone|here)/g, " ");
      {
        const n1 = polosL.match(/\b(?:codes?|rc)\b[?!]?(?:\s+(?:for\s+)?(?:today|now|here|below|everyone|all(?:\s+\w+)?|you(?:\s+\w+)?|\d{1,2}|this\s+\w+))?(?:\s*\([^)\n]{1,40}\))?(?:\s*[^\x00-\x7F\p{Extended_Pictographic}\n:：]{1,12})?\s*(?:[:：=➜→➡▶►»|☞☛➤▷⇒\])}]+\s*[:：-]?|[-–—]+>?|\b(?:is|are)\b\s*[:：]?)\s*(?:now\s+|still\s+|just\s+)?(.+)$/iu);
        // "Gift Code of the month: **STAFFUP2026**", "code nuevo: X", "Codes from the stream: A, B":
        // kata lain di antara "code" dan titik dua → kodenya harus bertanda atau mengakhiri baris.
        const n0 = n1 ? null : polosL.match(/\bcodes?\b((?:\s+[\p{L}\d'’&.-]+){1,7})\s*[:：]\s*(.+)$/iu);
        const isiLabel = n1 ? n1[1] : n0 && new RegExp(`^[^\\p{L}\\p{N}]*(${KODE})[^\\p{L}\\p{N}]*(?:$|[(（,]|\\s[-–—]\\s)`, "u").test(n0[2]) ? n0[2] : null;
        if (isiLabel) {
          const potong = isiLabel.split(/\s*(?:,|，|、|;|；|\||\/|&|\+|·|•|\band\b|\bor\b)\s*/i).filter(Boolean);
          const dapat = [];
          for (const bagian of potong) {
            const m = bagian.replace(/^[^\p{L}\p{N}]+/u, "").match(new RegExp(`^(${KODE})(?=$|[\\s"”'’)!.,])\\s*(.*)$`, "u"));
            const k = m && rapikan(m[1]);
            const bertanda = m && new RegExp(`(?:\`|\\*\\*|__|["“'‘「])${m[1].replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`).test(l);
            if (!k || !(jelasLepas(k) || (bertanda && layak(k) && !MENU.has(k.toLowerCase())))) break;
            const h = m[2].match(/^["”'’)]*\s*(?:[-–—:=➜→(]+|for|gives?)\s*(.+?)\)?$/i)?.[1];
            dapat.push([k, h && (HADIAH.test(h) || /\d/.test(h)) && !/^\s*(?:valid|expires?|until|limited|first)\b/i.test(h) ? potongHadiah(h).replace(/[!.:\s*_]+$/, "") : null]);
            if (m[2] && !h) break;
          }
          if (dapat.length) { for (const [k, h] of dapat) tambah(k, (dapat.length === 1 ? hadiahKalimat(l, k) : null) ?? h ?? (dapat.length === 1 ? hadiahBlok(baris, i) : null)); continue; }
        }
      }
      // n2) "Use WINTER26 in-game", "Redeem **SANTA** now!", "WINTER26 is your code".
      {
        const n2 = l.match(new RegExp(`\\b(?:use|redeem|enter|claim|try|type)\\s+(?:in\\s+)?(?:(?:the|this|our|new|following)\\s+){0,3}(?:codes?\\s*[:：]?\\s*)?(\\*\\*|__|\`|["“'‘])?(${KODE})(?:\\*\\*|__|\`|["”'’])?(?=\\s*(?:$|[.!,;)(–—-]|\\p{Extended_Pictographic}|\\b(?:in|at|now|instead|today|before|by|on|via|when|until|within|here|from|during|as|with)\\b))`, "iu"))
          ?? l.match(new RegExp(`()(${KODE})[*_\`"”'’]*\\s+(?:is|as)\\s+(?:the|your|a|our)\\s+(?:\\w+\\s+){0,2}code\\b`, "iu"));
        if (n2) {
          const k = rapikan(n2[2]);
          // Nama hari raya pun kode bila ditandai ("Redeem **THANKSGIVING** for free rewards").
          if ((jelasLepas(k) || (n2[1] && jelasKode(k) && /^[A-Z0-9_!]{6,}$/.test(k) && /\b(?:redeem|code)/i.test(n2[0]))) && (/\d/.test(k) || n2[1] || /\bcodes?\b/i.test(l))) { tambah(k, hadiahBlok(baris, i)); continue; }
        }
      }
      // n4) "code KODE …" di tengah kalimat tanpa titik dua ("El código BOSQUEOSCURO está …",
      //     "The code **SNOWDAY** is live!"): kata tepat sesudah "code" dan jelas kode.
      {
        const n4 = [...l.matchAll(new RegExp(`\\bcodes?\\s+(\\*\\*|__|\`|["“'‘])?(${KODE})(?:\\*\\*|__|\`|["”'’])?(?![\\p{L}\\p{N}])`, "giu"))].map((m) => [rapikan(m[2]), m[1]]).filter(([k, t]) => jelasLepas(k) && (t || /\d/.test(k) || k.length >= 6));
        if (n4.length) { for (const [k] of n4) tambah(k, hadiahKalimat(l, k) ?? hadiahBlok(baris, i)); continue; }
      }
      // n5) daftar di bawah judul kode, satu per baris: "➤ KODE : Astrite ×100", "**KODE**
      //     (Gold ×500)", "① KODE（星琼×100）", "1. **KODE** – 500 Diamonds (permanent)".
      {
        const n5 = l.replace(/(?:^|\s)[#@][\p{L}\p{N}_]+/gu, " ").replace(/<a?:\w+:\d+>/g, " ").match(new RegExp(`^(?:[^\\p{L}\\p{N}*_\`"“]|\\d{1,2}[.)]\\s|[①-⑳])*\\s*(\\*\\*|__|\`|["“])?(${KODE})(?:\\*\\*|__|\`|["”])?\\s*([:：–—(（\\[=➜→|-])?\\s*(.+)$`, "u"));
        if (n5) {
          const k = rapikan(n5[2]), sisa = n5[4];
          const kuat = /^(?=(?:.*\d){2})(?=.*[A-Z])[A-Z0-9]{8,}$/.test(k);
          const berjumlah = /[×x✕*]\s?\d|\d[\d.,]*\s*[\p{L}]/iu.test(sisa);
          const diJudul = baris.slice(0, i).some((b) => /\bcodes?\b/i.test(b));
          const POLA5 = /^[^\p{L}\p{N}]*[A-Z0-9]{8,}\s*[:：–—-]+\s+[^\n]*[×x✕]\s?\d/u;
          const beruntun = POLA5.test(tanpaFormat(l)) && baris.filter((x) => POLA5.test(tanpaFormat(x))).length >= 2 && !/\b(?:ATK|DEF|HP|CRIT|DMG|skill|buff|damage)\b|%/i.test(sisa);
          if (berjumlah && beruntun && jelasLepas(k)) { tambah(k, bersihHadiah(sisa)); continue; }
          if (berjumlah && jelasLepas(k) && !KATA_HADIAH.test(k) && (kuat || (diJudul && (n5[1] || (n5[3] && (/\d/.test(k) || k.length >= 8)))))) {
            tambah(k, bersihHadiah(sisa.replace(/[)）\]]\s*$/, n5[3] && /[(（\[]/.test(n5[3]) ? "" : "$&")));
            continue;
          }
        }
      }
      // n6) kode SENDIRIAN di barisnya ("**PLUIEDOREE**", ">> WTL8Z5FNQPHS"), di pengumuman
      //     yang sebelumnya menyebut kode: bertanda, berbentuk kuat, atau sesudah baris ber-":".
      {
        const n6 = l.replace(/(?:^|\s)[#@][\p{L}\p{N}_]+/gu, " ").replace(/<a?:\w+:\d+>/g, " ").trim().match(new RegExp(`^(?:[^\\p{L}\\p{N}*_\`"“]|\\d{1,2}[.)]\\s|[①-⑳])*\\s*(\\*\\*|__|\`|["“])?(${KODE})(?:\\*\\*|__|\`|["”])?[^\\p{L}\\p{N}]*$`, "u"));
        if (n6) {
          const k = rapikan(n6[2]), atas = baris.slice(0, i).reverse().find((x) => x.trim()) ?? "";
          const diJudul = baris.slice(0, i).some((b) => /\bcodes?\b/i.test(b)) || /\bcodes?\b/i.test(siap.s.slice(0, Math.max(0, siap.s.indexOf(k))));
          const kuat = /^(?=(?:.*\d){2})(?=.*[A-Z])[A-Z0-9]{7,}$/.test(k);
          const pengantar = /[:：👇]\s*[*_\s]*$/u.test(atas) || hasil.some((h) => atas.includes(h.code));
          const bawahnya = baris.slice(i + 1).find((x) => x.trim()) ?? "";
          // Baris di bawahnya langsung menyebut isi/masa berlaku ("Reward: 5 Golden Seeds").
          const berisi = /^[^\p{L}\p{N}]*(?:(?:code\s+)?rewards?|contents?|grants?|gives?|includes?|you(?:'ll|\s+will)?\s+(?:get|receive)|valid\s+until|expires?)\b/iu.test(tanpaFormat(bawahnya));
          const berjumlah = /^[^\p{L}]*\d[\d.,]*\s*\p{L}|[×x]\s?\d/iu.test(tanpaFormat(bawahnya));
          if (jelasLepas(k) && !KATA_HADIAH.test(k) && (kuat || (berjumlah && /^[A-Z0-9]{9,}$/.test(k) && /\p{Extended_Pictographic}/u.test(l)) || ((diJudul || KANAL_KODE.test(asal)) && berisi && k.length >= 4) || (diJudul && (n6[1] || pengantar) && k.length >= 5))) { tambah(k, hadiahBlok(baris, i)); continue; }
        }
      }
      // n3) kalimat yang menyebut kode, lalu kodenya SENDIRIAN di baris berikutnya
      //     ("We prepared a gift code for you!" / kosong / "WINTER26").
      if (/\bcodes?\b/i.test(polosL) && !/\b(?:will\s+(?:be|release|drop|come)|coming\s+soon|stay\s+tuned|no\s+codes?|(?:new|next|another)\s+codes?\s+(?:at|when|once|every|in|soon|after))\b/i.test(polosL)) {
        let j = i + 1;
        while (j < baris.length && !baris[j].trim()) j++;
        const calon = (baris[j] ?? "").trim().replace(/^(?:[\p{Extended_Pictographic}\uFE0F\u200D]|[→•·▸►>\-*]\s|\d{1,2}[.)]\s)+\s*/u, "").replace(/[\p{Extended_Pictographic}\uFE0F\u200D\s]+$/u, "");
        const m = calon.match(new RegExp(`^(\\*\\*|__|\`|["“'‘「])?(${KODE})(?:\\*\\*|__|\`|["”'’」])?$`));
        const k = m && rapikan(m[2]);
        if (k && j - i <= 3 && jelasLepas(k) && !KATA_HADIAH.test(k) && (/\d/.test(k) || m[1] || /[a-z][A-Z]/.test(k) || k.length >= 6)) { tambah(k, hadiahBlok(baris, j)); i = j; continue; }
      }
    }
    // n7) kata kerja DI BELAKANG kodenya (Jerman/Turki/Jepang/Korea: "X kodunu kullanın",
    //     "X im Geschenkcode-Center eintippen") — satu-satunya kata berbentuk kode di situ.
    for (const l of baris) {
      const m = l.match(/^([^\n]*?)\(enter\)/);
      if (!m) continue;
      const t = [...new Set(token(tanpaFormat(m[1])).filter((k) => /^[A-Z0-9][A-Z0-9_-]{5,}$/.test(k) && jelasLepas(k) && !KATA_HADIAH.test(k)))];
      if (t.length === 1) tambah(t[0]);
    }
    // k2) daftar berkoma SENDIRIAN di bawah judul kode ("🎁 Codes:" lalu "🎉 4MVISITS, 5MVISITS").
    for (let i = 1; i < baris.length; i++) {
      const atas = baris.slice(0, i).reverse().find((x) => x.trim()) ?? "";
      if (!/\bcodes?\b[^\p{L}\p{N}]*$/iu.test(tanpaFormat(atas))) continue;
      const butir = tanpaFormat(baris[i]).replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}!]+$/gu, "").split(/\s*[,，、|/]\s*/).map(rapikan).filter(Boolean);
      if (butir.length >= 2 && butir.every((x) => new RegExp(`^${KODE}$`).test(x) && jelasLepas(x) && !KATA_HADIAH.test(x))) for (const x of butir) tambah(x);
    }
    // k3) sesudah satu kode terbaca, baris berpola sama: kode KAPITAL sendirian, berselang
    //     satu baris judul ("ZeroJin 入選紀念 / HOF26… / 年度電競 紀念 / NIANDUDIANJING").
    const sendiri = baris.map((x) => { const m = tanpaFormat(x).trim().match(new RegExp(`^(?:[^\\p{L}\\p{N}]|\\d{1,2}[.)]\\s)*(${KODE})[^\\p{L}\\p{N}]*$`, "u")); return m && /^[A-Z0-9]{8,}$/.test(rapikan(m[1])) && jelasLepas(rapikan(m[1])) ? rapikan(m[1]) : null; });
    for (let i = 0; i < baris.length; i++) if (sendiri[i] && !hasil.some((h) => h.code === sendiri[i]) && [-3, -2, 2, 3].some((d) => sendiri[i + d] && hasil.some((h) => h.code === sendiri[i + d]))) tambah(sendiri[i], hadiahBlok(baris, i, hasil.map((h) => h.code)));
    // c) kode di dalam `backtick`, termasuk kotak kode multi-baris
    //    ("```\nABIRTHDAYSONGFORNIKKI\n```", Pear-Pal Infinity Nikki #redeem-codes).
    //    Kata biasa hanya bila tepat sesudah kata "code" atau sendirian di barisnya;
    //    jalur menu ("`Settings` > `Account`") tak pernah.
    for (const m of s.matchAll(new RegExp(`\`{1,3}([^\`\\n]{3,${KODE_MAKS}})\`{1,3}`, "g"))) {
      const x = rapikan(m[1]);
      const awalBaris = s.lastIndexOf("\n", m.index - 1) + 1, akhirBaris = s.indexOf("\n", m.index);
      const barisnya = s.slice(awalBaris, akhirBaris < 0 ? undefined : akhirBaris);
      const depan = s.slice(awalBaris, m.index), sesudah = s.slice(m.index + m[0].length, akhirBaris < 0 ? undefined : akhirBaris);
      if (/^\s*(?:>|→|->|➜|»|›|\/)\s*[`*"\p{L}]/u.test(sesudah) || (/`\s*(?:>|→|->|➜|»|›|\/)\s*$/.test(depan) && !/\bcodes?\b/i.test(sesudah) && !/\d/.test(x))) continue;
      const sendirian = !/[\p{L}\p{N}]/u.test(barisnya.replace(/`[^`]*`/g, "").replace(/<a?:\w+:\d+>/g, ""));
      if (jelasLepas(x) || /\d|_/.test(x) && !bukanKode(x, { lepas: true }) || /\bcodes?\b[^`\n]{0,40}(?:`[^`\n]+`[\s,\/&|+·•]*(?:and\s+|or\s+)?)*$/i.test(depan) || /^\s*(?:\w+\s+){0,2}codes?\b/i.test(sesudah) || /^\s*(?:works?|(?:is|are)\s+(?:\w+\s+)?(?:back|live|active|working|available|out))\b/i.test(sesudah) || sendirian || /^\s*(?:[-–—:=]|for\b)\s*\S/i.test(sesudah) && HADIAH.test(sesudah)) {
        tambah(x, hasil.some((h) => h.code.toLowerCase() === x.toLowerCase()) ? null : hadiahSebaris(depan, sesudah));
      }
    }
    for (const [, isi] of s.matchAll(/```(?:[a-z]{0,12})?[^\S\n]*\n([^`]{3,600})\n?[^\S\n]*```/g)) {
      const isiBaris = isi.split("\n").map((x) => x.trim()).filter(Boolean);
      // Satu kode per baris, atau "KODE - hadiah" per baris; blok berisi kalimat bukan daftar kode.
      const cocok = isiBaris.map((x) => x.match(new RegExp(`^(${KODE})(?:\\s*[-–—:|]\\s*(.+))?$`))).filter(Boolean);
      if (cocok.length === isiBaris.length && cocok.length <= 20) for (const m of cocok) if (cocok.length === 1 || jelasLepas(rapikan(m[1])) || /\d/.test(m[1])) tambah(m[1], m[2] ?? null);
    }
  }
  // d) tautan halaman tukar resmi berisi ?code= (bukan toko/top-up).
  for (const [url, x] of s.matchAll(/https?:\/\/[^\s)>\]]*?(?:gift|redemption|redeem)[^\s)>\]]*?[?&]code=([A-Za-z0-9]{4,30})/gi)) if (!/store|shop|pay/i.test(url)) tambah(x);
  // e) deretan satu kode per baris tanpa label ("CHRISTMAS2026 / CYBERPUNK / iCEQUEEN /
  // CHRISTMASPARTY", lalu "Redeem the new codes …" — Anime Crusaders X 18 Des 2026). Baris yang
  // berangka atau di samping kalimat kodenya sudah terbaca aturan lain; sisanya dulu hilang
  // diam-diam. Syaratnya: baris bersambung, isinya SATU kata berbentuk kode, dan salah satunya
  // sudah pasti kode.
  if (konteks) {
    const satuKata = s.split("\n").map((l) => l.trim().match(new RegExp(`^(?:[•·▸►>➤+-]\\s*)?[*_~\`]*(${KODE})[*_~\`]*$`))?.[1] ?? null);
    for (let i = 0; i < satuKata.length; i++) {
      if (!satuKata[i]) continue;
      let j = i;
      while (satuKata[j + 1]) j++;
      const deret = satuKata.slice(i, j + 1).map(rapikan);
      if (deret.length >= 2 && deret.some((x) => hasil.some((h) => h.code === x))) for (const x of deret) if (jelasLepas(x) && !kataUmum(x)) tambah(x);
      i = j;
    }
  }
  // Kode yang BENTUKNYA seperti jumlah hadiah ("Code: X20") atau alamat: memang ada yang asli
  // (Horse Race X20, BlockSpin X54042, Sakura Stand fidgetspinner.io), tapi hanya 3 dari
  // 52.000+ kode. Selalu DITAHAN → email (permintaan pemilik situs: ragu = cek manual,
  // daripada salah sebar kode). "x80" di daftar hadiah tak ikut.
  const jumlahBerlabel = [];
  {
    const rx = /\bcodes?\b[ \t]*[:：=➜→]?[ \t]*(?:is[ \t]+)?[*_`"'“‘([]*(x\d{1,9}|[a-z][a-z0-9-]{3,30}\.(?:io|gg|com|net|org|link))[*_`"'”’)\]]*(?=[ \t]*(?:$|[.!,;:)(|]|[-–—]\s|(?:for|to|and|expires?|valid|until)\b|\p{Extended_Pictographic}))/gimu;
    for (const [, k] of s.matchAll(rx)) if (![...hasil.map((h) => h.code), ...mati, ...toko, ...jumlahBerlabel].some((x) => x.toLowerCase() === k.toLowerCase())) jumlahBerlabel.push(k);
  }
  // Masa berlaku. Pesan dengan BEBERAPA tanggal berbeda (Pear-Pal Infinity Nikki:
  // "Expires: 24 Jul … MOMOWISHESNIKKILISTENS … Expires: 9 Agu … EYESONTHEGOLDENFEAST")
  // → tiap kode memakai pernyataan terdekat: yang DI ATASNYA bila pesan dibuka
  // dengan tanggal, yang DI BAWAHNYA bila tanggal ditulis sesudah tiap kode.
  //
  // Tanggal di BARIS sebuah kode ("`A` for … (Expires in 7d)") milik kode di baris itu
  // saja; tanggal di baris tanpa kode berlaku untuk semuanya.
  const zonaBawaan = zonaUmum(s) ?? ZONA_BAHASA[bahasa] ?? 0;
  const pasangTanggal = (hasil) => {
  const kecil = s.toLowerCase();
  const posisi = (c) => kecil.indexOf(c.toLowerCase());
  const nomorBaris = (i) => (i < 0 ? -1 : s.slice(0, i).split("\n").length);
  const barisKode = new Map(hasil.map((h) => [h, nomorBaris(posisi(h.code))]));
  const pernyataan = semuaTanggal(s, waktu, { zona: zonaBawaan, kode: hasil.map((h) => h.code), asing: bahasa !== "en" }).map((p) => ({ ...p, baris: nomorBaris(p.i) }));
  const barisBerkode = new Set(barisKode.values());
  const bersama = pernyataan.filter((p) => !barisBerkode.has(p.baris));
  // "X si potrà usare fino al 21/12, mentre Y non scade": kalimat yang menyebut sebagian
  // kode saja → tanggalnya milik kode yang disebut SEBELUM tanggal itu.
  for (const p of bersama) {
    if (p.kode) { p.milik = new Set(hasil.filter((h) => h.code.toLowerCase() === p.kode)); continue; }
    const depan = kecil.slice(s.lastIndexOf("\n", p.i - 1) + 1, p.i), sebut = hasil.filter((h) => depan.includes(h.code.toLowerCase()));
    if (sebut.length && sebut.length < hasil.length) p.milik = new Set(sebut);
  }
  const perBlok = tanggalPerBlok(s), sendiri = new Map();
  for (const p of bersama) {
    const punya = perBlok.get(p.baris - 1);
    if (!punya || p.milik) continue;
    p.milik = new Set(hasil.filter((h) => punya.has(h.code.toLowerCase())));
    for (const h of p.milik) sendiri.set(h, p.iso);
  }
  const semuaBersama = bersama;
  for (const h of hasil) {
    if (h.endsAt) continue; // sudah dari baris tabelnya
    const p = posisi(h.code);
    const bersama = semuaBersama.filter((x) => !x.milik || x.milik.has(h));
    const sebaris = pernyataan.filter((x) => x.baris === barisKode.get(h));
    if (sebaris.length) { h.endsAt = (sebaris.find((x) => x.i > p) ?? sebaris.at(-1)).iso; continue; }
    if (sendiri.has(h)) { h.endsAt = sendiri.get(h); continue; }
    if (new Set(bersama.map((x) => x.iso)).size >= 2) {
      const pertama = Math.min(...hasil.map((x) => posisi(x.code)).filter((x) => x >= 0));
      const kepala = bersama[0].i < pertama;
      const atas = bersama.filter((x) => x.i < p).at(-1), bawah = bersama.find((x) => x.i > p);
      h.endsAt = (kepala ? atas ?? bawah : bawah ?? atas)?.iso ?? null;
    } else if (bersama.length) h.endsAt = bersama[0].iso;
  }
  // Kode PERMANEN di barisnya sendiri (AoTR: "`WZINS` for 50 Spins (permanent)",
  // "`TERRA70K` for 50 Spins (permanent code, will never expire!)") tak ikut masa
  // berlaku kode lain di pengumuman yang sama ("(Expires in 3d)" di baris atasnya) —
  // vonis mati Discord resmi menimpa status aktif sumber, jadi tanggal yang salah
  // = kode permanen hilang dari situs. Baris yang menyebut tanggalnya sendiri menang.
  const barisSemua = s.split("\n");
  for (const h of hasil) {
    const l = barisSemua.find((x) => x.toLowerCase().includes(h.code.toLowerCase())) ?? "";
    if (PERMANEN.test(l) && !/\b(?:expires?|ends?)\s+(?:in|on|at)\b|\bvalid\s+(?:until|for)\b|\buntil\b/i.test(l)) { h.endsAt = null; h.permanen = true; }
  }
  };
  // "Use the Code CANDYCANE for 2,500 Candy Canes, and also TheBestGift for $40,000 CASH" (Mechanic Legends,
  // 22 Des 2026): kode kedua beserta hadiahnya sempat terbaca sebagai hadiah kode pertama.
  for (const h of [...hasil]) {
    const m = h.reward?.match(new RegExp(`^(.+?)[,;]?\\s+(?:and|&|plus)(?:\\s+also)?\\s+[*_\`"“]*(${KODE})[*_\`"”]*\\s+for\\s+[*_]*(.+)$`, "u"));
    if (!m || !/\d/.test(m[1]) || !/\d/.test(m[3]) || !jelasKode(rapikan(m[2])) || !layak(rapikan(m[2]))) continue;
    h.reward = rapikan(m[1]);
    tambah(m[2], m[3]);
  }
  // Kode yang sama ditulis lagi di ujung kalimat ("redeem 1MVISITAS!"): bukan kode kedua (seru-ganda.mjs).
  for (const h of [...hasil]) {
    const x = kembaranTanpaSeru(h.code, hasil.map((y) => y.code), siap.s), asli = x && hasil.find((y) => y.code === x);
    if (!asli) continue;
    asli.reward ??= h.reward;
    asli.endsAt ??= h.endsAt;
    hasil.splice(hasil.indexOf(h), 1);
  }
  pasangTanggal(hasil);
  // Bentuk kode yang LEBIH PANJANG dari KODE_MAKS (dalam `backtick`/**tebal**/
  // "kutip" atau tepat sesudah kata "code") tak ditebak — dicatat supaya
  // baca-discord menandainya `ragu` → alarm cek-kode (GitHub Issue → email).
  const kepanjangan = new Set();
  if (konteks) {
    const PANJANG = `[A-Za-z0-9][A-Za-z0-9_!.\\-]{${KODE_MAKS},199}`;
    for (const [, x] of s.matchAll(new RegExp(`(?:\`{1,3}|\\*\\*|__|["“'‘])(${PANJANG})(?:\`{1,3}|\\*\\*|__|["”'’])`, "g"))) kepanjangan.add(x);
    for (const [, x] of s.matchAll(new RegExp(`\\bcodes?\\s*[:：]?\\s+[*_\`"“'‘]*(${PANJANG})(?![A-Za-z0-9_!.\\-])`, "gi"))) kepanjangan.add(x);
  }
  // Keterangan masa berlaku / syarat bukan hadiah, dari bentuk mana pun ia terbaca ("`X` (expires in 5 days)").
  for (const h of hasil) if (h.reward && /^[(\s]*(?:(?:only\s+)?(?:lasts?|expires?|valid|ends?)\b|this\s+(?:one|code)\b)[^,;]*$/i.test(h.reward)) h.reward = null;
  // Kode tanpa hadiah: cari di kalimatnya sendiri, lalu di blok "Rewards: …" di bawahnya.
  if (BAHASA_SITUS.has(bahasa)) {
    const semuaBaris = s.split("\n");
    for (const h of hasil) {
      if (h.reward) continue;
      const i = semuaBaris.findIndex((x) => x.includes(h.code));
      if (i < 0 || /\[\s*\d+\s*[HMD]\s*\]/.test(semuaBaris[i])) continue;
      const lain = hasil.filter((x) => x !== h).map((x) => x.code);
      const seb = lain.some((k) => semuaBaris[i].includes(k)) ? null : hadiahKalimat(semuaBaris[i], h.code);
      h.reward = seb ?? hadiahBlok(semuaBaris, i, lain);
    }
  }
  // "each one gives 250 wood", "All codes grant 100 gems" → hadiah semua kode tanpa hadiah.
  const tiap = hasil.length > 1 && s.match(/\b(?:each|every|both|all)\b[^.\n]{0,30}?\b(?:gives?|grants?|contains?|rewards?|for|get)\s+(?:you\s+)?(\d[^.\n!]{2,60})/i)?.[1];
  if (tiap) for (const h of hasil) h.reward ??= bersihHadiah(tiap);
  // Hadiah hanya dari pengumuman berbahasa situs (ID/EN); bahasa lain menyusul dari
  // pengumuman globalnya atau sumber lain.
  if (!BAHASA_SITUS.has(bahasa)) for (const h of hasil) h.reward = null;
  // Teks siap baca sudah dinormalkan ("Voucher"/"Coupon" → "code", ID → EN), sedangkan
  // hadiah harus VERBATIM: kembalikan ke tulisan aslinya.
  else {
    const asli = tanpaFormat(hurufBiasa(teks)).replace(/\\([!-/:-@[-`{-~])/g, "$1").split("\n"), jadi = siap.s.split("\n").map((x) => tanpaFormat(x));
    for (const h of hasil) if (h.reward) h.reward = verbatim(h.reward, asli, jadi);
  }
  // Pengumuman yang belum menghasilkan satu kode pun, tapi kalimat/baris soal kodenya
  // memuat SATU-DUA kata KAPITAL+angka yang kuat ("OFENWARM500 im Geschenkcode-Center"):
  // diterima, kecuali kalimatnya soal tiket/nomor/pemenang.
  if (konteks && !hasil.length) {
    const kuat = kodeTerlewat(s, hasil, [...mati, ...toko]).filter((k) => /^(?=(?:.*[A-Z]){4})[A-Z0-9]{8,}$/.test(k));
    if (kuat.length && kuat.length <= 2 && !/\b(?:tickets?|order|registration|serial|reference|invoice|winners?|uid|guest|lobby|room|example|e\.g)\b|当選|當選|当选|中獎|中奖|당첨|ผู้โชคดี|ganador|vencedor|gewinner|gagnant|pemenang|победител/iu.test(s)) for (const k of kuat) tambah(k);
    if (hasil.length) pasangTanggal(hasil);
  }
  // Kata berbentuk kode di dekat kata "code" yang tak terbaca aturan mana pun →
  // dilaporkan (baca-discord → `ragu` → alarm cek-kode), bukan ditebak.
  const mungkin = konteks ? kodeTerlewat(s, hasil, [...mati, ...toko]) : [];
  // Belum ada satu kode pun, tapi ada yang TATA LETAKNYA seperti kode + hadiah → ditahan
  // dan diemailkan (permintaan pemilik situs: ragu = jangan tampil, beri tahu).
  const mirip = hasil.length || mungkin.length ? [] : miripKodeBerhadiah(s, [...mati, ...toko]);
  const terbaca = [...hasil.map((h) => h.code), ...mati, ...toko, ...mungkin, ...jumlahBerlabel, ...kepanjangan];
  const berlabel = konteks ? kataBerlabelKode(s, terbaca) : [];
  // Dari teks ASLI: siapkanTeks menyamarkan "server code" dan sejenisnya.
  const polos = [...berlabel, ...kodeDiKalimat(teks, [...terbaca, ...berlabel])];
  return { kode: hasil, semuaLamaMati, konteks, ...(bahasa !== "en" ? { bahasa } : {}), ...(mati.length ? { mati } : {}), ...(toko.length ? { bukan: toko } : {}), ...(mungkin.length ? { mungkin } : {}), ...(mirip.length ? { mirip } : {}), ...(polos.length ? { polos } : {}), ...(jumlahBerlabel.length ? { jumlahBerlabel } : {}), ...(kepanjangan.size ? { kepanjangan: [...kepanjangan] } : {}) };
}

/** Zona waktu yang dinyatakan untuk SELURUH pengumuman ("All times are UTC+8", "Semua jam pakai WIB"). */
function zonaUmum(s) {
  const m = s.match(/(?:\b(?:all\s+)?times?\b|\btimezone\b|heures?|hor[áa]rios?|\bhoras?\b|zeit(?:en|angaben)?|時刻|時間|시간|เวลา|\b(?:semua\s+)?(?:jam|waktu)\b|врем\p{L}*|giờ|saat\p{L}*)[^\n\d]{0,32}?[(（]?\s*((?:UTC|GMT)\s*[+\-−–]?\s*\d{0,2}|WIB|JST|KST|CET|PST|EST)\b/iu);
  if (!m) return null;
  const d = new Date();
  return selisihZona(m[1], d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
}

// Sel tanggal di ujung baris tabel: "26/12/2026 23:59", "~12/24 23:59", "until 2026/12/26", "ends 19 Dec, 09:00 GMT".
const SEL_TANGGAL = /^(?:~|valid\s+until:?|until|ends?|expires?|s\/d|ถึง)?\s*(?:\d{1,4}[/.-]\d{1,2}(?:[/.-]\d{1,4})?|(?:\d{1,2}\s+)?(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\p{L}*\.?\s*\d{0,2})\b.{0,32}$/iu;
// Pemisah kolom: | ▸ tab, " — ", ≥2 spasi, "KODE: hadiah", ", until …".
const BELAH = /\s*[|｜▸►\t]\s*|\s+[—–]\s+|\s{2,}|(?<=^[^\p{L}\p{N}]*[A-Z0-9_!]{6,})\s*[:：]\s+|\s*,\s+(?=(?:valid\s+)?until\b)/u;
/**
 * Baris BERKOLOM: "KODE | 5x Speedup | ends 19 Dec", "① 크리스탈 500개 ▸ KODE ▸ ~12/24 23:59",
 * dan tabel di kotak kode (kolom dipisah ≥2 spasi). Satu sel = kode sendirian, satu sel =
 * tanggal. Tanggalnya diberi penanda "valid until" supaya terbaca; daftar pemenang tidak.
 */
function barisKolom(s) {
  const kode = [];
  if (/\b(?:winners?|leaderboard|ranking|top\s+\d+)\b|当選|當選|中奖|中獎|당첨|ganador|vencedor|gewinner|gagnant|pemenang|ผู้โชคดี/iu.test(s)) return { s, kode };
  const baris = s.split("\n").map((l) => {
    const polos = tanpaFormat(l).trim();
    const sel = polos.split(BELAH).map((x) => x.trim()).filter(Boolean);
    if (sel.length < 2 || sel.length > 5) return l;
    const asli = l.trim().split(BELAH).map((x) => x.trim()).filter(Boolean);
    const iTgl = sel.findIndex((x, n) => n > 0 && SEL_TANGGAL.test(x));
    const calon = sel.map((x, n) => [rapikan(x.replace(/^(?:[①-⑳]|\d{1,2}[.)])\s*/, "")), n]).filter(([x]) => /^[A-Z0-9][A-Z0-9_!]{5,}$/.test(x) && jelasLepas(x) && !KATA_HADIAH.test(x));
    if (iTgl < 0 || calon.length !== 1 || calon[0][1] === iTgl) return l;
    const hadiah = sel.find((x, n) => n !== iTgl && n !== calon[0][1] && /\d/.test(x));
    kode.push({ code: calon[0][0], reward: hadiah ? bersihHadiah(hadiah.replace(/^(?:[①-⑳]|\d{1,2}[.)])\s*/, "")) : null });
    return asli.length === sel.length ? asli.map((x, n) => (n === iTgl && !/^(?:valid|until|expires?)\b/i.test(x) ? `valid until ${x.replace(/^(?:~|ends?|s\/d|ถึง)\s*/i, "")}` : x)).join(" | ") : l;
  });
  return { s: baris.join("\n"), kode };
}

/** Hadiah hasil baca → potongan yang sama di teks ASLI (baris demi baris, jumlah barisnya sama). */
function verbatim(h, asli, jadi) {
  const rapat = (x) => x.replace(/\s+/g, " ");
  if (asli.some((x) => rapat(x).includes(rapat(h))) || asli.length !== jadi.length) return h;
  // Daftar berpoin digabung koma → periksa per butir.
  const butir = h.split(", ");
  if (butir.length > 1 && !jadi.some((x) => rapat(x).includes(rapat(h)))) return butir.map((b) => verbatim(b, asli, jadi)).join(", ");
  const i = jadi.findIndex((x) => rapat(x).includes(rapat(h)));
  if (i < 0) return h;
  const a = rapat(asli[i]), j = rapat(jadi[i]), p = j.indexOf(rapat(h)), t = rapat(h).split(" ");
  const ekor = j.slice(p + rapat(h).length);
  const akhir = ekor && a.endsWith(ekor) ? a.length - ekor.length : ekor.trim() ? -1 : a.trimEnd().length;
  const awal = a.lastIndexOf(t[0], akhir < 0 ? undefined : akhir - 1);
  const mulai = t[0].length > 1 || /\d/.test(t[0]) ? (a.indexOf(t.slice(0, 2).join(" ")) >= 0 ? a.indexOf(t.slice(0, 2).join(" ")) : awal) : awal;
  if (mulai < 0) return h;
  const henti = akhir > mulai ? akhir : a.length;
  return a.slice(mulai, henti).replace(/[\s!.]+$/, "") || h;
}

/** Isi kurung sesudah kode: hadiah, bukan keterangan ("valid until …", "permanent", "case-sensitive"). */
const bukanKeterangan = (x) => (/\d/.test(x) || HADIAH.test(x)) && !/^\s*(?:valid|expir|until|till|before|only|lasts?|lasting|will\s+last|this|these|permanent|no\s+expir|never|limited|first|new|updated?|case|available|works?|one[- ]time|\d+\s*(?:chars?|characters?|uses?|redemptions?)\b)/i.test(x);
/** Hadiah dibersihkan dari ajakan & keterangan masa berlaku. */
function bersihHadiah(x) {
  const h = tanpaFormat(String(x ?? "")).replace(/<a?:\w+:\d+>/g, "").replace(/\s+[:;]-?[)(DPp3](?=\s|$)[\s\S]*$/, "")
    .replace(/\s*[(（\[]\s*(?:valid|expir|until|permanent|no\s+expir|never|limited|only|first)\b[^)）\]]*[)）\]]?/gi, "")
    .replace(/^\s*(?:claim\s+(?:it\s+)?to\s+|redeem\s+(?:it\s+)?(?:to|for)\s+|you(?:'ll|\s+will)?\s+)?(?:receive|get|gives?|includes?|contains?)\s+/i, "")
    .replace(/^(?:rewards?|contents?)\s*[:：]\s*/i, "").replace(/\s*[—–|-]\s*(?:~\s*)?(?:valid\s+until|until|ends?|expires?|s\/d)\b[\s\S]*$/i, "").replace(/\s*[|—–]\s*~?\s*\d{1,4}[/.-]\d{1,2}[\s\S]*$/, "").replace(/\s*[!.。\s]+$/, "").trim();
  return h && (/\d/.test(h) || HADIAH.test(h)) ? h : null;
}
/** Hadiah di kalimat yang sama: "(200 Diamonds, 5 Letters)" tepat sesudah kode, "… to get 10,000 time". */
function hadiahKalimat(l, k) {
  const p = tanpaFormat(l).replace(/\s+[:;]-?[)(DPp3](?=\s|$)[\s\S]*$/, ""), sesudah = p.slice(p.indexOf(k) + k.length).replace(/^["”'’`*_\s]+/, "");
  const kurung = sesudah.match(/^[(（\[]([^)）\]]+)[)）\]]/)?.[1];
  if (kurung && bukanKeterangan(kurung)) return bersihHadiah(kurung);
  const dapat = sesudah.match(/\b(?:to\s+(?:get|receive|claim|unlock|earn|pick\s+up|grab)|(?:and\s+)?(?:get|receive|claim)|for)\s+(?:your\s+|a\s+|an\s+|free\s+)?(.*\d.*)$/i)?.[1];
  // "show up for the 1.5x weekend from Oct 23rd" bukan hadiah.
  if (!dapat || /^\d+\s*(?:days?|hours?|minutes?|weeks?)\b/i.test(dapat) || /\b(?:weekend|event|update|season|livestream|until|from\s+\w+\s+\d)\b/i.test(dapat)) return null;
  return bersihHadiah(potongHadiah(dapat));
}

/** Hadiah di baris yang sama dengan kode ber-backtick: "`KODE` - 500 Gems", "500 Gems: `KODE`". */
function hadiahSebaris(depan, sesudah) {
  const kanan = tanpaFormat(sesudah).match(/^\s*(?:[-–—:=➜→|]+|for|gives?|\()\s*(.+?)\)?\s*$/i)?.[1];
  if (kanan && HADIAH.test(kanan) && bukanKeterangan(kanan) && !/\bcodes?\b/i.test(kanan)) return potongHadiah(kanan).replace(/[!.:\s*_]+$/, "") || null;
  // "`KODE` <:astrite:1> Astrite ×100, Premium Resonance Potion ×2"
  const polos = tanpaFormat(sesudah).replace(/<a?:\w+:\d+>/g, " ").trim();
  if (/^[\p{L}][^.!?]*[×x]\s?\d/u.test(polos) && !/\bcodes?\b/i.test(polos)) return bersihHadiah(polos);
  const kiri = tanpaFormat(depan).replace(/<a?:\w+:\d+>/g, "").match(/^[^\p{L}\p{N}]*(.+?)\s*[:：=➜→]\s*$/u)?.[1];
  if (kiri && /\d/.test(kiri) && HADIAH.test(kiri) && !/\bcodes?\b/i.test(kiri)) return rapikan(kiri);
  return null;
}

/**
 * Pengumuman yang tak menyebut kata "code" tapi menyusun sesuatu seperti kode dan
 * hadiahnya: "🎁 PAIMONNAORAK" lalu "Primogem ×60 …", "`srry4delay` - 10 Race Rerolls",
 * "LUNEDARGENT (200 diamants)". Hanya untuk laporan; nama hero, judul event, dan daftar
 * pemenang disingkirkan.
 */
function miripKodeBerhadiah(s, mati) {
  if (/\b(?:winners?|leaderboard|ranking)\b|當選|当选|中獎|中奖|당첨|ganador|vencedor|gewinner|gagnant|pemenang|ผู้โชคดี/iu.test(s)) return [];
  const bukan = new Set(mati.map((x) => x.toLowerCase()));
  const baris = s.split("\n"), out = new Set();
  const jumlah = /[×x✕]\s?\d|^[^\p{L}\d]*\d[\d.,]*\s*\p{L}{3,}/iu;
  const sah = (k) => jelasLepas(k) && !KATA_HADIAH.test(k) && !kataUmum(k) && !bukan.has(k.toLowerCase());
  baris.forEach((l, i) => {
    const polos = tanpaFormat(l).trim(), bawah = tanpaFormat(baris.slice(i + 1).find((x) => x.trim()) ?? "");
    const sendiri = polos.match(/^[^\p{L}\p{N}]+([A-Z0-9]{8,24})$/u)?.[1];
    if (sendiri && /\p{Extended_Pictographic}/u.test(l) && jumlah.test(bawah) && sah(sendiri)) out.add(sendiri);
    const bt = l.match(new RegExp(`^\\W*\`(${KODE})\`\\s*(?:[-–—:=]|for\\b)\\s*(.+)$`));
    if (bt && /\d/.test(bt[2]) && HADIAH.test(bt[2]) && sah(rapikan(bt[1]))) out.add(rapikan(bt[1]));
    for (const m of polos.matchAll(/(?<![\p{L}\p{N}])([A-Z][A-Z0-9]{7,23})\s*\(\s*(\d[\d.,]*\s+\p{L}{3,}[^)]*)\)/gu)) if (sah(m[1])) out.add(m[1]);
  });
  return [...out].slice(0, 5);
}

/**
 * Kata berbentuk kode yang TAK terbaca padahal barisnya (atau baris tepat di atasnya)
 * bicara soal kode: huruf KAPITAL + angka ≥7, bukan jumlah/versi/tanggal.
 */
function kodeTerlewat(s, hasil, mati) {
  const sudah = new Set([...hasil.map((h) => h.code), ...mati].map((x) => x.toLowerCase()));
  const baris = s.replace(/https?:\/\/\S+|<[^>\n]+>|[@#][\p{L}\p{N}_]+/gu, " ").split("\n");
  const out = new Set();
  baris.forEach((l, i) => {
    const atas = baris.slice(0, i).reverse().find((x) => x.trim()) ?? "";
    if (!/\bcodes?\b/i.test(l) && !/\bcodes?\b/i.test(atas)) return;
    for (const k of token(tanpaFormat(l))) {
      if (!/^(?=.*\d)(?=.*[A-Z])[A-Z0-9]{7,24}$/.test(k) || sudah.has(k.toLowerCase()) || bukanKode(k, { lepas: true })) continue;
      out.add(k);
    }
  });
  return [...out].slice(0, 5);
}

const KATA_SENDIRI = /^[^\p{L}\p{N}]*([A-Za-z0-9][A-Za-z0-9_!.-]{2,29})[^\p{L}\p{N}]*$/u;
const KEPALA_MATI = /\b(?:expired?|old|older|previous|past|inactive|invalid|dead|ended|removed)\b/i;
const BUKAN_ISI = new Set("here below above soon tomorrow today now none tba tbd tbc enjoy thanks thank you yes not nothing expired active working new old code codes redeem link links everyone and the all first last next more only also see check how where when what why who steps step rewards reward note notes rules faq".split(" "));
/**
 * KATA POLOS yang pengumumannya sendiri sebut kode, tapi tak terbaca aturan mana pun (19 Des 2026).
 * Pembaca di atas sengaja menolak kata biasa, jadi "codes for free deltabux:" + baris "FREE" dan
 * "plsfix" (Project Delta, 21 Agu 2026) hilang tanpa jejak. Terlalu mudah salah untuk langsung
 * dipasang → hanya dilaporkan (baca-discord → `ragu` → email cek-kode).
 *  1. daftar satu kata per baris di bawah judul "… codes …:" / "NEW CODES";
 *  2. "code(s) …: A, B & C" sampai akhir baris;
 *  3. "use/enter/redeem code FREE" (huruf besar/angka saja).
 */
function kataBerlabelKode(s, sudah) {
  const ada = new Set(sudah.map((x) => String(x).toLowerCase())), out = new Map();
  const catat = (x) => {
    const k = x.replace(/[.!-]+$/, ""), kecil = k.toLowerCase();
    if (k.length < 3 || ada.has(kecil) || ada.has(x.toLowerCase()) || BUKAN_ISI.has(kecil) || KATA_HADIAH.test(k) || (/\d/.test(k) && bukanKode(k, { lepas: true }))) return;
    if (!out.has(kecil)) out.set(kecil, k);
  };
  // Nama emoji (":point_down:") dan sebutan channel/orang bukan kode.
  const mentah = s.replace(/https?:\/\/\S+|<[^>\n]+>|:[\w+-]+:|[@#][\p{L}\p{N}_-]+/gu, " ").split("\n");
  const baris = mentah.map((l) => tanpaFormat(l).trim());
  baris.forEach((b, i) => {
    if (!/\bcodes?\b/i.test(b) || KEPALA_MATI.test(b)) return;
    const isi = /\bcodes?\b[^:：.!?]{0,60}[:：]\s*(\S.*)$/i.exec(b)?.[1];
    if (isi && /[\p{L}\p{N}]/u.test(isi)) {
      const kata = isi.split(/\s*(?:,|\/|&|\||\band\b|\bor\b)\s*/i).filter(Boolean);
      if (kata.length <= 12 && kata.every((k) => KATA_SENDIRI.test(k))) kata.forEach((k) => catat(KATA_SENDIRI.exec(k)[1]));
      return;
    }
    for (const [, k] of b.matchAll(/\b(?:use|enter|redeem|try)\s+(?:the\s+|our\s+|this\s+)?(?:new\s+|promo\s+|gift\s+)?code\s+["“'‘]?([\p{L}\p{N}_]{3,30})/giu)) if (/^[A-Z0-9][A-Z0-9_]+$/.test(k)) catat(k);
    // Judul tanpa titik dua ("NEW CODES") harus berdiri sendiri, bukan butir daftar ("* Codes", "* Index").
    if (!/[:：][^\p{L}\p{N}]*$/u.test(b) && (/^\s*(?:[*•-]|\d+\.)\s/.test(mentah[i]) || !/^[^\p{L}\p{N}]*(?:new|active|working|latest|current|all)?\s*codes?[^\p{L}\p{N}]*$/iu.test(b))) return;
    for (const x of baris.slice(i + 1, i + 31)) {
      if (!x) continue;
      const m = KATA_SENDIRI.exec(x);
      if (!m) break;
      catat(m[1]);
    }
  });
  return [...out.values()].slice(0, 12);
}

// "Use code "Discord" for an exclusive player card", "use server code "Repotted"", "The code in the
// shop is Repotted" (Repotted, 2026): kodenya jelas ditulis, tapi katanya ada di daftar BUKAN_KODE,
// "server code" disamarkan, atau bentuk kalimatnya belum dikenal, jadi lewat tanpa jejak.
const BUKAN_KODE_GAME = /\b(?:creator|star|referr?al|invite|invitation|friend|error|status|(?:private|vip|reserved|game)\s+server|lobby|room|party|join|verification|login|discount|affiliate|support(?:er)?)\s+codes?\b/i;
const KUTIP_SESUDAH_KODE = /\b(?:use|enter|redeem|type|claim|try)\s+(?:the\s+|our\s+|this\s+)?(?:\p{L}+\s+){0,2}code\s*[:：]?\s*(?:["“‘`]|(?<=\s)')([\p{L}\p{N}_!.-]{3,30})["”’'`]/giu;
const KODENYA_ADALAH = /\bcode(?:\s+(?:in|at|on|inside|from|for)\s+(?:the\s+|our\s+)?(?:\p{L}+\s+){0,2}?\p{L}+)?\s+is\s*[:：]?\s*["“'‘`]?([A-Z0-9][\p{L}\p{N}_-]{2,29})["”'’`]?\s*(?:[.!)]|$)/gu;
const KEADAAN = new Set("live out active expired working available valid invalid ready coming gone back broken fixed still currently only case released correct wrong required limited free yours real fake done over dead".split(" "));
/** Kode yang tertulis di dalam kalimat tapi tak terbaca aturan lain → hanya dilaporkan. Murni. */
export function kodeDiKalimat(teks, sudah = []) {
  const ada = new Set(sudah.map((x) => String(x).toLowerCase())), out = new Map();
  for (const l of String(teks ?? "").replace(/https?:\/\/\S+|<[^>\n]+>|:[\w+-]+:/g, " ").split("\n")) {
    const b = tanpaFormat(l).trim();
    if (!/\bcode\b/i.test(b) || KEPALA_MATI.test(b) || BUKAN_KODE_GAME.test(b)) continue;
    for (const [, x] of [...b.matchAll(KUTIP_SESUDAH_KODE), ...b.matchAll(KODENYA_ADALAH)]) {
      const k = x.replace(/[.!-]+$/, ""), kecil = k.toLowerCase();
      if (k.length < 3 || ada.has(kecil) || ada.has(x.toLowerCase()) || BUKAN_ISI.has(kecil) || KEADAAN.has(kecil) || out.has(kecil)) continue;
      out.set(kecil, k);
    }
  }
  return [...out.values()].slice(0, 12);
}

/**
 * Pesan yang isinya HANYA satu kode (Honkai Impact 3rd #glb-exchange-codes:
 * Ai-chan mengirim "Here is the code for 350 from Hyperion Lounge…", lalu kodenya
 * "CHIEFMEDIC" sebagai pesan TERSENDIRI). Sebutan (@NA, <@&id>) dan emoji khusus
 * diabaikan. Hanya bentuk yang jelas kode (ada angka, KAPITAL ≥5, huruf campur).
 * Apakah ia benar kode diputuskan pemanggil dari konteksnya (nama channel /
 * pesan pengantar tepat sebelumnya).
 */
export function kodeTunggal(teks) {
  const s = String(teks ?? "")
    .replace(/<a?:\w+:\d+>|<@[!&]?\d+>|<#\d+>|@(?:everyone|here)\b/g, " ")
    .trim();
  if (!s || /\s/.test(s)) return null;
  const k = rapikan(s);
  // Tanpa kelonggaran "diakhiri !" milik jelasKode: "Enjoy!" sendirian bukan kode.
  const inti = k.replace(/!+$/, "");
  if (!layak(k) || !layak(inti)) return null;
  return /\d/.test(inti) || (inti.length >= 5 && inti === inti.toUpperCase()) || /[a-z][A-Z]/.test(inti) ? k : null;
}

/**
 * Pengumuman yang bilang kodenya cepat mati: "this code expires soon" (HI3),
 * "First 5,000 only!" / 先着5,000名様 / 선착순 1,000명 (kupon tersembunyi 7DS —
 * habis setelah N penukaran pertama).
 */
export const SEGERA_MATI = /\b(?:expires?|expiring)\s+soon\b|\buse it quickly\b|\bfirst\s+[\d,.]+\s*(?:only|people|players|users|redemptions)\b|\bfirst[- ]come\b|先着|선착순|[\d,.]+\s*สิทธิ์|ใครมาก่อนได้ก่อน/i;

/**
 * KODE BERKUOTA — TINGKAT (aturan pemilik situs, 17 Des 2026). Kode yang habis
 * setelah N penukaran ("First 5,000 only", "มี 40,000 สิทธิ์") tak punya tanggal
 * habis, jadi umurnya diatur menurut besar kuota:
 *   tingkat 1 (≤10.000, first-come, "expires soon")  aktif 2 hari, CEK DULU s.d. hari 7
 *   tingkat 2 (≤50.000)                               aktif 4 hari, CEK DULU s.d. hari 14
 *   tingkat 3 (≤200.000)                              aktif 7 hari, CEK DULU s.d. hari 21
 * lalu masuk ARSIP (kecuali sumber lain masih mencatatnya aktif). Kuota >200.000
 * (Diablo "first 500,000 redemptions") = kode biasa. Tanggal habis resmi yang
 * lebih cepat tetap berlaku; vote ✕ dari banyak jaringan & perangkat
 * mengarsipkannya lebih cepat (baca-vote-kuota.mjs).
 */
export const TINGKAT_KUOTA = { 1: { aktif: 2, cek: 7 }, 2: { aktif: 4, cek: 14 }, 3: { aktif: 7, cek: 21 } };

// Kuota dalam padanan Inggris (bahasa lain sudah disamakan keInggris → "first N players").
const N = "(\\d{1,3}(?:[,. ]\\d{3})+|\\d+(?:\\.\\d+)?)\\s*([km])?";
const ORANG = "(?:uses?|redemptions?|redeems?|claims?|activations?|slots?|players?|people|users?|accounts?|codes?|copies|rovers|travell?ers|trailblazers|proxies|commanders|adventurers|entries|times)";
const KUOTA_POLA = [
  new RegExp(`\\bfirst\\s+${N}\\b(?!\\s*(?:days?|weeks?|hours?|months?|minutes?|years?|st|nd|rd|th|floors?|stages?|levels?|waves?|rounds?))`, "i"),
  new RegExp(`\\b(?:limited\\s+to|limit(?:\\s+of|\\s*[:：])?|max(?:imum)?(?:\\s+of|\\s*[:：])?|only|up\\s+to|just)\\s+(?:the\\s+first\\s+)?${N}\\s+(?:total\\s+)?${ORANG}\\b(?!\\s+per\\b)`, "i"),
  new RegExp(`\\b${N}\\s+(?:total\\s+)?(?:uses?|redemptions?|redeems?|claims?|activations?|slots?)\\b(?!\\s+(?:per|each|on)\\b)`, "i"),
];
const KUOTA_TANPA_ANGKA = /\bfirst[- ]come\b|\b(?:limited|while)\s+(?:quantit(?:y|ies)|suppl(?:y|ies)(?:\s+lasts?)?|stock|number|amounts?|uses|redemptions|slots)\b|\bwhile\s+(?:supplies|stocks?)\s+lasts?\b/i;
const SEGERA = /\b(?:expires?|expiring|ends?|gone)\s+(?:very\s+)?soon\b|\buse\s+(?:it|them)\s+(?:quickly|fast)\b/i;
// Kalimat yang berkuota tapi bukan soal kode ("first 100 players to join win Robux", stok bundle).
const BUKAN_KUOTA = /\b(?:join(?:ing)?|giveaways?|winners?|win|retweet|comment(?:ers)?|tickets?\s+(?:left|sold)|merch|stock|bundles?|per\s+(?:account|player|user|uid|person|day)|once|boost(?:ers)?|followers?|subscribers?|members?|likes?)\b/i;

/** { jumlah: N|null, segera?: true } bila pengumuman menyatakan kuota kode, atau null. */
function bacaKuota(teks, asal = "") {
  const { s } = siapkanTeks(teks, asal);
  const adaKode = KONTEKS.test(s);
  let tanpaAngka = false, segera = false;
  for (const kal of s.split(/\n|(?<=[!?。！？]|[^\d\s][.])\s+/)) {
    if (!kal.trim()) continue;
    const soalKode = KONTEKS.test(kal) || /\b(?:it|they|this|these)\s+(?:only\s+)?(?:works?|is|are|can|lasts?|expires?)\b/i.test(kal) || /\b(?:redeem\w*|claim\w*|use|enter|valid|reward)\b/i.test(kal);
    for (const rx of KUOTA_POLA) {
      const m = kal.match(rx);
      if (!m) continue;
      const n = Math.round(Number(String(m[1]).replace(/[, ](?=\d{3})|\.(?=\d{3}(?:\D|$))/g, "")) * (/k/i.test(m[2] ?? "") ? 1e3 : /m/i.test(m[2] ?? "") ? 1e6 : 1));
      // "1 use per account" = batas per akun, bukan kuota; kuota nyata puluhan ke atas.
      // "50 uses per player" juga bukan — tapi hanya bila menempel di angkanya: "first 50,000 players
      // only, one use per player" (Native Southerner HIWCODE) tetap kuota 50.000.
      const sesudahAngka = kal.slice(m.index + m[0].length);
      if (!(n >= 20) || (BUKAN_KUOTA.test(kal) && !soalKode) || /^\W*(?:\w+\W+){0,2}?(?:per|each)\s+(?:account|player|user|uid|person)\b/i.test(sesudahAngka)) continue;
      if (soalKode || adaKode || kal.trim().length < 60) return { jumlah: n };
    }
    if (KUOTA_TANPA_ANGKA.test(kal) && (soalKode || !BUKAN_KUOTA.test(kal))) tanpaAngka = true;
    if (SEGERA.test(kal) && !/\b(?:event|sale|season|banner|bundle|pass|skin)s?\b/i.test(kal)) segera = true;
  }
  if (tanpaAngka) return { jumlah: null };
  return segera ? { jumlah: null, segera: true } : null;
}

export function tingkatKuota(teks, asal = "") {
  const k = bacaKuota(teks, asal);
  if (!k) return null;
  const s = String(teks ?? "");
  const n = k.jumlah;
  const cepatJelas = /\b(?:expires?|expiring)\s+soon\b|\buse it quickly\b|\bfirst[- ]come\b|ใครมาก่อนได้ก่อน/i.test(s);
  if (!n || n <= 10000 || cepatJelas) return 1;
  if (n <= 50000) return 2;
  if (n <= 200000) return 3;
  return null;
}

/**
 * Keterangan kuota untuk penonton video (17 Des 2026): `{ jumlah }` = kuota berangka
 * ("first 5,000 only" → 5000), `{ jumlah: null }` = kuota tanpa angka ("first-come"),
 * `{ segera: true }` = "expires soon"/"use it quickly". null = tak ada pernyataan kuota.
 */
export const infoKuota = (teks, asal = "") => bacaKuota(teks, asal);

/** Kode berkuota (tingkat 1–3)? */
export const cepatHabis = (teks) => tingkatKuota(teks) !== null;

/**
 * Wilayah server dari BAHASA pengumuman: server resmi yang membagi channel per
 * wilayah (7DS Grand Cross: Global / JP / KR) mengumumkan kode server Jepang
 * dalam bahasa Jepang, server Korea dalam bahasa Korea. null = global/tak tahu.
 */
export function wilayahTeks(teks) {
  const s = String(teks ?? "").replace(/https?:\/\/\S+|<[^>]+>/g, " ");
  const kana = (s.match(/[\u3040-\u30ff]/g) ?? []).length;
  const hangul = (s.match(/[\uac00-\ud7af\u1100-\u11ff]/g) ?? []).length;
  const latin = (s.match(/[A-Za-z]/g) ?? []).length;
  const total = kana + hangul + latin || 1;
  if (kana >= 10 && kana / total > 0.3) return "JP";
  if (hangul >= 10 && hangul / total > 0.3) return "KR";
  return null;
}

