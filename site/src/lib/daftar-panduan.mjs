// Semua panduan di satu tempat (26 Des 2026): halaman /id/panduan/ dan /en/guides/, bagian Panduan di beranda,
// dan "Panduan game lain" di halaman Panduan. Isinya dari catatan tiap game (src/catatan/), jadi game baru ikut sendiri.
import { loadCatalog } from "./catalog.mjs";
import { catatanAsli, catatanGame } from "./catatan.mjs";
import { gambarAtas } from "./gambar-atas.mjs";
import { isiPanduan, kelasGame, kelasPaths, punyaHalaman, subGame, subPaths } from "./halaman-game.mjs";
import { logGame, ubahBesar } from "./log-panduan.mjs";
import { loadRobloxCatalog } from "./roblox.mjs";

/** Yang teramai di depan. `ramai` cuma sebanding di platform yang sama. Murni. */
export const urutPanduan = (daftar) => [...daftar].sort((a, b) => b.ramai - a.ramai);

/** Urutan halaman semua panduan: yang terakhir ditulis atau diperbarui di atas, Roblox dan mobile digabung. Murni. */
export const urutTerbaru = (daftar) => [...daftar].sort((a, b) => Date.parse(b.ubah) - Date.parse(a.ubah));

/**
 * Dua baris panduan di beranda (28 Des 2026), tanpa yang dikunci dan tanpa jatah per platform:
 * `terpopuler` = yang panduannya paling banyak dibuka pengunjung (`urutan`: path game dari lib/populer.mjs;
 * kekurangannya diisi yang teramai), `terbaru` = yang terakhir ditulis atau berubah BESAR di luar itu (`besar`, lib/log-panduan.mjs); tambahan kecil tak menaikkannya. Murni.
 */
export function panduanBeranda(daftar, urutan = [], maks = 6) {
  const per = new Map(daftar.map((g) => [g.dasar, g]));
  const terpopuler = [...new Set([...urutan.map((p) => per.get(p)).filter(Boolean), ...daftar])].slice(0, maks);
  return { terpopuler, terbaru: daftar.filter((g) => !terpopuler.includes(g)).sort((a, b) => Date.parse(b.besar) - Date.parse(a.besar)).slice(0, maks) };
}

/** Panduan sesudah game ini di platform yang sama, memutar: tautannya terbagi rata, bukan ke game teramai terus. Murni. */
export function panduanLain(daftar, id, maks = 5) {
  const p = daftar.find((g) => g.id === id)?.platform ?? "roblox", grup = daftar.filter((g) => g.platform === p);
  const i = grup.findIndex((g) => g.id === id);
  return [...grup.slice(i + 1), ...grup.slice(0, Math.max(i, 0))].slice(0, maks);
}

let janji;
/** Semua game yang punya halaman Panduan: Roblox dulu, lalu mobile, masing-masing dari yang teramai. */
export const loadPanduan = () => (janji ??= muat());
async function muat() {
  const [catalog, roblox] = await Promise.all([loadCatalog(), loadRobloxCatalog()]);
  const game = [
    // Game yang sudah tutup atau halamannya noindex tak dipajang.
    ...roblox.filter((g) => !g.hilang && g.indexable).map((g) => ({ id: g.id, nama: g.name, ikon: g.icon, platform: "roblox", ramai: g.players ?? 0, dasar: `roblox/${g.slug}` })),
    ...catalog.games.filter((g) => g.hasCodes && !g.pensiun).map((g) => ({ id: g.id, nama: g.name, ikon: g.cover, platform: "mobile", ramai: -g.pop, dasar: `game/${g.slug}` })),
  ].filter((g) => punyaHalaman(g.id));
  const lengkap = game.map((g) => {
    const c = catatanGame(g.id), dasar = subPaths(g.dasar, "panduan"), id = isiPanduan(c, "id"), en = isiPanduan(c, "en");
    return {
      ...g, tautan: dasar, topik: c.halaman.topik, ringkas: c.halaman.panduan, gambar: gambarAtas(g.id, "panduan", c, []),
      ubah: [c.diperbarui, c.diperbaruiBot].filter(Boolean).sort((a, b) => Date.parse(a) - Date.parse(b)).at(-1),
      besar: ubahBesar(logGame(g.id, catatanAsli(g.id) ?? c, [])) ?? c.diperbarui, // perubahan besar terakhir
      isi: id.map((x, i) => ({ j: x.j, id: x.h, en: en[i].h })),
      halaman: subGame(g.id).filter((k) => ["event", "hero", "karakter"].includes(k)).map((k) => ({ kunci: k, tautan: subPaths(g.dasar, k) })),
      topikan: Boolean(c.kelas?.topik),
      kelas: kelasGame(c).map((a) => ({ nama: a.kelas.nama, tautan: kelasPaths(g.dasar, a.kelas.slug) })),
    };
  });
  return ["roblox", "mobile"].flatMap((p) => urutPanduan(lengkap.filter((g) => g.platform === p)));
}
