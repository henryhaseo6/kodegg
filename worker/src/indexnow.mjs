// IndexNow (Des 2026): kabari mesin pencari (Bing, Yandex, Seznam, Naver…)
// begitu halaman berubah, tanpa menunggu dirayapi ulang. Penting di sini karena
// Bing + Yahoo (yang memakai indeks Bing) = sumber pencarian TERBESAR situs ini
// (~37% kunjungan, Cloudflare Web Analytics 13 Des 2026; Google ~5%).
// Google TIDAK memakai IndexNow — untuk Google tetap andalkan sitemap.
//
// Kunci = berkas publik site/public/<KUNCI>.txt (memang dirancang publik:
// mesin pencari membacanya untuk memastikan kiriman benar dari pemilik situs).

export const KUNCI = "261168a6ea3ff01c37b670476e4fb56b";
export const SITUS = "https://kodegg.com";
export const ENDPOINT = "https://api.indexnow.org/indexnow";
export const MAKS_URL = 10000; // batas per kiriman dari protokol IndexNow

/**
 * URL yang berubah karena kode baru: halaman game ID+EN, plus halaman daftar
 * yang ikut menampilkannya (beranda, semua kode, hub Roblox).
 * @param {{baru?: {game:string}[], baruRoblox?: {game:string}[], bulkRoblox?: {game:string}[],
 *          slugMobile: Record<string,string>, slugRoblox: Record<string,string>}} d
 */
export function urlBerubah({ baru = [], baruRoblox = [], bulkRoblox = [], slugMobile = {}, slugRoblox = {} }, situs = SITUS) {
  const out = new Set();
  const game = (jenis, slug) => {
    if (!slug) return;
    out.add(`${situs}/id/${jenis}/${slug}/`);
    out.add(`${situs}/en/${jenis}/${slug}/`);
  };
  for (const c of baru) game("game", slugMobile[c.game]);
  for (const c of [...baruRoblox, ...bulkRoblox]) game("roblox", slugRoblox[c.game]);
  if (out.size === 0) return [];
  out.add(`${situs}/id/`);
  out.add(`${situs}/en/`);
  if (baru.length) {
    out.add(`${situs}/id/kode-redeem/`);
    out.add(`${situs}/en/codes/`);
  }
  if (baruRoblox.length || bulkRoblox.length) {
    out.add(`${situs}/id/roblox/`);
    out.add(`${situs}/en/roblox/`);
    out.add(`${situs}/id/roblox/codes-this-week/`);
    out.add(`${situs}/en/roblox/codes-this-week/`);
  }
  return [...out];
}

export const MAKS_SIDIK = 600; // lebih dari ini berarti cara hitungnya yang berubah, bukan isinya
/**
 * URL yang isinya berubah di antara dua /sidik.json (site/src/lib/sitemap.mjs): catatan, halaman Update & Panduan,
 * dan kode resmi yang dimasukkan dari Discord atau deskripsi game. Halaman baru ikut; halaman yang hilang tidak.
 * Tanpa pembanding (deploy pertama, atau yang tayang tak terbaca): yang isinya berubah hari ini saja.
 * @returns {{urls:string[], alasan:string|null}}  alasan = kenapa tak ada yang dikirim
 */
export function urlSidik(lama, baru, { hariIni = new Date().toISOString().slice(0, 10), situs = SITUS } = {}) {
  if (!baru?.halaman) return { urls: [], alasan: "sidik hasil build tak terbaca" };
  const banding = lama?.halaman && lama.v === baru.v ? lama.halaman : null;
  const beda = Object.entries(baru.halaman).filter(([id, [, sidik, lastmod]]) => (banding ? banding[id]?.[1] !== sidik : lastmod === hariIni));
  const urls = beda.flatMap(([id, [en]]) => [`${situs}${id}`, `${situs}${en}`]);
  if (urls.length > MAKS_SIDIK) return { urls: [], alasan: `${urls.length} URL berubah sekaligus, batasnya ${MAKS_SIDIK}` };
  return { urls, alasan: urls.length ? null : "tak ada catatan atau kode resmi yang berubah" };
}

/** Semua <loc> dari sitemap.xml. */
export const urlSitemap = (xml) => [...String(xml).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());

/** Apakah XML ini indeks sitemap (<sitemapindex>) — <loc>-nya sitemap anak, bukan halaman. */
export const adalahIndeksSitemap = (xml) => /<sitemapindex[\s>]/.test(String(xml));

/** Semua URL halaman dari sitemap; indeks sitemap diikuti ke anak-anaknya.
 *  `ambil(url)` → teks XML (disuntikkan supaya bisa diuji tanpa jaringan). */
export async function urlSitemapSemua(akar, ambil) {
  const xml = await ambil(akar);
  if (!adalahIndeksSitemap(xml)) return urlSitemap(xml);
  const out = [];
  for (const anak of urlSitemap(xml)) out.push(...urlSitemap(await ambil(anak)));
  return out;
}

/** Badan kiriman IndexNow; hanya URL milik situs ini (selain itu ditolak 422). */
export function badan(urls, situs = SITUS) {
  const host = new URL(situs).host;
  const urlList = [...new Set(urls)].filter((u) => {
    try {
      return new URL(u).host === host;
    } catch {
      return false;
    }
  });
  return { host, key: KUNCI, keyLocation: `${situs}/${KUNCI}.txt`, urlList };
}

/**
 * Kirim (dipecah per MAKS_URL). Mengembalikan status HTTP tiap kiriman.
 * 200/202 = diterima; 400/403/422 = salah kiriman/kunci; 429 = terlalu sering.
 */
export async function kirim(urls, { fetchFn = fetch, situs = SITUS } = {}) {
  const hasil = [];
  for (let i = 0; i < urls.length; i += MAKS_URL) {
    const b = badan(urls.slice(i, i + MAKS_URL), situs);
    if (!b.urlList.length) continue;
    const r = await fetchFn(ENDPOINT, { method: "POST", headers: { "content-type": "application/json; charset=utf-8" }, body: JSON.stringify(b) });
    hasil.push({ status: r.status, jumlah: b.urlList.length });
  }
  return hasil;
}
