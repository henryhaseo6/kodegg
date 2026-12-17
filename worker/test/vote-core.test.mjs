// Logika "Kode ini jalan?" (src/vote-core.mjs) di atas SQLite bawaan Node,
// dibungkus agar meniru API D1 (prepare().bind().run/all/first).
import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { pastikanSkema, hitung, ringkas, simpan, kodeAktif, statusSuara, sahGame, sahKode, sahDev, BATAS_PER_JAM, JENDELA_MS } from "../src/vote-core.mjs";

function d1() {
  const db = new DatabaseSync(":memory:");
  return {
    prepare(sql) {
      let args = [];
      const st = () => db.prepare(sql);
      const api = {
        bind: (...a) => ((args = a), api),
        run: async () => st().run(...args),
        all: async () => ({ results: st().all(...args) }),
        first: async () => st().get(...args) ?? null,
      };
      return api;
    },
  };
}

const DEV = (n) => `0000000${n}-aaaa-4bbb-8ccc-${String(n).padStart(12, "0")}`;
const NOW = Date.parse("2026-12-13T15:00:00Z");

test("validasi input", () => {
  assert.ok(sahGame("game/genshin-impact") && sahGame("roblox/blox-fruits"));
  assert.ok(!sahGame("../etc") && !sahGame("game/Genshin") && !sahGame("x/y"));
  assert.ok(sahKode("5YearSL2!") && sahKode("OUR8TH_EPIC"));
  assert.ok(!sahKode("ada spasi") && !sahKode("x") && !sahKode("<script>".repeat(6)) && !sahKode("<b>"));
  // batas 60 (KODE_MAKS): kode lelucon Evade 47 huruf lolos, 61 tidak
  assert.ok(sahKode("TrollgeTungTungEyelessBaldiBacteriaPacmanDefect") && !sahKode("a".repeat(61)));
  assert.ok(sahDev(DEV(1)) && !sahDev("bukan-uuid"));
});

test("kodeAktif dari indeks Cari Cepat: hanya kode aktif, path tanpa garis miring", () => {
  const s = kodeAktif({ g: [{ s: "game/genshin-impact/" }, { s: "roblox/blox-fruits/" }] }, { k: [["GSX", 0, 1], ["MATI", 0, 0], ["Farm!", 1, 1]] });
  assert.deepEqual([...s].sort(), ["game/genshin-impact|GSX", "roblox/blox-fruits|Farm!"]);
});

test("simpan & hitung: satu suara per perangkat, bisa diubah & dicabut", async () => {
  const db = d1();
  await pastikanSkema(db);
  const g = "game/genshin-impact";
  await simpan(db, { g, c: "GSX", v: 1, dev: DEV(1), ip: "a" }, { now: NOW });
  await simpan(db, { g, c: "GSX", v: 1, dev: DEV(2), ip: "b" }, { now: NOW });
  await simpan(db, { g, c: "GSX", v: -1, dev: DEV(3), ip: "c" }, { now: NOW });
  await simpan(db, { g, c: "GSX", v: 1, dev: DEV(1), ip: "a" }, { now: NOW }); // ulang → tetap 1 suara
  assert.deepEqual(await hitung(db, g, NOW), { GSX: [2, 1] });
  await simpan(db, { g, c: "GSX", v: -1, dev: DEV(1), ip: "a" }, { now: NOW }); // ganti pikiran
  assert.deepEqual(await hitung(db, g, NOW), { GSX: [1, 2] });
  await simpan(db, { g, c: "GSX", v: 0, dev: DEV(3), ip: "c" }, { now: NOW }); // cabut
  assert.deepEqual(await hitung(db, g, NOW), { GSX: [1, 1] });
});

test("hanya kode aktif yang boleh dinilai; input aneh ditolak", async () => {
  const db = d1();
  await pastikanSkema(db);
  const aktif = new Set(["game/genshin-impact|GSX"]);
  assert.equal((await simpan(db, { g: "game/genshin-impact", c: "PALSU", v: 1, dev: DEV(1), ip: "a" }, { aktif, now: NOW })).status, 404);
  assert.equal((await simpan(db, { g: "game/genshin-impact", c: "GSX", v: 5, dev: DEV(1), ip: "a" }, { aktif, now: NOW })).status, 400);
  assert.equal((await simpan(db, { g: "game/genshin-impact", c: "GSX", v: 1, dev: DEV(1), ip: "a" }, { aktif, now: NOW })).status, 200);
});

test("batas per jam per IP-hash", async () => {
  const db = d1();
  await pastikanSkema(db);
  for (let i = 0; i < BATAS_PER_JAM; i++) {
    const r = await simpan(db, { g: "roblox/blox-fruits", c: `KODE${i}`, v: 1, dev: DEV(1), ip: "spam" }, { now: NOW });
    assert.equal(r.status, 200);
  }
  assert.equal((await simpan(db, { g: "roblox/blox-fruits", c: "LAGI", v: 1, dev: DEV(1), ip: "spam" }, { now: NOW })).status, 429);
  // IP lain tetap bisa; IP yang sama boleh lagi sejam kemudian
  assert.equal((await simpan(db, { g: "roblox/blox-fruits", c: "LAGI", v: 1, dev: DEV(2), ip: "lain" }, { now: NOW })).status, 200);
  assert.equal((await simpan(db, { g: "roblox/blox-fruits", c: "LAGI2", v: 1, dev: DEV(1), ip: "spam" }, { now: NOW + 3601e3 })).status, 200);
});

test("hitungan hanya 7 hari terakhir", async () => {
  const db = d1();
  await pastikanSkema(db);
  await simpan(db, { g: "game/genshin-impact", c: "LAMA", v: 1, dev: DEV(1), ip: "a" }, { now: NOW - JENDELA_MS - 1000 });
  await simpan(db, { g: "game/genshin-impact", c: "BARU", v: 1, dev: DEV(1), ip: "a" }, { now: NOW });
  assert.deepEqual(await hitung(db, "game/genshin-impact", NOW), { BARU: [1, 0] });
});

test("statusSuara: gagal = ≥3 dari 5 suara terakhir, dari ≥2 jaringan; selain itu kapan terakhir jalan", () => {
  const s = (...vs) => vs.map(([v, ip, at]) => ({ v, ip, at })); // TERBARU DULU
  assert.equal(statusSuara([]), null);
  assert.equal(statusSuara(s([-1, "a", 9], [-1, "b", 8])), null); // 2 gagal belum cukup
  assert.deepEqual(statusSuara(s([-1, "a", 9], [-1, "b", 8], [-1, "c", 7])), { s: "gagal", n: 3, dari: 3 });
  // satu jaringan (satu orang, beberapa browser) tak cukup sendirian
  // …dan suara terbarunya ✕, jadi kartu juga tak boleh mengklaim "dikonfirmasi jalan"
  assert.equal(statusSuara(s([-1, "a", 9], [-1, "a", 8], [-1, "a", 7], [1, "x", 6])), null);
  assert.equal(statusSuara(s([-1, "a", 9], [1, "x", 6])), null, "satu ✕ terbaru menahan klaim jalan");
  assert.deepEqual(statusSuara(s([1, "y", 10], [-1, "a", 9], [1, "x", 6])), { s: "jalan", t: 10 });
  assert.deepEqual(statusSuara(s([-1, "a", 9], [-1, "a", 8], [-1, "b", 7], [1, "x", 6])), { s: "gagal", n: 3, dari: 4 });
  // gagal yang sudah tergeser keluar 5 suara terakhir tak dihitung
  assert.deepEqual(statusSuara(s([1, "p", 9], [1, "q", 8], [1, "r", 7], [-1, "a", 6], [-1, "b", 5], [-1, "c", 4])), { s: "jalan", t: 9 });
});

// Simulasi yang diminta (15 Des 2026): 7 hari, tiap hari 30 pemain bilang
// jalan, lalu di hari ke-7 kodenya mati dan pemain berikutnya bilang gagal.
// Aturan lama (total 7 hari: gagal ≥3 DAN > 2× jalan) baru bereaksi setelah
// >420 suara gagal; aturan baru setelah 3 suara gagal berturut-turut.
test("simulasi: 7 hari × 30 suara jalan, lalu kode mati di hari ke-7", async () => {
  const db = d1();
  await pastikanSkema(db);
  const g = "roblox/blox-fruits";
  const AWAL = NOW - 7 * 864e5 + 3600e3; // masih di dalam jendela 7 hari
  let n = 0;
  for (let hari = 0; hari < 7; hari++) {
    for (let i = 0; i < 30; i++) {
      n++;
      const at = AWAL + hari * 864e5 + i * 1800e3; // tersebar sepanjang hari
      await simpan(db, { g, c: "KODE", v: 1, dev: DEV(n), ip: `ip${n}` }, { now: at });
    }
  }
  const lihat = async (t) => (await ringkas(db, g, t));
  const tMati = AWAL + 6 * 864e5 + 15 * 3600e3; // hari ke-7 sore: kode mati
  let r = await lihat(tMati);
  assert.deepEqual(r.counts.KODE, [210, 0]);
  assert.equal(r.label.KODE.s, "jalan");

  // gagal #1 dan #2: belum cukup untuk label "gagal" — bisa saja salah tekan /
  // sudah pernah redeem. Tapi sejak 16 Des 2026 kartu juga tak lagi mengklaim
  // "dikonfirmasi jalan" selama suara terbarunya ✕: tak ada label sama sekali.
  await simpan(db, { g, c: "KODE", v: -1, dev: DEV(901), ip: "rumahA" }, { now: tMati + 60e3 });
  await simpan(db, { g, c: "KODE", v: -1, dev: DEV(902), ip: "rumahB" }, { now: tMati + 120e3 });
  r = await lihat(tMati + 130e3);
  assert.equal(r.label.KODE, undefined);

  // gagal #3 (jaringan ketiga) → langsung berlabel gagal, walau 210 bilang jalan
  await simpan(db, { g, c: "KODE", v: -1, dev: DEV(903), ip: "rumahC" }, { now: tMati + 180e3 });
  r = await lihat(tMati + 190e3);
  assert.deepEqual(r.counts.KODE, [210, 3]);
  assert.deepEqual(r.label.KODE, { s: "gagal", n: 3, dari: 5 });

  // ternyata masih jalan (mis. gangguan server game sebentar): 3 pemain
  // berikutnya bilang jalan → gagal tergeser keluar 5 suara terakhir, pulih
  for (const [k, t] of [[904, 240e3], [905, 300e3], [906, 360e3]]) {
    await simpan(db, { g, c: "KODE", v: 1, dev: DEV(k), ip: `ip${k}` }, { now: tMati + t });
  }
  r = await lihat(tMati + 370e3);
  assert.deepEqual(r.label.KODE, { s: "jalan", t: tMati + 360e3 });
});

test("simulasi: 3 'gagal' dari satu jaringan saja tak mencap kode mati", async () => {
  const db = d1();
  await pastikanSkema(db);
  const g = "roblox/blox-fruits";
  for (let i = 1; i <= 30; i++) await simpan(db, { g, c: "KODE", v: 1, dev: DEV(i), ip: `ip${i}` }, { now: NOW - i * 3600e3 });
  for (let i = 1; i <= 3; i++) await simpan(db, { g, c: "KODE", v: -1, dev: DEV(100 + i), ip: "wifi-sama" }, { now: NOW + i * 1000 });
  const r = await ringkas(db, g, NOW + 5000);
  // bukan "gagal" (satu jaringan), dan bukan "dikonfirmasi jalan" (suara terbaru ✕)
  assert.equal(r.label.KODE, undefined);
});

test("rinci ✕ 14 hari untuk kode berkuota: perangkat, jaringan, ✓ (hanya kode ber-✕)", async () => {
  const db = d1();
  await pastikanSkema(db);
  const g = "game/seven-deadly-sins-grand-cross";
  const ins = (c, dev, ip, v, at) => db.prepare(`INSERT INTO vote (g, c, dev, ip, v, at) VALUES (?, ?, ?, ?, ?, ?)`).bind(g, c, dev, ip, v, at).run();
  // 12 perangkat ✕ dari 10 jaringan (2 perangkat berbagi Wi-Fi), 3 ✓; sebagian berumur 10 hari
  for (let i = 0; i < 12; i++) await ins("7THJOURNEY", DEV(i), `ip${Math.min(i, 9)}`, -1, NOW - (i < 6 ? 10 : 1) * 864e5);
  for (let i = 12; i < 15; i++) await ins("7THJOURNEY", DEV(i), `ip${i}`, 1, NOW - 864e5);
  await ins("JALAN", DEV(20), "ipx", 1, NOW - 864e5);
  await ins("LAMA", DEV(21), "ipy", -1, NOW - 20 * 864e5); // di luar 14 hari
  const r = await ringkas(db, g, NOW);
  assert.deepEqual(r.rinci, { "7THJOURNEY": [12, 10, 3] });
  // Hitungan & label tetap jendela 7 hari: 6 ✕ + 3 ✓
  assert.deepEqual(r.counts["7THJOURNEY"], [3, 6]);
  assert.equal(r.counts.LAMA, undefined);
});
