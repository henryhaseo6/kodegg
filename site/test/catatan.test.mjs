import test from "node:test";
import assert from "node:assert/strict";
import { semuaCatatan, urutanKode } from "../src/lib/catatan.mjs";

const now = Date.parse("2026-12-18T14:00:00Z");

test("urutan kode: resmi ≤30 hari dulu, yang diragukan terakhir", () => {
  const r = urutanKode([
    { code: "BARU", dariDiscord: true, discordSejak: "2026-12-18T12:00:00Z" },
    { code: "RESMI_LAMA", dariDiscord: true, discordSejak: "2026-05-03T10:00:00Z", check: true, reward: "Gems. You must be at least level 15 to claim this code" },
    { code: "RESMI_RAGU", dariDiscord: true, discordSejak: "2026-12-16T12:00:00Z", srcCheck: true },
    { code: "BIASA", reward: "50 Gems" },
    { code: "RAGU", srcCheck: true, reward: "50K gems. LEVEL REQ: 5" },
    { code: "KUOTA", dariDiscord: true, discordSejak: "2026-12-17T12:00:00Z", cekKuota: true },
  ], now);
  assert.deepEqual([r.baru, r.wajar, r.ragu].map((x) => x.map((c) => c.code)), [["BARU"], ["BIASA"], ["RESMI_LAMA", "RESMI_RAGU", "RAGU", "KUOTA"]]);
  assert.deepEqual(r.level, { jumlah: 2, min: 5, maks: 15 });
  assert.equal(urutanKode([]).level, null);
});

test("catatan game lengkap di dua bahasa, update terbaru di atas, tautan ke pengumuman resmi", () => {
  for (const [game, c] of semuaCatatan()) {
    for (const l of ["id", "en"]) {
      assert.ok(c.ringkas[l], `${game} ringkas ${l}`);
      for (const x of [...c.update, ...c.lain]) assert.ok(x[l]?.[0] && x[l]?.[1], `${game} ${l}`);
      for (const x of [...c.ejaan, ...c.gambar]) assert.ok(x[l], `${game} ${l}`);
    }
    const w = c.update.map((u) => Date.parse(u.waktu));
    assert.ok(w.every(Number.isFinite) && w.every((t, i) => !i || t <= w[i - 1]), `${game}: urutan update`);
    // Tiap update menaut pengumumannya, atau halamannya menyebut Discord resminya sekali.
    assert.ok(c.sumberUpdate ? /^https:\/\/discord\.gg\//.test(c.sumberUpdate.url) : c.update.every((u) => /^https:\/\/discord\.com\/channels\//.test(u.url)));
    for (const l of ["id", "en"]) {
      for (const t of c.tier?.daftar ?? []) assert.ok(t.nama[l] && t.S && t.A, `${game} tier ${l}`);
      if (c.tier?.bawah) assert.ok(c.tier.bawah[l], `${game} tier bawah ${l}`);
      if (c.cekStatus) assert.ok(c.cekStatus[l].length === 3 && /^https:/.test(c.cekStatus.url), `${game} cekStatus ${l}`);
      for (const a of c.angka?.baris ?? []) assert.ok(a.nama && a[l], `${game} angka ${l}`);
      for (const m of [c.mendatang ?? []].flat()) assert.ok(m[l]?.[1] && Number.isFinite(Date.parse(m.sampai)), `${game} mendatang ${l}`);
    }
  }
});

test("Anime Crusaders X: semua kode di riwayat pengumuman resmi ikut tertulis di riwayat update", async () => {
  const { RIWAYAT_ACX } = await import("../../worker/src/riwayat-acx.mjs");
  const c = Object.fromEntries(semuaCatatan())["anime-crusaders"];
  const ditulis = new Set(c.update.flatMap((u) => u.kode));
  const kode = RIWAYAT_ACX.flatMap((p) => p.kode.map((k) => k.code));
  assert.equal(kode.length, 100);
  assert.deepEqual(kode.filter((k) => !ditulis.has(k)), []);
});

test("Anime Crusaders X: kode sumber dari sebelum game ditutup 7 Okt 2026 pindah ke arsip, tanggal resminya terisi", async () => {
  process.env.KODEGG_ROBLOX ??= new URL("../../worker/data/roblox-codes.json", import.meta.url).pathname;
  const { loadRobloxGame } = await import("../src/lib/roblox.mjs");
  const g = await loadRobloxGame("anime-crusaders");
  const batas = Date.parse("2026-10-07T10:55:00Z");
  assert.deepEqual(g.active.filter((x) => Date.parse(x.date ?? x.firstSeenAt) < batas).map((x) => x.code), []);
  assert.ok(g.active.length > 10, "kode sesudah game buka lagi tetap aktif");
  const arsip = new Map(g.archive.map((x) => [x.code, x]));
  assert.equal(arsip.size, g.archive.length, "arsip tanpa kode dobel");
  assert.equal(arsip.get("CIDISBACK").date, "2025-09-18T20:10:00.000Z");
  assert.equal(arsip.get("HUNTERMAYHEM").date, "2026-03-29T02:44:00.000Z", "tanggal dari update log resmi");
  assert.ok(!g.archive.some((x) => x.source === "Discord resmi" && x.sourceUrl?.includes("wiki.32x.dev")), "kode wiki tak dilabeli Discord");
  assert.equal(arsip.get("SubToDevLuckk").expiredAt, "2026-10-07T10:55:00.000Z");
  assert.deepEqual(arsip.get("SubToDevLuckk").sources, ["RoCodes.gg", "Roblox Den"]);
});
