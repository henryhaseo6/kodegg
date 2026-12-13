import { test } from "node:test";
import assert from "node:assert/strict";
import { urlBerubah, urlSitemap, badan, kirim, KUNCI, MAKS_URL } from "../src/indexnow.mjs";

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
