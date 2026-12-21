// Situs editorial yang dibaca bot (src/sources/roblox-crosscheck.mjs).
import test from "node:test";
import assert from "node:assert/strict";
import { crossCheckActive, SITUS_CEK, situsMasihDibaca } from "../src/sources/roblox-crosscheck.mjs";

test("Game Rant & PCGamesN dilepas: tak pernah diminta, dan hasil simpanannya tak dipakai lagi", async (t) => {
  assert.deepEqual([...SITUS_CEK].sort(), ["Beebom", "Pocket Tactics", "Techwiser"]);
  const asli = globalThis.fetch, diminta = [];
  t.after(() => { globalThis.fetch = asli; });
  globalThis.fetch = async (u) => { diminta.push(new URL(String(u)).hostname); return new Response("", { status: 404 }); };
  await crossCheckActive("rivals");
  assert.deepEqual([...new Set(diminta)].sort(), ["beebom.com", "techwiser.com", "www.pockettactics.com"]);
  assert.deepEqual(situsMasihDibaca([["PCGamesN", ["a"]], ["Beebom", ["b"]], ["Game Rant", ["c"]]]), [["Beebom", ["b"]]]);
  assert.deepEqual(situsMasihDibaca(undefined), []);
});
