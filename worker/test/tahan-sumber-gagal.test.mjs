// Kode yang SEMUA sumbernya gagal ditarik pada satu run ditahan aktif, walau gamenya
// ter-cover sumber lain. Kasus nyata 21 Des 2026: crimsonwitch gagal dibuka, wiki
// Infinity Nikki sukses → ±20 kode yang hanya dicatat crimsonwitch diarsip "hilang".
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { mergeWithPrevious } from "../src/archive.mjs";
import { gameBeku, isiIssue } from "../src/alarm-beku.mjs";
import { fetchCrimsonwitch } from "../src/sources/crimsonwitch.mjs";
import { fetchDiscordResmi } from "../src/sources/discord-resmi.mjs";
import { fetchEditorial } from "../src/sources/editorial.mjs";
import { fetchHoyo } from "../src/sources/hoyo.mjs";
import { fetchHoyolabCodes } from "../src/sources/hoyolab.mjs";
import { fetchTotWiki } from "../src/sources/totwiki.mjs";
import { fetchWiki } from "../src/sources/wiki.mjs";
import { fetchYoutube } from "../src/sources/youtube.mjs";
import { fetchZenlessCodes } from "../src/sources/zenlesscodes.mjs";

const NOW = "2026-12-21T12:00:00.000Z", LALU = "2026-12-21T11:00:00.000Z", DULU = "2026-12-10T00:00:00.000Z";
const kode = (code, sources, extra = {}) => ({ game: "nikki", code, source: sources[0], sources, endsAt: "2027-01-05T00:00:00.000Z", firstSeenAt: DULU, fetchedAt: LALU, ...extra });
/** Gamenya selalu ter-cover; yang diuji hanya nasib per sumber. */
const gabung = (prev, tarikan, { segar = [], mati = [] } = {}) =>
  mergeWithPrevious(segar, mati, { active: prev, archive: [] }, new Set(["nikki"]), NOW, { ci: true, tarikan: new Map(tarikan) });
const GAGAL = [["nikki:crimsonwitch", false], ["nikki:wiki", true]];

test("sumber tunggal gagal → kode ditahan aktif, tak jadi baru, waktu tarikan terakhir tetap", () => {
  const { active, archive, newlyArchived } = gabung([kode("NIKKI1", ["crimsonwitch"])], GAGAL);
  assert.equal(archive.length, 0);
  assert.equal(newlyArchived, 0);
  assert.equal(active.length, 1);
  assert.equal(active[0].stale, true);
  assert.equal(active[0].firstSeenAt, DULU, "firstSeenAt = sekarang akan memicu notifikasi & badge BARU");
  assert.equal(active[0].fetchedAt, LALU, "umur kebekuan dihitung dari tarikan sukses terakhir");
});

test("sumbernya pulih → kode segar lagi tanpa tanda stale, firstSeenAt tetap", () => {
  const { active } = gabung([kode("NIKKI1", ["crimsonwitch"], { stale: true })], [["nikki:crimsonwitch", true]], { segar: [{ game: "nikki", code: "NIKKI1", source: "crimsonwitch", sources: ["crimsonwitch"] }] });
  assert.equal(active[0].stale, undefined);
  assert.equal(active[0].firstSeenAt, DULU);
});

test("sumber tunggal sukses tapi kodenya hilang → diarsipkan 'hilang' seperti dulu", () => {
  const { active, archive } = gabung([kode("NIKKI1", ["crimsonwitch"])], [["nikki:crimsonwitch", true], ["nikki:wiki", true]]);
  assert.equal(active.length, 0);
  assert.equal(archive[0].expiredBy, "hilang");
  assert.equal(archive[0].expiredAt, NOW);
});

test("endsAt lewat → tetap diarsipkan walau sumbernya gagal", () => {
  const { active, archive } = gabung([kode("NIKKI1", ["crimsonwitch"], { endsAt: "2026-12-21T11:30:00.000Z" })], GAGAL);
  assert.equal(active.length, 0);
  assert.equal(archive[0].expiredBy, "endsAt");
  assert.equal(archive[0].expiredAt, "2026-12-21T11:30:00.000Z");
});

test("sumber lain memvonis mati → diarsipkan walau sumbernya sendiri gagal", () => {
  const { active, archive } = gabung([kode("Nikki1", ["crimsonwitch"])], GAGAL, { mati: [{ game: "nikki", code: "NIKKI1", status: "expired", source: "wiki", expiredBy: "sumber" }] });
  assert.equal(active.length, 0);
  assert.equal(archive[0].expiredBy, "sumber");
});

test("dua sumber: ditahan hanya bila tak satu pun terbaca; sumber pelengkap & yang dicabut tak ikut menentukan", () => {
  const { active, archive } = gabung([
    kode("SATUTERBACA", ["crimsonwitch", "wiki"]),
    kode("DUAGAGAL", ["crimsonwitch", "game8"]),
    kode("DISCORDLAMA", ["crimsonwitch", "Discord resmi"]),
    kode("DICABUT", ["redeem-code-tracker"]),
    { ...kode("TANPADAFTAR", ["crimsonwitch"]), sources: undefined },
  ], [...GAGAL, ["nikki:game8", false]]);
  assert.deepEqual(active.map((c) => c.code).sort(), ["DISCORDLAMA", "DUAGAGAL", "TANPADAFTAR"]);
  assert.deepEqual(archive.map((c) => c.code).sort(), ["DICABUT", "SATUTERBACA"]);
});

test("kegagalan di satu game tak menahan kode game lain dari sumber yang sama", () => {
  const { active, archive } = mergeWithPrevious([], [], { active: [kode("A", ["crimsonwitch"]), kode("B", ["crimsonwitch"], { game: "gi" })], archive: [] }, new Set(["nikki", "gi"]), NOW, { ci: true, tarikan: new Map([["nikki:crimsonwitch", false], ["gi:crimsonwitch", true]]) });
  assert.deepEqual([active.map((c) => c.code), archive.map((c) => c.code)], [["A"], ["B"]]);
});

test("tanpa opsi tarikan (jalur Roblox) tak ada yang berubah", () => {
  const { active, archive } = mergeWithPrevious([], [], { active: [kode("A", ["Roblox Den"])], archive: [] }, new Set(["nikki"]), NOW, {});
  assert.deepEqual([active.length, archive[0].expiredBy], [0, "hilang"]);
});

// ── Tiap modul sumber melapor `tarikan` dengan NAMA yang sama persis dengan `source` itemnya ──

/** fetch tiruan: `isi(url)` → string/objek = 200, null = jaringan gagal. */
async function denganFetch(isi, fn) {
  const asli = globalThis.fetch;
  globalThis.fetch = async (url) => {
    const v = isi(String(url));
    if (v === null) throw new TypeError("fetch failed");
    return new Response(typeof v === "string" ? v : JSON.stringify(v), { status: 200 });
  };
  try { return await fn(); } finally { globalThis.fetch = asli; }
}
const games = (...id) => Object.fromEntries(id.map((x) => [x, { name: x }]));
const putus = () => null;

test("sumber tunggal per game: gagal → false", async () => {
  await denganFetch(putus, async () => {
    const o = { games: games("nikki", "zzz", "hi3", "tot"), userAgent: "test" };
    assert.equal((await fetchCrimsonwitch(o)).tarikan.get("nikki:crimsonwitch"), false);
    assert.equal((await fetchWiki(o)).tarikan.get("nikki:wiki"), false);
    assert.equal((await fetchZenlessCodes(o)).tarikan.get("zzz:zenlesscodes.com"), false);
    assert.equal((await fetchYoutube(o)).tarikan.get("hi3:YouTube"), false);
    assert.equal((await fetchHoyolabCodes(o)).tarikan.get("zzz:HoYoLAB"), false);
    const tot = await fetchTotWiki(o);
    assert.equal(tot.tarikan.get("tot:tot.wiki"), false, "Wayback gagal: dataset manual tak bisa menilai kode lain");
    assert.ok(tot.covered.has("tot"));
  });
});

test("sumber tunggal per game: terbaca → true; YouTube terbaca tak dicatat (videonya cuma lewat umur)", async () => {
  const rsc = String.raw`{\"id\":1,\"code\":\"NIKKI1\",\"added\":\"2026-01-01T00:00:00+00:00\",\"start_date\":null,\"expires\":null,\"rewards\":[],\"region_locked\":null}`;
  const cw = await denganFetch(() => rsc, () => fetchCrimsonwitch({ games: games("nikki"), userAgent: "test" }));
  assert.equal(cw.tarikan.get(`nikki:${cw.items[0].source}`), true);
  const zc = await denganFetch(() => ({ codes: [{ code: "ZENLESSGIFT", rewards: "Polychrome ×50", status: "active" }] }), () => fetchZenlessCodes({ games: games("zzz"), userAgent: "test" }));
  assert.equal(zc.tarikan.get(`zzz:${zc.items[0].source}`), true);
  const yt = await denganFetch(() => "<feed><entry></entry></feed>", () => fetchYoutube({ games: games("hi3"), userAgent: "test" }));
  assert.equal(yt.failed, 0);
  assert.equal(yt.tarikan.size, 0);
});

test("API HoYo: dicatat per penyedia, dengan label yang dipakai itemnya", async () => {
  const r = await denganFetch((u) => (u.includes("seria") ? null : { active: [{ code: "AAA1", rewards: ["Mora x1"] }] }), () => fetchHoyo({ userAgent: "test" }));
  assert.equal(r.tarikan.get("gi:hoyo-codes"), false);
  assert.equal(r.tarikan.get(`gi:${r.items.find((c) => c.game === "gi").source}`), true);
  assert.equal(r.tarikan.has("hi3:ennead.cc"), false, "ennead memang tak punya HI3");
});

const PG = "<ul><li><strong>HIDUP1</strong> - 5 gems</li></ul><h2>Expired codes</h2><ul><li><strong>MATI1</strong> - 5 gems</li></ul>";

test("editorial: dicatat per situs; kode Companions ikut nasib halaman AFK Arena", async () => {
  const gg = '<h2 id="active-codes"></h2><li class="rcp-row"><b class="rcp-code">HIDUP1</b></li>';
  const r = await denganFetch((u) => (u.includes("memuplay") ? null : u.includes("game.guide") ? gg : PG), () => fetchEditorial({ games: games("afka", "afkac") }));
  assert.ok(r.covered.has("afka"));
  assert.deepEqual(Object.fromEntries(r.tarikan), {
    "afka:gameguide": true, "afka:pocketgamer": true, "afka:memuplay": false,
    "afkac:gameguide": true, "afkac:pocketgamer": true, "afkac:memuplay": false,
  });
});

test("editorial: cross-check batal → semua situsnya dihitung gagal, tapi vonis mati situs yang terbaca tetap berlaku", async () => {
  const r = await denganFetch((u) => (u.includes("pocketgamer") ? PG : null), () => fetchEditorial({ games: games("zzz") }));
  assert.equal(r.covered.size, 0);
  assert.equal(r.items.length, 0, "satu situs saja tak boleh menegaskan kode aktif");
  assert.deepEqual(Object.fromEntries(r.tarikan), { "zzz:game8": false, "zzz:pocketgamer": false });
  assert.deepEqual([...r.expired], ["zzz:MATI1"]);
  const kosong = await denganFetch(putus, () => fetchEditorial({ games: games("zzz") }));
  assert.deepEqual([kosong.expiredItems.length, kosong.failed], [0, 1]);
});

test("Discord resmi: feed tak terbaca → gagal di semua game; terbaca → hanya dicatat untuk game yang sumbernya cuma Discord", async () => {
  const dir = await mkdtemp(join(tmpdir(), "kodegg-tahan-")), feedPath = join(dir, "feed.json");
  const g = { tlon: { name: "TLoN", codeSource: "discord" }, tot: { name: "ToT" } };
  const rusak = await fetchDiscordResmi({ games: g, feedPath, votePath: null });
  assert.deepEqual([rusak.tarikan.get("tot:Discord resmi"), rusak.tarikan.get("tlon:Discord komunitas"), rusak.covered.size], [false, false, 0]);
  await writeFile(feedPath, JSON.stringify({ pesan: [{ id: "1", platform: "mobile", game: "tlon", waktu: NOW, kode: [] }] }));
  const baik = await fetchDiscordResmi({ games: g, feedPath, votePath: null });
  assert.deepEqual(Object.fromEntries(baik.tarikan), { "tlon:Discord resmi": true });
});

test("alarm beku menyebut sumber yang gagal, bukan seluruh game, saat hanya sebagian kode tertahan", () => {
  const codes = { active: [kode("A", ["crimsonwitch"], { stale: true, fetchedAt: "2026-12-18T00:00:00.000Z" }), kode("B", ["wiki"], { fetchedAt: NOW })] };
  const beku = gameBeku(codes, { now: Date.parse(NOW), nama: { nikki: "Infinity Nikki" } });
  assert.deepEqual(beku.map((g) => [g.game, g.kode, g.asal]), [["nikki", 1, ["crimsonwitch"]]]);
  assert.match(isiIssue(beku), /\| Infinity Nikki \(`nikki`\) \| crimsonwitch \|/);
});
