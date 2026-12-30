import test from "node:test";
import assert from "node:assert/strict";
process.env.ROBLOX_JEDA_MS = "0";
const { lengkapiUid, kandidatPanen, giliranPanen } = await import("../src/panen.mjs");
const { fetchPlayers, pemainPasti, cariUniverse } = await import("../src/pemain-roblox.mjs");
const { jedaUlang } = await import("../src/den-scout.mjs");
const { sapuIdentitas } = await import("../src/uid-map.mjs");

const jawab = (status, badan) => ({ ok: status < 400, status, headers: new Map(), json: async () => badan });
const denganFetch = async (f, jalan) => { const asli = globalThis.fetch; globalThis.fetch = f; try { return await jalan(); } finally { globalThis.fetch = asli; } };

test("semua calon kebagian giliran dalam satu putaran, tanpa dobel", () => {
  const k = Array.from({ length: 1030 }, (_, i) => ({ uid: 5000 - i }));
  const jam = 36e5, dilihat = [];
  for (let h = 0; h < 3; h++) { const g = giliranPanen(k, 400, h * jam); assert.ok(g.length <= 400); dilihat.push(...g.map((x) => x.uid)); }
  assert.equal(dilihat.length, 1030);
  assert.equal(new Set(dilihat).size, 1030);
  assert.equal(giliranPanen(k.slice(0, 10), 400, 7 * jam).length, 10);
  assert.deepEqual(giliranPanen([], 400), []);
});

test("calon RoCodes & Den digabung per universeId; yang sudah di katalog atau tanpa kode tak ikut", () => {
  const ro = { "kick-it": { uid: 1, place: 11, kode: 3, nama: "Kick It" }, "punya-kita": { uid: 2, kode: 9 }, kosong: { uid: 3, kode: 0 } };
  const den = { "kick-it-rng": { uid: 1, place: 11, kode: 5 }, "cuma-den": { uid: 4, place: 44, kode: 1, nama: "Cuma Den" }, "belum-uid": { place: 55, kode: 2 }, "tempat-hilang": { place: 66, kode: 2, uid: 0 } };
  const k = kandidatPanen(ro, den, new Set([2])).sort((a, b) => a.uid - b.uid);
  assert.deepEqual(k.map((x) => [x.uid, x.rocodesSlug, x.denSlug, x.kode, x.bentrok]), [[1, "kick-it", "kick-it-rng", 5, false], [4, null, "cuma-den", 1, false]]);
});

test("slug sama tapi game lain di sumber satunya → bentrok (tak boleh tercampur)", () => {
  const beda = kandidatPanen({ "brainrot-td": { uid: 1, place: 11, kode: 2 } }, { "brainrot-td": { uid: 9, place: 99, kode: 0 } });
  assert.equal(beda[0].bentrok, true);
  // uid Den belum ditanyakan: placeId beda = belum pasti → ditahan; placeId sama = game yang sama
  assert.equal(kandidatPanen({ a: { uid: 1, place: 11, kode: 2 } }, { a: { place: 12, kode: 2 } })[0].bentrok, true);
  assert.equal(kandidatPanen({ a: { uid: 1, place: 11, kode: 2 } }, { a: { place: 11, kode: 2 } })[0].bentrok, false);
});

test("universeId Den: yang diketahui RoCodes gratis, sisanya ditanyakan sekali, berhenti saat kena batas", async () => {
  const memoDen = { gratis: { place: 1, kode: 1 }, kecil: { place: 2, kode: 1 }, besar: { place: 3, kode: 1 }, baru: { place: 4, kode: 1 }, katalog: { place: 5, kode: 1 }, tanpaKode: { place: 6, kode: 0 }, sudah: { place: 7, kode: 1, uid: 70 } };
  const ditanya = [];
  const cari = async (place) => { ditanya.push(place); return place === 2 ? { uid: null, pasti: false, batas: true } : place === 3 ? { uid: null, pasti: true, batas: false } : { uid: place * 10, pasti: true, batas: false }; };
  const r = await lengkapiUid({ memoDen, memoRo: { x: { uid: 100, place: 1 } }, pemain: { kecil: { players: 5 }, besar: { players: 900 } }, lewati: new Set(["katalog"]), jatah: 10, jeda: 0, cari });
  assert.deepEqual(ditanya, [4, 3, 2]); // belum dinilai dulu, lalu yang terbesar
  assert.equal(r.memoBaru.gratis.uid, 100);
  assert.equal(r.memoBaru.baru.uid, 40);
  assert.equal(r.memoBaru.besar.uid, 0); // tempatnya memang tak ada → tak ditanya lagi
  assert.equal(r.memoBaru.kecil.uid, undefined); // ditolak → run depan
  assert.deepEqual([r.dapat, r.gratis, r.batas, r.sisa], [1, 1, true, 1]);
  assert.equal(memoDen.baru.uid, undefined); // memo asal tak diubah
});

test("permintaan gagal = pemain tak diketahui (null), bukan 0", async () => {
  const r = await denganFetch(async (u) => (u.includes("=7") ? jawab(400) : jawab(200, { data: [{ id: 1, playing: 12, name: "A" }] })), async () => [await fetchPlayers([1, 2], { coba: 1 }), await fetchPlayers([7], { coba: 1 })]);
  assert.equal(pemainPasti(1, r[0]), 12);
  assert.equal(pemainPasti(2, r[0]), 0); // Roblox menjawab, gamenya tak ada
  assert.equal(pemainPasti(7, r[1]), null);
  const H = 24 * 36e5;
  assert.equal(jedaUlang(null), H);
  assert.equal(jedaUlang(0), 30 * H);
  assert.equal(jedaUlang(1500), 2 * H);
});

test("cariUniverse membedakan tempat yang tak ada dari penolakan", async () => {
  const c = (s, b) => denganFetch(async () => jawab(s, b), () => cariUniverse(1));
  assert.deepEqual(await c(200, { universeId: 5 }), { uid: 5, pasti: true, batas: false });
  assert.deepEqual(await c(200, { universeId: null }), { uid: null, pasti: true, batas: false });
  assert.deepEqual(await c(429), { uid: null, pasti: false, batas: true, tunggu: 21000 });
  assert.deepEqual(await denganFetch(async () => { throw new Error("putus"); }, () => cariUniverse(1)), { uid: null, pasti: false, batas: false });
});

test("pemetaan ulang 30-harian tak membuang universeId Den selama placeId-nya sama", async () => {
  const memo = { a: { at: 0, place: 1, uid: 10, kode: 1 }, b: { at: 0, place: 2, uid: 20, kode: 1 } };
  const { memoBaru } = await sapuIdentitas({ idx: new Map([["a", 1], ["b", 1]]), memo, jatah: 9, jeda: 0, label: "uji", baca: async (s) => ({ uid: null, place: s === "a" ? 1 : 3, kode: 4 }) });
  assert.equal(memoBaru.a.uid, 10);
  assert.equal(memoBaru.b.uid, undefined); // halamannya kini milik tempat lain
});
