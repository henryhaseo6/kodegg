// Statistik kontribusi pribadi (site/src/lib/kontribusi.mjs). Jalankan: node --test site/test
import { test } from "node:test";
import assert from "node:assert/strict";
import { petaIndeks, hitungKontribusi } from "../src/lib/kontribusi.mjs";

const INDEKS = petaIndeks(
  { g: [{ s: "game/genshin-impact/" }, { s: "roblox/blox-fruits/" }] },
  {
    k: [
      ["GSX", 0, 1], // aktif
      ["LAMAMATI", 0, 0], // arsip mobile
      ["Farm!", 1, 1],
      ["BARU|PIPA", 1, 1], // kode boleh memuat "|"
    ],
  },
);

test("tanpa kontribusi: nol semua, bagian 'terbukti' belum dihitung", () => {
  assert.deepEqual(hitungKontribusi({}, {}, null), { dicek: 0, jalan: 0, gagal: 0, game: 0, lapor: 0, gagalTerbukti: null, laporMasuk: null });
  assert.deepEqual(hitungKontribusi(null, undefined, null).dicek, 0);
});

test("suara: jalan/gagal dihitung per kode; game unik; entri rusak diabaikan", () => {
  const vote = { "game/genshin-impact|GSX": 1, "roblox/blox-fruits|Farm!": -1, "roblox/blox-fruits|SUDAHMATI": -1, rusak: 1, "game/x|Y": 5 };
  const r = hitungKontribusi(vote, {}, null);
  assert.equal(r.dicek, 3);
  assert.equal(r.jalan, 1);
  assert.equal(r.gagal, 2);
  assert.equal(r.game, 2);
});

test("terbukti: suara ✕ pada kode yang kini tak aktif; laporan yang kini di daftar resmi", () => {
  const vote = { "game/genshin-impact|GSX": -1, "roblox/blox-fruits|SUDAHMATI": -1, "roblox/blox-fruits|Farm!": 1 };
  const lapor = {
    "roblox/blox-fruits|BARU|PIPA": 1, // kini aktif → masuk
    "game/genshin-impact|lamamati": 1, // arsip mobile, beda huruf → masuk (mobile tak peka huruf)
    "roblox/blox-fruits|farm!": 1, // Roblox peka huruf → belum
    "roblox/blox-fruits|GAKADA": 1,
    "roblox/blox-fruits|DIBILANGGAGAL": -1, // bukan laporan
  };
  const r = hitungKontribusi(vote, lapor, INDEKS);
  assert.equal(r.gagalTerbukti, 1); // SUDAHMATI; GSX masih aktif
  assert.equal(r.lapor, 4);
  assert.equal(r.laporMasuk, 2);
  assert.equal(r.game, 2);
});
