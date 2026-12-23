// Deploy langsung & penyimpanan data dua tahap (.github/skrip/), dijalankan sungguhan di repo git
// sementara: salah di sini berarti situs beku atau jatah build Cloudflare terbakar.
import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, copyFileSync, rmSync, chmodSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { periksa } from "../cek-hasil-build.mjs";
import { cekDeploy } from "../src/alarm-deploy.mjs";

const AKAR = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const SKRIP = join(AKAR, ".github/skrip");
const bersih = { PATH: process.env.PATH, HOME: process.env.HOME, GIT_AUTHOR_NAME: "t", GIT_AUTHOR_EMAIL: "t@t", GIT_COMMITTER_NAME: "t", GIT_COMMITTER_EMAIL: "t@t", GIT_CONFIG_GLOBAL: "/dev/null" };
// Tanpa perawatan otomatis git di latar: ia masih menulis saat folder ujinya ditutup, dan tesnya gagal acak.
Object.assign(bersih, { GIT_CONFIG_COUNT: "2", GIT_CONFIG_KEY_0: "gc.auto", GIT_CONFIG_VALUE_0: "0", GIT_CONFIG_KEY_1: "maintenance.auto", GIT_CONFIG_VALUE_1: "false" });

function repo(t) {
  const dir = mkdtempSync(join(tmpdir(), "kodegg-cepat-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const git = (cwd, ...a) => execFileSync("git", a, { cwd, env: bersih, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
  const jauh = join(dir, "jauh.git"), kerja = join(dir, "kerja");
  git(dir, "init", "-q", "--bare", "-b", "main", jauh);
  // Sisi penerima push tak mewarisi GIT_CONFIG_* di atas, jadi dimatikan di reponya sendiri.
  git(jauh, "config", "receive.autogc", "false");
  git(dir, "clone", "-q", jauh, kerja);
  git(kerja, "checkout", "-q", "-b", "main");
  mkdirSync(join(kerja, "worker/data"), { recursive: true });
  mkdirSync(join(kerja, "worker/src"), { recursive: true });
  mkdirSync(join(kerja, "site/public/assets/roblox"), { recursive: true });
  writeFileSync(join(kerja, "site/public/assets/roblox/.gitkeep"), "");
  copyFileSync(join(AKAR, "worker/gabung-state.mjs"), join(kerja, "worker/gabung-state.mjs"));
  mkdirSync(join(kerja, "worker/video"), { recursive: true });
  copyFileSync(join(AKAR, "worker/video/catatan-unggah.mjs"), join(kerja, "worker/video/catatan-unggah.mjs"));
  for (const f of ["gabung-ocr.mjs", "gabung-update.mjs", "gabung-berkas.mjs", "biaya-ai.mjs"]) copyFileSync(join(AKAR, "worker/src", f), join(kerja, "worker/src", f));
  const tulis = (nama, isi) => writeFileSync(join(kerja, "worker/data", nama), JSON.stringify(isi));
  tulis("codes.json", { v: 1 }); tulis("new-codes.json", { codes: [] }); tulis("new-roblox-codes.json", { codes: [] }); tulis("yt-playlists.json", {}); tulis("video-state.json", { date: "2026-12-20", todayCount: 1, posted: {}, log: [] });
  tulis("video-harian.json", {}); tulis("kuota-yt.json", {}); tulis("discord-feed.json", { pesan: [] }); tulis("update-resmi.json", { v: 1, versi: 4, update: {}, kodeNyasar: [], dibaca: {} }); tulis("kode-ai-discord.json", { v: 1, hasil: {} }); tulis("biaya-ai.json", { v: 1, hari: {} }); tulis("panduan-ubah.json", { v: 1, versi: 1, ubah: [], dibaca: {} });
  git(kerja, "add", "-A"); git(kerja, "commit", "-q", "-m", "awal [skip ci]"); git(kerja, "push", "-q", "-u", "origin", "main");
  const simpan = (tahap, env = {}) => {
    const keluaran = join(dir, `keluaran-${Math.round(performance.now() * 1000)}`);
    writeFileSync(keluaran, "");
    const r = spawnSync("bash", [join(SKRIP, "commit-data.sh"), tahap], { cwd: kerja, env: { ...bersih, GITHUB_OUTPUT: keluaran, JAM_UTC: "03", ...env }, encoding: "utf8" });
    assert.equal(r.status, 0, r.stdout + r.stderr);
    return { pesan: git(jauh, "log", "-1", "--format=%s", "main"), keluar: readFileSync(keluaran, "utf8").trim().split("\n").filter(Boolean), log: r.stdout };
  };
  return { dir, jauh, kerja, git, tulis, simpan };
}

test("deploy langsung: data selalu diminta tayang, Cloudflare tak pernah ikut membangun", (t) => {
  const r = repo(t);
  r.tulis("codes.json", { v: 2 }); r.tulis("new-codes.json", { codes: [{ code: "A" }] });
  const a = r.simpan("data", { LANGSUNG: "1", JAM_UTC: "00" });
  assert.equal(a.pesan, "chore: update data (kode/event/berita) [skip ci]");
  assert.deepEqual(a.keluar, ["terkirim=1", "minta_deploy=1"]);

  r.tulis("video-state.json", { date: "2026-12-20", todayCount: 5, posted: {}, log: [] });
  const b = r.simpan("video", { LANGSUNG: "1" });
  assert.equal(b.pesan, "chore: update data (video/playlist) [skip ci]");
  assert.deepEqual(b.keluar, ["terkirim=1"], "catatan video saja tak perlu deploy");

  r.tulis("yt-playlists.json", { x: "PL1" });
  const c = r.simpan("video", { LANGSUNG: "1" });
  assert.match(c.pesan, /\[skip ci\]$/);
  assert.deepEqual(c.keluar, ["terkirim=1", "minta_deploy=1"], "tombol playlist baru = tampilan berubah");

  const d = r.simpan("data", { LANGSUNG: "1" });
  assert.deepEqual(d.keluar, [], "tanpa perubahan: tak ada commit, notifikasi, maupun deploy");
});

test("cara lama: aturan hemat build tetap sama", (t) => {
  const r = repo(t);
  let v = 10;
  const data = (env = {}) => { r.tulis("codes.json", { v: ++v }); return r.simpan("data", env); };
  assert.match(data().pesan, /\[skip ci\]$/, "jam biasa tanpa kode baru");
  assert.doesNotMatch(data({ JAM_UTC: "05" }).pesan, /skip ci/, "jam lantai");
  assert.doesNotMatch(data({ DISCORD_KODE_BARU: "2" }).pesan, /skip ci/, "kode Discord");
  assert.doesNotMatch(data({ DESKRIPSI_BARU: "1" }).pesan, /skip ci/, "kode dari deskripsi");
  r.tulis("new-roblox-codes.json", { codes: [{ code: "B" }] });
  const a = data();
  assert.doesNotMatch(a.pesan, /skip ci/, "kode baru");
  assert.deepEqual(a.keluar, ["terkirim=1"], "deploy-nya dibangun Cloudflare dari commit itu");
  // Tahap video tak mengulang deploy untuk kode yang sudah dideploy tahap data.
  r.tulis("video-state.json", { date: "2026-12-20", todayCount: 9, posted: {}, log: [] });
  assert.match(r.simpan("video", { JAM_UTC: "05", DISCORD_KODE_BARU: "2" }).pesan, /\[skip ci\]$/);
});

test("cara lama: rem build di 420 dan 480", (t) => {
  const r = repo(t);
  // Riwayat panjang dibuat sekali jalan lewat fast-import, bukan ratusan perintah git.
  const tambah = (n) => {
    const t0 = Math.floor(Date.now() / 1000);
    const aliran = Array.from({ length: n }, (_, i) => `commit refs/heads/main\ncommitter t <t@t> ${t0} +0000\ndata 6\nfix: x\n${i ? "" : "from refs/heads/main^0\n"}\n`).join("");
    execFileSync("git", ["fast-import", "--quiet", "--force"], { cwd: r.kerja, env: bersih, input: aliran });
    r.git(r.kerja, "reset", "-q", "--hard", "HEAD"); r.git(r.kerja, "push", "-q", "origin", "main");
  };
  tambah(425);
  r.tulis("codes.json", { v: 3 });
  assert.match(r.simpan("data", { JAM_UTC: "05" }).pesan, /\[skip ci\]$/, "≥420: jam 05 bukan lantai lagi");
  r.tulis("codes.json", { v: 4 });
  assert.doesNotMatch(r.simpan("data", { JAM_UTC: "08" }).pesan, /skip ci/, "≥420: jam 08 masih lantai");
  tambah(60);
  r.tulis("codes.json", { v: 5 });
  assert.match(r.simpan("data", { JAM_UTC: "08" }).pesan, /\[skip ci\]$/, "≥480: tak ada lantai");
  r.tulis("codes.json", { v: 6 });
  assert.doesNotMatch(r.simpan("data", { DISCORD_KODE_BARU: "1" }).pesan, /skip ci/, "≥480: kode baru tetap");
});

test("main maju di tengah run: push diulang, catatan video kedua sisi selamat", (t) => {
  const r = repo(t);
  const lain = join(r.dir, "lain");
  r.git(r.dir, "clone", "-q", r.jauh, lain);
  writeFileSync(join(lain, "worker/data/video-state.json"), JSON.stringify({ date: "2026-12-20", todayCount: 40, posted: { lain: 1 }, log: [] }));
  writeFileSync(join(lain, "manual.txt"), "push manual");
  r.git(lain, "add", "-A"); r.git(lain, "commit", "-q", "-m", "manual"); r.git(lain, "push", "-q", "origin", "main");
  r.tulis("video-state.json", { date: "2026-12-20", todayCount: 7, posted: { sini: 1 }, log: [] });
  const a = r.simpan("video", { LANGSUNG: "1" });
  assert.deepEqual(a.keluar, ["terkirim=1"]);
  const akhir = JSON.parse(r.git(r.jauh, "show", "main:worker/data/video-state.json"));
  assert.equal(akhir.todayCount, 40);
  assert.deepEqual(Object.keys(akhir.posted).sort(), ["lain", "sini"]);
  assert.equal(r.git(r.jauh, "show", "main:manual.txt"), "push manual");
});

// Ringkasan pengumuman ditulis dua proses: bot lengkap dan jalur cepat tiap 10 menit.
const R = (id, waktu) => ({ id, waktu, jenis: "update", judul: { id: `J${id}`, en: `J${id}` }, isi: { id: "i", en: "i" } });
const resmi = (update, dibaca) => ({ v: 1, versi: 4, update, kodeNyasar: [], dibaca });
const diMain = (r) => JSON.parse(r.git(r.jauh, "show", "main:worker/data/update-resmi.json"));
const tulisIndah = (f, isi) => writeFileSync(f, JSON.stringify(isi, null, 1) + "\n");

function siapRingkasan(t) {
  const r = repo(t), F = "worker/data/update-resmi.json", lain = join(r.dir, "lain");
  tulisIndah(join(r.kerja, F), resmi({ a: [R("1", "2026-12-19T01:00:00Z")] }, { 1: "s1" }));
  r.git(r.kerja, "commit", "-qam", "dasar [skip ci]"); r.git(r.kerja, "push", "-q", "origin", "main");
  r.git(r.dir, "clone", "-q", r.jauh, lain);
  const cepat = (cwd) => {
    const keluaran = join(r.dir, `k-${Math.round(performance.now() * 1000)}`); writeFileSync(keluaran, "");
    const x = spawnSync("bash", [join(SKRIP, "commit-ringkasan.sh")], { cwd, env: { ...bersih, GITHUB_OUTPUT: keluaran }, encoding: "utf8" });
    assert.equal(x.status, 0, x.stdout + x.stderr);
    return { keluar: readFileSync(keluaran, "utf8").trim(), log: x.stdout };
  };
  return { ...r, F, lain, cepat };
}

test("pengumuman yang dibaca jalur cepat selagi bot lengkap menarik data tak dibaca & dibayar lagi", (t) => {
  const r = siapRingkasan(t), lokal = (f) => JSON.parse(readFileSync(join(r.kerja, "worker/data", f), "utf8"));
  tulisIndah(join(r.lain, r.F), resmi({ a: [R("3", "2026-12-20T03:00:00Z"), R("1", "2026-12-19T01:00:00Z")] }, { 1: "s1", 3: "s3" })); tulisIndah(join(r.lain, "worker/data/biaya-ai.json"), { v: 1, hari: { "2026-12-20": { "discord-cepat:entri": 0.02 } } });
  assert.equal(r.cepat(r.lain).keluar, "tersimpan=1");
  // Bot lengkap: datanya sudah berubah tapi belum di-commit, lalu hasil jalur cepat disegarkan.
  r.tulis("codes.json", { v: 7 }); r.git(r.kerja, "fetch", "-q", "origin", "main");
  execFileSync(process.execPath, ["worker/gabung-state.mjs", "origin/main"], { cwd: r.kerja, env: bersih });
  assert.deepEqual([Object.keys(lokal("update-resmi.json").dibaca), lokal("biaya-ai.json").hari["2026-12-20"], lokal("codes.json")], [["1", "3"], { "discord-cepat:entri": 0.02 }, { v: 7 }]);
  const y = readFileSync(join(AKAR, ".github/workflows/update-codes.yml"), "utf8"), di = (s) => { const i = y.indexOf(s); assert.ok(i > 0, s); return i; };
  assert.ok(di("- name: Tarik data time-sensitive") < di("- name: Segarkan hasil AI") && di("- name: Segarkan hasil AI") < di("run: node worker/baca-update.mjs"));
});

test("usulan Panduan dari run sebelumnya selamat, dan balasan pemilik tak kembali jadi menunggu", (t) => {
  const r = repo(t), f = "worker/data/panduan-ubah.json", u = (id, status, pada) => ({ id, status, pada }), isi = (ubah, dibaca) => ({ v: 1, versi: 1, ubah, dibaca }), lain = join(r.dir, "lain");
  tulisIndah(join(r.kerja, f), isi([u("a", "menunggu", "1")], { 1: "s" })); r.git(r.kerja, "commit", "-qam", "dasar [skip ci]"); r.git(r.kerja, "push", "-q", "origin", "main");
  r.git(r.dir, "clone", "-q", r.jauh, lain);
  tulisIndah(join(lain, f), isi([u("a", "tayang", "1"), u("b", "menunggu", "2")], { 1: "s", 2: "s" })); r.git(lain, "commit", "-qam", "run sebelumnya [skip ci]"); r.git(lain, "push", "-q", "origin", "main");
  tulisIndah(join(r.kerja, f), isi([u("a", "menunggu", "1"), u("c", "tayang", "3")], { 1: "s", 3: "s" }));
  assert.deepEqual(r.simpan("data", { LANGSUNG: "1" }).keluar, ["terkirim=1", "minta_deploy=1"]);
  const d = JSON.parse(r.git(r.jauh, "show", `main:${f}`));
  assert.deepEqual([d.ubah.map((x) => [x.id, x.status]), Object.keys(d.dibaca)], [[["a", "tayang"], ["b", "menunggu"], ["c", "tayang"]], ["1", "2", "3"]]);
  assert.match(readFileSync(join(AKAR, ".github/workflows/update-codes.yml"), "utf8"), /ref: \$\{\{ github\.ref_name \}\}/);
});

test("bot lengkap menyusul jalur cepat: ringkasan keduanya selamat", (t) => {
  const r = siapRingkasan(t);
  tulisIndah(join(r.lain, r.F), resmi({ a: [R("3", "2026-12-20T03:00:00Z"), R("1", "2026-12-19T01:00:00Z")], b: [R("4", "2026-12-20T04:00:00Z")] }, { 1: "s1", 3: "s3", 4: "s4" }));
  assert.equal(r.cepat(r.lain).keluar, "tersimpan=1");
  // Bot lengkap memulai sebelum itu, jadi tak tahu 3 & 4. Ia meringkas 2 dan membuang 1 (dihapus developer).
  tulisIndah(join(r.kerja, r.F), resmi({ a: [R("2", "2026-12-20T02:00:00Z")] }, { 1: "s1", 2: "s2" }));
  assert.deepEqual(r.simpan("data", { LANGSUNG: "1" }).keluar, ["terkirim=1", "minta_deploy=1"]);
  const akhir = diMain(r);
  assert.deepEqual(akhir.update.a.map((u) => u.id), ["3", "2"], "terbaru dulu, dan yang dibuang tak hidup lagi");
  assert.deepEqual(akhir.update.b.map((u) => u.id), ["4"]);
  assert.deepEqual(Object.keys(akhir.dibaca).sort(), ["1", "2", "3", "4"]);
});

test("jalur cepat menyusul bot lengkap: ditempelkan ke versi terbaru, berkas lain tak ikut", (t) => {
  const r = siapRingkasan(t);
  tulisIndah(join(r.kerja, r.F), resmi({ a: [R("2", "2026-12-20T02:00:00Z"), R("1", "2026-12-19T01:00:00Z")] }, { 1: "s1", 2: "s2" })); r.tulis("codes.json", { v: 9 });
  r.simpan("data", { LANGSUNG: "1" });
  tulisIndah(join(r.lain, r.F), resmi({ a: [R("3", "2026-12-20T03:00:00Z"), R("1", "2026-12-19T01:00:00Z")] }, { 1: "s1", 3: "s3" }));
  writeFileSync(join(r.lain, "worker/data/discord-feed.json"), JSON.stringify({ pesan: ["cuma di mesin jalur cepat"] }));
  assert.equal(r.cepat(r.lain).keluar, "tersimpan=1");
  assert.deepEqual(diMain(r).update.a.map((u) => u.id), ["3", "2", "1"]);
  assert.equal(r.git(r.jauh, "show", "main:worker/data/codes.json"), '{"v":9}');
  assert.equal(r.git(r.jauh, "show", "main:worker/data/discord-feed.json"), '{"pesan":[]}', "feed tetap dicatat bot lengkap");
  assert.match(r.git(r.jauh, "log", "-1", "--format=%s", "main"), /\[skip ci\]$/);
  assert.match(r.cepat(r.lain).log, /Tak ada hasil AI yang baru/);
  // Berkas kerja tak disentuh: langkah sesudahnya masih butuh feed yang baru dibaca di mesin ini.
  assert.match(readFileSync(join(r.lain, "worker/data/discord-feed.json"), "utf8"), /cuma di mesin jalur cepat/);
});

test("hasil baca kode & biaya dari dua proses digabung, bukan ditimpa", (t) => {
  const r = siapRingkasan(t), D = "worker/data/", baca = (f) => JSON.parse(r.git(r.jauh, "show", `main:${D}${f}`)), i = (n) => String((BigInt(Date.now() - n * 6e4 - 1420070400000) << 22n));
  const A = i(5), B = i(6), h = (k) => ({ sidik: "s", versi: 1, waktu: "2026-12-20T00:00:00Z", kode: [k], mati: [], ragu: [] });
  tulisIndah(join(r.lain, D, "kode-ai-discord.json"), { v: 1, hasil: { [A]: h("CEPAT") } }); tulisIndah(join(r.lain, D, "biaya-ai.json"), { v: 1, hari: { "2026-12-20": { "discord-cepat:kode": 0.01 } } });
  assert.equal(r.cepat(r.lain).keluar, "tersimpan=1");
  assert.equal(r.git(r.jauh, "show", "--stat", "--format=", "main").split("\n").filter((l) => l.includes("|")).length, 2, "update-resmi yang sama tak ikut di-commit");
  tulisIndah(join(r.kerja, D, "kode-ai-discord.json"), { v: 1, hasil: { [B]: h("LENGKAP") } }); tulisIndah(join(r.kerja, D, "biaya-ai.json"), { v: 1, hari: { "2026-12-20": { "update-codes:entri": 0.5 } } });
  assert.deepEqual(r.simpan("data", { LANGSUNG: "1" }).keluar, ["terkirim=1", "minta_deploy=1"]);
  assert.deepEqual(Object.values(baca("kode-ai-discord.json").hasil).map((x) => x.kode[0]), ["LENGKAP", "CEPAT"]);
  assert.deepEqual(baca("biaya-ai.json").hari["2026-12-20"], { "discord-cepat:kode": 0.01, "update-codes:entri": 0.5 });
});

// gh & curl palsu: skrip aslinya dijalankan apa adanya.
function perintahPalsu(t, nama, isi) {
  const dir = mkdtempSync(join(tmpdir(), "kodegg-palsu-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  writeFileSync(join(dir, nama), `#!/usr/bin/env bash\n${isi}\n`); chmodSync(join(dir, nama), 0o755);
  return dir;
}

test("mode deploy: mati tanpa saklar, mundur ke Cloudflare bila deploy langsung terakhir gagal", (t) => {
  const mode = (saklar, gh) => {
    const dir = perintahPalsu(t, "gh", gh);
    return spawnSync("bash", [join(SKRIP, "mode-deploy.sh")], { env: { ...bersih, PATH: `${dir}:${bersih.PATH}`, DEPLOY_LANGSUNG: saklar, GITHUB_REPOSITORY: "x/y" }, encoding: "utf8" }).stdout.trim();
  };
  assert.equal(mode("", "echo success"), "0");
  assert.equal(mode("1", "echo success"), "1");
  assert.equal(mode("1", "echo 'belum ada'"), "1");
  assert.equal(mode("1", "echo failure"), "0");
  assert.equal(mode("1", "echo timed_out"), "0");
  assert.equal(mode("1", "exit 1"), "0", "GitHub tak terbaca: permintaan deploy juga bakal gagal");
});

test("tunggu deploy: commit yang sama atau lebih baru = tayang, yang lama = belum", (t) => {
  const r = repo(t);
  const lama = r.git(r.kerja, "rev-parse", "HEAD");
  r.git(r.kerja, "commit", "-q", "--allow-empty", "-m", "data"); const data = r.git(r.kerja, "rev-parse", "HEAD");
  r.git(r.kerja, "commit", "-q", "--allow-empty", "-m", "video"); const video = r.git(r.kerja, "rev-parse", "HEAD");
  const tunggu = (live) => spawnSync("bash", [join(SKRIP, "tunggu-deploy.sh"), data, "1", "0"], { cwd: r.kerja, env: { ...bersih, PATH: `${perintahPalsu(t, "curl", `echo '${live}'`)}:${bersih.PATH}` }, encoding: "utf8" }).status;
  assert.equal(tunggu(data), 0);
  assert.equal(tunggu(video), 0);
  assert.equal(tunggu(lama), 1);
  assert.equal(tunggu("<html>galat</html>"), 1);
});

test("hasil build yang tak lengkap ditolak", () => {
  const wajib = ["index.html", "404.html", "id/index.html", "en/index.html", "id/kode-redeem/index.html", "en/codes/index.html", "_redirects", "robots.txt", "sitemap.xml", "sw.js", "cari-kode.json"];
  const game = (n) => ["id", "en"].flatMap((b) => Array.from({ length: n }, (_, i) => `${b}/roblox/g${i}/index.html`));
  const berkas = (nama) => nama.map((x) => ({ nama: x, ukuran: 10 }));
  const dasar = { berkas: berkas([...wajib, ...game(100)]), buildId: "abc\n", sha: "abc", jumlahGameRoblox: 100, berandaId: `<meta name="google-adsense-account" content="ca-pub-1"> x="B${"a".repeat(86)}"`, adsTxt: "google.com, pub-1, DIRECT, f08c47fec0942fa0\n" };
  assert.deepEqual(periksa(dasar), []);
  assert.match(periksa({ ...dasar, buildId: "dev" })[0], /build-id/);
  assert.equal(periksa({ ...dasar, berkas: berkas([...wajib, ...game(50)]) }).length, 2);
  assert.match(periksa({ ...dasar, berandaId: dasar.berandaId.replace("aaa", "!") })[0], /notifikasi/);
  assert.match(periksa({ ...dasar, adsTxt: "# iklan belum aktif\n" })[0], /AdSense/);
  assert.match(periksa({ ...dasar, berandaId: dasar.berandaId.replace(/<meta[^>]*>/, "") })[0], /AdSense/);
  assert.match(periksa({ ...dasar, berkas: berkas([...wajib.filter((x) => x !== "_redirects"), ...game(100)]) })[0], /_redirects/);
  assert.match(periksa({ ...dasar, berkas: [...dasar.berkas, { nama: "besar.mp4", ukuran: 26 * 1048576 }] })[0], /besar\.mp4/);
});

test("alarm situs beku tetap bekerja saat semua commit bot bertanda [skip ci]", () => {
  const NOW = Date.parse("2026-12-20T12:00:00Z"), jam = (n) => NOW - n * 36e5;
  const c = (n, pesan) => ({ waktuMs: jam(n), sha: `s${n}`, pesan });
  const data = "chore: update data (kode/event/berita) [skip ci]", video = "chore: update data (video/playlist) [skip ci]";
  const commits = [c(5, data), c(4, data), c(3.9, video), c(3, "[CF-Pages-Skip] Merge branch 'x'"), c(2, data)];
  assert.equal(cekDeploy({ commits, liveMs: jam(6), now: NOW, langsung: true }).basi, true);
  assert.equal(cekDeploy({ commits, liveMs: jam(6), now: NOW, langsung: true }).terlewat.length, 4, "catatan video tak dihitung");
  assert.equal(cekDeploy({ commits, liveMs: jam(6), now: NOW, langsung: true }).buildBulanIni, 0, "jatah build tak terpakai");
  assert.equal(cekDeploy({ commits, liveMs: jam(1), now: NOW, langsung: true }).basi, false);
  assert.equal(cekDeploy({ commits, liveMs: jam(6), now: NOW }).basi, false, "cara lama: [skip ci] memang tak dideploy");
});

// Nilai PUBLIC_* yang dibaca situs tapi tak diteruskan workflow = fitur yang hilang diam-diam.
test("workflow: semua env PUBLIC_* yang dibaca situs diteruskan ke build", () => {
  const wf = readFileSync(join(AKAR, ".github/workflows/deploy-situs.yml"), "utf8");
  const dipakai = new Set(execFileSync("grep", ["-rhoE", "PUBLIC_[A-Z_]+", join(AKAR, "site/src")], { encoding: "utf8" }).trim().split("\n"));
  assert.ok(dipakai.has("PUBLIC_VAPID_KEY") && dipakai.has("PUBLIC_ADSENSE_CLIENT"));
  dipakai.delete("PUBLIC_ADS_PREVIEW"); // kotak contoh iklan untuk dilihat di lokal, tak pernah dipakai situs asli
  for (const v of dipakai) assert.match(wf, new RegExp(`^ +${v}: `, "m"), `${v} tak diteruskan ke build`);
});

test("workflow: rahasia Cloudflare hanya ada di langkah unggah", () => {
  const wf = readFileSync(join(AKAR, ".github/workflows/deploy-situs.yml"), "utf8");
  assert.equal(wf.match(/secrets\.CLOUDFLARE_API_TOKEN/g).length, 1);
  assert.doesNotMatch(wf, /pull_request/);
  for (const f of ["mode-deploy.sh", "tunggu-deploy.sh", "kabar-deploy.sh", "commit-data.sh"]) assert.ok(existsSync(join(SKRIP, f)));
});
