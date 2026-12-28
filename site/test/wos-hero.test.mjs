// Data hero Whiteout Survival (src/catatan/wos-hero.mjs) dan kalimat skill-nya.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { jangkar } from "../src/lib/halaman-game.mjs";
import { EPIC, GENERASI, KELAS, RARE, tulisSenjata, tulisSkill } from "../src/catatan/wos-hero.mjs";

const semua = [...GENERASI.flatMap((g) => g.hero), ...EPIC, ...RARE];
// Angka pakai titik desimal yang sama di dua bahasa; yang dibandingkan urutannya bebas.
const angka = (t) => (t.match(/\d+(?:[.,]\d+)*/g) ?? []).sort().join();

test("tiap hero lengkap: kelas, skill, dan senjata untuk SSR", () => {
  assert.equal(semua.length, 71);
  assert.equal(new Set(semua.map((h) => h.nama)).size, 71);
  assert.deepEqual(GENERASI.map((g) => g.gen), Array.from({ length: 19 }, (_, i) => 19 - i));
  for (const g of GENERASI) for (const h of g.hero) {
    assert.equal(h.skill.length, 3, h.nama);
    assert.ok(h.senjata?.length === 3 && h.asal, h.nama);
  }
  for (const g of GENERASI.filter((x) => x.gen > 1)) assert.deepEqual(g.hero.map((h) => h.kelas).sort(), ["I", "L", "M"], `Gen ${g.gen}`);
  for (const h of semua) assert.ok(KELAS[h.kelas], h.nama);
});

test("hari generasi naik terus, dan yang belum tercantum di timeline resmi dibiarkan kosong", () => {
  const hari = GENERASI.map((g) => g.hari).reverse();
  assert.deepEqual(hari.slice(16), [null, null, null]);
  for (let i = 1; i < 16; i++) assert.ok(hari[i] > hari[i - 1], `Gen ${i + 1}`);
});

test("kalimat skill: angkanya sama di dua bahasa dan tak ada istilah yang bocor", () => {
  for (const h of semua) for (const s of [...h.skill, ...(h.bakat ? [h.bakat] : [])]) {
    const id = tulisSkill(s, "id"), en = tulisSkill(s, "en");
    assert.equal(angka(id), angka(en), `${h.nama} ${s[0]}`);
    for (const t of [id, en]) assert.ok(/^[A-Z0-9].*\.$/s.test(t) && !/undefined|\[object/.test(t), t);
  }
  assert.equal(tulisSkill(["X", [["e", "Attack", "-25%"], ["L", "Damage Dealt", "+60%", 1]], { p: 40, k: 2 }], "id"), "Attack musuh -25%, Damage Dealt Lancer +60% selama 1 giliran (peluang 40%, tiap 2 giliran).");
  assert.equal(tulisSenjata(["Y", "R", "Attack"], "en"), "Y: Rally Troops Attack +15%.");
});

test("tiap hero punya potret dan ikon skill-nya, dan tak ada berkas yatim", () => {
  assert.deepEqual(readdirSync(new URL("../public/assets/catatan/wos-hero/", import.meta.url)).sort(), semua.map((h) => `${jangkar(h.nama)}.webp`).sort());
  const ikon = semua.flatMap((h) => [...h.skill.map((_, i) => i + 1), h.bakat && "bakat", h.senjata && "senjata"].filter(Boolean).map((k) => `${jangkar(h.nama)}-${k}.webp`));
  assert.deepEqual(readdirSync(new URL("../public/assets/catatan/wos-skill/", import.meta.url)).sort(), ikon.sort());
});
