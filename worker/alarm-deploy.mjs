// Alarm SITUS TIDAK TER-DEPLOY → GitHub Issue. Dipanggil tiap jam oleh workflow
// update-codes. Logika & alasannya: src/alarm-deploy.mjs.
//
//   node worker/alarm-deploy.mjs            → jalankan (butuh GH_TOKEN + GITHUB_REPOSITORY)
//   node worker/alarm-deploy.mjs --kering   → cuma cetak hasil cek, tanpa menyentuh GitHub
//
// Tanpa token (lokal), otomatis kering. Tak pernah menggagalkan run.
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { cekDeploy, rencanaAlarmDeploy, waktuBuild, LABEL, JUDUL } from "./src/alarm-deploy.mjs";

const SITUS = "https://kodegg.com";
const UA = "KodeGGBot/1.0 (+https://kodegg.com)";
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
      "User-Agent": "kodegg-alarm-deploy",
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(`${method} ${path} → HTTP ${res.status}: ${(await res.text()).slice(0, 200)}`);
  return res.status === 204 ? null : res.json();
}

async function commitMain() {
  const sejak = new Date(Date.now() - 40 * 864e5).toISOString();
  const { stdout } = await promisify(execFile)("git", ["log", "--first-parent", "HEAD", `--since=${sejak}`, "--format=%ct|%H|%s"], { maxBuffer: 8 << 20 });
  return stdout.trim().split("\n").filter(Boolean).map((l) => {
    const [t, sha, ...p] = l.split("|");
    return { waktuMs: Number(t) * 1000, sha, pesan: p.join("|") };
  });
}

async function main() {
  const res = await fetch(`${SITUS}/cari-kode.json?cek=${Date.now()}`, { headers: { "User-Agent": UA } });
  const liveMs = res.ok ? waktuBuild((await res.json()).v) : null;
  const s = cekDeploy({ commits: await commitMain(), liveMs, langsung: process.env.DEPLOY_LANGSUNG === "1" });
  console.log(`alarm-deploy: build live ${liveMs ? new Date(liveMs).toISOString() : "tak terbaca"} · commit deploy belum live ≥90 mnt: ${s.terlewat?.length ?? 0} · build bulan ini ${s.buildBulanIni}/500 → ${s.basi ? "BASI" : "ok"}`);
  const opsi = {
    mention: process.env.GITHUB_REPOSITORY_OWNER || null,
    runUrl: process.env.GITHUB_RUN_ID ? `${process.env.GITHUB_SERVER_URL ?? "https://github.com"}/${repo}/actions/runs/${process.env.GITHUB_RUN_ID}` : null,
  };
  if (kering) {
    const r = rencanaAlarmDeploy(s, null, opsi);
    console.log(`(kering — GitHub tak disentuh) rencana bila belum ada issue: ${r.aksi}`);
    if (r.body) console.log("\n" + r.body);
    return;
  }
  const terbuka = await gh("GET", `/repos/${repo}/issues?state=open&labels=${LABEL}&per_page=5`);
  const issue = (terbuka ?? []).find((i) => !i.pull_request) ?? null;
  const r = rencanaAlarmDeploy(s, issue, opsi);
  if (r.aksi === "buka") {
    const baru = await gh("POST", `/repos/${repo}/issues`, { title: JUDUL, body: r.body, labels: [LABEL] });
    console.log(`alarm-deploy: issue #${baru.number} dibuka`);
    console.log(`::warning title=Situs tidak ter-deploy::build live ${new Date(s.liveMs).toISOString()}, ${s.terlewat.length} deploy belum live — issue #${baru.number}`);
  } else if (r.aksi === "perbarui") {
    await gh("PATCH", `/repos/${repo}/issues/${issue.number}`, { body: r.body });
    console.log(`alarm-deploy: issue #${issue.number} diperbarui`);
  } else if (r.aksi === "tutup") {
    await gh("POST", `/repos/${repo}/issues/${issue.number}/comments`, { body: r.komentar });
    await gh("PATCH", `/repos/${repo}/issues/${issue.number}`, { state: "closed", state_reason: "completed" });
    console.log(`alarm-deploy: issue #${issue.number} ditutup — situs pulih`);
  }
}

main().catch((e) => {
  console.log(`::warning title=Alarm deploy gagal::${String(e.message).slice(0, 200)}`);
});
