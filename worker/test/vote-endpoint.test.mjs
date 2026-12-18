// Simulasi ujung-ke-ujung functions/api/vote.js: D1 (node:sqlite), aset indeks
// Cari Cepat, dan cache tepi Cloudflare (caches.default) ditiru di Node.
import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { onRequestGet, onRequestPost } from "../../functions/api/vote.js";

function d1() {
  const db = new DatabaseSync(":memory:");
  return {
    prepare(sql) {
      let args = [];
      const api = {
        bind: (...a) => ((args = a), api),
        run: async () => db.prepare(sql).run(...args),
        all: async () => ({ results: db.prepare(sql).all(...args) }),
        first: async () => db.prepare(sql).get(...args) ?? null,
      };
      return api;
    },
  };
}
const toko = new Map();
globalThis.caches = {
  default: {
    match: async (r) => toko.get(r.url)?.clone(),
    put: async (r, res) => void toko.set(r.url, res),
    delete: async (r) => toko.delete(r.url),
  },
};
const ASET = {
  "/cari-game.json": { g: [{ s: "game/genshin-impact/" }, { s: "roblox/blox-fruits/" }] },
  "/cari-kode.json": { k: [["GSX", 0, 1], ["Farm!", 1, 1], ["MATI", 0, 0]] },
};
const env = () => ({ DB: d1(), ASSETS: { fetch: async (u) => new Response(JSON.stringify(ASET[new URL(u).pathname])) } });
const O = "https://kodegg.com";
const DEV = "0b2c3d4e-aaaa-4bbb-8ccc-0123456789ab";
const post = (e, body, { tipe = "application/json", asal = O, ip = "1.2.3.4" } = {}) =>
  onRequestPost({
    env: e,
    request: new Request(`${O}/api/vote`, { method: "POST", headers: { "content-type": tipe, origin: asal, "cf-connecting-ip": ip }, body: JSON.stringify(body) }),
  });
const get = async (e, g) => {
  const r = await onRequestGet({ env: e, request: new Request(`${O}/api/vote?g=${encodeURIComponent(g)}`) });
  return { status: r.status, body: await r.json() };
};

test("tanpa binding DB → 503 (tombol tetap tersembunyi di situs)", async () => {
  assert.equal((await get({}, "game/genshin-impact")).status, 503);
});

test("suara masuk, hitungan tampil, cache dibuang setelah suara baru", async () => {
  toko.clear();
  const e = env();
  assert.deepEqual((await get(e, "game/genshin-impact")).body, { ok: true, counts: {}, label: {}, rinci: {} }); // kini ter-cache
  assert.equal((await post(e, { g: "game/genshin-impact", c: "GSX", v: 1, d: DEV })).status, 200);
  assert.deepEqual((await get(e, "game/genshin-impact")).body.counts, { GSX: [1, 0] }); // bukan angka cache lama
  assert.equal((await get(e, "game/genshin-impact")).body.label.GSX.s, "jalan"); // label ikut terkirim
  assert.equal((await post(e, { g: "roblox/blox-fruits", c: "Farm!", v: -1, d: DEV })).status, 200);
  assert.deepEqual((await get(e, "roblox/blox-fruits")).body.counts, { "Farm!": [0, 1] });
});

test("ditolak: situs lain, bukan JSON, kode tak aktif/palsu, game tak sah", async () => {
  toko.clear();
  const e = env();
  assert.equal((await post(e, { g: "game/genshin-impact", c: "GSX", v: 1, d: DEV }, { asal: "https://jahat.example" })).status, 403);
  assert.equal((await post(e, { g: "game/genshin-impact", c: "GSX", v: 1, d: DEV }, { tipe: "text/plain" })).status, 415);
  assert.equal((await post(e, { g: "game/genshin-impact", c: "MATI", v: 1, d: DEV })).status, 404);
  assert.equal((await post(e, { g: "game/genshin-impact", c: "NGARANG", v: 1, d: DEV })).status, 404);
  assert.equal((await post(e, { g: "../etc", c: "GSX", v: 1, d: DEV })).status, 400);
  assert.equal((await get(e, "game/../x")).status, 400);
  assert.deepEqual((await get(e, "game/genshin-impact")).body.counts, {});
});

test("GET ?gagal=1: kode ber-✕ massal di seluruh situs, hanya yang lolos ambang perangkat & jaringan", async () => {
  toko.clear();
  const e = env();
  await onRequestGet({ request: new Request(`${O}/api/vote?g=game/genshin-impact`), env: e }); // buat tabel
  const isi = async (g, c, n, jaringan, v = -1, awal = 0) => {
    for (let i = 0; i < n; i++) await e.DB.prepare("INSERT INTO vote (g, c, dev, ip, v, at) VALUES (?, ?, ?, ?, ?, ?)").bind(g, c, `d${awal + i}-${c}`, `ip${i % jaringan}`, v, Date.now() - 3600e3).run();
  };
  await isi("roblox/blox-fruits", "Mati!", 12, 11);
  await isi("roblox/blox-fruits", "Mati!", 3, 3, 1, 100);
  await isi("game/genshin-impact", "SATUWIFI", 30, 2);
  await isi("game/genshin-impact", "SEDIKIT", 5, 5);
  const r = await (await onRequestGet({ request: new Request(`${O}/api/vote?gagal=1`), env: e })).json();
  assert.deepEqual(r, { ok: true, gagal: [["roblox/blox-fruits", "Mati!", 12, 11, 3]] });
});
