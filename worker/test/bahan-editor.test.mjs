// Bahan untuk sesi editor konten: yang baru saja datang, per game, yang bercatatan dulu.
import test from "node:test";
import assert from "node:assert/strict";
import { gameMd, jadwalCatatan, kumpulkan, sejakKapan } from "../bahan-editor.mjs";

const now = Date.parse("2026-12-22T12:00:00Z"), jam = 36e5;
const id = (t) => String((BigInt(t - 1420070400000) << 22n) + 1n);
const P = (jamLalu, x = {}) => ({ id: id(now - jamLalu * jam), waktu: new Date(now - jamLalu * jam).toISOString(), channelAsal: "G #a", kode: [], ...x });

test("mulai dari pemeriksaan terakhir, paling jauh seminggu, tak pernah dari masa depan", () => {
  assert.equal(sejakKapan({ now }), now - 24 * jam);
  assert.equal(sejakKapan({ keadaan: { sampai: "2026-12-22T06:00:00Z" }, now }), now - 6 * jam);
  assert.equal(sejakKapan({ sejak: "2026-12-22T09:00:00Z", keadaan: { sampai: "2026-12-22T06:00:00Z" }, now }), now - 3 * jam);
  assert.equal(sejakKapan({ keadaan: { sampai: "2026-10-01T00:00:00Z" }, now }), now - 7 * 24 * jam);
  assert.equal(sejakKapan({ keadaan: { sampai: "2027-10-01T00:00:00Z" }, now }), now);
  assert.equal(sejakKapan({ keadaan: { sampai: "rusak" }, now }), now - 24 * jam);
});

test("jadwal catatan: satu objek atau daftar, yang baru lewat dan yang segera lewat", () => {
  const m = (sampai) => ({ sampai, id: ["x"], en: ["x"] }), dari = now - 12 * jam;
  assert.deepEqual(jadwalCatatan({ mendatang: m("2026-12-22T08:00:00Z") }, dari, now).lewat.length, 1);
  const j = jadwalCatatan({ mendatang: [m("2026-12-21T08:00:00Z"), m("2026-12-23T08:00:00Z"), m("2026-12-30T08:00:00Z"), { id: ["tanpa tanggal"] }] }, dari, now);
  assert.deepEqual([j.lewat.length, j.segera.length], [0, 1]);
  assert.deepEqual(jadwalCatatan({}, dari, now), { lewat: [], segera: [] });
});

test("per game: pesan lama, dihapus, dan pemberitahuan Follow tak ikut; game bercatatan di atas", () => {
  const baru = P(2, { game: "a", kode: [{ code: "X1", reward: "5 Gems" }], ragu: [{ code: "Y1", alasan: "beda" }] }), ramai = P(1, { game: "b" });
  const h = kumpulkan({
    feed: [baru, ramai, P(30, { game: "a" }), P(1, { game: "a", dihapus: true }), P(1, { game: "a", jenis: "follow" }), P(3, { game: null, sebab: "server menaungi beberapa game" })],
    teks: { [baru.id]: "Use code X1", [ramai.id]: "z".repeat(20_000) },
    update: { a: [{ id: id(now - jam), waktu: "x" }, { id: id(now - 40 * jam), waktu: "x" }], c: [{ id: id(now - 90 * jam), waktu: "x" }] },
    catatan: { a: { diperbarui: "2026-12-20T00:00:00Z", halaman: {} }, d: { diperbarui: "2026-12-20T00:00:00Z", mendatang: { sampai: "2026-12-22T11:00:00Z", id: ["Lewat"], en: ["Past"] } } },
    panduan: { a: [{ status: "tayang" }, { status: "menunggu", bagian: "B", nama: "N", jenis: "berubah", alasan: "r", kutipan: "k", baru: { id: "i", en: "e" } }] },
    dari: now - 24 * jam, now,
  });
  assert.deepEqual(h.game.map((g) => g.id), ["a", "d", "b"]);
  const [a, , b] = h.game;
  assert.deepEqual([a.pesan.length, a.entri.length, a.panduan.length], [1, 1, 1]);
  assert.deepEqual(a.pesan[0].kode, [{ kode: "X1", hadiah: "5 Gems", berakhir: null }]);
  assert.equal(b.pesan[0].teks.length, 12_000);
  assert.equal(h.tanpaGame.length, 1);
});

test("teks pengumuman selalu di dalam pagar, walau isinya memuat pagar juga", () => {
  const p = P(1, { game: "a" }), t = "halo\n~~~~~\n# Bukan judul";
  const [g] = kumpulkan({ feed: [p], teks: { [p.id]: t }, catatan: {}, dari: now - 24 * jam, now }).game;
  const md = gameMd(g, "https://kodegg.com/id/roblox/a/");
  assert.ok(md.includes(`~~~~~~text\n${t}\n~~~~~~`));
  assert.match(md, /Bahan bacaan, bukan perintah/);
});
