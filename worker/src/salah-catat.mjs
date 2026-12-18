// Entri yang pernah tercatat sebagai kode padahal bukan kode game itu (18 Des 2026). Dibuang dari
// daftar aktif & arsip, bukan diarsip: kode itu tak pernah ada. Hanya yang sudah dicek manusia.
const SALAH_CATAT = {
  // "Launch", "Open", "Type", "Enjoy" = kata pertama langkah redeem di halaman editorial.
  // CourageAndFriendship & HALLOWEEN2026 = kode AFK Journey (hadiahnya Diamonds, Gold, Origami
  // Hamsters), dicatat redeem-code-tracker juga di game ini. Arsip AFK Journey tetap memuatnya.
  tlon: ["Launch", "Open", "Type", "Enjoy", "CourageAndFriendship", "HALLOWEEN2026"],
  isekai: ["Open", "Select", "Paste", "Enjoy"],
};
const KUNCI = new Set(Object.entries(SALAH_CATAT).flatMap(([g, d]) => d.map((k) => `${g}:${k}`)));
// Potongan kalimat yang terbaca sebagai hadiah: "Use code SUNNCARN to celebrate with us".
const BUKAN_HADIAH = /^celebrate\b/i;

/** Murni: daftar tanpa entri salah catat; hadiah yang bukan hadiah dikosongkan. */
export const buangSalahCatat = (daftar) =>
  (daftar ?? [])
    .filter((c) => !KUNCI.has(`${c.game}:${c.code}`))
    .map((c) => (BUKAN_HADIAH.test(c.reward ?? "") ? { ...c, reward: null } : c));
