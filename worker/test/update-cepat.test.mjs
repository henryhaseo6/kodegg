// Jalur cepat ringkasan pengumuman (baca-update.mjs --cepat): hanya Discord, dan tak pernah menulis tanpa hasil.
import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { gabungUpdateResmi } from "../src/gabung-update.mjs";
import { VERSI_RINGKAS } from "../src/update-resmi.mjs";

const SKRIP = resolve(dirname(fileURLToPath(import.meta.url)), "../baca-update.mjs");
const idSekarang = String(BigInt(Date.now() - 6e5 - 1420070400000) << 22n);

function jalan(t, arg, { versi = VERSI_RINGKAS, dibaca = {} } = {}) {
  const dir = mkdtempSync(join(tmpdir(), "kodegg-update-")); t.after(() => rmSync(dir, { recursive: true, force: true }));
  const tulis = (f, x) => writeFileSync(join(dir, f), JSON.stringify(x));
  const teks = "Update 12 is out now! A new island with five bosses, a reworked trading plaza and a brand new fishing rod are waiting for you.";
  tulis("update-resmi.json", { updatedAt: "x", v: 1, versi, update: {}, kodeNyasar: [], dibaca });
  tulis("discord-feed.json", { pesan: [{ id: idSekarang, waktu: new Date(Date.now() - 6e5).toISOString(), game: "fish-it", platform: "roblox", server: "Fish It! #game-updates", url: "https://discord.com/channels/1/2/3", kode: [] }] });
  tulis("discord-teks.json", { teks: { [idSekarang]: teks } });
  const keluaran = join(dir, "keluaran"); writeFileSync(keluaran, "");
  const sebelum = readFileSync(join(dir, "update-resmi.json"), "utf8");
  const r = spawnSync(process.execPath, [SKRIP, ...arg], { env: { PATH: process.env.PATH, HOME: process.env.HOME, KODEGG_DATA: dir, GITHUB_OUTPUT: keluaran }, encoding: "utf8", timeout: 60_000 });
  return { log: r.stdout + r.stderr, keluar: readFileSync(keluaran, "utf8").trim(), tetap: readFileSync(join(dir, "update-resmi.json"), "utf8") === sebelum };
}

test("menghitung pengumuman yang belum diringkas, tanpa menulis apa pun", (t) => {
  const a = jalan(t, ["--cepat", "--hitung"]);
  assert.equal(a.keluar, "calon=1", a.log);
  assert.match(a.log, /fish-it/);
  assert.ok(a.tetap);
});

test("versi petunjuk lama → menunggu run tiap jam; tanpa kunci API → tak menyimpan", (t) => {
  assert.equal(jalan(t, ["--cepat", "--hitung"], { versi: VERSI_RINGKAS - 1 }).keluar, "calon=0");
  const b = jalan(t, ["--cepat"]);
  assert.equal(b.keluar, "tayang=0", b.log);
  assert.ok(b.tetap);
});

test("gabungan dua versi: sisi yang rusak atau kosong tak menghapus sisi lain", () => {
  const u = (id) => ({ id, waktu: `2026-12-20T0${id}:00:00Z` });
  const a = { v: 1, versi: 4, update: { x: [u("1")] }, dibaca: { 1: "a" } }, b = { v: 1, versi: 4, update: { x: [u("2")], y: [u("3")] }, dibaca: { 2: "b", 3: "c" } };
  assert.equal(gabungUpdateResmi(null, b), b);
  assert.equal(gabungUpdateResmi(a, null), a);
  const g = gabungUpdateResmi(a, b);
  assert.deepEqual([g.update.x.map((z) => z.id), g.update.y.map((z) => z.id), Object.keys(g.dibaca)], [["2", "1"], ["3"], ["1", "2", "3"]]);
  assert.deepEqual(gabungUpdateResmi({ ...a, dibaca: { ...a.dibaca, 3: "c" } }, b).update.y, undefined, "sudah dibaca di sini dan sengaja tak disimpan");
});
