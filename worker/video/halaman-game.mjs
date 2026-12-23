// KODE VIDEO = KODE HALAMAN GAME (23 Des 2026, hanya Roblox).
//
// Video dulu menyusun kodenya sendiri dari roblox-codes.json, sedangkan halaman game
// melewati aturan tambahan di site/src/lib/roblox.mjs. Akibatnya video Ascendia Online:
//   - menulis hadiah dugaan Den ("Likely rewards: 3 Drop Rate") padahal developer sudah
//     menulis hadiahnya di Discord resmi ("3x Drop Rate (30 Minutes)");
//   - bilang 22 kode aktif, halamannya 20: kode yang developer nyatakan mati di Discord
//     ikut dihitung (Anime Crusaders X: 18 kode sekaligus);
//   - menaruh kode yang cuma dicatat Den di atas kode resmi.
// Sekarang keduanya membaca fungsi yang SAMA, jadi tak ada aturan kembar yang bisa beda.
//
// Yang tetap khas video: kode berbadge keraguan tak pernah dipajang (saring-kode.mjs).
// CEK DULU (`check`/`srcCheck`) juga tak dihitung: Saber Simulator punya 115 kode "aktif"
// di halamannya, 94 di antaranya CEK DULU. MUNGKIN HABIS (`cekKuota`, menang atas CEK DULU
// di kartunya) dihitung, sama seperti halaman, tapi tak dipajang.
import { resolve } from "node:path";
import { diragukan } from "./saring-kode.mjs";
import { recency } from "./urutan-kode.mjs";

const SEGAR_MS = 48 * 3600 * 1000; // = jendela "kode baru" jalur video

const kecil = (s) => String(s).toLowerCase();

/** Cuma dicatat Roblox Den, tanpa penguat apa pun: Den kadang salah ketik (LOVEYOUGUYS, 23 Des 2026). */
const cumaDen = (c) => c.verified !== true && (c.sources?.length ? c.sources : [c.source]).every((s) => s === "Roblox Den");

/**
 * Kartu halaman → bentuk kode video. `resmi` = ditulis developer (Discord / deskripsi game);
 * `lemah` = cuma dicatat Den. Keduanya menentukan urutan di urutan-kode.mjs.
 */
function kodeVideo(c, resmi, tanggalMs) {
  const ms = resmi ? tanggalMs(c) : 0;
  const tanggal = ms ? new Date(ms).toISOString() : c.date ?? null;
  return {
    code: c.code, reward: c.reward ?? "", ...(resmi ? { resmi: true } : cumaDen(c) ? { lemah: true } : {}),
    ...(c.altCode ? { ejaan: c.altCode } : {}),
    ...(tanggal ? { date: tanggal } : {}),
    ...(c.firstSeenAt ? { firstSeenAt: c.firstSeenAt } : {}),
    ...(c.bulk ? { bulk: true } : {}),
    ...(c.srcNew === true ? { srcNew: true } : {}),
    ...(c.endsAt ? { endsAt: c.endsAt } : {}),
    ...(c.tungguRestart ? { tungguRestart: c.tungguRestart } : {}),
  };
}

/**
 * @param {object|null} h  hasil loadRobloxGame (site/src/lib/roblox.mjs)
 * @param {(c: object) => number} tanggalMs  tanggalResmiMs dari berkas yang sama
 * @returns {{tampil: object[], jumlah: number, arsip: object[], cari: (code: string) => {nasib: "tampil"|"ragu"|"mati", kode?: object}|null}|null}
 *   `tampil` = kode yang boleh dipajang; `jumlah` = kode aktif di halaman tanpa CEK DULU.
 */
export function ringkasHalaman(h, tanggalMs) {
  if (!h) return null;
  const kartu = [...h.resmi.map((c) => [c, true]), ...h.lain.map((c) => [c, false])].filter(([c]) => c.code);
  const tampil = [], peta = new Map(), petaKecil = new Map();
  let jumlah = 0;
  for (const [c, resmi] of kartu) {
    const ragu = diragukan(c) || !!c.cekKuota;
    const isi = ragu ? { nasib: "ragu" } : { nasib: "tampil", kode: kodeVideo(c, resmi, tanggalMs) };
    if (c.cekKuota || !diragukan(c)) jumlah++;
    if (!ragu) tampil.push(isi.kode);
    // Kode Roblox peka huruf besar/kecil: ejaan persis menang, huruf kecil cuma cadangan.
    for (const k of [c.code, c.altCode]) {
      if (!k) continue;
      if (!peta.has(k)) peta.set(k, isi);
      if (!petaKecil.has(kecil(k))) petaKecil.set(kecil(k), isi);
    }
  }
  const mati = new Set((h.archive ?? []).map((c) => kecil(c.code)));
  const cari = (code) => peta.get(code) ?? petaKecil.get(kecil(code)) ?? (mati.has(kecil(code)) ? { nasib: "mati" } : null);
  return { tampil, jumlah, arsip: h.archive ?? [], cari };
}

/**
 * Samakan kode baru satu kandidat dengan halamannya: hadiah, ejaan, tanggal, masa berlaku.
 * Kode yang di halaman sudah mati atau diragukan dibuang; kode yang belum ada di halaman
 * (server komunitas) dibiarkan apa adanya.
 */
export function samakanKode(newCodes, hal) {
  const out = [], sudah = new Set();
  for (const c of newCodes) {
    const x = hal.cari(c.code) ?? (c.ejaan ? hal.cari(c.ejaan) : null);
    if (!x) { out.push(c); continue; }
    if (x.nasib !== "tampil" || sudah.has(x.kode.code)) continue;
    sudah.add(x.kode.code);
    // Dua ejaan (sumber ↔ developer) → keduanya ditandai "sudah divideokan" lewat `ejaan`.
    const ejaan = c.code !== x.kode.code ? c.code : c.ejaan ?? x.kode.ejaan;
    out.push({ ...c, ...x.kode, reward: x.kode.reward || c.reward || "", ...(ejaan ? { ejaan } : {}) });
  }
  return out;
}

/**
 * Kode lama yang developer umumkan ULANG (panel "active codes" Ascendia Online menyebut 15
 * kode sekaligus) bukan kode baru: di video ia tampil sebagai kode aktif biasa, tanpa badge
 * BARU. Kode pemicu selalu tinggal, berapa pun umurnya.
 */
export const benarBaru = (newCodes, pemicu, now = Date.now()) => newCodes.filter((c) => pemicu(c) || !recency(c) || now - recency(c) <= SEGAR_MS);

/** Kode aktif menurut video: kode aktif halaman + kode baru yang belum ada di halaman. */
export const jumlahAktif = (newCodes, hal) => hal.jumlah + newCodes.filter((c) => !hal.cari(c.code)).length;

/**
 * Pembaca halaman game untuk folder data `dataDir`: slug → ringkasHalaman, null bila tak ada.
 * Library situs diimpor DI SINI, bukan di kepala berkas: lokasinya datanya dari env
 * KODEGG_ROBLOX, yang harus terisi sebelum berkasnya dimuat.
 */
export async function pembacaHalaman(dataDir) {
  process.env.KODEGG_ROBLOX ??= resolve(dataDir, "roblox-codes.json");
  const { loadRobloxGame, tanggalResmiMs } = await import("../../site/src/lib/roblox.mjs");
  return async (slug) => ringkasHalaman(await loadRobloxGame(slug), tanggalResmiMs);
}
