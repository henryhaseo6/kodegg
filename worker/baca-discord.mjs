// Baca pengumuman resmi game dari channel feed Discord KodeGG → data/discord-feed.json.
// Lihat src/sources/discord.mjs untuk cara kerjanya (Follow channel pengumuman).
//
// Butuh (GitHub Actions): secret DISCORD_BOT_TOKEN dan variable/secret
// DISCORD_FEED_CHANNEL (ID channel feed di server KodeGG). Tanpa keduanya →
// dilewati diam-diam. Tak pernah menggagalkan run.
//
// JALUR CEPAT (`--cek`, 17 Des 2026): workflow discord-cepat.yml menjalankan ini
// tiap 10 menit (dipicu Cron Worker Cloudflare). Logikanya SAMA (channel, lastIds,
// parser, pengaman), tapi TAK menulis apa pun — hanya memutuskan apakah ada kode
// baru / gambar untuk OCR / kode ragu. Bila ada → workflow memicu run bot lengkap
// (update-codes) sekarang juga, yang men-deploy karena ada kode baru. Tanpa itu,
// pengumuman yang terbit tepat sesudah run per jam menunggu hampir sejam.
//
// Tahap PENGUMPULAN: tiap pengumuman dicatat dengan kandidat kodenya, ditandai
// "aktif"/"arsip" (sudah kita punya) atau "baru" (belum ada di data kita).
// Belum ada yang dikirim ke situs.
import { readFile, writeFile, appendFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { ambilPesan, channelFeed, pemilikServer, teksPesan, kandidatKode, asalPesan, gambarPesan, asalDihapus, idWaktu } from "./src/sources/discord.mjs";
import { KANAL_ASAL, PETA_SERVER } from "./src/discord-sumber.mjs";
import { UMUR_MAKS_HARI } from "./src/sources/discord-resmi.mjs";
import { kembaranTanpaSeru } from "./src/seru-ganda.mjs";
import { kodeDariPengumuman, kodeTunggal, tingkatKuota, infoKuota, wilayahTeks, giftCardRoblox, KODE_MAKS } from "./src/discord-kode.mjs";
import { BAHASA_SITUS } from "./src/discord-bahasa.mjs";
import { modeKanal, gameKodeTeks } from "./src/discord-mode.mjs";
import { bacaRoblox } from "./src/roblox-store.mjs";
import { gabungTeks, susunTeks } from "./src/discord-teks.mjs";
import { pangkasFeed } from "./src/feed-simpan.mjs";
import { bandingkan } from "./src/kode-ai.mjs";
import { pesanManual } from "./src/pengumuman-manual.mjs";
import { sidik } from "./src/update-resmi.mjs";
import { dariFollow, ditarik, gantikanForward, lengkapiBerkas, petaNama, rapikanKotak, tanpaIsi } from "./src/kotak-masuk.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const DATA = resolve(HERE, "data");
const OUT = resolve(DATA, "discord-feed.json");
const TEKS = resolve(DATA, "discord-teks.json"); // teks LENGKAP tiap pengumuman, untuk pemeriksaan
// Naikkan bila cara membaca TEKS berubah: run lengkap berikutnya membaca ulang semua
// pengumuman BACA_ULANG_VERSI_HARI terakhir dari Discord (cuplikan di feed cuma 280 huruf).
export const VERSI_BACA = 2;
const BACA_ULANG_VERSI_HARI = 14;
// Tiap run lengkap juga membaca ulang yang terakhir N hari: developer mengedit kode yang
// salah ketik atau menghapus pengumuman yang keliru, dan Discord ikut mengubah salinannya.
const BACA_ULANG_HARI = 3;

const baca = async (p, awal) => {
  try {
    return JSON.parse(await readFile(p, "utf8"));
  } catch {
    return awal;
  }
};

/** game → Map(kode huruf kecil → "aktif" | "arsip") dari data mobile & Roblox. */
export async function kodeKita(data = DATA) {
  const peta = new Map();
  peta.arsipPada = new Map(); // "game:kode" → ms masuk arsip (kode yang diumumkan lagi sesudahnya, lihat kodeNyasar)
  const catat = (c, status) => {
    if (!c?.game || typeof c.code !== "string") return;
    const m = peta.get(c.game) ?? new Map();
    const k = c.code.toLowerCase();
    if (m.get(k) !== "aktif") m.set(k, status);
    if (status === "arsip") peta.arsipPada.set(`${c.game}:${k}`, Date.parse(c.expiredAt ?? "") || 0);
    peta.set(c.game, m);
  };
  const mobile = await baca(resolve(data, "codes.json"), { active: [], archive: [] });
  for (const c of mobile.active ?? []) catat(c, "aktif");
  for (const c of mobile.archive ?? []) catat(c, "arsip");
  peta.nama = petaNama(); // nama game di kotak-masuk
  try {
    const rb = bacaRoblox(data);
    peta.nama = petaNama(rb.games ?? {});
    // Kode yang baru dicatat situs editorial (CEK DULU, kode-editorial.mjs) belum dianggap dikenal: pengumuman
    // developernya tetap berita baru, supaya situs langsung dideploy dan labelnya hilang.
    for (const c of rb.active ?? []) if (!c.editorial) catat(c, "aktif");
    for (const c of rb.archive ?? []) catat(c, "arsip");
    // Place ID tiap game Roblox — penanda pengumuman yang menautkan game LAIN.
    peta.tempat = new Map(Object.entries(rb.games ?? {}).map(([id, g]) => [id, new Set([g.rootPlaceId, g.placeId].filter(Boolean).map(String))]));
  } catch {
    /* data Roblox tak terbaca → kandidat Roblox semua tampak "baru"; cuma laporan */
  }
  return peta;
}

/**
 * Kode yang sudah kita punya per game, termasuk yang dimasukkan tangan (pembanding AI: src/kode-ai.mjs).
 * Entri tangan yang umurnya lewat batas tampil tak dihitung: kalau developer mengumumkan kodenya lagi, pengumuman baru
 * itulah yang menampilkannya (DISCORD, Build an Army!: entri 28 Nov, diumumkan ulang 31 Des 2026, sempat terbuang).
 */
export function kenalSemua(kita, manual = pesanManual(), now = Date.now()) {
  const m = new Map([...kita].map(([g, k]) => [g, new Map(k)]));
  for (const p of manual) for (const k of p.kode ?? []) {
    const lama = now - Date.parse(p.waktu ?? "") > UMUR_MAKS_HARI * 864e5;
    if (lama && !p.mati && !p.masihAktif && !k.permanen && !(Date.parse(k.endsAt ?? "") > now)) continue;
    const g = k.game ?? p.game, x = String(k.code).toLowerCase();
    if (!m.has(g)) m.set(g, new Map());
    if (!m.get(g).has(x)) m.get(g).set(x, "manual");
  }
  return m;
}

/** ID channel ASAL (server developer) dari tautan pesan feed. */
export const kanalAsal = (p) => p?.url?.match(/channels\/\d+\/(\d+)\//)?.[1] ?? null;

// Pesan pengantar boleh memayungi kode di pesan berikutnya selama ini.
const JEDA_PENGANTAR_MS = 6 * 3600e3;

/**
 * Ubah pesan mentah jadi catatan feed. Murni, supaya mudah dites.
 * `sebelumnya` = catatan pesan sebelumnya dari channel ASAL yang sama (untuk
 * kode yang dikirim tersendiri sesudah pesan pengantar, lihat kodeTunggal).
 */
export function catatPesan(m, kita, { sebelumnya = null } = {}) {
  // Pesan sistem "X has added <server> #<channel> to this channel" (type 12):
  // tanda sebuah Follow tersambung — dicatat supaya kelihatan server mana saja
  // yang sudah masuk feed, bukan sebagai pengumuman.
  // message_reference pesan ini menunjuk server asal yang di-Follow → game-nya
  // ikut dicatat (dulu kosong, jadi daftar Follow tampil tanpa nama game).
  const asal = asalPesan(m, PETA_SERVER);
  if (m.type === 12) return { id: m.id, waktu: m.timestamp ?? null, jenis: "follow", game: asal?.game ?? null, platform: asal?.platform ?? null, server: m.content ?? null, kandidat: [] };
  // Pengumuman aslinya dihapus developer → kodenya ditarik (biasanya keliru/salah ketik).
  const dihapus = asalDihapus(m);
  const utuh = dihapus ? "" : teksPesan(m);
  // Gift card Roblox disisihkan sebelum dibaca: tak dipasang, dan tak dialarmkan sebagai kode yang diragukan.
  const giftCard = asal?.platform === "roblox" ? [...new Set(utuh.match(/\b[A-Z0-9]{16}\b/g) ?? [])].filter(giftCardRoblox) : [];
  const teks = giftCard.reduce((t, k) => t.replaceAll(k, ""), utuh);
  const channelAsal = m.author?.username ?? "";
  // Server yang menaungi beberapa game (AFK Arena Classic + Companions):
  // channel ber-mode menentukan game seluruh pesannya.
  const kanalGame = asal?.mode ? modeKanal(channelAsal, asal.mode) : null;
  const game = kanalGame ?? asal?.game ?? null;
  const kenal = game ? kita.get(game) : null;
  // Kode yang BOLEH tampil di situs (pembaca ketat, hadiah verbatim, masa
  // berlaku). `kandidat` di bawah tetap laporan longgar.
  const resmi = kodeDariPengumuman(teks, { asal: channelAsal, waktu: m.timestamp });
  let kode = resmi.kode;
  // Tingkat kuota (TINGKAT_KUOTA di discord-kode.mjs): 1–3, atau null.
  let kuota = tingkatKuota(teks, channelAsal);
  let kuotaInfo = kuota ? infoKuota(teks, channelAsal) : null;
  // Kode dikirim TERSENDIRI sesudah pesan pengantarnya (HI3 #glb-exchange-codes:
  // "Here is the code for 350 from Hyperion Lounge…" lalu "CHIEFMEDIC").
  if (!kode.length) {
    const k = kodeTunggal(teks);
    const tPesan = Date.parse(m.timestamp ?? "") || 0;
    const dekat = sebelumnya && tPesan - (Date.parse(sebelumnya.waktu ?? "") || 0) <= JEDA_PENGANTAR_MS;
    const pengantar = dekat && !sebelumnya.kode?.length && /\bcodes?\b|\bredeem/i.test(sebelumnya.cuplikan ?? "");
    if (k && (pengantar || /\bcodes?\b|redeem|gift|\bcd-?keys?\b/i.test(channelAsal.split("#").at(-1) ?? ""))) {
      kode = [{ code: k, reward: null, endsAt: null }];
      // "expires soon"/kuota di pengantar berlaku juga untuk kode-kode sesudahnya.
      const kPengantar = sebelumnya?.kuota ?? (sebelumnya?.segeraMati ? 1 : null);
      if (dekat && kPengantar && (!kuota || kPengantar < kuota)) { kuota = kPengantar; kuotaInfo = infoKuota(sebelumnya.cuplikan) ?? kuotaInfo; }
    }
  }
  // Game tiap kode di server ber-mode: label "Classic:"/"Companions:" di
  // barisnya; tak jelas → `ragu` (tak tampil di situs).
  const ragu = [];
  // Promosi game Roblox LAIN di server resmi (ACX sub-anncs 19 Apr: kode "Clover
  // Origins" + tautan roblox.com/games/134963296781989): bila semua tautan game di
  // pengumuman menunjuk game lain, kodenya bukan untuk game ini → ditahan (alarm).
  const tempat = game ? kita?.tempat?.get(game) : null;
  const tautan = [...teks.matchAll(/roblox\.com\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?games\/(\d+)/gi)].map((x) => x[1]);
  if (tempat?.size && tautan.length && tautan.every((t) => !tempat.has(t)) && kode.length) {
    for (const k of kode) ragu.push({ code: k.code, alasan: `pengumuman menautkan game Roblox lain (${tautan[0]}) — kode untuk game itu, bukan ${game}` });
    kode = [];
  }
  // Kode lebih panjang dari batas KodeGG → tak dipasang, tapi dialarmkan (email).
  for (const x of resmi.kepanjangan ?? []) ragu.push({ code: x, alasan: `bentuknya kode tapi ${x.length} huruf — lebih dari batas ${KODE_MAKS}; cek manual` });
  // Kata berbentuk kode di kalimat soal kode yang tak terbaca aturan mana pun.
  for (const x of resmi.mungkin ?? []) if (!kenal?.has(x.toLowerCase())) ragu.push({ code: x, alasan: "berbentuk kode di kalimat soal kode, tapi polanya belum dikenal pembaca", bentuk: true });
  for (const x of resmi.jumlahBerlabel ?? []) if (!kenal?.has(x.toLowerCase())) ragu.push({ code: x, alasan: "ditulis sebagai kode, tapi bentuknya seperti jumlah hadiah (x80) atau alamat situs", bentuk: true });
  for (const x of resmi.mirip ?? []) if (!kenal?.has(x.toLowerCase())) ragu.push({ code: x, alasan: "tersusun seperti kode + hadiah, tapi pengumumannya tak menyebut kata kode", bentuk: true });
  if (asal?.mode) {
    kode = kode.flatMap((k) => {
      const g = gameKodeTeks(teks, k.code, { mode: asal.mode, kanalGame, bawaan: asal.game });
      if (!g) { ragu.push({ code: k.code, alasan: "game (mode) kode tak jelas" }); return []; }
      return [g === game ? k : { ...k, game: g }];
    });
  }
  // Forward tak membawa nama channel asalnya, padahal sebagian kode cuma jelas dari sana ("PIXELMAS -
  // 50K gems" di #codes; tapi "RAGHHHH!!!!" di #announcements bukan kode). Ditahan → email, dan
  // balasan "kode" dari pemilik situs membuatnya dibaca sebagai channel kode (kotak-masuk.mjs).
  // Juga kode yang terlewat dari sebuah daftar ("OTHER ACTIVE CODES ・METEOR ・70KLIKES").
  if (m.masuk && (!channelAsal || m.masuk.yakin) && !dihapus && !ragu.length) {
    const satu = kode.length ? null : kodeTunggal(teks), sudah = new Set([...resmi.kode.map((k) => k.code), ...kode.map((k) => k.code), ...(resmi.mati ?? []), ...(resmi.bukan ?? [])].map((x) => String(x).toLowerCase()));
    // Baris daftar yang isinya cuma satu kata berbentuk kode, di pesan yang memang memuat kode.
    const daftar = resmi.kode.length ? teks.split("\n").map((b) => kodeTunggal(b.replace(/^[\s・•●▪·*>–—-]+/, ""))).filter(Boolean) : [];
    const calon = satu ? [satu] : [...new Set([...kodeDariPengumuman(teks, { asal: `${asal?.server ?? "Discord"} #codes`, waktu: m.timestamp }).kode.map((k) => k.code), ...daftar])];
    const terbaca = [...resmi.kode.map((k) => k.code), ...calon];
    for (const x of calon.filter((x) => !kembaranTanpaSeru(x, terbaca, teks))) {
      if (!kenal?.has(x.toLowerCase()) && !sudah.has(x.toLowerCase()) && m.masuk.yakin) kode.push({ code: x, reward: null, endsAt: null });
      else if (!kenal?.has(x.toLowerCase()) && !sudah.has(x.toLowerCase())) ragu.push({ code: x, alasan: 'bentuknya kode, tapi tak jelas dari kalimatnya. Kalau memang kode, balas pesan itu di #kotak-masuk dengan kata "kode"', bentuk: true });
    }
  }
  // Gambar dibaca OCR oleh job macOS (baca-gambar-discord.mjs) bila:
  //  - kodenya hanya di GAMBAR (AFK Arena #gift-code), atau
  //  - SATU kode di teks tanpa hadiah, padahal hadiahnya di banner (NIKKE
  //    WAVETOYOU2026: "ADVANCED RECRUIT VOUCHER ×10 · …").
  // URL gambarnya tak disimpan — URL CDN Discord kedaluwarsa; job itu mengambil
  // ulang pesannya lewat `kanal` + `id`.
  // Pesan kode tersendiri ("7THJOURNEY") ikut wilayah pengantarnya.
  // Hanya server yang memang membagi kodenya per wilayah (7DS Grand Cross): Wuthering
  // Waves / Tears of Themis juga mengumumkan dalam bahasa Jepang/Korea, tapi kodenya global.
  const wilayah = !asal?.wilayah ? null : wilayahTeks(teks) ?? (kode.length && !resmi.kode.length && sebelumnya?.wilayah && Date.parse(m.timestamp ?? "") - (Date.parse(sebelumnya.waktu ?? "") || 0) <= JEDA_PENGANTAR_MS ? sebelumnya.wilayah : null);
  // Juga bila masa berlakunya tak disebut di teks (game mobile: sering hanya di banner).
  const perluOcr = !ragu.length && (!kode.length || (kode.length === 1 && !kode[0].reward && BAHASA_SITUS.has(resmi.bahasa ?? "en")) || (asal?.platform === "mobile" && kode.every((k) => !k.endsAt && !k.permanen)));
  // Screenshot di kotak-masuk tanpa teks: selalu dibaca, tak ada kalimat yang bisa jadi petunjuk.
  // Sama untuk pesan yang isinya cuma kodenya: "DOROTHY2027GIFT" (15 huruf) dulu dianggap punya
  // kalimat, jadi banner hadiahnya terlewat (NIKKE, 27 Des 2026).
  const gambar = (resmi.konteks || (m.masuk && !dihapus && (tanpaIsi(teks) || kodeTunggal(teks)))) && perluOcr ? gambarPesan(m).length : 0;
  // Kata biasa yang dilabeli kode ("codes for free deltabux:" + "FREE", "plsfix") → email, tak
  // dipasang. Dicatat sesudah `perluOcr` supaya salah duga di sini tak menghentikan OCR gambarnya.
  for (const x of resmi.polos ?? []) if (!kenal?.has(x.toLowerCase()) && !kode.some((k) => k.code.toLowerCase() === x.toLowerCase())) ragu.push({ code: x, alasan: "kata biasa yang ditulis sebagai kode, jadi tidak dipasang otomatis", bentuk: true });
  return {
    id: m.id,
    waktu: m.timestamp ?? null,
    game,
    platform: asal?.platform ?? null,
    server: asal?.server ?? m.author?.username ?? null,
    url: asal?.url ?? null,
    channelAsal: m.author?.username ?? null,
    kode,
    ...(ragu.length ? { ragu } : {}),
    ...(resmi.semuaLamaMati ? { semuaLamaMati: true } : {}),
    ...(kuota ? { kuota } : {}),
    // Angka kuota ("first 5,000 only") untuk keterangan di video (video/catatan-kode.mjs).
    ...(kuota && kuotaInfo?.jumlah ? { kuotaJumlah: kuotaInfo.jumlah } : {}),
    ...(kuota && kuotaInfo?.segera ? { kuotaSegera: true } : {}),
    // Pengumuman berbahasa Jepang/Korea di server multi-wilayah (7DS: Global/JP/KR)
    // → kodenya "Hanya server JP/KR" kecuali diumumkan juga untuk global.
    ...(wilayah ? { wilayah } : {}),
    ...(resmi.bahasa ? { bahasa: resmi.bahasa } : {}),
    // Kode yang DINYATAKAN mati oleh pengumuman ini ("X has expired", dicoret), dan kode
    // toko/kreator yang bukan kode hadiah.
    ...(resmi.mati?.length ? { kodeMati: resmi.mati } : {}),
    ...(resmi.bukan?.length || giftCard.length ? { bukanKode: [...(resmi.bukan ?? []), ...giftCard] } : {}),
    ...(dihapus ? { dihapus: true } : {}),
    // Server yang tak terbukti resmi: kodenya bersumber "Discord komunitas".
    ...(asal?.komunitas ? { komunitas: true } : {}),
    ...(gambar || m.masuk ? { ...(gambar ? { gambar } : {}), kanal: m.channel_id ?? null } : {}),
    // kotak-masuk: "forward" | "tempel", dan kenapa gamenya belum jelas (→ email).
    ...(m.masuk ? { masuk: m.masuk.cara, ...(m.masuk.yakin ? { yakin: true } : {}), ...(m.masuk.sebab && !dihapus ? { sebab: m.masuk.sebab } : {}) } : {}),
    kandidat: kandidatKode(teks).map((kode) => ({ kode, status: kenal?.get(kode.toLowerCase()) ?? "baru" })),
    cuplikan: teks.replace(/\s+/g, " ").trim().slice(0, 280),
  };
}

/** Isi catatan yang menentukan tampilan situs — untuk tahu apakah baca ulang mengubah sesuatu. */
const inti = (p) => JSON.stringify([p.game ?? null, (p.kode ?? []).filter((k) => !k.dariGambar).map((k) => [k.code, k.reward ?? null, k.endsAt ?? null, k.game ?? null, !!k.permanen]), p.kodeMati ?? [], p.semuaLamaMati ?? false, p.kuota ?? null, p.kuotaJumlah ?? null, p.wilayah ?? null, (p.ragu ?? []).map((r) => r.code), p.dihapus ?? false, !!p.ai, p.cuplikan]);

/**
 * Gabungkan hasil BACA ULANG (`ulang`, catatan segar untuk pesan yang sudah tercatat) ke
 * feed. Hasil OCR yang sudah ada dipertahankan: kode dari gambar, hadiah & masa berlaku
 * dari gambar. Murni. → { pesan, berubah: catatan yang isinya berubah }
 */
export function gabungUlang(lama, ulang) {
  const baru = new Map((ulang ?? []).map((p) => [p.id, p]));
  const berubah = [];
  const pesan = (lama ?? []).map((p) => {
    const u = baru.get(p.id);
    if (!u || p.jenis === "follow") return p;
    let kode = u.kode ?? [];
    if (!u.dihapus) {
      const dulu = p.kode ?? [];
      if (!kode.length) kode = dulu.filter((k) => k.dariGambar);
      else kode = kode.map((k) => {
        const d = dulu.find((x) => x.code === k.code);
        return { ...k, ...(d?.hadiahDariGambar && !k.reward ? { reward: d.reward, hadiahDariGambar: true } : {}), ...(d?.berlakuDariGambar && !k.endsAt && !k.permanen ? { endsAt: d.endsAt, berlakuDariGambar: true } : {}) };
      });
    }
    const h = {
      ...u, kode,
      ...(p.gambarSejak && u.gambar ? { gambarSejak: p.gambarSejak } : {}),
      ...(p.ocr && !u.dihapus ? { ocr: p.ocr } : {}),
      ...(p.ocr && !u.kuota && p.kuota && !u.dihapus ? { kuota: p.kuota, ...(p.kuotaJumlah ? { kuotaJumlah: p.kuotaJumlah } : {}), ...(p.kuotaSegera ? { kuotaSegera: true } : {}) } : {}),
    };
    // Teks yang kini terbaca kodenya tak perlu OCR lagi kecuali memang diminta `u`.
    if (p.ocr && p.gambar && !h.gambar && !h.kode.length) { h.gambar = p.gambar; h.kanal = p.kanal; }
    if (inti(p) === inti(h) && JSON.stringify(p.kandidat ?? []) === JSON.stringify(h.kandidat ?? [])) return p;
    if (inti(p) !== inti(h)) berubah.push(h);
    return h;
  });
  return { pesan, berubah };
}

/**
 * Alasan jalur cepat memicu run bot lengkap: kode resmi yang belum AKTIF di data
 * kita (baru, atau diumumkan ulang sesudah diarsipkan), pengumuman yang kodenya
 * perlu dibaca OCR, atau kode yang ditahan (alarm cek-kode). Murni.
 */
/** Kode resmi dari pengumuman baru yang belum AKTIF di data kita ("game:KODE"). Murni. */
export function kodeResmiBaru(baru, kita) {
  const out = [];
  for (const p of baru ?? []) {
    if (p.jenis === "follow") continue;
    for (const k of p.kode ?? []) {
      const g = k.game ?? p.game;
      if (g && kita?.get(g)?.get(String(k.code).toLowerCase()) !== "aktif") out.push(`${g}:${k.code}`);
    }
  }
  return out;
}

export function pemicuCepat(baru, kita) {
  const alasan = kodeResmiBaru(baru, kita).map((x) => `kode baru ${x}`);
  for (const p of baru ?? []) {
    if (p.jenis === "follow") continue;
    if (p.masuk && !p.game && !p.dihapus) alasan.push("pesan kotak-masuk yang gamenya belum jelas (email)");
    if (p.gambar) alasan.push(`gambar untuk OCR (${p.game ?? p.server ?? "?"})`);
    for (const r of p.ragu ?? []) alasan.push(`kode ragu ${p.game ?? "?"}:${r.code}`);
  }
  return alasan;
}

async function main() {
  const cek = process.argv.includes("--cek");
  const token = process.env.DISCORD_BOT_TOKEN;
  const channel = process.env.DISCORD_FEED_CHANNEL;
  if (!token || !channel) {
    console.log("Discord belum di-set (DISCORD_BOT_TOKEN / DISCORD_FEED_CHANNEL) — lewati.");
    return;
  }
  const lama = await baca(OUT, { updatedAt: null, lastIds: {}, pesan: [] });
  const sebabGagal = (e) => ({ 401: "token bot salah/kedaluwarsa", 403: "bot tak punya izin baca channel feed", 404: "ID channel feed salah" })[e.status] ?? e.message;
  // Semua channel kode-resmi* di server KodeGG (batas 15 Follow per channel).
  let daftar;
  try {
    daftar = await channelFeed({ token, channel });
  } catch (e) {
    console.log(`::warning title=Feed Discord gagal::${sebabGagal(e)}`);
    return;
  }
  // Format lama menyimpan satu `lastId` untuk channel utama.
  const lastIds = { ...(lama.lastId ? { [channel]: lama.lastId } : {}), ...(lama.lastIds ?? {}) };
  const mentah = [], tarik = [];
  const kita = await kodeKita();
  const kanal = { ...KANAL_ASAL, ...(await baca(resolve(DATA, "kanal-asal.json"), {})) }; // ID channel → nama, dari arsip chat
  let balasan = 0; // "Trench Decay" / "kode" di kotak-masuk: melengkapi pesan yang sudah tercatat
  let pemilik; // ID pemilik server; dicari hanya bila ada pesan yang bukan dari Follow
  // Run lengkap: mulai dari N hari ke belakang supaya pengumuman yang diedit/dihapus
  // ikut terbaca; jalur cepat (--cek) hanya yang baru.
  const versiBaru = (lama.versi ?? 1) < VERSI_BACA;
  const mundur = cek || !lama.updatedAt ? null : idWaktu(Date.now() - (versiBaru ? BACA_ULANG_VERSI_HARI : BACA_ULANG_HARI) * 864e5);
  const idLama = new Set(lama.pesan.map((p) => p.id));
  for (const ch of daftar) {
    try {
      const akhir = lastIds[ch] ?? null;
      const dari = akhir && mundur && BigInt(mundur) < BigInt(akhir) ? mundur : akhir;
      const asli = await ambilPesan({ token, channel: ch, after: dari, ...(dari === akhir ? {} : { maksHalaman: 30 }) });
      // Pesan manusia (kotak-masuk). Gagal mencari pemiliknya → channel ini dicoba lagi run berikutnya.
      if (asli.some((x) => !dariFollow(x))) pemilik ??= await pemilikServer({ token, channel });
      const { pesan: m, diabaikan, balasan: n } = rapikanKotak(await lengkapiBerkas(asli), { nama: kita.nama, pemilik, kanal });
      if (diabaikan) console.log(`Kotak masuk: ${diabaikan} pesan dari selain pemilik server diabaikan.`);
      balasan += n;
      tarik.push(...ditarik(lama.pesan, asli, { kanal: ch, dari }));
      if (asli.length && (!akhir || BigInt(asli.at(-1).id) > BigInt(akhir))) lastIds[ch] = asli.at(-1).id;
      // Pesan lama yang sudah tak tercatat (terbuang dari feed) tak dihidupkan lagi.
      mentah.push(...m.filter((x) => !akhir || BigInt(x.id) > BigInt(akhir) || idLama.has(x.id)));
    } catch (e) {
      console.log(`::warning title=Feed Discord gagal::channel ${ch}: ${sebabGagal(e)}`);
    }
  }
  mentah.sort((a, b) => (BigInt(a.id) < BigInt(b.id) ? -1 : 1));
  // Catatan terakhir per channel ASAL (untuk kode yang dikirim tersendiri).
  const terakhir = new Map();
  const pertama = mentah[0]?.id ?? null;
  for (const p of lama.pesan) if (p.jenis !== "follow" && kanalAsal(p) && (!pertama || BigInt(p.id) < BigInt(pertama))) terakhir.set(kanalAsal(p), p);
  // Hasil AI sebagai pembaca kedua (baca-kode-ai.mjs), bila pengumuman itu sudah dibacanya.
  const ai = (await baca(resolve(DATA, "kode-ai-discord.json"), {})).hasil ?? {}, kenal = kenalSemua(kita);
  const semua = mentah.map((m) => {
    const ref = m.message_reference?.channel_id ?? null;
    let p = catatPesan(m, kita, { sebelumnya: ref ? terakhir.get(ref) ?? null : null });
    if (ai[m.id]) { const t = teksPesan(m); if (ai[m.id].sidik === sidik(t)) p = bandingkan(p, ai[m.id], kenal.get(p.game), t); }
    if (ref && p.jenis !== "follow") terakhir.set(ref, p);
    return p;
  });
  const baru = semua.filter((p) => !idLama.has(p.id));
  const { pesan: pesanLama, berubah } = gabungUlang(lama.pesan, [...semua.filter((p) => idLama.has(p.id)), ...tarik]);
  if (cek) {
    const alasan = [...pemicuCepat(baru, kita), ...(balasan ? [`${balasan} balasan di kotak-masuk`] : [])];
    console.log(`Jalur cepat Discord: ${baru.length} pesan baru sejak run bot terakhir${alasan.length ? ` → PICU run bot lengkap: ${alasan.join("; ")}` : " — tak ada kode baru"}`);
    if (process.env.GITHUB_OUTPUT) await appendFile(process.env.GITHUB_OUTPUT, `pesan=${baru.length}\npicu=${alasan.length ? "true" : "false"}\nkode=${kodeResmiBaru(baru, kita).length}\n`);
    return;
  }
  // Kapan OCR-nya diminta — alarm "belum dibaca OCR" menghitung dari sini.
  for (const p of [...baru, ...berubah]) if (p.gambar && !p.ocr?.selesai) p.gambarSejak ??= new Date().toISOString();
  const pesan = pangkasFeed(gantikanForward([...pesanLama, ...baru]));
  // Teks lengkap: ditulis walau tak ada pengumuman baru (mis. teksnya baru diedit).
  const teksLama = (await baca(TEKS, {})).teks ?? {};
  const teksKini = gabungTeks(teksLama, mentah.filter((m) => m.type !== 12 && !asalDihapus(m)).map((m) => [m.id, teksPesan(m)]), pesan);
  if (JSON.stringify(teksKini) !== JSON.stringify(teksLama)) await writeFile(TEKS, susunTeks(teksKini));
  for (const p of berubah) console.log(`  ↻ ${p.server ?? p.game} (${p.id}) dibaca ulang${p.dihapus ? " — DIHAPUS developer, kodenya ditarik" : ""}: ${(p.kode ?? []).map((k) => k.code).join(", ") || "tanpa kode"}${p.kodeMati ? ` · mati: ${p.kodeMati.join(", ")}` : ""}`);
  if (baru.length === 0 && !berubah.length && !versiBaru && lama.updatedAt) {
    console.log("Feed Discord: tak ada pengumuman baru.");
    return; // jangan ubah berkas (hemat commit)
  }
  await writeFile(OUT, JSON.stringify({ updatedAt: new Date().toISOString(), versi: VERSI_BACA, channel: daftar, lastIds, pesan }, null, 1) + "\n");
  // Kode resmi baru → langkah commit men-DEPLOY situs (lihat update-codes.yml). Kode
  // Discord ROBLOX tak masuk new-roblox-codes.json (ditampilkan situs langsung dari
  // feed), jadi tanpa ini baru tayang di jam deploy lantai berikutnya (s.d. ±3 jam).
  const resmiBaru = kodeResmiBaru([...baru, ...berubah], kita);
  if (resmiBaru.length) console.log(`  ★ ${resmiBaru.length} kode resmi baru dari Discord → situs dideploy: ${resmiBaru.join(", ")}`);
  if (process.env.GITHUB_ENV) await appendFile(process.env.GITHUB_ENV, `DISCORD_KODE_BARU=${resmiBaru.length}\n`);
  const follow = baru.filter((p) => p.jenis === "follow");
  if (follow.length) console.log(`  + ${follow.length} Follow baru tersambung: ${follow.map((p) => p.server).join(", ")}`);
  const tanpaGame = baru.filter((p) => p.jenis !== "follow" && !p.game).length;
  const kodeBaru = baru.flatMap((p) => p.kandidat.filter((k) => k.status === "baru").map((k) => `${p.game ?? "?"}:${k.kode}`));
  console.log(`✓ Feed Discord (${daftar.length} channel): ${baru.length - follow.length} pengumuman baru${tanpaGame ? ` (${tanpaGame} dari server di luar daftar)` : ""}, kandidat kode belum dikenal: ${kodeBaru.length ? kodeBaru.join(", ") : "-"}`);
  const bergambar = [...baru, ...berubah].filter((p) => p.gambar && !p.ocr?.selesai);
  if (bergambar.length) console.log(`  🖼 ${bergambar.length} pengumuman kodenya hanya di gambar → dibaca OCR (job macOS): ${bergambar.map((p) => p.game ?? p.server).join(", ")}`);
  for (const p of baru) for (const r of p.ragu ?? []) console.log(`::notice title=Kode Discord ragu::${p.server ?? "?"} ${r.code} — ${r.alasan}`);
}

if (import.meta.url === `file://${process.argv[1]}`) main();
