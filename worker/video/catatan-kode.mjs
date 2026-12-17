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

/** "20 Des" — tanggal WIB tanpa jam & tahun (rekap penutup video). */
const tglRingkas = (iso) => (tglWIB(iso, { pendek: true }) ?? "").replace(/,.*$/, "");

/**
 * Keterangan satu kode: kuota dan/atau masa berlaku yang MASIH di depan `now`.
 * null bila tak ada. Dua-duanya → versi ringkas supaya muat di satu baris kartu.
 * `ringkas` (layar rekap penutup): "Kuota 100.000 · Exp. 20 Des", tanpa jam.
 */
export function catatanKode(c, now = Date.now(), { ringkas = false } = {}) {
  if (!c) return null;
  const t = Date.parse(c.endsAt ?? "");
  const exp = t && t > now ? tglWIB(c.endsAt) : null;
  const kuota = c.kuota || c.kuotaJumlah || c.kuotaSegera
    ? c.kuotaJumlah ? `Kuota ${angkaID(c.kuotaJumlah)}` : c.kuotaSegera ? "Segera expired" : "Kuota terbatas"
    : null;
  if (ringkas) return [kuota, exp ? `Exp. ${tglRingkas(c.endsAt)}` : null].filter(Boolean).join(" · ") || null;
  if (kuota && exp) return `${kuota} · Exp. ${tglWIB(c.endsAt, { pendek: true })}`;
  if (kuota) return c.kuotaSegera && !c.kuotaJumlah ? `${kuota} · cepat redeem` : `${kuota} · siapa cepat dia dapat`;
  return exp ? `Exp. ${exp}` : null;
}
