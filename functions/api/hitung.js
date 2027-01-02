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
//   Saat halaman ditinggalkan ikut dikirim (boleh tanpa `e`), lihat hitung-halaman.mjs:
//     h: ["/en/roblox/fisch/guide/", asli, baca, g50, g90, detik, hp]
//   → { ok, n } (n = kejadian yang tercatat; kejadian tak sah dibuang diam-diam)
//   GET /api/hitung?populer=1 → { ok, game: ["roblox/fisch", …] } urutan game yang paling banyak
//   dibuka & dicari 7 hari terakhir, dan `panduan`: urutan game yang panduannya paling banyak
//   dibuka. TANPA angkanya (dibaca bot: worker/baca-populer.mjs)

import { pastikanSkema, catat, saring, urutanPopuler, urutanPanduan, JENIS_GAME } from "../../worker/src/hitung-core.mjs";
import { BATAS, bacaTulis, bobotRinci, catatHalaman, jalurSah, saringHalaman, tambahTulis } from "../../worker/src/hitung-halaman.mjs";
import { gameSah } from "../../worker/src/laporan-core.mjs";
import { muatIndeks, tolakLintasSitus } from "../../worker/src/cf-bersama.mjs";

const jawab = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { "content-type": "application/json; charset=utf-8" } });

// Bot yang mengaku bot. "CUBOT" itu merek HP.
const BOT = /(?<!cu)bot\b|crawl|spider|slurp|headless|lighthouse/i;

// Daftar game dan alamat halaman yang benar-benar ada, dari build yang sama. Diingat per isolate.
let daftar = null;
async function muatDaftar(env, url) {
  const { game: indeks } = await muatIndeks(env, url); // di-memo 10 menit di sana
  if (daftar?.indeks === indeks) return daftar;
  const game = gameSah(indeks);
  if (!game.size) return { game: null, jalur: null };
  let jalur = null;
  try {
    const r = await env.ASSETS.fetch(new URL("/hitung-hal.json", url));
    if (r.ok) jalur = jalurSah({ game, hal: new Set((await r.json()).h) });
  } catch {
    /* tanpa daftar halaman: rincian tak dicatat, hitungan dasar tetap */
  }
  const baru = { indeks, game, jalur };
  if (jalur) daftar = baru;
  return baru;
}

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
  if (BOT.test(request.headers.get("user-agent") ?? "")) return jawab({ ok: true, n: 0 });
  // Daftar game asli (indeks Cari Cepat). Bila gagal dimuat, tetap mencatat — dengan
  // jatah kunci untuk semua jenis, dan tanpa rincian.
  let game = null, jalur = null;
  try {
    ({ game, jalur } = await muatDaftar(env, request.url));
  } catch {
    /* tanpa indeks */
  }
  const hal = saringHalaman(b?.h, jalur);
  const peta = b?.h && b.e === undefined ? new Map() : saring(b?.e, { gameSah: game, jalur, negara: request.cf?.country ?? request.headers.get("cf-ipcountry") });
  if (!peta) return jawab({ ok: false, alasan: "e" }, 400);
  if (!peta.size && !hal) return jawab({ ok: true, n: 0 });
  await pastikanSkema(env.DB);
  // Rem harian: jatah tulis D1 dipakai bersama suara & laporan kode (hitung-halaman.mjs).
  const hariIni = await bacaTulis(env.DB);
  if (hariIni >= BATAS.semua) return jawab({ ok: true, n: 0 });
  const bobot = bobotRinci(hariIni), tulis = { n: 0 };
  let n = await catat(env.DB, peta, Date.now(), { tanpaBatas: game ? JENIS_GAME : [], bobot, tulis });
  if (hal && bobot) {
    tulis.n += await catatHalaman(env.DB, hal, Date.now(), bobot);
    n++;
  }
  await tambahTulis(env.DB, tulis.n);
  return jawab({ ok: true, n });
}
