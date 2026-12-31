// Kode ragu dari deskripsi Roblox → issue cek-kode (src/alarm-deskripsi.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { raguDeskripsi, rencanaCekDeskripsi, penandaDeskripsi, tautanGame } from "../src/alarm-deskripsi.mjs";
import { terapkanHasil } from "../src/deskripsi-kode.mjs";

const now = Date.parse("2026-12-18T10:00:00Z");
const h = (x) => ({ sidik: "s", versi: "2026-12-18T03:00:00Z", kode: [], ...x });
const jalan = (hasil, lain = {}) => raguDeskripsi({ kodeAi: { hasil }, now, ...lain }).map((x) => [x.game, x.kode]);

test("yang sudah dikenal tak dikirim: aktif, arsip, diterima, atau cuma beda tanda baca/huruf besar", () => {
  const roblox = { active: [{ game: "a", code: "RELEASE!" }], archive: [{ game: "a", code: "225KLikes" }, { game: "b", code: "LUCK" }] };
  assert.deepEqual(jalan({ a: h({ ragu: ["RELEASE", "225klikes", "NEWUPDATE", "LAMA"], kode: [{ kode: "NEWUPDATE!" }], hapus: [{ kode: "LAMA" }] }) }, { roblox }), []);
  // Dikenal di game LAIN tak dihitung.
  assert.deepEqual(jalan({ a: h({ ragu: ["LUCK"] }) }, { roblox }), [["a", ["LUCK"]]]);
});

test("deskripsi lama dan kode yang pernah jadi issue tak dikirim lagi", () => {
  assert.deepEqual(jalan({ a: h({ ragu: ["X1"], versi: "2026-12-01T00:00:00Z" }), b: h({ ragu: ["X2"], versi: undefined }) }), []);
  const issues = [{ state: "closed", body: `${penandaDeskripsi("a", "LUCK CODE")}\nlama` }];
  assert.deepEqual(jalan({ a: h({ ragu: ["luck-code", "BARU1"] }), ab: h({ ragu: ["LUCK CODE"] }) }, { issues }), [["a", ["BARU1"]], ["ab", ["LUCK CODE"]]]);
});

test("isi issue: kode, alasan AI, bunyi deskripsi; sebutan @ dari teks pihak ketiga dimatikan", () => {
  const teks = "Judul\n\nACTIVE CODES: HOHOHO\nJOIN OUR COMMUNITY SERVER FOR +10% LUCK CODE\nFollow @someone\nekor";
  const [x] = rencanaCekDeskripsi({ kodeAi: { hasil: { egg: h({ ragu: ["LUCK CODE"], kode: [{ kode: "HOHOHO" }], catatan: "Belum jelas, tanya @admin <!-- x -->" }) } }, terkini: { egg: { sidik: "s", teks } }, roblox: { games: { egg: { name: "Egg", rootPlaceId: 7 } } }, now, mention: "pemilik" });
  assert.equal(x.title, "[CEK KODE] Egg — LUCK CODE di deskripsi Roblox");
  assert.ok(x.body.startsWith(penandaDeskripsi("egg", "LUCK CODE")));
  for (const s of ["`LUCK CODE`", "`HOHOHO`", "https://www.roblox.com/games/7/", "FOR +10% LUCK CODE\nFollow @someone\n~~~~", "Belum jelas"]) assert.ok(x.body.includes(s), s);
  assert.ok(!x.body.includes("ekor") && !x.body.includes("tanya @admin"));
  assert.ok(x.body.endsWith("@pemilik"));
  // Deskripsi sudah berubah sejak dibaca → tak mengutip teks versi lain.
  assert.ok(!rencanaCekDeskripsi({ kodeAi: { hasil: { egg: h({ ragu: ["LUCK CODE"] }) } }, terkini: { egg: { sidik: "lain", teks } }, now })[0].body.includes("Bunyi deskripsinya"));
});

test("alasan AI tersimpan hanya bila ada yang ragu", () => {
  const terkini = { a: { sidik: "1", sejak: "2026-12-18T03:00:00Z", teks: "Code: ABC1 or LUCK CODE" } };
  const simpan = (m) => terapkanHasil({ masukan: [{ game: "a", sidik: "1", catatan: " alasan ", ...m }], terkini, now: "2026-12-18T04:00:00Z" }).kodeAi.hasil.a;
  assert.equal(simpan({ kode: ["ABC1"], ragu: ["LUCK CODE"] }).catatan, "alasan");
  assert.ok(!("catatan" in simpan({ kode: ["ABC1"], ragu: [] })));
});

// Issue #214 (31 Des 2026): Fight Chickens belum ada di situs, jadi emailnya cuma menulis "fight-chickens" tanpa tautan.
test("email selalu punya sumber: game baru memakai nama & tautan yang disimpan bersama deskripsinya", () => {
  const isi = (lain) => rencanaCekDeskripsi({ kodeAi: { hasil: { "fight-chickens": h({ ragu: ["???UPDATE"] }) } }, now, ...lain })[0];
  const baru = isi({ terkini: { "fight-chickens": { sidik: "s", teks: "???UPDATE", asal: { nama: "Fight Chickens", placeId: 114787762634746 } } } });
  assert.equal(baru.title, "[CEK KODE] Fight Chickens — ???UPDATE di deskripsi Roblox");
  assert.ok(baru.body.includes("https://www.roblox.com/games/114787762634746/") && baru.body.includes("belum ada, gamenya baru ditemukan bot"));
  assert.ok(isi({}).body.includes("https://www.roblox.com/discover/?Keyword=fight-chickens"));
  // Sudah di situs: placeId dipakai kalau rootPlaceId kosong, dan halaman kita ikut kalau ada kodenya.
  const roblox = { games: { a: { name: "A", slug: "game-a", placeId: 9 }, b: { name: "B", rootPlaceId: 8 } }, active: [{ game: "a", code: "X" }] };
  assert.deepEqual(tautanGame("a", { roblox }), { nama: "A", roblox: "https://www.roblox.com/games/9/", halaman: "https://kodegg.com/id/roblox/game-a/" });
  assert.equal(tautanGame("b", { roblox }).halaman, null);
});
