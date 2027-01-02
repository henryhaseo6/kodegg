// Cloudflare Pages Function — isi penghitung anonim untuk satu hari, dibaca laporan pengunjung harian
// (worker/laporan-pengunjung.mjs). DILINDUNGI secret yang sama dengan /api/list: header
// Authorization: Bearer <PUSH_SECRET>. Angka kunjungan tak pernah untuk umum.
//
//   GET /api/ringkasan?hari=2027-01-03 → { ok, hari, lengkap, hitung, halaman, app, suara, laporan }
// Hanya membaca. Yang keluar cuma jumlah: worker/src/ringkasan-hari.mjs.

import { ringkasHari } from "../../worker/src/ringkasan-hari.mjs";

const jawab = (obj, status = 200) =>
  new Response(JSON.stringify(obj), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "private, no-store" } });

export async function onRequestGet({ request, env }) {
  if (!env.PUSH_SECRET || request.headers.get("authorization") !== `Bearer ${env.PUSH_SECRET}`) return jawab({ ok: false, alasan: "kunci" }, 401);
  if (!env.DB) return jawab({ ok: false, alasan: "db" }, 503);
  const r = await ringkasHari(env.DB, new URL(request.url).searchParams.get("hari"));
  return r ? jawab({ ok: true, ...r }) : jawab({ ok: false, alasan: "hari" }, 400);
}
