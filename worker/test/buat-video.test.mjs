// Video dibuat workflow sendiri (buat-video.yml) yang berjalan bersamaan dengan run bot per jam. Salah di
// sini berarti video yang sama terbit dua kali, atau kode yang baru masuk antrean editor hilang.
import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const AKAR = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const WF = join(AKAR, ".github/workflows"), wf = (f) => readFileSync(join(WF, f), "utf8");
const tanpaKomentar = (s) => s.replace(/^\s*#.*$/gm, "");

test("hanya buat-video yang merender video kode baru; run bot cuma menyusun antreannya", () => {
  const pemakai = readdirSync(WF).filter((f) => /make-videos\.mjs(?! --(?:antre|game))/.test(tanpaKomentar(wf(f))));
  assert.deepEqual(pemakai, ["buat-video.yml"], "dua workflow yang merender = video dobel");
  assert.match(tanpaKomentar(wf("update-codes.yml")), /make-videos\.mjs --antre/);
  assert.doesNotMatch(tanpaKomentar(wf("update-codes.yml")), /YT_REFRESH_TOKEN|commit-data\.sh video/);
});

test("buat-video: satu run sekaligus, tak dibatalkan, mulai dari main terbaru", () => {
  const y = tanpaKomentar(wf("buat-video.yml"));
  assert.match(y, /concurrency:\s+group: buat-video\s+cancel-in-progress: false/);
  assert.match(y, /ref: \$\{\{ github\.ref_name \}\}/);
  assert.match(y, /VIDEO_TUNGGU_EDITOR: \$\{\{ vars\.VIDEO_TUNGGU_EDITOR \|\| '1' \}\}/);
  const di = (s) => { const i = y.indexOf(s); assert.ok(i > 0, s); return i; };
  // Kunci sebelum render: putusan & catatan terbaru dibaca; sesudahnya: catatan unggahan disimpan.
  assert.ok(di("export VIDEO_IZIN=") < di("make-videos.mjs --check") && di("make-videos.mjs --check") < di("commit-data.sh video"));
  assert.ok(di('echo "LANGSUNG=') < di("commit-data.sh video"), "cara deploy ditentukan sebelum commit-data.sh");
});

test("update-codes memicu buat-video sesudah datanya tersimpan, juga saat tak ada data baru", () => {
  const y = wf("update-codes.yml"), i = y.indexOf("- name: Buat video yang sudah disetujui"), langkah = y.slice(i, y.indexOf("\n      - name:", i + 5));
  assert.ok(i > y.indexOf("commit-data.sh data"));
  assert.match(langkah, /gh workflow run buat-video\.yml --ref main -f asal=bot/);
  // Sync playlist memakai kuota YouTube, jadi hanya ikut pemicu dari bot, bukan tiap putusan editor.
  assert.match(wf("buat-video.yml"), /- name: Sync playlist YouTube[^\n]*\n\s+if: inputs\.asal == 'bot'/);
  assert.doesNotMatch(langkah, /^\s+if:/m);
});

test("antrean editor hanya ditulis mode --antre", () => {
  const s = readFileSync(join(AKAR, "worker/make-videos.mjs"), "utf8"), pakai = [...s.matchAll(/(?<!function )tulisAntrean\(/g)].map((m) => m.index);
  assert.equal(pakai.length, 1);
  assert.ok(pakai[0] > s.indexOf("if (ANTRE) {") && pakai[0] < s.indexOf("if (CHECK) {"));
});

/** Skrip shell satu langkah workflow, tanpa indentasinya. */
function skripLangkah(berkas, nama) {
  const y = wf(berkas), i = y.indexOf(`- name: ${nama}`), a = y.indexOf("run: |\n", i) + 7, baris = [];
  assert.ok(i > 0 && a > i, nama);
  for (const b of y.slice(a).split("\n")) { if (b.trim() && !b.startsWith("          ")) break; baris.push(b.slice(10)); }
  return baris.join("\n");
}

test("run bot dan buat-video berjalan bersamaan: unggahan tercatat dan antrean baru selamat", (t) => {
  const dir = mkdtempSync(join(tmpdir(), "kodegg-video-")), D = "worker/data";
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const env = { PATH: process.env.PATH, HOME: process.env.HOME, RUNNER_TEMP: dir, GIT_AUTHOR_NAME: "t", GIT_AUTHOR_EMAIL: "t@t", GIT_COMMITTER_NAME: "t", GIT_COMMITTER_EMAIL: "t@t", GIT_CONFIG_GLOBAL: "/dev/null", LANGSUNG: "1",
    GIT_CONFIG_COUNT: "2", GIT_CONFIG_KEY_0: "gc.auto", GIT_CONFIG_VALUE_0: "0", GIT_CONFIG_KEY_1: "maintenance.auto", GIT_CONFIG_VALUE_1: "false" };
  const git = (cwd, ...a) => execFileSync("git", a, { cwd, env, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
  const jauh = join(dir, "jauh.git"), bot = join(dir, "bot"), video = join(dir, "video");
  git(dir, "init", "-q", "--bare", "-b", "main", jauh); git(jauh, "config", "receive.autogc", "false");
  git(dir, "clone", "-q", jauh, bot); git(bot, "checkout", "-q", "-b", "main");
  for (const d of [D, "worker/src", "worker/video", "site/public/assets/roblox"]) mkdirSync(join(bot, d), { recursive: true });
  writeFileSync(join(bot, "site/public/assets/roblox/.gitkeep"), "");
  for (const f of ["gabung-state.mjs", "video/catatan-unggah.mjs", ...["gabung-ocr", "gabung-update", "gabung-berkas", "biaya-ai"].map((f) => `src/${f}.mjs`)]) copyFileSync(join(AKAR, "worker", f), join(bot, "worker", f));
  // Pengganti make-videos --antre: mencatat apa yang dilihatnya.
  writeFileSync(join(bot, "worker/make-videos.mjs"), `import fs from "node:fs"; const j=(f)=>JSON.parse(fs.readFileSync("worker/data/"+f,"utf8"));
    fs.writeFileSync("worker/data/video-tunggu.json", JSON.stringify({ v: 1, game: { baru: { terlihat: Object.keys(j("video-state.json").posted), izin: Object.keys(JSON.parse(fs.readFileSync(process.env.VIDEO_IZIN,"utf8")).game) } } }));`);
  const tulis = (r, f, isi) => writeFileSync(join(r, D, f), JSON.stringify(isi)), state = (posted) => ({ date: "2026-12-25", todayCount: Object.keys(posted).length, posted, log: [] });
  tulis(bot, "video-state.json", state({ lama: 1 })); tulis(bot, "video-tunggu.json", { v: 1, game: { a: {} } }); tulis(bot, "video-izin.json", { v: 1, game: {} });
  for (const [f, isi] of Object.entries({ "codes.json": { v: 1 }, "yt-playlists.json": {}, "video-harian.json": {}, "kuota-yt.json": {}, "pending-videos.json": [], "discord-feed.json": { pesan: [] }, "update-resmi.json": { v: 1, versi: 4, update: {}, kodeNyasar: [], dibaca: {} }, "kode-ai-discord.json": { v: 1, hasil: {} }, "biaya-ai.json": { v: 1, hari: {} }, "panduan-ubah.json": { v: 1, versi: 1, ubah: [], dibaca: {} } })) tulis(bot, f, isi);
  git(bot, "add", "-A"); git(bot, "commit", "-q", "-m", "awal"); git(bot, "push", "-q", "-u", "origin", "main");
  git(dir, "clone", "-q", jauh, video);
  const jalan = (cwd, ...a) => { const r = spawnSync("bash", a, { cwd, env, encoding: "utf8" }); assert.equal(r.status, 0, r.stdout + r.stderr); return r.stdout; };
  const simpan = (cwd, tahap) => jalan(cwd, join(AKAR, ".github/skrip/commit-data.sh"), tahap), dariMain = (f) => JSON.parse(git(jauh, "show", `main:${D}/${f}`));

  // Run bot sudah berjalan; sementara itu putusan editor tersimpan dan satu video terbit.
  tulis(video, "video-izin.json", { v: 1, game: { a: {} } }); tulis(video, "video-state.json", state({ lama: 1, a: 1 }));
  simpan(video, "video");
  tulis(bot, "codes.json", { v: 2 });
  jalan(bot, "-e", "-c", skripLangkah("update-codes.yml", "Susun antrean video"));
  assert.equal(git(bot, "status", "--short", "--", `${D}/video-state.json`, `${D}/pending-videos.json`), "", "catatan video tak ikut di-commit run bot");
  // Video berikutnya terbit sebelum run bot sempat push, lalu satu lagi sesudahnya.
  tulis(video, "video-state.json", state({ lama: 1, a: 1, b: 1 })); simpan(video, "video");
  simpan(bot, "data");
  tulis(video, "video-state.json", state({ lama: 1, a: 1, b: 1, c: 1 })); simpan(video, "video");

  assert.deepEqual(Object.keys(dariMain("video-state.json").posted).sort(), ["a", "b", "c", "lama"]);
  assert.deepEqual(dariMain("video-tunggu.json").game.baru, { terlihat: ["lama", "a"], izin: ["a"] }, "antrean disusun dari catatan & putusan terbaru, dan tak tertimpa");
  assert.deepEqual([dariMain("codes.json"), Object.keys(dariMain("video-izin.json").game)], [{ v: 2 }, ["a"]]);
});
