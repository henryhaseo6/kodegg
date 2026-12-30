#!/usr/bin/env node
// Pembaca deskripsi game Roblox lewat Claude API (18 Des 2026), menggantikan jadwal Claude Code
// di Mac pemilik situs. Jalan di dalam run bot per jam (update-codes.yml) tepat sesudah
// fetch-roblox mencatat deskripsi yang berubah, jadi kodenya ikut video, commit, dan deploy run
// yang sama. Aturan baca (AI-DESKRIPSI.md), pagar verbatim, dan laporannya tetap sama
// (deskripsi-ai.mjs simpan).
//
//   node worker/baca-deskripsi-api.mjs --jalan    → baca antrean & simpan (antrean kosong = tanpa API)
//   node worker/baca-deskripsi-api.mjs --uji 20   → baca ulang 20 deskripsi yang sudah dibaca,
//                                                   bandingkan, TANPA menyimpan
//
// Butuh ANTHROPIC_API_KEY (secret GitHub); tanpa itu dilewati diam-diam. Gagal sesaat → dicoba
// lagi jam berikutnya; keluar kode 1 (→ issue/email) hanya bila perlu ditangani orang.
import { appendFileSync, existsSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { bacaTerkini, DIR_DESKRIPSI } from "./src/deskripsi-db.mjs";
import { bacaBiaya, catatBiaya, modelBoleh, usd } from "./src/biaya-ai.mjs";
import { antrean, buangSeruGanda, munculUtuh, perbaikiRagu, susunKodeAi } from "./src/deskripsi-kode.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const DATA = process.env.KODEGG_DATA ?? resolve(HERE, "data");
// Model yang sama dengan jadwal Mac: diuji 15 Des atas 1.239 deskripsi, 823 dari 829 kode sama dengan Opus.
export const MODEL = "claude-haiku-5-5";
const MAKS = 60; // deskripsi per run; sisanya jam berikutnya
const PER_PANGGILAN = 10;

const bacaJson = (p, awal) => { try { return JSON.parse(readFileSync(p, "utf8")); } catch { return awal; } };

/**
 * Perlu ditangani orang? Kunci salah / kredit habis: langsung. Gangguan sesaat: hanya bila
 * sudah ada yang menunggu ≥2 jam. Deskripsi yang terus ditolak model: sesudah 24 jam. Murni.
 */
export function perluAlarm({ galat = null, antre = [], lewat = [], now = Date.now() }) {
  const umur = (x) => now - (Date.parse(x.sejak ?? "") || now);
  if (galat) return [400, 401, 403].includes(galat.status) || antre.some((x) => umur(x) >= 2 * 36e5);
  return antre.some((x) => lewat.includes(x.game) && umur(x) >= 24 * 36e5);
}

/** Petunjuk sistem: bagian aturan AI-DESKRIPSI.md, tanpa alur alat & catatan perubahan. Murni. */
export function petunjuk(aturan, tanggal) {
  const awal = aturan.indexOf("## Keamanan"), akhir = aturan.indexOf("## Catatan perubahan aturan");
  if (awal < 0 || akhir < awal) throw new Error("AI-DESKRIPSI.md: bagian Keamanan / Catatan perubahan tak ditemukan");
  return `Kamu membaca deskripsi game Roblox dan mencatat kode redeem yang diumumkan di dalamnya, mengikuti aturan di bawah. Tanggal hari ini: ${tanggal}.

Masukan: array JSON { game, nama, sidik, teks }. Keluaran: objek { "hasil": [...] } berisi tepat satu entri untuk setiap masukan, dengan \`game\` dan \`sidik\` disalin dari masukan. Semua kolom wajib ada: kosongkan \`hadiah\` dan \`catatan\` ("") serta \`kode\` dan \`ragu\` ([]) bila tak ada isinya.

${aturan.slice(awal, akhir).trim()}`;
}

const teks = { type: "string" };
export const SKEMA = {
  type: "object",
  properties: {
    hasil: {
      type: "array",
      items: {
        type: "object",
        properties: {
          game: teks,
          sidik: teks,
          kode: { type: "array", items: { type: "object", properties: { kode: teks, hadiah: teks }, required: ["kode", "hadiah"], additionalProperties: false } },
          ragu: { type: "array", items: teks },
          catatan: teks,
        },
        required: ["game", "sidik", "kode", "ragu", "catatan"],
        additionalProperties: false,
      },
    },
  },
  required: ["hasil"],
  additionalProperties: false,
};

/**
 * Baca daftar deskripsi lewat API, PER_PANGGILAN sekaligus. Kelompok yang ditolak atau terpotong
 * diulang satu per satu supaya satu deskripsi tak menahan yang lain; yang tetap gagal dilewati
 * dan tinggal di antrean. Galat API menghentikan pembacaan, tapi yang sudah terbaca tetap
 * dikembalikan (galatnya di `galat`) supaya tersimpan dan tak dibayar dua kali.
 * @returns {{ hasil: object[], masuk: number, keluar: number, lewat: string[], galat: Error|null }}
 */
export async function bacaLewatApi(client, daftar, { aturan, tanggal = new Date().toISOString().slice(0, 10), log = console.log } = {}) {
  const system = petunjuk(aturan, tanggal);
  const r = { hasil: [], masuk: 0, keluar: 0, lewat: [], galat: null };
  const tanya = async (kelompok) => {
    const res = await client.messages.create({
      model: MODEL,
      max_tokens: 16000, // memuat waktu berpikir (adaptif, bawaan Haiku 5.5)
      system,
      messages: [{ role: "user", content: JSON.stringify(kelompok.map(({ game, nama, sidik, teks }) => ({ game, nama: nama ?? null, sidik, teks }))) }],
      output_config: { effort: "medium", format: { type: "json_schema", schema: SKEMA } },
    });
    r.masuk += res.usage?.input_tokens ?? 0;
    r.keluar += res.usage?.output_tokens ?? 0;
    let hasil = null;
    if (res.stop_reason === "end_turn") { try { hasil = JSON.parse(res.content.find((b) => b.type === "text").text).hasil; } catch { /* dianggap gagal */ } }
    if (!Array.isArray(hasil)) {
      if (kelompok.length > 1) { for (const x of kelompok) await tanya([x]); return; }
      r.lewat.push(kelompok[0].game);
      log(`::warning title=Baca deskripsi API::${kelompok[0].game} dilewati (${res.stop_reason}${res.stop_details?.category ? `: ${res.stop_details.category}` : ""}), tetap di antrean`);
      return;
    }
    // Hanya entri yang memang diminta; sidik dicocokkan supaya hasil tak tertukar game.
    const diminta = new Map(kelompok.map((x) => [x.game, x.sidik]));
    r.hasil.push(...hasil.filter((x) => diminta.get(x.game) === x.sidik && diminta.delete(x.game)));
    r.lewat.push(...diminta.keys());
  };
  try {
    for (let i = 0; i < daftar.length; i += PER_PANGGILAN) await tanya(daftar.slice(i, i + PER_PANGGILAN));
  } catch (e) { r.galat = e; }
  return r;
}
export const biaya = (r) => usd(MODEL, r.masuk, r.keluar);

/** Laporan deskripsi-ai.mjs memuat kode baru yang mengubah tampilan situs (→ deploy)? Murni. */
export function ubahSitus(laporan) {
  const bagian = laporan.split("**Kode baru putaran ini:**")[1]?.split("\n### ")[0] ?? "";
  return /BELUM ADA|mirip kode ARSIP|ejaan lain|singkatan sumber/.test(bagian);
}

/** Beda kode antara hasil tersimpan dan hasil API untuk satu game. Murni. */
export function bedaKode(lama, baru) {
  const a = new Set((lama ?? []).map((x) => x.kode)), b = new Set((baru ?? []).map((x) => x.kode));
  return { hilang: [...a].filter((x) => !b.has(x)), tambahan: [...b].filter((x) => !a.has(x)) };
}

async function klien() {
  if (!process.env.ANTHROPIC_API_KEY) return null;
  const { default: Anthropic } = await import("@anthropic-ai/sdk");
  // Kunci dari ANTHROPIC_API_KEY. SDK mengulang sendiri bila 429/5xx/putus; batas waktunya dibuat
  // di bawah timeout langkah workflow (6 menit) supaya API yang macet tak dikira kegagalan tetap.
  return new Anthropic({ maxRetries: 2, timeout: 90_000 });
}
const ringkas = (r) => `${r.masuk} token masuk, ${r.keluar} keluar ≈ $${biaya(r).toFixed(4)}`;

/** Semua versi deskripsi yang pernah terlihat, terlama dulu (riwayat-YYYY-MM.jsonl). */
const bacaRiwayat = (dir) => readdirSync(dir).filter((f) => /^riwayat-.*\.jsonl$/.test(f)).sort()
  .flatMap((f) => readFileSync(join(dir, f), "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l)));

/** Kapan sebuah kode pertama tertulis, dari riwayat versi deskripsi. */
export function sejakRiwayat(dir) {
  const versi = bacaRiwayat(dir);
  return (game, kode) => versi.find((v) => v.game === game && munculUtuh(v.teks, kode))?.at ?? null;
}

async function main() {
  const [perintah, nilai] = process.argv.slice(2);
  if (!["--jalan", "--uji"].includes(perintah)) { console.log("perintah: --jalan | --uji N"); process.exitCode = 1; return; }
  const terkini = await bacaTerkini(DATA);
  const berkasAi = resolve(DIR_DESKRIPSI(DATA), "kode-ai.json");
  let kodeAi = bacaJson(berkasAi, { v: 1, hasil: {} });
  // Yang terlanjur tersimpan sebagai ragu padahal sepola dengan kode lain (kodeSepola).
  if (perintah === "--jalan" && Object.values(kodeAi.hasil ?? {}).some((h) => h.ragu?.length)) {
    const p = perbaikiRagu(kodeAi, terkini, sejakRiwayat(DIR_DESKRIPSI(DATA)));
    if (p.naik.length) {
      kodeAi = p.kodeAi;
      writeFileSync(berkasAi, susunKodeAi(kodeAi));
      console.log(`Kode ragu yang sepola dengan kode lain diterima: ${p.naik.map((x) => `${x.game}:${x.kode}`).join(", ")}`);
      if (process.env.GITHUB_ENV) appendFileSync(process.env.GITHUB_ENV, "DESKRIPSI_BARU=1\n"); // → commit memicu deploy
    }
  }
  // "X!" yang terlanjur tersimpan di samping X, sebelum deskripsi yang berubah dibaca: tanpa ini ia masuk arsip.
  if (perintah === "--jalan") {
    let riwayat;
    const p = buangSeruGanda(kodeAi, (game) => (riwayat ??= bacaRiwayat(DIR_DESKRIPSI(DATA))).filter((v) => v.game === game));
    if (p.buang.length) {
      kodeAi = p.kodeAi;
      writeFileSync(berkasAi, susunKodeAi(kodeAi));
      console.log(`Kode ganda bertanda seru dibuang: ${p.buang.map((x) => `${x.game}:${x.kode}`).join(", ")}`);
      if (process.env.GITHUB_ENV) appendFileSync(process.env.GITHUB_ENV, "DESKRIPSI_BARU=1\n"); // → commit memicu deploy
    }
  }
  const nama = bacaJson(resolve(DATA, "roblox-codes.json"), { games: {} }).games ?? {};
  const bernama = (x) => ({ ...x, nama: nama[x.game]?.name ?? null });
  const aturan = readFileSync(resolve(HERE, "AI-DESKRIPSI.md"), "utf8");
  const antre = antrean(terkini, kodeAi);
  if (perintah === "--jalan" && !antre.length) { console.log("Tak ada deskripsi yang berubah."); return; }
  if (!process.env.ANTHROPIC_API_KEY) { console.log(`::notice title=Baca deskripsi API::ANTHROPIC_API_KEY belum dipasang — ${antre.length} deskripsi tetap di antrean`); return; }
  if (!modelBoleh(MODEL, bacaBiaya(DATA))) { console.log(`::notice title=Baca deskripsi API::biaya API sudah di batas siklus ini — ${antre.length} deskripsi tetap di antrean`); return; }
  if (perintah === "--uji") {
    const n = Math.min(Number(nilai) || 20, 100);
    const dibaca = Object.entries(kodeAi.hasil ?? {}).filter(([g, h]) => terkini[g]?.sidik === h.sidik);
    const ambil = (syarat) => dibaca.filter(([, h]) => syarat(h)).sort((a, b) => String(b[1].versi).localeCompare(String(a[1].versi)));
    const pilih = [...ambil((h) => h.kode?.length).slice(0, Math.ceil(n * 0.7)), ...ambil((h) => !h.kode?.length).slice(0, Math.floor(n * 0.3))].map(([game]) => bernama({ game, sidik: terkini[game].sidik, teks: terkini[game].teks }));
    const r = await bacaLewatApi(await klien(), pilih, { aturan });
    let sama = 0;
    for (const x of r.hasil) {
      const b = bedaKode(kodeAi.hasil[x.game].kode, x.kode);
      if (!b.hilang.length && !b.tambahan.length) sama++;
      else console.log(`BEDA ${x.game}: tak terbaca API ${JSON.stringify(b.hilang)} · tambahan API ${JSON.stringify(b.tambahan)} · ragu ${JSON.stringify(x.ragu)}${x.catatan ? ` · ${x.catatan}` : ""}`);
    }
    if (r.galat) { console.log(`::error title=Uji baca deskripsi API::${String(r.galat.message ?? r.galat).slice(0, 300)}`); process.exitCode = 1; }
    console.log(`::notice title=Uji baca deskripsi API::${sama} dari ${r.hasil.length} deskripsi sama persis · dilewati ${r.lewat.length} · ${ringkas(r)}`);
    return;
  }
  const r = await bacaLewatApi(await klien(), antre.slice(0, MAKS).map(bernama), { aturan });
  catatBiaya(DATA, "deskripsi", biaya(r));
  if (r.hasil.length) {
    const f = join(mkdtempSync(join(tmpdir(), "kodegg-desk-")), "hasil.json");
    writeFileSync(f, JSON.stringify(r.hasil));
    const laporan = execFileSync(process.execPath, [resolve(HERE, "deskripsi-ai.mjs"), "simpan", f, "--oleh", `API (${MODEL})`], { encoding: "utf8", env: process.env });
    console.log(laporan);
    if (ubahSitus(laporan) && process.env.GITHUB_ENV) appendFileSync(process.env.GITHUB_ENV, "DESKRIPSI_BARU=1\n"); // → commit memicu deploy
  }
  console.log(`::notice title=Baca deskripsi API::${r.hasil.length} deskripsi dibaca · dilewati ${r.lewat.length} · ${ringkas(r)}`);
  const sudah = new Set(r.hasil.map((x) => x.game)), sisa = antre.filter((x) => !sudah.has(x.game));
  const alarm = perluAlarm({ galat: r.galat, antre: sisa, lewat: r.lewat });
  if (r.galat) console.log(`::${alarm ? "error" : "warning"} title=Baca deskripsi API gagal::${String(r.galat.message ?? r.galat).slice(0, 300)}${alarm ? "" : " — dicoba lagi jam berikutnya"}`);
  else if (alarm) console.log(`::error title=Baca deskripsi API::sudah ≥24 jam tak bisa dibaca: ${r.lewat.join(", ")}`);
  if (alarm) process.exitCode = 1;
}

if (process.argv[1] && existsSync(process.argv[1]) && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  main().catch((e) => { console.log(`::error title=Baca deskripsi API gagal::${String(e.message ?? e).slice(0, 300)}`); process.exitCode = 1; });
}
