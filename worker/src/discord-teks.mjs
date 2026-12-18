// TEKS LENGKAP pengumuman Discord (18 Des 2026) → data/discord-teks.json.
//
// Pembaca kode selalu membaca teks UTUH, tapi feed (discord-feed.json) hanya menyimpan
// cuplikan 280 huruf, jadi pemeriksaan ulang sesudahnya tak lengkap (permintaan pemilik
// situs). Disimpan di berkas sendiri supaya feed yang dibaca situs & jalur cepat tetap
// ringan. Satu pengumuman per baris (diff git kecil); ikut terbuang bersama catatannya
// di feed. Murni.

export const TEKS_MAKS = 10_000;

/**
 * @param {Record<string,string>} lama   id → teks yang sudah tersimpan
 * @param {Iterable<[string,string]>} baru  [id, teks] hasil baca run ini (kosong = biarkan yang lama:
 *   pengumuman yang DIHAPUS developer tetap punya jejak teksnya)
 * @param {{id:string}[]} pesan  catatan feed yang masih disimpan
 */
export function gabungTeks(lama, baru, pesan) {
  const semua = { ...(lama ?? {}) };
  for (const [id, t] of baru ?? []) if (String(t ?? "").trim()) semua[id] = String(t).slice(0, TEKS_MAKS);
  const ada = new Set((pesan ?? []).map((p) => p.id));
  return Object.fromEntries(Object.entries(semua).filter(([id]) => ada.has(id)).sort(([a], [b]) => (BigInt(a) < BigInt(b) ? -1 : 1)));
}

export const susunTeks = (teks) => `{"v":1,"teks":{\n${Object.entries(teks).map(([id, t]) => `${JSON.stringify(id)}:${JSON.stringify(t)}`).join(",\n")}\n}}\n`;
