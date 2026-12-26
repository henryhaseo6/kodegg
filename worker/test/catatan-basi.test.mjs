// Penjaga catatan game (src/catatan-basi.mjs, cek-catatan.mjs, alarm-catatan.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { gabungTemuan, pilihBasi, poinCatatan, rencanaBasi, saringTemuan } from "../src/catatan-basi.mjs";
import { cekCatatan } from "../cek-catatan.mjs";
import { semuaCatatan } from "../../site/src/lib/catatan.mjs";

const NOW = Date.parse("2026-12-20T12:00:00Z");
const idDari = (iso) => String(BigInt(Date.parse(iso) - 1420070400000) << 22n);
const C = {
  diperbarui: "2026-12-18T19:00:00Z",
  ringkas: { id: "Game bola.", en: "Football game." },
  mendatang: [{ sampai: "2026-12-19T00:00:00Z", id: ["Lewat", "Sudah lewat."], en: ["Past", "Past."] }, { sampai: "2026-12-27T00:00:00Z", id: ["Weekend League", "Mulai 26 Desember."], en: ["Weekend League", "Starts 26 December."] }],
  tier: { judul: { id: "Tier list", en: "Tier list" }, ket: { id: "Resmi.", en: "Official." }, daftar: [{ nama: { id: "Unit", en: "Units" }, S: "Aaa", A: "Bbb" }] },
  angka: { judul: { id: "Angka", en: "Numbers" }, ket: { id: "Dari developer.", en: "From the developer." }, baris: [{ nama: "Club match", id: "Selesai saat selisih 15 gol.", en: "Ends at a 15-goal lead." }] },
  lain: [{ id: ["Cheat", "Jangan."], en: ["Cheats", "Don't."] }],
};

test("poin catatan: semua bagian bernomor, yang tanggalnya lewat tak ikut", () => {
  const p = poinCatatan(C, NOW);
  assert.deepEqual(p.map((x) => x.no), ["ringkas", "mendatang2", "tier.ket", "tier.1", "angka1.ket", "angka1.1", "lain1"]);
  assert.equal(p.find((x) => x.no === "tier.1").teks, "Unit: S = Aaa; A = Bbb");
  assert.equal(p.find((x) => x.no === "angka1.1").teks, "Club match: Selesai saat selisih 15 gol.");
  assert.equal(p.find((x) => x.no === "mendatang2").teks, "Weekend League — Mulai 26 Desember.");
});

test("poin catatan: semua catatan sungguhan terurai, nomor tak kembar, tak ada teks Inggris atau [object]", () => {
  for (const [id, c] of semuaCatatan()) {
    const p = poinCatatan(c, 0);
    assert.ok(p.length >= 8, `${id}: ${p.length} poin`);
    assert.equal(new Set(p.map((x) => x.no)).size, p.length, id);
    for (const x of p) { assert.ok(x.bagian && x.teks.length > 3, `${id} ${x.no}`); assert.doesNotMatch(x.teks, /\[object|undefined/); }
    assert.ok(Date.parse(c.diperbarui), `${id}: diperbarui harus tanggal, dipakai untuk menutup alarm`);
  }
});

test("calon: hanya game bercatatan, dan pengumuman yang terbit sesudah catatannya ditulis", () => {
  const teks = "Club matches now end when one side is twenty goals ahead, down from before. Enjoy!";
  const p = (waktu, game, o = {}) => { const id = idDari(waktu); return { p: { id, game, waktu, url: `https://discord.com/channels/1/2/${id}`, ...o }, teks }; };
  const r = pilihBasi([p("2026-12-18T10:00:00Z", "rs"), p("2026-12-19T10:00:00Z", "rs"), p("2026-12-19T11:00:00Z", "lain")], {}, { rs: C }, NOW);
  assert.deepEqual(r.map((x) => [x.game, x.waktu]), [["rs", "2026-12-19T10:00:00.000Z"]]);
});

test("pagar: poin karangan, kutipan karangan, dan pengulangan isi catatan ditolak", () => {
  const poin = [...poinCatatan(C, NOW), { no: "x", bagian: "B", teks: "Mercy rule of 15 goals" }];
  const teks = "Mercy rule of 20 goals in club matches.\nMercy rule of 15 goals is gone.";
  const r = saringTemuan([
    { no: "angka1.1", jenis: "berubah", kutipan: "Mercy rule of 20 goals", alasan: "Dari 15 jadi 20." },
    { no: "angka1.1", jenis: "berubah", kutipan: "Mercy rule of 20 goals", alasan: "Dobel." },
    { no: "angka9", jenis: "berubah", kutipan: "Mercy rule of 20 goals", alasan: "" },
    { no: "tier.1", jenis: "berubah", kutipan: "Aaa was nerfed", alasan: "" },
    { no: "x", jenis: "berubah", kutipan: "Mercy rule of 15 goals", alasan: "" },
  ], poin, teks);
  assert.deepEqual(r.lolos.map((x) => [x.no, x.alasan]), [["angka1.1", "Dari 15 jadi 20."]]);
  assert.equal(r.ditolak.length, 3);
});

const T = (iso, o = {}) => ({ id: idDari(iso), game: "rs", waktu: iso, url: "https://discord.com/channels/1/2/3", poin: [{ no: "angka1.1", bagian: "Angka", teks: "Selesai saat selisih 15 gol.", jenis: "berubah", kutipan: "Mercy rule of 20 goals @everyone", alasan: "Dari 15 gol jadi 20 gol." }], ...o });
const G = { rs: { nama: "Ragdoll Soccer", url: "https://kodegg.com/id/roblox/rs/", diperbarui: C.diperbarui } };

test("temuan hilang begitu catatannya diperbarui, sudah tua, atau pengumumannya dibaca ulang tanpa temuan", () => {
  const a = T("2026-12-19T10:00:00Z"), b = T("2026-12-19T15:00:00Z");
  assert.equal(gabungTemuan([a], [b], { rs: C }, NOW).length, 2);
  assert.deepEqual(gabungTemuan([a], [b], { rs: { ...C, diperbarui: "2026-12-19T12:00:00Z" } }, NOW).map((t) => t.id), [b.id]);
  assert.equal(gabungTemuan([a], [{ ...a, poin: [] }], { rs: C }, NOW).length, 0);
  assert.equal(gabungTemuan([a], [], { rs: C }, NOW + 40 * 864e5).length, 0);
});

test("issue: satu per game, temuan susulan jadi komentar, yang sudah dikirim tak diulang", () => {
  const a = T("2026-12-19T10:00:00Z"), b = T("2026-12-19T15:00:00Z");
  const [x, ...sisa] = rencanaBasi([a], [], G, { mention: "pemilik" });
  assert.equal(sisa.length, 0);
  assert.equal(x.aksi, "buka");
  assert.match(x.title, /^\[CATATAN\] Ragdoll Soccer: 1 bagian/);
  assert.match(x.body, /Dari 15 gol jadi 20 gol\./);
  assert.match(x.body, /Selesai saat selisih 15 gol\./);
  assert.match(x.body, /\n@pemilik$/);
  assert.doesNotMatch(x.body, /@everyone/); // sebutan pihak ketiga dimatikan
  const buka = { number: 7, state: "open", body: x.body, created_at: "2026-12-19T11:00:00Z" };
  assert.deepEqual(rencanaBasi([a], [buka], G), []);
  const [y] = rencanaBasi([a, b], [buka], G);
  assert.equal(y.aksi, "tambah");
  assert.equal(y.nomor, 7);
  assert.ok(y.body.startsWith(x.body) && y.body.includes(b.id) && !y.komentar.includes(a.id));
  assert.deepEqual(rencanaBasi([a, b], [{ ...buka, body: y.body }], G), []);
});

test("issue: ditutup pemilik situs → tak dikirim lagi; catatan diperbarui → tertutup sendiri", () => {
  const a = T("2026-12-19T10:00:00Z"), [x] = rencanaBasi([a], [], G);
  const i = { number: 7, body: x.body, created_at: "2026-12-19T11:00:00Z" };
  assert.deepEqual(rencanaBasi([a], [{ ...i, state: "closed" }], G), []);
  assert.deepEqual(rencanaBasi([], [{ ...i, state: "open" }], G), []); // temuannya cuma kedaluwarsa, catatannya belum disentuh
  const [t] = rencanaBasi([], [{ ...i, state: "open" }], { rs: { ...G.rs, diperbarui: "2026-12-20T09:00:00Z" } });
  assert.deepEqual([t.aksi, t.nomor], ["tutup", 7]);
});

test("alur lengkap: dibandingkan sekali, disimpan, tak ditanya lagi; API gagal → tetap di antrean", async () => {
  const data = await mkdtemp(join(tmpdir(), "basi-"));
  // Pengumumannya harus lebih baru dari catatannya yang asli, jadi jamnya dihitung dari `diperbarui` catatan itu.
  const { default: catatan } = await import("../../site/src/catatan/ragdoll-soccer.mjs");
  const waktu = new Date(Date.parse(catatan.diperbarui) + 36e5).toISOString(), id = idDari(waktu), kini = Date.parse(waktu) + 36e5;
  const semua = [{ p: { id, game: "ragdoll-soccer", waktu, url: `https://discord.com/channels/1/2/${id}` }, teks: "There is now a mercy rule of 20 goals in club matches, up from 15. Have fun everyone out there!" }];
  let n = 0;
  const client = { messages: { create: async ({ messages }) => {
    n++;
    const m = JSON.parse(messages[0].content), poin = m.poin.find((p) => p.teks.includes("15 gol"));
    return { stop_reason: "end_turn", usage: { input_tokens: 10, output_tokens: 5 }, content: [{ type: "text", text: JSON.stringify({ hasil: m.pesan.map((p) => ({ id: p.id, temuan: [{ no: poin.no, jenis: "berubah", kutipan: "mercy rule of 20 goals in club matches", alasan: "Dari 15 gol jadi 20 gol." }] })) }) }] };
  } } };
  const rusak = { messages: { create: async () => { throw new Error("529"); } } };
  const gagal = await cekCatatan(semua, { data, client: rusak, now: kini });
  assert.deepEqual([gagal.temuan.length, Object.keys(gagal.dibaca).length], [0, 0]);
  const r = await cekCatatan(semua, { data, client, now: kini });
  assert.equal(r.temuan[0].poin[0].jenis, "berubah");
  await cekCatatan(semua, { data, client, now: kini });
  assert.equal(n, 1);
  assert.equal(JSON.parse(await readFile(join(data, "catatan-basi.json"), "utf8")).temuan.length, 1);
});
