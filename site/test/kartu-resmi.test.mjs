// Satu kode = satu label di mana pun: daftar beranda harus memakai sumber, badge, dan hadiah yang
// sama dengan halaman gamenya (18 Des 2026: Exoria GUILDUPDATE di beranda cuma "via Roblox Den").
// Memakai data bot yang ada di repo, jadi yang diuji hubungannya, bukan kode tertentu.
import { test } from "node:test";
import assert from "node:assert/strict";
import { loadRobloxHome, loadRobloxGame, situsKonfirmasi } from "../src/lib/roblox.mjs";

test("kartu beranda = kartu halaman game", async () => {
  const { top } = await loadRobloxHome(0);
  const contoh = [...top.slice(0, 20), ...top.filter((c) => c.dariDeskripsi).slice(0, 20), ...top.filter((c) => c.dariDiscord).slice(0, 20)];
  assert.ok(contoh.length > 0);
  for (const c of contoh) {
    const g = await loadRobloxGame(c.gameSlug);
    const k = [...g.resmi, ...g.lain].find((x) => x.code === c.code);
    assert.ok(k, `${c.gameSlug} ${c.code} tak ada di halaman gamenya`);
    for (const f of ["reward", "altCode", "verified", "endsAt"]) assert.equal(c[f] ?? null, k[f] ?? null, `${c.gameSlug} ${c.code} ${f}`);
    for (const f of ["dariDeskripsi", "dariDiscord", "terkonfirmasi"]) assert.equal(!!c[f], !!k[f], `${c.gameSlug} ${c.code} ${f}`);
    assert.deepEqual(c.sources ?? [], k.sources ?? [], `${c.gameSlug} ${c.code} sumber`);
  }
});

test("beranda tak memajang kode yang diragukan, dan maksimal 2 per game", async () => {
  const { top } = await loadRobloxHome(0);
  const per = {};
  for (const c of top) {
    assert.ok(!c.check && !c.srcCheck && !c.cekKuota, `${c.gameSlug} ${c.code}`);
    per[c.game] = (per[c.game] ?? 0) + 1;
  }
  assert.ok(Math.max(...Object.values(per)) <= 2);
});

test("kode VERIFIED menulis situs editorial yang ikut mencatatnya di kolom sumber", () => {
  const g = { xHasil: { s: [["Beebom", ["abc", "xyz"], "https://beebom.com/roblox-a-codes/"], ["Techwiser", ["abc"]], ["Pocket Tactics", ["lain"]]] } };
  const item = { code: "ABC", sources: ["Roblox Den"], verified: true };
  assert.deepEqual(situsKonfirmasi(item, g), [{ nama: "Beebom", url: "https://beebom.com/roblox-a-codes/" }, { nama: "Techwiser", url: null }]);
  assert.deepEqual(situsKonfirmasi({ ...item, verified: false }, g), [], "bukan VERIFIED");
  assert.deepEqual(situsKonfirmasi({ ...item, code: "xyz", sources: ["Beebom"] }, g), [], "tak ditulis dua kali");
  assert.deepEqual(situsKonfirmasi(item, {}), []);
});

test("data asli: hampir semua kode VERIFIED menunjukkan dua sumber atau lebih", async () => {
  const { top } = await loadRobloxHome(0);
  const satu = top.filter((c) => c.verified && !c.verifiedResmi && !c.dariDiscord && !c.dariDeskripsi && (c.sources?.length ?? 0) + (c.konfirmasi?.length ?? 0) < 2);
  assert.ok(satu.length <= 10, satu.slice(0, 5).map((c) => `${c.gameSlug} ${c.code}`).join(", "));
});

test("kode baru yang memakai lagi nama kode mati tampil aktif, tanpa hadiah kode lamanya", async () => {
  const g = await loadRobloxGame("car-dealership-tycoon");
  const baru = g.resmi.find((k) => k.code === "HAPPYHOLIDAYS"), lama = g.archive.find((k) => k.code === "HappyHolidays");
  assert.ok(baru, "HAPPYHOLIDAYS (23 Des 2026) tertutup arsip HappyHolidays (2022)");
  assert.equal(baru.reward ?? null, null);
  assert.equal(lama?.reward, "$25,000");
});
