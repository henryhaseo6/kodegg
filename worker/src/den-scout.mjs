// Pemantau ekor-panjang Roblox Den: game yang KODENYA baru diperbarui tapi belum
// kita pantau.
//
// Kenapa perlu: discovery utama berbasis chart Roblox (game yang sudah populer).
// Game yang sedang NAIK tak masuk chart, padahal justru di situ permintaan
// pencarian kode paling besar — terbukti 2 Agu 2026: Drag Drive Simulator dapat
// 2.695 view/hari (89,9% dari YouTube search) karena kodenya lagi aktif, sementara
// Tower of Hell yang pemainnya mirip cuma 27 view karena kodenya mati.
//
// Cara kerja: dari sitemap Den, ambil slug yang <lastmod>-nya segar TAPI belum
// kita pantau → tarik halamannya → resolve placeId ke jumlah pemain → yang di
// atas ambang dipantau mulai run berikutnya.
//
// Dibatasi ketat: MAX evaluasi per run, dan slug yang sudah dinilai DIINGAT
// (data/den-scout.json) supaya game kecil tak dicek berulang tiap jam. Jeda
// penilaian ulang BERTINGKAT menurut kedekatan ke ambang (lihat jedaUlang):
// yang nyaris lolos dipantau tiap 2 hari, yang kecil cukup sebulan sekali.
//
// Hasil sapuan awal (2 Agu 2026, 98 slug): 67 game <500 pemain, 20 tak bisa
// di-resolve (kemungkinan delisted), hanya 7 yang >=2.000. Jadi ambang ini
// memang menyaring hampir semuanya — itu tujuannya.
import { fetchRobloxDen } from "./sources/robloxden.mjs";
import { fetchPlayers, cariUniverse, pemainPasti } from "./pemain-roblox.mjs";

const AMBANG = Number(process.env.DEN_SCOUT_MIN_PLAYERS || 2000);
const MAX_EVAL = Number(process.env.DEN_SCOUT_MAX || 15); // evaluasi per run
const SEGAR_MS = 36 * 3600 * 1000; // lastmod dianggap "baru diperbarui"
// Jeda penilaian ulang BERTINGKAT menurut seberapa dekat ke ambang. Satu angka
// tetap (dulu 30 hari) mematikan tujuan utama pemantau ini: game yang sedang
// NAIK justru yang paling berharga, dan game 1.800 pemain hari ini bisa tembus
// 5.000 besok — kalau baru dinilai ulang sebulan lagi, kita telat persis di kasus
// yang kita incar. Sebaliknya game 50 pemain tak perlu dicek tiap hari.
// null = pemainnya TAK DIKETAHUI (Roblox menolak atau halamannya gagal terbaca): besok
// dicoba lagi. Sampai 18 Des 2026 kegagalan itu tercatat 0 dan ditunda 30 hari.
export const jedaUlang = (players) => {
  const H = 24 * 3600 * 1000;
  if (players == null) return H;
  if (players >= AMBANG * 0.6) return 2 * H;  // nyaris lolos → pantau ketat
  if (players >= AMBANG * 0.25) return 7 * H; // berpotensi → mingguan
  return 30 * H;                              // kecil → bulanan
};

/**
 * @param {Map<string, number>} denIndex  slug → lastmod(ms) dari sitemap Den
 * @param {Set<string>} sudahDipantau     slug yang sudah ada di set game kita
 * @param {object} memo                   isi data/den-scout.json (slug → {at, players})
 * @returns {Promise<{tambah: object[], memoBaru: object}>}
 */
export async function scoutDen(denIndex, sudahDipantau, memo = {}) {
  const now = Date.now();
  const kandidat = [...denIndex]
    .filter(([slug, lm]) => lm > 0 && now - lm <= SEGAR_MS && !sudahDipantau.has(slug))
    .filter(([slug]) => { const m = memo[slug]; return !m || now - m.at > jedaUlang(m.players); })
    .sort((a, b) => b[1] - a[1]) // yang paling baru diperbarui dinilai duluan
    .slice(0, MAX_EVAL)
    .map(([slug]) => slug);
  if (!kandidat.length) return { tambah: [], memoBaru: memo };

  const nilai = [];
  for (const slug of kandidat) {
    try {
      const r = await fetchRobloxDen(slug);
      const placeId = r.meta?.placeId ?? null;
      const u = placeId ? await cariUniverse(placeId) : { uid: null, pasti: true };
      nilai.push({ slug, universeId: u.uid, pasti: u.pasti, kode: (r.active ?? []).length, nama: r.meta?.name ?? null });
    } catch (e) {
      nilai.push({ slug, universeId: null, pasti: /HTTP 4(04|10)/.test(e.message), kode: 0, nama: null });
    }
  }
  const jawab = await fetchPlayers(nilai.map((n) => n.universeId).filter(Boolean), { coba: 2 });

  const memoBaru = { ...memo };
  const tambah = [];
  for (const n of nilai) {
    const p = n.universeId ? jawab.hasil[n.universeId] : null;
    const jml = n.universeId ? pemainPasti(n.universeId, jawab) : n.pasti ? 0 : null;
    memoBaru[n.slug] = { at: now, players: jml };
    // Butuh universeId: tanpa itu game tak bisa dipastikan identitasnya (dan
    // pipeline memakainya untuk dedup slug ganda).
    if (jml >= AMBANG && n.universeId && n.kode > 0) {
      tambah.push({ slug: n.slug, universeId: n.universeId, players: jml, name: p?.name || n.nama || n.slug });
    }
  }
  console.log(`[den-scout] menilai ${nilai.length} slug baru → ${tambah.length} lolos ambang ${AMBANG} pemain`);
  for (const t of tambah) console.log(`  + ${t.name} (${t.players} pemain, ${t.slug})`);
  return { tambah, memoBaru };
}
