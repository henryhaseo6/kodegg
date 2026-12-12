// /ads.txt — wajib untuk AdSense (Authorized Digital Sellers). Isinya mengikuti
// PUBLIC_ADSENSE_CLIENT (lib/ads.mjs); selama iklan mati, berkas hanya komentar.
import { ADS, adsOn } from "../lib/ads.mjs";

export function GET() {
  const body = adsOn ? `google.com, ${ADS.pub}, DIRECT, f08c47fec0942fa0\n` : "# KodeGG: belum ada penjual iklan resmi.\n";
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
