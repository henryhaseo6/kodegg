// Ranking Roblox beda per negara (src/roblox-discover.mjs).
import test from "node:test";
import assert from "node:assert/strict";
import { discoverTopGames } from "../src/roblox-discover.mjs";

const game = (universeId, name, playerCount) => ({ universeId, name, playerCount });

test("ranking Indonesia, Amerika, dan global digabung; pemain tertinggi menang, urut teramai", async (t) => {
  const asli = globalThis.fetch, diminta = [], sesi = new Map();
  t.after(() => { globalThis.fetch = asli; });
  const isi = { id: [game(1, "Tukang Parkir Simulator", 7000), game(3, "Dua-duanya", 10)], us: [game(2, "Dig the Desert", 4000), game(3, "Dua-duanya", 9000)], all: [game(4, "Global", 5000), game(5, "", 1)] };
  globalThis.fetch = async (u) => {
    const q = new URL(u).searchParams, negara = q.get("country");
    diminta.push(`${negara} ${q.get("sortId")}`);
    if (!sesi.has(q.get("sessionId"))) sesi.set(q.get("sessionId"), new Set());
    sesi.get(q.get("sessionId")).add(negara);
    if (q.get("sortId") === "top-rated") return new Response("", { status: 429 }); // satu sort gagal tak menggagalkan sisanya
    return Response.json({ games: q.get("sortId") === "top-playing-now" ? isi[negara] : [] });
  };
  assert.deepEqual((await discoverTopGames()).map((g) => [g.universeId, g.players]), [[3, 9000], [1, 7000], [4, 5000], [2, 4000]]);
  assert.equal(diminta.length, 21);
  assert.deepEqual([...sesi.values()].map((n) => [...n]), [["id"], ["us"], ["all"]], "Roblox mengingat negara per sesi, jadi tiap negara memakai sesi sendiri");
  assert.deepEqual([...new Set(diminta.map((d) => d.split(" ")[0]))], ["id", "us", "all"]);
});
