// Daftar artikel kode Beebom untuk game yang belum dicatat RoCodes/Den (21 Des 2026).
//
// Ditanyakan ke API publik WordPress mereka: 100 alamat per permintaan, lengkap dengan judul dan waktu
// terakhir diubah. Untuk ±180 game itu 4 permintaan ringan per run, sedangkan menebak halamannya satu per
// satu berarti ±360 (dan 160 di antaranya 404). Halamannya sendiri hanya ditarik saat artikelnya berubah.
import { slugNama } from "../nama-roblox.mjs";

const UA = "KodeGGBot/1.0 (+https://kodegg.com)";
const PER_PERMINTAAN = 100;
const BASI_MS = 60 * 864e5; // sama dengan HALAMAN_BASI_HARI: daftar aktif halaman tua tak dipercaya
const alamat = (id) => { const d = id.replace(/^roblox-/, ""); return [`${d}-codes`, `roblox-${d}-codes`]; };

/** "Roblox Renpo Codes (December 2026)" → "Renpo". */
const namaJudul = (t) => String(t ?? "").replace(/&#8217;|&#0?39;/g, "'").replace(/&#0?38;|&amp;/g, "&").replace(/^\s*roblox\s+/i, "").replace(/\s+codes\b.*$/i, "").trim();

/**
 * Artikel yang benar-benar membahas game itu. Beebom tak menautkan halaman Roblox-nya, jadi buktinya:
 * judulnya persis nama game, dan terbitnya sesudah gamenya dibuat (artikel yang lebih tua membahas game lain
 * bernama sama). Murni.
 * @param {{id:string, dibuat?:string|null}[]} calon  id = slugNama(nama game)
 * @param {{slug:string, link:string, title:{rendered:string}, date_gmt:string, modified_gmt:string}[]} artikel
 * @returns {Map<string,{url:string, nama:string, at:number}>}
 */
export function cocokkanArtikel(calon, artikel, now = Date.now()) {
  const per = new Map((artikel ?? []).map((a) => [a.slug, a])), out = new Map();
  for (const c of calon) {
    for (const s of alamat(c.id)) {
      const a = per.get(s), nama = namaJudul(a?.title?.rendered);
      const terbit = Date.parse(`${a?.date_gmt}Z`), at = Date.parse(`${a?.modified_gmt}Z`);
      if (!a || slugNama(nama) !== c.id.replace(/^roblox-/, "") || !(at > 0) || now - at > BASI_MS) continue;
      if (!(terbit >= (Date.parse(c.dibuat ?? "") || Infinity))) continue; // tanggal buat tak diketahui = belum terbukti
      out.set(c.id, { url: a.link, nama, at });
      break;
    }
  }
  return out;
}

/** @returns {Promise<Map|null>} null = API-nya tak menjawab (bukan "tak ada artikelnya"). */
export async function artikelBeebom(calon) {
  const slug = calon.flatMap((c) => alamat(c.id)), artikel = [];
  try {
    for (let i = 0; i < slug.length; i += PER_PERMINTAAN) {
      const u = `https://beebom.com/wp-json/wp/v2/posts?per_page=${PER_PERMINTAAN}&_fields=slug,link,title,date_gmt,modified_gmt&slug=${slug.slice(i, i + PER_PERMINTAAN).join(",")}`;
      const res = await fetch(u, { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(20000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      artikel.push(...(await res.json()));
    }
  } catch (e) {
    console.log(`[beebom] daftar artikel gagal: ${e.message}`);
    return null;
  }
  return cocokkanArtikel(calon, artikel);
}
