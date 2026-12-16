// Helper HTTP untuk sumber yang memblokir bot.
//
// Sebagian situs (whiteoutsurvival-community, wuwastatus) di belakang proteksi
// bot: request dengan UA "KodeGGBot/1.0" dari IP datacenter GitHub Actions
// dijawab HTTP 403, sementara dari IP rumahan/Cloudflare tetap 200. Efeknya
// senyap dan berbahaya — worker mempertahankan data lama, jadi kode baru tak
// pernah masuk (kasus nyata: data Whiteout beku 3 hari, kode JULHD2026JP tak
// pernah terdeteksi → tak ada notif & tak ada video).
//
// Dulu header di sini MENIRU Chrome. Sejak 16 Des 2026 bot memperkenalkan diri
// apa adanya (audit masalah 7, keputusan pemilik situs: bot harus jujur). Diuji
// hari itu ke 24 situs tujuan dari IP rumah: tak satu pun membedakan UA jujur
// dari Chrome — status & isi sama; yang menolak (Try Hard Guides, Pro Game
// Guides) menolak keduanya. Pemblokiran yang tersisa memang soal RENTANG IP
// (lihat proxy di bawah), bukan UA. Header Accept tetap dikirim: itu wajar,
// bukan penyamaran.
const BROWSER_UA = "KodeGGBot/1.0 (+https://kodegg.com)";

/** URL proxy untuk sebuah target, atau null bila proxy belum dikonfigurasi. */
export function proxyUrl(url) {
  const { KODEGG_PROXY, KODEGG_PROXY_KEY } = process.env;
  if (!KODEGG_PROXY || !KODEGG_PROXY_KEY) return null;
  return `${KODEGG_PROXY}?key=${encodeURIComponent(KODEGG_PROXY_KEY)}&url=${encodeURIComponent(url)}`;
}

const HEADERS_BROWSER = {
  "User-Agent": BROWSER_UA,
  Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
  "Accept-Language": "en-US,en;q=0.9,id;q=0.8",
  "Cache-Control": "no-cache",
};

/**
 * fetch dengan header ala browser; bila tetap ditolak (403/429/451) DAN proxy
 * Cloudflare tersedia, ulangi lewat proxy itu.
 *
 * Ternyata header browser saja tak cukup: whiteoutsurvival-community tetap 403
 * dari IP GitHub Actions (lihat run #80), sementara dari IP Cloudflare & lokal
 * 200. Jadi yang diblokir memang RENTANG IP-nya, bukan UA. Proxy = Worker milik
 * sendiri (cron/worker.js, route /proxy, host di-allowlist).
 *
 * Env: KODEGG_PROXY (URL /proxy) + KODEGG_PROXY_KEY. Tanpa env itu, perilakunya
 * sama seperti sebelumnya (lokal & Cloudflare build tak butuh proxy).
 */
export async function fetchAsBrowser(url, init = {}, { forceProxy = false } = {}) {
  const headers = { ...HEADERS_BROWSER, ...(init.headers ?? {}) };
  if (forceProxy) {
    const lewat = proxyUrl(url);
    if (lewat) return fetch(lewat, { headers });
  }
  const res = await fetch(url, { ...init, headers });
  const diblokir = res.status === 403 || res.status === 429 || res.status === 451;
  const { KODEGG_PROXY, KODEGG_PROXY_KEY } = process.env;
  if (!diblokir || !KODEGG_PROXY || !KODEGG_PROXY_KEY) return res;

  const lewatProxy = await fetch(proxyUrl(url), { headers });
  if (lewatProxy.ok) console.log(`  · ${new URL(url).hostname} ${res.status} langsung → OK via proxy`);
  return lewatProxy;
}
