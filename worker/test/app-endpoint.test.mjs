// Simulasi functions/api/app.js dengan D1 tiruan (node:sqlite).
import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { onRequestPost } from "../../functions/api/app.js";
import { rekap } from "../src/app-hitung-core.mjs";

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
const O = "https://kodegg.com";
const post = (env, body, { tipe = "application/json", asal = O } = {}) =>
  onRequestPost({ env, request: new Request(`${O}/api/app`, { method: "POST", headers: { "content-type": tipe, origin: asal }, body: JSON.stringify(body) }) });

test("tanpa binding DB → 503", async () => {
  assert.equal((await post({}, { j: ["sesi"] })).status, 503);
});

test("mencatat sesi/pengguna/pasang; menolak jenis asing, situs lain, bukan JSON", async () => {
  const env = { DB: d1() };
  assert.equal((await post(env, { j: ["sesi", "pengguna"] })).status, 200);
  assert.equal((await post(env, { j: ["sesi"] })).status, 200);
  assert.equal((await post(env, { j: ["pasang"] })).status, 200);
  assert.equal((await post(env, { j: ["admin"] })).status, 400);
  assert.equal((await post(env, { j: ["sesi"] }, { asal: "https://jahat.example" })).status, 403);
  assert.equal((await post(env, { j: ["sesi"] }, { tipe: "text/plain" })).status, 415);
  const [r] = await rekap(env.DB, 1);
  assert.deepEqual({ sesi: r.sesi, pengguna: r.pengguna, pasang: r.pasang }, { sesi: 2, pengguna: 1, pasang: 1 });
});
