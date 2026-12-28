// Forward yang digantikan salinan Follow: kabarnya pindah ke salinannya, bukan hilang (ditemukan 28 Des 2026).
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { gantikanForward } from "../src/kotak-masuk.mjs";
import { gabungUpdate, pilihCalon, sidik, siapTeks, wariskanSalinan } from "../src/update-resmi.mjs";

const NOW = Date.parse("2026-12-28T09:00:00Z"), URL1 = "https://discord.com/channels/1/2/1587018514756141161", ISI = "Maintenance runs on 31 December and the phone needs at least 18GB of free space.";
const F = { id: "1587018836304072816", waktu: "2026-12-28T08:05:00Z", game: "gov", platform: "mobile", url: URL1, masuk: "forward", kode: [] }, S = { id: "1587023757698928746", waktu: "2026-12-28T08:25:00Z", game: "gov", platform: "mobile", url: URL1, kode: [] };
const entri = (id) => ({ id, waktu: "2026-12-28T08:05:00Z", url: URL1, jenis: "jadwal", judul: { id: "Maintenance", en: "Maintenance" }, isi: { id: "x", en: "x" } });
const lama = { update: { gov: [entri(F.id)], lain: [{ ...entri("9"), url: null }] }, dibaca: { [F.id]: sidik(siapTeks(ISI)) } };
/** Satu putaran bot: wariskan, buang yang ditarik, pilih yang perlu dibaca. */
function putaran(pesan, teks, l = lama) {
  const semua = gantikanForward(pesan).map((p) => ({ p, teks: teks[p.id] ?? ISI })), w = wariskanSalinan(semua, l);
  return { ...w, update: gabungUpdate(w.update, [], { dihapus: new Set(semua.filter(({ p }) => p.dihapus).map(({ p }) => p.id)), now: NOW }), calon: pilihCalon(semua, w.dibaca, NOW).map((x) => x.id) };
}

test("salinan Follow tiba: entrinya pindah, tak dibaca AI lagi, dan bertahan di putaran berikutnya", () => {
  const r = putaran([F, S], {});
  assert.deepEqual(r.update.gov, [{ ...entri(F.id), id: S.id }]);
  assert.deepEqual([r.calon, r.dibaca[S.id], r.update.lain.length, lama.update.gov[0].id], [[], lama.dibaca[F.id], 1, F.id]);
  const lagi = putaran([F, S], {}, r);
  assert.deepEqual([lagi.update.gov, lagi.calon], [r.update.gov, []]);
});

test("salinannya sudah diedit: dibaca ulang, dan tak boleh disisihkan sebagai obrolan", () => {
  const r = putaran([F, S], { [S.id]: ISI.replace("18GB", "20GB") });
  assert.deepEqual([r.update.gov, r.calon, [...r.pengganti], r.dibaca[S.id]], [undefined, [S.id], [S.id], undefined]);
});

test("semua salinannya ditarik, atau tautannya milik pesan lain: tetap dibuang", () => {
  const hapus = (p) => ({ ...p, dihapus: true });
  assert.equal(putaran([hapus(F), hapus(S)], {}).update.gov, undefined);
  assert.equal(putaran([hapus(F), { ...S, url: URL1 + "9" }], {}).update.gov, undefined);
  assert.equal(putaran([hapus(F), { ...S, game: "gi" }], {}).update.gov, undefined);
  assert.equal(putaran([hapus(F), { ...F, id: "7", masuk: undefined, url: null }], {}).update.gov, undefined);
});

test("salinannya sudah punya entri sendiri: tak jadi dobel", () => {
  const r = putaran([F, S], {}, { update: { gov: [entri(F.id), { ...entri(S.id), isi: { id: "y", en: "y" } }] }, dibaca: { ...lama.dibaca, [S.id]: lama.dibaca[F.id] } });
  assert.deepEqual(r.update.gov.map((u) => [u.id, u.isi.id]), [[S.id, "y"]]);
});

test("tak ada entri (kabarnya dinilai tak penting atau ditahan): salinannya tetap dianggap sudah dibaca", () => {
  const r = putaran([F, S], {}, { update: {}, dibaca: lama.dibaca });
  assert.deepEqual([r.update, r.calon, r.pindah.get(F.id)], [{}, [], S.id]);
});

test("baca-update.mjs mewariskan sebelum membuang yang ditarik", () => {
  const s = readFileSync(new URL("../baca-update.mjs", import.meta.url), "utf8"), a = s.indexOf("wariskanSalinan(semua, lama)");
  assert.ok(a > 0 && a < s.indexOf("pilihCalon(semua, lama.dibaca)") && a < s.indexOf("lama.update = gabungUpdate(lama.update, [], { dihapus, permanen })"));
});
