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
const HADIAH = /\b(gems?|coins?|cash|spins?|rolls?|rerolls?|tokens?|crystals?|diamonds?|rewards?|potions?|boosts?|chests?|keys?|tickets?|gold|exp|xp|luck|stamina|points?|wisps?|cubes?|remnants?)\b|×|\bx\d|\d\s*[km]\b/i;
// Kata biasa yang bisa muncul sesudah "use the code …" tapi bukan kode.
const KATA_BIASA = new Set("provided listed attached tomorrow ingame itself instead before after during within inside above below again shown given whenever anytime quickly".split(" "));
const KONTEKS = /\bcodes?\b|\bredeem|gift ?code|kode|兑换|コード|리딤코드|\bRC\s*[:：]/i;
const MATI_SEMUA = /\b(all\s+)?(old|older|previous|current)\s+codes?\s+(are|have|has been|have been)?\s*(now\s+)?(expired|gone|removed|invalid)|\bcodes?\s+(are|have)\s+(all\s+)?expired/i;
const BULAN = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, sept: 8, oct: 9, nov: 10, dec: 11 };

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

/** "Valid Until: Dec. 20, 23:59 (UTC+0)" / "Expires December 20, 2026" → ISO (akhir menit). */
// Selisih jam zona waktu yang dipakai developer. PT = Pacific Time (tweet
// Wuthering Waves "valid until 2026-12-13 08:00 (PT)"): PDT UTC−7 dari Minggu
// ke-2 Maret sampai Minggu ke-1 November, selebihnya PST UTC−8.
function selisihZona(zona, y, m, d) {
  const z = String(zona ?? "").toUpperCase().replace(/\s+/g, "");
  if (!z) return 0;
  const n = z.match(/^(?:UTC|GMT)([+-]\d{1,2})$/);
  if (n) return Number(n[1]);
  if (z === "PST") return -8;
  if (z === "PDT") return -7;
  if (z === "PT") {
    const minggu = (bulan, ke) => 1 + ((7 - new Date(Date.UTC(y, bulan, 1)).getUTCDay()) % 7) + 7 * (ke - 1);
    const t = Date.UTC(y, m, d);
    return t >= Date.UTC(y, 2, minggu(2, 2)) && t < Date.UTC(y, 10, minggu(10, 1)) ? -7 : -8;
  }
  return 0;
}

const UTC = "\\s*(?:\\(?\\s*UTC\\s*([+-]\\d{1,2})?\\s*\\)?)?";
// "until" sendiri ikut: Sword x Staff "Valid Period: Until December 22, 00:00 (UTC-5)".
// Aman — pola di bawah mensyaratkan nama bulan/tanggal tepat sesudahnya.
// "expire on on 31st December" (TLoN: "on" ganda) dan "will be expired on 10th July" ikut.
const KATA = "\\b(?:valid\\s+(?:until|till|thru|through)|(?:expires?|be\\s+expired)(?:\\s+on){0,2}|expiry|ends?|until)\\b[^A-Za-z0-9]*";
// [bulan, tgl, tahun, jam, menit] — "Dec. 20, 23:59", "December 31, 2026, 08:59", "Jan 5 at 10:00"
const TGL = "([A-Za-z]{3,9})\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?(?:,?\\s*(\\d{4}))?(?:,?\\s*(?:at\\s+)?(\\d{1,2}):(\\d{2}))?";
// Pola pernyataan masa berlaku, URUT PRIORITAS (dipakai tanggalBerlaku).
const POLA_BERLAKU = [
  // Stempel waktu Discord <t:UNIX:f> (tampil sesuai zona pembaca): AFK Arena
  // "Valid: <t:mulai:f> - <t:akhir:f>", Pear-Pal Infinity Nikki "Expires: <t:…>".
  // Yang terakhir di kalimat itu = akhir masa berlaku; nilainya persis dari developer.
  // Di antara kata kunci dan stempel hanya tanda baca/spasi/format ("Valid Until:",
  // "**Expires:** ", baris baru) — supaya tak melompati tanggal lain di depannya.
  { rx: /\b(?:valid(?:\s+(?:until|till|thru|through))?|expires?(?:\s+on)?|expiry|ends?|until)\b[^<\n\p{L}\p{N}]{0,12}(?:(?:on|at)\s+)?\n?\s*((?:<t:\d{9,11}(?::[tTdDfFR])?>[^<\n]{0,12}){1,2})/giu,
    iso: (m) => new Date(Number([...m[1].matchAll(/<t:(\d+)/g)].at(-1)[1]) * 1000).toISOString() },
  // Tanggal angka: "valid until 2026-12-13 08:00 (PT)" (tweet Wuthering Waves).
  // Juga bergaris miring: "Valid until: 2026/10/20 23:59 (UTC+9)" (Tears of Themis).
  { rx: new RegExp(`${KATA}(\\d{4})[-/.](\\d{1,2})[-/.](\\d{1,2})(?:[ T,]+(\\d{1,2}):(\\d{2}))?\\s*\\(?\\s*((?:UTC|GMT)\\s*[+-]\\d{1,2}|PST|PDT|PT)?\\b`, "gi"),
    iso: (m) => {
      const [y, mo, d] = [Number(m[1]), Number(m[2]) - 1, Number(m[3])];
      const jam = m[4] != null ? Number(m[4]) : 23, menit = m[5] != null ? Number(m[5]) : 59;
      return new Date(Date.UTC(y, mo, d, jam - selisihZona(m[6], y, mo, d), menit, menit === 59 ? 59 : 0)).toISOString();
    } },
  // Tears of Themis JP "期限: 2027年1月17日23:59", KR "유효기간: 2027/1/17 23:59(한국시간)":
  // waktu Jepang/Korea = UTC+9 (pengumuman globalnya menulis "23:59 (UTC+9)").
  { rx: /(?:期限\s*[:：]\s*(\d{4})年(\d{1,2})月(\d{1,2})日|유효\s?기간\s*[:：]\s*(\d{4})[/.-](\d{1,2})[/.-](\d{1,2}))\s*(?:(\d{1,2})[:：](\d{2}))?/g,
    iso: (m) => {
      const menit = m[8] != null ? Number(m[8]) : 59;
      return new Date(Date.UTC(Number(m[1] ?? m[4]), Number(m[2] ?? m[5]) - 1, Number(m[3] ?? m[6]), (m[7] != null ? Number(m[7]) : 23) - 9, menit, menit === 59 ? 59 : 0)).toISOString();
    } },
  // Tanggal angka gaya AS bulan/tanggal/tahun (Practical Basketball: "(Valid until 11/4/26)"
  // = 4 Nov 2026, akhir hari). Angka pertama >12 → tanggal/bulan.
  { rx: new RegExp(`${KATA}(\\d{1,2})/(\\d{1,2})/(\\d{4}|\\d{2})\\b(?!/)${UTC}`, "gi"),
    bulan: (m) => {
      const y = m[3].length === 2 ? `20${m[3]}` : m[3];
      return Number(m[1]) > 12 ? [m[2], m[1], y, null, null, m[4]] : [m[1], m[2], y, null, null, m[4]];
    } },
  // Rentang (tweet Infinity Nikki): "Redemption Period: December 5, 2026, 09:00 –
  // December 31, 2026, 08:59 (UTC-7)", "Validity: November 20, 2026, 21:00 – …".
  // Akhir rentang = masa berlaku.
  { rx: new RegExp(`\\b(?:redemption\\s+period|validity(?:\\s+period)?|valid\\s+period|event\\s+period|duration)\\s*:\\s*[^\\n]*?\\s[–—~-]\\s*(?:to\\s+)?${TGL}${UTC}`, "gi"), bulan: (m) => m.slice(1, 7) },
  // "From September 17 through October 31" (Diablo Immortal) → akhir rentang.
  // BUKAN bila rentang itu jadwal event/bonus (Evade: "Enjoy the code `iloveevade`,
  // and make sure to show up for the 1.5x weekend from Oct 23rd to Oct 25th").
  { rx: new RegExp(`\\bfrom\\s+[A-Za-z]{3,9}\\.?\\s+\\d{1,2}(?:st|nd|rd|th)?(?:,?\\s*\\d{4})?\\s+(?:through|thru|to|until|till|–|—|-)\\s+${TGL}${UTC}`, "gi"), bulan: (m) => m.slice(1, 7),
    tolak: (teks, m) => /\b(?:weekend|event|sale|boost|double|discount|\d+(?:\.\d+)?x)\b[^\n]{0,40}$/i.test(teks.slice(Math.max(0, m.index - 60), m.index)) },
  // Bulan dulu: "Valid Until: Dec. 20, 23:59 (UTC+0)".
  { rx: new RegExp(`${KATA}${TGL}${UTC}`, "gi"), bulan: (m) => m.slice(1, 7) },
  // Tanggal dulu (tweet NIKKE): "Redemption Period\nUntil 24 Nov, 23:59 (UTC+9)".
  { rx: new RegExp(`\\b(?:until|till|valid\\s+until|(?:expires?|be\\s+expired)(?:\\s+on){0,2}|expiry)\\b[^\\S\\n]*:?[^\\S\\n]*(\\d{1,2})(?:st|nd|rd|th)?\\s+([A-Za-z]{3,9})\\.?(?:,?\\s*(\\d{4}))?(?:,?\\s*(?:at\\s+)?(\\d{1,2}):(\\d{2}))?${UTC}`, "gi"), bulan: (m) => [m[2], m[1], m[3], m[4], m[5], m[6]] },
  // Bulan/tanggal angka sesudah "~" (tweet NIKKE): "Redemption Period\n📅 ~ 7/22 23:59 (UTC+9)".
  // NIKKE global menulis bulan/tanggal (8/1 = 1 Agustus); angka pertama >12 → tanggal/bulan.
  { rx: new RegExp(`\\b(?:redemption\\s+period|validity(?:\\s+period)?|valid(?:\\s+period)?|event\\s+period|period)\\b[^\\n~]{0,20}\\n?[^\\n~]{0,8}~\\s*(\\d{1,2})\\/(\\d{1,2})(?:\\/(\\d{4}))?(?:,?\\s*(\\d{1,2}):(\\d{2}))?${UTC}`, "giu"),
    bulan: (m) => (Number(m[1]) > 12 ? [m[2], m[1], m[3], m[4], m[5], m[6]] : [m[1], m[2], m[3], m[4], m[5], m[6]]) },
  // Durasi relatif dari waktu pesan (ACX): "These codes will expire in 24 hours",
  // "(Expires in about 24hrs)", "( Only available for 18 hours! )", "valid for 3 days".
  // Prioritas terendah; ditolak bila itu durasi event/boost.
  { rx: /\b(?:(?:will\s+)?expires?\s+(?:in|within)|only\s+available\s+for|valid\s+for)\s+(?:about\s+|around\s+|roughly\s+|~\s*)?(\d{1,3})\s*(hours?|hrs?|h|days?|d|minutes?|mins?)\b/gi,
    relatif: (m, waktu) => {
      const t = Date.parse(waktu ?? "");
      if (!t) return null;
      const u = m[2].toLowerCase();
      return new Date(t + Number(m[1]) * (u.startsWith("d") ? 864e5 : u.startsWith("m") ? 6e4 : 3600e3)).toISOString();
    },
    tolak: (teks, m) => {
      if (!/\b(?:weekend|event|sale|boost|double|discount|\d+(?:\.\d+)?x)\b[^\n]{0,40}$/i.test(teks.slice(Math.max(0, m.index - 60), m.index))) return false;
      // "(Expires in 7 days)" yang menutup baris berisi KODE BERTANDA + hadiahnya (AoTR:
      // "`FREECODE6` for 100 Spins + 1 2x Luck Potion [30M] + … (Expires in 7 days)") —
      // "2x" di situ bagian hadiah, bukan durasi boost.
      const baris = teks.slice(teks.lastIndexOf("\n", m.index - 1) + 1, m.index);
      return !(/\(\s*$/.test(baris) && /(?:`|\*\*)[A-Za-z0-9_!.\-]{3,}(?:`|\*\*)/.test(baris));
    } },
  // Jam dulu (tweet HoYoverse): "Valid until: 23:59, DEC 23 (UTC+8)", "00:00, JAN 7, 2027 (UTC+8)".
  { rx: new RegExp(`${KATA}(\\d{1,2}):(\\d{2}),?\\s*([A-Za-z]{3,9})\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?(?:,?\\s*(\\d{4}))?${UTC}`, "gi"), bulan: (m) => [m[3], m[4], m[5], m[1], m[2], m[6]] },
];

/** [bulan, tgl, tahun, jam, menit, utc] → ISO (null bila bulan tak dikenal). */
function isoBulan([bulan, tgl, tahun, j, mn, zona], waktuPesan) {
  const b = /^\d{1,2}$/.test(bulan) ? Number(bulan) - 1 : BULAN[bulan.slice(0, 4).toLowerCase()] ?? BULAN[bulan.slice(0, 3).toLowerCase()];
  if (b === undefined || b < 0 || b > 11 || Number(tgl) < 1 || Number(tgl) > 31) return null;
  const pesan = Date.parse(waktuPesan ?? "") || Date.now();
  const jam = j != null ? Number(j) : 23, menit = mn != null ? Number(mn) : 59;
  const utc = zona != null ? Number(zona) : 0;
  // "23:59" = sampai akhir menit itu; "00:00" = tepat pukul itu.
  const pada = (y) => Date.UTC(y, b, Number(tgl), jam - utc, menit, menit === 59 ? 59 : 0);
  let y = tahun ? Number(tahun) : new Date(pesan).getUTCFullYear();
  if (!tahun && pada(y) < pesan - 864e5) y += 1; // "Jan 5" di pengumuman Desember = tahun depan
  return new Date(pada(y)).toISOString();
}

const isoDari = (pola, m, waktuPesan) => (pola.relatif ? pola.relatif(m, waktuPesan) : pola.iso ? pola.iso(m) : isoBulan(pola.bulan(m), waktuPesan));

// Nama zona waktu → "(UTC±n)" SAMA PANJANG (posisi teks tak bergeser, dipakai
// semuaBerlaku). Native Southerner: "until 30 Dec 01:37 (Thai time)".
const ZONA_NAMA = [[/\((?:thai time|bangkok time|ict|wib)\)/gi, "(UTC+7)"], [/\((?:jst|kst)\)/gi, "(UTC+9)"]];
const zonaBaku = (teks) => ZONA_NAMA.reduce((t, [rx, ganti]) => t.replace(rx, (m) => ganti.padEnd(m.length, " ")), String(teks ?? ""));

// Tanggal di baris yang membicarakan bundle/sale/toko/event — dan tidak menyebut
// "code" — bukan masa berlaku kode (Huss Valley: "🚲 Getaway Bundle (Limited, until
// Dec 5)" di pengumuman kode BOUNTYTIME). Penting: vonis mati Discord resmi menimpa
// status aktif sumber, jadi tanggal yang salah = kode aktif hilang dari situs.
function bukanMasaKode(teks, m) {
  const awal = teks.lastIndexOf("\n", m.index) + 1;
  const akhir = teks.indexOf("\n", m.index);
  const baris = teks.slice(awal, akhir < 0 ? undefined : akhir);
  return /\b(?:bundles?|sales?|shop|store|offers?|discounts?|banners?|pass|passes|events?|boosts?|weekend|crates?)\b/i.test(baris) && !/\bcodes?\b/i.test(baris);
}

/** Masa berlaku pengumuman: pernyataan pertama menurut urutan prioritas pola. */
export function tanggalBerlaku(teks, waktuPesan) {
  teks = zonaBaku(teks);
  for (const pola of POLA_BERLAKU) {
    pola.rx.lastIndex = 0;
    for (const m of String(teks).matchAll(pola.rx)) {
      if (pola.tolak?.(teks, m) || bukanMasaKode(teks, m)) continue;
      const iso = isoDari(pola, m, waktuPesan);
      if (iso) return iso;
    }
  }
  return null;
}

/** SEMUA pernyataan masa berlaku dalam teks, urut posisi: [{ i, iso }]. */
export function semuaBerlaku(teks, waktuPesan) {
  teks = zonaBaku(teks);
  const hasil = [];
  for (const pola of POLA_BERLAKU) {
    for (const m of String(teks).matchAll(pola.rx)) {
      if (pola.tolak?.(teks, m) || bukanMasaKode(teks, m)) continue;
      const iso = isoDari(pola, m, waktuPesan);
      if (iso && !hasil.some((h) => Math.abs(h.i - m.index) < 3)) hasil.push({ i: m.index, iso });
    }
  }
  return hasil.sort((a, b) => a.i - b.i);
}

/**
 * Kode resmi dari satu pengumuman. `asal` = nama pengirim webhook Follow
 * ("Anime Pixel Legends #codes") — nama channel asal ikut jadi konteks.
 * `konteks` = pengumuman ini memang bicara soal kode (kata code/redeem/gift di
 * teks atau nama channel) — syarat gambarnya dibaca OCR bila teks tak memuat kode.
 * @returns {{ kode: {code:string, reward:string|null, endsAt:string|null}[], semuaLamaMati: boolean, konteks: boolean }}
 */
// Hadiah generik yang bukan rincian ("FOR REWARDS", "for loot!").
const HADIAH_KOSONG = /^(?:(?:a|some)\s+)?(?:free\s+)?(?:rewards?|loot|gifts?|goodies|freebies|prizes?|items?|jump\s*start|head\s*start)$/i;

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
    butir.push(rapikan(tanpaFormat(m[1])));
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

export function kodeDariPengumuman(teks, { asal = "", waktu = null } = {}) {
  const s = String(teks ?? "");
  // Isi TAUTAN tak dihitung: postingan Facebook Whiteout Survival yang dicerminkan
  // ke #social_media_feed selalu ditutup "Official Store: …/wos?code=636b53121e"
  // (kode afiliasi toko) — dulu membuat tiap postingan bergambar dibaca OCR lalu
  // membuka alarm cek-kode palsu (issue #4, 17 Des 2026). Kode di tautan
  // penukaran resmi tetap dibaca aturan d) di bawah.
  const konteks = KONTEKS.test(s.replace(/https?:\/\/\S+/g, " ")) || KONTEKS.test(asal) || /gift/i.test(asal);
  const hasil = [];
  const tambah = (code, reward = null, { angka = false, pendek = false } = {}) => {
    const k = rapikan(code);
    if (!layak(k, { angka, pendek })) return;
    const ada = hasil.find((h) => h.code.toLowerCase() === k.toLowerCase());
    if (ada) { ada.reward ??= reward ? rapikan(tanpaFormat(reward)) || null : null; return; }
    // Hadiah tanpa tanda format Discord; kata-katanya verbatim.
    const h = reward ? rapikan(tanpaFormat(reward)) : null;
    hasil.push({ code: k, reward: h || null, endsAt: null });
  };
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
      if (/^[^\p{L}\p{N}]*(?:new|active|current|working|latest|all|exclusive|special|bonus|secret|free)?\s*(?:redeem\s+|redemption\s+|promo\s+)?codes?\s*[^\p{L}\p{N}]*$/iu.test(bersih)) {
        daftar = true;
        dapatDaftar = 0;
        pengantar = 0;
      } else if (daftar) {
        if (!bersih) {
          if (dapatDaftar) daftar = false;
          continue;
        }
        const d = bersih.match(new RegExp(`^[•\\-*·▸►\\s]*(${KODE})\\s+[=:–—-]\\s+(.+)$`, "u"));
        if (d && /^[A-Z0-9][A-Z0-9_!.\-]*$/.test(d[1]) && HADIAH.test(d[2])) {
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
      const a = la.match(new RegExp(`^[^\\p{L}\\p{N}]*(?:(?:(?:[\\p{L}'’-]+\\s+){0,2}(?:gift|redeem|redemption)\\s*|new\\s*|free\\s*)?codes?!?(?:\\s+for\\s+(?:all\\s+)?(?:our\\s+)?\\p{L}+)?|rc|交換コード|리딤코드)\\s*[:：]\\s*[*_\`"“'‘\\s]*(${KODE})\\s*[*_\`"”'’]*(?:\\s+[-–—]\\s+(.+)|\\s+for\\s+(.+)|\\s*\\([^)]*\\))?(?:\\s*(?:<@[!&]?\\d+>|<#\\d+>|@[\\p{L}\\p{N}][^\\n]*|<a?:\\w+:\\d+>|[\\p{Extended_Pictographic}\\uFE0F\\u200D]))*\\s*$`, "iu"));
      if (a) {
        // "Reward: …" atau "Redeem it for **1 Ghost Key** and **250 candy**. Go flip…" (Huss Valley).
        const lanjut = /^rewards?\s*[:：]/i.test(baris[i + 1] ?? "") ? baris[i + 1].replace(/^rewards?\s*[:：]\s*/i, "")
          : (tanpaFormat(baris[i + 1] ?? "").match(/^\s*(?:(?:redeem|use)\s+(?:it|this(?:\s+code)?)|(?:new\s+)?code)\s+for\s+(.+)$/i)?.[1] ?? null);
        const atas = (baris[i - 1] ?? "").trim();
        // Hadiah beraksara Jepang/Korea tak dipakai: situs dwibahasa ID/EN, dan
        // pengumuman globalnya menyusul dengan nama item resmi bahasa Inggris.
        const dariAtas = /[×✕]\s?\d|\sx\d/i.test(atas) && !/\bcodes?\b/i.test(atas) && !/[\u3040-\u30ff\uac00-\ud7af]/.test(atas) && atas.length < 120
          ? atas.replace(/^[^\p{L}\p{N}]*(?:day\s*\d+\s*[:：]\s*)?/iu, "") : null;
        // "CODE: **SPOILER** FOR SECRET DEV PLANE", "CODE: RAMBO for 50k - congrats to …" (Driving Empire).
        const untukA = a[3] ? potongHadiah(a[3]).replace(/^(?:the|an?)\s+/i, "").replace(/[!.:\s*_]+$/, "").replace(/[^\p{L}\p{N})$]+$/gu, "") : null;
        tambah(a[1], a[2] ?? (untukA || null) ?? (lanjut ? potongHadiah(lanjut).replace(/[!.:\s*_]+$/, "") : null) ?? dariAtas ?? butirLangsung(baris, i));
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
            if (!awal || !layak(rapikan(awal[1])) || /^[|,;/]/.test(awal[2]) || /["“][^"”\s]{3,}["”]/.test(awal[2])) break;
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
      // e) kalimat "Redeem KODE to claim your HADIAH!" / "Use code KODE for HADIAH" /
      //    "USE CODE: KODE for HADIAH!".
      //    Hadiah = frasa sesudah claim/get/receive, verbatim, tanpa tanda seru.
      //    Juga "enter the coupon code '777INFINITE' to get 100 Super Awakening Coins" (tweet 7DS).
      //    Guardian Tales: "Claim \"GTBF2025\" to receive 10 Summon Controllers …".
      const e = l.match(new RegExp(`\\b(?:redeem|use|enter|claim)(?:\\s+the)?(?:\\s+(?:coupon|gift|redemption|promo)?\\s*codes?)?\\s*[:：]?\\s+(?:the\\s+)?(?:code\\s+)?[*_\`"“'‘]*(${KODE})[*_\`"”'’]*(?:\\s+codes?)?\\s+(to|for|and)\\b\\s*(.*)$`, "i"));
      // Kata biasa ("Judgment") diterima bila berkutip/bertanda: 'Redeem the "Judgment"
      // code for …', Evade "use the code `iloveevadewinterupdate` for 20 points".
      const depan = e ? e[0].slice(0, e[0].indexOf(e[1])) : "";
      const berkutip = e && /(?:["“'‘`]|\*\*|__)$/.test(depan);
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
        if (e3 && jelasKode(rapikan(e3[1]))) { tambah(e3[1], daftarHadiah(baris, i)); continue; }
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
        const kutip = [...tanpaFormat(l).matchAll(new RegExp(`["“'‘]([^"”'’\\s]{4,${KODE_MAKS}})["”'’]`, "g"))].map((x) => rapikan(x[1]))
          .filter((x) => new RegExp(`^${KODE}$`).test(x) && (jelasKode(x) || /\bcodes?\b/i.test(l)));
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
      const b = l.match(new RegExp(`^[•\\-*·▸►\\s]*[*_\`]*(${KODE})[*_\`]*\\s+[-–—:=]\\s+(.+)$`, "u"));
      if (b && jelasKode(rapikan(b[1])) && (HADIAH.test(b[2]) || /\d/.test(b[1]))) { tambah(b[1], b[2]); continue; }
    }
    // c) kode di dalam `backtick`, termasuk kotak kode multi-baris
    //    ("```\nABIRTHDAYSONGFORNIKKI\n```", Pear-Pal Infinity Nikki #redeem-codes).
    for (const [, x] of s.matchAll(new RegExp(`\`{1,3}([^\`\\n]{3,${KODE_MAKS}})\`{1,3}`, "g"))) tambah(x);
    for (const [, x] of s.matchAll(new RegExp(`\`\`\`(?:[A-Za-z]{0,12})?[^\\S\\n]*\\n([^\`\\n]{3,${KODE_MAKS}})\\n[^\\S\\n]*\`\`\``, "g"))) tambah(x.trim());
  }
  // d) tautan halaman tukar resmi berisi ?code= (bukan toko/top-up).
  for (const [url, x] of s.matchAll(/https?:\/\/[^\s)>\]]*?(?:gift|redemption|redeem)[^\s)>\]]*?[?&]code=([A-Za-z0-9]{4,30})/gi)) if (!/store|shop|pay/i.test(url)) tambah(x);
  // Masa berlaku. Pesan dengan BEBERAPA tanggal berbeda (Pear-Pal Infinity Nikki:
  // "Expires: 24 Jul … MOMOWISHESNIKKILISTENS … Expires: 9 Agu … EYESONTHEGOLDENFEAST")
  // → tiap kode memakai pernyataan terdekat: yang DI ATASNYA bila pesan dibuka
  // dengan tanggal, yang DI BAWAHNYA bila tanggal ditulis sesudah tiap kode.
  const pernyataan = semuaBerlaku(s, waktu);
  if (new Set(pernyataan.map((p) => p.iso)).size >= 2 && hasil.length) {
    const kecil = s.toLowerCase();
    const posisi = (c) => kecil.indexOf(c.toLowerCase());
    const pertama = Math.min(...hasil.map((h) => posisi(h.code)).filter((x) => x >= 0));
    const kepala = pernyataan[0].i < pertama;
    for (const h of hasil) {
      const p = posisi(h.code);
      const atas = pernyataan.filter((x) => x.i < p).at(-1), bawah = pernyataan.find((x) => x.i > p);
      h.endsAt = (kepala ? atas ?? bawah : bawah ?? atas)?.iso ?? null;
    }
  } else {
    const endsAt = tanggalBerlaku(s, waktu);
    if (endsAt) for (const h of hasil) h.endsAt = endsAt;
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
  // Bentuk kode yang LEBIH PANJANG dari KODE_MAKS (dalam `backtick`/**tebal**/
  // "kutip" atau tepat sesudah kata "code") tak ditebak — dicatat supaya
  // baca-discord menandainya `ragu` → alarm cek-kode (GitHub Issue → email).
  const kepanjangan = new Set();
  if (konteks) {
    const PANJANG = `[A-Za-z0-9][A-Za-z0-9_!.\\-]{${KODE_MAKS},199}`;
    for (const [, x] of s.matchAll(new RegExp(`(?:\`{1,3}|\\*\\*|__|["“'‘])(${PANJANG})(?:\`{1,3}|\\*\\*|__|["”'’])`, "g"))) kepanjangan.add(x);
    for (const [, x] of s.matchAll(new RegExp(`\\bcodes?\\s*[:：]?\\s+[*_\`"“'‘]*(${PANJANG})(?![A-Za-z0-9_!.\\-])`, "gi"))) kepanjangan.add(x);
  }
  return { kode: hasil, semuaLamaMati: MATI_SEMUA.test(s), konteks, ...(kepanjangan.size ? { kepanjangan: [...kepanjangan] } : {}) };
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

// Thai (Native Southerner): "มี 40,000 สิทธิ์" = 40.000 klaim; "ใครมาก่อนได้ก่อน" = siapa cepat dia dapat.
const KUOTA_ANGKA = /\bfirst\s+([\d,.]+)\s*(?:only|people|players|users|redemptions)\b|先着\s*([\d,.]+)|선착순\s*([\d,.]+)|([\d,.]+)\s*สิทธิ์/i;
const jumlahKuota = (s) => {
  const m = String(s ?? "").match(KUOTA_ANGKA);
  return m ? Number(String(m[1] ?? m[2] ?? m[3] ?? m[4]).replace(/[,.]/g, "")) || 0 : 0;
};

export function tingkatKuota(teks) {
  const s = String(teks ?? "");
  if (!SEGERA_MATI.test(s)) return null;
  const n = jumlahKuota(s);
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
export function infoKuota(teks) {
  const s = String(teks ?? "");
  if (!SEGERA_MATI.test(s)) return null;
  const jumlah = jumlahKuota(s) || null;
  const antre = /\bfirst[- ]come\b|ใครมาก่อนได้ก่อน/i.test(s);
  const segera = !jumlah && !antre && /\b(?:expires?|expiring)\s+soon\b|\buse it quickly\b/i.test(s);
  return segera ? { jumlah: null, segera: true } : { jumlah };
}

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

