#!/usr/bin/env node
// Alat baris-perintah antrean baca AI untuk deskripsi game Roblox.
// Dipakai jadwal Claude Code (sementara) dan kelak oleh pemanggil Claude API.
// Cara kerja & aturan baca untuk AI: worker/AI-DESKRIPSI.md.
//
//   node worker/deskripsi-ai.mjs status
//   node worker/deskripsi-ai.mjs ambil [--maks N] [--bagian i/n] --keluar <berkas.json>
//   node worker/deskripsi-ai.mjs simpan <hasil.json> [--oleh "label pembaca"]
//
// `ambil` menulis antrean ke berkas (bukan layar) supaya teks deskripsi yang
// panjang tak membanjiri keluaran. `simpan` memeriksa tiap kode (wajib muncul
// persis di deskripsi versi yang dibaca) lalu menulis data/roblox-deskripsi/
// kode-ai.json — satu-satunya berkas yang ditulis alat ini.

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { bacaTerkini, DIR_DESKRIPSI } from "./src/deskripsi-db.mjs";
import { antrean, bagian, terapkanHasil, susunKodeAi } from "./src/deskripsi-kode.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const DATA = process.env.KODEGG_DATA ?? resolve(HERE, "data");
const KODE_AI = resolve(DIR_DESKRIPSI(DATA), "kode-ai.json");

const argv = process.argv.slice(2);
const perintah = argv[0];
const opsi = (nama) => {
  const i = argv.indexOf(`--${nama}`);
  return i >= 0 ? argv[i + 1] : undefined;
};
const bacaJson = (p, cadangan) => {
  try { return JSON.parse(readFileSync(p, "utf8")); } catch { return cadangan; }
};

const terkini = await bacaTerkini(DATA);
const kodeAi = bacaJson(KODE_AI, { v: 1, hasil: {} });

if (perintah === "status") {
  const q = antrean(terkini, kodeAi);
  const h = Object.values(kodeAi.hasil ?? {});
  console.log(JSON.stringify({
    gameTercatat: Object.keys(terkini).length,
    sudahDibaca: h.length,
    antrean: q.length,
    gameBerkode: h.filter((x) => x.kode?.length).length,
    totalKode: h.reduce((n, x) => n + (x.kode?.length ?? 0), 0),
  }, null, 1));
} else if (perintah === "ambil") {
  const keluar = opsi("keluar");
  if (!keluar) throw new Error("--keluar <berkas.json> wajib");
  const maks = Number(opsi("maks")) || Infinity;
  const [i, n] = String(opsi("bagian") ?? "1/1").split("/").map(Number);
  const nama = bacaJson(resolve(DATA, "roblox-codes.json"), { games: {} }).games ?? {};
  const q = bagian(antrean(terkini, kodeAi), i, n).slice(0, maks);
  const isi = q.map((x) => ({ game: x.game, nama: nama[x.game]?.name ?? null, sidik: x.sidik, teks: x.teks }));
  writeFileSync(keluar, JSON.stringify(isi, null, 1));
  console.log(`${isi.length} deskripsi ditulis ke ${keluar}`);
} else if (perintah === "simpan") {
  const berkas = argv[1];
  if (!berkas || !existsSync(berkas)) throw new Error("simpan <hasil.json> — berkas tak ditemukan");
  const masukan = JSON.parse(readFileSync(berkas, "utf8"));
  const probe = bacaJson(resolve(DATA, "desc-probe.json"), null);
  const r = terapkanHasil({ masukan, terkini, kodeAi, probe, now: new Date().toISOString(), oleh: opsi("oleh") ?? "ai" });
  writeFileSync(KODE_AI, susunKodeAi(r.kodeAi));
  console.log(`tersimpan: ${r.game} game dibaca · ${r.diterima} kode diterima · ${r.ditolak.length} ditolak · ${r.dilewati.length} dilewati`);
  for (const t of r.ditolak.slice(0, 30)) console.log(`  ✕ ${t.game}: ${JSON.stringify(t.kode)} (${t.jenis}) — ${t.alasan}`);
  for (const t of r.dilewati.slice(0, 30)) console.log(`  ↷ ${t.game}: ${t.alasan}`);
} else {
  console.log("perintah: status | ambil --keluar <berkas> [--maks N] [--bagian i/n] | simpan <hasil.json> [--oleh label]");
  process.exitCode = 1;
}
