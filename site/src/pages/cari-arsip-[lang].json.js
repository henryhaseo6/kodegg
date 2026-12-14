// /cari-arsip-<lang>.json — arsip kode untuk halaman Kode Redeem (lib/codes.mjs
// dataArsip). Dimuat RedeemPage saat bagian arsip mendekati layar atau saat
// pengunjung mencari, supaya HTML halaman tetap jauh di bawah 1 MB.
// Awalan "cari-" sengaja: service worker (public/sw.js) tidak menyimpannya, dan
// URL-nya diberi ?v=<versi build> seperti indeks Cari Cepat.
import { LANGS } from "../lib/i18n.mjs";
import { dataArsip } from "../lib/codes.mjs";

export function getStaticPaths() {
  return LANGS.map((lang) => ({ params: { lang } }));
}

export async function GET({ params }) {
  return new Response(JSON.stringify(await dataArsip(params.lang)), {
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}
