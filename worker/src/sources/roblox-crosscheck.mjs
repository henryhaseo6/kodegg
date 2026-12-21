// Cross-check kode Roblox dengan situs editorial besar (Fase 2 "trust").
//
// Model 2-lapis: RoCodes = sumber KECEPATAN (semua kode tampil cepat). Cross-check
// = lapisan VERIFIKASI: kode RoCodes yang JUGA dilisting AKTIF oleh ≥1 situs
// editorial → badge "Verified". TIDAK menahan/menyembunyikan kode (beda dari
// cross-check editorial game mobile yang jadi gerbang) — hanya menaikkan kepercayaan.
//
// Karena kita hanya mengambil IRISAN dengan kode RoCodes, extractor boleh LONGGAR
// (union <strong>/<code>/<td>): token ter-bold yang bukan kode tak akan cocok dg
// key RoCodes → aman. Lebih banyak sumber = lebih banyak kode terkonfirmasi.
//
// Halaman yang sama juga dibaca KETAT (kode-editorial.mjs → `ketat`), untuk kode yang
// belum ada di RoCodes/Den: di situ tak ada irisan yang menyaring salah baca.
//
// Menambah situs: tambah entri di SITES (name + url(slug)). Slug = slug game
// Roblox (mis. "blox-fruits"); tiap situs menyusun path-nya sendiri.

import { bacaKetat } from "../kode-editorial.mjs";

const UA = "KodeGGBot/1.0 (+https://kodegg.com)"; // jujur, bukan Chrome (audit masalah 7, 16 Des 2026)
const CODE_RE = /^[A-Za-z0-9_!.\- ]{3,60}$/; // maks 60 = KODE_MAKS
const EXTRACTORS = [
  /<strong>([^<]{3,60})<\/strong>/gi, // pockettactics/gamerant/beebom/techwiser
  /<code[^>]*>([^<]{3,60})<\/code>/gi, // sebagian situs pakai <code>
  /<td[^>]*>([^<]{3,60})<\/td>/gi, // tabel (pcgamesn)
];

async function fetchHtml(url) {
  const res = await fetch(url, { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.text();
}

// Titik pemisah aktif/expired. Dulu: tulisan "expired … codes" PERTAMA di mana
// saja — termasuk <head> (meta description "…plus expired codes"), sehingga di
// Blox Fruits Beebom pemisahnya jatuh di karakter 7.104 padahal judul Expired
// ada di 119.711: semua kode aktif terbaca expired (16 Des 2026). Kini JUDUL
// <h1-6> "Expired … Codes" didahulukan; kalau tak ada, tulisan pertama di <body>.
function titikExpired(html) {
  const judul = html.search(/<h[1-6][^>]*>[^<]{0,40}expired[^<]{0,40}?codes/i);
  if (judul >= 0) return judul;
  const badan = Math.max(0, html.search(/<body[\s>]/i));
  const i = html.slice(badan).search(/expired[^<]{0,40}?codes/i); // "Expired <Game> Codes" (nama game di tengah)
  return i < 0 ? -1 : badan + i;
}

// Kode di bagian AKTIF (sebelum heading "Expired codes"), union beberapa pola.
function activeCodes(html) {
  const cut = titikExpired(html);
  const seg = cut > 0 ? html.slice(0, cut) : html;
  return extractSeg(seg);
}

// Kode di bagian EXPIRED (setelah heading "Expired codes"). Dipakai sbg SUARA
// expiry: kode aktif kita yang dilisting kadaluarsa oleh editorial → kandidat
// diarsipkan (dgn grace fresh di fetch-roblox, krn editorial sering telat).
function expiredCodes(html) {
  const cut = titikExpired(html);
  if (cut < 0) return new Set();
  return extractSeg(html.slice(cut));
}

function extractSeg(seg) {
  const out = new Set();
  for (const re of EXTRACTORS) {
    for (const m of seg.matchAll(re)) {
      const c = m[1].trim();
      if (CODE_RE.test(c)) out.add(c.toLowerCase());
    }
  }
  return out;
}

// Roblox Den: tiap kode punya `data-copy="CODE"`, status di parent
// `data-expired="false|true"`. Ambil hanya yang false (aktif).
function robloxDenActive(html) {
  const out = new Set();
  for (const m of html.matchAll(/data-expired="(false|true)"[\s\S]{0,600}?data-copy="([^"]{2,60})"/gi)) {
    if (m[1] !== "false") continue;
    const c = m[2].trim();
    if (CODE_RE.test(c)) out.add(c.toLowerCase());
  }
  return out;
}

// Situs cross-check. Tiap fetch di-timeout & try/catch → satu gagal tak jatuhkan
// yang lain. Diverifikasi cocok dg kode RoCodes (lihat probe): tryhardguides &
// gamerant paling lengkap; pockettactics stabil; pcgamesn/progameguides parsial.
const SITES = [
  { name: "Pocket Tactics", url: (s) => `https://www.pockettactics.com/${s}/codes` },
  { name: "Game Rant", url: (s) => `https://gamerant.com/${s}-codes/` },
  { name: "PCGamesN", url: (s) => `https://www.pcgamesn.com/${s}/codes` },
  // Try Hard Guides & Pro Game Guides DIBUANG (16 Des 2026): keduanya 403 ke
  // semua klien — UA jujur maupun Chrome, dari IP rumah juga — jadi tiap
  // cross-check cuma menambah dua permintaan gagal.
  // Techwiser (16 Des 2026): ±1.234 game Roblox, halaman "roblox-<slug>-codes".
  // Riset sampel 25 game: 24 tercakup, 10 kali memuat kode 6–24 jam lebih dulu
  // dari sumber primer kita, dan punya daftar Expired (<strong> di dalam <li>).
  // Seperti situs editorial lain, daftar "aktif"-nya sering masih memuat kode
  // yang sudah mati — jadi ia hanya MENGONFIRMASI (VERIFIED) & MERAGUKAN, tak
  // pernah menambah atau membunuh kode sendirian.
  // URL-nya tak seragam: kebanyakan "roblox-<slug>-codes", sebagian "<slug>-codes"
  // (Blox Fruits), dan slug kita sendiri kadang sudah berawalan "roblox-"
  // (Rivals, Fish It). Dicoba berurutan; yang pertama 200 dipakai.
  // Beebom (16 Des 2026): 23/25 game sampel, paling sering memuat kode lebih
  // dulu dari primer kita (16 kali, 0,6–20 jam). Alamatnya "<slug>-codes" atau
  // "roblox-<slug>-codes" — dicoba berurutan.
  {
    name: "Beebom",
    urls: (s) => {
      const dasar = s.replace(/^roblox-/, "");
      return [`https://beebom.com/${dasar}-codes/`, `https://beebom.com/roblox-${dasar}-codes/`];
    },
  },
  {
    name: "Techwiser",
    urls: (s) => {
      const dasar = s.replace(/^roblox-/, "");
      return [`https://techwiser.com/roblox-${dasar}-codes/`, `https://techwiser.com/${dasar}-codes/`];
    },
  },
];

// Hanya untuk game yang belum ada di RoCodes/Den. Tak ikut memberi VERIFIED: diukur 21 Des 2026,
// 22 dari 58 kode "aktif" iGeeksBlog (7 game) sudah mati di arsip kita, dan ia tak punya daftar expired.
const SITUS_TANPA_PRIMER = [
  {
    name: "iGeeksBlog",
    urls: (s) => {
      const dasar = s.replace(/^roblox-/, "");
      return [`https://www.igeeksblog.com/${dasar}-codes/`, `https://www.igeeksblog.com/roblox-${dasar}-codes/`];
    },
  },
];

/**
 * Kode AKTIF & EXPIRED menurut situs editorial untuk 1 game.
 * @param {{tanpaPrimer?: boolean}} [opsi] tanpaPrimer = game ini belum ada di RoCodes/Den → situs tambahan ikut dibaca
 * @returns {Promise<{set:Set<string>, bySite:{name:string,set:Set<string>}[], expiredSet:Set<string>, ketat:{name:string,url:string,aktif:{code:string,reward:string|null}[],mati:string[]}[]}>}
 *   set = gabungan kode aktif (lowercase); bySite = per-situs (atribusi Verified);
 *   expiredSet = gabungan kode yg dilisting kadaluarsa (suara expiry);
 *   ketat = hasil baca ketat per situs, bahan kode yang hanya ada di situs editorial.
 */
export async function crossCheckActive(slug, { tanpaPrimer = false } = {}) {
  const set = new Set();
  const expiredSet = new Set();
  const bySite = [];
  const semua = tanpaPrimer ? [...SITES, ...SITUS_TANPA_PRIMER] : SITES;
  const ketat = new Array(semua.length);
  await Promise.all(
    semua.map(async (site, i) => {
      try {
        // `urls` = beberapa calon alamat (lihat Techwiser); yang pertama berhasil dipakai.
        let html = null, url = null;
        for (const u of site.urls ? site.urls(slug) : [site.url(slug)]) {
          try { html = await fetchHtml(u); url = u; break; } catch { /* calon berikutnya */ }
        }
        if (html == null) return;
        ketat[i] = { name: site.name, url, ...bacaKetat(html) }; // urutan SITES tetap: hadiah situs pertama yang dipakai
        if (SITUS_TANPA_PRIMER.includes(site)) return;
        const codes = (site.extract ?? activeCodes)(html);
        if (codes.size) {
          for (const c of codes) set.add(c);
          bySite.push({ name: site.name, set: codes });
        }
        for (const c of expiredCodes(html)) expiredSet.add(c);
      } catch {
        /* situs gagal/tak punya game → lewati */
      }
    }),
  );
  return { set, bySite, expiredSet, ketat: ketat.filter(Boolean) };
}

// Untuk uji & pengukuran (tanpa jaringan).
export { activeCodes, expiredCodes };
