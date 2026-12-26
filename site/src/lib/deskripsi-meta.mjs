// Deskripsi halaman kode untuk hasil pencarian (18 Des 2026). Murni.
//
// Dulu semua halaman Roblox menulis "… auto-updated from RoCodes": tak memberi alasan
// mengeklik, malah menyebut situs lain. Kini isinya fakta halaman itu sendiri: berapa kode
// aktif, kode terbaru + hadiah + tanggalnya, berapa yang dari developer. Jumlah kode expired
// hanya disebut bila tak ada kode aktif (keputusan pemilik situs 18 Des 2026): pencari kode
// mau yang masih bisa dipakai, dan "17 aktif, plus 229 expired" justru terlihat jelek.
// Tanggalnya tanggal KODE, bukan hari ini, jadi teksnya hanya berubah bila isinya berubah.
//
// Kalimat penutup (21 Des 2026, permintaan pemilik situs): "Dicek tiap jam." benar tapi
// menjual terlalu murah. Game Roblox yang Discord resminya masuk ke feed kita menulis
// kecepatannya: kode Discord dibaca jalur cepat tiap 10 menit lalu langsung dideploy
// (diukur 20 Des: 6 kode, median ±12 menit sampai tampil, terlama ±33 menit; makanya
// "biasanya"). Game mobile tak ikut: kodenya menunggu run bot lengkap. Yang lain menulis
// arsipnya. Bila kalimat panjang membuat isi halaman terpotong, isi yang menang dan
// penutupnya kembali ke "Dicek tiap jam."
//
// Panjangnya (26 Des 2026): Bing menandai 291 halaman "Meta descriptions too short". Game yang kodenya
// tak bertanggal cuma menulis "3 active Ishin (Roblox) codes. Checked hourly; …" (74 karakter). Sisa
// tempatnya kini diisi beberapa kode beserta hadiahnya dan ajakan menukar, sepanjang masih muat.

export const MAKS_DESKRIPSI = 155;
// Kode terbaru hanya disebut bila memang masih baru: "newest: …, 13 Aug" di bulan Desember
// justru membuat halamannya terlihat usang, dan tanggal tanpa tahun jadi menyesatkan.
const TERBARU_MS = 90 * 864e5;

const tgl = (ms, lang) => new Date(ms).toLocaleDateString(lang === "id" ? "id-ID" : "en-GB", { day: "numeric", month: "short", timeZone: "Asia/Jakarta" });

/**
 * @param {object} o
 * @param {"id"|"en"} o.lang
 * @param {string} o.nama
 * @param {boolean} [o.roblox]  tulis "(Roblox)" sesudah nama
 * @param {boolean} [o.redeem]  game mobile: "kode redeem X" / "X redeem codes"
 * @param {string|null} [o.sebutan] nama lain kode redeem di gamenya, mis. "CD Key" (NIKKE)
 * @param {number} o.aktif      jumlah kode aktif yang TAMPIL di halaman
 * @param {number} [o.resmi]    di antaranya yang diumumkan/ditulis developer
 * @param {number} [o.arsip]    dipakai hanya bila tak ada kode aktif / gamenya hilang
 * @param {{code:string, reward?:string|null, ms?:number}|null} [o.terbaru] kode terbaru yang bertanggal
 * @param {{code:string, reward?:string|null}[]} [o.contoh] kode aktif yang boleh disebut (lihat kodeContoh)
 * @param {boolean} [o.hilang]  gamenya sudah tak ada di Roblox
 * @param {boolean} [o.discord] kode dari Discord resmi game ini tampil cepat (gameDiscordCepat)
 */
export function deskripsiKode({ lang, nama, roblox = false, redeem = false, sebutan = null, aktif, resmi = 0, arsip = 0, terbaru = null, contoh = [], hilang = false, discord = false, now = Date.now() }) {
  const id = lang === "id", n = roblox ? `${nama} (Roblox)` : nama;
  const cek = id ? "Dicek tiap jam." : "Checked every hour.";
  const cepat = id ? "Kode Discord resmi biasanya tampil dalam 15 menit." : "Official Discord codes usually show up within 15 minutes.";
  const arsipan = id ? "Dicek tiap jam, kode mati diarsipkan." : "Checked hourly; expired codes are archived.";
  const ajakan = id ? "Salin kodenya dan ikuti langkah menukarnya." : "Copy a code and follow the steps to redeem it.";
  // Tiap isi dicoba dengan penutup panjang dulu, lalu yang pendek; dari tiap penutup dipilih teks terpanjang yang muat.
  const tutup = (isi, tambahan = [""], panjang = discord ? cepat : arsipan) => {
    for (const t of isi) for (const p of [panjang, cek]) {
      const semua = tambahan.flatMap((x) => [`${t}${x}. ${p}`, `${t}${x}. ${ajakan} ${p}`]).filter((x) => [...x].length <= MAKS_DESKRIPSI);
      const lengkap = semua.filter((x) => x.startsWith(`${t}: `)); // semua kodenya tersebut: lebih berguna daripada sebagian
      const muat = lengkap.length ? lengkap : semua;
      if (muat.length) return muat.reduce((a, b) => ([...b].length > [...a].length ? b : a));
    }
    return `${isi[isi.length - 1]}. ${cek}`;
  };
  if (hilang) return id
    ? pas([`${nama} sudah tidak tersedia di Roblox. Arsip ${arsip} kode yang pernah dirilis tetap bisa dilihat di sini, bersama game Roblox serupa yang bisa dicoba.`, `${nama} sudah tidak tersedia di Roblox. Arsip ${arsip} kode yang pernah dirilis tetap bisa dilihat di sini.`])
    : pas([`${nama} is no longer available on Roblox. The archive of ${arsip} released code${arsip === 1 ? "" : "s"} is still here, along with similar Roblox games to try.`, `${nama} is no longer available on Roblox. The archive of ${arsip} released code${arsip === 1 ? "" : "s"} is still here.`]);
  if (!aktif) {
    const p = discord ? cepat : cek, kosong = (x) => (id ? `Belum ada kode ${x} yang aktif sekarang.` : `No active ${x} codes right now.`);
    const a = !arsip ? "" : id ? ` Lihat ${arsip} kode kedaluwarsa di arsip` : ` See ${arsip} expired code${arsip === 1 ? "" : "s"} in the archive`;
    const cara = id ? " dan cara menukar kode baru begitu dirilis." : " and how to redeem new ones when they come out.";
    return pas([a && `${kosong(n)}${a}${cara} ${p}`, a && discord && `${kosong(n)}${a}. ${p}`, a && `${kosong(n)}${a}${cara} ${cek}`, a && `${kosong(n)}${a}. ${cek}`, `${kosong(n)} ${p}`, `${kosong(n)} ${cek}`, `${kosong(nama)} ${cek}`].filter(Boolean));
  }
  const s = aktif === 1 ? "" : "s";
  const kepala = (x) => (id ? `${aktif} kode ${redeem ? "redeem " : ""}${sebutan ? `(${sebutan}) ` : ""}${x} aktif` : `${aktif} active ${x} ${redeem ? "redeem " : ""}code${s}${sebutan ? ` (${sebutan}${s})` : ""}`);
  const hadiah = terbaru?.reward && terbaru.reward.length <= 40 ? (id ? ` berhadiah ${terbaru.reward}` : ` for ${terbaru.reward}`) : "";
  const segar = terbaru?.ms > 0 && now - terbaru.ms <= TERBARU_MS;
  const baru = (h) => (!segar ? "" : ` (${id ? "terbaru" : "newest"}: ${terbaru.code}${h}, ${tgl(terbaru.ms, lang)})`);
  const dev = !resmi ? "" : resmi === aktif ? (id ? ", semuanya dari developer" : aktif === 1 ? ", straight from the developer" : ", all from the developer") : id ? `, ${resmi} dari developer` : `, ${resmi} from the developer`;
  const daftar = new Intl.ListFormat(id ? "id-ID" : "en-GB");
  const lain = contoh.filter((c) => !segar || c.code !== terbaru.code);
  // Menyambung kalimat jumlahnya: "3 active X codes: A (hadiah), B and C." bila semuanya tersebut, "…, including A
  // and B." bila sebagian. Bila kode terbaru atau "dari developer" sudah disebut, jadi kalimat sendiri.
  const sebut = (k, h) => {
    const isi = daftar.format(lain.slice(0, k).map((c) => (h && c.reward ? `${c.code} (${c.reward})` : c.code)));
    if (segar) return `. ${id ? "Kode lain:" : "Also active:"} ${isi}`;
    if (dev) return id ? `. Daftarnya memuat ${isi}` : `. The list includes ${isi}`;
    return k === aktif ? `: ${isi}` : id ? `, di antaranya ${isi}` : `, including ${isi}`;
  };
  const tambahan = ["", ...lain.slice(0, 4).flatMap((_, i) => [sebut(i + 1, true), sebut(i + 1, false)])];
  return tutup([
    `${kepala(n)}${baru(hadiah)}${dev}`,
    `${kepala(n)}${baru("")}${dev}`,
    `${kepala(nama)}${baru("")}`,
    `${kepala(nama)}`,
  ], tambahan);
}

// Kandidat pertama yang muat; kalau tak satu pun, yang terpendek apa adanya.
const pas = (list) => list.find((t) => [...t].length <= MAKS_DESKRIPSI) ?? list[list.length - 1];

/**
 * Kode yang boleh disebut di deskripsi: bukan yang diragukan, bukan yang pemilik sumbernya minta tautan di
 * samping tiap kode (deskripsi tak bisa memuat tautan), dan cukup pendek. Hadiah panjang tak ditulis.
 */
export const kodeContoh = (kode, butuhKredit = () => false) =>
  kode.filter((c) => c.code && c.code.length <= 20 && !c.check && !c.srcCheck && !c.cekKuota && !butuhKredit(c) && /[\p{L}\p{N}]$/u.test(c.code)) // "CHESTS!." atau "jr..": titik kalimatnya terbaca bagian kode
    .map((c) => ({ code: c.code, reward: c.reward && c.reward.length <= 28 ? c.reward : null }));
