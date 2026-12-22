// Tulisan update yang dua kali tak lolos pemeriksaan: tetap tak tayang, tapi pemilik situs dikabari.
import test from "node:test";
import assert from "node:assert/strict";
import { ringkas } from "../baca-update.mjs";
import { gameMd, kumpulkan } from "../bahan-editor.mjs";
import { ditahanBerlaku, gabungUpdateResmi } from "../src/gabung-update.mjs";
import { LABEL, MAKS_BUKA, penanda, rencanaDitahan } from "../src/update-ditahan.mjs";

const w = "2026-12-22T06:33:00.000Z", ASLI = "The Co-Op battle has started. The enemy is [Kraken]. Thanks @everyone";
const C = (id, x = {}) => ({ id, game: "gov", waktu: w, url: `https://discord.com/channels/1/2/${id}`, teks: ASLI, sidik: `s${id}`, ...x });
const h = (id, x = {}) => ({ id, jenis: "update", judul_id: "Co-Op Battle melawan Kraken", judul_en: "Co-Op Battle against Kraken", isi_id: "Musuhnya Kraken.", isi_en: "The enemy is Kraken.", sampai: "", istilah: ["Kraken"], ...x });
const klien = (buat, stop = "end_turn") => ({ messages: { create: async (q) => ({ stop_reason: stop, usage: {}, content: [{ type: "text", text: JSON.stringify({ hasil: JSON.parse(q.messages[0].content).pesan.map(buat) }) }] }) } });
const info = (id) => ({ nama: `Game ${id}`, url: `https://kodegg.com/id/game/${id}/` });
const T = (id, x = {}) => ({ id, game: "gov", waktu: w, url: null, sidik: `s${id}`, pada: "2026-12-22T07:00:00.000Z", alasan: "angka 99 tak ada di pengumuman", teks: ASLI, ...x });

test("ringkas: yang ditahan pemeriksa, pagar, atau tak terjawab dicatat untuk email; yang lolos dan yang bukan update tidak", async () => {
  const pemeriksa = async (d) => new Map(d.filter((x) => x.no === "1").map((x) => [x.no, [{ bagian: "isi", jenis: "salah", alasan: "Musuhnya bukan itu." }]]));
  const r = await ringkas(klien((p) => (p.id === "2" ? h("2", { isi_id: "Diskon 99% dibuka." }) : p.id === "4" ? h("4", { jenis: "lain" }) : h(p.id))), ["1", "2", "3", "4"].map((i) => C(i)), { pemeriksa, log: () => {} });
  assert.deepEqual(r.update.filter((u) => u.judul).map((u) => u.id), ["3"]);
  const per = Object.fromEntries(r.tahan.map((t) => [t.id, t]));
  assert.deepEqual(Object.keys(per), ["1", "2"], "sekali saja per pengumuman, bukan tiap percobaan");
  assert.equal(per[1].alasan, "Musuhnya bukan itu.");
  assert.match(per[2].alasan, /99/);
  assert.deepEqual([per[1].tulisan, per[1].teks, per[1].sidik, per[1].url], ["Co-Op Battle melawan Kraken: Musuhnya Kraken.", ASLI, "s1", "https://discord.com/channels/1/2/1"]);
  const t = await ringkas(klien((p) => h(p.id), "refusal"), [C("5")], { log: () => {} });
  assert.deepEqual([t.tahan.length, t.tahan[0].tulisan], [1, undefined]);
  assert.match(t.tahan[0].alasan, /refusal/);
});

test("ringkas: event yang sudah habis memang tak perlu tayang, jadi tak dikabarkan", async () => {
  const teks = "Co-Op battle. The enemy is [Kraken]. Until 20 Dec, 23:59 (UTC+9)";
  const r = await ringkas(klien((p) => h(p.id, { jenis: "event", sampai: "2026-12-20" })), [C("1", { teks })], { log: () => {} });
  assert.deepEqual([r.ditahan.length, r.tahan], [1, []]);
});

test("daftar ditahan: hilang begitu tayang, dibaca ulang, atau keluar dari `dibaca`; dua proses digabung", () => {
  const u = { update: { gov: [{ id: "2", waktu: w }] }, dibaca: { 1: "s1", 2: "s2", 3: "baru" } };
  assert.deepEqual(ditahanBerlaku([T("1"), T("2"), T("3"), T("4")], u).map((t) => t.id), ["1"]);
  assert.equal(ditahanBerlaku([T("1", { pada: "2026-12-22T09:00:00Z", alasan: "baru" }), T("1")], u)[0].alasan, "baru");
  const a = { v: 1, update: {}, dibaca: { 1: "s1" }, ditahan: [T("1")] }, b = { v: 1, update: {}, dibaca: { 5: "s5" }, ditahan: [T("5")] };
  assert.deepEqual(gabungUpdateResmi(a, b).ditahan.map((t) => t.id), ["1", "5"]);
  assert.deepEqual(gabungUpdateResmi({ ...a, ditahan: undefined }, b).ditahan.map((t) => t.id), ["5"]);
  assert.equal("ditahan" in gabungUpdateResmi({ v: 1, update: {}, dibaca: {} }, { v: 1, update: {}, dibaca: {} }), false);
});

test("email: satu issue per pengumuman, sebutan dari teks orang lain dimatikan, dan tak dikirim dua kali", () => {
  const [x, ...lain] = rencanaDitahan({ ditahan: [T("1", { tulisan: "Judul: isi", url: "https://discord.com/x" })] }, [], {}, info, { mention: "pemilik" });
  assert.deepEqual([lain.length, x.aksi, x.title], [0, "buka", "[UPDATE] Game gov: tulisan bot ditahan, belum tayang"]);
  assert.match(x.body, /angka 99 tak ada di pengumuman/);
  assert.match(x.body, /Judul: isi/);
  assert.ok(!x.body.includes("@everyone") && x.body.includes("@pemilik"));
  for (const state of ["open", "closed"]) assert.deepEqual(rencanaDitahan({ ditahan: [T("1")] }, [{ number: 9, state, created_at: "2026-12-22T07:05:00Z", body: x.body }], {}, info), []);
  assert.equal(rencanaDitahan({ ditahan: Array.from({ length: 9 }, (_, i) => T(String(i))) }, [], {}, info).length, MAKS_BUKA);
  assert.equal(LABEL, "update-ditahan");
});

test("email: yang sudah tertulis di catatan tak dikirim, dan issue-nya ditutup begitu kabarnya ada di situs", () => {
  const c = (diperbarui, waktu) => ({ gov: { diperbarui, update: [{ waktu }] } });
  assert.equal(rencanaDitahan({ ditahan: [T("1")] }, [], c("2026-12-22T08:00:00Z", "2026-12-01T00:00:00Z"), info).length, 0, "catatannya diperbarui sesudah ditahan");
  assert.equal(rencanaDitahan({ ditahan: [T("1")] }, [], c("2026-12-22T06:50:00Z", "2026-12-22T06:33:00Z"), info).length, 0, "entri tangan sudah memuatnya");
  assert.equal(rencanaDitahan({ ditahan: [T("1")] }, [], c("2026-12-20T00:00:00Z", "2026-12-20T00:00:00Z"), info).length, 1);
  const [{ body }] = rencanaDitahan({ ditahan: [T("1")] }, [], {}, info), issue = { number: 9, state: "open", created_at: "2026-12-22T07:05:00Z", body };
  assert.ok(body.includes(penanda("1")));
  assert.deepEqual(rencanaDitahan({ update: { gov: [{ id: "1", judul: { id: "a" } }] } }, [issue], {}, info).map((x) => [x.aksi, x.nomor]), [["tutup", 9]]);
  assert.deepEqual(rencanaDitahan({}, [issue], c("2026-12-22T08:00:00Z", "2026-12-22T08:00:00Z"), info).map((x) => x.aksi), ["tutup"]);
  assert.deepEqual(rencanaDitahan({}, [issue], {}, info), [], "belum ada yang menulisnya: tetap terbuka");
  assert.deepEqual(rencanaDitahan({}, [{ ...issue, state: "closed" }], c("2026-12-22T08:00:00Z", w), info), []);
});

test("bahan editor memuat tulisan yang ditahan sejak pemeriksaan terakhir", () => {
  const k = kumpulkan({ feed: [], teks: {}, update: {}, catatan: {}, ditahan: [T("1"), T("2", { pada: "2026-12-20T00:00:00Z" })], dari: Date.parse("2026-12-22T00:00:00Z"), now: Date.parse("2026-12-22T12:00:00Z") });
  assert.deepEqual(k.game.map((g) => [g.id, g.tahan.length]), [["gov", 1]]);
  assert.match(gameMd(k.game[0], "u"), /DITAHAN pemeriksa[\s\S]*angka 99/);
});
