// Sumber kode ROBLOX PRIMER #2 — Roblox Den (robloxden.com/game-codes/<slug>).
//
// Seperti RoCodes: situs kode Roblox DEDICATED (bukan editorial). Dipakai
// berdampingan dg RoCodes → saling melengkapi (game/kode yang tak ada di satu
// sumber) DAN saling cross-check (kode yang ada di keduanya = terverifikasi).
//
// (decode entity via normalize.mjs — lihat clean()).
// Markup: tiap kode `data-copy="CODE"`, status di container `data-expired`,
// reward di `<p class="codes-list__description">`. Nama dari <title>, placeId
// dari link play (roblox.com/games/<placeId>) → bisa di-resolve ke universeId.

import { hadiahTanpaCatatan, pisahSyarat, rapiSyarat } from "../hadiah-den.mjs";
import { decodeEntities } from "../normalize.mjs";

// Identitas JUJUR, bukan menyamar sebagai Chrome. Menyamarkan crawler
// mencabut kemampuan sumber untuk mengatur atau memblokir kita secara wajar,
// dan dalam sengketa apa pun terbaca sebagai itikad buruk. URL kontak
// disertakan supaya mereka bisa menghubungi alih-alih langsung memutus.
const UA = "Mozilla/5.0 (compatible; KodeGGBot/1.0; +https://kodegg.com)";
const CODE_OK = /^[\w!.\- ]{2,60}$/; // maks 60 = KODE_MAKS

function clean(s) {
  // decodeEntities menggantikan daftar entity ad-hoc: dulu &#x27; / &#x2F; lolos
  // dan tersimpan mentah di data (lihat catatan di normalize.mjs).
  return decodeEntities((s || "").replace(/<[^>]*>/g, ""))
    .replace(/\s+/g, " ")
    .trim();
}

// Spanduk merah di atas tabel kode: syarat/catatan yang bikin kode GAGAL walau
// kodenya benar (wajib follow developer, wajib join komunitas, wajib level N).
// Markup-nya seragam: <div class="notice … notice--important"><p>…</p></div>,
// dan nama akun/komunitas di dalamnya SUDAH berupa <a href> ke roblox.com —
// jadi tautannya ikut terpungut, tak perlu dicari manual.
//
// KELASNYA TAK BISA DIPAKAI MEMBEDAKAN. Disurvei 3 Agu 2026 pada 45 halaman
// terpopuler: 7 punya spanduk, SEMUANYA `notice--important`, tapi 1 di antaranya
// bukan syarat — Shindo Life memakai kotak yang sama untuk catatan batasan
// ("setelah 500 Spins, kode tak menambah Spins lagi"). Pembedanya kata "must":
// 6 spanduk syarat memuatnya, catatan Shindo tidak. Salah label di sini bukan
// sekadar kosmetik — memajang "SYARAT" untuk hal yang bukan syarat menyesatkan.
//
// Markup-nya berganti (terlihat 19 Des 2026): isinya kini di <p class="game-codes__notice-body">, dan
// pembaca lama diam-diam tak menemukan apa pun. Dua-duanya dikenali.
const isiNotice = (html) =>
  (/<p class="game-codes__notice-body">([\s\S]*?)<\/p>/i.exec(html) ?? /<div class="notice[^"]*notice--important"[^>]*>\s*<p>([\s\S]*?)<\/p>/i.exec(html))?.[1] ?? "";

// "Click here for codes for OVERKILL by Repotted. This page is for OVERKILL by One-Shot." = penunjuk
// antarhalaman Den untuk dua game bernama sama. Bukan syarat kode, jadi tak ikut tampil di situs;
// slug-nya dipakai mencari halaman yang benar (identitas-roblox.mjs).
const TAUT_SAUDARA = /<a[^>]+href="(?:https:\/\/robloxden\.com)?\/game-codes\/([a-z0-9-]+)\/?"[^>]*>\s*Click here for codes[\s\S]*?<\/a>\s*\.?/gi;
export const saudaraDen = (html) => [...new Set([...isiNotice(html).matchAll(TAUT_SAUDARA)].map((m) => m[1]))];

export function parseDenNotice(html) {
  const inner = isiNotice(html).replace(TAUT_SAUDARA, " ").replace(/<br\s*\/?>/gi, " ");
  // Sesudah tag dibuang: nama pembuatnya bisa berupa tautan.
  const en = clean(clean(inner).replace(/This page is for .+? by .+?\.(?=\s|$)/i, " "));
  if (en.length < 20) return null;
  const links = [...inner.matchAll(/<a[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)]
    .map((a) => ({ label: clean(a[2]), url: a[1] }))
    .filter((l) => l.label && /^https?:\/\//i.test(l.url));
  return { en, links, kind: /\bmust\b|\brequired?\b|\bneed to\b/i.test(en) ? "syarat" : "catatan" };
}

/**
 * Stempel "Last checked for codes" dari HALAMANNYA, bukan dari sitemap.
 *
 * KENAPA PENTING. Penanda "NEW CODE" Den menempel berhari-hari, jadi ia tak bisa
 * dibaca sebagai "baru hari ini" — yang menentukan adalah KAPAN Den terakhir
 * memeriksa halaman itu. Selama ini nilai tersebut diambil dari <lastmod>
 * sitemap, atas dasar catatan lama bahwa keduanya "terbukti identik sampai ke
 * menit" (dicek 2 Agu 2026).
 *
 * ITU TAK BERLAKU LAGI, dan akibatnya menghapus badge BARU dari kode yang
 * benar-benar baru. Type Soul, 6 Agu 2026: halaman menyatakan "Last checked:
 * Today at 09:12AM (08/06/2026)" sementara sitemap-nya masih 05 Agu 06:05 —
 * beda 27 jam. Karena umur badge diambil dari yang PALING TUA antara stempel
 * ini dan waktu kita menemukannya, BalanceStage dan TheSecretIsInUpdateLogs
 * terhitung berumur 28,8 jam dan gugur dari jendela 24 jam — padahal keduanya
 * muncul hari itu juga, dan videonya sendiri menyebutnya [NEW].
 *
 * Sumbernya kini stempel halaman; sitemap tinggal cadangan. Itu juga lebih
 * masuk akal secara sebab-akibat: sitemap Den terbit berkelompok dan tertunda
 * (probe 4 Agu 2026: p10 basi 928 menit), sedangkan stempel ini ditulis oleh
 * proses yang benar-benar memeriksa halamannya.
 *
 * @returns {number|null} epoch ms, atau null bila tak terbaca
 */
export function parseDenLastChecked(html) {
  // <span class="game-codes__lc-date">at 09:12AM<span ...> (08/06/2026)</span>
  const m = /game-codes__lc-date"[^>]*>\s*at\s*(\d{1,2}):(\d{2})\s*(AM|PM)[\s\S]{0,120}?\((\d{2})\/(\d{2})\/(\d{4})\)/i.exec(html);
  if (!m) return null;
  let jam = Number(m[1]) % 12;
  if (/PM/i.test(m[3])) jam += 12;
  const [, , , , bulan, tgl, tahun] = m;
  // Zona waktu Den tak dinyatakan di halaman. Diperlakukan sebagai UTC — kalau
  // meleset, melesetnya paling jauh beberapa jam dan SELALU ke arah yang sama,
  // sementara galat yang diperbaiki di sini berukuran 27 jam.
  const t = Date.parse(`${tahun}-${bulan}-${tgl}T${String(jam).padStart(2, "0")}:${m[2]}:00Z`);
  if (!Number.isFinite(t)) return null;
  // Stempel di masa depan berarti salah baca (atau beda zona waktu) — jangan
  // dipakai, karena stempel masa depan membuat kode BARU selamanya.
  return t > Date.now() + 6 * 3600 * 1000 ? null : t;
}

// Cara redeem spesifik Roblox Den: paragraf di section "How to Use/Claim Codes
// in X" (prosa). Batas = section "About" berikutnya.
//
// Den memakai DUA varian judul. Dulu hanya varian "Use" yang dicari — dan "claim"
// malah dipakai sebagai penanda AKHIR blok, jadi halaman ber-judul "Claim" selalu
// memulangkan kosong. Disurvei 3 Agu 2026 pada 30 halaman terpopuler: 0 memakai
// "Use", 30 memakai "Claim". Artinya fallback howTo Den di fetch-roblox.mjs
// praktis TAK PERNAH terpakai, dan 14 dari 30 game itu tampil dengan langkah
// generik padahal Den punya langkah spesifiknya.
function parseDenHowTo(html) {
  const m0 = /how to (?:use|claim) codes in/i.exec(html);
  if (!m0) return [];
  const rest = html.slice(m0.index + m0[0].length);
  const end = rest.search(/<h2|about\s|case.?sensitive/i);
  const body = rest.slice(0, end > 40 ? end : 2500);
  const steps = [];
  for (const m of body.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)) {
    const t = clean(m[1]).replace(/:$/, "");
    if (t.length > 15) steps.push(t);
  }
  return steps;
}

// Rapikan reward Roblox Den yang verbose → esensinya.
function reward(raw) {
  let r = clean(raw)
    .replace(/^(redeem this code (to get|for)|this code (credits your account with|grants you|gives you|will grant you))\s*/i, "")
    // Sisa kata sandang setelah prefiks dibuang ("…with the Divine Rubber Duck"
    // → "the Divine Rubber Duck"). Hanya di AWAL frasa, jadi aman.
    .replace(/^(the|a|an)\s+/i, "")
    .replace(/[.\s]+$/, "")
    .trim();
  return hadiahTanpaCatatan(r);
}

/**
 * Hadiah + syarat satu baris kode. Den menaruh hadiahnya di .code-description__content dan syaratnya di kotak
 * .notice di bawahnya; diambil terpisah, supaya "…must be at least level 12,500" tak ikut tertulis sebagai hadiah.
 */
export function isiBaris(sel) {
  if (sel == null) return { reward: null, syarat: null };
  // Hadiah pendek ditulis langsung di selnya, yang panjang dibungkus .code-description__content + tombol "Show more".
  const isi = sel.match(/code-description__content[^>]*>([\s\S]*?)<\/div>/i)?.[1] ?? sel.split(/<div[^>]*class="notice\b|<button\b/i)[0];
  const syarat = [...sel.matchAll(/<div[^>]*class="notice\b[^"]*"[\s\S]*?<p[^>]*>([\s\S]*?)<\/p>/gi)].map((m) => rapiSyarat(clean(m[1]))).filter(Boolean).join(". ") || null;
  const lama = pisahSyarat(reward(isi)); // jaga-jaga markupnya berubah lagi
  return { reward: lama.hadiah, syarat: syarat ?? lama.syarat };
}

/**
 * Tarik kode 1 game dari Roblox Den.
 * @returns {Promise<{active,archive,meta}>} meta: {name, placeId}
 */
export async function fetchRobloxDen(slug) {
  const res = await fetch(`https://robloxden.com/game-codes/${slug}`, { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const html = await res.text();

  const active = [];
  const archive = [];
  const seen = new Set();
  // Tiap item: data-expired="false|true" … data-copy="CODE"; reward di <p
  // class="codes-list__description"> tepat setelahnya (diambil dari slice).
  // class baris ikut ditangkap: Den menandai kode yang BARU ia tambahkan dengan
  // `table__tr--new` (badge "NEW CODE"). Itu satu-satunya sinyal umur yang Den
  // punya — halamannya tak pernah memberi tanggal rilis sama sekali. Dipakai
  // sebagai syarat "kode baru" untuk kode yang tak bertanggal (lihat fetch-roblox).
  const re = /<tr[^>]*class="([^"]*)"[^>]*data-expired="(false|true)"[\s\S]{0,600}?data-copy="([^"]{2,60})"/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    const code = m[3].trim();
    const srcNew = /table__tr--new/.test(m[1] || "");
    if (!CODE_OK.test(code)) continue;
    const key = code.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    const start = m.index + m[0].length;
    // Window sampai kode BERIKUTNYA (maks 1600) → hanya markup item INI, biar
    // status badge & reward tak nyasar ke kode lain.
    const nextIdx = html.indexOf('data-copy="', start);
    const after = html.slice(start, nextIdx > 0 ? Math.min(nextIdx, start + 1600) : start + 1600);
    // Deskripsi reward. Den MENGUBAH markupnya: dulu <p class="codes-list__
    // description">, kini <td class="table__td … search-term">. Kelas lama sudah
    // TAK ADA sama sekali di halaman, jadi parser ini memulangkan null untuk
    // SEMUA kode — reward dari Den tak pernah terbaca, dan yang tampil di situs
    // selama ini murni dari RoCodes (ketahuan 4 Agu 2026: Throw a Coin BIGBANG
    // kosong di situs padahal Den menulis "10x Luck (5 mins)").
    // Pola lama tetap dicoba lebih dulu supaya halaman yang belum bermigrasi
    // (kalau ada) tak ikut rusak.
    const rw = (after.match(/codes-list__description[^"]*">([\s\S]*?)<\/p>/i)
      || after.match(/<td[^>]*search-term[^>]*>([\s\S]*?)<\/td>/i)
      || [])[1];
    // "CHECK" = Roblox Den menandai kode AKTIF tapi belum dikonfirmasi-ulang
    // works (class badge--check, beda dari badge--active). BUKAN expired — kode
    // tetap aktif, tapi kita bawa flag `check` supaya bisa ditandai "cek dulu".
    const check = m[2] === "false" && /badge--check/i.test(after);
    // srcNew = Den menandainya "NEW CODE". Den tak memberi tanggal rilis, jadi
    // penanda ini satu-satunya cara membedakan kode yang baru ia tambahkan dari
    // ratusan kode lama di halaman yang sama.
    // "Just released" (Des 2026): kode yang belum diuji Den membawa jam ditemukannya,
    // data-found-at="2026-12-17T23:09:02.075Z". Hilang begitu statusnya berubah, jadi
    // archive.mjs yang mengingatnya. Dari 76 kode yang punya pembanding, 75 cocok (≤3 hari)
    // dengan tanggal RoCodes / deskripsi game (diukur 18 Des 2026).
    const temu = m[2] === "false" ? Date.parse(after.match(/data-found-at="([^"]+)"/i)?.[1] ?? "") : NaN;
    const denSejak = temu > 0 && temu <= Date.now() ? new Date(temu).toISOString() : null;
    const { reward: hadiah, syarat } = isiBaris(rw);
    const item = { code, reward: hadiah, ...(syarat ? { syarat } : {}), date: null, endsAt: null, ...(check ? { check: true } : {}), ...(srcNew ? { srcNew: true } : {}), ...(denSejak ? { denSejak } : {}) };
    if (m[2] === "false") active.push(item);
    else archive.push(item);
  }

  const tm = html.match(/<title>(?:Roblox\s+)?([^<]+?)\s+Codes\b/i);
  const pm = html.match(/roblox\.com\/games\/(\d+)/);
  const meta = { name: tm ? clean(tm[1]) : null, placeId: pm ? Number(pm[1]) : null, howTo: parseDenHowTo(html), notice: parseDenNotice(html), saudara: saudaraDen(html), lastChecked: parseDenLastChecked(html) };
  if (active.length === 0 && archive.length === 0) {
    // `kosong` = Den sendiri bilang tak ada kode (halamannya terbaca), beda dari markup yang
    // berubah sampai tak satu pun terparse.
    throw Object.assign(new Error("0 kode terparse"), { kosong: /No Active Game Codes Available|name="description" content="No working /i.test(html) });
  }
  return { active, archive, meta };
}

/** Isi `peta` (slug → lastmod ms) dari blok <url> sebuah sitemap Den. Hanya
 * halaman /game-codes/<slug>; lastmod terbaru menang bila slug muncul dobel. */
export function isiPetaDen(xml, peta = new Map()) {
  for (const blok of xml.match(/<url>[\s\S]*?<\/url>/g) ?? []) {
    const slug = /robloxden\.com\/game-codes\/([a-z0-9-]+)\s*</.exec(blok)?.[1];
    if (!slug) continue;
    const lm = Date.parse(/<lastmod>([^<]+)<\/lastmod>/.exec(blok)?.[1] ?? "") || 0;
    // Slug tanpa lastmod tetap dicatat (0 = "tak diketahui", sama dengan
    // cadangan halaman daftar) — dulu dibuang diam-diam.
    if (!peta.has(slug) || lm > peta.get(slug)) peta.set(slug, lm);
  }
  return peta;
}

/** URL sitemap anak berisi halaman kode game, dari sebuah <sitemapindex>.
 * Hanya `sitemap-game-codes-N.xml` — BUKAN `sitemap-game-codes-lists-N.xml`
 * (halaman daftar/kategori) atau anak lain (artikel, item, musik, decal) yang
 * tak memuat satu pun slug game dan cuma menambah permintaan. Dibatasi ke host
 * robloxden.com supaya isi sitemap tak bisa mengarahkan kita ke host lain. */
export function anakSitemapDen(xml) {
  if (!/<sitemapindex[\s>]/.test(xml)) return [];
  const out = [];
  for (const m of xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)) {
    if (/^https:\/\/robloxden\.com\/sitemap-game-codes-\d+\.xml$/.test(m[1]) && !out.includes(m[1])) out.push(m[1]);
  }
  return out;
}

// Semua slug game di Roblox Den (dari halaman /game-codes) — untuk discovery +
// validasi (game populer yang ada di Den walau tak ada di RoCodes).
export async function fetchRobloxDenSlugs() {
  return new Set((await fetchRobloxDenIndex()).keys());
}

/**
 * Peta slug → waktu <lastmod> (ms) dari SITEMAP Roblox Den.
 *
 * Dulu daftar slug diambil dari SATU halaman /game-codes → hanya ~109 slug,
 * sehingga cuma 35 dari 350 game kita pernah dikaitkan ke sumber primer kedua;
 * sisanya jalan sendirian dg RoCodes tanpa ada yang mengoreksi (mis. kode yang
 * sudah mati tak pernah tertangkap). Sitemap memuat ~4.900 slug → 304 game kita
 * cocok PERSIS, tanpa perlu tebak-tebakan nama.
 *
 * `lastmod` dipakai untuk menarik HALAMAN GAME hanya bila benar-benar berubah
 * (lihat fetch-roblox.mjs). Tanpa itu, memperluas cakupan berarti ~7.300
 * permintaan/hari ke situs kecil ini — tak sopan dan tak perlu.
 *
 * SITEMAP INDEX (sejak ±28 Nov 2026). sitemap.xml mereka kini <sitemapindex>
 * berisi 9 sitemap anak; slug game ada di sitemap-game-codes-N.xml (5.636 slug
 * per 15 Des 2026). Pembaca lama hanya mencari <url> di sitemap.xml, dapat NOL,
 * lalu diam-diam jatuh ke cadangan halaman daftar (±360 slug, tanpa lastmod).
 * Dua akibatnya tak terlihat dari luar selama 2 pekan: scout Den tak lagi
 * menemukan game baru (katalog beku di 1.273 game sejak 1 Des, padahal Sep–Nov
 * tumbuh 157–221 game/bulan), dan pemercepat lastmod mati untuk ±1.080 game.
 * Karena itu cadangannya kini BERSUARA (console.warn) — kalau format berganti
 * lagi, log run langsung memberi tahu.
 */
export async function fetchRobloxDenIndex() {
  const peta = new Map();
  const ambil = async (url) => {
    const res = await fetch(url, { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(20000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.text();
  };
  try {
    const xml = await ambil("https://robloxden.com/sitemap.xml");
    isiPetaDen(xml, peta); // format lama: <urlset> langsung berisi slug
    for (const anak of anakSitemapDen(xml)) {
      // Satu anak gagal tak membatalkan yang lain: sebagian peta tetap lebih
      // baik daripada jatuh ke halaman daftar yang cuma ±360 slug.
      try { isiPetaDen(await ambil(anak), peta); } catch (e) { console.warn(`[den-index] ${anak} gagal: ${e.message}`); }
    }
  } catch { /* jatuh ke cadangan di bawah */ }
  if (peta.size) return peta;
  console.warn("[den-index] sitemap Roblox Den tak menghasilkan satu slug pun → cadangan halaman /game-codes (tanpa lastmod, cakupan jauh lebih kecil). Cek format sitemap mereka.");
  // Cadangan: halaman daftar (cara lama). Tanpa lastmod → 0 = "tak diketahui".
  try {
    const res = await fetch("https://robloxden.com/game-codes", { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(15000) });
    if (!res.ok) return peta;
    const html = await res.text();
    for (const m of html.matchAll(/\/game-codes\/([a-z0-9-]+)/g)) peta.set(m[1], 0);
  } catch { /* biarkan kosong */ }
  return peta;
}
