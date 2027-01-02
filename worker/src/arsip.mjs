// ARSIP CHAT DISCORD (20 Des 2026, ide pemilik situs): satu dokumen per channel per game, dimulai dari
// tempelan panjang pemilik situs lalu disambung bot dari Follow dan Forward. Gunanya konteks untuk AI:
// pesan satu baris baru jelas kalau percakapan sebelumnya di channel itu ikut dibaca.
//
// Isinya memuat nama orang dan percakapan, jadi TAK PERNAH masuk repo ini (publik). Tempatnya repo
// privat `kodegg-arsip`, yang di-checkout bot ke folder arsip/ (di-.gitignore):
//   .data/<game>.json          sumber: { slug, id, nama, platform, server?, channel: { <slug>: { nama, kanal?: [ID], post: [{ w, teks, dari, id?, url?, ikut? }] } } }
//   <game>/<channel>.md        dokumen yang enak dibaca, selalu ditulis ulang dari sumbernya
//
// Pesan forward tak membawa nama channel, cuma ID-nya. Nama channelnya dipelajari: dari pesan Follow,
// dari balasan "#nama-channel" di kotak-masuk, atau karena pesan yang sama sudah ada di arsip. Yang
// belum dikenal ditaruh di channel sementara "id-<ID>" dan dipindah begitu namanya diketahui. Murni.
import { kunciKanal, waktuAsli } from "./riwayat-kanal.mjs";

// Channel bahasa lain yang isinya sama persis dengan channel Inggrisnya.
const BAHASA_LAIN = /#(?:(?:de|es|fr|pt|th|kr|jp|cn|tw|ru)[-_](?:twitter|공식)|twitter-(?:アナウンスメント|공지사항))/u;
export const slug = (s) => String(s).normalize("NFC").replace(/[^\p{L}\p{M}\p{Nd}\s_-]+|[〡]/gu, " ").trim().replace(/[\s_]+/g, "-").replace(/^-+|-+$/g, "").toLowerCase();
const kata = (s) => new Set(String(s).toLowerCase().replace(/<[^>]*>|https?:\S+/g, " ").match(/[\p{L}\p{Nd}]+/gu) ?? []);
const idKanal = (p) => { const k = kunciKanal(p); return /^\d{15,}$/.test(k ?? "") ? k : null; };
const sementara = (id) => `id-${id}`;

/** Pesan feed yang sama dengan postingan tempelan: hampir semua katanya ada di sana, waktunya berdekatan. */
function kembaran(post, kt, w) {
  // Pesan pendek ("# CODE: TOSSCREW"): semua katanya harus ada, dan terbit di menit yang sama.
  if (kt.size < 5) {
    if (![...kt].some((k) => k.length >= 5)) return null;
    const c = post.filter((p) => p.dari === "tempel" && Math.abs(Date.parse(p.w) - w) < 2 * 6e4 && [...kt].every((k) => kata(p.teks).has(k)));
    return c.length === 1 ? c[0] : null;
  }
  const termuat = (p) => { const s = kata(p.teks); return [...kt].filter((x) => s.has(x)).length / kt.size; };
  return post.filter((p) => (p.dari === "tempel" || p.dari === "screenshot") && Math.abs(Date.parse(p.w) - w) < (p.hari ? 36 : 1) * 36e5)
    .map((p) => [termuat(p), p]).filter(([s]) => s >= 0.85).sort((a, b) => b[0] - a[0])[0]?.[1] ?? null;
}

/** Game lain yang berbagi server Discord dengan `game`. */
export function saudara(semua, game, server = []) {
  const isi = (s) => [s.game, ...(s.mode ?? s.modeKotak ?? []).map((m) => m.game)], s = server.find((x) => isi(x).includes(game));
  return s ? Object.values(semua).filter((g) => g.id !== game && isi(s).includes(g.id)) : [];
}

/**
 * Sambung arsip dengan pesan feed. Mengubah `semua` di tempat.
 * @param {object} semua  slug → isi .data/<game>.json
 * @param {object[]} pesan  catatan discord-feed.json · @param {object} teks  id → teks lengkap
 * @returns {{ baru: number, cocok: number, diedit: number, belumKenal: object[], ubah: Set<string> }}
 */
export function sambung(semua, pesan, teks, { nama = () => null, server = [] } = {}) {
  const r = { baru: 0, cocok: 0, diedit: 0, belumKenal: [], ubah: new Set() };
  for (const m of [...(pesan ?? [])].sort((a, b) => waktuAsli(a) - waktuAsli(b))) {
    if (m.jenis === "follow" || !m.game || m.dihapus || BAHASA_LAIN.test(m.channelAsal ?? "")) continue;
    const isi = (teks[m.id] ?? m.cuplikan ?? "").trim(), w = waktuAsli(m);
    if (!isi || !w) continue;
    // Sudah tersimpan di game lain satu server (channel bersama) → jangan dicatat lagi di game ini.
    const itu = (p) => p.id === m.id || p.ikut?.includes(m.id) || (p.url && p.url === m.url);
    if (saudara(semua, m.game, server).some((x) => Object.values(x.channel).some((c) => c.post.some(itu)))) continue;
    let g = Object.values(semua).find((x) => x.id === m.game && x.platform === m.platform);
    if (!g) {
      const asli = nama(m.platform, m.game) ?? m.game, nm = asli === asli.toLowerCase() ? asli.replace(/^./, (h) => h.toUpperCase()) : asli, s = slug(nm);
      g = semua[s] ??= { slug: s, id: m.game, nama: nm, platform: m.platform, channel: {} };
    }
    const kid = idKanal(m), pisah = (m.channelAsal ?? "").lastIndexOf(" #"), chNama = pisah >= 0 ? m.channelAsal.slice(pisah + 2) : null;
    const C = Object.entries(g.channel), milik = kid ? C.find(([s, c]) => c.kanal?.includes(kid) && s !== sementara(kid)) : null, kt = kata(isi);
    let cs = chNama ? slug(chNama) || "lainnya" : milik?.[0] ?? null, kembar = null;
    if (!cs && kid) {
      // Dicari di game ini, lalu di game lain satu server (Ultraw: pengumuman Restaurant Tycoon 2 tersimpan
      // di #updates milik Restaurant Tycoon 3). Ketemu = nama channelnya diketahui untuk seterusnya.
      for (const x of [g, ...saudara(semua, m.game, server)]) {
        const ketemu = Object.entries(x.channel).filter(([s]) => !s.startsWith("id-")).map(([s, c]) => [s, c, c.kanal?.includes(kid) ? "id" : c.post.find((p) => p.id === m.id || (p.url && p.url === m.url)) ?? kembaran(c.post, kt, w)]).find(([, , k]) => k);
        if (!ketemu) continue;
        const [s, c, k] = ketemu;
        cs = s;
        if (x === g) { kembar = k === "id" ? null : k; break; }
        if (!c.kanal?.includes(kid)) { (c.kanal ??= []).push(kid); r.ubah.add(x.slug); }
        if (k !== "id") { if (!k.id) { k.id = m.id; k.url = m.url; r.cocok++; r.ubah.add(x.slug); } cs = null; kembar = k; }
        else {
          // Channel bersama yang sudah dikenal: postingannya mungkin sudah tersimpan di game saudaranya.
          const ada = c.post.find((p) => p.id === m.id || p.ikut?.includes(m.id) || (p.url && p.url === m.url)) ?? kembaran(c.post, kt, w);
          if (ada) { if (!ada.id) { ada.id = m.id; ada.url = m.url; r.cocok++; r.ubah.add(x.slug); } cs = null; kembar = ada; }
          else g.channel[s] ??= { nama: c.nama, post: [] };
        }
        break;
      }
      if (kembar && !cs) { if (!Object.keys(g.channel).length) delete semua[g.slug]; continue; } // sudah ada di arsip game saudaranya
    }
    cs ??= kid ? sementara(kid) : "lainnya";
    const ch = (g.channel[cs] ??= { nama: chNama ?? (kid ? `channel belum dikenal (ID ${kid})` : "lainnya"), post: [] });
    if (kid && !ch.kanal?.includes(kid)) { (ch.kanal ??= []).push(kid); r.ubah.add(g.slug); }
    if (pisah > 0) g.server ??= m.channelAsal.slice(0, pisah);
    const sama = ch.post.find((p) => p.id === m.id || p.ikut?.includes(m.id) || (p.url && p.url === m.url) || (p.url && p.teks === isi && Math.abs(Date.parse(p.w) - w) < 36e5));
    if (sama) {
      // Developer mengedit pengumumannya → ikut diperbarui. Tempelan yang menampung beberapa pesan tak disentuh.
      // Di-forward ulang sesudah diedit: ID salinannya baru, tautan aslinya sama → yang terbaru dipakai.
      const baru = sama.id === m.id || (m.url && sama.url === m.url && BigInt(m.id) > BigInt(sama.id ?? 0));
      if (baru && (sama.dari === "feed" || sama.dari === "forward") && sama.teks !== isi) { sama.teks = isi; sama.id = m.id; r.diedit++; r.ubah.add(g.slug); }
      continue;
    }
    kembar ??= kembaran(ch.post, kt, w);
    r.ubah.add(g.slug);
    if (kembar) { if (kembar.id) (kembar.ikut ??= []).push(m.id); else { kembar.id = m.id; kembar.url = m.url; } r.cocok++; continue; }
    ch.post.push({ w: new Date(w).toISOString().slice(0, 19) + "Z", teks: isi, dari: m.masuk === "tempel" ? "tempel" : m.masuk ? "forward" : "feed", id: m.id, ...(m.url ? { url: m.url } : {}) });
    r.baru++;
  }
  // Channel sementara yang namanya sekarang diketahui → postingannya dipindah.
  for (const g of Object.values(semua)) for (const [s, c] of Object.entries(g.channel)) {
    if (!s.startsWith("id-")) continue;
    const tujuan = Object.entries(g.channel).find(([t, x]) => !t.startsWith("id-") && x.kanal?.some((k) => c.kanal?.includes(k)))?.[1];
    if (tujuan) { const ada = new Set(tujuan.post.map((p) => p.url ?? p.id)); tujuan.post.push(...c.post.filter((p) => !ada.has(p.url ?? p.id))); delete g.channel[s]; r.ubah.add(g.slug); }
    else r.belumKenal.push({ game: g.id, nama: g.nama, kanal: c.kanal?.[0], contoh: c.post.at(-1)?.url ?? null, post: c.post.length });
  }
  return r;
}

/**
 * ID channel → nama, untuk pembaca kode (data/kanal-asal.json; ID dan nama channel server publik, tanpa isi
 * chatnya). `game` cuma diisi kalau nama channelnya sendiri menyebut gamenya ("project-delta-updates"):
 * channel umum di server berisi beberapa game tetap harus dibaca isinya.
 */
export function petaKanal(semua, server = []) {
  const out = {};
  for (const g of Object.values(semua)) {
    const s = server.find((x) => x.game === g.id || (x.mode ?? x.modeKotak)?.some((m) => m.game === g.id));
    for (const [cs, c] of Object.entries(g.channel)) if (!cs.startsWith("id-") && cs !== "lainnya") for (const k of c.kanal ?? []) {
      const khusus = (s?.mode || s?.modeKotak) && [slug(g.nama), g.id].some((n) => cs.includes(n));
      // Satu game bisa punya dua server (Build an Army! pindah server): server dari tautan postingannya lebih tepat.
      const guildId = (c.post ?? []).map((p) => String(p.url ?? "").match(new RegExp(`/channels/(\\d+)/${k}/`))?.[1]).find(Boolean) ?? s?.guildId;
      out[k] = { ...(guildId ? { guildId } : {}), nama: c.nama, ...(khusus ? { game: g.id } : {}) };
    }
  }
  return Object.fromEntries(Object.entries(out).sort(([a], [b]) => (a < b ? -1 : 1)));
}

const UMUM = new Set("the and for you your with this that have has are was will can now new all our from out get use not but they them their what when who how why been more just into also please update updates game games server servers code codes link https everyone here join play time soon today fix fixed added bug bugs live release version patch roblox discord event events yang dan untuk dengan ini itu akan sudah bisa dari".split(" "));
const potong = (s, n) => (s.length > n ? `${s.slice(0, n)}…` : s);
const baris = (p, n) => ({ waktu: p.w.slice(0, 16) + "Z", teks: potong(p.teks.trim(), n) });

/**
 * Konteks satu pesan baru dari arsip gamenya. Murni.
 * @param {object} semua  slug → isi .data/<game>.json · @param {{ waktu, url, game, channelAsal, teks, id }} p
 * @returns {{ sebelumnya: object[], terkait: object[] }} sebelumnya = pesan terakhir di channel yang sama
 *   (lama → baru); terkait = pesan lama game itu yang menyebut nama yang sama
 */
export function konteksArsip(semua, p, { maks = 8, hari = 60, huruf = 500, terkait = 4, server = [] } = {}) {
  const G = [...Object.values(semua ?? {}).filter((g) => g.id === p.game), ...saudara(semua ?? {}, p.game, server)];
  if (!G.length) return { sebelumnya: [], terkait: [] };
  const t = waktuAsli(p), kid = idKanal(p), cs = p.channelAsal?.includes("#") ? slug(p.channelAsal.split("#").at(-1)) : null, isi = String(p.teks ?? "").trim();
  const ch = G.flatMap((g, i) => Object.entries(g.channel).filter(([s, c]) => (kid && c.kanal?.includes(kid)) || (i === 0 && s === cs)).map(([, c]) => c));
  const layak = (x) => Date.parse(x.w) < t - 1000 && x.teks.trim() !== isi && (!x.id || x.id !== p.id) && (!x.url || x.url !== p.url);
  const dekat = ch.flatMap((c) => c.post).filter((x) => layak(x) && t - Date.parse(x.w) <= hari * 864e5).sort((a, b) => (a.w < b.w ? 1 : -1)).slice(0, maks).reverse();
  // Nama dan istilah di pesan ini, dinilai dari kelangkaannya di arsip game itu ("monarch" > "race").
  const istilah = [...kata(isi)].filter((k) => k.length >= 4 && !UMUM.has(k) && !/^\d+$/.test(k)).slice(0, 60), post = G.flatMap((g) => Object.values(g.channel).flatMap((c) => c.post)), pakai = new Set(dekat);
  const set = new Map(post.map((x) => [x, kata(x.teks)])), df = new Map(istilah.map((k) => [k, [...set.values()].filter((s) => s.has(k)).length]));
  const berguna = istilah.filter((k) => df.get(k) > 0 && df.get(k) <= Math.max(3, post.length * 0.08));
  const cocok = !berguna.length ? [] : post.filter((x) => layak(x) && !pakai.has(x))
    .map((x) => ({ x, n: berguna.reduce((a, k) => a + (set.get(x).has(k) ? Math.log(1 + post.length / df.get(k)) : 0), 0) }))
    .filter(({ n }) => n > 0).sort((a, b) => b.n - a.n || (a.x.w < b.x.w ? 1 : -1)).slice(0, terkait).map(({ x }) => x).sort((a, b) => (a.w < b.w ? -1 : 1));
  return { sebelumnya: dekat.map((x) => baris(x, huruf)), terkait: cocok.map((x) => baris(x, 400)) };
}
