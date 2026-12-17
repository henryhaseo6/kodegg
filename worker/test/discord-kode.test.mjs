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
  assert.deepEqual(kodeDariPengumuman("Old codes are expired @everyone", { asal: "X #codes" }), { kode: [], semuaLamaMati: true, konteks: true });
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

test("Fish It: 'Redeem KODE to claim …', 'Redeem code `KODE` for …', 'New Code!: KODE', 'USE CODE: KODE for …'", () => {
  const asal = { asal: "Fish It! #📢┃game-updates" };
  assert.deepEqual(kodeDariPengumuman("🎟 New Code\nRedeem CHRISTMAS26 to claim your FREE Candy Cane Halo!", asal).kode, [{ code: "CHRISTMAS26", reward: "FREE Candy Cane Halo", endsAt: null }]);
  assert.deepEqual(kodeDariPengumuman("Thank you for 2 amazing years! Redeem code `2NDBIRTHDAY` for a free **Birthday Halo**!", asal).kode, [{ code: "2NDBIRTHDAY", reward: "free Birthday Halo", endsAt: null }]);
  assert.deepEqual(kodeDariPengumuman("New Code!: ***ELEMENTAL26***\nPLAY NOW: https://www.roblox.com/games/121864768012064/Fish-It", asal).kode, [{ code: "ELEMENTAL26", reward: null, endsAt: null }]);
  assert.deepEqual(kodeDariPengumuman("USE CODE: `CONTRA` for x2 Mutation II Potions!\n\nREJOIN FOR AN ADMIN EVENT!", asal).kode, [{ code: "CONTRA", reward: "x2 Mutation II Potions", endsAt: null }]);
  for (const t of ["Redeem it in the shop to get rewards", "Redeem your rewards to claim prizes"]) assert.deepEqual(kodeDariPengumuman(t, asal).kode, [], t);
});

test("Honkai: Star Rail #twitter-feed: daftar kode satu per baris + 'will expire on … at 23:59 (UTC+8)'", () => {
  const t = "https://fixupx.com/honkaistarrail/status/2101648820979331354\nHonkai: Star Rail (@honkaistarrail)\nA Brief on the Version 4.6 Special Program\nThe Honkai: Star Rail Version 4.6 \"Dance With the Beast Before Moonrise\" Special Program has concluded.\nSpecial Program Replay: youtube.com/live/drFgtruoPe8\nThe redemption codes for this special program are:\nKA5SV3FJM7WX\n7S4AD2X35NE3\nMALSV2F247FP\nThe redemption codes will expire on September 21 at 23:59 (UTC+8). Please redeem them as soon as possible~\n\nLearn more: hoyo.link/4bEANgUcP";
  const r = kodeDariPengumuman(t, { asal: "Honkai: Star Rail Official #twitter-feed", waktu: "2026-09-20T08:28:00Z" });
  assert.deepEqual(r.kode.map((k) => [k.code, k.endsAt]), [["KA5SV3FJM7WX", "2026-09-21T15:59:59.000Z"], ["7S4AD2X35NE3", "2026-09-21T15:59:59.000Z"], ["MALSV2F247FP", "2026-09-21T15:59:59.000Z"]]);
});

test("tweet pratinjau karakter tanpa kode tak menghasilkan kode", () => {
  const t = "Honkai: Star Rail (@honkaistarrail)\nCharacter Preview | Astra Yao\nHello, Trailblazers~ Today, we're bringing you a preview of the character Astra Yao (Harmony: Quantum) and the Light Cone \"Shine Bright Like Her (Harmony)\"!\nLearn more:https://hoyo.link/2ktxlGa4X\n#HonkaiStarRail #StarRail";
  assert.deepEqual(kodeDariPengumuman(t, { asal: "Honkai: Star Rail Official #twitter-feed" }).kode, []);
});
