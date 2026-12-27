// Semua panduan di satu tempat (26 Des 2026): halaman /id/panduan/ dan /en/guides/, bagian Panduan di beranda,
// dan "Panduan game lain" di halaman Panduan. Isinya dari catatan tiap game (src/catatan/), jadi game baru ikut sendiri.
import { loadCatalog } from "./catalog.mjs";
import { catatanGame } from "./catatan.mjs";
import { gambarAtas } from "./gambar-atas.mjs";
import { isiPanduan, kelasGame, kelasPaths, punyaHalaman, subGame, subPaths } from "./halaman-game.mjs";
import { loadRobloxCatalog } from "./roblox.mjs";

/** Yang teramai di depan. `ramai` cuma sebanding di platform yang sama. Murni. */
export const urutPanduan = (daftar) => [...daftar].sort((a, b) => b.ramai - a.ramai);

/** Urutan halaman semua panduan: yang terakhir ditulis atau diperbarui di atas, Roblox dan mobile digabung. Murni. */
export const urutTerbaru = (daftar) => [...daftar].sort((a, b) => Date.parse(b.ubah) - Date.parse(a.ubah));

/** `n` panduan: `nRamai` teramai, lalu `nBaru` yang terakhir diperbarui di antara `calonBaru`; sisa tempat diisi yang teramai berikutnya. */
function pilihPanduan(grup, n, nRamai, nBaru, calonBaru) {
  const urut = urutPanduan(grup), ramai = urut.slice(0, Math.min(n, nRamai));
  const baru = urutTerbaru(calonBaru.filter((g) => !ramai.includes(g))).slice(0, Math.min(nBaru, n - ramai.length));
  return [...ramai, ...baru, ...urut.filter((g) => !ramai.includes(g) && !baru.includes(g))].slice(0, n);
}

/**
 * Delapan panduan untuk beranda (27 Des 2026), supaya kartunya ikut berganti:
 * Roblox = dua teramai + empat panduan BERTOPIK yang terakhir diperbarui, mobile = satu teramai + satu yang terakhir diperbarui.
 * Kekurangan satu pihak diisi pihak lain. Murni.
 */
export function panduanBeranda(daftar, { maks = 8, jatahMobile = 2 } = {}) {
  const roblox = daftar.filter((g) => g.platform === "roblox"), mobile = daftar.filter((g) => g.platform === "mobile");
  const nMobile = Math.min(mobile.length, Math.max(jatahMobile, maks - roblox.length));
  // Cuma yang punya halaman per topik: editan kecil di panduan biasa tak menggeser kartunya.
  return [...pilihPanduan(roblox, maks - nMobile, 2, 4, roblox.filter((g) => g.kelas?.length)), ...pilihPanduan(mobile, nMobile, 1, 1, mobile)];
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
      isi: id.map((x, i) => ({ j: x.j, id: x.h, en: en[i].h })),
      halaman: subGame(g.id).filter((k) => ["event", "hero", "karakter"].includes(k)).map((k) => ({ kunci: k, tautan: subPaths(g.dasar, k) })),
      topikan: Boolean(c.kelas?.topik),
      kelas: kelasGame(c).map((a) => ({ nama: a.kelas.nama, tautan: kelasPaths(g.dasar, a.kelas.slug) })),
    };
  });
  return ["roblox", "mobile"].flatMap((p) => urutPanduan(lengkap.filter((g) => g.platform === p)));
}
