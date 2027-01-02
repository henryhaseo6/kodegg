// Rincian pemakaian situs: kunjungan asli per halaman (src/hitung-halaman.mjs + functions/api/hitung.js).
import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import { saring, pastikanSkema, JENIS_RINCI } from "../src/hitung-core.mjs";
import { BAGIAN, BATAS, HEMAT, KOLOM, MAKS_DETIK, bacaTulis, bobotRinci, catatHalaman, jalurSah, rapikanJalur, saringHalaman, tambahTulis } from "../src/hitung-halaman.mjs";
import { sumberRingkas } from "../src/sumber-kunjungan.mjs";
import { onRequestPost } from "../../functions/api/hitung.js";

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
const baris = (db, sql) => db.raw.prepare(sql).all().map((r) => ({ ...r }));
const HAL = ["id", "en", "en/codes", "en/roblox", "en/roblox/genre/rpg", "en/roblox/fisch/guide", "en/roblox/fisch/guide/nevermoor", "id/roblox/fisch/panduan"];
const GAME = new Set(["roblox/fisch", "game/genshin-impact"]);
const sah = jalurSah({ game: GAME, hal: new Set(HAL) });
const kunci = (p) => [...p].map(([k, n]) => `${k.replace("\u0000", " ")} ${n}`);

test("alamat halaman: dirapikan, dan harus halaman yang ada", () => {
  assert.equal(rapikanJalur("/en/roblox/fisch/guide/"), "en/roblox/fisch/guide");
  assert.equal(rapikanJalur("/en/"), "en");
  assert.equal(rapikanJalur("/en/roblox/genre/rpg/12/"), "en/roblox/genre/rpg");
  for (const x of ["", "/", "/fr/", "/en/a?b=1", "/en/<b>/", "/en/a/b/c/d/e/", "/en/" + "a".repeat(200), null, 7]) assert.equal(rapikanJalur(x), null, String(x).slice(0, 30));
  const harap = {
    "/en/": "en", "/en/codes/": "en/codes", "/en/roblox/genre/rpg/3/": "en/roblox/genre/rpg",
    "/en/roblox/fisch/": "en/roblox/fisch", "/id/game/genshin-impact/": "id/game/genshin-impact", // halaman kode: dari daftar game
    "/en/roblox/fisch/changelog/": "en/roblox/fisch/changelog", "/en/roblox/fisch/guide/nevermoor/": "en/roblox/fisch/guide/nevermoor",
    "/en/roblox/karangan/": null, "/en/roblox/fisch/guide/karangan/": null, "/en/roblox/fisch/karangan/": null, "/en/karangan/": null,
  };
  for (const [p, h] of Object.entries(harap)) assert.equal(sah(p), h, p);
});

test("sumberRingkas: yang dikenal tetap, situs lain jadi 'lain', bentuk aneh ditolak", () => {
  assert.deepEqual(["www.google.com", "langsung", "aplikasi", "utm:chatgpt.com", "contoh.com", "app:com.contoh.x", "<b>"].map(sumberRingkas), ["google", "langsung", "aplikasi", "chatgpt", "lain", "lain", null]);
});

test("saring rincian: halaman pertama per sumber, perpindahan, dan klik; yang karangan dibuang", () => {
  const opsi = { gameSah: GAME, jalur: sah, negara: "US" };
  assert.deepEqual(
    kunci(saring([["masuk-asli", "chatgpt.com"], ["masuk-hal", "chatgpt.com>/en/roblox/fisch/guide/"], ["klik", "/en/roblox/fisch/guide/>discord"], ["klik", "/en/roblox/fisch/guide/>salin"]], opsi)),
    ["masuk-asli chatgpt>US 1", "masuk-hal chatgpt>en/roblox/fisch/guide 1", "klik en/roblox/fisch/guide>discord 1", "klik en/roblox/fisch/guide>salin 1"],
  );
  assert.deepEqual(kunci(saring([["pindah", "/en/roblox/fisch/>/en/roblox/fisch/guide/"]], opsi)), ["pindah en/roblox/fisch>en/roblox/fisch/guide 1"]);
  assert.deepEqual(kunci(saring([["masuk-hal", "blog.contoh.com>/en/"]], opsi)), ["masuk-hal lain>en 1"]);
  // satu halaman dimasuki sekali, dari satu tempat
  assert.deepEqual(kunci(saring([["pindah", "/en/>/en/codes/"], ["pindah", "/en/roblox/>/en/codes/"]], opsi)), ["pindah en>en/codes 1"]);
  const buang = [
    ["pindah", "/en/codes/>/en/codes/"], ["pindah", "/en/karangan/>/en/"], ["pindah", "/en/"], ["pindah", ">"], ["pindah", "/en/>https://jahat.example/"],
    ["masuk-hal", "chatgpt.com>/en/karangan/"], ["masuk-hal", "<b>>/en/"], ["masuk-hal", "/en/"],
    ["klik", "/en/roblox/karangan/>discord"], ["klik", "/en/roblox/fisch/>karangan"], ["klik", "/en/roblox/fisch/"], ["klik", "roblox/fisch>discord"],
  ];
  for (const x of buang) assert.equal(saring([x], opsi).size, 0, x.join(" "));
  // tanpa daftar halaman: tak ada rincian sama sekali
  for (const x of [["klik", "/en/roblox/fisch/>discord"], ["pindah", "/en/>/en/codes/"]]) assert.equal(saring([x], { gameSah: GAME }).size, 0);
});

test("saringHalaman: angkanya wajar atau dibuang seluruhnya", () => {
  assert.deepEqual(saringHalaman(["/en/codes/", 1, 1, 1, 0, 95, 1], sah), { h: "en/codes", nilai: [1, 1, 1, 0, 95, 1] });
  assert.deepEqual(saringHalaman(["/en/codes/", 0, 0, 0, 1, 12, 0], sah)?.nilai, [0, 0, 0, 1, 12, 0]); // tambahan dari kiriman kedua
  for (const x of [
    ["/en/karangan/", 1, 0, 0, 0, 5, 0], ["/en/codes/", 2, 0, 0, 0, 5, 0], ["/en/codes/", 1, 0, 0, 0, MAKS_DETIK + 1, 0], ["/en/codes/", 1, 0, 0, 0, -1, 0],
    ["/en/codes/", 1, 0, 0, 0, 1.5, 0], ["/en/codes/", "1", 0, 0, 0, 5, 0], ["/en/codes/", 1, 0, 0, 0, 5], ["/en/codes/", 0, 0, 0, 0, 0, 0], "x", null, undefined,
  ]) assert.equal(saringHalaman(x, sah), null, JSON.stringify(x));
  assert.equal(saringHalaman(["/en/codes/", 1, 0, 0, 0, 5, 0], null), null); // daftar halaman gagal dimuat
});

test("catatHalaman: kunjungan dijumlah per hari WIB per halaman; bobot mengalikan semuanya", async () => {
  const db = d1(), T = Date.parse("2027-01-02T10:00:00Z");
  await pastikanSkema(db);
  await catatHalaman(db, saringHalaman(["/en/codes/", 1, 0, 1, 0, 20, 1], sah), T);
  await catatHalaman(db, saringHalaman(["/en/codes/", 0, 1, 0, 1, 40, 0], sah), T); // orang yang sama kembali ke tab ini
  await catatHalaman(db, saringHalaman(["/en/codes/", 1, 0, 0, 0, 4, 0], sah), T, 5);
  await catatHalaman(db, saringHalaman(["/en/codes/", 1, 0, 0, 0, 4, 0], sah), T + 864e5);
  assert.deepEqual(baris(db, "SELECT * FROM halaman ORDER BY hari"), [
    { hari: "2027-01-02", h: "en/codes", asli: 6, baca: 1, g50: 1, g90: 1, detik: 80, hp: 1 },
    { hari: "2027-01-03", h: "en/codes", asli: 1, baca: 0, g50: 0, g90: 0, detik: 4, hp: 0 },
  ]);
});

test("rem harian: rincian dicontoh lalu berhenti, jumlah baris ditaksir dari contoh", async () => {
  assert.deepEqual([0, BATAS.hemat - 1, BATAS.hemat, BATAS.rinci, BATAS.semua].map((n) => bobotRinci(n, () => 0)), [1, 1, HEMAT, 0, 0]);
  assert.equal(bobotRinci(BATAS.hemat, () => 0.99), 0);
  assert.ok(BATAS.hemat < BATAS.rinci && BATAS.rinci < BATAS.semua && BATAS.semua < 100_000);
  const db = d1(), T = Date.parse("2027-01-02T23:30:00Z");
  await pastikanSkema(db);
  assert.equal(await bacaTulis(db, T), 0);
  await tambahTulis(db, 4, T, () => 0.5); // bukan giliran dicontoh
  await tambahTulis(db, 4, T, () => 0);
  await tambahTulis(db, 2, T, () => 0);
  assert.deepEqual(baris(db, "SELECT hari, jenis, kunci, n FROM hitung"), [{ hari: "2027-01-02", jenis: "tulis", kunci: "d1", n: 62 }]); // hari UTC, bukan WIB
  assert.equal(await bacaTulis(db, T + 30e3), 0, "diingat semenit");
  assert.equal(await bacaTulis(db, T + 61e3), 62);
  assert.equal(await bacaTulis(db, T + 3600e3), 0, "hari baru, jatah baru");
});

const O = "https://kodegg.com";
const ASET = { "/cari-game.json": { g: [...GAME].map((s) => ({ s: `${s}/` })) }, "/cari-kode.json": { k: [] }, "/hitung-hal.json": { h: HAL } };
const ASSETS = { fetch: async (u) => new Response(JSON.stringify(ASET[new URL(u).pathname])) };
const kirim = async (env, body, ua = "Mozilla/5.0 (Windows NT 10.0) Chrome/159") => {
  const request = new Request(`${O}/api/hitung`, { method: "POST", headers: { "content-type": "application/json", origin: O, "user-agent": ua, "cf-ipcountry": "US" }, body: JSON.stringify(body) });
  const r = await onRequestPost({ env, request });
  return [r.status, (await r.json()).n];
};

test("endpoint: kunjungan lengkap dari ChatGPT tercatat; kueri di komentar jalan dan benar", async () => {
  const env = { DB: d1(), ASSETS };
  assert.deepEqual(await kirim(env, { e: [["masuk", "chatgpt.com"], ["buka", "roblox/fisch"], ["panduan", "roblox/fisch"], ["masuk-asli", "chatgpt.com"], ["masuk-hal", "chatgpt.com>/en/roblox/fisch/guide/"]] }), [200, 5]);
  assert.deepEqual(await kirim(env, { e: [["klik", "/en/roblox/fisch/guide/>discord"]], h: ["/en/roblox/fisch/guide/", 1, 1, 1, 0, 90, 1] }), [200, 2]);
  assert.deepEqual(await kirim(env, { h: ["/en/roblox/fisch/guide/", 1, 0, 0, 0, 10, 0] }), [200, 1]); // tanpa kejadian lain
  assert.deepEqual(await kirim(env, { h: ["/en/karangan/", 1, 0, 0, 0, 10, 0] }), [200, 0]);
  assert.deepEqual(await kirim(env, {}), [400, undefined]);
  // bot yang mengaku bot tak dihitung; HP merek CUBOT tetap
  for (const ua of ["Mozilla/5.0 (compatible; bingbot/2.0)", "Mozilla/5.0 HeadlessChrome/159", "GPTBot/1.2"]) assert.deepEqual(await kirim(env, { e: [["masuk", "langsung"]] }, ua), [200, 0], ua);
  assert.deepEqual(await kirim(env, { e: [["masuk", "langsung"]] }, "Mozilla/5.0 (Linux; Android 13; CUBOT X70) Mobile"), [200, 1]);

  assert.deepEqual(baris(env.DB, "SELECT jenis, kunci, n FROM rinci ORDER BY jenis"), [
    { jenis: "klik", kunci: "en/roblox/fisch/guide>discord", n: 1 },
    { jenis: "masuk-hal", kunci: "chatgpt>en/roblox/fisch/guide", n: 1 },
  ]);
  assert.deepEqual(baris(env.DB, "SELECT jenis || ' ' || kunci k FROM hitung WHERE jenis <> 'tulis' ORDER BY k").map((x) => x.k), ["buka roblox/fisch", "masuk chatgpt>US", "masuk langsung>US", "masuk-asli chatgpt>US", "panduan roblox/fisch"]);
  const sumber = readFileSync(new URL("../src/hitung-halaman.mjs", import.meta.url), "utf8");
  const kueri = (awal) => sumber.match(new RegExp(`${awal}.*?LIMIT 50`))[0].replace("date('now','-7 days')", "'2000-01-01'");
  assert.deepEqual(baris(env.DB, kueri("SELECT h, SUM")), [{ h: "en/roblox/fisch/guide", asli: 2, persen_baca: 50, persen_habis: 0, detik: 50, persen_hp: 50 }]);
  assert.deepEqual(baris(env.DB, kueri("SELECT kunci, SUM")), [{ kunci: "chatgpt>en/roblox/fisch/guide", n: 1 }]);
});

test("endpoint: mendekati jatah D1, rincian berhenti dulu, lalu semuanya", async () => {
  const hariUTC = new Date().toISOString().slice(0, 10);
  const isi = async (n) => {
    const env = { DB: d1(), ASSETS };
    await pastikanSkema(env.DB);
    env.DB.raw.prepare("INSERT INTO hitung (hari, jenis, kunci, n) VALUES (?, 'tulis', 'd1', ?)").run(hariUTC, n);
    const r = await kirim(env, { e: [["salin", "roblox/fisch"], ["klik", "/en/roblox/fisch/>discord"]], h: ["/en/codes/", 1, 0, 0, 0, 10, 0] });
    const n1 = (t) => baris(env.DB, `SELECT COUNT(*) n FROM ${t}`)[0].n;
    return [...r, baris(env.DB, "SELECT COUNT(*) n FROM hitung WHERE jenis = 'salin'")[0].n, n1("rinci"), n1("halaman")];
  };
  assert.deepEqual(await isi(100), [200, 3, 1, 1, 1]);
  assert.deepEqual(await isi(BATAS.rinci), [200, 1, 1, 0, 0]);
  assert.deepEqual(await isi(BATAS.semua), [200, 0, 0, 0, 0]);
});

test("daftar halaman gagal dimuat: hitungan dasar tetap jalan, rincian tidak", async () => {
  const env = { DB: d1(), ASSETS: { fetch: async (u) => (new URL(u).pathname === "/hitung-hal.json" ? new Response("", { status: 404 }) : ASSETS.fetch(u)) } };
  // isolate yang sama sudah punya daftar dari tes lain: paksa memuat ulang lewat modul baru
  const { onRequestPost: segar } = await import(`../../functions/api/hitung.js?segar=${Date.now()}`);
  const { muatIndeks } = await import("../src/cf-bersama.mjs");
  await muatIndeks(env, O).catch(() => {});
  const r = await segar({ env, request: new Request(`${O}/api/hitung`, { method: "POST", headers: { "content-type": "application/json", origin: O }, body: JSON.stringify({ e: [["salin", "roblox/fisch"], ["pindah", "/en/>/en/codes/"]], h: ["/en/codes/", 1, 0, 0, 0, 10, 0] }) }) });
  assert.deepEqual(await r.json(), { ok: true, n: 1 });
  assert.deepEqual(baris(env.DB, "SELECT jenis FROM hitung WHERE jenis <> 'tulis'"), [{ jenis: "salin" }]);
});

test("skrip halaman memakai urutan kolom dan nama bagian yang sama dengan server", () => {
  const s = readFileSync(new URL("../../site/src/components/HitungAnonim.astro", import.meta.url), "utf8");
  assert.match(s, new RegExp(`let terkirim = \\[${KOLOM.map(() => "0").join(", ")}\\]; // ${KOLOM.join(", ")} `));
  const badan = s.slice(s.indexOf("function bagianTautan"), s.indexOf("// ---------- Klik di BERANDA"));
  const dipakai = [/return "([a-z-]+)";/g, /\? "([a-z-]+)" :/g, /pakai\("([a-z-]+)"\)/g, /", "([a-z-]+)"\],/g].flatMap((p) => [...badan.matchAll(p)].map((m) => m[1]));
  assert.deepEqual([...new Set(dipakai)].sort(), [...BAGIAN].sort());
  for (const j of JENIS_RINCI) assert.match(s, new RegExp(`hitung\\("${j}"`), j);
});
