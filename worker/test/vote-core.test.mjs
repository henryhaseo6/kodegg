// Logika "Kode ini jalan?" (src/vote-core.mjs) di atas SQLite bawaan Node,
// dibungkus agar meniru API D1 (prepare().bind().run/all/first).
import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { pastikanSkema, hitung, simpan, kodeAktif, labelSuara, sahGame, sahKode, sahDev, BATAS_PER_JAM, JENDELA_MS } from "../src/vote-core.mjs";

function d1() {
  const db = new DatabaseSync(":memory:");
  return {
    prepare(sql) {
      let args = [];
      const st = () => db.prepare(sql);
      const api = {
        bind: (...a) => ((args = a), api),
        run: async () => st().run(...args),
        all: async () => ({ results: st().all(...args) }),
        first: async () => st().get(...args) ?? null,
      };
      return api;
    },
  };
}

const DEV = (n) => `0000000${n}-aaaa-4bbb-8ccc-${String(n).padStart(12, "0")}`;
const NOW = Date.parse("2026-12-13T15:00:00Z");

test("validasi input", () => {
  assert.ok(sahGame("game/genshin-impact") && sahGame("roblox/blox-fruits"));
  assert.ok(!sahGame("../etc") && !sahGame("game/Genshin") && !sahGame("x/y"));
  assert.ok(sahKode("5YearSL2!") && sahKode("OUR8TH_EPIC"));
  assert.ok(!sahKode("ada spasi") && !sahKode("x") && !sahKode("<script>".repeat(6)));
  assert.ok(sahDev(DEV(1)) && !sahDev("bukan-uuid"));
});

test("kodeAktif dari indeks Cari Cepat: hanya kode aktif, path tanpa garis miring", () => {
  const s = kodeAktif({ g: [{ s: "game/genshin-impact/" }, { s: "roblox/blox-fruits/" }] }, { k: [["GSX", 0, 1], ["MATI", 0, 0], ["Farm!", 1, 1]] });
  assert.deepEqual([...s].sort(), ["game/genshin-impact|GSX", "roblox/blox-fruits|Farm!"]);
});

test("simpan & hitung: satu suara per perangkat, bisa diubah & dicabut", async () => {
  const db = d1();
  await pastikanSkema(db);
  const g = "game/genshin-impact";
  await simpan(db, { g, c: "GSX", v: 1, dev: DEV(1), ip: "a" }, { now: NOW });
  await simpan(db, { g, c: "GSX", v: 1, dev: DEV(2), ip: "b" }, { now: NOW });
  await simpan(db, { g, c: "GSX", v: -1, dev: DEV(3), ip: "c" }, { now: NOW });
  await simpan(db, { g, c: "GSX", v: 1, dev: DEV(1), ip: "a" }, { now: NOW }); // ulang → tetap 1 suara
  assert.deepEqual(await hitung(db, g, NOW), { GSX: [2, 1] });
  await simpan(db, { g, c: "GSX", v: -1, dev: DEV(1), ip: "a" }, { now: NOW }); // ganti pikiran
  assert.deepEqual(await hitung(db, g, NOW), { GSX: [1, 2] });
  await simpan(db, { g, c: "GSX", v: 0, dev: DEV(3), ip: "c" }, { now: NOW }); // cabut
  assert.deepEqual(await hitung(db, g, NOW), { GSX: [1, 1] });
});

test("hanya kode aktif yang boleh dinilai; input aneh ditolak", async () => {
  const db = d1();
  await pastikanSkema(db);
  const aktif = new Set(["game/genshin-impact|GSX"]);
  assert.equal((await simpan(db, { g: "game/genshin-impact", c: "PALSU", v: 1, dev: DEV(1), ip: "a" }, { aktif, now: NOW })).status, 404);
  assert.equal((await simpan(db, { g: "game/genshin-impact", c: "GSX", v: 5, dev: DEV(1), ip: "a" }, { aktif, now: NOW })).status, 400);
  assert.equal((await simpan(db, { g: "game/genshin-impact", c: "GSX", v: 1, dev: DEV(1), ip: "a" }, { aktif, now: NOW })).status, 200);
});

test("batas per jam per IP-hash", async () => {
  const db = d1();
  await pastikanSkema(db);
  for (let i = 0; i < BATAS_PER_JAM; i++) {
    const r = await simpan(db, { g: "roblox/blox-fruits", c: `KODE${i}`, v: 1, dev: DEV(1), ip: "spam" }, { now: NOW });
    assert.equal(r.status, 200);
  }
  assert.equal((await simpan(db, { g: "roblox/blox-fruits", c: "LAGI", v: 1, dev: DEV(1), ip: "spam" }, { now: NOW })).status, 429);
  // IP lain tetap bisa; IP yang sama boleh lagi sejam kemudian
  assert.equal((await simpan(db, { g: "roblox/blox-fruits", c: "LAGI", v: 1, dev: DEV(2), ip: "lain" }, { now: NOW })).status, 200);
  assert.equal((await simpan(db, { g: "roblox/blox-fruits", c: "LAGI2", v: 1, dev: DEV(1), ip: "spam" }, { now: NOW + 3601e3 })).status, 200);
});

test("hitungan hanya 7 hari terakhir", async () => {
  const db = d1();
  await pastikanSkema(db);
  await simpan(db, { g: "game/genshin-impact", c: "LAMA", v: 1, dev: DEV(1), ip: "a" }, { now: NOW - JENDELA_MS - 1000 });
  await simpan(db, { g: "game/genshin-impact", c: "BARU", v: 1, dev: DEV(1), ip: "a" }, { now: NOW });
  assert.deepEqual(await hitung(db, "game/genshin-impact", NOW), { BARU: [1, 0] });
});

test("label: gagal hanya bila ≥3 gagal & gagal > 2× jalan", () => {
  assert.equal(labelSuara([0, 0]), null);
  assert.equal(labelSuara([5, 1]), "jalan");
  assert.equal(labelSuara([1, 2]), "jalan"); // 2 gagal belum cukup
  assert.equal(labelSuara([1, 3]), "gagal");
  assert.equal(labelSuara([2, 4]), "jalan"); // 4 tidak > 2×2
});
