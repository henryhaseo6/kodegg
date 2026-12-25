// KOTAK MASUK (20 Des 2026): channel `kotak-masuk` di server KodeGG, tempat pemilik situs
// mem-FORWARD pengumuman dari channel developer yang tak bisa di-Follow (#codes, #update-log), atau
// menempel teks/screenshot-nya. Pesannya diubah ke bentuk yang sama dengan pesan Follow, jadi
// pembaca kode, OCR, ringkasan update, dan alarm yang sudah ada memakainya apa adanya.
//
//  - Nama pengirimnya DIBUANG: pengirim pesan forward adalah akun pemilik situs, sedangkan data feed
//    tersimpan di repo publik. Berlaku untuk pesan manusia di channel feed MANA PUN (salah channel).
//  - Hanya pesan pemilik server (atau webhook) yang dibaca, supaya orang lain tak bisa mengisi situs.
//  - Waktunya = waktu pesan ASLI (ada di ID-nya), bukan waktu diteruskan.
//  - Game: dari ID server asal. Server berisi beberapa game, server tak terdaftar, atau tempelan →
//    dari nama game yang ditulis di pesannya atau di pesan tepat sebelum/sesudahnya. Tetap tak jelas
//    → game kosong, tak tampil di situs, dan alarm cek-kode mengirim email. Tak pernah ditebak.
//  - Nama channel asal tak ikut ter-forward. Kode yang cuma jelas dari nama channelnya ditahan (email);
//    balasan "kode" (atau pesan "kode" tepat sesudahnya) = channel kode. Balasan "#update-log" = nama
//    channelnya, diingat seterusnya lewat arsip chat (data/kanal-asal.json, ditulis arsip-discord.mjs).
//  - Dihapus dari kotak masuk (≤3 hari) = ditarik dari situs. Pesan yang sama di-forward lagi
//    (developer mengedit) menggantikan yang lama: isi forward tak ikut berubah.
import { modeDisebut } from "./discord-mode.mjs";
import { PETA_SERVER, SERVER_RESMI, KANAL_ASAL } from "./discord-sumber.mjs";
import { GAMES } from "./games.mjs";
import { ROBLOX_ALIAS } from "./roblox-games.mjs";
import { teksPesan } from "./sources/discord.mjs";

const FORWARD = 1; // message_reference.type
const DIHAPUS = 8; // flag SOURCE_MESSAGE_DELETED (asalDihapus)
const JEDA_LABEL_MS = 10 * 60e3; // nama game sebagai pesan tersendiri berlaku untuk tetangganya
const TXT_MAKS = 200_000;
const KATA_KANAL = /^#([\p{L}\p{N}][\p{L}\p{N}_-]{1,39})$/u; // balasan "#update-log"
const KATA_KODE = /^\W*(?:ini\s+)?(?:kode|codes?)\W*$/i;

/** Pesan yang datang lewat Follow (webhook Discord yang merujuk pesan asalnya), atau tanda Follow baru. */
export const dariFollow = (m) => m?.type === 12 || !!((m?.webhook_id && m?.message_reference) || (m?.flags ?? 0) & 2);

const inti = (s) => String(s ?? "").toLowerCase().normalize("NFKC").replace(/[^\p{L}\p{N}]/gu, "");
// Singkatan yang biasa dipakai pemilik situs. Nama lengkap & ID game selalu dikenal.
const SINGKATAN = { rt2: "restaurant-tycoon-2", rt3: "restaurant-tycoon-3", acx: "anime-crusaders", "trench decay": "trench-decay" };

/** Nama, ID, alias, atau nama server → { game, platform }. Nama yang dimiliki dua game tak dipakai. */
export function petaNama(roblox = {}, mobile = GAMES) {
  const peta = new Map(), kembar = new Set();
  const catat = (nama, game, platform) => {
    const k = inti(nama);
    if (k.length < 2) return;
    if (peta.has(k) && peta.get(k).game !== game) kembar.add(k);
    else peta.set(k, { game, platform });
  };
  for (const [id, g] of Object.entries(mobile)) { catat(id, id, "mobile"); catat(g.name, id, "mobile"); }
  for (const [id, g] of Object.entries(roblox)) { catat(id, id, "roblox"); catat(g.name, id, "roblox"); for (const a of ROBLOX_ALIAS[id] ?? []) catat(a, id, "roblox"); }
  for (const k of kembar) peta.delete(k);
  for (const s of SERVER_RESMI) if (!s.mode && !s.modeKotak && !peta.has(inti(s.server)) && !kembar.has(inti(s.server))) peta.set(inti(s.server), { game: s.game, platform: s.platform });
  for (const [k, game] of Object.entries(SINGKATAN)) if (roblox[game] && !peta.has(inti(k))) peta.set(inti(k), { game, platform: "roblox" });
  return peta;
}

const cari = (baris, nama) => {
  const k = inti(baris);
  return k.length >= 2 && String(baris).trim().length <= 60 ? nama?.get(k) ?? null : null;
};
const TAUTAN = /^<?https:\/\/(?:ptb\.|canary\.)?discord(?:app)?\.com\/channels\/(\d+)\/(\d+)(?:\/(\d+))?>?$/;
// "Nama — 12/19/26, 5:30 PM": kepala pesan yang ikut tersalin dari Discord. Memuat nama orang.
const JAM = String.raw`\d{1,2}[:.]\d{2}(?:\s?[AP]M)?`;
const TANGGAL = String.raw`(?:today|yesterday|hari ini|kemarin)(?:\s+(?:at|pukul))?\s+${JAM}|\d{1,2}\/\d{1,2}\/\d{2,4},?\s+${JAM}`;
const KEPALA = new RegExp(`^(.{1,60}?)\\s—\\s*(?:${TANGGAL})$`, "i");
const KEPALA_JAM = new RegExp(`^(.{1,60}?)\\s—\\s*${JAM}$`, "i");
// Nama yang punya label (BOT, tag server) tersalin beberapa baris: "Nama", "BOT", "— 5:30 PM".
const KEPALA_PISAH = new RegExp(`^—\\s*(?:${TANGGAL}|${JAM})$`, "i");
const LABEL = /^\[?[\p{Lu}\p{N}]{2,8}\]?$/u;
const JAM_DEPAN = new RegExp(`^\\s*\\[${JAM}\\]\\s*`, "i"); // "[02:46]isi": pesan sambungan orang yang sama

/**
 * Buang kepala pesan. "Winter Event — 5:00 PM" berbentuk sama dengan kepala pesan hari ini, jadi yang
 * cuma berisi jam dibuang bila ada di baris pertama, atau bila namanya sudah muncul di kepala lain.
 */
function buangKepala(baris) {
  const awal = Math.max(baris.findIndex((b) => b.trim()), 0), orang = new Set(), pisah = new Set();
  const nama = (b, re) => re.exec(b.trim())?.[1]?.trim() ?? null;
  for (const b of baris) if (nama(b, KEPALA)) orang.add(nama(b, KEPALA));
  if (nama(baris[awal] ?? "", KEPALA_JAM)) orang.add(nama(baris[awal], KEPALA_JAM));
  const p = baris.findIndex((b) => KEPALA_PISAH.test(b.trim()));
  if (p > awal && p - awal <= 3 && baris.slice(awal + 1, p).every((b) => LABEL.test(b.trim()))) { orang.add(baris[awal].trim()); for (const b of baris.slice(awal, p)) pisah.add(b.trim()); }
  if (!orang.size) return baris;
  const jadi = [];
  for (const b of baris) {
    if (KEPALA_PISAH.test(b.trim())) { while (jadi.length && (pisah.has(jadi.at(-1).trim()) || orang.has(jadi.at(-1).trim()))) jadi.pop(); continue; }
    if (nama(b, KEPALA) || orang.has(nama(b, KEPALA_JAM))) continue;
    jadi.push(b.replace(JAM_DEPAN, ""));
  }
  return jadi;
}

/** Pesan tanpa kalimat berarti (cuma sebutan, emoji, tautan): isinya pasti di gambarnya. */
export const tanpaIsi = (teks) => String(teks ?? "").replace(/<a?:\w+:\d+>|<[@#][&!]?\d+>|@everyone|@here|https?:\/\/\S+|\s+/g, "").length < 15;

/** Teks tempelan → { teks, label: {game, platform}|null, ref: {guild_id, channel_id, message_id}|null }. Murni. */
export function bacaTempelan(isi, nama) {
  let baris = String(isi ?? "").replace(/\r\n?/g, "\n").split("\n");
  let ref = null, label = null;
  baris = baris.filter((b) => {
    const t = !ref && TAUTAN.exec(b.trim());
    if (t) ref = { guild_id: t[1], channel_id: t[2], ...(t[3] ? { message_id: t[3] } : {}) };
    return !t;
  });
  // Nama game ada di baris pertama, sebelum atau tepat sesudah kepala pesan.
  const ambilLabel = () => {
    while (baris.length && !baris[0].trim()) baris.shift();
    label = cari(baris[0]?.replace(/^(?:game|untuk|for)\s*:\s*/i, "").replace(/[*_#:]+/g, " ") ?? "", nama);
    if (label) baris.shift();
  };
  ambilLabel();
  baris = buangKepala(baris);
  if (!label) ambilLabel();
  return { teks: baris.join("\n").trim(), label, ref };
}

/** Asal pesan (bentuk asalPesan di sources/discord.mjs) dari server, label, dan isi pesannya. */
function tentukanAsal({ ref, label, teks }, peta, kanal) {
  const k = kanal[ref?.channel_id] ?? null;
  const guild = ref?.guild_id ?? k?.guildId ?? null, s = peta.get(guild) ?? null, mode = s?.mode ?? s?.modeKotak ?? null;
  const url = guild && ref?.channel_id && ref?.message_id ? `https://discord.com/channels/${guild}/${ref.channel_id}/${ref.message_id}` : null;
  const a = {
    guildId: guild, game: null, platform: s?.platform ?? null, server: s?.server ?? null, url,
    ...(mode ? { mode } : {}), ...(s?.wilayah ? { wilayah: true } : {}), ...(s?.komunitas ? { komunitas: true } : {}),
  };
  if (label) {
    // Nama yang ditulis pemilik situs menang atas tebakan apa pun, dan satu pesan = satu game.
    delete a.mode;
    const t = s ?? SERVER_RESMI.find((x) => x.game === label.game);
    return { asal: { ...a, ...label, server: t?.server ?? null, ...(t?.komunitas ? { komunitas: true } : {}) }, sebab: null };
  }
  if (!s) return { asal: a, sebab: guild ? `server asalnya (ID ${guild}) belum terdaftar` : ref ? "Discord tak menyertakan ID server asalnya" : "tempelan tanpa nama game" };
  if (!mode) return { asal: { ...a, game: s.game }, sebab: null };
  if (k?.game) return { asal: { ...a, game: k.game }, sebab: null };
  // Menyebut beberapa game → judulnya (baris pertama) yang menentukan: "Restaurant Tycoon 2 Update".
  const g = modeDisebut(teks, mode), j = modeDisebut(String(teks ?? "").trim().split("\n")[0], mode);
  if (g.length === 1 || j.length === 1) return { asal: { ...a, game: j.length === 1 ? j[0] : g[0] }, sebab: null };
  return { asal: a, sebab: g.length ? `server ${s.server} menaungi beberapa game dan pesan ini menyebut lebih dari satu` : `server ${s.server} menaungi beberapa game dan pesan ini tak menyebut yang mana` };
}

/**
 * Semua pesan satu channel feed (urut lama → baru) → bentuk siap baca. Pesan Follow tak disentuh. Murni.
 * @param {object[]} pesan  mentah dari API
 * @param {{ nama: Map, pemilik?: string|null, peta?: Map, kanal?: object }} opsi  nama = petaNama(); pemilik = ID pemilik server
 * @returns {{ pesan: object[], diabaikan: number, balasan: number }}  balasan = pesan yang cuma nama game / "kode"
 */
export function rapikanKotak(pesan, { nama, pemilik = null, peta = PETA_SERVER, kanal = KANAL_ASAL } = {}) {
  let diabaikan = 0;
  const isi = []; // { m, f, b, t, label }
  for (const m of pesan ?? []) {
    if (dariFollow(m)) continue;
    if (![0, 19, undefined].includes(m.type) || (!m.webhook_id && m.author?.id !== pemilik)) { if ([0, 19, undefined].includes(m.type)) diabaikan++; continue; }
    const f = m.message_reference?.type === FORWARD || m.message_snapshots?.length ? m.message_reference ?? {} : null;
    const b = f ? { teks: teksPesan(m), label: null, ref: f } : bacaTempelan([m.content, m.teksBerkas].filter(Boolean).join("\n"), nama);
    const kosong = !f && !b.ref && !(m.attachments ?? []).length && !(m.embeds ?? []).length;
    const kode = kosong && !b.label && KATA_KODE.test(b.teks), namai = kosong && !b.label ? KATA_KANAL.exec(b.teks)?.[1] ?? null : null, polos = kode || !!namai || (kosong && !!b.label && !b.teks);
    isi.push({ m, f, b, polos, kode: kode || !!namai, namai, t: Date.parse(m.timestamp ?? "") || 0, ...(f ? {} : b.label ? { label: b.label } : {}) });
  }
  // Nama game sebagai pesan tersendiri: balasan → pesan yang dibalas; selain itu pesan tepat
  // sebelumnya yang gamenya belum jelas (kotak "tambahkan pesan" saat mem-forward), kalau tak ada →
  // pesan-pesan sesudahnya.
  const jelas = (x) => !!x.label || !tentukanAsal(x.b, peta, kanal).sebab;
  for (const [i, x] of isi.entries()) {
    if (!x.polos) continue;
    const dibalas = x.m.type === 19 ? isi.find((y) => y.m.id === x.m.message_reference?.message_id) : null;
    if (x.kode) {
      let j = i - 1;
      while (j >= 0 && isi[j].polos) j--; // "Trench Decay" lalu "kode": keduanya untuk pesan yang sama
      const y = dibalas ?? (x.t - isi[j]?.t <= JEDA_LABEL_MS ? isi[j] : null);
      if (y && x.namai) y.namaKanal = x.namai; else if (y) y.kanalKode = true;
      continue;
    }
    if (dibalas) { dibalas.label = x.b.label; continue; }
    let j = i - 1, kena = false;
    for (; j >= 0 && (!isi[j].polos || isi[j].kode) && x.t - isi[j].t <= JEDA_LABEL_MS && (isi[j].kode || !jelas(isi[j])); j--) if (!isi[j].kode) { isi[j].label = x.b.label; kena = true; }
    for (j = i + 1; !kena && j < isi.length && !isi[j].polos && isi[j].t - x.t <= JEDA_LABEL_MS; j++) if (!jelas(isi[j])) isi[j].label = x.b.label;
  }
  const terakhir = new Map(); // url → ID forward terbaru
  const jadi = new Map();
  for (const x of isi) {
    if (x.polos) continue;
    const { asal, sebab } = tentukanAsal({ ...x.b, label: x.label ?? null }, peta, kanal);
    const { author: _, teksBerkas: __, ...m } = x.m, k = kanal[x.b.ref?.channel_id];
    const asli = x.b.ref?.message_id ? new Date(Number(BigInt(x.b.ref.message_id) >> 22n) + 1420070400000).toISOString() : null;
    if (asal.url && x.f) terakhir.set(asal.url, m.id);
    jadi.set(m.id, {
      ...m, ...(x.f ? {} : { content: x.b.teks }),
      ...(x.namaKanal || k?.nama || x.kanalKode ? { author: { username: `${asal.server ?? "Discord"} #${x.namaKanal ?? (x.kanalKode ? "codes" : k.nama)}` } } : {}),
      timestamp: asli ?? m.timestamp,
      message_reference: x.b.ref?.channel_id ? { ...x.b.ref, guild_id: asal.guildId } : undefined,
      masuk: { cara: x.f ? "forward" : "tempel", asal, sebab, ...(x.kanalKode ? { yakin: true } : {}) },
    });
  }
  for (const m of jadi.values()) if (m.masuk.cara === "forward" && m.masuk.asal.url && terakhir.get(m.masuk.asal.url) !== m.id) m.flags = (m.flags ?? 0) | DIHAPUS;
  return { pesan: (pesan ?? []).flatMap((m) => (dariFollow(m) ? [m] : jadi.has(m.id) ? [jadi.get(m.id)] : [])), diabaikan, balasan: isi.filter((x) => x.polos).length };
}

/** Tempelan panjang dijadikan berkas .txt oleh Discord (batas 2.000 huruf) → isinya diambil ke `teksBerkas`. */
export async function lengkapiBerkas(pesan, { fetchImpl = fetch, log = console.log } = {}) {
  for (const m of pesan ?? []) {
    if (dariFollow(m)) continue;
    const txt = (m.attachments ?? []).filter((a) => (/^text\/plain/i.test(a.content_type ?? "") || /\.txt$/i.test(a.filename ?? "")) && (a.size ?? 0) <= TXT_MAKS);
    for (const a of txt) {
      try {
        const res = await fetchImpl(a.url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        m.teksBerkas = [m.teksBerkas, await res.text()].filter(Boolean).join("\n");
      } catch (e) { log(`::warning title=Kotak masuk::berkas teks tak terunduh (${String(e.message ?? e).slice(0, 80)})`); }
    }
  }
  return pesan;
}

/**
 * Pengumuman yang sama di-forward lagi (developer mengeditnya; isi forward lama tak ikut berubah) → yang
 * lama ditarik, berapa pun jaraknya. rapikanKotak cuma melihat jendela baca ulang 3 hari.
 * Yang JUGA masuk lewat Follow: salinan Follow yang dipakai (ikut berubah saat diedit atau dihapus
 * developer), forward-nya disisihkan supaya tak dibaca AI dan tak diusulkan dua kali. Murni.
 */
export function gantikanForward(pesan) {
  const terbaru = new Map(), follow = new Set((pesan ?? []).filter((p) => !p.masuk && p.jenis !== "follow" && p.url).map((p) => p.url));
  for (const p of pesan ?? []) if (p.masuk === "forward" && p.url && (!terbaru.has(p.url) || BigInt(p.id) > BigInt(terbaru.get(p.url)))) terbaru.set(p.url, p.id);
  return (pesan ?? []).map((p) => {
    if (p.masuk !== "forward" || !p.url || p.dihapus || (terbaru.get(p.url) === p.id && !follow.has(p.url))) return p;
    const { ragu: _, gambar: __, gambarSejak: ___, ocr: ____, sebab: _____, ...sisa } = p;
    return { ...sisa, kode: [], kandidat: [], dihapus: true };
  });
}

/**
 * Catatan kotak masuk yang pesannya sudah dihapus pemilik situs → ditandai dihapus (ditarik dari situs). Murni.
 * @param {object[]} lama   catatan feed · @param {object[]} mentah  pesan channel itu SESUDAH `dari`
 */
export function ditarik(lama, mentah, { kanal, dari }) {
  if (!dari) return [];
  const ada = new Set((mentah ?? []).map((m) => m.id));
  return (lama ?? []).filter((p) => p.masuk && p.kanal === kanal && !p.dihapus && BigInt(p.id) > BigInt(dari) && !ada.has(p.id))
    .map(({ ragu: _, gambar: __, gambarSejak: ___, ocr: ____, sebab: _____, ...p }) => ({ ...p, kode: [], kandidat: [], dihapus: true }));
}
