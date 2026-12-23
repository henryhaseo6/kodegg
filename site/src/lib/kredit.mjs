// Sumber yang memberi izin dengan syarat kreditnya tampil sebagai tautan di samping TIAP kode
// yang kita pakai. Daftar aktif sudah menaut semua sumbernya (CodeRow), tapi arsip tidak
// menyebut sumber sama sekali — jadi di sana kredit yang diwajibkan dipasang lewat berkas ini.
// whiteoutredeem & kingshotredeem: email izin 21 dan 23 Des 2026 (worker/src/sources/whiteoutredeem.mjs).
export const KREDIT_WAJIB = {
  whiteoutredeem: { nama: "Whiteout Redeem", url: "https://whiteoutredeem.com/whiteout-survival-codes" },
  kingshotredeem: { nama: "Kingshot Redeem", url: "https://kingshotredeem.com/codes" },
};

/** Kredit wajib untuk sebuah kode ({nama, url}), atau null. */
export function kreditWajib(c) {
  for (const s of [c?.source, ...(c?.sources ?? [])]) if (s && Object.hasOwn(KREDIT_WAJIB, s)) return KREDIT_WAJIB[s];
  return null;
}
