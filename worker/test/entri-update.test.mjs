// Entri halaman Update yang ditulis API: pagar fakta, melengkapi entri lama, dan tak pernah menyentuh tulisan tangan.
import test from "node:test";
import assert from "node:assert/strict";
import { bahanEntri, BUTIR_MAKS, hanyaKode, namaAsing, periksaEntri, PETUNJUK_ENTRI, rapi, selamatkan, SKEMA_ENTRI, takaranKonteks, tulisEntri } from "../src/entri-update.mjs";

const TEKS = "WINTER UPDATE is out! New map: Frozen Harbor. Yeti Boss spawns every 30 minutes and drops the Ice Rod. Event runs until 8 January 2027. Fixed trading bugs.";
const E = (x = {}) => ({
  dari: ["1"], lanjutan: "", jenis: "update", besar: true, judul_id: "WINTER UPDATE", judul_en: "WINTER UPDATE",
  isi_id: "Frozen Harbor jadi map baru, dan Yeti Boss muncul di sana.", isi_en: "Frozen Harbor is the new map, and the Yeti Boss spawns there.",
  rincian: [{ id: "Yeti Boss: muncul setiap 30 menit dan bisa drop Ice Rod", en: "Yeti Boss: spawns every 30 minutes and can drop the Ice Rod" }, { id: "Event: sampai 8 Januari 2027", en: "Event: until 8 January 2027" }],
  sampai: "2027-01-08", istilah: ["Frozen Harbor", "Yeti Boss", "Ice Rod"], ...x,
});
const P = (id, teks = TEKS, menit = 0) => ({ id, game: "x", waktu: new Date(Date.parse("2026-12-20T10:00:00Z") + menit * 6e4).toISOString(), url: `https://discord.com/channels/1/2/${id}`, teks, sidik: `s${id}` });
/** Claude palsu: tiap panggilan mengambil jawaban berikutnya; permintaannya dicatat. */
const palsu = (...jawaban) => {
  const minta = [];
  return { minta, messages: { create: async (o) => { minta.push(JSON.parse(o.messages[0].content)); const j = jawaban.shift(); return j === null ? { stop_reason: "refusal", content: [], usage: {} } : { stop_reason: "end_turn", usage: { input_tokens: 10, output_tokens: 5 }, content: [{ type: "text", text: JSON.stringify({ entri: j }) }] }; } } };
};
const jalan = (client, x = {}) => tulisEntri(client, { model: "m", game: "x", nama: "Game X", pesan: [P("1")], ...x });

test("entri yang benar lolos, rinciannya sama panjang di dua bahasa", () => {
  const c = periksaEntri(E(), TEKS);
  assert.ok(c.ok, c.alasan);
  assert.equal(c.isi.rincian.id.length, c.isi.rincian.en.length);
  assert.equal(c.isi.besar, true);
  assert.equal(periksaEntri(E({ jenis: "jadwal" }), TEKS).isi.besar, undefined, "jadwal tak pernah besar");
  assert.equal(periksaEntri(E({ isi_id: "Frozen Harbor — map baru dengan Yeti Boss." }), TEKS).isi.isi.id, "Frozen Harbor, map baru dengan Yeti Boss.");
});

test("fakta yang tak ada di pengumuman ditolak, juga di dalam poin", () => {
  const tolak = (x, pola, opsi) => { const c = periksaEntri(E(x), TEKS, opsi); assert.equal(c.ok, false, JSON.stringify(x)); assert.match(c.alasan, pola); };
  const satu = (id, en) => ({ rincian: [{ id, en }] });
  tolak(satu("Yeti Boss: muncul setiap 45 menit", "Yeti Boss: spawns every 45 minutes"), /angka 45/);
  tolak(satu("Drop: Ice Rod dan Frost Crown", "Drops: the Ice Rod and Frost Crown"), /nama "Frost"/);
  tolak(satu("Yeti Boss: muncul besok", "Yeti Boss: spawns tomorrow"), /waktu relatif/);
  tolak(satu("Boss baru tanpa label", "A new boss with no label"), /tanpa label/);
  tolak(satu("Kode: pakai YETI30", "Code: use YETI30"), /YETI30|angka 30|nama/, { kode: ["YETI30"] });
  tolak({ rincian: Array.from({ length: BUTIR_MAKS + 1 }, () => ({ id: "Map: Frozen Harbor", en: "Map: Frozen Harbor" })) }, /lebih dari/);
  tolak({ isi_id: "Pelabuhan Beku jadi map baru.", isi_en: "Frozen Harbor is the new map." }, /diterjemahkan/);
  tolak({ judul_id: "A".repeat(61) }, /judul/);
});

test("angka dari kata: five bosses = 5, a new SECRET = 1; yang benar-benar tak ada tetap ditolak", () => {
  const T = `${TEKS} 8 new Christmas fish and a new SECRET have arrived! Five bosses join the Frozen Harbor.`, satu = (id, en) => periksaEntri(E({ rincian: [{ id, en }] }), T);
  assert.ok(satu("Ikan: 8 ikan dan 1 SECRET baru", "Fish: 8 fish and 1 new SECRET").ok);
  assert.ok(satu("Boss: 5 boss baru", "Bosses: 5 new bosses").ok);
  assert.match(satu("Boss: 6 boss baru", "Bosses: 6 new bosses").alasan, /angka 6/);
  assert.match(satu("Peluang: 1 dari 100 untuk Ice Rod", "Odds: 1 in 100 for the Ice Rod").alasan, /angka 1/);
  assert.match(satu("Boss: 1 Yeti Boss setiap 30 menit", "Boss: 1 Yeti Boss every 30 minutes").alasan, /angka 1/, "tak ada \"a Yeti Boss\" di teksnya");
});

test("satu poin yang salah tak lagi menghilangkan seluruh update", async () => {
  const salah = E({ rincian: [...E().rincian, { id: "Drop: Frost Crown 3%", en: "Drops: Frost Crown 3%" }] });
  const r = await jalan(palsu([salah], [salah]));
  assert.equal(r.update.length, 1); assert.equal(r.update[0].rincian.id.length, 2); assert.equal(r.update[0].rincian.en.length, 2);
  assert.deepEqual([r.gagal.length, r.dibaca["1"]], [0, "s1"]);
  assert.match(r.ditahan[0], /1 poin dibuang/);
  // Percobaan keduanya tak terjawab → hasil pertamanya yang diselamatkan.
  const t = await jalan(palsu([salah], null));
  assert.deepEqual([t.update.length, t.gagal.length], [1, 0]);
  // Judul atau kalimat intinya yang salah → tetap diserahkan ke ringkasan singkat.
  assert.equal(selamatkan(E({ isi_id: "Frozen Harbor punya 99 boss.", isi_en: "Frozen Harbor has 99 bosses." }), TEKS).ok, false);
});

test("judul dirapikan; susunan istilah boleh ikut bahasa Indonesia; pesan yang cuma kode dilewati", () => {
  assert.equal(periksaEntri(E({ judul_id: "WINTER UPDATE IS LIVE!", judul_en: "WINTER UPDATE!" }), TEKS).isi.judul.id, "WINTER UPDATE");
  const x = { isi_id: "Event 5x berhenti sesudah update.", isi_en: "The 5x event stops after the update.", rincian: [], istilah: ["5x event"] };
  assert.ok(periksaEntri(E(x), `${TEKS} The 5x event will stop after the update.`).ok);
  const k = new Map([["pixelmas", "aktif"], ["rush", "arsip"]]);
  assert.ok(hanyaKode("PIXELMAS - 50K gems, 15,000 ORE. LEVEL REQ: 25", k) && hanyaKode("New Code: RUSH!", k));
  assert.ok(!hanyaKode("Added Monarch Race; Rebalanced Floor 3", k) && !hanyaKode(`PIXELMAS UPDATE ${"x".repeat(220)}`, k) && !hanyaKode("PIXELMAS", undefined));
});

test("nama: awal kalimat, bentuk jamak, dan bulan bukan nama asing", () => {
  assert.equal(namaAsing("Defeat the Yeti Boss. Ice Rods drop in January", "yeti boss ice rod"), null);
  assert.equal(namaAsing("Beat Krampus near the Grotto", "krampus"), "Grotto");
});

test("ditolak pagar → dicoba sekali lagi dengan alasannya; tetap gagal → diserahkan ke ringkasan singkat", async () => {
  const salah = E({ isi_en: "Frozen Harbor is the new map for 99 players." });
  const a = palsu([salah], [E()]), r = await jalan(a);
  assert.match(a.minta[1].perbaiki, /angka 99/);
  assert.deepEqual([r.update.length, r.gagal.length, r.dibaca], [1, 0, { 1: "s1" }]);
  const b = await jalan(palsu([salah], [salah]));
  assert.deepEqual([b.update.length, b.gagal.map((p) => p.id), b.dibaca], [0, ["1"], {}]);
  const c = await jalan(palsu(null));
  assert.deepEqual([c.update.length, c.gagal.length, c.dibaca], [0, 1, {}], "tak terjawab → tak dianggap sudah dibaca");
});

test("beberapa pesan jadi satu entri; yang tak layak dianggap sudah dibaca; kode dari pembaca kode", async () => {
  const pesan = [P("1"), P("2", "Hotfix: the Yeti Boss no longer despawns.", 20), P("3", "Vote for the next map!", 30)];
  const r = await jalan(palsu([E({ dari: ["1", "2"] })]), { pesan, kode: { 2: ["SORRY1"] } });
  assert.deepEqual([r.update.length, r.update[0].id, r.update[0].waktu, r.update[0].kode, r.update[0].url], [1, "1", pesan[0].waktu, ["SORRY1"], pesan[0].url]);
  assert.deepEqual(Object.keys(r.dibaca), ["1", "2", "3"]);
  const d = await jalan(palsu([E({ dari: ["1", "1", "99"] }), E({ dari: ["1"] })]));
  assert.equal(d.update.length, 1, "satu pesan tak dipakai dua entri, dan ID karangan diabaikan");
});

test("pesan susulan melengkapi entri bot: ID, tanggal, dan fakta lamanya tetap", async () => {
  const lama = { id: "9", waktu: "2026-12-19T00:00:00.000Z", url: "https://www.roblox.com/events/9", jenis: "event", besar: true, sampai: "2027-01-08", kode: ["AWAL1"], judul: { id: "WINTER UPDATE", en: "WINTER UPDATE" }, isi: { id: "Hadiah 250 Coins.", en: "A gift of 250 Coins." } };
  const r = await jalan(palsu([E({ lanjutan: "9", besar: false, sampai: "", rincian: [{ id: "Hadiah: 250 Coins", en: "Gift: 250 Coins" }] })]), { bot: [lama] });
  const [u] = r.update;
  assert.deepEqual([u.id, u.waktu, u.besar, u.sampai, u.kode, u.url], ["9", lama.waktu, true, "2027-01-08", ["AWAL1"], "https://discord.com/channels/1/2/1"]);
  const x = await jalan(palsu([E({ lanjutan: "id-karangan" })]));
  assert.equal(x.update[0].id, "1", "lanjutan ke entri yang tak ada → entri baru");
});

test("konteks channel: boleh jadi sumber nama, tidak boleh jadi sumber angka", async () => {
  const p = { ...P("1", "It's back! Sorry for the wait."), sebelumnya: [{ waktu: "w", teks: "Ironworks is closed for repairs. Boss has 5000 health." }], terkait: [{ waktu: "w", teks: "Ironworks is a map" }] };
  const e = (en, id) => E({ judul_id: "Ironworks dibuka lagi", judul_en: "Ironworks is open again", isi_id: id, isi_en: en, rincian: [], sampai: "", istilah: ["Ironworks"] });
  const a = palsu([e("Ironworks can be played again.", "Ironworks bisa dimainkan lagi.")]), r = await jalan(a, { pesan: [p] });
  assert.equal(r.update[0].judul.en, "Ironworks is open again");
  assert.deepEqual(Object.keys(a.minta[0].pesan[0]), ["id", "waktu", "teks", "sebelumnya", "terkait"]);
  const basi = e("Ironworks is back, and its boss has 5000 health.", "Ironworks kembali, dan boss-nya punya 5000 health.");
  const b = palsu([basi], [basi]), s = await jalan(b, { pesan: [p] });
  assert.match(b.minta[1].perbaiki, /angka 5000 tak ada di pengumuman/);
  assert.equal(s.update.length, 0);
});

test("tulisan tangan ikut sebagai pembanding tanpa ID, jadi tak bisa dijadikan sasaran", () => {
  const tangan = [{ waktu: "2026-12-19T12:00:00Z", id: ["A", "a"], en: ["A", "a"], rincian: { id: ["X: y"], en: ["X: y"] }, besar: true }];
  const bot = [{ id: "5", waktu: "2026-12-20T01:00:00Z", judul: { id: "B" }, isi: { id: "b" } }, { id: "4", waktu: "2026-12-18T01:00:00Z", judul: { id: "C" }, isi: { id: "c" } }];
  const b = bahanEntri({ bot, tangan, pesan: [P("1")], nama: "Game X" });
  assert.deepEqual(b.tercatat.map((t) => [t.id, t.judul]), [["5", "B"], [undefined, "A"]], "entri bot yang sudah tercakup tulisan tangan tak ikut");
  assert.equal(b.contoh.length, 1);
  assert.deepEqual(Object.keys(b.pesan[0]), ["id", "waktu", "teks"]);
});

test("pengumuman diedit: entrinya sendiri ditandai, ditulis ulang di tempat yang sama", async () => {
  const lama = { id: "1", waktu: P("1").waktu, url: "https://discord.com/x", jenis: "update", judul: { id: "Boss", en: "Boss" }, isi: { id: "Punya 500 health.", en: "Has 500 health." } }, lain = { ...lama, id: "7" };
  const a = palsu([E({ lanjutan: "1", judul_id: "Boss", judul_en: "Boss", isi_id: "Punya 700 health.", isi_en: "Has 700 health.", rincian: [], sampai: "", istilah: [] })]);
  const r = await jalan(a, { bot: [lama, lain], pesan: [P("1", "The boss now has 700 health after the edit")] });
  assert.deepEqual(a.minta[0].tercatat.map((t) => [t.id, t.diedit ?? false]).sort(), [["1", true], ["7", false]]);
  assert.deepEqual([r.update.length, r.update[0].id, r.update[0].isi.en], [1, "1", "Has 700 health."]);
});

test("petunjuk & skema sejalan", () => {
  const k = SKEMA_ENTRI.properties.entri.items;
  assert.deepEqual(Object.keys(k.properties).sort(), [...k.required].sort());
  assert.ok(!k.properties.jenis.enum.includes("lain"));
  assert.ok(PETUNJUK_ENTRI.includes(`sampai ${BUTIR_MAKS} poin`));
});

test("hemat: petunjuk lewat cache, token cache ikut dihitung biayanya", async () => {
  const minta = [], client = { messages: { create: async (o) => { minta.push(o); return { content: [{ type: "text", text: '{"entri":[]}' }], usage: { input_tokens: 1000, output_tokens: 10, cache_read_input_tokens: 4000 } }; } } };
  const r = await jalan(client, { model: "claude-sonnet-5-5" });
  assert.equal(minta[0].system[0].text, PETUNJUK_ENTRI);
  assert.equal(minta[0].system[0].cache_control.ttl, "1h");
  assert.ok(Math.abs(r.masuk - 1200) < 1e-9);
});

test("hemat: poin entri lama cuma dibawa kalau masih bisa dilengkapi; contoh gaya tetap dua", () => {
  const hari = (n) => new Date(Date.parse("2026-12-20T09:00:00Z") - n * 864e5).toISOString(), r = { id: ["a: b"], en: ["a: b"] };
  const bot = [["7", 1], ["6", 4], ["5", 13], ["4", 20]].map(([id, n]) => ({ id, waktu: hari(n), jenis: "update", judul: { id: `B${id}`, en: "B" }, isi: { id: "i", en: "i" }, rincian: r }));
  const tangan = [30, 40].map((n) => ({ waktu: hari(n), id: [`T${n}`, "i"], en: ["T", "i"], rincian: r }));
  const b = bahanEntri({ nama: "X", pesan: [P("9")], bot, tangan, terjadwal: [], catatan: [] });
  assert.deepEqual(b.tercatat.map((t) => [t.judul, !!t.rincian]), [["B7", true], ["B6", true], ["B5", true], ["B4", false], ["T30", false], ["T40", false]], "bot > 14 hari dan redaksi lama tinggal judul + inti");
  assert.equal(b.contoh.length, 2);
  const lama = bahanEntri({ nama: "X", pesan: [{ ...P("4"), diedit: true }], bot, tangan: [], terjadwal: [], catatan: [] });
  assert.ok(lama.tercatat.find((t) => t.id === "4").rincian, "entri yang pesannya diedit selalu lengkap");
});

test("hemat: pesan panjang dapat sedikit konteks chat, pesan pendek tetap lengkap", () => {
  assert.deepEqual(takaranKonteks("it's back"), { maks: 5, huruf: 350, terkait: 3 });
  assert.deepEqual(takaranKonteks("x".repeat(600)), { maks: 3, huruf: 250, terkait: 0 });
  assert.deepEqual(takaranKonteks(null), { maks: 5, huruf: 350, terkait: 3 });
});

test("tanda rentang tetap rentang, tanda hubung sebagai tanda baca jadi koma", () => {
  for (const [a, b] of [["Rebirths 6–10", "Rebirths 6-10"], ["Lv5–Lv10", "Lv5-Lv10"], ["50%—100%", "50%-100%"], ["10:00 – 12:00", "10:00 - 12:00"], ["December 27, 2026 – January 5, 2027", "December 27, 2026 - January 5, 2027"],
    ["Update 5 — 3 new maps", "Update 5, 3 new maps"], ["Season 3 – New map", "Season 3, New map"], ["Frozen Harbor—new", "Frozen Harbor, new"]]) assert.equal(rapi(a), b);
  const p = periksaEntri(E({ judul_id: "Rebirth 6–10", judul_en: "Rebirths 6–10", isi_id: "Rebirth 6–10 lebih mudah.", isi_en: "Rebirths 6–10 are easier.", rincian: [], sampai: "", istilah: [] }), "Rebirths 6–10 are easier now");
  assert.deepEqual([p.ok, p.isi?.judul.id, p.isi?.isi.en], [true, "Rebirth 6-10", "Rebirths 6-10 are easier."]);
});

test("angka ribuan di versi Indonesia memakai titik, desimal dan versi Inggrisnya tetap", async () => {
  const { ribuanId } = await import("../src/update-resmi.mjs");
  for (const [id, en, harap] of [
    ["龍 (x250) di 4,000 spin", "龍 (x250) at 4,000 spins", "龍 (x250) di 4.000 spin"],
    ["harga hingga $220,000, loadout", "priced up to $220,000, loadout", "harga hingga $220.000, loadout"],
    ["total 1,250,000 dan 1,234.5 poin.", "1,250,000 in total and 1,234.5 points.", "total 1.250.000 dan 1.234,5 poin."],
    ["cooldown 1,125 detik, peluang 0,004%", "a 1.125 second cooldown, 0.004% chance", "cooldown 1,125 detik, peluang 0,004%"],
    ["sudah 10.000 coins, wave 5, 100 musuh", "10,000 coins, wave 5, 100 enemies", "sudah 10.000 coins, wave 5, 100 musuh"],
  ]) assert.equal(ribuanId(id, en), harap);
  const teks = "GRADES UPDATE\n- New pity step at 4,000 spins\n- 25,000 coins for every player";
  const e = { jenis: "update", besar: false, judul_id: "GRADES UPDATE", judul_en: "GRADES UPDATE", isi_id: "Semua pemain mendapat 25,000 coins.", isi_en: "Every player gets 25,000 coins.",
    rincian: [{ id: "Pity: tahap baru di 4,000 spins", en: "Pity: a new step at 4,000 spins" }], sampai: "", istilah: [] };
  const c = periksaEntri(e, teks);
  assert.equal(c.ok, true, c.alasan);
  assert.deepEqual([c.isi.isi.id, c.isi.rincian.id[0]], ["Semua pemain mendapat 25.000 coins.", "Pity: tahap baru di 4.000 spins"]);
  assert.deepEqual([c.isi.isi.en, c.isi.rincian.en[0]], [e.isi_en, e.rincian[0].en]);
});
