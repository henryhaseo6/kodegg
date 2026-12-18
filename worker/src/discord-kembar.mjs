// Huruf kembar di kode hasil baca gambar (18 Des 2026).
//
// Di 240 banner uji (16 jenis huruf), "semua varian OCR sepakat" masih meloloskan 16%
// kode SALAH. Membaca ulang potongannya (baca-teks.swift `potong`) menghapus sebagian
// besar, dan sisanya hampir semua O/0 dan I/1/l: di banyak huruf bentuknya memang sama,
// jadi tak ada cara membaca yang bisa membedakannya. Yang bisa: POLA kodenya.
//   - kode berupa kata + angka ("GOBBLE26", "CHRISTMAS2026"): O/I di dalam kata, 0/1 di
//     dalam angka → pasti;
//   - kode acak ("2LD0OT22XZPA"): hanya bila kode-kode game itu terbukti tak pernah
//     memakai salah satunya; selain itu DITAHAN sampai ada sumber teks yang mencatatnya.

const VOKAL = /[AEIOUY]/i;
/** Deret huruf yang bisa dilafalkan (kata/nama), bukan huruf acak. */
export function sepertiKata(x) {
  if (x.length < 3 || !/^[A-Za-z]+$/.test(x)) return false;
  const v = [...x].filter((c) => VOKAL.test(c)).length / x.length;
  if (v < 0.2 || v > 0.75 || /Q(?!U)/i.test(x) || /[AEIOU]{4}/i.test(x)) return false;
  const beruntun = Math.max(0, ...(x.match(/[BCDFGHJKLMNPQRSTVWXZ]+/gi) ?? []).map((k) => k.length));
  if (beruntun > (x.length >= 8 ? 4 : 3)) return false;
  // Pasangan konsonan yang tak ada di kata mana pun: penanda huruf acak.
  return !/(?:[JVXZ][BCDFGJKMNPQTVWXZ]|[BCDFGKMPTW][JXZ]|[HJQ][KQXZ]|^[NLRM][BCDFGKPTVZ])/i.test(x);
}

const HURUF = { 0: "O", 1: "I" }, ANGKA = { O: "0", o: "0", I: "1", i: null, l: "1" };

/** Huruf/angka mana yang dipakai kode-kode game ini di posisi kembar (bentuk acak, panjang sama). */
function alfabet(dikenal, panjang) {
  const d = [...new Set((dikenal ?? []).filter((k) => typeof k === "string" && k.length === panjang && /\d/.test(k) && /[A-Za-z]/.test(k) && !kataAngka(k)))];
  const n = (rx) => d.reduce((j, k) => j + (k.match(rx) ?? []).length, 0);
  return { cukup: d.length >= 15, O: n(/O/gi), 0: n(/0/g), I: n(/[Il]/g), 1: n(/1/g) };
}
/** Kode = kata-kata yang bisa dilafalkan + deret angka. */
function kataAngka(k) {
  // Akhiran wilayah/bahasa ("WINTERJP26", "ROVERKR") bukan bagian katanya.
  const huruf = (k.match(/[A-Za-z]+/g) ?? []).map((h) => (h.length >= 7 ? h.replace(/(?:JP|KR|TW|TH|DE|FR|BR|SEA|GLB|VN)$/, "") : h));
  if (!huruf.some((h) => h.length >= 4)) return false;
  // Singkatan game 1–2 huruf ("7DS7THANNIV") boleh bila kata utamanya jelas.
  const utama = huruf.some((h) => h.length >= 5 && sepertiKata(h));
  return huruf.every((h) => sepertiKata(h) || (h.length <= 2 && (utama || k.endsWith(h))) || /^(?:ST|ND|RD|TH|K|M)$/i.test(h)) && (k.match(/\d+/g) ?? []).length <= 2;
}

/**
 * Pastikan kode hasil OCR tak bergantung pada huruf kembar.
 * @returns {{ code: string } | { ragu: string }}
 */
export function pastikanKembar(code, dikenal = []) {
  const k = String(code);
  // Sudah dicatat persis begitu oleh sumber teks → selesai.
  if (dikenal.some((d) => d === k)) return { code: k };
  if (!/[O0Il1o]/.test(k)) return { code: k };
  // Akhiran bilangan urut: "NIKKEIST" bisa jadi NIKKE1ST, "WINTERSTH" → WINTER5TH.
  if (/[A-Z]{3}(?:IST|[SGBO]TH)$/.test(k)) return { ragu: "akhiran mirip bilangan urut (1ST/5TH)" };
  if (kataAngka(k)) {
    // O/I di dalam kata, 0/1 di dalam angka. Angka tunggal 0/1 yang diapit huruf tetap ragu.
    if (!/[A-Za-z][01][A-Za-z]/.test(k) && !/\d[OIl]\d/.test(k) && !/\d[OIl]$/.test(k) && !/^[01][A-Za-z]/.test(k)) return { code: k };
    if (/[A-Za-z]1ST$/i.test(k)) return { code: k };
    return { ragu: "0/O atau 1/I di batas huruf dan angka" };
  }
  const a = alfabet(dikenal, k.length);
  let hasil = "";
  for (const c of k) {
    const p = /[O0o]/.test(c) ? ["O", "0"] : /[I1l]/.test(c) ? ["I", "1"] : null;
    if (!p) { hasil += c; continue; }
    const [h, n] = p;
    if (a.cukup && a[h] + a[n] >= 8 && (a[h] === 0 || a[n] === 0)) hasil += a[h] === 0 ? n : /[a-z]/.test(c) ? c : h;
    else return { ragu: `huruf ${h}/${n} tak bisa dibedakan dari gambar` };
  }
  return { code: hasil };
}
