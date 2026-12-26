// Breadcrumb (components/Breadcrumb.astro) ada di tempat yang sama di semua halaman: antara menu dan isi.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";

const akar = new URL("../src/", import.meta.url);
const berkas = ["components", "pages"].flatMap((d) => readdirSync(new URL(`${d}/`, akar), { recursive: true }).filter((f) => f.endsWith(".astro")).map((f) => `${d}/${f}`));
const TANPA = ["components/HomePage.astro", "pages/404.astro"]; // beranda dan 404

test("tiap halaman yang memasang menu memasang breadcrumb tepat di bawahnya", () => {
  const halaman = berkas.map((f) => [f, readFileSync(new URL(f, akar), "utf8")]).filter(([, s]) => /^\s*<Header /m.test(s));
  assert.ok(halaman.length >= 18, `${halaman.length} halaman`);
  for (const [f, s] of halaman) {
    if (TANPA.includes(f)) continue;
    assert.match(s, /<Header [^>]*\/>\s*<Breadcrumb\s+lang=\{lang\}\s+items=/, f);
    assert.ok(s.indexOf("<Breadcrumb") < s.indexOf("<main"), f);
  }
});

test("tab Roblox ada di bawah gambar atas, bukan di atasnya", () => {
  const pakai = berkas.map((f) => [f, readFileSync(new URL(f, akar), "utf8")]).filter(([, s]) => s.includes("<RobloxNav "));
  assert.equal(pakai.length, 4);
  for (const [f, s] of pakai) assert.match(s, /<KepalaHalaman[\s\S]*?\n\s*(?:\]\} )?\/>\s*<RobloxNav lang=\{lang\} /, f);
});
