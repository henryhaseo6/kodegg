// Halaman yang dialihkan ke game lain bernama sama (src/ganti-game.mjs).
import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { GANTI_GAME, gantiGame } from "../src/ganti-game.mjs";
import { simpanDeskripsi } from "../src/deskripsi-db.mjs";

const DAFTAR = { a: { dari: 1, ke: 2, placeId: 20, name: "A!" } };
const prev = () => ({
  games: { a: { name: "A", slug: "a", denSlug: "a", denAt: 5, universeId: 1, placeId: 10, players: 3, howTo: ["x"], peak7: 9 }, b: { name: "B", universeId: 7 } },
  active: [{ game: "a", code: "LAMA" }, { game: "b", code: "B1" }], archive: [{ game: "a", code: "MATI" }, { game: "b", code: "B0" }],
});

test("identitasnya berganti, kode game lama dibuang, game lain tak tersentuh", () => {
  const r = gantiGame(prev(), DAFTAR);
  assert.deepEqual(r.diganti, ["a"]);
  assert.deepEqual(r.prev.games.a, { name: "A!", slug: "a", denSlug: "a", denAt: 5, universeId: 2, placeId: 20, rootPlaceId: 20, denLain: 1, tanpaPrimer: true }, "data game lama (pemain, langkah redeem) tak terbawa");
  assert.deepEqual([r.prev.active, r.prev.archive].map((d) => d.map((c) => c.code)), [["B1"], ["B0"]]);
  assert.equal(r.prev.games.b, prev().games.b && r.prev.games.b);
});

test("sudah berganti atau tak ada di katalog: tak disentuh lagi", () => {
  const kedua = gantiGame(gantiGame(prev(), DAFTAR).prev, DAFTAR);
  assert.deepEqual(kedua.diganti, []);
  const kosong = { games: {}, active: [], archive: [] };
  assert.equal(gantiGame(kosong, DAFTAR).prev, kosong);
  assert.deepEqual(gantiGame({}, DAFTAR).diganti, []);
});

test("daftarnya lengkap: dua ID berbeda dan placeId-nya ada", () => {
  for (const [id, g] of Object.entries(GANTI_GAME)) assert.ok(g.dari > 0 && g.ke > 0 && g.dari !== g.ke && g.placeId > 0 && g.name, id);
});

test("deskripsi game pengganti dicatat sebagai versi pertama, jadi kodenya tak dianggap baru rilis", async (t) => {
  const dir = mkdtempSync(join(tmpdir(), "kodegg-ganti-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const isi = () => JSON.parse(readFileSync(join(dir, "roblox-deskripsi", "terkini.json"), "utf8")).game;
  await simpanDeskripsi(dir, new Map([["a", "game lama"], ["b", "b1"]]), "2026-12-20T00:00:00.000Z");
  await simpanDeskripsi(dir, new Map([["a", "Use code RELEASE"], ["b", "b2"]]), "2026-12-21T00:00:00.000Z", ["a"]);
  assert.deepEqual([isi().a.teks, isi().a.awal, isi().b.awal], ["Use code RELEASE", true, undefined]);
});
