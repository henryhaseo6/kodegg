import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { ringkasHalaman, samakanKode, benarBaru, jumlahAktif, pembacaHalaman } from "../video/halaman-game.mjs";
import { pilihTampil } from "../video/urutan-kode.mjs";

const now = Date.now();
const jamLalu = (h) => new Date(now - h * 3600e3).toISOString();
const kode = (d) => d.map((c) => c.code);

// Data mini berbentuk asli: satu game, sumber RoCodes/Den + feed Discord resmi.
const folder = mkdtempSync(join(tmpdir(), "halaman-"));
const den = (code, x = {}) => ({ game: "asc", code, source: "Roblox Den", sources: ["Roblox Den"], reward: null, date: null, verified: false, firstSeenAt: jamLalu(5), fetchedAt: jamLalu(0), ...x });
writeFileSync(join(folder, "roblox-codes.json"), JSON.stringify({
  updatedAt: jamLalu(0), games: { asc: { name: "Asc", slug: "asc-online" } }, archive: [{ game: "asc", code: "LAMAMATI", status: "expired", expiredAt: jamLalu(400) }],
  active: [
    den("SmallDelay", { reward: "Likely rewards: 3 Drop Rate" }), den("SUBS"), den("HABIS"),
    den("TYPOCODE", { denSejak: jamLalu(1), firstSeenAt: jamLalu(1) }), den("RAGU", { srcCheck: true }),
  ],
}));
mkdirSync(join(folder, "roblox-deskripsi"));
for (const [f, isi] of [["kode-ai.json", { hasil: {} }], ["terkini.json", { game: {} }]]) writeFileSync(join(folder, "roblox-deskripsi", f), JSON.stringify(isi));
writeFileSync(join(folder, "discord-feed.json"), JSON.stringify({ pesan: [
  { game: "asc", platform: "roblox", server: "Asc", waktu: jamLalu(30), url: "https://discord.com/channels/1/2/3", cuplikan: "", kode: [{ code: "HABIS", reward: "1 Spin", endsAt: jamLalu(2) }] },
  { game: "asc", platform: "roblox", server: "Asc", waktu: jamLalu(20), url: "https://discord.com/channels/1/2/4", cuplikan: "", kode: [{ code: "SmallDelay", reward: "3x Drop Rate (30 Minutes)", endsAt: jamLalu(-30) }, { code: "SUBS", reward: "40 Race Spins" }, { code: "WINTERGIFT5", reward: "5 Spins" }] },
] }));
process.env.KODEGG_ROBLOX = join(folder, "roblox-codes.json");
const hal = await (await pembacaHalaman(folder))("asc-online");

test("hadiah, masa berlaku, dan jumlah kode video sama dengan halaman game", () => {
  assert.deepEqual(kode(hal.tampil).sort(), ["SUBS", "SmallDelay", "TYPOCODE", "WINTERGIFT5"]);
  assert.equal(hal.jumlah, 4); // HABIS mati menurut developer, RAGU berbadge CEK DULU
  const hasil = samakanKode([{ code: "SmallDelay", reward: "Likely rewards: 3 Drop Rate", sejak: jamLalu(20) }, { code: "SUBS", reward: "" }, { code: "HABIS", reward: "" }, { code: "RAGU" }], hal);
  assert.deepEqual(hasil.map((c) => [c.code, c.reward, !!c.resmi]), [["SmallDelay", "3x Drop Rate (30 Minutes)", true], ["SUBS", "40 Race Spins", true]]);
  assert.equal(hasil[0].endsAt, jamLalu(-30));
  assert.equal(hasil[0].sejak, jamLalu(20)); // pengaman video dobel (sudahTercakup) tetap terbawa
});

test("kode yang belum ada di halaman tetap ikut dan dihitung; kode arsip dibuang", () => {
  const hasil = samakanKode([{ code: "KOMUNITAS", reward: "1 Gem" }, { code: "lamamati" }], hal);
  assert.deepEqual(hasil, [{ code: "KOMUNITAS", reward: "1 Gem" }]);
  assert.equal(jumlahAktif(hasil, hal), 5);
  assert.equal(jumlahAktif([{ code: "SUBS" }], hal), 4);
});

test("game tanpa halaman → null, supaya video jatuh ke data sumber", async () => {
  assert.equal(await (await pembacaHalaman(folder))("tak-ada"), null);
});

test("pemicu yang cuma dari Den mengalah pada kode resmi baru, tapi tetap tampil (LOVEYOUGUYS, 23 Des)", () => {
  const typo = hal.cari("TYPOCODE").kode;
  assert.equal(typo.lemah, true);
  const resmi = Array.from({ length: 9 }, (_, i) => ({ code: `RESMI${i}`, resmi: true, date: jamLalu(10 + i) }));
  const hasil = kode(pilihTampil([typo, ...resmi], [], { max: 8, pemicu: (c) => c.code === "TYPOCODE" }));
  assert.deepEqual(hasil, ["RESMI0", "RESMI1", "RESMI2", "RESMI3", "RESMI4", "RESMI5", "RESMI6", "TYPOCODE"]);
  // Tanpa kode resmi baru: pemicunya paling depan seperti biasa.
  assert.equal(pilihTampil([typo, { code: "LAIN", date: jamLalu(0.5) }], resmi, { max: 8, pemicu: (c) => c.code === "TYPOCODE" })[0].code, "TYPOCODE");
  // Pemicu resmi tetap di atas kode resmi lain yang lebih baru.
  assert.equal(pilihTampil([{ code: "PICU", resmi: true, date: jamLalu(40) }, ...resmi], [], { max: 8, pemicu: (c) => c.code === "PICU" })[0].code, "PICU");
});

test("kode lama yang diumumkan ulang bukan kode baru, kecuali ia pemicunya", () => {
  const d = [{ code: "500CCU", date: jamLalu(200) }, { code: "BARU", date: jamLalu(3) }, { code: "TAKTAHU" }, { code: "PICU", date: jamLalu(300) }];
  assert.deepEqual(kode(benarBaru(d, (c) => c.code === "PICU", now)), ["BARU", "TAKTAHU", "PICU"]);
});

test("ejaan developer dipakai, ejaan sumber ikut ditandai; huruf besar/kecil persis menang", () => {
  const h = ringkasHalaman({ resmi: [{ code: "Update60Part4", altCode: "Update60P4", reward: "10 Gems" }], lain: [{ code: "FARM", reward: "a", sources: ["RoCodes.gg"] }, { code: "Farm", reward: "b", sources: ["RoCodes.gg"] }, { code: "KUOTA", cekKuota: true, srcCheck: true }], archive: [] }, () => 0);
  assert.deepEqual(samakanKode([{ code: "Update60P4", reward: "" }], h).map((c) => [c.code, c.ejaan, c.reward]), [["Update60Part4", "Update60P4", "10 Gems"]]);
  assert.deepEqual(samakanKode([{ code: "Farm" }, { code: "FARM" }], h).map((c) => [c.code, c.reward]), [["Farm", "b"], ["FARM", "a"]]);
  assert.deepEqual([h.jumlah, kode(h.tampil)], [4, ["Update60Part4", "FARM", "Farm"]]); // MUNGKIN HABIS dihitung, tak dipajang
  assert.equal(ringkasHalaman(null, () => 0), null);
});

// Fungsinya kini async. Pemanggil tanpa `await` tak melempar apa pun: buildBacklog(...).length
// menjadi undefined dan borongan susulan berhenti diam-diam.
test("semua pemanggil pembentuk kandidat memakai await", () => {
  const src = readFileSync(new URL("../make-videos.mjs", import.meta.url), "utf8");
  const baris = src.split("\n").filter((b) => /\b(buildCandidates|buildOnDemand|buildBacklog|wawasanUntuk|halaman)\(/.test(b) && !/^\s*(\/\/|\*)|async function/.test(b));
  assert.ok(baris.length >= 8, `cuma ${baris.length} pemanggil ditemukan`);
  for (const b of baris) assert.match(b, /await (\(await )?(buildCandidates|buildOnDemand|buildBacklog|wawasanUntuk|halaman)\(/, b.trim());
});
