import { test } from "node:test";
import assert from "node:assert/strict";
import { SERVER_RESMI, undanganResmi } from "../src/discord-sumber.mjs";

test("undangan Discord resmi per game: ada untuk semua server resmi, bukan server komunitas", () => {
  for (const s of SERVER_RESMI) {
    if (s.komunitas || s.undanganMati) assert.equal(undanganResmi(s.game), null, s.game);
    else assert.match(undanganResmi(s.game) ?? "", /^https:\/\/(?:discord\.gg|discord\.com\/invite)\/[\w-]+$/, s.game);
  }
  assert.equal(undanganResmi("afkac"), undanganResmi("afka"), "dua game, satu server");
  assert.equal(undanganResmi("tak-ada"), null);
});
