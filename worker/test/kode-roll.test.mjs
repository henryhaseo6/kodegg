// Kode Roll for Cars dari "Code Master List" Discord resminya (src/pengumuman-manual.mjs).
import test from "node:test";
import assert from "node:assert/strict";
import { pesanManual } from "../src/pengumuman-manual.mjs";
import { kodeDiscord } from "../src/sources/discord-resmi.mjs";

test("delapan kode Admin Abuse mati sesudah 24 jam, empat kode lain tetap aktif", () => {
  const manual = pesanManual().filter((p) => p.game === "roll-for-cars" && p.waktu < "2026-12-21"); // daftar 20 Des saja
  const lihat = (now) => { const { aktif, mati } = kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse(now), manual }); return [(aktif.get("roll-for-cars") ?? []).map((k) => k.code), mati.map((k) => k.code)]; };
  const TETAP = ["100KMEMBERS", "12MILLIONSVISITS", "5KCOMMUNITY", "8MILLIONVISITS"], SEHARI = ["50KPLAYERS", "ADMINABUSE3", "Force88", "GARAGEBOOST3", "GIANT", "INEEDMORELUCK", "MOREGARAGEBOOST", "ROLLFORCARS"];
  const [a, m] = lihat("2026-12-21T08:00:00Z");
  assert.deepEqual([a.toSorted(), m], [[...TETAP, ...SEHARI].toSorted(), []]);
  const [b, n] = lihat("2026-12-21T16:00:00Z");
  assert.deepEqual([b.toSorted(), n.toSorted()], [TETAP, SEHARI]);
});

test("tiga kode 10 ribu anggota berlaku sampai 28 Des 18.30 UTC, empat kode lama jadi MUNGKIN HABIS", () => {
  const manual = pesanManual().filter((p) => p.game === "roll-for-cars");
  const BARU = ["10KMEMBERS", "ADVENT22", "BESTCOMMUNITY"], LAMA = ["100KMEMBERS", "12MILLIONSVISITS", "5KCOMMUNITY", "8MILLIONVISITS"];
  const baru = manual.flatMap((p) => p.kode).filter((k) => BARU.includes(k.code));
  assert.deepEqual(baru.map((k) => Date.parse(k.endsAt)), Array(3).fill(Date.parse("2026-12-28T18:30:00Z")), "stempel <t:…:s> terbaca");
  const lihat = (now) => kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse(now), manual });
  const { aktif } = lihat("2026-12-22T00:00:00Z"), a = aktif.get("roll-for-cars") ?? [];
  assert.deepEqual(a.map((k) => k.code).toSorted(), [...BARU, ...LAMA].toSorted());
  assert.deepEqual(a.filter((k) => k.cekKuota).map((k) => k.code).toSorted(), LAMA);
  const sesudah = lihat("2026-12-28T19:00:00Z");
  assert.deepEqual(BARU.filter((c) => sesudah.mati.some((k) => k.code === c)), BARU);
});
