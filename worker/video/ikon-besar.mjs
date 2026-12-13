// Ikon BESAR untuk video (Des 2026).
//
// Situs menyimpan ikon 128 px — pas untuk tampilan 18–60 px. Video
// menggambarnya jauh lebih besar: roundup 360 px, Shorts 200 px, badge
// thumbnail ~150 px. Ikon 128 px yang diperbesar 2,8× itu buram (dibandingkan
// langsung 13 Des 2026: Blox Fruits 128→360 lembek, 512→360 tajam).
//
// Urutan sumber:
//   mobile → worker/data/ikon-besar/<id>.webp (384 px, ditulis fetch-icons.mjs)
//   Roblox → thumbnail resmi 512 px dari API Roblox, di-cache per universeId.
//            HANYA state "Completed": "Blocked"/"Pending" membalas gambar
//            pengganti (soccer-card-draft, Des 2026), dan gambar < 4 KB ditolak
//            (thumbnail kosong 512 px cuma ~250 byte).
//   gagal  → ikon situs 128 px (perilaku lama), tak pernah tanpa ikon.
//
// Menggambar ikon 512 px ke ukuran kecil WAJIB imageSmoothingQuality "high"
// di kanvas — "low" (bawaan) bergerigi saat diperkecil >2× (lihat renderer).

import { existsSync, mkdirSync, writeFileSync, statSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
export const DIR_CACHE = resolve(HERE, "assets/ikon-besar-cache");
const DIR_MOBILE = resolve(HERE, "../data/ikon-besar");
const MIN_BYTE = 4096;
const API = "https://thumbnails.roblox.com/v1/games/icons";

/** { universeId: imageUrl } dari respons API — hanya thumbnail yang SAH. */
export function urlSah(data) {
  const out = {};
  for (const d of data ?? []) if (d?.state === "Completed" && d.imageUrl) out[String(d.targetId)] = d.imageUrl;
  return out;
}

const pngSah = (buf) => buf.length >= MIN_BYTE && buf[0] === 0x89 && buf.subarray(1, 4).toString() === "PNG";

/**
 * Ikon 512 px untuk daftar universeId → { universeId: path }. Yang sudah ada di
 * cache tak diunduh ulang; yang gagal/tak sah tak muncul di hasil.
 */
export async function ikonRobloxBesar(universeIds, { dir = DIR_CACHE, fetchFn = fetch } = {}) {
  const hasil = {};
  const perlu = [];
  mkdirSync(dir, { recursive: true });
  for (const u of new Set((universeIds ?? []).filter(Boolean).map(String))) {
    const p = resolve(dir, `${u}-512.png`);
    if (existsSync(p) && statSync(p).size >= MIN_BYTE) hasil[u] = p;
    else perlu.push(u);
  }
  for (let i = 0; i < perlu.length; i += 50) {
    const batch = perlu.slice(i, i + 50);
    let urls = {};
    try {
      const r = await fetchFn(`${API}?universeIds=${batch.join(",")}&size=512x512&format=Png&isCircular=false`);
      if (r.ok) urls = urlSah((await r.json()).data);
    } catch {
      continue; // API gagal → batch ini pakai ikon situs
    }
    await Promise.all(
      batch.map(async (u) => {
        if (!urls[u]) return;
        try {
          const r = await fetchFn(urls[u]);
          if (!r.ok) return;
          const buf = Buffer.from(await r.arrayBuffer());
          if (!pngSah(buf)) return;
          const p = resolve(dir, `${u}-512.png`);
          writeFileSync(p, buf);
          hasil[u] = p;
        } catch {
          /* ikon situs saja */
        }
      }),
    );
  }
  return hasil;
}

/** Ikon mobile besar (384 px WebP) bila ada, selain itu null. */
export function ikonMobileBesar(id, { dir = DIR_MOBILE } = {}) {
  const p = resolve(dir, `${id}.webp`);
  return existsSync(p) ? p : null;
}
