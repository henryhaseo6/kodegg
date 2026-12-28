// Jawaban /api/hitung?populer=1 → daftar path game yang sah, atau null bila tak bisa dipakai. Murni.
const PATH = /^(game|roblox)\/[a-z0-9-]{1,80}$/;
export function bacaUrutan(jawaban, minimal = 5, kunci = "game") {
  if (jawaban?.ok !== true || !Array.isArray(jawaban[kunci])) return null;
  const game = [...new Set(jawaban[kunci].filter((g) => typeof g === "string" && PATH.test(g)))].slice(0, 60);
  return game.length >= minimal ? game : null;
}
