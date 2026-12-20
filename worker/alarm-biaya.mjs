// Email (GitHub Issue, label biaya-ai) saat rem biaya Claude API bekerja: src/biaya-ai.mjs.
//   node worker/alarm-biaya.mjs   (GitHub Actions: GH_TOKEN + GITHUB_REPOSITORY; tanpa itu cuma mencetak)
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { alarmBiaya, bacaBiaya, batasAi, pakai } from "./src/biaya-ai.mjs";

const DATA = process.env.KODEGG_DATA ?? resolve(dirname(fileURLToPath(import.meta.url)), "data");
const token = process.env.GH_TOKEN || process.env.GITHUB_TOKEN, repo = process.env.GITHUB_REPOSITORY, LABEL = "biaya-ai";

async function gh(method, path, body) {
  const res = await fetch(`https://api.github.com${path}`, {
    method,
    headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", "User-Agent": "kodegg-alarm-biaya", ...(body ? { "Content-Type": "application/json" } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(`${method} ${path} → HTTP ${res.status}: ${(await res.text()).slice(0, 200)}`);
  return res.json();
}

async function main() {
  const biaya = bacaBiaya(DATA), p = pakai(biaya);
  console.log(`Biaya Claude API: $${p.hari.toFixed(3)} hari ini, $${p.siklus.toFixed(2)} sejak ${p.sejak}, batas $${batasAi()}`);
  if (!alarmBiaya(biaya, []) || !token || !repo) return;
  const a = alarmBiaya(biaya, await gh("GET", `/repos/${repo}/issues?state=all&labels=${LABEL}&per_page=50`), { mention: process.env.GITHUB_REPOSITORY_OWNER || null });
  if (!a) return;
  const i = await gh("POST", `/repos/${repo}/issues`, { ...a, labels: [LABEL] });
  console.log(`::warning title=Biaya Claude API::${a.title} — issue #${i.number}`);
}

main().catch((e) => console.log(`::warning title=Alarm biaya gagal::${String(e.message ?? e).slice(0, 200)}`));
