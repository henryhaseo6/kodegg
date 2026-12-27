// Stok gambar resmi (worker/stok-gambar.mjs, 27 Des 2026).
import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { alamat, gambarStok, jenisIsi, pilihPesan, simpan } from "../stok-gambar.mjs";

const JPG = (n) => Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.from(`gambar ${n}`)]);
const kini = Date.now(), jam = (n) => new Date(kini - n * 36e5).toISOString();
const lampiran = (n, o = {}) => ({ url: `https://cdn.discordapp.com/attachments/1/2/${n}.jpg?ex=1`, content_type: "image/jpeg", width: 1920, height: 1080, ...o });
const pesan = (id, o = {}) => ({ id, timestamp: jam(5), attachments: [lampiran(id)], ...o });
const catatan = (id, o = {}) => [id, { id, game: "gov", platform: "mobile", waktu: "2026-12-27T10:15:50Z", masuk: "forward", url: `https://discord.com/channels/1/2/${id}`, ...o }];

test("stok gambar: hanya server gambar Discord dan X, gambar X dalam ukuran asli", () => {
  assert.equal(alamat("https://pbs.twimg.com/media/HaiesceboAAXBl9.jpg:large"), "https://pbs.twimg.com/media/HaiesceboAAXBl9?format=jpg&name=orig");
  assert.equal(alamat("https://pbs.twimg.com/media/Haig?format=png&name=small"), "https://pbs.twimg.com/media/Haig?format=png&name=orig");
  assert.equal(alamat("https://contoh.com/a.jpg", "https://images-ext-1.discordapp.net/external/x/a.jpg"), "https://images-ext-1.discordapp.net/external/x/a.jpg");
  for (const x of ["http://cdn.discordapp.com/a.jpg", "https://contoh.com/a.jpg", "https://cdn.discordapp.com.contoh.com/a.jpg", "bukan url"]) assert.equal(alamat(x), null);
});

test("stok gambar: forward dan embed terbaca; ikon, GIF, dan kartu game dilewati", () => {
  const m = {
    attachments: [lampiran("kecil", { width: 128, height: 128 }), lampiran("gerak", { content_type: "image/gif" })],
    embeds: [{ image: { url: "https://pbs.twimg.com/media/Abc.jpg", width: 1200, height: 675 } }, { image: { url: "https://cdn.discordapp.com/kartu.png", width: 768, height: 432 }, fields: [{ name: "Visits" }, { name: "Playing" }] }],
    message_snapshots: [{ message: { attachments: [lampiran("poster")] } }],
  };
  assert.deepEqual(gambarStok(m).map((x) => x.url), ["https://pbs.twimg.com/media/Abc?format=jpg&name=orig", lampiran("poster").url]);
  assert.equal(jenisIsi(JPG(1)), "jpg");
  assert.equal(jenisIsi(Buffer.from("<html>bukan gambar</html>")), null);
});

test("stok gambar: tempelan, server komunitas, dan pengumuman yang ditarik tidak disimpan", () => {
  const feed = new Map([catatan("1"), catatan("2", { masuk: "tempel" }), catatan("3", { komunitas: true }), catatan("4", { dihapus: true }), catatan("5", { game: null })]);
  assert.deepEqual(["1", "2", "3", "4", "5", "6"].filter((id) => pilihPesan(pesan(id), feed)), ["1"]);
});

test("stok gambar: kembar disimpan sekali, unduhan gagal dicoba lagi, forward yang belum dicatat ditunggu", async () => {
  const dir = mkdtempSync(join(tmpdir(), "stok-")), feed = new Map([catatan("10"), catatan("11", { url: catatan("10")[1].url }), catatan("12"), catatan("13")]);
  let rusak = true;
  const fetchImpl = async (url) => {
    const n = /(\d+)\.jpg/.exec(url)[1];
    if (n === "13" && rusak) return new Response("", { status: 503 });
    return new Response(JPG(n === "12" ? "10" : n)); // pesan 12 = berkas yang sama dengan pesan 10
  };
  const isi = [pesan("10"), pesan("11"), pesan("12"), pesan("13"), pesan("14")];
  const a = await simpan(dir, { channel: [{ id: "c", pesan: isi }], feed, fetchImpl });
  assert.deepEqual([a.baru, a.kembar, a.gagal, a.posisi.c], [1, 1, 1, "12"]);
  assert.deepEqual(readdirSync(join(dir, "gov")), ["2026-12-27-10-1.jpg"]);
  rusak = false;
  feed.set(...catatan("14"));
  const b = await simpan(dir, { channel: [{ id: "c", pesan: isi.slice(3) }], feed, posisi: a.posisi, fetchImpl });
  assert.deepEqual([b.baru, b.gagal, b.posisi.c], [2, 0, "14"]);
  const c = await simpan(dir, { channel: [{ id: "c", pesan: isi }], feed, posisi: b.posisi, fetchImpl });
  assert.equal(c.baru, 0, "dibaca ulang tidak menggandakan");
  const baris = readFileSync(join(dir, "indeks.jsonl"), "utf8").trim().split("\n").map((x) => JSON.parse(x));
  assert.equal(baris.length, 3);
  assert.ok(baris.every((x) => existsSync(join(dir, x.f)) && x.game === "gov" && x.sha.length === 64));
});
