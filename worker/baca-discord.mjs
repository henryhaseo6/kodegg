// Baca pengumuman resmi game dari channel feed Discord KodeGG → data/discord-feed.json.
// Lihat src/sources/discord.mjs untuk cara kerjanya (Follow channel pengumuman).
//
// Butuh (GitHub Actions): secret DISCORD_BOT_TOKEN dan variable/secret
// DISCORD_FEED_CHANNEL (ID channel feed di server KodeGG). Tanpa keduanya →
// dilewati diam-diam. Tak pernah menggagalkan run.
//
// Tahap PENGUMPULAN: tiap pengumuman dicatat dengan kandidat kodenya, ditandai
// "aktif"/"arsip" (sudah kita punya) atau "baru" (belum ada di data kita).
// Belum ada yang dikirim ke situs.
import { readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { ambilPesan, channelFeed, teksPesan, kandidatKode, asalPesan } from "./src/sources/discord.mjs";
import { PETA_SERVER } from "./src/discord-sumber.mjs";
import { kodeDariPengumuman } from "./src/discord-kode.mjs";
import { bacaRoblox } from "./src/roblox-store.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const DATA = resolve(HERE, "data");
const OUT = resolve(DATA, "discord-feed.json");
const SIMPAN_HARI = 30;
const MAKS_PESAN = 1000;

const baca = async (p, awal) => {
  try {
    return JSON.parse(await readFile(p, "utf8"));
  } catch {
    return awal;
  }
};

/** game → Map(kode huruf kecil → "aktif" | "arsip") dari data mobile & Roblox. */
export async function kodeKita() {
  const peta = new Map();
  const catat = (c, status) => {
    if (!c?.game || typeof c.code !== "string") return;
    const m = peta.get(c.game) ?? new Map();
    const k = c.code.toLowerCase();
    if (m.get(k) !== "aktif") m.set(k, status);
    peta.set(c.game, m);
  };
  const mobile = await baca(resolve(DATA, "codes.json"), { active: [], archive: [] });
  for (const c of mobile.active ?? []) catat(c, "aktif");
  for (const c of mobile.archive ?? []) catat(c, "arsip");
  try {
    const rb = bacaRoblox(DATA);
    for (const c of rb.active ?? []) catat(c, "aktif");
    for (const c of rb.archive ?? []) catat(c, "arsip");
  } catch {
    /* data Roblox tak terbaca → kandidat Roblox semua tampak "baru"; cuma laporan */
  }
  return peta;
}

/** Ubah pesan mentah jadi catatan feed. Murni, supaya mudah dites. */
export function catatPesan(m, kita) {
  // Pesan sistem "X has added <server> #<channel> to this channel" (type 12):
  // tanda sebuah Follow tersambung — dicatat supaya kelihatan server mana saja
  // yang sudah masuk feed, bukan sebagai pengumuman.
  // message_reference pesan ini menunjuk server asal yang di-Follow → game-nya
  // ikut dicatat (dulu kosong, jadi daftar Follow tampil tanpa nama game).
  const asal = asalPesan(m, PETA_SERVER);
  if (m.type === 12) return { id: m.id, waktu: m.timestamp ?? null, jenis: "follow", game: asal?.game ?? null, platform: asal?.platform ?? null, server: m.content ?? null, kandidat: [] };
  const teks = teksPesan(m);
  const kenal = asal?.game ? kita.get(asal.game) : null;
  // Kode yang BOLEH tampil di situs (pembaca ketat, hadiah verbatim, masa
  // berlaku). `kandidat` di bawah tetap laporan longgar.
  const resmi = kodeDariPengumuman(teks, { asal: m.author?.username ?? "", waktu: m.timestamp });
  return {
    id: m.id,
    waktu: m.timestamp ?? null,
    game: asal?.game ?? null,
    platform: asal?.platform ?? null,
    server: asal?.server ?? m.author?.username ?? null,
    url: asal?.url ?? null,
    channelAsal: m.author?.username ?? null,
    kode: resmi.kode,
    ...(resmi.semuaLamaMati ? { semuaLamaMati: true } : {}),
    kandidat: kandidatKode(teks).map((kode) => ({ kode, status: kenal?.get(kode.toLowerCase()) ?? "baru" })),
    cuplikan: teks.replace(/\s+/g, " ").trim().slice(0, 280),
  };
}

async function main() {
  const token = process.env.DISCORD_BOT_TOKEN;
  const channel = process.env.DISCORD_FEED_CHANNEL;
  if (!token || !channel) {
    console.log("Discord belum di-set (DISCORD_BOT_TOKEN / DISCORD_FEED_CHANNEL) — lewati.");
    return;
  }
  const lama = await baca(OUT, { updatedAt: null, lastIds: {}, pesan: [] });
  const sebabGagal = (e) => ({ 401: "token bot salah/kedaluwarsa", 403: "bot tak punya izin baca channel feed", 404: "ID channel feed salah" })[e.status] ?? e.message;
  // Semua channel kode-resmi* di server KodeGG (batas 15 Follow per channel).
  let daftar;
  try {
    daftar = await channelFeed({ token, channel });
  } catch (e) {
    console.log(`::warning title=Feed Discord gagal::${sebabGagal(e)}`);
    return;
  }
  // Format lama menyimpan satu `lastId` untuk channel utama.
  const lastIds = { ...(lama.lastId ? { [channel]: lama.lastId } : {}), ...(lama.lastIds ?? {}) };
  const mentah = [];
  for (const ch of daftar) {
    try {
      const m = await ambilPesan({ token, channel: ch, after: lastIds[ch] ?? null });
      if (m.length) lastIds[ch] = m.at(-1).id;
      mentah.push(...m);
    } catch (e) {
      console.log(`::warning title=Feed Discord gagal::channel ${ch}: ${sebabGagal(e)}`);
    }
  }
  mentah.sort((a, b) => (BigInt(a.id) < BigInt(b.id) ? -1 : 1));
  const kita = await kodeKita();
  const baru = mentah.map((m) => catatPesan(m, kita));
  const batas = Date.now() - SIMPAN_HARI * 864e5;
  const pesan = [...lama.pesan, ...baru].filter((p) => (Date.parse(p.waktu ?? "") || Date.now()) >= batas).slice(-MAKS_PESAN);
  if (baru.length === 0 && lama.updatedAt) {
    console.log("Feed Discord: tak ada pengumuman baru.");
    return; // jangan ubah berkas (hemat commit)
  }
  await writeFile(OUT, JSON.stringify({ updatedAt: new Date().toISOString(), channel: daftar, lastIds, pesan }, null, 1) + "\n");
  const follow = baru.filter((p) => p.jenis === "follow");
  if (follow.length) console.log(`  + ${follow.length} Follow baru tersambung: ${follow.map((p) => p.server).join(", ")}`);
  const tanpaGame = baru.filter((p) => p.jenis !== "follow" && !p.game).length;
  const kodeBaru = baru.flatMap((p) => p.kandidat.filter((k) => k.status === "baru").map((k) => `${p.game ?? "?"}:${k.kode}`));
  console.log(`✓ Feed Discord (${daftar.length} channel): ${baru.length - follow.length} pengumuman baru${tanpaGame ? ` (${tanpaGame} dari server di luar daftar)` : ""}, kandidat kode belum dikenal: ${kodeBaru.length ? kodeBaru.join(", ") : "-"}`);
}

if (import.meta.url === `file://${process.argv[1]}`) main();
