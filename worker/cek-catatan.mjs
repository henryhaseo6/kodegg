// Bandingkan pengumuman resmi yang baru dengan catatan game (site/src/catatan/) → data/catatan-basi.json.
// Aturan & pagarnya di src/catatan-basi.mjs. Dipanggil baca-update.mjs (bahannya sama), emailnya
// dikirim alarm-catatan.mjs. Tanpa ANTHROPIC_API_KEY atau API gagal → dicoba lagi jam berikutnya.
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { semuaCatatan } from "../site/src/lib/catatan.mjs";
import { PETUNJUK_BASI, SKEMA_BASI, VERSI_BASI, gabungTemuan, pangkasBasi, pilihBasi, poinCatatan, saringTemuan } from "./src/catatan-basi.mjs";
import { bacaBiaya, catatBiaya, modelBoleh, usd } from "./src/biaya-ai.mjs";
import { poinHalaman } from "./src/pantau-halaman.mjs";

const MODEL = "claude-haiku-5-5";
const PER_PANGGILAN = 8, MAKS = 40;

/**
 * Tanya model per game. Pesan yang tak terjawab ditanya sendiri-sendiri, lalu dilewati.
 * @returns {{ temuan: object[], dibaca: object, ditolak: string[], masuk: number, keluar: number, galat: Error|null }}
 */
export async function bandingkan(client, calon, catatan, { now = Date.now() } = {}) {
  const r = { temuan: [], dibaca: {}, ditolak: [], masuk: 0, keluar: 0, galat: null };
  const tanya = async (game, kelompok) => {
    const c = catatan[game], poin = [...poinCatatan(c, now), ...kelompok.flatMap((x) => (x.halaman ? poinHalaman(c, x.halaman.judul) : []))];
    const res = await client.messages.create({
      model: MODEL,
      max_tokens: 16000,
      system: PETUNJUK_BASI,
      messages: [{ role: "user", content: JSON.stringify({ game, ditulis: c.diperbarui, poin, pesan: kelompok.map(({ id, waktu, teks }) => ({ id, waktu, teks })) }) }],
      output_config: { effort: "medium", format: { type: "json_schema", schema: SKEMA_BASI } },
    });
    r.masuk += res.usage?.input_tokens ?? 0;
    r.keluar += res.usage?.output_tokens ?? 0;
    let hasil = null;
    if (res.stop_reason === "end_turn") { try { hasil = JSON.parse(res.content.find((b) => b.type === "text").text).hasil; } catch { /* dianggap gagal */ } }
    if (!Array.isArray(hasil)) {
      if (kelompok.length > 1) { for (const x of kelompok) await tanya(game, [x]); return; }
      r.dibaca[kelompok[0].id] = kelompok[0].sidik;
      r.ditolak.push(`${game} ${kelompok[0].id}: tak terjawab (${res.stop_reason})`);
      return;
    }
    const per = new Map(hasil.map((h) => [h.id, h]));
    for (const x of kelompok) {
      const h = per.get(x.id);
      if (!h) continue; // tak dijawab → tetap di antrean
      const { lolos, ditolak } = saringTemuan(h.temuan, poin, x.teks);
      r.dibaca[x.id] = x.sidik;
      r.ditolak.push(...ditolak.map((d) => `${game} ${x.id} ${d}`));
      // Pengumuman yang diedit developer dibaca ulang: temuan lamanya ikut diganti, juga kalau kosong.
      r.temuan.push({ id: x.id, game, waktu: x.waktu, url: x.url, ...(x.halaman ? { halaman: x.halaman } : {}), poin: lolos });
    }
  };
  try {
    for (const game of new Set(calon.map((x) => x.game))) {
      const milik = calon.filter((x) => x.game === game);
      for (let i = 0; i < milik.length; i += PER_PANGGILAN) await tanya(game, milik.slice(i, i + PER_PANGGILAN));
    }
  } catch (e) { r.galat = e; }
  return r;
}

/** @param {object[]} o.temuan  perubahan angka di wiki resmi (src/situs-resmi.mjs), sudah jadi temuan */
export async function cekCatatan(semua, { data, client = null, temuan = [], now = Date.now() }) {
  const berkas = resolve(data, "catatan-basi.json");
  const lama = await readFile(berkas, "utf8").then(JSON.parse).catch(() => ({ dibaca: {}, temuan: [] }));
  const catatan = Object.fromEntries(semuaCatatan());
  const dibaca = lama.versi === VERSI_BASI ? lama.dibaca ?? {} : {};
  const calon = pilihBasi(semua, dibaca, catatan, now).slice(0, MAKS);
  let r = { temuan: [], dibaca: {}, ditolak: [], masuk: 0, keluar: 0, galat: null };
  if (calon.length && !client && process.env.ANTHROPIC_API_KEY && modelBoleh(MODEL, bacaBiaya(data))) {
    const { default: Anthropic } = await import("@anthropic-ai/sdk");
    client = new Anthropic({ maxRetries: 2, timeout: 90_000 });
  }
  if (calon.length && client) r = await bandingkan(client, calon, catatan, { now });
  catatBiaya(data, "catatan", usd(MODEL, r.masuk, r.keluar));
  if (r.galat) console.log(`::warning title=Cek catatan game::${String(r.galat.message ?? r.galat).slice(0, 200)} — dicoba lagi jam berikutnya`);
  const isi = { v: 1, versi: calon.length && !Object.keys(r.dibaca).length ? lama.versi ?? VERSI_BASI : VERSI_BASI, temuan: gabungTemuan(lama.temuan, [...r.temuan, ...temuan], catatan, now), dibaca: pangkasBasi({ ...dibaca, ...r.dibaca }, now) };
  const ada = r.temuan.filter((t) => t.poin.length);
  console.log(`Cek catatan game: ${Object.keys(r.dibaca).length} dari ${calon.length} pengumuman dibandingkan, ${ada.length} bikin catatan nggak cocok · ${r.masuk} token masuk, ${r.keluar} keluar ≈ $${usd(MODEL, r.masuk, r.keluar).toFixed(4)}`);
  for (const t of ada) for (const p of t.poin) console.log(`  ! ${t.game} [${p.jenis}] ${p.bagian}: ${p.alasan}`);
  for (const t of temuan) for (const p of t.poin) console.log(`  ! ${t.game} wiki ${t.situs} [${p.jenis}] ${p.bagian}: ${p.rincian.length} beda, mis. ${p.rincian[0]}`);
  for (const d of r.ditolak) console.log(`  ditolak — ${d}`);
  const { updatedAt: _, ...dulu } = lama;
  if (JSON.stringify(isi) !== JSON.stringify(dulu)) await writeFile(berkas, JSON.stringify({ updatedAt: new Date(now).toISOString(), ...isi }, null, 1) + "\n");
  return isi;
}
