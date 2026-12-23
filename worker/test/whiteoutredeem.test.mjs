import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { bacaKartu, bacaKingshotredeem, bacaWhiteoutredeem, pilihKartu, URL_KS, URL_WR } from "../src/sources/whiteoutredeem.mjs";
import { fetchEditorial, SITES } from "../src/sources/editorial.mjs";

// Kartu buatan sendiri yang meniru bentuk halamannya (21 Des 2026).
const kartuWr = (code, status, terakhir) => `
  <li class="group grid gap-4 border-t py-5">
    <div><code class="break-all text-lg" data-code-value>${code}</code>
      <span class="mt-3 inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold capitalize border-emerald-400/35">
        ${status}
      </span></div>
    <dl class="grid"><div><dt class="text-neutral-500">First seen</dt>
      <dd class="mt-0.5">Dec 19, 2026 UTC</dd></div>
      <div><dt class="text-neutral-500">Last verified</dt>
      <dd class="mt-0.5">${terakhir}</dd></div></dl>
  </li>`;
const HALAMAN = `<ul>${[
  kartuWr("VIP1219", "active", "Dec 21, 2026 00:33 UTC"),
  kartuWr("4EmrNaz4a", "active", "Dec 19, 2026 23:32 UTC"), // > 24 jam: situsnya masih "active", kita tidak
  kartuWr("HelloDecember", "expired", "Dec 19, 2026 05:02 UTC"),
  kartuWr("LIMIT100", "exhausted", "Dec 20, 2026 10:00 UTC"),
  kartuWr("VIPONLY", "restricted", "Dec 21, 2026 01:00 UTC"),
  kartuWr("LAMBAT", "unverified", "Dec 15, 2026 01:00 UTC"),
].join("")}</ul>`;
const T0 = Date.parse("2026-12-21T04:00:00Z");
const MENIT = 60e3;

test("whiteoutredeem: aktif hanya yang baru terbukti jalan, expired & exhausted ke arsip", () => {
  const r = pilihKartu(bacaKartu(HALAMAN), T0);
  assert.deepEqual(r.active, [{ code: "VIP1219", reward: null, endsAt: null }]);
  assert.deepEqual(r.expired, ["HelloDecember", "LIMIT100"]);
  assert.equal(r.kosongSah, true);
  assert.throws(() => bacaKartu("<html><body>maintenance</body></html>"), /layout whiteoutredeem/);
});

test("whiteoutredeem: halamannya dibuka paling banyak sekali sejam, dan hanya oleh bot terjadwal", async (t) => {
  const dir = mkdtempSync(join(tmpdir(), "wr-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const berkas = join(dir, "wr.json");
  const minta = [];
  let jawab = () => new Response(HALAMAN);
  const ambil = async (url, init) => { minta.push([url, init.headers["User-Agent"]]); return jawab(); };
  const baca = (menit, boleh = true) => bacaWhiteoutredeem({ now: T0 + menit * MENIT, berkas, boleh, ambil });

  // Build situs & run lokal tak pernah membuka halamannya.
  await assert.rejects(baca(0, false), /belum pernah/);
  assert.equal(minta.length, 0);

  assert.deepEqual((await baca(0)).active.map((x) => x.code), ["VIP1219"]);
  assert.deepEqual(minta, [[URL_WR, "KodeGGBot/1.0 (+https://kodegg.com)"]]);
  // Tiga run dalam sejam (13:00, 13:09, 13:40 pada 21 Des 2026): dua yang terakhir memakai hasil tadi.
  for (const m of [9, 40, 59]) assert.deepEqual((await baca(m)).active.map((x) => x.code), ["VIP1219"]);
  assert.equal(minta.length, 1);

  // Gagal: tetap dihitung satu baca, tak dicoba ulang, dan sumbernya dilaporkan gagal (kodenya ditahan).
  jawab = () => new Response("", { status: 503 });
  await assert.rejects(baca(60), /HTTP 503/);
  await assert.rejects(baca(80), /HTTP 503/);
  assert.equal(minta.length, 2);
  jawab = () => new Response(HALAMAN);
  await baca(120);
  assert.equal(minta.length, 3);

  // Hasil baca yang sudah lama tak dipakai: lebih baik "gagal" daripada mengarsipkan semua kodenya.
  await assert.rejects(baca(120 + 361, false), /terlalu lama/);
  const s = JSON.parse(readFileSync(berkas, "utf8"));
  assert.equal(s.dibaca, new Date(T0 + 120 * MENIT).toISOString());
  writeFileSync(berkas, "rusak");
  await baca(125);
  assert.equal(minta.length, 4, "catatan rusak = baca ulang, bukan mati");
});

test("whiteoutredeem: satu-satunya jalan ke halamannya lewat pembaca yang direm", () => {
  assert.equal(SITES.whiteoutredeem.baca, bacaWhiteoutredeem);
  assert.equal(SITES.whiteoutredeem.parse, undefined);
  assert.equal(SITES.whiteoutredeem.url("apa pun"), URL_WR);
  assert.equal(SITES.kingshotredeem.baca, bacaKingshotredeem);
  assert.equal(SITES.kingshotredeem.parse, undefined);
  assert.equal(SITES.kingshotredeem.url("apa pun"), URL_KS);
  const akar = resolve(import.meta.dirname, "../../.github/workflows");
  const yang = readdirSync(akar).filter((f) => readFileSync(join(akar, f), "utf8").includes("BACA_WHITEOUTREDEEM"));
  assert.deepEqual(yang, ["update-codes.yml"]);
});

test("kingshotredeem: halaman izinnya sendiri, rem sejamnya terpisah, dan kode berstatus unknown tak dipakai", async (t) => {
  const dir = mkdtempSync(join(tmpdir(), "ks-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const berkas = join(dir, "ks.json"), minta = [];
  const isi = `<ul>${[kartuWr("KSBARU", "active", "Dec 21, 2026 00:33 UTC"), kartuWr("KSMATI", "expired", "Dec 20, 2026 02:55 UTC"), kartuWr("KSRAGU", "unknown", "Dec 21, 2026 00:33 UTC")].join("")}</ul>`;
  const baca = (menit) => bacaKingshotredeem({ now: T0 + menit * MENIT, berkas, boleh: true, ambil: async (url, init) => { minta.push([url, init.headers["User-Agent"]]); return new Response(isi); } });
  const r = await baca(0);
  assert.deepEqual([r.active.map((x) => x.code), r.expired], [["KSBARU"], ["KSMATI"]]);
  await baca(59);
  assert.deepEqual(minta, [["https://kingshotredeem.com/codes", "KodeGGBot/1.0 (+https://kodegg.com)"]]);
  await assert.rejects(bacaKingshotredeem({ now: T0, berkas: join(dir, "x.json"), boleh: true, ambil: async () => new Response("<html></html>") }), /layout kingshotredeem/);
});

test("kode mati dari situs berizin selalu membawa kreditnya, juga saat situs lain ikut mencatatnya", async (t) => {
  const asli = { beebom: SITES.beebom.parse, ks: SITES.kingshotredeem.baca, fetch: globalThis.fetch };
  t.after(() => { SITES.beebom.parse = asli.beebom; SITES.kingshotredeem.baca = asli.ks; globalThis.fetch = asli.fetch; });
  globalThis.fetch = async () => new Response("<html></html>");
  SITES.beebom.parse = () => ({ active: [{ code: "HIDUP1", reward: null }], expired: ["DUADUANYA", "BEEBOMSAJA"] });
  SITES.kingshotredeem.baca = async () => ({ active: [], expired: ["DUADUANYA", "KSSAJA"], kosongSah: true });
  const r = await fetchEditorial({ games: { kingshot: { name: "Kingshot", redeemUrl: "https://ks-giftcode.centurygame.com/" } } });
  assert.deepEqual(Object.fromEntries(r.expiredItems.map((x) => [x.code, [x.source, x.sourceUrl]])), {
    DUADUANYA: ["kingshotredeem", URL_KS], KSSAJA: ["kingshotredeem", URL_KS], BEEBOMSAJA: ["editorial", "https://beebom.com/kingshot-codes/"],
  });
  assert.deepEqual(r.items.map((x) => [x.code, x.source]), [["HIDUP1", "beebom"]]);
});
