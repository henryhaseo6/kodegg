// "Update game terbaru" di beranda (24 Des 2026), pengganti "Berita & event terbaru" yang isinya cuma
// HoYoLAB dan Wuthering Waves. Sumbernya sama dengan halaman Update tiap game: tulisan tangan di
// src/catatan/ + ringkasan otomatis pengumuman resmi (lib/update-resmi.mjs). Halaman Berita memakai
// data yang sama untuk SEMUA game (loadUpdateBerita, 25 Des 2026).
import { gambarGaleri, gambarKode, bannerUpdate } from "./banner-event.mjs";
import { catatanGame } from "./catatan.mjs";
import { gambarAtas } from "./gambar-atas.mjs";
import { punyaHalaman, riwayatGame, subPaths, tandaUpdate } from "./halaman-game.mjs";
import { semuaUpdateGame } from "./update-resmi.mjs";

const JAM = 36e5;
const SEGAR_MS = 48 * JAM; // update biasa
const SEGAR_BESAR_MS = 72 * JAM; // update besar masih dicari beberapa hari sesudah rilis
const LONGGAR_MS = 12 * JAM; // `sampai` = akhir hari UTC, sama dengan lib/update-resmi.mjs
// Perbaikan kecil, tips, dan acara di luar gamenya bukan alasan orang membuka gamenya; tetap ada di halaman Update.
const KECIL = /\b(fix(es|ed)?|hot ?fix(es)?|bug ?fix(es)?|quick patch|maintenance|tips?|discord|reddit|twitch|giveaway|contest|survey)\b/i;

/** Update yang layak dipajang, terbaru dulu. `umurMaks(u)` = batas umurnya dalam ms. Murni. */
const layakTampil = (riwayat, umurMaks, now) => (riwayat ?? []).filter((u) => {
  const umur = now - Date.parse(u.waktu ?? "");
  if (!(umur >= 0 && umur <= umurMaks(u))) return false; // termasuk tanggal rusak & jadwal ke depan
  if (u.jenis === "jadwal" || !u.id?.[0] || !u.en?.[0]) return false;
  if (u.sampai && Date.parse(`${u.sampai}T23:59:59Z`) + LONGGAR_MS < now) return false;
  return u.besar || !KECIL.test(u.en[0]);
}).sort((a, b) => Date.parse(b.waktu) - Date.parse(a.waktu));

/** Satu update yang layak mewakili gamenya di beranda, atau null: update besar dulu, lalu yang terbaru. Murni. */
export function wakilUpdate(riwayat, now = Date.now()) {
  const layak = layakTampil(riwayat, (u) => (u.besar ? SEGAR_BESAR_MS : SEGAR_MS), now);
  return layak.find((u) => u.besar) ?? layak[0] ?? null;
}

/** Update satu game untuk halaman Berita: paling banyak `maks` dari `hari` terakhir, update besar didahulukan. Murni. */
export function updateBerita(riwayat, now = Date.now(), { hari = 14, maks = 2 } = {}) {
  const layak = layakTampil(riwayat, () => hari * 24 * JAM, now);
  return [...layak.filter((u) => u.besar), ...layak.filter((u) => !u.besar)].slice(0, maks);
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

const gambarPanduan = (game) => { const c = catatanGame(game); return c?.halaman ? gambarAtas(game, "panduan", c, [])?.src : null; };

/**
 * Gambar sebuah baris update: gambar update-nya, banner event Roblox-nya, lalu gambar resmi gamenya. Galeri cuma ada
 * untuk Roblox; game mobile memakai artwork halaman Panduannya, game tanpa panduan gambar halaman kodenya (user 29 Des
 * 2026: NIKKE dan Mobile Legends di beranda cuma menampilkan ikon). Artwork panduan didahulukan karena gambar halaman
 * kode sebagian bertuliskan versi lama. null = pakai ikon.
 */
export const gambarBaris = (game, u) =>
  u.gambar?.src ?? bannerUpdate(game, u.waktu)?.src ?? gambarGaleri(game)?.src ?? gambarPanduan(game) ?? gambarKode(game)?.src ?? null;

/** Baris update dari semua game yang halamannya terindeks. `pilih(riwayat)` → update yang dipakai dari satu game. */
async function barisUpdate({ mobile, roblox, kodeMobile = [] }, pilih, now) {
  const jumlah = {};
  for (const c of kodeMobile) jumlah[c.game] = (jumlah[c.game] ?? 0) + 1;
  const game = [
    ...mobile.map((g) => ({ id: g.id, nama: g.name, ikon: g.cover ?? "", platform: "mobile", ramai: -g.pop, dasar: `game/${g.slug}`, kode: jumlah[g.id] ?? 0 })),
    // Game yang hilang atau halamannya noindex tak dipajang.
    ...roblox.filter((g) => !g.hilang && g.indexable).map((g) => ({ id: g.id, nama: g.name, ikon: g.icon, platform: "roblox", ramai: g.players, dasar: `roblox/${g.slug}`, kode: g.activeCount })),
  ];
  const calon = [];
  for (const g of game) {
    const berhalaman = punyaHalaman(g.id);
    const riwayat = berhalaman ? await riwayatGame(g.id, now) : (await semuaUpdateGame(g.id)).map(samakan);
    const dasar = berhalaman ? subPaths(g.dasar, "update") : { id: `/id/${g.dasar}/`, en: `/en/${g.dasar}/` };
    for (const u of pilih(riwayat)) {
      const tanda = berhalaman ? `#${tandaUpdate(u, riwayat)}` : "";
      calon.push({
        ...g, waktu: u.waktu, event: u.jenis === "event", judul: { id: u.id[0], en: u.en[0] }, isi: { id: u.id[1] ?? "", en: u.en[1] ?? "" },
        gambar: gambarBaris(g.id, u),
        tautan: { id: dasar.id + tanda, en: dasar.en + tanda },
      });
    }
  }
  return calon;
}

/**
 * @param {{mobile:object[], roblox:object[], kodeMobile?:object[]}} data  mobile: game yang punya halaman kode
 *   (loadCatalog) · roblox: loadRobloxCatalog() · kodeMobile: kode mobile aktif (loadCodes), untuk jumlah kodenya
 */
export const loadUpdateBeranda = async (data, now = Date.now()) =>
  pilihBeranda(await barisUpdate(data, (r) => [wakilUpdate(r, now)].filter(Boolean), now));

/** Halaman Berita: update semua game, terbaru dulu. `maks` menjaga berat halamannya (batas lunak Bing 1 MB). */
export const loadUpdateBerita = async (data, now = Date.now(), maks = 300) =>
  (await barisUpdate(data, (r) => updateBerita(r, now), now)).sort((a, b) => Date.parse(b.waktu) - Date.parse(a.waktu)).slice(0, maks);
