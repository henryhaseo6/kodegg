// /sitemap-<jenis>.xml — sitemap anak per jenis halaman (lihat JENIS di
// lib/sitemap.mjs): halaman, game, roblox-en, roblox-id, genre.
import { JENIS, isiSitemap, sitemapAnak } from "../lib/sitemap.mjs";

export function getStaticPaths() {
  return JENIS.map((j) => ({ params: { jenis: j.key }, props: { j } }));
}

export async function GET({ props }) {
  return new Response(sitemapAnak(props.j, await isiSitemap()), {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
