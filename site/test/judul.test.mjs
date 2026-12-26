// Judul halaman kode per game (src/lib/judul.mjs).
import test from "node:test";
import assert from "node:assert/strict";
import { judulKodeMobile, judulKodeRoblox, MAKS_JUDUL } from "../src/lib/judul.mjs";

const my = { id: "Desember 2026", en: "December 2026" };

test("game tanpa kode aktif tak mengaku punya kode aktif", () => {
  for (const lang of ["id", "en"]) for (const f of [judulKodeRoblox, judulKodeMobile]) {
    const kosong = f({ lang, nama: "Adopt Me!", my: my[lang], aktif: false }), ada = f({ lang, nama: "Adopt Me!", my: my[lang], aktif: true });
    assert.doesNotMatch(kosong, /Aktif|Active|Latest|Terbaru/);
    assert.match(ada, /Aktif|Active|Latest/);
    for (const j of [kosong, ada]) assert.ok(j.includes("Adopt Me!") && j.includes(my[lang]) && j.length <= MAKS_JUDUL, j);
  }
});

test("nama panjang: judul tetap muat, sebutan khusus game tetap disebut", () => {
  const panjang = "Escape Huss Valley and Save Every Single Animal";
  for (const lang of ["id", "en"]) assert.ok([...judulKodeRoblox({ lang, nama: panjang, my: my[lang], aktif: true })].length <= MAKS_JUDUL);
  assert.match(judulKodeMobile({ lang: "en", nama: "NIKKE", my: my.en, aktif: true, sebutan: "CD Key" }), /CD Keys/);
});
