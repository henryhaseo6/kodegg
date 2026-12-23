// CATATAN UNGGAHAN (`log` di data/video-state.json): terbaru dulu, dipotong 300 entri.
//
// Satu fungsi untuk SEMUA penulisnya. Sampai 23 Des 2026 dua penulis memakai urutan
// yang berlawanan: make-videos menaruh entri baru di DEPAN lalu menyimpan 300 pertama,
// sedangkan gabung-state menyimpan urut lama → baru. Begitu catatannya penuh, yang
// terpotong justru unggahan paling BARU — dari 30 video 22–23 Des tersisa 7 entri, dan
// pengaman video dobel (videoTerakhir di make-videos) kehilangan jejaknya.
export const MAKS_CATATAN = 300;

/** Gabungkan satu atau lebih catatan: dedup, terbaru dulu, paling banyak 300 entri. */
export function rapikanCatatan(...daftar) {
  const lihat = new Set();
  return daftar.flatMap((d) => d ?? [])
    .filter((e) => { const k = e.videoId ?? `${e.at}|${e.game}`; return !lihat.has(k) && lihat.add(k); })
    .sort((a, b) => String(b.at).localeCompare(String(a.at)))
    .slice(0, MAKS_CATATAN);
}
