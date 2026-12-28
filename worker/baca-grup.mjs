#!/usr/bin/env node
// Pengumuman grup Roblox → data/grup-roblox.json (aturannya di src/grup-roblox.mjs). Dijalankan di
// update-codes.yml BERSAMAAN dengan "Tarik data", dan tak pernah menggagalkan run. Tanpa AI.
import { readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { bacaRoblox } from "./src/roblox-store.mjs";
import { bacaGrup } from "./src/grup-roblox.mjs";

const DATA = process.env.KODEGG_DATA ?? resolve(dirname(fileURLToPath(import.meta.url)), "data"), BERKAS = resolve(DATA, "grup-roblox.json");
try {
  const games = bacaRoblox(DATA, { arsip: false }).games ?? {}; // dibaca sekarang, sebelum fetch-roblox menulis ulang
  let lama = { v: 1, grup: {}, pesan: [] };
  try { lama = JSON.parse(await readFile(BERKAS, "utf8")); } catch { /* run pertama */ }
  const { grup, pesan, dibaca, log } = await bacaGrup(games, lama);
  for (const l of log) console.log(l);
  if (dibaca) await writeFile(BERKAS, JSON.stringify({ updatedAt: new Date().toISOString(), v: 1, grup, pesan }, null, 1) + "\n");
} catch (e) { console.log(`::warning title=Grup Roblox gagal::${String(e.message ?? e).slice(0, 200)}`); }
