// Identitas game yang diperdebatkan RoCodes & Roblox Den (src/identitas-roblox.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { pilihUniverse, halamanSama, periksaDen, kodeSumberLain } from "../src/identitas-roblox.mjs";
import { parseDenNotice, saudaraDen } from "../src/sources/robloxden.mjs";
import { sambungUlang, petaUid } from "../src/uid-map.mjs";
import { pencariTempat } from "../src/pemain-roblox.mjs";
import { candidateSlugs, slugUtuh } from "../src/roblox-discover.mjs";
import { calonRamai } from "../src/calon-ramai.mjs";
import { pesanManual } from "../src/pengumuman-manual.mjs";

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

// Halaman DEN yang memuat game lain bernama sama. Data nyata 19 Des 2026.
const pemainDari = (peta) => { const f = async (uids) => { f.n++; return Object.fromEntries(uids.filter((u) => u in peta).map((u) => [u, { playing: peta[u] }])); }; f.n = 0; return f; };
const beda = () => false;
const OVERKILL = { universeId: 7872343282, rootPlaceId: 74996816424339, placeId: 124842176624983 };

test("OVERKILL: RoCodes membenarkan Repotted yang lebih ramai → halaman Den One-Shot diabaikan, dan putusannya awet", async () => {
  const o = { uid: "7872343282", uidRo: 7872343282, lama: OVERKILL, placeDen: 124842176624983, sama: beda, resolveUniverse: resolver({ 124842176624983: 8420998291 }) };
  const p = pemainDari({ 7872343282: 174, 8420998291: 29 });
  assert.deepEqual(await periksaDen({ ...o, pemain: p }), { uid: 7872343282, denLain: 8420998291, roLain: null });
  // Run berikutnya One-Shot kebetulan lebih ramai: tak bolak-balik, tak bertanya lagi.
  const q = pemainDari({ 7872343282: 20, 8420998291: 29 });
  assert.deepEqual(await periksaDen({ ...o, lama: { ...OVERKILL, denLain: 8420998291 }, pemain: q }), { uid: 7872343282, denLain: 8420998291, roLain: null });
  assert.equal(q.n, 0);
});

test("KILLSTREAK: tanpa halaman RoCodes semua kodenya dari Den → identitas Den yang dipakai", async () => {
  assert.deepEqual(
    await periksaDen({ uid: 9705384247, uidRo: undefined, lama: { universeId: 9705384247, rootPlaceId: 104856666707760 }, placeDen: 90184287580174, sama: beda, resolveUniverse: resolver({ 90184287580174: 10112019404 }), pemain: pemainDari({ 9705384247: 451, 10112019404: 9155 }) }),
    { uid: 10112019404, denLain: null, roLain: null },
  );
});

test("World Tower Defense: dua-duanya dibenarkan sumber → yang lebih ramai, halaman RoCodes jadi milik game lain", async () => {
  const r = await periksaDen({ uid: 1990050272, uidRo: 1990050272, lama: { universeId: 1990050272, rootPlaceId: 5656754541 }, placeDen: 84172128014833, sama: beda, resolveUniverse: resolver({ 84172128014833: 10034989804 }), pemain: pemainDari({ 1990050272: 14, 10034989804: 350 }) });
  assert.deepEqual(r, { uid: 10034989804, denLain: null, roLain: 1990050272 });
  // Run berikutnya pilihUniverse yang menjaganya: RoCodes tak bisa menariknya kembali.
  const lama = { universeId: r.uid, placeId: 84172128014833, rootPlaceId: 84172128014833, roLain: r.roLain };
  assert.deepEqual(await pilihUniverse({ uidRo: 1990050272, lama, resolveUniverse: resolver({}) }), { uid: 10034989804, roLain: 1990050272 });
});

test("bukan masalah: placeId sama, tempat anak, kode sama (pindah ID), atau game Den tak terbaca di Roblox", async () => {
  const diam = { uid: 7, denLain: null, roLain: null }, p = pemainDari({ 7: 5 }), r = resolver({ 71: 7, 90: 9 });
  const o = { uid: 7, uidRo: 7, lama: { universeId: 7, rootPlaceId: 70 }, sama: beda, resolveUniverse: r, pemain: p };
  assert.deepEqual(await periksaDen({ ...o, placeDen: 70 }), diam);
  assert.equal(r.n, 0);
  assert.deepEqual(await periksaDen({ ...o, placeDen: 71 }), diam);
  assert.deepEqual(await periksaDen({ ...o, placeDen: 90, sama: () => true }), diam);
  assert.equal(p.n, 0);
  assert.deepEqual(await periksaDen({ ...o, placeDen: 90 }), diam);
  assert.deepEqual(await periksaDen({ ...o, placeDen: 90, uidRo: null }), diam);
  assert.deepEqual(await periksaDen({ ...o, placeDen: null }), diam);
});

test("kotak catatan Den: penunjuk game bernama sama dipisah dari syaratnya, di markup lama maupun baru", () => {
  const syarat = 'To redeem codes in OVERKILL, you must:<br />- Join the <a href="https://www.roblox.com/communities/95076810/One-Shot#!/about" target="_blank">One-Shot</a> community.<br />- Like the game.';
  const taut = '<a href="https://robloxden.com/game-codes/overkill-repotted">Click here for codes for OVERKILL by Repotted</a>. This page is for OVERKILL by One-Shot.';
  for (const bungkus of [(x) => `<div class="game-codes__notice game-codes__notice--important u-margin-bottom-gutter"><span></span><div class="game-codes__notice-text"><p class="game-codes__notice-body">${x}</p></div></div>`, (x) => `<div class="notice u-m notice--important"><p>${x}</p></div>`]) {
    const h = bungkus(`${syarat}<br /><br />${taut}`);
    assert.deepEqual(saudaraDen(h), ["overkill-repotted"]);
    assert.deepEqual(parseDenNotice(h), { en: "To redeem codes in OVERKILL, you must: - Join the One-Shot community. - Like the game.", links: [{ label: "One-Shot", url: "https://www.roblox.com/communities/95076810/One-Shot#!/about" }], kind: "syarat" });
    assert.equal(parseDenNotice(bungkus(taut)), null);
    assert.equal(parseDenNotice(bungkus('This page is for Clothing Store Simulator by <a href="https://www.roblox.com/communities/1/x">MagicMarket</a>. <a href="https://robloxden.com/game-codes/clothing-store-simulator-2">Click here for codes for Clothing Store Simulator by BlueCoreStudio</a>.')), null);
  }
  assert.equal(parseDenNotice("<p>tanpa kotak</p>"), null);
  assert.deepEqual(saudaraDen("<p>tanpa kotak</p>"), []);
});

test("kode game lain dikenali dari sumbernya", () => {
  assert.ok(kodeSumberLain({ source: "Roblox Den", sources: ["Roblox Den"] }, "Roblox Den"));
  assert.ok(!kodeSumberLain({ sources: ["RoCodes.gg", "Roblox Den"] }, "Roblox Den"));
  assert.ok(!kodeSumberLain({ source: "RoCodes.gg" }, "Roblox Den"));
});

test("Roblox tak menjawab: putusan lama tentang halaman Den dipertahankan (Build an Army!, 21 Des 2026)", async () => {
  const lama = { universeId: 10777341527, placeId: 85665362410523, rootPlaceId: 85665362410523, denLain: 10569834961 };
  const o = { uid: 10777341527, uidRo: 10777341527, lama, placeDen: 124537469746086, sama: () => false, pemain: async () => ({}), resolveUniverse: async () => null };
  assert.deepEqual(await periksaDen(o), { uid: 10777341527, denLain: 10569834961, roLain: null });
  // Belum pernah diputus, atau game tersimpannya sudah lain: tetap tak mengubah apa pun.
  assert.equal((await periksaDen({ ...o, lama: { ...lama, denLain: undefined } })).denLain, null);
  assert.equal((await periksaDen({ ...o, lama: { ...lama, universeId: 5 } })).denLain, null);
  // Begitu Roblox menjawab bahwa halamannya memang milik game ini, putusan lamanya gugur.
  assert.equal((await periksaDen({ ...o, resolveUniverse: async () => 10777341527 })).denLain, null);
});

// Heist, 30 Des 2026: halaman Den milik "[❄️] Heist" (6355103076), identitas tersimpannya CAT HEIST.
const CAT = 10774770538, HEIST = 6355103076, TEMPAT_HEIST = 18758287008, TEMPAT_CAT = 89701210885295;
const lamaHeist = { universeId: CAT, rootPlaceId: TEMPAT_CAT, placeId: TEMPAT_HEIST };

test("Heist: begitu Roblox menjawab, halamannya kembali ke game yang kodenya kita pajang", async () => {
  const { resolve } = pencariTempat({ cari: async () => ({ uid: HEIST, pasti: true, batas: false }) });
  const r = await periksaDen({ uid: CAT, uidRo: undefined, lama: lamaHeist, placeDen: TEMPAT_HEIST, sama: beda, resolveUniverse: resolve, pemain: pemainDari({ [CAT]: 11164, [HEIST]: 298 }) });
  assert.deepEqual(r, { uid: HEIST, denLain: null, roLain: null });
});

test("ditolak karena batas laju: ditunggu lalu ditanyakan lagi, bukan dianggap tak ada masalah", async () => {
  let jam = 0, n = 0;
  const tidur = [];
  const { resolve } = pencariTempat({ kini: () => jam, jeda: async (ms) => { tidur.push(ms); jam += ms; }, cari: async () => (++n === 1 ? { uid: null, pasti: false, batas: true, tunggu: 43000 } : { uid: HEIST, pasti: true, batas: false }) });
  assert.equal(await resolve(TEMPAT_HEIST), HEIST);
  assert.deepEqual([n, tidur], [2, [43000]]);
  assert.equal(await resolve(String(TEMPAT_HEIST)), HEIST);
  assert.equal(n, 2, "jawabannya diingat");
});

test("yang sudah terbukti tak ditanyakan; ditolak terus tak menahan run selamanya; tempat hilang tak diulang", async () => {
  let jam = 0, n = 0;
  const p = pencariTempat({ kini: () => jam, jeda: async (ms) => { jam += ms; }, cari: async () => { n++; return { uid: null, pasti: false, batas: true, tunggu: 60000 }; } });
  p.kenalkan([[TEMPAT_HEIST, HEIST], [null, 5], [7, 0]]);
  assert.equal(await p.resolve(TEMPAT_HEIST), HEIST);
  assert.equal(n, 0);
  for (let i = 1; i <= 40; i++) assert.equal(await p.resolve(i), null);
  assert.ok(jam <= 5 * 60000, `menunggu ${jam / 1000} detik`);
  let h = 0;
  const q = pencariTempat({ cari: async () => { h++; return { uid: null, pasti: true, batas: false }; } });
  assert.equal(await q.resolve(9), null);
  assert.equal(h, 1);
});

test("CAT HEIST cocok dengan slug heist cuma sesudah satu kata dibuang → wajib diverifikasi", () => {
  assert.ok(candidateSlugs("CAT HEIST [Horror] [BETA]").includes("heist"));
  assert.ok(!slugUtuh("CAT HEIST [Horror] [BETA]").includes("heist"));
  // Nama utuh, dengan atau tanpa kata hiasan, tetap dianggap pasti.
  assert.ok(slugUtuh("[UPD] Blox Fruits").includes("blox-fruits"));
  assert.ok(slugUtuh("The New Heist").includes("heist"));
});

test("sesudah dipisah, CAT HEIST dapat alamat sendiri dan kode resminya tak masuk ke halaman heist", () => {
  const top = [{ name: "CAT HEIST [Horror] [BETA]", universeId: CAT, players: 11164 }];
  assert.deepEqual(calonRamai(top, { uidAda: new Set([CAT]), idAda: new Set(["heist"]) }).calon, []);
  assert.deepEqual(calonRamai(top, { uidAda: new Set([HEIST]), idAda: new Set(["heist"]) }).calon.map((c) => c.id), ["cat-heist"]);
  const kode = (g) => pesanManual().filter((p) => p.game === g).flatMap((p) => p.kode.map((k) => [k.code, k.reward]));
  assert.deepEqual(kode("cat-heist"), [["CATHEIST", "extra lives and cans"], ["THANKYOUFORPLAYING", "extra lives and cans"], ["20KCCU", null], ["CHRISTMASCANS", null], ["XMASLIVE", null], ["10KCCU", "a total of 500 CANS and 6 LIVES (10KCCU + 1MVISITS)"], ["1MVISITS", "a total of 500 CANS and 6 LIVES (10KCCU + 1MVISITS)"]]);
  assert.deepEqual(kode("heist"), []);
});
