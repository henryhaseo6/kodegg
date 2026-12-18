// Identitas game yang diperdebatkan RoCodes & Roblox Den (src/identitas-roblox.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { pilihUniverse, halamanSama } from "../src/identitas-roblox.mjs";
import { sambungUlang, petaUid } from "../src/uid-map.mjs";

// Data nyata 18 Des 2026: Brainrot Tower Defense.
const HIDUP = 8343243056, MATI = 7590969790, PLACE = 111199269199811, PLACE_MATI = 126676340177272;
const resolver = (peta) => { const f = async (p) => { f.n++; return peta[p] ?? null; }; f.n = 0; return f; };

test("tersimpan = placeId Den → RoCodes yang menunjuk game lain tak menimpa, tanpa permintaan tambahan", async () => {
  const r = resolver({});
  const lama = { universeId: HIDUP, placeId: PLACE, rootPlaceId: PLACE };
  assert.deepEqual(await pilihUniverse({ uidRo: String(MATI), uidEntri: HIDUP, lama, resolveUniverse: r }), { uid: HIDUP, roLain: MATI });
  assert.equal(r.n, 0);
});

test("40 run beruntun: koreksi sekali, sesudah itu tak bolak-balik", async () => {
  const r = resolver({ [PLACE]: HIDUP });
  let g = { universeId: MATI, placeId: PLACE, rootPlaceId: PLACE_MATI, players: 0 }, ganti = 0;
  for (let i = 0; i < 40; i++) {
    const ro = i % 4 === 0, den = !(g.players > 0) || i % 5 === 0; // irama tarik seperti bot
    let { uid, roLain } = await pilihUniverse({ uidRo: ro ? MATI : null, uidEntri: g.universeId, lama: g, placeDen: den ? PLACE : null, resolveUniverse: r });
    if (!(g.players > 0) && den) uid = (await r(PLACE)) ?? uid; // koreksi "pemain 0" di fetch-roblox
    if (uid !== g.universeId) ganti++;
    g = { universeId: uid, placeId: PLACE, rootPlaceId: uid === HIDUP ? PLACE : PLACE_MATI, players: uid === HIDUP ? 440 : 0, roLain };
  }
  assert.equal(ganti, 1);
  assert.equal(g.universeId, HIDUP);
  assert.equal(g.roLain, MATI); // diteruskan juga di run yang tak menarik RoCodes
});

test("RoCodes kembali menunjuk game yang sama → halamannya dipakai lagi", async () => {
  const lama = { universeId: HIDUP, placeId: PLACE, rootPlaceId: PLACE, roLain: MATI };
  assert.deepEqual(await pilihUniverse({ uidRo: HIDUP, lama, resolveUniverse: resolver({}) }), { uid: HIDUP, roLain: null });
});

test("placeId Den = tempat anak dari universe tersimpan → tetap dipertahankan", async () => {
  const lama = { universeId: 7, placeId: 71, rootPlaceId: 70 };
  assert.equal((await pilihUniverse({ uidRo: 9, lama, resolveUniverse: resolver({ 71: 7 }) })).uid, 7);
});

test("selain itu perilaku lama: RoCodes → daftar pantau → placeId Den", async () => {
  const r = resolver({ 71: 5 });
  // Tersimpan TAK dibenarkan Den → RoCodes boleh memperbaiki.
  assert.deepEqual(await pilihUniverse({ uidRo: 9, uidEntri: 7, lama: { universeId: 7, placeId: 71, rootPlaceId: 70 }, resolveUniverse: r }), { uid: 9, roLain: null });
  assert.equal((await pilihUniverse({ uidRo: 9, uidEntri: 7, lama: { universeId: 7 }, resolveUniverse: r })).uid, 9);
  assert.equal((await pilihUniverse({ uidRo: "9", uidEntri: 7, lama: null, resolveUniverse: r })).uid, 9);
  assert.equal((await pilihUniverse({ uidRo: null, uidEntri: "7", lama: null, resolveUniverse: r })).uid, 7);
  assert.equal((await pilihUniverse({ lama: null, placeDen: 71, resolveUniverse: r })).uid, 5);
  assert.equal((await pilihUniverse({ lama: null, resolveUniverse: r })).uid, null);
});

test("halaman RoCodes milik game lain → pindah ke halaman yang universeId-nya benar; tanpa penggantinya slug dibiarkan", () => {
  const peta = petaUid({ "brainrot-tower-defense": { uid: MATI }, "just-brainrot-tower-defense": { uid: HIDUP }, "anime-finals": { uid: 8172342913 } });
  const idx = new Map([["brainrot-tower-defense", 1], ["just-brainrot-tower-defense", 1], ["anime-finals", 1], ["sehat", 1]]);
  const set = new Map([
    ["brainrot-tower-defense", { rocodesSlug: "brainrot-tower-defense", universeId: HIDUP, roLain: MATI }],
    ["anime-finals", { rocodesSlug: "anime-finals", universeId: 9511454418, roLain: 8172342913 }],
    ["sehat", { rocodesSlug: "sehat", universeId: 1 }],
  ]);
  const r = sambungUlang(set, idx, peta, "rocodesSlug", (e) => e.universeId, (e) => !!e.roLain);
  assert.deepEqual(r.sambung.map((x) => [x.lama, x.baru]), [["brainrot-tower-defense", "just-brainrot-tower-defense"]]);
  assert.deepEqual([...set.values()].map((e) => e.rocodesSlug), ["just-brainrot-tower-defense", "anime-finals", "sehat"]);
});

test("pindah ID vs game lain: ditentukan kode yang sama di RoCodes & Den (data nyata 18 Des)", () => {
  const h = (active, archive = []) => ({ active: active.map((code) => ({ code })), archive: archive.map((code) => ({ code })) });
  // Doom By Fate & RoChess: RoCodes masih mencatat ID lama yang sudah dihapus, kodenya sama.
  assert.equal(halamanSama(h(["WELCOMEBACK", "SPOOKY", "sorryforissues", "THEOLDMAN"]), h(["WELCOMEBACK", "JEFF GRAB", "sorryforissues"], ["SPOOKY"])), true);
  assert.equal(halamanSama(h(["SOYSLOPGAMES", "CORDCODE"]), h(["SoySlopGames!", "CORDCODE", "15000LIKES"])), true);
  // Brainrot Tower Defense: nama sama, game lain.
  assert.equal(halamanSama(h(["ORANGE", "BACK", "MATEO", "RAID"]), h(["wave", "shock", "bbtd"], ["coffin", "bike"])), false);
  // Satu kode umum yang kebetulan sama tak cukup; sumber yang tak ada = tak terbukti.
  assert.equal(halamanSama(h(["RELEASE", "INVASION"]), h(["RELEASE", "CHARITY!"])), false);
  assert.equal(halamanSama(undefined, h(["A", "B"])), false);
});
