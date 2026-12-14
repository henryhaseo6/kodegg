import { test } from "node:test";
import assert from "node:assert/strict";
import { urlBerubah, urlSitemap, urlSitemapSemua, adalahIndeksSitemap, badan, kirim, KUNCI, MAKS_URL } from "../src/indexnow.mjs";

const S = "https://kodegg.com";

test("kode baru → halaman game ID+EN dan halaman daftarnya", () => {
  const u = urlBerubah({
    baru: [{ game: "wos" }, { game: "wos" }],
    baruRoblox: [{ game: "bloxfruits" }],
    slugMobile: { wos: "whiteout-survival" },
    slugRoblox: { bloxfruits: "blox-fruits" },
  });
  for (const x of [
    `${S}/id/game/whiteout-survival/`, `${S}/en/game/whiteout-survival/`,
    `${S}/id/roblox/blox-fruits/`, `${S}/en/roblox/blox-fruits/`,
    `${S}/id/`, `${S}/en/`, `${S}/id/kode-redeem/`, `${S}/en/codes/`, `${S}/id/roblox/`, `${S}/en/roblox/`,
  ]) assert.ok(u.includes(x), x);
  assert.equal(new Set(u).size, u.length); // tanpa duplikat
});

test("tanpa kode baru / game tak dikenal → tak ada yang dikirim", () => {
  assert.deepEqual(urlBerubah({}), []);
  assert.deepEqual(urlBerubah({ baru: [{ game: "ngarang" }], slugMobile: {} }), []);
});

test("game Roblox baru (bulk) ikut dikabari", () => {
  const u = urlBerubah({ bulkRoblox: [{ game: "evomon", count: 30 }], slugRoblox: { evomon: "evomon" } });
  assert.ok(u.includes(`${S}/id/roblox/evomon/`) && u.includes(`${S}/en/roblox/codes-this-week/`));
});

test("sitemap & badan kiriman: hanya URL situs ini, kunci + lokasi kunci", () => {
  const xml = `<urlset><url><loc>${S}/id/</loc></url><url><loc> ${S}/en/ </loc></url></urlset>`;
  assert.deepEqual(urlSitemap(xml), [`${S}/id/`, `${S}/en/`]);
  const b = badan([`${S}/id/`, "https://lain.example/x", `${S}/id/`, "bukan url"]);
  assert.deepEqual(b, { host: "kodegg.com", key: KUNCI, keyLocation: `${S}/${KUNCI}.txt`, urlList: [`${S}/id/`] });
});

test("kiriman dipecah per 10.000 URL", async () => {
  const urls = Array.from({ length: MAKS_URL + 5 }, (_, i) => `${S}/id/x${i}/`);
  const panggil = [];
  const hasil = await kirim(urls, { fetchFn: async (u, o) => (panggil.push(JSON.parse(o.body).urlList.length), { status: 202 }) });
  assert.deepEqual(panggil, [MAKS_URL, 5]);
  assert.deepEqual(hasil.map((h) => h.status), [202, 202]);
});

test("urlSitemapSemua: indeks sitemap diikuti ke anak-anaknya, sitemap biasa dibaca langsung", async () => {
  const indeks = `<?xml version="1.0"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><sitemap><loc>https://kodegg.com/sitemap-a.xml</loc></sitemap><sitemap><loc>https://kodegg.com/sitemap-b.xml</loc></sitemap></sitemapindex>`;
  const a = `<urlset><url><loc>https://kodegg.com/id/</loc></url><url><loc>https://kodegg.com/en/</loc></url></urlset>`;
  const b = `<urlset><url><loc>https://kodegg.com/en/roblox/x/</loc></url></urlset>`;
  const peta = { "https://kodegg.com/sitemap.xml": indeks, "https://kodegg.com/sitemap-a.xml": a, "https://kodegg.com/sitemap-b.xml": b };
  const diambil = [];
  const ambil = async (u) => (diambil.push(u), peta[u]);
  assert.equal(adalahIndeksSitemap(indeks), true);
  assert.equal(adalahIndeksSitemap(a), false);
  assert.deepEqual(await urlSitemapSemua("https://kodegg.com/sitemap.xml", ambil), [
    "https://kodegg.com/id/",
    "https://kodegg.com/en/",
    "https://kodegg.com/en/roblox/x/",
  ]);
  assert.equal(diambil.length, 3);
  assert.deepEqual(await urlSitemapSemua("https://kodegg.com/sitemap-a.xml", ambil), ["https://kodegg.com/id/", "https://kodegg.com/en/"]);
});
