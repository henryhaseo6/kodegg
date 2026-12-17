// ALARM "KODE PERLU DICEK MANUAL" (Des 2026) — permintaan pemilik situs: tiap
// pengumuman Discord resmi yang kodenya tak bisa dibaca bot dengan yakin
// dibukakan GitHub Issue (masuk email), supaya bisa dicek manual lalu
// dimasukkan ke pengumuman manual (src/pengumuman-manual.mjs). Murni.
//
// Dipicu oleh catatan feed (data/discord-feed.json) yang:
//  - punya `ragu` — kode dari teks yang gamenya tak jelas (AFK Classic/Companions);
//  - sudah dibaca OCR tapi ada bacaan `ragu`, atau tak satu kode pun lolos;
//  - gagal dibaca OCR 3× (gambar tak terunduh / OCR error);
//  - gambarnya masih menunggu OCR lebih dari 3 jam (job ocr-gambar tak jalan);
//  - dilihat pembaca longgar sebagai kandidat kode baru, tapi ditolak pembaca ketat.
// Satu issue per pengumuman, tak pernah dibuka ulang (penanda di body).

export const LABEL = "cek-kode";
export const MAKS_UMUR_MS = 7 * 864e5;
const TUNGGU_OCR_MS = 3 * 3600e3;

export const penanda = (id) => `<!-- kodegg-cek-kode:${id} -->`;

/** Pengumuman yang perlu dicek manual, dengan alasannya. */
export function perluCek(pesan, now = Date.now()) {
  const hasil = [];
  for (const p of pesan ?? []) {
    if (p.jenis === "follow" || p.manual) continue;
    const umur = now - (Date.parse(p.waktu ?? "") || 0);
    if (umur > MAKS_UMUR_MS) continue;
    const alasan = [];
    for (const r of p.ragu ?? []) alasan.push(`kode \`${r.code}\` — ${r.alasan}`);
    if (p.ocr?.selesai) {
      for (const r of p.ocr.ragu ?? []) alasan.push(r.teks ? `bacaan gambar \`${r.teks}\` — ${r.alasan}` : r.alasan);
      if (!(p.kode ?? []).length && !(p.ocr.ragu ?? []).length) alasan.push("gambar sudah dibaca OCR tapi tak ada kode yang lolos (huruf hias / kode tak terdeteksi)");
    } else if (p.gambar > 0) {
      if ((p.ocr?.coba ?? 0) >= 3) alasan.push(`gambar gagal dibaca OCR 3× — ${p.ocr?.galat ?? "galat tak diketahui"}`);
      else if (umur > TUNGGU_OCR_MS) alasan.push("gambar belum dibaca OCR lebih dari 3 jam (job ocr-gambar tak jalan?)");
    }
    const resmi = new Set((p.kode ?? []).map((k) => k.code.toLowerCase()));
    const ditolak = (p.kandidat ?? []).filter((k) => k.status === "baru" && !resmi.has(String(k.kode).toLowerCase()));
    if (ditolak.length) alasan.push(`kandidat kode baru ${ditolak.map((k) => `\`${k.kode}\``).join(", ")} terlihat, tapi tak lolos pembaca ketat`);
    if (alasan.length) hasil.push({ p, alasan });
  }
  return hasil;
}

/** Judul & isi issue untuk satu pengumuman. */
export function isiIssue({ p, alasan }, { mention = null, runUrl = null } = {}) {
  const nama = p.server ?? p.channelAsal ?? p.game ?? "Discord";
  const kanal = p.channelAsal?.includes("#") ? `#${p.channelAsal.split("#").at(-1)}` : "";
  const lolos = (p.kode ?? []).map((k) => `\`${k.code}\`${k.game && k.game !== p.game ? ` (${k.game})` : ""}`);
  const baris = [
    penanda(p.id),
    "Bot belum bisa membaca kode dari pengumuman resmi ini dengan yakin — tolong cek manual.",
    "",
    `**Pengumuman:** ${p.url ?? "(tautan tak ada)"}`,
    `**Server:** ${nama}${kanal && !nama.includes(kanal) ? ` ${kanal}` : ""} · game KodeGG: \`${p.game ?? "?"}\``,
    `**Terbit:** ${p.waktu ?? "?"} (UTC)`,
    `**Kode yang sudah lolos:** ${lolos.length ? lolos.join(", ") : "belum ada"}`,
    "",
    "**Kenapa ditahan:**",
    ...alasan.map((a) => `- ${a}`),
  ];
  if (p.cuplikan) baris.push("", "**Isi pengumuman (cuplikan):**", `> ${p.cuplikan.replace(/\n/g, " ")}`);
  if (p.ocr?.jejak?.length) baris.push("", "**Teks yang terbaca dari gambar (OCR):**", "```", ...p.ocr.jejak.slice(0, 25), "```");
  baris.push(
    "",
    "**Kalau kodenya ketemu:** kirim kode + gamenya ke Claude (atau tulis di komentar issue ini), nanti dimasukkan ke `worker/src/pengumuman-manual.mjs` supaya tampil di situs dengan badge Discord resmi.",
    "**Kalau ternyata bukan kode:** tutup saja issue ini.",
  );
  if (runUrl) baris.push("", `Run: ${runUrl}`);
  if (mention) baris.push("", `@${mention}`);
  const ringkas = alasan.length === 1 ? alasan[0].replace(/`/g, "").slice(0, 70) : `${alasan.length} hal perlu dicek`;
  return { title: `[CEK KODE] ${nama}${kanal && !nama.includes(kanal) ? ` ${kanal}` : ""} — ${ringkas}`, body: baris.join("\n") };
}

/** Issue yang perlu DIBUKA: yang belum pernah punya issue (penanda tak ada di issue mana pun). */
export function rencanaCekKode(pesan, issues, { now = Date.now(), maks = 5, ...opsi } = {}) {
  const sudah = new Set();
  for (const i of issues ?? []) for (const [, id] of String(i.body ?? "").matchAll(/<!-- kodegg-cek-kode:([^ ]+) -->/g)) sudah.add(id);
  return perluCek(pesan, now)
    .filter((x) => !sudah.has(x.p.id))
    .slice(0, maks)
    .map((x) => ({ id: x.p.id, ...isiIssue(x, opsi) }));
}
