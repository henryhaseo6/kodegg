// KODE YANG HANYA ADA DI SITUS EDITORIAL (Step 2, disetujui pemilik situs 16 Des 2026).
//
// Beebom, Techwiser, dan kawan-kawan kadang memuat kode sebelum RoCodes/Roblox Den, dan ada game
// ramai yang belum punya halaman di keduanya (Shinobi Origins, 27 ribu pemain, 21 Des 2026). Kodenya
// boleh tampil dengan syarat ketat, karena daftar "aktif" situs editorial sering memuat kode mati:
//   1. minimal 2 situs mencantumkannya aktif (tiap situs dihitung sekali). Untuk game yang belum dicatat
//      RoCodes/Den cukup Beebom (keputusan pemilik situs 21 Des 2026), karena jarang ada situs keduanya.
//      Sejak 25 Des 2026 Beebom saja juga cukup untuk game lain, HANYA untuk kode yang ditandainya "NEW" di
//      artikel yang diperbarui ≤7 hari. Diukur di 120 halaman: kode bertanda NEW yang kita kenal 78% masih
//      hidup, yang tak bertanda 55%. Dari 58 kode yang ditambahkannya 18–25 Des tanpa RoCodes/Den, 15
//      belakangan terbukti tertulis di Discord resminya;
//   2. tak ada di daftar expired situs mana pun;
//   3. belum tercatat di RoCodes/Den maupun arsip kita;
//   4. tampil CEK DULU, tanpa BARU dan tanpa notifikasi (`bulk`);
//   5. diarsipkan sesudah 7 hari bila tak ada sumber lain yang mencantumkannya (cek-mandek).
// Kode yang juga ditulis developer (deskripsi game / Discord resmi) sudah terkonfirmasi: tanpa CEK DULU.
import { kunciKode, kodeMirip } from "./deskripsi-kode.mjs";

const MIN_SITUS = 2;
const SITUS_CEPAT = "Beebom"; // satu-satunya yang tanda NEW-nya sudah diukur
const NEW_HARI = 7;
// Kata halaman yang bukan kode. Satu situs saja tak punya pembanding, jadi salah baca harus berhenti di sini.
const KATA_HALAMAN = new Set(["new", "latest", "code", "codes", "active", "working", "expired", "redeem", "shop", "launch", "open", "type", "enjoy", "enter", "click", "note", "free", "reward", "rewards"]);
const HALAMAN_BASI_HARI = 60; // sama dengan sources/editorial.mjs: daftar aktif halaman tua tak dipercaya
const KODE = /^[A-Za-z0-9_!.\-?&+$#@*]{3,60}$/; // tanpa spasi: judul langkah bertebal ("Kuromu Chakra") bukan kode

const teks = (h) =>
  String(h ?? "")
    .replace(/<button\b[\s\S]*?<\/button>/gi, " ")
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;|&#160;/g, " ").replace(/&amp;|&#0?38;/g, "&").replace(/&#8217;|&#0?39;|&rsquo;/g, "'").replace(/&#8211;|&ndash;/g, "–").replace(/&quot;|&#34;/g, '"')
    .replace(/&#(\d{4,6});/g, (m, n) => (Number(n) <= 0x10ffff ? String.fromCodePoint(Number(n)) : m)) // emoji di nama Title (Fisch)
    .replace(/[\u200b-\u200f\u2060-\u206f\ufeff]/g, "")
    .replace(/\s+/g, " ")
    .trim();

/** Jenis bagian halaman menurut judulnya: "aktif", "mati", atau null (bukan daftar kode). */
function jenisJudul(judul) {
  const t = teks(judul);
  // Dicocokkan di awal judul: nama gamenya sendiri bisa memuat kata-kata ini ("Find The Anomaly").
  if (/^(how|why|where|what|when|which|redeem|can|do|does|is|are|faqs?)\b|\bnot working\b/i.test(t)) return null;
  if (/\b(expired|inactive|invalid)\b|\bold (?:\S+ ){0,6}codes\b/i.test(t) && !/^all new\b/i.test(t)) return "mati";
  return /\bcodes?\b/i.test(t) && /\b(active|working|new|newest|latest|current|valid|available|all)\b/i.test(t) ? "aktif" : null;
}

/**
 * Daftar kode satu halaman editorial, dibaca ketat: hanya <li> yang DIBUKA teks tebal, di bawah judul
 * daftar aktif / expired. Teks tebal di bagian lain (langkah redeem, FAQ) tak pernah terbaca. Murni.
 * `baru` = situsnya menandai kode itu "NEW" dan artikelnya diperbarui ≤7 hari.
 * @returns {{aktif:{code:string,reward:string|null,baru?:true}[], mati:string[]}}
 */
export function bacaKetat(html, now = Date.now()) {
  const h = String(html ?? "").replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, " ");
  const judul = [...h.matchAll(/<h([2-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)];
  const aktif = new Map(), mati = new Set();
  const diubah = Date.parse(String(html ?? "").match(/"dateModified"\s*:\s*"([^"]+)"/)?.[1] ?? "");
  const segar = now - diubah <= NEW_HARI * 864e5; // tanggal tak terbaca = tidak segar
  judul.forEach((j, i) => {
    const jenis = jenisJudul(j[2]);
    if (!jenis) return;
    for (const [, isi] of h.slice(j.index + j[0].length, judul[i + 1]?.index).matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)) {
      const m = /^(?:[\s\u200b-\u206f\ufeff]|<(?!strong\b|b\b|code\b)[^>]*>)*<(strong|b|code)\b[^>]*>([\s\S]*?)<\/\1>([\s\S]*)$/i.exec(isi);
      const polos = !m && jenis === "mati" ? teks(isi).split(/\s|:/)[0] : null; // Beebom menulis kode expired tanpa tebal
      const code = m ? teks(m[2]).replace(/\s*:$/, "") : polos;
      if (!code || !KODE.test(code)) continue;
      if (jenis === "mati") { mati.add(code); continue; }
      const sisa = teks(m[3]);
      const reward = sisa.replace(/\(\s*(new|latest)?\s*!?\)/gi, "").replace(/^[\s:–—-]+/, "").trim();
      if (!aktif.has(code)) aktif.set(code, { code, reward: reward && reward.length <= 200 ? reward : null, ...(segar && /\(\s*new\s*!?\s*\)/i.test(sisa) ? { baru: true } : {}) });
    }
  });
  const basi = diubah && now - diubah > HALAMAN_BASI_HARI * 864e5;
  return { aktif: basi ? [] : [...aktif.values()], mati: [...mati] };
}

/** Langkah redeem dari artikel editorial, hanya sebagai fakta nama tombol (kalimatnya disusun situs, lib/robloxSteps.mjs). Murni. */
export function langkahEditorial(html) {
  const m = /<h[2-3]\b[^>]*>(?:(?!<\/h)[\s\S])*?how to redeem[\s\S]*?<\/h[2-3]>([\s\S]*?)(?=<h[2-3]\b|$)/i.exec(String(html ?? ""));
  // Beebom membuka kutip dengan &lsquo; dan menutupnya dengan ' biasa: disamakan, supaya "I've" di dalamnya tak memotong nama tombol.
  const kutip = (s) => s.replace(/(?:&lsquo;|‘)([^<]{2,40}?)['’](?=[\s.,)]|$)/g, (_, x) => `“${x.replace(/'/g, "’")}”`);
  return m ? [...m[1].matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)].map((x) => teks(kutip(x[1]))).filter(Boolean).slice(0, 8) : [];
}

/** Situs yang halamannya terbukti membahas game yang sama: minimal 2 kodenya sudah kita kenal. Murni. */
function situsSegame(situs, kenal) {
  const kunciKenal = new Set([...kenal].map(kunciKode));
  const perlu = Math.min(2, kunciKenal.size);
  return situs.filter((s) => new Set([...s.aktif.map((c) => c.code), ...s.mati].map(kunciKode).filter((k) => kunciKenal.has(k))).size >= perlu);
}

/**
 * Isi hadiah menurut artikel editorial, HANYA untuk kode yang sumber utamanya tak merinci hadiah (Fisch, 24 Des 2026: developernya
 * jarang menulis hadiah, RoCodes cuma "Rewards", Den kosong). `sudah` = kode yang hadiahnya sudah jelas. Tak menambah kode baru
 * dan tak mengubah status kode apa pun. Murni.
 * @returns {Record<string,string>}  kunci kode → hadiah
 */
export function hadiahEditorial(situs, kenal = [], sudah = []) {
  const jelas = new Set([...sudah].map(kunciKode)), out = {};
  if (new Set(kenal).size < 2) return out; // tanpa kode yang dikenal, gamenya belum terbukti sama
  for (const s of situsSegame(situs, kenal)) for (const c of s.aktif) {
    const k = kunciKode(c.code);
    // Cuma daftar isi hadiah: harus memuat angka atau koma, supaya "Free rewards" dan sejenisnya tak ikut.
    if (c.reward && /[\d,]/.test(c.reward) && !jelas.has(k)) out[k] ??= c.reward;
  }
  return out;
}

/**
 * Kode yang memenuhi syarat 1 & 2. Murni.
 *
 * `kenal` = semua kode game ini yang sudah tercatat. Situs yang halamannya tak memuat satu pun kode
 * yang kita kenal bisa jadi membahas game LAIN bernama sama (kasus OVERKILL, KILLSTREAK), jadi
 * suaranya tak dihitung. Minimal 2 kode yang sama, supaya satu kode umum seperti RELEASE tak cukup.
 * @param {{name:string, url:string, aktif:{code:string,reward:string|null}[], mati:string[]}[]} situs
 * `utama` = situs yang artikelnya sudah terbukti membahas game ini, untuk game tanpa RoCodes/Den: kode yang
 * dicatatnya cukup satu suara, dan kode yang tak dicatatnya tak dipakai.
 * Tanpa `utama`: minimal 2 situs, atau kode bertanda NEW di Beebom (syarat 1). Untuk yang kedua gamenya harus
 * terbukti sama lewat 2 kode yang kita kenal, tanpa kelonggaran untuk game yang baru punya satu kode.
 * @returns {{code:string, reward:string|null, sources:string[], sourceUrls:Record<string,string>}[]}
 */
export function calonEditorial(situs, kenal = [], { utama = null } = {}) {
  const mati = new Set(situs.flatMap((s) => s.mati.map(kunciKode)));
  const peta = new Map(), cepat = new Set();
  const terbuktiSama = new Set([...kenal].map(kunciKode)).size >= 2;
  for (const s of situsSegame(situs, kenal)) {
    for (const c of s.aktif) {
      const k = kunciKode(c.code);
      if (c.baru && s.name === SITUS_CEPAT && terbuktiSama && !KATA_HALAMAN.has(c.code.toLowerCase())) cepat.add(k);
      const e = peta.get(k) ?? { code: c.code, reward: null, sources: [], sourceUrls: {} };
      if (e.sources.includes(s.name)) continue;
      e.sources.push(s.name);
      e.sourceUrls[s.name] = s.url;
      e.reward ||= c.reward;
      peta.set(k, e);
    }
  }
  return [...peta].filter(([k, e]) => (utama ? e.sources.includes(utama) : e.sources.length >= MIN_SITUS || cepat.has(k)) && !mati.has(k)).map(([, e]) => e);
}

/**
 * Kode editorial yang ikut diproses run ini: calon baru + yang sudah tampil. Yang sudah tampil tetap
 * dibawa walau satu situs berhenti mencantumkannya, supaya nasibnya diputus jam ragunya (7 hari) dan
 * tidak mendapat masa tenggang kedua. Murni.
 * @param {object} o
 * @param {object[]} o.calon    hasil calonEditorial (run ini atau yang tersimpan)
 * @param {object[]} o.lama     kode `editorial` game ini yang sedang tampil
 * @param {string[]} o.primer   semua kode RoCodes/Den run ini (aktif maupun arsip) + yang tampil run lalu
 * @param {string[]} o.arsip    semua kode game ini di arsip kita
 * @param {string[]} o.resmi    kode yang sekarang ditulis developer
 */
export function kodeEditorialAktif({ calon = [], lama = [], primer = [], arsip = [], resmi = [] }) {
  const ditulisDeveloper = new Set([...resmi].map(kunciKode));
  const tutup = new Set([...primer, ...arsip].map(kunciKode));
  const out = new Map();
  for (const c of [...lama, ...calon]) {
    const k = kunciKode(c.code);
    if (tutup.has(k) || out.has(k) || kodeMirip(c.code, primer)) continue;
    const baru = calon.find((x) => kunciKode(x.code) === k);
    out.set(k, {
      code: c.code, reward: c.reward ?? baru?.reward ?? null, date: null, endsAt: null,
      sources: baru?.sources ?? c.sources, sourceUrls: baru?.sourceUrls ?? c.sourceUrls ?? {},
      editorial: true, ...(ditulisDeveloper.has(k) ? { resmi: true } : { check: true }),
    });
  }
  return [...out.values()];
}
