// Penghitung anonim pemakaian situs (src/hitung-core.mjs + functions/api/hitung.js).
import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { saring, catat, pastikanSkema, rapikanCari, MAKS_EVENT, MAKS_KUNCI, JENIS_GAME } from "../src/hitung-core.mjs";
import { onRequestPost } from "../../functions/api/hitung.js";

function d1() {
  const raw = new DatabaseSync(":memory:");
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
const isi = (db) => db.raw.prepare(`SELECT hari, jenis, kunci, n FROM hitung ORDER BY jenis, kunci`).all().map((r) => ({ ...r }));
const NOW = Date.parse("2026-12-15T10:00:00Z"); // 17.00 WIB → hari 2026-12-15

test("rapikanCari: huruf kecil, spasi rapi, ≤40", () => {
  assert.equal(rapikanCari("  Grow   A Garden "), "grow a garden");
  assert.equal(rapikanCari("X".repeat(60)).length, 40);
});

test("saring: hanya jenis & bentuk kunci yang sah; kejadian kembar dijumlah", () => {
  const p = saring([
    ["salin", "roblox/fisch"],
    ["salin", "roblox/fisch"],
    ["salin", "semua:game/genshin-impact"],
    ["salin", "komunitas:roblox/blox-fruits"],
    ["cari-klik", "kode:roblox/blox-fruits"],
    ["cari-kosong", "  Anime  Vanguard Z "],
    ["beranda", "trend>roblox/fisch"],
    ["beranda", "hero>luar:youtube.com"],
    // tak sah → dibuang
    ["salin", "../etc/passwd"],
    ["salin", "https://jahat.example/"],
    ["beranda", "<script>"],
    ["cari-kosong", "<img src=x onerror=alert(1)>"],
    ["lain", "x"],
    ["salin"],
    "bukan-array",
  ]);
  assert.deepEqual(Object.fromEntries([...p].map(([k, n]) => [k.replace("\u0000", " | "), n])), {
    "salin | roblox/fisch": 2,
    "salin | semua:game/genshin-impact": 1,
    "salin | komunitas:roblox/blox-fruits": 1,
    "cari-klik | kode:roblox/blox-fruits": 1,
    "cari-kosong | anime vanguard z": 1,
    "beranda | trend>roblox/fisch": 1,
    "beranda | hero>luar:youtube.com": 1,
  });
  assert.equal(saring([]), null);
  assert.equal(saring("x"), null);
  assert.equal(saring(Array(MAKS_EVENT + 1).fill(["salin", "roblox/fisch"])), null);
});

test("catat: dijumlah per hari WIB; kunci baru dibatasi per jenis, kunci lama tetap bertambah", async () => {
  const db = d1();
  await pastikanSkema(db);
  assert.equal(await catat(db, saring([["salin", "roblox/fisch"], ["salin", "roblox/fisch"]]), NOW), 2);
  assert.equal(await catat(db, saring([["salin", "roblox/fisch"]]), NOW), 1);
  assert.equal(await catat(db, saring([["salin", "roblox/fisch"]]), NOW + 864e5), 1); // besok = baris baru
  assert.deepEqual(isi(db), [
    { hari: "2026-12-15", jenis: "salin", kunci: "roblox/fisch", n: 3 },
    { hari: "2026-12-16", jenis: "salin", kunci: "roblox/fisch", n: 1 },
  ]);
  // penuhi jatah kunci baru 'cari-kosong' hari ini
  const ins = db.raw.prepare(`INSERT INTO hitung (hari, jenis, kunci, n) VALUES ('2026-12-15', 'cari-kosong', ?, 1)`);
  for (let i = 0; i < MAKS_KUNCI; i++) ins.run(`isi${i}`);
  assert.equal(await catat(db, saring([["cari-kosong", "kunci baru"]]), NOW), 0); // ditolak: jatah habis
  assert.equal(await catat(db, saring([["cari-kosong", "isi7"]]), NOW), 1); // kunci lama tetap bertambah
  assert.equal(await catat(db, saring([["salin", "roblox/baru"]]), NOW), 1); // jenis lain tak terpengaruh
});

test("endpoint: tanpa DB 503; situs lain 403; bentuk salah 400; kejadian sah tercatat", async () => {
  const O = "https://kodegg.com";
  const kirim = (env, body, { asal = O, tipe = "application/json" } = {}) =>
    onRequestPost({ env, request: new Request(`${O}/api/hitung`, { method: "POST", headers: { "content-type": tipe, origin: asal }, body: JSON.stringify(body) }) });
  assert.equal((await kirim({}, { e: [["salin", "roblox/fisch"]] })).status, 503);
  const env = { DB: d1() };
  assert.equal((await kirim(env, { e: [["salin", "roblox/fisch"]] }, { asal: "https://jahat.example" })).status, 403);
  assert.equal((await kirim(env, { e: "x" })).status, 400);
  const r = await kirim(env, { e: [["salin", "roblox/fisch"], ["salin", "x"], ["beranda", "baru>game/genshin-impact"]] });
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, n: 2 });
  assert.deepEqual((await (await kirim(env, { e: [["salin", "x"]] })).json()), { ok: true, n: 0 });
  assert.deepEqual(isi(env.DB).map((x) => `${x.jenis} ${x.kunci} ${x.n}`), ["beranda baru>game/genshin-impact 1", "salin roblox/fisch 1"]);
});

const GAME = new Set(["roblox/fisch", "game/genshin-impact"]);

test("saring dengan daftar game: salin & cari-klik harus menunjuk game yang ada; teks bebas tak terpengaruh", () => {
  const p = saring(
    [
      ["salin", "roblox/fisch"],
      ["salin", "semua:roblox/fisch"],
      ["salin", "komunitas:game/genshin-impact"],
      ["cari-klik", "kode:roblox/fisch"],
      ["salin", "roblox/karangan-bot-123"], // bentuknya sah, gamenya tak ada
      ["cari-klik", "roblox/karangan-bot-456"],
      ["cari-kosong", "game yang belum ada"],
      ["beranda", "trend>roblox/apa-saja"], // tujuan beranda tak divalidasi (tetap berjatah)
    ],
    { gameSah: GAME },
  );
  assert.deepEqual([...p.keys()].map((k) => k.replace("\u0000", " ")), [
    "salin roblox/fisch",
    "salin semua:roblox/fisch",
    "salin komunitas:game/genshin-impact",
    "cari-klik kode:roblox/fisch",
    "cari-kosong game yang belum ada",
    "beranda trend>roblox/apa-saja",
  ]);
});

test("catat tanpaBatas: jenis berdaftar-game tak kena jatah kunci; jenis teks bebas tetap", async () => {
  const db = d1();
  await pastikanSkema(db);
  const ins = db.raw.prepare(`INSERT INTO hitung (hari, jenis, kunci, n) VALUES ('2026-12-15', ?, ?, 1)`);
  for (let i = 0; i < MAKS_KUNCI; i++) {
    ins.run("salin", `roblox/isi-${i}`);
    ins.run("cari-kosong", `isi ${i}`);
  }
  const opsi = { tanpaBatas: JENIS_GAME };
  assert.equal(await catat(db, saring([["salin", "roblox/fisch"]], { gameSah: GAME }), NOW, opsi), 1);
  assert.equal(await catat(db, saring([["cari-kosong", "teks baru"]]), NOW, opsi), 0);
  assert.equal(await catat(db, saring([["salin", "roblox/fisch"]]), NOW), 1); // kunci lama: tetap bertambah walau tanpa opsi
});

test("endpoint dengan indeks game: game karangan ditolak, game asli tercatat tanpa jatah", async () => {
  const O = "https://kodegg.com";
  const ASET = {
    "/cari-game.json": { g: [{ s: "roblox/fisch/" }, { s: "game/genshin-impact/" }] },
    "/cari-kode.json": { k: [] },
  };
  const env = { DB: d1(), ASSETS: { fetch: async (u) => new Response(JSON.stringify(ASET[new URL(u).pathname])) } };
  const kirim = (body) =>
    onRequestPost({ env, request: new Request(`${O}/api/hitung`, { method: "POST", headers: { "content-type": "application/json", origin: O }, body: JSON.stringify(body) }) });
  await pastikanSkema(env.DB);
  const ins = env.DB.raw.prepare(`INSERT INTO hitung (hari, jenis, kunci, n) VALUES (?, 'salin', ?, 1)`);
  const hari = new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);
  for (let i = 0; i < MAKS_KUNCI; i++) ins.run(hari, `roblox/isi-${i}`); // jatah lama sudah habis
  const r = await kirim({ e: [["salin", "roblox/fisch"], ["salin", "roblox/karangan"], ["cari-klik", "game/genshin-impact"]] });
  assert.deepEqual(await r.json(), { ok: true, n: 2 });
});

