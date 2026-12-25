import { test } from "node:test";
import assert from "node:assert/strict";
import { mungkinHabis } from "../src/lib/mungkin-habis.mjs";
import { loadRobloxGame, loadRobloxHome } from "../src/lib/roblox.mjs";

test("mungkinHabis: kode lama berlabel, dan lepas kalau diumumkan lagi", () => {
  const g = "skibidi-tower-defense";
  assert.equal(mungkinHabis(g, "SORRY", "2025-12-21T18:26:23Z"), true);
  assert.equal(mungkinHabis(g, "FOLLOWSTRAIN"), true);
  assert.equal(mungkinHabis(g, "SORRY", "2026-12-31T18:00:00Z"), false);
  assert.equal(mungkinHabis(g, "superbased", "2026-12-25T05:52:04Z"), false);
  assert.equal(mungkinHabis("fisch", "SORRY"), false);
});

test("Skibidi Tower Defense: kode lama MUNGKIN HABIS, tak dihitung terverifikasi, dan tak masuk beranda", async () => {
  const g = await loadRobloxGame("skibidi-tower-defense");
  const semua = [...g.resmi, ...g.lain], lama = semua.filter((c) => mungkinHabis(g.id, c.code, c.date));
  for (const c of lama) assert.equal(c.cekKuota, true, c.code);
  assert.ok(g.verifiedCount <= semua.length - lama.length);
  const { top } = await loadRobloxHome(0);
  for (const c of lama) assert.ok(!top.some((t) => t.game === g.id && t.code === c.code), c.code);
});
