// Kode aktif dari pengumuman Discord resmi (src/sources/discord-resmi.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { kodeDiscord } from "../src/sources/discord-resmi.mjs";

const NOW = Date.parse("2026-12-17T12:00:00Z");
const p = (id, game, waktu, kode, extra = {}) => ({ id, game, platform: "roblox", waktu, url: `https://discord.com/channels/1/2/${id}`, kode, ...extra });

test("kode aktif, masa berlaku lewat, pengumuman terlalu tua, dan Follow diabaikan", () => {
  const feed = { pesan: [
    p("1", "apl", "2026-12-16T00:01:00Z", [{ code: "CONTRACTQUEEN", reward: "50K gems, 500 crest tokens. LEVEL REQ: 25", endsAt: null }]),
    p("2", "apl", "2026-12-10T00:00:00Z", [{ code: "LEWATKODE", reward: null, endsAt: "2026-12-12T23:59:59Z" }]),
    p("3", "apl", "2026-10-01T00:00:00Z", [{ code: "TUAKODE", reward: null, endsAt: null }]),
    { id: "4", game: "apl", platform: "roblox", jenis: "follow", waktu: "2026-12-16T00:00:00Z", kode: [] },
  ] };
  const { aktif, mati } = kodeDiscord(feed, { platform: "roblox", now: NOW });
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
  const { aktif, mati } = kodeDiscord(feed, { platform: "roblox", now: NOW });
  assert.deepEqual(aktif.get("apl").map((k) => k.code), ["CONTRACTQUEEN"]);
  assert.deepEqual(aktif.get("lain").map((k) => k.code), ["TETAPHIDUP1"]);
  assert.deepEqual(mati.map((k) => k.code), ["JUSTICEFORCRYUX!"]);
});

test("platform dipisah; feed kosong aman", () => {
  const feed = { pesan: [{ ...p("1", "wos", "2026-12-16T03:45:00Z", [{ code: "4EmrNaz4a", reward: null, endsAt: "2026-12-20T23:59:59Z" }]), platform: "mobile" }] };
  assert.equal(kodeDiscord(feed, { platform: "roblox", now: NOW }).aktif.size, 0);
  assert.deepEqual(kodeDiscord(feed, { platform: "mobile", now: NOW }).aktif.get("wos").map((k) => [k.code, k.endsAt]), [["4EmrNaz4a", "2026-12-20T23:59:59Z"]]);
  assert.equal(kodeDiscord(null, { platform: "mobile", now: NOW }).aktif.size, 0);
});
