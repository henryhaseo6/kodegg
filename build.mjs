// Orkestrasi build produksi — lintas-platform (Windows lokal & Linux Cloudflare).
//
// 1. Tarik data terbaru (kode, katalog, berita, event) dan pasang dependensi situs, semuanya
//    berbarengan (2 Jan 2027: 30 → ±10 detik). Aman karena tiap penarik hanya membaca dan menulis
//    berkasnya sendiri di worker/data/. Bila satu penarik gagal, build TIDAK gagal — situs memakai
//    data terakhir yang ter-commit, biar deploy tetap jalan.
// 2. Build SSG.

import { execSync, spawn } from "node:child_process";

/** Keluaran dikumpulkan lalu dicetak utuh saat selesai, supaya log yang berbarengan tak bercampur. */
function jalan(cmd, opts = {}) {
  return new Promise((selesai, gagal) => {
    const mulai = Date.now(), p = spawn(cmd, { shell: true, stdio: ["ignore", "pipe", "pipe"], ...opts }), keluar = [];
    for (const s of [p.stdout, p.stderr]) s.on("data", (d) => keluar.push(d));
    p.on("error", gagal);
    p.on("close", (kode) => {
      console.log(`\n> ${cmd} (${((Date.now() - mulai) / 1000).toFixed(1)} dtk)\n${Buffer.concat(keluar)}`);
      kode === 0 ? selesai() : gagal(new Error(`${cmd} keluar dengan kode ${kode}`));
    });
  });
}
const tarik = (nama, berkas, data) =>
  jalan(`node worker/${berkas}`).catch(() => console.warn(`\n⚠ worker ${nama} gagal — lanjut build dengan ${data} terakhir.\n`));

await Promise.all([
  jalan("npm install", { cwd: "site" }), // gagal = build berhenti
  tarik("kode", "fetch-codes.mjs", "codes.json"),
  tarik("katalog", "fetch-catalog.mjs", "games.json"),
  tarik("berita", "fetch-news.mjs", "news.json"),
  tarik("event", "fetch-events.mjs", "events.json"),
]);

execSync("npm run build", { cwd: "site", stdio: "inherit" });
