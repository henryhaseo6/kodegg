// Aturan noindex halaman game Roblox (robloxIndexable, src/lib/roblox.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { robloxIndexable } from "../src/lib/roblox.mjs";

const now = Date.parse("2026-12-16T00:00:00Z");
const lama = now - 60 * 864e5; // kode terakhir mati 60 hari lalu
const baru = now - 5 * 864e5;

test("game ramai tanpa kode tetap diindeks (Adopt Me)", () => {
  assert.equal(robloxIndexable({ activeCount: 0, hilang: false, lastDeathMs: lama, players: 343828 }, now), true);
});

test("game sepi yang kodenya lama mati di-noindex; yang baru kosong belum", () => {
  assert.equal(robloxIndexable({ activeCount: 0, hilang: false, lastDeathMs: lama, players: 400 }, now), false);
  assert.equal(robloxIndexable({ activeCount: 0, hilang: false, lastDeathMs: baru, players: 400 }, now), true);
  assert.equal(robloxIndexable({ activeCount: 0, hilang: false, lastDeathMs: lama }, now), false, "pemain tak diketahui = sepi");
});

test("game yang dihapus dari Roblox selalu noindex, seramai apa pun dulu", () => {
  assert.equal(robloxIndexable({ activeCount: 3, hilang: true, lastDeathMs: 0, players: 50000 }, now), false);
});
