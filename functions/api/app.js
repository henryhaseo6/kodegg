// Cloudflare Pages Function — penghitung pemakaian aplikasi KodeGG (PWA), Des 2026.
// Logika & alasannya: worker/src/app-hitung-core.mjs. Anonim total: hanya angka
// per hari per jenis (tanpa ID perangkat, IP, atau halaman).
//
// Binding: DB — database D1 yang sama dengan /api/vote & /api/laporan (tabel
// `app_hitung` dibuat otomatis). Tanpa binding → 503 dan tak ada yang dicatat.
//
//   POST /api/app { j: ["sesi", "pengguna"?] }  — aplikasi dibuka
//   POST /api/app { j: ["pasang"] }             — aplikasi baru dipasang
//
// Lihat angkanya: Cloudflare → D1 → database → Console:
//   SELECT hari, jenis, n FROM app_hitung ORDER BY hari DESC, jenis LIMIT 60;

import { pastikanSkema, catat, sahJenis } from "../../worker/src/app-hitung-core.mjs";
import { tolakLintasSitus } from "../../worker/src/cf-bersama.mjs";

const jawab = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { "content-type": "application/json; charset=utf-8" } });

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
  const jenis = sahJenis(b?.j);
  if (!jenis) return jawab({ ok: false, alasan: "jenis" }, 400);
  await pastikanSkema(env.DB);
  await catat(env.DB, jenis);
  return jawab({ ok: true });
}
