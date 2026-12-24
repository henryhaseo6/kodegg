// Sumber kode EDITORIAL dengan CROSS-CHECK ≥2 sumber.
//
// Untuk game yang TAK punya tracker cepat/terstruktur (mis. NIKKE) satu-satunya
// sumber adalah situs guide editorial. Masalahnya: tiap situs menyimpan kode
// LAMA di daftar "aktif"-nya (telat memindah ke Expired) → over-list kode mati.
// Yang penting: situs BERBEDA menyimpan kode mati yang BERBEDA.
//
// Solusi (aturan CLAUDE.md — akurasi): sebuah kode dianggap AKTIF hanya bila
// ≥2 sumber independen sama-sama melistnya sebagai aktif (mayoritas suara).
// Dengan 2 sumber = irisan. Kode mati yang nyangkut di satu sumber otomatis
// kefilter karena sumber lain sudah memindahnya ke Expired. Kode yang muncul di
// section Expired sumber MANA PUN → diarsipkan, tak pernah jadi aktif.
//
// Reward VERBATIM dari sumber; yang paling lengkap (bukan generik "free rewards")
// menang. Casing kode diambil dari pockettactics (selalu salah satu sumber →
// stabil lintas-run untuk codeKey). Bot memperkenalkan diri apa adanya (UA
// jujur, lihat http.mjs); yang dulu tampak "403 ke bot-UA" ternyata blokir IP.
// Tanpa tanggal per-kode → firstSeenAt diisi worker.
//
// Menambah game: tambah entri di GAMES_CFG dengan ≥2 slug situs. Menambah situs:
// tambah adapter di SITES (harus punya pemisah section aktif/expired yang jelas).

import { fetchAsBrowser } from "../http.mjs";
import { bacaKingshotredeem, bacaWhiteoutredeem, SITUS_REDEEM, URL_KS, URL_WR } from "./whiteoutredeem.mjs";
import { decodeEntities } from "../normalize.mjs";
import { keluargaGame } from "../discord-sumber.mjs";

// Garis bawah diizinkan (Des 2026): kode Epic Seven memakainya (OUR8TH_EPIC,
// 8TH_ANN, E7WC_STANDTOLAST) dan dulu terbuang diam-diam di sini.
const CODE_RE = /^[A-Za-z0-9_]{4,30}$/;
// Kata umum yang sering ter-bold di artikel (bukan kode). Difilter agar tak
// terhitung sebagai kandidat kode. Aman untuk kode asli (nama kode game bukan
// kata kamus generik). Cross-check ≥2 sumber sudah menangkis kebanyakan noise;
// ini pengaman tambahan untuk kata yang kebetulan ter-bold di dua sumber.
const NOISE = /^(redeem|redeemed|redeeming|send|copy|active|expired|code|codes|new|note|settings|reward|rewards|click|here|open|enter|update|updated|free|gift|gifts|latest|working|valid|invalid|error|step|steps|tap|press|select|confirm|claim|login|account|server|region|global|garena)$/i;

function clean(s) {
  // Tag dibuang DULU, baru entity dibuka: "&lt;b&gt;" itu teks, bukan tag. Sampai 21 Des 2026 daftarnya ditulis tangan
  // dan &times; lolos, jadi pembaca Genshin melihat "Mora &times;10,000".
  return decodeEntities((s || "").replace(/<[^>]*>/g, ""))
    .replace(/[‘’]/g, "'")
    .replace(/[–—]/g, "-")
    .replace(/\u00a0/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Buang penanda pembuka & tag "(New)" lalu rapikan → reward siap-banding.
function reward(raw) {
  return clean(raw).replace(/\(new!?\)/gi, "").replace(/^[\s\-–—:]+/, "").trim();
}

// Teks "berlaku sampai" → ISO, atau null bila tak yakin. Format yang terlihat
// (memuplay, Des 2026): "November 24, 2026 23:59 (UTC+9)", "December 9, 23:59
// (UTC+0)", "Until 30 Nov, 23:59 (UTC+9)". Tahun yang tak disebut = tahun yang
// membuat tanggalnya paling dekat ke sekarang (±6 bulan). Zona tak disebut = UTC.
// Sejak 18 Des 2026 juga: "2027/1/13 23:59:59" (AFK Arena), "2026/12/31 14:59 UTC"
// (Epic Seven), dan tanggal Thai "30 พฤศจิกายน 2026 เวลา 21:59 น. (เวลาไทย)" = UTC+7
// (Star Sailors: tiga kode yang mati 30 Nov terus tampil aktif karena tak terbaca).
const BULAN_THAI = ["มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน", "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"];
const RX_THAI = new RegExp(`(\\d{1,2})\\s*(${BULAN_THAI.join("|")})(?:\\s*(\\d{4}))?`, "g");
const BULAN = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
export function tanggalBerakhir(teks, now = Date.now()) {
  const t = clean(teks);
  const bln = (s) => BULAN[String(s).slice(0, 3).toLowerCase()];
  let mon, day, yr, zona = 0;
  // Rentang ("11 – 30 พฤศจิกายน 2026", "2026/11/1 - 2026/11/30") → tanggal TERAKHIR.
  const thai = [...t.matchAll(RX_THAI)].at(-1);
  const angka = [...t.matchAll(/(?<!\d)(20\d{2})[/-](\d{1,2})[/-](\d{1,2})(?!\d)/g)].at(-1);
  const a = t.match(/([A-Za-z]{3,9})\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s*(\d{4})?/);
  if (thai) {
    [mon, day, yr, zona] = [BULAN_THAI.indexOf(thai[2]), +thai[1], thai[3], 7];
    if (+yr > 2400) yr = +yr - 543; // tahun Buddha (2569 = 2026)
  } else if (angka) {
    if (+angka[2] < 1 || +angka[2] > 12) return null;
    [mon, day, yr] = [+angka[2] - 1, +angka[3], angka[1]];
  } else if (a && bln(a[1]) !== undefined) [mon, day, yr] = [bln(a[1]), +a[2], a[3]];
  else {
    const b = t.match(/(\d{1,2})(?:st|nd|rd|th)?\s+([A-Za-z]{3,9})\.?,?\s*(\d{4})?/);
    if (!b || bln(b[2]) === undefined) return null;
    [mon, day, yr] = [bln(b[2]), +b[1], b[3]];
  }
  if (!(day >= 1 && day <= 31)) return null;
  const jm = (angka && !thai ? t.slice(angka.index) : t).match(/(\d{1,2}):(\d{2})/);
  const [hh, mm] = jm ? [+jm[1], +jm[2]] : [23, 59];
  const off = +(t.match(/UTC\s*([+-]\d{1,2})/i)?.[1] ?? zona);
  const pada = (y) => Date.UTC(y, mon, day, hh - off, mm);
  let ms = pada(yr ? +yr : new Date(now).getUTCFullYear());
  if (!yr) {
    if (ms - now > 183 * 864e5) ms = pada(new Date(now).getUTCFullYear() - 1);
    else if (now - ms > 183 * 864e5) ms = pada(new Date(now).getUTCFullYear() + 1);
  }
  return Number.isFinite(ms) ? new Date(ms).toISOString() : null;
}

/**
 * "Primogem ×100, Hero's Wit ×5 (expires March 30th) (new!)" → { reward, endsAt? }. Tanggal tanpa tahun yang jatuhnya lebih
 * dari 75 hari ke depan diabaikan (kurungnya bisa siku dan bisa terpotong: "80 Dawnium [expires December 22"): hampir selalu itu tanggal TAHUN INI yang sudah lewat dan lupa dihapus. Murni.
 */
export function pisahTanggal(mentah, now = Date.now()) {
  const teks = clean(mentah);
  // Tanggal angka ala Inggris "valid until 31/01/2026" = hari/bulan/tahun.
  const angka = teks.match(/(?:expires?|valid until)\D{0,12}(\d{1,2})\/(\d{1,2})\/(\d{4})/i);
  const potong = /\b(?:expires?|valid until)\b/i.test(teks) ? teks.replace(/^.*?\b(expires?|valid until)\b/i, "") : null;
  let mati = angka ? new Date(Date.UTC(+angka[3], +angka[2] - 1, +angka[1], 23, 59)).toISOString() : potong ? tanggalBerakhir(potong, now) : null;
  if (mati && !angka && !/\b20\d\d\b/.test(potong) && Date.parse(mati) - now > 75 * 864e5) mati = null;
  const rw = reward(teks.replace(/[([](?:expires?|valid until)[^)\]]*[)\]]?/gi, "").replace(/\s+/g, " "));
  return { reward: rw || null, ...(mati ? { endsAt: mati } : {}) };
}

// Reward "kosong makna" (tak menyebut item spesifik) → jangan dipakai kalau ada
// yang lebih lengkap; kalau semua generik → null (jangan mengarang isi).
function isGeneric(r) {
  return !r || /^(redeem[^.]*?for\s+|get\s+)?(free\s+)?(in-?game\s+)?(rewards?|gifts?|goodies)$/i.test(r.trim());
}

// --- Adapter per situs. parse(html) → { active:[{code,reward}], expired:[code] } ---
// Tiap situs WAJIB punya batas section aktif↔expired yang jelas.
export const SITES = {
  pockettactics: {
    url: (slug) => `https://www.pockettactics.com/${slug}/codes`,
    parse(html) {
      const cut = html.search(/Expired codes/i);
      const aHtml = cut > 0 ? html.slice(0, cut) : html;
      const eHtml = cut > 0 ? html.slice(cut) : "";
      const active = [];
      for (const m of aHtml.matchAll(/<li>\s*<strong>([A-Za-z0-9]{4,30})<\/strong>([^<]*)/g)) {
        active.push({ code: m[1], reward: reward(m[2]) });
      }
      const expired = [];
      for (const m of eHtml.matchAll(/<li>\s*(?:<strong>)?([A-Za-z0-9]{4,30})(?:<\/strong>)?[^<]*<\/li>/g)) {
        expired.push(m[1]);
      }
      return { active, expired };
    },
  },
  progameguides: {
    url: (slug) => `https://progameguides.com/${slug}/`,
    parse(html) {
      const cut = html.search(/Codes\s*\(Expired\)/i);
      const aHtml = cut > 0 ? html.slice(0, cut) : html;
      const eHtml = cut > 0 ? html.slice(cut) : "";
      const grab = (h) => {
        const out = [];
        for (const m of h.matchAll(/<li><strong>([A-Za-z0-9]{4,30})<\/strong>([^<]*)/g)) {
          out.push({ code: m[1], reward: reward(m[2]) });
        }
        return out;
      };
      return { active: grab(aHtml), expired: grab(eHtml).map((x) => x.code) };
    },
  },
  destructoid: {
    // Jaringan yang sama dengan progameguides (GAMURS), jadi markup daftarnya
    // identik: <li><strong>KODE</strong>—Redeem for <reward></li>. Yang beda cuma
    // batas section — di sini judulnya "Expired <nama game> codes", bukan
    // "Codes (Expired)".
    //
    // Potongnya lewat ATRIBUT id heading, bukan teks "expired codes": halaman ini
    // menyebut "Expired list" lagi di prosa penutup, dan memotong pada kemunculan
    // teks yang salah akan melempar SELURUH daftar aktif ke sisi expired — bukan
    // salah sedikit, tapi mengarsipkan semua kode hidup sekaligus.
    //
    // Id-nya dicocokkan LONGGAR ("h-…expired…", bukan "h-expired…") karena judul
    // section-nya tak seragam antar-halaman: NIKKE "Expired … codes" (id
    // h-expired-…) tapi Honkai: Star Rail "Recently Expired … Codes" (id
    // h-recently-expired-…). Anchor yang terlalu ketat meleset ke arah yang
    // BERBAHAYA — batasnya tak ketemu, lalu seluruh isi halaman (termasuk kode
    // mati) terbaca sebagai aktif.
    url: (slug) => `https://www.destructoid.com/${slug}/`,
    parse(html) {
      const cut = html.search(/<h[23][^>]*\bid="h-[^"]*expired[^"]*"/i);
      const aHtml = cut > 0 ? html.slice(0, cut) : html;
      const eHtml = cut > 0 ? html.slice(cut) : "";
      const grab = (h) => {
        const out = [];
        for (const m of h.matchAll(/<li>\s*<strong>([A-Za-z0-9]{4,30})<\/strong>([^<]*)/g)) {
          out.push({ code: m[1], reward: reward(m[2]) });
        }
        return out;
      };
      return { active: grab(aHtml), expired: grab(eHtml).map((x) => x.code) };
    },
  },
  pocketgamer: {
    // Struktur sama pockettactics: <li><strong>CODE</strong> - reward</li>,
    // batas section = heading "Expired codes".
    //
    // Sebagian halaman menaruh pemisah DI DALAM tag tebal —
    // <li><strong>CODE -</strong> reward</li> (HSR, Des 2026: terbaca 0 kode).
    // Pola longgar itu HANYA dipakai bila pola ketat tak menemukan satu kode pun.
    // Diuji di 8 halaman: memakainya untuk semua halaman ikut menyedot kode lama
    // yang nyangkut di daftar "aktif" mereka (WuWa 6→17 termasuk "expires June
    // 23rd", 7DS 9→16) — kode-kode yang lalu terhitung KODE BARU & memicu notif.
    url: (slug) => `https://www.pocketgamer.com/${slug}/`,
    parse(html) {
      const cut = html.search(/Expired codes/i);
      const aHtml = cut > 0 ? html.slice(0, cut) : html;
      const eHtml = cut > 0 ? html.slice(cut) : "";
      const KETAT = /<li>\s*<strong>([A-Za-z0-9_]{4,30})<\/strong>([^<]*)/g;
      const LONGGAR = /<li>\s*<strong>\s*([A-Za-z0-9_]{4,30})(?:\s|&nbsp;|[-–—:])*<\/strong>([^<]*)/g;
      const grab = (h, re) => {
        const out = [];
        for (const m of h.matchAll(re)) out.push({ code: m[1], ...pisahTanggal(m[2]) });
        return out;
      };
      if (grab(aHtml, KETAT).length || grab(aHtml, LONGGAR).length) {
        const re = grab(aHtml, KETAT).length ? KETAT : LONGGAR;
        return { active: grab(aHtml, re), expired: grab(eHtml, re).map((x) => x.code) };
      }
      // Format ketiga: daftar POLOS tanpa huruf tebal — "<li>FROST - rewards
      // (expires December 07th) (new!)</li>" (Legend of Elements, Des 2026: tanpa
      // pola ini terbaca 0 kode). Dipakai HANYA bila dua pola di atas kosong.
      // Halaman semacam ini menaruh tanggal mati di dalam teks, jadi tanggalnya
      // dibaca (tanggalBerakhir) supaya kode yang sudah lewat tak tampil aktif,
      // lalu dibuang dari teks hadiah bersama penanda "(new!)".
      const POLOS = /<li>\s*([A-Za-z0-9_]{4,30})\s*(?:&ndash;|&mdash;|&#821[12];|[-–—:])\s*([^<]*)/g;
      const polos = (h) => [...h.matchAll(POLOS)].map((m) => ({ code: m[1], ...pisahTanggal(m[2]) }));
      return { active: polos(aHtml), expired: polos(eHtml).map((x) => x.code) };
    },
  },
  gameguide: {
    // game.guide (Des 2026) — katalog kode terstruktur: section ber-id
    // "active-codes" & "expired-codes", kode di tombol salin (.rcp-code), reward
    // di .rcp-row-reward, dan kode mati membawa TANGGAL MATINYA (<time dateTime>).
    // Halaman yang memang sedang tanpa kode aktif tetap SAH (badge 0) — NIKKE
    // begitu: 0 aktif, 73 expired — dan justru daftar expired-nya yang berharga.
    // Karena itu kosongSah = heading section aktif ada; tanpa heading berarti
    // layout berubah → gagal seperti adapter lain.
    url: (slug) => `https://www.game.guide/${slug}`,
    parse(html) {
      const iA = html.indexOf('id="active-codes"');
      const iE = html.indexOf('id="expired-codes"');
      const aHtml = iA >= 0 ? html.slice(iA, iE > iA ? iE : undefined) : "";
      const eHtml = iE >= 0 ? html.slice(iE) : "";
      const active = [];
      for (const m of aHtml.matchAll(/<li class="rcp-row">([\s\S]*?)<\/li>/g)) {
        const code = m[1].match(/class="rcp-code"[^>]*>([^<]+)</)?.[1];
        if (!code) continue;
        const rw = m[1].match(/class="rcp-row-reward">([\s\S]*?)<time/)?.[1];
        active.push({ code: clean(code), reward: rw ? reward(rw.replace(/<!-- -->/g, "")) : null });
      }
      const expired = [];
      const expiredAt = {};
      for (const m of eHtml.matchAll(/class="rcp-expired-code">([^<]+)<\/span>(?:\s*<time[^>]*dateTime="([^"]+)")?/g)) {
        const code = clean(m[1]);
        expired.push(code);
        const t = Date.parse(m[2] ?? "");
        if (Number.isFinite(t)) expiredAt[code.toUpperCase()] = new Date(t).toISOString();
      }
      return { active, expired, expiredAt, kosongSah: iA >= 0 };
    },
  },
  memuplay: {
    // memuplay.com/blog (Des 2026) — tabel kode aktif (Kode | Hadiah | Berlaku
    // sampai) setelah heading "Active/Latest … Codes", lalu
    // <section class="memu-expired-codes">. Kolom "berlaku sampai" dibaca jadi
    // endsAt: countdown di situs + arsip otomatis begitu lewat (tabelnya sendiri
    // tak membuang kode yang sudah lewat). Tanggal yang tak terbaca → null.
    url: (slug) => `https://www.memuplay.com/blog/${slug}.html`,
    parse(html, now = Date.now()) {
      const tabel = html.match(/<h2[^>]*>[^<]*(?:Active|Latest|Working)[^<]*Codes[^<]*<\/h2>[\s\S]*?<table[^>]*>([\s\S]*?)<\/table>/i)?.[1] ?? "";
      const active = [];
      for (const m of tabel.matchAll(/<tr>([\s\S]*?)<\/tr>/g)) {
        const sel = [...m[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map((x) => x[1]);
        const code = sel[0]?.match(/class="code-copy-link"[^>]*>([^<]+)</)?.[1];
        if (!code) continue; // baris judul kolom
        const rw = reward((sel[1] ?? "").replace(/<br\s*\/?>/gi, ", "));
        active.push({ code: clean(code), reward: rw || null, endsAt: tanggalBerakhir(sel[2] ?? "", now) });
      }
      const eHtml = html.match(/<section class="memu-expired-codes">([\s\S]*?)<\/section>/)?.[1] ?? "";
      const expired = [...eHtml.matchAll(/class="code-item">([^<]+)</g)].map((m) => clean(m[1]));
      return { active, expired };
    },
  },
  whiteoutredeem: {
    // whiteoutredeem.com (21 Des 2026) — bukan artikel editorial: alat redeem massal yang
    // mencatat hasil redeem sungguhan per kode. memuplay & beebom tak punya WINTER1219,
    // VIP1219, WOS27TGS dan masih memajang HelloDecember yang di sana sudah expired (19 Des).
    // Dibaca dengan syarat izin pemiliknya (sekali sejam, kredit di tiap kode): whiteoutredeem.mjs.
    url: () => URL_WR,
    baca: bacaWhiteoutredeem,
  },
  // kingshotredeem.com (23 Des 2026): situs saudaranya untuk Kingshot, izin dan syaratnya sama.
  kingshotredeem: { url: () => URL_KS, baca: bacaKingshotredeem },
  kingshotwiki: {
    // kingshotwiki.com (23 Des 2026) — wiki resmi Kingshot (Century Games), robots.txt membolehkan. Kode aktifnya di
    // <span class="code"> antara "Active Codes" dan "How to Redeem"; tak ada daftar expired maupun hadiahnya.
    url: (slug) => `https://kingshotwiki.com/${slug}/`,
    parse(html) {
      const a = html.search(/<strong>\s*Active Codes/i);
      const isi = a < 0 ? "" : html.slice(a).split(/How to Redeem/i)[0];
      const active = [...isi.matchAll(/<span class="code">([^<]+)<\/span>/g)].map((m) => ({ code: clean(m[1]), reward: null }));
      return { active, expired: [] };
    },
  },
  game8: {
    // Dari IP GitHub Actions, game8 membalas 200 tapi ISI halamannya beda — hub
    // maupun artikel. Karena statusnya sukses, retry-proxy otomatis (yang cuma
    // memantau 403/429/451) tak pernah kepicu → situs ini SELALU lewat proxy
    // bila tersedia. Di lokal/Cloudflare (tanpa env proxy) tetap fetch langsung.
    alwaysProxy: true,
    // URL artikelnya pakai id angka (/archives/304759) yang tak bisa ditebak dari
    // nama game → resolve() cari dulu artikel kode dari halaman hub. Judul artikel
    // diberi skor: daftar kode utama menang, halaman kode acara (livestream/
    // special program/collab) DIBUANG — isinya cuma kode sesaat, bukan daftar.
    //
    // Markup-nya paling enak dari semua situs editorial: kode ada di atribut
    // value input clipboard (bukan tebak-tebakan teks), reward di kolom sebelah,
    // dan section aktif↔expired dipisah heading. Kutipnya campur ' dan " → regex
    // menerima dua-duanya.
    resolve: async (slug) => {
      // Slug boleh langsung menunjuk artikel ("Genshin-Impact/archives/304759").
      if (slug.includes("/archives/")) return `https://game8.co/games/${slug}`;
      const skor = (t) => {
        const s = t.toLowerCase();
        if (/livestream|special program|collab|version \d/.test(s)) return 0;
        if (/all .*redeem codes|redeem codes list|codes list/.test(s)) return 3;
        if (/all codes|redeem codes/.test(s)) return 2;
        return /\bcodes\b/.test(s) ? 1 : 0;
      };
      const cari = (hub) =>
        [...hub.matchAll(/href=["'](\/games\/[^"']+\/archives\/\d+)["'][^>]*>([^<]{0,70})/g)]
          .map((m) => ({ url: m[1], skor: skor(m[2]) }))
          .filter((k) => k.skor > 0)
          .sort((a, b) => b.skor - a.skor)[0];

      // Dari IP GitHub Actions, game8 membalas 200 tapi HALAMAN HUB-NYA BEDA —
      // tanpa daftar artikel. Statusnya sukses, jadi retry-proxy otomatis tak
      // kepicu → di sini dipaksa: kalau tak ada kandidat, ambil ulang via proxy.
      let pilih = cari(await fetchHtml(`https://game8.co/games/${slug}`));
      if (!pilih) pilih = cari(await fetchHtml(`https://game8.co/games/${slug}`, { forceProxy: true }));
      if (!pilih) throw new Error("artikel kode tak ditemukan di hub game8");
      return `https://game8.co${pilih.url}`;
    },
    parse(html) {
      const heads = [...html.matchAll(/<h[23][^>]*>([\s\S]{0,90}?)<\/h[23]>/g)];
      const mulai = heads.find((h) => /active/i.test(h[1]) && /code/i.test(h[1])) ?? heads.find((h) => /redeem codes?/i.test(h[1]));
      if (!mulai) return { active: [], expired: [] };
      const akhir = heads.find((h) => h.index > mulai.index && /expired/i.test(h[1]));
      const sec = html.slice(mulai.index, akhir ? akhir.index : mulai.index + 20000);
      const active = [];
      for (const m of sec.matchAll(/<tr>([\s\S]*?)<\/tr>/g)) {
        const kode = /a-clipboard__textInput[^>]*value=["']([A-Za-z0-9]{4,30})["']/.exec(m[1]);
        if (!kode) continue;
        const td = [...m[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map((x) => clean(x[1].replace(/<input[^>]*>/g, "")));
        active.push({ code: kode[1], reward: reward(td[1] ?? "") || null });
      }
      const expSec = akhir ? html.slice(akhir.index, akhir.index + 20000) : "";
      const expired = [...expSec.matchAll(/a-clipboard__textInput[^>]*value=["']([A-Za-z0-9]{4,30})["']/g)].map((m) => m[1]);
      return { active, expired };
    },
  },
  beebom: {
    // Beebom (WordPress), ditambah 16 Des 2026. Struktur stabil di semua halaman
    // kodenya: section aktif dibuka <h2 id="h-all-new-…-codes">, tiap kode
    // <li><strong>KODE</strong>: hadiah (<mark>NEW</mark>) <button data-copy-text>
    // (sebagian halaman tanpa hadiah/tombol: Legend of Mushroom), dan daftar
    // expired di bawah <h3 id="h-…expired…"> berisi <li>KODE</li> polos. Section
    // tambahan di antaranya (mis. "Wuthering Waves 3.7 Livestream Codes") ikut
    // dihitung aktif. Daftar expired-nya panjang (Whiteout 112, CookieRun 37 kode
    // yang belum pernah kita catat) — nilai utamanya sebagai saringan kedaluwarsa.
    url: (slug) => `https://beebom.com/${slug}/`,
    parse(html) {
      const iA = html.search(/<h2[^>]*id="h-[^"]*(?:new|active|working)[^"]*codes[^"]*"/i);
      const iE = html.search(/<h[23][^>]*id="h-[^"]*expired[^"]*"/i);
      const akhirA = iE > iA ? iE : html.indexOf('<h2 id="h-how-to', iA + 1);
      const aHtml = iA >= 0 ? html.slice(iA, akhirA > iA ? akhirA : undefined) : "";
      const sisaE = iE >= 0 ? html.slice(iE) : "";
      const eHtml = sisaE ? sisaE.slice(0, (sisaE.slice(4).search(/<h2/i) + 4) || undefined) : "";
      const active = [];
      for (const m of aHtml.matchAll(/<li>\s*<strong>([A-Za-z0-9_]{4,30})<\/strong>([^<]*)/g)) {
        active.push({ code: m[1], reward: reward(m[2].replace(/\(\s*$/, "")) || null });
      }
      const expired = [];
      for (const m of eHtml.matchAll(/<li>\s*(?:<strong>)?([A-Za-z0-9_]{4,30})(?:<\/strong>)?\s*(?:<\/li>|[:(\-–])/g)) expired.push(m[1]);
      return { active, expired, kosongSah: iA >= 0 };
    },
  },
  dexerto: {
    // Tabel: <td>…<strong>CODE</strong>…</td>. Reward di kolom terpisah
    // (diabaikan; diambil dari sumber lain berformat "CODE - reward"). Heading
    // "Active/Expired codes" muncul BERKALI-KALI (nav/intro) → tak bisa slice
    // pakai kemunculan pertama. Strategi: kumpulkan semua <strong>CODE</strong>
    // berposisi; batas = heading "expired codes" PERTAMA setelah kode pertama.
    url: (slug) => `https://www.dexerto.com/${slug}/`,
    parse(html) {
      const codes = [...html.matchAll(/<strong>([A-Za-z0-9]{4,30})<\/strong>/g)].map((m) => ({ code: m[1], pos: m.index }));
      if (codes.length === 0) return { active: [], expired: [] };
      const expHeads = [...html.matchAll(/expired\s+codes/gi)].map((m) => m.index);
      const boundary = expHeads.find((p) => p > codes[0].pos) ?? Infinity;
      return {
        active: codes.filter((c) => c.pos < boundary).map((c) => ({ code: c.code, reward: null })),
        expired: codes.filter((c) => c.pos >= boundary).map((c) => c.code),
      };
    },
  },
};

// --- Registry game editorial: id → slug per situs (butuh ≥2). ---
export const GAMES_CFG = {
  gov: {
    // Goddess of Victory: NIKKE (id "nikke" sudah dipakai Infinity Nikki)
    //
    // TIGA sumber untuk DUA slot. progameguides ditutup Cloudflare sejak ~23 Agu
    // 2026 (403 langsung MAUPUN lewat proxy sendiri, dan dari IP rumah juga —
    // jadi bukan soal rentang IP GitHub Actions), dan karena NIKKE cuma punya dua
    // sumber, cross-check batal tiap run: daftarnya beku 109 jam tanpa satu kode
    // baru pun masuk. Sumber ketiga = cadangan hidup, bukan kemewahan.
    //
    // destructoid satu jaringan dengan progameguides (GAMURS) → markupnya sama,
    // tapi CATATAN: halaman NIKKE-nya tak pernah mengisi section Expired (81
    // aktif, 0 expired, kode 2023 masih terdaftar). Jadi ia menyumbang "hadir di
    // ≥2 sumber", BUKAN daya saring kedaluwarsa — yang menyaring tetap
    // pockettactics (66 aktif / 45 expired). Diuji 27 Agu 2026: irisannya 55 kode,
    // beda 2 masuk 2 keluar dari daftar beku yang tersimpan — output pasangan ini
    // praktis sama dengan pasangan lama, jadi menukarnya bukan penurunan mutu.
    //
    // Des 2026: destructoid IKUT 403 (sejak ~16 Nov, juga dari IP rumah) → NIKKE
    // kembali tinggal 1 sumber & beku. Kode yang beku >14 hari tak lagi tampil
    // sebagai aktif di situs (lihat site/src/lib/codes.mjs). Butuh situs kedua.
    //
    // Des 2026 (lanjutan): destructoid & progameguides DIBUANG (403 ke semua
    // klien), diganti game.guide + memuplay — dua-duanya segar (12 & 1 Des).
    // game.guide sedang 0 aktif / 73 expired BERTANGGAL — 28 dari 55 kode beku
    // kita ada di daftar matinya; memuplay membawa tanggal berlaku (endsAt).
    sources: {
      pockettactics: "nikke",
      gameguide: "nikke-codes",
      memuplay: "goddess-of-victory-nikke-codes",
    },
  },
  mlbb: {
    // Mobile Legends — kode claim-limited (umur panjang). PocketGamer + Dexerto
    // dua-duanya fresh & misahin aktif/expired; irisan = kode yang dua-duanya
    // sepakat aktif (mencegah kode yang mati karena cap-redeem penuh bocor).
    sources: {
      pocketgamer: "mobile-legends-bang-bang/redeem-codes",
      dexerto: "gaming/mobile-legends-bang-bang-codes-ml-diamonds-magic-dust-1740586",
    },
  },
  sdsgc: {
    // 7DS: Grand Cross — punya portal coupon Netmarble; daftar kode dari dua situs
    // editorial (validity panjang). HATI-HATI beda dari "7DS: Origin".
    sources: { pocketgamer: "the-seven-deadly-sins-grand-cross/codes", pockettactics: "seven-deadly-sins-grand-cross" },
  },
  wuwa: {
    // Wuthering Waves — sudah punya wuwastatus (tracker khusus), ini lapis kedua:
    // saat wuwastatus 403/berubah layout, kode tetap masuk lewat cross-check.
    // progameguides dibuang (Des 2026): 403 ke semua klien sejak Agu 2026, cuma
    // menambah baris gagal tiap jam. Dua sumber tersisa sudah cukup.
    sources: { pocketgamer: "wuthering-waves/codes", game8: "Wuthering-Waves", beebom: "wuthering-waves-redeem-codes" },
  },
  nte: {
    // Neverness to Everness — pendamping redeem-code-tracker. game8 & pocketgamer
    // sama-sama menyertakan reward, jadi datanya lebih kaya dari tracker.
    // pockettactics ditambah 16 Des 2026: 5 aktif + 35 expired — daya saring
    // kedaluwarsa yang tak dimiliki dua situs lainnya.
    sources: { game8: "Neverness-to-Everness", pocketgamer: "neverness-to-everness/codes", pockettactics: "neverness-to-everness" },
  },
  // HoYo (gi/hsr/zzz): API resmi tetap sumber utama & paling tepercaya. Pasangan
  // editorial ini lapis tambahan supaya kode livestream/acara yang belum masuk API
  // tetap tertangkap — tetap wajib ≥2 sumber sepakat, jadi tak menurunkan akurasi.
  gi: { sources: { game8: "Genshin-Impact", pocketgamer: "genshin-impact/codes" } },
  // hsr TIDAK ditambah destructoid meski halamannya ada: dateModified-nya
  // 2025-08-02 (setahun lebih basi) dan judul section-nya "Recently Expired"
  // dengan 162 kode terdaftar aktif — sumber sebasi itu cuma menambah kode mati
  // ke kolam cross-check. HSR juga tak butuh: API resmi HoYo tetap primer, dan
  // game8 masih hidup sebagai pasangan editorialnya.
  // progameguides diganti pocketgamer (Des 2026): progameguides 403 sejak Agu
  // 2026, jadi lapis editorial HSR batal tiap run (1/2 sumber). Halaman HSR
  // pocketgamer memakai format "<strong>KODE -</strong>" — lihat adapter.
  hsr: { sources: { game8: "Honkai-Star-Rail", pocketgamer: "honkai-star-rail/codes" } },
  zzz: { sources: { game8: "Zenless-Zone-Zero", pocketgamer: "zenless-zone-zero/codes" } },
  // GAME REDEEM-CODE-TRACKER (Des 2026). Tracker itu tampak berhenti menambah
  // kode sejak 19 Nov 2026 (tak ada createdAt lebih baru di 16 game) — Epic
  // Seven: 12 kode aktif di luar sana, 0 di data kita. Lapis editorial ini
  // membuat game-game RCT terbesar tak lagi bergantung satu sumber: game.guide
  // (terstruktur, ber-tanggal mati) + pocketgamer (diperbarui 5–12 Des).
  // Kode yang ada di daftar MATI salah satunya ikut mengarsipkan kode RCT.
  e7: { sources: { gameguide: "epic-seven-codes", pocketgamer: "epic-seven/codes", memuplay: "epic-seven-codes" } },
  afkj: { sources: { gameguide: "afk-journey-codes", pocketgamer: "afk-journey/codes", beebom: "afk-journey-codes" } },
  dtrav: { sources: { gameguide: "dragon-traveler-codes", pocketgamer: "dragon-traveler/codes" } },
  sxs: { sources: { gameguide: "sword-x-staff-codes", pocketgamer: "sword-x-staff/codes" } },
  mongil: { sources: { gameguide: "mongil-star-dive-codes", pocketgamer: "mongil-star-dive/codes" } },
  // drr: dulu progameguides+pocketgamer+destructoid (dua 403 ke semua klien →
  // batal tiap run). Kini game.guide + pocketgamer.
  drr: { sources: { gameguide: "dragon-raja-rerise-codes", pocketgamer: "dragon-raja-rerise/codes" } },
  // SUMBER PENGGANTI TRACKER BEKU (16 Des 2026). redeem-code-tracker berhenti
  // menambah kode sejak 19 Nov; tujuh game ini sama sekali tak punya sumber
  // lain (200 kode bergantung padanya). Halaman tiap situs dibuka & diparse
  // dengan adapter yang sudah ada sebelum dipasang — angka di kurung = kode
  // aktif yang terbaca saat itu. Situs yang membaca 0 aktif tak dipasang
  // (Pocket Tactics AFK Arena: 61 expired, 0 aktif; Pocket Gamer Star Sailors).
  afka: { sources: { gameguide: "afk-arena-codes" /* 3 */, pocketgamer: "afk-arena/codes" /* 20 */, memuplay: "afk-arena-codes" /* 4 */ } },
  endfield: { sources: { gameguide: "arknights-endfield-codes" /* 3 */, pocketgamer: "arknights-endfield/codes" /* 1 */, pockettactics: "arknights-endfield" /* 5 */, beebom: "arknights-endfield-codes" /* 4 */ } },
  evernight: { sources: { gameguide: "ever-night-reawakening-codes" /* 15 */, pocketgamer: "ever-night-reawakening/codes" /* 13, daftar polos */ } },
  isekai: { sources: { gameguide: "isekai-slow-life-codes" /* 12 */, pockettactics: "isekai-slow-life" /* 1, + 54 expired */, memuplay: "isekai-slow-life-codes" /* 5 */ } },
  starsail: { sources: { gameguide: "star-sailors-codes" /* 4 */, pockettactics: "star-sailors" /* 6 */, memuplay: "star-sailors-codes" /* 5 */ } },
  // memuplay ditambah 16 Des 2026 ke afka/e7/isekai/starsail: halamannya
  // diperbarui 9–15 Des dan memuat kode yang belum dimiliki sumber lain kita
  // (mis. AFKCREATOR26K7M9Q4, ISEKAIHARVEST, E7WC2026GG, SAILORSUPDATE1209),
  // sebagian dengan tanggal mati. Ever Night SENGAJA tidak: halamannya tanpa
  // daftar expired dan masih memajang kode lama (EVERNIGHT2025).
  tlon: { sources: { pocketgamer: "the-legend-of-neverland/codes" /* 1 */, pockettactics: "the-legend-of-neverland" /* 2 */ } },
  // Legend of Elements: satu-satunya halaman yang ditemukan (Pocket Gamer, slug
  // "league-of-elements" tapi judulnya "Legend of Elements codes"). Sumber
  // kedua yang bisa dibaca bot belum ada (Theria Games, GamePretty, Treyex,
  // BlueStacks belum punya adapter), jadi minSumber 1 — halamannya membawa
  // tanggal mati di teks ("expires December 07th", "valid until 31/01/2026"),
  // syarat yang sama dengan wos. Kodenya tampil dengan badge 1 SUMBER.
  loe: { minSumber: 1, sources: { pocketgamer: "league-of-elements/codes" /* 15, daftar polos */ } },
  // Guardian Tales (gtales) DI-HOLD: dihapus dari redeem-code-tracker (404 sejak
  // ~21 Jul 2026) dan tak ada 2 sumber editorial yang bisa dipakai — progameguides
  // OK, tapi pocketgamer/guardian-tales/codes terparse 0 (layoutnya beda) dan
  // pockettactics tak punya halaman kode (cuma hub game). Cross-check butuh ≥2,
  // jadi gamenya sementara tanpa sumber hidup. Aktifkan lagi bila ada sumber kedua.
  // wos (Whiteout Survival) — SATU sumber, keputusan pemilik situs 13 Des 2026.
  // Sumber lamanya (whiteoutsurvival-community, sources/whiteout.mjs) 403 ke IP
  // GitHub Actions & proxy Cloudflare sejak 17 Sep 2026 → data beku 87 hari.
  // Tak ada situs kedua yang segar & terjangkau (pocketgamer memajang kode lama
  // tanpa section expired). memuplay dipakai sendirian karena: (1) diperbarui
  // (9 Des), (2) kolom "berlaku sampai" → endsAt, kode lewat diarsip otomatis,
  // (3) punya section Expired. Kode tanpa tanggal tetap aktif sampai memuplay
  // memindah/menghapusnya. Tambah situs kedua → hapus minSumber.
  // 21 Des 2026: + whiteoutredeem (hasil redeem sungguhan, lihat SITES.whiteoutredeem).
  wos: { minSumber: 1, sources: { memuplay: "whiteout-survival-codes", beebom: "whiteout-survival-codes", whiteoutredeem: "whiteout-survival-codes" } },
  // Kingshot (23 Des 2026): Kingshot Redeem dengan izin pemiliknya, + beebom (diperbarui 16 Des, punya daftar expired).
  // PocketGamer SENGAJA tidak: daftar polosnya masih memajang KS0518 (Mei) sebagai aktif. game.guide, memuplay, dan
  // Dexerto belum punya halamannya. minSumber 1: kingshotredeem sendirian pun hasil redeem sungguhan.
  // kingshotwiki = wiki resminya. Dulu telat membuang kode mati (WEEWOO2GETHER), tapi tanggal di riwayat-kingshot.mjs yang menang.
  kingshot: { minSumber: 1, sources: { beebom: "kingshot-codes", kingshotredeem: "codes", kingshotwiki: "giftcodes" } },
  // GAME BARU Des 2026 — game.guide + pocketgamer, irisan aktif saat diuji:
  // Legend of Mushroom 17, BLEACH: Soul Resonance 6, Blue Archive 2 (dulu di-hold
  // karena sumber lama beda region; dua sumber ini sama-sama Global), CookieRun:
  // Kingdom 1. Versi tiap game & alasannya: worker/src/games.mjs.
  lom: { sources: { gameguide: "legend-of-mushroom-codes", pocketgamer: "legend-of-mushroom/codes" } },
  ba: { sources: { gameguide: "blue-archive-codes", pocketgamer: "blue-archive/codes", beebom: "blue-archive-codes" } },
  bsr: { sources: { gameguide: "bleach-soul-resonance-codes", pocketgamer: "bleach-soul-resonance/codes" } },
  crk: { sources: { gameguide: "cookie-run-kingdom-codes", pocketgamer: "cookie-run-kingdom/codes", beebom: "cookie-run-kingdom-codes" } },
  // beebom (16 Des 2026) dipasang ke wuwa/afkj/endfield/wos/ba/crk — halaman
  // yang daftar aktifnya ringkas & daftar expired-nya panjang. SENGAJA tidak ke
  // Legend of Mushroom (74 "aktif", campur kode lama) dan Infinity Nikki (89
  // "aktif", 31 di antaranya sudah lama kita arsipkan).
  // CODM/PUBG/Free Fire DI-HOLD: CODM butuh tag region Garena/Global (sumber tak
  // melabelinya andal); PUBG kode 24-72 jam & cuma 1 sumber fresh; Free Fire kode
  // harian region-locked tanpa sumber fresh yang misahin aktif/expired.
};

// fetchAsBrowser: header ala browser + retry lewat proxy Cloudflare bila 403/429
// (beberapa situs editorial memblokir rentang IP GitHub Actions — lihat http.mjs).
async function fetchHtml(url, opts = {}) {
  const res = await fetchAsBrowser(url, {}, opts);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.text();
}

// Casing kanonik + reward VERBATIM. pockettactics diutamakan (tracker utama,
// frasa reward paling konsisten/detail); baru fallback ke reward terpanjang
// non-generik dari sumber lain. Semua kandidat sama-sama verbatim dari sumbernya.
/**
 * Suara "aktif" per kode dari situs-situs yang berhasil dibaca. Satu SITUS =
 * satu suara, berapa kali pun ia menulis kode itu. Dulu tiap BARIS dihitung,
 * jadi situs yang memuat kode yang sama di dua tabel (mis. tabel "kode baru" +
 * daftar lengkap) lolos syarat ≥2 sumber sendirian. Diukur 16 Des 2026:
 * 8 kode aktif hanya dari pocketgamer (Dragon Traveler CODE888, SJGIFT66, …;
 * Lords Mobile MOUNTSGOBRR).
 * @returns {Map<string,{count:number,cands:object[]}>} kunci = kode HURUF BESAR
 */
export function hitungSuara(ok) {
  const votes = new Map();
  for (const r of ok) {
    for (const { code, reward: rw, endsAt } of r.active) {
      if (!CODE_RE.test(code) || NOISE.test(code)) continue;
      const k = code.toUpperCase();
      const v = votes.get(k) || { count: 0, situs: new Set(), cands: [] };
      if (!v.situs.has(r.site)) { v.situs.add(r.site); v.count += 1; }
      v.cands.push({ code, reward: rw, site: r.site, endsAt: endsAt ?? null });
      votes.set(k, v);
    }
  }
  return votes;
}

// Batas umur halaman editorial sebelum daftar AKTIF-nya diabaikan (lihat
// fetchEditorial). 60 hari = sama dengan wiki (wiki.mjs).
const HALAMAN_BASI_HARI = 60;

function pickCanonical(cands) {
  const pt = cands.find((c) => c.site === "pockettactics");
  const code = (pt || cands[0]).code;
  if (pt && pt.reward && !isGeneric(pt.reward)) return { code, reward: pt.reward };
  const rewards = cands
    .map((c) => c.reward)
    .filter((r) => r && !isGeneric(r))
    .sort((a, b) => b.length - a.length);
  return { code, reward: rewards[0] || null };
}

export async function fetchEditorial({ games, log = () => {} }) {
  const items = [];
  const expiredItems = [];
  const expired = new Set();
  const covered = new Set();
  const tarikan = new Map(); // per situs, lihat mergeWithPrevious (archive.mjs)
  const tarikanVonis = new Map(); // sama, khusus daftar Expired-nya
  let failed = 0;
  const failedGames = []; // id game yang batal cross-check → dinamai di annotation CI

  await Promise.all(
    Object.entries(GAMES_CFG)
      .filter(([id]) => games[id])
      .map(async ([id, cfg]) => {
        const meta = games[id];
        const results = await Promise.all(
          Object.entries(cfg.sources).map(async ([site, slug]) => {
            try {
              // Situs dengan URL artikel tak-tertebak (game8: /archives/<id>)
              // menyediakan resolve() async utk mencari halaman kodenya dulu.
              const url = SITES[site].resolve ? await SITES[site].resolve(slug) : SITES[site].url(slug);
              // Situs dengan aturan baca sendiri (whiteoutredeem, kingshotredeem) tak lewat fetchHtml.
              if (SITES[site].baca) return { site, slug, url, ...(await SITES[site].baca()) };
              const html = await fetchHtml(url, { forceProxy: SITES[site].alwaysProxy === true });
              const parsed = SITES[site].parse(html);
              // HALAMAN BASI (16 Des 2026). Daftar "aktif" halaman yang tak
              // diperbarui > HALAMAN_BASI_HARI tak dipercaya; daftar expired-nya
              // tetap dipakai (vonis mati tak basi). Aturan yang sama dengan wiki.
              // Pemicunya NIKKE: Pocket Tactics terakhir diubah 5 Okt 2026 tapi
              // masih memajang 66 kode "aktif" (termasuk kode 2024) — 33 di
              // antaranya tampil di situs sebagai kode aktif 1 SUMBER, padahal
              // game.guide (4 Des) 0 aktif / 73 expired dan memuplay (1 Des)
              // hanya punya kode yang tanggal matinya sudah lewat.
              const diubah = Date.parse(html.match(/"dateModified"\s*:\s*"([^"]+)"/)?.[1] ?? "");
              if (diubah && Date.now() - diubah > HALAMAN_BASI_HARI * 864e5 && parsed.active.length) {
                log(`[${id}] · ${site} basi (diubah ${new Date(diubah).toISOString().slice(0, 10)}) — ${parsed.active.length} kode "aktif"-nya diabaikan, daftar expired tetap dipakai`);
                parsed.active = [];
                parsed.kosongSah = true;
              }
              // Adapter yang bisa membuktikan section aktifnya ada (kosongSah)
              // boleh 0 aktif — "sedang tak ada kode" itu data, bukan kerusakan.
              if (parsed.active.length === 0 && !parsed.kosongSah) throw new Error("0 aktif terparse — layout berubah");
              return { site, slug, url, ...parsed };
            } catch (err) {
              log(`[${id}] · ${site} gagal: ${err.message}`);
              return null;
            }
          }),
        );
        const ok = results.filter(Boolean);
        // Kumpulkan section expired (union).
        const expiredUnion = new Set();
        const pemvonis = new Map(); // HURUF BESAR → situs yang mencatatnya Expired
        const ejaanMati = new Map(); // HURUF BESAR → ejaan asli dari sumber
        for (const r of ok)
          for (const c of r.expired)
            if (CODE_RE.test(c)) {
              expiredUnion.add(c.toUpperCase());
              pemvonis.set(c.toUpperCase(), [...new Set([...(pemvonis.get(c.toUpperCase()) ?? []), r.site])]);
              if (!ejaanMati.has(c.toUpperCase())) ejaanMati.set(c.toUpperCase(), c);
            }
        // Tanggal mati dari sumber yang menyebutnya (game.guide) — tanggal TERAWAL
        // bila lebih dari satu. Tanpa ini arsip mencatat waktu KITA menyadarinya.
        const matiPada = new Map();
        for (const r of ok)
          for (const [k, at] of Object.entries(r.expiredAt ?? {}))
            if (!matiPada.has(k) || at < matiPada.get(k)) matiPada.set(k, at);

        const base = { game: id, gameName: meta.name, claimUrl: meta.redeemUrl ?? null, perm: false };
        // URL dipakai dari hasil fetch (game8 URL-nya di-resolve, tak bisa dihitung ulang).
        const urlOf = (site) => ok.find((r) => r.site === site)?.url ?? SITES[site].url?.(cfg.sources[site]) ?? null;
        const primaryUrl = ok.length ? urlOf(ok[0].site) : null;

        // Kode di section Expired sumber mana pun → arsip (database kode mati).
        for (const k of expiredUnion) {
          // Kode mati yang dicatat situs berizin tetap menyebut namanya: syarat izinnya kredit di samping TIAP kode, jadi
          // sejak 23 Des 2026 juga waktu situs lain ikut mencatatnya.
          const izin = pemvonis.get(k).find((s) => Object.hasOwn(SITUS_REDEEM, s));
          expiredItems.push({ ...base, code: ejaanMati.get(k) ?? k, reward: null, status: "expired", source: izin ?? "editorial", sourceUrl: izin ? SITUS_REDEEM[izin] : primaryUrl, vonis: pemvonis.get(k), ...(matiPada.has(k) ? { expiredAt: matiPada.get(k) } : {}) });
          expired.add(`${id}:${k}`);
        }

        // Butuh ≥2 sumber agar cross-check bermakna. <2 → jangan tegaskan aktif
        // dari satu sumber (over-list bocor). Game tak di-cover → kode lama
        // dipertahankan worker, tidak diarsipkan massal.
        // `minSumber` (opsional, per game) menurunkan ambang ini — HANYA untuk
        // game tanpa sumber kedua yang bisa dijangkau bot, dan sumbernya wajib
        // membawa tanggal berlaku (endsAt) supaya kode lewat tetap terarsip.
        const min = cfg.minSumber ?? 2;
        const batal = ok.length < min;
        // Cross-check batal → daftar aktif situs yang terbaca pun tak dipakai, jadi semua
        // situsnya dihitung gagal; vonis matinya (di atas) tetap berlaku. Halaman AFK Arena
        // juga memuat kode Companions (petaPindahLabel), jadi saudaranya ikut dicatat.
        for (const site of Object.keys(cfg.sources))
          for (const g of keluargaGame(id)) {
            const terbaca = ok.some((r) => r.site === site);
            tarikan.set(`${g}:${site}`, !batal && terbaca);
            tarikanVonis.set(`${g}:${site}`, terbaca);
          }
        if (batal) {
          failed += 1;
          failedGames.push(`${id}(${ok.length}/${Object.keys(cfg.sources).length})`);
          log(`[${id}] · cross-check batal — hanya ${ok.length} sumber OK (butuh ≥${min})`);
          return;
        }

        const votes = hitungSuara(ok); // suara "aktif" per kode
        let nAct = 0;
        for (const [k, v] of votes) {
          // Kode yang cuma disuarakan SATU situs tetap aktif (keputusan pemilik
          // situs 16 Des 2026). Dulu dibuang (butuh ≥`min` situs), tapi itu
          // menyembunyikan kode yang bisa jadi hidup; kini ia tampil dengan badge
          // "1 SUMBER" (site/src/lib/codes.mjs) dan pembaca diminta vote ✕ kalau
          // gagal. `min` tetap dipakai di atas: cross-check sebuah GAME baru
          // dianggap sah kalau ≥`min` situs berhasil dibaca.
          if (expiredUnion.has(k)) continue; // ada sumber bilang expired → jangan aktif
          const { code, reward: rw } = pickCanonical(v.cands);
          const src = v.cands.find((c) => c.site === "pockettactics") ?? v.cands[0];
          // Kredit SEMUA sumber yang ikut menyuarakan kode ini aktif (bukan cuma
          // pemenang reward) — atribusi cross-check jujur & footer auto-list lengkap.
          const sites = [...new Set(v.cands.map((c) => c.site))];
          // endsAt: tanggal berakhir TERAWAL yang disebut sumber mana pun (memuplay)
          // — konservatif; lewat → worker mengarsipkannya dengan tanggal itu.
          const endsAt = v.cands.map((c) => c.endsAt).filter(Boolean).sort()[0] ?? null;
          items.push({
            ...base,
            code,
            reward: rw,
            ...(endsAt ? { endsAt } : {}),
            status: "active",
            source: src.site,
            sourceUrl: urlOf(src.site),
            sources: sites,
            sourceUrls: Object.fromEntries(sites.map((s) => [s, urlOf(s)])),
          });
          nAct += 1;
        }

        covered.add(id);
        log(`[${id}] ✓ ${nAct} aktif (cross-check ${ok.length} sumber: ${ok.map((r) => r.site).join("+")}), ${expiredUnion.size} arsip`);
      }),
  );

  return { items, expiredItems, expired, covered, tarikan, tarikanVonis, failed, failedGames };
}
