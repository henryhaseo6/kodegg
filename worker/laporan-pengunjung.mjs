// Laporan pengunjung harian. Jalan di laporan-harian.yml sesudah ganti hari WIB:
//   PUSH_SECRET=… node worker/laporan-pengunjung.mjs <folder repo privat>
// Mengambil isi penghitung anonim tiap hari yang belum tersimpan (paling jauh 15 hari) dari
// /api/ringkasan, menyimpannya di pengunjung/data/<hari>.json, lalu menulis laporan kemarin di
// pengunjung/<hari>.md, dan rincian semua halaman di pengunjung/halaman/ (Minggu: sekalian seminggu). Repo privatnya yang mengirim email (.github/workflows/laporan-pengunjung.yml di sana).
//
// LOG INI PUBLIK: angka kunjungan, isi jawaban, dan judul laporan tak pernah dicetak.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { hariWIB } from "./src/app-hitung-core.mjs";
import { susunHalaman } from "./src/laporan-halaman.mjs";
import { hariSebelum, susunLaporan } from "./src/laporan-pengunjung.mjs";

const SITUS = process.env.SITE_URL || "https://kodegg.com", HARI = 15;
const AWAL = "2026-12-15"; // penghitungnya mulai
const folder = process.argv[2], kunci = process.env.PUSH_SECRET;
if (!folder || !kunci) {
  console.log("::warning title=Laporan pengunjung::folder atau PUSH_SECRET tidak ada, dilewati");
  process.exit(0);
}
const P = join(folder, "pengunjung"), berkas = (hari) => join(P, "data", `${hari}.json`);
mkdirSync(join(P, "data"), { recursive: true });

async function ambil(jalur, kepala = {}) {
  let sebab;
  for (let i = 0; i < 3; i++) {
    if (i) await new Promise((r) => setTimeout(r, Number(process.env.JEDA_MS ?? 20_000) * i));
    try {
      const r = await fetch(`${SITUS}${jalur}`, { headers: { "User-Agent": "KodeGGBot/1.0 (+https://kodegg.com)", ...kepala }, signal: AbortSignal.timeout(30_000) });
      if (r.ok) return await r.json();
      sebab = `HTTP ${r.status}`;
    } catch (e) {
      sebab = e.name; // pesan galatnya bisa memuat isi jawaban
    }
  }
  throw new Error(`${jalur.split("?")[0]}: ${sebab}`);
}

const kemarin = hariSebelum(hariWIB()), hari = Array.from({ length: HARI }, (_, i) => hariSebelum(kemarin, i)).filter((h) => h >= AWAL);
let baru = 0;
for (const h of hari) {
  if (existsSync(berkas(h))) continue;
  const { ok, ...d } = await ambil(`/api/ringkasan?hari=${h}`, { authorization: `Bearer ${kunci}` });
  if (!ok || d.hari !== h || !d.lengkap) throw new Error(`/api/ringkasan: jawaban untuk ${h} tak dikenal`);
  writeFileSync(berkas(h), JSON.stringify(d) + "\n");
  baru++;
}
const tujuan = join(P, `${kemarin}.md`);
if (existsSync(tujuan)) console.log(`Laporan ${kemarin} sudah ada (${baru} hari data baru).`);
else {
  let nama = new Map();
  try {
    nama = new Map((await ambil("/cari-game.json")).g.map((x) => [x.s.replace(/\/$/, ""), x.n]));
  } catch {
    /* tanpa daftar nama: dipakai nama dari alamatnya */
  }
  const memo = new Map(), data = (h) => memo.get(h) ?? (memo.set(h, existsSync(berkas(h)) ? JSON.parse(readFileSync(berkas(h), "utf8")) : null), memo.get(h));
  // Repo privatnya di sebelah repo ini, untuk tautan dari email ke laporan lengkapnya.
  const arsip = process.env.GITHUB_REPOSITORY_OWNER && `${process.env.GITHUB_REPOSITORY_OWNER}/kodegg-arsip`;
  mkdirSync(join(P, "halaman"), { recursive: true });
  for (const minggu of new Date(`${kemarin}T00:00:00Z`).getUTCDay() === 0 ? [false, true] : [false]) {
    const teks = susunHalaman({ hari: kemarin, data, nama, minggu });
    if (teks) writeFileSync(join(P, "halaman", `${minggu ? "minggu-" : ""}${kemarin}.md`), teks);
  }
  writeFileSync(tujuan, susunLaporan({ hari: kemarin, data, nama, arsip }).teks);
  console.log(`Laporan ${kemarin} ditulis (${baru} hari data baru).`);
}
