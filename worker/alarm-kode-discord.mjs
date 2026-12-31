// Buka GitHub Issue (label cek-kode) untuk kode yang tak terbaca dengan yakin: pengumuman
// Discord resmi (src/alarm-kode-discord.mjs) dan deskripsi game Roblox (src/alarm-deskripsi.mjs).
//
//   node worker/alarm-kode-discord.mjs           (GitHub Actions: GH_TOKEN + GITHUB_REPOSITORY)
//   node worker/alarm-kode-discord.mjs --kering  (cetak rencana saja)
//
// Tak pernah menggagalkan run.
import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { kodeKita } from "./baca-discord.mjs";
import { petaTangan, rencanaCekKode, rencanaTutup, LABEL } from "./src/alarm-kode-discord.mjs";
import { rencanaCekDeskripsi } from "./src/alarm-deskripsi.mjs";
import { bacaTerkini, DIR_DESKRIPSI } from "./src/deskripsi-db.mjs";
import { bacaRoblox } from "./src/roblox-store.mjs";
import { pesanManual } from "./src/pengumuman-manual.mjs";

const DATA = process.env.KODEGG_DATA ?? resolve(dirname(fileURLToPath(import.meta.url)), "data");
const FEED = resolve(DATA, "discord-feed.json");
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
  const feed = await readFile(FEED, "utf8").then(JSON.parse).catch(() => ({ pesan: [] }));
  // Kode yang muncul di channel update-resmi* (baca-update.mjs): channel itu bukan sumber kode.
  const nyasar = await readFile(resolve(dirname(FEED), "update-resmi.json"), "utf8").then((x) => JSON.parse(x).kodeNyasar ?? [], () => []);
  const kita = await kodeKita().catch(() => null);
  const teks = await readFile(resolve(dirname(FEED), "discord-teks.json"), "utf8").then((x) => JSON.parse(x).teks, () => null);
  // Sebelum yang manual dicampur: pemasukan lama tak berarti kodenya masih aktif.
  const aktif = kita && new Map([...kita].map(([g, m]) => [g, new Set([...m].filter(([, s]) => s === "aktif").map(([k]) => k))]));
  // Kode yang sudah dimasukkan tangan (pengumuman-manual.mjs) tak perlu dialarmkan lagi.
  const manual = pesanManual();
  if (kita) for (const p of manual) for (const k of p.kode ?? []) { const g = k.game ?? p.game; if (!kita.has(g)) kita.set(g, new Map()); kita.get(g).set(String(k.code).toLowerCase(), "manual"); }
  const opsi = {
    teks,
    dikenal: kita && new Map([...kita].map(([g, m]) => [g, new Set(m.keys())])),
    tangan: petaTangan(manual),
    aktif,
    mention: process.env.GITHUB_REPOSITORY_OWNER || null,
    runUrl: process.env.GITHUB_RUN_ID ? `${process.env.GITHUB_SERVER_URL ?? "https://github.com"}/${repo}/actions/runs/${process.env.GITHUB_RUN_ID}` : null,
  };
  // Deskripsi Roblox: datanya gagal terbaca → alarm Discord tetap jalan.
  let desk = null;
  try {
    desk = { kodeAi: JSON.parse(await readFile(resolve(DIR_DESKRIPSI(DATA), "kode-ai.json"), "utf8")), terkini: await bacaTerkini(DATA), roblox: bacaRoblox(DATA) };
  } catch (e) { console.log(`alarm cek-kode: deskripsi Roblox dilewati — ${String(e.message ?? e).slice(0, 120)}`); }
  opsi.roblox = desk?.roblox ?? null; // tautan game di email
  const rencana = (issues) => [...rencanaCekKode([...feed.pesan, ...nyasar], issues, opsi), ...(desk ? rencanaCekDeskripsi({ ...desk, issues, mention: opsi.mention, runUrl: opsi.runUrl }) : [])];
  if (kering) {
    const r = rencana([]);
    console.log(`alarm cek-kode (kering — GitHub tak disentuh): ${r.length} perlu dicek`);
    for (const x of r) console.log(`\n## ${x.title}\n${x.body}`);
    return;
  }
  const issues = [];
  for (let hal = 1; hal <= 5; hal++) {
    const d = await gh("GET", `/repos/${repo}/issues?state=all&labels=${LABEL}&per_page=100&page=${hal}`);
    issues.push(...d.filter((i) => !i.pull_request));
    if (d.length < 100) break;
  }
  const r = rencana(issues);
  for (const x of r) {
    const baru = await gh("POST", `/repos/${repo}/issues`, { title: x.title, body: x.body, labels: [LABEL] });
    console.log(`alarm cek-kode: issue #${baru.number} dibuka — ${x.title}`);
    console.log(`::warning title=Kode perlu dicek manual::${x.title} — issue #${baru.number}`);
  }
  // Yang sudah beres ditutup sendiri (issue #48, 22 Des 2026: dua kodenya sudah dimasukkan tangan).
  for (const x of rencanaTutup(issues, { ...opsi, pesan: feed.pesan })) {
    await gh("POST", `/repos/${repo}/issues/${x.nomor}/comments`, { body: x.komentar });
    await gh("PATCH", `/repos/${repo}/issues/${x.nomor}`, { state: "closed", state_reason: "completed" });
    console.log(`alarm cek-kode: issue #${x.nomor} ditutup — ${x.komentar}`);
  }
  if (!r.length) console.log("alarm cek-kode: tak ada kode baru yang perlu dicek manual.");
}

main().catch((e) => console.log(`::warning title=Alarm cek-kode gagal::${String(e.message ?? e).slice(0, 200)}`));
