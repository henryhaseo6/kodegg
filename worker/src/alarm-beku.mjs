// Alarm SUMBER BEKU (Des 2026) — logika murni, tanpa jaringan (lihat
// alarm-beku.mjs di akar worker untuk pemanggil GitHub API-nya).
//
// Kenapa ada: audit-data sudah menandai "game MOBILE beku ≥24 jam" sebagai
// TINGGI, tapi temuannya cuma muncul di ringkasan run GitHub Actions yang tak
// pernah dibuka. NIKKE beku 27 hari & Whiteout 87 hari tanpa ada yang tahu.
// Alarm ini memindahkan temuan yang sama ke GitHub Issue — yang dikirim GitHub
// ke email pemilik repo — dan menutupnya sendiri saat sumbernya pulih.
//
// Isi issue SENGAJA tak memuat angka jam/hari yang terus bertambah: badan issue
// hanya berubah bila daftar game bekunya berubah, jadi tak ada edit tiap jam.

/** Ambang alarm: lebih lama dari gangguan sesaat (rate-limit, 5xx semalam). */
export const AMBANG_JAM = 48;
export const LABEL = "alarm-sumber";
export const JUDUL = "[ALARM] Sumber kode mobile beku";

/**
 * Game mobile yang semua kode aktifnya ditahan `stale` ≥ minJam.
 * Umur dihitung dari fetchedAt TERBARU (= terakhir kali sumbernya berhasil).
 * @returns {{game:string, nama:string, sejak:string, jam:number, kode:number}[]}
 */
export function gameBeku(codes, { now = Date.now(), minJam = AMBANG_JAM, pensiun = new Set(), nama = {} } = {}) {
  const per = new Map();
  for (const c of codes?.active ?? []) {
    if (!c?.game || pensiun.has(c.game)) continue;
    const g = per.get(c.game) ?? { stale: 0, total: 0, terakhir: 0 };
    g.total += 1;
    // Dua cara sumber membeku: penarikannya GAGAL (`stale`, sejak tarikan sukses
    // terakhir) atau masih terbaca tapi berhenti menambah kode (`sumberBeku`,
    // sejak kode terbarunya — lihat fetch-codes, audit masalah 6).
    if (c.stale || c.sumberBeku) {
      g.stale += 1;
      const t = Date.parse((c.stale ? c.fetchedAt : c.sumberBeku?.sejak) ?? "");
      if (Number.isFinite(t) && t > g.terakhir) g.terakhir = t;
    }
    per.set(c.game, g);
  }
  const out = [];
  for (const [game, g] of per) {
    if (!g.stale || !g.terakhir) continue;
    const jam = (now - g.terakhir) / 36e5;
    if (jam < minJam) continue;
    out.push({ game, nama: nama[game] ?? game, sejak: new Date(g.terakhir).toISOString(), jam: Math.floor(jam), kode: g.stale });
  }
  return out.sort((a, b) => b.jam - a.jam || a.game.localeCompare(b.game));
}

// Penanda daftar game di badan issue → run berikutnya tahu mana yang SUDAH
// dilaporkan (game baru = komentar = email baru; game lama = diam).
const PENANDA = /<!--\s*beku:\s*([^>]*?)\s*-->/;
export const gameDiIssue = (body) => {
  const m = String(body ?? "").match(PENANDA);
  return m ? m[1].split(",").map((s) => s.trim()).filter(Boolean) : [];
};

const tgl = (iso) =>
  new Date(iso).toLocaleString("id-ID", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Jakarta" }) + " WIB";

/** Badan issue (markdown). `mention` = login pemilik repo → dijamin dapat email. */
export function isiIssue(beku, { mention = null, runUrl = null } = {}) {
  const baris = beku.map((g) => `| ${g.nama} (\`${g.game}\`) | ${tgl(g.sejak)} | ${g.kode} |`);
  return [
    mention ? `@${mention} — ada sumber kode yang gagal ditarik lebih dari ${AMBANG_JAM} jam.` : `Ada sumber kode yang gagal ditarik lebih dari ${AMBANG_JAM} jam.`,
    "",
    "| Game | Terakhir berhasil ditarik | Kode tertahan |",
    "|---|---|---|",
    ...baris,
    "",
    "Selama beku, kode game ini tak diperbarui: kode baru tak masuk, notifikasi & video tak jalan. " +
      "Setelah 14 hari, situs berhenti menampilkannya sebagai aktif (bagian \"belum terverifikasi\" di halaman game).",
    "",
    "Penyebabnya ada di log langkah **Tarik data** (baris `[id-game]`), biasanya HTTP 403 dari situs sumber.",
    runUrl ? `Run terakhir: ${runUrl}` : "",
    "",
    "_Issue ini dibuka & ditutup otomatis oleh `worker/alarm-beku.mjs`._",
    `<!-- beku: ${beku.map((g) => g.game).join(",")} -->`,
  ]
    .filter((x, i, a) => !(x === "" && a[i - 1] === ""))
    .join("\n");
}

/**
 * Putuskan tindakan dari daftar beku sekarang & issue yang sedang terbuka.
 * @returns {{aksi:"diam"|"buka"|"perbarui"|"tutup", body?:string, komentar?:string}}
 */
export function rencanaAlarm(beku, issue, opsi = {}) {
  if (!beku.length) {
    if (!issue) return { aksi: "diam" };
    return { aksi: "tutup", komentar: "Semua sumber kode mobile kembali tertarik segar — alarm ditutup otomatis." };
  }
  const body = isiIssue(beku, opsi);
  if (!issue) return { aksi: "buka", body };
  const lama = new Set(gameDiIssue(issue.body));
  const baru = beku.filter((g) => !lama.has(g.game));
  const pulih = [...lama].filter((id) => !beku.some((g) => g.game === id));
  if (!baru.length && !pulih.length && issue.body === body) return { aksi: "diam" };
  const bagian = [];
  if (baru.length) bagian.push(`Ikut beku: ${baru.map((g) => `**${g.nama}** (sejak ${tgl(g.sejak)})`).join(", ")}.`);
  if (pulih.length) bagian.push(`Sudah pulih: ${pulih.map((id) => `\`${id}\``).join(", ")}.`);
  return { aksi: "perbarui", body, komentar: bagian.length ? bagian.join(" ") : null };
}
