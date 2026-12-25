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

// Masa berlaku atau kuota yang ditulis untuk SEMUA kode sering ada di ujung pesan ("these codes last 1 week",
// Ascendia Online 25 Des 2026), di luar kutipan. Barisnya ikut dikutip supaya editor melihatnya.
const SATUAN = "(?:hours?|hrs?|days?|weeks?|months?|jam|hari|minggu|bulan)", JUMLAH = "(?:\\d+|an?|one|two|three|few)";
const BATAS = new RegExp([
  "\\bexpir\\w*", "\\bvalid(?:ity)?\\s+(?:for|until|till|through|period|only)\\b", "\\bkedaluwarsa\\b", "\\bberlaku\\s+(?:sampai|hingga|selama)\\b",
  `\\blast(?:s|ing)?\\s+(?:(?:for|only|just|about|around|up|to)\\s+)*${JUMLAH}\\s*${SATUAN}\\b`, `\\b${JUMLAH}\\s*${SATUAN}\\s+only\\b`, `\\bonly\\s+(?:for\\s+)?${JUMLAH}\\s*${SATUAN}\\b`,
  "\\b(?:first|only)\\s+[\\d.,]+k?\\s+(?:players?|people|users?|redeems?|redemptions?)\\b", "\\b[\\d.,]+k?\\s+(?:uses|redemptions|redeems)\\b",
  "\\b(?:codes?|coupons?|redeem\\w*)\\b.*\\b(?:until|till|ends?|limited|while\\s+supplies)\\b",
].join("|"), "i");

/** Baris batas waktu/kuota di luar kutipan, tanpa baris milik kode lain. Paling banyak tiga. */
export function barisBatas(teks, kutipan, kodeLain = []) {
  const inti = String(kutipan ?? "").replace(/^…|…$/g, "");
  return String(teks ?? "").split("\n").map((b) => b.trim())
    .filter((b) => b && BATAS.test(b) && !inti.includes(b) && !kodeLain.some((k) => letakKode(b, k) >= 0))
    .slice(0, 3).map((b) => (b.length > 200 ? `${b.slice(0, 200)}…` : b));
}

/**
 * @param {{feed?: object, teks?: Record<string,string>, deskripsi?: Record<string,{teks:string}>, manual?: object[], roblox?: object[], mobile?: object[]}} data
 * @returns {(platform: string, id: string, code: string) => {sumber: string[], hadiahSumber?: string, resmi: object[]}}
 *   `resmi` = dua pengumuman terbaru yang menyebut kodenya + deskripsi gamenya. `manual` = PENGUMUMAN_MANUAL:
 *   pengumuman dari export dan tempelan, yang tak pernah lewat feed. Teksnya bisa ringkasan, jadi ditandai.
 */
export function pembuatBukti({ feed, teks = {}, deskripsi = {}, manual = [], roblox = [], mobile = [] }) {
  const pesan = new Map(), catatan = new Map();
  const taruh = (p) => { const k = `${p.platform === "roblox" ? "ROBLOX" : "MOBILE"}:${p.game}`; if (!pesan.has(k)) pesan.set(k, []); pesan.get(k).push(p); };
  for (const p of feed?.pesan ?? []) if (p.game && !p.dihapus) taruh(p);
  for (const p of manual) if (p.game) taruh({ ...p, manual: true, channelAsal: `${p.server ?? "Discord"} (dimasukkan manual${p.mati ? ", kodenya ditandai mati" : ""})` });
  for (const [pf, L] of [["ROBLOX", roblox], ["MOBILE", mobile]]) for (const c of L) catatan.set(`${pf}:${c.game}:${kecil(c.code)}`, c);
  return (platform, id, code) => {
    const ada = (p) => ((p.kode ?? []).some((k) => kecil(k.code) === kecil(code)) ? 1 : 0);
    const isi = (p) => {
      const semua = p.manual ? p.teks ?? "" : teks[p.id] ?? p.cuplikan ?? "", milik = (p.kode ?? []).find((k) => kecil(k.code) === kecil(code));
      // Kode yang dibaca dari gambar pengumumannya tak ada di teksnya.
      const t = kutip(semua, code) ?? (p.manual && milik ? `${[milik.code, milik.reward].filter(Boolean).join(" — ")} (dari gambar atau tempelan)${semua ? ` · ${semua.slice(0, SISI)}` : ""}` : null);
      if (!t) return null;
      const batas = barisBatas(semua, t, (p.kode ?? []).map((k) => k.code).filter((k) => kecil(k) !== kecil(code)));
      return batas.length ? `${t}\n[batas waktu/kuota di pesan yang sama] ${batas.join(" · ")}` : t;
    };
    const resmi = (pesan.get(`${platform}:${id}`) ?? [])
      .map((p) => ({ p, t: isi(p) })).filter((x) => x.t)
      // Pesan yang sama dari feed dan dari masukan manual: teks feed yang utuh, jadi feed yang dipakai.
      .filter((x, _i, L) => !x.p.manual || !x.p.url || !L.some((y) => !y.p.manual && y.p.url === x.p.url))
      // Pengumuman yang kodenya terbaca bot di depan: kode "Christmas" juga cocok di pengumuman lagu Natal.
      .sort((a, b) => ada(b.p) - ada(a.p) || String(b.p.waktu).localeCompare(String(a.p.waktu))).slice(0, 2)
      .map(({ p, t }) => ({ asal: p.channelAsal ?? p.server ?? "Discord", waktu: p.waktu, ...(p.url ? { url: p.url } : {}), teks: t }));
    const d = platform === "ROBLOX" ? kutip(deskripsi[id]?.teks ?? "", code) : null;
    if (d) resmi.push({ asal: "deskripsi game di Roblox", teks: d });
    const c = catatan.get(`${platform}:${id}:${kecil(code)}`);
    return { sumber: c?.sources?.length ? c.sources : c?.source ? [c.source] : [], ...(c?.reward ? { hadiahSumber: c.reward } : {}), resmi };
  };
}
