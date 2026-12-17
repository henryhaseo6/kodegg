// Pengumuman RESMI yang dimasukkan MANUAL (17 Des 2026).
//
// Untuk pengumuman developer yang tak bisa sampai lewat Follow Discord:
// server yang channel kodenya bukan channel pengumuman (mis. Anime Pixel
// Legends: semua channel berlambang #), atau pengumuman yang terbit SEBELUM
// Follow tersambung (Follow tak pernah membawa pengumuman lama).
//
// Tiap entri = satu pengumuman, ditulis PERSIS seperti di Discord (teks
// disalin verbatim dari screenshot/tautan yang dikirim pemilik situs). Kodenya
// dibaca oleh pembaca yang sama dengan feed (discord-kode.mjs), lalu
// diperlakukan sama: badge DISCORD RESMI, hadiah resmi, aktif ≤30 hari,
// menghormati "Valid Until" dan "Old codes are expired".
//
//   game      ID game KodeGG (worker/data: roblox-codes.json / games.mjs)
//   platform  "roblox" | "mobile"
//   waktu     waktu terbit pengumuman (UTC, ISO)
//   server    "<nama server> #<channel>" seperti di Discord
//   url       tautan pesan (klik kanan → Copy Message Link) bila ada — ID pesan
//             di ujung tautan menyimpan waktu terbitnya: (id >> 22) + 1420070400000 ms;
//             kosong → tautan undangan server resmi dari discord-sumber.mjs
//   teks      isi pengumuman, verbatim
import { kodeDariPengumuman } from "./discord-kode.mjs";
import { SERVER_RESMI } from "./discord-sumber.mjs";

export const PENGUMUMAN_MANUAL = [
  // Anime Pixel Legends — #codes (channel biasa, tak bisa di-Follow).
  // Screenshot pemilik situs 17 Des 2026 (waktu lokal GMT+4).
  { game: "anime-pixel-legends", platform: "roblox", waktu: "2026-12-06T08:40:00Z", server: "Anime Pixel Legends #🎁・codes", url: null, teks: "Old codes are expired @everyone" },
  { game: "anime-pixel-legends", platform: "roblox", waktu: "2026-12-16T00:01:13Z", server: "Anime Pixel Legends #🎁・codes", url: "https://discord.com/channels/1571332677007704127/1571333509480587365/1582548115989209261", teks: "CONTRACTQUEEN - 50K gems, 500 crest tokens. LEVEL REQ: 25" },
  // Fish It! — #game-updates (sudah di-Follow sejak 16 Des 2026; tiga pengumuman
  // ini terbit sebelumnya). Tautan & screenshot dari pemilik situs 17 Des 2026.
  // ELEMENTAL26 >30 hari → hanya mengonfirmasi selama sumber masih catat aktif.
  { game: "fish-it", platform: "roblox", waktu: "2026-09-06T00:58:44Z", server: "Fish It! #📢┃game-updates", url: "https://discord.com/channels/1298127149919637525/1316285821510221856/1545961416094392350", teks: "New Code!: ELEMENTAL26\nPLAY NOW: https://www.roblox.com/games/121864768012064/Fish-It" },
  { game: "fish-it", platform: "roblox", waktu: "2026-11-29T02:09:54Z", server: "Fish It! #📢┃game-updates", url: "https://discord.com/channels/1298127149919637525/1316285821510221856/1576419909817077922", teks: "2ND ANNIVERSARY + ANOMALY UPDATE @everyone\nHappy 2nd Birthday, Fish It!\nThank you for 2 amazing years! Redeem code 2NDBIRTHDAY for a free Birthday Halo!" },
  { game: "fish-it", platform: "roblox", waktu: "2026-12-13T02:03:22Z", server: "Fish It! #📢┃game-updates", url: "https://discord.com/channels/1298127149919637525/1316285821510221856/1581491693595660349", teks: "New Code\nRedeem CHRISTMAS26 to claim your FREE Candy Cane Halo!" },
  // Whiteout Survival — #giftcodes, terbit sebelum Follow tersambung.
  { game: "wos", platform: "mobile", waktu: "2026-12-16T03:45:00Z", server: "Whiteout Survival #🎁giftcodes", url: null, teks: "📌Code: 4EmrNaz4a\n⏰Valid Until: Dec. 20, 23:59 (UTC+0)\n🥳Redemption page: https://wos-giftcode.centurygame.com/" },
];

/** Entri manual → bentuk yang sama dengan pesan di data/discord-feed.json. */
export function pesanManual(daftar = PENGUMUMAN_MANUAL) {
  return daftar.map((p, i) => {
    const r = kodeDariPengumuman(p.teks, { asal: p.server, waktu: p.waktu });
    const undangan = SERVER_RESMI.find((s) => s.game === p.game)?.invite ?? null;
    return {
      id: `manual-${i}`,
      waktu: p.waktu,
      game: p.game,
      platform: p.platform,
      server: p.server,
      url: p.url ?? undangan,
      manual: true,
      kode: r.kode,
      ...(r.semuaLamaMati ? { semuaLamaMati: true } : {}),
    };
  });
}
