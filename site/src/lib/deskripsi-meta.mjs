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
 * @param {boolean} [o.hilang]  gamenya sudah tak ada di Roblox
 * @param {boolean} [o.discord] kode dari Discord resmi game ini tampil cepat (gameDiscordCepat)
 */
export function deskripsiKode({ lang, nama, roblox = false, redeem = false, sebutan = null, aktif, resmi = 0, arsip = 0, terbaru = null, hilang = false, discord = false, now = Date.now() }) {
  const id = lang === "id", n = roblox ? `${nama} (Roblox)` : nama;
  const cek = id ? "Dicek tiap jam." : "Checked every hour.";
  const cepat = id ? "Kode Discord resmi biasanya tampil dalam 15 menit." : "Official Discord codes usually show up within 15 minutes.";
  const arsipan = id ? "Dicek tiap jam, kode mati diarsipkan." : "Checked hourly; expired codes are archived.";
  // Tiap isi dicoba dengan penutup panjang dulu, lalu yang pendek.
  const tutup = (isi, panjang = discord ? cepat : arsipan) => isi.flatMap((t) => [`${t} ${panjang}`, `${t} ${cek}`]);
  if (hilang) return id ? `${nama} sudah tidak tersedia di Roblox. Arsip ${arsip} kode yang pernah dirilis tetap bisa dilihat di sini.` : `${nama} is no longer available on Roblox. The archive of ${arsip} released code${arsip === 1 ? "" : "s"} is still here.`;
  if (!aktif) {
    const a = !arsip ? "" : id ? ` Lihat ${arsip} kode kedaluwarsa di arsip.` : ` See ${arsip} expired code${arsip === 1 ? "" : "s"} in the archive.`;
    return pas(tutup([id ? `Belum ada kode ${n} yang aktif sekarang.${a}` : `No active ${n} codes right now.${a}`, id ? `Belum ada kode ${nama} yang aktif sekarang.` : `No active ${nama} codes right now.`], discord ? cepat : cek));
  }
  const s = aktif === 1 ? "" : "s";
  const kepala = (x) => (id ? `${aktif} kode ${redeem ? "redeem " : ""}${sebutan ? `(${sebutan}) ` : ""}${x} aktif` : `${aktif} active ${x} ${redeem ? "redeem " : ""}code${s}${sebutan ? ` (${sebutan}${s})` : ""}`);
  const hadiah = terbaru?.reward && terbaru.reward.length <= 40 ? (id ? ` berhadiah ${terbaru.reward}` : ` for ${terbaru.reward}`) : "";
  const segar = terbaru?.ms > 0 && now - terbaru.ms <= TERBARU_MS;
  const baru = (h) => (!segar ? "" : ` (${id ? "terbaru" : "newest"}: ${terbaru.code}${h}, ${tgl(terbaru.ms, lang)})`);
  const dev = !resmi ? "" : resmi === aktif ? (id ? ", semuanya dari developer" : aktif === 1 ? ", straight from the developer" : ", all from the developer") : id ? `, ${resmi} dari developer` : `, ${resmi} from the developer`;
  return pas(tutup([
    `${kepala(n)}${baru(hadiah)}${dev}.`,
    `${kepala(n)}${baru("")}${dev}.`,
    `${kepala(nama)}${baru("")}.`,
    `${kepala(nama)}.`,
  ]));
}

// Kandidat pertama yang muat; kalau tak satu pun, yang terpendek apa adanya.
const pas = (list) => list.find((t) => [...t].length <= MAKS_DESKRIPSI) ?? list[list.length - 1];
