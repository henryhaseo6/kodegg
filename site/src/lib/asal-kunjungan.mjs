// Dari mana kunjungan ini datang, dari sudut browser (dipakai HitungAnonim). Bentuk jawabannya dibaca
// worker/src/sumber-kunjungan.mjs: nama situs asal, "langsung", "aplikasi", "app:…", "utm:…".
// "" = bukan kunjungan baru dari luar (muat ulang, tombol kembali, pindah antarhalaman). Murni.

const polos = (h) => h.replace(/^www\./, "");

/**
 * `aplikasi`: dibuka sebagai aplikasi terpasang. `pertama`: halaman pertama di jendela ini
 * (history.length 1). Aplikasi yang beralih ke bahasa terakhir saat dibuka (lib/bahasa-app.mjs)
 * mendarat di halaman kedua dengan KodeGG sendiri sebagai asalnya, padahal itu baru dibuka.
 */
export function asalKunjungan({ jenis, program, referrer, host, aplikasi, pertama, utm }) {
  if (program || jenis === "reload" || jenis === "back_forward") return "";
  if (referrer) {
    try {
      const r = new URL(referrer);
      if (r.protocol === "android-app:") return `app:${r.hostname}`;
      if (polos(r.hostname) !== polos(host)) return r.hostname;
      return aplikasi && pertama ? "aplikasi" : "";
    } catch {
      return "langsung";
    }
  }
  if (aplikasi) return "aplikasi";
  return utm ? `utm:${utm.slice(0, 60)}` : "langsung";
}
