// Perubahan halaman Panduan dari pengumuman developer: usulan (src/panduan-usul.mjs), persetujuan lewat
// balasan email, dan email pemberitahuannya. Hasilnya data/panduan-ubah.json, ditempelkan di situs oleh
// site/src/lib/panduan-ubah.mjs.
//
//   usulPanduan(semua, …)           dipanggil baca-update.mjs: bandingkan pengumuman baru dengan panduannya
//   node worker/panduan.mjs setujui  baca balasan pemilik situs di GitHub Issue (SEBELUM data disimpan)
//   node worker/panduan.mjs kirim    buka issue untuk usulan baru, tutup yang sudah diputuskan (SESUDAHNYA)
//
// Balasan email ke pemberitahuan GitHub menjadi komentar atas nama pemilik akunnya, jadi "ya" cukup
// dibalas dari email. Repo ini publik: hanya komentar pemilik repo yang dibaca.
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { semuaCatatan } from "../site/src/lib/catatan.mjs";
import { poinPanduan } from "../site/src/lib/panduan-ubah.mjs";
import { bacaBiaya, catatBiaya, modelBoleh, usd } from "./src/biaya-ai.mjs";
import { pilihBasi } from "./src/catatan-basi.mjs";
import { GAMES, gameSlug } from "./src/games.mjs";
import { usulkan } from "./src/panduan-usul.mjs";
import { saringPanduan } from "./src/saring-ai.mjs";
import { bacaRoblox } from "./src/roblox-store.mjs";
import { waktuId } from "./src/update-resmi.mjs";

const DATA = process.env.KODEGG_DATA ?? resolve(dirname(fileURLToPath(import.meta.url)), "data");
export const MODEL = "claude-sonnet-5-5";
export const LABEL = "panduan";
// Naikkan bila PETUNJUK_USUL atau pagarnya berubah: pengumuman ≤7 hari dibandingkan ulang.
const VERSI = 1;
const PER_PANGGILAN = 8, MAKS = 40, SIMPAN_HARI = 21;
const berkas = (dir) => resolve(dir, "panduan-ubah.json");
export const bacaUbah = (dir) => readFile(berkas(dir), "utf8").then(JSON.parse).catch(() => ({ v: 1, versi: VERSI, ubah: [], dibaca: {} }));
const simpan = (dir, d) => writeFile(berkas(dir), JSON.stringify(d, null, 1) + "\n");
// Isi barunya ikut dihitung: pengumuman yang diedit ("4000" → "400") menjadi usulan baru, bukan dianggap sudah ada.
export const idUsul = (u) => createHash("sha1").update(`${u.game}|${u.pesan}|${u.kunci.join("|")}|${u.jenis}|${u.baru?.en ?? ""}`).digest("hex").slice(0, 10);

/** Nomor poin di catatan-basi.mjs untuk kunci yang sama: temuan yang sudah jadi usulan tak dikirim dua kali. */
const noBasi = (catatan, u) => {
  const p = poinPanduan(catatan).find((x) => x.kunci.join("|") === u.kunci.join("|") && x.en === u.lama.en);
  return p?.no.replace(/^t(\d+)/, "angka$1").replace(/^p(\d+)$/, "lain$1") ?? null;
};

/**
 * Bandingkan pengumuman baru dengan panduan gamenya dan simpan usulannya.
 * Penulisnya (Sonnet, membaca seluruh panduan) cuma dipanggil untuk pengumuman yang dicurigai cek catatan
 * (`curiga`) atau dijawab "ya" oleh penyaring Haiku. "mungkin" tak ikut: di ujian tak satu pun berisi perubahan.
 * @param {{p:object, teks:string}[]} semua  bahan yang sama dengan ringkasan update
 * @param {Set<string>} o.curiga  id pengumuman yang membuat catatan gamenya tak cocok (cek-catatan.mjs)
 */
export async function usulPanduan(semua, { data = DATA, client = null, curiga = new Set(), nama = {}, now = Date.now(), log = console.log } = {}) {
  const d = await bacaUbah(data), catatan = Object.fromEntries(semuaCatatan().filter(([, c]) => c.angka || c.lain));
  const dibaca = d.versi === VERSI ? d.dibaca ?? {} : {}, calon = pilihBasi(semua, dibaca, catatan, now).slice(0, MAKS);
  const model = modelBoleh(MODEL, bacaBiaya(data), { now });
  if (!calon.length) return d;
  // Panduan cuma dikerjakan model yang lulus ujiannya: di atas rem biaya, pengumumannya menunggu.
  if (model !== MODEL || (!client && !process.env.ANTHROPIC_API_KEY)) { log(`Panduan: ${calon.length} pengumuman menunggu (${model ? "API belum tersedia atau rem biaya" : "biaya API di batas"}).`); return d; }
  if (!client) { const { default: Anthropic } = await import("@anthropic-ai/sdk"); client = new Anthropic({ maxRetries: 2, timeout: 180_000 }); }
  const baru = [], baca = {}, ditolak = []; let biaya = 0, murah = 0, ditulis = 0;
  for (const game of new Set(calon.map((x) => x.game))) {
    const semuaMilik = calon.filter((x) => x.game === game).slice(0, PER_PANGGILAN);
    try {
      const s = await saringPanduan(client, semuaMilik, { game: nama[game] ?? game, poin: poinPanduan(catatan[game]), log });
      murah += s.biaya;
      const milik = semuaMilik.filter((x) => curiga.has(x.id) || !s.jawab[x.id] || s.jawab[x.id] === "ya");
      for (const x of semuaMilik) if (!milik.includes(x)) baca[x.id] = x.sidik;
      if (!milik.length) continue;
      ditulis += milik.length;
      const r = await usulkan(client, { model, game, nama: nama[game] ?? game, catatan: catatan[game], pesan: milik });
      biaya += usd(model, r.masuk, r.keluar);
      ditolak.push(...r.ditolak);
      // Dua pengumuman menyentuh bagian yang sama: yang kedua menunggu run berikutnya, dibandingkan
      // dengan isi yang sudah diperbarui yang pertama.
      const kena = new Set(), tunda = new Set();
      for (const u of r.usul.sort((a, b) => a.waktu.localeCompare(b.waktu))) {
        const k = u.kunci.join("|");
        if (kena.has(k) || tunda.has(u.pesan)) { tunda.add(u.pesan); continue; }
        kena.add(k);
        baru.push({ id: idUsul(u), ...u, pada: new Date(now).toISOString() });
      }
      for (const [id, s] of Object.entries(r.dibaca)) if (!tunda.has(id)) baca[id] = s;
      for (const t of tunda) for (let i = baru.length - 1; i >= 0; i--) if (baru[i].pesan === t) baru.splice(i, 1);
    } catch (e) { log(`::warning title=Panduan::${game}: ${String(e.message ?? e).slice(0, 160)} — dicoba lagi jam berikutnya`); }
  }
  catatBiaya(data, "panduan", biaya, { now });
  catatBiaya(data, "saring", murah, { now });
  const ada = new Set(d.ubah.map((u) => u.id)), masuk = baru.filter((u) => !ada.has(u.id));
  // Usulan lama dari pengumuman yang sama, untuk bagian yang sama, belum dijawab → digantikan yang baru.
  const ganti = new Set(masuk.map((u) => `${u.pesan}|${u.kunci.join("|")}`)), lama = d.ubah.map((u) => (u.status === "menunggu" && ganti.has(`${u.pesan}|${u.kunci.join("|")}`) ? { ...u, status: "basi", diputus: new Date(now).toISOString() } : u));
  const isi = { v: 1, versi: VERSI, ubah: [...lama, ...masuk], dibaca: Object.fromEntries(Object.entries({ ...dibaca, ...baca }).filter(([id]) => now - waktuId(id) <= 9 * 864e5)) };
  await simpan(data, isi);
  if (masuk.length) {
    const f = resolve(data, "catatan-basi.json"), b = await readFile(f, "utf8").then(JSON.parse).catch(() => null), sudah = new Set(masuk.map((u) => `${u.pesan}|${noBasi(catatan[u.game], u)}`));
    if (b?.temuan?.length) { b.temuan = b.temuan.map((t) => ({ ...t, poin: t.poin.filter((p) => !sudah.has(`${t.id}|${p.no}`)) })).filter((t) => t.poin.length); await writeFile(f, JSON.stringify(b, null, 1) + "\n"); }
  }
  log(`Panduan: ${Object.keys(baca).length} dari ${calon.length} pengumuman dibandingkan (${ditulis} di antaranya oleh Sonnet), ${masuk.filter((u) => u.status === "tayang").length} perubahan langsung tayang, ${masuk.filter((u) => u.status === "menunggu").length} menunggu persetujuan, ${ditolak.length} ditolak pagar ≈ $${(biaya + murah).toFixed(4)}`);
  for (const t of ditolak) log(`  ditolak — ${t}`);
  return isi;
}

// ── Persetujuan ────────────────────────────────────────────────────────────

/** Keputusan dari satu komentar/balasan email, atau null. `n` = nomor usulan (kosong = semua). Murni. */
export function keputusan(teks) {
  const baris = String(teks ?? "").split("\n").map((l) => l.trim()).find((l) => l && !l.startsWith(">")) ?? "";
  const m = /^[`"'*]*(ya|iya|yes|ok|oke|okay|gas|setuju|tidak|tdk|no|nggak|ngga|gak|ga|jangan|batal|tolak)\b[`"'*]*[\s,:.!]*(.*)$/iu.exec(baris);
  if (!m) return null;
  const n = (m[2].match(/\d+/g) ?? []).map(Number);
  // "ya tapi angkanya salah" bukan persetujuan: sesudah kata kuncinya cuma boleh nomor.
  if (m[2].replace(/\d+|[\s,.&+!]|\b(?:dan|and|nomor|no|semua|bro|aja)\b/giu, "")) return null;
  return { setuju: /^(?:ya|iya|yes|ok|oke|okay|gas|setuju)$/i.test(m[1]), n };
}

export const penanda = (ids) => `<!-- kodegg-panduan:${ids.join(",")} -->`;
export const idDiIssue = (body) => /<!-- kodegg-panduan:([0-9a-f,]+) -->/.exec(String(body ?? ""))?.[1].split(",") ?? [];

/**
 * Terapkan balasan pemilik situs. Murni: mengembalikan daftar `ubah` yang baru.
 * @param {{ body: string, komentar: { oleh: string, teks: string }[] }[]} issues
 * @param {(u: object) => boolean} cocok  isi lama usulan itu masih sama dengan panduan sekarang?
 */
export function terapkanBalasan(ubah, issues, { pemilik, cocok = () => true, now = new Date().toISOString() }) {
  const hasil = new Map(ubah.map((u) => [u.id, u]));
  for (const i of issues) {
    const ids = idDiIssue(i.body);
    for (const k of i.komentar ?? []) {
      if (k.oleh !== pemilik) continue;
      const p = keputusan(k.teks);
      if (!p) continue;
      ids.forEach((id, n) => {
        const u = hasil.get(id);
        if (!u || (p.n.length && !p.n.includes(n + 1))) return;
        if (p.setuju && u.status === "menunggu") hasil.set(id, cocok(u) ? { ...u, status: "tayang", disetujui: now } : { ...u, status: "basi", diputus: now });
        if (!p.setuju && (u.status === "menunggu" || u.status === "tayang")) hasil.set(id, { ...u, status: u.status === "tayang" ? "batal" : "ditolak", diputus: now });
      });
    }
  }
  return ubah.map((u) => hasil.get(u.id));
}

/**
 * Usulan yang menunggu tapi sudah dibereskan di luar jalur balasan → "basi", supaya emailnya tertutup sendiri. Murni.
 *  - `sebab: "ditulis"`: bagiannya sudah diubah tangan di catatan. Teks lamanya tak ada lagi, jadi "ya" pun tak bisa
 *    memasangnya. Baris baru baru dianggap ditulis kalau barisnya memang sudah ada: baris tetangganya yang berubah
 *    belum berarti apa-apa.
 *  - `sebab: "ditutup"`: issue-nya ditutup tangan tanpa balasan (#40, 22 Des 2026: isinya ditulis di bagian lain).
 */
export function tandaiBeres(ubah, { catatan, issues = [], now = new Date().toISOString() }) {
  const tutup = new Set(issues.filter((i) => i.state === "closed").flatMap((i) => idDiIssue(i.body)));
  return ubah.map((u) => {
    if (u.status !== "menunggu") return u;
    const poin = poinPanduan(catatan[u.game]);
    const ditulis = u.jenis === "tambahan" ? poin.some((p) => p.kunci[0] === "baris" && p.kunci[1] === u.kunci[1] && p.nama === u.baru.nama) : !poin.some((p) => masihSama(p, u));
    const sebab = ditulis ? "ditulis" : tutup.has(u.id) ? "ditutup" : null;
    return sebab ? { ...u, status: "basi", sebab, diputus: now } : u;
  });
}
const masihSama = (p, u) => p.kunci.join("|") === u.kunci.join("|") && p.id === u.lama.id && p.en === u.lama.en;

const aman = (t) => String(t ?? "").replace(/\s+/g, " ").trim().replace(/@/g, "@\u200b").replace(/<!--|-->/g, "").replace(/([\\`*_[\]<>|#])/g, "\\$1");
const tgl = (w) => new Date(w).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" });

/** Isi email untuk usulan satu pengumuman. Murni. */
export function isiIssue(usul, { nama, halaman = null, mention = null }) {
  const menunggu = usul[0].status === "menunggu", n = usul.length;
  return {
    title: menunggu ? `[PANDUAN] ${nama}: ${n} perubahan menunggu persetujuan` : `[PANDUAN] ${nama}: ${n} angka diperbarui otomatis`,
    body: [
      penanda(usul.map((u) => u.id)),
      menunggu ? `${usul.every((u) => u.halaman) ? `"${aman(usul[0].halaman.judul)}" di ${aman(usul[0].halaman.sumber)} berubah, dan itu kayaknya mengubah isi Panduan **${nama}**.` : `Developer **${nama}** mengumumkan sesuatu yang mengubah isi Panduan.`} **Belum tayang.**` : `Panduan **${nama}** baru saja diperbarui otomatis, karena angka lama dan barunya tertulis jelas di pengumuman developer.`,
      ...(halaman ? ["", `Halaman: ${halaman}`] : []), "",
      ...usul.flatMap((u, i) => [
        `### ${i + 1}. ${aman(u.bagian)}${u.nama ? ` → ${aman(u.jenis === "tambahan" ? u.baru.nama : u.nama)}` : ""}${u.jenis === "tambahan" ? " (baris baru)" : u.jenis === "hapus" ? " (dihapus)" : ""}`,
        `- **Kenapa:** ${aman(u.alasan)}`,
        `- **${u.halaman ? "Tertulis di sana, dibaca" : "Kata developer,"} ${tgl(u.waktu)}:** "${aman(u.kutipan)}"${u.url ? ` ([lihat](${u.url}))` : ""}`,
        ...(u.jenis === "tambahan" ? [`- **Baris baru:** ${aman(u.baru.nama)}`] : [`- **Sebelum:** ${aman(u.lama.id)}`]),
        ...(u.baru ? [`- **${u.jenis === "tambahan" ? "Isinya" : "Sesudah"}:** ${aman(u.baru.id)}`, `- **Inggrisnya:** ${aman(u.baru.en)}`] : []),
        ...(u.kurang ? [`- **Ditanyakan karena:** ${aman(u.kurang)}`] : []), "",
      ]),
      menunggu ? `**Balas email ini** dengan \`ya\` untuk memasang${n > 1 ? " semuanya, `ya 1 3` untuk sebagian," : ","} atau \`tidak\` untuk menolak. Tayang paling lama sejam sesudah dibalas.` : "Kalau salah, **balas email ini** dengan `batal` dan isi lamanya kembali.",
      ...(mention ? ["", `@${mention}`] : []),
    ].join("\n"),
  };
}

const token = process.env.GH_TOKEN || process.env.GITHUB_TOKEN, repo = process.env.GITHUB_REPOSITORY;
async function gh(method, path, body) {
  const res = await fetch(`https://api.github.com/repos/${repo}${path}`, {
    method,
    headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", "User-Agent": "kodegg-panduan", ...(body ? { "Content-Type": "application/json" } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(`${method} ${path} → HTTP ${res.status}: ${(await res.text()).slice(0, 200)}`);
  return res.json();
}
const ambilIssue = () => gh("GET", `/issues?state=all&labels=${LABEL}&per_page=100&since=${new Date(Date.now() - SIMPAN_HARI * 864e5).toISOString()}`);

export async function setujui() {
  const d = await bacaUbah(DATA);
  if (!d.ubah.some((u) => u.status === "menunggu" || u.status === "tayang")) { console.log("Panduan: tak ada yang menunggu balasan."); return; }
  const semua = await ambilIssue(), issues = semua.filter((i) => i.comments > 0 && idDiIssue(i.body).length);
  for (const i of issues) i.komentar = (await gh("GET", `/issues/${i.number}/comments?per_page=100`)).map((k) => ({ oleh: k.user?.login, teks: k.body }));
  const catatan = Object.fromEntries(semuaCatatan());
  const cocok = (u) => poinPanduan(catatan[u.game]).some((p) => masihSama(p, u));
  // Balasan dulu: "ya" yang datang bersamaan dengan issue ditutup tetap dipasang.
  const dibalas = terapkanBalasan(d.ubah, issues, { pemilik: process.env.GITHUB_REPOSITORY_OWNER ?? repo.split("/")[0], cocok });
  const ubah = tandaiBeres(dibalas, { catatan, issues: semua });
  const beda = ubah.filter((u, i) => u.status !== d.ubah[i].status);
  if (beda.length) await simpan(DATA, { ...d, ubah });
  console.log(`Panduan: ${beda.length} usulan diputuskan${beda.length ? `: ${beda.map((u) => `${u.game} ${u.status}${u.sebab ? ` (${u.sebab})` : ""}`).join(", ")}` : ""}`);
}

export async function kirim() {
  const d = await bacaUbah(DATA), issues = await ambilIssue(), sudah = new Set(issues.flatMap((i) => idDiIssue(i.body)));
  let roblox = {}; try { roblox = bacaRoblox(DATA).games ?? {}; } catch { /* nama game jatuh ke ID */ }
  const baru = d.ubah.filter((u) => !sudah.has(u.id) && (u.status === "menunggu" || u.status === "tayang") && Date.now() - Date.parse(u.pada) < SIMPAN_HARI * 864e5);
  for (const usul of Map.groupBy(baru, (u) => `${u.game}|${u.pesan}|${u.status}`).values()) {
    const g = usul[0].game, mobile = GAMES[g], nama = mobile?.name ?? roblox[g]?.name ?? g;
    const i = await gh("POST", "/issues", { ...isiIssue(usul, { nama, mention: process.env.GITHUB_REPOSITORY_OWNER, halaman: `https://kodegg.com/id/${mobile ? `game/${gameSlug(g)}` : `roblox/${roblox[g]?.slug ?? g}`}/panduan/` }), labels: [LABEL] });
    if (usul[0].status === "tayang") await gh("PATCH", `/issues/${i.number}`, { state: "closed" });
    console.log(`::notice title=Panduan::${nama}: ${usul.length} ${usul[0].status} — issue #${i.number}`);
  }
  // Yang sudah diputuskan → dikabarkan, lalu ditutup.
  const per = new Map(d.ubah.map((u) => [u.id, u])), KATA = { tayang: "tayang", ditolak: "ditolak", batal: "dibatalkan", basi: "dilewati, karena isi panduannya sudah berubah lebih dulu atau pengumumannya diedit developer" };
  for (const i of issues.filter((x) => x.state === "open")) {
    const U = idDiIssue(i.body).map((id) => per.get(id));
    if (!U.length || U.some((u) => u?.status === "menunggu")) continue;
    await gh("POST", `/issues/${i.number}/comments`, { body: `Beres. ${U.map((u, n) => `Nomor ${n + 1} ${(u?.sebab === "ditulis" ? "sudah ditulis langsung di catatannya" : KATA[u?.status]) ?? "dilewati"}`).join(", ")}.` });
    await gh("PATCH", `/issues/${i.number}`, { state: "closed" });
  }
}

if (process.argv[1] && existsSync(process.argv[1]) && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const p = { setujui, kirim }[process.argv[2]];
  if (!p) console.log("pakai: node worker/panduan.mjs setujui | kirim");
  else if (!token || !repo) console.log("Panduan: GH_TOKEN tak ada — dilewati.");
  else p().catch((e) => console.log(`::warning title=Panduan (${process.argv[2]}) gagal::${String(e.message ?? e).slice(0, 200)}`));
}
