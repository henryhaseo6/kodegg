// Sambungan entri lengkap di baca-update.mjs: per game, satu game gagal tak menghentikan yang lain.
import test from "node:test";
import assert from "node:assert/strict";
import { MODEL_ENTRI, tulisSemua } from "../baca-update.mjs";

test("satu panggilan per game; game yang gagal tetap di antrean", async () => {
  const minta = [];
  const client = { messages: { create: async (o) => {
    const b = JSON.parse(o.messages[0].content); minta.push([o.model, b.game, b.pesan.length]);
    if (b.game === "Rusak") throw new Error("529 overloaded");
    return { stop_reason: "end_turn", usage: { input_tokens: 1, output_tokens: 1 }, content: [{ type: "text", text: JSON.stringify({ entri: [{ dari: [b.pesan[0].id], lanjutan: "", jenis: "update", besar: false, judul_id: "Hotfix", judul_en: "Hotfix", isi_id: "Trading diperbaiki.", isi_en: "Trading was fixed.", rincian: [], sampai: "", istilah: [] }] }) }] };
  } } };
  const p = (id, game) => ({ id, game, waktu: "2026-12-20T00:00:00.000Z", url: null, teks: "Hotfix: trading was fixed.", sidik: id });
  const log = [], r = await tulisSemua(client, [p("1", "a"), p("2", "a"), p("3", "rusak"), p("4", "b")], { nama: { rusak: "Rusak" }, log: (x) => log.push(x) });
  assert.deepEqual(minta.sort(), [[MODEL_ENTRI, "Rusak", 1], [MODEL_ENTRI, "a", 2], [MODEL_ENTRI, "b", 1]]);
  assert.deepEqual([r.update.map((u) => u.game).sort(), Object.keys(r.dibaca).sort(), r.gagal.length, log.length], [["a", "b"], ["1", "2", "4"], 0, 1]);
});
