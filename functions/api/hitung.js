// Cloudflare Pages Function — penghitung anonim pemakaian situs (Des 2026).
// Logika & alasannya: worker/src/hitung-core.mjs. Anonim total: hanya angka per
// hari per kunci (tanpa ID perangkat, IP, atau cookie).
//
// Binding: DB — database D1 yang sama dengan /api/vote (tabel `hitung` dibuat
// otomatis). Tanpa binding → 503 dan tak ada yang dicatat.
//
//   POST /api/hitung { e: [["salin", "roblox/fisch"], ["beranda", "trend>roblox/fisch"], …] }
//   → { ok, n } (n = kejadian yang tercatat; kejadian tak sah dibuang diam-diam)

import { pastikanSkema, catat, saring } from "../../worker/src/hitung-core.mjs";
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
  const peta = saring(b?.e);
  if (!peta) return jawab({ ok: false, alasan: "e" }, 400);
  if (!peta.size) return jawab({ ok: true, n: 0 });
  await pastikanSkema(env.DB);
  return jawab({ ok: true, n: await catat(env.DB, peta) });
}
