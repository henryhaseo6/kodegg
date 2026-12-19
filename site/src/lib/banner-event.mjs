// Banner event resmi Roblox di halaman Update (scripts/ambil-banner-event.mjs → data/banner-event.json).
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const DEKAT_MS = 8 * 36e5; // pengumuman Discord & event-nya bisa selisih beberapa jam

/** Event yang mulainya paling dekat dengan sebuah update, atau null. Murni. */
export function eventTerdekat(event, waktu) {
  const t = Date.parse(waktu), jarak = (e) => Math.abs(Date.parse(e.eventTime.startUtc) - t);
  return (event ?? []).filter((e) => jarak(e) <= DEKAT_MS).sort((a, b) => jarak(a) - jarak(b))[0] ?? null;
}

let peta;
/** @returns {{src:string, url:string, judul:string}|null} */
export function bannerUpdate(game, waktu) {
  peta ??= (() => { try { return JSON.parse(readFileSync(resolve(process.cwd(), "src/data/banner-event.json"), "utf8")); } catch { return {}; } })();
  const b = peta[game]?.[waktu];
  return b ? { src: `/assets/event/${game}/${b.event}.webp`, url: `https://www.roblox.com/events/${b.event}`, judul: b.judul } : null;
}
