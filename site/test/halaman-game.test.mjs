// Halaman Update & Panduan per game (src/lib/halaman-game.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { MIN_UPDATE, SUB, SUB_KEYS, gabungRiwayat, gameBerhalaman, jangkar, menurutSoal, subDariSlug, subPaths } from "../src/lib/halaman-game.mjs";
import { catatanGame, semuaCatatan } from "../src/lib/catatan.mjs";

const NOW = Date.parse("2026-12-19T12:00:00Z");
const auto = (waktu, o = {}) => ({ id: waktu, waktu, jenis: "update", url: "https://discord.com/channels/1/2/3", judul: { id: "J", en: "T" }, isi: { id: "I", en: "B" }, ...o });

test("URL per bahasa dan balikannya", () => {
  assert.deepEqual(subPaths("roblox/x", "update"), { id: "/id/roblox/x/update/", en: "/en/roblox/x/updates/" });
  assert.deepEqual(subPaths("game/y", "panduan"), { id: "/id/game/y/panduan/", en: "/en/game/y/guide/" });
  for (const k of SUB_KEYS) for (const l of ["id", "en"]) assert.equal(subDariSlug(SUB[k][l], l), k);
  assert.equal(subDariSlug("updates", "id"), null);
});

test("riwayat: otomatis disambung sesudah tulisan terakhir, tanpa dobel dan tanpa jadwal basi", () => {
  const c = { update: [{ waktu: "2026-12-18T12:18:00Z", kode: ["A"], id: ["X", "x"], en: ["X", "x"] }, { waktu: "2026-12-01T00:00:00Z", kode: [], id: ["Y", "y"], en: ["Y", "y"] }] };
  const r = gabungRiwayat(c, [
    auto("2026-12-18T12:18:51Z"), // pengumuman yang sama dengan X, detiknya saja beda
    auto("2026-12-10T00:00:00Z"), // sudah tercakup tulisan tangan
    auto("2026-12-19T01:00:00Z"),
    auto("2026-12-18T20:00:00Z", { jenis: "jadwal", sampai: "2026-12-18" }),
    auto("2026-12-19T02:00:00Z", { jenis: "jadwal", sampai: "2026-12-20" }),
    auto("2026-12-19T03:00:00Z", { judul: { id: "cuma ID" } }),
  ], NOW);
  assert.deepEqual(r.map((u) => [u.waktu.slice(5, 13), u.otomatis]), [["12-19T02", true], ["12-19T01", true], ["12-18T12", false], ["12-01T00", false]]);
  assert.deepEqual(r[1].id, ["J", "I"]);
});

test("pembagian catatan: tiap bagian tepat di satu halaman", () => {
  const x = [{ a: 1 }, { a: 2, soal: "kode" }, { a: 3, soal: "update" }];
  assert.deepEqual(["panduan", "kode", "update"].map((s) => menurutSoal(x, s).map((y) => y.a)), [[1], [2], [3]]);
  assert.deepEqual(menurutSoal(undefined, "kode"), []);
  for (const [id, c] of semuaCatatan()) for (const b of [c.angka ?? [], c.lain].flat()) assert.ok(["panduan", "kode", "update"].includes(b.soal ?? "panduan"), id);
});

test("halaman hanya untuk game yang bahannya cukup, dan isinya lengkap dua bahasa", () => {
  assert.ok(gameBerhalaman().length > 0);
  for (const id of gameBerhalaman()) {
    const c = catatanGame(id);
    assert.ok(c.update.length >= MIN_UPDATE, `${id}: baru ${c.update.length} update`);
    const bagian = [c.tier, ...menurutSoal(c.angka, "panduan"), ...menurutSoal(c.lain, "panduan")].filter(Boolean);
    assert.ok(bagian.length >= 5, `${id}: panduannya baru ${bagian.length} bagian`);
    for (const x of [c.halaman.topik, c.halaman.update, c.halaman.panduan]) assert.ok(x.id && x.en, id);
    // Jadi meta description bersama tanggal pembaruannya (±35 huruf), batasnya sekitar 160.
    for (const l of ["id", "en"]) assert.ok(c.halaman.panduan[l].length <= 125, `${id} ${l}: ${c.halaman.panduan[l].length} huruf`);
    const besar = c.update.filter((u) => u.besar);
    assert.ok(besar.length >= 3, id);
    const j = besar.map((u) => jangkar(u.en[0]));
    assert.equal(new Set(j).size, j.length, `${id}: tautan lompat kembar`);
    for (const u of c.update) {
      if (u.rincian) assert.equal(u.rincian.id.length, u.rincian.en.length, `${id} ${u.en[0]}`);
      if (u.video) assert.match(u.video.id, /^[\w-]{11}$/);
    }
  }
});
