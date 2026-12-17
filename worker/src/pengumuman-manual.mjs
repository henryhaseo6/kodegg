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
//   teks      isi pengumuman, verbatim (emoji dibuang; stempel waktu Discord
//             ditulis mentah <t:UNIX:f> — yang tampil di layar sudah dikonversi
//             ke zona waktu pembaca)
//   kode      HANYA untuk pengumuman yang kodenya cuma ada di GAMBAR: kode yang
//             tertulis di gambar resmi + game-nya ({ code, game }). Ditulis bila
//             terbaca jelas dan cocok dengan bacaan OCR (src/discord-ocr.mjs).
import { kodeDariPengumuman, tanggalBerlaku } from "./discord-kode.mjs";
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
  // AFK Arena — #gift-code (di-Follow 17 Des 2026; dua pengumuman ini terbit
  // sebelumnya). Kodenya HANYA di banner, berlabel CLASSIC / COMPANIONS — dua
  // game KodeGG berbeda (afka / afkac). Thanksgiving: sumber pihak ketiga
  // menaruh kode Companions A7NP3SGEAV di AFK Arena Classic; ini membetulkannya.
  // Halloween (sudah lewat masa berlaku): kode Companions saja. Kode Classic-nya
  // terbaca "a7g7e7huj3" di screenshot tapi "a7g7e7hyj3" di game.guide dan di
  // sebagian varian OCR — tak ditulis selama ejaannya tak pasti.
  {
    game: "afka", platform: "mobile", waktu: "2026-12-01T22:45:19Z", server: "AFK Arena #gift-code",
    url: "https://discord.com/channels/441477431501783060/442959257466568715/1577455586218606769",
    teks: "Happy Thanksgiving from Esperia!\nTo thank you for every adventure we shared, we have prepared exclusive gift codes for everyone~\nRedeem now: https://cdkey.lilith.com/afk-global\nValid: <t:1795104000:f> - <t:1798732740:f>\nOne redemption per UID. Each code only works on its own server (Classic or Companions).",
    kode: [{ code: "A7F3HZIR3Q", game: "afka" }, { code: "A7NP3SGEAV", game: "afkac" }],
  },
  {
    game: "afka", platform: "mobile", waktu: "2026-11-10T21:30:58Z", server: "AFK Arena #gift-code",
    url: "https://discord.com/channels/441477431501783060/442959257466568715/1569826731232206981",
    teks: "Happy Halloween from Esperia!\nThis spooky season, we're celebrating in Esperia with Theowyn and Dracula and we've prepared exclusive gift codes for everyone~\nRedeem now: https://cdkey.lilith.com/afk-global\nValid Until: <t:1796054340:f>\nOne redemption per UID",
    kode: [{ code: "a7gcuga2tn", game: "afkac" }],
  },
  // Blue Archive — #game-news (screenshot pemilik situs 17 Des 2026). Kodenya
  // HANYA di banner, di bawah label "COUPON CODE". Awal teks pesan terpotong
  // di screenshot; bagian yang terlihat disalin. 5YEARSWITHSENSEI masih tampil
  // aktif dari Beebom padahal berlaku sampai 24 Nov; KIRAKIRAERIKA belum ada
  // di data sama sekali. Pesan 30 Okt ("catching up on the missed coupon
  // codes", dua banner) tak ditulis: kodenya terpotong di screenshot.
  {
    game: "ba", platform: "mobile", waktu: "2026-11-08T10:29:22Z", server: "Blue Archive Official(GL) #game-news",
    url: "https://discord.com/channels/890474004094263357/909652005612560425/1568935459021918378",
    teks: "You can redeem the coupon once per account until <t:1795532400:F> (your local time).\nDon't miss the 2 previous coupons as it end the following day >> #game-news\nOfficial News: https://forum.nexon.com/bluearchive-en/board_view?board=3218&thread=3572533\nHow do I use a coupon code? >> https://forum.nexon.com/bluearchive-en/board_view?board=3221&thread=2121095 Android & Steam PC Sensei can use in-game app to redeem. For iOS (even Android & Steam PC) Sensei, must use the website linked as instructed",
    kode: [{ code: "5YEARSWITHSENSEI" }],
  },
  {
    game: "ba", platform: "mobile", waktu: "2026-09-11T11:34:17Z", server: "Blue Archive Official(GL) #game-news",
    url: "https://discord.com/channels/890474004094263357/909652005612560425/1547933299719012352",
    teks: "twinkling encounter with Erika! You can redeem the coupon once per account until <t:1791558000:F> (your local time).\nOfficial News: https://forum.nexon.com/bluearchive-en/board_view?board=3028&thread=3537353\nHow do I use a coupon code? >> https://forum.nexon.com/bluearchive-en/board_view?board=3221&thread=2121095 (Android & Steam PC Sensei can use in-game app to redeem. For iOS (even Android & Steam PC) Sensei, must use the website linked as instructed)",
    kode: [{ code: "KIRAKIRAERIKA", reward: "Pyroxene ×300" }],
  },
  // Sword x Staff — #gift-code (screenshot pemilik situs 17 Des 2026). Kode
  // mingguan; sumber utamanya (redeem-code-tracker) beku sejak 19 Nov, jadi
  // GERALD (aktif s.d. 22 Des) dan FREYA tak pernah masuk data. SXSTENSURA
  // (kolaborasi Tensura, 1 Des) SENGAJA tak ditulis: tanpa masa berlaku dan
  // sudah 16 hari — sebagai entri baru ia akan dikirim sebagai notifikasi
  // "kode baru" padahal mungkin sudah mati.
  {
    game: "sxs", platform: "mobile", waktu: "2026-12-15T11:55:27Z", server: "Sword x Staff #🎁 | gift-code",
    url: "https://discord.com/channels/1410146553573802088/1427172717718929458/1582365471863345272",
    teks: "Gift Code Rewards\nDear Adventurers,\n\nWe have prepared a special gift code for all players! Claim your rewards before the expiration time.\n\nGift Code:  GERALD\nValid Period: Until December 22, 00:00 (UTC-5)\n iOS users redeem codes click here",
  },
  {
    game: "sxs", platform: "mobile", waktu: "2026-12-08T11:46:44Z", server: "Sword x Staff #🎁 | gift-code",
    url: "https://discord.com/channels/1410146553573802088/1427172717718929458/1579826563283816481",
    teks: "Gift Code Rewards\nDear Adventurers,\n\nWe have prepared a special gift code for all players! Claim your rewards before the expiration time.\n\nGift Code:  FREYA\nValid Period: Until December 15, 00:00 (UTC-5)\n iOS users redeem codes click here",
  },
];

/** Entri manual → bentuk yang sama dengan pesan di data/discord-feed.json. */
export function pesanManual(daftar = PENGUMUMAN_MANUAL) {
  return daftar.map((p, i) => {
    const r = kodeDariPengumuman(p.teks, { asal: p.server, waktu: p.waktu });
    const undangan = SERVER_RESMI.find((s) => s.game === p.game)?.invite ?? null;
    if (p.kode) {
      const endsAt = tanggalBerlaku(p.teks, p.waktu);
      r.kode = p.kode.map((k) => ({ code: k.code, reward: k.reward ?? null, endsAt, dariGambar: true, ...(k.game && k.game !== p.game ? { game: k.game } : {}) }));
    }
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
