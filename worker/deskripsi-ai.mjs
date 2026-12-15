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
// kode-ai.json, dan — bila ada kode baru — menambahkan laporannya ke
// laporan-YYYY-MM.md. Hanya dua berkas itu yang ditulis alat ini.

import { readFileSync, writeFileSync, appendFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { bacaTerkini, DIR_DESKRIPSI } from "./src/deskripsi-db.mjs";
import { bacaRoblox } from "./src/roblox-store.mjs";
import { antrean, bagian, terapkanHasil, susunKodeAi, munculUtuh, golongkanKode } from "./src/deskripsi-kode.mjs";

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

  // LAPORAN KODE BARU: kode yang baru ditemukan di deskripsi putaran ini, plus
  // statusnya di data kita — supaya pemilik situs bisa memantau tanpa membuka
  // berkas apa pun. Juga ditambahkan ke laporan-YYYY-MM.md (riwayat temuan).
  if (r.temuan.length) {
    const rb = bacaRoblox(DATA);
    const aktifPer = {}, arsipPer = {};
    for (const c of rb.active ?? []) (aktifPer[c.game] ??= []).push(c.code);
    for (const c of rb.archive ?? []) (arsipPer[c.game] ??= []).push(c.code);
    // Golongan yang sama dengan yang dipakai situs (lihat golongkanKode).
    const status = (g, k) => {
      const { jenis, cocok } = golongkanKode(k, aktifPer[g], arsipPer[g]);
      return {
        aktif: "sudah aktif di situs",
        "ejaan-aktif": `ejaan lain dari kode aktif ${cocok} (tampil sebagai ejaan lain)`,
        arsip: "ada di ARSIP (expired) — tidak tampil",
        "ejaan-arsip": `mirip kode ARSIP ${cocok}, ejaan beda — tampil sebagai kode deskripsi`,
        baru: "BELUM ADA di data kita — tampil sebagai kode deskripsi",
      }[jenis];
    };
    const baris = r.temuan.map(({ game, kode }) => {
      const g = rb.games?.[game] ?? {};
      // Baris konteks: utamakan baris yang menyebut kodenya UTUH dan tampak
      // seperti pengumuman kode (dikutip, atau ada kata code/use/redeem) —
      // "X" di AURA X juga muncul di "This is AURA X.", yang bukan konteksnya.
      const semua = (terkini[game]?.teks ?? "").split(/\r?\n/).filter((l) => munculUtuh(l, kode));
      const kutip = (l) => /["'“”‘’*`]/.test(l.slice(Math.max(0, l.indexOf(kode) - 2), l.indexOf(kode) + kode.length + 2));
      const konteks = (semua.find((l) => kutip(l) || /code|use|redeem|c[oó]digo|kode/i.test(l)) ?? semua[0] ?? "").trim().slice(0, 120);
      return `- **${kode}** · ${g.name ?? game} (${g.players ?? 0} pemain) · ${status(game, kode)}\n  \`${konteks.replace(/`/g, "'")}\``;
    });
    const judul = `## ${new Date().toISOString().slice(0, 16).replace("T", " ")} UTC — ${r.temuan.length} kode baru dari deskripsi (${opsi("oleh") ?? "ai"})`;
    console.log(`\nLAPORAN KODE BARU\n${judul}\n${baris.join("\n")}`);
    appendFileSync(resolve(DIR_DESKRIPSI(DATA), `laporan-${new Date().toISOString().slice(0, 7)}.md`), `${judul}\n${baris.join("\n")}\n\n`);
  } else console.log("\nLAPORAN KODE BARU: tidak ada kode baru di putaran ini.");
} else {
  console.log("perintah: status | ambil --keluar <berkas> [--maks N] [--bagian i/n] | simpan <hasil.json> [--oleh label]");
  process.exitCode = 1;
}
