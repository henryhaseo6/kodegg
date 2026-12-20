// Sambung arsip chat Discord (src/arsip.mjs) dengan feed yang baru dibaca.
//   node worker/arsip-discord.mjs <folder arsip>            → tambahkan feed, tulis yang berubah
//   node worker/arsip-discord.mjs <folder arsip> --semua    → tulis ulang semua dokumennya juga
// <folder arsip> = checkout repo privat kodegg-arsip. Log Actions repo ini publik, jadi yang dicetak
// cuma jumlah dan nama channel, tak pernah isi chatnya.
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { petaKanal, sambung } from "./src/arsip.mjs";
import { dokumen, indeks } from "./src/arsip-dokumen.mjs";
import { SERVER_RESMI } from "./src/discord-sumber.mjs";
import { GAMES } from "./src/games.mjs";
import { bacaRoblox } from "./src/roblox-store.mjs";

const DATA = process.env.KODEGG_DATA ?? resolve(dirname(fileURLToPath(import.meta.url)), "data");
const baca = (f, awal = null) => { try { return JSON.parse(readFileSync(f, "utf8")); } catch (e) { if (awal === null) throw e; return awal; } };
// Lewat berkas sementara: proses yang mati di tengah jalan tak merusak arsip.
const tulis = (f, s) => { if (existsSync(f) && readFileSync(f, "utf8") === s) return false; writeFileSync(`${f}.baru`, s); renameSync(`${f}.baru`, f); return true; };

export function bacaArsip(dir) {
  const d = join(dir, ".data");
  return Object.fromEntries(readdirSync(d).filter((f) => f.endsWith(".json")).map((f) => baca(join(d, f))).filter((g) => g.slug && g.channel).map((g) => [g.slug, g]));
}

/** @param {{p:object, teks:string}[]} o.tambahan  pesan channel update-resmi*, yang tak tercatat di feed */
export function jalankan(dir, { tulisSemua = false, tambahan = [], log = console.log } = {}) {
  const semua = bacaArsip(dir), roblox = baca(join(DATA, "roblox-codes.json"), {}).games ?? (() => { try { return bacaRoblox(DATA).games; } catch { return {}; } })();
  const teks = { ...baca(join(DATA, "discord-teks.json"), { teks: {} }).teks, ...Object.fromEntries(tambahan.map((x) => [x.p.id, x.teks])) };
  const r = sambung(semua, [...baca(join(DATA, "discord-feed.json"), { pesan: [] }).pesan, ...tambahan.map((x) => x.p)], teks, { nama: (pl, id) => (pl === "roblox" ? roblox?.[id]?.name : GAMES[id]?.name), server: SERVER_RESMI });
  for (const g of Object.values(semua)) {
    if (!tulisSemua && !r.ubah.has(g.slug)) continue;
    mkdirSync(join(dir, g.slug), { recursive: true });
    tulis(join(dir, ".data", `${g.slug}.json`), JSON.stringify(g, null, 1));
    for (const [cs, ch] of Object.entries(g.channel)) if (ch.post.length) tulis(join(dir, g.slug, `${cs}.md`), dokumen(g, ch));
  }
  if (tulisSemua || r.ubah.size) tulis(join(dir, "README.md"), indeks(semua, r.belumKenal));
  // ID & nama channel (tanpa isi) untuk pembaca kode: channel "#codes" jadi dikenal walau lewat forward.
  if (tulis(join(DATA, "kanal-asal.json"), JSON.stringify(petaKanal(semua, SERVER_RESMI), null, 1) + "\n")) log("Peta channel diperbarui.");
  log(`Arsip chat: +${r.baru} postingan, ${r.cocok} cocok dengan yang sudah ada, ${r.diedit} diedit, ${r.ubah.size} game berubah · total ${Object.values(semua).reduce((a, g) => a + Object.values(g.channel).reduce((b, c) => b + c.post.length, 0), 0)} postingan`);
  if (r.belumKenal.length) log(`Channel belum dikenal: ${r.belumKenal.map((b) => `${b.game} (${b.post})`).join(", ")}`);
  return r;
}

async function main() {
  const dir = process.argv[2];
  if (!dir || !existsSync(join(dir, ".data"))) { console.log("::warning title=Arsip chat::folder arsipnya tak ada — dilewati"); return; }
  // Channel update-resmi* dibaca langsung dari Discord. Impor dinamis, dan main() TANPA await di tingkat
  // atas: baca-update.mjs juga mengimpor berkas ini, jadi keduanya akan saling menunggu selamanya
  // (20 Des 2026: node berhenti dengan kode 13 tanpa mencatat apa pun).
  const tambahan = process.env.DISCORD_BOT_TOKEN ? await import("./baca-update.mjs").then((m) => m.bacaChannelUpdate(new Map())).catch((e) => { console.log(`Channel update-resmi tak terbaca: ${String(e.message ?? e).slice(0, 100)}`); return []; }) : [];
  jalankan(resolve(dir), { tulisSemua: process.argv.includes("--semua"), tambahan });
}

if (process.argv[1] && existsSync(process.argv[1]) && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  main().catch((e) => { console.log(`::error title=Arsip chat gagal::${String(e.message ?? e).slice(0, 200)}`); process.exitCode = 1; });
}
