// Deskripsi hasil pencarian (lib/deskripsi-meta.mjs) & tautan bawah halaman game Roblox.
import { test } from "node:test";
import assert from "node:assert/strict";
import { deskripsiKode, kodeContoh, MAKS_DESKRIPSI } from "../src/lib/deskripsi-meta.mjs";
import { loadRobloxCatalog, loadRobloxTautan, kodeTerbaruPerGame } from "../src/lib/roblox.mjs";

const ms = Date.parse("2026-12-18T05:00:00Z");
const d = (o) => deskripsiKode({ lang: "en", nama: "Exoria", roblox: true, aktif: 12, now: ms + 864e5, ...o });

test("isi fakta halaman, tanpa menyebut situs lain", () => {
  const o = { resmi: 4, arsip: 33, terbaru: { code: "GUILDUPDATE", ms } };
  assert.equal(d(o), "12 active Exoria (Roblox) codes (newest: GUILDUPDATE, 18 Dec), 4 from the developer. Checked hourly; expired codes are archived.");
  assert.equal(d({ ...o, lang: "id" }), "12 kode Exoria (Roblox) aktif (terbaru: GUILDUPDATE, 18 Des), 4 dari developer. Dicek tiap jam, kode mati diarsipkan.");
  assert.equal(d({ aktif: 1, resmi: 1, terbaru: { code: "SEASON1", reward: "Free Coins", ms } }), "1 active Exoria (Roblox) code (newest: SEASON1 for Free Coins, 18 Dec), straight from the developer. Checked hourly; expired codes are archived.");
  assert.equal(d({ roblox: false, redeem: true, lang: "id", aktif: 3 }), "3 kode redeem Exoria aktif. Salin kodenya dan ikuti langkah menukarnya. Dicek tiap jam, kode mati diarsipkan.");
});

test("tanpa kode aktif, tanpa kode bertanggal, dan game yang hilang", () => {
  assert.equal(d({ aktif: 0, arsip: 1 }), "No active Exoria (Roblox) codes right now. See 1 expired code in the archive and how to redeem new ones when they come out. Checked every hour.");
  assert.equal(d({ arsip: 5 }), "12 active Exoria (Roblox) codes. Copy a code and follow the steps to redeem it. Checked hourly; expired codes are archived."); // expired tak disebut bila ada yang aktif
  // Kode terbarunya sudah lama → tak disebut.
  assert.equal(d({ terbaru: { code: "LAMA", ms: ms - 120 * 864e5 } }), "12 active Exoria (Roblox) codes. Copy a code and follow the steps to redeem it. Checked hourly; expired codes are archived.");
  assert.match(d({ hilang: true, aktif: 0, arsip: 9 }), /no longer available on Roblox/);
});

test("Discord resminya masuk feed: kecepatannya disebut; isi halaman tetap didahulukan", () => {
  const o = { resmi: 4, terbaru: { code: "GUILDUPDATE", ms }, discord: true };
  assert.equal(d(o), "12 active Exoria (Roblox) codes (newest: GUILDUPDATE, 18 Dec), 4 from the developer. Official Discord codes usually show up within 15 minutes.");
  assert.equal(d({ ...o, lang: "id" }), "12 kode Exoria (Roblox) aktif (terbaru: GUILDUPDATE, 18 Des), 4 dari developer. Kode Discord resmi biasanya tampil dalam 15 menit.");
  assert.equal(d({ aktif: 0, arsip: 3, discord: true, lang: "id" }), "Belum ada kode Exoria (Roblox) yang aktif sekarang. Lihat 3 kode kedaluwarsa di arsip. Kode Discord resmi biasanya tampil dalam 15 menit.");
  // Tanpa Discord dan tanpa kode aktif: arsip sudah disebut, penutupnya cukup "Dicek tiap jam."
  assert.equal(d({ aktif: 0, arsip: 3, lang: "id" }), "Belum ada kode Exoria (Roblox) yang aktif sekarang. Lihat 3 kode kedaluwarsa di arsip dan cara menukar kode baru begitu dirilis. Dicek tiap jam.");
  // Isi panjang: hadiah kode terbaru tetap tampil, penutupnya yang dipendekkan.
  const panjang = d({ ...o, nama: "Exoria Legends Remastered", terbaru: { code: "WINTERUPDATE2026", reward: "Free Winter Crate x5", ms } });
  assert.ok([...panjang].length <= MAKS_DESKRIPSI, panjang);
  assert.match(panjang, /Free Winter Crate x5/);
  assert.match(panjang, /Checked every hour\.$/);
});

test("sisa tempat diisi kode lain dan ajakan menukar, jadi deskripsinya tak terlalu pendek (Bing, 26 Des 2026)", () => {
  const contoh = [{ code: "RELEASE", reward: "Cash" }, { code: "SORRY", reward: null }];
  assert.equal(d({ aktif: 2, contoh }), "2 active Exoria (Roblox) codes: RELEASE (Cash) and SORRY. Copy a code and follow the steps to redeem it. Checked hourly; expired codes are archived.");
  assert.match(d({ aktif: 5, contoh, lang: "id" }), /^5 kode Exoria \(Roblox\) aktif, di antaranya RELEASE \(Cash\) dan SORRY\. /);
  assert.match(d({ aktif: 9, contoh: [{ code: "RELEASE" }, { code: "SORRYFORDELAY" }, { code: "THANKSFOR1MVISITS" }], terbaru: { code: "RELEASE", ms } }), /\(newest: RELEASE, 18 Dec\)\. Also active: SORRYFORDELAY and THANKSFOR1MVISITS\. /);
  assert.match(d({ aktif: 9, resmi: 1, contoh: [{ code: "SORRYFORDELAY" }, { code: "THANKSFOR1MVISITS" }] }), /, 1 from the developer\. The list includes SORRYFORDELAY and THANKSFOR1MVISITS\. /);
  for (const lang of ["id", "en"]) for (const o of [{}, { contoh }, { aktif: 0, arsip: 4 }, { hilang: true, arsip: 4 }]) assert.ok(d({ lang, nama: "Keys", ...o }).length >= 105, d({ lang, nama: "Keys", ...o }));
});

test("kode yang diragukan atau butuh tautan kredit tak disebut", () => {
  const k = [{ code: "A", reward: "x".repeat(40) }, { code: "B", check: true }, { code: "C", srcCheck: true }, { code: "D", cekKuota: true }, { code: "E", source: "kingshotredeem" }, { code: "CHESTS!" }];
  assert.deepEqual(kodeContoh(k, (c) => c.source === "kingshotredeem"), [{ code: "A", reward: null }]);
});

test("nama & kode sepanjang apa pun tetap muat, nama game tak pernah hilang", () => {
  const nama = "Sangat Panjang ".repeat(5).trim();
  for (const lang of ["id", "en"]) {
    const t = d({ lang, nama, resmi: 4, arsip: 33, terbaru: { code: "K".repeat(60), reward: "x".repeat(40), ms } });
    assert.ok([...t].length <= MAKS_DESKRIPSI, t);
    assert.ok(t.includes(nama));
  }
});

test("tautan: tak menaut diri sendiri, tak dobel, hanya halaman yang diindeks, terbaru dulu", async () => {
  const katalog = new Map((await loadRobloxCatalog()).map((g) => [g.id, g]));
  const terbaru = await kodeTerbaruPerGame();
  const ramai = [...katalog.values()].sort((a, b) => b.players - a.players)[0].id;
  for (const id of [ramai, terbaru.keys().next().value, "tak-ada"]) {
    const { baru, populer } = await loadRobloxTautan(id, ["fisch"]);
    const semua = [...baru, ...populer].map((g) => g.id);
    assert.ok(!semua.includes(id) && !semua.includes("fisch"));
    assert.equal(new Set(semua).size, semua.length);
    assert.equal(populer.length, 12);
    for (const g of semua) assert.ok(katalog.get(g).indexable && !katalog.get(g).hilang, g);
    for (let i = 1; i < baru.length; i++) assert.ok(baru[i - 1].ms >= baru[i].ms);
  }
});

test("nama lain kode redeem (NIKKE: CD Key) ikut ditulis, game lain tidak berubah", () => {
  const o = { nama: "NIKKE", roblox: false, redeem: true };
  assert.match(d({ ...o, lang: "id", sebutan: "CD Key" }), /^\d+ kode redeem \(CD Key\) NIKKE aktif/);
  assert.match(d({ ...o, lang: "en", aktif: 2, sebutan: "CD Key" }), /^2 active NIKKE redeem codes \(CD Keys\)/);
  assert.match(d({ ...o, lang: "en", aktif: 1, sebutan: "CD Key" }), /^1 active NIKKE redeem code \(CD Key\)/);
  assert.ok(!d({ ...o, lang: "id" }).includes("CD Key"));
});
