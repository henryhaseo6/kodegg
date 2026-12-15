// Tes indeks slug Roblox Den (fetchRobloxDenIndex). Sejak ±28 Nov 2026
// sitemap.xml mereka berupa <sitemapindex>; slug game ada di anak
// sitemap-game-codes-N.xml. Pembaca lama tak mengenalinya dan diam-diam jatuh
// ke halaman daftar (±360 slug) — scout Den buta selama 2 pekan.

import { test } from "node:test";
import assert from "node:assert/strict";

import { fetchRobloxDenIndex, anakSitemapDen, isiPetaDen } from "../src/sources/robloxden.mjs";

const INDEKS = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
<sitemap><loc>https://robloxden.com/sitemap-pages-1.xml</loc><lastmod>2026-12-12T10:25:41.837Z</lastmod></sitemap>
<sitemap><loc>https://robloxden.com/sitemap-game-codes-1.xml</loc><lastmod>2026-12-15T06:42:18.208Z</lastmod></sitemap>
<sitemap><loc>https://robloxden.com/sitemap-game-codes-2.xml</loc></sitemap>
<sitemap><loc>https://robloxden.com/sitemap-game-codes-lists-1.xml</loc><lastmod>2026-10-20T03:09:05.299Z</lastmod></sitemap>
<sitemap><loc>https://robloxden.com/sitemap-articles-1.xml</loc></sitemap>
<sitemap><loc>https://evil.example/sitemap-game-codes-9.xml</loc></sitemap>
</sitemapindex>`;

const ANAK1 = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
<url><loc>https://robloxden.com/game-codes/blox-fruits</loc><lastmod>2026-12-10T02:50:20.034Z</lastmod></url>
<url><loc>https://robloxden.com/game-codes/sky-fighters</loc><lastmod>2026-11-20T07:16:37.682Z</lastmod></url>
</urlset>`;

const ANAK2 = `<urlset>
<url><loc>https://robloxden.com/game-codes/blox-fruits</loc><lastmod>2026-12-14T00:00:00.000Z</lastmod></url>
<url><loc>https://robloxden.com/game-codes/tanpa-lastmod</loc></url>
</urlset>`;

const LAMA = `<urlset>
<url><loc>https://robloxden.com/game-codes/rivals</loc><lastmod>2026-11-01T00:00:00.000Z</lastmod></url>
<url><loc>https://robloxden.com/articles/bukan-game</loc><lastmod>2026-11-01T00:00:00.000Z</lastmod></url>
</urlset>`;

function stub(halaman) {
  const diminta = [];
  const fn = async (url) => {
    const s = String(url);
    diminta.push(s);
    if (!(s in halaman)) throw new Error(`tak terduga: ${s}`);
    const isi = halaman[s];
    if (isi === 500) return { ok: false, status: 500, text: async () => "" };
    return { ok: true, status: 200, text: async () => isi };
  };
  return { fn, diminta };
}

async function denganFetch(halaman, jalan) {
  const real = globalThis.fetch;
  const warn = console.warn;
  const peringatan = [];
  const s = stub(halaman);
  globalThis.fetch = s.fn;
  console.warn = (m) => peringatan.push(String(m));
  try {
    return await jalan(s.diminta, peringatan);
  } finally {
    globalThis.fetch = real;
    console.warn = warn;
  }
}

test("anakSitemapDen: hanya sitemap-game-codes-N di robloxden.com, bukan lists/artikel/host lain", () => {
  assert.deepEqual(anakSitemapDen(INDEKS), [
    "https://robloxden.com/sitemap-game-codes-1.xml",
    "https://robloxden.com/sitemap-game-codes-2.xml",
  ]);
  assert.deepEqual(anakSitemapDen(ANAK1), [], "urlset biasa bukan indeks");
});

test("isiPetaDen: lastmod terbaru menang; slug tanpa lastmod tetap tercatat (0); non-game diabaikan", () => {
  const peta = isiPetaDen(ANAK2, isiPetaDen(ANAK1));
  assert.equal(peta.get("blox-fruits"), Date.parse("2026-12-14T00:00:00.000Z"));
  assert.equal(peta.get("sky-fighters"), Date.parse("2026-11-20T07:16:37.682Z"));
  assert.equal(peta.get("tanpa-lastmod"), 0);
  assert.equal(isiPetaDen(LAMA).has("bukan-game"), false);
});

test("fetchRobloxDenIndex: sitemap index → slug dari semua anak game-codes, tanpa cadangan", async () => {
  await denganFetch(
    {
      "https://robloxden.com/sitemap.xml": INDEKS,
      "https://robloxden.com/sitemap-game-codes-1.xml": ANAK1,
      "https://robloxden.com/sitemap-game-codes-2.xml": ANAK2,
    },
    async (diminta, peringatan) => {
      const peta = await fetchRobloxDenIndex();
      assert.deepEqual([...peta.keys()].sort(), ["blox-fruits", "sky-fighters", "tanpa-lastmod"]);
      assert.ok(!diminta.some((u) => u.endsWith("/game-codes")), "cadangan halaman daftar tak boleh dipakai");
      assert.ok(!diminta.some((u) => u.includes("lists") || u.includes("articles") || u.includes("evil")), "anak lain tak ditarik");
      assert.deepEqual(peringatan, []);
    },
  );
});

test("fetchRobloxDenIndex: satu anak gagal → anak lain tetap terbaca, kegagalan dilaporkan", async () => {
  await denganFetch(
    {
      "https://robloxden.com/sitemap.xml": INDEKS,
      "https://robloxden.com/sitemap-game-codes-1.xml": ANAK1,
      "https://robloxden.com/sitemap-game-codes-2.xml": 500,
    },
    async (diminta, peringatan) => {
      const peta = await fetchRobloxDenIndex();
      assert.deepEqual([...peta.keys()].sort(), ["blox-fruits", "sky-fighters"]);
      assert.ok(!diminta.some((u) => u.endsWith("/game-codes")));
      assert.equal(peringatan.length, 1);
      assert.match(peringatan[0], /sitemap-game-codes-2\.xml gagal: HTTP 500/);
    },
  );
});

test("fetchRobloxDenIndex: format lama (urlset langsung) tetap jalan", async () => {
  await denganFetch({ "https://robloxden.com/sitemap.xml": LAMA }, async (diminta) => {
    const peta = await fetchRobloxDenIndex();
    assert.deepEqual([...peta.keys()], ["rivals"]);
    assert.equal(diminta.length, 1);
  });
});

test("fetchRobloxDenIndex: sitemap tak menghasilkan slug → cadangan halaman daftar + peringatan", async () => {
  await denganFetch(
    {
      "https://robloxden.com/sitemap.xml": "<sitemapindex></sitemapindex>",
      "https://robloxden.com/game-codes": '<a href="/game-codes/rivals">x</a><a href="/game-codes/dig">y</a>',
    },
    async (diminta, peringatan) => {
      const peta = await fetchRobloxDenIndex();
      assert.deepEqual([...peta.entries()].sort(), [["dig", 0], ["rivals", 0]]);
      assert.equal(peringatan.length, 1);
      assert.match(peringatan[0], /cadangan/);
    },
  );
});
