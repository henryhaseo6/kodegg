// PERBAIKAN SEKALI-JALAN: mengembalikan pesan Discord berkode yang terbuang dari feed oleh batas
// 1000 pesan (sampai 29 Des 2026, lihat src/feed-simpan.mjs), dari versi lama berkasnya di git.
//
//   node worker/pulihkan-feed.mjs [--tulis] [--sejak=2026-12-23] [--ref=HEAD]
//
// Tanpa --tulis cuma melaporkan. Aman diulang: yang sudah ada di feed tak disentuh, lastIds tetap.
// Tak ada notifikasi: push, video, dan email membaca kode/pesan BARU, sedangkan pesan pulih memakai
// waktu terbit aslinya. Dijalankan pada data TERBARU, tepat sebelum di-commit.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { gabungTeks, susunTeks } from "./src/discord-teks.mjs";
import { pulihkanBerkode } from "./src/feed-simpan.mjs";

const HERE = dirname(fileURLToPath(import.meta.url)), DATA = process.env.KODEGG_DATA ?? resolve(HERE, "data");
const arg = (n, awal) => process.argv.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3) ?? awal;
const git = (...a) => execFileSync("git", a, { cwd: resolve(HERE, ".."), encoding: "utf8", maxBuffer: 64 << 20 });
const ref = arg("ref", "HEAD"), sejak = arg("sejak", "2026-12-23");

/** Isi satu berkas data pada satu versi tiap ±12 jam, lama → baru. Pesan bertahan berhari-hari, jadi tak ada yang terlewat. */
function versiLama(berkas) {
  const jalur = `worker/data/${berkas}`, per = new Map();
  for (const l of git("log", `--since=${sejak}T00:00:00Z`, "--format=%h %cI", ref, "--", jalur).trim().split("\n").filter(Boolean)) {
    const [sha, waktu] = l.split(" "), k = Math.floor(Date.parse(waktu) / 432e5);
    if (!per.has(k)) per.set(k, sha); // git log: terbaru dulu → yang terakhir di tiap paruh hari
  }
  return [...per].sort(([a], [b]) => a - b).flatMap(([, sha]) => { try { return [JSON.parse(git("show", `${sha}:${jalur}`))]; } catch { return []; } });
}

const feed = JSON.parse(readFileSync(resolve(DATA, "discord-feed.json"), "utf8")), teks = JSON.parse(readFileSync(resolve(DATA, "discord-teks.json"), "utf8")).teks ?? {};
const { pesan, pulih } = pulihkanBerkode(feed.pesan, versiLama("discord-feed.json").map((v) => v.pesan));
for (const p of pulih) console.log(`  + ${p.waktu?.slice(0, 16)} ${p.platform}:${p.game} ${(p.kode ?? []).map((k) => k.code).join(", ") || "-"}${p.kodeMati?.length ? ` · mati: ${p.kodeMati.join(", ")}` : ""}`);
console.log(`${pulih.length} pesan berkode dipulihkan: ${feed.pesan.length} → ${pesan.length} pesan`);
if (process.argv.includes("--tulis") && pulih.length) {
  const teksDulu = Object.assign({}, ...versiLama("discord-teks.json").map((v) => v.teks ?? {}));
  writeFileSync(resolve(DATA, "discord-teks.json"), susunTeks(gabungTeks({ ...teksDulu, ...teks }, [], pesan)));
  writeFileSync(resolve(DATA, "discord-feed.json"), JSON.stringify({ ...feed, pesan }, null, 1) + "\n");
  console.log("✓ ditulis");
}
