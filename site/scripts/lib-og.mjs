// Bagian gen-og.mjs yang bisa diuji tanpa menggambar.
import { createHash } from "node:crypto";

/** Sidik dari beberapa bahan (Buffer/teks; null = bahannya tak ada). Panjang ikut dihitung supaya batas antar-bahan jelas. */
export function sidik(...bahan) {
  const h = createHash("sha1");
  for (const b of bahan) {
    const isi = b === null ? null : Buffer.from(b);
    h.update(isi === null ? "-;" : `${isi.length};`);
    if (isi) h.update(isi);
  }
  return h.digest("hex");
}

/** Isi catatan sidik; rusak atau tak ada = kosong, jadi semua kartu digambar ulang. */
export function bacaSidik(isi) {
  try {
    const o = JSON.parse(String(isi));
    return o && typeof o === "object" && !Array.isArray(o) ? o : {};
  } catch {
    return {};
  }
}

/** Kartu dipakai ulang hanya bila sidiknya sama DAN berkasnya benar-benar ada. */
export function pilahKartu(perlu, tersimpan, berkas) {
  const ada = new Set(berkas), gambar = [], pakaiUlang = [];
  for (const [id, s] of Object.entries(perlu)) (Object.hasOwn(tersimpan, id) && tersimpan[id] === s && ada.has(`${id}.png`) ? pakaiUlang : gambar).push(id);
  return { gambar, pakaiUlang };
}

/** Kartu milik game yang sudah tak terdaftar. */
export const berkasUsang = (perlu, berkas) => berkas.filter((f) => f.endsWith(".png") && !Object.hasOwn(perlu, f.slice(0, -4)));

/** Jalankan `kerja` untuk tiap butir, paling banyak `maks` sekaligus. Satu gagal = semuanya gagal. */
export async function serentak(butir, kerja, maks = 4) {
  const antre = [...butir];
  await Promise.all(Array.from({ length: Math.min(maks, antre.length) }, async () => {
    while (antre.length) await kerja(antre.shift());
  }));
}
