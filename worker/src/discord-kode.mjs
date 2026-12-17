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
// Hadiah ditulis VERBATIM dari baris yang sama (aturan proyek: data spesifik
// tidak diparafrasa). Pengumuman "Old codes are expired" ditandai semuaLamaMati:
// kode Discord game itu dari pengumuman sebelumnya dianggap mati.

const KODE = "[A-Za-z0-9][A-Za-z0-9_!.\\-]{2,39}";
const BUKAN_KODE = new Set(
  "code codes redeem redeemed new free roblox update updates event events here now discord link gems the and for you with use this enjoy limited time reward rewards today live game games server servers patch notes announcement announcements everyone sale valid until redemption page center level".split(" "),
);
// Penanda hadiah di sisi kanan "KODE - hadiah" (jalur baris tanpa kata "code").
const HADIAH = /\b(gems?|coins?|cash|spins?|rolls?|tokens?|crystals?|diamonds?|rewards?|potions?|boosts?|chests?|keys?|tickets?|gold|exp|xp|luck|stamina)\b|×|\bx\d|\d\s*[km]\b/i;
const KONTEKS = /\bcodes?\b|\bredeem|gift ?code|kode|兑换|コード/i;
const MATI_SEMUA = /\b(all\s+)?(old|older|previous|current)\s+codes?\s+(are|have|has been|have been)?\s*(now\s+)?(expired|gone|removed|invalid)|\bcodes?\s+(are|have)\s+(all\s+)?expired/i;
const BULAN = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, sept: 8, oct: 9, nov: 10, dec: 11 };

const rapikan = (x) => String(x ?? "").trim().replace(/^[*_~`"'“”]+|[*_~`"'“”,;:]+$/g, "").replace(/\.$/, "");
function layak(k) {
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

export function tanggalBerlaku(teks, waktuPesan) {
  // Stempel waktu Discord <t:UNIX:f> (tampil sesuai zona pembaca): AFK Arena
  // "Valid: <t:mulai:f> - <t:akhir:f>" dan "Valid Until\n<t:akhir:f>". Yang
  // terakhir di kalimat itu = akhir masa berlaku; nilainya persis dari developer.
  const t = String(teks).match(/\b(?:valid(?:\s+(?:until|till|thru|through))?|expires?(?:\s+on)?|expiry|ends?|until)\b[^<\n]{0,30}\n?\s*((?:<t:\d{9,11}(?::[tTdDfFR])?>[^<\n]{0,12}){1,2})/i);
  if (t) return new Date(Number([...t[1].matchAll(/<t:(\d+)/g)].at(-1)[1]) * 1000).toISOString();
  const KATA = "\\b(?:valid\\s+(?:until|till|thru|through)|expires?(?:\\s+on)?|expiry|ends?)\\b[^A-Za-z0-9]*";
  const UTC = "\\s*(?:\\(?\\s*UTC\\s*([+-]\\d{1,2})?\\s*\\)?)?";
  // Tanggal angka: "valid until 2026-12-13 08:00 (PT)" (tweet Wuthering Waves).
  const iso = String(teks).match(new RegExp(`${KATA}(\\d{4})-(\\d{1,2})-(\\d{1,2})(?:[ T,]+(\\d{1,2}):(\\d{2}))?\\s*\\(?\\s*((?:UTC|GMT)\\s*[+-]\\d{1,2}|PST|PDT|PT)?\\b`, "i"));
  if (iso) {
    const [y, mo, d] = [Number(iso[1]), Number(iso[2]) - 1, Number(iso[3])];
    const jam = iso[4] != null ? Number(iso[4]) : 23, menit = iso[5] != null ? Number(iso[5]) : 59;
    return new Date(Date.UTC(y, mo, d, jam - selisihZona(iso[6], y, mo, d), menit, menit === 59 ? 59 : 0)).toISOString();
  }
  // Bulan dulu: "Valid Until: Dec. 20, 23:59 (UTC+0)". [bulan, tgl, tahun, jam, menit, utc]
  let m = String(teks).match(new RegExp(`${KATA}([A-Za-z]{3,9})\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?(?:,?\\s*(\\d{4}))?(?:,?\\s*(?:at\\s+)?(\\d{1,2}):(\\d{2}))?${UTC}`, "i"));
  if (!m) {
    // Jam dulu (tweet HoYoverse): "Valid until: 23:59, DEC 23 (UTC+8)", "00:00, JAN 7, 2027 (UTC+8)".
    const j = String(teks).match(new RegExp(`${KATA}(\\d{1,2}):(\\d{2}),?\\s*([A-Za-z]{3,9})\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?(?:,?\\s*(\\d{4}))?${UTC}`, "i"));
    if (j) m = [j[0], j[3], j[4], j[5], j[1], j[2], j[6]];
  }
  if (!m) return null;
  const b = BULAN[m[1].slice(0, 4).toLowerCase()] ?? BULAN[m[1].slice(0, 3).toLowerCase()];
  if (b === undefined) return null;
  const pesan = Date.parse(waktuPesan ?? "") || Date.now();
  const jam = m[4] != null ? Number(m[4]) : 23, menit = m[5] != null ? Number(m[5]) : 59;
  const utc = m[6] != null ? Number(m[6]) : 0;
  // "23:59" = sampai akhir menit itu; "00:00" = tepat pukul itu.
  const pada = (y) => Date.UTC(y, b, Number(m[2]), jam - utc, menit, menit === 59 ? 59 : 0);
  let y = m[3] ? Number(m[3]) : new Date(pesan).getUTCFullYear();
  if (!m[3] && pada(y) < pesan - 864e5) y += 1; // "Jan 5" di pengumuman Desember = tahun depan
  return new Date(pada(y)).toISOString();
}

/**
 * Kode resmi dari satu pengumuman. `asal` = nama pengirim webhook Follow
 * ("Anime Pixel Legends #codes") — nama channel asal ikut jadi konteks.
 * `konteks` = pengumuman ini memang bicara soal kode (kata code/redeem/gift di
 * teks atau nama channel) — syarat gambarnya dibaca OCR bila teks tak memuat kode.
 * @returns {{ kode: {code:string, reward:string|null, endsAt:string|null}[], semuaLamaMati: boolean, konteks: boolean }}
 */
export function kodeDariPengumuman(teks, { asal = "", waktu = null } = {}) {
  const s = String(teks ?? "");
  const konteks = KONTEKS.test(s) || KONTEKS.test(asal) || /gift/i.test(asal);
  const hasil = [];
  const tambah = (code, reward = null) => {
    const k = rapikan(code);
    if (!layak(k)) return;
    const ada = hasil.find((h) => h.code.toLowerCase() === k.toLowerCase());
    if (ada) { ada.reward ??= reward; return; }
    // Hadiah tanpa tanda format Discord (**tebal**, __garis__, `kode`); kata-katanya verbatim.
    const h = reward ? rapikan(String(reward).replace(/\*\*|__|~~|`/g, "")) : null;
    hasil.push({ code: k, reward: h || null, endsAt: null });
  };
  if (konteks) {
    const baris = s.split("\n");
    for (let i = 0; i < baris.length; i++) {
      const l = baris[i].trim();
      // a) "Code: X" (boleh diawali emoji/simbol), hadiah sesudah " - " bila ada.
      const a = l.match(new RegExp(`^[^\\p{L}\\p{N}]*(?:gift\\s*|redeem\\s*|redemption\\s*|new\\s*)?codes?!?\\s*[:：]\\s*[*_\`]*(${KODE})[*_\`]*(?:\\s+[-–—]\\s+(.+))?$`, "iu"));
      if (a) { tambah(a[1], a[2] ?? (/^rewards?\s*[:：]/i.test(baris[i + 1] ?? "") ? baris[i + 1].replace(/^rewards?\s*[:：]\s*/i, "") : null)); continue; }
      // f) baris judul yang menyebut kode dan diakhiri ":" ("The redemption codes
      //    for this special program are:"), lalu SATU KODE PER BARIS sampai baris
      //    pertama yang bukan kode. Hanya bentuk yang jelas kode (ada angka/kapital).
      if (/\bcodes?\b[^:]*:\s*$/i.test(l)) {
        let j = i + 1;
        while (j < baris.length) {
          const x = rapikan(baris[j].trim().replace(/^[•\-*·▸►\s]+/, ""));
          if (!x) { j++; continue; }
          if (!new RegExp(`^${KODE}$`).test(x) || !jelasKode(x)) break;
          tambah(x);
          j++;
        }
        if (j > i + 1) { i = j - 1; continue; }
      }
      // g) kode dalam kurung siku di kalimat yang menyebut kode (tweet Wuthering
      //    Waves: "redemption codes for …: [NEWFEDERATION], [CHAPTEROFTHEYEAR],
      //    and [MECHREADY], valid until …"). Bukan tautan markdown [teks](url).
      if (/\bcodes?\b/i.test(l)) {
        const kurung = [...l.matchAll(new RegExp(`\\[(${KODE})\\](?!\\()`, "g"))].map((x) => x[1]).filter((x) => jelasKode(rapikan(x)));
        if (kurung.length) { for (const x of kurung) tambah(x); continue; }
      }
      // e) kalimat "Redeem KODE to claim your HADIAH!" / "Use code KODE for HADIAH" /
      //    "USE CODE: KODE for HADIAH!".
      //    Hadiah = frasa sesudah claim/get/receive, verbatim, tanpa tanda seru.
      const e = l.match(new RegExp(`\\b(?:redeem|use|enter)(?:\\s+the)?(?:\\s+codes?)?\\s*[:：]?\\s+(?:the\\s+)?(?:code\\s+)?[*_\`"“]*(${KODE})[*_\`"”]*\\s+(?:to|for|and)\\b\\s*(.*)$`, "i"));
      if (e && (jelasKode(rapikan(e[1])) || /\d/.test(e[1]))) {
        const hadiah = e[2].replace(/^(?:(?:claim|get|receive|unlock|earn)\s+)?(?:your\s+|a\s+|an\s+|the\s+)?/i, "").replace(/[!.\s*_]+$/, "");
        tambah(e[1], hadiah || null);
        continue;
      }
      // b) "• KODE - hadiah" / "KODE - hadiah" (daftar kode di pengumuman update).
      const b = l.match(new RegExp(`^[•\\-*·▸►\\s]*[*_\`]*(${KODE})[*_\`]*\\s+[-–—:]\\s+(.+)$`, "u"));
      if (b && jelasKode(rapikan(b[1])) && (HADIAH.test(b[2]) || /\d/.test(b[1]))) { tambah(b[1], b[2]); continue; }
    }
    // c) kode di dalam `backtick`.
    for (const [, x] of s.matchAll(/`{1,3}([^`\n]{3,40})`{1,3}/g)) tambah(x);
  }
  // d) tautan halaman tukar resmi berisi ?code= (bukan toko/top-up).
  for (const [url, x] of s.matchAll(/https?:\/\/[^\s)>\]]*?(?:gift|redemption|redeem)[^\s)>\]]*?[?&]code=([A-Za-z0-9]{4,30})/gi)) if (!/store|shop|pay/i.test(url)) tambah(x);
  const endsAt = tanggalBerlaku(s, waktu);
  if (endsAt) for (const h of hasil) h.endsAt = endsAt;
  return { kode: hasil, semuaLamaMati: MATI_SEMUA.test(s), konteks };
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

/** Pengumuman yang bilang kodenya cepat mati ("this code expires soon"). */
export const SEGERA_MATI = /\b(?:expires?|expiring)\s+soon\b|\buse it quickly\b/i;

