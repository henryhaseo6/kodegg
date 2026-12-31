// Kode like otomatis (KODE_LIKE) yang sudah tergantikan, dilihat dari halaman gamenya: keluar dari daftar aktif, masuk
// arsip, dan tak diterima jalur video. Data mini meniru Blind But Dangerous, 31 Des 2026: Den masih mencatat 32klikes.
import test from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pembacaHalaman, samakanKode } from "../../worker/video/halaman-game.mjs";
import { kodeLikeTampil } from "../src/lib/kode-like.mjs";

const G = "blind-but-dangerous", S = "survive-dr-doom", waktu = new Date().toISOString();
const dir = mkdtempSync(join(tmpdir(), "kode-like-"));
const tulis = (f, isi) => writeFileSync(join(dir, f), JSON.stringify(isi));
const den = (game, code, reward = null) => ({ game, code, reward, source: "Roblox Den", sources: ["Roblox Den"], date: null, verified: false, firstSeenAt: waktu, fetchedAt: waktu });
mkdirSync(join(dir, "roblox-deskripsi"));
tulis("roblox-codes.json", {
  updatedAt: waktu, games: { [G]: { name: "Blind But Dangerous", slug: G }, [S]: { name: "Survive Dr Doom", slug: S } }, archive: [],
  active: [den(G, "32klikes", "300 Tix"), den(G, "33klikes", "300 Tix"), den(G, "XMASUPDATE", "1K Tix"), den(S, "3KLIKES")],
});
tulis("like-roblox.json", { v: 1, game: { [G]: { like: 33119, waktu }, [S]: { like: 19399, waktu } } });
tulis("discord-feed.json", { pesan: [] });
// 31500LIKES cuma tertulis di deskripsi gamenya, tak dicatat sumber mana pun.
tulis("roblox-deskripsi/kode-ai.json", { hasil: { [G]: { kode: [{ kode: "31500LIKES", hadiah: "300 Tix", sejak: waktu }] } } });
tulis("roblox-deskripsi/terkini.json", { game: { [G]: { teks: "Code: 31500LIKES", sejak: waktu } } });
process.env.KODEGG_ROBLOX = join(dir, "roblox-codes.json");
process.env.KODEGG_LIKE = join(dir, "like-roblox.json");
const { loadRobloxGame } = await import("../src/lib/roblox.mjs");
const g = await loadRobloxGame(G), aktif = [...g.resmi, ...g.lain].map((c) => c.code);

test("kode like yang sudah tergantikan pindah ke arsip bersama hadiah dan sumbernya", () => {
  assert.deepEqual(aktif.filter((k) => /likes$/i.test(k)), ["33klikes"]);
  assert.ok(aktif.includes("XMASUPDATE"));
  const arsip = new Map(g.archive.map((c) => [c.code, c])), k = arsip.get("32klikes");
  assert.deepEqual([k.reward, k.status, k.sources, k.expiredAt], ["300 Tix", "expired", ["Roblox Den"], null]); // jam matinya tak tercatat
  assert.ok(arsip.has("31500LIKES"), "yang cuma ada di deskripsi pun tak hilang");
  assert.equal(arsip.size, g.archive.length, "arsip tanpa kode dobel");
});

test("kode like yang sudah tergantikan tak masuk video", async () => {
  const hal = await (await pembacaHalaman(dir))(G);
  assert.equal(hal.cari("32klikes").nasib, "mati");
  assert.ok(!hal.tampil.some((c) => c.code === "32klikes"));
  assert.deepEqual(samakanKode([{ code: "32klikes" }, { code: "31500LIKES" }, { code: "33klikes" }], hal).map((c) => c.code), ["33klikes"]);
});

test("kotak kode like tetap menulis yang berlaku, dan diam bila kodenya sudah ada di daftar aktif", () => {
  const catatan = { like: 33119, waktu };
  assert.equal(kodeLikeTampil(G, catatan, [{ code: "XMASUPDATE" }]).kode, "33KLIKES");
  assert.equal(kodeLikeTampil(G, catatan, aktif.map((code) => ({ code }))), null);
});

test("Survive Dr Doom tetap diputuskan pengumuman resminya, bukan jumlah like saja", async () => {
  const s = await loadRobloxGame(S);
  assert.deepEqual([...s.resmi, ...s.lain].map((c) => c.code).filter((k) => k === "3KLIKES"), ["3KLIKES"]);
});
