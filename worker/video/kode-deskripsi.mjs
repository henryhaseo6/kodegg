// Kode resmi dari DESKRIPSI game Roblox → kandidat video (17 Des 2026).
//
// Developer menulis kode baru di deskripsi game; AI membacanya tiap jam ke
// data/roblox-deskripsi/kode-ai.json dan situs menampilkannya sebagai DESKRIPSI
// RESMI. Video belum: jalur video hanya membaca kode baru RoCodes/Den, dan kode
// Den tanpa tanggal & tanpa badge NEW tak dianggap baru — 1-Anime Destroy Planet
// UPDATE/BLACKHOLE (deskripsi 16 Des) tak pernah jadi video.
//
// Saringannya SAMA dengan situs (site/src/lib/roblox.mjs → bacaDeskripsi): kode
// masih tertulis utuh di deskripsi terkini, tidak diarsip sumber (arsip "hilang"
// bukan vonis), dan bukan kode yang sudah ada sebelum pengamatan dimulai
// (`sebelum`). Tambahan untuk video: pertama tertulis ≤48 jam lalu. Kode yang
// sumbernya tandai CEK DULU dan gerbang puncak pemain disaring di make-videos.
//
// SUSULAN (22 Des 2026). Game yang belum pernah punya video memakai `semua: true`:
// kode `sebelum` dan yang lebih tua dari 48 jam ikut, karena video susulan memang
// berjudul "Semua Kode Aktif", bukan "Kode Baru". Sebelum ini susulan cuma membaca
// kode RoCodes/Den, jadi Bike Engine (16 ribu pemain, kode PRESENT di deskripsinya)
// dan tujuh game lain tak pernah kebagian video.
import { munculUtuh, golongkanKode, kodeMirip } from "../src/deskripsi-kode.mjs";
import { matiOlehVote } from "../src/vote-kuota.mjs";

export const DESKRIPSI_FRESH_MS = 48 * 3600 * 1000;

/**
 * @param {{ai: object, terkini: object, aktifPer?: Record<string,string[]>, arsipPer?: Record<string,string[]>, now?: number, freshMs?: number, semua?: boolean, divote?: Map<string,string|null>}} o
 *   `semua` = jalur susulan: umur tak disaring, dan entri membawa `bulk` untuk pengurutan.
 *   `divote` = kode yang diarsipkan vote pemain (petaVote) → dibuang, sama seperti di situs.
 * @returns {Map<string, {code: string, reward: string, firstSeenAt: string|null, ejaan?: string}[]>} game → kode deskripsi yang layak divideokan.
 *   `ejaan` = ejaan sumber bila beda tanda baca/singkatan (ikut ditandai "sudah divideokan").
 */
export function kodeDeskripsiUntukVideo({ ai, terkini, aktifPer = {}, arsipPer = {}, now = Date.now(), freshMs = DESKRIPSI_FRESH_MS, semua = false, divote = new Map() }) {
  const out = new Map();
  for (const [g, h] of Object.entries(ai?.hasil ?? {})) {
    const teks = terkini?.game?.[g]?.teks;
    if (!teks) continue;
    const pilih = [];
    for (const k of h.kode ?? []) {
      if (!semua) {
        if (k.sebelum) continue;
        const t = Date.parse(k.sejak ?? "");
        if (!t || now - t > freshMs) continue;
      }
      if (!munculUtuh(teks, k.kode)) continue; // sudah dihapus pengembang
      const { jenis, cocok } = golongkanKode(k.kode, aktifPer[g] ?? [], arsipPer[g] ?? []);
      if (jenis === "arsip") continue;
      // Ejaan sumber: beda tanda baca (golongkanKode) atau singkatan ("Update60Part4" ↔
      // "Update60P4", kodeMirip) — sama seperti situs menyatukannya ke satu kartu.
      const ejaan = jenis === "ejaan-aktif" ? cocok : jenis === "baru" ? kodeMirip(k.kode, aktifPer[g] ?? []) : null;
      if (jenis !== "aktif" && !ejaan && matiOlehVote(divote, g, k.kode, k.sejak)) continue;
      pilih.push({
        code: k.kode, reward: k.hadiah ?? "", ...(ejaan && ejaan !== k.kode ? { ejaan } : {}),
        firstSeenAt: k.sejak ?? null, // umur, untuk urutan kartu (video/urutan-kode.mjs)
        ...(semua ? { bulk: !!k.sebelum } : {}), // `sebelum` = umurnya tak diketahui
      });
    }
    if (pilih.length) out.set(g, pilih);
  }
  return out;
}

/**
 * Kode untuk video SUSULAN satu game: kode sumber (RoCodes/Den) + kode deskripsi resmi.
 *
 * Kode deskripsi boleh MEMICU video hanya bila game-nya belum pernah punya video sama
 * sekali. Tanpa syarat itu, game yang videonya sudah tayang tapi playlist-nya gagal
 * dibuat (jatah YouTube ~10/hari) akan diunggah dua kali gara-gara satu kode deskripsi.
 *
 * @param {{aktif: object[], resmi?: object[], sudah: (code: string) => boolean, pernahVideo?: boolean, ragu?: (code: string) => boolean}} o
 *   `aktif` = kode sumber yang sudah bersih dari CEK DULU; `ragu` = kode yang sumbernya tandai CEK DULU
 * @returns {{kode: object[], tandai: string[], picu: string[]} | null} null = tak perlu video.
 *   `tandai` = semua ejaan yang ditandai "sudah divideokan"; `picu` = kode yang membuat videonya perlu.
 */
export function kodeSusulan({ aktif, resmi = [], sudah, pernahVideo = false, ragu = () => false }) {
  const ada = new Set(aktif.map((c) => String(c.code).toLowerCase()));
  const tambahan = resmi.filter((c) => !ragu(c.code) && !(c.ejaan && ragu(c.ejaan))
    && !ada.has(c.code.toLowerCase()) && !(c.ejaan && ada.has(c.ejaan.toLowerCase())));
  const picu = [...aktif.filter((c) => !sudah(c.code)),
    ...(pernahVideo ? [] : tambahan.filter((c) => !sudah(c.code) && !(c.ejaan && sudah(c.ejaan))))].map((c) => c.code);
  if (!picu.length) return null;
  const kode = [...aktif, ...tambahan];
  return { kode, tandai: kode.flatMap((c) => (c.ejaan ? [c.code, c.ejaan] : [c.code])), picu };
}
