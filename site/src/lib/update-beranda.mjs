// "Update game terbaru" di beranda (24 Des 2026), pengganti "Berita & event terbaru" yang isinya cuma
// HoYoLAB dan Wuthering Waves. Sumbernya sama dengan halaman Update tiap game: tulisan tangan di
// src/catatan/ + ringkasan otomatis pengumuman resmi (lib/update-resmi.mjs).
import { gambarGaleri, bannerUpdate } from "./banner-event.mjs";
import { punyaHalaman, riwayatGame, subPaths, tandaUpdate } from "./halaman-game.mjs";
import { semuaUpdateGame } from "./update-resmi.mjs";

const JAM = 36e5;
const SEGAR_MS = 48 * JAM; // update biasa
const SEGAR_BESAR_MS = 72 * JAM; // update besar masih dicari beberapa hari sesudah rilis
const LONGGAR_MS = 12 * JAM; // `sampai` = akhir hari UTC, sama dengan lib/update-resmi.mjs
// Perbaikan kecil, tips, dan acara di luar gamenya bukan alasan orang membuka gamenya; tetap ada di halaman Update.
const KECIL = /\b(fix(es|ed)?|hot ?fix(es)?|bug ?fix(es)?|quick patch|maintenance|tips?|discord|reddit|twitch|giveaway|contest|survey)\b/i;

/** Satu update yang layak mewakili gamenya di beranda, atau null: update besar dulu, lalu yang terbaru. Murni. */
export function wakilUpdate(riwayat, now = Date.now()) {
  const layak = (riwayat ?? []).filter((u) => {
    const umur = now - Date.parse(u.waktu ?? "");
    if (!(umur >= 0 && umur <= (u.besar ? SEGAR_BESAR_MS : SEGAR_MS))) return false; // termasuk tanggal rusak & jadwal ke depan
    if (u.jenis === "jadwal" || !u.id?.[0] || !u.en?.[0]) return false;
    if (u.sampai && Date.parse(`${u.sampai}T23:59:59Z`) + LONGGAR_MS < now) return false;
    return u.besar || !KECIL.test(u.en[0]);
  }).sort((a, b) => Date.parse(b.waktu) - Date.parse(a.waktu));
  return layak.find((u) => u.besar) ?? layak[0] ?? null;
}

/**
 * Enam game untuk beranda: yang teramai didahulukan, satu baris per game, dan `jatahMobile` tempat
 * untuk game mobile supaya Roblox (jauh lebih banyak) tak memakai semuanya. Kekurangan satu pihak diisi
 * pihak lain. Yang tampil diurutkan dari update terbaru. Murni.
 * @param {{platform:"roblox"|"mobile", ramai:number, waktu:string}[]} calon  `ramai` cuma dibandingkan di platform yang sama
 */
export function pilihBeranda(calon, { maks = 6, jatahMobile = 2 } = {}) {
  const urut = (p) => calon.filter((c) => c.platform === p).sort((a, b) => b.ramai - a.ramai);
  const roblox = urut("roblox"), mobile = urut("mobile");
  const nMobile = Math.min(mobile.length, Math.max(jatahMobile, maks - roblox.length));
  return [...mobile.slice(0, nMobile), ...roblox.slice(0, maks - nMobile)].sort((a, b) => Date.parse(b.waktu) - Date.parse(a.waktu));
}

/** Bentuk entri otomatis disamakan dengan tulisan tangan: `id`/`en` = [judul, isi]. */
const samakan = (u) => (u.judul ? { ...u, id: [u.judul.id, u.isi?.id], en: [u.judul.en, u.isi?.en] } : u);

/**
 * @param {object[]} mobile  game mobile yang punya halaman kode (loadCatalog)
 * @param {object[]} roblox  loadRobloxCatalog()
 * @param {object[]} kodeMobile  kode mobile aktif (loadCodes), untuk jumlah kode tiap game
 */
export async function loadUpdateBeranda({ mobile, roblox, kodeMobile = [] }, now = Date.now()) {
  const jumlah = {};
  for (const c of kodeMobile) jumlah[c.game] = (jumlah[c.game] ?? 0) + 1;
  const game = [
    ...mobile.map((g) => ({ id: g.id, nama: g.name, ikon: g.cover ?? "", platform: "mobile", ramai: -g.pop, dasar: `game/${g.slug}`, kode: jumlah[g.id] ?? 0 })),
    // Game yang hilang atau halamannya noindex tak dipajang di beranda.
    ...roblox.filter((g) => !g.hilang && g.indexable).map((g) => ({ id: g.id, nama: g.name, ikon: g.icon, platform: "roblox", ramai: g.players, dasar: `roblox/${g.slug}`, kode: g.activeCount })),
  ];
  const calon = [];
  for (const g of game) {
    const berhalaman = punyaHalaman(g.id);
    const riwayat = berhalaman ? await riwayatGame(g.id, now) : (await semuaUpdateGame(g.id)).map(samakan);
    const u = wakilUpdate(riwayat, now);
    if (!u) continue;
    const tanda = berhalaman ? `#${tandaUpdate(u, riwayat)}` : "";
    const dasar = berhalaman ? subPaths(g.dasar, "update") : { id: `/id/${g.dasar}/`, en: `/en/${g.dasar}/` };
    calon.push({
      ...g, waktu: u.waktu, event: u.jenis === "event", judul: { id: u.id[0], en: u.en[0] }, isi: { id: u.id[1] ?? "", en: u.en[1] ?? "" },
      gambar: u.gambar?.src ?? bannerUpdate(g.id, u.waktu)?.src ?? gambarGaleri(g.id)?.src ?? null,
      tautan: { id: dasar.id + tanda, en: dasar.en + tanda },
    });
  }
  return pilihBeranda(calon);
}
