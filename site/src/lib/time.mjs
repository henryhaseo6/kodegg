// Format jam/tanggal untuk HTML statis (saat build). Situs ini menyasar
// pembaca global, jadi setiap jam SELALU membawa label zona "GMT±X" sebagai
// patokan. Teks statis memakai GMT+7 (WIB); begitu halaman dibuka, skrip
// `kgTime` di Base.astro menggantinya ke zona perangkat pengunjung — elemen
// cukup diberi atribut data-kg-t (jenis) + data-a / data-b (ISO).
//
// Jenis data-kg-t:
//   time   → "21.02 GMT+7"            dt     → "14 Des 03.00 GMT+7"
//   dtfull → "12 Des 2026 21.02 GMT+7" range → "14 Des 03.00 – 19 Des 02.59 GMT+7"
//   drange → "14 Des – 19 Des 2026"   (tanggal saja, tanpa label)
//   date   → "14 Des"                 datey → "14 Des 2026"   (tanggal saja, tanpa label)

const TZ = "Asia/Jakarta";
export const STATIC_ZONE = "GMT+7";

const loc = (lang) => (lang === "en" ? "en-GB" : "id-ID");
// Bahasa Indonesia menulis jam dengan titik (21.02), Inggris dengan titik dua.
const dot = (s, lang) => (lang === "en" ? s : s.replace(/(\d{2}):(\d{2})/g, "$1.$2"));

function fT(iso, lang) {
  return dot(new Intl.DateTimeFormat(loc(lang), { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: TZ }).format(new Date(iso)), lang);
}
function fD(iso, lang, year = false) {
  return new Intl.DateTimeFormat(loc(lang), { day: "numeric", month: "short", ...(year ? { year: "numeric" } : {}), timeZone: TZ }).format(new Date(iso));
}

export const time = (iso, lang) => `${fT(iso, lang)} ${STATIC_ZONE}`;
export const dateTime = (iso, lang) => `${fD(iso, lang)} ${fT(iso, lang)} ${STATIC_ZONE}`;
export const dateTimeFull = (iso, lang) => `${fD(iso, lang, true)} ${fT(iso, lang)} ${STATIC_ZONE}`;
export const range = (a, b, lang) => `${fD(a, lang)} ${fT(a, lang)} – ${fD(b, lang)} ${fT(b, lang)} ${STATIC_ZONE}`;
export const dateRangeOnly = (a, b, lang) => `${fD(a, lang)} – ${fD(b, lang, true)}`;

/**
 * Tanggal "diperbarui" tanpa jam, untuk elemen data-kg-t="date" / "datey". Teks statisnya WIB di halaman Indonesia dan
 * UTC di halaman Inggris (sama dengan TanggalBagian.astro), supaya pengunjung di barat tak melihat tanggal besok.
 */
export const hariUbah = (w, lang, tahun = false) =>
  new Intl.DateTimeFormat(loc(lang), { day: "numeric", month: "short", ...(tahun ? { year: "numeric" } : {}), timeZone: lang === "en" ? "UTC" : TZ }).format(new Date(w));
