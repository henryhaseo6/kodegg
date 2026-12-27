// STOK GAMBAR RESMI (27 Des 2026, ide pemilik situs): gambar di pengumuman developer (Follow dan Forward) disimpan utuh,
// supaya nanti bisa dipakai lagi atau dipotong menjadi banner. Tautan gambar Discord mati ±24 jam; pesannya dibaca ulang di
// sini, jadi tautannya selalu segar.
//   node worker/stok-gambar.mjs <folder stok>     (butuh DISCORD_BOT_TOKEN & DISCORD_FEED_CHANNEL)
//   node worker/stok-gambar.mjs <folder stok> --uji   → cuma menghitung, tanpa mengunduh
//
// <folder stok> = checkout cabang `gambar` di repo PRIVAT kodegg-arsip:
//   <game>/<tanggal>-<ID pesan>-<n>.<ext>    ukuran aslinya, disimpan sebagai WebP bila lebih kecil (rata-rata 1,1 MB per gambar tanpa ini)
//   indeks.jsonl    satu baris per gambar { f, game, platform, w, url, lebar, tinggi, b, sha (berkas asli), ket }
//   posisi.json     { <ID channel>: <ID pesan terakhir yang sudah dibaca> }
// Gambar event bisa memuat karakter kolaborasi berlisensi pihak ketiga: menyimpannya di sini bukan izin memasangnya di situs.
// Log Actions repo ini publik: yang dicetak cuma jumlah, tak pernah isi pesannya.
import { createHash } from "node:crypto";
import { appendFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { ambilPesan, channelFeed, idWaktu, kartuRoblox, teksPesan, UA_DISCORD } from "./src/sources/discord.mjs";
import { catatPesan } from "./baca-discord.mjs";
import { BAHASA_SITUS, bahasaTeks } from "./src/discord-bahasa.mjs";
import { dariFollow } from "./src/kotak-masuk.mjs";
import { NAMA_UPDATE } from "./src/update-resmi.mjs";

const DATA = process.env.KODEGG_DATA ?? resolve(dirname(fileURLToPath(import.meta.url)), "data");
const MULAI = Date.parse("2026-12-16T00:00:00Z"); // bot Discord mulai jalan
const MAKS_BYTE = 15e6, MAKS_GAMBAR = 400, MAKS_TOTAL = 500e6; // per run; sisanya dilanjutkan run berikutnya
const MIN_LEBAR = 480, MIN_TINGGI = 240; // di bawah ini ikon, avatar, atau emoji
const JENIS = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
const ASAL = /^(?:cdn\.discordapp\.com|media\.discordapp\.net|images-ext-\d+\.discordapp\.net|pbs\.twimg\.com)$/;

/** Alamat yang boleh diunduh: server gambar Discord dan X. Gambar X diminta dalam ukuran aslinya. */
export function alamat(url, proxy = null) {
  for (const x of [url, proxy]) {
    let u;
    try { u = new URL(x); } catch { continue; }
    if (u.protocol !== "https:" || !ASAL.test(u.hostname)) continue;
    const m = u.hostname === "pbs.twimg.com" ? /^\/media\/([\w-]+)(?:\.(\w+))?/.exec(u.pathname) : null;
    return m ? `https://pbs.twimg.com/media/${m[1]}?format=${m[2] ?? u.searchParams.get("format") ?? "jpg"}&name=orig` : u.href;
  }
  return null;
}

/** Gambar diam sebuah pesan yang layak disimpan. Kartu tautan game, GIF, dan gambar kecil dilewati. Murni. */
export function gambarStok(m) {
  const out = [];
  const tambah = (g, jenis = null) => {
    if (!g?.url || (jenis && !JENIS[jenis]) || /\.gif(?:\?|$)/i.test(g.url)) return;
    if ((g.width && g.width < MIN_LEBAR) || (g.height && g.height < MIN_TINGGI)) return;
    const url = alamat(g.url, g.proxy_url);
    if (url && !out.some((x) => x.url === url)) out.push({ url, lebar: g.width ?? null, tinggi: g.height ?? null });
  };
  const komponen = (d) => (d ?? []).flatMap((k) => (k ? [k, ...komponen(k.components)] : []));
  for (const x of [m, ...(m?.message_snapshots ?? []).map((s) => s?.message)]) {
    for (const a of x?.attachments ?? []) if (/^image\//.test(a.content_type ?? "")) tambah(a, a.content_type.split(";")[0]);
    for (const e of x?.embeds ?? []) if (!kartuRoblox(e)) tambah(e.image ?? (e.type === "image" ? e.thumbnail : null));
    for (const k of komponen(x?.components)) for (const i of k.items ?? []) tambah(i.media, i.media?.content_type ?? null);
  }
  return out;
}

/** Jenis gambar dari isinya, bukan dari nama atau header-nya. */
export function jenisIsi(b) {
  if (b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "jpg";
  if (b.length > 8 && b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "png";
  if (b.length > 12 && b.toString("latin1", 0, 4) === "RIFF" && b.toString("latin1", 8, 12) === "WEBP") return "webp";
  return null;
}

// Akun khusus satu bahasa ("**WW_DE_Official** hat einen neuen Tweet"): posternya sama dengan versi Inggrisnya, cuma tulisannya beda.
const NAMA_AKUN = /\*\*(\w+)\*\*|(?:x|\w*twitter)\.com\/(\w+)\/status/;

// Developernya cuma menulis dalam bahasanya sendiri (Thailand), jadi tak ada versi Inggris yang menggantikannya.
const SATU_BAHASA = new Set(["native-southerner"]);

/** Pengumuman berbahasa yang tak dipakai situs. Murni. */
export function bahasaLain(teks) {
  const akun = NAMA_AKUN.exec(teks), nama = akun?.[1] ?? akun?.[2];
  return (!!nama && /_(?:DE|FR|ES|BR|PT|IT|RU|TR|PL|VN|TH|KR|JP|CN|TW)(?:_|$)|(?:[a-z])(?:DE|FR|ES|BR|PT|TH|KR|JP|CN|TW)$/.test(nama)) || !BAHASA_SITUS.has(bahasaTeks(teks) ?? "en");
}

/** WebP kualitas tinggi dalam ukuran aslinya; berkas aslinya dipertahankan kalau WebP-nya tak lebih kecil. */
export async function hemat(b, ext, sharp) {
  if (!sharp || ext === "webp") return { b, ext };
  try {
    const w = await sharp(b).webp({ quality: 92 }).toBuffer();
    return w.length < b.length ? { b: w, ext: "webp" } : { b, ext };
  } catch { return { b, ext }; }
}

/**
 * Pesan yang diambil gambarnya: pengumuman resmi yang gamenya dikenal. Tempelan pemilik situs (bisa memuat nama pemain),
 * server komunitas, dan pengumuman yang sudah ditarik developernya tidak. Murni.
 * @param {Map<string, object>} feed  id pesan → catatan discord-feed.json
 */
export function pilihPesan(m, feed, catat = (x) => catatPesan(x, new Map())) {
  if (!m || m.type === 12) return null;
  const p = feed.get(m.id) ?? (dariFollow(m) ? catat(m) : null);
  if (!p?.game || p.jenis === "follow" || p.dihapus || p.komunitas || p.masuk === "tempel") return null;
  return p;
}

async function unduh(url, fetchImpl) {
  const res = await fetchImpl(url, { headers: { "User-Agent": UA_DISCORD }, redirect: "error", signal: AbortSignal.timeout(30000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  if (Number(res.headers.get("content-length") ?? 0) > MAKS_BYTE) return null;
  const b = Buffer.from(await res.arrayBuffer());
  return b.length <= MAKS_BYTE ? b : null;
}

const baca = async (f, awal) => { try { return await readFile(f, "utf8"); } catch (e) { if (e.code === "ENOENT") return awal; throw e; } };

/** @param {{id: string, pesan: object[]}[]} o.channel  pesan tiap channel, urut lama → baru */
export async function simpan(dir, { channel, feed, posisi = {}, uji = false, sharp = null, fetchImpl = fetch }) {
  const indeks = (await baca(join(dir, "indeks.jsonl"), "")).split("\n").filter(Boolean).map((x) => JSON.parse(x));
  const sha = new Set(indeks.map((x) => x.sha)), ada = new Set(indeks.map((x) => x.f.split("/").pop().replace(/\.\w+$/, "")));
  const pemilik = new Map(indeks.filter((x) => x.url).map((x) => [x.url, x.f.split("-").at(-2)])); // pengumuman → ID pesan yang gambarnya disimpan
  const r = { baru: 0, kembar: 0, gagal: 0, byte: 0, game: new Set(), penuh: false, posisi: { ...posisi } };
  for (const c of channel) {
    let tertahan = false; // posisi channel berhenti sebelum pesan yang harus dicoba lagi
    for (const m of c.pesan) {
      const p = pilihPesan(m, feed);
      // Pengumuman yang sama datang dua kali (Follow dan Forward).
      const g = p && (pemilik.get(p.url) ?? m.id) === m.id && (SATU_BAHASA.has(p.game) || !bahasaLain(teksPesan(m))) ? gambarStok(m) : [];
      const umur = Date.now() - Date.parse(m.timestamp ?? 0);
      // Forward yang belum dicatat bot per jam: gamenya belum diketahui, tunggu run berikutnya.
      if (!p && umur < 864e5 && m.type !== 12 && !dariFollow(m) && !feed.has(m.id)) tertahan = true;
      if (g.length && (r.baru >= MAKS_GAMBAR || r.byte >= MAKS_TOTAL)) { r.penuh = true; break; }
      let gagal = false;
      for (const [i, x] of g.entries()) {
        if (uji) { r.baru++; r.game.add(p.game); continue; }
        const hari = String(p.waktu ?? m.timestamp).slice(0, 10), nama = `${hari}-${m.id}-${i + 1}`;
        if (ada.has(nama)) continue;
        let b;
        try { b = await unduh(x.url, fetchImpl); } catch { r.gagal++; gagal = true; continue; }
        const jenis = b && jenisIsi(b);
        if (!jenis) continue;
        const s = createHash("sha256").update(b).digest("hex");
        if (sha.has(s)) { r.kembar++; continue; }
        const h = await hemat(b, jenis, sharp), f = `${p.game}/${nama}.${h.ext}`;
        await mkdir(join(dir, p.game), { recursive: true });
        await writeFile(join(dir, f), h.b);
        await appendFile(join(dir, "indeks.jsonl"), JSON.stringify({ f, game: p.game, platform: p.platform, w: p.waktu ?? m.timestamp, url: p.url ?? null, lebar: x.lebar, tinggi: x.tinggi, b: h.b.length, sha: s, ket: teksPesan(m).replace(/\s+/g, " ").trim().slice(0, 160) }) + "\n");
        sha.add(s); ada.add(nama); r.baru++; r.byte += h.b.length; r.game.add(p.game);
      }
      // Yang gagal paling lama dicoba selama 2 hari; sesudah itu dilewati supaya channelnya tak macet.
      if (gagal && umur < 2 * 864e5) tertahan = true;
      if (g.length && p.url) pemilik.set(p.url, m.id);
      if (!tertahan) r.posisi[c.id] = m.id;
    }
    if (r.penuh) break;
  }
  if (!uji) await writeFile(join(dir, "posisi.json"), JSON.stringify(r.posisi, null, 1) + "\n");
  return r;
}

async function main() {
  const dir = process.argv[2], token = process.env.DISCORD_BOT_TOKEN, utama = process.env.DISCORD_FEED_CHANNEL;
  if (!dir || !token || !utama) { console.log("Stok gambar: folder atau kunci Discord belum ada, dilewati."); return; }
  const posisi = JSON.parse(await baca(join(dir, "posisi.json"), "{}"));
  const feed = new Map(JSON.parse(await readFile(resolve(DATA, "discord-feed.json"), "utf8")).pesan.map((p) => [p.id, p]));
  const daftar = [...new Set([...(await channelFeed({ token, channel: utama })), ...(await channelFeed({ token, channel: utama, nama: NAMA_UPDATE }))])];
  const channel = [];
  for (const id of daftar) {
    try { channel.push({ id, pesan: await ambilPesan({ token, channel: id, after: posisi[id] ?? idWaktu(MULAI), maksHalaman: 40 }) }); }
    catch (e) { console.log(`::warning title=Stok gambar::satu channel tak terbaca (${e.status ?? "?"})`); }
  }
  const sharp = await import("sharp").then((x) => x.default).catch(() => { console.log("::warning title=Stok gambar::sharp tak terpasang, gambar disimpan apa adanya"); return null; });
  const r = await simpan(dir, { channel, feed, posisi, sharp, uji: process.argv.includes("--uji") });
  console.log(`Stok gambar: +${r.baru} gambar (${(r.byte / 1e6).toFixed(1)} MB) dari ${r.game.size} game, ${r.kembar} kembar, ${r.gagal} gagal diunduh${r.penuh ? ", sisanya run berikutnya" : ""}`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  main().catch((e) => { console.log(`::error title=Stok gambar gagal::${String(e.message ?? e).slice(0, 200)}`); process.exitCode = 1; });
}
