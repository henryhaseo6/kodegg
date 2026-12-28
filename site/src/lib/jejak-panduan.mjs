// TANGGAL PER BAGIAN PANDUAN (27 Des 2026): tanggal di kepala halaman berlaku untuk seluruh halaman, padahal satu
// editan biasanya cuma menyentuh beberapa bagian. Di sini tiap baris, tabel, dan tips dikenali dari isinya: yang
// berubah atau baru mendapat jam `diperbarui` catatannya, yang tak disentuh tetap memakai tanggal lamanya.
//
// Tak ada yang perlu ditulis tangan. Jejaknya tersimpan di worker/data/jejak-panduan.json (worker/jejak-panduan.mjs,
// update-codes.yml tiap jam); editan yang belum sempat tercatat dihitung waktu situs dibangun, jadi tanggalnya langsung benar.
//   - Isi halaman waktu pertama kali tayang tak bertanggal: itu tulisan asli.
//   - Mengubah tanda baca atau huruf besar saja tidak dihitung editan.
//   - Merapikan kata tanpa menaikkan `diperbarui` juga tidak: tanggal bagiannya tetap.
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const daftar = (x) => [x ?? []].flat();
export const sidik = (s) => createHash("sha256").update(s).digest("hex").slice(0, 8);
const nama = (b) => b.nama?.en ?? b.nama;
const HERO = "hero|";
// Yang dibandingkan cuma huruf dan angkanya. Titik dan koma di dalam angka tetap ikut (1.5 bukan 15).
export const polos = (x) => JSON.stringify(x, (k, v) => (typeof v === "string" ? v.toLowerCase().replace(/(?<!\d)[.,]|[.,](?!\d)|[^\p{L}\p{N}.,]+/gu, " ").replace(/ +/g, " ").trim() : v));

/**
 * Semua bagian satu catatan yang punya tanggal sendiri: [{ kunci, isi, hal, bagian, baris }]. `kunci` unik dalam satu game.
 * `hal` = halaman tempatnya tampil ("panduan", "event", "karakter", "hero", "update", "kode", atau slug halaman class/topik);
 * `bagian` & `baris` = [judul ID, judul EN] untuk riwayat perubahan (lib/log-panduan.mjs). Murni.
 */
export function bagianCatatan(c) {
  const out = [], pakai = new Map(), dua = (x) => [x?.id ?? x, x?.en ?? x];
  const tambah = (kunci, isi, hal, bagian, baris = null) => { const n = (pakai.get(kunci) ?? 0) + 1; pakai.set(kunci, n); out.push({ kunci: n > 1 ? `${kunci}|${n}` : kunci, isi, hal, bagian, baris }); };
  for (const a of daftar(c?.angka)) {
    const hal = a.kelas?.slug ?? a.soal ?? "panduan", judul = a.kelas?.nama ? dua(a.kelas.nama) : dua(a.judul);
    tambah(`ket|${a.judul.en}`, a.ket, hal, judul);
    for (const { nama: _, kelas: __, ...b } of daftar(a.baris).map((b) => ({ ...b }))) tambah(`baris|${a.judul.en}|${nama({ nama: _ })}`, b, hal, judul, dua(_));
  }
  for (const l of daftar(c?.lain)) tambah(`lain|${l.en[0]}`, [l.id, l.en], l.soal ?? "panduan", [l.id[0], l.en[0]]);
  for (const [hal, isi] of [["panduan", c?.tabel], ["event", c?.event?.jadwal], ["karakter", c?.karakter?.tabel]]) for (const t of daftar(isi)) tambah(`tabel|${t.judul.en}`, [t.ket, t.kolom, t.data], hal, dua(t.judul));
  // Daftar hero (28 Des 2026): tiap hero satu bagian, dikelompokkan menurut generasinya seperti di halaman /hero/.
  if (c?.hero?.generasi) for (const [judul, isi, hari] of [...c.hero.generasi.map((g) => [dua(`Generation ${g.gen}`), g.hero, g.hari]), [["Hero Epic", "Epic heroes"], c.hero.epic], [["Hero Rare", "Rare heroes"], c.hero.rare]])
    for (const h of daftar(isi)) tambah(`${HERO}${h.nama}`, [h, hari ?? null], "hero", judul, dua(h.nama));
  if (c?.tier) tambah(`tier|${c.tier.judul.en}`, [c.tier.ket, c.tier.daftar, c.tier.bawah], "panduan", dua(c.tier.judul));
  if (c?.panduan) tambah("panduan", [c.panduan.ket, c.panduan.daftar], "panduan", c.panduan.judul ? dua(c.panduan.judul) : ["Panduan dari pemain", "Guides by players"]);
  return out;
}

/**
 * Jejak baru satu game. Murni.
 * @param {{ d: string, b: Record<string, string[]> }|null} lama  tiap bagian: [sidik isi] atau [sidik isi, ISO, "baru"|"ubah"]
 * @returns jejak dengan bentuk yang sama
 */
export function jejakBaru(lama, c, waktu = c.diperbarui) {
  const kini = bagianCatatan(c).map((x) => [sidik(x.kunci), sidik(polos(x.isi)), x.kunci.startsWith(HERO)]);
  const b = {}, dicatat = !lama || Date.parse(waktu) > Date.parse(lama.d); // tanpa `diperbarui` baru = cuma dirapikan
  const ada = new Set(kini.map(([k]) => k)), pindah = new Map(Object.entries(lama?.b ?? {}).filter(([k]) => !ada.has(k)).map(([, v]) => [v[0], v]));
  const heroAsli = Boolean(lama) && !kini.some(([k, , h]) => h && lama.b[k]); // jejaknya dari sebelum daftar hero dicatat: semuanya tulisan asli
  for (const [k, s, h] of kini) {
    const l = lama?.b[k] ?? pindah.get(s); // judulnya saja yang diganti: bagiannya tetap sama
    if (!lama) b[k] = [s];
    else if (l && (l[0] === s || !dicatat)) b[k] = [s, ...l.slice(1)];
    else b[k] = dicatat && !(h && heroAsli) ? [s, waktu, l ? "ubah" : "baru"] : [s];
  }
  return { d: dicatat ? waktu : lama.d, b };
}

let simpanan;
export function semuaJejak() {
  if (simpanan) return simpanan;
  const cwd = process.cwd(), f = [process.env.KODEGG_JEJAK, resolve(cwd, "../worker/data/jejak-panduan.json"), resolve(cwd, "worker/data/jejak-panduan.json"), resolve(cwd, "data/jejak-panduan.json")].find((x) => x && existsSync(x));
  try { simpanan = f ? JSON.parse(readFileSync(f, "utf8")).game : {}; } catch { simpanan = {}; }
  return simpanan;
}

/**
 * Tanggal tiap bagian untuk ditampilkan. Murni.
 * @param {object} c  catatan tulisan tangan (tanpa perubahan bot: itu membawa tanggalnya sendiri, `ubah`)
 * @returns {{ bagian(a): Cap|null, baris(a, b): Cap|null, lain(l): Cap|null, tabel(t): Cap|null, tier(): Cap|null, panduan(): Cap|null, ada: boolean }}  Cap = { waktu, baru }
 */
export function tanggalBagian(jejak, c) {
  const j = jejak && c ? jejakBaru(jejak, c) : null;
  const cap = (kunci) => { const v = j?.b[sidik(kunci)]; return v?.[1] ? { waktu: v[1], baru: v[2] === "baru" } : null; };
  const barisnya = (a) => daftar(a.baris).filter((b) => !b.ubah?.waktu).map((b) => cap(`baris|${a.judul.en}|${nama(b)}`));
  // Bagian yang seluruhnya lahir sesudah halamannya terbit: satu tanggal di bawah judulnya. Tanggal di barisnya cuma untuk
  // yang ditambah atau diubah sesudah itu.
  const lahir = (a) => {
    const isi = barisnya(a), n = {};
    if (!isi.length || isi.some((x) => !x)) return null; // ada baris dari tulisan asli
    for (const x of isi) if (x.baru) n[x.waktu] = (n[x.waktu] ?? 0) + 1;
    const [waktu, jumlah] = Object.entries(n).sort((x, y) => y[1] - x[1])[0] ?? [];
    return jumlah * 2 >= isi.length ? { waktu, baru: true } : null;
  };
  return {
    bagian(a) {
      const k = cap(`ket|${a.judul.en}`);
      // Pengantarnya saja yang berubah. Kalau barisnya berubah di editan yang sama, tanggal di barisnya sudah cukup.
      return lahir(a) ?? (k && !barisnya(a).some((x) => x && x.waktu >= k.waktu) ? k : null);
    },
    baris(a, b) {
      const l = b.ubah?.waktu ? { waktu: b.ubah.waktu, baru: false, sumber: b.ubah } : null, x = cap(`baris|${a.judul.en}|${nama(b)}`), k = x && x.waktu <= (lahir(a)?.waktu ?? "") ? null : x;
      return l && k ? (k.waktu > l.waktu ? k : l) : l ?? k;
    },
    lain: (l) => (l.ubah?.waktu ? { waktu: l.ubah.waktu, baru: false, sumber: l.ubah } : cap(`lain|${l.en[0]}`)),
    tabel: (t) => cap(`tabel|${t.judul.en}`),
    tier: () => (c?.tier ? cap(`tier|${c.tier.judul.en}`) : null),
    panduan: () => cap("panduan"),
    /** Ada bagian yang berubah sesudah halamannya terbit? */
    ada: Object.values(j?.b ?? {}).some((v) => v[1]),
  };
}
