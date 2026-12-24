// Cloudflare Pages Function — kodegg.com/ → /id/ atau /en/ (24 Des 2026, target pengunjung global).
// _redirects tak bisa membaca negara atau bahasa, jadi alamat "/" ditangani di sini. Tak ada yang
// dicatat atau disimpan: negara dan bahasa hanya dibaca untuk memilih tujuan.
//
// Indonesia bila pengunjungnya di Indonesia, atau browsernya memuat bahasa Indonesia (orang
// Indonesia di luar negeri). Selain itu Inggris, sama seperti hreflang x-default di Base.astro.
//
// Aturan "/" di site/public/_redirects tinggal cadangan bila fungsi ini tak jalan.
// site/public/_routes.json membatasi fungsi ke "/" dan "/api/*", supaya halaman lain tetap statis.

/** "id-ID,id;q=0.9,en;q=0.8" → true. "in" = kode lama bahasa Indonesia di Android; q=0 berarti ditolak. */
const memuatIndonesia = (terima) =>
  String(terima ?? "").split(",").some((x) => {
    const [bahasa, ...opsi] = x.trim().toLowerCase().split(";");
    return /^(id|in)(-|$)/.test(bahasa.trim()) && !opsi.some((o) => /^\s*q\s*=\s*0(\.0*)?\s*$/.test(o));
  });

export const pilihBahasa = ({ negara, terima }) => (negara === "ID" || memuatIndonesia(terima) ? "id" : "en");

export function onRequest({ request }) {
  const negara = request.cf?.country ?? request.headers.get("cf-ipcountry");
  const tujuan = pilihBahasa({ negara, terima: request.headers.get("accept-language") });
  // Kueri dibawa (mis. ?utm_source=…). Tak boleh di-cache: jawabannya beda tiap pengunjung.
  return new Response(null, {
    status: 302,
    headers: { location: `/${tujuan}/${new URL(request.url).search}`, "cache-control": "private, no-store", vary: "accept-language" },
  });
}
