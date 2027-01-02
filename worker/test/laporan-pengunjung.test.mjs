// Laporan pengunjung harian: endpoint berkunci, isi laporan, dan penyimpanannya ke repo privat.
// Yang paling dijaga: angkanya tak pernah bocor ke umum (jawaban tanpa kunci, log Actions yang publik).
import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { execFile, execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { DatabaseSync } from "node:sqlite";
import { onRequestGet } from "../../functions/api/ringkasan.js";
import { hariWIB, pastikanSkema as skemaApp } from "../src/app-hitung-core.mjs";
import { pastikanSkema } from "../src/hitung-core.mjs";
import { BAGIAN } from "../src/hitung-halaman.mjs";
import { batasHari, ringkasHari } from "../src/ringkasan-hari.mjs";
import { susunHalaman } from "../src/laporan-halaman.mjs";
import { KLIK, MULAI, hariSebelum, jangkar, penamaan, susunLaporan } from "../src/laporan-pengunjung.mjs";

const AKAR = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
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
const minta = (env, hari, kunci = "rahasia") =>
  onRequestGet({ env, request: new Request(`https://kodegg.com/api/ringkasan?hari=${hari}`, { headers: kunci ? { authorization: `Bearer ${kunci}` } : {} }) });

test("endpoint: tanpa kunci ditolak sebelum menyentuh database, tanggal dijaga, cuma jumlah yang keluar", async () => {
  const DB = d1(), env = { DB, PUSH_SECRET: "rahasia" };
  const meledak = { get prepare() { throw new Error("database dibaca tanpa kunci"); } };
  for (const k of [null, "salah", "", "undefined"]) assert.equal((await minta({ DB: meledak, PUSH_SECRET: "rahasia" }, "2027-01-03", k)).status, 401);
  assert.equal((await minta({ DB: meledak }, "2027-01-03", "undefined")).status, 401, "secret belum dipasang = tertutup");
  assert.equal((await minta({ PUSH_SECRET: "rahasia" }, "2027-01-03")).status, 503);
  for (const h of ["", "2027-1-3", "2027-02-30", "2099-01-01", "2027-01-03' OR 1=1"]) assert.equal((await minta(env, encodeURIComponent(h))).status, 400, h);

  await pastikanSkema(DB);
  await skemaApp(DB);
  DB.raw.exec(`CREATE TABLE vote (g TEXT, c TEXT, dev TEXT, ip TEXT, v INTEGER, at INTEGER)`);
  const { dari, sampai } = batasHari("2027-01-01"), vote = DB.raw.prepare(`INSERT INTO vote VALUES ('roblox/fisch','KODE','SIDIK-DEV','SIDIK-IP',1,?)`);
  for (const at of [dari - 1, dari, sampai - 1, sampai]) vote.run(at);
  DB.raw.exec(`INSERT INTO hitung VALUES ('2027-01-01','masuk','google>US',7),('2027-01-02','masuk','google>US',99);
    INSERT INTO rinci VALUES ('2027-01-01','klik','roblox/fisch>discord',3);
    INSERT INTO halaman VALUES ('2027-01-01','en/roblox/fisch',5,4,3,2,100,1);
    INSERT INTO app_hitung VALUES ('2027-01-01','sesi',6)`);
  const r = await minta(env, "2027-01-01"), teks = await r.text();
  assert.equal(r.headers.get("cache-control"), "private, no-store");
  assert.deepEqual(JSON.parse(teks), {
    ok: true, hari: "2027-01-01", lengkap: true,
    hitung: { masuk: { "google>US": 7 }, klik: { "roblox/fisch>discord": 3 } },
    halaman: { "en/roblox/fisch": [5, 4, 3, 2, 100, 1] }, app: { sesi: 6 }, suara: 2, laporan: 0,
  });
  assert.doesNotMatch(teks, /SIDIK/);
  assert.equal((await ringkasHari(DB, "2027-01-01", sampai - 1)).lengkap, false);
  assert.equal(await ringkasHari(DB, "2027-01-02", sampai - 1), null, "besok belum ada");
});

const hariUji = (kali, tambahan = {}) => ({
  hitung: {
    masuk: { "chatgpt>US": 60 * kali, "google>ID": 20 * kali, "langsung>SG": 40 * kali },
    "masuk-asli": { "chatgpt>US": 50 * kali, "google>ID": 18 * kali, "langsung>SG": kali },
    "masuk-salin": { "google>ID": 4 * kali },
    "masuk-hal": { "chatgpt>en/roblox/grimwilds/guide": 30 * kali },
    pindah: { "en/roblox/grimwilds/guide>en/roblox/grimwilds": 9 * kali },
    klik: { "en/roblox/grimwilds/guide>discord": 7 * kali, "en/roblox/grimwilds/guide>isi": 20 * kali, "id/roblox/fisch>discord": 2 * kali },
    "cari-klik": { "roblox/fisch": 2 * kali, "kode:roblox/fisch": kali },
    buka: { "roblox/grimwilds": 100 * kali, "roblox/fisch": 10 },
    salin: { "roblox/fisch": 5 * kali, "semua:roblox/fisch": kali },
    ...tambahan,
  },
  halaman: { "en/roblox/grimwilds/guide": [60 * kali, 12 * kali, 20 * kali, 6 * kali, 1200 * kali, 15 * kali], "id/roblox/fisch": [10 * kali, 8 * kali, 5 * kali, 5 * kali, 900 * kali, 10 * kali] },
  app: { sesi: 3 * kali }, suara: 2, laporan: 1,
});
const NAMA = new Map([["roblox/grimwilds", "Grimwilds"], ["roblox/fisch", "Fisch"]]);
const susun = (hari, isi) => susunLaporan({ hari, data: (h) => isi[h] ?? null, nama: NAMA });

test("laporan: angka pokok, perbandingan, halaman, dan panduan yang cepat ditutup", () => {
  const isi = { "2027-01-12": hariUji(2), "2027-01-11": hariUji(1), "2027-01-05": hariUji(1) };
  const { judul, teks } = susun("2027-01-12", isi);
  assert.equal(judul, "Pengunjung Selasa, 12 Januari 2027: 138 kunjungan orang asli, naik 100%");
  assert.ok(teks.startsWith(`# ${judul}\n`));
  assert.match(teks, /\| Kunjungan orang asli \| 138 \| 69 \| 69 \|/);
  assert.match(teks, /\| Semua kunjungan, termasuk bot \| 240 \| 120 \| 120 \|/);
  assert.match(teks, /\| ChatGPT \| 100 \| 83% \| 0 \|\n\| Google \| 36 \| 90% \| 8 \|\n\| Langsung \| 2 \| 3% \| 0 \|/);
  assert.match(teks, /Amerika Serikat 100, Indonesia 36, Singapura 2/);
  assert.match(teks, /\| \[Grimwilds, panduan \(EN\)\]\(https:\/\/kodegg\.com\/en\/roblox\/grimwilds\/guide\/\) \| 120 \| 20 dtk \| 20% \| 10% \| 25% \|/);
  assert.match(teks, /## Panduan yang cepat ditutup/);
  assert.match(teks, /Discord: 18 \(Grimwilds 14, Fisch 4\)/);
  assert.match(teks, /Kode paling banyak disalin\n\nFisch 12/);
  assert.doesNotMatch(teks, /Ringkasan minggu/);
  assert.doesNotMatch(teks, /undefined|NaN|\bnull\b|—/);
});

test("laporan: sebelum data orang asli ada, dipakai semua kunjungan dan kolomnya \"belum ada\"", () => {
  const { judul, teks } = susun("2027-01-01", { "2027-01-01": hariUji(1), "2026-12-31": hariUji(1) });
  assert.match(judul, /: 120 kunjungan \(termasuk bot\), sama$/);
  assert.match(teks, /\| Kunjungan orang asli \| belum ada \| belum ada \| belum ada \|/);
  assert.match(teks, /\| Kode disalin \| 6 \| 6 \| belum ada \|/);
  const pertama = susun("2027-01-03", { "2027-01-03": hariUji(1), "2027-01-02": hariUji(1) });
  assert.match(pertama.judul, /: 69 kunjungan orang asli$/, "kemarinnya belum utuh: tanpa perbandingan");
  assert.equal(susun("2027-01-01", {}), null);
});

test("laporan hari Minggu memuat ringkasan seminggu, dibanding minggu sebelumnya", () => {
  const isi = {}, akhir = "2027-01-24";
  for (let i = 0; i < 14; i++) isi[hariSebelum(akhir, i)] = hariUji(i < 7 ? 3 : 1);
  const { teks } = susun(akhir, isi);
  assert.match(teks, /# Ringkasan minggu, 18 Jan sampai 24 Jan/);
  assert.match(teks, /Kunjungan orang asli naik 200% dibanding minggu sebelumnya/);
  assert.match(teks, /\| Kunjungan orang asli \| 1\.449 \| 483 \|/);
  assert.match(teks, /Game yang naik dibanding minggu sebelumnya: Grimwilds \(420 → 1\.260\)/);
  assert.match(teks, /## Seminggu: Datang dari mana/);
});

test("laporan per halaman: setiap halaman yang dibuka orang muncul, lengkap dengan asal, yang dipakai, dan lanjutannya", () => {
  const isi = { "2027-01-12": hariUji(2), "2027-01-11": hariUji(1) };
  isi["2027-01-12"].halaman["en"] = [3, 1, 1, 0, 30, 3];
  isi["2027-01-12"].halaman["en/codes"] = [0, 0, 0, 0, 5, 0]; // cuma sisa detik dari kemarin
  const teks = susunHalaman({ hari: "2027-01-12", data: (h) => isi[h] ?? null, nama: NAMA });
  assert.match(teks, /^# Laporan per halaman, Selasa, 12 Januari 2027\n/);
  assert.match(teks, /\*\*3 halaman\*\* dibuka orang, total \*\*143 kali\*\* \(sehari sebelumnya 70, naik 104%\)/);
  assert.match(teks, /\| \[Grimwilds\]\(#grimwilds\) \| 120 \| 60 \| 1 \| 40 mnt 0 dtk \| 0 \| 0 \|\n\| \[Fisch\]\(#fisch\) \| 20 \| 10 \| 1 \| 30 mnt 0 dtk \| 12 \| 6 \|/);
  const blok = teks.slice(teks.indexOf("### [Panduan (EN)](https://kodegg.com/en/roblox/grimwilds/guide/)"), teks.indexOf("## Fisch"));
  assert.match(blok, /- \*\*Dibuka 120 kali\*\* \(sehari sebelumnya 60, naik 100%\), 25% dari HP atau tablet/);
  assert.match(blok, /rata-rata 20 dtk, total 40 mnt 0 dtk\. 20% bertahan 30 detik atau lebih/);
  assert.match(blok, /33% sampai separuh, 10% sampai habis/);
  assert.match(blok, /- \*\*Datang dari:\*\* ChatGPT 60\n/);
  assert.match(blok, /- \*\*Dipakai:\*\* Daftar isi 40 \(33%\), Discord 14 \(12%\)\n/);
  assert.match(blok, /- \*\*Lanjut ke:\*\* kode \(EN\) 18\. 15% membuka halaman lain/);
  assert.match(teks, /## Halaman lain\n\n1 halaman, dibuka 3 kali/);
  assert.doesNotMatch(teks, /undefined|NaN|\bnull\b|—|kodegg\.com\/en\/codes/);
  for (const [, j] of teks.matchAll(/\]\(#([^)]+)\)/g)) assert.ok([...teks.matchAll(/^## (.+)$/gm)].some((m) => jangkar(m[1]) === j), `tautan #${j} tak ada judulnya`);
  assert.equal(susunHalaman({ hari: "2027-01-01", data: () => hariUji(1), nama: NAMA }), null, "belum ada data per halaman");
  assert.equal(susunHalaman({ hari: "2027-01-12", data: () => null, nama: NAMA }), null);
  assert.match(susunHalaman({ hari: "2027-01-03", data: () => hariUji(1), nama: NAMA, minggu: true }), /^# Laporan per halaman, 28 Des sampai Minggu, 3 Januari 2027\n[^]*baru tayang 2 Januari/);
  assert.deepEqual(Object.keys(KLIK).sort(), [...BAGIAN].sort(), "tiap bagian punya nama di laporan");
});

test("tren game: dibanding rata-rata, yang melonjak ditandai, dan tertaut ke laporan lengkapnya", () => {
  const isi = {}, akhir = "2027-01-20";
  for (let i = 1; i < 8; i++) isi[hariSebelum(akhir, i)] = hariUji(1);
  isi[akhir] = hariUji(1);
  isi[akhir].halaman["id/roblox/fisch"] = [40, 8, 5, 5, 900, 10];
  isi[akhir].halaman["en/roblox/the-woods"] = [25, 8, 5, 5, 900, 10];
  const nama = new Map([...NAMA, ["roblox/the-woods", "The Woods"]]), opsi = { hari: akhir, data: (h) => isi[h] ?? null, nama };
  const { teks } = susunLaporan({ ...opsi, arsip: "pemilik/privat" }), U = "https://github.com/pemilik/privat/blob/main/pengunjung/halaman/2027-01-20.md";
  assert.ok(teks.includes(`**[Buka laporan lengkap per halaman](${U})**`));
  assert.ok(teks.includes(`| [Fisch](${U}#fisch) | 40 | 10 | **naik 300%** | 3 | 6 |  |`));
  assert.ok(teks.includes(`| [The Woods](${U}#the-woods) | 25 | 0 | **baru ramai** | 0 | 0 |  |`));
  assert.ok(teks.includes(`| [Grimwilds](${U}#grimwilds) | 60 | 60 | sama | 0 | 0 | ChatGPT 30 |`));
  assert.doesNotMatch(susunLaporan(opsi).teks, /github\.com/, "tanpa repo privat: tanpa tautan");
});

test("teks pencarian dan nama situs tak bisa menyebut orang atau merusak tabel; jatah database diperingatkan", () => {
  const { teks } = susun("2027-01-12", { "2027-01-12": hariUji(1, { "cari-kosong": { "a`b|c": 5 }, tulis: { d1: 52000 }, masuk: { "situs-aneh.com>US": 9 }, "masuk-asli": { "situs-aneh.com>XX": 9 } }) });
  assert.match(teks, /`a b c` 5/);
  assert.match(teks, /\| `situs-aneh\.com` \| 9 \|/);
  assert.match(teks, /Tidak diketahui 9/);
  assert.match(teks, /Jatah database:\*\* sekitar 52\.000 dari 100\.000/);
  assert.equal(penamaan(NAMA).hal("en/roblox/grimwilds/guide/boss-rush"), "Grimwilds, panduan: boss rush (EN)");
  assert.equal(penamaan(NAMA).hal("id"), "Beranda (ID)");
  assert.equal(penamaan(NAMA).hal("en/codes"), "Daftar kode (EN)");
});

test("bot menyimpan laporan ke repo privat walau keduluan, sekali per hari, tanpa mencetak angkanya", async () => {
  const dir = mkdtempSync(join(tmpdir(), "kodegg-laporan-")), jauh = join(dir, "jauh.git"), mac = join(dir, "mac"), bot = join(dir, "bot");
  const env = { PATH: process.env.PATH, HOME: process.env.HOME, GIT_AUTHOR_NAME: "t", GIT_AUTHOR_EMAIL: "t@t", GIT_COMMITTER_NAME: "t", GIT_COMMITTER_EMAIL: "t@t", GIT_CONFIG_GLOBAL: "/dev/null", GIT_CONFIG_COUNT: "2", GIT_CONFIG_KEY_0: "gc.auto", GIT_CONFIG_VALUE_0: "0", GIT_CONFIG_KEY_1: "maintenance.auto", GIT_CONFIG_VALUE_1: "false" };
  const git = (cwd, ...a) => execFileSync("git", a, { cwd, env, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
  git(dir, "init", "-q", "--bare", "-b", "main", jauh);
  git(dir, "clone", "-q", jauh, mac);
  git(mac, "checkout", "-q", "-B", "main");
  const simpan = (nama) => { writeFileSync(join(mac, nama), nama); git(mac, "add", "-A"); git(mac, "commit", "-qm", nama); git(mac, "push", "-q", "origin", "main"); };
  simpan("awal");
  git(dir, "clone", "-q", jauh, bot);
  simpan("chat-baru"); // ada yang menulis sesudah bot meng-checkout

  let rusak = false, kunciSalah = 0;
  const srv = createServer((q, s) => {
    const u = new URL(q.url, "http://x");
    s.setHeader("content-type", "application/json");
    if (u.pathname === "/cari-game.json") return s.end(JSON.stringify({ g: [{ n: "Grimwilds", s: "roblox/grimwilds/" }] }));
    if (q.headers.authorization !== "Bearer rahasia") { kunciSalah++; s.statusCode = 401; return s.end("{}"); }
    if (rusak) { s.statusCode = 503; return s.end('{"bocor":777123}'); }
    s.end(JSON.stringify({ ok: true, hari: u.searchParams.get("hari"), lengkap: true, ...hariUji(777) }));
  });
  await new Promise((r) => srv.listen(0, "127.0.0.1", r));
  const jalan = () => promisify(execFile)("bash", [join(AKAR, ".github/skrip/simpan-laporan.sh"), bot], { cwd: AKAR, env: { ...env, PUSH_SECRET: "rahasia", SITE_URL: `http://127.0.0.1:${srv.address().port}`, JEDA_MS: "1" } }).then((r) => ({ kode: 0, log: r.stdout + r.stderr }), (e) => ({ kode: e.code, log: e.stdout + e.stderr }));
  try {
    const kemarin = hariSebelum(hariWIB());
    const a = await jalan();
    assert.equal(a.kode, 0, a.log);
    git(mac, "pull", "-q", "origin", "main");
    assert.ok(existsSync(join(mac, "chat-baru")));
    const md = readFileSync(join(mac, "pengunjung", `${kemarin}.md`), "utf8");
    assert.match(md, /^# Pengunjung /);
    assert.match(md, /Grimwilds/);
    assert.equal(existsSync(join(mac, "pengunjung", "halaman", `${kemarin}.md`)), kemarin >= MULAI.halaman, "laporan lengkap per halaman ikut tersimpan");
    const data = readdirSync(join(mac, "pengunjung", "data"));
    assert.ok(data.length >= 14 && data.length <= 15 && data.includes(`${kemarin}.json`), String(data.length));
    for (const angka of ["777", "93.240", "46.620", "Pengunjung ", "Laporan per halaman", "rahasia"]) assert.ok(!a.log.includes(angka), `log memuat ${angka}: ${a.log}`);

    const b = await jalan(); // jadwal cadangan di hari yang sama
    assert.equal(b.kode, 0, b.log);
    assert.match(b.log, /sudah ada/);
    assert.equal(git(bot, "rev-list", "--count", "--grep", "laporan pengunjung", "HEAD"), "1");

    rusak = true;
    execFileSync("rm", [join(bot, "pengunjung", "data", `${kemarin}.json`)]);
    const c = await jalan();
    assert.notEqual(c.kode, 0, "gagal harus terlihat");
    assert.match(c.log, /\/api\/ringkasan: HTTP 503/);
    assert.ok(!c.log.includes("777123"));
    assert.equal(kunciSalah, 0);
  } finally {
    srv.close();
  }
});

test("workflow: kuncinya dari secret, repo privat diambil paling akhir, dan cuma bagian laporannya", () => {
  const y = readFileSync(join(AKAR, ".github/workflows/laporan-harian.yml"), "utf8");
  assert.ok(y.indexOf("name: Commit riwayat") < y.indexOf("name: Ambil repo privat") && y.indexOf("name: Ambil repo privat") < y.indexOf("simpan-laporan.sh arsip"));
  assert.match(y, /sparse-checkout: pengunjung/);
  assert.match(y, /PUSH_SECRET: \$\{\{ secrets\.PUSH_SECRET \}\}/);
  assert.match(readFileSync(join(AKAR, ".gitignore"), "utf8"), /^\/arsip\/$/m);
});
