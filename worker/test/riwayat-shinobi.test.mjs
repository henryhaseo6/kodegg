// Kode Shinobi Origins dari #codes Discord resminya (src/riwayat-shinobi.mjs).
import test from "node:test";
import assert from "node:assert/strict";
import { RIWAYAT_SHINOBI } from "../src/riwayat-shinobi.mjs";
import { pesanManual } from "../src/pengumuman-manual.mjs";
import { kodeDiscord } from "../src/sources/discord-resmi.mjs";

const nama = (L) => (L ?? []).map((k) => k.code).sort();
const HABIS = ["100KVISITS", "10KDC", "SHUTDOWNAGAIN", "SORRYFORKUROMURAID"], SEHARI = ["20KLIKES", "300KFAVORITES", "5MVISITS"];

test("tiap kode tertulis persis di teks pengumumannya, urut waktu, tanpa kembar", () => {
  const kode = RIWAYAT_SHINOBI.flatMap((p) => p.kode.map((k) => k.code));
  assert.equal(kode.length, 36);
  assert.equal(new Set(kode).size, 36);
  for (const p of RIWAYAT_SHINOBI) for (const k of p.kode) assert.match(p.teks, new RegExp(`(?<![A-Z0-9])${k.code}(?![A-Z0-9])`));
  const w = RIWAYAT_SHINOBI.map((p) => Date.parse(p.waktu));
  assert.ok(w.every((t, i) => t && (!i || t > w[i - 1])));
});

test("kode berbatas hari mati tepat waktu, sisanya aktif", () => {
  const lihat = (now) => { const { aktif, mati } = kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse(now), manual: pesanManual(RIWAYAT_SHINOBI) }); return [nama(aktif.get("shinobi-origins")), nama(mati)]; };
  const [a, m] = lihat("2026-12-21T06:00:00Z");
  assert.deepEqual(m, HABIS);
  assert.equal(a.length, 32); // termasuk 4 kode 22 Des
  for (const k of SEHARI) assert.ok(a.includes(k), k);
  const [b, n] = lihat("2026-12-21T16:00:00Z"); // "1 DAY ONLY" dari 20 Des 15:07 UTC
  assert.deepEqual(n, [...HABIS, ...SEHARI].sort());
  assert.equal(b.length, 29);
  const HARI22 = ["400KFAV", "50KLIKES", "60KDC", "9MVISITS"]; // "1 DAY ONLY" dari 22 Des 15:42 UTC
  assert.ok(HARI22.every((k) => lihat("2026-12-23T15:00:00Z")[0].includes(k)));
  const [c, h] = lihat("2026-12-23T16:00:00Z");
  assert.deepEqual(h, [...HABIS, ...SEHARI, ...HARI22].sort());
  assert.equal(c.length, 25);
});
