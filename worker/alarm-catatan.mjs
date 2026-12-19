// Kirim temuan "catatan game mulai basi" ke GitHub Issue berlabel catatan-basi (email ke pemilik).
// Bahannya data/catatan-basi.json dari cek-catatan.mjs; aturannya di src/catatan-basi.mjs.
//
//   node worker/alarm-catatan.mjs           (GitHub Actions: GH_TOKEN + GITHUB_REPOSITORY)
//   node worker/alarm-catatan.mjs --kering  (cetak rencana saja)
//
// Tak pernah menggagalkan run.
import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { semuaCatatan } from "../site/src/lib/catatan.mjs";
import { GAMES, gameSlug } from "./src/games.mjs";
import { bacaRoblox } from "./src/roblox-store.mjs";
import { LABEL, gabungTemuan, rencanaBasi } from "./src/catatan-basi.mjs";

const DATA = process.env.KODEGG_DATA ?? resolve(dirname(fileURLToPath(import.meta.url)), "data");
const token = process.env.GH_TOKEN || process.env.GITHUB_TOKEN;
const repo = process.env.GITHUB_REPOSITORY;
const kering = process.argv.includes("--kering") || !token || !repo;

async function gh(method, path, body) {
  const res = await fetch(`https://api.github.com${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "kodegg-alarm-catatan",
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(`${method} ${path} → HTTP ${res.status}: ${(await res.text()).slice(0, 200)}`);
  return res.json();
}

async function main() {
  const catatan = Object.fromEntries(semuaCatatan());
  const lama = await readFile(resolve(DATA, "catatan-basi.json"), "utf8").then(JSON.parse).catch(() => ({ temuan: [] }));
  const temuan = gabungTemuan(lama.temuan, [], catatan);
  let roblox = {};
  try { roblox = bacaRoblox(DATA).games ?? {}; } catch { /* nama game jatuh ke ID */ }
  const game = Object.fromEntries(Object.entries(catatan).map(([id, c]) => [id, {
    nama: GAMES[id]?.name ?? roblox[id]?.name ?? id,
    url: `https://kodegg.com/id/${GAMES[id] ? `game/${gameSlug(id)}` : `roblox/${id}`}/`,
    diperbarui: c.diperbarui,
  }]));
  const opsi = {
    mention: process.env.GITHUB_REPOSITORY_OWNER || null,
    runUrl: process.env.GITHUB_RUN_ID ? `${process.env.GITHUB_SERVER_URL ?? "https://github.com"}/${repo}/actions/runs/${process.env.GITHUB_RUN_ID}` : null,
  };
  if (kering) {
    const r = rencanaBasi(temuan, [], game, opsi);
    console.log(`alarm catatan (kering — GitHub tak disentuh): ${r.length} game perlu dicek`);
    for (const x of r) console.log(`\n## ${x.title}\n${x.body}`);
    return;
  }
  const issues = [];
  for (let hal = 1; hal <= 5; hal++) {
    const d = await gh("GET", `/repos/${repo}/issues?state=all&labels=${LABEL}&per_page=100&page=${hal}`);
    issues.push(...d.filter((i) => !i.pull_request));
    if (d.length < 100) break;
  }
  const r = rencanaBasi(temuan, issues, game, opsi);
  for (const x of r) {
    if (x.aksi === "buka") {
      const baru = await gh("POST", `/repos/${repo}/issues`, { title: x.title, body: x.body, labels: [LABEL] });
      console.log(`::warning title=Catatan game perlu dicek::${x.title} — issue #${baru.number}`);
    } else {
      // Isinya dulu: penanda di body mencegah komentar yang sama terkirim lagi kalau langkah berikutnya gagal.
      if (x.aksi === "tambah") await gh("PATCH", `/repos/${repo}/issues/${x.nomor}`, { body: x.body });
      await gh("POST", `/repos/${repo}/issues/${x.nomor}/comments`, { body: x.komentar });
      if (x.aksi === "tutup") await gh("PATCH", `/repos/${repo}/issues/${x.nomor}`, { state: "closed", state_reason: "completed" });
      console.log(`alarm catatan: issue #${x.nomor} (${x.game}) — ${x.aksi}`);
    }
  }
  if (!r.length) console.log("alarm catatan: tak ada catatan game yang perlu dicek.");
}

main().catch((e) => console.log(`::warning title=Alarm catatan gagal::${String(e.message ?? e).slice(0, 200)}`));
