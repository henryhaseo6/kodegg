// EVENT RESMI ROBLOX (19 Des 2026) — developer game Roblox menjadwalkan updatenya sebagai "event" di
// halaman gamenya, dan daftarnya terbuka tanpa login. Isinya catatan update, jam rilis, dan kadang
// kode. Diukur 19 Des 2026 di 100 game terbesar: 97 punya event, 90 bercatatan ≥60 huruf, 49 sudah
// menjadwalkan update berikutnya. Jadi ini sumber update untuk game yang Discord-nya tak bisa di-Follow.
//
// Dipakai worker/baca-update.mjs:
//  - event yang SUDAH mulai → diringkas lewat jalur yang sama dengan Discord (src/update-resmi.mjs);
//  - event yang AKAN mulai → `jadwal` di data/event-roblox.json, ditampilkan di halaman game;
//  - event yang SEDANG berjalan → `jalan` di file yang sama, untuk Kalender Event (26 Des 2026);
//  - kode di teksnya yang belum kita punya → email cek-kode, tak dipasang otomatis.
import { kodeDariPengumuman } from "./discord-kode.mjs";
import { idSitus } from "./situs-resmi.mjs";
import { UMUR_BACA_HARI, sidik } from "./update-resmi.mjs";

const JAM = 36e5, HARI = 24 * JAM;
// API-nya mengurutkan dari event TERLAMA, 50 per halaman: game dengan lebih dari 50 event (Volleyball
// Legends punya 98) cuma terbaca event lamanya. `fromUtc` membuang event yang sudah selesai sebelum
// tanggal itu, jadi yang baru & yang dijadwalkan selalu muat di halaman pertama.
export const API = (universeId, now = Date.now()) => `https://apis.roblox.com/virtual-events/v1/universes/${universeId}/virtual-events?limit=50&fromUtc=${new Date(now - UMUR_BACA_HARI * HARI).toISOString()}`;
const UA = { headers: { "user-agent": "KodeGGBot/1.0 (+https://kodegg.com)" } };
export const UTAMA = 150; // game teramai: dibaca tiap jam
export const PUTARAN = 12; // sisanya bergiliran, jadi semuanya terbaca dua kali sehari
const JADWAL_HARI = 14;
const JADWAL_MAKS = 3;
const JALAN_HARI = 60; // event yang dibiarkan "berjalan" berbulan-bulan cuma dipakai sebagai papan pengumuman

const EMOJI = /[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\uFE0F\u200D\u20E3]/gu;
/** Judul event tanpa emoji, atau null bila belum berisi kata ("???", "!!"). */
export function judulEvent(s) {
  const x = String(s ?? "").normalize("NFKC").replace(EMOJI, " ").replace(/\[\s*\]|\(\s*\)/g, " ").replace(/\s+/g, " ").trim().replace(/^[-–—|·:]+\s*|\s*[-–—|·:]+$/g, "");
  return /\p{L}{2,}/u.test(x) ? x.slice(0, 80) : null;
}

/**
 * Game yang dibaca jam ini: yang teramai, yang punya catatan, yang event-nya sedang mulai, dan
 * giliran sisanya menurut sidik ID-nya (tanpa menyimpan keadaan per game). Murni.
 */
export function pilihGame(games, { catatan = {}, jadwal = {}, now = Date.now(), utama = UTAMA, putaran = PUTARAN } = {}) {
  const semua = Object.entries(games ?? {}).filter(([, g]) => g.universeId && !g.hilangSejak).sort((a, b) => (b[1].peak7 ?? b[1].players ?? 0) - (a[1].peak7 ?? a[1].players ?? 0));
  const giliran = Math.floor(now / JAM) % putaran;
  const mulai = (id) => (jadwal[id] ?? []).some((e) => Math.abs(now - Date.parse(e.mulai)) <= 3 * JAM);
  return semua.filter(([id], i) => i < utama || catatan[id] || mulai(id) || parseInt(sidik(id).slice(0, 6), 16) % putaran === giliran).map(([id, g]) => ({ id, universeId: g.universeId }));
}

/** Event mentah satu game → jadwal yang akan datang & pesan untuk diringkas. Murni. */
export function uraiEvent(game, daftar, { now = Date.now(), nama = null } = {}) {
  const jadwal = [], jalan = [], pesan = [];
  for (const e of daftar ?? []) {
    const mulai = Date.parse(e.eventTime?.startUtc ?? ""), akhir = Date.parse(e.eventTime?.endUtc ?? "");
    if (!e.id || !mulai || (e.eventStatus && e.eventStatus !== "active") || (e.eventVisibility && e.eventVisibility !== "public")) continue;
    if (mulai > now) {
      if (mulai - now <= JADWAL_HARI * HARI) jadwal.push({ id: String(e.id), judul: judulEvent(e.title), mulai: new Date(mulai).toISOString(), ...(akhir > mulai ? { akhir: new Date(akhir).toISOString() } : {}) });
      continue;
    }
    const judul = judulEvent(e.title);
    if (akhir > now && judul && akhir - mulai <= JALAN_HARI * HARI) jalan.push({ id: String(e.id), judul, mulai: new Date(mulai).toISOString(), akhir: new Date(akhir).toISOString() });
    if (now - mulai > UMUR_BACA_HARI * HARI) continue;
    const waktu = new Date(mulai).toISOString();
    const teks = [e.title, e.subtitle, e.description].map((x) => String(x ?? "").trim()).filter(Boolean).join("\n");
    const { kode } = kodeDariPengumuman(teks, { asal: "Roblox #event", waktu });
    pesan.push({ p: { id: idSitus(`event:${e.id}`, waktu), waktu, game, platform: "roblox", server: `${nama ?? game} (event Roblox)`, situs: true, event: true, url: `https://www.roblox.com/events/${e.id}`, cuplikan: teks.replace(/\s+/g, " ").slice(0, 300), kode, ...(akhir > mulai ? { akhir: new Date(akhir).toISOString() } : {}) }, teks });
  }
  return { jadwal: jadwal.sort((a, b) => a.mulai.localeCompare(b.mulai)).slice(0, JADWAL_MAKS), jalan: jalan.sort((a, b) => a.akhir.localeCompare(b.akhir)).slice(0, JADWAL_MAKS), pesan };
}

/**
 * Baca event game-game giliran jam ini. Yang gagal dibaca memakai jadwal lamanya; dibatasi Roblox
 * (429) → berhenti, sisanya jam berikutnya.
 * @param {object} lama  `jadwal` di data/event-roblox.json (`jalanLama`: `jalan`-nya)
 * @returns {Promise<{ jadwal: object, jalan: object, pesan: {p:object, teks:string}[], dibaca: number, gagal: number, log: string[] }>}
 */
export async function bacaEvent(games, lama, { jalanLama = {}, catatan = {}, now = Date.now(), ambil = fetch, bersamaan = 4, utama, putaran } = {}) {
  const antre = pilihGame(games, { catatan, jadwal: lama ?? {}, now, ...(utama ? { utama } : {}), ...(putaran ? { putaran } : {}) });
  const jadwal = { ...(lama ?? {}) }, jalan = { ...jalanLama }, pesan = [], log = [];
  let i = 0, dibaca = 0, gagal = 0, henti = false;
  const kerja = async () => {
    while (!henti && i < antre.length) {
      const g = antre[i++];
      try {
        const r = await ambil(API(g.universeId, now), { ...UA, signal: AbortSignal.timeout(15_000) });
        if (r.status === 429) { henti = true; gagal++; continue; }
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        const x = uraiEvent(g.id, (await r.json()).data, { now, nama: games[g.id].name });
        jadwal[g.id] = x.jadwal;
        jalan[g.id] = x.jalan;
        pesan.push(...x.pesan);
        dibaca++;
      } catch { gagal++; }
    }
  };
  await Promise.all(Array.from({ length: bersamaan }, kerja));
  if (henti) log.push(`::warning title=Event Roblox::dibatasi Roblox (429) sesudah ${dibaca} dari ${antre.length} game, sisanya jam berikutnya`);
  else if (gagal > antre.length / 2) log.push(`::warning title=Event Roblox::${gagal} dari ${antre.length} game gagal dibaca`);
  // Jadwal yang sudah mulai pindah ke `jalan` sampai gamenya dibaca lagi. Yang sudah lewat atau gamenya
  // tak dipantau lagi dibuang; game tanpa isi tak disimpan.
  for (const [g, d] of Object.entries(jadwal)) for (const e of d) {
    if (Date.parse(e.mulai) <= now && Date.parse(e.akhir) > now && e.judul && !(jalan[g] ?? []).some((x) => x.id === e.id)) jalan[g] = [...(jalan[g] ?? []), e];
  }
  const rapi = (peta, sah) => Object.entries(peta).map(([g, d]) => [g, d.filter(sah)]).filter(([g, d]) => d.length && games?.[g]).sort(([a], [b]) => a.localeCompare(b));
  const sisa = rapi(jadwal, (e) => Date.parse(e.mulai) > now);
  // Urut menurut keramaian game, supaya jatah ringkasan per jam dipakai yang paling banyak dicari.
  const urutan = new Map(antre.map((g, n) => [g.id, n]));
  pesan.sort((a, b) => urutan.get(a.p.game) - urutan.get(b.p.game) || b.p.waktu.localeCompare(a.p.waktu));
  log.push(`Event Roblox: ${dibaca} dari ${antre.length} game dibaca, ${pesan.length} event ≤${UMUR_BACA_HARI} hari, ${sisa.length} game punya jadwal`);
  return { jadwal: Object.fromEntries(sisa), jalan: Object.fromEntries(rapi(jalan, (e) => Date.parse(e.akhir) > now)), pesan, dibaca, gagal, log };
}
