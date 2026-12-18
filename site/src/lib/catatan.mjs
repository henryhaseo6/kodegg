// CATATAN GAME: isi yang ditulis sendiri untuk halaman game tertentu (18 Des 2026), di luar
// daftar kode yang dikumpulkan bot. Satu berkas per game di src/catatan/, kunci = ID game.
import animeCrusaders from "../catatan/anime-crusaders.mjs";
import animePixelLegends from "../catatan/anime-pixel-legends.mjs";
import nativeSoutherner from "../catatan/native-southerner.mjs";

const CATATAN = { "anime-crusaders": animeCrusaders, "anime-pixel-legends": animePixelLegends, "native-southerner": nativeSoutherner };
export const catatanGame = (id) => CATATAN[id] ?? null;
export const semuaCatatan = () => Object.entries(CATATAN);

const BARU_MS = 30 * 864e5;
const LEVEL = /(?:at least level|level req:?)\s*(\d+)/i; // tulisan Roblox Den & developer

/**
 * Kode aktif diurutkan menurut peluangnya masih jalan, dari data yang sama dengan kartunya. Murni.
 * @returns {{baru:object[], wajar:object[], ragu:object[], level:{jumlah:number, min:number, maks:number}|null}}
 *   baru = diumumkan developer ≤30 hari; ragu = berbadge CEK DULU; wajar = sisanya.
 */
export function urutanKode(kartu, now = Date.now()) {
  const baru = [], wajar = [], ragu = [], level = [];
  for (const c of kartu) {
    const l = Number(LEVEL.exec(c.reward ?? "")?.[1]) || 0;
    if (l) level.push(l);
    const resmi = Math.max(c.dariDiscord ? Date.parse(c.discordSejak ?? "") || 0 : 0, c.dariDeskripsi ? Date.parse(c.deskripsiSejak ?? "") || 0 : 0);
    if (resmi && now - resmi <= BARU_MS && !c.cekKuota) baru.push(c);
    else if (c.check || c.srcCheck || c.cekKuota || c.staleSince) ragu.push(c);
    else wajar.push(c);
  }
  return { baru, wajar, ragu, level: level.length ? { jumlah: level.length, min: Math.min(...level), maks: Math.max(...level) } : null };
}
