#!/usr/bin/env node
// Pengumuman update game dari Discord resmi → data/update-resmi.json, ditampilkan di halaman game.
// Aturan & pagarnya di src/update-resmi.mjs. Jalan tiap jam di update-codes.yml sesudah
// baca-discord.mjs, dan tak pernah menggagalkan run.
//
// Bahan: channel kode-resmi* (feed yang sudah dibaca) + channel update-resmi* (dibaca di sini,
// perlu DISCORD_BOT_TOKEN & DISCORD_FEED_CHANNEL; belum ada channelnya → cukup dari feed) +
// situs resmi game (src/situs-resmi.mjs, keadaannya di data/situs-resmi.json) + event resmi game
// Roblox (src/event-roblox.mjs; jadwal yang akan datang di data/event-roblox.json) + pengumuman grup
// Roblox developernya (data/grup-roblox.json dari baca-grup.mjs; game yang Discord-nya terdaftar cuma diambil kodenya).
// JALUR CEPAT (`--cepat`, 20 Des 2026): dijalankan discord-cepat.yml tiap 10 menit. Cuma pengumuman
// Discord; situs resmi, event Roblox, kode nyasar, dan cek catatan tetap urusan run tiap jam.
//   --cepat --hitung   cuma menghitung pengumuman yang belum diringkas (tanpa API, tanpa menulis)
//
// Meringkas lewat Claude API (ANTHROPIC_API_KEY). Tanpa kunci atau API gagal → pengumumannya
// tetap di antrean dan dicoba lagi jam berikutnya selama umurnya ≤7 hari.
import { existsSync } from "node:fs";
import { appendFile, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { ambilPesan, channelFeed, idWaktu, teksPesan } from "./src/sources/discord.mjs";
import { dariFollow } from "./src/kotak-masuk.mjs";
import { bacaRoblox } from "./src/roblox-store.mjs";
import { GAMES } from "./src/games.mjs";
import { catatPesan, kodeKita } from "./baca-discord.mjs";
import { pesanManual } from "./src/pengumuman-manual.mjs";
import { cekCatatan } from "./cek-catatan.mjs";
import { usulPanduan } from "./panduan.mjs";
import { gameBerhalaman } from "../site/src/lib/halaman-game.mjs";
import { semuaCatatan } from "../site/src/lib/catatan.mjs";
import { poinBertanggal, poinCatatan } from "./src/catatan-basi.mjs";
import { alasanTemuan, periksaTulisan } from "./src/periksa-ai.mjs";
import { ditahanBerlaku } from "./src/gabung-update.mjs";
import { catatDitahan } from "./src/update-ditahan.mjs";
import { bacaSitus } from "./src/situs-resmi.mjs";
import { bacaEvent } from "./src/event-roblox.mjs";
import { PANTAU, bacaHalaman, dokumenCatatan, masihTunda } from "./src/pantau-halaman.mjs";
import { MURAH, bacaBiaya, catatBiaya, modelBoleh, usd } from "./src/biaya-ai.mjs";
import { saringUpdate } from "./src/saring-ai.mjs";
import { gabungKonteks, sebelumnya } from "./src/riwayat-kanal.mjs";
import { arsipAda } from "./baca-kode-ai.mjs";
import { konteksArsip } from "./src/arsip.mjs";
import { SERVER_RESMI } from "./src/discord-sumber.mjs";
import { DIR_DESKRIPSI } from "./src/deskripsi-db.mjs";
import { hanyaKode, takaranKonteks, tulisEntri } from "./src/entri-update.mjs";
import { NAMA_UPDATE, PETUNJUK, VERSI_RINGKAS, SKEMA, UMUR_BACA_HARI, gabungUpdate, kodeNyasar, pangkasDibaca, periksa, perluDibaca, pilihCalon, masaBerlaku, jamSelesai, sudahLewat, wariskanSalinan } from "./src/update-resmi.mjs";

const DATA = process.env.KODEGG_DATA ?? resolve(dirname(fileURLToPath(import.meta.url)), "data");
const OUT = resolve(DATA, "update-resmi.json");
export const MODEL = "claude-haiku-5-5";
// Penulis ringkasan pendek. Diadu 22 Des 2026 pada 49 pengumuman publik, dinilai pemeriksa Sonnet dan
// dibaca satu per satu: Sonnet 5.6 tak ada yang keliru, Haiku 3 dari 38 keliru dan beberapa kabar benar
// tertahan pagar. Haiku 8x lebih murah.
export const MODEL_RINGKAS = "claude-sonnet-5-6";
// Entri halaman Update (src/entri-update.mjs). Diadu 20 Des 2026 pada 17 update yang teks resminya
// publik: Sonnet paling tepat dan lengkap (±$0.026 per game per run), Haiku 11× lebih murah tapi
// masih salah menerjemahkan istilah ("goal" kosmetik jadi "gol"). Rem biaya: src/biaya-ai.mjs.
export const MODEL_ENTRI = "claude-sonnet-5-5";
// Pemeriksa tulisan jadi sebelum tayang (src/periksa-ai.mjs).
export const MODEL_PERIKSA = "claude-sonnet-5-6";
const MAKS = 60; // pengumuman per run; sisanya jam berikutnya
const MAKS_EVENT = 36; // di antaranya dari event Roblox, supaya Discord & situs resmi tak tersisih
const MAKS_GRUP_HARI = 12; // ringkasan pengumuman grup per 24 jam: paling banyak ±$0.12 sehari (±$0.01 per pengumuman)
const PER_PANGGILAN = 12;
const MAKS_CEPAT = 12; // jalur cepat: satu panggilan saja, sisanya 10 menit lagi

const bacaJson = async (f, awal) => { try { return JSON.parse(await readFile(resolve(DATA, f), "utf8")); } catch { return awal; } };

/** Pesan channel update-resmi* N hari terakhir (dibaca ulang tiap run: editan & hapusan ikut). */
export async function bacaChannelUpdate(kita) {
  const token = process.env.DISCORD_BOT_TOKEN, channel = process.env.DISCORD_FEED_CHANNEL;
  if (!token || !channel) return [];
  const out = [];
  try {
    const daftar = await channelFeed({ token, channel, nama: NAMA_UPDATE });
    if (!daftar.length) { console.log("Channel update-resmi belum ada — memakai channel kode-resmi saja."); return []; }
    for (const ch of daftar) {
      for (const m of await ambilPesan({ token, channel: ch, after: idWaktu(Date.now() - UMUR_BACA_HARI * 864e5), maksHalaman: 10 })) if (dariFollow(m)) out.push({ p: catatPesan(m, kita), teks: teksPesan(m) });
    }
    const asing = [...new Set(out.filter(({ p }) => !p.game).map(({ p }) => p.server))];
    if (asing.length) console.log(`::notice title=Channel update-resmi::server belum terdaftar di discord-sumber.mjs: ${asing.join(", ")}`);
  } catch (e) {
    console.log(`::warning title=Channel update-resmi gagal dibaca::${String(e.message ?? e).slice(0, 200)}`);
  }
  return out;
}

/**
 * Ringkas lewat API. Kelompok yang ditolak/terpotong diulang satu per satu; ringkasan yang tak
 * lolos pagar, atau ditandai keliru oleh `pemeriksa` (src/periksa-ai.mjs), dicoba sekali lagi, lalu
 * dilewati (lebih baik tak tampil daripada salah).
 * @param {Record<string,string[]>} o.catatan  fakta bertanggal dari catatan redaksi per game (poinBertanggal)
 * @returns {{ update: object[], dibaca: object, ditahan: string[], tahan: object[], masuk: number, keluar: number, galat: Error|null }}
 *   `ditahan` untuk log; `tahan` = yang kabarnya hilang dari situs karenanya, dikirim lewat email (alarm-update.mjs)
 */
export async function ringkas(client, calon, { tercatat = {}, nama = {}, kode = {}, catatan = {}, model = MODEL, pemeriksa = null, log = console.log } = {}) {
  const r = { update: [], dibaca: {}, ditahan: [], tahan: [], masuk: 0, keluar: 0, galat: null };
  // Judul pengumuman yang sedang dibaca ULANG (diedit developer, atau versi petunjuk baru) tak ikut
  // dihitung "sudah tayang": model akan menganggapnya kabar lama dan ringkasannya hilang.
  const dibacaUlang = new Set(calon.map((x) => x.id));
  const judul = Object.fromEntries(Object.entries(tercatat).map(([g, d]) => [g, d.filter((u) => !dibacaUlang.has(u.id)).map((u) => u.judul.id)]));
  const tanya = async (kelompok, perbaiki = null) => {
    const games = [...new Set(kelompok.map((x) => x.game))];
    const res = await client.messages.create({
      model,
      max_tokens: 16000, // memuat waktu berpikir (adaptif, bawaan Haiku 5.5)
      system: PETUNJUK,
      messages: [{ role: "user", content: JSON.stringify({ tercatat: Object.fromEntries(games.filter((g) => judul[g]?.length).map((g) => [g, judul[g]])), ...(games.some((g) => catatan[g]?.length) ? { catatan: Object.fromEntries(games.filter((g) => catatan[g]?.length).map((g) => [g, catatan[g]])) } : {}), pesan: kelompok.map(({ id, game, waktu, teks }) => ({ id, game, nama: nama[game] ?? game, waktu, teks, ...(perbaiki ? { perbaiki } : {}) })) }) }],
      output_config: { effort: "medium", format: { type: "json_schema", schema: SKEMA } },
    });
    r.masuk += res.usage?.input_tokens ?? 0;
    r.keluar += res.usage?.output_tokens ?? 0;
    let hasil = null;
    if (res.stop_reason === "end_turn") { try { hasil = JSON.parse(res.content.find((b) => b.type === "text").text).hasil; } catch { /* dianggap gagal */ } }
    if (!Array.isArray(hasil)) {
      if (kelompok.length > 1) { for (const x of kelompok) await tanya([x], perbaiki); return; }
      r.dibaca[kelompok[0].id] = kelompok[0].sidik;
      r.ditahan.push(`${kelompok[0].game} ${kelompok[0].id}: tak terjawab (${res.stop_reason})`);
      r.tahan.push(catatDitahan(kelompok[0], null, `AI penulisnya nggak memberi jawaban yang bisa dipakai (${res.stop_reason})`));
      return;
    }
    const per = new Map(hasil.map((h) => [h.id, h])), siap = [], ulang = [];
    // Tak ditampilkan: tanpa `alasan` = memang bukan kabar update.
    const lewati = (x, alasan = null) => { r.dibaca[x.id] = x.sidik; r.update.push({ id: x.id, game: x.game, waktu: x.waktu }); if (alasan) r.ditahan.push(`${x.game} ${x.id}: ${alasan}`); };
    for (const x of kelompok) {
      const h = per.get(x.id);
      if (!h) continue; // tak dijawab → tetap di antrean
      if (h.jenis === "lain") { lewati(x); continue; }
      const c = periksa(h, x.teks, { kode: kode[x.id] });
      if (!c.ok) { if (perbaiki) { lewati(x, c.alasan); r.tahan.push(catatDitahan(x, h, c.alasan)); } else ulang.push([x, c.alasan]); continue; }
      if (h.jenis !== "update" && sudahLewat(h.sampai, x.teks, x.waktu)) { lewati(x, `${h.jenis} sudah habis ${h.sampai}, sebelum pengumumannya terbit`); continue; }
      siap.push({ x, h, c });
    }
    const temuan = pemeriksa && siap.length ? await pemeriksa(siap.map(({ x, c }) => ({ no: x.id, game: nama[x.game] ?? x.game, waktu: x.waktu, sumber: x.teks, isi: c.isi, catatan: catatan[x.game] }))) : new Map();
    for (const { x, h, c } of siap) {
      const t = temuan.get(x.id);
      if (t) { if (perbaiki) { lewati(x, `ditahan pemeriksa (${alasanTemuan(t)})`); r.tahan.push(catatDitahan(x, h, alasanTemuan(t))); } else ulang.push([x, alasanTemuan(t)]); continue; }
      r.dibaca[x.id] = x.sidik;
      const { jenis, sampai, selesai } = masaBerlaku(h, x.teks, x.waktu, { akhir: x.akhir });
      r.update.push({ id: x.id, game: x.game, waktu: x.waktu, url: x.url, jenis, ...(sampai ? { sampai } : {}), ...(selesai ? { selesai } : {}), ...c.isi });
      (judul[x.game] ??= []).push(c.isi.judul.id);
    }
    for (const [x, alasan] of ulang) await tanya([x], alasan);
  };
  try {
    for (let i = 0; i < calon.length; i += PER_PANGGILAN) await tanya(calon.slice(i, i + PER_PANGGILAN));
  } catch (e) { r.galat = e; }
  for (const t of r.ditahan) log(`  ditahan — ${t}`);
  return r;
}

/** Entri halaman Update untuk semua game berhalaman yang punya pengumuman baru, tiga game sekaligus. */
export async function tulisSemua(client, calon, { lama = {}, catatan = {}, nama = {}, kode = {}, model = MODEL_ENTRI, pemeriksa = null, log = console.log } = {}) {
  const total = { update: [], dibaca: {}, gagal: [], masuk: 0, keluar: 0 };
  const antre = [...Map.groupBy(calon, (x) => x.game)];
  await Promise.all([1, 2, 3].map(async () => {
    for (let g; (g = antre.shift());) {
      const [game, pesan] = g;
      try {
        const r = await tulisEntri(client, { model, game, nama: nama[game] ?? game, bot: lama[game] ?? [], tangan: catatan[game]?.update ?? [], terjadwal: catatan[game]?.terjadwal ?? [], catatan: catatan[game] ? poinBertanggal(catatan[game]) : [], pesan, kode, pemeriksa });
        total.update.push(...r.update); total.gagal.push(...r.gagal); Object.assign(total.dibaca, r.dibaca);
        total.masuk += r.masuk; total.keluar += r.keluar;
        for (const t of r.ditahan) log(`  entri ditahan — ${t}`);
      } catch (e) {
        log(`::warning title=Entri update gagal::${game}: ${String(e.message ?? e).slice(0, 160)} — dicoba lagi run berikutnya`);
      }
    }
  }));
  return total;
}

/**
 * Obrolan yang tak perlu dibaca penulis entri, menurut penyaring murah (src/saring-ai.mjs).
 * @param {Set<string>} o.dariDiscord  cuma pesan Discord yang disaring
 * @param {Set<string>} o.berentri     id yang sudah punya entri: pesannya diedit, jadi selalu ditulis ulang
 */
export async function sisihkan(client, bahan, { dariDiscord, berentri, nama = {}, log = console.log }) {
  const disaring = bahan.filter((x) => dariDiscord.has(x.id) && !berentri.has(x.id));
  if (!disaring.length) return { sisih: [], biaya: 0 };
  const s = await saringUpdate(client, disaring.map((x) => ({ ...x, game: nama[x.game] ?? x.game })), { log }), sisih = disaring.filter((x) => !s.lolos.has(x.id));
  log(`Penyaring update: ${sisih.length} dari ${disaring.length} pengumuman bukan kabar isi game ≈ $${s.biaya.toFixed(4)}`);
  return { sisih, biaya: s.biaya };
}

const keluar = async (o) => { if (process.env.GITHUB_OUTPUT) await appendFile(process.env.GITHUB_OUTPUT, Object.entries(o).map(([k, v]) => `${k}=${v}\n`).join("")); };

async function main() {
  const cepat = process.argv.includes("--cepat"), hitung = process.argv.includes("--hitung");
  const lama = await bacaJson("update-resmi.json", { v: 1, dibaca: {}, update: {}, kodeNyasar: [] });
  const feed = await bacaJson("discord-feed.json", { pesan: [] });
  const teks = (await bacaJson("discord-teks.json", { teks: {} })).teks ?? {};
  const kita = await kodeKita().catch(() => new Map());
  // Petunjuk baru = semua pengumuman 7 hari dibaca ulang: terlalu banyak untuk jalur cepat.
  if (cepat && (lama.versi ?? 1) !== VERSI_RINGKAS) { console.log("Jalur cepat: versi petunjuk berubah — menunggu run tiap jam."); return keluar({ calon: 0 }); }
  lama.dibaca = perluDibaca(lama);
  const catatan = Object.fromEntries(semuaCatatan());
  const situsLama = await bacaJson("situs-resmi.json", { v: 1, situs: {} });
  const basi = (await bacaJson("catatan-basi.json", {})).dibaca ?? {};
  let roblox = {};
  try { roblox = bacaRoblox(DATA).games ?? {}; } catch { /* tanpa data Roblox: event dilewati, nama game cuma konteks */ }
  const eventLama = await bacaJson("event-roblox.json", { v: 1, jadwal: {} });
  // Wiki & dokumen yang dipakai menulis catatan: cuma untuk menjaga catatannya, tak pernah jadi kabar update.
  const pantauLama = await bacaJson("pantau-halaman.json", { v: 1, sumber: {}, tunda: [] });
  const [dariUpdate, dariSitus, dariEvent, dariHalaman] = await Promise.all([
    bacaChannelUpdate(kita),
    cepat ? { log: [], pesan: [], temuan: [], keadaan: situsLama.situs } : bacaSitus(situsLama.situs, {
      catatan, poinCatatan,
      // Sudah diringkas, dan (bila gamenya punya catatan yang lebih tua) sudah dibandingkan.
      sudah: (id, game, waktu) => !!lama.dibaca[id] && (!catatan[game] || Date.parse(waktu) <= Date.parse(catatan[game].diperbarui) || !!basi[id]),
    }),
    cepat ? { log: [], pesan: [], jadwal: eventLama.jadwal, jalan: eventLama.jalan } : bacaEvent(roblox, eventLama.jadwal, { jalanLama: eventLama.jalan, catatan }),
    cepat ? { log: [], pesan: [], temuan: [], sumber: pantauLama.sumber } : bacaHalaman(pantauLama, { sumber: { ...PANTAU, ...dokumenCatatan(catatan, (g) => (GAMES[g] ? "mobile" : "roblox")) } }),
  ]);
  // Jalur cepat tak ikut: pengumuman grup cuma dibaca sekali per jam.
  // `cumaKode` (Discord-nya terdaftar): hanya untuk mencari kode, tak diringkas dan tak dibandingkan dengan catatan.
  const grupSemua = cepat ? [] : ((await bacaJson("grup-roblox.json", { pesan: [] })).pesan ?? []), dariGrup = grupSemua.filter(({ p }) => !p.cumaKode);
  for (const l of [...dariSitus.log, ...dariEvent.log, ...dariHalaman.log]) console.log(l);
  const semua = [...feed.pesan.map((p) => ({ p, teks: teks[p.id] ?? p.cuplikan ?? "" })), ...dariUpdate, ...dariSitus.pesan, ...dariEvent.pesan, ...dariGrup];
  const dihapus = new Set(semua.filter(({ p }) => p.dihapus).map(({ p }) => p.id));
  // Sebelum yang ditarik dibuang: entrinya pindah ke salinan yang masih ada (forward → Follow).
  const waris = wariskanSalinan(semua, lama), dipindah = Object.values(lama.update).flat().filter((u) => u.judul && waris.pindah.has(u.id));
  Object.assign(lama, { update: waris.update, dibaca: waris.dibaca });
  if (dipindah.length) console.log(`Kabar dipindah ke salinan barunya: ${dipindah.map((u) => `${u.id} → ${waris.pindah.get(u.id)}`).join(", ")}`);
  // Artikel situs dibuka sekali saja, jadi kode yang ditemukan di sana diingat sampai kita punya kodenya.
  const situsDulu = (lama.kodeNyasar ?? []).filter((x) => x.situs && Date.now() - Date.parse(x.waktu) <= UMUR_BACA_HARI * 864e5 && ![...dariSitus.pesan, ...dariEvent.pesan, ...grupSemua].some(({ p }) => p.id === x.id)).map((x) => ({ ...x, kode: x.ragu.map(({ code }) => ({ code })) }));
  // Kode yang sudah tayang dari deskripsi gamenya (kode-ai.json) tak tercatat di `kita`.
  const deskripsi = Object.entries((await bacaJson(resolve(DIR_DESKRIPSI(DATA), "kode-ai.json"), {})).hasil ?? {}).map(([game, h]) => ({ game, kode: [...(h.kode ?? []).map((k) => ({ code: k.kode })), ...(h.hapus ?? []).map((k) => ({ code: k.kode, mati: true, waktu: k.dihapus ?? h.versi }))] }));
  const nyasar = kodeNyasar([...dariUpdate, ...dariSitus.pesan, ...dariEvent.pesan, ...grupSemua].map((x) => x.p).concat(situsDulu), kita, { feed: [...feed.pesan, ...pesanManual(), ...deskripsi] });
  // Event Roblox sesudah yang lain, dari game yang paling ramai (urutan bacaEvent).
  const urutan = new Map(dariEvent.pesan.map(({ p }, i) => [p.id, i]));
  const semuaCalon = pilihCalon(semua, lama.dibaca), calonEvent = semuaCalon.filter((x) => urutan.has(x.id)).sort((a, b) => urutan.get(a.id) - urutan.get(b.id));
  // Pengumuman grup: game teramai dulu, dengan jatah per 24 jam. Yang belum kebagian menunggu selama umurnya ≤7 hari.
  const idGrup = new Set(dariGrup.map(({ p }) => p.id)), ramai = (x) => roblox[x.game]?.peak7 ?? 0;
  const calonGrup = semuaCalon.filter((x) => idGrup.has(x.id)).sort((a, b) => ramai(b) - ramai(a)), grupKini = (lama.grupPada ?? []).filter((w) => Date.now() - Date.parse(w) < 864e5);
  const jatahGrup = calonGrup.slice(0, Math.max(0, MAKS_GRUP_HARI - grupKini.length));
  const calon = [...semuaCalon.filter((x) => !urutan.has(x.id) && !idGrup.has(x.id)), ...calonEvent.slice(0, MAKS_EVENT), ...jatahGrup];
  if (cepat) {
    console.log(`Jalur cepat update: ${calon.length} pengumuman belum diringkas${calon.length ? `: ${calon.map((x) => x.game).join(", ")}` : ""}`);
    if (hitung) return keluar({ calon: calon.length });
    if (!calon.length) return; // umur & hapusan dibereskan run tiap jam
  }
  const permanen = new Set(gameBerhalaman());
  // Yang ditarik (dihapus developer, atau digantikan forward yang lebih baru) dikeluarkan SEBELUM AI
  // membaca: kalau masih terlihat "sudah tercatat", gantinya tak ditulis dan entrinya hilang.
  lama.update = gabungUpdate(lama.update, [], { dihapus, permanen });
  let r = { update: [], dibaca: {}, ditahan: [], tahan: [], masuk: 0, keluar: 0, galat: null };
  if (calon.length && !process.env.ANTHROPIC_API_KEY) console.log(`::notice title=Update resmi::ANTHROPIC_API_KEY belum dipasang — ${calon.length} pengumuman tetap di antrean`);
  else if (calon.length && !modelBoleh(MODEL, bacaBiaya(DATA))) console.log(`::notice title=Update resmi::biaya API sudah di batas siklus ini — ${calon.length} pengumuman tetap di antrean`);
  else if (calon.length) {
    const { default: Anthropic } = await import("@anthropic-ai/sdk");
    const nama = Object.fromEntries(calon.map((x) => [x.game, roblox[x.game]?.name ?? GAMES[x.game]?.name ?? x.game]));
    const kode = Object.fromEntries(semua.filter(({ p }) => p.kode?.length).map(({ p }) => [p.id, p.kode.map((k) => k.code)]));
    const client = new Anthropic({ maxRetries: 2, timeout: 180_000 }), jatah = calon.slice(0, cepat ? MAKS_CEPAT : MAKS);
    // Game dengan halaman Update sendiri: entri lengkap. Yang tak lolos pagar ikut ringkasan singkat.
    const cumaKode = jatah.filter((x) => permanen.has(x.game) && hanyaKode(x.teks, kita.get(x.game)));
    const diProses = new Set(jatah.map((x) => x.id)), modelRingkas = modelBoleh(MODEL_RINGKAS, bacaBiaya(DATA)) ?? MODEL, modelEntri = modelBoleh(MODEL_ENTRI, bacaBiaya(DATA)) ?? MODEL, arsip = arsipAda();
    const bahan = jatah.filter((x) => permanen.has(x.game) && !cumaKode.includes(x)).map((x) => {
      const t = takaranKonteks(x.teks), k = konteksArsip(arsip, { ...feed.pesan.find((p) => p.id === x.id), ...x }, { server: SERVER_RESMI, ...t }), tulisan = new Set(jatah.filter((y) => y.game === x.game).map((y) => y.teks.slice(0, 80)));
      return { ...x, sebelumnya: gabungKonteks(k.sebelumnya, sebelumnya(feed.pesan, teks, x, { kecuali: diProses, maks: t.maks, huruf: t.huruf }), t.maks).filter((y) => !tulisan.has(y.teks.slice(0, 80))), terkait: k.terkait };
    });
    // Obrolan di channel pengumuman disisihkan Haiku dulu. Yang sudah punya entri (pesannya diedit), event Roblox,
    // dan artikel situs resmi selalu ke penulisnya.
    const dariDiscord = new Set([...feed.pesan.map((p) => p.id), ...dariUpdate.map(({ p }) => p.id)]), berentri = new Set([...Object.values(lama.update).flat().filter((u) => u.judul).map((u) => u.id), ...waris.pengganti]);
    const { sisih, biaya: biayaSaring } = modelEntri === MURAH ? { sisih: [], biaya: 0 } : await sisihkan(client, bahan, { dariDiscord, berentri, nama });
    catatBiaya(DATA, "saring", biayaSaring);
    // Kalimat yang angkanya benar tapi maksudnya keliru, atau bertentangan dengan catatan redaksi.
    const modelPeriksa = modelBoleh(MODEL_PERIKSA, bacaBiaya(DATA)) ?? MODEL, periksaan = { biaya: 0, tulisan: 0, ditandai: 0 };
    const pemeriksa = async (daftar) => { const p = await periksaTulisan(client, daftar, { model: modelPeriksa }); periksaan.biaya += p.biaya; periksaan.tulisan += daftar.length; periksaan.ditandai += p.temuan.size; return p.temuan; };
    const lengkap = await tulisSemua(client, bahan.filter((x) => !sisih.includes(x)), { lama: lama.update, catatan, nama, kode, model: modelEntri, pemeriksa });
    lengkap.biaya = usd(modelEntri, lengkap.masuk, lengkap.keluar);
    catatBiaya(DATA, "entri", lengkap.biaya);
    r = await ringkas(client, [...jatah.filter((x) => !permanen.has(x.game)), ...lengkap.gagal], { model: modelRingkas, tercatat: lama.update, nama, kode, pemeriksa, catatan: Object.fromEntries([...new Set(jatah.map((x) => x.game))].filter((g) => catatan[g]).map((g) => [g, poinBertanggal(catatan[g])])) });
    r.update.push(...lengkap.update);
    Object.assign(r.dibaca, lengkap.dibaca, Object.fromEntries([...cumaKode, ...sisih].map((x) => [x.id, x.sidik])));
    r.lengkap = lengkap;
    r.biaya = usd(modelRingkas, r.masuk, r.keluar);
    catatBiaya(DATA, "ringkasan", r.biaya);
    catatBiaya(DATA, "periksa", periksaan.biaya);
    if (periksaan.tulisan) console.log(`Pemeriksa tulisan: ${periksaan.ditandai} dari ${periksaan.tulisan} ditandai keliru ≈ $${periksaan.biaya.toFixed(4)}`);
    if (r.galat) console.log(`::warning title=Update resmi::${String(r.galat.message ?? r.galat).slice(0, 200)} — dicoba lagi jam berikutnya`);
  }
  if (cepat && !Object.keys(r.dibaca).length) return keluar({ tayang: 0 }); // API tak menjawab: jangan menyimpan apa pun
  const isi = { v: 1, versi: calon.length && !Object.keys(r.dibaca).length ? lama.versi ?? 1 : VERSI_RINGKAS, update: jamSelesai(gabungUpdate(lama.update, r.update, { dihapus, permanen }), dariEvent.jalan), kodeNyasar: cepat ? lama.kodeNyasar ?? [] : nyasar, dibaca: pangkasDibaca({ ...lama.dibaca, ...r.dibaca }) };
  const grupDibaca = jatahGrup.filter((x) => r.dibaca[x.id]).map((_, i) => new Date(Date.now() + i).toISOString()); // berbeda 1 ms: digabung sebagai himpunan
  if (cepat ? lama.grupPada?.length : grupKini.length + grupDibaca.length) isi.grupPada = cepat ? lama.grupPada : [...grupKini, ...grupDibaca];
  isi.ditahan = ditahanBerlaku([...(lama.ditahan ?? []), ...r.tahan].filter((t) => !dihapus.has(t.id) || waris.pindah.has(t.id)), isi); // salinannya masih ada: ID tetap, supaya emailnya tak dikirim dua kali
  const tayang = r.update.filter((u) => u.judul);
  console.log(`Update resmi: ${Object.keys(r.dibaca).length} dari ${calon.length} pengumuman di antrean dibaca${calonEvent.length > MAKS_EVENT ? ` (+${calonEvent.length - MAKS_EVENT} event menunggu)` : ""}${calonGrup.length > jatahGrup.length ? ` (+${calonGrup.length - jatahGrup.length} pengumuman grup menunggu)` : ""}, ${tayang.length} masuk halaman game, ${r.ditahan.length} ditahan · ${r.masuk} token masuk, ${r.keluar} keluar ≈ $${(r.biaya ?? 0).toFixed(4)}`);
  if (r.lengkap?.masuk) console.log(`Entri halaman Update: ${r.lengkap.update.length} entri, ${r.lengkap.gagal.length} pesan diserahkan ke ringkasan singkat · ${Math.round(r.lengkap.masuk)} token masuk (setara), ${r.lengkap.keluar} keluar ≈ $${r.lengkap.biaya.toFixed(4)}`);
  for (const u of tayang) console.log(`  + ${u.game} [${u.jenis}]${u.rincian ? ` ${u.rincian.id.length} poin` : ""} ${u.judul.id}`);
  const { updatedAt: _, ...dulu } = lama;
  if (JSON.stringify(isi) !== JSON.stringify(dulu)) await writeFile(OUT, JSON.stringify({ updatedAt: new Date().toISOString(), ...isi }, null, 1) + "\n");
  if (cepat) return keluar({ tayang: tayang.length });
  if (JSON.stringify([dariEvent.jadwal, dariEvent.jalan]) !== JSON.stringify([eventLama.jadwal, eventLama.jalan])) await writeFile(resolve(DATA, "event-roblox.json"), JSON.stringify({ updatedAt: new Date().toISOString(), v: 1, jadwal: dariEvent.jadwal, jalan: dariEvent.jalan }, null, 1) + "\n");
  // Bahan yang sama dipakai untuk menjaga catatan game tetap benar (src/catatan-basi.mjs).
  // Keadaan situs disimpan terakhir: perubahan wiki yang belum tercatat dibaca lagi jam berikutnya.
  try {
    const halaman = [...(pantauLama.tunda ?? []), ...dariHalaman.pesan], bahan = [...semua, ...halaman];
    const { temuan, dibaca } = await cekCatatan(bahan, { data: DATA, temuan: [...dariSitus.temuan, ...dariHalaman.temuan] });
    // Yang bisa langsung diusulkan isi barunya tak perlu jadi alarm (panduan.mjs).
    const usul = await usulPanduan(bahan, { data: DATA, curiga: new Set(temuan.map((t) => t.id)), nama: Object.fromEntries(Object.keys(catatan).map((g) => [g, roblox[g]?.name ?? GAMES[g]?.name ?? g])) });
    const pantau = { v: 1, sumber: dariHalaman.sumber, tunda: masihTunda(halaman, { catatan, basi: dibaca, panduan: usul.dibaca }) }, { updatedAt: __, ...pantauDulu } = pantauLama;
    if (JSON.stringify(pantau) !== JSON.stringify(pantauDulu)) await writeFile(resolve(DATA, "pantau-halaman.json"), JSON.stringify({ updatedAt: new Date().toISOString(), ...pantau }) + "\n");
    if (JSON.stringify(dariSitus.keadaan) !== JSON.stringify(situsLama.situs)) await writeFile(resolve(DATA, "situs-resmi.json"), JSON.stringify({ updatedAt: new Date().toISOString(), v: 1, situs: dariSitus.keadaan }, null, 1) + "\n");
  } catch (e) { console.log(`::warning title=Cek catatan game gagal::${String(e.message ?? e).slice(0, 200)}`); }
}

if (process.argv[1] && existsSync(process.argv[1]) && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  main().catch((e) => console.log(`::warning title=Update resmi gagal::${String(e.message ?? e).slice(0, 300)}`));
}
