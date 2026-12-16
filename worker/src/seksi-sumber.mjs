// SEKSI MENTAH TIAP SUMBER — apa yang benar-benar dikatakan sumber, disimpan
// apa adanya, tak direkonstruksi.
//
// Masalah yang dibereskan. Halaman sumber tak ditarik tiap run (hemat kuota &
// beban), jadi saat dilewati kita memakai "carry-forward": pakai lagi kode dari
// penarikan sebelumnya. Sebelumnya carry-forward itu disusun ulang dari
// KELUARAN KITA SENDIRI — `prev.active`/`prev.archive` disaring field `sources`
// — dan itu melingkar: kita bertanya "apa kata Den?" kepada catatan kita, bukan
// kepada Den.
//
// Kelingkaran itu bocor karena `sources` tak menyimpan SEKSI. Kode yang RoCodes
// daftarkan aktif tapi Den nyatakan mati diarsipkan memakai entri dari daftar
// AKTIF, sehingga arsipnya tercatat bersumber RoCodes saja. Hasilnya 245 dari
// 294 arsip Clover Retribution "milik RoCodes", dan saat RoCodes berbalik
// menyatakan semuanya aktif sementara halaman Den kebetulan dilewati, tak ada
// satu pun vonis expired yang tersisa — 994 kode mati hidup kembali (7 Agu 2026).
//
// Yang disimpan di sini cuma DAFTAR KODE per seksi per sumber per game. Detail
// kode (reward, tanggal) tetap diambil dari data utama saat menyusun ulang;
// yang tak boleh ditebak hanyalah SIAPA menaruh kode itu di seksi MANA. Dengan
// begitu berkasnya kecil: ±711 KB berbanding 14 MB roblox-codes.json.
//
// Entri hanya ditimpa untuk sumber yang BENAR-BENAR ditarik run ini. Sumber yang
// dilewati mempertahankan catatan terakhirnya — itulah gunanya.

import { readFile, writeFile } from "node:fs/promises";

export async function bacaSeksi(berkas) {
  try { return JSON.parse(await readFile(berkas, "utf8")); }
  catch { return { at: null, g: {} }; }
}

/** Catat hasil tarikan NYATA sebuah sumber untuk sebuah game. */
export function catatSeksi(memo, gameId, sumber, hasil, nowMs) {
  const kode = (arr) => [...new Set((arr ?? []).map((c) => String(c.code)).filter(Boolean))];
  const catatan = { a: kode(hasil.active), x: kode(hasil.archive), at: nowMs };
  // `c` = kode aktif yang Den tandai CHECK, apa adanya dari halamannya. Tanpa
  // ini, saat halaman Den dilewati, satu-satunya jejak keraguan Den adalah
  // `check`/`srcCheck` di data KITA — yang juga memuat keraguan buatan kita
  // sendiri (umur >180 hari, vonis editorial). Lihat bawaanSumber.
  if (sumber === "Roblox Den") catatan.c = kode((hasil.active ?? []).filter((c) => c.check));
  ((memo.g[gameId] ??= {})[sumber] = catatan);
}

/**
 * Rapikan kode BAWAAN (sumber dilewati run ini) supaya terbaca seperti hasil
 * tarikan sungguhan dari sumber itu. Objek bawaan adalah catatan KITA, jadi
 * `check`-nya keraguan turunan kita (umur, editorial, pernah mati) dan
 * `srcCheck`-nya bisa berasal dari sumber mana pun. Dibiarkan apa adanya,
 * keraguan itu tercatat ulang sebagai keraguan sumber: 16 Des 2026, 80 kode
 * ber-CEK DULU "dari Den" tanpa satu pun dicatat Den (53 di game tanpa halaman
 * Den), dan jumlahnya naik-turun (81 → 25 → 78) mengikuti jadwal tarik RoCodes.
 *
 * Aturannya meniru apa yang sumber itu sendiri bisa katakan:
 *   RoCodes  tak punya konsep CHECK → check selalu false.
 *   Den      check = tanda CHECK di halamannya, dari memo (`c`). Memo lama yang
 *            belum punya `c` memakai srcCheck tersimpan sebagai pengganti
 *            sementara, sampai halaman itu ditarik lagi (≤6 jam).
 * Objeknya disalin, bukan diubah: data run sebelumnya tetap utuh.
 */
export function bawaanSumber(items, sumber, catatanSeksi) {
  const cek = Array.isArray(catatanSeksi?.c) ? new Set(catatanSeksi.c.map((k) => String(k).toLowerCase())) : null;
  return (items ?? []).map((it) => {
    const kunci = String(it.code).toLowerCase();
    const ragu = sumber === "Roblox Den" ? (cek ? cek.has(kunci) : !!it.srcCheck) : false;
    const { check, srcCheck, ...sisa } = it;
    return ragu ? { ...sisa, check: true } : sisa;
  });
}

/**
 * Susun ulang kontribusi sebuah sumber yang DILEWATI run ini.
 *
 * Seksinya dari memo (fakta yang direkam saat sumber terakhir ditarik); detail
 * kodenya dari `detail` (peta kode→objek, dibangun dari data run sebelumnya
 * TANPA menyaring sumber — penyaringan itulah yang dulu merusak).
 *
 * @returns {{active: object[], archive: object[]}|null} null bila belum pernah
 *   ada catatan untuk pasangan game+sumber ini.
 */
export function susunUlang(memo, gameId, sumber, detail) {
  const s = memo.g?.[gameId]?.[sumber];
  if (!s) return null;
  // Kode yang detailnya TAK ADA di data dilewati, bukan dikarang.
  //
  // Versi pertama fungsi ini memakai cadangan `?? { code: k }`, dan itu bencana
  // kecil: ia melahirkan kode telanjang tanpa tanggal maupun reward, lalu nilai
  // kosong itu tersimpan dan jadi sumber bagi penyusunan berikutnya — hilang
  // selamanya. Terlihat 7 Agu 2026 di Asura: tujuh kode "!redeem …" muncul
  // sebagai AKTIF tanpa tanggal (sehingga aturan sepi-den yang mensyaratkan umur
  // tak bisa menyentuhnya) dan tanpa reward ("Source lists no reward details"),
  // padahal RoCodes memberi keduanya dengan lengkap.
  //
  // Tugas memo ini MENGAWETKAN SEKSI — siapa menaruh kode di daftar aktif atau
  // expired — bukan menghidupkan kode. Kalau detailnya tak kita punya, kode itu
  // memang tak ada pada kita, dan menampilkannya berarti mengarang.
  const ambil = (arr) => (arr ?? []).map((k) => detail.get(String(k).toLowerCase())).filter(Boolean);
  return { active: ambil(s.a), archive: ambil(s.x) };
}

/** Buang game yang sudah tak ada di katalog supaya berkas tak menggelembung. */
export async function simpanSeksi(berkas, memo, idHidup, nowIso) {
  for (const id of Object.keys(memo.g)) if (!idHidup.has(id)) delete memo.g[id];
  memo.at = nowIso;
  await writeFile(berkas, JSON.stringify(memo));
}
