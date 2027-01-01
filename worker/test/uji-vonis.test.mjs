import { test } from "node:test";
import assert from "node:assert/strict";
import { hidupDariArsip, UMUR_UJI_MS } from "../src/uji-vonis.mjs";

const G = { bss: { slug: "bee-swarm-simulator" } };
const uji = (code, vonis, status, diuji = "2027-01-01", lain = {}) => ({ diuji, game: "bee-swarm-simulator", code, vonis, saatUji: { status }, ...lain });
const arsip = (code, lain = {}) => ({ game: "bss", code, reward: "5 Tickets", sources: ["Roblox Den"], status: "expired", expiredBy: "primer", expiredAt: "2026-08-14T00:00:00Z", endsAt: null, ...lain });
const KINI = Date.parse("2027-01-02T00:00:00Z");

test("kode arsip yang masih jalan di dalam game menjadi aktif lagi", () => {
  const wiki = { nama: "Wiki", url: "https://contoh.test/" };
  const [c, ...sisa] = hidupDariArsip([arsip("WAX", { altCode: "Wax" }), arsip("LAIN")], { uji: [uji("Wax", "hidup", "expired", "2027-01-01", { sumber: wiki, syarat: "Level 5" })] }, G, KINI);
  assert.equal(sisa.length, 0);
  assert.equal(c.code, "Wax"); // ejaan dari hasil uji
  assert.equal(c.asalArsip, "WAX");
  assert.equal(c.teruji, "2027-01-01");
  assert.equal(c.syarat, "Level 5");
  assert.deepEqual(c.sources, ["Wiki"]);
  for (const k of ["status", "expiredBy", "expiredAt", "srcCheck"]) assert.ok(!(k in c), k);
});

test("uji atas kode yang waktu itu masih aktif tak menghidupkannya sesudah habis", () => {
  assert.deepEqual(hidupDariArsip([arsip("A")], { uji: [uji("A", "hidup", "active")] }, G, KINI), []);
});

test("uji mati yang lebih baru menang, dan hasil lama diberi CEK DULU", () => {
  const hidup = uji("A", "hidup", "expired");
  assert.deepEqual(hidupDariArsip([arsip("A")], { uji: [hidup, uji("A", "mati", "active", "2027-02-01")] }, G, KINI), []);
  assert.equal(hidupDariArsip([arsip("A")], { uji: [hidup] }, G, KINI + UMUR_UJI_MS)[0].srcCheck, true);
});
