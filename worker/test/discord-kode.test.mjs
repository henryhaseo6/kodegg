// Kode resmi dari pengumuman Discord (src/discord-kode.mjs) — format diambil
// dari pengumuman asli yang terlihat 16–17 Des 2026.
import { test } from "node:test";
import assert from "node:assert/strict";
import { kodeDariPengumuman, tanggalBerlaku, semuaBerlaku, cepatHabis } from "../src/discord-kode.mjs";
import { teksPesan } from "../src/sources/discord.mjs";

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

test("tweet Wuthering Waves: kode dalam [kurung siku] + 'valid until 2026-12-13 08:00 (PT)'", () => {
  const r = kodeDariPengumuman(
    "Here are the redemption codes for Wuthering Waves Version 4.0 Preview Special Broadcast: [NEWFEDERATION], [CHAPTEROFTHEYEAR], and [MECHREADY], valid until 2026-12-13 08:00 (PT). Be sure to claim your rewards in the game before they expire!\n\n#WutheringWaves",
    { asal: "Wuthering Waves Official #twitter-feed", waktu: "2026-12-11T16:35:00Z" },
  );
  assert.deepEqual(r.kode.map((k) => k.code), ["NEWFEDERATION", "CHAPTEROFTHEYEAR", "MECHREADY"]);
  // Desember = PST (UTC−8) → 16:00 UTC; Juli = PDT (UTC−7).
  assert.equal(r.kode[0].endsAt, "2026-12-13T16:00:00.000Z");
  assert.equal(tanggalBerlaku("valid until 2026-07-13 08:00 (PT)"), "2026-07-13T15:00:00.000Z");
  assert.equal(tanggalBerlaku("valid until 2026-12-13 08:00 (UTC+8)"), "2026-12-13T00:00:00.000Z");
  // Tautan markdown [teks](url) bukan kode.
  assert.deepEqual(kodeDariPengumuman("New codes! [CLICKME](https://x.com) [Redeem here](https://y.com)", { asal: "X #codes" }).kode, []);
});

test("game-updates Wuthering Waves: daftar kode `backtick` + stempel waktu Discord", () => {
  const r = kodeDariPengumuman(
    "Wuthering Waves 4.0 Special Broadcast Redeem Codes\n- `NEWFEDERATION`\n- `CHAPTEROFTHEYEAR`\n- `MECHREADY`\n\nRedeem codes are valid until <t:1797174000:F> (<t:1797174000:R>). Be sure to claim the codes before they expire!",
    { asal: "Wuthering Waves Official #game-updates", waktu: "2026-12-11T13:10:00Z" },
  );
  assert.deepEqual(r.kode.map((k) => [k.code, k.endsAt]), [
    ["NEWFEDERATION", "2026-12-13T15:00:00.000Z"], ["CHAPTEROFTHEYEAR", "2026-12-13T15:00:00.000Z"], ["MECHREADY", "2026-12-13T15:00:00.000Z"],
  ]);
});

test("tweet Infinity Nikki: 'Redeem Code 1:' + 'Reward:' + rentang 'Redemption Period … (UTC-7)'", () => {
  const r = kodeDariPengumuman(
    "#HappyBirthdayNikki1206 #Nikki\n🎂 Redeem Code 1:\nABIRTHDAYSONGFORNIKKI\nReward: Diamond *126*\n*Redemption Period: December 5, 2026, 09:00 – December 31, 2026, 08:59 (UTC-7)*\n\n🎂 *Redeem Code 2:*\n*BIRTHDAYCAKEFORNIKKI*\n*Reward: Diamond* 126\nRedemption Period: December 5, 2026, 09:00 – December 31, 2026, 08:59 (UTC-7)",
    { asal: "Infinity Nikki #newsfeed", waktu: "2026-12-06T07:05:00Z" },
  );
  assert.deepEqual(r.kode, [
    { code: "ABIRTHDAYSONGFORNIKKI", reward: "Diamond 126", endsAt: "2026-12-31T15:59:59.000Z" },
    { code: "BIRTHDAYCAKEFORNIKKI", reward: "Diamond 126", endsAt: "2026-12-31T15:59:59.000Z" },
  ]);
  const b = kodeDariPengumuman("🎂 Redemption Code:\nBELLSRINGFORNIKKISBDAY\nRewards: Diamond *500, Energy Crystal* 2, and Bling \\*12,600\nRedemption Period: December 5, 2026, 05:00 – December 31, 2026, 08:59 (UTC-7)\nHow to Redeem: Open the game", { asal: "x" });
  assert.deepEqual(b.kode, [{ code: "BELLSRINGFORNIKKISBDAY", reward: "Diamond 500, Energy Crystal 2, and Bling *12,600", endsAt: "2026-12-31T15:59:59.000Z" }]);
  const v = kodeDariPengumuman("🎂 Redemption Code for This Post:\nBIRTHDAYWISHESFORNIKKI\nRewards: Diamonds*126\nValidity: November 20, 2026, 21:00 – December 31, 2026, 08:59 (UTC-7)", { asal: "x" });
  assert.deepEqual(v.kode, [{ code: "BIRTHDAYWISHESFORNIKKI", reward: "Diamonds*126", endsAt: "2026-12-31T15:59:59.000Z" }]);
});

test("Pear-Pal Infinity Nikki: kotak kode ```…``` dan beberapa 'Expires' — tiap kode tanggalnya sendiri", () => {
  const r = kodeDariPengumuman(
    "REDEEM CODES\nThe following codes can be redeemed either through the [redeem code website](https://x) or directly in-game.\n—— ✨ **Expires:** <t:1816545540:f>\n200 <:d:1> | 20k <:b:2>\n```\nMOMOWISHESNIKKILISTENS\n```\n—— ✨ **Expires:** <t:1817928000:f>\nHeadwear: Flavorful Moments\n```\nEYESONTHEGOLDENFEAST\n```\nIf you're having difficulties copying the above content, view our [mobile-friendly thread](https://y).",
    { asal: "Infinity Nikki #redeem-codes", waktu: "2026-11-22T04:15:00Z" },
  );
  assert.deepEqual(r.kode.map((k) => [k.code, k.endsAt]), [
    ["MOMOWISHESNIKKILISTENS", new Date(1816545540e3).toISOString()],
    ["EYESONTHEGOLDENFEAST", new Date(1817928000e3).toISOString()],
  ]);
  // Tanggal sesudah tiap kode (gaya tweet): kode memakai tanggal di bawahnya.
  const t = kodeDariPengumuman("Redeem Code 1:\nAAAA1111\nValid until: Dec 20, 2026\n\nRedeem Code 2:\nBBBB2222\nValid until: Dec 25, 2026", { asal: "x" });
  assert.deepEqual(t.kode.map((k) => k.endsAt.slice(0, 10)), ["2026-12-20", "2026-12-25"]);
  assert.deepEqual(semuaBerlaku("Valid until: Dec 20, 2026\nExpires: <t:1798732740:f>").map((x) => x.iso), ["2026-12-20T23:59:59.000Z", "2026-12-31T15:59:00.000Z"]);
});

test("tweet NIKKE: daftar bernomor, kode 「」, 'Until 24 Nov, 23:59' dan '~ 7/22 23:59' (UTC+9)", () => {
  const asal = "GODDESS OF VICTORY: NIKKE #game-news";
  const a = kodeDariPengumuman("【4th Anniversary Livestream CD-Keys】\nRedemption Code:\n1. TOTHEFRONTLINE\n2. RECLAIMTHESURFACE\n3. GODDESSMARCHON\n4. FORGETMENOT\n\n📅 Redemption Period\nUntil 24 Nov, 23:59 (UTC+9)\n\nHow to Redeem:", { asal, waktu: "2026-11-10T00:00:00Z" });
  assert.deepEqual(a.kode.map((k) => k.code), ["TOTHEFRONTLINE", "RECLAIMTHESURFACE", "GODDESSMARCHON", "FORGETMENOT"]);
  assert.equal(a.kode[0].endsAt, "2026-11-24T14:59:59.000Z");
  const b = kodeDariPengumuman("Redemption Code:\n「WAVETOYOU2026」\n\nRedemption Period\n📅 ~ 7/22 23:59 (UTC+9)", { asal, waktu: "2026-06-27T10:52:00Z" });
  assert.deepEqual(b.kode, [{ code: "WAVETOYOU2026", reward: null, endsAt: "2026-07-22T14:59:59.000Z" }]);
  const c = kodeDariPengumuman("Redemption Code:\n1. 「COMMANDERLOVETRIAL」\n4. 「3ANDHALFWITHCOMMANDER」\n\nRedemption Period\n📅 ~ 5/13 23:59 (UTC+9)", { asal, waktu: "2026-04-30T00:00:00Z" });
  assert.deepEqual(c.kode.map((k) => [k.code, k.endsAt]), [["COMMANDERLOVETRIAL", "2026-05-13T14:59:59.000Z"], ["3ANDHALFWITHCOMMANDER", "2026-05-13T14:59:59.000Z"]]);
  // "~ 8/1" tanpa tahun di pengumuman Juli = 1 Agustus tahun itu
  assert.equal(tanggalBerlaku("📅Redemption Period\n~ 8/1 23:59 (UTC+9)", "2026-07-10T00:00:00Z"), "2026-08-01T14:59:59.000Z");
});

test("Sword x Staff: 'Gift Code:  GERALD' + 'Valid Period: Until December 22, 00:00 (UTC-5)'", () => {
  const r = kodeDariPengumuman("We have prepared a special gift code for all players!\n\nGift Code:  GERALD\nValid Period: Until December 22, 00:00 (UTC-5)\n iOS users redeem codes click here", { asal: "Sword x Staff #gift-code", waktu: "2026-12-15T11:55:00Z" });
  assert.deepEqual(r.kode, [{ code: "GERALD", reward: null, endsAt: "2026-12-22T05:00:00.000Z" }]);
  assert.equal(tanggalBerlaku("Redeem until supplies last", "2026-12-08T00:00:00Z"), null);
});

test("Guardian Tales: kode berkutip, kode tebal sesudah 'code for all of you:', 'Claim \"X\" to receive …'", () => {
  const asal = "Guardian Tales Official #news";
  const a = kodeDariPengumuman("<@&1> Coupon Code Sighted\n\nClaim \"**GTBF2025**\" to receive 10 Summon Controllers <:sc:1> and 10 Selectable Summon Controllers\n\nMake haste! It expires on <t:1764701940:f>", { asal });
  assert.deepEqual(a.kode, [{ code: "GTBF2025", reward: "10 Summon Controllers and 10 Selectable Summon Controllers", endsAt: new Date(1764701940e3).toISOString() }]);
  assert.deepEqual(kodeDariPengumuman("*Coupon code that is ready and that we wanted to share today: \"nemesis\"", { asal }).kode.map((k) => k.code), ["nemesis"]);
  assert.deepEqual(kodeDariPengumuman("From now until <t:1755561540:f>, you can redeem the \"GT5forever\" code in-game or here https://coupon.kakaogames.com/guardiantales/en/", { asal }).kode.map((k) => k.code), ["GT5forever"]);
  const x = kodeDariPengumuman("Here's another code for all of you:\n**specialxmastream**\nhttps://kg.games/ActiveCodes\nMobile: EU, NA, LA, OC, and SEA.\nExpires on <t:1735657140:f>", { asal });
  assert.deepEqual(x.kode.map((k) => k.code), ["specialxmastream"]);
  // Kata biasa huruf kecil TANPA ditebalkan sesudah judul kode bukan kode; kata berkutip di baris tanpa "code" juga bukan.
  assert.deepEqual(kodeDariPengumuman("Here's another code for all of you:\nenjoy\n", { asal }).kode, []);
  assert.deepEqual(kodeDariPengumuman("New coupon code below!\nJoin the \"Snowfall\" event today", { asal }).kode, []);
});

test("tweet Tears of Themis: 'RC:' + hadiah di baris atas + 'Valid until: 2026/10/20 23:59 (UTC+9)'", () => {
  const asal = "Tears of Themis Official Server #twitter-announcements";
  const a = kodeDariPengumuman("Early Autumn Gifts - Day 2\n\nDay 2: S-Chip ×80, Oracle of Justice III ×30\nRC: 0TP747VVER\nValid until: 2026/10/20 23:59 (UTC+9)\nRedeem at: hoyo.link/2BpOyYSkp", { asal, waktu: "2026-10-15T00:00:00Z" });
  assert.deepEqual(a.kode, [{ code: "0TP747VVER", reward: "S-Chip ×80, Oracle of Justice III ×30", endsAt: "2026-10-20T14:59:59.000Z" }]);
  const b = kodeDariPengumuman("✦ S-Chip ×80, Oracle of Justice III ×30\n✦ RC: 7IIHQ1R8XP\n✦ Valid until: 2026/9/23 23:59 (UTC+9)", { asal, waktu: "2026-09-20T00:00:00Z" });
  assert.deepEqual(b.kode, [{ code: "7IIHQ1R8XP", reward: "S-Chip ×80, Oracle of Justice III ×30", endsAt: "2026-09-23T14:59:59.000Z" }]);
  assert.deepEqual(kodeDariPengumuman("Release Bonus\nRedeem the \"Judgment\" code for 🔹 S-Chip ×180 🔹\n>>https://hoyo.link/7HEXsaCC7", { asal }).kode, [{ code: "Judgment", reward: "S-Chip ×180", endsAt: null }]);
  assert.deepEqual(kodeDariPengumuman("redemption code for S-Chips, & more!\n\nRedeem HBDVyn2026 Rewards>>\nhttps://hoyo.link/6mzNbCpd6", { asal }).kode.map((k) => k.code), ["HBDVyn2026"]);
  // "Redeem Exclusive Rewards" bukan kode (tanpa angka / huruf campur)
  assert.deepEqual(kodeDariPengumuman("Redeem Exclusive Rewards now with your code!", { asal }).kode, []);
});

test("Diablo Immortal: hadiah daftar berpoin, 'redeem the code X', 'Promocode X at', 'From … through …'", () => {
  const asal = "Diablo Immortal #announcements";
  const k = (t) => kodeDariPengumuman(t, { asal, waktu: "2026-09-17T00:00:00Z" }).kode;
  assert.deepEqual(k("REDEEM CODE \"NOCOWS\" FOR REWARDS\nRedeem at:\nhttps://diabloimmortalredeem.com/"), [{ code: "NOCOWS", reward: null, endsAt: null }]);
  assert.deepEqual(k("Use code __HELLSPAWN__ to recieve:\n• 1x Legendary Crest\n• 3x Rare Crest\n• 6x Ruby\n\nRedeem your code at:\nhttps://diabloimmortalredeem.com/"), [{ code: "HELLSPAWN", reward: "1x Legendary Crest, 3x Rare Crest, 6x Ruby", endsAt: null }]);
  assert.deepEqual(k("From September 17 through October 31, redeem code **MADETOSUFFER** to receive:\n\n- 1 Legendary Crest\n- 3 Rare Crests\n\nlimited to the first 500,000 redemptions"), [{ code: "MADETOSUFFER", reward: "1 Legendary Crest, 3 Rare Crests", endsAt: "2026-10-31T23:59:59.000Z" }]);
  assert.deepEqual(k("Head to diabloimmortalredeem.com to redeem the code HELLOBEYSME <@&2>").map((x) => x.code), ["HELLOBEYSME"]);
  assert.deepEqual(k("Redeem the Promocode **ZERGRUSH** at https://diabloimmortalredeem.com/ to get your gift of\n\n• 1x Legendary Crest\n• 3x Rare Crests"), [{ code: "ZERGRUSH", reward: "1x Legendary Crest, 3x Rare Crests", endsAt: null }]);
  assert.deepEqual(k("Use code RIPANDTEAR for loot!\nThe DOOM collab is here!\n\n• 1 Legendary Crest\n• 3 Rare Crests\n\nCode Expires <t:1778576400:F>").map((x) => [x.code, x.reward]), [["RIPANDTEAR", "1 Legendary Crest, 3 Rare Crests"]]);
  // Kuota besar bukan "cepat habis"; kuota kecil tetap.
  assert.equal(cepatHabis("is limited to the first 500,000 redemptions"), false);
  assert.equal(cepatHabis("First 5,000 only!"), true);
  // Daftar hadiah tanpa jumlah tak dipakai sebagai hadiah
  assert.deepEqual(k("Use code WINTERFEST to receive:\n• Exclusive frame\n• Title"), [{ code: "WINTERFEST", reward: null, endsAt: null }]);
});

test("zona '(Thai time)' = UTC+7; kuota Thai 'สิทธิ์' kecil = cepat habis", () => {
  assert.equal(tanggalBerlaku("Code THX30M, no player limit, one use per player, until 30 Dec 01:37 (Thai time): auto-fishing ticket 12 h", "2026-12-15T18:40:00Z"), "2026-12-29T18:37:00.000Z");
  assert.equal(tanggalBerlaku("until 20 Dec 20:35 (Thai time). SANTA (first 100,000 players)", "2026-12-12T20:56:00Z"), "2026-12-20T13:35:00.000Z");
  assert.equal(cepatHabis("มี 40,000 สิทธิ์\nใช้ได้คนละ 1 ครั้ง"), true);
  assert.equal(cepatHabis("มีแค่ 5,000 สิทธิ์ ใครมาก่อนได้ก่อน"), true);
  // 100.000 = tingkat 3 (aktif 7 hari, CEK DULU s.d. hari 21) sejak aturan bertingkat
  assert.equal(cepatHabis("SANTA (first 100,000 players): auto-fishing ticket 12 h"), true);
});

test("Evade (Roblox): kode huruf kecil/angka sesudah 'code', hadiah dipotong, dua kode, rentang event bukan masa berlaku", () => {
  const asal = "Evade #announcements";
  const k = (t) => kodeDariPengumuman(t, { asal, waktu: "2026-10-17T04:20:38Z" }).kode.map((x) => [x.code, x.reward, x.endsAt]);
  assert.deepEqual(k("In the mean time, use the code `HALLOWEEN2026` for 40 tickets ❤️"), [["HALLOWEEN2026", "40 tickets", null]]);
  assert.deepEqual(k("Use code **ISURVIVEDDATAHAUL** for 60 points for your troubles, very sorry on our end for the rough rollout of the update. Keep reporting bugs, otherwise good luck on the grind"), [["ISURVIVEDDATAHAUL", "60 points", null]]);
  assert.deepEqual(k("i decided to release 2 codes as an apology so use codes `indebt` and `indebt2` for 30 points and 1000 tokens"), [["indebt", "30 points", null], ["indebt2", "1000 tokens", null]]);
  assert.deepEqual(k("use codes `aaa111` and `bbb222` for 50 gems each"), [["aaa111", "50 gems", null], ["bbb222", "50 gems", null]]);
  assert.deepEqual(k("…which is now resolved), use code 901 for even more points as an apology for the wait"), [["901", "even more points", null]]);
  assert.deepEqual(k("they've been patched, use code 900 for 10 points btw in return for the shutdown (may take a bit before it loads on robloxs end)"), [["900", "10 points", null]]);
  assert.deepEqual(k("Got some more gameplay content stuff planned. Oh and use the code evadethebirthdayboy for some points"), [["evadethebirthdayboy", "some points", null]]);
  assert.deepEqual(k("use the code `iloveevadewinterupdate` for 20 points\n\nmake sure to spread the word"), [["iloveevadewinterupdate", "20 points", null]]);
  assert.deepEqual(k("<:a:1> Use the code `HAPPY4THBIRTHDAYEVADE` for 40 <:points:2> **Points**!"), [["HAPPY4THBIRTHDAYEVADE", "40 Points", null]]);
  // "1.5x weekend from Oct 23rd to Oct 25th" = jadwal bonus, bukan masa berlaku kode
  assert.deepEqual(k("🥇 Enjoy the code `iloveevade`, and make sure to show up for the **1.5x weekend from Oct 23rd to Oct 25th!!!**"), [["iloveevade", null, null]]);
  // bukan kode
  for (const t of ["^^ Codes have been relocated to the shop", "Keep an eye out as well, since we may be giving out discount codes", "codes should work now, if not try a new server / vip server", "looking at an issue with the code",
    "use the code below for 50 gems", "Use the code provided for 100 points", "use code 50 for 10% off", "use the code whenever for rewards", "use 900 for 10 points"]) assert.deepEqual(k(t), [], t);
});

test("hadiahSamar: hadiah tanpa angka yang samar", async () => {
  const { hadiahSamar } = await import("../src/discord-kode.mjs");
  assert.ok(hadiahSamar("some points") && hadiahSamar("even more points") && hadiahSamar("some Wisps (Event Currency)"));
  assert.ok(!hadiahSamar("40 tickets") && !hadiahSamar("Primogems") && !hadiahSamar(null));
  assert.ok(hadiahSamar("free candy") && hadiahSamar("free gems and coins") && !hadiahSamar("free 500 gems"));
});

test("Volleyball Legends: judul 'NEW CODES' + 'KODE = hadiah', kode pendek MVP/JINX; rentang <t:> & stok bundle bukan masa berlaku/kuota", async () => {
  const { tingkatKuota } = await import("../src/discord-kode.mjs");
  const asal = "Volleyball Legends #「📢」announcements";
  const kepala = "# 3 NEW BUNDLES\n**A Snowy Mess Bundle:** Snow Tsunami score effect, Panic Snowball ball and Snow Plow emote. **Only 5k in stock!**\n\n# 2X Lucky Event\nFROM <t:1797093000:F> to <t:1797265800:F>\n\nSECRET PITY IS HALVED: 200 -> **100** +  SECRET STYLE/ABILITY CHANCES ARE DOUBLED: 0.5% -> 1%\n\n# LUCKY STYLE/ABILITY SPIN HANDOUT\nLUCKY STYLE/ABILITY SPINS ARE BEING HANDED OUT from **<t:1797089400:F>** to **<t:1797096600:t>** every 10 mins!\n13 lucky spins total... ❤️\n\n# NEW CODES\n";
  const k = (t) => kodeDariPengumuman(kepala + t, { asal, waktu: "2026-12-12T16:31:18Z" }).kode.map((x) => [x.code, x.reward, x.endsAt]);
  assert.deepEqual(k("UPDATE_100 = 5 Lucky Style Spins\nTSH_IS_BACK = 5 Lucky Style Spins\nCLANS = 5 Lucky Ability Spins\n\n... *There's a secret in the lobby*"),
    [["UPDATE_100", "5 Lucky Style Spins", null], ["TSH_IS_BACK", "5 Lucky Style Spins", null], ["CLANS", "5 Lucky Ability Spins", null]]);
  assert.deepEqual(k("UPDATE_91 = 5 Lucky Style Spin\nREPLAYS = 5 Lucky Style Spin\nMVP = 5 Lucky Ability Spin").map((x) => x[0]), ["UPDATE_91", "REPLAYS", "MVP"]);
  assert.deepEqual(k("UPDATE_90 = 5 Lucky Style Spins\nSKELETON_BUNDLE = 5 Lucky Style Spins\nJINX = 5 Lucky Ability Spins\nSLOT_REWORK = 100 Gems").map((x) => x[0] + "=" + x[1]),
    ["UPDATE_90=5 Lucky Style Spins", "SKELETON_BUNDLE=5 Lucky Style Spins", "JINX=5 Lucky Ability Spins", "SLOT_REWORK=100 Gems"]);
  assert.equal(tingkatKuota(kepala), null, "stok bundle 5k bukan kuota kode");
  // Kode pendek HANYA di dalam daftar berjudul: baris "XP = 2x" di catatan patch bukan kode
  assert.deepEqual(kodeDariPengumuman("Patch notes (no codes this week)\nELO = rating fix\nMVP = 5 Lucky Ability Spin", { asal }).kode, []);
});

test("kode lebih dari 60 huruf tak ditebak: dicatat `kepanjangan` untuk alarm; 47 huruf kini lolos", () => {
  const asal = "Evade #announcements";
  const r = kodeDariPengumuman("use the code `TrollgeTungTungEyelessBaldiBacteriaPacmanDefect` for a pathetic 30 points", { asal });
  assert.deepEqual(r.kode.map((x) => x.code), ["TrollgeTungTungEyelessBaldiBacteriaPacmanDefect"]);
  assert.equal(r.kepanjangan, undefined);
  const panjang = "ThisIsAnAbsurdlyLongJokeCodeThatGoesOnAndOnForMoreThanSixtyLetters";
  const r2 = kodeDariPengumuman(`use the code \`${panjang}\` for 5 points`, { asal });
  assert.deepEqual(r2.kode, []);
  assert.deepEqual(r2.kepanjangan, [panjang]);
  assert.deepEqual(kodeDariPengumuman(`redeem code ${panjang} now`, { asal }).kepanjangan, [panjang]);
  assert.equal(kodeDariPengumuman(`look at https://example.com/${panjang}`, { asal }).kepanjangan, undefined);
});

test("Steal an Anime Pack: '`KODE` ▯ hadiah' sesudah judul + kalimat pengantar, '↳' melanjutkan hadiah, 'All codes expire <t:>'", () => {
  const asal = "Steal an Anime Pack #codes";
  const k = (t) => kodeDariPengumuman(t, { asal, waktu: "2026-12-07T19:04:44Z" }).kode.map((x) => [x.code, x.reward, x.endsAt]);
  const teks = "# NEW CODES!\nThese codes will be available as soon as Update 5 goes live!\n\n`TripleSpeed` ➜ **3x Speed (1 hour 30 minutes)**\n`DivinityGift` <:panah:123456789> **2 Divinity Spins**\n`UPDATE5` ⟶ **2x Dungeon Drop Chances (2 hours 45 minutes)**\n\nAll codes expire <t:1797465600:R>. Redeem them in-game!";
  assert.deepEqual(k(teks), [
    ["TripleSpeed", "3x Speed (1 hour 30 minutes)", "2026-12-17T00:00:00.000Z"],
    ["DivinityGift", "2 Divinity Spins", "2026-12-17T00:00:00.000Z"],
    ["UPDATE5", "2x Dungeon Drop Chances (2 hours 45 minutes)", "2026-12-17T00:00:00.000Z"],
  ]);
  assert.deepEqual(k("# EXCLUSIVE CODE 🦃:\n`HappyThanksGiving` ➜ **2x Cash, 3x Speed, and 2x Luck** for **1 hour**\n↳ **2x Dungeon Luck and 2x Dungeon Speed** for **2 hours**"),
    [["HappyThanksGiving", "2x Cash, 3x Speed, and 2x Luck for 1 hour; 2x Dungeon Luck and 2x Dungeon Speed for 2 hours", null]]);
  assert.deepEqual(k("# NEW CODE!\n`BuubWasHere` ➜ **2x Speed (10 minutes)**\n> ⌛ **Expires:** <t:1797465600:R>\n\nRedeem it in-game before it expires!").map((x) => x[0] + "|" + x[1] + "|" + x[2]),
    ["BuubWasHere|2x Speed (10 minutes)|2026-12-17T00:00:00.000Z"]);
  // tanpa judul daftar: backtick tetap kode (aturan lama), hadiah tak ditebak
  assert.deepEqual(k("btw `Sorry` works again"), [["Sorry", null, null]]);
});

test("Anime Crusaders X: mention di depan 'New Code:', emoji sesudah kode, kutip berspasi, hadiah berkoma utuh", () => {
  const asal = "Anime Crusaders X #「📢」announcements";
  const k = (t) => kodeDariPengumuman(t, { asal, waktu: "2026-12-16T13:03:32Z" }).kode.map((x) => [x.code, x.reward]);
  assert.deepEqual(k("<@&1400000000000000000>\nNew Code: ThanksForStickingWithACX\n<:hmm:1>"), [["ThanksForStickingWithACX", null]]);
  assert.deepEqual(k("<@&5> New Code: THANKSFORTHESUPPORT"), [["THANKSFORTHESUPPORT", null]]);
  assert.deepEqual(k("Use Code: **NEWACPEAKTHANKYOU**🦅"), [["NEWACPEAKTHANKYOU", null]]);
  assert.deepEqual(k("Use Code: **NEWACPEAKTHANKYOU**<:eagle:12345>"), [["NEWACPEAKTHANKYOU", null]]);
  assert.deepEqual(k("# 🛒 BOSS SHOP RESTOCKED\nNew Code: \" BossRushRestock \""), [["BossRushRestock", null]]);
  assert.deepEqual(k("Use Code: **CHOPPAAAA** for 150 Rerolls, 10k Anniversary stars, stat cubes and so much more!"), [["CHOPPAAAA", "150 Rerolls, 10k Anniversary stars, stat cubes and so much more"]]);
  assert.deepEqual(k("**NEW CODES:**\n\n**SUNANDMOON**\n**HASHIRAS**\n@everyone").map((x) => x[0]), ["SUNANDMOON", "HASHIRAS"]);
  assert.deepEqual(k("<@&9> PIRATEKING codes now gives 10k Anniversary Star. If you claimed it before the fix, you will get it."), []);
});

test("ACX 3 Mei: 'USE CODE: X 40 rerolls + gems' tanpa 'for', hadiah tanpa kata pemanis & keterangan kurung", () => {
  const asal = "Anime Crusaders X #「📢」announcements";
  const k = (t) => kodeDariPengumuman(t, { asal, waktu: "2026-05-03T08:29:27Z" }).kode.map((x) => [x.code, x.reward, x.endsAt]);
  assert.deepEqual(k("USE CODE: **APOLOGIESGUYS** 40 rerolls + gems\n\nIf hit 15k ccu ill drop another bigger code"), [["APOLOGIESGUYS", "40 rerolls + gems", null]]);
  assert.deepEqual(k("I'm gonna host a code abuse at: <t:1777805100:F> where i drop a shit ton of codes\n\nIn the mean time use code: **14KLESGO** for a whooping 10,000 gems, 100 rerolls, 15 of each stat cube ( This is for the milestone the rest will be put into the code abuse )"),
    [["14KLESGO", "10,000 gems, 100 rerolls, 15 of each stat cube", null]]);
  assert.deepEqual(k("Let's start with a banger use code:\n**ALANABUSINGCODES**\n\ncheck <#1> I'll do the stuff there"), [["ALANABUSINGCODES", null, null]]);
  assert.deepEqual(k("use code: **DUAJAM** for 2x Luck (30 minutes)").map((x) => x[1]), ["2x Luck (30 minutes)"], "kurung berangka tetap");
  assert.deepEqual(k("USE CODE: please wait 5 minutes"), [], "e4 butuh bentuk kode jelas");
});

test("ACX Des 2025–Apr 2026: masa berlaku relatif, kode bertanda + keterangan di daftar, RJO, 'New Code:' di tengah baris", () => {
  const asal = "Anime Crusaders X #「📢」announcements";
  const k = (t, w) => kodeDariPengumuman(t, { asal, waktu: w }).kode.map((x) => [x.code, x.reward, x.endsAt]);
  assert.deepEqual(k("In total we had 3 new codes today:\n\n\"Thanksfor12kFromAlan\" 35 rrs ( Newest code )\n\"MerryChristmas2025\" 50 rrs  + a lot of gems and GINGERBREAD\n\nThese codes will expire in 24 hours so i recommend redeeming them now", "2025-12-25T14:28:47Z"),
    [["Thanksfor12kFromAlan", "35 rrs", "2025-12-26T14:28:47.000Z"], ["MerryChristmas2025", "50 rrs + a lot of gems and GINGERBREAD", "2025-12-26T14:28:47.000Z"]]);
  assert.deepEqual(k("here's a quick code for a free starter bundle + more rewards:\n\n“FreeBundle”  (Expires in about 24hrs)", "2025-12-24T04:10:16Z"), [["FreeBundle", "free starter bundle + more rewards", "2025-12-25T04:10:16.000Z"]]);
  assert.deepEqual(k("Redeem code: **LAZYMYHAZ** for a custom april fools skin + **50 rrs**\n\n# ( Only available for 18 hours! )", "2026-04-03T12:00:34Z"),
    [["LAZYMYHAZ", "custom april fools skin + 50 rrs", "2026-04-04T06:00:34.000Z"]]);
  assert.deepEqual(k("Use code: **RJO** for 50 rerolls, stat cubes, 3k gems, 10k Bizarre tokens and more", "2026-04-25T07:46:16Z"), [["RJO", "50 rerolls, stat cubes, 3k gems, 10k Bizarre tokens and more", null]]);
  assert.deepEqual(k("Fixed hill spots in Culling Games map. New Code: **NoHillsBugFixed** (only in new servers) <@&8>", "2026-04-19T03:03:04Z"), [["NoHillsBugFixed", null, null]]);
  assert.deepEqual(k("Don't forget to use the code:\n**WEEKENDEVENTEARLY** if you haven't already!", "2026-01-19T21:22:35Z"), [["WEEKENDEVENTEARLY", null, null]]);
  assert.deepEqual(k("***Use code : FinalHalloweenRestock for a jump start***", "2025-12-24T14:36:53Z"), [["FinalHalloweenRestock", null, null]]);
  // durasi event/boost bukan masa berlaku kode; 3 huruf tanpa tanda bukan kode
  assert.deepEqual(k("The boost event will expire in 48 hours! Use code: **NEWBOOST1**", "2026-01-01T00:00:00Z"), [["NEWBOOST1", null, null]]);
  assert.deepEqual(k("Use code: RJO for 50 rerolls", "2026-04-25T07:46:16Z"), []);
});

test("mention berbentuk teks di ujung baris 'New Code:' ('… (only in new servers) @Code Campers')", () => {
  const k = (t) => kodeDariPengumuman(t, { asal: "Anime Crusaders X #announcements" }).kode.map((x) => x.code);
  assert.deepEqual(k("Fixed hill spots in Culling Games map. New Code: **NoHillsBugFixed** (only in new servers) @Code Campers"), ["NoHillsBugFixed"]);
});

test("Huss Valley: tanggal bundle bukan masa berlaku kode, daftar '# CODES' / '# KODE', 'FREE CODE:' + 'Redeem it for …', 'code for free gems:'", () => {
  const asal = "Huss Valley #announcements";
  const k = (t, w = "2026-11-21T18:01:41Z") => kodeDariPengumuman(t, { asal, waktu: w }).kode.map((x) => [x.code, x.reward, x.endsAt]);
  // "until Dec 5" milik BUNDLE → BOUNTYTIME tak boleh ikut 'mati 5 Des'
  assert.deepEqual(k("🚲 **Getaway Bundle (Limited, until Dec 5)**\n• Baseball Bat: a Legendary weapon.\n\nOh, and here's a code for free gems:\n`BOUNTYTIME`"), [["BOUNTYTIME", "free gems", null]]);
  // tapi tanggal di baris yang menyebut code tetap berlaku
  assert.deepEqual(k("Code `XMAS2026` valid until Dec 31"), [["XMAS2026", null, "2026-12-31T23:59:59.000Z"]]);
  assert.deepEqual(k("# CODES\n- FIRSTCODEEVER\n- HUSS4CODE").map((x) => x[0]), ["FIRSTCODEEVER", "HUSS4CODE"]);
  assert.deepEqual(k("# NEW CODES :\n\n# TRICKORTREAT\n\n# SPOOKYSEASON").map((x) => x[0]), ["TRICKORTREAT", "SPOOKYSEASON"]);
  assert.deepEqual(k("🎁 **FREE CODE:** `GhostKey`\nRedeem it for **1 Ghost Key** and **250 candy**. Go flip your first card!"), [["GhostKey", "1 Ghost Key and 250 candy", null]]);
  assert.deepEqual(k("🎁 Oh, and here's a code for some **free gems and coins:** `SPIKEIT` 👀"), [["SPIKEIT", "free gems and coins", null]]);
  assert.deepEqual(k("Redeem **ITSCHRISTMAS** for free rewards @everyone!"), [["ITSCHRISTMAS", null, null]]);
  assert.deepEqual(k("Redeem **tuesdaysRock** for a free reward!"), [["tuesdaysRock", null, null]]);
  // judul CODES tanpa kode di bawahnya: kalimat biasa bukan kode
  assert.deepEqual(k("# CODES\nWe will post codes here soon"), []);
});

test("Driving Empire: 'CODE: X FOR Y', tanpa titik dua, kode 3 huruf berhadiah angka, '(use code X)', 'NEW CODE: X 💰' + 'New code for $…', sub-poin 'Use code: X to claim'", () => {
  const asal = "Driving Empire Community #changelog";
  const k = (t) => kodeDariPengumuman(t, { asal, waktu: "2026-12-11T19:07:46Z" }).kode.map((x) => [x.code, x.reward]);
  assert.deepEqual(k("- CODE: **SPOILER** FOR SECRET DEV PLANE\n- FULLY INTERACTABLE AIRPORT! 👀"), [["SPOILER", "SECRET DEV PLANE"]]);
  assert.deepEqual(k("CODE: RAMBO for 50k - congrats to FreshRambo"), [["RAMBO", "50k"]]);
  assert.deepEqual(k("New code UWU for 75k!"), [["UWU", "75k"]]);
  assert.deepEqual(k("- CODE GOBBLEGOBBLE FOR 10 TUNING KITS"), [["GOBBLEGOBBLE", "10 TUNING KITS"]]);
  assert.deepEqual(k("REMEMBER **CODE** **USA250** for the ROCKET CAR! 🚀"), [["USA250", "ROCKET CAR"]]);
  assert.deepEqual(k("🔷 2025 Driving Empire Snowball Bike (use code HAPPYXMAS)\n🔷 2025 Driving Empire Snowglobe Bike"), [["HAPPYXMAS", "2025 Driving Empire Snowball Bike"]]);
  assert.deepEqual(k("**NEW CODE: CALL911** 💰\nNew code for $50,911!"), [["CALL911", "$50,911"]]);
  assert.deepEqual(k("**NEW CARS**\n- 1998 Nissan R390 GT1 Road Car\n- 2017 Nissan GT-R - Bolt\n  - Use code: 2MLIKES to claim"), [["2MLIKES", "2017 Nissan GT-R - Bolt"]]);
  // bukan kode
  for (const t of ["New code for $50,911!", "- Added the 2021 Fairway Zoomer car (code car)", "Fixed all codes being case-sensitive", "the code ABC for nothing"]) assert.deepEqual(k(t), [], t);
});

test("AoTR: '`KODE` for hadiah (Expires in 10D)' sesudah 'New code' / kalimat pengantar; '[30M]' bukan kode; '2x Potion' di hadiah tak menolak masa berlaku", () => {
  const asal = "Attack on Titan Revolution [AoTR] #announcements";
  const k = (t, waktu) => kodeDariPengumuman(t, { asal, waktu }).kode.map((x) => [x.code, x.reward, x.endsAt]);
  const P1 = "1 2x Luck Potion [1H] + 1 2x Gold Potion [1H] + 1 2x XP Potion [1H]", P30 = "1 2x Luck Potion [30M] + 1 2x Gold Potion [30M] + 1 2x XP Potion [30M]";
  assert.deepEqual(k(`New code\n\n\`LIKES1M500K\` for 300 Spins + ${P1} + 10 Emperor Keys (Expires in 10D)`, "2026-12-11T16:03:22Z"),
    [["LIKES1M500K", `300 Spins + ${P1} + 10 Emperor Keys`, "2026-12-21T16:03:22.000Z"]]);
  assert.deepEqual(k(`Sorry about the weird issue that occured no idea what caused it yet but anyone who got banned was unbanned\n\nHere's a free code to make up for it\n\`FREECODE4\` for 100 Spins + ${P30} + 5 Emperor Keys (Expires in 7 days)`, "2026-05-09T18:51:50Z"),
    [["FREECODE4", `100 Spins + ${P30} + 5 Emperor Keys`, "2026-05-16T18:51:50.000Z"]]);
  assert.deepEqual(k("Restarting servers quickly and here's a new code\n\n`FREECODE8` for 10 Lucky Spins (Expires in 3D)\n\n@here", "2026-10-31T21:41:45Z"),
    [["FREECODE8", "10 Lucky Spins", "2026-11-03T21:41:45.000Z"]]);
  assert.deepEqual(k(`Thank you to the entire community for your continued support.\n\nUse code \`WEBSITE\` for 200 Spins + 5 Emperor Keys + ${P30}`, "2026-08-12T19:30:08Z"),
    [["WEBSITE", `200 Spins + 5 Emperor Keys + ${P30}`, null]]);
  assert.deepEqual(k(`Use code \`VISITS900M\` for 300 Spins + ${P1} + 10 Emperor Keys\n\nExpires in 5 days (save for x2 family later today!!)\n\n@here`, "2026-05-21T15:44:03Z"),
    [["VISITS900M", `300 Spins + ${P1} + 10 Emperor Keys`, "2026-05-26T15:44:03.000Z"]]);
  // Satu pengumuman, masa berlaku per kode (3D vs 10D).
  const h = k(`Use codes:\n\`HALLOWEEN2026\` for 4,000 Pumpkins (Expires in 10D)\n\`GROUP10M\` for 500 Spins + 1 2x Luck Potion [2H] + 10 Emperor Keys + 5 Memory Scrolls (Expires in 3D)\n\`UPDATE5\` for 500 Spins + 20 Emperor Keys + 10 Memory Scrolls [LEVEL LOCKED TO PRESTIGE 1] (Expires in 10D)`, "2026-10-31T20:00:35Z");
  assert.deepEqual(h.map(([c, , e]) => [c, e]), [["HALLOWEEN2026", "2026-11-10T20:00:35.000Z"], ["GROUP10M", "2026-11-03T20:00:35.000Z"], ["UPDATE5", "2026-11-10T20:00:35.000Z"]]);
  assert.equal(h[2][1], "500 Spins + 20 Emperor Keys + 10 Memory Scrolls [LEVEL LOCKED TO PRESTIGE 1]");
  // Bukan kode
  for (const t of ["likes code this weekend", "Next likes code will come when x2 family is active", "Restarting servers I'll do a code in a sec", "Milestone code will be released at x2 family this week!", "Going to restart some old servers in a few minutes but will compensate with a free code"]) assert.deepEqual(k(t, "2026-12-01T00:00:00Z"), [], t);
  // Boost tetap bukan masa berlaku kode
  assert.equal(tanggalBerlaku("New code `XMAS2026` for 50 Spins!\n2x Luck weekend, expires in 3 days", "2026-12-01T00:00:00Z"), null);
});

test("kode PERMANEN tak ikut masa berlaku kode lain di pengumuman yang sama (AoTR WZINS, TERRA70K)", () => {
  const k = (t, waktu) => kodeDariPengumuman(t, { asal: "Attack on Titan Revolution [AoTR] #announcements", waktu }).kode.map((x) => [x.code, x.reward, x.endsAt, !!x.permanen]);
  assert.deepEqual(k("Here are the new codes!\n`VISITS1B` for 650 Spins + 1 2x Luck Potion [2H] + 25 Emperor Keys (Expires in 3d)\n`WZINS` for 50 Spins (permanent)", "2026-06-14T12:22:48Z"),
    [["VISITS1B", "650 Spins + 1 2x Luck Potion [2H] + 25 Emperor Keys", "2026-06-17T12:22:48.000Z", false], ["WZINS", "50 Spins", null, true]]);
  assert.deepEqual(k("Restarting servers for 2 new codes\n\n`VISITS800M` for 300 Spins + 10 Emperor Keys (Expires in 5 days)\n`TERRA70K` for 50 Spins (permanent code, will never expire!) subscribe to <@123456789012345678> btw\n\n@here", "2026-04-30T22:06:55Z"),
    [["VISITS800M", "300 Spins + 10 Emperor Keys", "2026-05-05T22:06:55.000Z", false], ["TERRA70K", "50 Spins", null, true]]);
  // Baris yang menyebut tanggalnya sendiri tetap memakai tanggal itu.
  assert.deepEqual(k("New codes:\n`AURA5` for 1 Permanent Aura (Expires in 3D)", "2026-12-01T00:00:00Z"), [["AURA5", "1 Permanent Aura", "2026-12-04T00:00:00.000Z", false]]);
});

test("Practical Basketball: mention channel di belakang kode, daftar hadiah berpoin, '(Valid until 11/4/26)', hadiah dalam kurung", () => {
  const k = (t, waktu = "2026-11-03T02:35:01Z") => kodeDariPengumuman(t, { asal: "Practical's Games #announcements", waktu }).kode.map((x) => [x.code, x.reward, x.endsAt]);
  assert.deepEqual(k("Code: **100KCCUPLS** <#1060071831622668358>"), [["100KCCUPLS", null, null]]);
  assert.deepEqual(k("Code: **100KLIKES**\n- 5,000 Coins\n- 25 Tickets\n- 5 Games of 2x Reputation\n- Basketballs Banner\n\nCode: **500KMEMBERS**\n- 5,000 Coins\n- Scheme Banner"),
    [["100KLIKES", "5,000 Coins, 25 Tickets, 5 Games of 2x Reputation, Basketballs Banner", null], ["500KMEMBERS", "5,000 Coins, Scheme Banner", null]]);
  assert.deepEqual(k("- Added code \"SORRYFORBUGS\" for **10,000 Coins** (Applied in new servers) (Valid until 11/4/26)\n- Leaving a Rec game will now result in a **Rec Ban**", "2026-11-01T14:04:08Z"),
    [["SORRYFORBUGS", "10,000 Coins", "2026-11-04T23:59:59.000Z"]]);
  assert.deepEqual(k("- Added **region priority** to all matchmaking modes\n- Added code **100M** (10K Coins, 50 Tickets, 3 2x Coin Tokens, and a free banner)\n\n- Fixed travel bug"),
    [["100M", "10K Coins, 50 Tickets, 3 2x Coin Tokens, and a free banner", null]]);
  assert.deepEqual(k("Code: **QUICKUPDATE** - 15,000 Coins"), [["QUICKUPDATE", "15,000 Coins", null]]);
  // Daftar berpoin di bawah kode yang menyebut kode lain bukan hadiah; kurung masa berlaku bukan hadiah.
  assert.deepEqual(k("Code: **ALPHA1**\n- Code: **BETA2**"), [["ALPHA1", null, null], ["BETA2", null, null]]);
  assert.deepEqual(k("Use code **XMAS26** (expires in 3 days)", "2026-12-01T00:00:00Z"), [["XMAS26", null, "2026-12-04T00:00:00.000Z"]]);
});

test("kode di tautan toko tak ikut terbaca di bawah kode aslinya (Whiteout Survival, 25 Des 2026)", () => {
  const t = "Merry Christmas, Chiefs!\n\nGift code: HappyXmas26\nValid until: December 30, 23:59 (UTC+0)\nRedemption page: https://wos-giftcode.centurygame.com/\n\n=============================\nJoin us on Discord: https://discord.gg/whiteoutsurvival\nOfficial Store:   https://store.centurygames.com/wos?code=636b53121e\n#whiteoutsurvival";
  const r = kodeDariPengumuman(t, { asal: "Whiteout Survival #social_media_feed", waktu: "2026-12-25T09:37:57Z" });
  assert.deepEqual(r.kode.map((k) => [k.code, k.endsAt]), [["HappyXmas26", "2026-12-30T23:59:59.000Z"]]);
});

test("kata 'code' di dalam TAUTAN (toko afiliasi WOS ?code=) bukan konteks kode — gambar tak dikirim ke OCR", () => {
  const t = "@here There is a new post on Facebook: https://www.facebook.com/photo.php?fbid=1161987093112088 Supreme Chief Party\n\nJoin us on Discord: https://discord.gg/whiteoutsurvival\nOfficial Store: https://store.centurygames.com/wos?code=636b53121e\n#whiteoutsurvival";
  const r = kodeDariPengumuman(t, { asal: "Whiteout Survival #📱social_media_feed" });
  assert.equal(r.konteks, false);
  assert.deepEqual(r.kode, []);
  // Teks yang benar-benar menyebut kode tetap konteks; kode di tautan penukaran resmi tetap terbaca.
  assert.equal(kodeDariPengumuman("New gift code below! https://example.com/x", { asal: "X #news" }).konteks, true);
  assert.deepEqual(kodeDariPengumuman("Claim now: https://wos-giftcode.centurygames.com/?code=WOSXMAS26", { asal: "X #news" }).kode.map((k) => k.code), ["WOSXMAS26"]);
});

// The Legend of Neverland Global (18 Des 2026) — format dari 42 pengumuman berkode di
// #important, #official-news, #event, #random-giveaway (Sep 2022–Nov 2026).
test("TLoN: format pengumuman kode The Legend of Neverland", () => {
  const k = (t, waktu = "2026-11-26T10:00:08Z") => kodeDariPengumuman(t, { asal: "The Legend of Neverland Global #random-giveaway", waktu }).kode.map((x) => [x.code, x.endsAt]);
  // "on" ganda di tanggal: "expire on on 31st December, 2026"
  assert.deepEqual(k("Gift Code: **GOBBLE26**\n\nNotes:\n1. The redeem code will expire on on 31st December, 2026. Remember to use it before then!"), [["GOBBLE26", "2026-12-31T23:59:59.000Z"]]);
  // "will be expired on 10th July" (tanpa tahun → tahun pengumuman)
  assert.deepEqual(k("Plus, here's a code for you:\n\n**BlackDye**\n\nThe code will be expired on 10th July. Please use it on time. Have a nice dye!", "2023-07-04T03:01:15Z"), [["BlackDye", "2023-07-10T23:59:59.000Z"]]);
  // ≤2 kata di depan "Gift Code", "for <siapa>" sebelum titik dua
  assert.deepEqual(k("🌸 S25 Flower Fairy Season Preview: Delphinium\n🎁 Preview Gift Code: **DELPHIN**"), [["DELPHIN", null]]);
  assert.deepEqual(k("🎁 Gift Code for All Adventurers: SUNRISE\nDon’t miss out—join the adventure and shine bright!"), [["SUNRISE", null]]);
  // Kode tebal membuka pesan, kalimat sesudahnya menyebut kode
  assert.deepEqual(k("**BLKWHT**\n\nWhite and black dye code for you."), [["BLKWHT", null]]);
  // Baris kode diawali emoji di bawah judul "redeem code:"
  assert.deepEqual(k("To celebrate this milestone, here's a special redeem code:\n🔑 SOFT4TH\n\n📌 Notes:\n1. The redeem code will expire on September 30, 2026, at 23:59.", "2026-08-23T16:00:03Z"), [["SOFT4TH", "2026-09-30T23:59:59.000Z"]]);
  // Kode bertanda tepat sesudah "code:" di ujung kalimat panjang
  assert.deepEqual(k("🎃 Get into the Halloween spirit with our special dye code: **DYEWISP** 🕸️\n\n📌 Notes:\n1. The redeem code will expire on 30th Nov, 2025.", "2025-10-09T06:35:02Z"), [["DYEWISP", "2025-11-30T23:59:59.000Z"]]);
  // Kalimat berkode diakhiri 👇 lalu kode; judul "**Note:**" sesudahnya BUKAN kode
  assert.deepEqual(k("Here's a little reward in form of a redeem code for all the inconveniences caused. 👇\n\n**Peak717**\n\n**Note:**\n1. The redeem code will expire on 20th July at 23:59.", "2023-07-17T04:15:36Z"), [["Peak717", "2023-07-20T23:59:59.000Z"]]);
  // Baris kode diawali 👉 sesudah kalimat berkode
  assert.deepEqual(k("Also, a redeem code for this season! 🌙\n👉 **TalesBND**\nUnlock the unknown – use the code and begin your tale beyond!\n📌Notes:\n1. The redeem code will expire on August 31st, 2025.", "2025-08-19T01:50:24Z"), [["TalesBND", "2025-08-31T23:59:59.000Z"]]);
  // Kode April Mop yang ditulis terbalik "(fake)" tidak dibaca
  assert.deepEqual(k("🔷 Gift Code: 1ꞀIЯ٩A (fake)\n\n📌 Notes:\n1. The redeem code will expire on 30th April, 2026.", "2026-04-01T13:42:10Z"), []);
});

test("TLoN Carnival Secret Code (Jul 2025): kalimat untuk World Chat, bukan kode redeem — tak dibaca", () => {
  // "Enter the secret code directly in the in-game World Chat to claim your rewards!" —
  // tiap hari satu kalimat ("TLON is incredibly fun!", berlaku 24 jam). Situs hanya
  // memuat kode Settings → Redeem Code, jadi pengumuman ini tak boleh menghasilkan kode.
  const k = (t) => kodeDariPengumuman(t, { asal: "The Legend of Neverland Global #random-giveaway", waktu: "2025-07-01T01:49:00Z" }).kode;
  assert.deepEqual(k("**Carnival Secret Code 1**\n\n2025/7/1 5:00 - 2025/7/2 4:59 (server time)   TLON is incredibly fun!"), []);
  assert.deepEqual(k("👇 Carnival Secret Code 6****\n\nLucky draws bring amazing surprises!\n\n👆 Secret Code valid date: 2025/7/6 5:00 - 2025/7/7 4:59 (server time)"), []);
  assert.deepEqual(k("⌨️ Enter the secret code directly in the in-game **World Chat** to claim your rewards! @everyone\n\nThere are 7 codes in total, remember to come back and check it daily till 7th of July! 🎁"), []);
});

test("Tears of Themis Snuggy Gifts (18 Des 2026): tweet EN/JP/KR ber-escape '\\:' terbaca kode, hadiah, masa berlaku", () => {
  const baca = (teks, asal) => {
    const t = teksPesan({ content: "", embeds: [{ description: teks }] });
    return kodeDariPengumuman(t, { asal, waktu: "2026-12-18T02:02:49Z" }).kode;
  };
  const akhir = "2027-01-17T14:59:59.000Z"; // 23:59 UTC+9
  assert.deepEqual(baca("Snuggy Gifts \\- Day 1\n\nDay 1\\: S\\-Chip ×80, Energy Drink Family Pack ×1, Stellin ×30,000\nRC\\: TQR1LHVMAJ\nValid until\\: 2027/1/17 23\\:59 \\(UTC\\+9\\)\nRedeem at\\: https\\://hoyo\\.link/QmWhE4cVY", "Tears of Themis Official Server #twitter-announcements"),
    [{ code: "TQR1LHVMAJ", reward: "S-Chip ×80, Energy Drink Family Pack ×1, Stellin ×30,000", endsAt: akhir }]);
  // JP/KR: kode & tanggal terbaca, hadiah beraksara Jepang/Korea tidak dipakai.
  assert.deepEqual(baca("暖冬のギフト・Day1\n\nDay1\\: ステラウェハ×80、体力剤・中×1、ステラコイン×30000\n交換コード\\: TQR1LHVMAJ\n期限\\: 2027年1月17日23\\:59\n交換へ\\: https\\://hoyo\\.link/QmWhE4cVY", "Tears of Themis Official Server #twitter-アナウンスメント"),
    [{ code: "TQR1LHVMAJ", reward: null, endsAt: akhir }]);
  assert.deepEqual(baca("따스한 겨울 선물·Day 1\n\nDay 1\\: 미림 칩×80, 에너지드링크 묶음×1, 미림 달러×30000\n리딤코드\\: TQR1LHVMAJ\n유효기간\\: 2027/1/17 23\\:59\\(한국시간\\)", "Tears of Themis Official Server #twitter-공지사항"),
    [{ code: "TQR1LHVMAJ", reward: null, endsAt: akhir }]);
});

test("deretan satu kode per baris tanpa label: yang tanpa angka ikut terbaca (Anime Crusaders X 18 Des 2026)", () => {
  const kode = (t) => kodeDariPengumuman(t, { asal: "Anime Crusaders X #announcements" }).kode.map((k) => k.code).sort();
  assert.deepEqual(
    kode("**CHRISTMAS2026**\n**CYBERPUNK**\n**iCEQUEEN**\n**CHRISTMASPARTY**\n\nRedeem the new codes for some juicy free rewards and enjoy the update !\n\n@everyone"),
    ["CHRISTMAS2026", "CHRISTMASPARTY", "CYBERPUNK", "iCEQUEEN"],
  );
  // Judul kapital & kata biasa di deretan yang terpisah baris kosong tak ikut.
  assert.deepEqual(kode("**BALANCE**\n**CHANGES**\n\nNew code: `FROSTY2026`"), ["FROSTY2026"]);
  assert.deepEqual(kode("**FROSTY2026**\nChristmas\nUpdate\n\nRedeem the new code!"), ["FROSTY2026"]);
});

test("Grimwilds: 'lasts 3 days' tepat sesudah kode = masa berlakunya, bukan hadiah; durasi barang lain diabaikan", () => {
  const k = (t, waktu = "2026-12-16T15:22:00Z") => kodeDariPengumuman(t, { asal: "Grimwilds #announcement", waktu }).kode.map((x) => [x.code, x.reward, x.endsAt]);
  assert.deepEqual(k("Code: 12KLIKES (lasts 3 days)\nNext code at 16K likes!"), [["12KLIKES", null, "2026-12-19T15:22:00.000Z"]]);
  assert.deepEqual(k("* Console fixes\nCode: 1MVISITS (lasts 4 days)\nHolding off some content", "2026-12-16T02:59:00Z"), [["1MVISITS", null, "2026-12-20T02:59:00.000Z"]]);
  assert.deepEqual(k("`20KLIKES` (only lasts 2 hours)\nuse the code above"), [["20KLIKES", null, "2026-12-16T17:22:00.000Z"]]);
  assert.deepEqual(k("Code: 5KLIKES\n(codes will start requiring a base level reached from now on)"), [["5KLIKES", null, null]]);
  assert.deepEqual(k("The maintenance will last 1 hour.\nCode: SUMMER24"), [["SUMMER24", null, null]]);
  assert.deepEqual(k("Code: SUMMER24 for 2x Luck (lasts 2 hours)"), [["SUMMER24", "2x Luck (lasts 2 hours)", null]]);
});

test("daftar kode dengan syarat level, hadiah berlabel, dan \"CODE - X\" (ketemu 20 Des 2026 di arsip pengumuman)", () => {
  const baca = (t, asal = "Anime Crusaders X #update-logs") => kodeDariPengumuman(t, { asal }).kode.map((k) => [k.code, k.reward]);
  assert.deepEqual(baca("   * General Bug Fixes\nCODES:\nSUNGODVSDRAGON | Level 10\nUPDATEISHERE | Level 5\nFREERRS | Level 5\n\nGame Link: https://www.roblox.com/games/1/X"), [["SUNGODVSDRAGON", null], ["UPDATEISHERE", null], ["FREERRS", null]]);
  assert.deepEqual(baca("CODES:\n\"SOULSOCIETY\" | Level 40\n\"HEDOAFUNNY\" | Level 15\n\"TPNE\" | Level 5").map(([k]) => k), ["SOULSOCIETY", "HEDOAFUNNY", "TPNE"]);
  assert.deepEqual(baca("CODES:\nLastBreath -> Rewards: 5 Rrs, 3 Perfect Stat Cubes\nDestruction -> Rewards: 5 Rrs, +750 Gems"), [["LastBreath", "5 Rrs, 3 Perfect Stat Cubes"], ["Destruction", "5 Rrs, +750 Gems"]]);
  assert.deepEqual(baca("UPDATE #19\n💰 NEW CODE\n   * CODE - HERO\n⚠️ LIMITED TIME!", "100 Days at Sea #updates").map(([k]) => k), ["HERO"]);
  // Baris fitur yang kebetulan memakai garis tegak bukan kode.
  assert.deepEqual(baca("NEW UPDATE\nSTARFALL | Level 10 unit\nUse the codes menu to redeem.").map(([k]) => k), []);
});

test("dua kode beserta hadiahnya dalam satu kalimat (Mechanic Legends, 22 Des 2026)", () => {
  const k = (t) => kodeDariPengumuman(t).kode.map((x) => [x.code, x.reward]);
  assert.deepEqual(k("Use the Code **CANDYCANE** for 2,500 Candy Canes, and also **TheBestGift** for ***$40,000 CASH!***"), [["CANDYCANE", "2,500 Candy Canes"], ["TheBestGift", "$40,000 CASH"]]);
  assert.deepEqual(k("Use code ABC123 for 500 Gems and 3 Spins for free"), [["ABC123", "500 Gems and 3 Spins for free"]]);
});

test("stempel Discord gaya baru <t:…:s> dibaca sebagai masa berlaku (Roll for Cars, 21 Des 2026)", () => {
  const teks = "1) **10KMEMBERS** - 5x Money Boost for 20 minutes  |  expires at: <t:1798482600:s>\n\n2) **ADVENT22** - 20 Minutes of Cash  |  expires at: <t:1798482600:S>";
  const { kode } = kodeDariPengumuman(teks, { asal: "Roll for Cars #codes", waktu: "2026-12-21T19:52:08Z" });
  assert.deepEqual(kode.map((k) => [k.code, k.endsAt]), [["10KMEMBERS", "2026-12-28T18:30:00.000Z"], ["ADVENT22", "2026-12-28T18:30:00.000Z"]]);
});

test("daftar kode berkolom tanggal: tiap kode dapat tanggalnya sendiri, yang fully claimed dibaca mati (Ascendia Online, 22 Des 2026)", () => {
  const teks = [
    "### 🟢・Limited-Time Codes", "-# **Dates are estimated. Codes may expire before the end of the day.**", "",
    "**`SMALLDELAY`** | <t:1798123080:D> | <t:1798123080:R>", "- 3x Drop Rate (30 Minutes)", "",
    "**`ANUBISFIX`** | <t:1798468680:D> | <t:1798468680:R>", "- 5 Race Spins, 5 Lineage Spins & 1 Blessing Spin",
    "### 🟢・No Expiration", "", "**`500CCU`** | No expiration", "- 10 Race, 10 Lineage & 3 Blessing Spins",
    "### 🟠・Fully Claimed", "", "**`MEGABOOST`** | 400/400 claimed", "- 3x Drop Rate & 3x Marks (1 Hour)", "",
    "**`MOVIENIGHT`** | 500/500 claimed", "- 3x Drop Rate (1 Hour)", "-# Last updated <t:1797951253:f>",
  ].join("\n");
  const r = kodeDariPengumuman(teks, { waktu: "2026-12-22T14:54:13Z" });
  assert.deepEqual(r.kode.map((k) => [k.code, k.endsAt]), [["SMALLDELAY", "2026-12-24T14:38:00.000Z"], ["ANUBISFIX", "2026-12-28T14:38:00.000Z"], ["500CCU", null]]);
  assert.deepEqual(r.mati, ["MEGABOOST", "MOVIENIGHT"]);
  // Kuota yang belum penuh tetap hidup, dan dua waktu yang berbeda (mulai | selesai) tak ditebak.
  const s = kodeDariPengumuman("Active codes\n**`WINTER26`** | 12/500 claimed\n**`FROST26`** | <t:1798123080:D> | <t:1798468680:D>", { waktu: "2026-12-22T14:54:13Z" });
  assert.deepEqual(s.mati ?? [], []);
  assert.deepEqual(s.kode.map((k) => [k.code, k.endsAt]), [["WINTER26", null], ["FROST26", null]]);
});

test("tanggal di bawah satu kode tak menempel ke kode di blok lain (papan Survive Dr Doom, 26 Des 2026)", () => {
  const w = "2026-12-26T02:30:09.359Z", asal = "Survive Dr. Doom #codes", akhir = "2026-12-26T05:00:00.000Z";
  const k = (t) => Object.fromEntries(kodeDariPengumuman(t, { asal, waktu: w }).kode.map((x) => [x.code, x.endsAt]));
  const good = "**`GOODLUCK`** — 5 Lucky Spins\n*ends <t:1798261200:R>*";
  const like = "**`12KLIKES`** — 3 Lucky Spins\n*like goal: 12,000 likes, ends at 14,000 likes*\n\n**`11KLIKES`** — 3 Lucky Spins\n*like goal: 11,000 likes, ends at 13,000 likes*";
  const papan = `<@&1579747315252592731> 🎉 We hit **12,000 likes**! New code: **\`12KLIKES\`** — 3 Lucky Spins\n🔑 ACTIVE CODES\n${good}\n\n${like}\n👍 Next like goal\n**13,000 likes** unlocks a new code. Like the game to get there!`;
  const benar = { GOODLUCK: akhir, "12KLIKES": null, "11KLIKES": null };
  assert.deepEqual(k(papan), benar);
  for (const [c, t] of Object.entries(benar)) assert.equal(tanggalBerlaku(papan, w, asal, [c]), t, `${c} (jalur kode dari AI)`);
  assert.deepEqual(kodeDariPengumuman(papan, { asal, waktu: w }).kode.map((x) => x.reward), ["3 Lucky Spins", "5 Lucky Spins", "3 Lucky Spins"]);
  assert.deepEqual(k(`ACTIVE CODES\n${like}\n\n${good}`), benar, "kode bertanggalnya ditaruh paling bawah");
  // Kode baru bertanggal, disusul daftar kode lama tanpa tanggal.
  assert.deepEqual(k("NEW CODE\nSNOW2026 - 5 Spins\nExpires <t:1798261200:f>\n\nOTHER CODES\nFOREVER10K - 10 Spins"), { SNOW2026: akhir, FOREVER10K: null });
  // Nama kode yang jadi bagian nama kode lain tidak ikut.
  assert.deepEqual(k("ACTIVE CODES\n12KLIKES - 5 Spins\nends <t:1798261200:R>\n\n2KLIKES - 3 Spins\nends at 4,000 likes"), { "12KLIKES": akhir, "2KLIKES": null });
  // Satu tanggal di ujung pesan tetap berlaku untuk semua kode.
  assert.deepEqual(k("NEW CODES\nSNOW2026 - 5 Spins\n\nFROST2026 - 3 Spins\nExpires <t:1798261200:f>"), { SNOW2026: akhir, FROST2026: akhir });
  assert.deepEqual(k("NEW CODES\nSNOW2026 - 5 Spins\nFROST2026 - 3 Spins\n\nAll codes expire <t:1798261200:f>"), { SNOW2026: akhir, FROST2026: akhir });
});

test("batas waktu tanpa kata expires: \"1 DAY ONLY\", \"(3 Day Limit)\", \"Code Limit: 3 Days\"", () => {
  const w = "2026-12-22T15:42:45.740Z", asal = "Shinobi Origins #codes";
  const k = (t) => Object.fromEntries(kodeDariPengumuman(t, { asal, waktu: w }).kode.map((x) => [x.code, x.endsAt]));
  const h = (n) => new Date(Date.parse(w) + n * 864e5).toISOString();
  // Shinobi Origins, 22 Des 2026: berlaku untuk keempat kodenya, juga saat ditanya satu per satu (jalur kode dari AI).
  const empat = "**9MVISITS - 35 SPINS AND 15 2X LUCK**\n**400KFAV - Reset Status**\n**50KLIKES - RESET SKILL TREE**\n**60KDC - 30 MINUTES 2X DROP AND XP**\n\n1 DAY ONLY.";
  assert.deepEqual(k(empat), { "9MVISITS": h(1), "400KFAV": h(1), "50KLIKES": h(1), "60KDC": h(1) });
  for (const c of ["9MVISITS", "400KFAV", "50KLIKES", "60KDC"]) assert.equal(tanggalBerlaku(empat, w, asal, [c]), h(1), c);
  // Ascendia Online
  assert.deepEqual(k("New Codes:\n\nSubscribeToiaMiLb (40 Race Spins; available for 3 days only)\nSmallDelay (3x Droprates; 30 minutes available for 3 days only)"), { SubscribeToiaMiLb: h(3), SmallDelay: h(3) });
  assert.deepEqual(k("1 New Code: GoatedCommunity (25 Lineage Spins)\nCode Limit: 3 Days"), { GoatedCommunity: h(3) });
  const beda = "Limited-Time Codes\nKELIKRBX — 3 Blessing Spins (3 Day Limit)\nSORRYFORRESTART — 2 Hours 3x Drop Rate (1 Day Limit)";
  assert.deepEqual(k(beda), { KELIKRBX: h(3), SORRYFORRESTART: h(1) });
  assert.equal(tanggalBerlaku(beda, w, asal, ["SORRYFORRESTART"]), h(1), "tanggal di baris kode lain bukan miliknya");
  assert.deepEqual(k("Use code PURPLEMOON for ONE DAY ONLY"), { PURPLEMOON: h(1) });
  // Tepat di bawah satu daftar: kode di daftar lain tak ikut berakhir.
  assert.deepEqual(k("NEW CODES\nFOREVER10K - 10 Spins\n\nQUICK20K - 20 Spins\n2 days only"), { FOREVER10K: null, QUICK20K: h(2) });
  // Yang berbatas waktu bukan kodenya.
  for (const t of ["Use code `XMAS2026` for 50 Spins!\n\nLimited banner\n3 days only", "XMAS2026 - 2x Luck (30 minutes only)", "Use code XMAS2026 for 2 hours of 2x Luck", "Use code `XMAS2026` for 50 Spins!\nClover Rivals: limited banner, 15 days only", "Use code `XMAS2026` for 50 Spins!\n\nThe bundle is on sale for 1 week only", "XMAS2026 - 50 Spins\nIn-game for 36 hours only: Santa outfit"])
    assert.deepEqual(k(t), { XMAS2026: null }, t);
});

test("masa berlaku: stempel Discord sesudah \"expires in\" terbaca, milik event tidak", async () => {
  const { kodeDariPengumuman } = await import("../src/discord-kode.mjs");
  const akhir = (teks) => kodeDariPengumuman(teks, "2026-12-25T16:43:08.283Z").kode.map((k) => [k.code, k.endsAt]);
  assert.deepEqual(akhir("FINE!\n\nUSE CODE\nYOU_ALREADY_GOT_25_LUCKY_SPINS\n\n\nEXPIRES in <t:1798217670:R>"), [["YOU_ALREADY_GOT_25_LUCKY_SPINS", "2026-12-25T16:54:30.000Z"]]);
  assert.deepEqual(akhir("Use code SNOWFALL26 for 2 spins!\nThe Christmas event ends in <t:1798779600:R>"), [["SNOWFALL26", null]]);
});

// Volleyball Legends, 29 Des 2026: hadiah dan batas waktunya sebaris, tepat di bawah kode dalam blok ```.
test("masa berlaku: '1 lucky style spin, EXPIRES <t:…>' tepat di bawah kodenya milik kode itu saja", async () => {
  const { kodeDariPengumuman, tanggalBerlaku } = await import("../src/discord-kode.mjs");
  const { bandingkan } = await import("../src/kode-ai.mjs");
  const waktu = "2026-12-29T17:42:28.834Z", asal = "Volleyball Legends #codes", T = "last one\n```\nLAST_ONE_I_SWEAR\n```\n1 lucky style spin, EXPIRES <t:1798611000:R>";
  const akhir = (teks) => kodeDariPengumuman(teks, { asal, waktu }).kode.map((k) => [k.code, k.endsAt]);
  assert.deepEqual(akhir(T), [["LAST_ONE_I_SWEAR", "2026-12-30T06:10:00.000Z"]]);
  // Dari channel tanpa kata "code" kodenya cuma terbaca AI: batas waktunya tetap ikut.
  const p = { id: "1", waktu, game: "volleyballlegends", platform: "roblox", channelAsal: "Volleyball Legends #sub-announcements", kode: [] };
  assert.deepEqual(bandingkan(p, { kode: ["LAST_ONE_I_SWEAR"], hadiah: { last_one_i_swear: "1 lucky style spin" }, mati: [], ragu: [], tinjau: { last_one_i_swear: "kode" } }, null, T).kode, [{ code: "LAST_ONE_I_SWEAR", reward: "1 lucky style spin", endsAt: "2026-12-30T06:10:00.000Z" }]);
  // Dua blok: kode yang tak menulis batas tak ikut mendapat batas tetangganya.
  const dua = "New codes!\n```\nPERTAMA_SPIN\n```\n1 lucky style spin, EXPIRES <t:1798611000:R>\n\n```\nKEDUA_SPIN\n```\n25 style spins";
  assert.deepEqual(akhir(dua), [["PERTAMA_SPIN", "2026-12-30T06:10:00.000Z"], ["KEDUA_SPIN", null]]);
  assert.equal(tanggalBerlaku(dua, waktu, asal, ["KEDUA_SPIN"]), null);
  // Yang berakhir bukan kodenya: hal lain di baris itu, atau terpisah baris kosong.
  for (const x of ["\n2 skins in the shop, expires <t:1798611000:R>", "\n\n2 days left, expires <t:1798611000:R>", "\nThe Santa hat expires <t:1798611000:R>"]) assert.deepEqual(akhir(`New code\n\`PERTAMA_SPIN\`${x}`), [["PERTAMA_SPIN", null]], x);
});
