// Kode Kingshot dari Discord & Facebook resminya (src/riwayat-kingshot.mjs).
import test from "node:test";
import assert from "node:assert/strict";
import { RIWAYAT_KINGSHOT } from "../src/riwayat-kingshot.mjs";
import { pesanManual } from "../src/pengumuman-manual.mjs";
import { kodeDiscord } from "../src/sources/discord-resmi.mjs";

test("Kingshot: riwayat tanpa kembar dan urut waktu; tautannya ke pesan aslinya", () => {
  const kode = RIWAYAT_KINGSHOT.map((p) => p.kode[0].code.toLowerCase());
  assert.deepEqual([kode.length, new Set(kode).size], [101, 101]);
  const w = RIWAYAT_KINGSHOT.map((p) => Date.parse(p.waktu));
  assert.ok(w.every((t, i) => t && (!i || t >= w[i - 1])));
  for (const p of RIWAYAT_KINGSHOT) {
    assert.match(p.url, /^https:\/\/discord\.com\/channels\/1260478586188730398\/\d+\/\d+$/);
    const umur = (Date.parse(p.berlaku) - Date.parse(p.waktu)) / 864e5;
    assert.ok(umur > 1 && umur < 30, `${p.kode[0].code}: ${umur} hari`);
  }
});

test("Kingshot: semuanya sudah mati, dengan tanggal yang ditulis developer", () => {
  const { aktif, lama, mati } = kodeDiscord({ pesan: [] }, { platform: "mobile", now: Date.parse("2026-12-23T13:00:00Z"), manual: pesanManual().filter((p) => p.game === "kingshot") });
  assert.deepEqual([aktif.get("kingshot")?.length ?? 0, lama.get("kingshot")?.length ?? 0, mati.length], [0, 0, 101]);
  const k = Object.fromEntries(mati.map((x) => [x.code, x.endsAt?.slice(0, 16) ?? null]));
  assert.deepEqual([k.OFFICIAL12STORE10, k.WEEWOO2GETHER, k.TRICKORTREAT, k.THEKINGSTORE, k.looking4code, k.WORKERS2025],
    ["2026-12-15T00:00", "2026-12-22T23:59", "2025-11-05T16:35", "2026-01-05T00:00", "2025-08-15T23:59", "2025-05-04T23:59"]);
});
