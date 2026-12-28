// SITUS RESMI GAME (19 Des 2026, diminta pemilik situs) — dibaca terjadwal untuk game yang
// developernya punya situs sendiri, terutama yang channel Discord-nya tak bisa di-Follow. Dipakai
// baca-update.mjs. Tiga gunanya:
//
// 1. Catatan patch & artikel berita → bentuk yang sama dengan pengumuman Discord ({ p, teks }),
//    jadi diringkas, dipagari, dan tampil lewat jalur yang sudah ada (src/update-resmi.mjs).
// 2. Angka di wiki → dibandingkan dengan bacaan sebelumnya. Yang berubah jadi temuan catatan-basi
//    (email), karena panduan di site/src/catatan/ ditulis tangan dari wiki itu. Murni dari tabel
//    HTML, tanpa AI. Catatannya sendiri tak diubah bot.
// 3. Kode redeem di artikel yang belum kita punya → alarm cek-kode (email).
//
// Syarat masuk daftar: robots.txt mengizinkan (atau tak ada), isinya terbaca tanpa menjalankan
// JavaScript, dan masih diisi. UA apa adanya (src/http.mjs). Dicek 19 Des 2026; yang TIDAK cocok
// waktu itu: TLoN (berita terakhir 2023), Guardian Tales (Maret 2026), wiki.32x.dev, MLBB, AFK
// Journey, dan situs HoYoverse (isinya dirender JavaScript; event HoYo sudah dari sumber lain).
// Diablo Immortal (news.blizzard.com) terbaca, tapi halaman gamenya di situs kita sudah pensiun.
// Daftar kode di ns.hagame.gg juga tidak: dimuat dari /api/, yang dilarang robots.txt-nya.
import { createHash } from "node:crypto";
import { fetchAsBrowser } from "./http.mjs";
import { idWaktu } from "./sources/discord.mjs";
import { kodeDariPengumuman } from "./discord-kode.mjs";

const JAM = 36e5, HARI = 24 * JAM;
const JEDA_MS = 250; // antarhalaman di situs yang sama
const WIKI_TIAP_MS = HARI; // wiki dibaca sehari sekali, dan langsung saat ada patch baru
const UMUR_HARI = 7; // sama dengan UMUR_BACA_HARI: artikel yang lebih tua tak dibuka
const UTUH = 0.7; // bacaan dengan <70% isi sebelumnya = halamannya berubah bentuk, bukan datanya
const TEKS_KODE = 20_000;

const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', nbsp: " ", middot: "·", times: "×", deg: "°", rsquo: "’", ndash: "–", mdash: "—" };
const urai = (s) => s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n))).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&([a-z]+);/gi, (m, n) => ENT[n.toLowerCase()] ?? m);
const polos = (h) => urai(String(h ?? "").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const utama = (html) => /<main\b[^>]*>([\s\S]*?)<\/main>/i.exec(html)?.[1] ?? "";

/**
 * Catatan patch di satu halaman, urutan halaman dipertahankan.
 * @returns {{ versi: string, tanggal: string, url: string|null, teks: string }[]}
 */
export function bacaPatch(html) {
  return utama(html).split(/(?=<div class="update")/).filter((b) => b.startsWith('<div class="update"')).flatMap((b) => {
    const kepala = /<h2\b[^>]*>([\s\S]*?)<\/h2>/.exec(b), tanggal = /<time\b[^>]*datetime="(\d{4}-\d{2}-\d{2})/.exec(b)?.[1];
    const judul = polos(kepala?.[1]), versi = /(\d+(?:\.\d+)+)\s*$/.exec(judul)?.[1];
    if (!versi || !tanggal) return [];
    const isi = b.slice(b.indexOf("</header>") + 9)
      .replace(/<p class="modes">([\s\S]*?)<\/p>/g, (_, x) => `\nModes: ${[...x.matchAll(/<span>([\s\S]*?)<\/span>/g)].map((m) => polos(m[1])).join(", ")}\n`)
      .replace(/<li\b[^>]*>/g, "\n- ")
      .replace(/<\/?(?:h[2-5]|li|ul|p|div|section|article)\b[^>]*>/g, "\n");
    const teks = urai(isi.replace(/<[^>]+>/g, " ")).split("\n").map((l) => l.replace(/\s+/g, " ").trim()).filter(Boolean).join("\n");
    return [{ versi, tanggal, url: /href="([^"]+)"/.exec(kepala[1])?.[1] ?? null, teks: `${judul} (${tanggal})\n${teks}` }];
  });
}

const baris = (tabel) => {
  const kolom = [...(/<thead>([\s\S]*?)<\/thead>/.exec(tabel)?.[1] ?? "").matchAll(/<th\b[^>]*>([\s\S]*?)<\/th>/g)].map((m) => polos(m[1]));
  return [...(/<tbody\b[^>]*>([\s\S]*?)<\/tbody>/.exec(tabel)?.[1] ?? "").matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g)].map((m) => ({ kolom, sel: [...m[1].matchAll(/<t[hd]\b[^>]*>([\s\S]*?)<\/t[hd]>/g)].map((x) => x[1]) }));
};
const tabel = (h) => [...h.matchAll(/<table\b[\s\S]*?<\/table>/g)].flatMap((m) => baris(m[0]));
const istilah = (h) => [...h.matchAll(/<dt>([\s\S]*?)<\/dt>\s*<dd>([\s\S]*?)<\/dd>/g)].map((m) => [polos(m[1]), polos(m[2])]);
const tanpaRobux = (s) => s.replace(/\s*(?:or\s+)?[\d,]+ Robux/g, "").trim() || "Robux";

/**
 * Fakta yang dipakai catatan game, dari halaman wiki. Kunci "Tank / AP Sabot" = upgrade di dalam
 * kendaraannya. Deskripsi, gambar, dan harga Robux tak ikut.
 * @param {Record<string,string>} halaman  path → HTML
 * @returns {Record<string, Record<string, Record<string,string>>>}  bagian → nama → kolom → nilai
 */
export function faktaWiki(halaman) {
  const f = {};
  const catat = (bagian, nama, kolom, nilai) => { if (nama && nilai) (((f[bagian] ??= {})[nama]) ??= {})[kolom] = nilai; };
  for (const [path, html] of Object.entries(halaman)) {
    const h = utama(html), [, , bagian, rinci] = path.split("/");
    if (bagian === "weapons") {
      for (const { kolom, sel } of tabel(h)) for (const k of ["Time to kill", "Level", "Scrap"]) if (kolom.includes(k)) catat("Senjata", polos(sel[0]), k, polos(sel[kolom.indexOf(k)]));
    } else if (bagian === "progression") {
      for (const [k, v] of istilah(h)) catat("Score dan Scrap", k, "nilai", v);
      for (const { kolom, sel } of tabel(h)) {
        if (kolom[1] === "Score") catat("Score dan Scrap", polos(sel[0]), "score", polos(sel[1]));
        if (kolom[1] !== "Unlocks") continue;
        for (const m of sel[1].matchAll(/<a\b[^>]*href="\/wiki\/([a-z]+)\/[^"]*"[^>]*>([\s\S]*?)<\/a>\s*<small>([\s\S]*?)<\/small>/g)) {
          if (m[1] === "weapons") continue; // sudah dari tabel senjata
          const b = m[1] === "gear" ? "Gear" : "Scorestreak";
          catat(b, polos(m[2]), "Level", polos(sel[0]));
          catat(b, polos(m[2]), "Scrap", /([\d,]+) Scrap/.exec(polos(m[3]))?.[1] ?? "Free");
        }
      }
    } else if (rinci) {
      const nama = polos(/<h1\b[^>]*>([\s\S]*?)<\/h1>/.exec(h)?.[1]);
      if (bagian === "maps") for (const { kolom, sel } of tabel(h)) if (kolom[0] === "Mode") catat("Map", nama, polos(sel[0]), polos(sel[1]));
      if (bagian === "modes") for (const [k, v] of istilah(h)) catat("Mode", nama, k, v);
      if (bagian === "vehicles") {
        for (const [k, v] of istilah(h)) if (!/robux/i.test(tanpaRobux(v))) catat("Kendaraan", nama, k, tanpaRobux(v));
        for (const o of h.matchAll(/<article class="opt">([\s\S]*?)<\/article>/g)) {
          const opsi = polos(/<b>([\s\S]*?)<\/b>/.exec(o[1])?.[1]), syarat = polos(/<small>([\s\S]*?)<\/small>/.exec(o[1])?.[1]);
          if (!opsi || /^(?:None|Standard)$/.test(opsi)) continue;
          catat("Kendaraan", `${nama} / ${opsi}`, "syarat", syarat);
          for (const s of o[1].matchAll(/<li><span>([^<]*)<\/span><b>([^<]*)<\/b><\/li>/g)) catat("Kendaraan", `${nama} / ${opsi}`, polos(s[1]), polos(s[2]));
        }
      }
    } else if (bagian === "scorestreaks") {
      for (const m of h.matchAll(/<b>([^<]+)<\/b><small>(\d+ kills?)<\/small>/g)) catat("Scorestreak", polos(m[1]), "kill", polos(m[2]));
    }
  }
  return f;
}

/**
 * Rakit & benih di ns.hagame.gg, halaman bahasa Inggris: sejak 26 Des 2026 versi Indonesianya menerjemahkan
 * nama benih, sedangkan catatan kita memakai nama di gamenya.
 */
export function faktaHagame(halaman) {
  const f = {}, catat = (bagian, nama, kolom, nilai) => { if (nama && nilai) (((f[bagian] ??= {})[nama]) ??= {})[kolom] = nilai; };
  for (const html of Object.values(halaman)) {
    const h = utama(html);
    for (const { kolom, sel } of tabel(h)) {
      const bagian = kolom[0] === "Rafts" ? "Rakit" : /seeds$/.test(kolom[0] ?? "") ? "Benih" : null;
      if (bagian) kolom.forEach((k, i) => i && catat(bagian, polos(sel[0]), k, polos(sel[i])));
    }
  }
  return f;
}

// Bagian wiki yang catatannya cuma memuat sebagian. "tertulis": dilaporkan bila angka lamanya ada di
// catatan; "disebut": bila namanya ada di catatan (catatannya menghitung angka turunan). Bagian lain
// ditulis lengkap di catatan, jadi semua perubahannya dilaporkan.
const PANTAU = { Kendaraan: "tertulis", Benih: "disebut" };

const hitung = (f) => Object.values(f ?? {}).reduce((a, b) => a + Object.keys(b ?? {}).length, 0);
/** Bacaan wiki masih masuk akal dibanding sebelumnya? Semua bagian ada & tak menyusut drastis. */
export const faktaUtuh = (baru, lama) => hitung(baru) > 0 && (!lama || Object.keys(lama).every((b) => hitung({ b: baru[b] ?? {} }) >= UTUH * hitung({ b: lama[b] })));

const angka = (s) => (String(s).match(/\d+(?:[.,]\d+)*/g) ?? []).map((x) => (/^\d{1,3}(?:[.,]\d{3})+$/.test(x) ? x.replace(/[.,]/g, "") : x.replace(",", ".")));
// Nama berdiri sendiri: "SO-2" bukan bagian "SO-20", "Tank" bukan "tanker".
const memuat = (teks, nama) => nama.split(" / ").every((n) => new RegExp(`(?<![\\p{L}\\p{N}-])${n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\p{L}\\p{N}])`, "u").test(teks));

/**
 * Perbedaan dua bacaan wiki yang menyangkut catatan gamenya, dikelompokkan per bagian.
 * Bagian yang catatannya cuma sebagian disaring menurut PANTAU.
 * Yang sudah tertulis benar di catatan dilewati (catatannya diperbarui lebih dulu dari bacaan bot).
 * @param {{ no:string, bagian:string, teks:string }[]} poin  poinCatatan (src/catatan-basi.mjs)
 */
export function bedaWiki(lama, baru, poin) {
  const out = [];
  for (const bagian of new Set([...Object.keys(lama ?? {}), ...Object.keys(baru ?? {})])) {
    const a = lama[bagian] ?? {}, b = baru[bagian] ?? {}, rincian = [], kena = new Set();
    let ubah = false;
    for (const nama of new Set([...Object.keys(a), ...Object.keys(b)])) {
      const milik = poin.filter((p) => memuat(p.teks, nama)), opsi = nama.includes(" / ");
      if (!a[nama] || !b[nama]) {
        if (opsi ? !milik.length || b[nama] : b[nama] && milik.length) continue; // upgrade baru tak dicatat; yang baru sudah ditulis
        if (!b[nama] && !milik.length && bagian !== "Score dan Scrap") continue;
        rincian.push(b[nama] ? `${nama}: baru (${Object.entries(b[nama]).map(([k, v]) => `${k} ${v}`).join(", ")})` : `${nama}: dihapus dari wiki`);
        if (!b[nama]) ubah = true;
        for (const p of milik) kena.add(p.bagian);
        continue;
      }
      for (const k of new Set([...Object.keys(a[nama]), ...Object.keys(b[nama])])) {
        const x = a[nama][k] ?? null, y = b[nama][k] ?? null;
        if (x === y) continue;
        const dulu = angka(x ?? ""), kini = angka(y ?? ""), hilang = dulu.filter((n) => !kini.includes(n)), muncul = kini.filter((n) => !dulu.includes(n));
        const tertulis = milik.filter((p) => hilang.some((n) => angka(p.teks).includes(n)));
        if (PANTAU[bagian] === "tertulis" && !(k === "Cost" || tertulis.length)) continue;
        if (PANTAU[bagian] === "disebut" && !milik.length) continue;
        if (bagian !== "Map" && muncul.length && !tertulis.length && milik.some((p) => muncul.every((n) => angka(p.teks).includes(n)))) continue;
        rincian.push(`${nama}, ${k}: ${x === null ? `baru (${y})` : y === null ? "dihapus" : `${x} jadi ${y}`}`);
        ubah = true;
        for (const p of tertulis.length ? tertulis : milik) kena.add(p.bagian);
      }
    }
    if (rincian.length) out.push({ no: `wiki:${bagian}`, bagian, jenis: ubah ? "berubah" : "tambahan", rincian, catatan: [...kena] });
  }
  return out;
}

const sidik = (s) => createHash("sha1").update(s).digest("hex");
/** ID berbentuk ID pesan Discord (waktunya bisa dibaca waktuId), tetap sama untuk artikel yang sama. */
export const idSitus = (kunci, waktu) => String(BigInt(idWaktu(Date.parse(waktu))) + BigInt(parseInt(sidik(kunci).slice(0, 5), 16)));

/** Isi elemen pertama yang cocok dengan `pola`, sampai tag penutup pasangannya. */
export function isiElemen(html, pola) {
  const m = pola.exec(html);
  if (!m) return "";
  const tag = /^<([a-z0-9]+)/i.exec(m[0])[1], mulai = m.index + m[0].length;
  const re = new RegExp(`<(/?)${tag}\\b[^>]*>`, "gi");
  re.lastIndex = mulai;
  for (let dalam = 1, t; (t = re.exec(html)); ) if (!(dalam += t[1] ? -1 : 1)) return html.slice(mulai, t.index);
  return html.slice(mulai);
}
export const barisTeks = (h) => urai(h.replace(/<(script|style|template)\b[\s\S]*?<\/\1>/gi, "").replace(/<li\b[^>]*>/gi, "\n- ").replace(/<br\s*\/?>|<\/?(?:h[1-6]|li|ul|ol|p|div|section|article|tr|table)\b[^>]*>/gi, "\n").replace(/<\/t[dh]>/gi, " | ").replace(/<[^>]+>/g, ""))
  .split("\n").map((l) => l.replace(/\s+/g, " ").trim()).filter(Boolean).join("\n");
const artikel = (judul, isi, o = {}) => { const teks = barisTeks(isi ?? ""); return judul && teks ? { teks: `${polos(judul)}\n${teks}`, ...o } : null; };
const detik = (x) => new Date(Number(x) * 1000).toISOString();
// Wuthering Waves: artikel yang bukan kabar isi game (lomba karya, pemenang, profil karakter, cerita).
const BUKAN_KABAR_WUWA = /winners? reveal|fan ?(?:creation|art)|creative event|battle rush|photo (?:challenge|contest)|wallpaper|discord quest|resonator (?:review|reveal)|profile reveal|region preview|post-lament anthropocene|wutherium geographic|pioneer observations|model set/i;

export const SITUS = {
  "voxel-wars": {
    platform: "roblox",
    nama: "voxelwars.gg",
    asal: "https://voxelwars.gg",
    patch: "/patch-notes",
    peta: "/sitemap.xml",
    // Detail per senjata (41 halaman) tak perlu: tabel di /wiki/weapons sudah memuat semuanya.
    wiki: /^\/wiki\/(?:weapons|progression|scorestreaks|vehicles|(?:vehicles|maps|modes)\/[a-z0-9-]+)$/,
    fakta: faktaWiki,
  },
  "native-southerner": {
    platform: "roblox",
    nama: "ns.hagame.gg",
    asal: "https://ns.hagame.gg", // robots.txt: selain /api/ dan /live/ boleh
    tiapJam: 3,
    berita: ["/id/updates/"],
    daftar: (html) => [...html.matchAll(/href="(\/id\/updates\/((\d{4}-\d{2}-\d{2})[a-z0-9-]*)\/)"/g)].map((m) => ({ kunci: m[2], path: m[1], tanggal: m[3] })),
    isi: (html) => artikel(/<h1\b[^>]*>([\s\S]*?)<\/h1>/.exec(html)?.[1], isiElemen(html, /<div\b[^>]*class="prose"[^>]*>/)),
    wiki: ["/en/wiki/rafts/", "/en/wiki/plants/"],
    bentuk: 2, // naikkan bila kolom yang dibaca berubah: bacaan lama tak bisa dibandingkan
    fakta: faktaHagame,
  },
  adoptme: {
    platform: "roblox",
    nama: "playadopt.me",
    asal: "https://www.playadopt.me", // robots.txt: semua boleh
    tiapJam: 6,
    berita: ["/news"],
    // Daftarnya tak bertanggal: yang muncul sesudah bot memantau memakai waktu ditemukan, dan tanggal
    // "Published" di artikelnya menahan artikel lama yang masuk daftar lagi.
    daftar: (html) => [...html.matchAll(/href="(\/news\/([a-z0-9-]+))"/g)].map((m) => ({ kunci: m[2], path: m[1] })),
    isi(html) {
      const h = utama(html).replace(/<noscript\b[\s\S]*?<\/noscript>/gi, ""), terbit = Date.parse(`${/Published:(?:\s|<[^>]+>)*([A-Z][a-z]{2}, [A-Z][a-z]{2} \d{2}, \d{4})/.exec(h)?.[1]} UTC`);
      const a = artikel(/<h1\b[^>]*>([\s\S]*?)<\/h1>/.exec(h)?.[1], h.slice(h.search(/Published:/)));
      return a && terbit ? { ...a, terbit } : null;
    },
    bolehKosong: true, // sebagian artikel lama tak punya isi untuk pembaca tanpa JavaScript
  },
  nikki: {
    platform: "mobile",
    nama: "infinitynikki.infoldgames.com",
    asal: "https://infinitynikki.infoldgames.com",
    tiapJam: 3,
    // Daftar beritanya dirender JavaScript, tapi tiap artikel bernomor urut dan terbaca. 674 =
    // nomor terakhir saat bot mulai memantau.
    nomor: { mulai: 674, maju: 6, path: (n) => `/en/news/${n}` },
    isi(html) {
      const d = JSON.parse(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/.exec(html)?.[1] ?? "{}").props?.pageProps?.pageData;
      return d?.id && d.publish_time ? artikel(d.title, d.content_html, { waktu: new Date(Number(d.publish_time)).toISOString() }) : null;
    },
  },
  endfield: {
    platform: "mobile",
    nama: "endfield.gryphline.com",
    asal: "https://endfield.gryphline.com",
    tiapJam: 3,
    berita: ["/en-us/news"],
    daftar: (html) => [...html.matchAll(/\\"cid\\":\\"(\d+)\\"[\s\S]{0,1500}?\\"displayTime\\":(\d{10})/g)].map((m) => ({ kunci: m[1], path: `/en-us/news/${m[1]}`, waktu: detik(m[2]) })),
    isi: (html) => artikel(/<h1\b[^>]*>([\s\S]*?)<\/h1>/.exec(html)?.[1], isiElemen(html, /<div\b[^>]*NoticeDetail_content__[^>]*>/)),
  },
  nte: {
    platform: "mobile",
    nama: "nte.perfectworld.com",
    asal: "https://nte.perfectworld.com",
    tiapJam: 3,
    teksMaks: 14_000, // catatan update 1.6: 13.897 huruf, fitur barunya ada di sepertiga terakhir
    berita: ["/en/article/news/gamenews/index.html", "/en/article/news/gamebroad/index.html", "/en/article/news/gameevent/index.html"],
    daftar: (html) => [...html.matchAll(/href="(\/en\/article\/news\/\w+\/(\d{4})(\d{2})(\d{2})\/(\d+)\.html)"/g)].map((m) => ({ kunci: m[5], path: m[1], tanggal: `${m[2]}-${m[3]}-${m[4]}` })),
    isi: (html) => artikel(isiElemen(html, /<h1\b[^>]*articleTitle[^>]*>/), isiElemen(html, /<div\b[^>]*class="articleContent"[^>]*>/)),
  },
  wuwa: {
    platform: "mobile",
    nama: "wutheringwaves.kurogames.com", // robots.txt: tak ada larangan
    // Halaman beritanya dirender JavaScript dari JSON publik ini; pembaca diarahkan ke halamannya.
    asal: "https://hw-media-cdn-mingchao.kurogame.com",
    tautan: (kunci) => `https://wutheringwaves.kurogames.com/en/main/news/detail/${kunci}`,
    tiapJam: 3,
    mulai: "2026-12-22T09:00:00Z", // yang lebih tua sudah ditulis tangan di catatannya
    teksMaks: 14_000, // konten baru di patch notes 4.0 saja 10.961 huruf, sesudahnya optimasi & bug
    berita: ["/akiwebsite/website2.0/json/G152/en/ArticleMenu.json"],
    // Daftarnya memuat semua artikel sejak 2024 (750+), waktunya UTC+8. 40 terbaru = sekitar enam minggu.
    daftar: (json) => JSON.parse(json).sort((a, b) => b.startTime.localeCompare(a.startTime)).slice(0, 40).filter((a) => !BUKAN_KABAR_WUWA.test(a.articleTitle))
      .map((a) => ({ kunci: String(a.articleId), path: `/akiwebsite/website2.0/json/G152/en/article/${a.articleId}.json`, waktu: new Date(`${a.startTime.replace(" ", "T")}+08:00`).toISOString() })),
    // Jadwal versi sering cuma gambar, tapi tanggalnya ada di judul.
    isi(json) { const d = JSON.parse(json); return artikel(d.articleTitle, d.articleContent) ?? (d.articleTitle ? { teks: polos(d.articleTitle) } : null); },
  },
};

/**
 * Baca semua situs. Kegagalan satu situs tak mengganggu yang lain; keadaan lamanya dipertahankan.
 * @param {object} lama     `situs` di data/situs-resmi.json
 * @param {object} catatan  ID game → catatan game
 * @param {(id:string, game:string, waktu:string) => boolean} sudah  artikelnya sudah diringkas &
 *   dibandingkan → tak perlu dibuka lagi. Yang belum (API gagal) dibuka lagi di giliran berikutnya.
 * @returns {Promise<{ keadaan: object, pesan: {p:object, teks:string}[], temuan: object[], log: string[] }>}
 */
export async function bacaSitus(lama, { catatan = {}, poinCatatan = () => [], sudah = () => false, situs = SITUS, now = Date.now(), ambil = fetchAsBrowser, jeda = JEDA_MS } = {}) {
  const iso = new Date(now).toISOString();
  const hasil = await Promise.all(Object.entries(situs).map(async ([game, s]) => {
    const dulu = lama?.[game] ?? null, kini = structuredClone(dulu ?? {}), pesan = [], temuan = [], log = [];
    let dibuka = 0;
    const buka = async (path) => {
      if (dibuka++ && jeda) await new Promise((ok) => setTimeout(ok, jeda));
      const r = await ambil(s.asal + path, { signal: AbortSignal.timeout(25_000) });
      if (!r.ok) throw new Error(`${s.asal}${path} → HTTP ${r.status}`);
      return r.text();
    };
    kini.terbit ??= {};
    // Yang cuma bertanggal dan muncul sesudah bot memantau memakai waktu bot menemukannya; selain
    // itu tengah hari tanggalnya. Disimpan, karena ID-nya diturunkan dari waktu ini.
    const terbit = (kunci, { waktu = null, tanggal = null }) => {
      if (kini.terbit[kunci]) return kini.terbit[kunci];
      const tengah = Date.parse(`${tanggal}T12:00:00Z`);
      const t = !waktu && !tanggal ? (dulu ? now : now - (UMUR_HARI + 1) * HARI) : waktu ? Date.parse(waktu) : dulu && Math.abs(now - tengah) <= 2 * HARI ? now : Math.min(now, tengah);
      return (kini.terbit[kunci] = new Date(t).toISOString());
    };
    const kirim = (kunci, waktu, path, teks) => {
      const url = s.tautan?.(kunci) ?? new URL(path, s.asal).href;
      // Yang sudah ditulis tangan di catatan tak perlu ringkasan otomatis.
      if ((catatan[game]?.update ?? []).some((u) => u.url === url)) return;
      const { kode } = kodeDariPengumuman(teks.slice(0, TEKS_KODE), { asal: s.nama, waktu });
      pesan.push({ p: { id: idSitus(`${game}:${kunci}`, waktu), waktu, game, kunci, platform: s.platform, server: s.nama, situs: true, url, cuplikan: teks.slice(0, 300), kode, ...(s.teksMaks ? { teksMaks: s.teksMaks } : {}) }, teks });
    };
    try {
      if (dulu && !dulu.gagalSejak && now - Date.parse(dulu.dibaca ?? 0) < ((s.tiapJam ?? 1) - 0.5) * JAM) return { game, kini, pesan, temuan, log };
      let adaBaru = false;
      if (s.patch) {
        const daftar = bacaPatch(await buka(s.patch));
        if (!daftar.length) throw new Error(`${s.patch}: tak ada patch yang terbaca, bentuk halamannya mungkin berubah`);
        const baru = dulu ? daftar.filter((x) => !kini.terbit[x.versi]) : [];
        for (const x of baru) log.push(`${s.nama}: patch baru ${x.versi} (${x.tanggal})`);
        for (const x of daftar) kirim(x.versi, terbit(x.versi, x), x.url ?? s.patch, x.teks);
        adaBaru = baru.length > 0;
      } else {
        const muda = (t) => now - new Date(t).getTime() <= UMUR_HARI * HARI;
        let daftar = [];
        if (s.nomor) {
          const n = (kini.nomor ??= { maks: s.nomor.mulai, kosong: [] });
          const coba = new Set([...Object.keys(kini.terbit).map(Number), ...n.kosong, ...Array.from({ length: s.nomor.maju }, (_, i) => n.maks + 1 + i)]);
          daftar = [...coba].map((k) => ({ kunci: String(k), path: s.nomor.path(k) }));
        } else {
          for (const path of s.berita) daftar.push(...s.daftar(await buka(path)));
          daftar = [...new Map(daftar.map((x) => [x.kunci, x])).values()];
          if (!daftar.length) throw new Error("daftar beritanya kosong, bentuk halamannya mungkin berubah");
        }
        const kosong = [], ada = [];
        for (const x of daftar) {
          const kenal = kini.terbit[x.kunci] ?? (s.nomor ? null : terbit(x.kunci, x));
          if (kenal && (!muda(kenal) || Date.parse(kenal) < Date.parse(s.mulai) || sudah(idSitus(`${game}:${x.kunci}`, kenal), game, kenal))) continue;
          const a = s.isi(await buka(x.path));
          if (!a && s.bolehKosong) { log.push(`${s.nama}: ${x.path} kosong, dilewati`); continue; }
          if (a?.terbit && !muda(a.terbit)) { kini.terbit[x.kunci] = new Date(a.terbit).toISOString(); continue; }
          if (!a) {
            if (!s.nomor) throw new Error(`${x.path}: isinya tak terbaca, bentuk halamannya mungkin berubah`);
            kosong.push(Number(x.kunci));
            continue;
          }
          ada.push(Number(x.kunci));
          const waktu = kenal ?? terbit(x.kunci, a);
          if (muda(waktu)) kirim(x.kunci, waktu, x.path, a.teks);
        }
        if (s.nomor) {
          const maks = Math.max(kini.nomor.maks, ...ada);
          // Nomor yang dilompati bisa terbit belakangan (674 terbit sehari sebelum 673).
          kini.nomor = { maks, kosong: kosong.filter((k) => k < maks).sort((a, b) => a - b).slice(-10) };
        }
        // Yang tua tak perlu diingat, kecuali masih di daftar (kalau dilupakan, tanggalnya dihitung ulang).
        const masih = new Set(daftar.map((x) => x.kunci));
        kini.terbit = Object.fromEntries(Object.entries(kini.terbit).filter(([k, t]) => now - Date.parse(t) <= 30 * HARI && (s.nomor ? muda(t) : true) || (!s.nomor && masih.has(k))));
        if (pesan.length) log.push(`${s.nama}: ${pesan.length} artikel dibuka`);
        adaBaru = !!dulu && pesan.some(({ p }) => !dulu.terbit?.[p.kunci]);
      }
      if (s.wiki && (adaBaru || !kini.fakta || !(now - Date.parse(kini.faktaPada) < WIKI_TIAP_MS))) {
        const path = Array.isArray(s.wiki) ? s.wiki : [...new Set([...(await buka(s.peta)).matchAll(/<loc>\s*([^<\s]+)/g)].map((m) => new URL(m[1]).pathname).filter((p) => s.wiki.test(p)))];
        const halaman = {};
        for (const p of path) halaman[p] = await buka(p);
        const fakta = s.fakta(halaman);
        if (!faktaUtuh(fakta, kini.fakta)) throw new Error(`wiki terbaca tak lengkap (${hitung(fakta)} dari ${hitung(kini.fakta)} entri), bentuk halamannya mungkin berubah`);
        const beda = kini.fakta && (kini.bentuk ?? 1) === (s.bentuk ?? 1) && catatan[game] ? bedaWiki(kini.fakta, fakta, poinCatatan(catatan[game], now)) : [];
        if (beda.length) temuan.push({ id: idSitus(`${game}:wiki:${JSON.stringify(beda)}`, iso), game, waktu: iso, url: s.asal + (Array.isArray(s.wiki) ? s.wiki[0] : "/wiki"), situs: s.nama, poin: beda });
        log.push(`${s.nama}: wiki dibaca, ${hitung(fakta)} entri dari ${path.length} halaman${beda.length ? `, ${beda.reduce((a, b) => a + b.rincian.length, 0)} perubahan` : ""}`);
        Object.assign(kini, { fakta, faktaPada: iso, ...(s.bentuk && { bentuk: s.bentuk }) });
      }
      kini.dibaca = iso;
      delete kini.gagalSejak;
      delete kini.galat;
    } catch (e) {
      kini.gagalSejak ??= iso;
      kini.galat = String(e.message ?? e).slice(0, 160);
      log.push(`::warning title=Situs resmi ${s.nama}::${kini.galat}`);
    }
    return { game, kini, pesan, temuan, log };
  }));
  return { keadaan: Object.fromEntries(hasil.map((h) => [h.game, h.kini])), pesan: hasil.flatMap((h) => h.pesan), temuan: hasil.flatMap((h) => h.temuan), log: hasil.flatMap((h) => h.log) };
}
