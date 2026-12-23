import { test } from "node:test";
import assert from "node:assert/strict";
import { statusPrivat } from "../video/status-privat.mjs";

test("mem-private video mempertahankan penanda lain dan membuang field baca-saja", () => {
  const asli = { uploadStatus: "processed", privacyStatus: "public", license: "youtube", embeddable: true, publicStatsViewable: true, madeForKids: false, selfDeclaredMadeForKids: false, containsSyntheticMedia: true, publishAt: "2027-01-01T00:00:00Z" };
  assert.deepEqual(statusPrivat(asli), { license: "youtube", embeddable: true, publicStatsViewable: true, selfDeclaredMadeForKids: false, containsSyntheticMedia: true, privacyStatus: "private" });
  assert.deepEqual(statusPrivat(undefined), { privacyStatus: "private" });
});
