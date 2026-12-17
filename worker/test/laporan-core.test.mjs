// "Lapor kode baru" (src/laporan-core.mjs) di atas node:sqlite yang meniru D1.
import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { pastikanSkema, lapor, daftarKomunitas, gameSah, sahKodeLapor, kodeTerlarang, BATAS_PER_JAM, JENDELA_MS } from "../src/laporan-core.mjs";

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
const DEV = (n) => `0000000${n}-aaaa-4bbb-8ccc-${String(n).padStart(12, "0")}`;
const NOW = Date.parse("2026-12-13T16:00:00Z");
const G = "roblox/blox-fruits";
const baru = async () => { const db = d1(); await pastikanSkema(db); return db; };

// Contoh diambil dari kode ASLI di worker/data (aktif + arsip, Des 2026).
test("format mobile: huruf/angka/_!- 4–30 karakter", () => {
  for (const c of ["GS73XANLRT", "E7WC_STANDTOLAST", "HelloDecember", "nAuTeydtEu8J"]) assert.ok(sahKodeLapor(c, "game/x"), c);
  for (const c of ["bit.ly/x", "ada spasi", "abc", "a".repeat(31), "patch1.0"]) assert.ok(!sahKodeLapor(c, "game/x"), c);
});

test("format Roblox: menerima spasi, titik, 2–60 karakter dari kode asli", () => {
  const asli = ["SUB2GAMERROBOT_EXP1", "TAX REFUND", "!code CHRISTMAS2026", "patch1.0", "UPDATE 2.3", "kevin jr.", "2.5M VISITS", "HI", "xp", "St.Patricks", "UPDATE.DAY", "YETANOTHERFIXSHUTDOWNOPTIMIZATIONS", "fe5a9e17-4c3f-4e3d-b86f-a63f224b1965", "TrollgeTungTungEyelessBaldiBacteriaPacmanDefect"];
  for (const c of asli) assert.ok(sahKodeLapor(c, "roblox/x"), c);
  for (const c of ["bit.ly/abc", "situsku.com", "promo.xyz", "x", "a".repeat(61), " lead", "dua  spasi", "https://a"]) assert.ok(!sahKodeLapor(c, "roblox/x"), c);
});

test("kata terlarang: judol & kasar ditolak, kode asli mirip tetap lolos", async () => {
  for (const c of ["SLOTGACOR88", "slot88", "JuDoL", "judionline", "MAXWIN777", "xAnjingx", "togel4d"]) assert.ok(kodeTerlarang(c), c);
  for (const c of ["FREESLOT", "moreslots2", "TRADE8SLOTS", "JUDICATOR", "a scattered code", "CRUSADERSHIT100MVISITS", "FreeSlot20kLikes", "STARRAILGIFT"]) assert.ok(!kodeTerlarang(c), c);
  const db = await baru();
  assert.equal((await lapor(db, { g: G, c: "MAXWIN777", v: 1, dev: DEV(1), ip: "a" }, { now: NOW })).status, 422);
});

test("spasi dirapikan; kode mobile beda huruf besar-kecil dianggap sudah aktif", async () => {
  const db = await baru();
  assert.equal((await lapor(db, { g: G, c: "  TAX   REFUND ", v: 1, dev: DEV(1), ip: "a" }, { now: NOW })).status, 200);
  const aktif = new Set(["game/genshin-impact|GS73XANLRT", `${G}|Farm`]);
  assert.equal((await lapor(db, { g: "game/genshin-impact", c: "gs73xanlrt", v: 1, dev: DEV(1), ip: "a" }, { aktif, now: NOW })).status, 409);
  // Roblox peka huruf: "farm" ≠ "Farm"
  assert.equal((await lapor(db, { g: G, c: "farm", v: 1, dev: DEV(1), ip: "a" }, { aktif, now: NOW })).status, 200);
});

test("tampil hanya setelah ≥3 perangkat dari ≥2 jaringan", async () => {
  const db = await baru();
  await lapor(db, { g: G, c: "NEWCODE1", v: 1, dev: DEV(1), ip: "a" }, { now: NOW });
  await lapor(db, { g: G, c: "NEWCODE1", v: 1, dev: DEV(2), ip: "a" }, { now: NOW });
  assert.deepEqual(await daftarKomunitas(db, G, { now: NOW }), []); // baru 2 perangkat
  await lapor(db, { g: G, c: "NEWCODE1", v: 1, dev: DEV(3), ip: "a" }, { now: NOW });
  assert.deepEqual(await daftarKomunitas(db, G, { now: NOW }), []); // 3 perangkat tapi 1 jaringan
  await lapor(db, { g: G, c: "NEWCODE1", v: 1, dev: DEV(4), ip: "b" }, { now: NOW });
  const d = await daftarKomunitas(db, G, { now: NOW });
  assert.equal(d.length, 1);
  assert.deepEqual({ c: d[0].c, berhasil: d[0].berhasil, gagal: d[0].gagal }, { c: "NEWCODE1", berhasil: 4, gagal: 0 });
});

test("hilang bila yang bilang gagal dominan; hilang bila sudah jadi kode aktif", async () => {
  const db = await baru();
  for (const [n, ip] of [[1, "a"], [2, "b"], [3, "c"]]) await lapor(db, { g: G, c: "KODEX", v: 1, dev: DEV(n), ip }, { now: NOW });
  assert.equal((await daftarKomunitas(db, G, { now: NOW })).length, 1);
  for (const [n, ip] of [[4, "d"], [5, "e"], [6, "f"]]) await lapor(db, { g: G, c: "KODEX", v: -1, dev: DEV(n), ip }, { now: NOW });
  assert.equal((await daftarKomunitas(db, G, { now: NOW })).length, 0); // 3 gagal ≥ 3 berhasil
  const db2 = await baru();
  for (const [n, ip] of [[1, "a"], [2, "b"], [3, "c"]]) await lapor(db2, { g: G, c: "RESMI", v: 1, dev: DEV(n), ip }, { now: NOW });
  assert.equal((await daftarKomunitas(db2, G, { aktif: new Set([`${G}|RESMI`]), now: NOW })).length, 0);
});

test("kode yang sudah aktif → 409; game tak dikenal → 404", async () => {
  const db = await baru();
  const aktif = new Set([`${G}|ADA1`]);
  const game = gameSah({ g: [{ s: "roblox/blox-fruits/" }] });
  assert.equal((await lapor(db, { g: G, c: "ADA1", v: 1, dev: DEV(1), ip: "a" }, { aktif, game, now: NOW })).status, 409);
  assert.equal((await lapor(db, { g: "roblox/ngarang", c: "BARU1", v: 1, dev: DEV(1), ip: "a" }, { aktif, game, now: NOW })).status, 404);
  assert.equal((await lapor(db, { g: G, c: "BARU1", v: 1, dev: DEV(1), ip: "a" }, { aktif, game, now: NOW })).status, 200);
});

test("batas laporan per jam per IP-hash", async () => {
  const db = await baru();
  for (let i = 0; i < BATAS_PER_JAM; i++) assert.equal((await lapor(db, { g: G, c: `KODE${i}X`, v: 1, dev: DEV(1), ip: "spam" }, { now: NOW })).status, 200);
  assert.equal((await lapor(db, { g: G, c: "LAGIX", v: 1, dev: DEV(1), ip: "spam" }, { now: NOW })).status, 429);
});

test("laporan lama (>14 hari) tak dihitung", async () => {
  const db = await baru();
  for (const [n, ip] of [[1, "a"], [2, "b"], [3, "c"]]) await lapor(db, { g: G, c: "BASI1", v: 1, dev: DEV(n), ip }, { now: NOW - JENDELA_MS - 1000 });
  assert.deepEqual(await daftarKomunitas(db, G, { now: NOW }), []);
});
