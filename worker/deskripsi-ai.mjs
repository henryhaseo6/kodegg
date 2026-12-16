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
// kode-ai.json, lalu mencetak LAPORAN RINCI putaran itu dan menambahkannya ke
// laporan-YYYY-MM.md. Hanya dua berkas itu yang ditulis alat ini.

import { readFileSync, writeFileSync, appendFileSync, existsSync, readdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { bacaTerkini, DIR_DESKRIPSI } from "./src/deskripsi-db.mjs";
import { bacaRoblox } from "./src/roblox-store.mjs";
import { antrean, bagian, terapkanHasil, susunKodeAi, golongkanKode, bedaBaris, kodeMirip } from "./src/deskripsi-kode.mjs";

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

// Versi deskripsi sebelumnya (untuk "apa yang berubah"): riwayat-*.jsonl memuat
// setiap versi beserta sidik versi sebelumnya.
function petaRiwayat() {
  const dir = DIR_DESKRIPSI(DATA);
  const teksPer = new Map(); // `${game}\u0000${sidik}` → teks
  const lamaPer = new Map(); // `${game}\u0000${sidik}` → sidikLama
  let berkas = [];
  try { berkas = readdirSync(dir).filter((f) => /^riwayat-\d{4}-\d{2}\.jsonl$/.test(f)).sort(); } catch { /* belum ada */ }
  for (const f of berkas) {
    for (const baris of readFileSync(resolve(dir, f), "utf8").split("\n")) {
      if (!baris.trim()) continue;
      try {
        const v = JSON.parse(baris);
        teksPer.set(`${v.game}\u0000${v.sidik}`, v.teks);
        lamaPer.set(`${v.game}\u0000${v.sidik}`, v.sidikLama ?? null);
      } catch { /* baris rusak dilewati */ }
    }
  }
  return { teksPer, lamaPer };
}

const jam = (iso) => (iso ? `${iso.slice(0, 16).replace("T", " ")} UTC` : "?");
const kutip = (t) => "`" + String(t).replace(/`/g, "'").slice(0, 140) + "`";

function susunLaporan(r, { label, sisa }) {
  const rb = bacaRoblox(DATA);
  const aktifPer = {}, arsipPer = {};
  for (const c of rb.active ?? []) (aktifPer[c.game] ??= []).push(c.code);
  for (const c of rb.archive ?? []) (arsipPer[c.game] ??= []).push(c.code);
  // Nasib kode di halaman game (susunan 16 Des 2026, lib/roblox.mjs → resmi):
  // semua kode yang tertulis di deskripsi tampil di kelompok "Kode resmi" paling
  // atas — kecuali yang sudah diarsip sumber.
  const nasib = (g, k) => {
    const { jenis, cocok } = golongkanKode(k, aktifPer[g], arsipPer[g]);
    const mirip = jenis === "baru" ? kodeMirip(k, aktifPer[g]) : null;
    if (mirip) return `TERKONFIRMASI — sumber lain menyingkatnya ${mirip} → Kode resmi, ${mirip} jadi ejaan lain`;
    return {
      aktif: "TERKONFIRMASI — juga dicatat sumber lain → Kode resmi (badge sumber ikut tampil)",
      "ejaan-aktif": `TERKONFIRMASI — sumber lain menulisnya ${cocok} → Kode resmi, ${cocok} jadi ejaan lain`,
      arsip: "ada di ARSIP (expired) di sumber → tidak tampil",
      // Kata kunci "BELUM ADA", "mirip kode ARSIP", "ejaan lain" dipakai
      // instruksi jadwal untuk memutuskan commit memicu deploy (tanpa [skip ci]).
      "ejaan-arsip": `BELUM ADA di sumber lain (mirip kode ARSIP ${cocok}) → Kode resmi, badge DESKRIPSI RESMI saja`,
      baru: "BELUM ADA di sumber lain → Kode resmi, badge DESKRIPSI RESMI saja",
    }[jenis];
  };
  const { teksPer, lamaPer } = petaRiwayat();
  const temuanSet = new Set(r.temuan.map((t) => `${t.game}\u0000${t.kode}`));
  const ragu = r.rinci.reduce((n, x) => n + x.ragu.length, 0);
  const out = [
    `## ${jam(new Date().toISOString())} — ${label}`,
    `Dibaca ${r.game} deskripsi · ${r.diterima} kode · ${r.temuan.length} kode baru · ${ragu} ragu · ditolak pagar ${r.ditolak.length} · dilewati ${r.dilewati.length} · sisa antrean ${sisa}`,
  ];
  if (r.temuan.length) {
    out.push("", "**Kode baru putaran ini:**");
    for (const t of r.temuan) out.push(`- **${t.kode}** · ${rb.games?.[t.game]?.name ?? t.game} — ${nasib(t.game, t.kode)}`);
  }
  // Yang berkode / ragu / bercatatan / ditolak dulu, lalu sisanya diringkas.
  const penting = (x) => x.kode.length || x.ragu.length || x.catatan || r.ditolak.some((t) => t.game === x.game);
  const urut = [...r.rinci].sort((a, b) => Number(!!penting(b)) - Number(!!penting(a)));
  const ringkas = [];
  for (const x of urut) {
    const g = rb.games?.[x.game] ?? {};
    const teks = terkini[x.game]?.teks ?? "";
    const sidikLama = lamaPer.get(`${x.game}\u0000${x.sidik}`);
    const lama = sidikLama ? teksPer.get(`${x.game}\u0000${sidikLama}`) : null;
    const beda = lama != null ? bedaBaris(lama, teks) : null;
    const ubah = sidikLama === undefined ? "versi tak ada di riwayat" : !sidikLama ? "game baru dipantau / potret pertama" : `berubah +${beda.tambah.length}/−${beda.hapus.length} baris`;
    if (!penting(x)) { ringkas.push(`${g.name ?? x.game} (${ubah})`); continue; }
    const url = g.rootPlaceId ? `https://www.roblox.com/games/${g.rootPlaceId}/` : null;
    out.push("", `### ${g.name ?? x.game} · ${g.players ?? 0} pemain${url ? ` · [deskripsi](${url})` : ""}`, `Versi ${jam(terkini[x.game]?.sejak)} · ${ubah}`);
    if (beda && (beda.tambah.length || beda.hapus.length)) {
      for (const l of beda.tambah.slice(0, 12)) out.push(`  + ${kutip(l)}`);
      for (const l of beda.hapus.slice(0, 12)) out.push(`  − ${kutip(l)}`);
    }
    if (x.kode.length) {
      out.push("Kode:");
      for (const k of x.kode) out.push(`- ${temuanSet.has(`${x.game}\u0000${k.kode}`) ? "BARU · " : ""}**${k.kode}**${k.hadiah ? ` — hadiah: ${k.hadiah}` : ""} — ${nasib(x.game, k.kode)}`);
    } else out.push("Kode: tidak ada");
    if (x.ragu.length) out.push(`Ragu: ${x.ragu.join(", ")}`);
    if (x.catatan) out.push(`Catatan AI: ${x.catatan}`);
    for (const t of r.ditolak.filter((t) => t.game === x.game)) out.push(`Ditolak pagar: ${JSON.stringify(t.kode)} (${t.jenis}) — ${t.alasan}`);
  }
  if (ringkas.length) out.push("", `**Tanpa kode & tanpa catatan (${ringkas.length}):** ${ringkas.join(" · ")}`);
  if (r.dilewati.length) out.push("", `**Dilewati:** ${r.dilewati.map((t) => `${t.game} (${t.alasan})`).join(" · ")}`);
  return out.join("\n");
}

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

  // LAPORAN RINCI tiap putaran (permintaan pemilik situs, 15 Des 2026: dipantau
  // beberapa minggu pertama supaya kesalahan AI bisa dipelajari). Untuk tiap
  // deskripsi yang dibaca: apa yang berubah dibanding versi sebelumnya, kode +
  // hadiah yang diambil AI beserta nasibnya di situs (golongkanKode), ragu,
  // catatan alasan dari AI, dan tolakan pagar. Dicetak ke layar (ditempel jadwal
  // ke laporan akhirnya) dan ditambahkan ke laporan-YYYY-MM.md.
  const laporan = susunLaporan(r, { label: opsi("oleh") ?? "ai", sisa: antrean(terkini, r.kodeAi).length });
  console.log(`\n=== LAPORAN RINCI ===\n${laporan}\n=== SELESAI ===`);
  if (r.game || r.ditolak.length || r.dilewati.length) appendFileSync(resolve(DIR_DESKRIPSI(DATA), `laporan-${new Date().toISOString().slice(0, 7)}.md`), `${laporan}\n\n`);
} else {
  console.log("perintah: status | ambil --keluar <berkas> [--maks N] [--bagian i/n] | simpan <hasil.json> [--oleh label]");
  process.exitCode = 1;
}
