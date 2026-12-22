// Kirim tulisan Update yang ditahan pemeriksanya ke GitHub Issue berlabel update-ditahan (email ke pemilik).
// Bahannya `ditahan` di data/update-resmi.json dari baca-update.mjs; aturannya di src/update-ditahan.mjs.
//
//   node worker/alarm-update.mjs           (GitHub Actions: GH_TOKEN + GITHUB_REPOSITORY)
//   node worker/alarm-update.mjs --kering  (cetak rencana saja)
//
// Tak pernah menggagalkan run.
import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { semuaCatatan } from "../site/src/lib/catatan.mjs";
import { GAMES, gameSlug } from "./src/games.mjs";
import { bacaRoblox } from "./src/roblox-store.mjs";
import { LABEL, rencanaDitahan } from "./src/update-ditahan.mjs";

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
      "User-Agent": "kodegg-alarm-update",
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(`${method} ${path} → HTTP ${res.status}: ${(await res.text()).slice(0, 200)}`);
  return res.json();
}

async function main() {
  const data = JSON.parse(await readFile(resolve(DATA, "update-resmi.json"), "utf8")), catatan = Object.fromEntries(semuaCatatan());
  let roblox = {};
  try { roblox = bacaRoblox(DATA).games ?? {}; } catch { /* nama game jatuh ke ID */ }
  const info = (id) => ({ nama: GAMES[id]?.name ?? roblox[id]?.name ?? id, url: `https://kodegg.com/id/${GAMES[id] ? `game/${gameSlug(id)}` : `roblox/${roblox[id]?.slug ?? id}`}/` });
  const opsi = {
    mention: process.env.GITHUB_REPOSITORY_OWNER || null,
    runUrl: process.env.GITHUB_RUN_ID ? `${process.env.GITHUB_SERVER_URL ?? "https://github.com"}/${repo}/actions/runs/${process.env.GITHUB_RUN_ID}` : null,
  };
  if (kering) {
    const r = rencanaDitahan(data, [], catatan, info, opsi);
    console.log(`alarm update (kering — GitHub tak disentuh): ${r.length} tulisan ditahan`);
    for (const x of r) console.log(`\n## ${x.title}\n${x.body}`);
    return;
  }
  const issues = [];
  for (let hal = 1; hal <= 5; hal++) {
    const d = await gh("GET", `/repos/${repo}/issues?state=all&labels=${LABEL}&per_page=100&page=${hal}`);
    issues.push(...d.filter((i) => !i.pull_request));
    if (d.length < 100) break;
  }
  const r = rencanaDitahan(data, issues, catatan, info, opsi);
  for (const x of r) {
    if (x.aksi === "buka") {
      const baru = await gh("POST", `/repos/${repo}/issues`, { title: x.title, body: x.body, labels: [LABEL] });
      console.log(`::warning title=Tulisan update ditahan::${x.title} — issue #${baru.number}`);
    } else {
      await gh("POST", `/repos/${repo}/issues/${x.nomor}/comments`, { body: x.komentar });
      await gh("PATCH", `/repos/${repo}/issues/${x.nomor}`, { state: "closed", state_reason: "completed" });
      console.log(`alarm update: issue #${x.nomor} ditutup`);
    }
  }
  if (!r.length) console.log("alarm update: tak ada tulisan yang ditahan.");
}

main().catch((e) => console.log(`::warning title=Alarm update gagal::${String(e.message ?? e).slice(0, 200)}`));
