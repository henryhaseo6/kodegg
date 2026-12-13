// Cloudflare Pages Function — "Kode ini jalan?" (fase 1, Des 2026).
// Logika & alasannya: worker/src/vote-core.mjs (dites di Node).
//
// Binding yang diperlukan (dashboard Pages → Settings → Bindings):
//   DB — database D1 (tabel dibuat otomatis saat permintaan pertama).
// Tanpa binding, GET membalas 503 dan tombolnya tak ditampilkan di situs —
// aman di-deploy sebelum database disiapkan.
//
//   GET  /api/vote?g=game/genshin-impact   → { ok, counts: { KODE: [jalan, gagal] } }
//   POST /api/vote  { g, c, v: 1|-1|0, d }  → simpan / ubah / cabut suara

import { pastikanSkema, hitung, simpan, kodeAktif, sahGame } from "../../worker/src/vote-core.mjs";

const JSON_HDR = { "content-type": "application/json; charset=utf-8" };
const jawab = (obj, status = 200, extra = {}) => new Response(JSON.stringify(obj), { status, headers: { ...JSON_HDR, ...extra } });

async function hashIp(ip, garam) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${garam}|${ip}`));
  return [...new Uint8Array(b)].slice(0, 16).map((x) => x.toString(16).padStart(2, "0")).join("");
}

// Daftar kode AKTIF dari indeks Cari Cepat (aset statis build yang sama) —
// suara hanya diterima untuk kode yang benar-benar tampil. Di-memo 10 menit.
let memo = { at: 0, set: null };
async function aktif(env, url) {
  if (memo.set && Date.now() - memo.at < 600e3) return memo.set;
  const ambil = async (p) => {
    const r = await env.ASSETS.fetch(new URL(p, url));
    if (!r.ok) throw new Error(`${p} ${r.status}`);
    return r.json();
  };
  const [g, k] = await Promise.all([ambil("/cari-game.json"), ambil("/cari-kode.json")]);
  memo = { at: Date.now(), set: kodeAktif(g, k) };
  return memo.set;
}

// Kunci cache tepi per game — dipakai GET (isi) & POST (buang setelah suara baru).
const kunciCache = (origin, g) => new Request(`${origin}/api/vote?g=${encodeURIComponent(g)}`, { method: "GET" });

export async function onRequestGet({ request, env }) {
  if (!env.DB) return jawab({ ok: false, alasan: "db" }, 503);
  const url = new URL(request.url);
  const g = url.searchParams.get("g") ?? "";
  if (!sahGame(g)) return jawab({ ok: false, alasan: "g" }, 400);
  // Cache tepi 60 detik per game: satu kueri D1 per menit per halaman ramai.
  const cache = caches.default;
  const kunci = kunciCache(url.origin, g);
  const ada = await cache.match(kunci);
  if (ada) return ada;
  await pastikanSkema(env.DB);
  const res = jawab({ ok: true, counts: await hitung(env.DB, g) }, 200, { "cache-control": "public, max-age=60" });
  await cache.put(kunci, res.clone());
  return res;
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return jawab({ ok: false, alasan: "db" }, 503);
  // Hanya dari situs ini. Form di situs lain bisa mengirim POST text/plain
  // tanpa preflight CORS; mewajibkan JSON + Origin yang sama menutupnya.
  const url = new URL(request.url);
  const asal = request.headers.get("origin");
  if (!(request.headers.get("content-type") ?? "").includes("application/json")) return jawab({ ok: false, alasan: "tipe" }, 415);
  if (asal && asal !== url.origin) return jawab({ ok: false, alasan: "asal" }, 403);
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
  const ip = await hashIp(request.headers.get("cf-connecting-ip") ?? "?", env.VOTE_SALT || env.PUSH_SECRET || "kodegg");
  const r = await simpan(env.DB, { g: b?.g, c: b?.c, v: b?.v, dev: b?.d, ip }, { aktif: set });
  // Suara baru → buang cache hitungan game ini, supaya muat ulang halaman
  // langsung menampilkannya (bukan angka lama hingga 60 detik).
  if (r.status === 200) await caches.default.delete(kunciCache(url.origin, b.g)).catch(() => {});
  return jawab({ ok: r.status === 200, pesan: r.pesan }, r.status);
}
