import test from "node:test";
import assert from "node:assert/strict";
import { UMUR_MAKS, kodeLikeTampil, loadKodeLike } from "../src/lib/kode-like.mjs";

const id = "blind-but-dangerous", waktu = "2026-12-21T18:00:00Z", ms = Date.parse(waktu);

test("kode like tampil selama angkanya masih baru", () => {
  const d = kodeLikeTampil(id, { like: 29720, waktu }, [], ms + 36e5);
  assert.deepEqual([d.kode, d.berikut.kode, d.like, d.langkah], ["29500LIKES", "30KLIKES", 29720, 500]);
  assert.ok(kodeLikeTampil(id, { like: 29720, waktu }, [], ms + UMUR_MAKS));
  assert.equal(kodeLikeTampil(id, { like: 29720, waktu }, [], ms + UMUR_MAKS + 1), null);
});

test("kode like tak tampil dua kali, dan tak tampil tanpa data atau aturan", async () => {
  assert.equal(kodeLikeTampil(id, { like: 29720, waktu }, [{ code: "29500likes" }], ms), null);
  assert.equal(kodeLikeTampil(id, null, [], ms), null);
  assert.equal(kodeLikeTampil(id, { like: 29720 }, [], ms), null);
  assert.equal(kodeLikeTampil("blox-fruits", { like: 29720, waktu }, [], ms), null);
  assert.equal(await loadKodeLike("blox-fruits"), null);
});
