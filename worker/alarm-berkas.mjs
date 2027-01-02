// Email (GitHub Issue, label jumlah-berkas) saat jumlah berkas situs mendekati batas Cloudflare Pages
// (22 Des 2026, usul pemilik situs). Lewat batas itu cek-hasil-build.mjs menolak hasil build, jadi situs
// berhenti ter-update; peringatan ini datang jauh sebelumnya. Dijalankan deploy-situs.yml.
//   BERKAS=<jumlah> node worker/alarm-berkas.mjs   (GitHub Actions: GH_TOKEN + GITHUB_REPOSITORY; tanpa itu cuma mencetak)
import { pathToFileURL } from "node:url";
import { MAKS_BERKAS } from "./cek-hasil-build.mjs";

export const TINGKAT = [17_000, 19_000]; // yang pertama masih memberi waktu berbulan-bulan, yang kedua mendesak
const LABEL = "jumlah-berkas", penanda = (t) => `<!-- kodegg-jumlah-berkas:${t} -->`, angka = (n) => n.toLocaleString("id-ID");

/** Issue yang perlu dibuat, atau null. Tiap tingkat dikabarkan sekali, termasuk bila issue-nya sudah ditutup. Murni. */
export function alarmBerkas(jumlah, issues, { mention = null } = {}) {
  const t = TINGKAT.filter((x) => jumlah >= x).at(-1);
  if (!t || issues.some((i) => String(i.body ?? "").includes(penanda(t)))) return null;
  const mendesak = t === TINGKAT.at(-1);
  return {
    title: `[KUOTA] File situs sudah ${angka(jumlah)} dari ${angka(MAKS_BERKAS)}`,
    body: [
      penanda(t),
      `Situs KodeGG sekarang terdiri dari **${angka(jumlah)} file**. Batas Cloudflare Pages paket gratis ${angka(MAKS_BERKAS)} per situs, jadi sisanya ${angka(Math.max(0, MAKS_BERKAS - jumlah))}.`,
      "",
      mendesak ? "**Ini sudah mendesak.** Kalau batasnya lewat, situs tetap online tapi nggak bisa di-update lagi, termasuk kode baru." : "Belum mendesak, tapi sebaiknya mulai direncanakan. Kalau batasnya lewat, situs tetap online tapi nggak bisa di-update lagi.",
      "",
      "Yang menambah jumlahnya: halaman game baru, dan gambar baru kalau gambarnya tidak sedang dipindah ke R2. Bukan seringnya deploy.",
      "Yang dicek duluan: langkah \"Pindahkan gambar ke R2\" di deploy terakhir berhasil atau tidak. Sesudah itu pilihannya: kurangi halaman yang tipis, atau naik paket. Bilang ke Claude \"file situs hampir penuh\".",
      ...(mention ? ["", `@${mention}`] : []),
    ].join("\n"),
  };
}

async function main() {
  const jumlah = Number(process.env.BERKAS), token = process.env.GH_TOKEN, repo = process.env.GITHUB_REPOSITORY;
  if (!(jumlah > 0)) throw new Error("jumlah berkas tak terbaca (BERKAS)");
  console.log(`Berkas situs: ${jumlah} dari ${MAKS_BERKAS}`);
  // Di bawah tingkat pertama GitHub tak disentuh: langkah ini jalan di tiap deploy.
  if (!alarmBerkas(jumlah, []) || !token || !repo) return;
  const gh = async (method, path, body) => {
    const res = await fetch(`https://api.github.com/repos/${repo}/issues${path}`, {
      method,
      headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", "User-Agent": "kodegg-alarm-berkas", ...(body ? { "Content-Type": "application/json" } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (!res.ok) throw new Error(`${method} issues → HTTP ${res.status}: ${(await res.text()).slice(0, 200)}`);
    return res.json();
  };
  const a = alarmBerkas(jumlah, await gh("GET", `?state=all&labels=${LABEL}&per_page=50`), { mention: process.env.GITHUB_REPOSITORY_OWNER || null });
  if (!a) return;
  const i = await gh("POST", "", { ...a, labels: [LABEL] });
  console.log(`::warning title=Jumlah berkas situs::${a.title} — issue #${i.number}`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) main().catch((e) => console.log(`::warning title=Alarm jumlah berkas gagal::${String(e.message ?? e).slice(0, 200)}`));
