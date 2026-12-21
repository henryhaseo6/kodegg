// Kode Whiteout Survival dari Discord & Facebook resminya (src/riwayat-wos.mjs).
import test from "node:test";
import assert from "node:assert/strict";
import { RIWAYAT_WOS } from "../src/riwayat-wos.mjs";
import { pesanManual } from "../src/pengumuman-manual.mjs";
import { kodeDiscord } from "../src/sources/discord-resmi.mjs";

test("WoS: riwayat tanpa kembar dan urut waktu; tautannya ke pesan aslinya", () => {
  const kode = RIWAYAT_WOS.map((p) => p.kode[0].code.toLowerCase());
  assert.deepEqual([kode.length, new Set(kode).size], [223, 223]);
  assert.ok(!kode.includes("4emrnaz4a"), "ada di pengumuman-manual");
  const w = RIWAYAT_WOS.map((p) => Date.parse(p.waktu));
  assert.ok(w.every((t, i) => t && (!i || t >= w[i - 1])));
  for (const p of RIWAYAT_WOS) assert.match(p.url, /^https:\/\/discord\.com\/channels\/973157270554804264\/\d+\/\d+$/);
});

test("WoS: semuanya sudah mati, dengan tanggal yang ditulis developer", () => {
  const { aktif, lama, mati } = kodeDiscord({ pesan: [] }, { platform: "mobile", now: Date.parse("2026-12-21T05:00:00Z"), manual: pesanManual().filter((p) => p.game === "wos") });
  assert.deepEqual([aktif.get("wos")?.length ?? 0, lama.get("wos")?.length ?? 0, mati.length], [0, 0, 224]);
  const k = Object.fromEntries(mati.map((x) => [x.code, x.endsAt?.slice(0, 16) ?? null]));
  assert.deepEqual([k["4EmrNaz4a"], k["4PWagqPw4"], k.nj4O0ZVY6, k.DCMilestone, k.Happykid61, k.Teacher2025, k.nwk12EVRc], ["2026-12-20T23:59", "2026-07-20T23:59", "2022-07-01T09:00", "2025-11-12T23:59", "2026-06-05T23:59", null, null]);
  for (const x of mati) assert.ok(!x.endsAt || Date.parse(x.endsAt) > Date.parse(x.date), x.code);
});
