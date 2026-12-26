// Baris angka di kepala halaman (KotakAngka/UbinAngka): bentuknya sama di semua halaman, dan tiap ikon yang dipakai ada gambarnya.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";

const akar = new URL("../src/", import.meta.url);
const berkas = ["components", "pages"].flatMap((d) => readdirSync(new URL(`${d}/`, akar), { recursive: true }).filter((f) => f.endsWith(".astro")).map((f) => [`${d}/${f}`, readFileSync(new URL(`${d}/${f}`, akar), "utf8")]));
const isi = (f) => berkas.find(([n]) => n === f)[1];

test("semua kepala halaman memakai kotak angka yang sama", () => {
  for (const [f, s] of berkas) {
    if (f === "components/HomePage.astro" || f === "components/KepalaHalaman.astro") continue;
    if (/<KepalaHalaman\s/.test(s)) assert.match(s, /<KepalaHalaman\s[\s\S]*?angka=\{\[/, f);
    if (/class:list=\{\["gp-hero"/.test(s)) assert.match(s, /<KotakAngka jenis=/, f);
  }
  assert.match(isi("components/HomePage.astro"), /stats\.map\(\(s\) => <UbinAngka/);
});

test("tiap ikon yang dipakai ada", () => {
  const ada = new Set([...readFileSync(new URL("lib/ikon-angka.mjs", akar), "utf8").matchAll(/^ {2}(\w+): "M/gm)].map((m) => m[1]));
  const dipakai = berkas.flatMap(([f, s]) => [...s.matchAll(/ikon: "(\w+)"/g)].map((m) => [f, m[1]]));
  assert.ok(dipakai.length > 20);
  for (const [f, k] of dipakai) assert.ok(ada.has(k), `${f}: ikon ${k} tidak ada`);
});
