// Cloudflare Pages Function — penghitung anonim pemakaian situs (Des 2026).
// Logika & alasannya: worker/src/hitung-core.mjs. Anonim total: hanya angka per
// hari per kunci (tanpa ID perangkat, IP, atau cookie).
//
// Binding: DB — database D1 yang sama dengan /api/vote (tabel `hitung` dibuat
// otomatis). Tanpa binding → 503 dan tak ada yang dicatat.
//
//   POST /api/hitung { e: [["salin", "roblox/fisch"], ["beranda", "trend>roblox/fisch"], …] }
//   Kunjungan dari luar situs: ["masuk", "www.google.com"]; negaranya ditambahkan di
//   sini dari Cloudflare, jadi yang tersimpan "google>US" (sumber-kunjungan.mjs).
//   → { ok, n } (n = kejadian yang tercatat; kejadian tak sah dibuang diam-diam)
//   GET /api/hitung?populer=1 → { ok, game: ["roblox/fisch", …] } urutan game yang paling banyak
//   dibuka & dicari 7 hari terakhir, dan `panduan`: urutan game yang panduannya paling banyak
//   dibuka. TANPA angkanya (dibaca bot: worker/baca-populer.mjs)

import { pastikanSkema, catat, saring, urutanPopuler, urutanPanduan, JENIS_GAME } from "../../worker/src/hitung-core.mjs";
import { gameSah } from "../../worker/src/laporan-core.mjs";
import { muatIndeks, tolakLintasSitus } from "../../worker/src/cf-bersama.mjs";

const jawab = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { "content-type": "application/json; charset=utf-8" } });

export async function onRequestGet({ request, env }) {
  if (!env.DB) return jawab({ ok: false, alasan: "db" }, 503);
  const url = new URL(request.url);
  if (url.searchParams.get("populer") !== "1") return jawab({ ok: false, alasan: "q" }, 400);
  const kunci = new Request(`${url.origin}/api/hitung?populer=1`, { method: "GET" });
  const ada = await caches.default.match(kunci);
  if (ada) return ada;
  await pastikanSkema(env.DB);
  const [game, panduan] = await Promise.all([urutanPopuler(env.DB), urutanPanduan(env.DB)]);
  const res = jawab({ ok: true, game, panduan });
  res.headers.set("cache-control", "public, max-age=1800");
  await caches.default.put(kunci, res.clone());
  return res;
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return jawab({ ok: false, alasan: "db" }, 503);
  const tolak = tolakLintasSitus(request);
  if (tolak) return jawab({ ok: false, alasan: tolak.alasan }, tolak.status);
  let b;
  try {
    b = await request.json();
  } catch {
    return jawab({ ok: false, alasan: "json" }, 400);
  }
  // Daftar game asli (indeks Cari Cepat, di-memo 10 menit per isolate). Bila
  // gagal dimuat, tetap mencatat — dengan jatah kunci untuk semua jenis.
  let game = null;
  try {
    game = gameSah((await muatIndeks(env, request.url)).game);
    if (!game.size) game = null;
  } catch {
    /* tanpa indeks */
  }
  const peta = saring(b?.e, { gameSah: game, negara: request.cf?.country ?? request.headers.get("cf-ipcountry") });
  if (!peta) return jawab({ ok: false, alasan: "e" }, 400);
  if (!peta.size) return jawab({ ok: true, n: 0 });
  await pastikanSkema(env.DB);
  return jawab({ ok: true, n: await catat(env.DB, peta, Date.now(), { tanpaBatas: game ? JENIS_GAME : [] }) });
}
