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
import { ambilPesan, teksPesan, kandidatKode, asalPesan } from "./src/sources/discord.mjs";
import { PETA_SERVER } from "./src/discord-sumber.mjs";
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
  const asal = asalPesan(m, PETA_SERVER);
  const teks = teksPesan(m);
  const kenal = asal?.game ? kita.get(asal.game) : null;
  return {
    id: m.id,
    waktu: m.timestamp ?? null,
    game: asal?.game ?? null,
    platform: asal?.platform ?? null,
    server: asal?.server ?? m.author?.username ?? null,
    url: asal?.url ?? null,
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
  const lama = await baca(OUT, { updatedAt: null, lastId: null, pesan: [] });
  let mentah;
  try {
    mentah = await ambilPesan({ token, channel, after: lama.lastId });
  } catch (e) {
    const sebab = { 401: "token bot salah/kedaluwarsa", 403: "bot tak punya izin baca channel feed", 404: "ID channel feed salah" }[e.status] ?? e.message;
    console.log(`::warning title=Feed Discord gagal::${sebab}`);
    return;
  }
  const kita = await kodeKita();
  const baru = mentah.map((m) => catatPesan(m, kita));
  const batas = Date.now() - SIMPAN_HARI * 864e5;
  const pesan = [...lama.pesan, ...baru].filter((p) => (Date.parse(p.waktu ?? "") || Date.now()) >= batas).slice(-MAKS_PESAN);
  const lastId = mentah.at(-1)?.id ?? lama.lastId;
  if (baru.length === 0 && lama.updatedAt) {
    console.log("Feed Discord: tak ada pengumuman baru.");
    return; // jangan ubah berkas (hemat commit)
  }
  await writeFile(OUT, JSON.stringify({ updatedAt: new Date().toISOString(), lastId, pesan }, null, 1) + "\n");
  const tanpaGame = baru.filter((p) => !p.game).length;
  const kodeBaru = baru.flatMap((p) => p.kandidat.filter((k) => k.status === "baru").map((k) => `${p.game ?? "?"}:${k.kode}`));
  console.log(`✓ Feed Discord: ${baru.length} pengumuman baru${tanpaGame ? ` (${tanpaGame} dari server di luar daftar)` : ""}, kandidat kode belum dikenal: ${kodeBaru.length ? kodeBaru.join(", ") : "-"}`);
}

if (import.meta.url === `file://${process.argv[1]}`) main();
