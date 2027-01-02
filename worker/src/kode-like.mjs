// KODE LIKE OTOMATIS (21 Des 2026): sebagian developer membuat gamenya mengeluarkan kode sendiri
// tiap kelipatan jumlah like, dan kode sebelumnya langsung mati. Kodenya tak pernah diumumkan satu
// per satu, jadi satu-satunya jalan tahu yang berlaku sekarang = menghitungnya dari jumlah like
// (API publik Roblox, worker/fetch-like.mjs tiap jam → data/like-roblox.json).
//
// Hasilnya HITUNGAN, bukan kode yang diumumkan: situs menampilkannya terpisah dari kode aktif dan
// menulis bahwa kodenya belum dicoba di game (site/src/components/KodeLike.astro).
//
// Game masuk daftar ini hanya bila developer menulis SENDIRI aturan dan bentuk penulisannya.
//
// Blind But Dangerous, Discord resmi #codes & #updates (31 Okt 2026):
//   "every 500 likes : a new code worth 300 coins drops automatically (1500LIKES, 2KLIKES, 2500LIKES, 3KLIKES...)"
//   "the previous like code expires when a new one drops"
//   "just write the current like status (4KLIKES or 4500LIKES...)"
// Roblox Den pernah mencatat 6500LIKES, 12KLIKES, dan 12500LIKES: bentuknya sama.
export const KODE_LIKE = {
  "blind-but-dangerous": { universeId: 10771991516, langkah: 500, mulai: 1500 },
};

/**
 * Kode like yang diumumkan satu per satu, tapi MATI begitu like-nya bertambah `hidup` dari angka di namanya.
 * Survive Dr Doom, papan "ACTIVE CODES" di #codes Discord resminya (25 Des 2026): "`11KLIKES` … ends at 13,000 likes",
 * "`10KLIKES` … ends at 12,000 likes". Deskripsinya juga pernah menulis 2.5KLIKES, jadi langkahnya 500.
 */
export const UMUR_LIKE = {
  "survive-dr-doom": { universeId: 10774961084, langkah: 500, mulai: 500, hidup: 2000 },
};

/**
 * Kunci "game:kode huruf kecil" semua kode like yang batasnya sudah lewat menurut data/like-roblox.json. Murni.
 * Game KODE_LIKE tak punya `hidup`: kode lamanya mati begitu yang baru keluar, jadi umurnya satu `langkah`
 * (33.119 like → 32.5K ke bawah mati, 33KLIKES masih berlaku).
 */
export function kodeLikeHabis(data, aturan = { ...KODE_LIKE, ...UMUR_LIKE }) {
  const habis = new Set();
  for (const [id, a] of Object.entries(aturan)) {
    const like = data?.game?.[id]?.like;
    if (!Number.isInteger(like)) continue;
    for (let n = a.mulai; n + (a.hidup ?? a.langkah) <= like; n += a.langkah) for (const k of new Set([tulisKodeLike(n), `${n / 1000}KLIKES`])) habis.add(`${id}:${k.toLowerCase()}`);
  }
  return habis;
}

/** 29500 → "29500LIKES", 30000 → "30KLIKES". Murni. */
export const tulisKodeLike = (n) => (n % 1000 === 0 ? `${n / 1000}KLIKES` : `${n}LIKES`);

/**
 * Kode yang berlaku pada jumlah like ini dan yang berikutnya, atau null. Murni.
 * @param {number} like
 * @param {{langkah:number, mulai:number}} aturan
 */
export function hitungKodeLike(like, aturan) {
  if (!aturan || !Number.isInteger(like) || like < aturan.mulai) return null;
  const batas = Math.floor(like / aturan.langkah) * aturan.langkah;
  return { kode: tulisKodeLike(batas), batas, berikut: { kode: tulisKodeLike(batas + aturan.langkah), batas: batas + aturan.langkah } };
}

export const API_LIKE = (ids) => `https://games.roblox.com/v1/games/votes?universeIds=${ids.join(",")}`;

/**
 * Jawaban API → data baru. Game yang tak terjawab atau angkanya janggal mempertahankan catatan
 * lamanya (lengkap dengan jamnya, jadi situs tahu angkanya sudah tua). Murni.
 */
export function gabungLike(lama, jawaban, { aturan = { ...KODE_LIKE, ...UMUR_LIKE }, waktu = new Date().toISOString() } = {}) {
  const like = new Map((jawaban?.data ?? []).map((x) => [String(x.id), x.upVotes]));
  const game = {};
  for (const [id, a] of Object.entries(aturan)) {
    const n = like.get(String(a.universeId));
    if (Number.isInteger(n) && n > 0) game[id] = { like: n, waktu };
    else if (lama?.game?.[id]) game[id] = lama.game[id];
  }
  return { v: 1, game };
}
