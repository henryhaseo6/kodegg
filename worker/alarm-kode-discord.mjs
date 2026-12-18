// Buka GitHub Issue (label cek-kode) untuk pengumuman Discord resmi yang
// kodenya tak terbaca dengan yakin — lihat src/alarm-kode-discord.mjs.
//
//   node worker/alarm-kode-discord.mjs           (GitHub Actions: GH_TOKEN + GITHUB_REPOSITORY)
//   node worker/alarm-kode-discord.mjs --kering  (cetak rencana saja)
//
// Tak pernah menggagalkan run.
import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { kodeKita } from "./baca-discord.mjs";
import { rencanaCekKode, LABEL } from "./src/alarm-kode-discord.mjs";

const FEED = resolve(dirname(fileURLToPath(import.meta.url)), "data", "discord-feed.json");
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
      "User-Agent": "kodegg-alarm-cek-kode",
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(`${method} ${path} → HTTP ${res.status}: ${(await res.text()).slice(0, 200)}`);
  return res.json();
}

async function main() {
  let feed;
  try {
    feed = JSON.parse(await readFile(FEED, "utf8"));
  } catch {
    console.log("alarm cek-kode: feed Discord belum ada — lewati.");
    return;
  }
  const kita = await kodeKita().catch(() => null);
  const teks = await readFile(resolve(dirname(FEED), "discord-teks.json"), "utf8").then((x) => JSON.parse(x).teks, () => null);
  const opsi = {
    teks,
    dikenal: kita && new Map([...kita].map(([g, m]) => [g, new Set(m.keys())])),
    mention: process.env.GITHUB_REPOSITORY_OWNER || null,
    runUrl: process.env.GITHUB_RUN_ID ? `${process.env.GITHUB_SERVER_URL ?? "https://github.com"}/${repo}/actions/runs/${process.env.GITHUB_RUN_ID}` : null,
  };
  if (kering) {
    const r = rencanaCekKode(feed.pesan, [], opsi);
    console.log(`alarm cek-kode (kering — GitHub tak disentuh): ${r.length} pengumuman perlu dicek`);
    for (const x of r) console.log(`\n## ${x.title}\n${x.body}`);
    return;
  }
  const issues = [];
  for (let hal = 1; hal <= 5; hal++) {
    const d = await gh("GET", `/repos/${repo}/issues?state=all&labels=${LABEL}&per_page=100&page=${hal}`);
    issues.push(...d.filter((i) => !i.pull_request));
    if (d.length < 100) break;
  }
  const r = rencanaCekKode(feed.pesan, issues, opsi);
  for (const x of r) {
    const baru = await gh("POST", `/repos/${repo}/issues`, { title: x.title, body: x.body, labels: [LABEL] });
    console.log(`alarm cek-kode: issue #${baru.number} dibuka — ${x.title}`);
    console.log(`::warning title=Kode Discord perlu dicek manual::${x.title} — issue #${baru.number}`);
  }
  if (!r.length) console.log("alarm cek-kode: tak ada pengumuman baru yang perlu dicek manual.");
}

main().catch((e) => console.log(`::warning title=Alarm cek-kode gagal::${String(e.message ?? e).slice(0, 200)}`));
