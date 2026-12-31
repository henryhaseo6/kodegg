// ANTREAN CEK EDITOR (25 Des 2026, keputusan pemilik situs): video kode baru dirender sesudah sesi
// editor memeriksa kode, hadiah, dan masa berlakunya. Isi video yang sudah tayang tak bisa diedit,
// sedangkan halaman situs dan notifikasi bisa dibetulkan, jadi keduanya tetap langsung.
//
//   data/video-tunggu.json   ditulis bot: kandidat video yang belum terbit + kode yang akan tampil
//   data/video-izin.json     ditulis sesi editor (langsung ke main): putusan per kode. Bot HANYA membaca;
//                            kalau bot ikut menulisnya, rebase `-X theirs` bisa membuang putusan terbaru.
//                            Bentuknya { game: { "roblox:<id>": { ok: [sidik], tahan: { sidik: "KODE" } } } }
//
// Yang disetujui adalah ISINYA, bukan gamenya: tiap putusan menunjuk sidik kode + hadiah + masa
// berlaku + kuota. Hadiahnya berubah sesudah disetujui → sidiknya beda → kodenya diperiksa lagi.
import { createHash } from "node:crypto";

export const UMUR_MS = 4 * 864e5; // kode yang tak kunjung diperiksa selama ini tak lagi dititipkan sebagai "kode baru"

const rapi = (s) => String(s ?? "").replace(/\s+/g, " ").trim();
const kecil = (s) => String(s).toLowerCase();

/** "roblox:grimwilds" / "mobile:nikke". Ruang ID Roblox dan mobile terpisah. */
export const kunciGame = (c) => `${c.platform === "ROBLOX" ? "roblox" : "mobile"}:${c.id}`;

/**
 * Sidik isi satu kode di video. `tungguRestart` sengaja tak ikut: catatannya dipasang dan dilepas
 * aturan bot sendiri, dan perubahannya tak perlu diperiksa ulang.
 */
export function sidik(k) {
  const t = Date.parse(k.endsAt ?? "");
  const isi = [String(k.code), rapi(k.reward), t ? new Date(t).toISOString().slice(0, 16) : "", k.kuota ? 1 : 0, Number(k.kuotaJumlah) || 0];
  return createHash("sha256").update(JSON.stringify(isi)).digest("hex").slice(0, 10);
}

/** Kode yang benar-benar dilihat penonton: kartu video + deskripsinya. */
export function kodeTampil(c) {
  const out = new Map();
  for (const k of [...(c.displayCodes ?? []), ...(c.descCodes ?? [])]) if (!out.has(k.code)) out.set(k.code, k);
  return [...out.values()];
}

/**
 * Pilah kandidat menurut putusan editor.
 *   lolos  = semua kode yang tampil sudah diputuskan; yang ditahan editor sudah dikeluarkan
 *   tunggu = ada kode yang belum diperiksa
 *   batal  = tak ada lagi yang layak divideokan sesudah kode yang ditahan dikeluarkan
 *
 * Kode yang ditahan tak pernah ditandai "sudah divideokan", jadi ia tak boleh menjadi alasan membuat
 * video, termasuk video semua-kode. 30 Des 2026: UPDATE2 (Roll Knights to Fight) ditahan, gamenya
 * terus dianggap perlu video, dan terbit 14 kali dalam satu run.
 * @param {(c: object, nc: object) => boolean} pemicu  kode baru ini belum pernah divideokan
 */
export function pilahIzin(kandidat, izin, pemicu = () => true) {
  const lolos = [], tunggu = [], batal = [];
  for (const c of kandidat) {
    const p = izin?.game?.[kunciGame(c)] ?? {}, ok = new Set(p.ok ?? []), tahan = new Set(Object.keys(p.tahan ?? {}));
    const kode = kodeTampil(c).map((k) => ({ k, s: sidik(k) }));
    if (kode.some(({ s }) => !ok.has(s) && !tahan.has(s))) { tunggu.push(c); continue; }
    const buang = new Set(kode.filter(({ s }) => tahan.has(s)).map(({ k }) => k.code));
    if (!buang.size) { (kode.length ? lolos : batal).push(c); continue; }
    const sisa = (L) => (L ?? []).filter((k) => !buang.has(k.code));
    const x = {
      ...c, newCodes: sisa(c.newCodes), displayCodes: sisa(c.displayCodes), descCodes: sisa(c.descCodes),
      activeCount: Math.max(sisa(c.displayCodes).length, (c.activeCount ?? 0) - buang.size),
      // Yang ditahan tak ikut ditandai "sudah divideokan": kalau datanya dibetulkan, ia masih bisa tampil.
      ...(c.allCodes ? { allCodes: c.allCodes.filter((k) => !buang.has(k)) } : {}),
    };
    const perlu = c.picu ? c.picu.some((k) => !buang.has(k)) // susulan (kodeSusulan)
      : x.allMode && x.allCodes ? x.allCodes.some((code) => pemicu(x, { code }))
      : x.allMode || x.newCodes.some((nc) => pemicu(x, nc));
    const layak = x.displayCodes.length > 0 && perlu;
    (layak ? lolos : batal).push(x);
  }
  return { lolos, tunggu, batal };
}

/**
 * Kandidat yang belum terbit → isi video-tunggu.json. `sejak` dipertahankan selama game-nya masih mengantre.
 * `bukti` (bukti-kode.mjs) menempel pada kode yang belum diputuskan saja.
 */
export function susunAntrean(kandidat, lama, izin, now = Date.now(), bukti = null) {
  const game = {};
  for (const c of kandidat) {
    const kunci = kunciGame(c), p = izin?.game?.[kunci] ?? {};
    if (game[kunci]) continue;
    const baru = new Set((c.newCodes ?? []).map((k) => k.code)), resmi = new Set(c.kodeResmi ?? []);
    game[kunci] = {
      nama: c.name, slug: c.slug, pemain: c.players ?? 0,
      jenis: c.backlog ? "susulan" : c.isPromo ? "promo" : c.allMode ? "semua" : "baru",
      sejak: lama?.game?.[kunci]?.sejak ?? new Date(now).toISOString(),
      kode: kodeTampil(c).map((k) => {
        const s = sidik(k), putusan = (p.ok ?? []).includes(s) ? "ok" : p.tahan?.[s] ? "tahan" : null;
        return {
          code: k.code, reward: k.reward || null, ...(k.endsAt ? { endsAt: k.endsAt } : {}), ...(k.kuota ? { kuota: k.kuota } : {}), ...(k.kuotaJumlah ? { kuotaJumlah: k.kuotaJumlah } : {}),
          ...(!c.allMode && baru.has(k.code) ? { baru: true } : {}), ...(resmi.has(k.code) ? { resmi: true } : {}), s,
          ...(putusan ? { putusan } : bukti ? { bukti: bukti(c.platform, c.id, k.code) } : {}),
        };
      }),
      // Dititipkan ke run berikutnya: new-codes.json cuma memuat kode baru run ini. Susulan dihitung ulang tiap run.
      ...(c.backlog || c.allMode ? {} : { titip: c.newCodes.map(({ titipan: _t, ...k }) => k) }),
    };
  }
  return { v: 1, game };
}

/**
 * Kode baru yang dititipkan run sebelumnya, untuk satu platform: [[id, kode[]]]. Yang masa berlakunya
 * sudah lewat dan yang terlalu lama menunggu dibuang.
 */
export function titipan(antrean, platform, now = Date.now()) {
  const awalan = platform === "ROBLOX" ? "roblox:" : "mobile:", out = [];
  for (const [kunci, g] of Object.entries(antrean?.game ?? {})) {
    if (!kunci.startsWith(awalan) || g.jenis !== "baru" || now - (Date.parse(g.sejak) || 0) > UMUR_MS) continue;
    const kode = (g.titip ?? []).filter((k) => !(Date.parse(k.endsAt ?? "") <= now)).map((k) => ({ ...k, titipan: true }));
    if (kode.length) out.push([kunci.slice(awalan.length), kode]);
  }
  return out;
}

/** Game Roblox bermode "semua kode" yang menunggu; sinyalnya (bulkGames) juga cuma ada di run impornya. */
export const titipanSemua = (antrean, now = Date.now()) => Object.entries(antrean?.game ?? {})
  .filter(([k, g]) => k.startsWith("roblox:") && g.jenis === "semua" && now - (Date.parse(g.sejak) || 0) <= UMUR_MS).map(([k]) => k.slice(7));

/** Kode promo Roblox yang menunggu (huruf kecil). */
export const titipanPromo = (antrean) => new Set((antrean?.game?.["roblox:roblox-promo"]?.titip ?? []).map((k) => kecil(k.code)));

/** Titipan mobile menurut data terkini: hanya kode yang masih aktif, dengan hadiah dan masa berlaku yang sekarang. */
export function segarkanMobile(kode, aktif) {
  const kunci = new Set(kode.map((k) => kecil(k.code)));
  return aktif.filter((c) => kunci.has(kecil(c.code)));
}

/**
 * Titipan Roblox yang ada di halaman gamenya melepas hadiah dan keterangan lamanya; samakanKode
 * (halaman-game.mjs) mengisinya lagi dari halaman. Tanpa ini hadiah atau tanggal yang sudah
 * dibetulkan di situs tetap tampil versi lamanya di video.
 */
export function segarkanRoblox(kode, hal) {
  return kode.map((k) => {
    if (!k.titipan) return k;
    const { titipan: _t, reward, endsAt, kuota, kuotaJumlah, kuotaSegera, tungguRestart, ...sisa } = k;
    return hal.cari(k.code) || (k.ejaan && hal.cari(k.ejaan)) ? { ...sisa, reward: "" } : { ...sisa, reward, ...(endsAt ? { endsAt } : {}), ...(kuota ? { kuota } : {}), ...(kuotaJumlah ? { kuotaJumlah } : {}), ...(kuotaSegera ? { kuotaSegera } : {}), ...(tungguRestart ? { tungguRestart } : {}) };
  });
}

/** Kode yang ditahan editor ("roblox:<id>" → Set huruf kecil), untuk video yang tak lewat antrean ini. */
export const kodeDitahan = (izin) => new Map(Object.entries(izin?.game ?? {}).map(([k, p]) => [k, new Set(Object.values(p.tahan ?? {}).map(kecil))]).filter(([, s]) => s.size));

/**
 * Terapkan putusan editor. Murni; melempar kalau ada yang tak cocok dengan antreannya, supaya salah
 * ketik tak pernah menjadi izin.
 * @param {Array<{game: string, ok?: string[]|"semua", tahan?: string[]}>} putusan  berisi KODE, bukan sidik
 */
export function terapkanPutusan(izin, antrean, putusan, now = Date.now()) {
  const game = structuredClone(izin?.game ?? {}), pada = new Date(now).toISOString(), hasil = { ok: 0, tahan: 0 };
  for (const p of putusan) {
    const g = antrean?.game?.[p.game];
    if (!g) throw new Error(`${p.game} tidak ada di antrean`);
    const tahan = p.tahan ?? [], semua = p.ok === "semua" ? g.kode.map((k) => k.code).filter((c) => !tahan.includes(c)) : p.ok ?? [];
    const lama = game[p.game] ?? {}, ok = new Set(lama.ok ?? []), t = { ...lama.tahan };
    for (const [daftar, tahanIni] of [[semua, false], [tahan, true]]) for (const kode of daftar) {
      if (!tahanIni && tahan.includes(kode)) throw new Error(`${p.game} ${kode}: disetujui dan ditahan sekaligus`);
      const k = g.kode.find((x) => x.code === kode);
      if (!k) throw new Error(`${p.game}: kode ${kode} tidak ada di antrean`);
      if (tahanIni) { ok.delete(k.s); t[k.s] = k.code; hasil.tahan++; } else { delete t[k.s]; ok.add(k.s); hasil.ok++; }
    }
    game[p.game] = { pada, ok: [...ok].slice(-60), tahan: Object.fromEntries(Object.entries(t).slice(-60)) };
  }
  return { izin: { v: 1, game: Object.fromEntries(Object.entries(game).sort(([a], [b]) => (a < b ? -1 : 1))) }, hasil };
}
