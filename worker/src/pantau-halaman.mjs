// HALAMAN DI LUAR DISCORD YANG DIPANTAU (22 Des 2026, diminta pemilik situs): wiki dan dokumen yang
// dipakai menulis catatan game (site/src/catatan/). Dibaca baca-update.mjs di run tiap jam.
//
// Bedanya dengan situs-resmi.mjs: di sini tak ada berita bertanggal. Halamannya diedit di tempat, jadi
// yang dicari baris yang BARU atau BERUBAH sejak bacaan terakhir. Baris itu dibandingkan dengan catatan
// lewat jalur yang sudah ada: catatan-basi (email) dan usulan Panduan (email, dibalas "ya"). Tak ada yang
// langsung tayang: wiki dan dokumen bisa diedit siapa saja, bukan pengumuman developer.
//
// Tiga bentuk sumber:
//   peta     wiki dengan sitemap bertanggal: cuma halaman yang tanggalnya berubah yang dibuka
//   fandom   wiki Fandom lewat api.php: daftar editan, lalu beda antarversinya
//   dokumen  Google Docs yang ditautkan catatan mana pun. Daftarnya diambil dari catatannya, jadi game baru
//            ikut dipantau tanpa mendaftar di sini
//
// Yang disimpan (data/pantau-halaman.json) cuma sidik tiap baris, bukan isi halamannya; baris yang berubah
// ikut tersimpan hanya selama belum sempat dibandingkan (`tunda`). Bacaan pertama
// sebuah halaman = patokan, tak menghasilkan apa-apa: catatannya memang ditulis dari isi itu.
//
// Dicek 22 Des 2026 dan sengaja TIDAK dipantau: wiki Fandom Reverse: 1999, NTE, dan Infinity Nikki (1.095
// halaman diedit dalam 14 hari, hampir semuanya cerita dan dialog, 2 yang namanya ada di tabel kita; isi
// gamenya sudah dari sumber resmi). wiki.32x.dev dan mobilelegends.com baru terisi sesudah JavaScript jalan.
// kizunahigh.com dan aotrevolution.com menolak bot.
import { createHash } from "node:crypto";
import { fetchAsBrowser } from "./http.mjs";
import { barisTeks, idSitus, isiElemen } from "./situs-resmi.mjs";
import { tulisSenjata, tulisSkill } from "../../site/src/catatan/wos-hero.mjs";

const JAM = 36e5, HARI = 24 * JAM;
const TIAP_JAM = 24;
const PER_RUN = 10; // halaman wiki yang dibuka per run: patokan 158 halaman Whiteout selesai dalam 16 run
const BATAS_MS = 100_000; // langkah run-nya dibagi dengan panggilan AI: sisa antrean dibuka run berikutnya
const UTUH = 0.7; // <70% isi sebelumnya = halamannya gagal dimuat atau berubah bentuk
const TUNDA_HARI = 7; // sama dengan umur pengumuman yang masih dibaca
const TEKS_MAKS = 6000;

export const PANTAU = {
  wos: {
    game: "wos", platform: "mobile", bentuk: "peta", nama: "whiteoutsurvival.wiki", asal: "https://whiteoutsurvival.wiki",
    peta: "/sitemap.xml", jeda: 1200,
    halaman: /^\/(hero|event|expert|pet)\/([a-z0-9-]+)$/,
    jenis: { hero: "Hero", event: "Event", expert: "Expert", pet: "Pet" },
    isi: (html) => /<main\b[^>]*>([\s\S]*?)<\/main>/i.exec(html)?.[1] ?? "",
  },
  "blade-odyssey": { game: "blade-odyssey", platform: "roblox", bentuk: "fandom", nama: "blade-odyssey.fandom.com", asal: "https://blade-odyssey.fandom.com", jeda: 600 },
};

const sidik = (s, n = 6) => createHash("sha1").update(s).digest("hex").slice(0, n);
const rapi = (l) => l.toLowerCase().replace(/[^\p{L}\p{N}%.,+-]+/gu, " ").trim();
/** Baris yang cuma tanda baca, garis pemisah, atau sel kosong tak dihitung. */
const berisi = (l) => rapi(l).length > 1 && /[\p{L}\p{N}]/u.test(l);
const baris = (teks) => String(teks ?? "").split("\n").map((l) => l.replace(/\s+/g, " ").trim()).filter(berisi);
export const sidikBaris = (teks) => [...new Set(baris(teks).map((l) => sidik(rapi(l))))].join("");
const pecah = (b) => new Set(String(b ?? "").match(/.{6}/g) ?? []);
const judulDari = (slug) => slug.split("-").map((k) => k[0].toUpperCase() + k.slice(1)).join(" ");
const slugDari = (nama) => String(nama).toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/**
 * Baris yang belum ada di bacaan sebelumnya. Satu baris sebelumnya ikut dalam kurung siku sebagai
 * konteks (nama tabel atau judul bagian), karena "Cost: 500" sendirian tak berarti apa-apa.
 * @returns {string[]}
 */
export function barisBaru(teks, dulu) {
  const lama = pecah(dulu), semua = baris(teks), out = [];
  semua.forEach((l, i) => {
    if (lama.has(sidik(rapi(l)))) return;
    const atas = semua[i - 1];
    if (atas && lama.has(sidik(rapi(atas)))) out.push(`[${atas.slice(0, 160)}]`);
    out.push(l);
  });
  return out;
}

/** Google Docs yang ditautkan catatan (selain di riwayat update) → sumber "dokumen", satu per dokumen. */
export function dokumenCatatan(catatan, platform = () => "roblox") {
  const out = {};
  for (const [game, c] of Object.entries(catatan)) {
    const { update: _, ...isi } = c, nama = new Map([c.panduan?.daftar ?? []].flat().map((p) => [p.url, p.nama]));
    for (const m of JSON.stringify(isi).matchAll(/https:\/\/docs\.google\.com\/document\/d\/(e\/)?([\w-]{20,})[^"\\\s]*/g)) {
      const kunci = `dok:${m[2]}`;
      if (out[kunci]) continue;
      out[kunci] = {
        game, platform: platform(game), bentuk: "dokumen", nama: "Google Docs", judul: nama.get(m[0]) ?? "Dokumen developer", url: m[0],
        baca: m[1] ? `https://docs.google.com/document/d/e/${m[2]}/pub` : `https://docs.google.com/document/d/${m[2]}/export?format=txt`,
        isi: m[1] ? (h) => barisTeks(isiElemen(h, /<div\b[^>]*id="contents"[^>]*>/)) : (t) => t.replace(/^\uFEFF/, ""),
      };
    }
  }
  return out;
}

/** Baris tambahan di hasil `action=compare` MediaWiki, tanpa markup wiki. */
export function bedaFandom(html) {
  const bersih = (s) => barisTeks(s).replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, "$1").replace(/'{2,}|\{\{|\}\}|^[*#:;|!]+\s*/gm, " ").replace(/\s+/g, " ").trim();
  const out = [];
  let atas = "";
  for (const m of String(html ?? "").matchAll(/<td\b[^>]*class="[^"]*\bdiff-(addedline|context)\b[^"]*"[^>]*>([\s\S]*?)<\/td>/g)) {
    const l = bersih(m[2]);
    if (!berisi(l)) continue;
    if (m[1] === "context") { atas = l; continue; }
    if (atas) out.push(`[${atas.slice(0, 160)}]`);
    atas = "";
    out.push(l);
  }
  return out;
}

/**
 * Bagian catatan yang tak ikut poinCatatan (src/catatan-basi.mjs) tapi dibahas halaman ini: skill hero
 * Whiteout Survival. Murni.
 */
export function poinHalaman(c, judul) {
  const h = c?.hero;
  if (!h?.generasi) return [];
  const semua = [...h.generasi.flatMap((g) => g.hero), ...(h.epic ?? []), ...(h.rare ?? [])];
  return semua.filter((x) => slugDari(x.nama) === slugDari(judul)).map((x) => ({
    no: `hero.${slugDari(x.nama)}`, bagian: "Halaman Hero",
    teks: `${x.nama}: ${[...(x.skill ?? []).map((s) => `${s[0]}: ${tulisSkill(s, "en")}`), ...(x.senjata ? [tulisSenjata(x.senjata, "en")] : [])].join(" ")}`,
  }));
}

/**
 * Baca semua sumber yang sudah waktunya. Kegagalan satu sumber tak mengganggu yang lain.
 * @param {object} lama  isi data/pantau-halaman.json: { sumber, tunda }
 * @returns {Promise<{ sumber: object, pesan: {p:object, teks:string}[], temuan: object[], log: string[] }>}
 */
export async function bacaHalaman(lama, { sumber = PANTAU, now = Date.now(), ambil = fetchAsBrowser, jeda = null, batas = BATAS_MS, perRun = PER_RUN } = {}) {
  const iso = new Date(now).toISOString(), mulai = Date.now();
  const hasil = await Promise.all(Object.entries(sumber).map(async ([kunci, s]) => {
    const dulu = lama?.sumber?.[kunci] ?? null, kini = structuredClone(dulu ?? {}), pesan = [], temuan = [], log = [];
    let dibuka = 0;
    const buka = async (url, boleh404 = false) => {
      const tidur = jeda ?? s.jeda ?? 0;
      if (dibuka++ && tidur) await new Promise((ok) => setTimeout(ok, tidur));
      const r = await ambil(url, { signal: AbortSignal.timeout(25_000) });
      if (boleh404 && r.status === 404) return null;
      if (!r.ok) throw new Error(`${url} → HTTP ${r.status}`);
      return r.text();
    };
    const kirim = (judul, url, isi) => {
      const jenis = s.bentuk === "dokumen" ? "Dokumen" : "Halaman wiki", daftar = isi.join("\n").slice(0, TEKS_MAKS);
      pesan.push({
        p: { id: idSitus(`${kunci}:${url}:${sidik(daftar, 12)}`, iso), waktu: iso, game: s.game, platform: s.platform, server: s.nama, situs: true, halaman: { sumber: s.nama, judul }, url, kode: [] },
        teks: `${jenis} "${judul}" di ${s.nama} diedit. Di bawah ini cuma baris yang baru atau berubah, bukan seluruh isinya. Kurung siku = baris di atasnya, tidak berubah.\n${daftar}`,
      });
      log.push(`${s.nama}: "${judul}" berubah, ${isi.filter((l) => !l.startsWith("[")).length} baris`);
    };
    const halamanBaru = (daftar) => temuan.push({
      id: idSitus(`${kunci}:baru:${daftar.map((x) => x.url).join("|")}`, iso), game: s.game, waktu: iso, url: daftar.length === 1 ? daftar[0].url : s.asal, situs: s.nama,
      poin: [{ no: "halaman:baru", bagian: "Halaman baru", jenis: "tambahan", rincian: daftar.map((x) => x.judul), catatan: [] }],
    });
    const waktunya = !(now - Date.parse(dulu?.dicek ?? "") < (TIAP_JAM - 0.5) * JAM);
    try {
      if (s.bentuk === "dokumen" && waktunya) {
        const teks = s.isi(await buka(s.baca)), b = sidikBaris(teks);
        if (!b) throw new Error("isinya kosong, dokumennya mungkin ditutup");
        if (dulu?.b && b.length < UTUH * dulu.b.length) {
          // Dokumen yang memang dipangkas: diterima kalau di bacaan berikutnya masih sependek itu.
          if (dulu.pendek !== b.length) { kini.pendek = b.length; throw new Error("isinya jauh lebih pendek dari kemarin, dicek sekali lagi"); }
        }
        delete kini.pendek;
        const baru = dulu?.b ? barisBaru(teks, dulu.b) : [];
        if (baru.length) kirim(s.judul, s.url, baru);
        Object.assign(kini, { game: s.game, b, dicek: iso });
      }
      if (s.bentuk === "fandom" && waktunya) {
        const api = (q) => buka(`${s.asal}/api.php?${new URLSearchParams({ format: "json", ...q })}`).then(JSON.parse);
        if (dulu?.dicek) {
          const r = await api({ action: "query", list: "recentchanges", rcnamespace: "0", rctype: "edit|new", rcprop: "title|ids|timestamp", rcend: dulu.dicek, rclimit: "500" });
          if (!Array.isArray(r.query?.recentchanges)) throw new Error("daftar editannya tak terbaca");
          const per = Map.groupBy(r.query.recentchanges, (x) => x.title), url = (t) => `${s.asal}/wiki/${encodeURIComponent(t.replaceAll(" ", "_"))}`;
          const baru = [...per].filter(([, x]) => x.some((e) => e.type === "new")).map(([t]) => ({ judul: t, url: url(t) }));
          if (baru.length) halamanBaru(baru);
          for (const [t, x] of [...per].filter(([, x]) => !x.some((e) => e.type === "new")).slice(0, 30)) {
            const r2 = await api({ action: "compare", fromrev: String(Math.min(...x.map((e) => e.old_revid))), torev: String(Math.max(...x.map((e) => e.revid))) });
            const isi = bedaFandom(r2.compare?.["*"]);
            if (isi.length) kirim(t, url(t), isi);
          }
        }
        kini.dicek = iso;
      }
      if (s.bentuk === "peta") {
        kini.hal ??= {};
        if (waktunya) {
          const daftar = [...(await buka(s.asal + s.peta)).matchAll(/<loc>\s*([^<\s]+)/g)].map((m) => m[1]).filter((u) => new URL(u).host === new URL(s.asal).host), ada = new Map();
          for (const u of daftar) {
            for (const m of (await buka(u)).matchAll(/<url>([\s\S]*?)<\/url>/g)) {
              const path = new URL(/<loc>\s*([^<\s]+)/.exec(m[1])?.[1] ?? s.asal).pathname;
              if (s.halaman.test(path)) ada.set(path, /<lastmod>\s*([^<\s]+)/.exec(m[1])?.[1] ?? "");
            }
          }
          const n = Object.keys(kini.hal).length;
          if (!ada.size || ada.size < UTUH * n) throw new Error(`peta situsnya cuma memuat ${ada.size} dari ${n} halaman`);
          const baru = n ? [...ada.keys()].filter((p) => !kini.hal[p]) : [];
          const judul = (p) => { const [, j, slug] = s.halaman.exec(p); return `${s.jenis[j]} ${judulDari(slug)}`; };
          if (baru.length) halamanBaru(baru.map((p) => ({ judul: judul(p), url: s.asal + p })));
          // `t` = tanggal yang isinya sudah dibaca; `m` = tanggal di peta. Beda → masuk antrean.
          kini.hal = Object.fromEntries([...ada].map(([p, m]) => [p, { ...(kini.hal[p] ?? {}), m }]));
          kini.dicek = iso;
        }
        const antre = Object.entries(kini.hal).filter(([, h]) => h.t !== h.m).sort(([, a], [, b]) => !!b.b - !!a.b); // yang berubah didahulukan dari yang belum pernah dibaca
        for (const [path, h] of antre.slice(0, perRun)) {
          if (Date.now() - mulai > batas) break;
          const html = await buka(s.asal + path, true);
          if (html === null) { delete kini.hal[path]; continue; }
          const teks = barisTeks(s.isi(html)), b = sidikBaris(teks);
          if (!b) throw new Error(`${path}: isinya tak terbaca, bentuk halamannya mungkin berubah`);
          // Menyusut banyak: dibuka sekali lagi di run berikutnya, baru dipercaya kalau masih sependek itu.
          if (h.b && b.length < UTUH * h.b.length && h.pendek !== b.length) { h.pendek = b.length; continue; }
          const baru = h.b ? barisBaru(teks, h.b) : [];
          if (baru.length) kirim(judulDari(s.halaman.exec(path)[2]), s.asal + path, baru);
          kini.hal[path] = { m: h.m, t: h.m, b };
        }
        if (antre.length > perRun) log.push(`${s.nama}: ${antre.length - perRun} halaman menunggu dibaca`);
      }
      delete kini.gagalSejak;
      delete kini.galat;
    } catch (e) {
      kini.gagalSejak ??= iso;
      kini.galat = String(e.message ?? e).slice(0, 160);
      kini.game = s.game;
      log.push(`::warning title=Halaman pantauan ${s.nama}::${s.judul ? `${s.judul}: ` : ""}${kini.galat}`);
    }
    return { kunci, kini, pesan, temuan, log };
  }));
  // Sumber yang sudah tak ditautkan catatan mana pun hilang dari sini dengan sendirinya.
  return { sumber: Object.fromEntries(hasil.map((h) => [h.kunci, h.kini])), pesan: hasil.flatMap((h) => h.pesan), temuan: hasil.flatMap((h) => h.temuan), log: hasil.flatMap((h) => h.log) };
}

/**
 * Perubahan yang belum selesai dibandingkan (API gagal atau rem biaya) → dicoba lagi run berikutnya,
 * karena halamannya sendiri tak akan melaporkannya dua kali. Murni.
 */
export function masihTunda(pesan, { catatan, basi = {}, panduan = {}, now = Date.now() }) {
  return pesan.filter(({ p }) => {
    const c = catatan[p.game];
    if (!c || Date.parse(p.waktu) <= Date.parse(c.diperbarui) || now - Date.parse(p.waktu) > TUNDA_HARI * HARI) return false;
    return !basi[p.id] || (!!(c.angka || c.lain) && !panduan[p.id]);
  });
}

/** Untuk alarm "situs tak terbaca" (alarm-beku.mjs): kunci sumber → { gagalSejak, galat }, plus namanya. */
export const pantauGagal = (sumber, nama = {}) => Object.fromEntries(Object.entries(sumber ?? {}).filter(([, s]) => s.gagalSejak).map(([k, s]) => [`pantau-${k}`, { gagalSejak: s.gagalSejak, galat: s.galat, nama: `${nama[s.game] ?? judulDari(s.game)} (${k.startsWith("dok:") ? "Google Docs" : "wiki"})` }]));
