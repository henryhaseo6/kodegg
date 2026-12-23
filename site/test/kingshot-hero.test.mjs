// Data hero Kingshot (src/catatan/kingshot-hero.mjs) dan kalimat skill-nya.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { jangkar } from "../src/lib/halaman-game.mjs";
import { EPIC, GENERASI, KELAS, RARE, tulisSenjata, tulisSkill } from "../src/catatan/kingshot-hero.mjs";

const semua = [...GENERASI.flatMap((g) => g.hero), ...EPIC, ...RARE];
const angka = (t) => (t.match(/\d+(?:[.,]\d+)*/g) ?? []).sort().join();

test("40 hero: tiap generasi punya ketiga kelas, hero Legendary punya 3 skill dan senjata", () => {
  assert.equal(new Set(semua.map((h) => h.nama)).size, 40);
  assert.deepEqual(GENERASI.map((g) => g.gen), [9, 8, 7, 6, 5, 4, 3, 2, 1]);
  for (const g of GENERASI) for (const h of g.hero) assert.ok(h.skill.length === 3 && h.senjata?.length === 3, h.nama);
  for (const g of GENERASI) assert.deepEqual([...new Set(g.hero.map((h) => h.kelas))].sort(), ["A", "C", "I"], `Gen ${g.gen}`);
  for (const h of semua) assert.ok(KELAS[h.kelas] && !/Daily Deals/.test(h.asal ?? ""), h.nama);
  // Yang cara mendapatkannya belum ditulis wiki resminya disebut di catatan sumbernya.
  assert.deepEqual(semua.filter((h) => !h.asal).map((h) => h.nama).sort(), ["Liz", "Luna", "Thrud", "Vivian"]);
});

test("kalimat skill: angkanya sama di dua bahasa dan tak ada istilah yang bocor", () => {
  for (const h of semua) for (const s of [...h.skill, ...(h.bakat ? [h.bakat] : [])]) {
    const id = tulisSkill(s, "id"), en = tulisSkill(s, "en");
    assert.equal(angka(id), angka(en), `${h.nama} ${s[0]}`);
    for (const t of [id, en]) assert.ok(/^[A-Z0-9].*\.$/s.test(t) && !/undefined|\[object/.test(t), t);
  }
  const lihat = (n, i, l) => tulisSkill(semua.find((h) => h.nama === n).skill[i], l);
  assert.equal(lihat("Thrud", 2, "en"), "Damage Dealt +25% for 2 turns, Damage Taken -25% for 2 turns (every 4 Cavalry attacks).");
  assert.equal(lihat("Bayar", 1, "id"), "Damage Dealt +60% (tiap 2 giliran, selama 1 giliran).");
  assert.equal(tulisSenjata(["Mistweaver", "R", "Lethality"], "id"), "Mistweaver: Lethality pasukan rally +15%.");
});

test("tiap hero punya potret dan ikon skill-nya, dan tak ada berkas yatim", () => {
  const isi = (d) => readdirSync(new URL(`../public/assets/catatan/${d}/`, import.meta.url)).sort();
  assert.deepEqual(isi("kingshot-hero"), semua.map((h) => `${jangkar(h.nama)}.webp`).sort());
  assert.deepEqual(isi("kingshot-skill"), semua.flatMap((h) => [...h.skill.map((_, i) => i + 1), h.bakat && "bakat", h.senjata && "senjata"].filter(Boolean).map((k) => `${jangkar(h.nama)}-${k}.webp`)).sort());
});
