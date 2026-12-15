// Catatan internal kontribusi (src/riwayat-core.mjs) + sambungannya di
// functions/api/vote.js & laporan.js. D1 ditiru dengan node:sqlite.
import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { pastikanRiwayat, catat } from "../src/riwayat-core.mjs";
import { pastikanSkema as skemaVote, simpan } from "../src/vote-core.mjs";
import { onRequestPost as postVote } from "../../functions/api/vote.js";
import { onRequestPost as postLapor } from "../../functions/api/laporan.js";

// D1 tiruan; `raw` untuk membaca isi tabel langsung di tes. Satu basis data
// bisa dibungkus beberapa kali (seperti binding D1 di isolate berbeda).
function d1(raw = new DatabaseSync(":memory:")) {
  return {
    raw,
    prepare(sql) {
      let args = [];
      const api = {
        bind: (...a) => ((args = a), api),
        run: async () => raw.prepare(sql).run(...args),
        all: async () => ({ results: raw.prepare(sql).all(...args) }),
        first: async () => raw.prepare(sql).get(...args) ?? null,
      };
      return api;
    },
  };
}
const isi = (db) => db.raw.prepare(`SELECT jenis, g, c, dev, ip, v FROM riwayat ORDER BY id`).all().map((r) => ({ ...r }));

globalThis.caches ??= { default: { match: async () => undefined, put: async () => {}, delete: async () => {} } };
const ASET = {
  "/cari-game.json": { g: [{ s: "game/genshin-impact/" }, { s: "roblox/blox-fruits/" }] },
  "/cari-kode.json": { k: [["GSX", 0, 1], ["Farm!", 1, 1]] },
};
const env = (db = d1()) => ({ DB: db, ASSETS: { fetch: async (u) => new Response(JSON.stringify(ASET[new URL(u).pathname])) } });
const O = "https://kodegg.com";
const DEV = (n) => `0b2c3d4e-aaaa-4bbb-8ccc-${String(n).padStart(12, "0")}`;
const kirim = (fn, path, e, body, ip = "1.2.3.4") =>
  fn({ env: e, request: new Request(`${O}${path}`, { method: "POST", headers: { "content-type": "application/json", origin: O, "cf-connecting-ip": ip }, body: JSON.stringify(body) }) });

test("isi awal: keadaan lama tersalin sekali saja, walau dipanggil berulang/dari isolate lain", async () => {
  const raw = new DatabaseSync(":memory:");
  const db = d1(raw);
  await skemaVote(db);
  await simpan(db, { g: "game/genshin-impact", c: "GSX", v: 1, dev: DEV(1), ip: "a" }, { now: 1000 });
  await simpan(db, { g: "roblox/blox-fruits", c: "Farm!", v: -1, dev: DEV(2), ip: "b" }, { now: 2000 });
  await pastikanRiwayat(db);
  await pastikanRiwayat(db); // memo
  await pastikanRiwayat(d1(raw)); // isolate lain, basis data sama
  assert.deepEqual(isi(db), [
    { jenis: "vote", g: "game/genshin-impact", c: "GSX", dev: DEV(1), ip: "a", v: 1 },
    { jenis: "vote", g: "roblox/blox-fruits", c: "Farm!", dev: DEV(2), ip: "b", v: -1 },
  ]);
});

test("catat menolak jenis tak dikenal", async () => {
  const db = d1();
  await pastikanRiwayat(db);
  await assert.rejects(() => catat(db, "lain", { g: "game/x", c: "A", v: 1, dev: DEV(1), ip: "a" }));
});

test("endpoint suara: setiap aksi tercatat — termasuk yang diganti & dicabut, yang di tabel suara hilang", async () => {
  const e = env();
  const g = "game/genshin-impact";
  assert.equal((await kirim(postVote, "/api/vote", e, { g, c: "GSX", v: 1, d: DEV(1) })).status, 200);
  assert.equal((await kirim(postVote, "/api/vote", e, { g, c: "GSX", v: -1, d: DEV(1) })).status, 200); // ganti pikiran
  assert.equal((await kirim(postVote, "/api/vote", e, { g, c: "GSX", v: 0, d: DEV(1) })).status, 200); // cabut
  assert.equal((await kirim(postVote, "/api/vote", e, { g, c: "NGARANG", v: 1, d: DEV(1) })).status, 404); // ditolak → tak dicatat
  assert.deepEqual(
    isi(e.DB).map((r) => [r.jenis, r.c, r.dev, r.v]),
    [["vote", "GSX", DEV(1), 1], ["vote", "GSX", DEV(1), -1], ["vote", "GSX", DEV(1), 0]],
  );
  assert.equal(e.DB.raw.prepare(`SELECT COUNT(*) n FROM vote`).get().n, 0); // keadaan terakhir: sudah dicabut
  assert.match(isi(e.DB)[0].ip, /^[0-9a-f]{32}$/); // IP hanya sidik ber-hash
});

test("endpoint suara: suara PERTAMA setelah fitur ini rilis tak tercatat dobel oleh isi awal", async () => {
  const raw = new DatabaseSync(":memory:");
  const lama = d1(raw);
  await skemaVote(lama);
  await simpan(lama, { g: "game/genshin-impact", c: "GSX", v: 1, dev: DEV(9), ip: "x" }, { now: 1000 }); // sebelum rilis
  const e = env(d1(raw)); // isolate baru setelah deploy
  assert.equal((await kirim(postVote, "/api/vote", e, { g: "game/genshin-impact", c: "GSX", v: -1, d: DEV(1) })).status, 200);
  assert.deepEqual(isi(e.DB).map((r) => [r.dev, r.v]), [[DEV(9), 1], [DEV(1), -1]]);
});

test("endpoint laporan: kode dicatat sudah dirapikan; laporan ditolak tak dicatat", async () => {
  const e = env();
  const g = "roblox/blox-fruits";
  assert.equal((await kirim(postLapor, "/api/laporan", e, { g, c: " TAX  REFUND ", v: 1, d: DEV(1) })).status, 200);
  assert.equal((await kirim(postLapor, "/api/laporan", e, { g, c: "Farm!", v: 1, d: DEV(1) })).status, 409); // sudah aktif
  assert.deepEqual(isi(e.DB).map((r) => [r.jenis, r.g, r.c, r.v]), [["lapor", g, "TAX REFUND", 1]]);
});
