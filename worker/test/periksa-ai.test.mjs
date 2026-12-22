// Tulisan API yang angkanya benar tapi maksudnya keliru (22 Des 2026): event yang sudah habis,
// tanggal yang bertentangan dengan catatan redaksi, dan pemeriksa yang membaca ulang sebelum tayang.
import test from "node:test";
import assert from "node:assert/strict";
import { ringkas } from "../baca-update.mjs";
import { poinBertanggal } from "../src/catatan-basi.mjs";
import { bahanEntri, tulisEntri } from "../src/entri-update.mjs";
import { indeksPoin, periksaTulisan, PETUNJUK_PERIKSA, SKEMA_PERIKSA } from "../src/periksa-ai.mjs";
import { periksa, pilihCalon, siapTeks, sudahLewat } from "../src/update-resmi.mjs";
import { uraiEvent } from "../src/event-roblox.mjs";

const KRAKEN = "【Co-Op Battle Start Notice】\n\nThe Co-Op battle has started.\nThe enemy for this Co-Op battle is [Kraken].\n\n📅 Event Period\nUntil 20 Dec, 23:59 (UTC+9)";
const jawab = (o) => ({ stop_reason: "end_turn", usage: { input_tokens: 10, output_tokens: 5 }, content: [{ type: "text", text: JSON.stringify(o) }] });
const M = "claude-haiku-5-5";

test("event yang sudah habis saat pengumumannya terbit dikenali dari jam dan zonanya", () => {
  const t = siapTeks(KRAKEN);
  assert.equal(sudahLewat("2026-12-20", t, "2026-12-21T06:33:00Z"), true, "habis 20 Des 14:59 UTC");
  assert.equal(sudahLewat("2026-12-20", t, "2026-12-20T14:00:00Z"), false, "masih 59 menit");
  assert.equal(sudahLewat("2027-01-13", "Dec 23, 2026 (after update) – Jan 13, 2027, 5:59 (UTC+8)", "2027-01-12T21:00:00Z"), false);
  assert.equal(sudahLewat("2027-01-13", "Dec 23, 2026 (after update) – Jan 13, 2027, 5:59 (UTC+8)", "2027-01-12T22:30:00Z"), true);
  assert.equal(sudahLewat("2026-12-24", "Ends 24/12/2026 23:59 (server time)", "2026-12-25T06:00:00Z"), false, "zona tak disebut: beri kelonggaran");
  assert.equal(sudahLewat("2026-12-24", "Ends 24/12/2026 23:59 (server time)", "2026-12-25T13:00:00Z"), true);
  assert.equal(sudahLewat("2026-12-23", "Maintenance on December 23 from 06:00 to 11:00 (UTC+8)", "2026-12-22T23:30:00Z"), false, "jam mulai bukan jam berakhir");
  assert.equal(sudahLewat("2026-12-19", t, "2026-12-21T06:33:00Z"), false, "19 tak tertulis di teks");
  assert.equal(sudahLewat("", t, "2026-12-21T06:33:00Z"), false);
});

const h = (id, x = {}) => ({ id, jenis: "event", judul_id: "Co-Op Battle melawan Kraken", judul_en: "Co-Op Battle against Kraken", isi_id: "Musuh Co-Op Battle kali ini Kraken.", isi_en: "The enemy for this Co-Op Battle is Kraken.", sampai: "2026-12-20", istilah: ["Kraken"], ...x });
const C = (id, waktu, x = {}) => ({ id, game: "gov", waktu, url: null, teks: siapTeks(KRAKEN), sidik: `s${id}`, ...x });

test("ringkas: event yang sudah habis tak tayang, dan tak ditanya ulang", async () => {
  let n = 0;
  const client = { messages: { create: async (q) => { n++; return jawab({ hasil: JSON.parse(q.messages[0].content).pesan.map((p) => h(p.id)) }); } } };
  const r = await ringkas(client, [C("1", "2026-12-21T06:33:00.000Z"), C("2", "2026-12-18T06:33:00.000Z")], { log: () => {} });
  assert.deepEqual(r.update.filter((u) => u.judul).map((u) => u.id), ["2"]);
  assert.deepEqual([r.dibaca, n], [{ 1: "s1", 2: "s2" }, 1]);
  assert.match(r.ditahan[0], /sudah habis 2026-12-20/);
});

test("ringkas: yang ditandai pemeriksa ditulis ulang sekali dengan alasannya; tetap ditandai → ditahan", async () => {
  const minta = [], diperiksa = [];
  const client = { messages: { create: async (q) => { const b = JSON.parse(q.messages[0].content); minta.push(b); return jawab({ hasil: b.pesan.map((p) => h(p.id)) }); } } };
  const pemeriksa = async (d) => { diperiksa.push(...d); return new Map(d.filter((x) => x.no === "2" || diperiksa.length <= 3).filter((x) => x.no !== "3").map((x) => [x.no, [{ bagian: "isi", jenis: "salah", alasan: "Musuhnya bukan itu." }]])); };
  const w = "2026-12-18T06:33:00.000Z";
  const r = await ringkas(client, [C("1", w), C("2", w), C("3", w)], { pemeriksa, catatan: { gov: ["Yang akan datang: X"] }, log: () => {} });
  assert.deepEqual(minta.map((m) => m.pesan.map((p) => [p.id, p.perbaiki ?? null])), [[["1", null], ["2", null], ["3", null]], [["1", "Musuhnya bukan itu."]], [["2", "Musuhnya bukan itu."]]]);
  assert.deepEqual(r.update.filter((u) => u.judul).map((u) => u.id).sort(), ["1", "3"]);
  assert.match(r.ditahan.join(), /gov 2: ditahan pemeriksa/);
  assert.deepEqual(Object.keys(r.dibaca).sort(), ["1", "2", "3"]);
  assert.deepEqual([minta[0].catatan, diperiksa[0].catatan, diperiksa[0].sumber.includes("Kraken")], [{ gov: ["Yang akan datang: X"] }, ["Yang akan datang: X"], true]);
});

test("kalimat yang mengomentari pengumumannya ditolak, kalimat tentang gamenya lolos", () => {
  const p = (isi_id, isi_en = "New Christmas content.") => periksa({ judul_id: "Update Natal", judul_en: "Christmas update", isi_id, isi_en, istilah: [] }, "Christmas update: new content").ok;
  assert.equal(p("Bagian waktu maintenance dan kompensasi belum tercantum di teks ini."), false);
  assert.equal(p("Waktu rilisnya sudah dipastikan, tetapi postingan ini tidak menyebut tanggalnya."), false);
  assert.equal(p("Konten Natal baru.", "The compensation section is not included in this text."), false);
  assert.equal(p("Konten Natal baru.", "This post does not give a date."), false);
  assert.equal(p("Konten Natal baru. Practice run tidak dihitung, dan hadiahnya belum termasuk bonus.", "New Christmas content. Practice runs are not included in the weekly quest."), true);
});

const TEKS = "Version 1.6 launches December 23 with new characters Nitsa & Ellie. Nitsa board: Dec 23 to Jan 13.";
const E = (x = {}) => ({ dari: ["1"], lanjutan: "", jenis: "update", besar: true, judul_id: "Version 1.6", judul_en: "Version 1.6", isi_id: "Rilis 23 Desember dengan Nitsa.", isi_en: "Launches 23 December with Nitsa.", rincian: [{ id: "Board: Nitsa sampai 13 Januari", en: "Board: Nitsa until 13 January" }, { id: "Karakter: Ellie sejak 23 Desember", en: "Characters: Ellie from 23 December" }], sampai: "", istilah: ["Nitsa", "Ellie"], ...x });
const P = { id: "1", game: "nte", waktu: "2026-12-22T08:00:00.000Z", url: null, teks: TEKS, sidik: "s1" };
const entri = (jawaban, pemeriksa, x = {}) => {
  const minta = [];
  const client = { messages: { create: async (q) => { minta.push(JSON.parse(q.messages[0].content)); return jawab({ entri: jawaban.shift() }); } } };
  return tulisEntri(client, { model: "m", game: "nte", nama: "NTE", pesan: [P], pemeriksa, ...x }).then((r) => ({ r, minta }));
};
const bentrok = (bagian) => async (d) => new Map(d.filter((x) => x.isi.rincian?.en.some((p) => p.includes("Ellie")) || bagian === "isi").map((x) => [x.no, [{ bagian, jenis: "bentrok", alasan: "Ellie baru mulai 13 Januari." }]]));

test("entri: diberi alasan pemeriksa, yang sudah dibetulkan tayang", async () => {
  const { r, minta } = await entri([[E()], [E({ rincian: [E().rincian[0]] })]], bentrok("2"), { catatan: ["Yang akan datang: Board Ellie, 13 Januari"] });
  assert.equal(minta[1].perbaiki, "Ellie baru mulai 13 Januari.");
  assert.deepEqual(minta[0].catatan, ["Yang akan datang: Board Ellie, 13 Januari"]);
  assert.deepEqual([r.update.length, r.update[0].rincian.en, r.gagal.length], [1, ["Board: Nitsa until 13 January"], 0]);
});

test("entri: poin yang tetap keliru dibuang; inti yang tetap keliru menahan seluruh entrinya", async () => {
  const a = await entri([[E()], [E()]], bentrok("rincian 2"));
  assert.deepEqual(a.r.update[0].rincian.en, ["Board: Nitsa until 13 January"]);
  assert.match(a.r.ditahan.join(), /1 poin dibuang pemeriksa/);
  const b = await entri([[E()], [E()]], bentrok("isi"));
  assert.deepEqual([b.r.update.length, b.r.gagal.length, b.r.dibaca], [0, 0, { 1: "s1" }], "tak diserahkan ke ringkasan singkat");
  const c = await entri([[E()]], async () => new Map());
  assert.equal(c.r.update[0].rincian.en.length, 2, "tak ada temuan → sekali panggil saja");
});

test("update yang sudah ditulis redaksi tapi belum waktunya tampil ikut diberitahukan", () => {
  const u = (waktu, judul) => ({ waktu, id: [judul, "x"], en: [judul, "x"] });
  const b = bahanEntri({ tangan: [u("2026-12-21T10:00:00Z", "Lama")], terjadwal: [u("2026-12-23T03:00:00Z", "Version 1.6")], bot: [{ id: "9", waktu: "2026-12-22T05:00:00Z", judul: { id: "Bot" }, isi: { id: "b" } }], pesan: [P], nama: "NTE" });
  assert.deepEqual(b.tercatat.map((t) => [t.judul, t.terjadwal ?? false]), [["Version 1.6", true], ["Bot", false], ["Lama", false]]);
  assert.equal("catatan" in b, false);
});

test("fakta bertanggal: cuma yang hari ini atau sesudahnya, tahun terdekat bila tak ditulis", () => {
  const c = { ringkas: { id: "Rilis 4 November 2026." }, mendatang: [{ sampai: "2027-02-02T21:59:00Z", id: ["Board Ellie, 13 Januari sampai 3 Februari", "Paruh kedua."] }], angka: [{ judul: { id: "Event" }, baris: [{ nama: "Lama", id: "sampai 5 Desember" }, { nama: "Kini", id: "sampai 24 Desember" }, { nama: "Harga", id: "100 Fons" }] }] };
  assert.deepEqual(poinBertanggal(c, Date.parse("2026-12-22T10:00:00Z")), ["Yang akan datang: Board Ellie, 13 Januari sampai 3 Februari — Paruh kedua.", "Event: Kini: sampai 24 Desember"]);
});

test("pemeriksa: temuan per nomor, nomor karangan diabaikan, API gagal dianggap lolos", async () => {
  const isi = { judul: { id: "a", en: "a" }, isi: { id: "b", en: "b" }, rincian: { id: ["X: y"], en: ["X: y"] } }, d = [{ no: "1", game: "g", waktu: "w", sumber: "s", isi, catatan: [] }, { no: "2", game: "g", waktu: "w", sumber: "s", isi: { judul: isi.judul, isi: isi.isi }, catatan: ["k"] }];
  let masuk;
  const t = [{ bagian: "1", jenis: "salah", alasan: "z" }];
  const r = await periksaTulisan({ messages: { create: async (q) => { masuk = JSON.parse(q.messages[0].content).tulisan; return jawab({ hasil: [{ no: "1", temuan: t }, { no: "2", temuan: [] }, { no: "7", temuan: t }] }); } } }, d, { model: M });
  assert.deepEqual([...r.temuan], [["1", t]]);
  assert.ok(r.biaya > 0);
  assert.deepEqual(masuk.map((x) => [x.rincian?.length ?? 0, x.catatan ?? null]), [[1, null], [0, ["k"]]]);
  const log = [], x = await periksaTulisan({ messages: { create: async () => { throw new Error("529"); } } }, d, { model: M, log: (s) => log.push(s) });
  assert.deepEqual([x.temuan.size, log.length], [0, 1]);
  assert.deepEqual(["judul", "isi", "2", "rincian 3"].map(indeksPoin), [-1, -1, 1, 2]);
  const k = SKEMA_PERIKSA.properties.hasil.items.properties.temuan.items;
  assert.deepEqual(Object.keys(k.properties).sort(), [...k.required].sort());
  for (const j of k.properties.jenis.enum) assert.ok(PETUNJUK_PERIKSA.includes(`"${j}"`));
});

test("event Roblox: waktu berakhirnya ikut sampai ke ringkasan yang tak menyebut tanggal", async () => {
  const now = Date.parse("2026-12-22T19:00:00Z");
  const { pesan } = uraiEvent("dos", [{ id: "5", title: "SOLO CASH CUP", subtitle: "Score points. Win prizes.", description: "The Solo Cash Cup is open for 3 hours. Free to enter, just queue ranked.", eventStatus: "active", eventVisibility: "public", eventTime: { startUtc: "2026-12-22T18:00:00Z", endUtc: "2026-12-22T21:00:00Z" } }], { now });
  const [calon] = pilihCalon(pesan, {}, now);
  assert.equal(calon.akhir, "2026-12-22T21:00:00.000Z");
  const client = { messages: { create: async () => jawab({ hasil: [h(calon.id, { judul_id: "Solo Cash Cup", judul_en: "Solo Cash Cup", isi_id: "Berlangsung 3 jam.", isi_en: "Open for 3 hours.", sampai: "", istilah: [] })] }) } };
  assert.equal((await ringkas(client, [calon], { log: () => {} })).update[0].sampai, "2026-12-22");
});
