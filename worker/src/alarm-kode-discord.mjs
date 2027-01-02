// ALARM "KODE PERLU DICEK MANUAL" (Des 2026) — permintaan pemilik situs: tiap
// pengumuman Discord resmi yang kodenya tak bisa dibaca bot dengan yakin
// dibukakan GitHub Issue (masuk email), supaya bisa dicek manual lalu
// dimasukkan ke pengumuman manual (src/pengumuman-manual.mjs). Murni.
//
// Dipicu oleh catatan feed (data/discord-feed.json) yang:
//  - punya `ragu` — kode dari teks yang gamenya tak jelas (AFK Classic/Companions);
//  - sudah dibaca OCR tapi ada bacaan `ragu`, atau tak satu kode pun lolos;
//  - gagal dibaca OCR 3× (gambar tak terunduh / OCR error);
//  - gambarnya masih menunggu OCR lebih dari 3 jam (workflow baca-gambar tak jalan);
//  - dilihat pembaca longgar sebagai kandidat kode baru, tapi ditolak pembaca ketat.
// Satu issue per pengumuman, tak pernah dibuka ulang (penanda di body). Ditutup sendiri begitu semua
// kodenya tercatat atau pengumumannya dimasukkan tangan (`rencanaTutup`).

import { inti, tautanGame } from "./alarm-deskripsi.mjs";
import { bukanKode, kataUmum } from "./discord-kode.mjs";
import { cocokDikenal } from "./discord-ocr.mjs";
import { tanpaIsi } from "./kotak-masuk.mjs";

export const LABEL = "cek-kode";
export const MAKS_UMUR_MS = 7 * 864e5;
const TUNGGU_OCR_MS = 3 * 3600e3;
// Pengumuman yang sama dikenali dari tautannya. Pesan #codes yang diedit di tempat memakai tautan yang sama
// berbulan-bulan, jadi pemasukan tangan cuma berlaku untuk pesan yang waktunya berdekatan.
const TANGAN_MS = 3 * 864e5;

/** Pengumuman yang dimasukkan tangan (pesanManual()): Map(tautan → { waktu, kode }[]). Undangan server bukan tautan pengumuman. */
export function petaTangan(manual) {
  const peta = new Map();
  for (const p of manual ?? []) {
    if (!p.url || /discord\.gg\/|\/invite\//.test(p.url)) continue;
    if (!peta.has(p.url)) peta.set(p.url, []);
    peta.get(p.url).push({ waktu: Date.parse(p.waktu ?? ""), kode: (p.kode ?? []).map((k) => String(k.code)) });
  }
  return peta;
}

/** Yang sudah tercatat untuk satu pengumuman: kode gamenya, ditambah kode yang dimasukkan tangan dari pengumuman itu. */
function catatanPesan({ game, url, waktu }, { dikenal, tangan }) {
  const milik = (tangan?.get(url) ?? []).filter((x) => Math.abs(Date.parse(waktu ?? "") - x.waktu) <= TANGAN_MS);
  const kode = [...new Set(milik.flatMap((x) => x.kode))], kecil = new Set(kode.map((k) => k.toLowerCase()));
  return { tangan: milik.length > 0, kode, dariTangan: (k) => kecil.has(String(k).toLowerCase()), tercatat: new Set([...(dikenal?.get(game) ?? []), ...kecil]) };
}

export const penanda = (id) => `<!-- kodegg-cek-kode:${id} -->`;

/** Pengumuman yang perlu dicek manual, dengan alasannya. */
// `dikenal` = Map(game → himpunan kode huruf kecil) yang sudah tercatat: kode yang
// ditahan tapi sementara itu sudah masuk lewat sumber lain tak perlu dicek lagi.
// `tangan` = petaTangan(): gambar pengumuman yang sudah dimasukkan tangan tak perlu dicek lagi; kode
// di TEKS-nya yang belum tercatat tetap dilaporkan.
// `aktif` = seperti `dikenal`, tapi cuma kode yang aktif. Kode `hidupLagi` (kodeNyasar) tercatat di arsip, dan justru
// itu yang dilaporkan: ia baru beres kalau aktif lagi atau event-nya dimasukkan tangan.
export function perluCek(pesan, now = Date.now(), dikenal = null, tangan = null, aktif = null) {
  const hasil = [];
  for (const p of pesan ?? []) {
    if (p.jenis === "follow" || p.manual) continue;
    const umur = now - (Date.parse(p.waktu ?? "") || 0);
    if (umur > MAKS_UMUR_MS) continue;
    const alasan = [];
    const cat = catatanPesan(p, { dikenal, tangan }), tercatat = [...cat.tercatat];
    const beres = (k) => !!k && (cat.tercatat.has(String(k).toLowerCase()) || !!cocokDikenal(String(k), tercatat));
    if (p.masuk && p.dihapus) continue; // ditarik pemilik situs, atau digantikan forward yang lebih baru
    if (p.masuk && !p.game && !cat.tangan) alasan.push(`gamenya belum jelas: ${p.sebab ?? "tak dikenali"}. Balas pesan itu di #kotak-masuk dengan nama gamenya saja (mis. "Trench Decay") paling lambat 3 hari sesudah dikirim, nanti terbaca sendiri`);
    if (p.masuk && !cat.tangan && p.ocr?.selesai && p.ocr.tanpaKode && !(p.kode ?? []).length && tanpaIsi(p.cuplikan)) alasan.push("isinya cuma gambar dan gambarnya tak memuat kode, jadi belum bisa diringkas otomatis. Kirim teksnya kalau ada");
    const bangkit = (k) => cat.dariTangan(k) || !!aktif?.get(p.game)?.has(String(k).toLowerCase());
    for (const r of p.ragu ?? []) if (!(r.hidupLagi ? bangkit : beres)(r.code)) alasan.push(`kode \`${r.code}\` — ${r.alasan}`);
    if (cat.tangan) {
      // gambarnya sudah dilihat orang
    } else if (p.ocr?.selesai) {
      for (const r of p.ocr.ragu ?? []) if (!beres(r.calon)) alasan.push(r.teks ? `bacaan gambar \`${r.teks}\` — ${r.alasan}` : r.alasan);
      // `tanpaKode`: gambarnya sama sekali tak bicara soal kode → bukan kegagalan baca.
      if (!(p.kode ?? []).length && !(p.ocr.ragu ?? []).length && !p.ocr.tanpaKode) alasan.push("gambar sudah dibaca OCR tapi tak ada kode yang lolos (huruf hias / kode tak terdeteksi)");
    } else if (p.gambar > 0 && !(p.kode ?? []).length) {
      // Kodenya sudah terbaca dari teks → gambar hanya untuk hadiah/masa berlaku, bukan urusan
      // manual. Umur tunggu dihitung sejak OCR DIMINTA (`gambarSejak`), bukan sejak terbit:
      // pengumuman lama yang dibaca ulang langsung dikira menunggak (issue #6, 18 Des 2026).
      const tunggu = now - (Date.parse(p.gambarSejak ?? p.waktu ?? "") || 0);
      if ((p.ocr?.coba ?? 0) >= 3) alasan.push(`gambar gagal dibaca OCR 3× — ${p.ocr?.galat ?? "galat tak diketahui"}`);
      else if (tunggu > TUNGGU_OCR_MS) alasan.push("gambar belum dibaca OCR lebih dari 3 jam (workflow baca-gambar tak jalan?)");
    }
    const resmi = new Set((p.kode ?? []).map((k) => k.code.toLowerCase()));
    // Yang oleh pengumumannya sendiri dinyatakan mati / bukan kode hadiah: memang ditolak.
    const bukan = new Set([...(p.kodeMati ?? []), ...(p.bukanKode ?? [])].map((k) => String(k).toLowerCase()));
    // Sudah dibaca AI → kandidat longgar tak perlu dialarmkan: penilaiannya sudah di `ragu`.
    const ditolak = (p.kandidat ?? []).filter((k) => k.status === "baru" && !cat.tercatat.has(String(k.kode).toLowerCase()) && !resmi.has(String(k.kode).toLowerCase()) && !bukan.has(String(k.kode).toLowerCase()) && !bukanKode(k.kode, { lepas: true }) && !kataUmum(k.kode));
    if (ditolak.length && !p.ai) alasan.push(`kandidat kode baru ${ditolak.map((k) => `\`${k.kode}\``).join(", ")} terlihat, tapi tak lolos pembaca ketat`);
    if (alasan.length) hasil.push({ p, alasan });
  }
  return hasil;
}

/** Judul & isi issue untuk satu pengumuman. */
export function isiIssue({ p, alasan }, { mention = null, runUrl = null, teks = null, roblox = null } = {}) {
  const nama = p.server ?? p.channelAsal ?? p.game ?? "Discord";
  const kanal = p.channelAsal?.includes("#") ? `#${p.channelAsal.split("#").at(-1)}` : "";
  const lolos = (p.kode ?? []).map((k) => `\`${k.code}\`${k.game && k.game !== p.game ? ` (${k.game})` : ""}`);
  const tautan = p.game && roblox?.games?.[p.game] ? tautanGame(p.game, { roblox }) : null;
  const baris = [
    penanda(p.id),
    "Bot belum bisa membaca kode dari pengumuman resmi ini dengan yakin — tolong cek manual.",
    "",
    `**Pengumuman:** ${p.url ?? (p.masuk ? "tempelan di #kotak-masuk" : "(tautan tak ada)")}`,
    `**Server:** ${nama}${kanal && !nama.includes(kanal) ? ` ${kanal}` : ""} · game KodeGG: \`${p.game ?? "?"}\``,
    ...(tautan?.roblox ? [`**Gamenya di Roblox:** ${tautan.roblox}`] : []),
    ...(tautan?.halaman ? [`**Halaman di KodeGG:** ${tautan.halaman}`] : []),
    `**Terbit:** ${p.waktu ?? "?"} (UTC)`,
    `**Kode yang sudah lolos:** ${lolos.length ? lolos.join(", ") : "belum ada"}`,
    "",
    "**Kenapa ditahan:**",
    ...alasan.map((a) => `- ${a}`),
  ];
  // Teks LENGKAP bila tersimpan (discord-teks.mjs). Di dalam blok kode: "@here" / "@nama" di
  // pengumuman tak boleh jadi sebutan GitHub sungguhan.
  const isi = teks?.[p.id] ?? p.cuplikan;
  if (isi) baris.push("", `**Isi pengumuman${teks?.[p.id] ? "" : " (cuplikan)"}:**`, "~~~~text", isi.replace(/^~{3,}/gm, "").slice(0, 4000), "~~~~");
  if (p.ocr?.jejak?.length) baris.push("", "**Teks yang terbaca dari gambar (OCR):**", "```", ...p.ocr.jejak.slice(0, 25), "```");
  baris.push(
    "",
    `**Kalau kodenya ketemu:** kirim kode + gamenya ke Claude (atau tulis di komentar issue ini), nanti dimasukkan ke \`worker/src/pengumuman-manual.mjs\` supaya tampil di situs dengan badge ${p.event ? "Event" : "Discord"} resmi.`,
    "**Kalau ternyata bukan kode:** tutup saja issue ini.",
  );
  if (runUrl) baris.push("", `Run: ${runUrl}`);
  if (mention) baris.push("", `@${mention}`);
  const ringkas = alasan.length === 1 ? alasan[0].replace(/`/g, "").slice(0, 70) : `${alasan.length} hal perlu dicek`;
  return { title: `[CEK KODE] ${nama}${kanal && !nama.includes(kanal) ? ` ${kanal}` : ""} — ${ringkas}`, body: baris.join("\n") };
}

/** Issue yang perlu DIBUKA: yang belum pernah punya issue (penanda tak ada di issue mana pun). */
export function rencanaCekKode(pesan, issues, { now = Date.now(), maks = 5, dikenal = null, tangan = null, aktif = null, ...opsi } = {}) {
  const sudah = new Set();
  for (const i of issues ?? []) for (const [, id] of String(i.body ?? "").matchAll(/<!-- kodegg-cek-kode:([^ ]+) -->/g)) sudah.add(id);
  return perluCek(pesan, now, dikenal, tangan, aktif)
    .filter((x) => !sudah.has(x.p.id))
    .slice(0, maks)
    .map((x) => ({ id: x.p.id, ...isiIssue(x, opsi) }));
}

/**
 * Issue terbuka yang isinya sudah beres. Dinilai dari alasan yang tertulis di issue-nya, jadi tetap jalan
 * walau pengumumannya sudah keluar dari feed. Yang menyebut kode (`X`): semua kodenya sudah tercatat. Alasan lain
 * (gambar tak terbaca, game tak jelas): cuma kalau pengumumannya dimasukkan tangan, karena bot sendiri tak tahu
 * kode apa yang terlewat. Issue yang dibuka lagi oleh orang tak ditutup bot. Murni.
 * @returns {{ nomor: number, komentar: string }[]}
 */
export function rencanaTutup(issues, { dikenal = null, tangan = null, aktif = null, pesan = null } = {}) {
  // Pengumuman yang gamenya sudah diketahui (dibalas pemilik situs di #kotak-masuk, atau servernya didaftarkan) dan tak ada lagi yang ditahan.
  const jelas = new Map((pesan ?? []).filter((p) => p.game && !p.ragu?.length).map((p) => [String(p.id), p]));
  const hasil = [];
  for (const i of issues ?? []) {
    if (i.state !== "open" || i.state_reason === "reopened") continue;
    const body = String(i.body ?? "").replace(/\r/g, ""), desk = [...body.matchAll(/<!-- kodegg-cek-deskripsi:([^ :]+):([^ ]+) -->/g)];
    if (desk.length) {
      const beres = desk.every(([, game, k]) => [...(dikenal?.get(game) ?? [])].some((x) => inti(x) === k));
      if (beres) hasil.push({ nomor: i.number, komentar: "Beres. Semua kode di atas sudah tercatat." });
      continue;
    }
    // Bagian alasan ditulis bot sendiri dan selalu mendahului teks pengumumannya.
    const alasan = (/\*\*Kenapa ditahan:\*\*\n((?:- .*(?:\n|$))+)/.exec(body)?.[1] ?? "").split("\n").filter(Boolean);
    if (!body.includes("<!-- kodegg-cek-kode:") || !alasan.length) continue;
    const ambil = (re) => re.exec(body)?.[1] ?? null;
    const game = ambil(/game KodeGG: `([^`]+)`/);
    const cat = catatanPesan({ game, url: ambil(/^\*\*Pengumuman:\*\* (\S+)/m), waktu: ambil(/^\*\*Terbit:\*\* (\S+)/m) }, { dikenal, tangan });
    const disebut = [], kini = jelas.get(ambil(/<!-- kodegg-cek-kode:([^ ]+) -->/));
    const beres = alasan.every((a) => {
      const satu = /^- kode `([^`]+)` — (.*)$/.exec(a), banyak = /^- kandidat kode baru (.+) terlihat, tapi/.exec(a);
      if (kini?.kode?.length && a.startsWith("- gamenya belum jelas:")) { disebut.push(...kini.kode.map((k) => k.code)); return true; }
      if (!satu && !banyak) return cat.tangan;
      // "tercatat MATI … ditulis lagi": ada di arsip justru masalahnya, jadi harus aktif lagi atau dimasukkan tangan.
      const milik = satu ? [satu[1]] : [...banyak[1].matchAll(/`([^`]+)`/g)].map((x) => x[1]), mati = /^tercatat MATI/.test(satu?.[2] ?? "");
      disebut.push(...milik);
      return milik.every((k) => (mati ? cat.dariTangan(k) || !!aktif?.get(game)?.has(k.toLowerCase()) : cat.tercatat.has(k.toLowerCase())));
    });
    const kode = disebut.length ? disebut : cat.kode;
    if (beres) hasil.push({ nomor: i.number, komentar: `Beres. ${kode.length ? `Kodenya sudah tercatat: ${kode.map((k) => `\`${k}\``).join(", ")}.` : "Pengumuman ini sudah dimasukkan tangan."}` });
  }
  return hasil;
}
