// TULISAN UPDATE YANG DITAHAN → EMAIL (22 Des 2026, usul pemilik situs). Tulisan yang tetap keliru
// sesudah ditulis ulang sekali tak tayang; dulu alasannya cuma ada di log, jadi kabarnya hilang diam-diam.
// Daftarnya di data/update-resmi.json (`ditahan`, diisi baca-update.mjs); dikirim alarm-update.mjs.
export const LABEL = "update-ditahan";
export const MAKS_BUKA = 5; // per run; sisanya run berikutnya, supaya kotak masuk tak kebanjiran
const TEKS_MAKS = 600;

const satu = (s) => String(s ?? "").replace(/\s+/g, " ").trim();
// Teks pihak ketiga: "@nama" tak boleh jadi sebutan GitHub sungguhan, format & tautannya dimatikan.
const aman = (t) => satu(t).replace(/@/g, "@\u200b").replace(/<!--|-->/g, "").replace(/([\\`*_[\]<>|#])/g, "\\$1");
const potong = (s, n) => (s.length > n ? `${s.slice(0, n).replace(/\s+\S*$/, "")}…` : s);
const jam = (t) => `${new Date(t).toISOString().slice(0, 16).replace("T", " ")} UTC`;

/** Catatan satu tulisan yang ditahan. `h` = jawaban terakhir penulisnya (null bila tak terjawab). Murni. */
export function catatDitahan(x, h, alasan, now = Date.now()) {
  return {
    id: x.id, game: x.game, waktu: x.waktu, url: x.url ?? null, sidik: x.sidik, pada: new Date(now).toISOString(),
    alasan: potong(satu(alasan), 400),
    ...(h?.judul_id ? { tulisan: potong(satu(`${h.judul_id}: ${h.isi_id ?? ""}`), 400) } : {}),
    teks: potong(satu(x.teks), TEKS_MAKS),
  };
}

export const penanda = (id) => `<!-- kodegg-update-ditahan:${id} -->`;

/**
 * Rencana untuk GitHub Issue (issue baru = email): satu issue per pengumuman, dan yang ditutup pemilik
 * situs tak dibuka lagi. Ditutup sendiri begitu kabarnya tayang, dari bot atau dari catatan game.
 * @param {{ ditahan?: object[], update?: Record<string, object[]> }} data  isi update-resmi.json
 * @param {object[]} issues  semua issue berlabel LABEL (terbuka & tertutup)
 * @param {Record<string, object>} catatan  catatan game tulisan tangan
 * @param {(id: string) => { nama: string, url: string }} info
 */
export function rencanaDitahan({ ditahan = [], update = {} }, issues, catatan, info, { mention = null, runUrl = null } = {}) {
  const out = [], isiLama = issues.map((i) => String(i.body ?? "")).join("\n");
  const tayang = new Set(Object.values(update).flat().filter((u) => u.judul).map((u) => u.id));
  // Entri bot yang lebih tua dari entri tangan teratas tak tampil: kabarnya sudah ditulis di sana.
  const tertulis = (game, waktu, sejak) => { const c = catatan[game]; return !!c && (Date.parse(c.diperbarui) > Date.parse(sejak) || Date.parse(c.update?.[0]?.waktu ?? "") >= Date.parse(waktu)); };
  for (const t of ditahan) {
    if (isiLama.includes(penanda(t.id)) || tayang.has(t.id) || tertulis(t.game, t.waktu, t.pada)) continue;
    const g = info(t.game);
    out.push({ aksi: "buka", id: t.id, title: `[UPDATE] ${g.nama}: tulisan bot ditahan, belum tayang`, body: [
      penanda(t.id), `<!-- kodegg-update-game:${t.game} ${t.waktu} -->`,
      `Bot dua kali menulis kabar update **${aman(g.nama)}**, dan dua-duanya nggak lolos pemeriksaan. Jadi kabar ini belum ada di situs.`,
      "",
      `- **Alasannya:** ${aman(t.alasan)}`,
      ...(t.tulisan ? [`- **Tulisan yang ditahan:** ${aman(t.tulisan)}`] : []),
      `- **Pengumuman aslinya** (${jam(t.waktu)}${t.url ? `, [buka](${t.url})` : ""}): ${aman(t.teks)}`,
      "",
      `Halaman: ${g.url}`,
      "",
      `**Kalau mau ditayangkan:** bilang ke Claude "tulis update ${aman(g.nama)} yang ditahan". Issue ini ketutup sendiri setelah kabarnya tayang.`,
      "**Kalau nggak penting:** tutup aja issue ini, pengumuman yang sama nggak akan dikirim lagi.",
      ...[runUrl && `Run: ${runUrl}`, mention && `@${mention}`].filter(Boolean).flatMap((x) => ["", x]),
    ].join("\n") });
  }
  const buka = out.slice(0, MAKS_BUKA), tutup = [];
  for (const i of issues) {
    if (i.state !== "open") continue;
    const b = String(i.body ?? ""), id = /<!-- kodegg-update-ditahan:(\S+) -->/.exec(b)?.[1], [, game, waktu] = /<!-- kodegg-update-game:(\S+) (\S+) -->/.exec(b) ?? [];
    if (id && (tayang.has(id) || tertulis(game, waktu, i.created_at))) tutup.push({ aksi: "tutup", id, nomor: i.number, komentar: "Kabarnya udah ada di situs, atau catatan gamenya udah diperbarui." });
  }
  return [...buka, ...tutup];
}
