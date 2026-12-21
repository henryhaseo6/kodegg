// Nama game Roblox tanpa hiasan, dan slug-nya. Murni.

/**
 * Rapikan nama apa pun sumbernya: buang tag pembaruan dalam kurung siku/biasa, emoji, dan embel-embel
 * promosi setelah "|". Developer Roblox rutin menempelkan itu ke nama game ("[249]", "(Shinobi Life 2)",
 * "🐟", "| Candy & Chocolate") dan tiap situs kode menyalinnya berbeda-beda. Tanda seperti "+" dan "!"
 * SENGAJA dipertahankan ("+1 Speed Monkey Escape" tetap utuh).
 */
export function rapikanNama(n) {
  const out = String(n || "")
    .replace(/\[[^\]]*\]/g, " ")
    .replace(/\([^)]*\)/g, " ")
    .replace(/\p{Extended_Pictographic}/gu, " ")
    .replace(/[\uFE0F\u200D]/g, "")
    .replace(/\s*\|.*$/, "")
    .replace(/\s+/g, " ")
    .replace(/^[\s\-–—|:,·]+|[\s\-–—|:,·]+$/g, "")
    .trim();
  return out || String(n || "").trim(); // jangan sampai jadi kosong
}

/** "RENPŌ [Alpha]" → "renpo", "Pokémon Go!" → "pokemon-go"; nama tanpa huruf latin/angka → "". */
export const slugNama = (n) => rapikanNama(n).normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
