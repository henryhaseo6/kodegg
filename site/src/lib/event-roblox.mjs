// Jadwal update berikutnya dari event resmi game Roblox (worker/src/event-roblox.mjs →
// worker/data/event-roblox.json).
import { resolve } from "node:path";
import { readJson } from "./jsonCache.mjs";

const CACHE = process.env.KODEGG_EVENT ?? resolve(process.cwd(), "../worker/data/event-roblox.json");

/** Yang belum mulai, paling dekat dulu. Murni. */
export const jadwalTampil = (daftar, now = Date.now()) => (daftar ?? []).filter((e) => Date.parse(e.mulai) > now).sort((a, b) => a.mulai.localeCompare(b.mulai));

export async function loadJadwal(id, now = Date.now()) {
  try { return jadwalTampil((await readJson(CACHE)).jadwal?.[id], now); } catch { return []; } // belum ada data
}

/** "Sabtu, 26 Desember 2026 pukul 21.00 WIB" / "Saturday, 26 December 2026 at 14:00 UTC". */
export function waktuJadwal(iso, lang) {
  const id = lang === "id", d = new Date(iso), zona = id ? "Asia/Jakarta" : "UTC";
  const hari = d.toLocaleDateString(id ? "id-ID" : "en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: zona });
  const jam = d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: zona });
  return id ? `${hari} pukul ${jam.replace(":", ".")} WIB` : `${hari} at ${jam} UTC`;
}
