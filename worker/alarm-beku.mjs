// Alarm SUMBER BEKU → GitHub Issue. Dipanggil tiap jam oleh workflow
// update-codes setelah data ditarik. Logika & alasannya: src/alarm-beku.mjs.
//
//   node worker/alarm-beku.mjs            → jalankan (butuh GH_TOKEN + GITHUB_REPOSITORY)
//   node worker/alarm-beku.mjs --kering   → cuma cetak rencananya, tanpa menyentuh GitHub
//
// Tanpa token (lokal), otomatis kering. Tak pernah menggagalkan run: alarm yang
// error cukup dicatat — pipeline data jangan ikut merah karenanya.

import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { GAMES, PENSIUN_IDS } from "./src/games.mjs";
import { pantauGagal } from "./src/pantau-halaman.mjs";
import { gameBeku, rencanaAlarm, situsGagal, LABEL, JUDUL } from "./src/alarm-beku.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const DATA = process.env.KODEGG_DATA ?? resolve(HERE, "data");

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
      "User-Agent": "kodegg-alarm-beku",
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(`${method} ${path} → HTTP ${res.status}: ${(await res.text()).slice(0, 200)}`);
  return res.status === 204 ? null : res.json();
}

async function main() {
  const codes = JSON.parse(await readFile(resolve(DATA, "codes.json"), "utf8"));
  const nama = Object.fromEntries(Object.entries(GAMES).map(([id, g]) => [id, g.name]));
  const situs = await readFile(resolve(DATA, "situs-resmi.json"), "utf8").then((x) => JSON.parse(x).situs, () => ({}));
  // Wiki & dokumen dicek sehari sekali, jadi baru dilaporkan sesudah gagal beberapa hari berturut-turut.
  const pantau = pantauGagal((await readFile(resolve(DATA, "pantau-halaman.json"), "utf8").then(JSON.parse, () => ({}))).sumber, nama), namaPantau = Object.fromEntries(Object.entries(pantau).map(([k, s]) => [k, s.nama]));
  const beku = [...gameBeku(codes, { pensiun: PENSIUN_IDS, nama }), ...situsGagal(situs, { nama: { ...nama, "voxel-wars": "Voxel Wars", adoptme: "Adopt Me!" } }), ...situsGagal(pantau, { minJam: 72, nama: namaPantau })];
  console.log(`alarm-beku: ${beku.length} game beku ≥48 jam${beku.length ? ` — ${beku.map((g) => `${g.game} ${g.jam}j`).join(", ")}` : ""}`);

  const opsi = {
    mention: process.env.GITHUB_REPOSITORY_OWNER || null,
    runUrl: process.env.GITHUB_RUN_ID ? `${process.env.GITHUB_SERVER_URL ?? "https://github.com"}/${repo}/actions/runs/${process.env.GITHUB_RUN_ID}` : null,
  };

  if (kering) {
    const r = rencanaAlarm(beku, null, opsi);
    console.log(`(kering — GitHub tak disentuh) rencana bila belum ada issue: ${r.aksi}`);
    if (r.body) console.log("\n" + r.body);
    return;
  }

  // Satu issue terbuka saja, dikenali dari labelnya.
  const terbuka = await gh("GET", `/repos/${repo}/issues?state=open&labels=${LABEL}&per_page=5`);
  const issue = (terbuka ?? []).find((i) => !i.pull_request) ?? null;
  const r = rencanaAlarm(beku, issue, opsi);

  if (r.aksi === "buka") {
    const baru = await gh("POST", `/repos/${repo}/issues`, { title: JUDUL, body: r.body, labels: [LABEL] });
    console.log(`alarm-beku: issue #${baru.number} dibuka`);
  } else if (r.aksi === "perbarui") {
    if (issue.body !== r.body) await gh("PATCH", `/repos/${repo}/issues/${issue.number}`, { body: r.body });
    if (r.komentar) await gh("POST", `/repos/${repo}/issues/${issue.number}/comments`, { body: r.komentar });
    console.log(`alarm-beku: issue #${issue.number} diperbarui${r.komentar ? " + komentar" : ""}`);
  } else if (r.aksi === "tutup") {
    await gh("POST", `/repos/${repo}/issues/${issue.number}/comments`, { body: r.komentar });
    await gh("PATCH", `/repos/${repo}/issues/${issue.number}`, { state: "closed", state_reason: "completed" });
    console.log(`alarm-beku: issue #${issue.number} ditutup — semua sumber pulih`);
  } else {
    console.log("alarm-beku: tak ada perubahan");
  }
}

main().catch((e) => {
  console.log(`::warning title=Alarm sumber beku gagal::${String(e.message).slice(0, 200)}`);
});
