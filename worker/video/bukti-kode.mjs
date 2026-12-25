// BUKTI per kode untuk antrean cek editor (antre-cek.mjs): kutipan pengumuman resmi yang menyebut
// kodenya dan situs yang mencatatnya. Disusun di sini supaya sesi editor cukup membaca satu berkas
// kecil, bukan mengunduh data kode (±20 MB) tiap jam. Semua bahannya sudah ada di worker/data/.
const SISI = 260; // huruf yang ikut dikutip di kiri dan kanan kodenya
const kecil = (s) => String(s ?? "").toLowerCase();
const hurufKode = (h) => !!h && /[\p{L}\p{N}_]/u.test(h);

/** Letak kode di teks sebagai kata utuh ("XMAS" tak cocok dengan "XMAS2026"), atau -1. */
export function letakKode(teks, code) {
  const t = kecil(teks), k = kecil(code);
  if (!k || t.length !== String(teks ?? "").length) return k ? t.indexOf(k) : -1;
  for (let i = t.indexOf(k); i >= 0; i = t.indexOf(k, i + 1)) {
    if ((!hurufKode(k[0]) || !hurufKode(t[i - 1])) && (!hurufKode(k.at(-1)) || !hurufKode(t[i + k.length]))) return i;
  }
  return -1;
}

export function kutip(teks, code, sisi = SISI) {
  const i = letakKode(teks, code);
  if (i < 0) return null;
  const a = Math.max(0, i - sisi), b = Math.min(teks.length, i + String(code).length + sisi);
  return `${a ? "…" : ""}${teks.slice(a, b).trim()}${b < teks.length ? "…" : ""}`;
}

/**
 * @param {{feed?: object, teks?: Record<string,string>, deskripsi?: Record<string,{teks:string}>, roblox?: object[], mobile?: object[]}} data
 * @returns {(platform: string, id: string, code: string) => {sumber: string[], hadiahSumber?: string, resmi: object[]}}
 *   `resmi` = dua pengumuman terbaru yang menyebut kodenya + deskripsi gamenya
 */
export function pembuatBukti({ feed, teks = {}, deskripsi = {}, roblox = [], mobile = [] }) {
  const pesan = new Map(), catatan = new Map();
  for (const p of feed?.pesan ?? []) if (p.game && !p.dihapus) { const k = `${p.platform === "roblox" ? "ROBLOX" : "MOBILE"}:${p.game}`; pesan.set(k, [...(pesan.get(k) ?? []), p]); }
  for (const [pf, L] of [["ROBLOX", roblox], ["MOBILE", mobile]]) for (const c of L) catatan.set(`${pf}:${c.game}:${kecil(c.code)}`, c);
  return (platform, id, code) => {
    const ada = (p) => ((p.kode ?? []).some((k) => kecil(k.code) === kecil(code)) ? 1 : 0);
    const resmi = (pesan.get(`${platform}:${id}`) ?? [])
      .map((p) => ({ p, t: kutip(teks[p.id] ?? p.cuplikan ?? "", code) })).filter((x) => x.t)
      // Pengumuman yang kodenya terbaca bot di depan: kode "Christmas" juga cocok di pengumuman lagu Natal.
      .sort((a, b) => ada(b.p) - ada(a.p) || String(b.p.waktu).localeCompare(String(a.p.waktu))).slice(0, 2)
      .map(({ p, t }) => ({ asal: p.channelAsal ?? p.server ?? "Discord", waktu: p.waktu, ...(p.url ? { url: p.url } : {}), teks: t }));
    const d = platform === "ROBLOX" ? kutip(deskripsi[id]?.teks ?? "", code) : null;
    if (d) resmi.push({ asal: "deskripsi game di Roblox", teks: d });
    const c = catatan.get(`${platform}:${id}:${kecil(code)}`);
    return { sumber: c?.sources?.length ? c.sources : c?.source ? [c.source] : [], ...(c?.reward ? { hadiahSumber: c.reward } : {}), resmi };
  };
}
