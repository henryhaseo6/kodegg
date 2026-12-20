// Forward ulang sesudah developer mengedit: entri halaman Update diganti, bukan hilang (ditemukan 20 Des 2026).
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { tulisEntri } from "../src/entri-update.mjs";
import { gabungUpdate } from "../src/update-resmi.mjs";

test("entri lama dikeluarkan sebelum AI membaca, jadi gantinya ditulis sebagai entri baru", async () => {
  const opsi = { dihapus: new Set(["1"]), permanen: new Set(["x"]) }, lama = { x: [{ id: "1", waktu: "2026-12-20T00:00:00Z", jenis: "update", judul: { id: "Boss", en: "Boss" }, isi: { id: "Punya 500 health.", en: "Has 500 health." } }] };
  const bersih = gabungUpdate(lama, [], opsi); let tercatat;
  const client = { messages: { create: async (o) => { tercatat = JSON.parse(o.messages[0].content).tercatat; return { stop_reason: "end_turn", usage: {}, content: [{ type: "text", text: JSON.stringify({ entri: [{ dari: ["2"], lanjutan: "", jenis: "update", besar: false, judul_id: "Boss", judul_en: "Boss", isi_id: "Punya 700 health.", isi_en: "Has 700 health.", rincian: [], sampai: "", istilah: [] }] }) }] }; } } };
  const r = await tulisEntri(client, { model: "m", game: "x", nama: "X", bot: bersih.x ?? [], pesan: [{ id: "2", waktu: "2026-12-20T00:00:00Z", teks: "The boss has 700 health", sidik: "s" }] });
  assert.deepEqual(tercatat, []);
  assert.deepEqual(gabungUpdate(bersih, r.update, opsi).x.map((u) => [u.id, u.isi.en]), [["2", "Has 700 health."]]);
  const s = readFileSync(new URL("../baca-update.mjs", import.meta.url), "utf8");
  assert.ok(s.indexOf("lama.update = gabungUpdate(lama.update, [], { dihapus, permanen })") > 0 && s.indexOf("lama.update = gabungUpdate(lama.update, [], { dihapus, permanen })") < s.indexOf("tulisSemua(client, bahan"));
});
