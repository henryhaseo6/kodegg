// Waktu event dari announcement API HoYoverse (gi/hsr/zzz).
//
// Dua jebakan yang ketahuan 12 Des 2026 (event ZZZ "Advanced Bounty: Area
// Patrol" tampil "berakhir 18 Des 20.59" & sudah berjalan, padahal teks resminya
// "2026/12/14 04:00 - 2026/12/19 03:59 (server time)"):
//
// 1. ZONA WAKTU BERGANTI-GANTI. API dilayani cache beberapa region; tiap
//    respons menulis start_time/end_time dalam zona region-nya — UTC+8, UTC+1
//    atau UTC−5 — sementara `data.timezone` TETAP bilang 8. Terukur langsung:
//    enam panggilan beruntun ke API ZZZ memulangkan "2026-12-19 03:59:59" dan
//    "2026-12-18 14:59:59" bergantian untuk event yang sama (instan yang sama,
//    19:59Z); di riwayat commit, update versi ZZZ tersimpan 22:00Z / 15:00Z /
//    09:00Z. Worker dulu meng-hardcode +08:00 → jam event loncat tiap run.
//    Solusi: KALIBRASI per respons — teks pengumuman menulis periodenya dalam
//    "server time" (UTC+8) dan tak ikut berubah, jadi selisih teks vs API
//    (0 / 7 / 13 jam) membuka zona respons itu. Lihat kalibrasiZona().
//    Catatan: respons non-UTC+8 tak sepenuhnya "jam Asia yang digeser" — sebagian
//    pengumuman (mis. City Fund ZZZ, berakhir "03:59 server time") memuat jadwal
//    server region itu sendiri. Karena itu fetch-events.mjs MENGUTAMAKAN respons
//    UTC+8 (ambil ulang beberapa kali) dan kalibrasi hanya jadi cadangan.
// 2. MULAI ≠ TAYANG. start_time = kapan PENGUMUMAN mulai tampil (ZZZ: 3 hari
//    sebelum event; Genshin: 1–2 hari). Event yang belum mulai pun tampil
//    seolah sudah berjalan. Waktu mulai yang benar hanya ada di teks.

import { parsePeriod } from "./sources/hoyolab.mjs";

const pad = (n) => String(n).padStart(2, "0");
const JAM = 3600_000;

/** "2026-12-19 03:59:59" + zona (jam, mis. 8 atau 1 atau -5) → ISO UTC. */
export function waktuServer(s, tz = 8) {
  if (!s) return null;
  const jam = Number.isFinite(+tz) ? +tz : 8;
  const off = `${jam < 0 ? "-" : "+"}${pad(Math.floor(Math.abs(jam)))}:${pad(Math.round((Math.abs(jam) % 1) * 60))}`;
  const t = Date.parse(String(s).trim().replace(" ", "T") + off);
  return Number.isNaN(t) ? null : new Date(t).toISOString();
}

// Zona server HoYoverse global: Asia/TW-HK-MO (+8), Eropa (+1), Amerika (−5).
// Hanya selisih yang cocok dengan salah satunya yang dihitung — selisih lain
// berarti pasangan tanggal di teks bukan periode yang sama dengan API.
const ZONA_SAH = new Set([8, 1, -5]);

// JAM LOKAL SERVER. Respons non-UTC+8 tak seluruhnya "jam Asia yang digeser":
// waktu BERAKHIR di batas reset harian (03:59, reset 04:00 waktu server) ditulis
// sebagai jam lokal server region itu sendiri. Terukur 12 Des 2026, respons
// UTC−5/UTC+1 dibanding UTC+8 untuk event yang sama: 5 dari 5 field "jam lokal"
// = akhir 03:59 (HSR battle pass, City Fund & Store ZZZ); 0 dari 85 field yang
// digeser zona berakhir di 03:59. Konvensi situs = server Asia, jadi akhir
// 03:59 selalu dibaca UTC+8 — di respons zona mana pun.
const RESET = /\s03:59(?::(?:00|59))?$/;
const akhirReset = (raw) => RESET.test(String(raw ?? "").trim());

/** start_time/end_time mentah → ISO, dengan aturan jam-lokal-server di atas. */
export function keInstan(raw, zona, { akhir = false } = {}) {
  return waktuServer(raw, akhir && akhirReset(raw) ? 8 : zona);
}

/**
 * Tebak zona waktu SATU respons getAnnList dari pengumuman yang menulis
 * periodenya di teks ("Event Duration 2026/12/14 04:00 - 2026/12/19 03:59").
 * Teks = server time UTC+8; API = jam dinding zona respons. Selisihnya
 * (dibulatkan ke jam) → zona. Suara terbanyak menang; seri → pilih 8.
 *
 * Sampel yang API-nya berakhir 03:59 = suara LEMAH: di respons zona apa pun ia
 * cocok dengan teks (jam lokal server), jadi selalu "memilih" 8 tanpa membuktikan
 * apa-apa. Dipakai hanya bila tak ada suara kuat — `pasti: false`.
 * @param {{ end: string, teks: string }[]} items  end = end_time mentah API
 * @returns {{ zona: number, suara: Record<string, number>, pasti: boolean } | null}
 */
export function kalibrasiZona(items) {
  const kuat = {};
  const lemah = {};
  for (const { end, teks } of items ?? []) {
    const p = parsePeriod(teks);
    const apiNaif = Date.parse(String(end ?? "").trim().replace(" ", "T") + "Z");
    if (!p || Number.isNaN(apiNaif)) continue;
    const teksNaif = Date.parse(p.end) + 8 * JAM; // p.end = ISO dari jam UTC+8
    const selisih = (teksNaif - apiNaif) / JAM;
    if (Math.abs(selisih - Math.round(selisih)) > 0.05) continue; // teks presisi menit
    const zona = 8 - Math.round(selisih);
    if (!ZONA_SAH.has(zona)) continue;
    const kotak = akhirReset(end) ? lemah : kuat;
    kotak[zona] = (kotak[zona] ?? 0) + 1;
  }
  const menang = (suara) => Object.entries(suara).sort((a, b) => b[1] - a[1] || (a[0] === "8" ? -1 : b[0] === "8" ? 1 : 0))[0];
  if (Object.keys(kuat).length) return { zona: Number(menang(kuat)[0]), suara: kuat, pasti: true };
  if (Object.keys(lemah).length) return { zona: Number(menang(lemah)[0]), suara: lemah, pasti: false };
  return null;
}

/**
 * Rapikan startsAt dengan periode di teks pengumuman.
 *
 * Teks dipakai HANYA bila waktu berakhirnya cocok (≤ 2 jam) dengan end_time
 * API. Pengamannya penting: teks pengumuman sering memuat tanggal lain lebih
 * dulu (diukur 12 Des 2026: "Musim Polifonik" Genshin → tanggal pertama di
 * teks meleset ~981 jam dari akhir event). Akhir yang cocok = bukti bahwa
 * pasangan tanggal itu memang periode event-nya.
 *
 * endsAt tetap dari API (terstruktur, presisi detik); yang diganti cuma mulai.
 * @returns {{ startsAt: string|null, endsAt: string|null, mulaiDariTeks: boolean }}
 */
export function rapikanWaktuEvent({ startsAt, endsAt, teks }) {
  const p = parsePeriod(teks);
  const endMs = Date.parse(endsAt ?? "");
  if (p && Number.isFinite(endMs)) {
    const s = Date.parse(p.start);
    const e = Date.parse(p.end);
    if (Math.abs(e - endMs) <= 2 * JAM && s < endMs) return { startsAt: p.start, endsAt, mulaiDariTeks: true };
  }
  return { startsAt, endsAt, mulaiDariTeks: false };
}
