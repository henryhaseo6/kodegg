// Cloudflare Pages Function — "Kode ini jalan?" (fase 1, Des 2026).
// Logika & alasannya: worker/src/vote-core.mjs (dites di Node).
//
// Binding yang diperlukan (dashboard Pages → Settings → Bindings):
//   DB — database D1 (tabel dibuat otomatis saat permintaan pertama).
// Tanpa binding, GET membalas 503 dan tombolnya tak ditampilkan di situs —
// aman di-deploy sebelum database disiapkan.
//
//   GET  /api/vote?g=game/genshin-impact   → { ok, counts: { KODE: [jalan, gagal] },
//                                              label: { KODE: {s:"gagal",n,dari} | {s:"jalan",t} } }
//        (`label` dari suara TERBARU — lihat statusSuara; `counts` tetap total 7 hari)
//        + rinci: { KODE: [perangkat ✕, jaringan ✕, perangkat ✓] } 14 hari (hanya kode ber-✕)
//   GET  /api/vote?gagal=1  → { ok, gagal: [[halaman, KODE, perangkat ✕, jaringan ✕, perangkat ✓]] }
//        (kode ber-✕ massal di seluruh situs, untuk bot: worker/baca-vote-kuota.mjs)
//   POST /api/vote  { g, c, v: 1|-1|0, d }  → simpan / ubah / cabut suara

import { pastikanSkema, ringkas, gagalMassal, simpan, kodeAktif, sahGame } from "../../worker/src/vote-core.mjs";
import { AMBANG_PERANGKAT, AMBANG_JARINGAN } from "../../worker/src/vote-kuota.mjs";
import { hashIp, garamIp, muatIndeks, tolakLintasSitus } from "../../worker/src/cf-bersama.mjs";
import { pastikanRiwayat, catat } from "../../worker/src/riwayat-core.mjs";

const JSON_HDR = { "content-type": "application/json; charset=utf-8" };
const jawab = (obj, status = 200, extra = {}) => new Response(JSON.stringify(obj), { status, headers: { ...JSON_HDR, ...extra } });

// Kode AKTIF dari indeks Cari Cepat — suara hanya untuk kode yang tampil.
async function aktif(env, url) {
  const { game, kode } = await muatIndeks(env, url);
  return kodeAktif(game, kode);
}

// Kunci cache tepi per game — dipakai GET (isi) & POST (buang setelah suara baru).
const kunciCache = (origin, g) => new Request(`${origin}/api/vote?g=${encodeURIComponent(g)}`, { method: "GET" });

export async function onRequestGet({ request, env }) {
  if (!env.DB) return jawab({ ok: false, alasan: "db" }, 503);
  const url = new URL(request.url);
  if (url.searchParams.get("gagal") === "1") {
    const kunciG = new Request(`${url.origin}/api/vote?gagal=1`, { method: "GET" });
    const adaG = await caches.default.match(kunciG);
    if (adaG) return adaG;
    await pastikanSkema(env.DB);
    const resG = jawab({ ok: true, gagal: await gagalMassal(env.DB, { perangkat: AMBANG_PERANGKAT, jaringan: AMBANG_JARINGAN }) }, 200, { "cache-control": "public, max-age=600" });
    await caches.default.put(kunciG, resG.clone());
    return resG;
  }
  const g = url.searchParams.get("g") ?? "";
  if (!sahGame(g)) return jawab({ ok: false, alasan: "g" }, 400);
  // Cache tepi 60 detik per game: satu kueri D1 per menit per halaman ramai.
  const cache = caches.default;
  const kunci = kunciCache(url.origin, g);
  const ada = await cache.match(kunci);
  if (ada) return ada;
  await pastikanSkema(env.DB);
  const { counts, label, rinci } = await ringkas(env.DB, g);
  const res = jawab({ ok: true, counts, label, rinci }, 200, { "cache-control": "public, max-age=60" });
  await cache.put(kunci, res.clone());
  return res;
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return jawab({ ok: false, alasan: "db" }, 503);
  // Hanya dari situs ini (lihat cf-bersama.mjs).
  const url = new URL(request.url);
  const tolak = tolakLintasSitus(request);
  if (tolak) return jawab({ ok: false, alasan: tolak.alasan }, tolak.status);
  let b;
  try {
    b = await request.json();
  } catch {
    return jawab({ ok: false, alasan: "json" }, 400);
  }
  let set;
  try {
    set = await aktif(env, request.url);
  } catch {
    return jawab({ ok: false, alasan: "indeks" }, 503);
  }
  await pastikanSkema(env.DB);
  // Catatan internal (riwayat-core.mjs) disiapkan SEBELUM menulis: isi awalnya
  // menyalin keadaan lama dan harus mendahului suara ini supaya tak tercatat
  // dobel. Gagal mencatat tak boleh menggagalkan suara pengunjung.
  const rw = await pastikanRiwayat(env.DB).then(() => true, (e) => (console.error("riwayat:", e), false));
  const ip = await hashIp(request.headers.get("cf-connecting-ip") ?? "?", garamIp(env));
  const r = await simpan(env.DB, { g: b?.g, c: b?.c, v: b?.v, dev: b?.d, ip }, { aktif: set });
  if (r.status === 200 && rw) await catat(env.DB, "vote", { g: b.g, c: b.c, v: b.v, dev: b.d, ip }).catch((e) => console.error("riwayat:", e));
  // Suara baru → buang cache hitungan game ini, supaya muat ulang halaman
  // langsung menampilkannya (bukan angka lama hingga 60 detik).
  if (r.status === 200) await caches.default.delete(kunciCache(url.origin, b.g)).catch(() => {});
  return jawab({ ok: r.status === 200, pesan: r.pesan }, r.status);
}
