// REM BIAYA CLAUDE API (20 Des 2026). Batas pemilik situs: semua pemakaian API muat di kredit $100
// per bulan dari paket Max. Kreditnya terisi ulang tiap tanggal 26, jadi dihitung per siklus itu,
// bukan per bulan kalender.
//   ≥ 85% batas (atau ≥ 10% batas dalam SATU hari) → Sonnet diganti Haiku
//   ≥ 97% batas                                    → API berhenti; antrean menunggu siklus berikutnya
// Kode dan situs tetap jalan tanpa API: pembaca aturan tak memakai AI.
// data/biaya-ai.json: { v, hari: { "2026-12-20": { "<workflow>:<bagian>": USD } } }. Satu kunci per
// workflow, jadi dua workflow yang berjalan bersamaan tak saling menimpa (gabungBiaya).
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// USD per 1 juta token (platform.claude.com, dicek 23 Des 2026). `baca` = token masuk yang sudah ada di cache.
export const HARGA = { "claude-haiku-5-5": { masuk: 0.1, keluar: 0.5, baca: 0.01 }, "claude-sonnet-5-5": { masuk: 2, keluar: 10, baca: 0.1 }, "claude-sonnet-5-6": { masuk: 2, keluar: 10, baca: 0.1 } };
export const MURAH = "claude-haiku-5-5";
const TANGGAL_ISI = 26, SIMPAN_HARI = 70;
const REM = 0.85, HENTI = 0.97, SEHARI = 0.1;
const bulat = (x) => Math.round(x * 1e6) / 1e6;

/** Batas per siklus (USD): Variable repo BATAS_AI_USD, bawaan 100. */
export const batasAi = (env = process.env) => { const n = Number(env.BATAS_AI_USD); return Number.isFinite(n) && n > 0 ? n : 100; };
export const usd = (model, masuk, keluar) => {
  const h = HARGA[model];
  if (!h) throw new Error(`harga ${model} belum dicatat di biaya-ai.mjs`);
  return (masuk * h.masuk + keluar * h.keluar) / 1e6;
};

/**
 * Petunjuk yang selalu sama disimpan di cache API selama satu jam: dibaca lagi cuma 5% harga, menulisnya 2x
 * harga. Untung mulai pemakaian ketiga dalam sejam; tiap pembacaan memperpanjang umurnya.
 */
export const petunjukTersimpan = (teks) => [{ type: "text", text: teks, cache_control: { type: "ephemeral", ttl: "1h" } }];

/** Token masuk satu jawaban, disetarakan ke harga token biasa (cache ditulis 1,25x atau 2x, dibaca `baca`). Murni. */
export function masukSetara(model, usage) {
  const u = usage ?? {}, h = HARGA[model], sejam = u.cache_creation?.ephemeral_1h_input_tokens ?? 0;
  return (u.input_tokens ?? 0) + ((u.cache_creation_input_tokens ?? sejam) - sejam) * 1.25 + sejam * 2 + (u.cache_read_input_tokens ?? 0) * (h ? h.baca / h.masuk : 0.1);
}

/** Awal siklus kredit yang sedang berjalan, "YYYY-MM-DD" UTC. Murni. */
export function awalSiklus(now = Date.now()) {
  const d = new Date(now);
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() - (d.getUTCDate() < TANGGAL_ISI ? 1 : 0), TANGGAL_ISI)).toISOString().slice(0, 10);
}

/** → { siklus, hari, sejak } dalam USD. Murni. */
export function pakai(biaya, now = Date.now()) {
  const sejak = awalSiklus(now), ini = new Date(now).toISOString().slice(0, 10), jml = (o) => Object.values(o ?? {}).reduce((a, b) => a + b, 0);
  return { sejak, siklus: bulat(Object.entries(biaya?.hari ?? {}).filter(([h]) => h >= sejak).reduce((a, [, o]) => a + jml(o), 0)), hari: bulat(jml(biaya?.hari?.[ini])) };
}

/** Model yang boleh dipakai sekarang, atau null bila API harus berhenti. Murni. */
export function modelBoleh(model, biaya, { now = Date.now(), batas = batasAi() } = {}) {
  const p = pakai(biaya, now);
  if (p.siklus >= HENTI * batas) return null;
  return p.siklus >= REM * batas || p.hari >= SEHARI * batas ? MURAH : model;
}

const berkas = (dir) => join(dir, "biaya-ai.json");
export const bacaBiaya = (dir) => { try { return JSON.parse(readFileSync(berkas(dir), "utf8")); } catch { return { v: 1, hari: {} }; } };

/** Catat pemakaian satu bagian ("entri", "kode", …). Membaca ulang berkasnya, jadi aman dipanggil berkali-kali. */
export function catatBiaya(dir, bagian, jumlah, { now = Date.now(), alur = process.env.GITHUB_WORKFLOW || "lokal" } = {}) {
  const b = bacaBiaya(dir);
  if (!(jumlah > 0)) return b;
  const h = new Date(now).toISOString().slice(0, 10), k = `${alur}:${bagian}`, lama = new Date(now - SIMPAN_HARI * 864e5).toISOString().slice(0, 10);
  const hari = { ...b.hari, [h]: { ...b.hari?.[h], [k]: bulat((b.hari?.[h]?.[k] ?? 0) + jumlah) } };
  const isi = { v: 1, hari: Object.fromEntries(Object.entries(hari).filter(([x]) => x >= lama).sort(([x], [y]) => x.localeCompare(y))) };
  writeFileSync(berkas(dir), JSON.stringify(isi, null, 1) + "\n");
  return isi;
}

/** Dua versi berkas → per kunci yang terbesar (angkanya cuma bertambah). Murni. */
export function gabungBiaya(a, b) {
  const hari = {};
  for (const x of [b, a]) for (const [h, o] of Object.entries(x?.hari ?? {})) for (const [k, n] of Object.entries(o)) (hari[h] ??= {})[k] = Math.max(hari[h][k] ?? 0, n);
  return { v: 1, hari: Object.fromEntries(Object.entries(hari).sort(([x], [y]) => x.localeCompare(y))) };
}

/** Issue (email) sekali per siklus per tahap saat rem bekerja, atau null. Murni. */
export function alarmBiaya(biaya, issues, { now = Date.now(), batas = batasAi(), mention = null } = {}) {
  const p = pakai(biaya, now), tahap = p.siklus >= HENTI * batas ? "henti" : p.siklus >= REM * batas ? "rem" : null;
  if (!tahap) return null;
  const tanda = `<!-- kodegg-biaya-ai:${p.sejak}:${tahap} -->`;
  if ((issues ?? []).some((i) => String(i.body ?? "").includes(tanda))) return null;
  const bagian = {};
  for (const [h, o] of Object.entries(biaya.hari)) if (h >= p.sejak) for (const [k, n] of Object.entries(o)) { const b = k.split(":").at(-1); bagian[b] = (bagian[b] ?? 0) + n; }
  return {
    title: tahap === "henti" ? `[BIAYA AI] API dihentikan: $${p.siklus.toFixed(2)} dari $${batas}` : `[BIAYA AI] Sonnet diganti Haiku: $${p.siklus.toFixed(2)} dari $${batas}`,
    body: [
      tanda, `Pemakaian Claude API sejak ${p.sejak}: **$${p.siklus.toFixed(2)}** dari batas $${batas}.`, "",
      tahap === "henti"
        ? "Semua pembacaan AI berhenti sampai kredit terisi lagi tanggal 26. Kode tetap dibaca aturan dan situs tetap jalan; ringkasan update menunggu di antrean."
        : "Halaman Update dan pembacaan kode memakai model yang lebih murah sampai tanggal 26.",
      "", "**Rincian:**", ...Object.entries(bagian).sort((a, b) => b[1] - a[1]).map(([k, n]) => `- ${k}: $${n.toFixed(2)}`), "",
      "Batasnya bisa diubah di GitHub → Settings → Secrets and variables → Actions → Variables → `BATAS_AI_USD`.",
      ...(mention ? ["", `@${mention}`] : []),
    ].join("\n"),
  };
}
