// GAME YANG HILANG DARI ROBLOX (dihapus, di-private, atau ditutup developernya).
//
// Diisi ke data game tiap run; situs membaca `hilangSejak` untuk memasang pemberitahuan
// "GAME SUDAH TUTUP" dan memindahkan semua kodenya ke arsip (GameTutup.astro).
//   hilangBerturut = jumlah run berturut-turut game ini tak dijawab API Roblox
//   hilangPertama  = pertama kali tak ditemukan
//   hilangSejak    = sudah dinyatakan tutup; tanggalnya = hilangPertama
//
// Hitungannya WAJIB dibawa dari run sebelumnya: data tiap game disusun ulang dari nol
// saat halaman sumbernya ditarik. Sampai 23 Des 2026 hitungannya ikut terbuang, jadi
// selalu kembali ke 1 dan tak pernah mencapai batas — 36 game yang sudah tak ada di
// Roblox tetap tampil dengan ±250 kode "aktif" (ketahuan dari komentar penonton video
// Anime High School RP). Cuma MMV yang lolos, karena sumbernya tak pernah ditarik lagi.

/** Tiga run: API Roblox sesekali melewatkan satu entri walau jawabannya 200. */
export const RUN_MIN = 3;
/**
 * …DAN 48 jam. Developer kadang menutup gamenya sebentar untuk perbaikan: Kaiju Alpha
 * punya 11 ribu pemain sejam sebelum hilang (22 Des 2026). Menulis "kodenya tak bisa
 * ditukar lagi" sesudah tiga jam terlalu cepat.
 */
export const JAM_MIN = 48;

/**
 * Tanggal hilang yang sebenarnya, ditelusuri dari riwayat git (run pertama tanpa jumlah
 * pemain). Hanya untuk game yang sudah lama hilang waktu hitungannya diperbaiki — tanpa
 * ini semuanya akan tertulis "tutup sejak 23 Desember 2026".
 * soccer-card-draft: sudah tak ada saat diperiksa 14 Agu 2026. pokemon-brick-bronze,
 * des-hood, obby-…-scooter: tak pernah terlihat punya pemain, jadi dipakai tanggal
 * pertama tercatat tanpa data.
 */
export const SEJAK_RIWAYAT = {
  "mmv": "2026-09-24T21:04:52.000Z",
  "soccer-card-draft": "2026-08-14T00:00:00.000Z",
  "paint-or-die": "2026-08-23T01:04:59.000Z",
  "pokemon-brick-bronze-roria-conquest-1skh": "2026-09-04T00:00:00.000Z",
  "incommunication": "2026-09-08T00:06:01.000Z",
  "des-hood": "2026-09-14T12:00:00.000Z",
  "souls-crossover-x": "2026-09-28T19:15:10.000Z",
  "spin-a-superhero": "2026-09-28T22:05:42.000Z",
  "divine-battleground": "2026-09-30T16:09:31.000Z",
  "obby-but-you-re-on-a-scooter": "2026-10-01T12:00:00.000Z",
  "clover-legends": "2026-10-06T23:04:46.000Z",
  "clover-origins": "2026-10-13T20:28:49.000Z",
  "spin-a-fem": "2026-10-15T18:07:55.000Z",
  "clover-time": "2026-10-23T01:06:04.000Z",
  "anime-high-school-rp": "2026-10-23T23:07:42.000Z",
  "birmingham-vehicle-simulator": "2026-10-29T00:07:42.000Z",
  "1-pickaxe-swing-for-eggs": "2026-11-06T22:05:59.000Z",
  "vampire-life": "2026-11-18T16:06:11.000Z",
  "undertale-fight": "2026-11-19T07:21:49.000Z",
  "paint-or-seek": "2026-11-23T13:35:13.000Z",
  "rng-battles": "2026-11-29T12:06:47.000Z",
  "build-a-base-and-steal": "2026-11-29T15:06:57.000Z",
  "age-of-titans": "2026-12-03T01:07:26.000Z",
  "rooster-rivals": "2026-12-04T00:07:59.000Z",
  "anime-ragdoll-engine": "2026-12-05T00:07:48.000Z",
  "krn-crosshair": "2026-12-05T00:07:48.000Z",
  "chameleon": "2026-12-06T13:07:51.000Z",
  "dummy-lab": "2026-12-07T12:07:19.000Z",
  "ragdoll-playground": "2026-12-07T14:05:44.000Z",
  "bonebox-engine": "2026-12-07T15:07:45.000Z",
  "start-your-soccer-career": "2026-12-12T22:06:40.000Z",
  "shred": "2026-12-15T12:10:15.000Z",
  "1-hedgehog-evolve": "2026-12-17T08:07:08.000Z",
  "my-chiikawa-restaurant": "2026-12-21T09:32:17.000Z",
  "realistic-ragdoll-soccer": "2026-12-22T22:06:30.000Z",
  "kaiju-alpha": "2026-12-22T23:06:27.000Z",
};

const bersihkan = (g) => { delete g.hilangBerturut; delete g.hilangPertama; delete g.hilangSejak; };

/**
 * Perbarui catatan hilang satu game (mutasi `g`).
 * @param {object} g    data game run ini
 * @param {object} [lalu] data game run sebelumnya
 * @param {{id: string, ada: boolean, diperiksa: boolean, tanpaRating?: boolean, now?: number}} o
 *   ada         = API Roblox menjawab game ini
 *   diperiksa   = pertanyaannya benar-benar dijawab; batch yang gagal (429) bukan bukti apa pun
 *   tanpaRating = gamenya ada, tapi disembunyikan Roblox karena belum punya rating usia → bukan tutup
 */
export function catatHilang(g, lalu, { id, ada, diperiksa, tanpaRating = false, now = Date.now() }) {
  if (ada || (diperiksa && tanpaRating)) return bersihkan(g);
  for (const k of ["hilangBerturut", "hilangPertama", "hilangSejak"]) if (g[k] == null && lalu?.[k] != null) g[k] = lalu[k];
  if (!diperiksa) return;
  g.hilangBerturut = (g.hilangBerturut ?? 0) + 1;
  // Riwayat hanya berlaku untuk hilang yang LAMA: game yang tadi masih punya pemain baru hilang sekarang.
  const riwayat = lalu?.players == null ? SEJAK_RIWAYAT[id] : null;
  g.hilangPertama ??= riwayat ?? g.hilangSejak ?? new Date(now).toISOString();
  if (g.hilangSejak || (g.hilangBerturut >= RUN_MIN && now - Date.parse(g.hilangPertama) >= JAM_MIN * 36e5)) g.hilangSejak = g.hilangPertama;
}
