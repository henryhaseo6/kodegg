// Isi penghitung anonim untuk SATU hari (WIB), apa adanya, untuk laporan pengunjung harian
// (worker/laporan-pengunjung.mjs). Yang keluar hanya jumlah: dari tabel suara dan laporan kode
// yang diambil cuma banyaknya baris, kolom perangkat dan IP-nya tak pernah dibaca.
//
// Murni: dipakai functions/api/ringkasan.js (D1) dan dites di Node (worker/test/laporan-pengunjung.test.mjs).

import { hariWIB, pastikanSkema as skemaApp } from "./app-hitung-core.mjs";
import { pastikanSkema } from "./hitung-core.mjs";
import { KOLOM } from "./hitung-halaman.mjs";

/** "2027-01-03" → { dari, sampai } ms, batas hari WIB; null bila bukan tanggal yang ada. */
export function batasHari(hari) {
  if (!/^\d{4}-\d\d-\d\d$/.test(hari ?? "")) return null;
  const dari = Date.parse(`${hari}T00:00:00+07:00`);
  return Number.isNaN(dari) || hariWIB(dari) !== hari ? null : { dari, sampai: dari + 864e5 };
}

/** Baris { jenis, kunci, n } → { jenis: { kunci: n } }. */
function perJenis(baris) {
  const o = {};
  for (const { jenis, kunci, n } of baris) (o[jenis] ??= {})[kunci] = n;
  return o;
}

/** @returns null bila `hari` bukan tanggal yang sah atau belum tiba. */
export async function ringkasHari(db, hari, now = Date.now()) {
  const b = batasHari(hari);
  if (!b || b.dari > now) return null;
  await Promise.all([pastikanSkema(db), skemaApp(db)]);
  const semua = async (sql, ...a) => (await db.prepare(sql).bind(...a).all()).results ?? [];
  // Tabelnya dibuat oleh endpoint-nya sendiri: belum ada = belum pernah dipakai.
  const banyak = async (tabel) => {
    try {
      return Number((await db.prepare(`SELECT COUNT(*) n FROM ${tabel} WHERE at >= ? AND at < ?`).bind(b.dari, b.sampai).first())?.n ?? 0);
    } catch {
      return 0;
    }
  };
  const [hitung, rinci, halaman, app, suara, laporan] = await Promise.all([
    semua(`SELECT jenis, kunci, n FROM hitung WHERE hari = ?`, hari),
    semua(`SELECT jenis, kunci, n FROM rinci WHERE hari = ?`, hari),
    semua(`SELECT h, ${KOLOM.join(", ")} FROM halaman WHERE hari = ?`, hari),
    semua(`SELECT jenis, n FROM app_hitung WHERE hari = ?`, hari),
    banyak("vote"),
    banyak("laporan"),
  ]);
  return {
    hari,
    lengkap: now >= b.sampai,
    hitung: { ...perJenis(hitung), ...perJenis(rinci) },
    halaman: Object.fromEntries(halaman.map((x) => [x.h, KOLOM.map((k) => x[k])])), // urutan KOLOM
    app: Object.fromEntries(app.map((x) => [x.jenis, x.n])),
    suara,
    laporan,
  };
}
