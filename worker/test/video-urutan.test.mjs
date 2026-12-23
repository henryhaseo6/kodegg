import { test } from "node:test";
import assert from "node:assert/strict";
import { pilihTampil, umurKode, recency, terbaruDulu } from "../video/urutan-kode.mjs";
import { rapikanCatatan, MAKS_CATATAN } from "../video/catatan-unggah.mjs";

const now = Date.parse("2026-12-23T03:00:00Z");
const jamLalu = (h) => new Date(now - h * 3600e3).toISOString();
const kode = (d) => d.map((c) => c.code);

test("kode pemicu tampil walau 16 kode lain juga berumur ≤48 jam dan pemicunya ada di ekor (Ascendia 23 Des)", () => {
  const lama = Array.from({ length: 15 }, (_, i) => ({ code: `LAMA${i}`, date: jamLalu(i + 1) }));
  const baru = [...lama, { code: "IBYISGOATED", reward: "5 Spins", sejak: jamLalu(20), endsAt: jamLalu(-24) }];
  const hasil = pilihTampil(baru, lama, { max: 8, pemicu: (c) => c.code === "IBYISGOATED", ket: (c) => (c.endsAt ? { endsAt: c.endsAt } : {}) });
  assert.deepEqual(hasil[0], { code: "IBYISGOATED", reward: "5 Spins", isNew: true, endsAt: jamLalu(-24) });
  assert.deepEqual(kode(hasil).slice(1), ["LAMA0", "LAMA1", "LAMA2", "LAMA3", "LAMA4", "LAMA5", "LAMA6"]);
});

test("beberapa pemicu: yang terbaru paling depan, apa pun asal tanggalnya", () => {
  const baru = [
    { code: "DEN", denSejak: jamLalu(3) }, { code: "SUMBER", date: jamLalu(9) }, { code: "SUDAH", date: jamLalu(1) },
    { code: "DISCORD", sejak: jamLalu(1) }, { code: "DESKRIPSI", firstSeenAt: jamLalu(5) },
  ];
  assert.deepEqual(kode(pilihTampil(baru, [], { max: 10, pemicu: (c) => c.code !== "SUDAH" })), ["DISCORD", "DEN", "DESKRIPSI", "SUMBER", "SUDAH"]);
});

test("sisa slot diisi kode aktif terbaru tanpa badge BARU, tak ada kode ganda", () => {
  const hasil = pilihTampil([{ code: "Baru", date: jamLalu(1) }], [{ code: "TUA", date: jamLalu(900) }, { code: "BARU", date: jamLalu(1) }, { code: "MUDA", date: jamLalu(90) }], { ci: true, max: 10 });
  assert.deepEqual(hasil.map((c) => [c.code, c.isNew]), [["Baru", true], ["MUDA", false], ["TUA", false]]);
});

test("salinan kode membawa umurnya: urutan sama sebelum dan sesudah disalin", () => {
  const asli = [
    { code: "A", firstSeenAt: jamLalu(1), bulk: true }, { code: "B", firstSeenAt: jamLalu(1), date: jamLalu(500) },
    { code: "C", denSejak: jamLalu(4), firstSeenAt: jamLalu(3) }, { code: "D", firstSeenAt: jamLalu(2) }, { code: "E", bulk: true, srcNew: true },
  ];
  assert.deepEqual(kode(terbaruDulu(asli)), ["D", "C", "B", "E", "A"]);
  assert.deepEqual(kode(terbaruDulu(asli.map((c) => ({ code: c.code, ...umurKode(c) })))), ["D", "C", "B", "E", "A"]);
  assert.equal(recency({ code: "X" }), 0);
});

test("catatan unggahan penuh: yang terbuang yang paling lama, urutan berkas lama → baru maupun sebaliknya", () => {
  const lama = Array.from({ length: MAKS_CATATAN }, (_, i) => ({ at: jamLalu(MAKS_CATATAN - i), game: "g", videoId: `v${i}` })); // lama → baru
  const baru = { at: jamLalu(0), game: "g", videoId: "baru" };
  const hasil = rapikanCatatan([baru, ...lama]);
  assert.equal(hasil.length, MAKS_CATATAN);
  assert.deepEqual([hasil[0].videoId, hasil[1].videoId, hasil.at(-1).videoId], ["baru", "v299", "v1"]);
  // Dua run bertabrakan: catatan keduanya ikut, tanpa entri ganda.
  const gabung = rapikanCatatan(hasil, [{ at: jamLalu(0.5), game: "h", videoId: "runlain" }, baru]);
  assert.deepEqual(gabung.slice(0, 3).map((e) => e.videoId), ["baru", "runlain", "v299"]);
  assert.deepEqual(rapikanCatatan(undefined, null), []);
});
