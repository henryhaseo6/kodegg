// Bantuan bersama Cloudflare Pages Functions komunitas (functions/api/vote.js &
// functions/api/laporan.js). Tanpa dependensi; jalan di Workers & Node (tes).

/** Sidik IP satu arah (SHA-256 bergaram, 16 byte hex) — IP asli tak disimpan. */
export async function hashIp(ip, garam) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${garam}|${ip}`));
  return [...new Uint8Array(b)].slice(0, 16).map((x) => x.toString(16).padStart(2, "0")).join("");
}

export const garamIp = (env) => env.VOTE_SALT || env.PUSH_SECRET || "kodegg";

// Indeks Cari Cepat (/cari-game.json & /cari-kode.json, aset statis build yang
// sama) dimuat sekali per isolate, di-memo 10 menit.
let memo = { at: 0, data: null };
export async function muatIndeks(env, url) {
  if (memo.data && Date.now() - memo.at < 600e3) return memo.data;
  const ambil = async (p) => {
    const r = await env.ASSETS.fetch(new URL(p, url));
    if (!r.ok) throw new Error(`${p} ${r.status}`);
    return r.json();
  };
  const [game, kode] = await Promise.all([ambil("/cari-game.json"), ambil("/cari-kode.json")]);
  memo = { at: Date.now(), data: { game, kode } };
  return memo.data;
}

/** Tolak POST bukan-JSON atau dari situs lain (form lintas situs tanpa preflight). */
export function tolakLintasSitus(request) {
  const url = new URL(request.url);
  const asal = request.headers.get("origin");
  if (!(request.headers.get("content-type") ?? "").includes("application/json")) return { status: 415, alasan: "tipe" };
  if (asal && asal !== url.origin) return { status: 403, alasan: "asal" };
  return null;
}
