// Kode aktif dari pengumuman Discord resmi (src/sources/discord-resmi.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { kodeDiscord } from "../src/sources/discord-resmi.mjs";
import { pesanManual } from "../src/pengumuman-manual.mjs";

const NOW = Date.parse("2026-12-17T12:00:00Z");
const p = (id, game, waktu, kode, extra = {}) => ({ id, game, platform: "roblox", waktu, url: `https://discord.com/channels/1/2/${id}`, kode, ...extra });

test("kode aktif, masa berlaku lewat, pengumuman terlalu tua, dan Follow diabaikan", () => {
  const feed = { pesan: [
    p("1", "apl", "2026-12-16T00:01:00Z", [{ code: "CONTRACTQUEEN", reward: "50K gems, 500 crest tokens. LEVEL REQ: 25", endsAt: null }]),
    p("2", "apl", "2026-12-10T00:00:00Z", [{ code: "LEWATKODE", reward: null, endsAt: "2026-12-12T23:59:59Z" }]),
    p("3", "apl", "2026-10-01T00:00:00Z", [{ code: "TUAKODE", reward: null, endsAt: null }]),
    { id: "4", game: "apl", platform: "roblox", jenis: "follow", waktu: "2026-12-16T00:00:00Z", kode: [] },
  ] };
  const { aktif, mati } = kodeDiscord(feed, { platform: "roblox", now: NOW, manual: [] });
  assert.deepEqual(aktif.get("apl").map((k) => [k.code, k.reward, k.url]), [["CONTRACTQUEEN", "50K gems, 500 crest tokens. LEVEL REQ: 25", "https://discord.com/channels/1/2/1"]]);
  assert.deepEqual(mati.map((k) => k.code), ["LEWATKODE"]);
});

test("'old codes expired' mematikan kode Discord game itu dari pengumuman sebelumnya", () => {
  const feed = { pesan: [
    p("1", "apl", "2026-12-02T00:00:00Z", [{ code: "JUSTICEFORCRYUX!", reward: "100,000 gems", endsAt: null }]),
    p("2", "apl", "2026-12-06T12:40:00Z", [], { semuaLamaMati: true }),
    p("3", "apl", "2026-12-16T00:01:00Z", [{ code: "CONTRACTQUEEN", reward: null, endsAt: null }]),
    p("4", "lain", "2026-12-02T00:00:00Z", [{ code: "TETAPHIDUP1", reward: null, endsAt: null }]),
  ] };
  const { aktif, mati } = kodeDiscord(feed, { platform: "roblox", now: NOW, manual: [] });
  assert.deepEqual(aktif.get("apl").map((k) => k.code), ["CONTRACTQUEEN"]);
  assert.deepEqual(aktif.get("lain").map((k) => k.code), ["TETAPHIDUP1"]);
  assert.deepEqual(mati.map((k) => k.code), ["JUSTICEFORCRYUX!"]);
});

test("platform dipisah; feed kosong aman", () => {
  const feed = { pesan: [{ ...p("1", "wos", "2026-12-16T03:45:00Z", [{ code: "4EmrNaz4a", reward: null, endsAt: "2026-12-20T23:59:59Z" }]), platform: "mobile" }] };
  assert.equal(kodeDiscord(feed, { platform: "roblox", now: NOW, manual: [] }).aktif.size, 0);
  assert.deepEqual(kodeDiscord(feed, { platform: "mobile", now: NOW, manual: [] }).aktif.get("wos").map((k) => [k.code, k.endsAt]), [["4EmrNaz4a", "2026-12-20T23:59:59Z"]]);
  assert.equal(kodeDiscord(null, { platform: "mobile", now: NOW, manual: [] }).aktif.size, 0);
});

test("pengumuman manual: dibaca pembaca yang sama, tautan jatuh ke undangan server resmi", () => {
  const m = pesanManual([
    { game: "anime-pixel-legends", platform: "roblox", waktu: "2026-12-06T08:40:00Z", server: "Anime Pixel Legends #codes", url: null, teks: "Old codes are expired @everyone" },
    { game: "anime-pixel-legends", platform: "roblox", waktu: "2026-12-16T00:01:00Z", server: "Anime Pixel Legends #codes", url: null, teks: "CONTRACTQUEEN - 50K gems, 500 crest tokens. LEVEL REQ: 25" },
  ]);
  assert.equal(m[0].semuaLamaMati, true);
  assert.equal(m[1].url, "https://discord.gg/zdR76HZvra");
  const { aktif } = kodeDiscord({ pesan: [] }, { platform: "roblox", now: NOW, manual: m });
  assert.deepEqual(aktif.get("anime-pixel-legends").map((k) => [k.code, k.reward]), [["CONTRACTQUEEN", "50K gems, 500 crest tokens. LEVEL REQ: 25"]]);
});

test("daftar manual bawaan: CONTRACTQUEEN aktif; 4EmrNaz4a mati setelah 20 Des 23:59 UTC", () => {
  assert.ok(kodeDiscord({ pesan: [] }, { platform: "roblox", now: NOW }).aktif.get("anime-pixel-legends").some((k) => k.code === "CONTRACTQUEEN"));
  assert.ok(kodeDiscord({ pesan: [] }, { platform: "mobile", now: NOW }).aktif.get("wos").some((k) => k.code === "4EmrNaz4a"));
  const nanti = kodeDiscord({ pesan: [] }, { platform: "mobile", now: Date.parse("2026-12-21T01:00:00Z") });
  assert.ok(!(nanti.aktif.get("wos") ?? []).some((k) => k.code === "4EmrNaz4a"));
  assert.ok(nanti.mati.some((k) => k.code === "4EmrNaz4a"));
});

test("pengumuman >30 hari masuk `lama` (hanya konfirmasi), bukan `aktif`", async () => {
  const { perkayaLama } = await import("../src/sources/discord-resmi.mjs");
  const feed = { pesan: [{ ...p("1", "fish", "2026-09-06T00:58:44Z", [{ code: "ELEMENTAL26", reward: null, endsAt: null }]) }, { ...p("2", "wos", "2026-09-01T00:00:00Z", [{ code: "LAMAWOS1", reward: "100 gems", endsAt: null }]), platform: "mobile" }] };
  const r = kodeDiscord(feed, { platform: "roblox", now: NOW, manual: [] });
  assert.equal(r.aktif.size, 0);
  assert.deepEqual(r.lama.get("fish").map((k) => k.code), ["ELEMENTAL26"]);
  const lamaMobile = [...kodeDiscord(feed, { platform: "mobile", now: NOW, manual: [] }).lama.values()].flat();
  const items = [{ game: "wos", code: "lamawos1", sources: ["memuplay"], reward: null }, { game: "wos", code: "LAIN", sources: ["memuplay"] }];
  assert.equal(perkayaLama(items, lamaMobile), 1);
  assert.deepEqual(items[0], { game: "wos", code: "lamawos1", sources: ["memuplay", "Discord resmi"], sourceUrls: { "Discord resmi": "https://discord.com/channels/1/2/2" }, reward: "100 gems" });
  assert.deepEqual(items[1].sources, ["memuplay"]);
});

test("AoTR manual: kode permanen (WZINS, TERRA70K) tak divonis mati; kode berbatas waktu di pengumuman yang sama mati", () => {
  const aotr = pesanManual().filter((p) => p.game === "attack-on-titan-revolution");
  const { aktif, lama, mati } = kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse("2026-12-17T12:00:00Z"), manual: aotr });
  const nama = (d) => d.map((k) => k.code).sort();
  assert.deepEqual(nama(mati), ["LIKES1M300K", "VISITS1B", "VISITS800M"]);
  assert.deepEqual(nama(lama.get("attack-on-titan-revolution") ?? []), ["TERRA70K", "WZINS"]);
  assert.ok((lama.get("attack-on-titan-revolution") ?? []).every((k) => k.permanen && k.endsAt === null));
  assert.deepEqual(nama(aktif.get("attack-on-titan-revolution") ?? []), ["LIKES1M500K"]);
});
