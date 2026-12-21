// HALAMAN YANG DIALIHKAN KE GAME LAIN BERNAMA SAMA (21 Des 2026). Murni.
//
// Dua game bisa bernama persis sama, dan alamat halamannya sudah dipakai yang sepi. Pencari otomatis menahan
// yang ramai (slug bentrok, calon-ramai.mjs), karena mesin tak bisa memutuskan halaman siapa yang harus kalah.
// Daftar ini berisi keputusan pemilik situs. Kode game lama dibuang, bukan diarsip: di game yang baru ia tak
// pernah ada. `denLain` membuat halaman Roblox Den milik game lama diabaikan (identitas-roblox.mjs).
export const GANTI_GAME = {
  // "Build an Army! 🔨" (Tjim's Battle Game, 2-5 pemain, 1 kode di Den) → "Build an Army!" (Build the strongest
  // Military, 11 ribu pemain, kodenya di deskripsi resminya).
  "build-an-army": { dari: 10569834961, ke: 10777341527, placeId: 85665362410523, name: "Build an Army!" },
};

/**
 * Terapkan pada data run lalu. Sesudah ID-nya berganti, run berikutnya tak menyentuhnya lagi; kalau sumber
 * mengembalikannya ke game lama, dialihkan ulang.
 * @param {{games?:object, active?:object[], archive?:object[]}} prev
 * @returns {{prev:object, diganti:string[]}}
 */
export function gantiGame(prev, daftar = GANTI_GAME) {
  const diganti = Object.keys(daftar).filter((id) => Number(prev?.games?.[id]?.universeId) === daftar[id].dari);
  if (!diganti.length) return { prev, diganti };
  const games = { ...prev.games }, sisa = (d) => (d ?? []).filter((c) => !diganti.includes(c.game));
  for (const id of diganti) {
    const { dari, ke, placeId, name } = daftar[id], { slug, denSlug, denAt } = prev.games[id];
    games[id] = { name, slug: slug ?? id, ...(denSlug ? { denSlug, denAt } : {}), universeId: ke, placeId, rootPlaceId: placeId, denLain: dari, tanpaPrimer: true };
  }
  return { prev: { ...prev, games, active: sisa(prev.active), archive: sisa(prev.archive) }, diganti };
}
