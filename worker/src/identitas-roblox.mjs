// IDENTITAS GAME ROBLOX YANG DIPERDEBATKAN SUMBER (18 Des 2026). Murni.
//
// RoCodes dan Roblox Den kadang menunjuk dua game berbeda yang namanya sama. Koreksi lama di
// fetch-roblox (pemain 0 → pakai placeId Den) hanya bertahan sampai halaman RoCodes ditarik lagi:
// universeId RoCodes menimpanya, lalu dikoreksi lagi run berikutnya, dan seterusnya. Brainrot
// Tower Defense berganti 27× dalam 3 hari antara game hidup (Den, ±440 pemain) dan game mati
// (RoCodes, 0 pemain); Anime Finals 6×. Link, jumlah pemain, dan deskripsinya ikut tertukar.
//
// Aturannya: universeId TERSIMPAN yang dibenarkan placeId halaman Den tak boleh ditimpa RoCodes.
// Selain itu perilaku lama: RoCodes → tersimpan/penemuan. Halaman RoCodes yang terbukti milik
// game lain (`roLain` = universeId-nya) juga tak dipakai sama sekali: kodenya kode game lain.
// Kecuali kodenya ternyata sama dengan Den (`halamanSama`): gamenya pindah ID, halamannya benar.

const angka = (x) => Number(x) || null;

/**
 * Halaman RoCodes & Den memuat game yang SAMA walau universeId-nya beda? Pengembang kadang
 * mengunggah ulang gamenya; RoCodes masih mencatat ID lama yang sudah dihapus Roblox, tapi
 * kodenya tetap kode game itu. Penentunya kode yang sama di kedua halaman (aktif maupun arsip).
 * Diukur 18 Des 2026 di semua 5 game yang ID-nya beda: Doom By Fate 7 & RoChess 6 (game sama),
 * Brainrot Tower Defense, Anime Finals & Phonk Clicker 0 (game lain). Minimal 2, supaya satu
 * kode umum seperti RELEASE tak cukup. Murni.
 */
export function halamanSama(ro, den) {
  const inti = (h) => new Set([...(h?.active ?? []), ...(h?.archive ?? [])].map((c) => String(c.code ?? "").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")).filter(Boolean));
  const a = inti(ro), b = inti(den);
  return [...a].filter((k) => b.has(k)).length >= 2;
}

/**
 * @param {object} o
 * @param {number|string|null} [o.uidRo]    universeId dari halaman RoCodes run ini
 * @param {number|string|null} [o.uidEntri] universeId dari daftar pantau / penemuan
 * @param {{universeId?:number,placeId?:number,rootPlaceId?:number,roLain?:number}|null} [o.lama] game tersimpan run lalu
 * @param {number|string|null} [o.placeDen] placeId halaman Den run ini (kosong bila Den dilewati)
 * @param {(placeId:number)=>Promise<number|null>} o.resolveUniverse
 * @returns {Promise<{uid:number|null, roLain:number|null}>}  roLain diteruskan saat RoCodes tak ditarik
 */
export async function pilihUniverse({ uidRo, uidEntri, lama, placeDen, resolveUniverse }) {
  const ro = angka(uidRo), dulu = angka(lama?.universeId);
  const place = angka(placeDen) ?? angka(lama?.placeId);
  if (ro && dulu && ro !== dulu && place) {
    // rootPlaceId berasal dari API Roblox untuk universeId tersimpan: sama dengan placeId Den =
    // sudah terbukti, tanpa permintaan tambahan. Den bisa juga menunjuk tempat anak → ditanyakan.
    const cocok = angka(lama.rootPlaceId) === place || angka(await resolveUniverse(place)) === dulu;
    if (cocok) return { uid: dulu, roLain: ro };
  }
  return { uid: ro ?? angka(uidEntri) ?? angka(placeDen && (await resolveUniverse(placeDen))), roLain: ro ? null : angka(lama?.roLain) };
}

/**
 * KEBALIKANNYA: halaman DEN yang memuat game lain bernama sama (19 Des 2026). Tak pernah diperiksa
 * selama game tersimpannya hidup, jadi kode game lain tampil di halaman kita. Diukur di 1.312 game:
 *   OVERKILL             Repotted (174 pemain) memajang kode OVERKILL One-Shot (29 pemain);
 *   KILLSTREAK           tercatat Killstreak Battle Royale (451), kodenya milik Legionary Studio (9.155);
 *   World Tower Defense  versi lama (14), kodenya milik 2.0 DEMO (350);
 *   Brainrot             tercatat Brainrot Royale, kodenya milik Brainrot +1 Power;
 *   Pet Capture Adventure  bukan masalah: ID di Den sudah dihapus Roblox, kodenya sama dengan RoCodes.
 *
 * Putusannya: RoCodes tak membenarkan ID tersimpan → semua kodenya dari Den, jadi identitas Den yang
 * dipakai. RoCodes membenarkannya → dua game sungguhan: yang lebih ramai yang dipakai, halaman sumber
 * satunya diabaikan. Game Den yang tak terbaca di Roblox tak pernah mengubah apa pun.
 *
 * @param {object} o
 * @param {number|null} o.uid              universeId pilihan pilihUniverse
 * @param {number|string|null} [o.uidRo]   universeId halaman RoCodes (run ini atau peta rocodes-uid)
 * @param {object|null} [o.lama]           game tersimpan run lalu
 * @param {number|null} [o.placeDen]       placeId halaman Den run ini
 * @param {()=>boolean} o.sama             halamanSama untuk kedua halaman run ini
 * @param {(placeId:number)=>Promise<number|null>} o.resolveUniverse
 * @param {(uids:number[])=>Promise<Record<string,{playing:number}>>} o.pemain
 * @returns {Promise<{uid:number|null, denLain:number|null, roLain:number|null}>}
 */
export async function periksaDen({ uid, uidRo, lama, placeDen, sama, resolveUniverse, pemain }) {
  const kini = angka(uid), place = angka(placeDen), tetap = { uid: kini, denLain: null, roLain: null };
  if (!kini || !place || (angka(lama?.universeId) === kini && angka(lama?.rootPlaceId) === place)) return tetap;
  const den = angka(await resolveUniverse(place));
  // Roblox tak menjawab = tak tahu, bukan "tak ada masalah": putusan run lalu dipertahankan. Tanpa ini, satu
  // kegagalan membuat halaman Den milik game lain diterima lagi (Build an Army!, 21 Des 2026: dua run kemudian
  // halamannya kembali ke game yang 2 pemain).
  if (!den && angka(lama?.universeId) === kini && angka(lama?.denLain)) return { ...tetap, denLain: angka(lama.denLain) };
  if (!den || den === kini || sama()) return tetap;
  if (angka(lama?.denLain) === den) return { ...tetap, denLain: den }; // sudah diputus, jangan bolak-balik
  const p = await pemain([kini, den]);
  if (!p[den]) return tetap;
  if (angka(uidRo) !== kini) return { ...tetap, uid: den };
  if (!p[kini]) return tetap;
  return p[den].playing > p[kini].playing ? { uid: den, denLain: null, roLain: kini } : { ...tetap, denLain: den };
}

/** Kode tersimpan yang cuma berasal dari halaman sumber milik game lain. Murni. */
export const kodeSumberLain = (c, sumber) => { const s = c.sources?.length ? c.sources : [c.source]; return s.length > 0 && s.every((x) => x === sumber); };
