// Kode resmi dari pengumuman Discord (src/discord-kode.mjs) — format diambil
// dari pengumuman asli yang terlihat 16–17 Des 2026.
import { test } from "node:test";
import assert from "node:assert/strict";
import { kodeDariPengumuman, tanggalBerlaku } from "../src/discord-kode.mjs";

test("Whiteout Survival #giftcodes: Code + Valid Until (UTC+0)", () => {
  const t = "📌Code: 4EmrNaz4a\n⏰Valid Until: Dec. 20, 23:59 (UTC+0)\n🥳Redemption page: https://wos-giftcode.centurygame.com/";
  const r = kodeDariPengumuman(t, { asal: "Whiteout Survival #🎁giftcodes", waktu: "2026-12-16T03:45:00Z" });
  assert.deepEqual(r.kode, [{ code: "4EmrNaz4a", reward: null, endsAt: "2026-12-20T23:59:59.000Z" }]);
  assert.equal(r.semuaLamaMati, false);
});

test("Anime Pixel Legends #codes: baris KODE - hadiah tanpa kata 'code' (konteks dari nama channel)", () => {
  const r = kodeDariPengumuman("CONTRACTQUEEN - 50K gems, 500 crest tokens. LEVEL REQ: 25", { asal: "Anime Pixel Legends #🎁・codes" });
  assert.deepEqual(r.kode, [{ code: "CONTRACTQUEEN", reward: "50K gems, 500 crest tokens. LEVEL REQ: 25", endsAt: null }]);
});

test("daftar NEW CODES di pengumuman update + 'All older codes are gone'", () => {
  const t = "🎉 UPDATE 3.2 🎉\n🎁 NEW CODES\n• JUSTICEFORCRYUX! - 100,000 gems, 10,000 ore, 300 crest rolls\n• THANKYOUCCU! - 150,000 gems, 15,000 ore, 400 crest rolls\n• All older codes are gone\n⚔️ NEW: LIMIT BREAK\n• Take +5 gear all the way to +10 using copies of the same item";
  const r = kodeDariPengumuman(t, { asal: "Anime Pixel Legends #📝・update-log" });
  assert.deepEqual(r.kode.map((k) => [k.code, k.reward]), [["JUSTICEFORCRYUX!", "100,000 gems, 10,000 ore, 300 crest rolls"], ["THANKYOUCCU!", "150,000 gems, 15,000 ore, 400 crest rolls"]]);
  assert.equal(r.semuaLamaMati, true);
});

test("'Old codes are expired' tanpa kode baru", () => {
  assert.deepEqual(kodeDariPengumuman("Old codes are expired @everyone", { asal: "X #codes" }), { kode: [], semuaLamaMati: true });
});

test("tautan halaman tukar resmi ?code= diambil; tautan toko tidak", () => {
  const r = kodeDariPengumuman("Redeem now: https://hsr.hoyoverse.com/gift?code=STARRAILGIFT · top up https://store.centurygames.com/wos?code=636b53121e", { asal: "Honkai: Star Rail Official #redemption-codes" });
  assert.deepEqual(r.kode.map((k) => k.code), ["STARRAILGIFT"]);
});

test("pengumuman biasa tanpa kode tak menghasilkan apa-apa", () => {
  for (const t of [
    "🎄 RIVALSMAS 🎄\nMERRY RIVALSMAS! Celebrate the holidays with our 2026 Festive Event!\n▶️ Play now: https://www.roblox.com/games/17625359962/RIVALS",
    "NEW MAP\nIntroducing Delta, the newest map in RIVALS! Check it out!",
    "To celebrate, we dropped some special codes with limited-time rewards to celebrate (#🔒)",
    "Leaderboard - top players this week\nWinter Event - live now",
  ]) assert.deepEqual(kodeDariPengumuman(t, { asal: "Nosniy Games #updates" }).kode, [], t);
});

test("tanggal berlaku: tahun tersirat menyeberang tahun", () => {
  assert.equal(tanggalBerlaku("Valid Until: Jan. 5, 23:59 (UTC+0)", "2026-12-20T00:00:00Z"), "2027-01-05T23:59:59.000Z");
  assert.equal(tanggalBerlaku("Expires December 31, 2026", "2026-12-20T00:00:00Z"), "2026-12-31T23:59:59.000Z");
  assert.equal(tanggalBerlaku("no date here", "2026-12-20T00:00:00Z"), null);
});
