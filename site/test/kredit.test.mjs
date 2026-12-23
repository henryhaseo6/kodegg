import { test } from "node:test";
import assert from "node:assert/strict";
import { KREDIT_WAJIB, kreditWajib } from "../src/lib/kredit.mjs";
import { namaSumber } from "../src/lib/nama-sumber.mjs";
import { SITUS_REDEEM, URL_KS, URL_WR } from "../../worker/src/sources/whiteoutredeem.mjs";

// Syarat izin Whiteout Redeem (21 Des 2026): tautan ke halaman itu di samping tiap kode yang kita pakai.
test("kredit wajib: kode dari Whiteout Redeem selalu membawa tautannya, juga setelah mati", () => {
  const wr = { nama: "Whiteout Redeem", url: URL_WR };
  assert.deepEqual(kreditWajib({ source: "whiteoutredeem" }), wr);
  // Diarsipkan lewat vonis beberapa situs: `source` jadi "editorial", sumber aslinya tetap di `sources`.
  assert.deepEqual(kreditWajib({ source: "editorial", sources: ["memuplay", "whiteoutredeem"] }), wr);
  assert.equal(kreditWajib({ source: "memuplay", sources: ["memuplay"] }), null);
  assert.equal(kreditWajib({}), null);
  // Kingshot Redeem, izin 23 Des 2026 dengan syarat yang sama.
  assert.deepEqual(kreditWajib({ source: "beebom", sources: ["beebom", "kingshotredeem"] }), { nama: "Kingshot Redeem", url: URL_KS });
  assert.deepEqual(Object.fromEntries(Object.entries(KREDIT_WAJIB).map(([k, v]) => [k, v.url])), SITUS_REDEEM, "tiap situs berizin punya kreditnya");
  for (const s of Object.keys(SITUS_REDEEM)) for (const l of ["id", "en"]) assert.equal(namaSumber(s, l), KREDIT_WAJIB[s].nama);
});
