// KODE DESKRIPSI ROBLOX YANG RAGU → email (18 Des 2026), permintaan pemilik situs: yang bot
// tak yakin ditahan dan dicek manual, bukan ditampilkan. Pembaca AI menaruhnya di `ragu`
// (data/roblox-deskripsi/kode-ai.json); di sini dipilih yang memang perlu mata orang.
//
// Disaring supaya emailnya layak dibuka: kode yang sudah kita kenal di game itu (aktif, arsip,
// atau diterima dari deskripsi yang sama) tak dikirim, termasuk yang cuma beda huruf besar atau
// tanda baca (`RELEASE` vs `RELEASE!`). Dari 24 kode ragu pertama hanya 1 yang tersisa.
// Satu kode hanya sekali jadi issue (penanda di body), walau deskripsinya berubah lagi. Murni.

export const MAKS_UMUR_MS = 7 * 864e5;

export const inti = (k) => String(k ?? "").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "") || encodeURIComponent(String(k ?? ""));
export const penandaDeskripsi = (game, kode) => `<!-- kodegg-cek-deskripsi:${game}:${inti(kode)} -->`;
// Teks pihak ketiga: "@nama" tak boleh jadi sebutan GitHub sungguhan, ` tak boleh memecah format.
const aman = (t) => String(t ?? "").replace(/@/g, "@\u200b").replace(/`/g, "'").replace(/<!--|-->/g, "");

/** Tautan untuk mengecek: halaman Roblox gamenya, dan halaman kita kalau gamenya sudah punya kode di sana. Murni. */
export function tautanGame(game, { roblox = {}, asal = null } = {}) {
  const g = roblox.games?.[game] ?? {}, place = g.rootPlaceId ?? g.placeId ?? asal?.placeId ?? null;
  const tayang = !!g.name && [...(roblox.active ?? []), ...(roblox.archive ?? [])].some((c) => c.game === game);
  return { nama: g.name ?? asal?.nama ?? game, roblox: place ? `https://www.roblox.com/games/${place}/` : null, halaman: tayang ? `https://kodegg.com/id/roblox/${g.slug ?? game}/` : null };
}

/** Baris deskripsi yang memuat salah satu kode, dengan satu baris di atas & bawahnya. */
function kutipan(teks, kode) {
  const baris = String(teks ?? "").split("\n");
  const pilih = new Set();
  baris.forEach((b, i) => { if (kode.some((k) => b.includes(k))) for (const j of [i - 1, i, i + 1]) if (baris[j]?.trim()) pilih.add(j); });
  return [...pilih].sort((a, b) => a - b).slice(0, 20).map((i) => baris[i].slice(0, 300)).join("\n");
}

/** Game yang punya kode ragu yang belum dikenal & belum pernah jadi issue. */
export function raguDeskripsi({ kodeAi, terkini = {}, roblox = {}, issues = [], now = Date.now() }) {
  const kenal = new Map();
  for (const c of [...(roblox.active ?? []), ...(roblox.archive ?? [])]) {
    if (!kenal.has(c.game)) kenal.set(c.game, new Set());
    kenal.get(c.game).add(inti(c.code));
  }
  const isiLama = issues.map((i) => String(i.body ?? "")).join("\n");
  const hasil = [];
  for (const [game, h] of Object.entries(kodeAi?.hasil ?? {})) {
    // !(… <= …): versi yang tanggalnya tak terbaca (NaN) ikut dilewati.
    if (!h.ragu?.length || !(now - Date.parse(h.versi ?? "") <= MAKS_UMUR_MS)) continue;
    const beres = new Set([...(kenal.get(game) ?? []), ...[...(h.kode ?? []), ...(h.hapus ?? [])].map((k) => inti(k.kode))]);
    const kode = h.ragu.filter((k, i, a) => !beres.has(inti(k)) && a.findIndex((x) => inti(x) === inti(k)) === i && !isiLama.includes(penandaDeskripsi(game, k)));
    if (!kode.length) continue;
    const t = tautanGame(game, { roblox, asal: terkini[game]?.asal });
    hasil.push({
      game, kode, versi: h.versi, catatan: h.catatan ?? "", nama: t.nama, url: t.roblox, halaman: t.halaman,
      teks: terkini[game]?.sidik === h.sidik ? kutipan(terkini[game].teks, kode) : "",
      diterima: (h.kode ?? []).map((k) => k.kode),
    });
  }
  return hasil.sort((a, b) => String(b.versi).localeCompare(String(a.versi)));
}

/** Judul & isi issue untuk satu game. */
export function isiIssueDeskripsi(x, { mention = null, runUrl = null } = {}) {
  const tik = (k) => `\`${aman(k)}\``;
  const baris = [
    ...x.kode.map((k) => penandaDeskripsi(x.game, k)),
    "Bot tidak yakin ini kode atau bukan, jadi belum ditampilkan di situs — tolong cek manual.",
    "",
    `**Yang diragukan:** ${x.kode.map(tik).join(", ")}`,
    `**Game:** ${aman(x.nama)}`,
    `**Sumbernya (deskripsi resmi di Roblox):** ${x.url ?? `tautannya belum tersimpan, cari di https://www.roblox.com/discover/?Keyword=${encodeURIComponent(x.nama)}`}`,
    `**Halaman di KodeGG:** ${x.halaman ?? "belum ada, gamenya baru ditemukan bot"}`,
    `**Deskripsi berubah:** ${x.versi} (UTC)`,
    `**Kode lain yang sudah lolos dari deskripsi ini:** ${x.diterima.length ? x.diterima.map(tik).join(", ") : "tidak ada"}`,
  ];
  if (x.catatan) baris.push("", `**Kenapa ragu (catatan AI):** ${aman(x.catatan).replace(/\s+/g, " ")}`);
  if (x.teks) baris.push("", "**Bunyi deskripsinya:**", "~~~~text", x.teks.replace(/^~{3,}/gm, ""), "~~~~");
  baris.push("", "**Cara cek:** buka tautan Roblox di atas dan cari kodenya di deskripsi, lalu coba tukarkan di dalam game.", "**Kalau ternyata kode:** kirim ke Claude, nanti dimasukkan dan aturan bacanya diperbaiki.", "**Kalau bukan kode:** tutup saja issue ini, tak akan dikirim lagi.");
  if (runUrl) baris.push("", `Run: ${runUrl}`);
  if (mention) baris.push("", `@${mention}`);
  return { title: `[CEK KODE] ${x.nama} — ${x.kode.slice(0, 3).join(", ")}${x.kode.length > 3 ? ` +${x.kode.length - 3}` : ""} di deskripsi Roblox`, body: baris.join("\n") };
}

export const rencanaCekDeskripsi = ({ maks = 5, mention, runUrl, ...o }) => raguDeskripsi(o).slice(0, maks).map((x) => isiIssueDeskripsi(x, { mention, runUrl }));
