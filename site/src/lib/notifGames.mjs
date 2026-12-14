// Daftar game untuk pemilih "game tertentu" di panel notifikasi (NotifyBell),
// disajikan sebagai /cari-notif.json dan dimuat SAAT panel dibuka.
//
// Dulu daftar ini (mobile + ~1.270 game Roblox, ±82 KB) ditanam inline di
// SETIAP halaman, sebelum <main>. Akibatnya isi utama tiap halaman baru mulai
// sekitar byte ke-100 ribu, dan ribuan halaman tampak kembar di 100 KB
// pertamanya. Bing Site Scan (13 Des 2026) berhenti di 1 halaman ("HTML size is
// too long") karena link game di hub /en/roblox/ baru muncul di byte ke-104 ribu.
// Daftarnya tumbuh sendiri seiring bot menambah game Roblox (795 game di
// 15 Sep → 1.272 di 29 Nov), tanpa satu pun perubahan kode.
import { loadCatalog } from "./catalog.mjs";
import { loadRobloxGameList } from "./roblox.mjs";

/** [[id, nama, roblox?1:0], …] — id = kunci filter worker push-notify. */
export async function daftarGameNotif() {
  const catalog = await loadCatalog();
  const mobile = catalog.games.filter((g) => g.hasCodes).map((g) => [g.id, g.name, 0]);
  let roblox = [];
  try {
    roblox = (await loadRobloxGameList()).map((g) => [g.id, g.name, 1]);
  } catch {}
  return [...mobile, ...roblox];
}
