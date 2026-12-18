import test from "node:test";
import assert from "node:assert/strict";
import { semuaCatatan, urutanKode } from "../src/lib/catatan.mjs";

const now = Date.parse("2026-12-18T14:00:00Z");

test("urutan kode: resmi ≤30 hari dulu, yang diragukan terakhir", () => {
  const r = urutanKode([
    { code: "BARU", dariDiscord: true, discordSejak: "2026-12-18T12:00:00Z" },
    { code: "RESMI_LAMA", dariDiscord: true, discordSejak: "2026-05-03T10:00:00Z", check: true, reward: "Gems. You must be at least level 15 to claim this code" },
    { code: "BIASA", reward: "50 Gems" },
    { code: "RAGU", srcCheck: true, reward: "50K gems. LEVEL REQ: 5" },
    { code: "KUOTA", dariDiscord: true, discordSejak: "2026-12-17T12:00:00Z", cekKuota: true },
  ], now);
  assert.deepEqual([r.baru, r.wajar, r.ragu].map((x) => x.map((c) => c.code)), [["BARU"], ["BIASA"], ["RESMI_LAMA", "RAGU", "KUOTA"]]);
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
      for (const a of c.angka?.baris ?? []) assert.ok(a.nama && a[l], `${game} angka ${l}`);
      for (const m of [c.mendatang ?? []].flat()) assert.ok(m[l]?.[1] && Number.isFinite(Date.parse(m.sampai)), `${game} mendatang ${l}`);
    }
  }
});
