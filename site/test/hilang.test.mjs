import test from "node:test";
import assert from "node:assert/strict";
import { hilangMassal, nasibHilang, MASSAL_GAME, MASSAL_KODE } from "../src/lib/hilang.mjs";

const W = "2026-12-14T17:03:22.059Z", LAIN = "2026-12-19T11:06:14.807Z";
const banyak = (n, game, w = W) => Array.from({ length: n }, (_, i) => ({ game: `g${i % game}`, code: `K${i}`, hilangSejak: w }));

test("hilang massal: banyak kode DAN banyak game dalam satu jalan", () => {
  assert.deepEqual([...hilangMassal([...banyak(180, 55), ...banyak(18, 9, LAIN)])], [W]);
  assert.equal(hilangMassal(banyak(MASSAL_KODE, MASSAL_GAME)).size, 1);
  assert.equal(hilangMassal(banyak(MASSAL_KODE - 1, MASSAL_GAME)).size, 0);
  assert.equal(hilangMassal(banyak(200, 1)).size, 0, "satu game yang menghapus semua kodenya bukan hilang massal");
  assert.equal(hilangMassal([{ game: "a", code: "X" }]).size, 0, "tanpa waktu");
});

test("nasib kode resmi yang hilang dari halaman sumber", () => {
  const massal = new Set([W]), k = { date: "2026-12-06T14:47:00Z" };
  assert.equal(nasibHilang(k, undefined, massal), "tampil");
  assert.equal(nasibHilang(k, { hilangSejak: W }, massal), "ragu");
  assert.equal(nasibHilang(k, { hilangSejak: LAIN }, massal), "mati");
  assert.equal(nasibHilang(k, { expiredAt: LAIN }, massal), "mati", "arsip lama tanpa hilangSejak");
  assert.equal(nasibHilang({ date: "2026-12-20T00:00:00Z" }, { hilangSejak: LAIN }, massal), "tampil", "diumumkan ulang sesudah hilang");
  assert.equal(nasibHilang({ ...k, masihAktifPada: "2026-12-20T00:00:00Z" }, { hilangSejak: LAIN }, massal), "tampil", "terlihat aktif sesudah hilang");
  assert.equal(nasibHilang({ ...k, masihAktifPada: "2026-12-18T00:00:00Z" }, { hilangSejak: LAIN }, massal), "mati", "terlihat aktif SEBELUM hilang bukan bukti");
});
