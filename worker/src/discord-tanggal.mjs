// Masa berlaku kode dari teks pengumuman Discord (ditulis ulang 18 Des 2026).
//
// Cara lama: satu pola per kalimat — "until December 20" mana pun dianggap masa
// berlaku kode, jadi "skin Santa tersedia sampai 20 Des" ikut mematikan kodenya,
// "11:59 PM" terbaca 11:59 siang, dan "PST" dianggap UTC. Sekarang dua tahap:
//   1. cari SEMUA tanggal/waktu di teks (stempel <t:…>, angka, nama bulan, rentang,
//      relatif "in 2 weeks");
//   2. tiap tanggal dinilai dari kalimatnya: ada penanda AKHIR masa berlaku, dan
//      yang berakhir memang KODE-nya — bukan event/skin/sale.
// Ragu → tanpa tanggal. Vonis mati Discord resmi menimpa status aktif sumber lain,
// jadi tanggal yang salah = kode aktif hilang dari situs.
//
// Teksnya harus sudah disiapkan (siapkanTeks di discord-kode.mjs): bahasa lain sudah
// berlabel Inggris, jam sudah 24 jam.

const BULAN = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
const NAMA_BULAN = "(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sept?(?:ember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)";
const HARI = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
const ANGKA_KATA = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, twelve: 12, fourteen: 14 };

// ── ZONA WAKTU ─────────────────────────────────────────────────────────────
const ZONA = "(?:(?:UTC|GMT)(?:\\s*[+\\-−–]\\s*\\d{1,2}(?::?[03]0)?)?|P[SD]?T|E[SD]?T|C[SD]T|M[SD]T|CES?T|BST|JST|KST|ICT|WIB|WITA|SGT|HKT|MSK|BRT|(?:pacific|eastern|thai|bangkok|beijing|korea(?:n)?|japan)(?:\\s+standard)?\\s+time)";
const TETAP = { PST: -8, PDT: -7, EST: -5, EDT: -4, CST: -6, CDT: -5, MST: -7, MDT: -6, CET: 1, CEST: 2, BST: 1, JST: 9, KST: 9, ICT: 7, WIB: 7, WITA: 8, SGT: 8, HKT: 8, MSK: 3, BRT: -3, THAITIME: 7, BANGKOKTIME: 7, BEIJINGTIME: 8, KOREATIME: 9, KOREANTIME: 9, JAPANTIME: 9 };
const minggu = (y, bulan, ke) => 1 + ((7 - new Date(Date.UTC(y, bulan, 1)).getUTCDay()) % 7) + 7 * (ke - 1);
/** Musim panas AS: Minggu ke-2 Maret – Minggu ke-1 November. */
const panasAS = (y, m, d) => Date.UTC(y, m, d) >= Date.UTC(y, 2, minggu(y, 2, 2)) && Date.UTC(y, m, d) < Date.UTC(y, 10, minggu(y, 10, 1));
/** Selisih jam sebuah zona dari UTC pada tanggal itu; tak dikenal → null. */
export function selisihZona(zona, y, m, d) {
  const z = String(zona ?? "").toUpperCase().replace(/\s+|STANDARD/g, "").replace(/[−–]/g, "-");
  if (!z) return null;
  const n = z.match(/^(?:UTC|GMT)(?:([+-])(\d{1,2})(?::?([03])0)?)?$/);
  if (n) return n[1] ? (n[1] === "-" ? -1 : 1) * (Number(n[2]) + (n[3] === "3" ? 0.5 : 0)) : 0;
  if (z === "PT" || z === "PACIFICTIME") return panasAS(y, m, d) ? -7 : -8;
  if (z === "ET" || z === "EASTERNTIME") return panasAS(y, m, d) ? -4 : -5;
  return TETAP[z] ?? null;
}

// ── TANGGAL ────────────────────────────────────────────────────────────────
const JAM = "(?:[ \\t]*,?[ \\t]*(?:[|@·-]|at|–|à|às|a|um|alle|saat|jam|pukul|lúc|в)?[ \\t]*\\(?(?<jam>\\d{1,2}):(?<mnt>\\d{2})(?::\\d{2})?)?";
// "(UTC+8)", "PST", juga "(Server Time, UTC-5)".
const DI_ZONA = `(?:[ \\t]*[,(|]?[ \\t]*(?:(?<=\\()[^()\\n\\d]{2,30}?[ ,])?(?<zona>${ZONA})\\b[ \\t]*\\)?)?`;
const EKOR = `(?:[ \\t]*\\((?:sun|mon|tue|wed|thu|fri|sat)[a-z]*\\.?\\))?${JAM}${DI_ZONA}`;
const P = [
  // Stempel Discord: nilainya persis dari developer.
  // Gaya stempel Discord: t T d D f F R, ditambah s S yang lebih baru (Roll for Cars, 21 Des 2026: "expires at: <t:…:s>").
  { rx: /<t:(\d{9,11})(?::[a-zA-Z])?>/g, iso: (m) => Number(m[1]) * 1000 },
  // Jam dulu: "23:59, DEC 23 (UTC+8)", "23:59 PST on December 20, 2026".
  { rx: new RegExp(`(?<![\\d:])(?<jam>\\d{1,2}):(?<mnt>\\d{2})(?::\\d{2})?[ \\t]*\\(?(?<zona2>${ZONA})?\\)?[ \\t]*(?:,|on)?[ \\t]*(?:on[ \\t]+)?(?<bln>${NAMA_BULAN})\\.?[ \\t]+(?<tgl>\\d{1,2})(?:st|nd|rd|th)?(?![\\d:])(?:,?[ \\t]*(?<thn>20\\d{2}))?${DI_ZONA}`, "gi") },
  { rx: new RegExp(`(?<![\\d:])(?<jam>\\d{1,2}):(?<mnt>\\d{2})[ \\t]*(?:,|on)?[ \\t]*(?<thn>20\\d{2})[-/.](?<bln>\\d{1,2})[-/.](?<tgl>\\d{1,2})(?![\\d/]|[ \\t]*\\d{1,2}:\\d{2})${DI_ZONA}`, "gi") },
  { rx: new RegExp(`(?<![\\d/.-])(?<thn>20\\d{2})[-/.](?<bln>\\d{1,2})[-/.](?<tgl>\\d{1,2})(?![\\d/])T?${EKOR}`, "gi") },
  { rx: new RegExp(`\\b(?<bln>${NAMA_BULAN})\\.?[ \\t]+(?<tgl>\\d{1,2})(?:st|nd|rd|th)?(?![\\d:])(?:[ \\t]*[-–—~][ \\t]*(?<tgl2>\\d{1,2})(?:st|nd|rd|th)?(?![\\d:/]))?(?:,?[ \\t]*(?<thn>20\\d{2})(?!:))?${EKOR}`, "gi") },
  { rx: new RegExp(`(?<![\\d:/.])(?<tgl>\\d{1,2})(?:st|nd|rd|th)?[ \\t]+(?:of[ \\t]+)?(?<bln>${NAMA_BULAN})\\b\\.?(?:,?[ \\t]*(?<thn>20\\d{2})(?!:))?${EKOR}`, "gi") },
  // Titik = gaya Eropa (hari.bulan.tahun); garis miring = AS (bulan/hari/tahun) kecuali mustahil.
  { rx: new RegExp(`(?<![\\d/.-])(?<tgl>\\d{1,2})\\.(?<bln>\\d{1,2})\\.(?<thn>20\\d{2}|\\d{2})(?![\\d.])${EKOR}`, "gi") },
  { rx: new RegExp(`(?<![\\d/.-])(?<a>\\d{1,2})/(?<b>\\d{1,2})(?:/(?<thn>20\\d{2}|\\d{2}))?(?![\\d/])${EKOR}`, "gi") },
  { rx: /\b(?:(?<n>\d{1,3})|(?<kata>an?|one|two|three|four|five|six|seven|eight|nine|ten|twelve|fourteen))(?:[ \t]*|-)(?:more[ \t]+)?(?<unit>minutes?|mins?|hours?|hrs?|h|days?|d|weeks?|wks?|months?)\b(?!-)/gi, relatif: true },
  { rx: /\b(?<hari>tomorrow|today|tonight|(?:this[ \t]+|next[ \t]+|on[ \t]+)?(?:sunday|monday|tuesday|wednesday|thursday|friday|saturday))\b/gi, harian: true },
  { rx: /\b(?:the[ \t]+)?end[ \t]+of[ \t]+(?:the[ \t]+|this[ \t]+)?(?<akhir>month|week|year|jan(?:uary)?|feb(?:ruary)?|march|april|may|june|july|august|september|october|november|december)\b/gi, akhirDari: true },
];

const indeksBulan = (x) => (/^\d+$/.test(x) ? Number(x) - 1 : BULAN[String(x).slice(0, 3).toLowerCase()]);

function nilai(p, m, pesan, zonaBawaan) {
  if (p.iso) return { ms: p.iso(m), tepat: true };
  const g = m.groups;
  if (p.relatif) {
    const n = g.n ? Number(g.n) : ANGKA_KATA[g.kata.toLowerCase()];
    const u = g.unit.toLowerCase();
    const satu = u.startsWith("mo") ? 30 * 864e5 : u.startsWith("w") ? 7 * 864e5 : u.startsWith("d") ? 864e5 : u.startsWith("h") ? 3600e3 : 6e4;
    return n ? { ms: pesan + n * satu, relatif: true } : null;
  }
  const akhirHari = (t) => { const d = new Date(t); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), 23 - zonaBawaan, 59, 59); };
  if (p.harian) {
    const k = g.hari.toLowerCase();
    if (/today|tonight/.test(k)) return { ms: akhirHari(pesan), harian: true };
    if (/tomorrow/.test(k)) return { ms: akhirHari(pesan + 864e5), harian: true };
    const ke = HARI.findIndex((h) => k.endsWith(h));
    let beda = (ke - new Date(pesan).getUTCDay() + 7) % 7;
    if (beda === 0 || (/^next/.test(k) && beda < 7)) beda += beda === 0 ? 7 : 0;
    return { ms: akhirHari(pesan + beda * 864e5), harian: true };
  }
  if (p.akhirDari) {
    const d = new Date(pesan), k = g.akhir.toLowerCase();
    if (k === "week") return { ms: akhirHari(pesan + ((7 - d.getUTCDay()) % 7) * 864e5) };
    const y = d.getUTCFullYear(), b = k === "month" ? d.getUTCMonth() : k === "year" ? 11 : indeksBulan(k);
    const th = b < d.getUTCMonth() ? y + 1 : y;
    return { ms: Date.UTC(th, b + 1, 0, 23 - zonaBawaan, 59, 59) };
  }
  let b, h;
  if (g.a !== undefined) {
    // AS: bulan/hari. Angka pertama >12 → hari/bulan.
    [b, h] = Number(g.a) > 12 ? [Number(g.b) - 1, Number(g.a)] : [Number(g.a) - 1, Number(g.b)];
  } else [b, h] = [indeksBulan(g.bln), Number(g.tgl2 ?? g.tgl)];
  if (b === undefined || b < 0 || b > 11 || h < 1 || h > 31) return null;
  const jam = g.jam != null ? Number(g.jam) : 23, mnt = g.mnt != null ? Number(g.mnt) : 59;
  if (jam > 29 || mnt > 59) return null; // Jepang menulis "24時59分" / "25時"
  let y = g.thn ? Number(g.thn) : new Date(pesan).getUTCFullYear();
  if (y < 100) y += 2000;
  const zona = g.zona ?? g.zona2 ?? null;
  // "23:59" = sampai akhir menit itu; "00:00" = tepat pukul itu.
  const pada = (th) => Date.UTC(th, b, h, 0, 0, mnt === 59 ? 59 : 0) + (jam - (selisihZona(zona, th, b, h) ?? zonaBawaan)) * 3600e3 + mnt * 6e4;
  if (!g.thn && pada(y) < pesan - 864e5) y += 1; // "Jan 5" di pengumuman Desember = tahun depan
  return { ms: pada(y), bertahun: !!g.thn, rentangPendek: g.tgl2 != null };
}

// ── PENILAIAN KALIMAT ──────────────────────────────────────────────────────
// Penanda AKHIR tepat di depan tanggal.
const AKHIR = /(?:\b(?:until|till|til|thru|through|before|by|no\s+later\s+than|expires?|expiring|expired?|expir(?:y|ation)|ends?|ending|closes|deadline|valid(?:ity)?|redeemable|usable|good|last\s+(?:day|chance)|cut-?off|period|duration|lasts?)\b|⏰|⌛|⏳|~)(?:[\s*_`]+(?:date|time|period|on|at|is|of|the|until|till|to|by|day|this|coming))*[\s*_`:：–—\-,.()|~>»"'“”\[\]→➜▶►]*$/iu;
// Penanda akhir untuk durasi ("in 3 days", "for 48 hours").
const AKHIR_RELATIF = /\b(?:(?:expires?|expiring|ends?|ending|gone|disappears?|deleted|removed|disabled|leaves?|leaving|closes?)\s+(?:in|within|after)|(?:available|valid|active|lasts?|last|up|works?|working|live|usable|redeemable|good)\s+(?:only\s+)?(?:for|within)|(?:redeem|use|claim|enter)\b[^\n.!?]{0,40}\b(?:within|in)|you(?:'ll|\s+only)?\s+have|only\s+(?:lasts?|for)|within|duration|valid(?:ity)?(?:\s+period)?|expiry|expires?)(?:\s+(?:the\s+next|next|only|just|about|around|roughly|approximately|approx\.?|less\s+than|under|exactly|another|a\s+total\s+of|the))*[\s*_`:：~(]*$/i;
const AKHIR_STEMPEL = /\b(?:expires?|expiring|ends?|ending|gone|disappears?|deleted|removed|disabled|closes?)\s+(?:in|within|after)[\s*_`:：~(]*$/i;
const AWAL = /\b(?:from|starting|starts?|begins?|beginning|since|launch(?:es|ing)?|releas(?:es?|ing)|opens?|go(?:es|ing)?\s+live|live|arriv(?:es|ing)|coming|posted|updated?|as\s+of|between)(?:\s+(?:on|at|the|date|time))*[\s*_`:：(]*$/i;
const DARI = /\b(?:from|between|redeem\w*|available|active|valid)\b[^\n]{0,12}$/i;
const PEMISAH_RENTANG = /^[\s*_`)]*(?:[-–—~〜～]|valid\s+until:?|to|through|thru|until|till|→|->|and)[\s*_`(]*$/i;
// Yang berakhir bukan kode.
const BUKAN_KODE = /\b(?:bundles?|sales?|shop|store|offers?|discounts?|banners?|pass(?:es)?|events?|boosts?|weekends?|crates?|skins?|outfits?|costumes?|seasons?|maintenance|downtime|tournaments?|collab(?:oration)?s?|quests?|missions?|livestreams?|streams?|giveaways?|contests?|beta|tests?|playtests?|votes?|voting|polls?|pre-?registrations?|servers?|update|patch|version|drops?|packs?|summons?|gacha|rate-?up|login|check-?in|survey|applications?|auction|raid|map|mode|double\s+\w+|\d+(?:\.\d+)?x)\b/i;
const KATA_KODE = /\b(?:codes?|rc|coupons?|cd-?keys?|redeem\w*|redemption)\b/i;
// Kata yang boleh mendahului penanda bila kalimatnya tak menyebut apa yang berakhir
// ("Hurry, it expires on …", "Available until …", "This one is only valid until …").
const KATA_NETRAL = new Set("this that it its it's they these those them both all each one is are be will only just valid available redeemable usable active good time limited hurry up now so and but or make sure to use claim get grab yours yourself before the a an period expiry expiration expires expire ends end date deadline validity last day until till can you your have has note notes please remember don't dont miss out which also can't cannot after be very soon quick quickly works work working in game ingame on at of for with here's new free gift gifts reward rewards enjoy duration lasts still live go going registration registered register entered".split(" "));

/** Kalimat tempat posisi `i` berada: dibatasi baris, titik/seru/tanya, dan kurung. */
function kalimat(s, i, j) {
  const a = s.lastIndexOf("\n", i - 1) + 1;
  let b = s.indexOf("\n", j), awal = a;
  if (b < 0) b = s.length;
  for (const m of s.slice(a, i).matchAll(/[.!?。！？]["'”*_`)]*\s+(?=\S)|[(（]/g)) {
    if (/[(（]/.test(m[0]) && /[)）]/.test(s.slice(a + m.index, i))) continue; // kurungnya sudah ditutup
    // "Dec. 20", "approx. 3 days" bukan akhir kalimat.
    if (/(?:^|\W)(?:jan|feb|mar|apr|jun|jul|aug|sept?|oct|nov|dec|approx|no)\.$/i.test(s.slice(a, a + m.index + 1))) continue;
    awal = a + m.index + m[0].length;
  }
  const sisa = s.slice(j, b), p = sisa.search(/[.!?。！？](?:\s|$)|[)）\]]/);
  // Di dalam kurung → teks di depan kurungnya ("Getaway Bundle (Limited, until Dec 5)").
  const buka = awal > a && /[(（]\s*$/.test(s.slice(a, awal)) ? s.slice(a, awal) : null;
  return { awal, akhir: p < 0 ? b : j + p, baris: s.slice(a, b), luar: buka };
}

// "```TAKE_YOUR_TIME```" lalu "1 lucky style spin, EXPIRES <t:…:R>" (Volleyball Legends, 29 Des 2026): baris tepat di
// bawah kode yang sendirian di barisnya, isinya cuma jumlah hadiah lalu kapan berakhirnya.
const BARIS_HADIAH = /^[^\p{L}\p{N}\n]*\d[\p{L}\p{N} \t,.+&'’*_-]*$/u;
/** Kode (huruf kecil) yang sendirian di baris tepat di atas posisi `awal`, atau null. Pagar ``` dilewati, baris kosong tidak. */
function kodeDiAtas(s, awal, kecil) {
  const atas = s.slice(0, s.lastIndexOf("\n", awal - 1) + 1).split("\n").slice(0, -1).reverse().find((l) => !/^\s*```\s*$/.test(l));
  const isi = (atas ?? "").replace(/[`*_\s]*$/, "").replace(/^[`*_\s]*/, "").toLowerCase();
  return kecil.find((k) => k === isi) ?? null;
}

/**
 * SEMUA masa berlaku KODE dalam teks, urut posisi: [{ i, iso }]. `kode` = tanggalnya cuma milik kode itu.
 * @param {string} teks  teks siap baca (siapkanTeks)
 * @param {string|null} waktuPesan  waktu terbit (untuk tahun & durasi relatif)
 * @param {{ zona?: number, kode?: string[], asing?: boolean }} o  zona bawaan bahasa itu; kode
 *   yang sudah terbaca; `asing` = teks terjemahan (kata di sekitarnya belum tentu dikenal)
 */
export function semuaBerlaku(teks, waktuPesan, { zona = 0, kode = [], asing = false } = {}) {
  const s = String(teks ?? "");
  const tahuWaktu = Number.isFinite(Date.parse(waktuPesan ?? ""));
  const pesan = tahuWaktu ? Date.parse(waktuPesan) : Date.now();
  // 1. Semua tanggal, tanpa tumpang tindih (pola pertama menang).
  const t = [];
  for (const p of P) {
    for (const m of s.matchAll(p.rx)) {
      const i = m.index, j = i + m[0].length;
      if (t.some((x) => i < x.j && j > x.i)) continue;
      const n = nilai(p, m, pesan, zona);
      if (n && Number.isFinite(n.ms)) t.push({ i, j, ...n, relatif: !!p.relatif, harian: !!p.harian });
    }
  }
  t.sort((a, b) => a.i - b.i);
  // "until Saturday, December 12": nama hari di samping tanggalnya bukan tanggal sendiri.
  for (let x = t.length - 1; x >= 0; x--) if (t[x].harian && (t[x + 1]?.i - t[x].j <= 4 || t[x].i - (t[x - 1]?.j ?? -99) <= 4) && [t[x + 1], t[x - 1]].some((y) => y && !y.harian && !y.relatif && Math.min(Math.abs(y.i - t[x].j), Math.abs(t[x].i - y.j)) <= 4)) { const [h] = t.splice(x, 1); if (t[x] && t[x].i - h.j <= 4) t[x].mulai = h.i; }
  const kecil = kode.map((k) => String(k).toLowerCase());
  const hasil = [];
  for (let x = 0; x < t.length; x++) {
    const d = t[x];
    // Rentang "A – B" → yang dipakai akhirnya; penandanya di depan A.
    const lanjut = t[x + 1];
    if (lanjut && !d.relatif && !lanjut.relatif && PEMISAH_RENTANG.test(s.slice(d.j, lanjut.i))) {
      // "du 11 décembre jusqu'au 20 décembre": penandanya ada di antara keduanya.
      if (!/\buntil\b/i.test(s.slice(d.j, lanjut.i))) lanjut.dari = d.dari ?? d;
      continue;
    }
    const mulai = (d.dari ?? d).mulai ?? (d.dari ?? d).i;
    const { awal, akhir, baris, luar } = kalimat(s, mulai, d.j);
    let depan = s.slice(awal, mulai);
    let isi = s.slice(awal, akhir);
    // Tanggal di awal baris, labelnya sendirian di baris atasnya ("Redemption Period\nUntil …").
    if (!/[\p{L}\p{N}]/u.test(depan)) {
      const atas = s.slice(0, awal).split("\n").slice(0, -1).reverse().find((l) => l.trim());
      if (atas && atas.length <= 60 && !/[.!?]\s*$/.test(atas)) { depan = `${atas} ${depan}`; isi = `${atas} ${isi}`; }
    }
    // Batas undian/ikutan ("抽選 … をフォロー … 締切 1/7") di bagian yang tak memuat kode.
    {
      const atas = s.slice(0, mulai), bawah = s.slice(d.j);
      const GARIS = /\n(?:ー|[^\p{L}\p{N}\n]){6,}\n|\n\s*\n/gu;
      const g = [...atas.matchAll(GARIS)].at(-1), h = bawah.search(/\n(?:ー|[^\p{L}\p{N}\n]){6,}\n|\n\s*\n/u);
      const bagian = atas.slice(g ? g.index + g[0].length - 1 : 0) + bawah.slice(0, h < 0 ? undefined : h);
      if (/\b(?:retweet|repost|giveaway|raffle|winners?|follow(?:\s+us|\s+@|ers)?|entr(?:y|ies)|participate)\b|抽選|抽獎|抽奖|フォロー|リポスト|リツイート|추첨|리트윗|팔로우|โปรดติดตาม|sorteo|sorteio|tirage|gewinnspiel|verlosung|undian/iu.test(bagian) && !kode.some((k) => bagian.toLowerCase().includes(String(k).toLowerCase()))) continue;
    }
    const rentang = !!d.dari || d.rentangPendek;
    // Stempel juga ditulis seperti durasi: "EXPIRES in <t:…:R>" (Volleyball Legends, 25 Des 2026).
    const tanda = d.relatif ? depan.match(AKHIR_RELATIF) : depan.match(AKHIR) ?? (d.tepat ? depan.match(AKHIR_STEMPEL) : null) ?? (rentang ? depan.match(DARI) : null);
    if (!tanda) continue;
    if (!rentang && AWAL.test(depan)) continue;
    // 2. Apakah KODE yang berakhir?
    const milikAtas = /\bexpir/i.test(tanda[0]) && BARIS_HADIAH.test(depan.slice(0, tanda.index)) && !BUKAN_KODE.test(depan) && !KATA_KODE.test(isi) ? kodeDiAtas(s, mulai, kecil) : null;
    const adaKode = !!milikAtas || KATA_KODE.test(isi) || kecil.some((k) => isi.toLowerCase().includes(k));
    const subjek = depan.slice(0, tanda.index).replace(/<[^>]+>|https?:\S+|\bfirst\s+[\d,.]+\s+players\b/g, " ");
    const kata = subjek.toLowerCase().match(/[\p{L}\d][\p{L}\d.'’-]*/gu) ?? [];
    // Kata benda terdekat di depan penanda ("the event ends on …" walau kalimatnya menyebut code).
    const inti = kata.filter((k) => !KATA_NETRAL.has(k.replace(/’/g, "'")) || /^(?:codes?|it|they|them|this|these)$/.test(k));
    const dekat = inti.slice(-2).join(" ");
    if (BUKAN_KODE.test(dekat) && !KATA_KODE.test(dekat) && !(/[|｜]\s*$/.test(subjek) && kecil.some((k) => subjek.toLowerCase().includes(k))) && !/\b(?:it|they|them|this|these)$/.test(dekat)) continue;
    if (!adaKode) {
      if (BUKAN_KODE.test(isi.replace(/\([^)]*\)/g, " "))) continue;
      // Keterangan dalam kurung milik kata di depannya: "Getaway Bundle (Limited, until Dec 5)".
      const milik = (x) => !!x && !KATA_KODE.test(x) && !kecil.some((k) => x.toLowerCase().includes(k)) && BUKAN_KODE.test(x);
      if (milik(luar)) continue;
      // Judul bagian tepat di atasnya: "# 2X Lucky Event" lalu "FROM … to …".
      const judul = s.slice(0, s.lastIndexOf("\n", mulai - 1) + 1).split("\n").reverse().find((l) => l.trim())?.trim();
      const kuat = /\b(?:valid\w*|expir\w+|redemption|redeem\w*)\b/i.test(tanda[0]);
      const berjudul = judul && (/^#{1,3}\s/.test(judul) || /^(?:\*\*|__)[^:：]+(?:\*\*|__)$/.test(judul));
      if (judul && judul.length <= 80 && (berjudul || !kuat) && milik(judul)) continue;
      // Penanda polos ("bis zum 30.11.", "hasta el …") di kalimat asing yang panjang dan tak
      // menyebut kode: yang berakhir belum tentu kodenya (kampanye, event).
      if (asing && /\buntil\b/i.test(tanda[0]) && !/\b(?:valid|expir|redeem|redemption|period)/i.test(tanda[0]) && (isi.slice(isi.indexOf(tanda[0])).replace(/\([^)]*\)/g, " ").replace(/(\d\s*),\s*\p{L}[\s\S]*$/u, "$1").match(/\p{L}{3,}/gu) ?? []).length > 6) continue;
      // …tapi yang pendek ("Il reste until …", "Se puede canjear until …") = kodenya.
      const pendekAsing = asing && inti.length <= 6;
      const kuatJuga = /\b(?:valid\w*|expir\w+|redemption|period)\b/i.test(tanda[0]);
      if (!(asing && kuatJuga) && !pendekAsing && kata.some((k) => /\p{L}/u.test(k) && !(asing && /[^\x00-\x7f]/.test(k)) && !KATA_NETRAL.has(k.replace(/’/g, "'")))) continue; // menyebut hal lain: "The Santa skin is …"
    }
    // Tanggal bertahun yang sudah lewat saat diumumkan = salah ketik tahun; jangan
    // mematikan kode yang baru saja diumumkan.
    if (tahuWaktu && d.ms < pesan - 2 * 864e5) continue;
    hasil.push({ i: d.i, j: d.j, iso: new Date(d.ms).toISOString(), baris, ...(milikAtas ? { kode: milikAtas } : {}) });
  }
  return hasil;
}

/** Masa berlaku pertama dalam teks, atau null. */
export const tanggalBerlaku = (teks, waktuPesan, o) => semuaBerlaku(teks, waktuPesan, o)[0]?.iso ?? null;
