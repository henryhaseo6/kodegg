// Mesin "Cari Cepat" (Des 2026). Murni, tanpa dependensi, jalan di browser
// maupun Node:
//  - browser: dibundel oleh CariCepat.astro lalu dipasang di window.kgCari,
//    dipakai dropdown kolom cari (header/beranda/404/HP), filter halaman Kode,
//    hub Roblox, dan Jelajah;
//  - build: aliasGame() mengisi indeks /cari-game.json;
//  - tes: site/test/cari.test.mjs (node --test).
//
// Kenapa tidak lagi `teks.includes(kueri)` (Des 2026, dites di situs live):
// "honkai star rail" → 0 karena nama aslinya "Honkai: Star Rail"; "genshn",
// "blox frutis", "bloxfruits" → 0; "mlbb", "wuwa", "gag", "bf" → 0; sedangkan
// "ff" menyangkut 24 kode acak karena cocok di tengah kata.

// Kata sambung yang dilewati saat membentuk inisial ("Grow a Garden" → "gg"
// selain "gag"). Nama game hampir selalu berbahasa Inggris.
const STOP = new Set(["a", "an", "the", "of", "in", "to", "and", "for", "on"]);

/** Huruf kecil, tanpa aksen/apostrof, selain huruf-angka jadi spasi tunggal. */
export function norm(s) {
  return String(s ?? "")
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/['’`]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/** Bentuk rapat (tanpa spasi): "Blox Fruits" → "bloxfruits", "5YearSL2!" → "5yearsl2". */
export const rapat = (s) => norm(s).replace(/ /g, "");

const kata = (n) => (n ? n.split(" ") : []);

/** Inisial nama ≥2 kata: "Grow a Garden" → ["gag","gg"], "Honkai: Star Rail" → ["hsr"]. */
export function inisial(nama) {
  const w = kata(norm(nama));
  if (w.length < 2) return [];
  const f = (arr) => arr.map((t) => (/^\d+$/.test(t) ? t : t[0])).join("");
  const out = new Set([f(w)]);
  const inti = w.filter((t) => !STOP.has(t));
  if (inti.length >= 2) out.add(f(inti));
  return [...out];
}

// Singkatan populer yang TIDAK bisa diturunkan dari nama/id game mobile.
// (Id registry sendiri — gi, hsr, zzz, mlbb, wuwa, hi3, r1999, e7 — sudah
// otomatis jadi alias; inisial nama juga.)
const ALIAS = {
  mlbb: ["ml"],
  sdsgc: ["7ds", "7dsgc"],
  e7: ["epic7"],
  gov: ["nikke"],
  hi3: ["hi3rd"],
  endfield: ["akendfield"],
};

/** Alias game mobile untuk indeks: id registry + singkatan tambahan. */
export const aliasGame = (id) => [id, ...(ALIAS[id] ?? [])];

/** Jarak Damerau (OSA) a↔b, berhenti dini begitu pasti > maks. */
export function jarak(a, b, maks = 2) {
  if (a === b) return 0;
  const la = a.length;
  const lb = b.length;
  if (Math.abs(la - lb) > maks) return maks + 1;
  let pp = null;
  let p = Array.from({ length: lb + 1 }, (_, j) => j);
  for (let i = 1; i <= la; i++) {
    const c = [i];
    let min = i;
    for (let j = 1; j <= lb; j++) {
      let v = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, pp[j - 2] + 1);
      c[j] = v;
      if (v < min) min = v;
    }
    if (min > maks) return maks + 1;
    pp = p;
    p = c;
  }
  return p[lb];
}

// Toleransi salah ketik: kata <4 huruf harus persis (terlalu banyak kembaran),
// 4–7 huruf boleh salah 1, ≥8 huruf boleh salah 2.
const batas = (n) => (n >= 8 ? 2 : n >= 4 ? 1 : 0);

function mirip(t, w) {
  const k = batas(t.length);
  if (!k) return false;
  if (jarak(t, w, k) <= k) return true;
  // Masih mengetik: bandingkan dengan awalan kata sepanjang kueri.
  return w.length > t.length && jarak(t, w.slice(0, t.length), k) <= k;
}

/** Kueri siap pakai — hitung SEKALI per ketikan, bukan per baris. */
export function kueri(s) {
  const n = norm(s);
  return { n, k: kata(n), r: n.replace(/ /g, "") };
}

const bentuk = (s) => {
  const n = norm(s);
  return { _n: n, _k: kata(n), _r: n.replace(/ /g, "") };
};

/**
 * Siapkan entri game {n: nama, d?: judul Indonesia dari Roblox, a?: alias[], c?: kode aktif,
 * p?: pemain}. Pemain Indonesia melihat "Warisan TR" di Roblox, bukan "TR Legacy", jadi itu yang
 * diketik (penghitung anonim, Des 2026) — lihat worker/src/nama-id.mjs.
 */
export function siapkanGame(g) {
  return {
    ...g,
    ...bentuk(g.n),
    _a: [...new Set([...(g.a ?? []).map(rapat), ...inisial(g.n)])],
    _d: g.d ? bentuk(g.d) : null,
  };
}

/**
 * Skor kecocokan game (0 = tidak cocok). Ambang yang dipakai pemanggil:
 *  ≥70 = cocok kuat (boleh langsung dipilih/ditandai), ≥50 = cocok langsung,
 *  30–35 = hasil salah ketik (hanya dipakai bila tak ada yang cocok langsung).
 */
export function skorGame(g, q) {
  return Math.max(skorNama(g, q, g._a), g._d ? skorNama(g._d, q) : 0);
}

function skorNama(g, q, alias = []) {
  if (!q.r) return 0;
  if (g._n === q.n || g._r === q.r) return 100;
  if (alias.includes(q.r)) return 95;
  if (g._n.startsWith(q.n) || g._r.startsWith(q.r)) return 85;
  if (q.k.every((t) => g._k.some((w) => w.startsWith(t)))) return 70;
  // Potongan di tengah nama rapat ("earthscore"). Minimal 5 huruf: potongan
  // pendek nyangkut lintas kata ("tsb" → "plan-TS-Base").
  if (q.r.length >= 5 && g._r.includes(q.r)) return 50;
  if (q.r.length >= 4 && q.k.every((t) => g._k.some((w) => w.startsWith(t) || mirip(t, w)))) return 35;
  // Ditulis rapat + salah ketik ("bloxfrutis"). Minimal 6 huruf: di bawah itu
  // terlalu banyak nama yang awalannya cuma beda satu huruf.
  if (q.r.length >= 6) {
    const k = batas(q.r.length);
    if (jarak(q.r, g._r.slice(0, q.r.length), k) <= k) return 30;
  }
  return 0;
}

// Pengurut di dalam skor yang sama: game dengan kode aktif & pemain banyak
// dulu. Bonus maks 15 — tak pernah melompati selisih antar-tingkat skor.
const bonus = (g) => (g.c > 0 ? 0 : -12) + Math.min(15, Math.log10((g.p || 0) + 1) * 2.5);

// Kata pengantar yang sering ikut diketik ("roblox bangun pesawat", "kode warisan tr"). Dilepas
// HANYA bila kueri utuhnya kosong: "Roblox Is Unbreakable" dan sejenisnya nama game sungguhan.
const PENGANTAR = new Set(["roblox", "kode", "code", "codes", "redeem", "redem"]);

/**
 * Saring daftar game TERSIAP (siapkanGame) → [{g, s, d}] belum diurutkan; d = judul Indonesia bila
 * itulah yang cocok (ditampilkan supaya jelas kenapa "warisan tr" memunculkan TR Legacy).
 * Hasil salah ketik (<50) dibuang bila ada yang cocok langsung.
 */
export function saringGame(list, input) {
  const q = typeof input === "string" ? kueri(input) : input;
  if (!q.r) return [];
  let out = [];
  for (const g of list) {
    const s = skorNama(g, q, g._a);
    const d = g._d ? skorNama(g._d, q) : 0;
    if (s || d) out.push({ g, s: Math.max(s, d), d: d > s ? g.d : "" });
  }
  if (!out.length) {
    const inti = q.k.filter((t) => !PENGANTAR.has(t));
    return inti.length && inti.length < q.k.length ? saringGame(list, inti.join(" ")) : [];
  }
  if (out.some((h) => h.s >= 50)) out = out.filter((h) => h.s >= 50);
  return out;
}

// Cocok sebagian lewat judul Indonesia kalah dari cocok setingkat lewat nama asli: "war" → War
// Tycoon, bukan King Legacy ("Warisan Raja"). Judul yang persis sama tidak dikurangi.
const KALAH_ASLI = 14;

/** Game paling relevan untuk dropdown: skor, lalu kode aktif & popularitas. */
export function cariGame(list, input, n = 6) {
  return saringGame(list, input)
    .map((h) => ({ ...h, v: h.s + bonus(h.g) - (h.d && h.s < 100 ? KALAH_ASLI : 0) }))
    .sort((a, b) => b.v - a.v || (b.g.c || 0) - (a.g.c || 0) || a.g.n.localeCompare(b.g.n))
    .slice(0, n);
}

/** Siapkan teks baris (nama game + hadiah + kode) untuk cocokTeks. */
export function siapkanTeks(s) {
  const n = norm(s);
  return { k: kata(n), r: n.replace(/ /g, "") };
}

/**
 * Baris cocok bila SETIAP kata kueri adalah awalan salah satu kata baris
 * ("star rail" → "Honkai: Star Rail"); bentuk jamak dimaafkan ("primogems");
 * kueri ≥4 huruf juga boleh di tengah teks rapat (potongan kode "gift" →
 * "GENSHINGIFT"). Kueri pendek TIDAK dicari di tengah kata ("ff" ≠ "buff").
 */
export function cocokTeks(t, q) {
  if (!q.r) return true;
  return q.k.every(
    (x) =>
      t.k.some((w) => w.startsWith(x)) ||
      (x.length > 3 && x.endsWith("s") && t.k.some((w) => w.startsWith(x.slice(0, -1)))) ||
      (x.length >= 4 && t.r.includes(x)),
  );
}

/** Kueri yang kemungkinan besar KODE (bukan nama game): satu kata, ≥4
 *  karakter, dan ada angka atau ≥2 huruf kapital ("GENSHINGIFT", "5YearSL2!"). */
export function miripKode(s) {
  const x = String(s ?? "").trim();
  if (!x || /\s/.test(x) || rapat(x).length < 4) return false;
  return /\d/.test(x) || (x.match(/[A-Z]/g) ?? []).length >= 2;
}

/**
 * Cari kode di daftar [{_r: kode rapat, ...}]: persis dulu, lalu awalan
 * (kueri ≥5). Kode aktif di atas kode arsip.
 */
export function cariKode(list, input, n = 5) {
  const r = rapat(input);
  if (r.length < 4) return [];
  const out = [];
  for (const k of list) {
    if (k._r === r) out.push({ k, s: 100 });
    else if (r.length >= 5 && k._r.startsWith(r)) out.push({ k, s: 60 });
  }
  return out.sort((a, b) => b.s - a.s || (b.k.on ? 1 : 0) - (a.k.on ? 1 : 0)).slice(0, n);
}
