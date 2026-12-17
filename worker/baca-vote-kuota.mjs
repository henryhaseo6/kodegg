// Baca vote ✕ untuk kode BERKUOTA dari Discord (lihat src/vote-kuota.mjs) →
// data/vote-kuota.json, dipakai fetch-codes (mobile) & situs (Roblox) untuk
// mengarsipkannya. Jalan tiap jam sesudah baca-discord.mjs. Hanya membaca
// angka publik /api/vote (tanpa data pribadi). Tak pernah menggagalkan run.
import { readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { bacaFeed, kodeDiscord } from "./src/sources/discord-resmi.mjs";
import { gameSlug } from "./src/games.mjs";
import { bacaRoblox } from "./src/roblox-store.mjs";
import { lolosVote, cariRinci, kunciHalaman } from "./src/vote-kuota.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const DATA = resolve(HERE, "data");
const FEED = resolve(DATA, "discord-feed.json");
const OUT = resolve(DATA, "vote-kuota.json");
const SITUS = "https://kodegg.com";
const UA = "KodeGGBot/1.0 (+https://kodegg.com)";

async function main() {
  let lama;
  try {
    lama = JSON.parse(await readFile(OUT, "utf8"));
  } catch {
    lama = { updatedAt: null, mati: {} };
  }
  const feed = await bacaFeed(FEED);
  let robloxGames = {};
  try {
    robloxGames = bacaRoblox(DATA).games ?? {};
  } catch {
    /* tanpa data Roblox → kode Roblox dilewati */
  }
  // Kode berkuota yang masih aktif / CEK DULU (yang sudah diarsipkan vote tak dicek lagi).
  const calon = [];
  for (const platform of ["mobile", "roblox"]) {
    const { aktif } = kodeDiscord(feed, { platform, divote: new Set(Object.keys(lama.mati ?? {})) });
    for (const [game, daftar] of aktif) {
      const slug = platform === "roblox" ? robloxGames[game]?.slug ?? null : gameSlug(game);
      if (!slug) continue;
      for (const k of daftar) if (k.kuota) calon.push({ game, code: k.code, kunci: kunciHalaman(platform, slug) });
    }
  }
  if (!calon.length) {
    console.log("vote-kuota: tak ada kode berkuota yang sedang aktif.");
    return;
  }
  const perHalaman = new Map();
  for (const c of calon) perHalaman.set(c.kunci, [...(perHalaman.get(c.kunci) ?? []), c]);
  const baru = [];
  for (const [kunci, daftar] of perHalaman) {
    let rinci;
    try {
      const res = await fetch(`${SITUS}/api/vote?g=${encodeURIComponent(kunci)}`, { headers: { "User-Agent": UA } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      rinci = (await res.json()).rinci ?? {};
    } catch (e) {
      console.log(`::warning title=Vote kode berkuota::${kunci}: ${e.message}`);
      continue;
    }
    for (const c of daftar) {
      const r = cariRinci(rinci, c.code);
      if (!lolosVote(r)) continue;
      const kunciKode = `${c.game}:${c.code.toLowerCase()}`;
      if (lama.mati?.[kunciKode]) continue;
      lama.mati = { ...(lama.mati ?? {}), [kunciKode]: { game: c.game, code: c.code, perangkat: r[0], jaringan: r[1], jalan: r[2] ?? 0, at: new Date().toISOString() } };
      baru.push(`${c.game}:${c.code} (✕ ${r[0]} perangkat / ${r[1]} jaringan, ✓ ${r[2] ?? 0})`);
    }
  }
  console.log(`vote-kuota: ${calon.length} kode berkuota dicek di ${perHalaman.size} halaman${baru.length ? ` — DIARSIPKAN: ${baru.join(", ")}` : ", tak ada yang lolos ambang vote"}`);
  if (baru.length) {
    for (const b of baru) console.log(`::notice title=Kode berkuota diarsipkan vote::${b}`);
    await writeFile(OUT, JSON.stringify({ updatedAt: new Date().toISOString(), mati: lama.mati }, null, 1) + "\n");
  }
}

main().catch((e) => console.log(`::warning title=Vote kode berkuota gagal::${String(e.message ?? e).slice(0, 200)}`));
