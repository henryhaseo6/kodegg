// Berkas data yang ditulis DUA workflow yang bisa berjalan bersamaan (update-codes tiap jam dan
// discord-cepat tiap 10 menit), dan cara menggabungkannya. Dipakai gabung-state.mjs (sesudah rebase)
// dan .github/skrip/commit-ringkasan.sh. Sengaja tanpa impor berat.
//   node worker/src/gabung-berkas.mjs <nama> <berkas sendiri> <berkas remote>  → hasil ke stdout
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { isDeepStrictEqual } from "node:util";
import { fileURLToPath } from "node:url";
import { gabungBiaya } from "./biaya-ai.mjs";
import { gabungUpdateResmi } from "./gabung-update.mjs";

const SIMPAN_HARI = 35;
const waktuId = (id) => Number(BigInt(id) >> 22n) + 1420070400000;

/** Hasil baca AI (kode-ai.mjs): per pengumuman, yang terbaru menang; yang sudah keluar dari feed dibuang. Murni. */
export function gabungKodeAi(a, b, now = Date.now()) {
  const h = { ...(b?.hasil ?? {}) };
  for (const [id, x] of Object.entries(a?.hasil ?? {})) if (!h[id] || String(x.waktu) >= String(h[id].waktu)) h[id] = x;
  return { v: 1, hasil: Object.fromEntries(Object.entries(h).filter(([id]) => now - waktuId(id) < SIMPAN_HARI * 864e5).sort(([x], [y]) => (BigInt(x) < BigInt(y) ? -1 : 1))) };
}

// Keputusan pemilik situs tak pernah kalah oleh versi yang belum mengetahuinya.
const TINGKAT = { menunggu: 0, tayang: 1, basi: 2, ditolak: 2, batal: 3 };
/** Usulan Panduan (panduan.mjs): gabungan semua usulan; status yang lebih jauh menang. Murni. */
export function gabungPanduan(a, b) {
  if (!b?.ubah) return a;
  if (!a?.ubah) return b;
  const per = new Map(b.ubah.map((u) => [u.id, u]));
  for (const u of a.ubah) { const l = per.get(u.id); if (!l || (TINGKAT[u.status] ?? 0) >= (TINGKAT[l.status] ?? 0)) per.set(u.id, u); }
  // Versi petunjuk berbeda → daftar bacaannya tak bisa dicampur; yang lebih baru dipakai.
  const dibaca = a.versi === b.versi ? { ...b.dibaca, ...a.dibaca } : (a.versi ?? 0) > (b.versi ?? 0) ? a.dibaca : b.dibaca;
  return { ...a, versi: Math.max(a.versi ?? 1, b.versi ?? 1), ubah: [...per.values()].sort((x, y) => String(x.pada).localeCompare(String(y.pada))), dibaca };
}

export const GABUNG = { "panduan-ubah.json": gabungPanduan, "update-resmi.json": gabungUpdateResmi, "kode-ai-discord.json": gabungKodeAi, "biaya-ai.json": gabungBiaya };
export const susun = (isi) => JSON.stringify(isi, null, 1) + "\n";

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const [nama, sendiri, remote] = process.argv.slice(2), baca = (p) => { try { return JSON.parse(readFileSync(p, "utf8")); } catch { return null; } };
  // Tak ada yang baru selain stempel waktunya → isi remote apa adanya, supaya tak lahir commit kosong.
  const b = baca(remote), hasil = GABUNG[nama](baca(sendiri), b), inti = (x) => ({ ...x, updatedAt: null });
  process.stdout.write(b && isDeepStrictEqual(inti(hasil), inti(b)) ? readFileSync(remote, "utf8") : susun(hasil));
}
