// Kode Roll for Cars dari "Code Master List" Discord resminya (src/pengumuman-manual.mjs).
import test from "node:test";
import assert from "node:assert/strict";
import { pesanManual } from "../src/pengumuman-manual.mjs";
import { kodeDiscord } from "../src/sources/discord-resmi.mjs";

test("delapan kode Admin Abuse mati sesudah 24 jam, empat kode lain tetap aktif", () => {
  const manual = pesanManual().filter((p) => p.game === "roll-for-cars");
  const lihat = (now) => { const { aktif, mati } = kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse(now), manual }); return [(aktif.get("roll-for-cars") ?? []).map((k) => k.code), mati.map((k) => k.code)]; };
  const TETAP = ["100KMEMBERS", "12MILLIONSVISITS", "5KCOMMUNITY", "8MILLIONVISITS"], SEHARI = ["50KPLAYERS", "ADMINABUSE3", "Force88", "GARAGEBOOST3", "GIANT", "INEEDMORELUCK", "MOREGARAGEBOOST", "ROLLFORCARS"];
  const [a, m] = lihat("2026-12-21T08:00:00Z");
  assert.deepEqual([a.toSorted(), m], [[...TETAP, ...SEHARI].toSorted(), []]);
  const [b, n] = lihat("2026-12-21T16:00:00Z");
  assert.deepEqual([b.toSorted(), n.toSorted()], [TETAP, SEHARI]);
});
