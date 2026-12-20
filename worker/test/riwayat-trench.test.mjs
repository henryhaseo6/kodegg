// Kode TRENCH: DECAY dari #codes Discord resminya (src/riwayat-trench.mjs).
import test from "node:test";
import assert from "node:assert/strict";
import { RIWAYAT_TRENCH } from "../src/riwayat-trench.mjs";
import { pesanManual } from "../src/pengumuman-manual.mjs";
import { kodeDiscord, batasSemuaMati } from "../src/sources/discord-resmi.mjs";

const NOW = Date.parse("2026-12-20T07:00:00Z");
const nama = (L) => (L ?? []).map((k) => k.code);

test("tiap kode tertulis persis di teks pengumumannya, urut waktu, tanpa kembar", () => {
  const kode = RIWAYAT_TRENCH.flatMap((p) => p.kode.map((k) => k.code));
  assert.equal(new Set(kode).size, kode.length);
  assert.equal(kode.length, 70);
  for (const p of RIWAYAT_TRENCH) if (p.dariTeks) for (const k of p.kode) assert.ok(p.teks.includes(k.code), k.code);
  assert.deepEqual(nama(RIWAYAT_TRENCH.filter((p) => !p.dariTeks).flatMap((p) => p.kode)), ["BetaT3st3r", "EarlySupporterTimeAddUp", "100MedalsForFree", "BRAZILINDEP"], "hanya di gambar");
  const w = RIWAYAT_TRENCH.map((p) => Date.parse(p.waktu));
  assert.ok(w.every((t, i) => t && (!i || t >= w[i - 1])));
});

test("kode Natal aktif, kode 1 jam dan 10 jam mati, kode lama tidak dimatikan massal", () => {
  const { aktif, lama, mati } = kodeDiscord({ pesan: [] }, { platform: "roblox", now: NOW, manual: pesanManual(RIWAYAT_TRENCH) });
  const a = nama(aktif.get("trench-decay")), l = lama.get("trench-decay"), m = nama(mati);
  for (const k of ["SANTASNICELIST", "DONTOPENTOOSOON", "MEDALSFORCHRISTMAS", "NOTREALLYAWRAPPEDGIFT", "ROADTOMEDALS", "DEADWESTISINTRENCHDECAYSUNIVERSE"]) assert.ok(a.includes(k), k);
  for (const k of ["FREEGIFTDAYONE", "STANDOUTAGAIN", "CERBERUSESSECRETCRATES", "CERBERUSESSECRETCRATES2", "TARTARUSLAGNOMORE", "FREECOLUMBIAWARBONDCEF"]) assert.ok(m.includes(k) && !a.includes(k), k);
  assert.equal(batasSemuaMati({ platform: "roblox", manual: pesanManual(RIWAYAT_TRENCH) }).size, 0);
  // "Old Codes have now been archived" (21 Nov): yang lebih tua CEK DULU, kecuali yang terbukti masih jalan.
  assert.equal(l.find((k) => k.code === "10MVISITS").cekKuota, undefined);
  assert.equal(l.find((k) => k.code === "1MVISITS").cekKuota, true);
  assert.equal(l.find((k) => k.code === "LIVEANDLETLIVE").cekKuota, true);
});
