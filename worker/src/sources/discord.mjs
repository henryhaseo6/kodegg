// Pembaca pengumuman RESMI game dari Discord (Des 2026).
//
// Cara kerjanya memakai fitur resmi Discord, bukan scraping: pemilik situs
// menekan "Follow" di channel pengumuman server resmi tiap game, dan Discord
// meneruskan tiap pengumuman ke satu channel di server KodeGG sendiri. Bot
// KodeGG (hanya ada di server kita sendiri, izin View Channel + Read Message
// History) membaca channel itu lewat REST API. Tak ada akun pribadi yang
// dipakai, dan tak ada server orang lain yang dimasuki bot.
//
// Tahap ini MENGUMPULKAN saja (data/discord-feed.json): kandidat kode dari
// tiap pengumuman, ditandai sudah/belum ada di data kita. Kode dari Discord
// BELUM ikut ke situs — cara memasukkannya diputuskan setelah format
// pengumuman tiap developer terlihat dari data nyata.

export const API = "https://discord.com/api/v10";
// Discord mewajibkan User-Agent bot berformat "DiscordBot ($url, $versi)".
export const UA_DISCORD = "DiscordBot (https://kodegg.com, 1.0)";

/** Semua komponen pesan (bersarang di container/section), urut tampil. */
function komponen(daftar) {
  return (daftar ?? []).flatMap((k) => (k ? [k, ...komponen(k.components), ...(k.accessory ? komponen([k.accessory]) : [])] : []));
}

/**
 * Kartu pratinjau yang Discord tempelkan sendiri di bawah tautan roblox.com/games/…: judul, potongan deskripsi,
 * lalu Playing / Visits / Max Players (Playing tak ada kalau gamenya sepi). Isinya bukan tulisan pengumuman dan bisa
 * sudah lama: kartu di pengumuman Update 6 Survive Dr Doom (26 Des 2026) masih memuat deskripsi Update 5, jadi empat
 * kode yang sudah mati tampil aktif lagi. Kode di deskripsi terbaru sudah dibaca dari Roblox langsung (deskripsi-kode.mjs).
 */
export function kartuRoblox(e) {
  const nama = new Set((e?.fields ?? []).map((f) => String(f?.name ?? "").trim().toLowerCase()));
  return nama.has("visits") && (nama.has("playing") || nama.has("max players"));
}

/** Teks lengkap sebuah pesan: isi + embed (judul, deskripsi, field) + komponen, tanpa kartu tautan game Roblox. */
export function teksPesan(m) {
  const bagian = [];
  // Pesan yang di-FORWARD (Anime Crusaders X: "Forwarded — @Code Campers New Code:
  // THANKSFORTHESUPPORT") membawa isinya di message_snapshots, bukan di content.
  for (const x of [m, ...(m?.message_snapshots ?? []).map((s) => s?.message)]) {
    if (!x) continue;
    bagian.push(x.content ?? "");
    for (const e of x.embeds ?? []) {
      if (kartuRoblox(e)) continue;
      bagian.push(e.title ?? "", e.description ?? "");
      for (const f of e.fields ?? []) bagian.push(f.name ?? "", f.value ?? "");
      // Kaki embed kadang memuat masa berlaku; selebihnya nama pencermin tweet.
      if (/\b(?:valid|expir|until|code)/i.test(e.footer?.text ?? "")) bagian.push(e.footer.text);
    }
    // Pesan gaya baru (Components V2) menaruh SELURUH isinya di komponen: `content`
    // dan `embeds`-nya kosong, jadi tanpa ini pengumumannya terbaca hampa.
    for (const k of komponen(x.components)) if (typeof k.content === "string") bagian.push(k.content);
  }
  // Pencermin tweet (TweetShift) meloloskan tanda baca dengan garis miring terbalik:
  // "RC\\: TQR1LHVMAJ", "Valid until\\: 2027/1/17 23\\:59 \\(UTC\\+9\\)". Di layar garis
  // miringnya tak tampak, tapi pembaca kode gagal karenanya (Tears of Themis 18 Des
  // 2026: kode aslinya terlewat, lalu jumlah hadiah di banner terbaca sebagai kode).
  return bagian.filter(Boolean).join("\n").replace(/\\([!-/:-@[-`{-~])/g, "$1")
    // Tautan markdown: yang dibaca labelnya ("[Redeem here](https://…)").
    .replace(/\r\n?/g, "\n");
}

const BENTUK = /^[A-Za-z0-9][A-Za-z0-9_!.\-]{2,59}$/;
// Kata yang sering tercetak tebal/di dalam backtick di pengumuman tapi bukan kode.
const BUKAN_KODE = new Set(
  "code codes redeem redeemed new free roblox update updates event events here now discord link gems the and for you with use this enjoy limited time reward rewards today live game games server servers patch notes announcement announcements everyone sale".split(" "),
);
const ADA_KATA_KODE = /\bcodes?\b|\bredeem|kode|兑换|コード/i;

function rapikan(x) {
  return String(x).trim().replace(/^[*_~`"'“”]+|[*_~`"'“”,.;:]+$/g, "");
}
function layak(x) {
  if (!BENTUK.test(x) || x.length < 4) return false;
  if (/^\d+$/.test(x) || !/[A-Za-z]/.test(x)) return false;
  if (/^https?|discord\.gg|\.com$/i.test(x)) return false;
  return !BUKAN_KODE.has(x.toLowerCase());
}

/**
 * Kandidat kode dari teks pengumuman. Sengaja dua jalur saja:
 *  1. teks di dalam `backtick` (cara paling umum developer menulis kode), dan
 *  2. di baris yang menyebut code/redeem: token sesudah "code:" dan teks tebal.
 * Hasilnya KANDIDAT — belum tentu kode — sampai dicocokkan dengan data.
 */
export function kandidatKode(teks) {
  const hasil = [];
  const tambah = (x) => {
    const k = rapikan(x);
    if (layak(k) && !hasil.some((h) => h.toLowerCase() === k.toLowerCase())) hasil.push(k);
  };
  const s = String(teks ?? "");
  // Pengumuman yang sama sekali tak menyebut kode → backtick-nya nama menu,
  // perintah, dsb. Lewati seluruhnya.
  if (!ADA_KATA_KODE.test(s)) return hasil;
  for (const [, x] of s.matchAll(/`{1,3}([^`\n]{3,60})`{1,3}/g)) tambah(x);
  for (const baris of s.split("\n")) {
    if (!ADA_KATA_KODE.test(baris)) continue;
    // "Code: ABC123" dan daftar "Codes: ABC123, XYZ789" (dipisah koma).
    const m = baris.match(/\bcodes?\s*[:：–-]\s*[*_`]*([A-Za-z0-9][A-Za-z0-9_!.\-]{2,59}(?:[*_`]*\s*,\s*[*_`]*[A-Za-z0-9][A-Za-z0-9_!.\-]{2,59})*)/i);
    if (m) for (const x of m[1].split(",")) tambah(x);
    for (const [, b] of baris.matchAll(/\*\*([^*\n]{3,60})\*\*/g)) tambah(b);
  }
  return hasil;
}

/** Pengumuman aslinya sudah DIHAPUS developer (flag SOURCE_MESSAGE_DELETED, atau isinya pengganti Discord). */
export const asalDihapus = (m) => !!((m?.flags ?? 0) & 8) || /^\[Original Message Deleted\]$/i.test(String(m?.content ?? "").trim());
/** ID semu untuk waktu tertentu (snowflake) — `after` pada ambilPesan. */
export const idWaktu = (ms) => String((BigInt(Math.max(0, Math.floor(ms - 1420070400000)))) << 22n);

/** Server asal pesan yang di-Follow (message_reference), dipetakan ke game. */
export function asalPesan(m, peta) {
  if (m?.masuk) return m.masuk.asal; // kotak-masuk: sudah ditentukan rapikanKotak
  const ref = m?.message_reference;
  if (!ref?.guild_id) return null;
  const s = peta.get(ref.guild_id);
  return {
    guildId: ref.guild_id,
    game: s?.game ?? null,
    platform: s?.platform ?? null,
    server: s?.server ?? m?.author?.username ?? null,
    url: ref.channel_id && ref.message_id ? `https://discord.com/channels/${ref.guild_id}/${ref.channel_id}/${ref.message_id}` : null,
    ...(s?.mode ? { mode: s.mode } : {}),
    ...(s?.wilayah ? { wilayah: true } : {}),
    ...(s?.komunitas ? { komunitas: true } : {}),
  };
}

/**
 * URL gambar sebuah pesan: lampiran bergambar + gambar embed (bukan thumbnail
 * kecil). URL CDN Discord bertanda tangan dan kedaluwarsa ±24 jam — jangan
 * disimpan; ambil ulang pesannya (ambilSatuPesan) tiap kali butuh.
 */
export function gambarPesan(m, maks = 4) {
  const url = [];
  // Pesan yang di-forward menyimpan gambarnya di message_snapshots.
  for (const x of [m, ...(m?.message_snapshots ?? []).map((s) => s?.message)]) {
    for (const a of x?.attachments ?? []) {
      if (/^image\//i.test(a.content_type ?? "") || /\.(png|jpe?g|webp|gif)(\?|$)/i.test(a.filename ?? a.url ?? "")) url.push(a.url);
    }
    for (const e of x?.embeds ?? []) {
      if (kartuRoblox(e)) continue; // thumbnail game, bukan gambar pengumuman
      if (e.image?.url) url.push(e.image.url);
      else if (e.type === "image" && e.thumbnail?.url) url.push(e.thumbnail.url);
    }
    // Components V2: galeri media (type 12) — attachment:// merujuk lampiran di atas.
    for (const k of komponen(x?.components)) for (const i of k.items ?? []) if (/^https?:/.test(i.media?.url ?? "")) url.push(i.media.url);
  }
  return [...new Set(url.filter(Boolean))].slice(0, maks);
}

// Satu GET ke API Discord, dengan antre ulang bila kena batas laju (429).
async function apiGet(path, { token, fetchImpl }) {
  for (let coba = 0; coba < 5; coba++) {
    const res = await fetchImpl(`${API}${path}`, { headers: { Authorization: `Bot ${token}`, "User-Agent": UA_DISCORD } });
    if (res.status === 429) {
      const tunggu = Number((await res.json().catch(() => ({}))).retry_after ?? 2);
      await new Promise((r) => setTimeout(r, Math.min(tunggu, 10) * 1000));
      continue;
    }
    if (!res.ok) {
      const e = new Error(`HTTP ${res.status}`);
      e.status = res.status;
      throw e;
    }
    return res.json();
  }
  throw Object.assign(new Error("terus kena batas laju"), { status: 429 });
}

// Satu channel Discord menampung paling banyak 15 webhook, dan tiap Follow
// adalah satu webhook. Jadi feed dipecah ke beberapa channel bernama
// kode-resmi, kode-resmi-2, … di server KodeGG; bot membaca semuanya.
// kotak-masuk: pesan yang di-forward/ditempel pemilik situs (src/kotak-masuk.mjs).
export const NAMA_FEED = /^(?:kode-resmi|kotak-masuk)/;

/**
 * ID semua channel feed di server tempat `channel` berada (channel itu sendiri selalu ikut).
 * `nama` lain (update-resmi*, lihat update-resmi.mjs) → hanya channel yang namanya cocok.
 */
export async function channelFeed({ token, channel, nama = NAMA_FEED, fetchImpl = fetch }) {
  const c = await apiGet(`/channels/${channel}`, { token, fetchImpl });
  const semua = await apiGet(`/guilds/${c.guild_id}/channels`, { token, fetchImpl });
  const feed = semua
    .filter((x) => (x.type === 0 || x.type === 5) && nama.test(x.name ?? ""))
    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
    .map((x) => x.id);
  return nama !== NAMA_FEED || feed.includes(channel) ? feed : [channel, ...feed];
}

/** ID pemilik server KodeGG: hanya pesannya yang dibaca di kotak-masuk. */
export async function pemilikServer({ token, channel, fetchImpl = fetch }) {
  const c = await apiGet(`/channels/${channel}`, { token, fetchImpl });
  return (await apiGet(`/guilds/${c.guild_id}`, { token, fetchImpl })).owner_id ?? null;
}

/** Satu pesan channel feed (URL gambarnya segar). */
export async function ambilSatuPesan({ token, channel, id, fetchImpl = fetch }) {
  return apiGet(`/channels/${channel}/messages/${id}`, { token, fetchImpl });
}

/**
 * Pesan channel feed SESUDAH `after` (id pesan, string), urut lama → baru.
 * Paling banyak `maksHalaman` × 100 pesan per panggilan.
 */
export async function ambilPesan({ token, channel, after = null, maksHalaman = 5, fetchImpl = fetch }) {
  const semua = [];
  let kursor = after;
  for (let i = 0; i < maksHalaman; i++) {
    const q = new URLSearchParams({ limit: "100" });
    if (kursor) q.set("after", kursor);
    const batch = await apiGet(`/channels/${channel}/messages?${q}`, { token, fetchImpl });
    if (!Array.isArray(batch) || batch.length === 0) break;
    // Dengan `after`, Discord mengembalikan yang TERBARU dulu → urutkan naik.
    batch.sort((a, b) => (BigInt(a.id) < BigInt(b.id) ? -1 : 1));
    semua.push(...batch);
    kursor = batch.at(-1).id;
    if (batch.length < 100) break;
  }
  return semua;
}
