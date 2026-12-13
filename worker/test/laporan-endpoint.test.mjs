// Simulasi ujung-ke-ujung functions/api/laporan.js: D1 (node:sqlite), aset indeks
// Cari Cepat, dan cache tepi Cloudflare (caches.default) ditiru di Node.
import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { onRequestGet, onRequestPost } from "../../functions/api/laporan.js";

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
  "/cari-kode.json": { k: [["GS73XANLRT", 0, 1], ["Farm!", 1, 1]] },
};
const env = () => ({ DB: d1(), ASSETS: { fetch: async (u) => new Response(JSON.stringify(ASET[new URL(u).pathname])) } });
const O = "https://kodegg.com";
const DEV = (n) => `0b2c3d4e-aaaa-4bbb-8ccc-${String(n).padStart(12, "0")}`;
const RB = "roblox/blox-fruits";
const post = (e, body, { tipe = "application/json", asal = O, ip = "1.2.3.4" } = {}) =>
  onRequestPost({
    env: e,
    request: new Request(`${O}/api/laporan`, { method: "POST", headers: { "content-type": tipe, origin: asal, "cf-connecting-ip": ip }, body: JSON.stringify(body) }),
  });
const get = async (e, g) => {
  const r = await onRequestGet({ env: e, request: new Request(`${O}/api/laporan?g=${encodeURIComponent(g)}`) });
  return { status: r.status, body: await r.json() };
};

test("tanpa binding DB → 503 (bagian lapor tetap tersembunyi di situs)", async () => {
  assert.equal((await get({}, RB)).status, 503);
});

test("kode baru tampil setelah 3 perangkat dari 2 jaringan; cache dibuang tiap laporan", async () => {
  toko.clear();
  const e = env();
  assert.deepEqual((await get(e, RB)).body, { ok: true, kode: [] }); // kini ter-cache
  assert.equal((await post(e, { g: RB, c: "TAX REFUND", v: 1, d: DEV(1) }, { ip: "1.1.1.1" })).status, 200);
  assert.equal((await post(e, { g: RB, c: " TAX  REFUND ", v: 1, d: DEV(2) }, { ip: "1.1.1.1" })).status, 200); // spasi dirapikan
  assert.deepEqual((await get(e, RB)).body.kode, []); // baru 2 perangkat, 1 jaringan
  assert.equal((await post(e, { g: RB, c: "TAX REFUND", v: 1, d: DEV(3) }, { ip: "2.2.2.2" })).status, 200);
  const k = (await get(e, RB)).body.kode;
  assert.equal(k.length, 1);
  assert.deepEqual({ c: k[0].c, berhasil: k[0].berhasil, gagal: k[0].gagal }, { c: "TAX REFUND", berhasil: 3, gagal: 0 });
  assert.equal(JSON.stringify(k).includes("1.1.1.1"), false); // IP tak pernah keluar
});

test("ditolak: sudah aktif (mobile tak peka huruf), tautan, judol, game tak dikenal, lintas situs", async () => {
  toko.clear();
  const e = env();
  const st = async (body, opsi) => (await post(e, body, opsi)).status;
  assert.equal(await st({ g: "game/genshin-impact", c: "gs73xanlrt", v: 1, d: DEV(1) }), 409);
  assert.equal(await st({ g: RB, c: "Farm!", v: 1, d: DEV(1) }), 409);
  assert.equal(await st({ g: RB, c: "bit.ly/abc", v: 1, d: DEV(1) }), 400);
  assert.equal(await st({ g: RB, c: "situsku.xyz", v: 1, d: DEV(1) }), 400);
  assert.equal(await st({ g: RB, c: "<img src=x>", v: 1, d: DEV(1) }), 400);
  assert.equal(await st({ g: RB, c: "SLOT88", v: 1, d: DEV(1) }), 422);
  assert.equal(await st({ g: "roblox/ngarang", c: "KODEBARU", v: 1, d: DEV(1) }), 404);
  assert.equal(await st({ g: RB, c: "KODEBARU", v: 1, d: DEV(1) }, { asal: "https://jahat.example" }), 403);
  assert.equal(await st({ g: RB, c: "KODEBARU", v: 1, d: DEV(1) }, { tipe: "text/plain" }), 415);
  assert.equal(await st({ g: RB, c: "KODEBARU", v: 1, d: "bukan-uuid" }), 400);
});
