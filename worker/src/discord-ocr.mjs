// Kode dari GAMBAR pengumuman resmi (Des 2026).
//
// Sebagian developer menaruh kode hanya di gambar banner: AFK Arena #gift-code
// ("CLASSIC: A7F3HZIR3Q · COMPANIONS: A7NP3SGEAV" di banner Thanksgiving),
// teks pesannya cuma "Redeem now: …". Gambar dibaca Apple Vision
// (worker/ocr/baca-teks.swift, runner macOS) dalam BEBERAPA VARIAN (ukuran asli,
// 2×, 3×, 2× abu-abu kontras). Modul ini memilih kode dari hasilnya. Murni.
//
// OCR bisa salah dengan cara yang tampak masuk akal — uji pada banner asli:
//   - huruf hias: "wqwptk8mei" terbaca "wqwptk&mer" / "Wqwptkåmei";
//   - kurung siku jadi huruf: "[a7g7e7huj3]" terbaca "[a7g7e7huj31", "la7gcuga2tnl";
//   - antar-varian berbeda: "a7g7e7huj3" vs "a7g7e7hyj3".
// Maka kode hanya LOLOS bila:
//   1. bentuknya bentuk kode game itu: huruf+angka ASCII, panjangnya panjang
//      yang lazim untuk kode game itu (dari kode yang sudah kita catat);
//   2. SEMUA varian membacanya persis sama (setelah kurung dirapikan);
//   3. gamenya jelas (label mode di gambar, channel asal, atau server satu game).
//   4. (18 Des 2026) potongan ketat di sekitar kata itu, diperbesar & dibaca ulang
//      4 kali, menghasilkan kode yang sama persis (sahPotong);
//   5. tak bergantung pada huruf kembar O/0 & I/1/l (pastikanKembar).
// Uji 240 banner acak (16 jenis huruf): syarat 1–3 saja meloloskan 27 kode salah dari
// 166; dengan 4 dan 5 tinggal 1 dari 89.
// Selebihnya masuk `ragu` (laporan saja, tak tampil di situs). Kode lolos yang
// hanya beda huruf-mirip (O/0, I/l/1, S/5, B/8, Z/2) dengan kode yang sudah
// tercatat memakai ejaan yang tercatat itu.

import { bahasaTeks, BAHASA_SITUS } from "./discord-bahasa.mjs";
import { siapkanTeks, tanggalBerlaku, infoKuota, tingkatKuota, bukanKode, kataUmum, menyebutKode } from "./discord-kode.mjs";
import { pastikanKembar } from "./discord-kembar.mjs";

// Naikkan bila cara membaca gambar berubah: gambar ≤7 hari dibaca ulang (baca-gambar-discord.mjs).
export const VERSI_OCR = 2;

const KIRI = /^[[({|lI1]/;
const KANAN = /[\])}|lI1]$/;
const KURUNG_KIRI = /^[[({]/;
const KURUNG_KANAN = /[\])}]$/;

/**
 * Jumlah hadiah di banner ("x30000", "X80", "×1"), bukan kode. Tears of Themis 18 Des
 * 2026: "Stellin ×30,000" terbaca X30000 di semua varian, lolos jalur kode tunggal,
 * lalu tampil di situs, notifikasi, dan video sebagai kode resmi.
 */
export const jumlahSaja = (x) => /^[x×✕]\d[\dOo.,]*$/i.test(String(x ?? ""));

const campuran = (x) => /^[A-Za-z0-9]+$/.test(x) && /[A-Za-z]/.test(x) && /\d/.test(x) && !jumlahSaja(x);

/** Panjang kode yang lazim untuk sebuah game, dari kode yang sudah tercatat. */
export function bentukKode(kode) {
  const unik = [...new Set((kode ?? []).filter((k) => typeof k === "string" && campuran(k)).map((k) => k.toLowerCase()))];
  const per = new Map();
  for (const k of unik) per.set(k.length, (per.get(k.length) ?? 0) + 1);
  const ambang = Math.max(3, Math.ceil(unik.length * 0.15));
  return { panjang: new Set([...per].filter(([, n]) => n >= ambang).map(([p]) => p)), n: unik.length };
}

/** Satu kata hasil OCR → kode (kurung dirapikan) atau null. */
export function rapikanKata(kata, bentuk) {
  let s = String(kata ?? "").replace(/^[^\w[({|]+|[^\w\])}|]+$/gu, "");
  const cocok = (x) => campuran(x) && x.length >= 6 && x.length <= 24 && bentuk.panjang.has(x.length);
  if (cocok(s)) return s;
  // Kurung sungguhan dibuang dulu ("[a7g7e7huj31" → "a7g7e7huj31")…
  const adaKurung = KURUNG_KIRI.test(s) || KURUNG_KANAN.test(s);
  s = s.replace(KURUNG_KIRI, "").replace(KURUNG_KANAN, "");
  if (cocok(s)) return s;
  // …lalu huruf yang mirip kurung di ujung, hanya bila sisanya pas bentuk game.
  const calon = new Set();
  if (KIRI.test(s)) calon.add(s.slice(1));
  if (KANAN.test(s)) calon.add(s.slice(0, -1));
  if (KIRI.test(s) && KANAN.test(s)) calon.add(s.slice(1, -1));
  const pas = [...calon].filter(cocok);
  if (pas.length === 1 && (adaKurung || s.length - pas[0].length === 2)) return pas[0];
  return null;
}

// Huruf yang sering tertukar OCR → kelasnya, untuk mencocokkan ke kode yang sudah dikenal.
const KELAS = { o: "0", q: "0", 0: "0", i: "1", l: "1", 1: "1", "|": "1", s: "5", 5: "5", b: "8", 8: "8", z: "2", 2: "2" };
const kanon = (x) => [...String(x).toLowerCase()].map((c) => KELAS[c] ?? c).join("");

/** Kode yang sudah dikenal yang hanya beda huruf-mirip dengan `x` (atau null). */
export function cocokDikenal(x, dikenal) {
  const k = kanon(x);
  const sama = (dikenal ?? []).filter((d) => typeof d === "string" && d.length === x.length && kanon(d) === k);
  return sama.length === 1 ? sama[0] : null;
}

const tengah = (b) => [b[0] + b[2] / 2, b[1] + b[3] / 2];

/**
 * Kode dari SATU varian OCR, masing-masing dengan game dari label terdekat:
 *  - label di kiri pada baris yang sama ("CLASSIC [a7g7e7huj3]"), lalu
 *  - label tepat di atas yang tumpang-tindih mendatar ("CLASSIC:" di atas "A7F3HZIR3Q").
 */
// Label kode di gambar: "COUPON CODE", "Coupon Code:", "CODE:", "CD-Key".
const LABEL_KODE = /^[^\p{L}\p{N}]*(?:(?:coupon|gift|redeem|redemption|exchange|promo)\s+)?(?:codes?|cd-?keys?|cdk)\s*[:：]?\s*$/iu;
const LABEL_KODE_SEBARIS = /^[^\p{L}\p{N}]*(?:(?:coupon|gift|redeem|redemption|exchange|promo)\s+)?(?:codes?|cd-?keys?|cdk)\s*[:：]\s*(\S+)\s*$/iu;
// Kode berlabel boleh kata tanpa angka (Blue Archive "KIRAKIRAERIKA"), asal jelas
// bentuk kode: ada angka, KAPITAL semua ≥5 huruf, atau huruf besar-kecil campur.
const bentukBerlabel = (x) => /^[A-Za-z0-9]{4,24}$/.test(x) && !jumlahSaja(x) && !bukanKode(x, { lepas: true }) && !kataUmum(x) && (/\d/.test(x) || (x.length >= 5 && x === x.toUpperCase()) || /[a-z][A-Z]/.test(x));
const bersihKata = (t) => String(t ?? "").replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");

/**
 * Kode dari SATU varian OCR, masing-masing dengan game dari label mode terdekat:
 *  - label di kiri pada baris yang sama ("CLASSIC [a7g7e7huj3]"), lalu
 *  - label tepat di atas yang tumpang-tindih mendatar ("CLASSIC:" di atas "A7F3HZIR3Q").
 * Dua jalur pengenal kode:
 *  - BENTUK: huruf+angka dengan panjang lazim kode game itu (bentukKode);
 *  - BERLABEL: kata yang tepat di bawah / di samping label "COUPON CODE" (Blue
 *    Archive menulis kodenya sebagai kata: KIRAKIRAERIKA, 5YEARSWITHSENSEI).
 */
export function kodeVarian(baris, { bentuk, modeLabel, labelLain = [] }) {
  const kata = (baris ?? []).flatMap((b, i) => (b.kata ?? []).map((k) => ({ ...k, baris: i })));
  const label = modeLabel ? kata.map((k) => ({ ...k, game: modeLabel(k.t) })).filter((k) => k.game) : [];
  // Kotak baris berlabel kode + kata kode di baris yang sama ("COUPON CODE: X").
  // `labelLain`: label kode berbahasa lain dari bacaan `kalimat` ("シリアルコード", "쿠폰 코드").
  const labelKode = [...(baris ?? []).filter((b) => LABEL_KODE.test(String(b.teks ?? "").trim()) && Array.isArray(b.kotak)), ...labelLain];
  const berlabel = new Set();
  for (const b of baris ?? []) {
    const t = String(b.teks ?? "").trim();
    const sebaris = t.match(LABEL_KODE_SEBARIS);
    if (sebaris && bentukBerlabel(bersihKata(sebaris[1]))) { berlabel.add(bersihKata(sebaris[1])); continue; }
    const x = bersihKata(t);
    if (x !== t.replace(/^[[(「]|[\])」]$/g, "") || !bentukBerlabel(x) || !Array.isArray(b.kotak)) continue;
    const [bx, by, bw, bh] = b.kotak;
    const dekat = labelKode.some((l) => {
      const [lx, ly, lw, lh] = l.kotak;
      const tindih = Math.min(bx + bw, lx + lw) - Math.max(bx, lx);
      const celah = by - (ly + lh);
      const diAtas = tindih > 0 && celah > -bh * 0.3 && celah < Math.max(bh, lh) * 2.5;
      const diKiri = Math.abs(by + bh / 2 - (ly + lh / 2)) < bh * 0.5 && lx + lw <= bx + 0.01 && bx - (lx + lw) < bw;
      return diAtas || diKiri;
    });
    if (dekat) berlabel.add(x);
  }
  const hasil = [];
  const tambah = (code, k, dariLabel) => {
    const ada = hasil.find((h) => h.code === code);
    if (ada) { ada.berlabel ||= dariLabel; return; }
    let pilih = null;
    if (k) {
      const [, cy] = tengah(k.kotak);
      const tinggi = k.kotak[3];
      // 1) sebaris, di kiri
      for (const l of label) {
        const [, ly] = tengah(l.kotak);
        const kiri = l.kotak[0] + l.kotak[2] <= k.kotak[0] + 0.01;
        if ((l.baris === k.baris || Math.abs(ly - cy) < tinggi * 0.35) && kiri) {
          const jarak = k.kotak[0] - (l.kotak[0] + l.kotak[2]);
          if (!pilih || jarak < pilih.jarak) pilih = { game: l.game, jarak };
        }
      }
      // 2) di atas, tumpang-tindih mendatar
      if (!pilih) {
        for (const l of label) {
          const [, ly] = tengah(l.kotak);
          const dy = cy - ly;
          const tindih = Math.min(k.kotak[0] + k.kotak[2], l.kotak[0] + l.kotak[2]) - Math.max(k.kotak[0], l.kotak[0]);
          if (dy >= tinggi * 0.35 && dy < tinggi * 4 && tindih > 0 && (!pilih || dy < pilih.jarak)) pilih = { game: l.game, jarak: dy };
        }
      }
    }
    hasil.push({ code, game: pilih?.game ?? null, teks: k?.t ?? code, berlabel: dariLabel });
  };
  for (const k of kata) {
    const dariLabel = berlabel.has(bersihKata(k.t));
    const code = rapikanKata(k.t, bentuk) ?? (dariLabel ? bersihKata(k.t) : null);
    if (code) tambah(code, k, dariLabel || berlabel.has(code));
  }
  return hasil;
}

// ── BACAAN KEDUA & KALIMAT (18 Des 2026) ───────────────────────────────────
/**
 * Potongan di sekitar kata itu membaca kode yang sama? null = mesin tak mengirim
 * potongan (hasil OCR versi lama). Sedikitnya 3 bacaan, semuanya persis sama.
 */
export function sahPotong(g, code, bentuk = { panjang: new Set() }) {
  if (!Array.isArray(g?.potong)) return null;
  const baca = (t) => { const x = String(t ?? "").replace(/\s+/g, ""); return [bersihKata(x), rapikanKata(x, bentuk)]; };
  const p = g.potong.filter((x) => baca(x.t).includes(code));
  return p.some((x) => (x.baca ?? []).length >= 3 && x.baca.every((t) => baca(t).includes(code)));
}
const barisKalimat = (g) => (g?.kalimat ?? []).map((v) => (v.baris ?? []).map((b) => String(b.teks ?? "").trim()).filter(Boolean));
/** Bahasa tulisan di gambar (dari bacaan `kalimat`). */
export const bahasaGambar = (g) => bahasaTeks((barisKalimat(g)[0] ?? []).join("\n"));
/** Baris label kode dalam bahasa apa pun, dari bacaan `kalimat`. */
export function labelKalimat(g) {
  const bahasa = bahasaGambar(g);
  return (g?.kalimat ?? []).flatMap((v) => v.baris ?? []).filter((b) => Array.isArray(b.kotak) && LABEL_KODE.test(siapkanTeks(String(b.teks ?? ""), "", bahasa).s.trim()));
}
/** Gambarnya sendiri bicara soal kode? null = tak ada bacaan `kalimat`. */
export const gambarMenyebutKode = (g) => (Array.isArray(g?.kalimat) ? barisKalimat(g).some((b) => menyebutKode(b.join("\n"), "", bahasaGambar(g))) : null);

// Teks yang bilang kodenya ADA DI GAMBAR: "The special hidden coupon code is now
// revealed", "code in the picture", 隠されたクーポン, 히든 쿠폰; atau channel khusus kode.
const DI_GAMBAR = /\b(?:hidden|secret|revealed?|unveil\w*|find|spot|look\s+(?:at|closely))\b[^\n.]{0,60}\bcodes?\b|\bcodes?\b[^\n.]{0,60}\b(?:hidden|revealed?|unveil\w*|(?:in|on|from)\s+(?:the|this|our)\s+(?:image|picture|banner|poster|photo|artwork|pic|key\s+visual))\b|隠され|隱藏|隐藏|画像|圖片|图片|히든|숨겨진|이미지|ในภาพ|ในรูป/i;
export const kodeDiGambar = (teks, asal = "") => DI_GAMBAR.test(siapkanTeks(teks, asal).s) || DI_GAMBAR.test(String(teks ?? "")) || /#.*(?:code|gift|redeem|coupon)/i.test(asal);

/**
 * Masa berlaku & kuota yang tertulis di GAMBAR ("有効期限：…まで", "선착순 10,000명",
 * "Valid until: …"). Kedua bacaan kalimat harus sepakat; tanggal yang sudah lewat
 * atau lebih dari setahun dianggap salah baca.
 */
export function infoGambar(gambar, { waktu = null, kode = [] } = {}) {
  let endsAt = null, kuota = null;
  for (const g of gambar ?? []) {
    const bahasa = bahasaGambar(g);
    const per = barisKalimat(g).map((b) => b.join("\n"));
    if (per.length < 2) continue;
    // Bahasa tanpa penanda kanal: dikirim lewat nama kanal semu supaya label pendek terbaca.
    const asal = bahasa === "en" ? "" : `x #${bahasa}`;
    const t = per.map((x) => tanggalBerlaku(x, waktu, asal, kode));
    const beda = t[0] ? Date.parse(t[0]) - (Date.parse(waktu ?? "") || Date.now()) : 0;
    if (!endsAt && t[0] && t.every((x) => x === t[0]) && beda > 0 && beda <= 366 * 864e5) endsAt = t[0];
    const q = per.map((x) => JSON.stringify(infoKuota(x, asal)));
    if (!kuota && q[0] !== "null" && q.every((x) => x === q[0])) kuota = { tingkat: tingkatKuota(per[0], asal), ...JSON.parse(q[0]) };
  }
  return { endsAt, kuota };
}

/** Kata "X20" yang berdiri sendiri TEPAT di bawah label kode (celah ≤ 1 tinggi baris). */
function jumlahDiBawahLabel(baris, labelLain = []) {
  const label = [...(baris ?? []).filter((b) => LABEL_KODE.test(String(b.teks ?? "").trim()) && Array.isArray(b.kotak)), ...labelLain];
  return (baris ?? []).filter((b) => /^X\d{2,}$/.test(String(b.teks ?? "").trim()) && Array.isArray(b.kotak) && label.some((l) => {
    const [bx, by, bw, bh] = b.kotak, [lx, ly, lw, lh] = l.kotak, celah = by - (ly + lh);
    return Math.min(bx + bw, lx + lw) > Math.max(bx, lx) && celah > -bh * 0.3 && celah < Math.max(bh, lh);
  })).map((b) => String(b.teks).trim());
}

/**
 * Kode dari hasil OCR sebuah pesan (beberapa gambar × beberapa varian).
 * @param {{ varian: { nama: string, baris: object[] }[] }[]} gambar
 * @param {object} o
 *   bentuk    bentukKode() kode keluarga game ini
 *   modeLabel (kata) → game | null, untuk server ber-mode (AFK Arena)
 *   gameLain  game bila gambar tak berlabel: channel ber-mode, mode yang
 *             disebut teks pesan, atau game server satu-game; null = tak jelas
 *   dikenal   kode keluarga game ini yang sudah tercatat (untuk ejaan huruf-mirip)
 *   diTeks    teks pengumumannya bilang kodenya ada di gambar / baru dibuka ("hidden
 *             coupon code is now revealed") — syarat jalur kode tunggal tanpa label
 * @returns {{ kode: {code, game}[], ragu: {teks, alasan, calon?, game?}[], tanpaKode?: true }}
 */
export function kodeDariGambar(gambar, { bentuk, modeLabel = null, gameLain = null, dikenal = [], diTeks = false } = {}) {
  const kode = [], ragu = [];
  const tambahRagu = (teks, alasan, o = {}) => { if (!ragu.some((r) => r.teks === teks)) ragu.push({ teks, alasan, ...o }); };
  /** Pemeriksaan terakhir: potongan sepakat & huruf kembar pasti. → ejaan, atau null (sudah dicatat ragu). */
  const periksa = (g, code, game) => {
    const tercatat = (dikenal ?? []).find((d) => typeof d === "string" && d.toLowerCase() === code.toLowerCase()) ?? cocokDikenal(code, dikenal);
    if (sahPotong(g, code, bentuk) === false) { tambahRagu(code, "bacaan ulang potongan gambarnya berbeda"); return null; }
    // Persis tercatat / beda huruf-mirip dengan kode yang sudah dicatat → ejaan yang tercatat.
    if (tercatat) return tercatat;
    if (!Array.isArray(g?.potong)) return code;
    const k = pastikanKembar(code, dikenal);
    // `calon` → dipastikan sendiri begitu ada sumber teks yang mencatatnya (konfirmasiTertahan).
    if (k.ragu) { tambahRagu(code, k.ragu, { calon: code, ...(game ? { game } : {}) }); return null; }
    return k.code;
  };
  for (const g of gambar ?? []) {
    const varian = (g.varian ?? []).filter((v) => Array.isArray(v.baris));
    if (!varian.length) continue;
    const labelLain = labelKalimat(g);
    const per = varian.map((v) => kodeVarian(v.baris, { bentuk, modeLabel, labelLain }));
    // Semua kata yang terbaca tiap varian — untuk memeriksa kode berlabel.
    const kataPer = varian.map((v) => new Set(v.baris.flatMap((b) => String(b.teks ?? "").split(/\s+/)).map(bersihKata)));
    const semua = new Map();
    for (const daftar of per) for (const h of daftar) semua.set(h.code.toLowerCase(), h);
    for (const [kunci, h] of semua) {
      // Tak ada jalan pintas lewat "kode ini sudah dicatat situs lain": situs
      // editorial juga menyalin dari gambar dan bisa salah baca — game.guide
      // mencatat Halloween Classic "a7g7e7hyj3", padahal 2 dari 4 varian kita
      // membaca "a7g7e7huj3". Konfirmasi resmi yang salah lebih buruk daripada diam.
      const sepakat = per.every((d) => d.some((x) => x.code === h.code));
      // Kode berlabel: terbaca persis sama di SEMUA varian (labelnya sendiri boleh
      // terlewat di satu varian), dan berlabel di sedikitnya 2 varian.
      const nLabel = per.filter((d) => d.some((x) => x.code === h.code && x.berlabel)).length;
      const sepakatLabel = nLabel >= Math.min(2, per.length) && kataPer.every((k) => k.has(h.code));
      if (!sepakat && !sepakatLabel) { tambahRagu(h.code, "varian OCR tak sepakat"); continue; }
      // Game: label pada varian pertama (ukuran asli), lalu varian lain.
      const game = per.map((d) => d.find((x) => x.code.toLowerCase() === kunci)?.game).find(Boolean) ?? gameLain;
      if (!game) { tambahRagu(h.code, "game (mode) kode tak jelas"); continue; }
      // Bentuknya cocok tapi tak berlabel, dan baik gambar maupun teksnya tak menyebut kode.
      if (!nLabel && gambarMenyebutKode(g) === false && !diTeks) continue;
      const ejaan = periksa(g, h.code, game);
      if (!ejaan) continue;
      if (!kode.some((k) => k.code.toLowerCase() === ejaan.toLowerCase() && k.game === game)) kode.push({ code: ejaan, game });
    }
  }
  // Jalur KODE TUNGGAL: banner tanpa label kode dan bentuk tak dikenal (7DS
  // "Official Discord Hidden Coupon Event" → 7DS7THANNIV). Diterima hanya bila di
  // SELURUH gambar ada tepat SATU kata KAPITAL+angka (6–20) yang sama di semua varian.
  if (!kode.length) {
    const calonKode = (baris) => [...new Set((baris ?? []).flatMap((b) => String(b.teks ?? "").split(/\s+/)).map(bersihKata).filter((x) => /^(?=.*\d)(?=.*[A-Z])[A-Z0-9]{6,20}$/.test(x) && !jumlahSaja(x) && !bukanKode(x, { lepas: true })))];
    for (const g of gambar ?? []) {
      const per = (g.varian ?? []).filter((v) => Array.isArray(v.baris)).map((v) => calonKode(v.baris));
      if (!per.length || !per[0].length) continue;
      if (per.every((d) => d.length === 1 && d[0] === per[0][0])) {
        const c = per[0][0];
        // Tanpa label, gambar atau teksnya harus bicara soal kode ("WINTER UPDATE VERSION35"
        // di pengumuman yang cuma menyebut "new codes soon" bukan kode).
        if (gambarMenyebutKode(g) === false && !diTeks) continue;
        if (ragu.some((r) => r.teks === c)) continue;
        if (!gameLain) { tambahRagu(c, "game (mode) kode tak jelas"); continue; }
        const ejaan = periksa(g, c, gameLain);
        if (ejaan) { kode.push({ code: ejaan, game: gameLain }); ragu.length = 0; }
      } else if (per.some((d) => d.length) && gambarMenyebutKode(g) !== false && !ragu.some((r) => r.calon)) tambahRagu(per.flat().join(" / ").slice(0, 80), "beberapa calon kode di gambar / varian tak sepakat");
    }
  }
  // "X20" tepat di bawah label kode, sama di semua varian, dan tak ada calon lain: bisa jadi
  // memang kodenya. Dari gambar tak pernah diterima langsung (X30000, 18 Des 2026) → email.
  if (!kode.length && !ragu.length) {
    for (const g of gambar ?? []) {
      const label = labelKalimat(g);
      const per = (g.varian ?? []).filter((v) => Array.isArray(v.baris)).map((v) => jumlahDiBawahLabel(v.baris, label));
      for (const x of per[0] ?? []) if (per.every((d) => d.includes(x))) tambahRagu(x, "tepat di bawah label kode, tapi bentuknya seperti jumlah hadiah");
    }
  }
  // Tak satu gambar pun bicara soal kode → memang bukan gambar kode (tanpa alarm).
  if (!kode.length && !ragu.length && !diTeks && (gambar ?? []).length && gambar.every((g) => gambarMenyebutKode(g) === false)) return { kode, ragu, tanpaKode: true };
  if (!kode.length && !ragu.length && !bentuk?.panjang?.size) ragu.push({ teks: null, alasan: "pola kode game belum cukup untuk memeriksa hasil OCR, dan tak ada kode di bawah label COUPON CODE" });
  // Bacaan yang kalah bersaing dengan kode lolos (mis. "a7g7e7hyj3" di samping "a7g7e7huj3") tetap ragu.
  return { kode, ragu: ragu.filter((r) => !kode.some((k) => k.code.toLowerCase() === String(r.teks).toLowerCase())) };
}

/**
 * Kode gambar yang DITAHAN karena huruf kembar (`ocr.ragu[].calon`) dipastikan begitu
 * sumber teks mencatat ejaan yang hanya beda huruf-mirip. Murni.
 * @param {object[]} pesan     catatan feed
 * @param {object[]} itemLain  item sumber lain ({ game, code })
 * @returns {object[]} salinan `pesan`; yang dipastikan berisi kodenya di `kode`
 */
export function konfirmasiTertahan(pesan, itemLain) {
  const per = new Map();
  for (const it of itemLain ?? []) if (typeof it?.code === "string") (per.get(it.game) ?? per.set(it.game, new Set()).get(it.game)).add(it.code);
  return (pesan ?? []).map((p) => {
    const dapat = [];
    for (const r of p.ocr?.ragu ?? []) {
      if (!r.calon) continue;
      const g = r.game ?? p.game, sama = cocokDikenal(r.calon, [...(per.get(g) ?? [])]);
      if (sama && !(p.kode ?? []).some((k) => k.code === sama)) dapat.push({ code: sama, reward: null, endsAt: p.ocr.endsAt ?? null, dariGambar: true, ...(g !== p.game ? { game: g } : {}), calon: r.calon });
    }
    if (!dapat.length) return p;
    const sudah = new Set(dapat.map((k) => k.calon));
    return { ...p, kode: [...(p.kode ?? []), ...dapat.map(({ calon: _, ...k }) => k)], ocr: { ...p.ocr, ragu: p.ocr.ragu.filter((r) => !sudah.has(r.calon)) } };
  });
}

/**
 * Item Discord yang terbaca dari GAMBAR tapi beda huruf-mirip dengan kode
 * dari sumber teks di game yang sama → salah baca OCR, buang (sumber teks menang).
 */
export function saringSalahBaca(itemDiscord, itemLain) {
  const per = new Map();
  for (const it of itemLain ?? []) if (typeof it.code === "string") (per.get(it.game) ?? per.set(it.game, []).get(it.game)).push(it.code);
  return (itemDiscord ?? []).filter((it) => {
    if (!it.dariGambar) return true;
    const lain = per.get(it.game) ?? [];
    if (lain.some((c) => c.toLowerCase() === it.code.toLowerCase())) return true;
    return !cocokDikenal(it.code, lain);
  });
}

/** Beda huruf paling sedikit antara dua kata (Levenshtein). */
function bedaHuruf(a, b) {
  let atas = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const ini = [i];
    for (let j = 1; j <= b.length; j++) ini[j] = Math.min(ini[j - 1] + 1, atas[j] + 1, atas[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    atas = ini;
  }
  return atas[b.length];
}

/**
 * Kode di gambar yang ejaannya BEDA dari kode di teks pengumuman yang sama (NIKKE 27 Des 2026:
 * teks "COUNTER2027GIFT", banner "COUNTERS2027GIFT"). Salah satunya salah ketik, dan bot tak bisa
 * tahu yang mana → dialarmkan. Hanya bila SEMUA bacaan menemukan ejaan yang sama, tak satu pun
 * memuat ejaan teksnya, dan bedanya bukan sekadar huruf mirip (O/0). Murni. → kode | null
 */
export function kodeBedaGambar(gambar, code) {
  const k = String(code ?? "").toLowerCase();
  if (k.length < 6) return null;
  for (const g of gambar ?? []) {
    const per = (g.varian ?? []).filter((v) => Array.isArray(v.baris)).map((v) => v.baris.flatMap((b) => String(b.teks ?? "").split(/\s+/)).map(bersihKata).filter(Boolean));
    if (!per.length || per.some((d) => d.some((x) => x.toLowerCase() === k || cocokDikenal(x.toLowerCase(), [k])))) continue;
    for (const x of new Set(per[0])) {
      if (!/^[A-Za-z0-9]{6,24}$/.test(x) || bedaHuruf(x.toLowerCase(), k) > Math.min(2, Math.floor(k.length / 6))) continue;
      if (per.every((d) => d.includes(x)) && sahPotong(g, x) !== false) return x;
    }
  }
  return null;
}

// ── HADIAH DARI GAMBAR ─────────────────────────────────────────────────────
// Banner hadiah resmi (NIKKE WAVETOYOU2026): "ADVANCED RECRUIT / VOUCHER ×10",
// "GROWTH SET: 24H x1", "DARLING FOR A DAY ×3", "ULTRA BOOST MODULE / ×50".
// Hanya baris yang DIAKHIRI jumlah (×N / xN) yang dianggap hadiah; nama yang
// terpotong ke baris di atasnya (tumpang-tindih mendatar, rapat) disambung.
// Teks dipakai apa adanya (huruf besar tetap), tanda kali diseragamkan "×".

const JUMLAH = /(?:^|\s)[×xX✕]\s?(\d[\d,]*)\s*$/;
const LABEL_HURUF = /^[A-Za-z0-9 :'’&+\-./()]+$/;

// Bingkai pita di kiri-kanan label terbaca sebagai tanda baca: "- Advanced Recruit Voucher x2^"
// (NIKKE, 27 Des 2026). Tanpa ini barisnya terbuang dan hadiahnya tampil separuh.
const tanpaHiasan = (t) => String(t ?? "").replace(/^[^\p{L}\p{N}(×✕]+|[^\p{L}\p{N})]+$/gu, "");

/** Daftar hadiah dari SATU varian OCR, urut posisi (atas→bawah, kiri→kanan). */
export function hadiahVarian(baris) {
  const b = (baris ?? []).map((x, i) => ({ i, teks: tanpaHiasan(x.teks), k: x.kotak })).filter((x) => x.teks && Array.isArray(x.k));
  const dipakai = new Set();
  const diAtas = (z, a) => {
    const celah = a.k[1] - (z.k[1] + z.k[3]);
    const tindih = Math.min(z.k[0] + z.k[2], a.k[0] + a.k[2]) - Math.max(z.k[0], a.k[0]);
    return celah > -a.k[3] * 0.3 && celah < a.k[3] * 1.2 && tindih > 0;
  };
  const hasil = [];
  for (const x of b) {
    const m = x.teks.match(JUMLAH);
    if (!m) continue;
    let nama = x.teks.slice(0, m.index).trim();
    let atas = x;
    for (let n = 0; n < 2; n++) {
      const y = b.find((z) => z !== atas && !dipakai.has(z.i) && !JUMLAH.test(z.teks) && LABEL_HURUF.test(z.teks) && z.teks.length <= 30 && diAtas(z, atas));
      if (!y) break;
      nama = `${y.teks} ${nama}`.trim();
      dipakai.add(y.i);
      atas = y;
    }
    nama = nama.replace(/\s+/g, " ");
    if (/\bcodes?\b|\bvalid\b|\buntil\b|\bexpir/i.test(nama)) continue;
    if (!nama || nama.length > 45 || !/[A-Za-z]{3}/.test(nama) || !LABEL_HURUF.test(nama)) continue;
    // Urut menurut BARIS TERATAS caption (ADVANCED RECRUIT / VOUCHER ×10 sejajar butir lain).
    hasil.push({ teks: `${nama} ×${m[1]}`, y: atas.k[1], x: Math.min(x.k[0], atas.k[0]) });
  }
  // Jumlah di depan: "500 GEMS", "30,000 STELLIN COINS" — hanya bila berakhir kata benda hadiah.
  for (const x of b) {
    const m = x.teks.match(/^(\d[\d,.]*[KM]?)\s+((?:[A-Za-z'’&-]+\s+){0,3}(?:gems?|coins?|diamonds?|crystals?|gold|tickets?|tokens?|keys?|spins?|points?|pulls?|summons?|shards?|chests?))$/i);
    if (m && !dipakai.has(x.i)) hasil.push({ teks: `${m[1]} ${m[2]}`.replace(/\s+/g, " "), y: x.k[1], x: x.k[0] });
  }
  return hasil.sort((p, q) => (Math.abs(p.y - q.y) < 0.01 ? p.x - q.x : p.y - q.y)).map((h) => h.teks);
}

/**
 * Hadiah dari gambar sebuah pengumuman: hanya bila SEMUA varian OCR membaca
 * daftar yang persis sama (1–10 butir). Hasil: "A ×10 · B ×1" atau null.
 */
export function hadiahDariGambar(gambar) {
  for (const g of gambar ?? []) {
    // Gambar berbahasa lain: nama hadiahnya tak dipakai (situs ID/EN), dan bacaan
    // huruf Latinnya atas aksara Jepang/Korea memang ngawur ("TAENIS ×80").
    if (Array.isArray(g.kalimat) && !BAHASA_SITUS.has(bahasaGambar(g))) continue;
    // Dua bacaan `kalimat` (berkoreksi bahasa) ikut harus sepakat.
    const per = [...(g.varian ?? []), ...(g.kalimat ?? [])].filter((v) => Array.isArray(v.baris)).map((v) => hadiahVarian(v.baris));
    if (!per.length || !per[0].length || per[0].length > 10) continue;
    const kunci = (d) => JSON.stringify(d.map((x) => x.toUpperCase()));
    if (per.every((d) => kunci(d) === kunci(per[0]))) return per[0].join(" · ");
  }
  return null;
}
