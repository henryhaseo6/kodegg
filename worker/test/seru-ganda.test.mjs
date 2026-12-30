// Satu kode yang tertulis dua kali, sekali dengan tanda seru di ujung kalimat ("redeem 1MVISITAS!").
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { kodeDariPengumuman } from "../src/discord-kode.mjs";
import { kembaranTanpaSeru, tertulisTanpaSeru } from "../src/seru-ganda.mjs";
import { buangSeruGanda, susunKodeAi, terapkanHasil } from "../src/deskripsi-kode.mjs";
import { susunTerkini } from "../src/deskripsi-db.mjs";
import { bandingkan } from "../src/kode-ai.mjs";
import { catatPesan } from "../baca-discord.mjs";

// Deskripsi resmi Build a Moto Garage, 30 Des 2026 (dipotong ke baris yang memuat kodenya).
const MOTO = "🎁 Codes (phone › Shop): TALLERDEMOTOS · 1MVISITAS · NAVIDAD49. \n👥 Kryg Studio members only — KRYGSTUDIO · 150KMOTEROS.\n\n🆕 v1.39.1 · New freecam. One million visits: redeem 1MVISITAS!\n\n⭐ Add it to your Favorites so you can find your garage again.";
const baca = (t) => kodeDariPengumuman(t, { asal: "Roblox" }).kode;
const kode = (t) => baca(t).map((k) => k.code);

test("X dan X! di teks yang sama = satu kode, tanpa tanda seru", () => {
  assert.deepEqual(kode(MOTO).sort(), ["1MVISITAS", "NAVIDAD49", "TALLERDEMOTOS"]);
});

test("hadiah yang cuma tertulis di bentuk bertanda seru pindah ke kodenya", () => {
  const r = baca("Codes: 1MVISITAS · NAVIDAD49\nUse code 1MVISITAS! for 500 Coins");
  assert.deepEqual(r.filter((k) => /^1MV/.test(k.code)).map((k) => [k.code, k.reward]), [["1MVISITAS", "500 Coins"]]);
});

test("kode yang memang berakhiran tanda seru tetap terbaca", () => {
  // Survive Dr Doom: UPDATE5 di dalam UPDATE5-15MIN adalah kode lain, bukan UPDATE5! tanpa tanda seru.
  const doom = kode("CODES: MERRYHOLIDAYS, KRAMPUS, LATVERIA, UPDATE5!, UPDATE5-15MIN, 2.5KLIKES");
  assert.ok(doom.includes("UPDATE5!") && doom.includes("UPDATE5-15MIN"), doom.join());
  assert.deepEqual(kode("CODES: 20KLIKES!"), ["20KLIKES!"]);
  // Kata yang sama di kalimat biasa tak terbaca sebagai kode, jadi tak membuang kodenya.
  assert.deepEqual(kode("UPDATE5 is out now, enjoy the new maps\nNew code: `UPDATE5!`"), ["UPDATE5!"]);
});

test("tertulisTanpaSeru: kata utuh saja; kembaranTanpaSeru: harus terbaca DAN tertulis", () => {
  for (const t of ["a 1MV.", "1MV, x", "**1MV**", "(1MV)"]) assert.equal(tertulisTanpaSeru(t, "1MV"), true, t);
  for (const t of ["1MV!", "1MV-15MIN", "X-1MV", "1MV2", "1MV_A", "1MV！", ""]) assert.equal(tertulisTanpaSeru(t, "1MV"), false, t);
  assert.equal(kembaranTanpaSeru("1MV!", ["1MV", "1MV!"], "1MV lalu 1MV!"), "1MV");
  assert.equal(kembaranTanpaSeru("1MV!", ["1MV", "1MV!"], "cuma 1MV!"), null);
  assert.equal(kembaranTanpaSeru("1MV!", ["1MV!"], "1MV lalu 1MV!"), null);
  assert.equal(kembaranTanpaSeru("1MV", ["1MV"], "1MV"), null);
});

test("jalur Discord: pengumuman, Forward di kotak-masuk, dan hasil baca AI", () => {
  const m = { id: "1", timestamp: "2026-12-30T01:00:00Z", content: MOTO, author: { username: "Game #announcements" } };
  const ganda = (p) => [...p.kode, ...(p.ragu ?? [])].map((k) => k.code).filter((k) => /^1MV/.test(k));
  assert.deepEqual(ganda(catatPesan(m, new Map())), ["1MVISITAS"]);
  assert.deepEqual(ganda(catatPesan({ ...m, content: "New codes: 1MVISITAS · NAVIDAD49\n1MVISITAS!", masuk: { cara: "forward", yakin: true } }, new Map())), ["1MVISITAS"]);
  const ai = { kode: ["1MVISITAS!", "1MVISITAS"], mati: [], ragu: [], tinjau: { "1mvisitas": "kode" } };
  assert.deepEqual(bandingkan({ id: "1", game: "x", kode: [] }, ai, new Map(), MOTO).kode.map((k) => k.code), ["1MVISITAS"]);
  assert.deepEqual(bandingkan({ id: "1", game: "x", kode: [] }, { ...ai, kode: ["1MVISITAS!"] }, new Map(), "Code: 1MVISITAS!").kode.map((k) => k.code), ["1MVISITAS!"]);
});

const T0 = "2026-12-29T21:01:48.955Z", now = "2026-12-30T05:00:00Z";
const simpan = (teks, entri, kodeAi = {}) => terapkanHasil({ masukan: [{ game: "g", sidik: "s", ...entri }], terkini: { g: { teks, sidik: "s", sejak: T0 } }, kodeAi, now }).kodeAi.hasil.g;

test("hasil AI deskripsi: X! dibuang, juga kalau AI menaruh X di ragu", () => {
  const h = simpan(MOTO, { kode: ["TALLERDEMOTOS", "1MVISITAS", "1MVISITAS!"] });
  assert.deepEqual(h.kode.map((k) => k.kode), ["TALLERDEMOTOS", "1MVISITAS"]);
  assert.equal(h.hapus, undefined);
  const r = simpan(MOTO, { kode: ["TALLERDEMOTOS", { kode: "1MVISITAS!", hadiah: "One million visits" }], ragu: ["1MVISITAS"] });
  assert.deepEqual(r.kode.map((k) => [k.kode, k.hadiah]), [["TALLERDEMOTOS", undefined], ["1MVISITAS", "One million visits"]]);
  assert.equal(r.ragu, undefined);
});

test("hasil AI deskripsi: kode bertanda seru asli tak tersentuh", () => {
  const a = simpan("CODES: 20KLIKES!", { kode: ["20KLIKES!"], ragu: ["20KLIKES"] });
  assert.deepEqual([a.kode.map((k) => k.kode), a.ragu], [["20KLIKES!"], ["20KLIKES"]]);
  const b = simpan("UPDATE5 is out now, enjoy the new maps\nNew code: `UPDATE5!`", { kode: ["UPDATE5!"], ragu: ["UPDATE5"] });
  assert.deepEqual(b.kode.map((k) => k.kode), ["UPDATE5!"]);
});

const k = (kode, x = {}) => ({ kode, sejak: T0, ...x });
test("yang terlanjur tersimpan dibuang dari kode dan hapus, tanpa masuk arsip", () => {
  const versi = () => [{ sidik: "s", teks: MOTO }, { sidik: "s2", teks: "Codes: NAVIDAD49" }];
  const a = buangSeruGanda({ hasil: { g: { sidik: "s", kode: [k("1MVISITAS"), k("1MVISITAS!", { hadiah: "1 Coin" })], hapus: [k("LAMA")] } } }, versi);
  assert.deepEqual(a.kodeAi.hasil.g, { sidik: "s", kode: [k("1MVISITAS", { hadiah: "1 Coin" })], hapus: [k("LAMA")] });
  assert.deepEqual(a.buang, [{ game: "g", kode: "1MVISITAS!" }]);
  // Deskripsinya sudah berganti dan versi lama terlanjur diarsipkan: cuma kode aslinya yang tinggal di arsip.
  const b = buangSeruGanda({ hasil: { g: { sidik: "s2", kode: [k("NAVIDAD49")], hapus: [k("1MVISITAS"), k("1MVISITAS!")] } } }, versi);
  assert.deepEqual(b.kodeAi.hasil.g.hapus.map((x) => x.kode), ["1MVISITAS"]);
  // Pengembang mengganti deskripsinya sesudah dibersihkan → arsip memuat satu kode.
  const c = terapkanHasil({ masukan: [{ game: "g", sidik: "s2", kode: ["NAVIDAD49"] }], terkini: { g: { teks: "Codes: NAVIDAD49", sidik: "s2", sejak: now } }, kodeAi: a.kodeAi, now }).kodeAi.hasil.g;
  assert.deepEqual(c.hapus.map((x) => x.kode).sort(), ["1MVISITAS", "LAMA"]);
});

test("pembersihan tak menyentuh kode yang cuma ada dengan tanda seru, dan tak membaca riwayat tanpa perlu", () => {
  const h = { g: { sidik: "s", kode: [k("UPDATE5!"), k("UPDATE5-15MIN")] } };
  assert.deepEqual(buangSeruGanda({ hasil: h }, () => assert.fail("riwayat tak perlu dibaca")), { kodeAi: { v: 1, hasil: h }, buang: [] });
  const j = { g: { sidik: "s", kode: [k("RELEASE!"), k("RELEASE")] } };
  assert.deepEqual(buangSeruGanda({ hasil: j }, () => [{ sidik: "s", teks: "CODE: RELEASE!" }]).buang, []);
});

test("baca-deskripsi-api --jalan membersihkan data tersimpan walau deskripsinya sudah berganti, tanpa API", () => {
  const data = mkdtempSync(join(tmpdir(), "kodegg-seru-")), dir = join(data, "roblox-deskripsi");
  mkdirSync(dir);
  writeFileSync(join(dir, "terkini.json"), susunTerkini({ g: { teks: "Codes: NAVIDAD49", sidik: "s2", sejak: now } }));
  writeFileSync(join(dir, "riwayat-2026-12.jsonl"), JSON.stringify({ game: "g", at: T0, sidik: "s", sidikLama: null, teks: MOTO }) + "\n");
  writeFileSync(join(dir, "kode-ai.json"), susunKodeAi({ hasil: { g: { sidik: "s", kode: [k("1MVISITAS"), k("1MVISITAS!")] } } }));
  const env = { ...process.env, KODEGG_DATA: data, GITHUB_ENV: join(data, "env") };
  delete env.ANTHROPIC_API_KEY;
  execFileSync(process.execPath, [fileURLToPath(new URL("../baca-deskripsi-api.mjs", import.meta.url)), "--jalan"], { env });
  assert.deepEqual(JSON.parse(readFileSync(join(dir, "kode-ai.json"), "utf8")).hasil.g.kode.map((x) => x.kode), ["1MVISITAS"]);
  assert.match(readFileSync(join(data, "env"), "utf8"), /DESKRIPSI_BARU=1/);
});
