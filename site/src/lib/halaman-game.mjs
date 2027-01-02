// HALAMAN TAMBAHAN PER GAME (19 Des 2026): /update/ dan /panduan/ di bawah halaman kodenya.
//
// Hanya untuk game yang catatannya punya `halaman` (src/catatan/<game>.mjs), jadi tak ada halaman
// tipis yang lahir sendiri dari data. Satu halaman update per game, bukan satu per pengumuman:
// riwayat yang ditulis tangan disambung ringkasan otomatis dari Discord resmi (lib/update-resmi.mjs).
import { catatanGame, semuaCatatan } from "./catatan.mjs";
import { semuaUpdateGame } from "./update-resmi.mjs";

export const SUB = { update: { id: "update", en: "updates" }, panduan: { id: "panduan", en: "guide" }, event: { id: "event", en: "events" }, hero: { id: "hero", en: "heroes" }, karakter: { id: "karakter", en: "characters" } };
export const SUB_KEYS = Object.keys(SUB);
/** Halaman yang dipunyai satu game: Event & Hero (Whiteout Survival) dan Karakter (Reverse: 1999) hanya bila catatannya punya datanya. */
export const subGame = (id) => SUB_KEYS.filter((k) => !["event", "hero", "karakter"].includes(k) || catatanGame(id)?.[k]);
/** Syarat minimal supaya halaman Update layak berdiri sendiri (dijaga test/halaman-game.test.mjs). */
export const MIN_UPDATE = 10;
/**
 * Halaman Update layak berdiri sendiri? Sepuluh entri, atau tujuh entri yang isinya tebal: game muda seperti Build an AI
 * (21 Des 2026) baru punya 8 update, tapi 39 butir rincian. Yang dijaga isinya, bukan sekadar jumlah judulnya.
 */
export const cukupUpdate = (c) => c.update.length >= MIN_UPDATE || (c.update.length >= 7 && c.update.reduce((n, u) => n + (u.rincian?.id.length ?? 0), 0) >= 30);

export const punyaHalaman = (id) => !!catatanGame(id)?.halaman;
/** ID semua game yang punya halaman tambahan. */
export const gameBerhalaman = () => semuaCatatan().filter(([, c]) => c.halaman).map(([id]) => id);

/** @param {string} dasar  bagian URL sesudah bahasa: "roblox/anime-crusaders" atau "game/<slug>" */
export const subPaths = (dasar, kunci) => ({ id: `/id/${dasar}/${SUB[kunci].id}/`, en: `/en/${dasar}/${SUB[kunci].en}/` });
export const subDariSlug = (slug, lang) => SUB_KEYS.find((k) => SUB[k][lang] === slug) ?? null;

/**
 * Riwayat lengkap, terbaru dulu: tulisan tangan + yang diringkas otomatis SESUDAH tulisan terakhir
 * (yang sebelum itu sudah tercakup). Jadwal maintenance yang sudah lewat dibuang. Murni.
 */
export function gabungRiwayat(catatan, otomatis, now = Date.now()) {
  const tulis = (catatan.update ?? []).map((u) => ({ ...u, otomatis: false }));
  const batas = Date.parse(tulis[0]?.diumumkan ?? tulis[0]?.waktu ?? "") + 60_000 || 0; // detiknya dibulatkan di catatan
  const auto = (otomatis ?? [])
    .filter((u) => u.judul?.id && u.judul?.en && Date.parse(u.waktu) > batas)
    .filter((u) => u.jenis !== "jadwal" || (u.sampai ? Date.parse(`${u.sampai}T23:59:59Z`) : Date.parse(u.waktu) + 3 * 864e5) > now)
    .map((u) => ({
      waktu: u.waktu, url: u.url, kode: u.kode ?? [], jenis: u.jenis, id: [u.judul.id, u.isi.id], en: [u.judul.en, u.isi.en], otomatis: true,
      ...(u.besar ? { besar: true } : {}), ...(u.rincian ? { rincian: u.rincian } : {}), // worker/src/entri-update.mjs
    }));
  const semua = [...auto, ...tulis].sort((a, b) => Date.parse(b.waktu) - Date.parse(a.waktu));
  // Penanda #tautan: nama update bisa berulang ("WINTER UPDATE" tiap tahun). Yang tertua memakai
  // penanda polos, jadi tautan yang sudah beredar tak pernah berpindah.
  const pakai = new Set();
  return semua.reverse().map((u) => {
    const dasar = jangkar(u.en[0]) || `update-${u.waktu.slice(0, 10)}`;
    let j = dasar;
    for (let n = 2; pakai.has(j); n++) j = `${dasar}-${n}`;
    if (u.besar) pakai.add(j);
    return { ...u, jangkar: j };
  }).reverse();
}

/** `id` artikel sebuah update di halamannya: namanya untuk update besar dan yang ditautkan di ringkasan, jamnya untuk sisanya. */
export const tandaUpdate = (u, riwayat) => (u.besar || u === (riwayat.find((x) => x.besar) ?? riwayat[0]) ? u.jangkar : `u-${Date.parse(u.waktu)}`);

export const riwayatGame = async (id, now = Date.now()) => gabungRiwayat(catatanGame(id), await semuaUpdateGame(id), now);

/** Penanda #tautan dari judul update: "UPDATE 11.5 SUN & MOON" → "update-11-5-sun-moon". */
export const jangkar = (s) => s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/**
 * Bagian catatan menurut halamannya: `soal: "kode"` tetap di halaman kode, `soal: "update"` di
 * halaman Update, `soal: "hero"` di halaman Hero, `soal: "event"` di halaman Event, sisanya di Panduan.
 */
export const menurutSoal = (daftar, soal) => [daftar ?? []].flat().filter((x) => (x.soal ?? "panduan") === soal);

/**
 * EVENT YANG SUDAH SELESAI (1 Jan 2027, permintaan pemilik): panduannya tidak dihapus. Bagian `angka`, `tabel`, `lain`, atau
 * `kelas` dengan `selesai: "<ISO akhir event>"` pindah sendiri ke arsip di bawah halaman Panduan begitu waktunya lewat,
 * jadi boleh diisi sejak event-nya masih jalan.
 */
export const sudahSelesai = (x, now = Date.now()) => Boolean(x?.selesai) && Date.parse(x.selesai) <= now;
export const JANGKAR_ARSIP = "past-events";

/** Halaman riwayat lengkap satu game: /id/roblox/x/riwayat/ dan /en/roblox/x/changelog/. Tak diindeks: isinya daftar perubahan. */
export const LOG = { id: "riwayat", en: "changelog" };
export const logPaths = (dasar) => ({ id: `/id/${dasar}/${LOG.id}/`, en: `/en/${dasar}/${LOG.en}/` });

/** Isi halaman Event per kelompok: [{ kunci, judul, bagian: angka[] }]. Bagiannya tetap di `angka`, jadi ikut dijaga alarm catatan basi. */
export const kelompokEvent = (c) => c.event.kelompok.map((k) => ({ ...k, bagian: menurutSoal(c.angka, "event").filter((a) => a.grup === k.kunci) }));

/**
 * HALAMAN PER CLASS (26 Des 2026, Grimwilds; rutenya untuk Roblox, dan sejak 30 Des 2026 juga untuk game mobile). Build ke-13 class dulu satu halaman
 * sepanjang 300 layar HP. Bagiannya tetap di `angka` dengan `soal: "kelas"`, jadi ikut dijaga alarm catatan basi
 * dan perubahan panduan dari bot; data halamannya ada di `kelas` bagian itu (src/catatan/grimwilds-kelas.mjs).
 */
export const kelasGame = (c) => menurutSoal(c?.angka, "kelas");
/** Halaman topik di game yang juga punya halaman per class (Grimwilds: Races). Kosong kalau semua halamannya memang per topik. */
export const topikSamping = (c) => (c?.kelas?.topik ? [] : kelasGame(c).filter((a) => a.kelas.judul));
export const JANGKAR_KELAS = "class-builds";
/** Penanda bagian kartunya di Panduan. `c.kelas.topik: true` = halamannya per topik, bukan build per class (Build an AI). */
export const jangkarKelas = (c) => (c.kelas?.topik ? "topic-guides" : JANGKAR_KELAS);
/** "roblox/x", "warrior" → /id/roblox/x/panduan/warrior/ dan /en/roblox/x/guide/warrior/ */
export const kelasPaths = (dasar, slug) => Object.fromEntries(Object.entries(subPaths(dasar, "panduan")).map(([l, p]) => [l, `${p}${slug}/`]));
/** Isi satu halaman class: tiap baris jadi bagian sendiri, dengan penanda #tautan yang unik. */
export function isiKelas(bagian, lang) {
  const pakai = new Set();
  return bagian.baris.map((b) => {
    const dasar = jangkar(b.nama.en ?? b.nama) || "bagian";
    let j = dasar;
    for (let n = 2; pakai.has(j); n++) j = `${dasar}-${n}`;
    pakai.add(j);
    return { j, h: b.nama[lang] ?? b.nama, b };
  });
}

/** Daftar isi halaman Panduan, urut seperti tampilannya: [{ j: penanda, h: judul, selesai? }]. Arsip event di paling bawah. */
export const isiPanduan = (c, lang, now = Date.now()) => [false, true].flatMap((arsip) => bagianPanduan(c, lang, now).filter((x) => x.selesai === arsip)
  .map(({ selesai, ...x }) => (selesai ? { ...x, h: `${x.h} (${lang === "id" ? "sudah selesai" : "ended"})`, selesai } : x)));
const bagianPanduan = (c, lang, now) => [
  c.kelas && { j: jangkarKelas(c), h: c.kelas.judul[lang] },
  c.tier && { j: jangkar(c.tier.judul.en), h: c.tier.judul[lang] },
  ...[...(c.tabel ?? []), ...menurutSoal(c.angka, "panduan")].map((a) => ({ j: jangkar(a.judul.en), h: a.judul[lang], selesai: sudahSelesai(a, now) })),
  ...menurutSoal(c.lain, "panduan").map((x) => ({ j: jangkar(x.en[0]), h: x[lang][0], selesai: sudahSelesai(x, now) })),
].filter(Boolean).map((x) => ({ selesai: false, ...x }));
