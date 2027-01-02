import test from "node:test";
import assert from "node:assert/strict";
import { buangSalahCatat } from "../src/salah-catat.mjs";
import { shapeCode } from "../src/sources/rocodes.mjs";
import { mergeWithPrevious } from "../src/archive.mjs";
import { RIWAYAT_ULTRAW } from "../src/riwayat-ultraw.mjs";
import { pesanManual } from "../src/pengumuman-manual.mjs";

test("kata langkah redeem & kode game lain dibuang hanya di gamenya sendiri", () => {
  const d = [
    { game: "tlon", code: "Launch" }, { game: "tlon", code: "HALLOWEEN2026" }, { game: "afkj", code: "HALLOWEEN2026", reward: "Diamonds ×500" },
    { game: "tlon", code: "SUNNCARN", reward: "celebrate with us" }, { game: "isekai", code: "Paste" },
  ];
  assert.deepEqual(buangSalahCatat(d), [
    { game: "afkj", code: "HALLOWEEN2026", reward: "Diamonds ×500" },
    { game: "tlon", code: "SUNNCARN", reward: null },
  ]);
});

test("kode Infinity Nikki yang tersasar ke Honkai: Star Rail dibuang, yang di gamenya sendiri tetap", () => {
  const d = [{ game: "hsr", code: "TogetherUnderMoon" }, { game: "nikki", code: "TOGETHERUNDERMOON" }, { game: "hsr", code: "STARRAILGIFT" }];
  assert.deepEqual(buangSalahCatat(d).map((c) => `${c.game}:${c.code}`), ["nikki:TOGETHERUNDERMOON", "hsr:STARRAILGIFT"]);
});

test("salinan kode NTE yang angka depannya hilang dibuang, kode aslinya tetap", () => {
  const d = [{ game: "nte", code: "04980102FKGOVNS" }, { game: "nte", code: "504980102FKGOVNS" }];
  assert.deepEqual(buangSalahCatat(d).map((c) => c.code), ["504980102FKGOVNS"]);
});

test("kode diskon tiket expo dibuang dari Dandy's World, kode gamenya tetap", () => {
  const d = [{ game: "dandy-s-world", code: "DANDY", reward: "$10 Off 3-Day Badge" }, { game: "dandy-s-world", code: "QoM" }, { game: "lain", code: "DANDY" }];
  assert.deepEqual(buangSalahCatat(d).map((c) => `${c.game}:${c.code}`), ["dandy-s-world:QoM", "lain:DANDY"]);
});

test("arsip tanpa tanggal mati mendapat masa berlaku dari pengumuman developer; tanggal yang disaksikan tak ditimpa", () => {
  const now = "2026-12-18T20:00:00.000Z";
  const resmi = (code) => ({ game: "tlon", code, endsAt: "2022-12-31T23:59:59Z", expiredAt: "2022-12-31T23:59:59Z", expiredBy: "sumber", reward: "X ×1" });
  const prev = { active: [], archive: [
    { game: "tlon", code: "BlackCat", firstSeenAt: "2026-12-16T10:02:42Z", expiredAt: "2026-12-16T11:04:02Z", expiredBy: "hilang" },
    { game: "tlon", code: "Lama", firstSeenAt: "2026-08-01T00:00:00Z", expiredAt: "2026-09-01T00:00:00Z", expiredBy: "hilang" },
  ] };
  const { archive } = mergeWithPrevious([], [resmi("BlackCat"), resmi("Lama")], prev, new Set(), now, { ci: true });
  const t = Object.fromEntries(archive.map((x) => [x.code, x]));
  assert.equal(t.BlackCat.expiredAt, "2022-12-31T23:59:59Z");
  assert.equal(t.BlackCat.reward, "X ×1");
  assert.equal(t.Lama.expiredAt, "2026-09-01T00:00:00Z");
});

test("kode game lain dari studio yang sama dibuang apa pun hurufnya, dan tak pernah menabrak kode resminya sendiri", () => {
  const d = [
    { game: "restaurant-tycoon-3", code: "builder26" }, { game: "restaurant-tycoon-3", code: "BIKERIDE" }, { game: "restaurant-tycoon-3", code: "strikeapose" },
    { game: "restaurant-tycoon-2", code: "HORSE2026" }, { game: "restaurant-tycoon-2", code: "christmasmiracle" }, { game: "restaurant-tycoon-3", code: "ChristmasMiracle" },
  ];
  assert.deepEqual(buangSalahCatat(d).map((c) => `${c.game}:${c.code}`), ["restaurant-tycoon-3:strikeapose", "restaurant-tycoon-2:christmasmiracle"]);
  const resmi = RIWAYAT_ULTRAW.flatMap((p) => p.kode.map((k) => ({ game: p.game, code: k.code })));
  assert.equal(buangSalahCatat(resmi).length, resmi.length);
});

test("durasi boost di hadiah tidak terbaca sebagai masa berlaku kode", () => {
  assert.deepEqual(pesanManual(RIWAYAT_ULTRAW).filter((p) => p.kode.some((k) => k.endsAt) || p.kuota || p.semuaLamaMati), []);
});

test("tulisan tombol \"Copy\" yang ikut tersalin: dibuang kalau kode aslinya dikenal, dirapikan kalau belum", () => {
  const aktif = [{ game: "adoptme", code: "PROUDFROGCopy" }, { game: "x", code: "BARUCopy", reward: "10 Gems" }, { game: "x", code: "COPY" }, { game: "x", code: "Copy" }, { game: "x", code: "SNEAKYCOPY" }];
  const arsip = [{ game: "adoptme", code: "proudfrog" }, { game: "lain", code: "BARU" }];
  assert.deepEqual(buangSalahCatat(aktif, arsip).map((c) => c.code), ["BARU", "COPY", "Copy", "SNEAKYCOPY"]);
  assert.equal(buangSalahCatat(aktif, arsip)[0].reward, "10 Gems");
  assert.deepEqual(buangSalahCatat([{ game: "x", code: "ACopy" }, { game: "x", code: "A" }]).map((c) => c.code), ["A"]);
});

test("label \"NEW\" yang ikut tersimpan di Roblox Den: dibuang dari kodenya, ejaan asli yang berakhiran NEW tetap", () => {
  const den = (code, lain = {}) => ({ game: "drag-an-egg", code, source: "Roblox Den", sources: ["Roblox Den"], ...lain });
  const d = [den("CHRONOREX NEW", { firstSeenAt: "2027-01-02T05:02:16.888Z" }), den("2MIL NEW"), den("COSMETICSNEW"), den("NEW"), den("WORLD2 NEW"), den("BRAND NEW", { sources: ["RoCodes.gg", "Roblox Den"] })];
  const bersih = buangSalahCatat(d, [den("world2")]);
  assert.deepEqual(bersih.map((c) => c.code), ["CHRONOREX", "2MIL", "COSMETICSNEW", "NEW", "BRAND NEW"]);
  assert.equal(bersih[0].firstSeenAt, "2027-01-02T05:02:16.888Z");
  // Entri lama dan yang baru ditarik bertemu di ejaan yang sama.
  assert.deepEqual(buangSalahCatat([den("CHRONOREX NEW"), den("CHRONOREX")]).map((c) => c.code), ["CHRONOREX"]);
  // Tanpa keterangan sumber: tak disentuh.
  assert.deepEqual(buangSalahCatat([{ game: "x", code: "A NEW" }]).map((c) => c.code), ["A NEW"]);
});

test("Mobile Legends: hadiah milik Adventure dikosongkan tanpa membuang kodenya, dan kode AFK Journey yang nyasar dibuang", () => {
  const h = "1000 Diamonds and ten Miracle Summon Scrolls";
  const d = [{ game: "mlbb", code: "se237hey1", reward: h }, { game: "mlbb", code: "ada", reward: "100 Diamonds" }, { game: "lain", code: "x", reward: h }, { game: "mlbb", code: "E8BESLBQZLZUD" }, { game: "afkj", code: "E8BESLBQZLZUD" }];
  assert.deepEqual(buangSalahCatat(d).map((c) => [c.game, c.code, c.reward ?? null]), [["mlbb", "se237hey1", null], ["mlbb", "ada", "100 Diamonds"], ["lain", "x", h], ["afkj", "E8BESLBQZLZUD", null]]);
});

test("Huss Valley: kode dari halaman Escape Huss Valley dan halaman Den lama dibuang, kode gamenya sendiri tetap", () => {
  const k = (code, ...url) => ({ game: "escape-huss-valley", code, sourceUrls: Object.fromEntries(url.map((u, i) => [i, u])) });
  const d = [
    k("LARP", "https://rocodes.gg/codes/escape-huss-valley"), k("RACES", "https://robloxden.com/game-codes/escape-huss-valley"),
    k("500LIKES", "https://robloxden.com/game-codes/huss-valley"), k("CANDY", "https://rocodes.gg/codes/huss-valley"),
    k("ITSGYMTIME", "https://robloxden.com/game-codes/huss-valley-3v9n"), k("HUSSMASS"),
    // Dicatat juga halaman yang benar → tetap; halaman yang sama di game lain → tak disentuh.
    k("HUSSYORK", "https://robloxden.com/game-codes/huss-valley", "https://rocodes.gg/codes/huss-valley"),
    { ...k("LARP", "https://rocodes.gg/codes/escape-huss-valley"), game: "escape-huss" },
  ];
  assert.deepEqual(buangSalahCatat(d).map((c) => `${c.game}:${c.code}`), ["escape-huss-valley:CANDY", "escape-huss-valley:ITSGYMTIME", "escape-huss-valley:HUSSMASS", "escape-huss-valley:HUSSYORK", "escape-huss:LARP"]);
});

test("KINGLOUIE (kode Jungle Life) dibuang dari Ocean Life, tetap ada di Jungle Life", () => {
  const d = [{ game: "ocean-life", code: "KINGLOUIE" }, { game: "ocean-life", code: "KingLouie" }, { game: "ocean-life", code: "RELEASE" }, { game: "jungle-life", code: "KINGLOUIE" }];
  assert.deepEqual(buangSalahCatat(d).map((c) => `${c.game}:${c.code}`), ["ocean-life:RELEASE", "jungle-life:KINGLOUIE"]);
});

test("RoCodes: hadiah yang ikut terketik di kolom kode dipisah, kode bertanda strip dibiarkan", () => {
  const b = (key, reward = "Slayers 2 rewards") => { const { code, reward: h } = shapeCode({ key, reward }); return [code, h]; };
  assert.deepEqual(b("WINTERCUSTOM -5 Customization Tickets"), ["WINTERCUSTOM", "5 Customization Tickets"]);
  assert.deepEqual(b("WINTERBREATHING -Breathing reset", null), ["WINTERBREATHING", "Breathing reset"]);
  assert.deepEqual(b("WINTERSPINS -100 Spins", "100 Spins"), ["WINTERSPINS", "100 Spins"]);
  for (const k of ["CaSe - SeNSiTive", "fe5a9e17-4c3f-4e3d-b86f-a63f224b1965", "update is NOW", "HAPPY-NEW-YEAR"]) assert.deepEqual(b(k, "X"), [k, "X"]);
  const kartu = (code) => ({ game: "slayers-2", code });
  assert.deepEqual(buangSalahCatat([kartu("WINTERCUSTOM -5 Customization Tickets"), kartu("WINTERCUSTOM")]).map((c) => c.code), ["WINTERCUSTOM"]);
});
