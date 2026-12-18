import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { tempelOcr } from "../src/gabung-ocr.mjs";

const dibaca = { id: "1", cuplikan: "gift code", kode: [{ code: "A7F3HZIR3Q", dariGambar: true }], gambar: 1, kuota: 2, ocr: { selesai: true, versi: 3 } };
const menunggu = { id: "1", cuplikan: "gift code", kode: [], gambar: 1 };

test("hasil baca gambar ditempelkan ke feed terbaru tanpa membuang pesan baru", () => {
  const { feed, jumlah } = tempelOcr({ updatedAt: "baru", pesan: [menunggu, { id: "2", cuplikan: "pesan baru", kode: [{ code: "XMAS" }] }] }, { updatedAt: "lama", pesan: [dibaca, { id: "0", cuplikan: "sudah dibuang", ocr: { selesai: true } }] });
  assert.equal(jumlah, 1);
  assert.equal(feed.updatedAt, "baru");
  assert.deepEqual(feed.pesan.map((p) => [p.id, p.kode.map((k) => k.code)]), [["1", ["A7F3HZIR3Q"]], ["2", ["XMAS"]]]);
  assert.deepEqual([feed.pesan[0].ocr.selesai, feed.pesan[0].kuota], [true, 2]);
});

test("tak menimpa: hasil yang sudah ada, pesan yang disunting, atau dihapus", () => {
  const n = (p) => tempelOcr({ pesan: [p] }, { pesan: [dibaca] }).jumlah;
  assert.equal(n(dibaca), 0);
  assert.equal(n({ ...menunggu, ocr: { selesai: true, versi: 4 } }), 0);
  assert.equal(n({ ...menunggu, cuplikan: "gift code (edited)" }), 0);
  assert.equal(n({ ...menunggu, dihapus: true }), 0);
  assert.equal(n({ ...menunggu, ocr: { selesai: true, versi: 2 } }), 1); // dibaca ulang dengan cara baru
});

test("percobaan gagal ikut terhitung; feed kosong tak melempar", () => {
  const gagal = { ...menunggu, ocr: { selesai: false, coba: 2, galat: "x" } };
  const r = tempelOcr({ pesan: [{ ...menunggu, ocr: { selesai: false, coba: 1 } }] }, { pesan: [gagal] });
  assert.deepEqual([r.jumlah, r.feed.pesan[0].ocr.coba, r.feed.pesan[0].kode], [1, 2, []]);
  assert.equal(tempelOcr({ pesan: [dibaca] }, { pesan: [gagal] }).jumlah, 0);
  assert.equal(tempelOcr(null, null).jumlah, 0);
});

test("baca gambar tak menahan run bot: workflow sendiri, dipicu di akhir update-codes", () => {
  const wf = (f) => readFileSync(new URL(`../../.github/workflows/${f}`, import.meta.url), "utf8");
  const utama = wf("update-codes.yml");
  assert.doesNotMatch(utama, /runs-on: macos/);
  assert.match(utama, /if: steps\.gambar\.outputs\.ada == '1'[\s\S]*gh workflow run baca-gambar\.yml/);
  assert.ok(utama.indexOf("gh workflow run baca-gambar.yml --ref main\n") > utama.indexOf("Commit bila ada perubahan"));
  assert.match(wf("baca-gambar.yml"), /group: baca-gambar/);
});
