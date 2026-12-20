// Alarm SITUS TIDAK TER-DEPLOY → GitHub Issue (17 Des 2026).
//
// Situs dibangun Cloudflare Pages tiap ada push ke main tanpa [skip ci]. Dua hal
// bisa membuatnya diam-diam berhenti ter-update sementara bot tetap jalan:
//  1. jatah build paket gratis (500/bulan) mulai ditegakkan — November 2026
//     belum (617 build, tak ada yang ditolak), tapi dokumentasinya tetap 500;
//  2. build gagal beruntun (November: 97 dari 617 build gagal).
// Penandanya: waktu build situs live (/cari-kode.json → v = Date.now() saat
// build, base36) tertinggal dari commit yang seharusnya memicu deploy.
//
// Satu kegagalan sesaat tak memicu alarm: harus ada ≥ MIN_TERLEWAT commit deploy
// yang sudah lebih dari TUNGGU_MS lalu tapi belum live, dan situs live sudah
// ≥ BATAS_BASI_MS tak berubah.

export const LABEL = "alarm-deploy";
export const JUDUL = "[ALARM] Situs kodegg.com tidak ter-deploy";
export const TUNGGU_MS = 90 * 60e3; // antre + build + deploy wajarnya < 30 menit
export const BATAS_BASI_MS = 3 * 3600e3;
export const MIN_TERLEWAT = 2;
const SKIP = /\[(skip[ -]ci|ci[ -]skip|cf-pages-skip)\]/i;
// Deploy langsung (deploy-situs.yml, 20 Des 2026): semua commit bot bertanda [skip ci] supaya
// Cloudflare tak ikut membangun, jadi yang seharusnya tayang dikenali dari isinya: data tiap jam
// dan push manual. Catatan video dan [skip ci] lain memang tak dideploy sendiri.
const LANGSUNG = /^chore: update data \(kode\/event\/berita\)|\[cf-pages-skip\]/i;

/** v di /cari-kode.json (Date.now().toString(36) saat build) → ms. */
export const waktuBuild = (v) => {
  const n = parseInt(String(v ?? ""), 36);
  return Number.isFinite(n) && n > 1.6e12 && n < 4e12 ? n : null;
};

/**
 * @param commits [{ waktuMs, sha, pesan }] first-parent main
 * @param liveMs  waktu build situs yang sedang live
 * @param langsung deploy lewat GitHub Actions (Variable DEPLOY_LANGSUNG = 1)
 */
export function cekDeploy({ commits, liveMs, now = Date.now(), langsung = false }) {
  const urut = [...commits].sort((a, b) => b.waktuMs - a.waktuMs);
  const build = urut.filter((c) => !SKIP.test(c.pesan)); // yang memakai jatah build Cloudflare
  const deploy = langsung ? urut.filter((c) => !SKIP.test(c.pesan) || LANGSUNG.test(c.pesan)) : build;
  const awalBulan = Date.UTC(new Date(now).getUTCFullYear(), new Date(now).getUTCMonth(), 1);
  const buildBulanIni = build.filter((c) => c.waktuMs >= awalBulan).length;
  if (!liveMs) return { basi: false, alasan: "waktu build live tak terbaca", buildBulanIni };
  // Commit deploy yang sudah cukup lama untuk selesai, tapi lebih baru dari build live.
  const terlewat = deploy.filter((c) => c.waktuMs > liveMs && now - c.waktuMs >= TUNGGU_MS);
  const basi = terlewat.length >= MIN_TERLEWAT && now - liveMs >= BATAS_BASI_MS;
  return { basi, liveMs, terlewat, buildBulanIni, langsung, jamBasi: Math.round((now - liveMs) / 36e5) };
}

const fmt = (ms) => new Date(ms).toISOString().replace("T", " ").slice(0, 16) + " UTC";

export function isiIssue(s, opsi = {}) {
  const lama = s.terlewat.at(-1);
  return [
    `Situs **kodegg.com** belum ter-update sejak **${fmt(s.liveMs)}** (±${s.jamBasi} jam). Sejak itu ada **${s.terlewat.length} commit** di \`main\` yang seharusnya memicu deploy Cloudflare Pages, yang terlama ${fmt(lama.waktuMs)} (\`${lama.sha.slice(0, 8)}\`).`,
    "",
    `Build Cloudflare Pages bulan ini (commit tanpa \`[skip ci]\`): **${s.buildBulanIni}** / 500.`,
    "",
    "Kemungkinan penyebab:",
    `1. Jatah build paket gratis (500/bulan) mulai ditegakkan${s.buildBulanIni >= 500 ? " — **bulan ini sudah lewat 500**" : ""}.`,
    "2. Build gagal beruntun — buka Cloudflare → Workers & Pages → kodegg → Deployments, lihat log build yang merah.",
    "3. Cloudflare sedang gangguan (https://www.cloudflarestatus.com).",
    ...(s.langsung ? ["4. Deploy langsung dari GitHub gagal — buka tab Actions → deploy-situs. Mengosongkan Variable DEPLOY_LANGSUNG mengembalikan situs ke build Cloudflare."] : []),
    "",
    "Bot tetap menarik dan menyimpan data tiap jam; begitu satu deploy berhasil, semuanya langsung tampil. Issue ini ditutup otomatis saat situs kembali ter-update.",
    opsi.runUrl ? `\nDicek oleh run: ${opsi.runUrl}` : "",
    opsi.mention ? `\n@${opsi.mention}` : "",
  ].join("\n").trim();
}

/** { aksi: "diam" | "buka" | "perbarui" | "tutup", body?, komentar? } */
export function rencanaAlarmDeploy(s, issue, opsi = {}) {
  // Situs tak terbaca (gangguan jaringan / situs down) → jangan buka atau tutup apa pun.
  if (!s.liveMs) return { aksi: "diam" };
  if (!s.basi) {
    if (!issue) return { aksi: "diam" };
    return { aksi: "tutup", komentar: `Situs kembali ter-update (build live ${s.liveMs ? fmt(s.liveMs) : "?"}) — alarm ditutup otomatis.` };
  }
  const body = isiIssue(s, opsi);
  if (!issue) return { aksi: "buka", body };
  return issue.body === body ? { aksi: "diam" } : { aksi: "perbarui", body };
}
