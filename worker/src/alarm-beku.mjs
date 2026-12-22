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
 * Game mobile yang punya kode aktif tertahan `stale` ≥ minJam: seluruh gamenya
 * gagal ditarik, atau hanya sumber kode-kode itu (`tarikan`, src/archive.mjs).
 * Umur dihitung dari fetchedAt TERBARU di antara kode yang tertahan.
 * @returns {{game:string, nama:string, sejak:string, jam:number, kode:number, asal?:string[]}[]}
 */
export function gameBeku(codes, { now = Date.now(), minJam = AMBANG_JAM, pensiun = new Set(), nama = {} } = {}) {
  const per = new Map();
  for (const c of codes?.active ?? []) {
    if (!c?.game || pensiun.has(c.game)) continue;
    const g = per.get(c.game) ?? { stale: 0, total: 0, terakhir: 0, asal: new Set() };
    g.total += 1;
    // Dua cara sumber membeku: penarikannya GAGAL (`stale`, sejak tarikan sukses
    // terakhir) atau masih terbaca tapi berhenti menambah kode (`sumberBeku`,
    // sejak kode terbarunya — lihat fetch-codes, audit masalah 6).
    if (c.stale || c.sumberBeku) {
      g.stale += 1;
      const t = Date.parse((c.stale ? c.fetchedAt : c.sumberBeku?.sejak) ?? "");
      if (Number.isFinite(t) && t > g.terakhir) g.terakhir = t;
      // Jenis beku menentukan isi issue: GAGAL ditarik (penyebabnya di log,
      // biasanya 403) atau BERHENTI diperbarui (situsnya terbaca normal, cuma
      // tak menambah kode — tak ada error untuk dicari di log).
      if (c.stale) {
        g.gagal = true;
        for (const s of c.sources?.length ? c.sources : [c.source]) if (s) g.asal.add(s);
      }
      else g.berhentiDari ??= c.sumberBeku?.sumber ?? "sumber";
    }
    per.set(c.game, g);
  }
  const out = [];
  for (const [game, g] of per) {
    if (!g.stale || !g.terakhir) continue;
    const jam = (now - g.terakhir) / 36e5;
    if (jam < minJam) continue;
    out.push({
      game,
      nama: nama[game] ?? game,
      sejak: new Date(g.terakhir).toISOString(),
      jam: Math.floor(jam),
      kode: g.stale,
      jenis: g.gagal ? "gagal" : "berhenti",
      ...(g.gagal ? { asal: [...g.asal].sort() } : { sumber: g.berhentiDari }),
    });
  }
  return out.sort((a, b) => b.jam - a.jam || a.game.localeCompare(b.game));
}

/**
 * Situs resmi game (src/situs-resmi.mjs) yang tak terbaca ≥ minJam: kena blokir atau bentuk
 * halamannya berubah. Tanpa ini update & angka panduannya diam-diam berhenti dipantau.
 */
export function situsGagal(keadaan, { now = Date.now(), minJam = AMBANG_JAM, nama = {} } = {}) {
  return Object.entries(keadaan ?? {})
    .filter(([, s]) => s.gagalSejak && (now - Date.parse(s.gagalSejak)) / 36e5 >= minJam)
    .map(([game, s]) => ({ game: `situs-${game}`, nama: nama[game] ?? game, sejak: s.gagalSejak, jam: Math.floor((now - Date.parse(s.gagalSejak)) / 36e5), kode: 0, jenis: "situs", galat: s.galat ?? "" }));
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
  // Dua jenis beku dijelaskan terpisah (16 Des 2026). Dulu semua memakai teks
  // "gagal ditarik … biasanya HTTP 403", padahal redeem-code-tracker terbaca
  // normal tiap jam dan cuma berhenti menambah kode — pembaca issue dikirim
  // mencari error yang tak ada.
  const gagal = beku.filter((g) => g.jenis !== "berhenti" && g.jenis !== "situs");
  const berhenti = beku.filter((g) => g.jenis === "berhenti");
  const situs = beku.filter((g) => g.jenis === "situs");
  const apa = situs.length === beku.length ? "situs resmi game yang tak terbaca bot" : "sumber kode mobile yang beku";
  const out = [
    mention ? `@${mention} — ada ${apa} lebih dari ${AMBANG_JAM} jam.` : `Ada ${apa} lebih dari ${AMBANG_JAM} jam.`,
    "",
  ];
  if (gagal.length) {
    out.push(
      "### Gagal ditarik",
      "",
      "| Game | Sumber | Terakhir berhasil ditarik | Kode tertahan |",
      "|---|---|---|---|",
      ...gagal.map((g) => `| ${g.nama} (\`${g.game}\`) | ${g.asal?.join(", ") || "?"} | ${tgl(g.sejak)} | ${g.kode} |`),
      "",
      "Halaman sumber di atas tak bisa dibuka: kode baru dari sana tak masuk, dan kode yang hanya dicatat di sana ditahan. " +
        "Setelah 14 hari, situs berhenti menampilkannya sebagai aktif (bagian \"belum terverifikasi\" di halaman game).",
      "",
      "Penyebabnya ada di log langkah **Tarik data** (baris `[id-game]`), biasanya HTTP 403 dari situs sumber.",
      "",
    );
  }
  const perSumber = new Map();
  for (const g of berhenti) (perSumber.get(g.sumber) ?? perSumber.set(g.sumber, []).get(g.sumber)).push(g);
  for (const [sumber, daftar] of perSumber) {
    const total = daftar.reduce((n, g) => n + g.kode, 0);
    out.push(
      `### ${sumber} berhenti menambah kode`,
      "",
      `Halamannya masih terbaca normal tiap jam (tanpa error), tapi kode terbarunya di **seluruh** situs itu bertanggal ${tgl(daftar[0].sejak)}. ` +
        "Kemungkinan besar situsnya berhenti diperbarui.",
      "",
      "| Game | Kode yang hanya dari sumber ini |",
      "|---|---|",
      ...daftar.map((g) => `| ${g.nama} (\`${g.game}\`) | ${g.kode} |`),
      "",
      `Akibatnya: kode baru game-game ini tak masuk, dan kode yang sudah mati bisa tetap terbaca aktif. ` +
        `${total} kode di atas tetap tampil aktif dengan badge **CEK DULU** (dan **1 SUMBER**), tidak disembunyikan.`,
      "",
      "Tak ada error untuk dicari di log. Pulih sendiri begitu situsnya kembali menambah kode; solusi permanennya sumber pengganti untuk game-game ini.",
      "",
    );
  }
  if (situs.length) {
    out.push(
      "### Situs resmi game tak terbaca",
      "",
      "| Game | Sejak | Galat |",
      "|---|---|---|",
      ...situs.map((g) => `| ${g.nama} | ${tgl(g.sejak)} | ${g.galat.replace(/[|\n]/g, " ")} |`),
      "",
      "Update dan perubahan angka dari situs ini tak masuk selama belum terbaca. Kode redeem tak terpengaruh. " +
        "Kalau galatnya \"bentuk halamannya mungkin berubah\", pembacanya di `worker/src/situs-resmi.mjs` (wiki dan dokumen: `worker/src/pantau-halaman.mjs`) perlu disesuaikan. Dokumen yang HTTP 401 atau 404 sudah ditutup pembuatnya: tautannya di catatan perlu dilepas.",
      "",
    );
  }
  out.push(
    runUrl ? `Run terakhir: ${runUrl}` : "",
    "",
    "_Issue ini dibuka & ditutup otomatis oleh `worker/alarm-beku.mjs`._",
    `<!-- beku: ${beku.map((g) => g.game).join(",")} -->`,
  );
  return out.filter((x, i, a) => !(x === "" && a[i - 1] === "")).join("\n");
}

/**
 * Putuskan tindakan dari daftar beku sekarang & issue yang sedang terbuka.
 * @returns {{aksi:"diam"|"buka"|"perbarui"|"tutup", body?:string, komentar?:string}}
 */
export function rencanaAlarm(beku, issue, opsi = {}) {
  if (!beku.length) {
    if (!issue) return { aksi: "diam" };
    return { aksi: "tutup", komentar: "Semua sumber kode mobile kembali segar — alarm ditutup otomatis." };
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
