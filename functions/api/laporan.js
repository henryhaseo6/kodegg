// Cloudflare Pages Function — "Lapor kode baru" (fase 2 komunitas, Des 2026).
// Logika & alasannya: worker/src/laporan-core.mjs (dites di Node).
//
// Binding: DB — database D1 yang sama dengan /api/vote (tabel `laporan` dibuat
// otomatis). Tanpa binding → 503 dan form/daftarnya tak ditampilkan.
//
//   GET  /api/laporan?g=roblox/blox-fruits → { ok, kode: [{c, berhasil, gagal, terakhir}] }
//        (hanya kode yang LAYAK tampil: cukup banyak perangkat & jaringan, belum aktif)
//   POST /api/laporan { g, c, v: 1|-1|0, d } → lapor/konfirmasi (1), gagal (-1), cabut (0)
//
// Hapus manual (bila ada yang lolos): Cloudflare → D1 → database → Console:
//   DELETE FROM laporan WHERE g = 'roblox/blox-fruits' AND c = 'KODENYA';

import { pastikanSkema, lapor, daftarKomunitas, gameSah, sahGame, rapikanKode } from "../../worker/src/laporan-core.mjs";
import { pastikanRiwayat, catat } from "../../worker/src/riwayat-core.mjs";
import { kodeAktif } from "../../worker/src/vote-core.mjs";
import { hashIp, garamIp, muatIndeks, tolakLintasSitus } from "../../worker/src/cf-bersama.mjs";

const JSON_HDR = { "content-type": "application/json; charset=utf-8" };
const jawab = (obj, status = 200, extra = {}) => new Response(JSON.stringify(obj), { status, headers: { ...JSON_HDR, ...extra } });
const kunciCache = (origin, g) => new Request(`${origin}/api/laporan?g=${encodeURIComponent(g)}`, { method: "GET" });

export async function onRequestGet({ request, env }) {
  if (!env.DB) return jawab({ ok: false, alasan: "db" }, 503);
  const url = new URL(request.url);
  const g = url.searchParams.get("g") ?? "";
  if (!sahGame(g)) return jawab({ ok: false, alasan: "g" }, 400);
  const cache = caches.default;
  const kunci = kunciCache(url.origin, g);
  const ada = await cache.match(kunci);
  if (ada) return ada;
  let aktif = null;
  try {
    const { game, kode } = await muatIndeks(env, request.url);
    aktif = kodeAktif(game, kode);
  } catch {
    /* tanpa indeks: tetap tampilkan, penyaringan "sudah aktif" dilewati */
  }
  await pastikanSkema(env.DB);
  const res = jawab({ ok: true, kode: await daftarKomunitas(env.DB, g, { aktif }) }, 200, { "cache-control": "public, max-age=60" });
  await cache.put(kunci, res.clone());
  return res;
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return jawab({ ok: false, alasan: "db" }, 503);
  const url = new URL(request.url);
  const tolak = tolakLintasSitus(request);
  if (tolak) return jawab({ ok: false, alasan: tolak.alasan }, tolak.status);
  let b;
  try {
    b = await request.json();
  } catch {
    return jawab({ ok: false, alasan: "json" }, 400);
  }
  let indeks;
  try {
    indeks = await muatIndeks(env, request.url);
  } catch {
    return jawab({ ok: false, alasan: "indeks" }, 503);
  }
  await pastikanSkema(env.DB);
  // Catatan internal — lihat functions/api/vote.js (urutan & alasannya sama).
  const rw = await pastikanRiwayat(env.DB).then(() => true, (e) => (console.error("riwayat:", e), false));
  const ip = await hashIp(request.headers.get("cf-connecting-ip") ?? "?", garamIp(env));
  const c = typeof b?.c === "string" ? b.c.trim() : b?.c;
  const r = await lapor(env.DB, { g: b?.g, c, v: b?.v, dev: b?.d, ip }, { aktif: kodeAktif(indeks.game, indeks.kode), game: gameSah(indeks.game) });
  // Kode dicatat persis seperti yang disimpan lapor() (sudah dirapikan).
  if (r.status === 200 && rw) await catat(env.DB, "lapor", { g: b.g, c: rapikanKode(c), v: b.v, dev: b.d, ip }).catch((e) => console.error("riwayat:", e));
  if (r.status === 200) await caches.default.delete(kunciCache(url.origin, b.g)).catch(() => {});
  return jawab({ ok: r.status === 200, pesan: r.pesan }, r.status);
}
