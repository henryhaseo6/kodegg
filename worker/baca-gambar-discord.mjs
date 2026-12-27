// Baca kode dari GAMBAR pengumuman Discord resmi (Des 2026) — job macOS.
//
// Sebagian developer menaruh kode hanya di banner (AFK Arena #gift-code).
// baca-discord.mjs menandai pengumuman semacam itu (`gambar` = jumlah gambar,
// `kanal` = channel feed). Skrip ini, di runner macOS (Apple Vision):
//   1. mengambil ulang pesannya lewat API bot (URL CDN Discord kedaluwarsa),
//   2. mengunduh gambarnya, membacanya dengan worker/ocr/baca-teks.swift dalam
//      beberapa varian,
//   3. memilih kode lewat src/discord-ocr.mjs (bentuk kode game + semua varian
//      sepakat + game jelas), lalu menulisnya ke catatan feed: `kode` (tampil di
//      situs lewat jalur Discord resmi biasa) dan `ocr` (jejak bacaan + ragu).
//      Pengumuman SATU kode tanpa hadiah: banner dibaca untuk hadiahnya saja
//      ("ADVANCED RECRUIT VOUCHER ×10 · …", semua varian harus sepakat).
//
//   node worker/baca-gambar-discord.mjs              → proses yang menunggu (butuh DISCORD_BOT_TOKEN)
//   node worker/baca-gambar-discord.mjs --cek        → output GitHub ada=1 bila ada yang menunggu
//   node worker/baca-gambar-discord.mjs --tempel <berkas>  → tempelkan hasil OCR di berkas itu
//                                                      ke feed sekarang (main bisa sudah maju)
//   node worker/baca-gambar-discord.mjs --uji        → swa-uji OCR (gambar sintetis)
//   node worker/baca-gambar-discord.mjs --file a.png [b.jpg …] --game afka   → coba lokal
//
// Output GitHub (bila GITHUB_OUTPUT ada): ada=0|1 (--cek), baru=0|1 (ada kode
// dari gambar yang belum aktif di data kita → update-codes dijalankan ulang).
// Tak pernah menggagalkan run kecuali --uji.
import { execFile } from "node:child_process";
import { appendFile, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { ambilSatuPesan, asalPesan, gambarPesan, teksPesan, UA_DISCORD } from "./src/sources/discord.mjs";
import { PETA_SERVER, keluargaGame } from "./src/discord-sumber.mjs";
import { tanggalBerlaku } from "./src/discord-kode.mjs";
import { bahasaTeks, BAHASA_SITUS } from "./src/discord-bahasa.mjs";
import { modeDisebut, modeKanal, modeLabel } from "./src/discord-mode.mjs";
import { bentukKode, kodeBedaGambar, kodeDariGambar, hadiahDariGambar, infoGambar, kodeDiGambar, VERSI_OCR } from "./src/discord-ocr.mjs";
import { bacaRoblox } from "./src/roblox-store.mjs";
import { kodeKita } from "./baca-discord.mjs";
import { tempelOcr } from "./src/gabung-ocr.mjs";

const jalankan = promisify(execFile);
const HERE = dirname(fileURLToPath(import.meta.url));
const DATA = resolve(HERE, "data");
const FEED = resolve(DATA, "discord-feed.json");
const SWIFT = resolve(HERE, "ocr", "baca-teks.swift");
const MAKS_PESAN = 6; // per run
const MAKS_COBA = 3;
const MAKS_UMUR_MS = 7 * 864e5;
const MAKS_BYTE = 15 * 1024 * 1024;

const output = async (kunci, nilai) => {
  if (process.env.GITHUB_OUTPUT) await appendFile(process.env.GITHUB_OUTPUT, `${kunci}=${nilai}\n`);
  console.log(`${kunci}=${nilai}`);
};
const baca = async (p, awal) => {
  try {
    return JSON.parse(await readFile(p, "utf8"));
  } catch {
    return awal;
  }
};

/** Catatan feed yang gambarnya menunggu dibaca. Murni. */
export function menunggu(pesan, now = Date.now()) {
  return (pesan ?? []).filter(
    // Juga yang sudah dibaca dengan cara LAMA (VERSI_OCR naik) → dibaca ulang.
    (p) => p.gambar > 0 && p.kanal && (!p.ocr?.selesai || (p.ocr.versi ?? 1) < VERSI_OCR) && (p.ocr?.coba ?? 0) < MAKS_COBA && now - (Date.parse(p.waktu ?? "") || 0) <= MAKS_UMUR_MS,
  );
}

/** Kode tercatat per game, ejaan asli (mobile + Roblox, aktif + arsip). */
async function kodePerGame() {
  const per = new Map();
  const catat = (c) => {
    if (!c?.game || typeof c.code !== "string") return;
    (per.get(c.game) ?? per.set(c.game, []).get(c.game)).push(c.code);
  };
  const mobile = await baca(resolve(DATA, "codes.json"), {});
  for (const c of [...(mobile.active ?? []), ...(mobile.archive ?? [])]) catat(c);
  try {
    const rb = bacaRoblox(DATA);
    for (const c of [...(rb.active ?? []), ...(rb.archive ?? [])]) catat(c);
  } catch {
    /* tanpa data Roblox → game Roblox tak punya pola, hasil OCR-nya jadi ragu */
  }
  return per;
}

/** Kompilasi pembaca OCR (Swift) sekali per run. */
async function siapkanOcr(dir) {
  const bin = join(dir, "baca-teks");
  await jalankan("swiftc", ["-O", SWIFT, "-o", bin], { maxBuffer: 8 << 20 });
  return bin;
}

async function ocr(bin, files) {
  const { stdout } = await jalankan(bin, files, { maxBuffer: 64 << 20 }).catch((e) => ({ stdout: e.stdout ?? "" }));
  return stdout.trim().split("\n").filter(Boolean).map((l) => JSON.parse(l));
}

async function unduh(url, dir, i) {
  const res = await fetch(url, { headers: { "User-Agent": UA_DISCORD } });
  if (!res.ok) throw new Error(`unduh gambar HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length > MAKS_BYTE) throw new Error(`gambar terlalu besar (${buf.length} B)`);
  const ext = (res.headers.get("content-type") ?? "").match(/image\/(png|jpe?g|webp|gif)/)?.[1] ?? "png";
  const f = join(dir, `g${i}.${ext.replace("jpeg", "jpg")}`);
  await writeFile(f, buf);
  return f;
}

/**
 * Kode dari hasil OCR satu pesan — game, pola & aturan server ber-mode. Murni.
 * @param {object} p      catatan feed (game)
 * @param {object} info   { mode, kanalGame, teks, bawaan }
 */
export function pilihKode(hasilOcr, p, { mode = null, kanalGame = null, teks = "", asal = "", bawaan = null, kodeGame = new Map() } = {}) {
  const keluarga = keluargaGame(p.game);
  const dikenal = keluarga.flatMap((g) => kodeGame.get(g) ?? []);
  const disebut = mode ? modeDisebut(teks, mode) : [];
  // Gambar tanpa label: channel ber-mode → game channel; teks menyebut satu mode
  // → mode itu; tak menyebut mode → game bawaan server; menyebut beberapa → tak jelas.
  const gameLain = kanalGame ?? (!mode ? p.game : disebut.length === 1 ? disebut[0] : disebut.length === 0 ? (bawaan ?? p.game) : null);
  return kodeDariGambar(hasilOcr, {
    bentuk: bentukKode(dikenal),
    modeLabel: mode ? (k) => modeLabel(k, mode) : null,
    gameLain,
    dikenal,
    diTeks: kodeDiGambar(teks, asal),
  });
}

/**
 * Pasang hadiah hasil OCR ke kode pengumuman — hanya bila pengumuman itu berisi
 * SATU kode yang belum punya hadiah (banner = hadiah kode itu). Murni.
 */
export function pasangHadiah(kode, hadiah) {
  if (!hadiah || (kode ?? []).length !== 1 || kode[0].reward) return kode ?? [];
  return [{ ...kode[0], reward: hadiah, hadiahDariGambar: true }];
}

/** Masa berlaku dari gambar → kode yang belum punya (bukan kode permanen). Murni. */
export function pasangBerlaku(kode, endsAt) {
  if (!endsAt || !(kode ?? []).length || kode.some((k) => k.endsAt)) return kode ?? [];
  return kode.map((k) => (k.permanen ? k : { ...k, endsAt, berlakuDariGambar: true }));
}

/**
 * Perlu menjalankan ulang bot? Hanya bila ada kode yang datang DARI GAMBAR dan belum aktif
 * di data kita (mobile maupun Roblox); kode dari teks sudah diurus run yang membacanya. Murni.
 */
export const adaKodeBaru = (kode, game, kita) => (kode ?? []).some((k) => k.dariGambar && kita?.get(k.game ?? game)?.get(String(k.code).toLowerCase()) !== "aktif");

async function prosesSatu(p, { token, bin, dir, kodeGame, now }) {
  const m = await ambilSatuPesan({ token, channel: p.kanal, id: p.id });
  // kotak-masuk: gamenya sudah ditentukan saat dibaca, dan nama pengirimnya bukan nama channel.
  if (p.masuk) {
    delete m.author;
    m.timestamp = p.waktu;
    m.masuk = { asal: { game: p.game, mode: p.game ? null : PETA_SERVER.get(p.url?.match(/channels\/(\d+)\//)?.[1])?.mode ?? null } };
  }
  const url = gambarPesan(m);
  if (!url.length) return { selesai: true, gambar: 0, kode: [], ragu: [] };
  const files = [];
  for (const [i, u] of url.entries()) files.push(await unduh(u, dir, `${p.id}-${i}`));
  const hasil = await ocr(bin, files);
  if (!hasil.length || hasil.every((h) => h.galat)) throw new Error(`OCR gagal: ${hasil.map((h) => h.galat).join("; ") || "tanpa keluaran"}`);
  // Jejak bacaan (varian pertama) untuk diperiksa manusia bila hasilnya ragu.
  const jejak = hasil.flatMap((h) => (h.varian?.[0]?.baris ?? []).map((b) => b.teks)).slice(0, 40);
  const asal = asalPesan(m, PETA_SERVER);
  const teks = teksPesan(m), kanal = m.author?.username ?? "";
  // Hadiah di gambar hanya dari pengumuman berbahasa situs (ID/EN).
  const hadiah = BAHASA_SITUS.has(bahasaTeks(teks, kanal)) ? hadiahDariGambar(hasil) : null;
  const waktuPesan = m.timestamp ?? p.waktu;
  // Kode sudah ada di teks → gambar dibaca untuk HADIAH, masa berlaku & kuotanya.
  const dariTeks = (p.kode ?? []).filter((k) => !k.dariGambar);
  if (dariTeks.length) {
    const info = infoGambar(hasil, { waktu: waktuPesan, kode: dariTeks.map((k) => k.code) });
    const beda = dariTeks.length === 1 ? kodeBedaGambar(hasil, dariTeks[0].code) : null;
    const ragu = beda ? [{ teks: beda, calon: beda, alasan: `di teks pengumumannya tertulis ${dariTeks[0].code}, jadi salah satunya salah ketik` }] : [];
    return { selesai: true, gambar: url.length, kode: pasangBerlaku(pasangHadiah(dariTeks, hadiah), info.endsAt), kuota: p.kuota ? null : info.kuota, ragu, hadiah, jejak, waktu: new Date(now).toISOString() };
  }
  const r = pilihKode(hasil, p, {
    mode: asal?.mode ?? null,
    kanalGame: asal?.mode ? modeKanal(kanal, asal.mode) : null,
    teks,
    asal: kanal,
    bawaan: asal?.game ?? null,
    kodeGame,
  });
  const info = infoGambar(hasil, { waktu: waktuPesan, kode: r.kode.map((k) => k.code) });
  const endsAt = tanggalBerlaku(teks, waktuPesan, kanal) ?? info.endsAt;
  return {
    selesai: true,
    gambar: url.length,
    kode: pasangHadiah(r.kode.map((k) => ({ code: k.code, reward: null, endsAt, dariGambar: true, ...(k.game !== p.game ? { game: k.game } : {}) })), hadiah),
    ragu: r.ragu,
    endsAt,
    kuota: p.kuota ? null : info.kuota,
    ...(r.tanpaKode ? { tanpaKode: true } : {}),
    hadiah,
    jejak,
    waktu: new Date(now).toISOString(),
  };
}

async function main() {
  const arg = process.argv.slice(2);
  if (arg[0] === "--cek") {
    const feed = await baca(FEED, { pesan: [] });
    const n = menunggu(feed.pesan).length;
    if (n) console.log(`${n} pengumuman Discord menunggu dibaca dari gambar`);
    await output("ada", n ? 1 : 0);
    return;
  }
  if (arg[0] === "--tempel") {
    const { feed, jumlah } = tempelOcr(await baca(FEED, { pesan: [] }), await baca(arg[1], { pesan: [] }));
    if (jumlah) await writeFile(FEED, JSON.stringify(feed, null, 1) + "\n");
    console.log(`hasil baca gambar ditempelkan ke ${jumlah} pengumuman`);
    return;
  }
  const dir = await mkdtemp(join(tmpdir(), "kodegg-ocr-"));
  try {
    if (arg[0] === "--uji") {
      const bin = await siapkanOcr(dir);
      const { stdout } = await jalankan(bin, ["--uji"]);
      console.log(stdout.trim());
      console.log("✓ OCR Apple Vision siap di mesin ini");
      return;
    }
    if (arg[0] === "--file") {
      const files = arg.slice(1).filter((x, i, a) => !x.startsWith("--") && a[i - 1] !== "--game");
      const game = arg[arg.indexOf("--game") + 1] ?? null;
      const bin = await siapkanOcr(dir);
      const hasil = await ocr(bin, files.map((f) => resolve(f)));
      const s = [...PETA_SERVER.values()].find((x) => x.game === game || x.mode?.some((m) => m.game === game));
      const r = pilihKode(hasil, { game }, { mode: s?.mode ?? null, bawaan: s?.game ?? game, kodeGame: await kodePerGame() });
      console.log(JSON.stringify({ ...r, hadiah: hadiahDariGambar(hasil), ...infoGambar(hasil, { waktu: new Date().toISOString(), kode: r.kode.map((k) => k.code) }) }, null, 1));
      return;
    }
    const token = process.env.DISCORD_BOT_TOKEN;
    if (!token) {
      console.log("DISCORD_BOT_TOKEN belum di-set — lewati.");
      await output("baru", 0);
      return;
    }
    const feed = await baca(FEED, null);
    const antre = menunggu(feed?.pesan).slice(0, MAKS_PESAN);
    if (!antre.length) {
      console.log("Tak ada gambar pengumuman yang menunggu.");
      await output("baru", 0);
      return;
    }
    const bin = await siapkanOcr(dir);
    const kodeGame = await kodePerGame();
    const kita = await kodeKita();
    let baru = 0;
    for (const p of antre) {
      try {
        const h = await prosesSatu(p, { token, bin, dir, kodeGame, now: Date.now() });
        p.kode = h.kode;
        // Kuota yang hanya tertulis di gambar ("先着5,000名様").
        if (h.kuota?.tingkat) { p.kuota = h.kuota.tingkat; if (h.kuota.jumlah) p.kuotaJumlah = h.kuota.jumlah; if (h.kuota.segera) p.kuotaSegera = true; }
        p.ocr = { selesai: true, versi: VERSI_OCR, ...(h.endsAt ? { endsAt: h.endsAt } : {}), ...(h.tanpaKode ? { tanpaKode: true } : {}), waktu: h.waktu ?? new Date().toISOString(), gambar: h.gambar, ...(h.hadiah ? { hadiah: h.hadiah } : {}), ...(h.ragu.length ? { ragu: h.ragu } : {}), ...(h.jejak?.length ? { jejak: h.jejak } : {}) };
        const berhadiah = h.kode.filter((k) => k.hadiahDariGambar);
        if (berhadiah.length) console.log(`::notice title=Hadiah dari gambar Discord::${p.server ?? p.game} ${berhadiah[0].code}: ${berhadiah[0].reward}`);
        const daftar = h.kode.map((k) => `${k.game ?? p.game}:${k.code}`);
        console.log(`✓ ${p.server ?? p.game} (${p.id}): ${daftar.length ? daftar.join(", ") : "tak ada kode lolos"}${h.ragu.length ? ` · ragu: ${h.ragu.map((r) => `${r.teks ?? "-"} (${r.alasan})`).join(", ")}` : ""}`);
        if (daftar.length) console.log(`::notice title=Kode dari gambar Discord::${p.server ?? p.game}: ${daftar.join(", ")}`);
        for (const r of h.ragu) console.log(`::notice title=Kode gambar Discord ragu::${p.server ?? p.game}: ${r.teks ?? "-"} — ${r.alasan}`);
        if (adaKodeBaru(h.kode, p.game, kita)) baru = 1;
      } catch (e) {
        // Baca ULANG yang gagal (gambar dihapus): hasil lama dipertahankan.
        if (p.ocr?.selesai) { p.ocr.versi = VERSI_OCR; console.log(`baca ulang gagal, hasil lama dipakai: ${p.server ?? p.game} (${p.id}) ${e.message ?? e}`); continue; }
        const coba = (p.ocr?.coba ?? 0) + 1;
        p.ocr = { selesai: false, coba, galat: String(e.message ?? e).slice(0, 200) };
        console.log(`::warning title=OCR gambar Discord gagal::${p.server ?? p.game} (${p.id}) percobaan ${coba}/${MAKS_COBA}: ${p.ocr.galat}`);
      }
    }
    await writeFile(FEED, JSON.stringify(feed, null, 1) + "\n");
    await output("baru", baru);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch(async (e) => {
    console.log(`::warning title=Baca gambar Discord gagal::${e.message ?? e}`);
    if (process.argv[2] === "--uji") process.exit(1);
  });
}
