// Tanggal mati kode arsip (src/lib/codes.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { archiveDeathDate } from "../src/lib/codes.mjs";

test("tanggal mati hanya ditulis bila disaksikan atau batasnya tertulis di sumber", () => {
  const seen = "2026-12-02T13:19:51Z", sejam = "2026-12-02T14:19:51Z";
  assert.equal(archiveDeathDate({ firstSeenAt: seen, expiredAt: sejam }), null, "sudah mati saat pertama tercatat: itu waktu impor");
  assert.equal(archiveDeathDate({ firstSeenAt: seen, expiredAt: sejam, endsAt: sejam }), sejam, "kode 1 jam dengan batas waktu dari developer");
  assert.equal(archiveDeathDate({ firstSeenAt: seen, expiredAt: "2026-12-08T13:22:00Z" }), "2026-12-08T13:22:00Z");
  assert.equal(archiveDeathDate({ firstSeenAt: seen, expiredAt: "2026-12-08T13:22:00Z", tglMatiTakTahu: true }), null, "sumber cuma bilang mati, tanpa tanggal");
  assert.equal(archiveDeathDate({ firstSeenAt: seen, expiredAt: sejam, endsAt: "2026-12-05T00:00:00Z" }), null, "batasnya lain dari waktu matinya");
  assert.equal(archiveDeathDate({}), null);
});
