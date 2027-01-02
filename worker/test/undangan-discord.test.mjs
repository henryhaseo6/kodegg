import { test } from "node:test";
import assert from "node:assert/strict";
import { SERVER_RESMI, undanganResmi } from "../src/discord-sumber.mjs";

test("undangan Discord resmi per game: ada untuk semua server resmi, bukan server komunitas", () => {
  const now = Date.parse("2026-12-30T12:00:00Z"); // sebelum undangan bertanggal habis
  for (const s of SERVER_RESMI) {
    if (s.komunitas || s.undanganMati) assert.equal(undanganResmi(s.game, now), null, s.game);
    else assert.match(undanganResmi(s.game, now) ?? "", /^https:\/\/(?:discord\.gg|discord\.com\/invite)\/[\w-]+$/, s.game);
  }
  assert.equal(undanganResmi("afkac"), undanganResmi("afka"), "dua game, satu server");
  assert.equal(undanganResmi("tak-ada"), null);
});

test("undangan yang bertanggal habis tak ditaut lagi sesudah tanggalnya", () => {
  assert.ok(undanganResmi("survive-dr-doom", Date.parse("2027-01-10T23:59:00Z")));
  assert.equal(undanganResmi("survive-dr-doom", Date.parse("2027-01-11T00:00:00Z")), null);
});

test("Build an Army! menaut server barunya, bukan server lama studionya", () => {
  assert.equal(undanganResmi("build-an-army"), "https://discord.gg/grZ6MGnSfE");
});
