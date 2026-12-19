// Entri yang pernah tercatat sebagai kode padahal bukan kode game itu (18 Des 2026). Dibuang dari
// daftar aktif & arsip, bukan diarsip: kode itu tak pernah ada. Hanya yang sudah dicek manusia.
const SALAH_CATAT = {
  // "Launch", "Open", "Type", "Enjoy" = kata pertama langkah redeem di halaman editorial.
  // CourageAndFriendship & HALLOWEEN2026 = kode AFK Journey (hadiahnya Diamonds, Gold, Origami
  // Hamsters), dicatat redeem-code-tracker juga di game ini. Arsip AFK Journey tetap memuatnya.
  tlon: ["Launch", "Open", "Type", "Enjoy", "CourageAndFriendship", "HALLOWEEN2026"],
  isekai: ["Open", "Select", "Paste", "Enjoy"],
};
// Kode yang diumumkan developer untuk game LAIN, jadi ejaan huruf besar/kecilnya tak penting (19 Des 2026).
// Ultraw Games mengumumkan semua gamenya di satu channel #updates, dan situs lain salah menaruhnya:
//   builder26, BikeRide = Gym Tycoon 2; Bugs2026, christmasmiracle = Restaurant Tycoon 2;
//   daftar di Restaurant Tycoon 2 = kode Restaurant Tycoon 3 (tanggal & kutipannya: riwayat-ultraw.mjs).
const MILIK_GAME_LAIN = {
  "restaurant-tycoon-3": ["builder26", "BikeRide", "Bugs2026", "christmasmiracle"],
  "restaurant-tycoon-2": ["UltrawEats", "grass99", "horse2026", "vip123", "heart5", "gift123", "snowball", "bacon", "thanks5", "outrage", "spotlight", "birthday", "spook1", "10million", "RT3", "EarlyBird"],
};
const KUNCI_LAIN = new Set(Object.entries(MILIK_GAME_LAIN).flatMap(([g, d]) => d.map((k) => `${g}:${k.toLowerCase()}`)));
const KUNCI = new Set(Object.entries(SALAH_CATAT).flatMap(([g, d]) => d.map((k) => `${g}:${k}`)));
// Potongan kalimat yang terbaca sebagai hadiah: "Use code SUNNCARN to celebrate with us".
const BUKAN_HADIAH = /^celebrate\b/i;

/** Murni: daftar tanpa entri salah catat; hadiah yang bukan hadiah dikosongkan. */
export const buangSalahCatat = (daftar) =>
  (daftar ?? [])
    .filter((c) => !KUNCI.has(`${c.game}:${c.code}`) && !KUNCI_LAIN.has(`${c.game}:${String(c.code).toLowerCase()}`))
    .map((c) => (BUKAN_HADIAH.test(c.reward ?? "") ? { ...c, reward: null } : c));
