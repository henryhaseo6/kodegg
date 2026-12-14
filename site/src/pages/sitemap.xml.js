// /sitemap.xml — INDEKS sitemap (sejak Des 2026), menunjuk ke /sitemap-<jenis>.xml.
// URL ini yang terdaftar di robots.txt, Google Search Console & Bing Webmaster,
// jadi tak perlu didaftarkan ulang. Isi & alasannya: lib/sitemap.mjs.
import { isiSitemap, sitemapIndeks } from "../lib/sitemap.mjs";

export async function GET() {
  return new Response(sitemapIndeks(await isiSitemap()), {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
