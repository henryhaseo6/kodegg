// Menempelkan hasil baca gambar (OCR) ke catatan feed Discord versi LAIN (18 Des 2026).
//
// Sejak baca gambar jalan di workflow sendiri (baca-gambar.yml), ia dan run bot lengkap bisa
// menulis worker/data/discord-feed.json bersamaan. Yang digabung hanya hasil OCR-nya, per
// pesan; pesan baru, suntingan, dan penghapusan tetap milik versi `tujuan`. Murni.

const isiTeks = (p) => JSON.stringify([p.cuplikan ?? null, (p.kode ?? []).filter((k) => !k.dariGambar).map((k) => k.code), p.dihapus ?? false]);
const lebihBaru = (a, b) => !!a && (!b || (a.selesai && (!b.selesai || (a.versi ?? 1) > (b.versi ?? 1))) || (!a.selesai && !b.selesai && (a.coba ?? 0) > (b.coba ?? 0)));

/**
 * @param {{pesan?:object[]}} tujuan  feed yang akan ditulis
 * @param {{pesan?:object[]}} sumber  feed yang mungkin memuat hasil OCR lebih baru
 * @returns {{feed:object, jumlah:number}}
 */
export function tempelOcr(tujuan, sumber) {
  const dari = new Map((sumber?.pesan ?? []).filter((p) => p.ocr).map((p) => [p.id, p]));
  let jumlah = 0;
  const pesan = (tujuan?.pesan ?? []).map((p) => {
    const s = dari.get(p.id);
    // Teksnya disunting sesudah gambarnya dibaca → hasilnya bisa tak cocok lagi; dibaca ulang nanti.
    if (!s || !lebihBaru(s.ocr, p.ocr) || isiTeks(s) !== isiTeks(p)) return p;
    jumlah++;
    if (!s.ocr.selesai) return { ...p, ocr: s.ocr };
    return { ...p, kode: s.kode ?? [], ocr: s.ocr, ...Object.fromEntries(["kuota", "kuotaJumlah", "kuotaSegera"].filter((k) => s[k] != null).map((k) => [k, s[k]])) };
  });
  return { feed: jumlah ? { ...tujuan, pesan } : tujuan, jumlah };
}
