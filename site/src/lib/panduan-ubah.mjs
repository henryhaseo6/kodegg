// PERUBAHAN PANDUAN OLEH BOT (20 Des 2026): isi src/catatan/<game>.mjs tetap ditulis tangan; perubahan
// dari pengumuman developer disimpan terpisah (worker/data/panduan-ubah.json, ditulis
// worker/panduan.mjs) dan ditempelkan di atasnya waktu situs dibangun.
//
// Tiap perubahan menyebut teks LAMA-nya persis. Kalau catatannya sudah diubah tangan, teks lamanya tak
// cocok lagi dan perubahan bot itu diabaikan: tulisan tangan selalu menang.
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

/** Baris tabel & paragraf panduan yang boleh diubah bot: { kunci, bagian, nama?, id, en }. Murni. */
export function poinPanduan(c) {
  const out = [], daftar = (x) => [x ?? []].flat();
  daftar(c?.angka).forEach((a, n) => {
    if (a.ket) out.push({ no: `t${n + 1}.ket`, kunci: ["ket", a.judul.en], bagian: a.judul.en, id: a.ket.id, en: a.ket.en });
    daftar(a.baris).forEach((b, i) => out.push({ no: `t${n + 1}.${i + 1}`, kunci: ["baris", a.judul.en, b.nama.en ?? b.nama], bagian: a.judul.en, nama: b.nama.en ?? b.nama, id: b.id, en: b.en }));
  });
  daftar(c?.lain).forEach((l, i) => out.push({ no: `p${i + 1}`, kunci: ["lain", l.en[0]], bagian: l.en[0], id: l.id[1], en: l.en[1] }));
  return out;
}

/**
 * Tempelkan perubahan yang tayang, urut waktu pengumumannya. Murni; `c` tak diubah.
 * @param {object} c  catatan game · @param {object[]} ubah  perubahan game itu (status "tayang")
 */
export function terapkanUbah(c, ubah) {
  const tayang = (ubah ?? []).filter((u) => u.status === "tayang").sort((a, b) => String(a.waktu).localeCompare(String(b.waktu)));
  if (!c || !tayang.length) return c;
  const hasil = { ...c, ...(c.angka ? { angka: [c.angka].flat().map((a) => ({ ...a, baris: a.baris.map((b) => ({ ...b })) })) } : {}), ...(c.lain ? { lain: [c.lain].flat().map((l) => ({ ...l, id: [...l.id], en: [...l.en] })) } : {}) };
  let terakhir = null;
  for (const u of tayang) {
    const [jenis, judul, nama] = u.kunci, tabel = hasil.angka?.find((a) => a.judul.en === judul);
    const sumber = { waktu: u.waktu, ...(u.url ? { url: u.url } : {}), ...(u.halaman ? { halaman: true } : {}) }; // halaman = wiki/dokumen, bukan pengumuman
    if (jenis === "baris") {
      const i = tabel?.baris.findIndex((b) => (b.nama.en ?? b.nama) === nama && b.id === u.lama.id && b.en === u.lama.en) ?? -1;
      if (i < 0) continue;
      if (u.jenis === "hapus") tabel.baris.splice(i, 1);
      else if (u.jenis === "tambahan") tabel.baris.splice(i + 1, 0, { nama: u.baru.nama, id: u.baru.id, en: u.baru.en, ubah: sumber });
      else Object.assign(tabel.baris[i], { id: u.baru.id, en: u.baru.en, ubah: sumber });
    } else if (jenis === "ket") {
      if (tabel?.ket?.id !== u.lama.id || tabel.ket.en !== u.lama.en) continue;
      tabel.ket = { ...tabel.ket, id: u.baru.id, en: u.baru.en };
    } else {
      const l = hasil.lain?.find((x) => x.en[0] === judul && x.id[1] === u.lama.id && x.en[1] === u.lama.en);
      if (!l) continue;
      l.id[1] = u.baru.id; l.en[1] = u.baru.en; l.ubah = sumber;
    }
    if (!terakhir || u.waktu > terakhir) terakhir = u.waktu;
  }
  return terakhir ? { ...hasil, diperbaruiBot: terakhir } : c;
}

let simpanan;
/** Semua perubahan tersimpan, per game. Dibaca sekali; tanpa berkas → kosong. */
export function semuaUbah() {
  if (simpanan) return simpanan;
  const cwd = process.cwd(), f = [process.env.KODEGG_PANDUAN, resolve(cwd, "../worker/data/panduan-ubah.json"), resolve(cwd, "worker/data/panduan-ubah.json"), resolve(cwd, "data/panduan-ubah.json")].find((x) => x && existsSync(x));
  simpanan = {};
  try { for (const u of f ? JSON.parse(readFileSync(f, "utf8")).ubah : []) (simpanan[u.game] ??= []).push(u); } catch { simpanan = {}; }
  return simpanan;
}
