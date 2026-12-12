// Jalankan: node --test
//
// Fokus: penyimpanan data Roblox (src/roblox-store.mjs). Arsip tak pernah
// boleh hilang (CLAUDE.md) — jadi yang dijaga di sini: format lama & baru
// terbaca sama, tulis→baca tak mengubah isi, dan berkas arsip yang hilang
// membuat pembaca BERHENTI, bukan diam-diam menganggap arsipnya kosong.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { bacaRoblox, tulisRoblox, jsonPerBaris, kunciArsip, berkasArsip, DIR_ARSIP, BERKAS_UTAMA } from "../src/roblox-store.mjs";

const folder = () => fs.mkdtempSync(path.join(os.tmpdir(), "roblox-store-"));
const kode = (game, code, extra = {}) => ({ game, gameName: game.toUpperCase(), code, reward: "10 Gems", status: "expired", ...extra });

const contoh = () => ({
  updatedAt: "2026-12-12T15:00:00.000Z",
  counts: { active: 1, archived: 4, games: 3 },
  games: { "adopt-me": { name: "Adopt Me!", players: 100 }, bloxfruits: { name: "Blox Fruits", players: 50 }, "99nights": { name: "99 Nights", players: 1 } },
  active: [{ game: "adopt-me", code: "HIDUP", reward: "x", status: "active" }],
  archive: [kode("adopt-me", "A1"), kode("bloxfruits", "B1"), kode("adopt-me", "A2", { endsAt: undefined }), kode("99nights", "N1")],
  promo: { updatedAt: "2026-12-12T15:00:00.000Z", active: [], archive: [{ code: "PROMO" }] },
});

test("jsonPerBaris: hasil parse identik dengan JSON.stringify, tanpa indentasi", () => {
  const d = { ...contoh(), kosong: [], nol: null, tak: undefined, arr: [1, undefined, "x"] };
  const teks = jsonPerBaris(d);
  assert.deepEqual(JSON.parse(teks), JSON.parse(JSON.stringify(d)));
  assert.ok(!/^\s+\S/m.test(teks), "tak boleh ada baris berindentasi");
  // satu kode arsip = satu baris (diff git per kode)
  assert.ok(teks.split("\n").some((l) => l.startsWith('{"game":"bloxfruits"')));
});

test("format lama (archive di roblox-codes.json) terbaca apa adanya", () => {
  const dir = folder();
  const d = contoh();
  fs.writeFileSync(path.join(dir, BERKAS_UTAMA), JSON.stringify(d, null, 2));
  const r = bacaRoblox(dir);
  assert.deepEqual(r.archive, JSON.parse(JSON.stringify(d.archive)));
  assert.equal(berkasArsip(r), null);
});

test("tulis → baca: isi sama; arsip dipecah per huruf awal; urutan per game terjaga", () => {
  const dir = folder();
  const d = contoh();
  const hasil = tulisRoblox(dir, d);
  const utama = JSON.parse(fs.readFileSync(path.join(dir, BERKAS_UTAMA), "utf8"));
  assert.ok(!("archive" in utama), "berkas utama tak lagi membawa archive");
  assert.deepEqual(utama.archiveFiles, [`${DIR_ARSIP}/9.json`, `${DIR_ARSIP}/a.json`, `${DIR_ARSIP}/b.json`]);
  assert.deepEqual(Object.keys(utama), ["updatedAt", "counts", "archiveFiles", "games", "active", "promo"]);
  assert.equal(hasil.berkas.length, 3);

  const r = bacaRoblox(dir);
  const { archive, archiveFiles, ...sisa } = r;
  const { archive: archiveAsli, ...sisaAsli } = JSON.parse(JSON.stringify(d));
  assert.deepEqual(sisa, sisaAsli);
  const perGame = (arr, g) => arr.filter((c) => c.game === g).map((c) => c.code);
  for (const g of ["adopt-me", "bloxfruits", "99nights"]) assert.deepEqual(perGame(archive, g), perGame(archiveAsli, g));
  assert.equal(archive.length, archiveAsli.length);

  // arsip:false → berkas utama saja
  assert.ok(!("archive" in bacaRoblox(dir, { arsip: false })));
});

test("berkas utama menang: format lama yang ditulis SESUDAH format baru tetap dipakai", () => {
  const dir = folder();
  tulisRoblox(dir, contoh());
  // kode lama (masih berjalan saat transisi) menulis ulang berkas utama dg archive di dalamnya
  const lama = { ...contoh(), archive: [kode("adopt-me", "SEGAR")] };
  fs.writeFileSync(path.join(dir, BERKAS_UTAMA), JSON.stringify(lama, null, 2));
  assert.deepEqual(bacaRoblox(dir).archive.map((c) => c.code), ["SEGAR"]);
});

test("berkas arsip yang didaftarkan tapi hilang → melempar, bukan arsip kosong", () => {
  const dir = folder();
  tulisRoblox(dir, contoh());
  fs.rmSync(path.join(dir, DIR_ARSIP, "b.json"));
  assert.throws(() => bacaRoblox(dir), /arsip Roblox hilang: roblox-archive\/b\.json/);
  // pembaca yang cuma butuh games/active tetap jalan
  assert.equal(bacaRoblox(dir, { arsip: false }).active.length, 1);
});

test("berkas utama tak ada → nilai kosong", () => {
  assert.equal(bacaRoblox(folder(), { kosong: null }), null);
  assert.deepEqual(bacaRoblox(folder()).archive, []);
});

test("pecahan yang isinya tak berubah tetap identik byte-per-byte (commit bot tak menyentuhnya)", () => {
  const dir = folder();
  tulisRoblox(dir, contoh());
  const sebelum = fs.readFileSync(path.join(dir, DIR_ARSIP, "b.json"), "utf8");
  const d = { ...contoh(), updatedAt: "2026-12-12T16:00:00.000Z" };
  d.archive = [...d.archive, kode("adopt-me", "A3")];
  tulisRoblox(dir, d);
  assert.equal(fs.readFileSync(path.join(dir, DIR_ARSIP, "b.json"), "utf8"), sebelum);
  assert.equal(bacaRoblox(dir, { arsip: false }).updatedAt, "2026-12-12T16:00:00.000Z");
});

test("pecahan basi dihapus saat arsip satu huruf habis", () => {
  const dir = folder();
  tulisRoblox(dir, contoh());
  const d = contoh();
  d.archive = d.archive.filter((c) => c.game !== "bloxfruits");
  d.counts = { ...d.counts, archived: d.archive.length };
  tulisRoblox(dir, d);
  assert.ok(!fs.existsSync(path.join(dir, DIR_ARSIP, "b.json")));
  assert.deepEqual(fs.readdirSync(path.join(dir, DIR_ARSIP)).sort(), ["9.json", "a.json"]);
  assert.equal(bacaRoblox(dir).archive.length, 3);
});

test("kunciArsip: huruf/angka awal, selain itu _", () => {
  assert.equal(kunciArsip("Adopt-me"), "a");
  assert.equal(kunciArsip("99nights"), "9");
  assert.equal(kunciArsip("-aneh"), "_");
  assert.equal(kunciArsip(undefined), "_");
});
