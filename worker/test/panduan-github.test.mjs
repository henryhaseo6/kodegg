// Jalur persetujuan lewat GitHub Issue, dengan server tiruan: usulan → email → balasan → tayang → issue ditutup.
import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const data = mkdtempSync(join(tmpdir(), "kodegg-panduan-gh-"));
Object.assign(process.env, { KODEGG_DATA: data, GH_TOKEN: "tiruan", GITHUB_REPOSITORY: "pemilik/kodegg", GITHUB_REPOSITORY_OWNER: "pemilik" });
const { setujui, kirim, tandaiBeres } = await import("../panduan.mjs"), { semuaCatatan } = await import("../../site/src/lib/catatan.mjs"), { poinPanduan } = await import("../../site/src/lib/panduan-ubah.mjs");
const [game, c] = semuaCatatan().find(([, x]) => x.angka), [a, b] = poinPanduan(c).filter((x) => x.nama);
const usul = (id, poin, status) => ({ id, game, pesan: "100", waktu: "2026-12-20T00:00:00Z", url: null, kunci: poin.kunci, bagian: poin.bagian, nama: poin.nama, jenis: "berubah", lama: { id: poin.id, en: poin.en }, baru: { id: `${poin.id} X`, en: `${poin.en} X` }, kutipan: "k", alasan: "a", status, ...(status === "menunggu" ? { kurang: "kalimatnya ikut berubah" } : {}), pada: new Date().toISOString() });
const simpan = (ubah) => writeFileSync(join(data, "panduan-ubah.json"), JSON.stringify({ v: 1, versi: 1, ubah, dibaca: { 5: "s" } })), status = () => JSON.parse(readFileSync(join(data, "panduan-ubah.json"), "utf8")).ubah.map((u) => u.status);

test("usulan jadi email sekali, balasan pemilik memasangnya, lalu issue-nya ditutup", async (t) => {
  const issues = [], asli = globalThis.fetch; t.after(() => { globalThis.fetch = asli; });
  globalThis.fetch = async (url, o = {}) => {
    const p = new URL(url).pathname.replace("/repos/pemilik/kodegg", ""), isi = o.body ? JSON.parse(o.body) : null, ok = (x) => ({ ok: true, json: async () => x }), i = issues.find((x) => p.startsWith(`/issues/${x.number}`));
    if (o.method === "POST" && p === "/issues") { const n = { ...isi, number: issues.length + 1, state: "open", comments: 0, k: [] }; issues.push(n); return ok(n); }
    if (o.method === "PATCH") { Object.assign(i, isi); return ok(i); }
    if (p.endsWith("/comments")) { if (o.method === "POST") { i.k.push({ user: { login: "github-actions[bot]" }, body: isi.body }); i.comments++; return ok({}); } return ok(i.k); }
    return ok(issues);
  };
  simpan([usul("aa", a, "menunggu"), usul("bb", b, "tayang")]);
  await setujui(); assert.deepEqual(status(), ["menunggu", "tayang"]);
  await kirim(); await kirim();
  assert.deepEqual(issues.map((i) => [i.state, i.labels[0], /menunggu persetujuan/.test(i.title)]), [["open", "panduan", true], ["closed", "panduan", false]], "dua kali jalan tetap dua issue");
  const balas = (n, login, body) => { issues[n].k.push({ user: { login }, body }); issues[n].comments++; };
  balas(0, "orang-lain", "ya"); await setujui(); assert.deepEqual(status(), ["menunggu", "tayang"]);
  balas(0, "pemilik", "ya\n\nOn Sun, Dec 20, 2026 github-actions wrote:\n> Balas email ini"); balas(1, "pemilik", "batal");
  await setujui(); assert.deepEqual(status(), ["tayang", "batal"]);
  assert.deepEqual(JSON.parse(readFileSync(join(data, "panduan-ubah.json"), "utf8")).dibaca, { 5: "s" }, "catatan lain tetap");
  await kirim();
  assert.deepEqual([issues[0].state, issues[0].k.at(-1).body], ["closed", "Beres. Nomor 1 tayang."]);
  assert.equal(issues.length, 2, "yang baru disetujui tak dikirim lagi sebagai kabar otomatis");
  simpan([{ ...usul("cc", a, "menunggu"), lama: { id: "sudah lain", en: "already different" } }]); await kirim(); balas(2, "pemilik", "ya"); await setujui(); await kirim();
  assert.deepEqual([status(), issues[2].state], [["basi"], "closed"]);
  // Tanpa balasan: catatannya diubah tangan sesudah emailnya terkirim.
  simpan([usul("dd", a, "menunggu")]); await kirim(); await setujui(); await kirim(); assert.deepEqual([status(), issues[3].state], [["menunggu"], "open"]);
  simpan([{ ...usul("dd", a, "menunggu"), lama: { id: "sudah lain", en: "already different" } }]); await setujui(); await kirim();
  assert.deepEqual([status(), issues[3].state, issues[3].k.at(-1).body], [["basi"], "closed", "Beres. Nomor 1 sudah ditulis langsung di catatannya."]);
});

// Issue #47 (22 Des 2026): ketiga usulannya sudah ditulis tangan, tapi issue-nya tak pernah tertutup.
test("usulan yang bagiannya sudah ditulis tangan, atau issue-nya ditutup tangan, dianggap selesai", () => {
  const catatan = Object.fromEntries(semuaCatatan()), lain = { lama: { id: "sudah lain", en: "already different" } }, now = "2026-12-22T19:00:00.000Z";
  const baris = (nama, extra = {}) => ({ ...usul("t", a, "menunggu"), jenis: "tambahan", baru: { nama, id: "x", en: "x" }, ...extra });
  const satu = (u, issues = []) => { const [h] = tandaiBeres([u], { catatan, issues, now }); return [h.status, h.sebab ?? null]; };
  assert.deepEqual(satu(usul("aa", a, "menunggu")), ["menunggu", null], "isinya masih yang lama → tetap menunggu");
  assert.deepEqual(satu({ ...usul("aa", a, "menunggu"), ...lain }), ["basi", "ditulis"]);
  assert.deepEqual(satu({ ...usul("aa", a, "tayang"), ...lain }), ["tayang", null], "yang sudah diputuskan tak disentuh");
  assert.deepEqual(satu(baris(b.kunci[1] === a.kunci[1] ? b.nama : a.nama)), ["basi", "ditulis"], "barisnya sudah ada di tabel itu");
  assert.deepEqual(satu(baris("Baris yang belum ada", lain)), ["menunggu", null], "tetangganya berubah, barisnya sendiri belum ditulis");
  const issue = (state) => [{ state, body: "<!-- kodegg-panduan:bb,aa -->" }];
  assert.deepEqual([satu(usul("aa", a, "menunggu"), issue("open")), satu(usul("aa", a, "menunggu"), issue("closed"))], [["menunggu", null], ["basi", "ditutup"]]);
});
