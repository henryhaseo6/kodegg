import test from "node:test";
import assert from "node:assert/strict";
import { KODE_LIKE, UMUR_LIKE, gabungLike, hitungKodeLike, kodeLikeHabis, tulisKodeLike } from "../src/kode-like.mjs";

const A = KODE_LIKE["blind-but-dangerous"];

test("kode like ditulis persis seperti contoh developer dan yang pernah dicatat sumber lain", () => {
  assert.deepEqual([1500, 2000, 2500, 3000, 4000, 4500, 6500, 12000, 12500].map(tulisKodeLike),
    ["1500LIKES", "2KLIKES", "2500LIKES", "3KLIKES", "4KLIKES", "4500LIKES", "6500LIKES", "12KLIKES", "12500LIKES"]);
});

test("kode like dibulatkan ke bawah dan berganti tepat di kelipatan 500", () => {
  assert.equal(hitungKodeLike(29679, A).kode, "29500LIKES");
  assert.equal(hitungKodeLike(29999, A).kode, "29500LIKES");
  assert.deepEqual(hitungKodeLike(30000, A), { kode: "30KLIKES", batas: 30000, berikut: { kode: "30500LIKES", batas: 30500 } });
});

test("angka janggal atau di bawah awal kode otomatis tidak menghasilkan kode", () => {
  for (const n of [0, 1499, null, undefined, NaN, "29679", 29679.5]) assert.equal(hitungKodeLike(n, A), null, String(n));
  assert.equal(hitungKodeLike(29679, undefined), null);
});

test("jawaban kosong atau janggal mempertahankan angka dan jam lama", () => {
  const lama = { v: 1, game: { "blind-but-dangerous": { like: 29000, waktu: "2026-12-20T00:00:00Z" } } };
  const waktu = "2026-12-21T18:00:00Z";
  for (const j of [null, {}, { data: [] }, { data: [{ id: 1, upVotes: 5 }] }, { data: [{ id: A.universeId, upVotes: 0 }] }]) assert.deepEqual(gabungLike(lama, j, { waktu }), lama);
  assert.deepEqual(gabungLike(lama, { data: [{ id: A.universeId, upVotes: 29720, downVotes: 1 }] }, { waktu }).game["blind-but-dangerous"], { like: 29720, waktu });
  assert.deepEqual(gabungLike(null, null).game, {});
});

test("kode like Survive Dr Doom mati tepat di batas like yang ditulis papan resminya", () => {
  const habis = (like) => kodeLikeHabis({ game: { "survive-dr-doom": { like, waktu: "2026-12-25T09:00:00Z" } } });
  const ada = (like, k) => habis(like).has(`survive-dr-doom:${k}`);
  assert.deepEqual([ada(11999, "10klikes"), ada(12000, "10klikes"), ada(12999, "11klikes"), ada(13000, "11klikes")], [false, true, false, true]);
  assert.deepEqual([ada(11183, "9klikes"), ada(11183, "8klikes"), ada(11183, "2.5klikes"), ada(11183, "goodluck")], [true, true, true, false]);
  for (const d of [null, {}, { game: {} }, { game: { "survive-dr-doom": { like: "11183" } } }]) assert.equal(kodeLikeHabis(d).size, 0);
  // Batasnya tetap dari papan resminya (2.000 like), dan angka like satu game tak mematikan kode game lain.
  assert.ok([...habis(99999)].every((k) => k.startsWith("survive-dr-doom:")));
  assert.ok(gabungLike(null, { data: [{ id: UMUR_LIKE["survive-dr-doom"].universeId, upVotes: 11183 }] }).game["survive-dr-doom"]);
});

// Dulu game KODE_LIKE sengaja tak ikut kodeLikeHabis: kodenya dianggap cuma hasil hitungan situs, jadi tak ada yang perlu
// dimatikan. Ternyata Roblox Den juga mencatatnya, dan telat: 31 Des 2026 `32klikes` masih aktif di sana pada 33.119 like.
// Aturan developernya "the previous like code expires when a new one drops", jadi umurnya satu langkah.
test("kode like otomatis mati begitu kode berikutnya keluar, yang sedang berlaku tak pernah ikut", () => {
  const habis = (like) => kodeLikeHabis({ game: { "blind-but-dangerous": { like, waktu: "2026-12-31T10:17:00Z" } } });
  const ada = (like, k) => habis(like).has(`blind-but-dangerous:${k}`);
  assert.deepEqual(["32klikes", "32500likes", "32.5klikes", "12klikes", "1500likes"].map((k) => ada(33119, k)), [true, true, true, true, true]);
  assert.deepEqual(["33klikes", "33500likes", "xmasupdate", "10mvisits"].map((k) => ada(33119, k)), [false, false, false, false]);
  assert.deepEqual([ada(32499, "32klikes"), ada(32500, "32klikes"), ada(33499, "33klikes"), ada(33500, "33klikes")], [false, true, false, true]);
  for (const like of [1499, 1500, 1999, 2000, 29720, 33000, 33119, 33499, 33500]) {
    const kini = hitungKodeLike(like, A);
    if (kini) assert.equal(ada(like, kini.kode.toLowerCase()), false, `${like}: ${kini.kode} sedang berlaku`);
  }
  assert.equal(habis(1999).size, 0);
});
