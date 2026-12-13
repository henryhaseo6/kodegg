// Penghitung pemakaian aplikasi (src/app-hitung-core.mjs) di atas node:sqlite yang meniru D1.
import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { pastikanSkema, catat, rekap, sahJenis, hariWIB } from "../src/app-hitung-core.mjs";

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

test("tanggal mengikuti WIB (UTC+7)", () => {
  assert.equal(hariWIB(Date.parse("2026-12-13T16:59:00Z")), "2026-12-13");
  assert.equal(hariWIB(Date.parse("2026-12-13T17:00:00Z")), "2026-12-14"); // 00.00 WIB
});

test("hanya jenis yang dikenal, tanpa duplikat", () => {
  assert.deepEqual(sahJenis(["sesi", "pengguna", "sesi"]), ["sesi", "pengguna"]);
  assert.equal(sahJenis(["sesi", "hack"]), null);
  assert.equal(sahJenis([]), null);
  assert.equal(sahJenis("sesi"), null);
  assert.equal(sahJenis(["sesi", "sesi", "sesi", "sesi"]), null);
});

test("hitungan harian per jenis", async () => {
  const db = d1();
  await pastikanSkema(db);
  const H1 = Date.parse("2026-12-13T05:00:00Z"), H2 = Date.parse("2026-12-14T05:00:00Z");
  await catat(db, ["sesi", "pengguna"], H1);
  await catat(db, ["sesi"], H1);
  await catat(db, ["pasang"], H1);
  await catat(db, ["sesi", "pengguna"], H2);
  assert.deepEqual(await rekap(db, 30, H2), [
    { hari: "2026-12-14", sesi: 1, pengguna: 1, pasang: 0 },
    { hari: "2026-12-13", sesi: 2, pengguna: 1, pasang: 1 },
  ]);
});
