// Statistik kontribusi PRIBADI (halaman Saya/Favorit, Des 2026).
//
// Dihitung di browser dari data pengunjung sendiri: suara "Jalan? ✓/✕"
// (localStorage "kodegg:vote") dan laporan kode baru ("kodegg:lapor"), lalu
// dicocokkan dengan indeks Cari Cepat (/cari-game.json & /cari-kode.json) untuk
// tahu mana yang sudah TERBUKTI. Tak ada yang dikirim; hanya pemiliknya yang
// melihat. Catatan lengkap sisi server ada di worker/src/riwayat-core.mjs.
//
// Sengaja pribadi, bukan papan peringkat publik: tanpa nama (tak ada teks bebas
// untuk dimoderasi) dan tanpa sesuatu untuk dipamerkan (tak ada dorongan
// menimbun suara). Dasar untuk leaderboard kelak — lihat catatan riwayat-core.

/** "game/slug|KODE" → [g, c]. Kode boleh memuat "|", kunci game tidak. */
function pecah(k) {
  const i = k.indexOf("|");
  return i > 0 ? [k.slice(0, i), k.slice(i + 1)] : null;
}

/** Kode aktif & semua kode yang dikenal situs, dari indeks Cari Cepat. */
export function petaIndeks(game, kode) {
  const path = (game?.g ?? []).map((x) => String(x.s ?? "").replace(/\/$/, ""));
  const aktif = new Set();
  const dikenal = new Set();
  const dikenalKecil = new Set();
  for (const [c, gi, on] of kode?.k ?? []) {
    const p = path[gi];
    if (!p) continue;
    const k = `${p}|${c}`;
    dikenal.add(k);
    dikenalKecil.add(k.toLowerCase());
    if (on) aktif.add(k);
  }
  return { aktif, dikenal, dikenalKecil };
}

/**
 * @param {Record<string, number>} vote   isi "kodegg:vote" — "g|kode" → 1 jalan / -1 gagal
 * @param {Record<string, number>} lapor  isi "kodegg:lapor" — "g|kode" → 1 lapor/konfirmasi / -1 gagal
 * @param {ReturnType<typeof petaIndeks> | null} indeks  null = belum dimuat
 * @returns {{dicek:number, jalan:number, gagal:number, game:number, lapor:number,
 *            gagalTerbukti:number|null, laporMasuk:number|null}}
 *   gagalTerbukti — suara ✕ yang kodenya kini tak aktif lagi (suara hanya bisa
 *     diberikan pada kode aktif, jadi kode itu sejak itu diarsipkan sumber)
 *   laporMasuk — laporan yang kodenya kini ada di daftar resmi situs. Kode
 *     mobile tak peka huruf (sama dengan sudahAktif di laporan-core).
 */
export function hitungKontribusi(vote = {}, lapor = {}, indeks = null) {
  const out = { dicek: 0, jalan: 0, gagal: 0, game: 0, lapor: 0, gagalTerbukti: null, laporMasuk: null };
  const games = new Set();
  const gagalKu = [];
  const laporKu = [];
  for (const [k, v] of Object.entries(vote ?? {})) {
    const p = pecah(k);
    if (!p || (v !== 1 && v !== -1)) continue;
    out.dicek++;
    games.add(p[0]);
    if (v === 1) out.jalan++;
    else {
      out.gagal++;
      gagalKu.push(k);
    }
  }
  for (const [k, v] of Object.entries(lapor ?? {})) {
    const p = pecah(k);
    if (!p || v !== 1) continue;
    out.lapor++;
    games.add(p[0]);
    laporKu.push(k);
  }
  out.game = games.size;
  if (indeks) {
    out.gagalTerbukti = gagalKu.filter((k) => !indeks.aktif.has(k)).length;
    out.laporMasuk = laporKu.filter((k) => indeks.dikenal.has(k) || (k.startsWith("game/") && indeks.dikenalKecil.has(k.toLowerCase()))).length;
  }
  return out;
}
