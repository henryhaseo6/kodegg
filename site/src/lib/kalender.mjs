// Isi Kalender Event untuk semua game (26 Des 2026; sebelumnya cuma lima game HoYoverse). Sumbernya:
//   - events.json          event & banner HoYoverse, lengkap dengan jam mulai & selesai
//   - event-roblox.json    event resmi tiap game Roblox: `jadwal` (akan mulai) + `jalan` (sedang berjalan)
//   - update-resmi.json    event dari pengumuman developer yang tanggal akhirnya disebut, dipakai hanya bila dua
//                          sumber di atas kosong. Event Roblox membawa jam selesainya (`selesai`), yang lain cuma
//                          tanggal (`hari: true`)
//   - `mendatang` di catatan game → `penting`: tanggal penting, ditulis apa adanya
import { resolve } from "node:path";
import { iconUrl } from "../../../worker/src/games.mjs";
import { catatanGame } from "./catatan.mjs";
import { loadEvents } from "./events.mjs";
import { readJson } from "./jsonCache.mjs";

const DATA = (env, f) => process.env[env] ?? resolve(process.cwd(), "../worker/data", f);
const EVENT = DATA("KODEGG_EVENT", "event-roblox.json"), UPDATE = DATA("KODEGG_UPDATE", "update-resmi.json");
const bacaAman = async (f) => { try { return await readJson(f); } catch { return {}; } };
const ms = (s) => Date.parse(s ?? "") || 0;
const MAKS_PENTING = 5;
const MAKS_GAME = 500; // menjaga berat halamannya (batas lunak Bing 1 MB); yang tersisih = yang paling sepi

/** Event satu game dari event Roblox dan ringkasan pengumuman, yang belum selesai saja. Murni. */
export function eventGame({ jadwal = [], jalan = [], update = [], adaResmi = false }, lang, now = Date.now()) {
  const out = [], sudah = new Set();
  for (const e of [...jalan, ...jadwal]) {
    const akhir = e.akhir ?? e.mulai;
    if (sudah.has(e.id) || Math.max(ms(akhir), ms(e.mulai)) <= now) continue;
    sudah.add(e.id);
    out.push({ title: e.judul ?? (lang === "id" ? "Event yang isinya belum diumumkan" : "An event with no details yet"), type: "event", startsAt: e.mulai, endsAt: akhir });
  }
  const berjalan = out.some((e) => ms(e.startsAt) <= now);
  if (!adaResmi && !berjalan) {
    for (const u of update) {
      const akhir = u.selesai ?? (u.sampai ? `${u.sampai}T23:59:59Z` : null);
      if (u.jenis !== "event" || ms(akhir) <= now || !u.judul?.[lang]) continue;
      out.push({ title: u.judul[lang], type: "event", startsAt: u.waktu, endsAt: akhir, ...(u.selesai ? { pasti: true } : { hari: true }) });
    }
  }
  return out;
}

/** Yang sedang berjalan dulu (paling cepat selesai di atas), lalu yang belum mulai (paling dekat di atas). Murni. */
export const urutEvent = (daftar, now = Date.now()) => {
  const nanti = (e) => ms(e.startsAt) > now;
  return [...daftar].sort((a, b) => nanti(a) - nanti(b) || (nanti(a) ? ms(a.startsAt) - ms(b.startsAt) : ms(a.endsAt) - ms(b.endsAt)));
};

/** Selang-seling satu mobile, satu Roblox, masing-masing dari yang teramai. Murni. */
export const selangSeling = (a, b) => Array.from({ length: Math.max(a.length, b.length) }, (_, i) => [a[i], b[i]]).flat().filter(Boolean);

// Baris "Berakhir segera" di beranda dan halaman Update & Event: SEMUA event yang selesai dalam 24 jam, tanpa batas
// jumlah (keputusan 28 Des 2026; barisnya berjalan sendiri). Jam selesai event Roblox sering cuma jadwal pengumuman
// updatenya, dan isi updatenya tetap ada di game sesudah itu. Jadi judul yang cuma mengumumkan update dilewati.
const JELAS_EVENT = /\b(?:events?|weekend)\b/i;
const CUMA_UPDATE = /\b(?:up|upd|updates?|patch|release[ds]?|out now|new(?! year)|rework|chapter|admin abuse|aa|v?\d+\.\d+)\b|\?/i;
export const eventBerbatas = (judul) => !!judul?.trim() && (JELAS_EVENT.test(judul) || !CUMA_UPDATE.test(judul));

const SEGERA = 24 * 3600e3;
const tanpaEmojiRusak = (s) => (s ?? "").toWellFormed().replace(/\uFFFD/g, "").replace(/\s+/g, " ").trim(); // separuh emoji (surrogate tunggal) dari judul HoYoLAB baru menjadi U+FFFD saat halamannya ditulis

/**
 * Semua event yang sedang berjalan dan selesai dalam 24 jam, paling cepat selesai dulu. Murni.
 * @param {{feed:object[], mobile:object[], roblox:object[], jalan:object, jadwal:object, update:object}} data  butir feed beranda ·
 *   loadCatalog().games · loadRobloxCatalog() · event-roblox.json `jalan` & `jadwal` (yang sudah mulai sejak data dibaca) · update-resmi.json `update`
 * @returns {{feed?:object, id,game,ikon,judul,akhir,hari?,href?}[]}  `hari` = cuma tanggal selesainya yang diketahui
 */
export function berakhirSegera({ feed = [], mobile = [], roblox = [], jalan = {}, jadwal = {}, update = {} }, lang, now = Date.now()) {
  const segera = (e) => ms(e.startsAt) > 0 && ms(e.startsAt) <= now && ms(e.endsAt) > now && ms(e.endsAt) <= now + SEGERA;
  const resmi = feed.filter((x) => x.kind === "event");
  const adaResmi = new Set(resmi.map((x) => x.game));
  const out = resmi.filter(segera).map((it) => ({ feed: it, id: it.game, game: it.gameName, ikon: iconUrl(it.game), judul: tanpaEmojiRusak(it.title), akhir: it.endsAt }));
  const tambah = (g, ikon, href) => {
    for (const e of eventGame({ jalan: jalan[g.id], jadwal: jadwal[g.id]?.filter((e) => e.judul), update: update[g.id], adaResmi: adaResmi.has(g.id) }, lang, now)) {
      if (segera(e) && (e.hari || e.pasti || eventBerbatas(e.title))) out.push({ id: g.id, game: g.name, ikon, judul: tanpaEmojiRusak(e.title), akhir: e.endsAt, hari: e.hari, href });
    }
  };
  for (const g of mobile) if (g.hasCodes && !g.pensiun) tambah(g, iconUrl(g.id), `/${lang}/game/${g.slug}/`);
  for (const g of roblox) if (g.indexable && !g.hilang) tambah(g, g.icon, `/${lang}/roblox/${g.slug}/`);
  return out.sort((a, b) => ms(a.akhir) - ms(b.akhir));
}

export async function loadBerakhirSegera(lang, { feed, mobile, roblox }) {
  const [ev, up] = await Promise.all([bacaAman(EVENT), bacaAman(UPDATE)]);
  return berakhirSegera({ feed, mobile, roblox, jalan: ev.jalan, jadwal: ev.jadwal, update: up.update }, lang);
}

/**
 * @param {{mobile:object[], roblox:object[]}} data  game mobile berhalaman kode (loadCatalog) · loadRobloxCatalog()
 * @returns {Promise<{updatedAt, groups:{id,name,icon,platform,href,items:object[],penting:object[]}[]}>}
 */
export async function loadKalender(lang, { mobile, roblox }, now = Date.now()) {
  const [resmi, ev, up] = await Promise.all([loadEvents(lang), bacaAman(EVENT), bacaAman(UPDATE)]);
  const per = {};
  for (const e of resmi.events) if (ms(e.startsAt) && ms(e.endsAt) > now) (per[e.game] ??= []).push(e);
  const grup = (g, platform, href, icon) => {
    const punya = per[g.id] ?? [];
    delete per[g.id];
    const items = [...punya, ...eventGame({ jadwal: ev.jadwal?.[g.id], jalan: ev.jalan?.[g.id], update: up.update?.[g.id], adaResmi: punya.length > 0 }, lang, now)];
    const penting = [catatanGame(g.id)?.mendatang ?? []].flat().filter((m) => ms(m.sampai) > now).sort((a, b) => ms(a.sampai) - ms(b.sampai)).slice(0, MAKS_PENTING).map((m) => ({ judul: m[lang][0], isi: m[lang][1] }));
    return items.length || penting.length ? { id: g.id, name: g.name, icon, platform, href, items: urutEvent(items, now), penting } : null;
  };
  const hp = [...mobile].sort((a, b) => a.pop - b.pop).map((g) => grup(g, "mobile", `/${lang}/game/${g.slug}/`, iconUrl(g.id))).filter(Boolean);
  const rb = roblox.filter((g) => !g.hilang && g.indexable).sort((a, b) => b.players - a.players).map((g) => grup(g, "roblox", `/${lang}/roblox/${g.slug}/`, g.icon)).filter(Boolean);
  // Game HoYoverse tanpa halaman kode aktif (misalnya sedang tak punya kode) tetap tampil.
  const sisa = Object.entries(per).map(([id, items]) => ({ id, name: items[0].gameName, icon: iconUrl(id), platform: "mobile", href: null, items: urutEvent(items, now), penting: [] }));
  return { updatedAt: resmi.updatedAt, groups: selangSeling([...hp, ...sisa], rb).slice(0, MAKS_GAME) };
}
