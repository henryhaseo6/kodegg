// Penghitung anonim pemakaian situs (src/hitung-core.mjs + functions/api/hitung.js).
import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import { saring, catat, pastikanSkema, rapikanCari, MAKS_EVENT, MAKS_KUNCI, JENIS_GAME, urutanPopuler, urutanPanduan } from "../src/hitung-core.mjs";
import { namaSumber, kodeNegara } from "../src/sumber-kunjungan.mjs";
import { onRequestGet, onRequestPost } from "../../functions/api/hitung.js";
import { bacaUrutan } from "../src/populer.mjs";

function d1() {
  const raw = new DatabaseSync(":memory:");
  return {
    raw,
    prepare(sql) {
      let args = [];
      const api = {
        bind: (...a) => ((args = a), api),
        run: async () => raw.prepare(sql).run(...args),
        all: async () => ({ results: raw.prepare(sql).all(...args) }),
        first: async () => raw.prepare(sql).get(...args) ?? null,
      };
      return api;
    },
  };
}
// Tanpa baris rem harian (jenis "tulis", hitung-halaman.mjs): itu ditulis acak, 1 dari 10 kiriman.
const isi = (db) => db.raw.prepare(`SELECT hari, jenis, kunci, n FROM hitung WHERE jenis <> 'tulis' ORDER BY jenis, kunci`).all().map((r) => ({ ...r }));
const NOW = Date.parse("2026-12-15T10:00:00Z"); // 17.00 WIB → hari 2026-12-15

test("rapikanCari: huruf kecil, spasi rapi, ≤40", () => {
  assert.equal(rapikanCari("  Grow   A Garden "), "grow a garden");
  assert.equal(rapikanCari("X".repeat(60)).length, 40);
});

test("saring: hanya jenis & bentuk kunci yang sah; kejadian kembar dijumlah", () => {
  const p = saring([
    ["salin", "roblox/fisch"],
    ["salin", "roblox/fisch"],
    ["salin", "semua:game/genshin-impact"],
    ["salin", "komunitas:roblox/blox-fruits"],
    ["cari-klik", "kode:roblox/blox-fruits"],
    ["cari-kosong", "  Anime  Vanguard Z "],
    ["beranda", "trend>roblox/fisch"],
    ["beranda", "hero>luar:youtube.com"],
    // tak sah → dibuang
    ["salin", "../etc/passwd"],
    ["salin", "https://jahat.example/"],
    ["beranda", "<script>"],
    ["cari-kosong", "<img src=x onerror=alert(1)>"],
    ["lain", "x"],
    ["salin"],
    "bukan-array",
  ]);
  assert.deepEqual(Object.fromEntries([...p].map(([k, n]) => [k.replace("\u0000", " | "), n])), {
    "salin | roblox/fisch": 2,
    "salin | semua:game/genshin-impact": 1,
    "salin | komunitas:roblox/blox-fruits": 1,
    "cari-klik | kode:roblox/blox-fruits": 1,
    "cari-kosong | anime vanguard z": 1,
    "beranda | trend>roblox/fisch": 1,
    "beranda | hero>luar:youtube.com": 1,
  });
  assert.equal(saring([]), null);
  assert.equal(saring("x"), null);
  assert.equal(saring(Array(MAKS_EVENT + 1).fill(["salin", "roblox/fisch"])), null);
});

test("catat: dijumlah per hari WIB; kunci baru dibatasi per jenis, kunci lama tetap bertambah", async () => {
  const db = d1();
  await pastikanSkema(db);
  assert.equal(await catat(db, saring([["salin", "roblox/fisch"], ["salin", "roblox/fisch"]]), NOW), 2);
  assert.equal(await catat(db, saring([["salin", "roblox/fisch"]]), NOW), 1);
  assert.equal(await catat(db, saring([["salin", "roblox/fisch"]]), NOW + 864e5), 1); // besok = baris baru
  assert.deepEqual(isi(db), [
    { hari: "2026-12-15", jenis: "salin", kunci: "roblox/fisch", n: 3 },
    { hari: "2026-12-16", jenis: "salin", kunci: "roblox/fisch", n: 1 },
  ]);
  // penuhi jatah kunci baru 'cari-kosong' hari ini
  const ins = db.raw.prepare(`INSERT INTO hitung (hari, jenis, kunci, n) VALUES ('2026-12-15', 'cari-kosong', ?, 1)`);
  for (let i = 0; i < MAKS_KUNCI; i++) ins.run(`isi${i}`);
  assert.equal(await catat(db, saring([["cari-kosong", "kunci baru"]]), NOW), 0); // ditolak: jatah habis
  assert.equal(await catat(db, saring([["cari-kosong", "isi7"]]), NOW), 1); // kunci lama tetap bertambah
  assert.equal(await catat(db, saring([["salin", "roblox/baru"]]), NOW), 1); // jenis lain tak terpengaruh
});

test("endpoint: tanpa DB 503; situs lain 403; bentuk salah 400; kejadian sah tercatat", async () => {
  const O = "https://kodegg.com";
  const kirim = (env, body, { asal = O, tipe = "application/json" } = {}) =>
    onRequestPost({ env, request: new Request(`${O}/api/hitung`, { method: "POST", headers: { "content-type": tipe, origin: asal }, body: JSON.stringify(body) }) });
  assert.equal((await kirim({}, { e: [["salin", "roblox/fisch"]] })).status, 503);
  const env = { DB: d1() };
  assert.equal((await kirim(env, { e: [["salin", "roblox/fisch"]] }, { asal: "https://jahat.example" })).status, 403);
  assert.equal((await kirim(env, { e: "x" })).status, 400);
  const r = await kirim(env, { e: [["salin", "roblox/fisch"], ["salin", "x"], ["beranda", "baru>game/genshin-impact"]] });
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, n: 2 });
  assert.deepEqual((await (await kirim(env, { e: [["salin", "x"]] })).json()), { ok: true, n: 0 });
  assert.deepEqual(isi(env.DB).map((x) => `${x.jenis} ${x.kunci} ${x.n}`), ["beranda baru>game/genshin-impact 1", "salin roblox/fisch 1"]);
});

const GAME = new Set(["roblox/fisch", "game/genshin-impact"]);

test("saring dengan daftar game: salin & cari-klik harus menunjuk game yang ada; teks bebas tak terpengaruh", () => {
  const p = saring(
    [
      ["salin", "roblox/fisch"],
      ["salin", "semua:roblox/fisch"],
      ["salin", "komunitas:game/genshin-impact"],
      ["cari-klik", "kode:roblox/fisch"],
      ["salin", "roblox/karangan-bot-123"], // bentuknya sah, gamenya tak ada
      ["cari-klik", "roblox/karangan-bot-456"],
      ["cari-kosong", "game yang belum ada"],
      ["beranda", "trend>roblox/apa-saja"], // tujuan beranda tak divalidasi (tetap berjatah)
    ],
    { gameSah: GAME },
  );
  assert.deepEqual([...p.keys()].map((k) => k.replace("\u0000", " ")), [
    "salin roblox/fisch",
    "salin semua:roblox/fisch",
    "salin komunitas:game/genshin-impact",
    "cari-klik kode:roblox/fisch",
    "cari-kosong game yang belum ada",
    "beranda trend>roblox/apa-saja",
  ]);
});

test("catat tanpaBatas: jenis berdaftar-game tak kena jatah kunci; jenis teks bebas tetap", async () => {
  const db = d1();
  await pastikanSkema(db);
  const ins = db.raw.prepare(`INSERT INTO hitung (hari, jenis, kunci, n) VALUES ('2026-12-15', ?, ?, 1)`);
  for (let i = 0; i < MAKS_KUNCI; i++) {
    ins.run("salin", `roblox/isi-${i}`);
    ins.run("cari-kosong", `isi ${i}`);
  }
  const opsi = { tanpaBatas: JENIS_GAME };
  assert.equal(await catat(db, saring([["salin", "roblox/fisch"]], { gameSah: GAME }), NOW, opsi), 1);
  assert.equal(await catat(db, saring([["cari-kosong", "teks baru"]]), NOW, opsi), 0);
  assert.equal(await catat(db, saring([["salin", "roblox/fisch"]]), NOW), 1); // kunci lama: tetap bertambah walau tanpa opsi
});

test("endpoint dengan indeks game: game karangan ditolak, game asli tercatat tanpa jatah", async () => {
  const O = "https://kodegg.com";
  const ASET = {
    "/cari-game.json": { g: [{ s: "roblox/fisch/" }, { s: "game/genshin-impact/" }] },
    "/cari-kode.json": { k: [] },
  };
  const env = { DB: d1(), ASSETS: { fetch: async (u) => new Response(JSON.stringify(ASET[new URL(u).pathname])) } };
  const kirim = (body) =>
    onRequestPost({ env, request: new Request(`${O}/api/hitung`, { method: "POST", headers: { "content-type": "application/json", origin: O }, body: JSON.stringify(body) }) });
  await pastikanSkema(env.DB);
  const ins = env.DB.raw.prepare(`INSERT INTO hitung (hari, jenis, kunci, n) VALUES (?, 'salin', ?, 1)`);
  const hari = new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);
  for (let i = 0; i < MAKS_KUNCI; i++) ins.run(hari, `roblox/isi-${i}`); // jatah lama sudah habis
  const r = await kirim({ e: [["salin", "roblox/fisch"], ["salin", "roblox/karangan"], ["cari-klik", "game/genshin-impact"]] });
  assert.deepEqual(await r.json(), { ok: true, n: 2 });
});

test("namaSumber: situs & aplikasi yang dikenal diringkas, yang lain memakai nama situsnya, bentuk aneh ditolak", () => {
  const harap = {
    "www.google.com": "google", "google.co.id": "google", "www.google.com.ph": "google", "WWW.GOOGLE.DE": "google",
    "app:com.google.android.googlequicksearchbox": "google", "gemini.google.com": "gemini",
    "www.bing.com": "bing", "cn.bing.com": "bing", "copilot.microsoft.com": "copilot",
    "search.yahoo.com": "yahoo", "id.search.yahoo.com": "yahoo", "search.yahoo.co.jp": "yahoo",
    "duckduckgo.com": "duckduckgo", "yandex.ru": "yandex", "ya.ru": "yandex", "search.brave.com": "brave",
    "chatgpt.com": "chatgpt", "www.perplexity.ai": "perplexity",
    "m.youtube.com": "youtube", "youtu.be": "youtube", "discord.com": "discord", "app:com.discord": "discord",
    "t.co": "x", "l.facebook.com": "facebook", "lm.facebook.com": "facebook", "l.instagram.com": "instagram", "old.reddit.com": "reddit", "www.roblox.com": "roblox",
    langsung: "langsung", aplikasi: "aplikasi",
    "utm:chatgpt.com": "chatgpt", "utm:google": "google", "utm:apa-saja": "langsung",
    "www.contoh-situs.com.br": "contoh-situs.com.br", "app:com.contoh.aplikasi": "app:com.contoh.aplikasi",
    // mirip tapi bukan: jangan disamakan dengan yang asli
    "google.com.jahat.net": "google.com.jahat.net", "notbing.com": "notbing.com", "docs.google.com": "docs.google.com",
  };
  for (const [k, v] of Object.entries(harap)) assert.equal(namaSumber(k), v, k);
  for (const k of ["", "localhost", "127.0.0.1", "https://www.google.com/search?q=x", "google.com/a", "a b.com", "<b>.com", "app:", "app:x", "-a.com", "x".repeat(200) + ".com", null, 7, {}])
    assert.equal(namaSumber(k), null, String(k).slice(0, 40));
  assert.deepEqual([kodeNegara("ID"), kodeNegara("T1"), kodeNegara("id"), kodeNegara(undefined), kodeNegara("USA")], ["ID", "T1", "XX", "XX", "XX"]);
});

test("saring masuk: negara dari server, paling banyak satu kunjungan per kiriman", () => {
  const p = saring(
    [
      ["masuk", "www.google.com"],
      ["masuk", "www.google.com"], // kembar
      ["masuk", "www.bing.com"], // satu halaman tak bisa dimasuki dari dua tempat
      ["masuk-salin", "www.google.com"],
      ["salin", "roblox/fisch"],
      ["salin", "roblox/fisch"],
    ],
    { negara: "PH" },
  );
  assert.deepEqual(Object.fromEntries([...p].map(([k, n]) => [k.replace("\u0000", " "), n])), { "masuk google>PH": 1, "masuk-salin google>PH": 1, "salin roblox/fisch": 2 });
  assert.deepEqual([...saring([["masuk", "langsung"]]).keys()], ["masuk\u0000langsung>XX"]);
  // negara titipan pengirim tak pernah dipakai
  assert.equal(saring([["masuk", "google>US"]], { negara: "ID" }).size, 0);
});

test("endpoint masuk: negara diambil dari Cloudflare; kueri di komentar hitung-core jalan dan benar", async () => {
  const O = "https://kodegg.com";
  const env = { DB: d1() };
  const kirim = (e, negara, lewatCf = true) => {
    const request = new Request(`${O}/api/hitung`, { method: "POST", headers: { "content-type": "application/json", origin: O, ...(lewatCf ? {} : { "cf-ipcountry": negara }) }, body: JSON.stringify({ e }) });
    if (lewatCf) Object.defineProperty(request, "cf", { value: { country: negara } });
    return onRequestPost({ env, request });
  };
  await kirim([["masuk", "www.google.com"]], "US");
  await kirim([["masuk", "www.google.co.id"], ["masuk-salin", "www.google.co.id"]], "ID", false);
  await kirim([["masuk", "langsung"]], undefined);
  assert.deepEqual(isi(env.DB).map((x) => `${x.jenis} ${x.kunci} ${x.n}`), ["masuk google>ID 1", "masuk google>US 1", "masuk langsung>XX 1", "masuk-salin google>ID 1"]);
  const sumber = readFileSync(new URL("../src/hitung-core.mjs", import.meta.url), "utf8");
  const kueri = sumber.match(/SELECT substr\(kunci, 1.*?LIMIT 50/)[0].replace("date('now','-14 days')", "'2000-01-01'");
  assert.deepEqual(env.DB.raw.prepare(kueri).all().map((r) => ({ ...r })), [
    { sumber: "google", masuk: 2, salin: 1, persen: 50 },
    { sumber: "langsung", masuk: 1, salin: 0, persen: 0 },
  ]);
});

test("game populer: dibuka + diklik dari pencarian 7 hari terakhir; salin cuma pengisi sebelum 'buka' dicatat", async () => {
  const db = d1();
  const hari = (n) => NOW - n * 864e5;
  await pastikanSkema(db);
  const isiBaris = db.raw.prepare("INSERT INTO hitung (hari, jenis, kunci, n) VALUES (?, ?, ?, ?)");
  const h = (n) => new Date(hari(n) + 7 * 36e5).toISOString().slice(0, 10);
  isiBaris.run(h(3), "salin", "semua:roblox/fisch", 9);
  isiBaris.run(h(2), "buka", "roblox/fisch", 1);
  isiBaris.run(h(1), "buka", "game/genshin-impact", 8);
  isiBaris.run(h(1), "cari-klik", "kode:roblox/rivals", 4);
  isiBaris.run(h(0), "salin", "roblox/rivals", 99); // sesudah "buka" ada, salinan tak dihitung lagi
  isiBaris.run(h(20), "cari-klik", "roblox/evade", 500); // terlalu lama
  isiBaris.run(h(0), "beranda", "trend>roblox/evade", 500); // jenis lain
  assert.deepEqual(await urutanPopuler(db, NOW), ["roblox/fisch", "game/genshin-impact", "roblox/rivals"]);
  assert.deepEqual(await urutanPopuler(db, NOW, { maks: 1 }), ["roblox/fisch"]);
});

test("panduan terpopuler: panduan yang dibuka 7 hari terakhir; 'buka' cuma pengisi sebelum 'panduan' dicatat", async () => {
  const db = d1();
  await pastikanSkema(db);
  const isiBaris = db.raw.prepare("INSERT INTO hitung (hari, jenis, kunci, n) VALUES (?, ?, ?, ?)");
  const h = (n) => new Date(NOW - n * 864e5 + 7 * 36e5).toISOString().slice(0, 10);
  isiBaris.run(h(3), "buka", "roblox/fisch", 9);
  assert.deepEqual(await urutanPanduan(db, NOW), ["roblox/fisch"], "belum ada hitungan panduan: dari halaman gamenya");
  isiBaris.run(h(2), "panduan", "roblox/grimwilds", 10);
  isiBaris.run(h(1), "panduan", "roblox/fisch", 2);
  isiBaris.run(h(1), "buka", "roblox/rivals", 99); // sesudah "panduan" ada, halaman lain tak dihitung lagi
  isiBaris.run(h(20), "buka", "roblox/evade", 500); // terlalu lama
  assert.deepEqual(await urutanPanduan(db, NOW), ["roblox/fisch", "roblox/grimwilds"]);
});

test("saring: 'buka' hanya path halaman game", () => {
  assert.deepEqual([...(saring([["buka", "roblox/fisch"], ["buka", "semua:roblox/fisch"], ["buka", "roblox/fisch/panduan"]]) ?? [])].length, 1);
});

test("GET /api/hitung?populer=1: hanya urutannya, tanpa angka; selain itu ditolak", async () => {
  const lama = globalThis.caches;
  const simpan = new Map();
  globalThis.caches = { default: { match: async (r) => simpan.get(r.url)?.clone(), put: async (r, x) => void simpan.set(r.url, x) } };
  try {
    const env = { DB: d1() };
    const minta = (q, e = env) => onRequestGet({ request: new Request(`https://kodegg.com/api/hitung${q}`), env: e });
    assert.equal((await minta("?populer=1", {})).status, 503);
    assert.equal((await minta("")).status, 400);
    await pastikanSkema(env.DB);
    env.DB.raw.prepare("INSERT INTO hitung (hari, jenis, kunci, n) VALUES (?, 'buka', 'roblox/fisch', 7)").run(new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10));
    const r = await minta("?populer=1");
    assert.deepEqual(await r.json(), { ok: true, game: ["roblox/fisch"], panduan: ["roblox/fisch"] });
    assert.equal(simpan.size, 1);
  } finally {
    globalThis.caches = lama;
  }
});

test("bacaUrutan: path tak sah & kembar dibuang; terlalu sedikit → tak dipakai", () => {
  const game = ["roblox/a", "roblox/b", "roblox/a", "../x", 5, "game/c", "game/d", "roblox/e"];
  assert.deepEqual(bacaUrutan({ ok: true, game }), ["roblox/a", "roblox/b", "game/c", "game/d", "roblox/e"]);
  assert.equal(bacaUrutan({ ok: true, game: ["roblox/a"] }), null);
  assert.equal(bacaUrutan({ ok: true, game }, 5, "panduan"), null, "jawaban lama tanpa urutan panduan");
  assert.equal(bacaUrutan({ ok: true, game, panduan: game }, 5, "panduan").length, 5);
  assert.equal(bacaUrutan({ ok: false, game }), null);
  assert.equal(bacaUrutan(null), null);
});
