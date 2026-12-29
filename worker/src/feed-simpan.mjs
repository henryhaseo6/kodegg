// Pesan mana yang tetap disimpan di data/discord-feed.json (29 Des 2026). Murni.
//
// Dulu semua pesan dibatasi 1000 terakhir. Sejak pengumumannya 110-260 sehari, itu cuma ±5 hari,
// padahal kode resmi dipakai 30 hari: batas waktu, hadiah, dan status resminya ikut hilang (Roll for
// Cars ADVENT23/ADVENT24 tampil tanpa batas waktu). Batas jumlah sekarang hanya untuk pesan TANPA kode.
//
// Lewat 30 hari, pesan bertahan selama kodenya masih berlaku (30 Des 2026): Tears of Themis TQR1LHVMAJ
// diumumkan 18 Des dan berlaku sampai 17 Jan, NTE WINTERGIFTNTE sampai 31 Jan.
import { gantikanForward } from "./kotak-masuk.mjs";
import { keluargaGame } from "./discord-sumber.mjs";

export const SIMPAN_HARI = 30;
// Sesudah batas waktunya lewat pesannya masih disimpan sebentar, supaya kodenya masuk arsip sebagai mati
// dan tak dihidupkan lagi oleh situs lain yang telat membuangnya.
export const SESUDAH_MATI_HARI = 7;
// Sama dengan batas waras kodeDiscord: batas waktu lebih dari setahun = salah tulis atau bercanda
// (Volleyball Legends HURRY_BEFORE_ITS_GONE, "berakhir" 2028).
const BERLAKU_MAKS_HARI = 366;
export const MAKS_TANPA_KODE = 1000;

/** Pesan yang menentukan nasib sebuah kode: memuat kode, menyatakannya mati, atau menahannya untuk dicek. */
export const berkode = (p) => !!(p?.kode?.length || p?.kodeMati?.length || p?.semuaLamaMati || p?.ragu?.length || p?.ocr?.ragu?.length);

const waktu = (p) => Date.parse(p.waktu ?? "") || 0;

/** Salah satu kodenya masih berlaku, atau baru saja berakhir. */
const masihDipakai = (p, now) => (p.kode ?? []).some((k) => {
  const akhir = Date.parse(k.endsAt ?? "") || 0;
  return akhir + SESUDAH_MATI_HARI * 864e5 > now && akhir - waktu(p) <= BERLAKU_MAKS_HARI * 864e5;
});

/**
 * Pesan lewat 30 hari yang tetap disimpan: kodenya masih berlaku, atau pesan LAIN tentang kode yang tersimpan itu.
 * Tanpa yang kedua, "kode X sudah mati" terbuang lebih dulu daripada pengumuman X, lalu X hidup lagi.
 * Pesan yang memuat batas waktu kode yang diumumkan ulang TANPA batas waktu juga ikut, selama yang ulang itu disimpan:
 * kodeDiscord mengambil batasnya dari sana (Survive Dr Doom UPDATE6-15MIN akan tampil aktif lagi tanpa itu).
 */
function tuaDisimpan(tua, muda, now) {
  const simpan = new Set(tua.filter((p) => masihDipakai(p, now)));
  const keluarga = (g) => keluargaGame(g)[0], kunci = (g, code) => `${keluarga(g)}:${String(code).toLowerCase()}`;
  const kodeDi = (p) => (p.kode ?? []).map((k) => kunci(k.game ?? p.game, k.code));
  for (let n = -1; n !== simpan.size;) {
    n = simpan.size;
    const kode = new Set([...simpan].flatMap(kodeDi)), sejak = new Map();
    for (const p of simpan) if (p.kode?.length) for (const g of new Set(p.kode.map((k) => k.game ?? p.game))) sejak.set(g, Math.min(sejak.get(g) ?? Infinity, waktu(p)));
    for (const p of tua) {
      if (simpan.has(p)) continue;
      const soalKode = [...kodeDi(p), ...(p.kodeMati ?? []).map((x) => kunci(p.game, x))].some((k) => kode.has(k));
      if (soalKode || (p.semuaLamaMati && waktu(p) > (sejak.get(p.game) ?? Infinity))) simpan.add(p);
    }
  }
  const tanpaBatas = new Set(muda.flatMap((p) => (p.kode ?? []).filter((k) => !k.endsAt && !k.permanen).map((k) => kunci(k.game ?? p.game, k.code))));
  for (const p of tua) if ((p.kode ?? []).some((k) => k.endsAt && tanpaBatas.has(kunci(k.game ?? p.game, k.code)))) simpan.add(p);
  return simpan;
}

/** Buang yang lebih tua dari SIMPAN_HARI (kecuali tuaDisimpan), dan pesan tanpa kode di luar MAKS_TANPA_KODE terakhir. Urutan tetap. */
export function pangkasFeed(pesan, { now = Date.now(), maks = MAKS_TANPA_KODE } = {}) {
  const batas = now - SIMPAN_HARI * 864e5, muda = (p) => (waktu(p) || now) >= batas;
  const simpan = tuaDisimpan((pesan ?? []).filter((p) => !muda(p)), (pesan ?? []).filter(muda), now);
  const segar = (pesan ?? []).filter((p) => muda(p) || simpan.has(p));
  let lebih = segar.filter((p) => !berkode(p)).length - maks;
  return segar.filter((p) => berkode(p) || lebih-- <= 0);
}

/**
 * Pesan berkode yang ada di versi feed lama tapi sudah terbuang dari `kini`, digabung kembali pada
 * urutan aslinya. Keadaan TERAKHIR tiap pesan yang dipakai (suntingan, OCR, hasil AI, penarikan).
 * @param {object[]} kini    catatan feed sekarang; tak satu pun diubah kecuali forward yang sudah digantikan
 * @param {object[][]} versi  catatan feed dari versi-versi lama, urut lama → baru
 * @returns {{ pesan: object[], pulih: object[] }}
 */
export function pulihkanBerkode(kini, versi, { now = Date.now() } = {}) {
  const ada = new Set((kini ?? []).map((p) => p.id)), terakhir = new Map();
  for (const daftar of versi ?? []) for (const p of daftar ?? []) if (!ada.has(p.id)) terakhir.set(p.id, p);
  const tambah = [...terakhir.values()].filter(berkode);
  const semua = gantikanForward([...tambah, ...(kini ?? [])].sort((a, b) => (BigInt(a.id) < BigInt(b.id) ? -1 : 1)));
  // Tanpa batas jumlah: memulihkan tak boleh sekaligus membuang pesan lain.
  const pesan = pangkasFeed(semua.filter((p) => ada.has(p.id) || berkode(p)), { now, maks: Infinity });
  return { pesan, pulih: pesan.filter((p) => !ada.has(p.id)) };
}
