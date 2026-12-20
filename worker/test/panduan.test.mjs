// Perubahan Panduan oleh bot: yang jelas tayang, sisanya menunggu, angka karangan tak pernah lolos, dan hanya
// pemilik repo yang bisa menyetujui.
import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { poinPanduan, terapkanUbah } from "../../site/src/lib/panduan-ubah.mjs";
import { angka, kurangJelas, periksaUsul, usulkan } from "../src/panduan-usul.mjs";
import { idDiIssue, idUsul, isiIssue, keputusan, terapkanBalasan } from "../panduan.mjs";

const C = {
  diperbarui: "2026-12-01T00:00:00Z",
  angka: [{ judul: { id: "Boss", en: "Bosses" }, ket: { id: "Semua boss.", en: "Every boss." }, baris: [
    { nama: "Anton", id: "Punya 1.480 health. Guard-nya 160.", en: "Has 1,480 health. His guards have 160." },
    { nama: { id: "Parry", en: "Parry" }, id: "Jendelanya 0,42 detik.", en: "The window is 0.42 seconds." },
  ] }],
  lain: { id: ["Mulai dari mana", "Ambil quest di City."], en: ["Where to start", "Take quests in the City."] },
};
const P = poinPanduan(C), no = (nama) => P.find((p) => p.nama === nama).no;
const TEKS = "Patch 0.7\n* Anton Health 1480 -> 1400\n* Anton Guard Health 160 -> 140\n* The parry window is longer: 0.42 s to 0.52 s\n* Added boss Viktor with 900 health\n* This weekend only: Anton Health 1480 -> 700";
const U = (x = {}) => ({ no: no("Anton"), jenis: "berubah", nama_baru: "", baru_id: "Punya 1.400 health. Guard-nya 140.", baru_en: "Has 1,400 health. His guards have 140.", kutipan: "* Anton Health 1480 -> 1400\n* Anton Guard Health 160 -> 140", alasan: "Health Anton turun.", ...x });
const nilai = (x) => { const c = periksaUsul(U(x), P, TEKS); return c.ok ? { ...c.usul, kurang: kurangJelas(c.usul, TEKS) } : c.alasan; };

test("angka dibaca sama di dua gaya penulisan", () => {
  assert.deepEqual(angka("4.683 4,683 0,52 0.52 1.25x v0.7"), ["4683", "4683", "0.52", "0.52", "1.25", "0.7"]);
});

test("angka lama dan baru tertulis di baris yang menyebut namanya → langsung tayang", () => {
  assert.equal(nilai().kurang, null);
  assert.equal(nilai({ no: no("Parry"), baru_id: "Jendelanya 0,52 detik.", baru_en: "The window is 0.52 seconds.", kutipan: "The parry window is longer: 0.42 s to 0.52 s" }).kurang, null);
});

test("selain itu menunggu persetujuan, dengan alasan yang bisa dibaca", () => {
  const p = { kutipan: "* Anton Health 1480 -> 1400" };
  assert.match(nilai({ ...p, baru_id: "Health-nya kini 1.400. Guard-nya 160.", baru_en: "Now has 1,400 health. His guards have 160." }).kurang, /kalimatnya/);
  assert.match(nilai({ kutipan: "* This weekend only: Anton Health 1480 -> 700", baru_id: "Punya 700 health. Guard-nya 160.", baru_en: "Has 700 health. His guards have 160." }).kurang, /sementara/);
  assert.match(nilai({ jenis: "tambahan", nama_baru: "Viktor", baru_id: "Punya 900 health.", baru_en: "Has 900 health.", kutipan: "* Added boss Viktor with 900 health" }).kurang, /bukan perubahan angka/);
  assert.match(nilai({ jenis: "hapus", baru_id: "", baru_en: "", ...p }).kurang, /bukan perubahan angka/);
  const beda = periksaUsul(U({ kutipan: "* Viktor now has 1400 health", baru_id: "Punya 1.400 health. Guard-nya 160.", baru_en: "Has 1,400 health. His guards have 160." }), P, "* Viktor now has 1400 health");
  assert.match(kurangJelas(beda.usul, "* Viktor now has 1400 health"), /angka lamanya tak disebut/);
  const orang = "* Viktor Health 1480 -> 1400", c = periksaUsul(U({ kutipan: orang, baru_id: "Punya 1.400 health. Guard-nya 160.", baru_en: "Has 1,400 health. His guards have 160." }), P, orang);
  assert.match(kurangJelas(c.usul, orang), /tak menyebut namanya/, "angka milik boss lain");
});

test("satu baris tabel, beberapa baris pengumuman; pasangan yang tertukar tak lolos", () => {
  const poin = [{ no: "t1.1", kunci: ["baris", "Ammo", "9x19"], bagian: "Ammo", nama: "9x19", id: "Tracer 51 damage. AP 45 damage.", en: "Tracer 51 damage. AP 45 damage." }], teks = "* 9X19Tracer damage 51->55\n* 9X19AP damage 45->49\n* 9X18AP damage 36->42";
  const n = (id, en, t = teks) => { const c = periksaUsul({ no: "t1.1", jenis: "berubah", nama_baru: "", baru_id: id, baru_en: en, kutipan: t.split("\n")[0], alasan: "x" }, poin, t); return c.ok ? kurangJelas(c.usul, t) : c.alasan; };
  assert.equal(n("Tracer 55 damage. AP 49 damage.", "Tracer 55 damage. AP 49 damage."), null);
  assert.match(n("Tracer 49 damage. AP 55 damage.", "Tracer 49 damage. AP 55 damage."), /angka lamanya/, "angkanya ada, tapi tertukar");
  assert.ok(n("Tracer 55 damage. AP 42 damage.", "Tracer 55 damage. AP 42 damage."), "angka milik peluru lain tak langsung tayang");
  const akhirPekan = "* 9X19Tracer damage 51->55 this weekend only";
  assert.match(n("Tracer 55 damage. AP 45 damage.", "Tracer 55 damage. AP 45 damage.", akhirPekan), /sementara/);
});

test("pagar: angka karangan, kutipan palsu, dua bahasa berbeda, dan nama asing ditolak", () => {
  assert.match(nilai({ baru_id: "Punya 1.450 health. Guard-nya 160.", baru_en: "Has 1,450 health. His guards have 160." }), /angka 1450 tak ada/);
  assert.match(nilai({ kutipan: "Anton is much weaker now" }), /kutipan/);
  assert.match(nilai({ baru_en: "Has 1,400 health. His guards have 160." }), /dua bahasa/);
  assert.match(nilai({ baru_en: "Has 1,400 health in Siberia. His guards have 140.", baru_id: "Punya 1.400 health di Siberia. Guard-nya 140." }), /Siberia/);
  assert.match(nilai({ no: "t9.9" }), /tak ada/);
  assert.match(nilai({ baru_id: C.angka[0].baris[0].id, baru_en: C.angka[0].baris[0].en }), /sama/);
  assert.match(nilai({ no: "t1.ket", jenis: "hapus" }), /cuma baris tabel/);
  assert.match(nilai({ baru_id: "Punya 1.400 health besok. Guard-nya 140.", baru_en: "Has 1,400 health tomorrow. His guards have 140." }), /relatif/);
});

const jadi = (x, s = {}) => ({ id: "a1", game: "g", pesan: "1", waktu: "2026-12-20T00:00:00Z", url: "https://discord.com/x", status: "tayang", ...nilai(x), ...s });

test("ditempelkan di atas tulisan tangan, dan tulisan tangan yang berubah selalu menang", () => {
  const u = jadi(), h = terapkanUbah(C, [u]);
  assert.deepEqual([h.angka[0].baris[0].id, h.angka[0].baris[0].ubah.url, h.diperbaruiBot], ["Punya 1.400 health. Guard-nya 140.", "https://discord.com/x", u.waktu]);
  assert.equal(C.angka[0].baris[0].id, "Punya 1.480 health. Guard-nya 160.", "aslinya tak diubah");
  assert.equal(h.diperbarui, C.diperbarui, "tanggal tulisan tangan tetap");
  assert.equal(terapkanUbah(C, [{ ...u, status: "menunggu" }]), C);
  const tangan = structuredClone(C); tangan.angka[0].baris[0].id = "Sudah ditulis ulang.";
  assert.equal(terapkanUbah(tangan, [u]), tangan);
  const tambah = jadi({ jenis: "tambahan", nama_baru: "Viktor", baru_id: "Punya 900 health.", baru_en: "Has 900 health.", kutipan: "* Added boss Viktor with 900 health" });
  assert.deepEqual(terapkanUbah(C, [tambah]).angka[0].baris.map((b) => b.nama.en ?? b.nama), ["Anton", "Viktor", "Parry"]);
  assert.equal(terapkanUbah(C, [jadi({ jenis: "hapus", baru_id: "", baru_en: "", kutipan: "* Anton Health 1480 -> 1400" })]).angka[0].baris.length, 1);
  // Perubahan kedua di baris yang sama memakai hasil yang pertama sebagai isi lamanya.
  const dua = { ...u, id: "a2", waktu: "2026-12-21T00:00:00Z", lama: u.baru, baru: { id: "Punya 1.300 health. Guard-nya 140.", en: "Has 1,300 health. His guards have 140." } };
  assert.match(terapkanUbah(C, [dua, u]).angka[0].baris[0].en, /1,300/);
});

test("balasan email: ya/tidak, sebagian nomor, dan kalimat yang bukan keputusan diabaikan", () => {
  const k = (t) => { const x = keputusan(t); return x && [x.setuju, x.n]; };
  assert.deepEqual(k("ya"), [true, []]); assert.deepEqual(k("Ya, 1 dan 3"), [true, [1, 3]]); assert.deepEqual(k("gas bro\n\nOn Sat, GitHub wrote:\n> **Balas** tidak"), [true, []]);
  assert.deepEqual(k("`tidak`"), [false, []]); assert.deepEqual(k("batal 2"), [false, [2]]);
  for (const t of ["ya tapi angkanya salah", "kayaknya salah deh", "", "> ya", "yang nomor 2 gimana?", "no idea, cek dulu"]) assert.equal(k(t), null, t);
});

test("hanya pemilik repo yang didengar; batal mengembalikan isi lama; panduan yang sudah berubah dilewati", () => {
  const u = (id, s) => ({ ...jadi(), id, status: s }), ubah = [u("a1", "menunggu"), u("b2", "menunggu"), u("c3", "tayang")];
  const issue = (ids, ...komentar) => ({ body: `<!-- kodegg-panduan:${ids} -->\nisi`, komentar: komentar.map(([oleh, teks]) => ({ oleh, teks })) });
  const s = (L, o = {}) => terapkanBalasan(ubah, L, { pemilik: "pemilik", ...o }).map((x) => x.status);
  assert.deepEqual(s([issue("a1,b2", ["orang-lain", "ya"], ["github-actions[bot]", "ya"])]), ["menunggu", "menunggu", "tayang"]);
  assert.deepEqual(s([issue("a1,b2", ["pemilik", "ya 2"])]), ["menunggu", "tayang", "tayang"]);
  assert.deepEqual(s([issue("a1,b2", ["pemilik", "ya"], ["pemilik", "tidak 1"])]), ["batal", "tayang", "tayang"], "keputusan terakhir yang berlaku");
  assert.deepEqual(s([issue("c3", ["pemilik", "batal"])]), ["menunggu", "menunggu", "batal"]);
  assert.deepEqual(s([issue("a1", ["pemilik", "ya"])], { cocok: () => false }), ["basi", "menunggu", "tayang"]);
});

test("email: sebelum dan sesudah terbaca, teks developer tak bisa menyebut orang atau menyelipkan penanda", () => {
  const a = { ...jadi({ kutipan: "* Anton Health 1480 -> 1400" }), status: "menunggu", kurang: "kalimatnya ikut berubah", alasan: "@semua <!-- x --> turun", id: "ab12" };
  const i = isiIssue([a, { ...a, id: "cd34" }], { nama: "Project Delta", mention: "pemilik" });
  assert.deepEqual(idDiIssue(i.body), ["ab12", "cd34"]);
  assert.match(i.title, /2 perubahan menunggu/); assert.match(i.body, /\*\*Sebelum:\*\* Punya 1\.480 health/); assert.match(i.body, /\*\*Sesudah:\*\* Punya 1\.400 health/); assert.match(i.body, /`ya 1 3`/);
  assert.ok(!/@semua|<!-- x/.test(i.body));
  assert.match(isiIssue([{ ...a, status: "tayang" }], { nama: "X" }).body, /`batal`/);
  assert.equal(idUsul(a), idUsul({ ...a, alasan: "lain" }));
  assert.notEqual(idUsul(a), idUsul({ ...a, baru: { ...a.baru, en: "Has 400 health." } }), "angka yang diedit developer = usulan baru");
});

test("usulkan: hasil model disaring per pengumuman; yang tak terjawab tetap di antrean", async () => {
  const jawab = (h) => ({ messages: { create: async (o) => { const b = JSON.parse(o.messages[0].content); assert.equal(b.poin.length, P.length); return { stop_reason: h ? "end_turn" : "refusal", usage: { input_tokens: 5, output_tokens: 1 }, content: h ? [{ type: "text", text: JSON.stringify({ hasil: h }) }] : [] }; } } });
  const pesan = [{ id: "1", waktu: "2026-12-20T00:00:00Z", teks: TEKS, sidik: "s1", url: null }, { id: "2", waktu: "2026-12-20T01:00:00Z", teks: "gm", sidik: "s2" }], opsi = { model: "m", game: "g", nama: "G", catatan: C, pesan };
  const r = await usulkan(jawab([{ id: "1", usul: [U(), U(), U({ no: "t1.2", baru_id: "Jendelanya 0,99 detik.", baru_en: "The window is 0.99 seconds.", kutipan: "The parry window is longer" })] }]), opsi);
  assert.deepEqual([r.usul.map((u) => u.status), r.ditolak.length, r.dibaca], [["tayang"], 1, { 1: "s1" }]);
  assert.deepEqual((await usulkan(jawab(null), opsi)).dibaca, {});
});

test("usulPanduan: tersimpan sekali, biaya tercatat, dan tak memakai model lain saat rem bekerja", async () => {
  const { usulPanduan, bacaUbah } = await import("../panduan.mjs"), { semuaCatatan } = await import("../../site/src/lib/catatan.mjs");
  const data = mkdtempSync(join(tmpdir(), "kodegg-panduan-")), [game, c] = semuaCatatan().find(([, x]) => x.angka), now = Date.parse(c.diperbarui) + 36e5, p0 = poinPanduan(c).find((p) => p.nama && angka(p.en).length === 1 && angka(p.id).length === 1 && Number(angka(p.en)[0]) > 9);
  const lama = angka(p0.en)[0], baru = String(Number(lama) + 1), teks = `${p0.nama}: ${lama} -> ${baru} for everyone in the game from this patch on`, ganti = (s) => s.replace(/\d+(?:[.,]\d+)*/, baru);
  const id = String((BigInt(now - 6e4 - 1420070400000) << 22n) + 1n), semua = [{ p: { id, game, platform: "roblox", waktu: new Date(now - 6e4).toISOString(), url: null }, teks }];
  let n = 0;
  const client = { messages: { create: async (o) => { if (o.model.includes("sonnet")) n++; return { stop_reason: "end_turn", usage: { input_tokens: 1000, output_tokens: 100 }, content: [{ type: "text", text: JSON.stringify({ hasil: [{ id, usul: [{ no: p0.no, jenis: "berubah", nama_baru: "", baru_id: ganti(p0.id), baru_en: ganti(p0.en), kutipan: teks, alasan: "naik" }] }] }) }] }; } } };
  const a = await usulPanduan(semua, { data, client, now, log: () => {} });
  assert.deepEqual([a.ubah.length, a.ubah[0].lama.en, Object.keys(a.dibaca)], [1, p0.en, [id]]);
  await usulPanduan(semua, { data, client, now, log: () => {} });
  assert.deepEqual([n, (await bacaUbah(data)).ubah.length], [1, 1]);
  // Developer mengedit angkanya: usulan yang belum dijawab digantikan, yang baru diajukan.
  const teks2 = teks.replace(`-> ${baru}`, `-> ${baru}0`), ganti2 = (s) => s.replace(/\d+(?:[.,]\d+)*/, `${baru}0`);
  writeFileSync(join(data, "panduan-ubah.json"), JSON.stringify({ ...(await bacaUbah(data)), ubah: a.ubah.map((u) => ({ ...u, status: "menunggu" })) }));
  const edit = { messages: { create: async () => ({ stop_reason: "end_turn", usage: {}, content: [{ type: "text", text: JSON.stringify({ hasil: [{ id, usul: [{ no: p0.no, jenis: "berubah", nama_baru: "", baru_id: ganti2(p0.id), baru_en: ganti2(p0.en), kutipan: teks2, alasan: "naik" }] }] }) }] }) } };
  assert.deepEqual((await usulPanduan([{ ...semua[0], teks: teks2 }], { data, client: edit, now, log: () => {} })).ubah.map((u) => [u.status, u.baru.en]), [["basi", ganti(p0.en)], ["tayang", ganti2(p0.en)]]);
  assert.match(readFileSync(join(data, "biaya-ai.json"), "utf8"), /:panduan/);
  writeFileSync(join(data, "biaya-ai.json"), JSON.stringify({ v: 1, hari: { [new Date(now).toISOString().slice(0, 10)]: { x: 90 } } })); writeFileSync(join(data, "panduan-ubah.json"), JSON.stringify({ v: 1, versi: 1, ubah: [], dibaca: {} }));
  await usulPanduan(semua, { data, client, now, log: () => {} });
  assert.equal(n, 1, "di atas rem biaya: menunggu, bukan memakai model yang belum lulus ujian");
});
