// Kode yang kata developernya "Does not expire" tampil sebagai kode resmi walau pengumumannya sudah lebih dari 30 hari dan
// situs lain mencatatnya kedaluwarsa, dan tidak ikut tertulis di arsip halaman yang sama (Mighty Omega, 29 Des 2026).
import test from "node:test";
import assert from "node:assert/strict";
import { loadRobloxGame } from "../src/lib/roblox.mjs";

test("Mighty Omega: kode TP tampil, urut dari syarat terendah, dan tidak dobel di arsip", async () => {
  const g = await loadRobloxGame("mighty-omega");
  const tp = (L) => L.map((k) => k.code).filter((k) => /^\d+tp$/i.test(k));
  assert.deepEqual(tp(g.resmi), ["100tp", "250tp", "500tp"]);
  assert.deepEqual(tp(g.archive), []);
  assert.ok(g.archive.some((k) => k.code === "aegiomon"));
  assert.ok(!g.active.some((k) => k.code === "aegiomon"));
});
