// CATATAN UNGGAHAN (`log` di data/video-state.json): terbaru dulu, dipotong 300 entri.
//
// Satu fungsi untuk SEMUA penulisnya. Sampai 23 Des 2026 dua penulis memakai urutan
// yang berlawanan: make-videos menaruh entri baru di DEPAN lalu menyimpan 300 pertama,
// sedangkan gabung-state menyimpan urut lama → baru. Begitu catatannya penuh, yang
// terpotong justru unggahan paling BARU — dari 30 video 22–23 Des tersisa 7 entri, dan
// pengaman video dobel (videoTerakhir di make-videos) kehilangan jejaknya.
import { readFileSync, writeFileSync } from "node:fs";

export const MAKS_CATATAN = 300;

// RIWAYAT VIDEO (video-state.json). 27 Des 2026 dua penulisnya memakai indentasi berbeda, git menyambung
// keduanya jadi JSON rusak, dan make-videos membaca berkas rusak itu sebagai riwayat KOSONG: 4.000 penanda
// "sudah divideokan" hilang dan puluhan video terbit dua kali. Sejak itu semua penulis lewat susunRiwayat,
// dan riwayat yang tak terbaca menghentikan video, bukan dianggap kosong.
export const MIN_RIWAYAT = 1000; // riwayat asli selalu penuh (4.000 penanda)
export const susunRiwayat = (state) => JSON.stringify(state, null, 1) + "\n";
export const tulisRiwayat = (berkas, state) => writeFileSync(berkas, susunRiwayat(state));

export class RiwayatRusak extends Error {}
/** Baca riwayat video. Tak terbaca atau menyusut drastis → RiwayatRusak; tak pernah mengembalikan riwayat kosong. */
export function bacaRiwayat(berkas, { min = MIN_RIWAYAT } = {}) {
  let s;
  try { s = JSON.parse(readFileSync(berkas, "utf8")); } catch (e) { throw new RiwayatRusak(`riwayat video tak terbaca (${e.message})`); }
  const n = Object.keys(s?.posted ?? {}).length;
  if (n < min) throw new RiwayatRusak(`riwayat video cuma ${n} penanda, seharusnya paling sedikit ${min}`);
  return { ...s, log: s.log ?? [] };
}

/** Gabungkan satu atau lebih catatan: dedup, terbaru dulu, paling banyak 300 entri. */
export function rapikanCatatan(...daftar) {
  const lihat = new Set();
  return daftar.flatMap((d) => d ?? [])
    .filter((e) => { const k = e.videoId ?? `${e.at}|${e.game}`; return !lihat.has(k) && lihat.add(k); })
    .sort((a, b) => String(b.at).localeCompare(String(a.at)))
    .slice(0, MAKS_CATATAN);
}
