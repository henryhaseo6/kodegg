import { test } from "node:test";
import assert from "node:assert/strict";
import { KREDIT_WAJIB, kreditWajib } from "../src/lib/kredit.mjs";
import { namaSumber } from "../src/lib/nama-sumber.mjs";
import { URL_WR } from "../../worker/src/sources/whiteoutredeem.mjs";

// Syarat izin Whiteout Redeem (21 Des 2026): tautan ke halaman itu di samping tiap kode yang kita pakai.
test("kredit wajib: kode dari Whiteout Redeem selalu membawa tautannya, juga setelah mati", () => {
  const wr = { nama: "Whiteout Redeem", url: URL_WR };
  assert.deepEqual(kreditWajib({ source: "whiteoutredeem" }), wr);
  // Diarsipkan lewat vonis beberapa situs: `source` jadi "editorial", sumber aslinya tetap di `sources`.
  assert.deepEqual(kreditWajib({ source: "editorial", sources: ["memuplay", "whiteoutredeem"] }), wr);
  assert.equal(kreditWajib({ source: "memuplay", sources: ["memuplay"] }), null);
  assert.equal(kreditWajib({}), null);
  for (const l of ["id", "en"]) assert.equal(namaSumber("whiteoutredeem", l), KREDIT_WAJIB.whiteoutredeem.nama);
});
