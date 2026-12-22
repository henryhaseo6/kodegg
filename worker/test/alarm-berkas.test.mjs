// Peringatan sebelum jumlah berkas situs mentok batas Cloudflare Pages.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { alarmBerkas, TINGKAT } from "../alarm-berkas.mjs";
import { MAKS_BERKAS } from "../cek-hasil-build.mjs";

test("diam sampai 17.000, lalu satu kabar per tingkat, juga bila issue-nya sudah ditutup", () => {
  assert.equal(alarmBerkas(7334, []), null);
  assert.equal(alarmBerkas(16_999, []), null);
  const satu = alarmBerkas(17_050, [], { mention: "pemilik" });
  assert.equal(satu.title, "[KUOTA] File situs sudah 17.050 dari 20.000");
  assert.match(satu.body, /sisanya 2\.950[\s\S]*Belum mendesak[\s\S]*@pemilik/);
  assert.equal(alarmBerkas(18_500, [{ state: "closed", body: satu.body }]), null);
  const dua = alarmBerkas(19_000, [{ state: "open", body: satu.body }]);
  assert.match(dua.body, /sudah mendesak/);
  assert.equal(alarmBerkas(19_800, [{ body: satu.body }, { body: dua.body }]), null);
  assert.ok(TINGKAT.every((t) => t < MAKS_BERKAS));
});

test("deploy-situs meneruskan jumlah berkas hasil build ke alarmnya", () => {
  const y = readFileSync(new URL("../../.github/workflows/deploy-situs.yml", import.meta.url), "utf8");
  assert.match(y, /id: periksa\n\s+run: node worker\/cek-hasil-build\.mjs/);
  assert.match(y, /BERKAS: \$\{\{ steps\.periksa\.outputs\.berkas \}\}\n\s+run: node worker\/alarm-berkas\.mjs/);
});
