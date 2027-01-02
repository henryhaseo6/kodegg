// /hitung-hal.json — daftar alamat halaman untuk functions/api/hitung.js (lib/hitung-hal.mjs).
import { daftarHalaman } from "../lib/hitung-hal.mjs";

export async function GET() {
  return new Response(JSON.stringify({ h: await daftarHalaman() }), { headers: { "content-type": "application/json; charset=utf-8" } });
}
