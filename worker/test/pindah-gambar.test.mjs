// Gambar dipindah dari hasil build ke R2 (pindah-gambar.mjs): halaman tak boleh menunjuk gambar yang tak ada.
import test from "node:test";
import assert from "node:assert/strict";
import { mkdir, mkdtemp, readFile, rm, stat, writeFile } from "node:fs/promises";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { tmpdir } from "node:os";
import { dirname, extname, join } from "node:path";
import { ALAMAT, FOLDER, JENIS, gantiAlamat, pengalihan, perluUnggah, pindahkan, sambungAwal, tokoR2 } from "../pindah-gambar.mjs";

const S = { "catatan/a/b.webp": "1234567890", "roblox/fisch.png": "abcdef0123", "og/roblox/fisch.png": "9999999999" };
const ganti = (t, o) => gantiAlamat(t, S, o).hasil;

test("alamat gambar diganti di semua bentuk yang dipakai halaman", () => {
  assert.equal(ganti('<img src="/assets/catatan/a/b.webp">'), `<img src="${ALAMAT}/catatan/a/b.webp?v=12345678">`);
  assert.equal(ganti('content="https://kodegg.com/assets/og/roblox/fisch.png"'), `content="${ALAMAT}/og/roblox/fisch.png?v=99999999"`);
  assert.equal(ganti("url(/assets/roblox/fisch.png)"), `url(${ALAMAT}/roblox/fisch.png?v=abcdef01)`);
  assert.equal(ganti('srcset="/assets/catatan/a/b.webp 1x, /assets/roblox/fisch.png 2x"'), `srcset="${ALAMAT}/catatan/a/b.webp?v=12345678 1x, ${ALAMAT}/roblox/fisch.png?v=abcdef01 2x"`);
  assert.equal(ganti('data-ikon="{&quot;x&quot;:&quot;/assets/roblox/fisch.png&quot;}"'), `data-ikon="{&quot;x&quot;:&quot;${ALAMAT}/roblox/fisch.png?v=abcdef01&quot;}"`);
  assert.equal(ganti('{"i":"/assets/roblox/fisch.png"}', { versi: false }), `{"i":"${ALAMAT}/roblox/fisch.png"}`);
  assert.equal(ganti('const ICO = "/assets/roblox/{}.png";'), `const ICO = "${ALAMAT}/roblox/{}.png";`);
});

test("yang bukan gambar pindahan tak disentuh, yang tak ada dilaporkan", () => {
  for (const t of ['href="/assets/favicon-32.png"', 'src="/assets/games/gi.png"', 'src="https://lain.com/assets/catatan/a/b.webp"', 'src="/x/assets/catatan/a/b.webp"']) assert.equal(ganti(t), t);
  const r = gantiAlamat('src="/assets/catatan/tak-ada.webp"', S);
  assert.deepEqual(r, { hasil: 'src="/assets/catatan/tak-ada.webp"', hilang: ["catatan/tak-ada.webp"] });
  assert.equal(ganti(ganti('src="/assets/roblox/fisch.png"')), ganti('src="/assets/roblox/fisch.png"')); // dijalankan dua kali = sama
});

test("hanya yang baru atau berubah yang diunggah", () => {
  assert.deepEqual(perluUnggah({ a: "1", b: "2", c: "3" }, { a: "1", b: "LAMA", z: "9" }), ["b", "c"]);
  assert.deepEqual(perluUnggah({ a: "1" }, {}), ["a"]);
});

test("alamat lama dialihkan, sambungan awal hanya di halaman yang bergambar", () => {
  const a = pengalihan().trim().split("\n");
  assert.equal(a.length, FOLDER.length);
  assert.equal(a[0], `/assets/catatan/*  ${ALAMAT}/catatan/:splat  301`);
  assert.match(sambungAwal(`<html><head><meta></head><img src="${ALAMAT}/x">`), /<head><link rel="preconnect" href="https:\/\/img\.kodegg\.com"><meta>/);
  assert.equal(sambungAwal("<html><head></head>"), "<html><head></head>");
});

async function situsContoh() {
  const dist = await mkdtemp(join(tmpdir(), "dist-"));
  const isi = {
    "index.html": '<head></head><img src="/assets/catatan/a.webp"><link href="/assets/favicon-32.png">', "tanpa.html": "<head></head>polos", "cari.json": '["/assets/roblox/f.png"]',
    _redirects: "/lama /baru 301\n", "assets/catatan/a.webp": "A", "assets/roblox/f.png": "F", "assets/favicon-32.png": "I",
  };
  for (const [n, t] of Object.entries(isi)) await mkdir(dirname(join(dist, n)), { recursive: true }).then(() => writeFile(join(dist, n), t));
  return { dist, isi };
}
const sha = (t) => createHash("sha1").update(t).digest("hex");
const tokoPalsu = (o = {}) => {
  const c = { tersimpan: {}, diunggah: [], dicoba: [] };
  return { c, bacaCatatan: async () => c.tersimpan, unggah: async (d) => void c.diunggah.push(...d.map((x) => `${x.nama} ${x.jenis}`)), tulisCatatan: async (x) => void (c.tersimpan = x), pastikan: async (u) => void c.dicoba.push(u), ...o };
};

test("pindahan utuh: unggah dulu, baru halaman diganti dan foldernya dibuang", async () => {
  const { dist, isi } = await situsContoh(), toko = tokoPalsu();
  toko.c.tersimpan = { "kode/gambar-lama.webp": "x" };
  const terapkan = await pindahkan({ dist, toko, log() {} });
  assert.deepEqual(toko.c.diunggah.sort(), ["catatan/a.webp image/webp", "roblox/f.png image/png"]);
  assert.deepEqual(toko.c.tersimpan, { "kode/gambar-lama.webp": "x", "catatan/a.webp": sha("A"), "roblox/f.png": sha("F") }); // yang lama tak dilupakan
  assert.ok(toko.c.dicoba.length >= 2);
  for (const [n, t] of Object.entries(isi)) assert.equal(await readFile(join(dist, n), "utf8"), t); // belum ada yang berubah
  const r = await terapkan();
  assert.deepEqual(r, { berubah: 2, hilang: [] });
  assert.equal(await readFile(join(dist, "index.html"), "utf8"), `<head><link rel="preconnect" href="${ALAMAT}"></head><img src="${ALAMAT}/catatan/a.webp?v=${sha("A").slice(0, 8)}"><link href="/assets/favicon-32.png">`);
  assert.equal(await readFile(join(dist, "cari.json"), "utf8"), `["${ALAMAT}/roblox/f.png"]`);
  assert.ok((await readFile(join(dist, "_redirects"), "utf8")).endsWith("/lama /baru 301\n"));
  assert.ok(!existsSync(join(dist, "assets/catatan")) && !existsSync(join(dist, "assets/roblox")));
  assert.ok((await stat(join(dist, "assets/favicon-32.png"))).isFile());
  await rm(dist, { recursive: true });
});

test("unggah atau pemeriksaan gagal = hasil build utuh, dan catatan tak mengaku sudah terunggah", async () => {
  for (const rusak of [{ unggah: async () => { throw new Error("x"); } }, { pastikan: async () => { throw new Error("x"); } }, { bacaCatatan: async () => { throw new Error("x"); } }]) {
    const { dist, isi } = await situsContoh(), toko = tokoPalsu(rusak);
    await assert.rejects(pindahkan({ dist, toko, log() {} }));
    for (const [n, t] of Object.entries(isi)) assert.equal(await readFile(join(dist, n), "utf8"), t);
    if (rusak.unggah) assert.deepEqual(toko.c.tersimpan, {});
    await rm(dist, { recursive: true });
  }
});

test("toko R2: 'belum ada catatan' dibedakan dari 'gagal membaca', kunci lewat lingkungan saja", async () => {
  const env = { R2_ACCESS_KEY_ID: "uji-id", R2_SECRET_ACCESS_KEY: "uji-rahasia" }, panggil = [];
  const toko = (jawab) => tokoR2({ akun: "akun", env, jalankan: async (c, a, o) => (panggil.push({ a, o }), jawab(a)) });
  assert.deepEqual(await toko(() => ({ stdout: "" })).bacaCatatan(), {});
  assert.deepEqual(await toko((a) => ({ stdout: a[0] === "s3api" ? '{"Contents":[{"Key":"_sidik.json"}]}' : '{"a":"1"}' })).bacaCatatan(), { a: "1" });
  await assert.rejects(toko(() => { throw new Error("putus"); }).bacaCatatan(), /putus/);
  assert.ok(panggil.every(({ a, o }) => !a.join(" ").includes("uji-") && o.env.AWS_SECRET_ACCESS_KEY === "uji-rahasia" && a.includes("https://akun.r2.cloudflarestorage.com")));
});

test("pastikan: status, jenis, dan isi gambar harus cocok", async () => {
  const jawab = (isi, h, s = 200) => tokoR2({ akun: "x", env: {}, ambil: async () => new Response(isi, { status: s, headers: { "content-type": h } }) });
  await jawab("A", "image/webp").pastikan("u", { jenis: "image/webp", sidik: sha("A") });
  for (const [t, pola] of [[jawab("B", "image/webp"), /isinya beda/], [jawab("A", "binary/octet-stream"), /jenis/], [jawab("A", "image/webp", 404), /status 404/]])
    await assert.rejects(t.pastikan("u", { jenis: "image/webp", sidik: sha("A"), jeda: 0 }), pola);
});

test("semua folder gambar sudah terdaftar, dan jenis tiap berkasnya dikenal", () => {
  const akar = new URL("../../site/public/assets/", import.meta.url);
  const folder = readdirSync(akar, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
  assert.deepEqual(folder.filter((f) => !FOLDER.includes(f)).sort(), ["games", "sumber"]); // folder baru: tambahkan ke FOLDER atau ke sini
  const asing = FOLDER.flatMap((f) => readdirSync(new URL(`${f}/`, akar), { recursive: true, withFileTypes: true })).filter((d) => d.isFile() && !JENIS[extname(d.name).toLowerCase()]);
  assert.deepEqual(asing.map((d) => d.name), []); // jenis baru: tambahkan ke JENIS, kalau tidak pemindahannya berhenti
});

test("deploy-situs memindahkan gambar sebelum hasil build diperiksa dan diunggah", () => {
  const yml = readFileSync(new URL("../../.github/workflows/deploy-situs.yml", import.meta.url), "utf8");
  const u = ["run build", "pindah-gambar.mjs site/dist", "cek-hasil-build.mjs site/dist", "pages deploy site/dist"].map((t) => yml.indexOf(t));
  assert.ok(u.every((x, i) => x > 0 && (i === 0 || x > u[i - 1])), String(u));
});
