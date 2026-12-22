// AI membaca kode dan hadiahnya dari pengumuman Discord, lalu hasilnya dibandingkan dengan pembaca
// aturan (src/kode-ai.mjs). Yang beda dibaca ulang AI yang lebih teliti sebelum diputuskan. Dijalankan sesudah baca-discord.mjs, di update-codes.yml dan
// discord-cepat.yml. Hasil bacanya disimpan per pengumuman (data/kode-ai-discord.json), jadi tiap
// pengumuman cukup dibayar sekali dan baca ulang tiap jam memakai hasil yang sama.
//
//   node worker/baca-kode-ai.mjs           → baca yang belum, terapkan ke data/discord-feed.json
//   node worker/baca-kode-ai.mjs --hitung  → cuma menghitung (keluaran calon=N), tanpa API
//
// Tanpa ANTHROPIC_API_KEY, API gagal, atau biaya sudah di batas (src/biaya-ai.mjs) → hasil aturan
// dipakai apa adanya. Tak pernah menggagalkan run.
import { existsSync } from "node:fs";
import { appendFile, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { kenalSemua, kodeKita, kodeResmiBaru, pemicuCepat } from "./baca-discord.mjs";
import { MURAH, bacaBiaya, catatBiaya, modelBoleh, usd } from "./src/biaya-ai.mjs";
import { bacaArsip } from "./arsip-discord.mjs";
import { konteksArsip } from "./src/arsip.mjs";
import { SERVER_RESMI } from "./src/discord-sumber.mjs";
import { gabungKonteks } from "./src/riwayat-kanal.mjs";
import { gabungKodeAi, susun } from "./src/gabung-berkas.mjs";
import { VERSI_KODE_AI, bacaKodeAi, bandingkan, calonKodeAi, kunci, sengketa, tinjauKode } from "./src/kode-ai.mjs";
import { saringKode } from "./src/saring-ai.mjs";

const DATA = process.env.KODEGG_DATA ?? resolve(dirname(fileURLToPath(import.meta.url)), "data");
// Diuji 20 Des 2026 atas 204 pengumuman yang jawabannya sudah pasti: Sonnet membaca 171 dari 175
// kode, Haiku 150, keduanya tanpa kode karangan. ±$0.001 per pengumuman, dan cuma 3–6 sehari.
export const MODEL = "claude-sonnet-5-5";
// Peninjau untuk yang diperselisihkan AI dan aturan: jarang (±3 pengumuman seminggu), jadi boleh lebih teliti.
export const MODEL_TINJAU = "claude-sonnet-5-6";
const MAKS = 40;

const baca = (f, awal) => readFile(resolve(DATA, f), "utf8").then(JSON.parse).catch(() => awal);
const keluar = async (o) => { if (process.env.GITHUB_OUTPUT) await appendFile(process.env.GITHUB_OUTPUT, Object.entries(o).map(([k, v]) => `${k}=${v}\n`).join("")); };

/** Arsip chat kalau repo privatnya ikut di-checkout, atau null. Arsip yang rusak tak menghentikan pembacaan. */
export function arsipAda(dir = process.env.ARSIP_DIR) {
  if (!dir) return null;
  try { return bacaArsip(dir); } catch (e) { console.log(`Arsip chat tak terbaca (${String(e.code ?? e.message).slice(0, 60)}) — konteks dari feed saja.`); return null; }
}

export async function jalankan({ client = null, hitung = false, log = console.log } = {}) {
  const feed = await baca("discord-feed.json", null), teks = (await baca("discord-teks.json", {})).teks ?? {}, sudah = await baca("kode-ai-discord.json", { v: 1, hasil: {} });
  if (!feed?.pesan) return keluar({ calon: 0 });
  const calon = calonKodeAi(feed.pesan, teks, sudah.hasil).slice(0, MAKS);
  if (hitung) { log(`AI pembaca kode: ${calon.length} pengumuman belum dibaca`); return keluar({ calon: calon.length }); }
  if (!calon.length) { log("AI pembaca kode: tak ada pengumuman baru."); return; }
  if (!client && !process.env.ANTHROPIC_API_KEY) { log(`::notice title=AI pembaca kode::ANTHROPIC_API_KEY belum dipasang — ${calon.length} pengumuman memakai hasil aturan`); return; }
  const model = modelBoleh(MODEL, bacaBiaya(DATA));
  if (!model) { log("::notice title=AI pembaca kode::biaya API sudah di batas siklus ini — memakai hasil aturan"); return; }
  // Arsip chat per channel dari repo privat (ARSIP_DIR): konteksnya sampai 60 hari ke belakang.
  const arsip = arsipAda();
  if (arsip) for (const x of calon) x.sebelumnya = gabungKonteks(konteksArsip(arsip, { ...feed.pesan.find((p) => p.id === x.id), teks: x.teks }, { server: SERVER_RESMI, terkait: 0 }).sebelumnya, x.sebelumnya);
  if (!client) { const { default: Anthropic } = await import("@anthropic-ai/sdk"); client = new Anthropic({ maxRetries: 2, timeout: 60_000 }); }
  // Forward tanpa tanda kode dilihat Haiku dulu; yang jelas bukan kode tak perlu Sonnet.
  const samar = model === MURAH ? [] : calon.filter((x) => x.samar), s = samar.length ? await saringKode(client, samar, { log }) : null;
  const perlu = calon.filter((x) => !s || !x.samar || s.lolos.has(x.id));
  const r = perlu.length ? await bacaKodeAi(client, perlu, { model, effort: "low" }) : { hasil: {}, masuk: 0, keluar: 0, galat: null }, biaya = usd(model, r.masuk, r.keluar);
  if (s) {
    catatBiaya(DATA, "saring", s.biaya);
    for (const x of samar) if (!s.lolos.has(x.id)) r.hasil[x.id] = { sidik: x.sidik, versi: VERSI_KODE_AI, waktu: new Date().toISOString(), kode: [], mati: [], ragu: [] };
    log(`Penyaring kode: ${samar.length - s.lolos.size} dari ${samar.length} Forward tanpa tanda kode tak perlu dibaca Sonnet ≈ $${s.biaya.toFixed(4)}`);
  }
  catatBiaya(DATA, "kode", biaya);
  if (r.galat) log(`::warning title=AI pembaca kode::${String(r.galat.message ?? r.galat).slice(0, 200)} — memakai hasil aturan, dicoba lagi nanti`);
  const kita = await kodeKita().catch(() => new Map()), kenal = kenalSemua(kita), kena = [];
  const kasus = perlu.map((x) => { const p = feed.pesan.find((y) => y.id === x.id); return { ...x, dipertanyakan: sengketa({ ...p, ai: undefined }, r.hasil[x.id], kenal.get(p.game), teks[x.id] ?? "") }; }).filter((x) => x.dipertanyakan.length);
  const modelTinjau = kasus.length ? modelBoleh(MODEL_TINJAU, bacaBiaya(DATA)) : null;
  if (modelTinjau && modelTinjau !== MURAH) { // Haiku tak dipakai memutuskan: tanpa peninjau, yang beda ditahan seperti biasa
    const t = await tinjauKode(client, kasus, { model: modelTinjau }), biayaTinjau = usd(modelTinjau, t.masuk, t.keluar);
    catatBiaya(DATA, "kode", biayaTinjau);
    for (const [id, x] of Object.entries(t.tinjau)) r.hasil[id] = { ...r.hasil[id], tinjau: x, hadiah: { ...r.hasil[id].hadiah, ...t.hadiah[id] } };
    log(`Peninjau kode (${modelTinjau}): ${kasus.length} pengumuman ≈ $${biayaTinjau.toFixed(4)}${t.galat ? ` · galat ${String(t.galat.message ?? t.galat).slice(0, 120)}` : ""}`);
    for (const x of kasus) for (const k of x.dipertanyakan) log(`  ${x.game ?? "?"} ${k} → ${t.tinjau[x.id]?.[kunci(k)] ?? "tak terjawab, ditahan"}: ${t.alasan[x.id]?.[kunci(k)] ?? "-"}`);
  }
  const pesan = feed.pesan.map((p) => {
    if (!r.hasil[p.id]) return p;
    const q = bandingkan({ ...p, ai: undefined }, r.hasil[p.id], kenal.get(p.game), teks[p.id] ?? "");
    kena.push(q);
    const a = (p.kode ?? []).map((k) => k.code).join(), b = (q.kode ?? []).map((k) => k.code).join(), ra = (p.ragu ?? []).map((k) => k.code).join(), rb = (q.ragu ?? []).map((k) => k.code).join();
    if (a !== b || ra !== rb) log(`  ≠ ${q.server ?? q.game} (${q.id}): kode ${a || "-"} → ${b || "-"} · ditahan ${ra || "-"} → ${rb || "-"}`);
    return q;
  });
  if (kena.length) {
    await writeFile(resolve(DATA, "kode-ai-discord.json"), susun(gabungKodeAi({ v: 1, hasil: { ...sudah.hasil, ...r.hasil } }, null)));
    await writeFile(resolve(DATA, "discord-feed.json"), JSON.stringify({ ...feed, pesan }, null, 1) + "\n");
  }
  // Ada kode yang baru saja ditahan: deploy seketika di update-codes dilewati, karena deploy-situs
  // membaca main yang belum memuat hasil ini. Kode lainnya tayang sesudah data run ini tersimpan.
  const tertahan = kena.some((q) => (feed.pesan.find((p) => p.id === q.id).kode ?? []).some((k) => !q.kode.some((x) => x.code === k.code)));
  if (tertahan && process.env.GITHUB_ENV) await appendFile(process.env.GITHUB_ENV, "DISCORD_KODE_BARU=0\n");
  const kode = kodeResmiBaru(kena, kita).length, alasan = pemicuCepat(kena, kita);
  log(`AI pembaca kode (${model}): ${kena.length} dari ${calon.length} pengumuman dibaca, ${kode} kode baru siap tayang, ${kena.reduce((n, p) => n + (p.ragu?.length ?? 0), 0)} ditahan · ${r.masuk} token masuk, ${r.keluar} keluar ≈ $${biaya.toFixed(4)}`);
  if (kena.length === calon.length) await keluar({ kode, picu: alasan.length ? "true" : "false" }); // ada yang tak terjawab → angka dari pembaca aturan tetap dipakai
  return { kena, kode };
}

if (process.argv[1] && existsSync(process.argv[1]) && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  jalankan({ hitung: process.argv.includes("--hitung") }).catch((e) => console.log(`::warning title=AI pembaca kode gagal::${String(e.message ?? e).slice(0, 200)} — memakai hasil aturan`));
}
