// Keterangan KUOTA & MASA BERLAKU di kartu video dan deskripsi (17 Des 2026).
//
// Video menetap berbulan-bulan, kodenya tidak. Penonton yang datang sesudah kode
// habis perlu tahu kenapa: memang ada tanggal kedaluwarsanya, atau kuotanya cuma
// N orang pertama — bukan videonya yang bohong. Tanggal ditulis dalam WIB, sama
// dengan tanggal di judul, deskripsi, dan stempel video.
const BULAN = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

/** "21 Des 2026, 23:03 WIB" (pendek: tanpa tahun). */
export function tglWIB(iso, { pendek = false } = {}) {
  const t = Date.parse(iso ?? "");
  if (!t) return null;
  const d = new Date(t + 7 * 3600e3);
  const jam = `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}`;
  return `${d.getUTCDate()} ${BULAN[d.getUTCMonth()]}${pendek ? "" : ` ${d.getUTCFullYear()}`}, ${jam} WIB`;
}

const angkaID = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const angkaEN = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
const BULAN_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Versi Inggris (video berbahasa utama Inggris): waktu UTC, penonton global.
 *  "Dec 21, 2026, 16:03 UTC" (pendek: tanpa tahun). */
export function tglUTC(iso, { pendek = false } = {}) {
  const t = Date.parse(iso ?? "");
  if (!t) return null;
  const d = new Date(t);
  const jam = `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}`;
  return `${BULAN_EN[d.getUTCMonth()]} ${d.getUTCDate()}${pendek ? "" : `, ${d.getUTCFullYear()}`}, ${jam} UTC`;
}

// Kode yang diumumkan sebelum server gamenya di-restart atau update-nya masuk (`tungguRestart`,
// src/sources/discord-resmi.mjs). Ditulis sebagai syarat, bukan "belum aktif": video ditonton
// berbulan-bulan, dan kalimat ini tetap benar sesudah server-nya di-restart.
const TUNGGU = {
  restart: ["Berlaku sesudah server di-restart", "Works after the server restart", "Sesudah restart"],
  update: ["Berlaku sesudah update masuk", "Works once the update is live", "Sesudah update"],
};
const tunggu = (c, i) => TUNGGU[c?.tungguRestart]?.[i] ?? null;

/** Satu kalimat penjelas untuk deskripsi video, atau null bila tak ada kode yang menunggu. */
export function penjelasanTunggu(codes, bahasa = "id") {
  const jenis = ["restart", "update"].filter((j) => (codes ?? []).some((c) => c.tungguRestart === j));
  if (!jenis.length) return null;
  const i = bahasa === "en" ? 1 : 0;
  const tanda = jenis.map((j) => `"${TUNGGU[j][i]}"`).join(i ? " or " : " atau ");
  return i
    ? `Codes marked ${tanda} were announced before they could be redeemed. If one is rejected, leave the game and join another server.`
    : `Kode bertanda ${tanda} diumumkan sebelum bisa ditukar. Kalau ditolak, keluar dari game lalu masuk ke server lain.`;
}

function catatanEN(c, now, ringkas) {
  const t = Date.parse(c.endsAt ?? "");
  const exp = t && t > now ? tglUTC(c.endsAt) : null;
  const kuota = c.kuota || c.kuotaJumlah || c.kuotaSegera
    ? c.kuotaJumlah ? `Limit ${angkaEN(c.kuotaJumlah)}` : c.kuotaSegera ? "Expires soon" : "Limited"
    : null;
  if (ringkas) return [kuota, exp ? `Exp. ${tglUTC(c.endsAt, { pendek: true }).replace(/,.*$/, "")}` : null].filter(Boolean).join(" · ") || null;
  const syarat = tunggu(c, 1);
  if (syarat) return [syarat, kuota, exp ? `Exp. ${tglUTC(c.endsAt, { pendek: true })}` : null].filter(Boolean).join(" · ");
  if (kuota && exp) return `${kuota} · Exp. ${tglUTC(c.endsAt, { pendek: true })}`;
  if (kuota) return c.kuotaSegera && !c.kuotaJumlah ? `${kuota} · redeem fast` : `${kuota} · first come, first served`;
  return exp ? `Exp. ${exp}` : null;
}

/** "20 Des" — tanggal WIB tanpa jam & tahun (rekap penutup video). */
const tglRingkas = (iso) => (tglWIB(iso, { pendek: true }) ?? "").replace(/,.*$/, "");

/**
 * Keterangan satu kode: kuota dan/atau masa berlaku yang MASIH di depan `now`.
 * null bila tak ada. Dua-duanya → versi ringkas supaya muat di satu baris kartu.
 * `ringkas` (layar rekap penutup): "Kuota 100.000 · Exp. 20 Des", tanpa jam.
 * `sempit` (kartu video tegak): syarat restart/update versi pendek, tanggal tanpa jam.
 */
export function catatanKode(c, now = Date.now(), { ringkas = false, sempit = false, bahasa = "id" } = {}) {
  if (!c) return null;
  if (bahasa === "en") return catatanEN(c, now, ringkas);
  const t = Date.parse(c.endsAt ?? "");
  const exp = t && t > now ? tglWIB(c.endsAt) : null;
  const kuota = c.kuota || c.kuotaJumlah || c.kuotaSegera
    ? c.kuotaJumlah ? `Kuota ${angkaID(c.kuotaJumlah)}` : c.kuotaSegera ? "Segera expired" : "Kuota terbatas"
    : null;
  if (ringkas) return [kuota, exp ? `Exp. ${tglRingkas(c.endsAt)}` : null].filter(Boolean).join(" · ") || null;
  const syarat = tunggu(c, sempit ? 2 : 0);
  if (syarat && sempit) return [syarat, exp ? `Exp. ${tglRingkas(c.endsAt)}` : kuota].filter(Boolean).join(" · ");
  if (syarat) return [syarat, kuota, exp ? `Exp. ${tglWIB(c.endsAt, { pendek: true })}` : null].filter(Boolean).join(" · ");
  if (kuota && exp) return `${kuota} · Exp. ${tglWIB(c.endsAt, { pendek: true })}`;
  if (kuota) return c.kuotaSegera && !c.kuotaJumlah ? `${kuota} · cepat redeem` : `${kuota} · siapa cepat dia dapat`;
  return exp ? `Exp. ${exp}` : null;
}
