// Penyaring Haiku sebelum Sonnet (src/saring-ai.mjs) dan tempat-tempat yang memakainya.
import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const DIR = mkdtempSync(join(tmpdir(), "saring-"));
process.env.KODEGG_DATA = DIR; // dibaca saat modulnya dimuat
process.env.GITHUB_WORKFLOW = "uji";
const { SKEMA_SARING, saring, saringKode, saringPanduan, saringUpdate } = await import("../src/saring-ai.mjs");
const { calonKodeAi } = await import("../src/kode-ai.mjs");
const { idWaktu } = await import("../src/sources/discord.mjs");

const diam = () => {};
/** Model tiruan: `f(masukan, opsi)` → objek jawaban, atau melempar. Mencatat tiap panggilan. */
const klien = (f) => { const panggilan = []; return { panggilan, messages: { create: async (o) => { panggilan.push(o); const j = f(JSON.parse(o.messages[0].content), o); return { stop_reason: "end_turn", usage: { input_tokens: 1000, output_tokens: 100 }, content: [{ type: "text", text: JSON.stringify(j) }] }; } } }; };
const jawab = (peta) => (m) => ({ hasil: m.pesan.filter((p) => peta[p.id]).map((p) => ({ id: p.id, jawab: peta[p.id] })) });
const P = (id, teks = "isi pengumuman", x = {}) => ({ id, game: "fish-it", teks, sidik: `s${id}`, ...x });

test("hanya jawaban tidak yang menyisihkan; mungkin, tak terjawab, dan API gagal diteruskan", async () => {
  const c = klien(jawab({ a: "ya", b: "mungkin", c: "tidak" }));
  const r = await saringUpdate(c, ["a", "b", "c", "d"].map((i) => P(i)), { log: diam });
  assert.deepEqual([...r.lolos], ["a", "b", "d"]);
  assert.equal(c.panggilan[0].model, "claude-haiku-5-5");
  assert.ok(Math.abs(r.biaya - 0.00015) < 1e-9, "1.000 token masuk + 100 keluar");
  const gagal = await saringKode({ messages: { create: async () => { throw new Error("529"); } } }, [P("a"), P("b")], { log: diam });
  assert.deepEqual([[...gagal.lolos], gagal.biaya], [["a", "b"], 0]);
  const potong = await saring({ messages: { create: async () => ({ stop_reason: "max_tokens", usage: { input_tokens: 1, output_tokens: 1 }, content: [] }) } }, [P("a")], { petunjuk: "x", log: diam });
  assert.deepEqual([...potong.lolos], ["a"]);
  assert.deepEqual(SKEMA_SARING.properties.hasil.items.properties.jawab.enum, ["ya", "mungkin", "tidak"]);
});

test("penyaring panduan membawa isi panduan versi Inggris saja", async () => {
  const c = klien(jawab({ a: "tidak" }));
  await saringPanduan(c, [P("a")], { game: "Fish It!", poin: [{ no: "t1.1", kunci: ["x"], bagian: "Rod", nama: "Oak", id: "Seribu", en: "One thousand" }], log: diam });
  const m = JSON.parse(c.panggilan[0].messages[0].content);
  assert.deepEqual(m.poin, [{ no: "t1.1", bagian: "Rod", nama: "Oak", en: "One thousand" }]);
  assert.equal(m.game, "Fish It!");
});

test("kode: cuma Forward tanpa tanda kode apa pun yang disaring; yang menyebut kode langsung ke Sonnet", () => {
  const now = Date.now(), L = ["SUNRISE STONE", "New code: WINTER26", "FREECODE9 for 150 Spins"].map((t, i) => ({ id: idWaktu(now - 36e5 - i * 6e4), waktu: new Date(now - 36e5).toISOString(), game: "fish-it", masuk: "forward", kode: [] }));
  const teks = Object.fromEntries(L.map((p, i) => [p.id, ["see you all tonight", "New code: WINTER26", "HIGHTIDE"][i]]));
  const c = calonKodeAi(L, teks, {}, now);
  assert.deepEqual(L.map((p) => c.find((x) => x.id === p.id)?.samar ?? false), [true, false, true]);
  // Bukan Forward dan tak menyebut kode: tetap tak dibaca sama sekali.
  assert.equal(calonKodeAi([{ ...L[0], masuk: undefined }], teks, {}, now).length, 0);
});

test("pembaca kode: yang disisihkan tercatat selesai tanpa Sonnet, yang diteruskan dibaca Sonnet", async () => {
  const { jalankan } = await import("../baca-kode-ai.mjs"), now = Date.now(), a = idWaktu(now - 6e6), b = idWaktu(now - 5e6);
  const pesan = [a, b].map((id) => ({ id, waktu: new Date(now - 5e6).toISOString(), game: "fish-it", platform: "roblox", server: "Fish It!", masuk: "forward", kode: [] }));
  writeFileSync(join(DIR, "discord-feed.json"), JSON.stringify({ pesan }));
  writeFileSync(join(DIR, "discord-teks.json"), JSON.stringify({ teks: { [a]: "good night everyone", [b]: "TOSSCREW" } }));
  const c = klien((m, o) => (o.model.includes("haiku") ? jawab({ [a]: "tidak", [b]: "ya" })(m) : { hasil: m.map((p) => ({ id: p.id, kode: [], mati: [], ragu: [] })) }));
  await jalankan({ client: c, log: diam });
  const sonnet = c.panggilan.filter((o) => o.model.includes("sonnet"));
  assert.deepEqual(sonnet.map((o) => JSON.parse(o.messages[0].content).map((p) => p.id)), [[b]]);
  const baca = (f) => JSON.parse(readFileSync(join(DIR, f), "utf8"));
  assert.deepEqual(Object.keys(baca("kode-ai-discord.json").hasil).sort(), [a, b].sort());
  assert.ok(baca("discord-feed.json").pesan.every((p) => p.ai === true));
  assert.ok(Object.values(baca("biaya-ai.json").hari)[0]["uji:saring"] > 0);
  // Jalan lagi: tak ada yang dibayar dua kali.
  const lagi = klien(() => { throw new Error("tak boleh dipanggil"); });
  await jalankan({ client: lagi, log: diam });
  assert.equal(lagi.panggilan.length, 0);
});

test("entri: pesan Discord disaring, sedangkan event Roblox dan pesan yang sudah punya entri tidak", async () => {
  const { sisihkan } = await import("../baca-update.mjs"), c = klien(jawab({ obrolan: "tidak", patch: "ya", event: "tidak", diedit: "tidak" }));
  const bahan = ["obrolan", "patch", "event", "diedit"].map((i) => P(i));
  const r = await sisihkan(c, bahan, { dariDiscord: new Set(["obrolan", "patch", "diedit"]), berentri: new Set(["diedit"]), log: diam });
  assert.deepEqual(r.sisih.map((x) => x.id), ["obrolan"]);
  assert.deepEqual(JSON.parse(c.panggilan[0].messages[0].content).pesan.map((p) => p.id), ["obrolan", "patch"]);
  assert.deepEqual(await sisihkan(klien(() => { throw new Error("x"); }), [], { dariDiscord: new Set(), berentri: new Set(), log: diam }), { sisih: [], biaya: 0 });
});

test("panduan: Sonnet cuma membaca yang dicurigai cek catatan, dijawab ya, atau tak terjawab", async () => {
  const { bacaUbah, usulPanduan } = await import("../panduan.mjs"), { semuaCatatan } = await import("../../site/src/lib/catatan.mjs");
  const [game, catatan] = semuaCatatan().find(([g]) => g === "fish-it"), now = Date.parse(catatan.diperbarui) + 864e5, t = Date.parse(catatan.diperbarui) + 36e5;
  const id = ["curiga", "ya", "mungkin", "tidak", "diam"].map((_, i) => idWaktu(t + i * 6e4)), [curiga, ya, mungkin, tidak, bisu] = id;
  const semua = id.map((x) => ({ p: { id: x, game, waktu: new Date(t).toISOString(), url: null }, teks: `A fairly long developer announcement number ${x} about the game` }));
  const c = klien((m, o) => (o.model.includes("haiku") ? jawab({ [curiga]: "tidak", [ya]: "ya", [mungkin]: "mungkin", [tidak]: "tidak" })(m) : { hasil: m.pesan.map((p) => ({ id: p.id, usul: [] })) }));
  await usulPanduan(semua, { data: DIR, client: c, curiga: new Set([curiga]), now, log: diam });
  const sonnet = c.panggilan.filter((o) => o.model.includes("sonnet"));
  assert.equal(sonnet.length, 1);
  assert.deepEqual(JSON.parse(sonnet[0].messages[0].content).pesan.map((p) => p.id).sort(), [curiga, ya, bisu].sort());
  assert.deepEqual(Object.keys((await bacaUbah(DIR)).dibaca).sort(), [...id].sort(), "yang disisihkan pun tercatat sudah dibandingkan");
});
