// Sumber kode RESMI dari channel YouTube developer (Des 2026).
//
// YouTube menyediakan feed RSS publik per channel (15 video terbaru, judul +
// deskripsi) — tanpa kunci API, tanpa login, dan tak memakai kuota YouTube Data
// API (kuota itu habis untuk upload video kita). Diuji 16 Des 2026 pada 19
// channel resmi game mobile: hampir semua developer TIDAK menulis kode di
// deskripsi video (kode diumumkan di livestream, HoYoLAB, X, atau Discord).
// Satu pengecualian yang konsisten: Honkai Impact 3rd menulis kode ulang tahun
// karakter di deskripsi videonya —
//     Kiana's Gift: N61QCLK6JK
//     ※ Kiana's Gift Validity: Today ~ 23:59, JAN 6, 2027 (UTC+8)
// dan 7 dari 7 kode itu muncul di YouTube 9–12 jam sebelum sumber kita yang
// lain (satu bahkan 13 hari: ZBL0W0QI8T). Karena itu baru HI3 yang dipasang.
//
// Pembacaan sengaja KETAT: hanya baris "<nama>'s Gift: KODE" / "Code: KODE".
// Pencocokan longgar pada uji coba yang sama menghasilkan "kode" palsu dari
// nama karakter & event di judul video (Genshin "Anastasya", WuWa
// "NEWFEDERATION").
//
// Sumber ini PELENGKAP: tak pernah meng-cover game (covered kosong), jadi tak
// bisa mengarsipkan kode lain bila hanya ia yang berhasil ditarik.

export const KANAL = {
  hi3: { channelId: "UCko6H6LokKM__B03i5_vBQQ", nama: "Honkai Impact 3rd" },
};
export const SUMBER = "YouTube";
const FEED = (id) => `https://www.youtube.com/feeds/videos.xml?channel_id=${id}`;
// Video lebih tua dari ini diabaikan (kode ulang tahun HI3 berlaku 30 hari).
const UMUR_MAKS_MS = 45 * 864e5;
// Tanpa keterangan masa berlaku, kode hanya dipercaya dari video yang baru.
const UMUR_TANPA_BATAS_MS = 14 * 864e5;
const BULAN = { JAN: 0, FEB: 1, MAR: 2, APR: 3, MAY: 4, JUN: 5, JUL: 6, AUG: 7, SEP: 8, OCT: 9, NOV: 10, DEC: 11 };

const BARIS_KODE = /^\s*(?:[^\n:]{0,40}?['’]s\s+gift|(?:redemption\s+|redeem\s+)?code)\s*[:：]\s*([A-Za-z0-9]{6,20})\s*$/i;
const BARIS_BERLAKU = /validity\s*:.*?(\d{1,2}):(\d{2}),\s*([A-Z]{3})\s+(\d{1,2})(?:,\s*(\d{4}))?\s*\(UTC([+-]\d{1,2})\)/i;

const dekode = (s) =>
  String(s ?? "")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");

/** Video dari feed RSS: { judul, deskripsi, terbit, url }. */
export function bacaFeed(xml) {
  return [...String(xml).matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => ({
    judul: dekode(e.match(/<title>([\s\S]*?)<\/title>/)?.[1]),
    deskripsi: dekode(e.match(/<media:description>([\s\S]*?)<\/media:description>/)?.[1]),
    terbit: e.match(/<published>(.*?)<\/published>/)?.[1] ?? null,
    url: e.match(/<link rel="alternate" href="(.*?)"/)?.[1] ?? null,
  }));
}

/** "Today ~ 23:59, DEC 29 (UTC+8)" → ISO. Tahun kosong = kemunculan pertama
 * tanggal itu sejak video terbit (kode Desember dari video November = tahun sama,
 * kode Januari dari video Desember = tahun berikutnya). */
export function masaBerlaku(baris, terbitIso) {
  const m = String(baris).match(BARIS_BERLAKU);
  if (!m) return null;
  const [, jam, menit, bln, tgl, thn, utc] = m;
  const b = BULAN[bln.toUpperCase()];
  if (b === undefined) return null;
  const terbit = Date.parse(terbitIso ?? "") || Date.now();
  // "23:59" = sampai AKHIR menit itu (sama dengan sumber lain: 15:59:59 UTC).
  const pada = (y) => Date.UTC(y, b, Number(tgl), Number(jam) - Number(utc), Number(menit), 59);
  let y = thn ? Number(thn) : new Date(terbit).getUTCFullYear();
  if (!thn && pada(y) < terbit) y += 1;
  return new Date(pada(y)).toISOString();
}

/** Kode dari satu feed. Murni (tanpa jaringan) supaya mudah dites. */
export function parseYoutube(xml, game, meta, now = Date.now()) {
  const items = [], expiredItems = [];
  for (const v of bacaFeed(xml)) {
    const terbit = Date.parse(v.terbit ?? "");
    if (!terbit || now - terbit > UMUR_MAKS_MS) continue;
    const baris = v.deskripsi.split("\n");
    const berlaku = baris.map((b) => masaBerlaku(b, v.terbit)).find(Boolean) ?? null;
    for (const b of baris) {
      const code = b.match(BARIS_KODE)?.[1];
      if (!code || !/\d/.test(code)) continue; // kode HI3 selalu bercampur angka
      const base = { game, gameName: meta.name, code, reward: null, source: SUMBER, sourceUrl: v.url, date: new Date(terbit).toISOString(), claimUrl: null, perm: false };
      if (berlaku && Date.parse(berlaku) <= now) {
        expiredItems.push({ ...base, endsAt: berlaku, status: "expired", expiredAt: berlaku, expiredBy: "sumber" });
      } else if (berlaku || now - terbit <= UMUR_TANPA_BATAS_MS) {
        items.push({ ...base, endsAt: berlaku, status: "active" });
      }
    }
  }
  return { items, expiredItems };
}

export async function fetchYoutube({ games, userAgent, log = () => {} }) {
  // tarikan (lihat mergeWithPrevious, archive.mjs): hanya kegagalan yang dicatat. Kode
  // yang lenyap dari feed yang terbaca cuma berarti videonya sudah lama.
  const hasil = { items: [], expiredItems: [], expired: new Set(), covered: new Set(), tarikan: new Map(), failed: 0 };
  for (const [game, k] of Object.entries(KANAL)) {
    const meta = games[game];
    if (!meta) continue;
    try {
      const res = await fetch(FEED(k.channelId), { headers: { "User-Agent": userAgent, Accept: "application/atom+xml, application/xml" } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const xml = await res.text();
      if (!xml.includes("<entry>")) throw new Error("feed tanpa video — format berubah?");
      const { items, expiredItems } = parseYoutube(xml, game, meta);
      hasil.items.push(...items);
      hasil.expiredItems.push(...expiredItems);
      for (const it of expiredItems) hasil.expired.add(`${game}:${it.code}`);
      log(`[${game}] ✓ YouTube resmi: ${items.length} aktif + ${expiredItems.length} lewat masa berlaku`);
    } catch (err) {
      hasil.failed++;
      hasil.tarikan.set(`${game}:${SUMBER}`, false);
      log(`[${game}] · YouTube resmi gagal: ${err.message}`);
    }
  }
  return hasil;
}
