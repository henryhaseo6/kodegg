// Baca vote ✕ untuk kode RESMI tanpa tanggal berakhir — Discord (berkuota / tanpa masa
// berlaku) & deskripsi game Roblox (lihat src/vote-kuota.mjs) →
// data/vote-kuota.json, dipakai fetch-codes (mobile) & situs (Roblox) untuk
// mengarsipkannya. Jalan tiap jam sesudah baca-discord.mjs. Hanya membaca
// angka publik /api/vote (tanpa data pribadi). Tak pernah menggagalkan run.
import { readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { bacaFeed, kodeDiscord } from "./src/sources/discord-resmi.mjs";
import { gameSlug } from "./src/games.mjs";
import { bacaRoblox } from "./src/roblox-store.mjs";
import { munculUtuh } from "./src/deskripsi-kode.mjs";
import { cariRinci, kunciHalaman, petaVote, matiOlehVote, pilihMati } from "./src/vote-kuota.mjs";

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
  // Kode Discord yang masih aktif / CEK DULU: berkuota, atau tanpa masa berlaku.
  const calon = [];
  for (const platform of ["mobile", "roblox"]) {
    const { aktif } = kodeDiscord(feed, { platform, divote: petaVote(lama.mati) });
    for (const [game, daftar] of aktif) {
      const slug = platform === "roblox" ? robloxGames[game]?.slug ?? null : gameSlug(game);
      if (!slug) continue;
      for (const k of daftar) if (k.kuota || !k.endsAt) calon.push({ game, code: k.code, kunci: kunciHalaman(platform, slug), dari: "discord" });
    }
  }
  // Kode yang SEKARANG tertulis di deskripsi game Roblox (situs mengarsipkannya hanya
  // bila tak ada sumber lain yang mencatatnya aktif, lihat bacaDeskripsi).
  const desk = [];
  try {
    const bacaJson = async (f) => JSON.parse(await readFile(resolve(DATA, "roblox-deskripsi", f), "utf8"));
    const [ai, terkini] = await Promise.all([bacaJson("kode-ai.json"), bacaJson("terkini.json")]);
    const peta = petaVote(lama.mati);
    for (const [game, h] of Object.entries(ai.hasil ?? {})) {
      const teks = terkini.game?.[game]?.teks, slug = robloxGames[game]?.slug;
      if (!teks || !slug) continue;
      for (const k of h.kode ?? []) {
        if (!munculUtuh(teks, k.kode) || matiOlehVote(peta, game, k.kode, k.sejak)) continue;
        desk.push({ game, code: k.kode, kunci: kunciHalaman("roblox", slug), dari: "deskripsi", ...(k.hadiah ? { hadiah: k.hadiah } : {}), ...(k.sejak ? { sejak: k.sejak } : {}) });
      }
    }
  } catch {
    /* belum ada data deskripsi → hanya kode Discord */
  }
  if (!calon.length && !desk.length) {
    console.log("vote kode resmi: tak ada kode yang perlu dicek.");
    return;
  }
  const ambil = async (q) => {
    const res = await fetch(`${SITUS}/api/vote?${q}`, { headers: { "User-Agent": UA } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  };
  let rinci, diperiksa = [...calon, ...desk], cara = "1 permintaan ringkas";
  try {
    const { gagal } = await ambil("gagal=1");
    if (!Array.isArray(gagal)) throw new Error("tanpa daftar");
    const per = new Map(gagal.map(([g, c, ...r]) => [`${g}|${String(c).toLowerCase()}`, r]));
    rinci = (c) => per.get(`${c.kunci}|${c.code.toLowerCase()}`) ?? null;
  } catch (e) {
    // Situs versi lama (belum ter-deploy) → per halaman, kode Discord saja.
    diperiksa = calon;
    const per = new Map();
    for (const kunci of new Set(calon.map((c) => c.kunci))) {
      try {
        per.set(kunci, (await ambil(`g=${encodeURIComponent(kunci)}`)).rinci ?? {});
      } catch (x) {
        console.log(`::warning title=Vote kode resmi::${kunci}: ${x.message}`);
      }
    }
    cara = `${per.size} halaman, kode Discord saja (daftar ringkas belum ada: ${e.message})`;
    rinci = (c) => cariRinci(per.get(c.kunci), c.code);
  }
  const baru = pilihMati(diperiksa, rinci, lama.mati);
  const daftar = Object.values(baru).map((c) => `${c.game}:${c.code} [${c.dari}] (✕ ${c.perangkat} perangkat / ${c.jaringan} jaringan, ✓ ${c.jalan})`);
  console.log(`vote kode resmi: ${diperiksa.length} kode dicek (${cara})${daftar.length ? ` — DIARSIPKAN: ${daftar.join(", ")}` : ", tak ada yang lolos ambang vote"}`);
  if (daftar.length) {
    for (const b of daftar) console.log(`::notice title=Kode diarsipkan vote::${b}`);
    await writeFile(OUT, JSON.stringify({ updatedAt: new Date().toISOString(), mati: { ...(lama.mati ?? {}), ...baru } }, null, 1) + "\n");
  }
}

main().catch((e) => console.log(`::warning title=Vote kode resmi gagal::${String(e.message ?? e).slice(0, 200)}`));
