// Kode AdSense hanya di halaman yang isinya kita tulis sendiri (aturan: src/lib/ads.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";

const SRC = new URL("../src/", import.meta.url);
const berkas = readdirSync(SRC, { recursive: true }).filter((f) => f.endsWith(".astro"));
const tag = (nama) => berkas.flatMap((f) => [...readFileSync(new URL(f.split("/").map(encodeURIComponent).join("/"), SRC), "utf8")
  .matchAll(new RegExp(`<${nama}\\s[^]*?(?<!=)>`, "g"))].map(([isi]) => ({ f, iklan: /\siklan(?:=\{([^}]*)\})?(?=[\s/>])/.exec(isi) })));

const BOLEH = { "pages/[lang]/index.astro": "", "components/HomePage.astro": "", "components/HalamanGame.astro": "", "components/HalamanKelas.astro": "", "pages/[lang]/roblox/[game].astro": "iklan", "pages/[lang]/game/[game].astro": "!!catatan" };

test("hanya beranda dan halaman game bercatatan yang meminta kode iklan", () => {
  const semua = [...tag("Base"), ...tag("AdSlot")];
  assert.ok(semua.length >= 25, `cuma ${semua.length} tag terbaca`);
  for (const { f, iklan } of semua) {
    if (f in BOLEH) assert.equal(iklan?.[1] ?? (iklan ? "" : null), BOLEH[f], f);
    else assert.equal(iklan, null, `${f} meminta iklan`);
  }
});

test("skrip dan slot mati kalau halamannya tak meminta", () => {
  const baca = (f) => readFileSync(new URL(f, SRC), "utf8");
  assert.match(baca("layouts/Base.astro"), /iklan = false[^]*adsOn && iklan && \(/);
  assert.match(baca("components/AdSlot.astro"), /iklan = false[^]*const show = iklan && \(/);
  assert.match(baca("pages/[lang]/roblox/[game].astro"), /const iklan = !!catatan && g\.indexable;/);
});
