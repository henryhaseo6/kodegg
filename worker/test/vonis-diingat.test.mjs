// Vonis mati diingat: kode arsip yang dinyatakan mati oleh sumber X tidak hidup lagi pada
// run ketika X gagal ditarik, walau sumber lain masih memajangnya aktif. Kasus nyata
// 21 Des 2026: wiki gagal → 22 kode Honkai Impact 3rd (COETTFFR36, HONKAI23, …) dari
// daftar basi hoyo-codes tampil aktif lagi, lalu diarsip ulang dengan tanggal mati palsu.
import { test } from "node:test";
import assert from "node:assert/strict";

import { mergeWithPrevious } from "../src/archive.mjs";
import { fetchEditorial } from "../src/sources/editorial.mjs";
import { fetchWiki } from "../src/sources/wiki.mjs";

const NOW = "2026-12-21T12:00:00.000Z", MATI = "2026-10-25T21:01:40.666Z", DULU = "2026-07-17T04:37:46.948Z";
const arsip = (code, extra = {}) => ({ game: "hi3", code, source: "wiki", endsAt: null, status: "expired", expiredBy: "hilang", expiredAt: MATI, firstSeenAt: DULU, ...extra });
const dipajang = (code, extra = {}) => ({ game: "hi3", code, source: "hoyo-codes", sources: ["hoyo-codes"], status: "active", ...extra });
const vonis = (code, extra = {}) => ({ game: "hi3", code, source: "wiki", status: "expired", ...extra });
const jalan = (prevArsip, tarikan, { segar = [], mati = [], now = NOW, ...opsi } = {}) =>
  mergeWithPrevious(segar, mati, { active: [], archive: structuredClone(prevArsip) }, new Set(["hi3"]), now, { ci: true, tarikan: new Map(Object.entries(tarikan)), ...opsi });
const GAGAL = { "hi3:wiki": false, "hi3:hoyo-codes": true }, TERBACA = { "hi3:wiki": true, "hi3:hoyo-codes": true };
const kode = (l) => l.map((c) => c.code).sort();

test("sumber vonis gagal → kode tetap di arsip, alasan & tanggal matinya tak berubah", () => {
  // Entri lama belum punya `vonis`; run pertama yang wikinya terbaca mencatatnya.
  const r1 = jalan([arsip("HONKAI23")], TERBACA, { mati: [vonis("HONKAI23")] });
  assert.deepEqual(r1.archive[0].vonis, ["wiki"]);
  const r2 = jalan(r1.archive, GAGAL, { segar: [dipajang("HONKAI23")] });
  assert.equal(r2.active.length, 0);
  assert.deepEqual(kode(r2.tetapMati), ["HONKAI23"], "dilaporkan supaya terlihat di log");
  assert.equal(r2.newlyArchived, 0);
  assert.deepEqual(r2.archive, [arsip("HONKAI23", { vonis: ["wiki"] })]);
  // Gagal berturut-turut: vonisnya tetap diingat.
  const r3 = jalan(r2.archive, GAGAL, { segar: [dipajang("HONKAI23")] });
  assert.deepEqual([r3.active.length, r3.archive[0].vonis], [0, ["wiki"]]);
});

test("kapitalisasi beda antar sumber tetap dikenali sebagai kode yang sama", () => {
  const { active } = jalan([arsip("Honkai23", { vonis: ["wiki"] })], GAGAL, { segar: [dipajang("HONKAI23")] });
  assert.equal(active.length, 0);
});

test("sumber vonis terbaca dan tak lagi memvonis → kode hidup lagi seperti dulu", () => {
  const { active, archive, tetapMati } = jalan([arsip("HONKAI23", { vonis: ["wiki"] })], TERBACA, { segar: [dipajang("HONKAI23")] });
  assert.deepEqual([kode(active), archive.length, tetapMati.length], [["HONKAI23"], 0, 0]);
  assert.equal(active[0].firstSeenAt, DULU, "bukan kode baru: tak ada notifikasi");
  assert.equal(active[0].vonis, undefined);
});

test("vonis yang dicabut selagi tak ada yang memajang kodenya tidak diingat lagi", () => {
  const r1 = jalan([arsip("HONKAI23", { vonis: ["wiki"] })], TERBACA);
  assert.equal(r1.archive[0].vonis, undefined);
  assert.deepEqual(kode(jalan(r1.archive, GAGAL, { segar: [dipajang("HONKAI23")] }).active), ["HONKAI23"]);
});

test("Discord resmi mengumumkan ulang sesudah diarsip → hidup lagi walau sumber vonisnya gagal", () => {
  const segar = [dipajang("HONKAI23", { source: "Discord resmi", sources: ["Discord resmi", "hoyo-codes"] })];
  const umum = (waktu) => jalan([arsip("Honkai23", { vonis: ["wiki"] })], GAGAL, { segar, diumumkan: new Map([["hi3:honkai23", waktu]]) });
  assert.deepEqual(kode(umum("2026-12-20T10:00:00.000Z").active), ["HONKAI23"]);
  assert.equal(umum("2026-10-20T10:00:00.000Z").active.length, 0, "pengumuman sebelum kodenya diarsip bukan pengumuman ulang");
  assert.equal(jalan([arsip("Honkai23", { vonis: ["wiki"] })], GAGAL, { segar }).active.length, 0, "label sumbernya saja (dari pengumuman lama) tak cukup");
});

test("beberapa pemvonis: cukup satu yang gagal untuk menahan, dan hanya yang gagal yang diingat", () => {
  const { active, archive } = jalan([arsip("A1B2", { vonis: ["crimsonwitch", "wiki"] })], { ...GAGAL, "hi3:crimsonwitch": true }, { segar: [dipajang("A1B2")], mati: [vonis("LAIN", { source: "crimsonwitch" })] });
  assert.equal(active.length, 0);
  assert.deepEqual(archive.map((c) => [c.code, c.vonis]), [["A1B2", ["wiki"]], ["LAIN", ["crimsonwitch"]]]);
});

test("arsip editorial dikenali dari nama situsnya, bukan source 'editorial'", () => {
  const mati = [vonis("GG1", { source: "editorial", vonis: ["memuplay", "gameguide"] })];
  const r1 = jalan([], { "hi3:gameguide": true, "hi3:memuplay": true }, { mati });
  assert.deepEqual(r1.archive[0].vonis, ["gameguide", "memuplay"]);
  const segar = [dipajang("GG1", { source: "pocketgamer", sources: ["pocketgamer"] })];
  assert.equal(jalan(r1.archive, { "hi3:gameguide": false, "hi3:memuplay": true, "hi3:pocketgamer": true }, { segar }).active.length, 0);
  assert.equal(jalan(r1.archive, { "hi3:gameguide": true, "hi3:memuplay": true, "hi3:pocketgamer": false }, { segar }).active.length, 1, "pemajangnya yang gagal, bukan pemvonisnya");
});

test("mati karena masa berlaku: ditahan selama sumber tanggalnya gagal, kecuali ada tanggal baru", () => {
  const lewat = [arsip("LIVE1", { source: "crimsonwitch", sources: ["crimsonwitch", "hoyo-codes"], expiredBy: "endsAt", endsAt: MATI })];
  const gagal = { "hi3:crimsonwitch": false, "hi3:hoyo-codes": true };
  assert.equal(jalan(lewat, gagal, { segar: [dipajang("LIVE1")] }).active.length, 0);
  assert.equal(jalan(lewat, gagal, { segar: [dipajang("LIVE1", { endsAt: "2027-01-05T00:00:00.000Z" })] }).active.length, 1);
  assert.equal(jalan(lewat, { ...gagal, "hi3:crimsonwitch": true }, { segar: [dipajang("LIVE1")] }).active.length, 1);
});

test("bukan vonis: kuota yang diperkirakan habis, dan sumber yang sudah dicabut dari bot", () => {
  const { archive } = jalan([arsip("TUA1", { source: "redeem-code-tracker", vonis: ["redeem-code-tracker"] })], GAGAL, { mati: [vonis("KUOTA1", { source: "Discord resmi", expiredBy: "kuota" })] });
  assert.deepEqual(archive.map((c) => [c.code, c.vonis]), [["TUA1", undefined], ["KUOTA1", undefined]]);
});

test("nasib daftar mati bisa beda dari daftar aktifnya (tarikanVonis menang)", () => {
  const segar = [dipajang("HONKAI23")], prev = [arsip("HONKAI23", { vonis: ["wiki"] })];
  assert.equal(jalan(prev, TERBACA, { segar, tarikanVonis: new Map([["hi3:wiki", false]]) }).active.length, 0);
  assert.equal(jalan(prev, GAGAL, { segar, tarikanVonis: new Map([["hi3:wiki", true]]) }).active.length, 1);
  const olehWiki = [dipajang("HONKAI23", { source: "wiki", sources: ["wiki"] })];
  assert.equal(jalan(prev, TERBACA, { segar: olehWiki, tarikanVonis: new Map([["hi3:wiki", false]]) }).active.length, 1, "wikinya sendiri memajangnya aktif lagi");
});

test("tanpa opsi tarikan (jalur Roblox) tak ada yang berubah", () => {
  const prev = { active: [], archive: [arsip("HONKAI23", { vonis: ["wiki"] }), arsip("TETAP1", { vonis: ["wiki"] })] };
  const { active, archive } = mergeWithPrevious([dipajang("HONKAI23")], [vonis("BARU1")], prev, new Set(["hi3"]), NOW, {});
  assert.deepEqual(kode(active), ["HONKAI23"]);
  assert.deepEqual(archive.map((c) => [c.code, c.vonis]), [["TETAP1", ["wiki"]], ["BARU1", undefined]]);
});

// ── Modul sumber: siapa yang memvonis, dan apakah daftar matinya terbaca ──

async function denganFetch(isi, fn) {
  const asli = globalThis.fetch;
  globalThis.fetch = async (url) => {
    const v = isi(decodeURIComponent(String(url)));
    if (v === null) throw new TypeError("fetch failed");
    return new Response(typeof v === "string" ? v : JSON.stringify(v), { status: 200 });
  };
  try { return await fn(); } finally { globalThis.fetch = asli; }
}

test("editorial: tiap kode mati membawa nama situs yang memvonisnya; batal cross-check ≠ daftar matinya tak terbaca", async () => {
  const PG = "<ul><li><strong>HIDUP1</strong> - 5 gems</li></ul><h2>Expired codes</h2><ul><li><strong>MATI1</strong> - 5 gems</li><li><strong>MATI2</strong> - 5 gems</li></ul>";
  const GG = '<h2 id="active-codes"></h2><li class="rcp-row"><b class="rcp-code">HIDUP1</b></li><h2 id="expired-codes"></h2><span class="rcp-expired-code">MATI1</span>';
  const r = await denganFetch((u) => (u.includes("memuplay") ? null : u.includes("game.guide") ? GG : PG), () => fetchEditorial({ games: { afka: { name: "AFK Arena" } } }));
  assert.deepEqual(r.expiredItems.map((c) => [c.code, c.source, [...c.vonis].sort()]).sort(), [["MATI1", "editorial", ["gameguide", "pocketgamer"]], ["MATI2", "editorial", ["pocketgamer"]]]);
  assert.equal(r.tarikanVonis.get("afka:memuplay"), false);
  const batal = await denganFetch((u) => (u.includes("pocketgamer") ? PG : null), () => fetchEditorial({ games: { zzz: { name: "ZZZ" } } }));
  assert.equal(batal.tarikan.get("zzz:pocketgamer"), false, "daftar aktifnya tak dipakai");
  assert.deepEqual(Object.fromEntries(batal.tarikanVonis), { "zzz:game8": false, "zzz:pocketgamer": true });
});

test("wiki: halaman riwayat gagal dibuka → daftar matinya tak lengkap; halaman riwayat yang tak ada bukan kegagalan", async () => {
  const wt = "==Active Codes==\n{{Code Row|HIDUP1|G|Primogem*60|2026-12-01|indefinite}}\n";
  const tarik = (riwayat) => denganFetch((u) => (u.includes("prop=revisions") ? { query: { pages: { 1: { revisions: [{ timestamp: new Date().toISOString() }] } } } } : u.includes("/History") ? riwayat : { parse: { wikitext: { "*": wt } } }), () => fetchWiki({ games: { gi: { name: "Genshin Impact" } }, userAgent: "test" }));
  const putus = await tarik(null);
  assert.equal(putus.tarikan.get("gi:wiki"), true, "kode aktifnya tetap terbaca");
  assert.equal(putus.tarikanVonis.get("gi:wiki"), false);
  assert.equal((await tarik({ error: { code: "ratelimited" } })).tarikanVonis.get("gi:wiki"), false);
  assert.equal((await tarik({ error: { code: "missingtitle" } })).tarikanVonis.size, 0);
});
