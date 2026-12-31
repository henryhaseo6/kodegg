// KodeGG — penarik kode ROBLOX. Output: data/roblox-codes.json + arsipnya di
// data/roblox-archive/*.json (lihat src/roblox-store.mjs).
//
// DUA SUMBER PRIMER yang saling melengkapi + saling cross-check:
//   - RoCodes.gg   (fetchRoCodes)   — punya universeId, howTo, tanggal.
//   - Roblox Den   (fetchRobloxDen) — punya reward bagus, placeId, game lain.
// Kode di-UNION per game; tiap kode mencatat sumber mana yang punya. Kode yang
// ada di KEDUA primer = otomatis lebih terpercaya (saling konfirmasi).
//
// VERIFIED: kode ditandai verified bila dikonfirmasi ≥2 sumber (gabungan: primer
// yang punya kode + situs editorial cross-check). Cross-check editorial (5 situs)
// tetap dipakai sebagai lapisan tambahan.
//
// AUTO-EXPAND (Fase 3): seed kurasi + akumulasi + discovery game terpopuler
// (Roblox explore-api) yang ada di RoCodes ATAU Roblox Den, maks DISCOVERY_PER_RUN
// game baru per run.

import { readFile, rm, writeFile } from "node:fs/promises";
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

import { preferCasing, kodeInti } from "./src/normalize.mjs";
import { ROBLOX_GAMES, DISCOVERY_PER_RUN, robloxSlug, ROBLOX_NAME_OVERRIDE, ROBLOX_REDEEM_NOTE, ROBLOX_HOWTO_PIN, ROBLOX_ALIAS, NAMA_BEDA_OK } from "./src/roblox-games.mjs";
import { pilihHowTo } from "./src/langkah-sumber.mjs";
import { fetchRoCodes } from "./src/sources/rocodes.mjs";
import { fetchRobloxDen, fetchRobloxDenIndex } from "./src/sources/robloxden.mjs";
import { bawaAngka, fetchPlayers, kenalkanTempat, resolveUniverse, tanpaRating } from "./src/pemain-roblox.mjs";
import { catatHilang } from "./src/game-hilang.mjs";
import { lengkapiUid, kandidatPanen, giliranPanen } from "./src/panen.mjs";
import { scoutDen } from "./src/den-scout.mjs";
import { scoutRoCodes } from "./src/rocodes-scout.mjs";
import { sapuIdentitas, petaUid, petaPlace, sambungUlang } from "./src/uid-map.mjs";
import { deteksiMiss, auditBadgeBaru } from "./src/miss-detector.mjs";
import { vonisMati, vonisHidup } from "./src/uji-vonis.mjs";
import { kodeDicabut } from "./src/kode-dicabut.mjs";
import { bacaSeksi, catatSeksi, susunUlang, simpanSeksi, bawaanSumber } from "./src/seksi-sumber.mjs";
import { catatDeskripsi, laporanDeskripsi } from "./src/desc-probe.mjs";
import { bacaTerkini, DIR_DESKRIPSI, simpanDeskripsi } from "./src/deskripsi-db.mjs";
import { kodeMirip, kunciKode } from "./src/deskripsi-kode.mjs";
import { rekamProbe, ringkasProbe } from "./src/lastmod-probe.mjs";
import { fetchRoCodesIndex, genreDariRoblox } from "./src/roblox-discover.mjs";
import { crossCheckActive, situsMasihDibaca } from "./src/sources/roblox-crosscheck.mjs";
import { calonEditorial, hadiahEditorial, kodeEditorialAktif } from "./src/kode-editorial.mjs";
import { calonRamai, kodeDeskripsi, menyebutKode, RAMAI_PER_RUN } from "./src/calon-ramai.mjs";
import { artikelBeebom } from "./src/sources/beebom.mjs";
import { kodeDiscord } from "./src/sources/discord-resmi.mjs";
import { rapikanNama } from "./src/nama-roblox.mjs";
import { gantiGame } from "./src/ganti-game.mjs";
import { scanLevelup, petaExpired, normSlug } from "./src/sources/levelupplay.mjs";
import { fetchPromoCodes } from "./src/sources/roblox-promo.mjs";
import { terapkanVonis } from "./src/promo-verifikasi.mjs";
import { discoverPopularWithCodes, discoverTopGames, inferGenres } from "./src/roblox-discover.mjs";
import { mergeWithPrevious } from "./src/archive.mjs";
import { bacaRoblox, tulisRoblox, ringkasUkuran } from "./src/roblox-store.mjs";
import { pilihUniverse, halamanSama, periksaDen, kodeSumberLain } from "./src/identitas-roblox.mjs";
import { hadiahTanpaCatatan, pisahSyarat } from "./src/hadiah-den.mjs";
import { buangSalahCatat } from "./src/salah-catat.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(HERE, "data/roblox-codes.json");
const CONCURRENCY = 5; // game paralel maks (rendah = tak membanjiri RoCodes/Den)
// Cross-check editorial — dua tingkat, dijadwal supaya cakupan LUAS tapi beban
// justru TURUN (terukur: 8.760 → 6.665 permintaan/hari):
//   tingkat 1 — game ramai (>= CROSSCHECK_MIN), tiap 3 jam;
//   tingkat 2 — SEMUA game, dijamin kena minimal 1× sehari.
// Dulu: tiap jam untuk game >=10K saja (73 game) — sempit sekaligus boros.
const CROSSCHECK_MIN = Number(process.env.CROSSCHECK_MIN || 5000);
const CROSS_TIAP_JAM = Number(process.env.CROSS_INTERVAL_H || 3);
// Tingkat 2 disebar rata per run, bukan diborong dalam satu run: 373 game × 5
// situs sekaligus = 1.865 permintaan meledak bersamaan ke 5 situs kecil. Dengan
// jatah per run, cakupan hariannya sama tapi bebannya rata.
// 25 → 55 (16 Des 2026, audit masalah 3): 25/run = 600 game/hari untuk katalog
// 1.282 game, jadi "minimal 1× sehari" mustahil — 456 game telat >24 jam, 87
// belum pernah dicek. 55 × 24 = 1.320 ≥ katalog. Bebannya dibayar dari
// permintaan RoCodes yang tak lagi terbuang ke slug mati (masalah 4, ±500/run).
const CROSS_HARIAN_MAX = Number(process.env.CROSS_DAILY_MAX || 55);
// Hasil cross-check editorial dipakai ulang selama ini setelah ditarik. Tanpa
// itu konfirmasi editorial cuma berlaku SATU run per hari: badge VERIFIED kode
// satu-sumber+editorial dan chip editorial muncul-hilang tiap jam (diukur: 51
// kode VERIFIED di jam pengecekan vs 30–36 di jam lain).
const X_BERLAKU_MS = Number(process.env.CROSS_VALID_H || 48) * 3600 * 1000;
// Slug RoCodes yang gagal DAN tak ada di sitemap dicoba ulang paling cepat
// selang ini (audit masalah 4): 505 slug seperti itu dulu ditarik tiap jam,
// ±12.000 permintaan gagal/hari.
const RO_COBA_ULANG_MS = Number(process.env.RO_RETRY_H || 24) * 3600 * 1000;
// Arsip kode kedaluwarsa per game. Dulu 300 — 16 Des 2026 Den mengirim ±600
// kode arsip lama Anime Eternal sekaligus dan mendepak kode yang lebih baru
// (termasuk Update60Part4) dari arsip; 10 game sudah lewat 300. Arsip adalah
// database yang tak pernah dihapus (keputusan pemilik situs), jadi batasnya
// dilepas: 5.000 bukan target, cuma jaring pengaman kalau satu sumber rusak
// menumpahkan ribuan kode sampah ke satu game (terbesar sekarang ±610).
const ARCHIVE_CAP = 5000;

// Sumber primer. url = untuk atribusi (dilink di kartu).
const PRIMARIES = [
  { name: "RoCodes.gg", fetch: fetchRoCodes, url: (s) => `https://rocodes.gg/codes/${s}`, slugKey: "rocodesSlug" },
  { name: "Roblox Den", fetch: fetchRobloxDen, url: (s) => `https://robloxden.com/game-codes/${s}`, slugKey: "denSlug" },
];

// Format lama (arsip di dalam roblox-codes.json) maupun baru (roblox-archive/)
// terbaca sama. Berkas arsip yang didaftarkan tapi hilang = melempar, run
// berhenti sebelum menulis apa pun — jangan sampai arsip tertimpa kosong.
async function readPrevious() {
  return bacaRoblox(dirname(OUT), { kosong: { active: [], archive: [] } });
}

async function mapLimit(items, limit, fn) {
  const out = [];
  let i = 0;
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, async () => {
      while (i < items.length) {
        const idx = i++;
        out[idx] = await fn(items[idx], idx);
      }
    }),
  );
  return out;
}

const tidur = (ms) => new Promise((r) => setTimeout(r, ms));

// ── PUNCAK PEMAIN 7 HARI ──────────────────────────────────────────────────────
// `players` itu potret sesaat: angka pada detik run ini berjalan. Untuk memutuskan
// sebuah game layak divideokan, potret itu menyesatkan — game ramai yang kebetulan
// disurvei jam 3 pagi terbaca sepi. Terukur 21 Agu 2026 dari 331 game yang punya
// riwayat di R2: puncak 7 hari rata-rata 2,09x angka sesaatnya, dan 43 game yang
// terbaca <1.000 pemain sebenarnya menyentuh >1.000 dalam sepekan (Duck Duck 594
// → 9.252, Loomian Legacy 849 → 4.314).
//
// KENAPA TIDAK MEMBACA R2 SAJA. Basis data pemain di R2 mencatat tiap 10 menit —
// jauh lebih rapat daripada ini — tapi isinya CHARTS Roblox, bukan katalog kita:
// 331 dari 661 game punya seri di sana, dan 146 game di atas 1.000 pemain tak
// terlacak sama sekali, termasuk Gakuran (20.515 pemain) yang justru salah satu
// game paling laku di kanal. Sementara di sini kita sudah menarik jumlah pemain
// SELURUH katalog tiap jam — datanya cuma tak pernah disimpan. 24 sampel/hari
// lebih jarang daripada 144, tapi cakupannya 100%, dan untuk ambang seribuan
// selisih ketelitian itu tak menentukan.
const hariWIB = (d = new Date()) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);

/** Catat sampel pemain ke riwayat harian game & hitung ulang `peak7`.
 *  Disimpan sebagai max PER HARI (7 angka), bukan tiap sampel: cukup untuk
 *  puncak bergulir, dan menjaga roblox-codes.json tak membengkak.
 *
 *  `riwayatLama` WAJIB dikirim. Objek game untuk yang diproses run ini dibangun
 *  ulang dari daftar-putih field di `meta` (~baris 1490), jadi field apa pun yang
 *  tak disebut di sana hilang tiap run — persis jebakan yang sudah menggigit
 *  altCode, kode Den, dan placeId sebelumnya. Membaca riwayat dari `prev.games`
 *  membuat pencatat ini kebal terhadap daftar-putih itu: peak tak akan diam-diam
 *  ter-reset jadi "sampel jam ini saja" kalau kelak ada yang menyunting meta. */
function catatPuncak(g, playing, riwayatLama = null) {
  if (typeof playing !== "number" || playing < 0) return;
  const hari = hariWIB();
  const sumber = (g.peakHari && typeof g.peakHari === "object" && !Array.isArray(g.peakHari)) ? g.peakHari
    : (riwayatLama && typeof riwayatLama === "object" && !Array.isArray(riwayatLama)) ? riwayatLama : {};
  const per = { ...sumber };
  per[hari] = Math.max(per[hari] ?? 0, playing);
  // Sisakan 7 hari TERBARU menurut kunci tanggalnya, bukan 7 entri terakhir yang
  // masuk: game yang sempat hilang beberapa hari akan menaruh kunci lama, dan
  // membuang menurut urutan sisip akan menyimpan tanggal yang sudah kedaluwarsa.
  //
  // Batas tanggal (bukan cuma "ambil 7 teratas") supaya jendelanya benar-benar
  // 7 HARI, bukan "7 hari terakhir yang kebetulan tersampel". Game yang sampelnya
  // putus tiga hari — API Roblox sesekali menjatuhkan batch — kalau tidak akan
  // memakai puncak dari sepuluh hari lalu dan terus lolos gerbang meski sudah sepi.
  const batas = hariWIB(new Date(Date.now() - 6 * 864e5));
  g.peakHari = Object.fromEntries(
    Object.entries(per).filter(([h]) => h >= batas).sort((a, b) => b[0].localeCompare(a[0])).slice(0, 7));
  g.peak7 = Math.max(...Object.values(g.peakHari));
}

const isGeneric = (r) => !r || /^(free\s+)?(in-?game\s+)?(rewards?|gifts?|goodies|codes?)$/i.test(r.trim());

// Gabungkan hasil beberapa primer untuk 1 game. Tiap kode → sumber yang punya.
function mergeCodes(perSource) {
  const merge = (lists) => {
    const map = new Map(); // codeLower → item
    for (const { name, url, items } of lists) {
      for (const c of items) {
        const key = (c.code ?? "").trim().toLowerCase();
        if (!key) continue;
        let it = map.get(key);
        if (!it) {
          it = { code: c.code.trim(), reward: null, date: null, endsAt: null, sources: [], sourceUrls: {} };
          map.set(key, it);
        }
        // KAPITALISASI: pilih yang paling mungkin ASLI, bukan yang kebetulan
        // datang duluan. Diukur 5 Agu 2026 atas 20 game teratas: 18,6% kode yang
        // ada di KEDUA sumber berbeda kapitalisasinya, dan polanya sistematis —
        // Roblox Den menormalkan semuanya jadi huruf besar sementara RoCodes
        // mempertahankan aslinya (Sub2Fer999 vs SUB2FER999, fudd10_v2 vs
        // FUDD10_V2). Kode Roblox case-sensitive saat ditukar, jadi memilih yang
        // salah membuat kode yang benar-benar aktif tampak tak bisa dipakai.
        //
        // Selama ini versi yang benar menang secara KEBETULAN, karena RoCodes
        // kebetulan lebih dulu di PRIMARIES. Itu rapuh: untuk 61 game yang slug
        // RoCodes-nya sudah 404, Den jadi satu-satunya sumber dan versi
        // huruf-besarnya yang tampil tanpa perlawanan.
        const tulis = c.code.trim();
        it.code = preferCasing(it.code, tulis);
        // Rekam SEMUA penulisan yang pernah dilihat. Kode Roblox case-sensitive
        // saat ditukar, dan preferCasing cuma menebak mana yang asli — untuk 16%
        // kasus (dua-duanya berkapitalisasi campuran) tebakan itu tak punya dasar
        // sama sekali. Menyimpan varian lain membuat kartu bisa menawarkannya
        // sebagai cadangan, alih-alih menyembunyikan tebakan sebagai kepastian.
        (it._tulisan ??= new Set()).add(tulis);
        if (!it.sources.includes(name)) it.sources.push(name);
        it.sourceUrls[name] = url;
        // Simpanan dari halaman Den yang dilewati masih bisa memuat catatan status Den.
        // Simpanan lama juga masih memuat syarat yang nempel di hadiahnya (pisahSyarat). Field `syarat` cuma dipercaya dari
        // Den: objek tersimpan yang sama ikut lewat sisi RoCodes, jadi syarat yang sudah dicabut Den akan menempel terus.
        const { hadiah, syarat } = pisahSyarat(hadiahTanpaCatatan(c.reward));
        it.syarat ??= (name === "Roblox Den" ? c.syarat : null) ?? syarat ?? undefined;
        if ((!it.reward || isGeneric(it.reward)) && hadiah && !isGeneric(hadiah)) it.reward = hadiah;
        if (!it.date && c.date) it.date = c.date;
        // Jam kode ditemukan Den — SENGAJA field sendiri, bukan `date`: ia memberi badge BARU,
        // urutan, dan video, tapi tak ikut "kode baru" (`newly`) yang mengirim notif & memicu
        // deploy (jatah Cloudflare 500/bulan, keputusan pemilik situs 18 Des 2026).
        if (!it.denSejak && c.denSejak) it.denSejak = c.denSejak;
        if (!it.endsAt && c.endsAt) it.endsAt = c.endsAt;
        // check (Roblox Den "CHECK"): ragu bila SEMUA sumber ragu; hilang begitu
        // ADA sumber yg daftarin TANPA check (confident) → confident/verified menang.
        // srcCheck = keraguan MENTAH sumber, direkam SEBELUM aturan `_confident`
        // di bawah menghapusnya. Tanpa ini keraguan Den lenyap terlalu dini:
        // RoCodes tak punya konsep CHECK sama sekali, jadi SETIAP kode yang ia
        // daftarkan otomatis terhitung "confident" dan membatalkan CHECK dari
        // Den — bukan karena RoCodes menyatakan kode itu baik-baik saja, tapi
        // karena ia memang tak punya cara menyatakan sebaliknya. Diamnya sebuah
        // sumber bukan kesaksian. (TR Legacy 6 Agu 2026: WEHIT25KLIKES &
        // LETSGO20KLIKES ditandai CHECK oleh Den, tampil "Verified" di kita.)
        //
        // DIKUNCI KE DEN, dan itu bukan kehati-hatian berlebihan: denPunya dan
        // roPunya mendorong OBJEK TERSIMPAN YANG SAMA saat sebuah sumber
        // dilewati, jadi srcCheck yang diwariskan buta akan menempel selamanya
        // lewat sisi RoCodes — bahkan setelah Den mencabut keraguannya.
        // Sejak 16 Des 2026 kode bawaan (sumber dilewati) dirapikan dulu oleh
        // bawaanSumber, jadi `check` di sini selalu tanda CHECK Den yang asli.
        if (c.check && name === "Roblox Den") it.srcCheck = true;
        if (c.check) it._check = true; else it._confident = true;
        if (c.srcNew) it.srcNew = true; // ada sumber menandainya "kode baru"
        // Kapan penanda itu dipasang (= "Last checked" halaman sumber). Ambil yang
        // paling baru bila dua sumber sama-sama menandai.
        if (c.srcNewAt > 0 && !(it.srcNewAt >= c.srcNewAt)) it.srcNewAt = c.srcNewAt;
      }
    }
    for (const it of map.values()) {
      if (it._check && !it._confident) it.check = true;
      delete it._check; delete it._confident;
      // altCode = penulisan LAIN yang juga dilaporkan sumber. Hanya diisi kalau
      // benar-benar berbeda dari yang dipilih — kartu tak perlu menampilkan
      // apa-apa saat semua sumber sepakat (diukur: 95,6% kasus).
      const lain = [...(it._tulisan ?? [])].filter((t) => t !== it.code);
      if (lain.length) it.altCode = lain[0];
      delete it._tulisan;
    }
    return [...map.values()];
  };
  const active = merge(perSource.map((p) => ({ name: p.name, url: p.url, items: p.active })));
  const archive = merge(perSource.map((p) => ({ name: p.name, url: p.url, items: p.archive })));

  // PERSELISIHAN ANTAR-PRIMER: satu sumber mendaftarkannya AKTIF, sumber lain
  // menyatakannya EXPIRED. Kodenya tetap aktif — kita tak boleh membuang kode
  // yang satu sumber bersaksi masih jalan — tapi keraguannya WAJIB terlihat.
  //
  // Tanpa ini aturannya jadi tak masuk akal ke arah yang salah: sinyal CHECK
  // ("kami ragu") memunculkan badge CEK DULU, sementara sinyal EXPIRED ("kami
  // yakin mati") — yang jauh lebih tegas — tak memunculkan apa pun. Pembaca
  // melihatnya sebagai kode aktif biasa.
  //
  // JANGKAUANNYA SEMPIT, dan itu perlu disebut supaya tak disangka lebih besar.
  // Kode yang muncul di daftar aktif satu sumber DAN daftar expired sumber lain
  // hampir selalu langsung diarsipkan oleh `olehPrimer` di bawah, jadi tak
  // pernah sampai tampil. Yang tersisa untuk penanda ini cuma satu keadaan:
  // kode BERTANGGAL <48 jam, yang dilindungi grace dari semua vonis expiry.
  // Di situlah ia berguna — kode yang baru saja terbit tapi sudah dinyatakan
  // mati oleh salah satu sumber tetap tampil (karena grace) dan sekarang tampil
  // DENGAN peringatan, bukan sebagai kode aktif biasa.
  //
  // Catatan koreksi: penanda ini semula dipasang atas dugaan bahwa 26 kode
  // Heavyweight Fishing adalah perselisihan sumber. Ternyata bukan — kode-kode
  // itu berumur 37 hari dan tak terlindung grace, sehingga kalau Den memang
  // sudah mengarsipkannya saat kita menarik, `olehPrimer` pasti ikut
  // mengarsipkannya. Yang terjadi cuma Den mengarsipkannya SETELAH tarikan
  // terakhir kita. Itu jadwal, bukan aturan yang salah.
  const matiMenurutSalahSatu = new Set(archive.map((c) => String(c.code).toLowerCase()));
  for (const c of active) {
    if (matiMenurutSalahSatu.has(String(c.code).toLowerCase())) c.srcCheck = true;
  }
  return { active, archive };
}

async function buildGameSet(prevGames, top) {
  const set = new Map();
  const seen = new Set();
  const canon = (e) => e.rocodesSlug || e.denSlug;
  const add = (id, e) => {
    const k = canon(e);
    if (!k || set.has(id) || seen.has(k)) return;
    set.set(id, e);
    seen.add(k);
  };
  // Seed: coba KEDUA primer dg slug yang sama (den gagal → di-skip mulus).
  //
  // Seed MEMBAWA identitas yang sudah kita pelajari (audit masalah 9, 16 Des
  // 2026). Dulu entri seed cuma berisi slug tetap: tanpa players ia dijadwal
  // seperti game kecil (RoCodes tiap 6 jam, 13 dari 15 seed), dan tanpa
  // universeId/placeId penyambung ulang tak pernah bisa memperbaiki slugnya —
  // slug RoCodes Anime Vanguards mati 63 hari padahal peta uid sudah tahu slug
  // barunya ("vanguards"). Slug hasil sambung ulang yang tersimpan dipakai;
  // slug tangan hanya cadangan.
  for (const [id, m] of Object.entries(ROBLOX_GAMES)) {
    const p = prevGames[id] ?? {};
    add(id, { rocodesSlug: p.rocodesSlug || m.slug, denSlug: p.denSlug || m.slug, name: m.name, genres: m.genres ?? [], seed: true, universeId: p.universeId, players: p.players, placeId: p.placeId ?? null, rootPlaceId: p.rootPlaceId ?? null, roLain: p.roLain ?? null });
  }
  // placeId & rootPlaceId WAJIB ikut. Daftar field di sini eksplisit, dan apa
  // pun yang tak disebut hilang tanpa jejak — pola yang sudah menggigit dua kali
  // sebelumnya (altCode di mk(), kode Den saat sumbernya dilewati).
  //
  // Kali ini korbannya penyambung Den: ia mencari pasangan lewat
  // `e.placeId || e.rootPlaceId`, dan karena keduanya tak pernah sampai ke sini
  // nilainya SELALU undefined. Akibatnya [sambung] Den melaporkan 0/51 terus —
  // bukan karena petanya kurang, tapi karena kuncinya tak pernah ada. Diukur 7
  // Agu 2026: 15 dari 49 game sebenarnya sudah bisa disambung saat itu juga.
  for (const [id, g] of Object.entries(prevGames)) add(id, { rocodesSlug: g.rocodesSlug ?? g.slug ?? null, denSlug: g.denSlug ?? null, name: g.name, genres: g.genres ?? [], universeId: g.universeId, players: g.players, placeId: g.placeId ?? null, rootPlaceId: g.rootPlaceId ?? null, roLain: g.roLain ?? null });
  const popular = await discoverPopularWithCodes(top);
  const sebelumDiscovery = set.size;
  for (const g of popular) {
    if (set.size - sebelumDiscovery >= DISCOVERY_PER_RUN) break;
    add(canon(g), { rocodesSlug: g.rocodesSlug, denSlug: g.denSlug, name: g.name, genres: g.featured ? [] : inferGenres(g.name, canon(g)), universeId: g.universeId, players: g.players, featured: g.featured, needsVerify: g.needsVerify });
  }
  return set;
}

// Dedup by universeId: game yg SAMA bisa punya >1 slug (mis. RoCodes "rivals" &
// "roblox-rivals", atau "fish-it" & "roblox-fish-it") → tampil dobel. universeId
// = identitas sejati game. Gabungkan: pilih survivor (dual-source dulu, lalu kode
// terbanyak, lalu nama terpendek), UNION kode dua slug (dedup per kode), lebur
// meta kosong. Jalan tiap run → dobel tak muncul lagi walau slug baru bermunculan.
function dedupByUniverse(gamesMap, activeArr, archiveArr) {
  const groups = new Map();
  for (const [id, g] of Object.entries(gamesMap)) {
    const uid = Number(g.universeId); // universeId bisa number ATAU string → samakan
    if (!uid) continue;
    (groups.get(uid) ?? groups.set(uid, []).get(uid)).push(id);
  }
  const remap = new Map(); // loserId → survivorId
  for (let ids of groups.values()) {
    if (ids.length < 2) continue;
    // PENJAGA placeId. universeId dipakai di sini sebagai identitas sejati, tapi
    // universeId sendiri BISA SALAH — dan kalau salahnya menunjuk game lain yang
    // ramai, dua game berbeda terlihat kembar lalu kodenya dilebur. Kejadian
    // 4 Agu 2026: `fighting-simulator` menyimpan uid 10321202755 (milik Anime
    // Fighting Simulator). Saat halaman Den Anime Fighting Simulator ditemukan,
    // keduanya segrup → 5 kode Anime FS masuk ke Fighting Simulator, tampil di
    // situs, dan ikut terbit sebagai video.
    //
    // placeId membantah dengan MURAH: itu identitas halaman yang kodenya benar-
    // benar kita pakai, sudah tersimpan, jadi tak perlu satu pun panggilan API.
    // placeId berbeda = halaman berbeda = game berbeda, apa pun kata universeId.
    // Duplikat sah (rivals / roblox-rivals) menunjuk placeId yang SAMA → tetap
    // digabung seperti sebelumnya.
    const pid = (id) => Number(gamesMap[id]?.placeId) || 0;
    const berplace = ids.filter((id) => pid(id));
    if (berplace.length > 1) {
      const utama = pid(berplace[0]);
      const bentrok = berplace.filter((id) => pid(id) !== utama);
      if (bentrok.length) {
        console.log(`  [dedup] uid ${gamesMap[ids[0]]?.universeId} diklaim ${ids.length} game dg placeId BERBEDA → tak digabung: ${ids.join(", ")}`);
        ids = ids.filter((id) => !bentrok.includes(id));
        if (ids.length < 2) continue;
      }
    }
    const nActive = (id) => activeArr.reduce((n, c) => n + (c.game === id ? 1 : 0), 0);
    const score = (id) => {
      const g = gamesMap[id];
      return [g.rocodesSlug && g.denSlug ? 1 : 0, nActive(id), -(g.name?.length ?? 99)];
    };
    ids.sort((a, b) => {
      const sa = score(a);
      const sb = score(b);
      return sb[0] - sa[0] || sb[1] - sa[1] || sb[2] - sa[2];
    });
    const survivor = ids[0];
    const s = gamesMap[survivor];
    for (const loser of ids.slice(1)) {
      remap.set(loser, survivor);
      const l = gamesMap[loser];
      if (!s.denSlug && l.denSlug) s.denSlug = l.denSlug;
      if ((s.howTo?.length ?? 0) < (l.howTo?.length ?? 0)) s.howTo = l.howTo;
      s.crossCheck = [...new Set([...(s.crossCheck ?? []), ...(l.crossCheck ?? [])])];
      s.verified = s.verified || l.verified;
      s.players = Math.max(s.players ?? 0, l.players ?? 0);
      delete gamesMap[loser];
    }
  }
  if (!remap.size) return { active: activeArr, archive: archiveArr };
  const reassign = (arr) => {
    const seen = new Set();
    const out = [];
    for (const c of arr) {
      const gid = remap.get(c.game) ?? c.game;
      const key = `${gid}|${(c.code ?? "").toLowerCase()}`;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(gid === c.game ? c : { ...c, game: gid, gameName: gamesMap[gid]?.name ?? c.gameName });
    }
    return out;
  };
  return { active: reassign(activeArr), archive: reassign(archiveArr) };
}

async function main() {
  const now = new Date().toISOString();
  const { prev, diganti } = gantiGame(await readPrevious()); // halaman yang dialihkan ke game lain bernama sama
  if (diganti.length) console.log(`[identitas] dialihkan ke game lain bernama sama: ${diganti.join(", ")}`);

  const top = await discoverTopGames();
  const set = await buildGameSet(prev.games ?? {}, top);

  // ── Roblox Den: tarik HANYA yang halamannya berubah ───────────────────────
  // Cakupan Den melonjak (35 → ~300 game) sejak daftar slug pindah ke sitemap.
  // Menarik semuanya tiap jam = ~7.300 permintaan/hari ke situs kecil — tak
  // sopan & mubazir: sitemap mereka menunjukkan hanya ~119 dari 4.900 halaman
  // berubah per 24 jam. Jadi halaman Den ditarik bila `lastmod` sitemap lebih
  // baru dari terakhir kali kita menariknya (`denAt` per game).
  const denIndex = await fetchRobloxDenIndex();
  const prevGamesMap = prev.games ?? {};

  // Pemantau ekor-panjang: game yang kodenya baru diperbarui di Den tapi belum
  // kita pantau. Discovery utama berbasis chart Roblox → game yang sedang NAIK
  // tak masuk chart, padahal di situ permintaan pencarian kode paling besar.
  const SCOUT = resolve(dirname(OUT), "den-scout.json");
  const SCOUT_RO = resolve(dirname(OUT), "rocodes-scout.json");
  let memo = {};
  try { memo = JSON.parse(await readFile(SCOUT, "utf8")); } catch { /* pertama kali */ }
  let memoRo = {};
  try { memoRo = JSON.parse(await readFile(SCOUT_RO, "utf8")); } catch { /* pertama kali */ }
  // TAMBAL denSlug yang tertinggal. buildGameSet menyusun: seed → game LAMA →
  // populer, dan entri yang sudah ada tak bisa ditimpa. Game lama membawa
  // `denSlug: null` apa adanya — nilai itu dihitung dulu terhadap indeks Den yang
  // cuma 109 slug (satu halaman daftar). Setelah indeks pindah ke sitemap (~4.400
  // slug), 267 game ternyata SLUG-nya ada di Den tapi tetap null selamanya karena
  // tak pernah dihitung ulang. Jadi sumber primer kedua yang sudah kita bangun
  // tak akan pernah menyentuh mereka.
  //
  // Pencocokan tetap PERSIS (bukan fuzzy) — dicoba apa adanya plus varian awalan
  // "roblox-", karena RoCodes kerap memberi awalan itu pada slug-nya sementara Den
  // tidak (mis. kita "roblox-smiles" vs Den "smiles").
  // Jadwal cross-check editorial (lihat catatan di konstanta).
  const jamIni = new Date().getUTCHours();
  const putaranTingkat1 = jamIni % CROSS_TIAP_JAM === 0;
  const HARI_MS = 24 * 3600 * 1000;
  // Artikel Beebom game yang belum dicatat RoCodes/Den, diisi sebelum penarikan (null = API-nya tak menjawab).
  let artikel = null;
  const artikelBaru = (id) => (artikel?.get(id)?.at ?? 0) > Number(prevGamesMap[id]?.beebom?.at ?? 0);
  const tingkat1 = (e, id) => e.seed || e.featured || e.calon || artikelBaru(id) || (putaranTingkat1 && (e.players ?? 0) >= CROSSCHECK_MIN);
  // Tingkat 2: yang PALING LAMA tak di-cross-check didahulukan. Dulu jatahnya
  // diambil urut katalog, jadi ekor katalog tak pernah kebagian (audit masalah
  // 3: per seperenam katalog, game yang telat 1 / 2 / 2 / 77 / 197 / 177).
  let antreanHarian = null;
  const perluCrossCheck = (id, entry) => {
    if (tingkat1(entry, id)) return true;
    antreanHarian ??= new Set(
      [...set]
        .filter(([gid, e]) => !tingkat1(e, gid) && Date.now() - Number(prevGamesMap[gid]?.xAt ?? 0) > HARI_MS)
        .sort(([a], [b]) => Number(prevGamesMap[a]?.xAt ?? 0) - Number(prevGamesMap[b]?.xAt ?? 0))
        .slice(0, CROSS_HARIAN_MAX)
        .map(([gid]) => gid),
    );
    return antreanHarian.has(id);
  };

  // TAMBAL slug RoCodes yang RUSAK. Slug tersimpan bisa 404 permanen (mis. kita
  // simpan "fish-it" padahal RoCodes memakai "roblox-fish-it") — penarikan gagal
  // TIAP JAM tanpa suara, dan kodenya jadi sisa lama yang tak pernah diperbarui.
  // Terparah: Rivals (232K pemain) & Fish It (126K). Ketahuan 2 Agu 2026 lewat
  // laporan user: RoCodes bilang aktif, Den bilang expired, situs ikut yang basi.
  const roIndexSlug = await fetchRoCodesIndex();
  let roTambal = 0;
  if (roIndexSlug.size) {
    for (const [id, e] of set) {
      if (!e.rocodesSlug || roIndexSlug.has(e.rocodesSlug)) continue;
      // Dua pola beda-slug yang TERBUKTI (diperiksa manual oleh user 2 Agu 2026):
      //   1. awalan SEO — kita "fish-it" vs RoCodes "roblox-fish-it";
      //   2. apostrof — nama "Dandy's World" jadi "dandy-s-world" di kita & Den,
      //      tapi "dandys-world" di RoCodes (apostrof dibuang, bukan jadi tanda
      //      hubung). Kena juga ke "jule-s-rng" → "jules-rng".
      const apos = (t) => t.replace(/-s-/g, "s-").replace(/-s$/, "s");
      const varian = new Set();
      for (const dasar of [e.rocodesSlug, id].filter(Boolean)) {
        for (const bentuk of [dasar, apos(dasar)]) {
          varian.add(bentuk);
          varian.add(bentuk.replace(/^roblox-/, ""));
          varian.add(`roblox-${bentuk}`);
        }
      }
      const cocok = [...varian].find((v) => v && roIndexSlug.has(v));
      if (cocok) { e.rocodesSlug = cocok; roTambal++; }
    }
    if (roTambal) console.log(`slug RoCodes diperbaiki utk ${roTambal} game (sebelumnya 404 tiap run)`);
    // ALARM slug mati. Kegagalan penarikan per-game DIAM (catch kosong: "sumber
    // ini tak punya game → lanjut"), jadi slug yang 404 permanen bisa bertahan
    // berbulan-bulan sambil situs menyajikan sisa lama — persis yang terjadi pada
    // Rivals (232K pemain) & Fish It (126K). Dicatat ke berkas supaya audit
    // harian melaporkannya tanpa perlu menembak jaringan.
    //
    // CATATAN: pencarian slug MIRIP di sitemap sudah diuji dan DITOLAK sebagai
    // penambal otomatis — kandidat ber-skor tinggi ternyata game lain
    // (fighting-simulator → weapon-fighting-simulator, brainrot → to-be-brainrot,
    // knife-vs-gun-duels → knife-duels; ketiganya universeId-nya beda). Kalau
    // suatu saat dipasang, WAJIB diverifikasi universeId halaman kandidat dulu.
    const mati = [];
    for (const [id, e] of set) {
      if (!e.rocodesSlug || roIndexSlug.has(e.rocodesSlug)) continue;
      if (prevGamesMap[id]?.tanpaPrimer && !prevGamesMap[id].roAt) continue; // halamannya memang belum terbit, bukan mati
      mati.push({ game: id, slug: e.rocodesSlug, denSlug: e.denSlug ?? null, players: e.players ?? 0 });
    }
    mati.sort((a, b) => b.players - a.players);
    await writeFile(resolve(dirname(OUT), "slug-404.json"), JSON.stringify(mati, null, 1));
    if (mati.length) {
      const buta = mati.filter((m) => !m.denSlug).length;
      console.log(`slug RoCodes 404: ${mati.length} game${buta ? ` — ${buta} DI ANTARANYA TANPA SUMBER LAIN` : " (semuanya masih punya Roblox Den)"}`);
    }
  }

  let ditambal = 0;
  for (const [id, e] of set) {
    if (e.denSlug) continue;
    const kandidat = new Set();
    for (const dasar of [id, e.rocodesSlug].filter(Boolean)) {
      kandidat.add(dasar);
      kandidat.add(dasar.replace(/^roblox-/, ""));
      kandidat.add(`roblox-${dasar}`);
    }
    const cocok = [...kandidat].find((c) => denIndex.has(c));
    if (cocok) { e.denSlug = cocok; ditambal++; }
  }
  if (ditambal) console.log(`denSlug ditambal utk ${ditambal} game (slug ada di sitemap Den tapi belum terhubung)`);

  // ─── PETA IDENTITAS & PENYAMBUNGAN ULANG ───────────────────────────────────
  // Penambalan di atas bekerja lewat TEBAKAN NAMA, dan itu terbukti tak cukup:
  // diukur 6 Agu 2026, 75 dari 491 game (15%) menembak halaman RoCodes yang
  // sudah tak ada — Murderers VS Sheriffs (85.326 pemain), Tower of Hell — dan
  // pencocokan nama cuma menemukan 2 dari 12 teratas, KEDUANYA game yang salah.
  // Ditambah 50 game yang tak pernah punya slug Den, seperempat katalog
  // bersumber tunggal: kalau sumber satu-satunya telat, kita ikut telat dan tak
  // ada pembanding yang memberitahu.
  //
  // Yang dipakai di sini identitas, bukan nama. Sapuan mencatat universeId tiap
  // slug sumber (RoCodes menyediakannya langsung; Den lewat placeId), lalu
  // ikatan yang putus disambung dengan mencarinya balik. Lihat src/uid-map.mjs.
  const UIDRO = resolve(dirname(OUT), "rocodes-uid.json");
  const UIDDEN = resolve(dirname(OUT), "den-uid.json");
  let uidRo = {}, uidDen = {};
  try { uidRo = JSON.parse(await readFile(UIDRO, "utf8")); } catch { /* pertama kali */ }
  try { uidDen = JSON.parse(await readFile(UIDDEN, "utf8")); } catch { /* pertama kali */ }

  try {
    const r = await sapuIdentitas({
      idx: roIndexSlug, memo: uidRo, jatah: Number(process.env.RO_UID_PER_RUN || 110), label: "rocodes",
      baca: async (slug) => { const x = await fetchRoCodes(slug); return { uid: Number(x.meta?.universeId) || null, place: Number(x.meta?.placeId) || null, kode: (x.active ?? []).length, nama: x.meta?.name ?? null }; },
    });
    uidRo = r.memoBaru;
    await writeFile(UIDRO, JSON.stringify(uidRo, null, 1));
  } catch (e) { console.log(`[uid-map rocodes] dilewati: ${e.message}`); }

  try {
    const r = await sapuIdentitas({
      idx: denIndex, memo: uidDen, jatah: Number(process.env.DEN_UID_PER_RUN || 175), label: "den",
      baca: async (slug) => { const x = await fetchRobloxDen(slug); return { uid: null, place: Number(x.meta?.placeId) || null, kode: (x.active ?? []).length, nama: x.meta?.name ?? null }; },
    });
    uidDen = r.memoBaru;
    await writeFile(UIDDEN, JSON.stringify(uidDen, null, 1));
  } catch (e) { console.log(`[uid-map den] dilewati: ${e.message}`); }

  // ─── PANEN SAPUAN ──────────────────────────────────────────────────────────
  // Game yang halamannya SUDAH kita baca saat memetakan identitas, tapi belum
  // masuk katalog. Tanpa ini satu-satunya jalan masuk game baru adalah scout —
  // 15 slug per run, dipilih menurut kesegaran <lastmod>, sehingga ekor panjang
  // praktis tak pernah tersentuh. Terukur 6 Agu 2026 dari baru 24% indeks
  // RoCodes tersapu: 18 game ≥2.000 pemain terlewat, termasuk IT GIRL (11.042
  // pemain) dan Toilet Tower Defense (6.117).
  //
  // Sejak 18 Des 2026 calonnya BERGILIRAN dan mencakup Roblox Den; dulu selalu 60
  // calon yang sama, hanya RoCodes. Aturan & angkanya di src/panen.mjs.
  if (process.env.PANEN_OFF !== "1") {
    try {
      const uidAda = new Set([...set.values()].map((e) => Number(e.universeId)).filter(Boolean));
      const slugDen = new Set([...set.values()].map((e) => e.denSlug).filter(Boolean));
      const l = await lengkapiUid({ memoDen: uidDen, memoRo: uidRo, pemain: memo, lewati: slugDen, jatah: Number(process.env.PANEN_UID_PER_RUN || 80) });
      uidDen = l.memoBaru;
      if (l.ditanya || l.gratis) await writeFile(UIDDEN, JSON.stringify(uidDen, null, 1));
      console.log(`[panen] universeId Den: +${l.dapat} ditanyakan${l.gratis ? `, +${l.gratis} dari RoCodes` : ""}${l.batas ? " (kena batas laju, lanjut run depan)" : ""} · sisa ${l.sisa}`);

      const semua = kandidatPanen(uidRo, uidDen, uidAda);
      const kandidat = giliranPanen(semua, Number(process.env.PANEN_MAX || 400));
      if (kandidat.length) {
        const { hasil: pemain, diperiksa } = await fetchPlayers(kandidat.map((k) => k.uid), { coba: 2 });
        const AMBANG = Number(process.env.PANEN_MIN_PLAYERS || 2000);
        const lolos = kandidat
          .map((k) => ({ ...k, players: pemain[k.uid]?.playing ?? 0, name: pemain[k.uid]?.name || k.nama || k.slug }))
          .filter((k) => k.players >= AMBANG)
          .sort((a, b) => b.players - a.players);
        let masuk = 0;
        for (const g of lolos) {
          const id = [g.slug, g.denSlug, g.rocodesSlug].find((x) => x && !set.has(x));
          if (g.bentrok || !id) {
            console.log(`  ! ${g.name} (${g.players} pemain, ${g.slug}) dilewati: ${g.bentrok ? "slug yang sama di sumber lain menunjuk game lain" : "slug-nya sudah dipakai game lain di katalog"}`);
            continue;
          }
          // Slug sumber yang belum diketahui diisi slug yang sama: kalau kebetulan ada, dua
          // primer langsung aktif; kalau tidak, tarikannya gagal mulus dan penyambung
          // identitas yang akan mencarikan alamatnya.
          set.set(id, { rocodesSlug: g.rocodesSlug ?? g.slug, denSlug: g.denSlug ?? g.slug, name: g.name, genres: [], universeId: g.uid, players: g.players, needsVerify: false });
          masuk++;
          console.log(`  + ${g.name} (${g.players} pemain, ${g.kode} kode, ${id})`);
        }
        console.log(`[panen] ${kandidat.length} dari ${semua.length} calon giliran ini (${diperiksa.size} terjawab) → ${masuk} game baru ≥${AMBANG} pemain`);
      }
    } catch (e) { console.log(`[panen] dilewati: ${e.message}`); }
  }

  // Game yang ikatannya BARU tersambung run ini. Katalog sumber yang baru
  // terhubung membanjir masuk sekaligus, dan isinya kode berbulan-bulan —
  // diteruskan ke mergeWithPrevious supaya ditandai `bulk` (umur tak diketahui)
  // dan tak memborong urutan "terbaru". Lihat alasan lengkapnya di archive.mjs.
  const sumberBaru = new Set();
  {
    const ro = sambungUlang(set, roIndexSlug, petaUid(uidRo), "rocodesSlug", (e) => e.universeId, (e) => !!e.roLain);
    // KUNCI DEN: placeId dulu, lalu rootPlaceId. Urutan ini penting dan bukan
    // sekadar kehati-hatian — memakai placeId saja membuat penyambung Den
    // MUSTAHIL bekerja untuk kasus yang paling membutuhkannya.
    //
    // Sebabnya melingkar: `placeId` kita dapat dari halaman Roblox Den, jadi
    // game yang BELUM tersambung ke Den pasti tak punya. Diukur 7 Agu 2026: dari
    // 49 game tanpa slug Den, yang punya placeId = NOL. Penyambungnya mencari
    // dengan kunci yang dijamin kosong tepat pada 49 game itu.
    //
    // rootPlaceId datang dari API Roblox (ikut di respons jumlah pemain, gratis)
    // sehingga selalu ada, dan ternyata BUKAN cuma cadangan — ia mencocokkan
    // lebih banyak daripada placeId: 343 lawan 331 dari peta Den yang sama.
    const den = sambungUlang(set, denIndex, petaPlace(uidDen), "denSlug", (e) => e.placeId || e.rootPlaceId);
    for (const s of [...ro.sambung, ...den.sambung]) {
      sumberBaru.add(s.game);
      console.log(`  ↻ ${s.nama}: ${s.lama ?? "(belum ada)"} → ${s.baru}`);
    }
    console.log(`[sambung] RoCodes ${ro.sambung.length}/${ro.putus} putus tersambung · Den ${den.sambung.length}/${den.putus}`);
  }

  const slugDipantau = new Set([...set.values()].map((e) => e.denSlug).filter(Boolean));
  const { tambah, memoBaru } = await scoutDen(denIndex, slugDipantau, memo);
  for (const t of tambah) {
    // denSlug = rocodesSlug: kalau slug-nya kebetulan juga ada di RoCodes, dua
    // primer langsung aktif; kalau tidak, RoCodes gagal dilewati mulus.
    set.set(t.slug, { rocodesSlug: t.slug, denSlug: t.slug, name: t.name, genres: [], universeId: t.universeId, players: t.players, needsVerify: false });
  }
  await writeFile(SCOUT, JSON.stringify(memoBaru, null, 1));

  // SCOUT RoCodES. Dijalankan SETELAH scoutDen supaya game yang baru saja
  // ditemukan Den ikut terhitung "sudah dipantau" — kalau tidak, game yang sama
  // bisa masuk dua kali lewat dua slug berbeda.
  const roDipantau = new Set([...set.values()].map((e) => e.rocodesSlug).filter(Boolean));
  const uidDipantau = new Map();
  for (const [gid, e] of set) { const u = Number(e.universeId) || 0; if (u && !uidDipantau.has(u)) uidDipantau.set(u, gid); }
  const { tambah: roTambah, pindah: roPindah, memoBaru: memoRoBaru } = await scoutRoCodes(roIndexSlug, roDipantau, uidDipantau, memoRo);
  // SLUG PINDAH: game yang sudah dipantau, halaman RoCodes-nya berganti alamat.
  // Diverifikasi lewat universeId, jadi aman dari jebakan pencocokan nama yang
  // dulu menolak fitur ini (fighting-simulator → weapon-fighting-simulator).
  for (const p of roPindah) { const e = set.get(p.game); if (e) e.rocodesSlug = p.slugBaru; }
  for (const t of roTambah) {
    if (set.has(t.slug)) continue;
    set.set(t.slug, { rocodesSlug: t.slug, denSlug: t.slug, name: t.name, genres: [], universeId: t.universeId, players: t.players, needsVerify: false });
  }
  await writeFile(SCOUT_RO, JSON.stringify(memoRoBaru, null, 1));

  // levelupplay.my — sumber KODE EXPIRED saja, dirotasi habis dalam 24 jam.
  // Sitemap mereka tak punya <lastmod>, jadi tak ada cara tahu halaman mana yang
  // berubah; satu-satunya jalan memeriksa semuanya bergiliran. Jatah per run =
  // jumlah halaman / 24, jadi menyesuaikan sendiri saat katalog mereka tumbuh.
  const LEVELUP = resolve(dirname(OUT), "levelup-expired.json");
  let memoLU = {};
  try { memoLU = JSON.parse(await readFile(LEVELUP, "utf8")); } catch { /* pertama kali */ }
  try {
    const { memoBaru } = await scanLevelup(memoLU);
    memoLU = memoBaru;
    await writeFile(LEVELUP, JSON.stringify(memoLU, null, 1));
  } catch (e) { console.log(`[levelup] dilewati: ${e.message}`); }
  const luExpired = petaExpired(memoLU);

  const entries = [...set.entries()];

  // Kode Den yang SUDAH kita punya, per game — dipakai saat halamannya dilewati.
  // WAJIB: tanpa ini, kode yang hanya ada di Den lenyap dari hasil merge lalu
  // ikut diarsipkan otomatis (game-nya dianggap "covered"), padahal halamannya
  // tak berubah = kodenya masih terpampang di sana.
  // (Dulu di sini ada `prevSeen`: usia cadangan untuk kode TANPA tanggal rilis,
  // dihitung sejak kita pertama menyimpannya. Dihapus 16 Des 2026 atas keputusan
  // pemilik situs — lihat `oldUnverified`.)

  // KAPAN KERAGUAN SEBUAH KODE DIMULAI. Wajib disimpan sendiri karena yang
  // dinilai aturan "keraguan mandek" adalah usia KERAGUANNYA, bukan usia
  // kodenya — dan keduanya bisa berbeda jauh. Tanpa ini, kode berumur 90 hari
  // yang BARU HARI INI diragukan langsung terarsip tanpa pernah kebagian
  // tenggang sama sekali. Diukur 6 Agu 2026: memakai usia kode akan
  // mengarsipkan 359 kode sekaligus, 343 di antaranya masih didaftarkan aktif
  // oleh KEDUA primer.
  const prevCheckAt = new Map();
  for (const c of prev.active ?? []) {
    const t = Number(c.checkAt) || 0;
    if (t) prevCheckAt.set(`${c.game}:${String(c.code).toLowerCase()}`, t);
  }

  // Kode yang sudah kita arsipkan karena KERAGUAN MANDEK (cek-mandek). Dipakai
  // menahan kebangkitannya selama keraguannya belum dicabut — lihat `kunciMandek`.
  const arsipMandek = new Set(
    (prev.archive ?? [])
      .filter((c) => c.expiredBy === "cek-mandek")
      .map((c) => `${c.game}:${String(c.code).toLowerCase()}`),
  );

  // Kode yang SUDAH kita arsipkan karena SUMBER PRIMER menyatakannya expired.
  // Dipakai menahan kebangkitan-oleh-keraguan (lihat `bangkitRagu` di bawah).
  const arsipPrimer = new Set(
    (prev.archive ?? [])
      .filter((c) => c.expiredBy === "primer")
      .map((c) => `${c.game}:${String(c.code).toLowerCase()}`),
  );

  // Vonis uji lapangan (kode yang user coba langsung di dalam game dan ditolak).
  // Dibaca dari prev.games, bukan katalog run ini: peta ini hanya dipakai untuk
  // memetakan slug→id, dan game yang diuji sudah pasti ada di run sebelumnya.
  const ujiMati = vonisMati(prev.games ?? {});
  const ujiHidup = vonisHidup(prev.games ?? {});
  if (ujiMati.size) console.log(`uji lapangan: ${ujiMati.size} kode divonis mati manual — selalu diarsipkan, apa pun kata sumber`);

  // Memo seksi mentah: apa yang sumber benar-benar katakan saat terakhir
  // ditarik. Menggantikan rekonstruksi-dari-keluaran-sendiri yang melingkar.
  const SEKSI = resolve(dirname(OUT), "sumber-seksi.json");
  const memoSeksi = await bacaSeksi(SEKSI);
  // Detail kode per game, TANPA menyaring sumber. Penyaringan itulah yang dulu
  // merusak: ia memutuskan "Den tak punya kode ini" hanya karena field `sources`
  // pada entri arsip kebetulan cuma menyebut RoCodes. Di sini detail dan seksi
  // dipisah — detail boleh dari mana saja, seksi HARUS dari memo.
  const detailKode = {};
  for (const c of [...(prev.active ?? []), ...(prev.archive ?? [])]) {
    (detailKode[c.game] ??= new Map()).set(String(c.code).toLowerCase(), c);
  }
  // Cadangan untuk game yang belum punya catatan seksi (rilis pertama memo, atau
  // game baru). Persis perilaku lama — dipakai HANYA saat memo belum tahu.
  const denPunya = {}, roPunya = {};
  for (const [kunci, arr] of [["active", prev.active ?? []], ["archive", prev.archive ?? []]]) {
    for (const c of arr) {
      const src = c.sources?.length ? c.sources : [c.source];
      if (src.includes("Roblox Den")) ((denPunya[c.game] ??= { active: [], archive: [] })[kunci]).push(c);
      if (src.includes("RoCodes.gg")) ((roPunya[c.game] ??= { active: [], archive: [] })[kunci]).push(c);
    }
  }
  // Untuk kode yang hanya ada di situs editorial (kode-editorial.mjs): yang sedang tampil & yang sudah diarsip.
  // `tercatat` = kode RoCodes/Den yang tampil run lalu. Yang baru hilang dari sana sedang menjalani masa tenggang (archive.mjs):
  // situs editorial tak menghidupkannya sebagai kartu kedua (Fisch SuperSecretMikuCode249, 25 Des 2026).
  const editorialLama = {}, arsipKode = {}, tercatat = {};
  for (const c of prev.active ?? []) (c.editorial ? (editorialLama[c.game] ??= []).push(c) : (tercatat[c.game] ??= []).push(...[c.code, c.altCode].filter(Boolean)));
  for (const c of prev.archive ?? []) if (!ujiHidup.has(`${c.game}:${String(c.code).toLowerCase()}`)) (arsipKode[c.game] ??= []).push(...[c.code, c.altCode].filter(Boolean));
  let seksiPakai = 0, seksiCadangan = 0;
  const bawaan = (id, sumber, cadangan) => {
    const dari = susunUlang(memoSeksi, id, sumber, detailKode[id] ?? new Map());
    const pakai = dari ?? cadangan;
    if (dari) seksiPakai++; else seksiCadangan++;
    if (!pakai) return pakai;
    // Keraguan di objek bawaan dibaca ulang sesuai sumbernya (bawaanSumber).
    return { active: bawaanSumber(pakai.active, sumber, memoSeksi.g?.[id]?.[sumber]), archive: pakai.archive };
  };
  // Backfill awal (game yang belum pernah ditarik dari Den) dibatasi per run
  // supaya rilis ini tak meledak jadi 300 permintaan sekaligus.
  const DEN_BACKFILL_MAX = Number(process.env.DEN_BACKFILL_MAX || 40);
  let backfillSisa = DEN_BACKFILL_MAX;
  // Game yang halaman Den-nya ditarik PERTAMA KALI run ini. Kode Den yang belum
  // pernah kita lihat pada game-game ini BUKAN kode baru — cuma kejar-tayang
  // sumber kedua (umurnya bisa berbulan-bulan). Lihat pemakaian di `newly`.
  const denBackfill = new Set();
  // Catatan yang tetap berlaku: sitemap Den terbit dalam BATCH yang tertunda
  // (probe 4 Agu 2026, 69 sampel — entri paling segar pun berumur 168 menit,
  // p10 928 menit), sehingga kode Den-saja dulu baru terlihat median 403 menit
  // setelah stempelnya bergerak. Itu cacat di sisi mereka dan tak bisa
  // diperbaiki dari sini. Dulu jawabannya "buka gerbang untuk game ramai";
  // sekarang rotasi di bawah yang menanggungnya, untuk KEDUA sumber, karena
  // stempel RoCodes ternyata tak lebih baik — ia malah hampir tak pernah maju.
  // ── ROTASI TERTUA-DULUAN ───────────────────────────────────────────────────
  // Menggantikan "langit-langit kebasian + jatah", yang KELAPARAN, bukan antre.
  //
  // Aturan lama: tarik bila data lebih tua dari N jam, maksimal Q per run —
  // dievaluasi mengikuti urutan katalog. Urutan katalog itu STABIL, jadi begitu
  // sekelompok besar game melewati ambang bersamaan (dan mereka memang selalu
  // bersamaan, karena ditarik dalam batch yang sama sehingga kedaluwarsa
  // serentak), jatah selalu dimenangkan game yang sama. Yang kalah akan kalah
  // lagi run berikutnya, dan lagi. Bukan menunggu giliran — tak pernah dapat.
  //
  // Terukur 6 Agu 2026: jatah 40+25 sebenarnya CUKUP untuk siklus 12 jam (butuh
  // 35+26), tapi jarak tarikan nyata TR Legacy 23 jam dan RoCodes menggantung
  // 48 jam. Akibatnya bukan sekadar lambat: halaman kita memajang vonis yang
  // sumbernya sudah cabut — Roblox Den menghidupkan lagi IDONTGETPAID dan
  // TY41KLIKES, kita masih menyebutnya expired.
  //
  // Aturan baru: tiap run tarik Q game yang datanya PALING TUA. Tak ada ambang,
  // jadi jatah selalu terpakai penuh; tak ada urutan stabil, jadi tak ada yang
  // bisa kalah dua kali berturut-turut. Batas terburuknya jadi aritmetika biasa
  // dan bisa dijanjikan: jumlah ÷ jatah run.
  //
  // Q dipilih untuk sasaran ~6 jam (316÷6≈53, 411÷6≈69). <lastmod> tetap dipakai
  // di atas ini sebagai PEMERCEPAT — bila stempel maju, tarik sekarang juga
  // tanpa menunggu giliran.
  // JATAH DIHITUNG DARI SASARAN, BUKAN ANGKA MATI. Jaminan rotasi ini adalah
  // aritmetika `jumlah ÷ jatah`, jadi jatah tetap berarti jaminannya MEMUDAR
  // diam-diam saat katalog tumbuh: 411 game ÷ 70 = 5,9 jam hari ini, tapi 1.000
  // game ÷ 70 = 14,3 jam — tanpa satu pun galat atau perubahan setelan, cuma
  // karena kita menambah game. Persis jenis pembusukan senyap yang sudah dua
  // kali menggigit di sini (slug mati, kode Den lenyap saat sumber dilewati).
  // Dengan jatah diturunkan dari sasaran, angka yang dijanjikan tetap sama dan
  // yang menyesuaikan adalah ongkosnya — dan itu terlihat di log.
  const TOPI = Number(process.env.ROTASI_MAX || 220); // pengaman ongkos per run
  const buatRotasi = (layak, stempel, targetJam, label) => {
    const antre = entries
      .filter(([id, e]) => layak(id, e))
      .map(([id]) => [id, Number(stempel(id)) || 0])
      .sort((a, b) => a[1] - b[1]);
    const jatah = Math.min(TOPI, Math.ceil(antre.length / Math.max(1, targetJam)));
    const s = new Set(antre.slice(0, jatah).map(([id]) => id));
    if (antre.length) {
      const tuaJam = (Date.now() - antre[0][1]) / 3600000;
      const siklus = jatah > 0 ? (antre.length / jatah).toFixed(1) : "∞";
      const kena = jatah >= TOPI ? " [KENA TOPI — siklus melar dari sasaran]" : "";
      console.log(`[rotasi ${label}] ${s.size}/${antre.length} ditarik · tertua ${tuaJam.toFixed(1)} jam · siklus ~${siklus} jam (sasaran ${targetJam})${kena}`);
    }
    return s;
  };
  // TINGKATAN SERAGAM UNTUK KEDUA PRIMER.
  //
  // Sebelumnya keduanya diperlakukan berbeda: Den punya jalur selalu-tarik untuk
  // game ≥5.000 pemain, RoCodes tidak punya sama sekali. Pembenarannya dulu
  // adalah anggapan bahwa stempel RoCodes cukup jujur untuk menggantikan jalur
  // itu. Anggapan itu gugur hari ini (6 Agu 2026): stempel RoCodes untuk game
  // ≥50K pemain berumur p50 502 jam — 21 hari — dan untuk 5K-10K, NOL persen
  // yang lebih muda dari 6 jam. Pemercepat itu nyaris tak pernah menyala.
  //
  // Dan memang tak seharusnya ada yang diistimewakan: keduanya sumber PRIMER
  // yang saling melengkapi, bukan utama dan cadangan. Masing-masing meliput game
  // yang tak ada di sebelahnya (75 game hanya di Den, 50 hanya di RoCodes), jadi
  // sumber yang ditarik lebih jarang bukan "cadangan yang tertinggal" — ia satu-
  // satunya mata untuk sebagian katalog. Memberinya siklus lebih lambat berarti
  // membutakan bagian itu, bukan menghemat.
  const RAMAI_MIN = Number(process.env.ROTASI_RAMAI_MIN || 5000);
  const TARGET_RAMAI = Number(process.env.ROTASI_TARGET_RAMAI || 1);
  const TARGET_BIASA = Number(process.env.ROTASI_TARGET_JAM || 6);
  const rotasiSumber = (label, layak, stempel) =>
    new Set([
      ...buatRotasi((id, e) => layak(id, e) && (e.players ?? 0) >= RAMAI_MIN, stempel, TARGET_RAMAI, `${label}-ramai`),
      ...buatRotasi((id, e) => layak(id, e) && (e.players ?? 0) < RAMAI_MIN, stempel, TARGET_BIASA, label),
    ]);

  const denRotasi = rotasiSumber(
    "den",
    (id, e) => e.denSlug && (e.players ?? 0) > 0 && Number(prevGamesMap[id]?.denAt ?? 0) > 0,
    (id) => prevGamesMap[id]?.denAt,
  );
  const perluDen = (id, slug, players) => {
    if (!slug) return false;
    // Pemain 0 → halaman Den ditarik supaya placeId-nya bisa dipakai memeriksa
    // ulang identitas (lihat "PERBAIKAN IDENTITAS"). Jumlahnya segelintir game.
    if (!(players > 0)) return true;
    // Langkahnya di-pin ke Den tapi yang tersimpan masih dari sumber lain: tarik sekarang,
    // jangan menunggu halamannya kebetulan berubah (langkah-sumber.mjs).
    if (ROBLOX_HOWTO_PIN[id] === "den" && prevGamesMap[id]?.howToSrc !== "den") return true;
    const lm = denIndex.get(slug) ?? 0;
    const terakhir = Number(prevGamesMap[id]?.denAt ?? 0);
    if (!terakhir) { if (backfillSisa-- > 0) { denBackfill.add(id); return true; } return false; }
    // <lastmod> = PEMERCEPAT, bukan penentu. Stempel Den petunjuk yang lemah:
    // isi halaman bisa berubah tanpa ia ikut maju (Knockout 6 Agu 2026 — "Farm"
    // sudah dipindah ke expired, denAt kita beku 8 run berturut-turut, vonisnya
    // tak pernah sampai dan kode mati sejak Juli tetap tampil aktif). Jadi ia
    // hanya boleh MEMPERCEPAT giliran, tak pernah menggantikannya.
    if (lm > terakhir) return true;
    if (denRotasi.has(id)) return true;
    return false;
  };
  // Rotasi RoCodes — aturan, ambang, dan sasaran PERSIS sama dengan Den.
  // Game yang belum pernah ditarik atau slug-nya tak ada di sitemap sengaja di
  // luar antrean: keduanya sudah ditangani lebih dulu di perluRo, dan
  // memasukkannya hanya akan membuat slug mati (75 per 6 Agu 2026) memakan jatah
  // tiap jam tanpa hasil.
  const roRotasi = rotasiSumber(
    "rocodes",
    (id, e) => e.rocodesSlug && roIndexSlug.has(e.rocodesSlug) && Number(prevGamesMap[id]?.roAt ?? 0) > 0,
    (id) => prevGamesMap[id]?.roAt,
  );
  const perluRo = (id, slug) => {
    if (!slug) return false;
    // Slug yang terakhir GAGAL dan tak ada di sitemap → coba ulang sekali per
    // RO_COBA_ULANG_MS saja. Syarat sitemap terbaca (size > 0) menjaga run yang
    // gagal mengambil sitemap supaya tak salah menahan semua slug.
    const gagalTerakhir = Number(prevGamesMap[id]?.roGagalAt ?? 0);
    if (roIndexSlug.size && !roIndexSlug.has(slug) && gagalTerakhir && Date.now() - gagalTerakhir < RO_COBA_ULANG_MS) return false;
    const terakhir = Number(prevGamesMap[id]?.roAt ?? 0);
    if (!terakhir) return true; // belum pernah ditarik → wajib
    const lm = roIndexSlug.get(slug) ?? 0;
    if (!lm) return true; // slug tak ada di sitemap → jangan diam-diam berhenti menariknya
    if (lm > terakhir) return true;
    // STEMPEL ROCODES TERNYATA TAK LEBIH JUJUR DARI DEN. Dasar gerbang ini dulu
    // adalah anggapan stempelnya andal, jadi ia dipasang paling ketat: cuma 2
    // tarikan/jam dari 487 game, dan umur data rata-rata 46,6 jam.
    //
    // Dibantah 6 Agu 2026 oleh Player Select: kode "Spider" (rilis 5 Agu) ada di
    // RoCodes lengkap dengan tanggalnya, tapi <lastmod> slug itu tetap 14:20
    // sementara kita sudah menarik pukul 15:01 — jadi gerbang menyimpulkan "tak
    // ada perubahan" dan kodenya hanya masuk lewat Den, TANPA tanggal rilis.
    //
    // Kerugiannya lebih besar daripada di Den, karena RoCodes satu-satunya
    // sumber tanggal rilis kita — dan tanggal itulah yang menggerakkan badge
    // BARU, urutan "terbaru", jalur video kode-baru, dan halaman "minggu ini".
    //
    // 12 jam dengan jatah 40/run: tiap halaman tersentuh minimal ~2x sehari,
    // biayanya ~40 permintaan/jam alih-alih 487 bila gerbang dilepas.
    if (roRotasi.has(id)) return true;
    return false;
  };
  let denTarik = 0, denLewat = 0, roTarik = 0, roLewat = 0;
  // Jejak keputusan per game — dipakai diagnostik stempel macet di bawah.
  const hasilPerGame = new Map();
  // game → sumber yang baru run ini terbukti halaman game LAIN; kode tersimpannya dibuang.
  const kodeNyasar = new Map();
  const namaBerubah = []; // jejak perubahan nama game (lihat pemakaian di bawah)

  console.log(`memproses ${entries.length} game (2 primer: RoCodes + Roblox Den; indeks Den ${denIndex.size} slug)…`);

  // ── GAME RAMAI TANPA RoCodes/Den (src/calon-ramai.mjs) ────────────────────
  // Deskripsi & tanggal buat semua calon ditanyakan dulu (±4 permintaan Roblox), lalu daftar artikel Beebom
  // sekaligus untuk calon baru dan game yang sudah masuk lewat jalur ini (±4 permintaan).
  const katalogLama = Object.entries(prevGamesMap);
  const ramai = calonRamai(top, { uidAda: new Set(katalogLama.map(([, g]) => Number(g.universeId)).filter(Boolean)), idAda: new Set(katalogLama.flatMap(([id, g]) => [id, g.slug])) });
  const { hasil: infoCalon } = ramai.calon.length ? await fetchPlayers(ramai.calon.map((c) => c.uid), { coba: 2 }) : { hasil: {} };
  {
    const lama = katalogLama.filter(([, g]) => g.tanpaPrimer).map(([id, g]) => ({ id, dibuat: g.dibuat }));
    const semua = [...lama, ...ramai.calon.map((c) => ({ id: c.id, dibuat: infoCalon[c.uid]?.dibuat }))];
    if (semua.length) artikel = await artikelBeebom(semua);
  }
  // Kode yang ditulis developer: deskripsi gamenya (dibaca AI, baca-deskripsi-api.mjs) & Discord resminya.
  const bacaBerkas = async (p, awal) => { try { return JSON.parse(await readFile(p, "utf8")); } catch { return awal; } };
  const kodeAi = (await bacaBerkas(resolve(DIR_DESKRIPSI(dirname(OUT)), "kode-ai.json"), {})).hasil ?? {};
  const deskTersimpan = await bacaTerkini(dirname(OUT));
  const discord = kodeDiscord(await bacaBerkas(resolve(dirname(OUT), "discord-feed.json"), null), { platform: "roblox" });
  const discordAktif = discord.aktif, discordMati = {}; // game → kode yang menurut developernya sudah mati (masa berlaku lewat, dinyatakan expired)
  for (const k of discord.mati) if (!k.komunitas) (discordMati[k.game] ??= []).push(k.code);
  const kodeDeveloper = (id, uid) => [
    ...kodeDeskripsi(kodeAi[id], infoCalon[uid]?.description ?? deskTersimpan[id]?.teks),
    ...(discordAktif.get(id) ?? []).filter((k) => !k.komunitas).map((k) => k.code),
  ];

  // Yang sudah terbukti tak ditanyakan lagi: jawaban API Roblox run lalu dan peta Den.
  kenalkanTempat(katalogLama.map(([, g]) => [g.rootPlaceId, g.universeId]));
  kenalkanTempat(Object.values(uidDen).map((v) => [v?.place, v?.uid]));

  const proses = async ([id, entry]) => {
    // Tarik dari tiap primer yang punya slug untuk game ini.
    const perSource = [];
    let rocodesMeta = null;
    let denMeta = null;
    let denAt = Number(prevGamesMap[id]?.denAt ?? 0);
    let roAt = Number(prevGamesMap[id]?.roAt ?? 0);
    // Kapan tarikan RoCodes terakhir GAGAL (lihat perluRo). Dihapus begitu sukses.
    let roGagalAt = Number(prevGamesMap[id]?.roGagalAt ?? 0);
    let denDilewati = false, roDilewati = false, denKosong = false;
    for (const p of PRIMARIES) {
      const slug = entry[p.slugKey];
      if (!slug) continue;
      // Halaman Den yang sudah terbukti milik game lain: simpanannya pun tak dipakai.
      if (p.name === "Roblox Den" && prevGamesMap[id]?.denLain && slug === prevGamesMap[id].denSlug && !perluDen(id, slug, entry.players)) { denLewat++; denDilewati = true; continue; }
      // Dilewati = halaman tak berubah → pakai kode yang sudah kita simpan dari
      // penarikan sebelumnya (halaman sama = isi sama). Carry-forward ini WAJIB:
      // tanpa itu, tiap run yang melewati sebuah sumber akan menghapus seluruh
      // kode dari sumber tersebut.
      if (p.name === "Roblox Den" && !perluDen(id, slug, entry.players)) {
        const punya = bawaan(id, p.name, denPunya[id]);
        if (punya) perSource.push({ name: p.name, url: p.url(slug), active: punya.active, archive: punya.archive });
        denLewat++;
        hasilPerGame.set(id, "Den DILEWATI gerbang");
        denDilewati = true; // pertahankan denSlug walau tak ditarik run ini
        continue;
      }
      if (p.name === "RoCodes.gg" && !perluRo(id, slug)) {
        const punya = bawaan(id, p.name, roPunya[id]);
        if (punya) perSource.push({ name: p.name, url: p.url(slug), active: punya.active, archive: punya.archive });
        roLewat++;
        roDilewati = true;
        continue;
      }
      try {
        const r = await p.fetch(slug);
        perSource.push({ name: p.name, url: p.url(slug), active: r.active, archive: r.archive });
        // Rekam seksi APA ADANYA — ini satu-satunya tempat kita benar-benar tahu
        // apa kata sumber. Semua pemakaian berikutnya membaca rekaman ini.
        // Date.now() langsung, BUKAN nowMs — variabel itu baru lahir jauh di
        // bawah (dalam blok pemrosesan kode), dan memakainya di sini melempar
        // ReferenceError saat run, bukan saat `node --check`. Persis cara
        // diagnostik [macet] mematikan worker dua run pada 6 Agu 2026.
        catatSeksi(memoSeksi, id, p.name, r, Date.now());
        if (p.name === "RoCodes.gg") { rocodesMeta = r.meta; roAt = Math.max(roIndexSlug.get(slug) ?? 0, Date.now()); roGagalAt = 0; roTarik++; }
        else {
          denMeta = r.meta;
          // Stempel "Last checked" halaman Den — terbukti identik sampai ke menit
          // dengan <lastmod> sitemapnya (dicek 2 Agu 2026: shindo-life 05:53,
          // anime-astral-simulator 31 Jul 04:03, keduanya sama persis). Dipakai
          // sebagai UMUR penanda "NEW CODE": badge itu menempel sampai Den
          // memeriksa halamannya lagi, jadi ia bukan bukti "baru hari ini" —
          // halaman yang terakhir dicek seminggu lalu tetap memajang NEW CODE.
          const lm = denIndex.get(slug) ?? 0;
          // Umur penanda "NEW CODE" diambil dari stempel "Last checked" di
          // HALAMANNYA, bukan dari <lastmod> sitemap. Keduanya dulu dianggap
          // identik; diukur ulang 6 Agu 2026 ternyata sitemap SELALU jauh lebih
          // tua — type-soul 27,1 jam · shindo-life 27,7 · blox-fruits 16,8 ·
          // tr-legacy 15,7. Karena umur badge diambil dari yang paling tua
          // antara stempel ini dan waktu kita menemukannya, selisih itu
          // menghapus badge BARU dari kode yang benar-benar baru: Type Soul
          // "BalanceStage" terhitung 28,8 jam pada hari ia muncul. Sitemap kini
          // cuma cadangan bila stempel halaman tak terbaca.
          const cek = Number(r.meta?.lastChecked) || lm;
          if (cek > 0) for (const c of [...(r.active ?? []), ...(r.archive ?? [])]) if (c.srcNew) c.srcNewAt = cek;
          denAt = Math.max(lm, Date.now());
          denTarik++;
          hasilPerGame.set(id, "Den ditarik OK");
        }
      } catch (e) {
        // Kegagalan tarik SENGAJA tak menggagalkan game (sumber lain masih bisa
        // menutup), tapi sejak 7 Agu 2026 ia tak lagi diam: stempel yang tak maju
        // karena tarikan gagal terlihat identik dengan stempel yang tak maju
        // karena gerbang, dan bedanya itu yang menghabiskan waktu paling lama.
        if (p.name === "Roblox Den") hasilPerGame.set(id, "Den GAGAL: " + String(e.message).slice(0, 40));
        if (p.name === "RoCodes.gg") roGagalAt = Date.now();
        // Halaman Den terbaca dan menyatakan "tak ada kode": itu tetap sebuah pengecekan. Dulu
        // dihitung gagal, jadi jam cek Anime Pixel Legends (1 juta pemain) & Native Southerner
        // macet di 16 Des. Hanya stempelnya yang maju; nasib kodenya tetap aturan lama.
        if (p.name === "Roblox Den" && e.kosong) { denAt = Date.now(); denKosong = true; hasilPerGame.set(id, "Den ditarik OK (tak ada kode)"); }
      }
    }
    // RoCodes & Den menunjuk game berbeda? Yang tersimpan dan dibenarkan placeId Den bertahan, dan
    // halaman RoCodes-nya (milik game lain) tak dipakai: kode, nama, maupun metanya.
    // Game dari jalur calon-ramai: ID-nya dari Roblox sendiri, jadi halaman RoCodes/Den bernama sama yang
    // menunjuk game lain ditolak sejak run pertama.
    const ramaiLama = prevGamesMap[id]?.tanpaPrimer ? prevGamesMap[id] : null;
    const pasti = ramaiLama ?? (entry.calon ? { universeId: entry.universeId, placeId: entry.placeId, rootPlaceId: entry.placeId } : null);
    let { uid: uidTerpilih, roLain } = await pilihUniverse({ uidRo: rocodesMeta?.universeId, uidEntri: entry.universeId, lama: prevGamesMap[id] ?? pasti, placeDen: denMeta?.placeId, resolveUniverse });
    // Kodenya sama dengan Den = game yang sama, hanya pindah ID → halamannya tetap dipakai.
    if (roLain && halamanSama(perSource.find((p) => p.name === "RoCodes.gg"), perSource.find((p) => p.name === "Roblox Den"))) roLain = null;
    if (roLain) {
      if (rocodesMeta) console.log(`  [${id}] universeId ${uidTerpilih} dipertahankan (cocok dg placeId Den); RoCodes menunjuk game lain ${roLain} → diabaikan`);
      rocodesMeta = null;
      const i = perSource.findIndex((p) => p.name === "RoCodes.gg");
      if (i >= 0) perSource.splice(i, 1);
    }
    // Kebalikannya: halaman DEN yang milik game lain (lihat periksaDen).
    let denLain = denMeta ? null : prevGamesMap[id]?.denLain ?? null;
    if (denMeta && uidTerpilih) {
      const cabut = (nama) => { const i = perSource.findIndex((p) => p.name === nama); return i >= 0 ? perSource.splice(i, 1)[0] : null; };
      const cari = (nama) => perSource.find((p) => p.name === nama);
      const d = await periksaDen({
        uid: uidTerpilih, uidRo: pasti?.universeId ?? rocodesMeta?.universeId ?? uidRo[entry.rocodesSlug]?.uid, lama: prevGamesMap[id], placeDen: denMeta.placeId, resolveUniverse,
        sama: () => halamanSama(cari("RoCodes.gg"), cari("Roblox Den")), pemain: async (u) => (await fetchPlayers(u, { coba: 2 })).hasil,
      });
      if (d.uid !== Number(uidTerpilih)) {
        console.log(`  [${id}] kodenya milik ${d.uid} (halaman Den), bukan ${uidTerpilih} → identitas diganti`);
        uidTerpilih = d.uid;
        if (d.roLain) { roLain = d.roLain; rocodesMeta = null; cabut("RoCodes.gg"); kodeNyasar.set(id, "RoCodes.gg"); }
      } else if (d.denLain) {
        denLain = d.denLain;
        if (prevGamesMap[id]?.denLain !== denLain) kodeNyasar.set(id, "Roblox Den");
        // Den menautkan halaman game yang bernama sama → yang placeId-nya milik game ini dipakai.
        const saudara = denMeta.saudara ?? [];
        cabut("Roblox Den"); denMeta = null;
        for (const slug of saudara) {
          const r = await fetchRobloxDen(slug).catch(() => null);
          if (!r?.meta?.placeId || Number(await resolveUniverse(r.meta.placeId)) !== Number(uidTerpilih)) continue;
          perSource.push({ name: "Roblox Den", url: `https://robloxden.com/game-codes/${slug}`, active: r.active, archive: r.archive });
          catatSeksi(memoSeksi, id, "Roblox Den", r, Date.now());
          entry.denSlug = slug; denMeta = r.meta; denLain = null;
          break;
        }
        console.log(`  [${id}] halaman Den milik game lain ${d.denLain} → ${denLain ? "diabaikan" : `pindah ke ${entry.denSlug}`}`);
      }
    }
    const edSaja = perSource.length === 0 && !!pasti;
    // Halaman RoCodes/Den pertama untuk game dari jalur itu: isinya katalog lama, bukan kode yang baru rilis.
    if (!edSaja && ramaiLama) sumberBaru.add(id);
    const resmi = kodeDeveloper(id, uidTerpilih);
    const beebom = artikel ? artikel.get(id) ?? null : prevGamesMap[id]?.beebom ?? null; // null = tak ada artikel yang terbukti milik game ini
    if (perSource.length === 0 && !edSaja) { if (!denKosong) hasilPerGame.set(id, "keluar dini: tak ada sumber"); return { id, ok: false, ...(denKosong ? { denAt } : {}) }; }

    const { active, archive } = mergeCodes(perSource);
    if (active.length === 0 && archive.length === 0 && !edSaja) { if (!denKosong) hasilPerGame.set(id, "keluar dini: nol kode"); return { id, ok: false, ...(denKosong ? { denAt } : {}) }; }

    // Verifikasi identitas untuk token-match longgar (needsVerify): universeId yg
    // DILAPORKAN sumber harus == universeId API Roblox. Buang false-positive game
    // beda-mirip (mis. "Mansion Tycoon" → "sea-mansion-tycoon"). Match exact/
    // homepage/seed/prev tak lewat sini (identitasnya sudah pasti).
    if (entry.needsVerify) {
      let srcUid = Number(rocodesMeta?.universeId) || 0;
      if (!srcUid && denMeta?.placeId) srcUid = Number(await resolveUniverse(denMeta.placeId)) || 0;
      if (!srcUid || srcUid !== Number(entry.universeId)) return { id, ok: false };
    }

    // RoCodes kerap menambahkan awalan "Roblox " untuk SEO ("Roblox Knockout
    // Codes") padahal nama game aslinya bukan itu — situs kita memakai nama asli
    // (lihat kebijakan penamaan; "Roblox" hanya ditambahkan di judul video/SEO).
    // Awalan dibuang hanya bila ADA BUKTI, bukan asumsi:
    //   (a) Roblox Den menyebut nama tanpa awalan itu, ATAU
    //   (b) nama resmi dari API Roblox (rawName, tersimpan dari run sebelumnya)
    //       tak memuat kata "Roblox" sama sekali.
    // Game yang memang bernama "Roblox ..." tak tersentuh karena kedua bukti itu
    // akan gagal.
    //
    // rapikanNama (src/nama-roblox.mjs) diterapkan ke nama TERPILIH, bukan mengganti sumbernya. Diukur pada 429
    // game: nama dari RoCodes/Den ternyata SUDAH bersih — cuma 1 yang bocor
    // ("Shindo Life (Shinobi Life 2)"). Sebaliknya, mengganti sumber ke nama
    // resmi Roblox mengubah 114 nama dan mengimpor penjejalan kata kunci milik
    // developer ("Driving Empire Car Racing RP", "Berry Avenue RP") — lebih
    // konsisten tapi lebih buruk dibaca. Jadi yang dibetulkan bentuknya, bukan
    // sumbernya.
    const buangAwalanRoblox = (n) => {
      if (!n || !/^roblox\s+/i.test(n)) return n;
      const tanpa = n.replace(/^roblox\s+/i, "").trim();
      if (!tanpa) return n;
      if (denMeta?.name && denMeta.name.trim().toLowerCase() === tanpa.toLowerCase()) return tanpa;
      const resmi = prevGamesMap[id]?.rawName;
      if (resmi && !/roblox/i.test(resmi)) return tanpa;
      return n;
    };
    // NAMA: RoCodes dulu, lalu Den. TAPI sejak RoCodes digerbangi, pada run yang
    // RoCodes-nya dilewati `rocodesMeta` null — dan tanpa penjaga, namanya jatuh
    // ke Den lalu BERUBAH-UBAH tiap jam tergantung sumber mana yang kebetulan
    // ditarik. Kejadian 4 Agu 2026: "Shindo Life" (RoCodes) berganti jadi
    // "Shindo Life (Shinobi Life 2)" (Den), dan itu memutus pemetaan playlist
    // sehingga tombol YouTube hilang dari halaman game.
    //
    // `nameSrc` mencatat sumber nama yang sedang dipakai: kalau sumber itu tak
    // ditarik run ini, nama sebelumnya DIPERTAHANKAN alih-alih diganti sumber
    // lain. Pola sama dengan pilihHowTo.
    const namaRo = buangAwalanRoblox(rocodesMeta?.name);
    const namaDen = denMeta?.name;
    const prevNama = prevGamesMap[id]?.name, prevNamaSrc = prevGamesMap[id]?.nameSrc;
    let name, nameSrc = null;
    if (ROBLOX_NAME_OVERRIDE[id]) { name = ROBLOX_NAME_OVERRIDE[id]; nameSrc = "override"; }
    else if (entry.seed) { name = entry.name; nameSrc = "seed"; }
    else if (namaRo) { name = namaRo; nameSrc = "rocodes"; }
    else if (prevNamaSrc === "rocodes" && prevNama) { name = prevNama; nameSrc = "rocodes"; } // RoCodes cuma tak ditarik run ini
    else if (namaDen) { name = namaDen; nameSrc = "den"; }
    else { name = prevNama || entry.name; nameSrc = prevNamaSrc ?? null; }
    if (nameSrc !== "override") name = rapikanNama(name); // override manual dihormati apa adanya
    // Nama yang berubah-ubah itu mahal: memutus pemetaan playlist, mengubah judul
    // video, dan bikin penonton ragu apakah ini game yang sama. Sebelumnya
    // perubahan nama terjadi TANPA jejak — ketahuan hanya karena user melihat
    // tombol YouTube hilang. Sekarang tiap perubahan dicatat, jadi kalau sebuah
    // game bolak-balik namanya, itu terlihat di log tanpa perlu beruntung.
    if (prevNama && prevNama !== name) namaBerubah.push(`${id}: "${prevNama}" → "${name}" [${nameSrc}]`);
    const slugRo = entry.rocodesSlug;
    const slugDen = entry.denSlug;

    // Cross-check editorial (5 situs) dg slug terbaik.
    // Cross-check editorial hanya utk game populer (bounded load); long-tail
    // tetap tampil kodenya (dari primer), badge Verified nyusul saat naik populer.
    let xset = new Set();
    let xExpired = new Set();
    let bySite = [];
    let xJalan = false;
    let xHasil = null; // hasil editorial yang disimpan (lihat X_BERLAKU_MS)
    let langkahBeebom = [], beebomDibaca = false;
    let matiKetat = []; // daftar expired hasil baca ketat, hanya untuk kode editorial (Beebom menulisnya tanpa tebal)
    if (perluCrossCheck(id, entry)) {
      let ketat;
      ({ set: xset, bySite, expiredSet: xExpired, ketat } = await crossCheckActive(slugRo || slugDen));
      xJalan = true;
      if (edSaja && !beebom) ketat = ketat.filter((s) => s.name !== "Beebom");
      matiKetat = ketat.flatMap((s) => s.mati);
      const halamanBeebom = ketat.find((s) => s.name === "Beebom");
      beebomDibaca = !!halamanBeebom;
      langkahBeebom = halamanBeebom?.langkah ?? [];
      // Calon kode editorial disaring dengan yang sudah kita kenal, supaya yang tersimpan cuma segelintir.
      const primer = [...active, ...archive].flatMap((c) => [c.code, c.altCode]).filter(Boolean);
      const e = kodeEditorialAktif({ calon: (edSaja ? calonEditorial(ketat, [], { utama: "Beebom" }) : calonEditorial(ketat, [...primer, ...(arsipKode[id] ?? [])])), primer: [...primer, ...(tercatat[id] ?? [])], arsip: arsipKode[id] })
        .map(({ code, reward, sources, sourceUrls }) => ({ code, reward, sources, sourceUrls }));
      const h = hadiahEditorial(ketat, primer, [...active, ...archive].filter((c) => !isGeneric(c.reward)).map((c) => c.code));
      xHasil = { at: Date.now(), s: bySite.map((b) => [b.name, [...b.set], b.url]), x: [...xExpired], ...(e.length ? { e } : {}), ...(Object.keys(h).length ? { h } : {}) };
    } else {
      // Tak dicek run ini → pakai hasil terakhir selama masih berlaku.
      const lama = prevGamesMap[id]?.xHasil;
      if (lama?.at && Date.now() - lama.at < X_BERLAKU_MS) {
        const s = situsMasihDibaca(lama.s); // hasil simpanan situs yang sudah dilepas dibuang
        bySite = s.map(([name, kode]) => ({ name, set: new Set(kode) }));
        xset = new Set(bySite.flatMap((b) => [...b.set]));
        xExpired = new Set(lama.x ?? []);
        xHasil = { ...lama, s };
      }
    }
    // Vonis expired dari levelupplay — dibaca dari memo, nol tembakan jaringan.
    // Disuntik ke jalur editorial yang SUDAH ADA, jadi aturan expiry-nya tak
    // berubah sedikit pun: `olehEditorial` tetap mensyaratkan tak ada editorial
    // lain yang bilang aktif, dan kode fresh tetap dilindungi grace.
    // Hanya vonis expired yang dipakai — daftar aktif mereka sengaja diabaikan
    // (untuk Knockout mereka bilang 31 aktif / 2 expired vs Den 5 / 36).
    // Dicocokkan lewat BEBERAPA slug: slug situs kita, id internal, lalu slug
    // kedua sumber primer. Slug levelupplay kadang berbeda dari ketiganya
    // ("sol-s-rng" vs "sols-rng"), dan normSlug membuang semua tanda hubung
    // sehingga variasi itu tak lagi jadi soal.
    const luSet = [robloxSlug(id), id, slugRo, slugDen]
      .filter(Boolean)
      .map((x) => luExpired.get(normSlug(x)))
      .find((x) => x?.size);
    if (luSet?.size) {
      // Salinan baru, bukan menambah ke set lama: set itu bisa milik xHasil yang
      // disimpan, dan vonis levelupplay tak boleh ikut tersimpan sebagai editorial.
      xExpired = new Set([...xExpired, ...luSet]);
      // TIDAK menandai xJalan (audit masalah 3): dulu kecocokan levelupplay ikut
      // menstempel xAt, jadi 60 game kecil yang dikenal levelupplay tak pernah
      // masuk antrean cross-check editorial harian.
    }

    // KODE YANG HANYA ADA DI SITUS EDITORIAL ikut diproses seperti kode lain, dengan tanda CEK DULU sejak
    // awal: jam ragunya berjalan, jadi cek-mandek mengarsipkannya sesudah 7 hari (kode-editorial.mjs).
    const vonisEditorial = new Set([...xExpired, ...matiKetat, ...(discordMati[id] ?? [])].map(kunciKode));
    const primerKode = [...active, ...archive].flatMap((c) => [c.code, c.altCode]).filter(Boolean);
    for (const c of kodeEditorialAktif({ calon: xHasil?.e, lama: editorialLama[id], primer: [...primerKode, ...(tercatat[id] ?? [])], arsip: arsipKode[id], resmi })) {
      // Divonis expired oleh satu situs saja, atau oleh developernya di Discord: calon baru tak ditampilkan, yang sudah tampil diarsipkan.
      if (vonisEditorial.has(kunciKode(c.code)) && !(editorialLama[id] ?? []).some((l) => l.code === c.code)) continue;
      active.push(c);
    }
    if (edSaja && !active.length && !resmi.length && !ramaiLama) return { id, ok: false }; // belum ada satu pun kode yang layak
    // Sumber utama tak merinci hadiahnya → pakai rincian artikel editorial yang sudah dibaca (hadiahEditorial).
    if (xHasil?.h) for (const c of active) if (isGeneric(c.reward)) c.reward = xHasil.h[kunciKode(c.code)] ?? c.reward;

    // universeId: RoCodes → placeId Den (resolve) → discovery. Normalisasi ke
    // Number (sumber kadang string) → dedup & fetchPlayers konsisten.
    // Sudah dipilih tepat sesudah penarikan (pilihUniverse, di atas).
    let universeId = uidTerpilih;

    // PERBAIKAN IDENTITAS: universeId yang ADA pun bisa SALAH, dan gejalanya
    // diam — jumlah pemain 0 selamanya. Kejadian 4 Agu 2026: Anime Astral
    // Simulator tersimpan sebagai universe 9797806474 = "[DUNGEON🔥] Simulador de
    // Astral de Anime", kloning berbahasa Portugis yang sudah mati (0 pemain),
    // padahal kodenya berasal dari game Inggris yang hidup (10502841145, 22 ribu
    // pemain). Akibatnya bukan kosmetik: players 0 < ambang 2.000, jadi game
    // dengan 132 kode aktif itu TAK PERNAH dibuatkan video.
    //
    // Dulu placeId Den hanya dipakai bila universeId KOSONG, jadi identitas yang
    // salah dari RoCodes tak pernah terkoreksi. Sekarang: kalau run sebelumnya
    // melaporkan 0 pemain DAN placeId Den menunjuk universe LAIN, ambil yang dari
    // Den — placeId adalah identitas halaman yang kodenya benar-benar kita pakai.
    // Game yang memang sepi resolve ke universe yang sama → tak berubah.
    if (universeId && !(prevGamesMap[id]?.players > 0) && denMeta?.placeId) {
      const uidDen = Number(await resolveUniverse(denMeta.placeId)) || 0;
      if (uidDen && uidDen !== universeId) {
        console.log(`  [${id}] universeId dikoreksi ${universeId} → ${uidDen} (dari placeId Den; uid lama 0 pemain)`);
        universeId = uidDen;
      }
    }

    // Keputusan EXPIRED (akurasi > kelengkapan; arsip non-destruktif jadi risiko
    // over-expire kecil). Kode aktif dipindah ke arsip bila:
    //  (a) endsAt sudah lewat → definitif, tanpa grace.
    //  (b) ≥1 PRIMER tandai expired, ATAU editorial tandai expired (& tak ada
    //      editorial lain bilang aktif) → arsip, KECUALI kode masih FRESH (≤48j):
    //      grace agar sumber yang telat update tak membunuh kode baru.
    const nowMs = Date.now();
    const GRACE_MS = 48 * 3600 * 1000;
    // Kode TUA (tgl rilis > ~6 bln) yg belum diverifikasi → tandai CHECK "cek
    // dulu" (BUKAN expire): kemungkinan basi walau sumber lambat (mis. RoCodes)
    // masih daftarin aktif. Non-destruktif; verified selalu menang.
    const AGE_CHECK_MS = 180 * 24 * 3600 * 1000;
    // Ambang "keraguan mandek": berapa lama sebuah kode boleh berdiri dengan
    // badge CEK DULU tanpa ada satu pun sumber yang mengonfirmasinya. Yang
    // dinilai BUKAN usia kodenya, melainkan usia keraguannya.
    const CHECK_STALE_MS = Number(process.env.CHECK_STALE_DAYS || 7) * 24 * 3600 * 1000;
    const primExpired = new Set(archive.map((c) => c.code.toLowerCase()));
    // Vonis expired juga dicocokkan lewat bentuk INTI kode — perintah chat yang
    // ikut terbawa sumber dilucuti dulu. Tanpa ini, "!redeem 15klikes" (RoCodes)
    // dan "15klikes" (Den) terbaca sebagai dua kode, sehingga vonis Den tak
    // pernah menyentuh versi RoCodes-nya dan kode mati terpampang aktif.
    //
    // Bentuk inti hanya dipakai kalau KEDUA bentuk benar-benar ada di game ini —
    // itu buktinya mereka satu kode yang dieja beda, bukan dua kode berbeda.
    // Syarat itu penting: 514 kode ber-"!" di katalog berdiri sendiri tanpa
    // kembaran, dan pada game-game itu tanda seru memang bagian kodenya.
    const semuaEjaan = new Set([...active, ...archive].map((c) => String(c.code).toLowerCase()));
    const intiExpired = new Set();
    for (const c of archive) {
      const inti = kodeInti(c.code).toLowerCase();
      if (inti && inti !== c.code.toLowerCase() && semuaEjaan.has(inti)) intiExpired.add(inti);
    }
    for (const c of active) {
      const inti = kodeInti(c.code).toLowerCase();
      if (inti && inti !== c.code.toLowerCase() && primExpired.has(inti)) intiExpired.add(String(c.code).toLowerCase());
    }
    // SIAPA yang menyatakannya expired. Tanpa ini, kode yang RoCodes daftarkan
    // aktif tapi Den nyatakan mati diarsipkan memakai `c` dari daftar AKTIF —
    // sehingga entri arsipnya bersumber "RoCodes.gg" saja, dan fakta bahwa DEN
    // yang memvonis hilang. Itulah yang membuat carry-forward melingkar: 245
    // dari 294 arsip Clover Retribution tercatat milik RoCodes, jadi saat
    // halaman Den dilewati, `denPunya` merekonstruksi Den sebagai TAK PUNYA
    // vonis apa pun atas mereka, dan 994 kode mati hidup kembali (7 Agu 2026).
    const arsipSumber = new Map(archive.map((c) => [c.code.toLowerCase(), c.sources ?? [c.source]]));
    // DIAMNYA DEN sebagai bukti — hanya sah kalau Den memang membaca game ini
    // run ini. Kalau Den tak punya halamannya (24 dari 516 game), diamnya tak
    // berarti apa-apa dan aturan di bawah tak boleh menyala.
    const denBicara = perSource.some((p) => p.name === "Roblox Den");
    const denKenal = new Set(
      perSource.filter((p) => p.name === "Roblox Den")
        .flatMap((p) => [...(p.active ?? []), ...(p.archive ?? [])])
        .map((c) => String(c.code).toLowerCase()),
    );
    // Kode AKTIF Den apa adanya, untuk mengenali kode yang Den tulis SINGKAT:
    // RoCodes "Update60Part4", Den "Update60P4" (Anime Eternal, 16 Des 2026).
    // Tanpa ini Den dianggap diam soal "Update60Part4", aturan sepi-den di
    // bawah mengarsipkannya tiap jam, dan kode yang developer tulis di
    // deskripsi resminya tampil sebagai kode mati.
    const denAktif = perSource.filter((p) => p.name === "Roblox Den").flatMap((p) => p.active ?? []).map((c) => String(c.code));
    // mk() merakit objek kode final dengan daftar field EKSPLISIT — apa pun yang
    // dihitung mergeCodes tapi tak disebut di sini akan hilang tanpa jejak.
    // Terjadi pada `altCode` 5 Agu 2026: merge-nya benar, tapi 0 dari 5.929 kode
    // membawanya sampai ke data. Kalau menambah field baru di mergeCodes,
    // TAMBAHKAN JUGA DI SINI.
    const mk = (c, extra) => ({ game: id, gameName: name, source: c.sources[0], sources: c.sources, sourceUrls: c.sourceUrls, code: c.code, ...(c.altCode ? { altCode: c.altCode } : {}), reward: c.reward, ...(c.syarat ? { syarat: c.syarat } : {}), date: c.date, ...(c.denSejak ? { denSejak: c.denSejak } : {}), ...(c.srcNew ? { srcNew: true } : {}), ...(c.srcNewAt > 0 ? { srcNewAt: c.srcNewAt } : {}), ...(c.editorial ? { editorial: true, bulk: true } : {}), ...extra });

    const fActive = [];
    const archFromActive = [];
    let nVer = 0;
    for (const c of active) {
      const key = c.code.toLowerCase();
      const endsMs = c.endsAt ? Date.parse(c.endsAt) : 0;
      const endsPassed = endsMs > 0 && endsMs < nowMs;
      const dateMs = c.date ? Date.parse(c.date) : 0;
      const isFresh = dateMs > 0 && nowMs - dateMs <= GRACE_MS;
      const edConfirm = xset.has(key) ? 1 : 0;
      const verified = !c.editorial && c.sources.length + edConfirm >= 2; // >=2 sumber sepakat
      // Umur = TANGGAL RILIS dari sumber, dan hanya itu (keputusan pemilik situs
      // 16 Des 2026). Dulu kode tanpa tanggal — praktis semua kode Den — memakai
      // "sejak kita pertama menyimpannya" sebagai gantinya. Itu mengukur berapa
      // lama PIPELINE kita membawa kodenya, bukan umur kodenya: karena pipeline
      // baru jalan sejak Jul 2026, ±1.190 kode AKTIF akan serentak jadi CEK
      // DULU per 1 Feb 2027 dan ±4.740 per Jun 2027, lalu diarsip 7 hari
      // kemudian. Umur tak diketahui bukan berarti diketahui tua (prinsip yang
      // sama dipakai sepi-den); kalau kodenya bermasalah, Den sendiri yang
      // menandainya CHECK atau expired. Uji lapangan 7 Agu 2026 juga menemukan
      // 20 dari 23 kode tua masih hidup.
      const oldUnverified = dateMs > 0 && nowMs - dateMs > AGE_CHECK_MS;
      // Badge "CEK DULU": sumber menandai CHECK, atau kode tua (>6 bln) yg tak
      // terverifikasi. Dihitung SEBELUM keputusan expiry karena ikut jadi bahan
      // pertimbangannya (lihat konflikRagu).
      // ── LIMA JALUR KERAGUAN (badge CEK DULU) ─────────────────────────────
      // Disepakati 6 Agu 2026. Prinsipnya: KEKUATAN REAKSI SEPADAN DENGAN
      // OTORITAS SUMBERNYA. RoCodes & Den situs kode khusus dengan umpan balik
      // pembaca (tombol Works/Doesn't work) → vonis matinya MENGARSIPKAN.
      // Situs editorial content farm dengan jadwal redaksi sendiri → vonis
      // matinya hanya MERAGUKAN. Terukur: untuk Knockout, levelupplay bilang 31
      // aktif / 2 expired sementara Den 5 aktif / 36 expired.
      //
      //  1. Den menandai CHECK — satu-satunya primer yang punya status itu
      //  2. cuma satu suara & umur >180 hari (umur = TANGGAL RILIS sumber, sejak
      //     16 Des 2026; kode tanpa tanggal tak kena) — "setahun kami bawa, tak satu pun
      //     sumber kedua mengonfirmasi" adalah bukti yang setara
      //  3. dibantah editorial yang menyatakannya expired — BARU. Sebelumnya
      //     ini langsung MENGARSIPKAN (451 kode, 2,4% arsip); satu suara
      //     sekunder tak sepadan untuk membunuh kode yang primer masih nyatakan
      //     hidup, tapi sepadan untuk memperingatkan.
      //  4. pernah diarsipkan lalu bangkit — BARU. "Pernah mati" itu informasi,
      //     dan Den terbukti membolak-balik vonisnya (IDONTGETPAID, TY41KLIKES,
      //     BONUS_SHELLS pada 6 Agu 2026). Sebelumnya kode bangkit kembali tanpa
      //     jejak apa pun.
      //  (5. perselisihan antar-primer SENGAJA tak di sini — itu mengarsipkan,
      //      lihat olehPrimer. Keduanya sumber sekelas.)
      const pernahMatiPrimer = arsipPrimer.has(`${id}:${key}`);
      const raguEditorial = xExpired.has(key) && !xset.has(key);
      const check = c.check === true || (!verified && oldUnverified) || raguEditorial || pernahMatiPrimer;
      // KEBANGKITAN OLEH KERAGUAN — ditolak.
      //
      // Kode yang sudah kita arsipkan atas vonis primer bisa muncul lagi di
      // daftar aktif sumber, dan pipeline dengan patuh menghidupkannya kembali.
      // Itu benar kalau sumbernya mendaftarkannya dengan yakin. Yang salah:
      // menghidupkannya saat satu-satunya sinyal adalah CHECK — dan tooltip Den
      // sendiri menerangkan CHECK sebagai "This code has likely expired but
      // other sources are reporting it as active". Jadi kode mati dihidupkan
      // memakai sinyal yang isinya justru menyatakan kode itu mati.
      //
      // Terjadi 6 Agu 2026 pada Volleyball Legends: BONUS_SHELLS dan
      // DELAY_LEGENDS terarsip `primer` belasan run berturut-turut, lalu di run
      // 07:00 kembali AKTIF/check — sementara halaman Den saat itu juga tetap
      // memajang keduanya EXPIRED.
      //
      // `check` di sini berarti SEMUA sumber ragu (lihat mergeCodes: keraguan
      // batal begitu ada satu sumber mendaftarkannya tanpa ragu). Jadi syarat ini
      // tak pernah menahan kode yang benar-benar dihidupkan lagi oleh sumber mana
      // pun — ia hanya menolak kebangkitan yang tak punya satu pun suara yakin.
      // ── EMPAT ATURAN ARSIP ───────────────────────────────────────────────
      // Dari enam jadi empat. Yang dibuang: `editorial` sebagai arsip LANGSUNG
      // (turun jadi keraguan — lihat jalur 3 di atas), `editorial-konflik`
      // (redundan begitu bantahan editorial jadi keraguan), dan `usia` >365 hari
      // — yang terakhir ternyata BUKAN aturan melainkan LABEL: kode ber-check
      // yang lewat ambang mandek selalu memenuhinya lebih dulu, dan `usia` cuma
      // menyalip namanya saat umur kodenya kebetulan >365 hari.
      //
      // Ringkasnya: PRIMER MEMBUNUH · SEKUNDER MERAGUKAN · KERAGUAN MATI 7 HARI.

      // Kembali ke daftar aktif dengan sinyal RAGU saja tak menghidupkan kode
      // yang sudah kita vonis mati: tooltip Den sendiri menerangkan CHECK
      // sebagai "this code has likely expired". Kalau ia kembali lewat
      // pendaftaran YAKIN, kodenya hidup lagi — tapi tetap membawa badge CEK
      // DULU lewat `pernahMatiPrimer` di atas, karena "pernah mati" itu
      // informasi yang pembaca berhak tahu.
      // KEBANGKITAN DIKUNCI PENUH — diperketat 7 Agu 2026 setelah 994 kode mati
      // hidup lagi dalam SATU run.
      //
      // Syarat lamanya `c.check === true && pernahMatiPrimer`: kebangkitan hanya
      // ditolak kalau SEMUA sumber ragu. Itu bertumpu pada asumsi bahwa sumber
      // yang mendaftarkan kode "dengan yakin" memang sedang menyatakan sesuatu.
      // Asumsi itu runtuh: RoCodes.gg memindahkan hampir seluruh katalog
      // expired-nya kembali ke daftar aktif — Clover Retribution dari 245 arsip
      // jadi 7, Heavyweight Fishing 73 jadi 1, Race Clicker 57 jadi 1. Semuanya
      // "yakin", semuanya salah. Uji lapangan hari itu memastikan arahnya:
      // Brainblast a Lucky Block, tiga kode berbadge ACTIVE dari RoCodes, tiga-
      // tiganya ditolak game.
      //
      // Den masih menyatakan kode-kode itu mati, tapi vonisnya tak sampai:
      // halaman Den dilewati run itu, dan carry-forward `denPunya` direkonstruksi
      // dari KELUARAN KITA SENDIRI (disaring field `sources`), sehingga hanya 49
      // dari 294 arsip Clover terhitung "milik Den". Selama carry-forward masih
      // melingkar begitu, `primExpired` tak bisa diandalkan menahan gelombang.
      //
      // Maka aturannya sekarang searah: sekali sumber primer menyatakan sebuah
      // kode mati, ia TETAP mati. Sumber boleh berubah pikiran; kita tidak.
      //
      // Satu-satunya jalan keluar adalah UJI LAPANGAN — user memasukkan kodenya
      // ke dalam game dan mencatat "hidup". Itu disengaja: kebangkitan sejati
      // (developer menyalakan lagi kode lama) memang terjadi, tapi yang boleh
      // memutuskannya adalah bukti langsung, bukan agregator yang barusan
      // membuktikan diri tak bisa dipegang.
      const bangkitPrimer = pernahMatiPrimer && !ujiHidup.has(`${id}:${key}`);
      const olehPrimer = primExpired.has(key) || intiExpired.has(key) || bangkitPrimer;
      // RoCodes SENDIRIAN DAN SUDAH TUA → dianggap mati (keputusan user 7 Agu
      // 2026, setelah regresi RoCodes memindahkan katalog expired-nya kembali ke
      // daftar aktif).
      //
      // Dasarnya bukan "RoCodes buruk", melainkan bahwa DIAMNYA DEN atas kode
      // berumur sebulan itu bermakna. Den membaca game ini (syarat `denBicara`,
      // kalau tidak aturan ini tak menyala) dan sepanjang bulan itu tak pernah
      // mencatat kodenya — bahkan di arsipnya. Kode yang benar-benar pernah
      // terbit hampir selalu terekam salah satu daftar Den.
      //
      // Sengaja mensyaratkan TANGGAL: `date` adalah tanggal rilis sumber, dan
      // kode tanpa tanggal umurnya tak diketahui — bukan diketahui-tua. Diukur
      // saat dipasang: 1.071 kode kena, nol di antaranya terbukti hidup lewat
      // uji lapangan, dan nol kode tanpa tanggal ikut terseret.
      //
      // Uji lapangan tetap mengalahkan aturan ini, seperti semua aturan sumber.
      const UMUR_SEPI_MS = Number(process.env.SEPI_DEN_HARI || 30) * 24 * 3600 * 1000;
      const lahirMs = Date.parse(c.date ?? "") || 0;
      //
      // Den yang mencatat kode ini dalam bentuk SINGKATAN di daftar aktifnya
      // (kodeMirip: angka sama persis, kata dipendekkan: Part4 → P4) TIDAK
      // diam — kodenya hidup, cuma dieja lain, jadi aturan ini tak menyala dan
      // kedua ejaan tetap tampil. Singkatan di daftar EXPIRED Den sengaja tak
      // dihitung: Den sedang memvonis ejaan itu mati, bukan membelanya. Beda
      // tanda baca saja (MiniLuck vs !MiniLuck) juga tak dihitung: kartu ejaan
      // Den sudah mewakilinya di halaman. Diukur 16 Des 2026: 8 kode kena
      // (tanda baca 40, tak diubah).
      const sepiDen =
        denBicara && !denKenal.has(key) && !kodeMirip(c.code, denAktif) &&
        (c.sources ?? []).includes("RoCodes.gg") && !(c.sources ?? []).includes("Roblox Den") &&
        lahirMs > 0 && nowMs - lahirMs >= UMUR_SEPI_MS &&
        !ujiHidup.has(`${id}:${key}`);
      // KERAGUAN YANG MANDEK: ditandai ragu dan tak satu pun sumber
      // mengonfirmasinya setelah CHECK_STALE_MS — 7 hari (keputusan user 6 Agu
      // 2026, sebelumnya 14). Alasannya: kodenya sudah diragukan sejak awal,
      // menahannya lebih lama cuma menumpuk. Diukur 3 Agu 2026: dari 1.537 kode
      // ber-CEK DULU sepanjang sejarah, hanya 88 yang pernah lepas dari status
      // itu — menunggu lebih lama praktis tak mengubah apa pun.
      // Arsip TIDAK menghapus: kodenya tetap terlihat pembaca di tab arsip.
      // checkAt = kapan keraguan ini MULAI. Diwarisi dari run sebelumnya; kalau
      // kode baru diragukan run ini, jamnya sekarang — jadi tenggang 7 harinya
      // benar-benar 7 hari sejak diragukan, bukan sejak kodenya terbit.
      const checkAt = check ? (prevCheckAt.get(`${id}:${key}`) || nowMs) : 0;
      //
      // DUA PRIMER TAK PERNAH DIARSIP OLEH KERAGUAN (keputusan pemilik situs
      // 16 Des 2026). Kode yang dicatat RoCodes DAN Den bisa ber-CEK DULU hanya
      // karena satu situs sekunder (diukur: 61 dari 65, nyaris semua dari
      // levelupplay). Prinsipnya "sekunder meraguKAN, tak membunuh" — maka kode
      // itu tetap aktif dengan badge CEK DULU sampai salah satu primer sendiri
      // memvonisnya. Uji lapangan "hidup" juga membebaskan kode dari jalur ini.
      const duaPrimer = (c.sources ?? []).includes("RoCodes.gg") && (c.sources ?? []).includes("Roblox Den");
      const bebasRagu = duaPrimer || ujiHidup.has(`${id}:${key}`);
      const mandek = check && !c.perm && !bebasRagu && checkAt > 0 && nowMs - checkAt > CHECK_STALE_MS;
      // KUNCI CEK-MANDEK. Dulu kode yang diarsip `cek-mandek` hidup lagi sejam
      // kemudian: Den masih mendaftarkannya (dengan CHECK), kodenya masuk daftar
      // aktif, entri arsipnya terhapus, dan `checkAt` mulai dari nol karena hanya
      // diwarisi dari daftar aktif. Hasilnya putaran abadi — 7 hari aktif, satu
      // run di arsip (Blue Lock HAPPYHALLOWEEN2: diarsip 13 Des 19:03, aktif
      // lagi 20:03) — dan 4.297 kode CEK DULU tak pernah pensiun, padahal uji
      // lapangan menemukan 22 dari 22 kode CEK DULU mati.
      // Kini kode yang sudah diarsip cek-mandek TETAP di arsip selama ia kembali
      // dengan keraguan. Begitu ada sumber yang mendaftarkannya dengan yakin
      // (keraguan dicabut, `check` false) ia hidup lagi secara wajar.
      const kunciMandek = arsipMandek.has(`${id}:${key}`) && check && !bebasRagu;

      // GRACE 48 JAM TIDAK MELINDUNGI DARI VONIS PRIMER (keputusan user).
      // Grace ada untuk melindungi kode yang baru terbit dari sumber yang BELUM
      // MENYUSUL — sedangkan vonis "expired" yang eksplisit justru bentuk
      // menyusul, bukan tertinggal. Memakainya di situ berarti menahan vonis
      // yang sudah tiba. endsAt menembus grace sejak awal dengan alasan lebih
      // kuat lagi: kodenya sendiri yang menyatakan batas waktunya.
      // UJI LAPANGAN MENANG ATAS SEMUANYA — termasuk grace 48 jam dan kesepakatan
      // kedua primer. Aturan lain menimbang apa KATA sumber; yang satu ini tahu
      // apa yang terjadi saat kodenya benar-benar dimasukkan ke game. Ditaruh
      // paling depan supaya tak ada syarat lain yang bisa menahannya.
      const matiUji = ujiMati.has(`${id}:${key}`);
      // Kode editorial hanya boleh tampil selama tak ada situs yang menyatakannya expired, kecuali developernya
      // sendiri masih menulisnya.
      const matiEditorial = c.editorial === true && !c.resmi && vonisEditorial.has(kunciKode(c.code)) && !ujiHidup.has(`${id}:${key}`);
      if (endsPassed || olehPrimer || matiUji || matiEditorial || sepiDen || (mandek && !isFresh) || kunciMandek) {
        // expiredBy = ALASAN kode ini diarsipkan. Tanpa jejak ini, kode yang
        // hilang dari daftar aktif tak bisa dipertanggungjawabkan: tak ada cara
        // membedakan kode yang memang habis waktunya dari kode yang dibunuh satu
        // situs editorial yang parsing-nya rusak. Penting terutama saat cakupan
        // sumber berubah (mis. gelombang arsip dari Roblox Den).
        const expiredBy = matiUji ? "uji-manual" : endsPassed ? "endsAt" : olehPrimer ? "primer" : sepiDen ? "sepi-den" : matiEditorial ? "editorial" : "cek-mandek";
        // Sumber PEMVONIS ikut dicatat, bukan cuma sumber yang mendaftarkannya
        // aktif — lihat `arsipSumber` di atas. Ini yang memutus kelingkaran:
        // entri arsipnya kini menyebut Den, sehingga saat halaman Den dilewati,
        // carry-forward mengembalikan vonis Den apa adanya.
        const pemvonis = arsipSumber.get(key) ?? [];
        const gabungSumber = [...new Set([...(c.sources ?? []), ...pemvonis])];
        archFromActive.push(mk(c, { status: "expired", endsAt: c.endsAt, expiredBy, sources: gabungSumber }));
        continue;
      }
      if (verified) nVer += 1;
      // srcCheck = SUMBER PRIMER menandai kode ini CHECK ("kami ragu ini masih
      // jalan"). Dipisahkan dari `check` di atas dengan sengaja, karena keduanya
      // menjawab pertanyaan berbeda dan dipakai di tempat berbeda:
      //
      //   check     → ikut jadi bahan KEPUTUSAN ARSIP (konflikRagu, terlaluTua,
      //               mandek). Syarat !verified-nya TIDAK boleh dilonggarkan:
      //               `mandek` bersandar pada fakta bahwa kode ber-check tak
      //               punya sumber lain yang membelanya, dan melonggarkannya
      //               akan mengarsipkan kode yang RoCodes masih daftarkan aktif.
      //   srcCheck  → murni untuk TAMPILAN, dan tak pernah dibungkam.
      //
      // Kenapa perlu: kartu memilih badge dengan `verified ? Verified : check ?
      // CEK DULU`, sementara `check` sendiri mensyaratkan !verified — jadi kode
      // yang Den ragukan TAPI juga dilisting RoCodes tampil "Verified" hijau,
      // klaim kepercayaan paling kuat di halaman, justru saat salah satu sumber
      // menyatakan ragu. Diukur 6 Agu 2026: 4% kode dua-sumber pada 12 game
      // teratas (≈120 kode se-situs), mis. TR Legacy "WEHIT25KLIKES" dan
      // "LETSGO20KLIKES" — Den CHECK, kita cetak Verified.
      //
      // Cross-check menghitung berapa SUMBER yang mendaftarkan sebuah kode,
      // bukan berapa yang meyakininya. Suara ragu tak boleh terbaca sebagai
      // suara setuju.
      // tuaRagu = kode SUDAH SANGAT TUA tapi kedua primer masih mendaftarkannya.
      //
      // Aturan umur (>180 hari → CEK DULU) tak pernah bisa menyentuh kode
      // dua-sumber, karena `check` mensyaratkan !verified dan `verified` cuma
      // berarti dua sumber MENDAFTARKAN — bukan dua sumber MEYAKINI. Agregator
      // tak pernah membersihkan kode lama, jadi "masih terdaftar" setelah empat
      // tahun nyaris tak bernilai sebagai bukti. Diukur 7 Agu 2026: 1.724 kode
      // (21% daftar aktif) berumur >6 bulan dan kebal aturan itu — termasuk
      // "test" dan "START" milik Taxi Boss yang berumur 4 tahun dan tetap
      // tercetak Verified.
      //
      // Mekanismenya sama persis dengan yang membuat kode promo salah (3 dari 4
      // mati padahal kedua sumber sepakat aktif), cuma di skala jauh lebih besar.
      //
      // TAMPILAN SAJA, TIDAK menyentuh jalur arsip — keputusan user. `mandek`
      // tetap bersandar pada `check`, jadi kode ini tak akan hilang sendiri
      // walau lewat 7 hari; ia baru pindah ke arsip kalau salah satu sumber
      // benar-benar mencabutnya. Yang berubah cuma satu: kita berhenti menyebut
      // kode empat tahun sebagai "Verified" ketika satu-satunya bukti adalah
      // dua daftar yang tak pernah dibersihkan.
      fActive.push(mk(c, { endsAt: c.endsAt, verified, ...(check ? { check: true, checkAt } : {}), ...(c.srcCheck === true ? { srcCheck: true } : {}), ...(oldUnverified && !check ? { tuaRagu: true } : {}) }));
    }
    const roActive = new Set(fActive.map((c) => c.code.toLowerCase()));
    const edSrc = bySite.filter((s) => [...s.set].some((c) => roActive.has(c))).map((s) => s.name);
    // Atribusi cross-check = primer selain sumber utama + situs editorial pengonfirmasi.
    const primaryNames = [...new Set(active.filter((c) => !c.editorial).flatMap((c) => c.sources))];
    const crossCheck = [...new Set([...primaryNames.slice(1), ...edSrc])];
    // Arsip = expired eksplisit primer + kode yg dipindah dari aktif (dedup by code).
    const archMap = new Map();
    for (const c of archive) archMap.set(c.code.toLowerCase(), mk(c, { status: "expired", expiredBy: "primer" }));
    for (const c of archFromActive) archMap.set(c.code.toLowerCase(), c);
    const fArchive = [...archMap.values()];

    const nExp = archFromActive.length;
    console.log(`  [${id}] ✓ ${fActive.length} aktif (${nVer} verified) + ${fArchive.length} arsip${nExp ? ` (${nExp} di-expire)` : ""} [${edSaja ? "tanpa RoCodes/Den" : primaryNames.join("+")}]`);
    return {
      id,
      ok: true,
      fActive,
      fArchive,
      meta: {
        name,
        ...(nameSrc ? { nameSrc } : {}),
        slug: robloxSlug(id),
        rocodesSlug: slugRo ?? null,
        // denDilewati: halaman tak berubah & sengaja tak ditarik — slug-nya TETAP
        // disimpan, kalau tidak game ini terlihat "belum pernah kena Den" lagi dan
        // antrean backfill tak pernah maju.
        denSlug: denDilewati || denLain || perSource.some((p) => p.name === "Roblox Den") ? slugDen : null,
        // Kapan halaman Den game ini terakhir DITARIK — dibandingkan dg <lastmod>
        // sitemap Den di run berikutnya supaya halaman yang tak berubah dilewati.
        ...(denAt ? { denAt } : {}),
        // Sama untuk RoCodes — sejak sumber ini ikut digerbangi.
        ...(roAt ? { roAt } : {}),
        ...(roGagalAt ? { roGagalAt } : {}),
        // Halaman RoCodes-nya milik game LAIN (universeId ini) — lihat src/identitas-roblox.mjs.
        ...(roLain ? { roLain } : {}),
        // Sama untuk halaman Den-nya.
        ...(denLain ? { denLain } : {}),
        // placeId halaman Den — identitas halaman yang kodenya kita pakai.
        // Disimpan supaya identitas bisa diperiksa ulang TANPA menarik halaman
        // Den lagi (lihat audit identitas di bawah).
        ...(!denLain && (denMeta?.placeId ?? prevGamesMap[id]?.placeId ?? pasti?.placeId) ? { placeId: denMeta?.placeId ?? prevGamesMap[id]?.placeId ?? pasti.placeId } : {}),
        // Kapan identitasnya terakhir diaudit; tanpa ini gilirannya selalu mulai dari 15 game yang sama.
        ...(prevGamesMap[id]?.uidAt && Number(prevGamesMap[id].universeId) === Number(universeId) ? { uidAt: prevGamesMap[id].uidAt } : {}),
        // Belum satu pun kode dari RoCodes/Den. `beebom` = artikel yang terbukti milik game ini & kapan terakhir
        // diubah; `cekAt` = kapan deskripsi & daftar artikelnya terakhir dibaca (tiap run, untuk "Dicek" di halaman).
        ...(edSaja ? { tanpaPrimer: true, ...(beebom ? { beebom: { url: beebom.url, at: beebomDibaca ? beebom.at : prevGamesMap[id]?.beebom?.at ?? 0 } } : {}), cekAt: artikel ? Date.now() : prevGamesMap[id]?.cekAt ?? Date.now() } : {}),
        // Kapan cross-check editorial terakhir dijalankan utk game ini — dasar
        // penjadwalan tingkat 2 (jaminan minimal 1× sehari untuk SEMUA game).
        ...(xJalan ? { xAt: Date.now() } : prevGamesMap[id]?.xAt ? { xAt: prevGamesMap[id].xAt } : {}),
        ...(xHasil ? { xHasil } : {}),
        genres: entry.genres?.length ? entry.genres : inferGenres(name, slugRo || slugDen || ""),
        universeId,
        // Dibawa-serta saat RoCodes dilewati: tanpa ini status verified game
        // akan JATUH ke false tiap run yang tak menariknya — regresi yang
        // langsung terlihat pembaca.
        verified: rocodesMeta?.verified ?? prevGamesMap[id]?.verified ?? false,
        crossCheck,
        // Cara redeem spesifik: RoCodes dulu, lalu Roblox Den, lalu situs pakai
        // langkah standar bilingual bila keduanya kosong. Urutan itu bisa DIBALIK
        // per-game lewat ROBLOX_HOWTO_PIN untuk kasus yang terbukti usang
        // (mis. rivals). Lihat alasannya di registry.
        // howToSrc ikut disimpan supaya run berikutnya tahu sumber mana yang
        // sedang dipakai — tanpa itu, carry-forward tak bisa membedakan langkah
        // hasil pin dari langkah fallback.
        // Sesudah identitasnya diganti, langkah & syarat lama milik game lain: tak dibawa.
        ...pilihHowTo(id, rocodesMeta?.howTo, denMeta?.howTo, ...(kodeNyasar.has(id) ? [] : prevGamesMap[id]?.howTo?.length ? [prevGamesMap[id].howTo, prevGamesMap[id].howToSrc] : langkahBeebom.length && edSaja ? [langkahBeebom, "beebom"] : [])),
        // Syarat/catatan redeem. Sumbernya berlapis:
        //   1. ROBLOX_REDEEM_NOTE — kurasi manual, satu-satunya yang punya
        //      terjemahan ID. Menang supaya terjemahan tak tertimpa.
        //   2. spanduk `notice--important` Roblox Den — OTOMATIS untuk semua
        //      game, lengkap dengan tautan akun/komunitas yang harus dibuka.
        //   3. nilai run sebelumnya — WAJIB, karena halaman Den digerbangi
        //      <lastmod>: tanpa ini syaratnya berkedip hilang-muncul tiap jam
        //      pada run yang Den-nya tak ditarik (bug yang sama dengan howTo).
        ...(() => {
          // Kotaknya cuma penunjuk ke halaman game bernama sama → bukan syarat, catatan lama dilepas.
          const n = ROBLOX_REDEEM_NOTE[id] ?? denMeta?.notice ?? (kodeNyasar.has(id) || denMeta?.saudara?.length ? null : prevGamesMap[id]?.redeemNote);
          return n ? { redeemNote: n } : {};
        })(),
        // Nama Indonesia / singkatan komunitas — dipakai sbg TAG video supaya
        // ditemukan lewat kueri yang terbukti dipakai orang (lihat ROBLOX_ALIAS).
        ...(ROBLOX_ALIAS[id]?.length ? { alias: ROBLOX_ALIAS[id] } : {}),
      },
    };
  };
  const results = await mapLimit(entries, CONCURRENCY, proses);
  try {
    // Calon yang ternyata punya kode di RoCodes/Den sudah masuk lewat jalur biasa di atas. Artikel yang waktu
    // terakhir dibaca tak memuat satu pun kode layak dibaca lagi hanya sesudah diubah (calon-ramai.json).
    const MEMO = resolve(dirname(OUT), "calon-ramai.json");
    const memoLama = await bacaBerkas(MEMO, {}), memo = {};
    const jadi = results.filter((r) => r?.ok), uidJadi = new Set(jadi.map((r) => Number(r.meta.universeId))), idJadi = new Set(jadi.map((r) => r.id));
    const layak = ramai.calon.filter((c) => {
      if (memoLama[c.uid]) memo[c.uid] = memoLama[c.uid];
      if (uidJadi.has(c.uid) || idJadi.has(c.id) || !infoCalon[c.uid]) return false;
      return (artikel?.get(c.id)?.at ?? 0) > (memoLama[c.uid] ?? 0) || kodeDeveloper(c.id, c.uid).length > 0;
    }).slice(0, RAMAI_PER_RUN);
    const masuk = await mapLimit(layak, CONCURRENCY, (c) => proses([c.id, { rocodesSlug: c.id, denSlug: denIndex.has(c.id) ? c.id : null, name: c.name, genres: [], universeId: c.uid, placeId: infoCalon[c.uid].rootPlaceId, players: infoCalon[c.uid].playing, calon: true }]));
    masuk.forEach((r, i) => { if (r.ok) results.push(r); else if (artikel) memo[layak[i].uid] = artikel.get(layak[i].id)?.at ?? 0; });
    await writeFile(MEMO, JSON.stringify(memo));
    console.log(`[ramai] ${ramai.calon.length} game ramai di luar katalog · ${ramai.calon.filter((c) => artikel?.has(c.id)).length} punya artikel Beebom · ${masuk.filter((r) => r.ok).length} masuk${ramai.dilewati.length ? ` · slug bentrok/kosong: ${ramai.dilewati.map((c) => c.name).join(", ")}` : ""}`);
  } catch (e) { console.log(`[ramai] dilewati: ${e.message}`); }

  const freshActive = [];
  const freshArchive = [];
  const games = {};
  const covered = new Set();
  let failed = 0;
  for (const r of results) {
    if (!r || !r.ok) {
      failed += 1;
      if (r?.denAt && prevGamesMap[r.id]) prevGamesMap[r.id].denAt = r.denAt; // terbaca, tapi Den tak punya kode
      continue;
    }
    freshActive.push(...r.fActive);
    freshArchive.push(...r.fArchive);
    games[r.id] = r.meta;
    covered.add(r.id);
  }

  // Dedup game duplikat (universeId sama, slug beda spt rivals/roblox-rivals):
  // reassign kode FRESH ke id survivor SEBELUM merge. KRUSIAL — kalau dedup jalan
  // SETELAH merge, kode dari slug-loser (mis. roblox-fish-it) di-cocokkan pakai
  // codeKey `roblox-fish-it:X` yg tak pernah ada di data lama (`fish-it:X`) →
  // firstSeenAt reset ke `now` tiap run → kirim "kode baru" palsu tiap jam (bug
  // notif spam). Dedup dulu → codeKey konsisten → firstSeenAt awet.
  const { active: freshDD, archive: freshArchDD } = dedupByUniverse(games, buangSalahCatat(freshActive, freshArchive), buangSalahCatat(freshArchive, freshActive));
  console.log(`Roblox Den: ${denTarik} halaman ditarik (berubah / game ramai), ${denLewat} dilewati (pakai simpanan)`);
  // ── DIAGNOSTIK STEMPEL MACET ──────────────────────────────────────────────
  // Dipasang 7 Agu 2026 karena 18 game bertahan di 12-13 jam sementara 307
  // lainnya tersebar rata 0-5 jam persis seperti janji rotasi. Semua hipotesis
  // yang bisa diuji dari luar sudah gugur: game-game itu ADA di urutan teratas
  // antrean rotasi, lolos semua filter, tarikan kedua sumbernya berhasil 5 dari
  // 5 percobaan, tak ada tabrakan slug, tak ada universeId kembar, dan lognya
  // menunjukkan mereka diproses sukses. Yang tersisa cuma dugaan tentang
  // keadaan produksi yang tak bisa direproduksi dari mesin pengembang.
  //
  // Jadi berhenti menebak dan biarkan run berikutnya menjawab: cetak game
  // dengan stempel tertua SESUDAH pemrosesan, lengkap dengan keputusan yang
  // sebenarnya diambil untuk masing-masing.
  // Dibaca dari `set` + hasil run ini, BUKAN dari mergedGames: variabel itu baru
  // dideklarasikan beberapa baris di bawah, dan merujuknya di sini melempar
  // ReferenceError (TDZ) yang menjatuhkan seluruh worker. Terjadi 7 Agu 2026 —
  // diagnostik yang dipasang untuk berhenti menebak justru mematikan
  // pipeline-nya, dan `|| echo "roblox gagal, lanjut"` di workflow menelan
  // galatnya sehingga langkahnya tetap hijau selama dua run.
  {
    const now2 = Date.now();
    const tua = [...set.entries()]
      .filter(([id, e]) => e.denSlug && Number(prevGamesMap[id]?.denAt))
      .map(([id, e]) => ({ id, nama: e.name ?? id, jam: (now2 - Number(prevGamesMap[id].denAt)) / 3600000, pemain: e.players ?? 0 }))
      .sort((a, b) => b.jam - a.jam)
      .slice(0, 5);
    if (tua.length && tua[0].jam > 8) {
      console.log(`[macet] stempel Den tertua (sebelum run ini menulis):`);
      for (const t of tua) {
        console.log(`  ${t.jam.toFixed(1)} jam · ${t.nama} (${t.id}) · ${t.pemain} pemain · di rotasi: ${denRotasi.has(t.id) ? "YA" : "TIDAK"} · hasil: ${hasilPerGame.get(t.id) ?? "tak diproses"}`);
      }
    }
  }
  console.log(`RoCodes.gg: ${roTarik} halaman ditarik (berubah), ${roLewat} dilewati (pakai simpanan)`);
  if (namaBerubah.length) console.log(`NAMA GAME BERUBAH (${namaBerubah.length}): ${namaBerubah.slice(0, 12).join(" · ")}${namaBerubah.length > 12 ? ` (+${namaBerubah.length - 12})` : ""}`);
  // Kode tersimpan dari halaman game lain dibuang, bukan diarsip: di game ini ia tak pernah ada.
  if (kodeNyasar.size) for (const k of ["active", "archive"]) {
    const n = prev[k]?.length ?? 0;
    prev[k] = (prev[k] ?? []).filter((c) => !kodeNyasar.has(c.game) || !kodeSumberLain(c, kodeNyasar.get(c.game)));
    console.log(`[identitas] ${n - prev[k].length} kode ${k} milik game lain dibuang (${[...kodeNyasar.keys()].join(", ")})`);
  }
  // Yang sudah dicek manusia bukan kode game itu (salah-catat.mjs) ikut dibuang dari simpanan.
  { const { active: a, archive: z } = prev; if (a) prev.active = buangSalahCatat(a, z); if (z) prev.archive = buangSalahCatat(z, a); }
  const { active, archive: fullArchive, newlyArchived } = mergeWithPrevious(freshDD, freshArchDD, prev, covered, now, {
    sumberBaru,
    // Kode yang lenyap dari halaman sumber tanpa vonis expired ditahan 7 hari
    // dengan CEK DULU sebelum diarsip "hilang" — lihat archive.mjs.
    tenggangHilangMs: Number(process.env.TENGGANG_HILANG_HARI || 7) * 864e5,
    dicabut: kodeDicabut(kodeAi),
  });
  const mergedGames = { ...(prev.games ?? {}), ...games };
  // PURGE game DUPLIKAT yg nyangkut di prev.games (universeId sama, slug beda
  // spt fish-it/roblox-fish-it): buang yg KALAH (kode aktif lebih sedikit; seri →
  // slug lebih panjang) dari games map → hapus halaman & arsip "hantu" di situs.
  // Aman: game "Roblox X" yg universeId-nya UNIK tak tersentuh (ids.length<2).
  {
    const ytpl = (() => { try { return JSON.parse(readFileSync(resolve(HERE, "data/yt-playlists.json"), "utf8")); } catch { return {}; } })();
    const hasPl = (id) => (ytpl[id] ? 1 : 0), nAct = (id) => active.filter((c) => c.game === id).length;
    const byUni = new Map();
    for (const [id, g] of Object.entries(mergedGames)) { if (!g.universeId) continue; const a = byUni.get(g.universeId) ?? []; a.push(id); byUni.set(g.universeId, a); }
    for (const [, ids] of byUni) {
      if (ids.length < 2) continue;
      // survivor: yg PUNYA playlist dulu (jaga video yg udah ada) → kode aktif
      // terbanyak → slug terpendek (kanonik). Cegah orphan playlist.
      ids.sort((a, b) => hasPl(b) - hasPl(a) || nAct(b) - nAct(a) || a.length - b.length);
      const keep = ids[0];
      for (const drop of ids.slice(1)) {
        // REMAP kode drop → survivor (kode dari sumber lain, mis. Roblox Den,
        // tak hilang — cuma selisih 1 kode) lalu hapus game-nya.
        for (const c of active) if (c.game === drop) c.game = keep;
        for (const c of fullArchive) if (c.game === drop) c.game = keep;
        delete mergedGames[drop];
      }
    }
    // dedup active by game+code setelah remap (idempotent utk data normal → aman)
    const seenA = new Set();
    for (let i = 0; i < active.length; i++) { const k = active[i].game + "::" + active[i].code; if (seenA.has(k)) { active.splice(i, 1); i--; } else seenA.add(k); }
    // REMAP DI ATAS BISA MEMBUAT ULANG BENTROK AKTIF∩ARSIP: kode yang aktif di id
    // pemenang tapi terarsip di id yang dibuang kini berbagi game id yang sama.
    // Penyaring di mergeWithPrevious berjalan SEBELUM remap, jadi tak menangkapnya
    // — kejadian 2 Agu 2026: fish-it, 28 kode tampil aktif SEKALIGUS expired
    // beberapa jam setelah bentrok serupa diperbaiki di tempat lain.
    const aktifSetelahRemap = new Set(active.map((c) => `${c.game}:${String(c.code).toLowerCase()}`));
    let bersih = 0;
    for (let i = 0; i < fullArchive.length; i++) {
      if (aktifSetelahRemap.has(`${fullArchive[i].game}:${String(fullArchive[i].code).toLowerCase()}`)) { fullArchive.splice(i, 1); i--; bersih++; }
    }
    if (bersih) console.log(`bentrok aktif∩arsip pasca-remap dibersihkan: ${bersih} kode`);
  }

  // Jaring pengaman arsip per game (ARCHIVE_CAP terbaru) — lihat ARCHIVE_CAP.
  const archByGame = new Map(), seenArch = new Map();
  for (const c of fullArchive) {
    if (!mergedGames[c.game]) continue; // arsip milik game yg udah di-purge → buang (no halaman hantu)
    // Dedup TANPA membedakan huruf besar/kecil (audit masalah 12, 16 Des 2026):
    // kode yang sama tercatat dua kali karena sumber menulisnya beda ("1MILLIKES"
    // di Den, "1millikes" di RoCodes) — 411 kelompok di 113 game. Entri pertama
    // (yang lebih lama) dipertahankan; ejaan lainnya jadi altCode, hadiah yang
    // kosong diisi, dan vonis primer ikut mengunci.
    const ak = c.game + "::" + String(c.code).toLowerCase();
    const ada = seenArch.get(ak);
    if (ada) {
      if (ada.code !== c.code && !ada.altCode) ada.altCode = c.code;
      if (!ada.reward && c.reward) ada.reward = c.reward;
      if (c.expiredBy === "primer" && ada.expiredBy !== "primer" && ada.expiredBy !== "uji-manual") ada.expiredBy = "primer";
      continue;
    }
    seenArch.set(ak, c);
    const arr = archByGame.get(c.game);
    if (arr) arr.push(c);
    else archByGame.set(c.game, [c]);
  }
  const archive = [];
  for (const arr of archByGame.values()) {
    arr.sort((a, b) => (Date.parse(b.date ?? b.expiredAt ?? "") || 0) - (Date.parse(a.date ?? a.expiredAt ?? "") || 0));
    for (const c of arr.slice(0, ARCHIVE_CAP)) archive.push(c);
  }

  // YANG BELUM PUNYA DATA DIDAHULUKAN.
  //
  // Urutan permintaan = urutan katalog, dan game baru selalu ditambahkan di
  // EKOR. Waktu batch ekor kena 429, yang jatuh selalu game yang paling baru —
  // dan karena run berikutnya gagal di titik yang sama, mereka tak pernah dapat
  // giliran. Begitulah 80 game berakhir "0 players" permanen.
  //
  // Jeda 5 detik di fetchPlayers seharusnya sudah mencegah 429 sama sekali. Ini
  // lapis kedua: kalau toh ada batch yang gagal, yang dikorbankan adalah game
  // yang SUDAH punya angka dari run sebelumnya (dibawa bawaAngka), bukan game
  // yang belum punya apa-apa. Yang dilihat data run SEBELUMNYA: data run ini
  // baru disusun ulang, jadi hampir semuanya masih kosong. Yang angkanya cuma
  // bawaan ikut didahulukan, supaya tak basi berjam-jam.
  const semuaUid = [...new Set(Object.values(mergedGames).map((g) => g.universeId).filter(Boolean))];
  const belumAda = new Set(Object.entries(mergedGames).filter(([gid, g]) => g.universeId && (prev.games?.[gid]?.players == null || prev.games[gid].pemainLama)).map(([, g]) => String(g.universeId)));
  const uids = [...semuaUid.filter((u) => belumAda.has(String(u))), ...semuaUid.filter((u) => !belumAda.has(String(u)))];
  if (belumAda.size) console.log(`[players] ${belumAda.size} game belum punya angka atau angkanya bawaan — didahulukan di antrean permintaan`);
  const { hasil: players, diperiksa: uidDiperiksa } = await fetchPlayers(uids);
  // Yang tak dijawab: benar-benar hilang, atau cuma belum punya rating usia (null = tak terbaca).
  const belumRating = await tanpaRating(uids.filter((u) => uidDiperiksa.has(String(u)) && !players[u]));
  const hilang = [], menunggu = [];
  for (const [gid, g] of Object.entries(mergedGames)) {
    const pd = g.universeId ? players[g.universeId] : null;
    // Halamannya kini milik game lain: puncak pemain, riwayat deskripsi, dan ikon game lama tak dibawa.
    const uidLalu = Number(prev.games?.[gid]?.universeId) || null, pindahGame = !!uidLalu && !!g.universeId && uidLalu !== Number(g.universeId);
    if (pindahGame) {
      if (!diganti.includes(gid)) diganti.push(gid);
      await rm(resolve(HERE, "../site/public/assets/roblox", `${gid}.png`), { force: true }); // diunduh lagi oleh fetch-roblox-icons.mjs, langkah berikutnya
    }
    if (!pd && g.universeId && !uidDiperiksa.has(String(g.universeId))) bawaAngka(g, prev.games?.[gid]);
    if (pd) { delete g.pemainLama; if (pd.playing != null) { g.players = pd.playing; catatPuncak(g, pd.playing, pindahGame ? null : prev.games?.[gid]?.peakHari); } if (pd.name) g.rawName = pd.name; if (pd.rootPlaceId) g.rootPlaceId = pd.rootPlaceId; } // rawName = nama asli Roblox (+emoji/tag) utk visual video
    // GAME HILANG DARI ROBLOX (dihapus/di-private). Halaman roblox.com-nya
    // menjawab "Content not accessible", jadi kodenya tak bisa dipakai siapa pun
    // — kita masih menerbitkan halaman berisi kode untuk game yang tak bisa
    // dimainkan (14 Agu 2026: soccer-card-draft 2 kode, zee 1 kode).
    //
    // BUKTINYA HARUS DARI BATCH YANG SUKSES. Absen karena batch kena 429 bukan
    // bukti apa pun — tanpa syarat ini, satu batch gagal akan memvonis 50 game
    // sekaligus. Syarat lengkapnya di src/game-hilang.mjs.
    const uid = String(g.universeId ?? "");
    catatHilang(g, prev.games?.[gid], { id: gid, ada: !!pd || !uid, diperiksa: uidDiperiksa.has(uid) && !!belumRating, tanpaRating: belumRating?.has(uid) });
    if (g.hilangSejak) hilang.push(g.slug ?? g.name);
    else if (g.hilangPertama) menunggu.push(g.slug ?? g.name);
    // GENRE RESMI menggantikan tebakan-dari-nama untuk genre struktural, dan
    // `anime` dari tebakan dipertahankan karena Roblox tak punya genre itu
    // padahal bagi pembaca kita ia penanda paling berarti.
    //
    // Tebakan lama buruk dan itu terukur (6 Agu 2026, 100 game teratas): 54 tak
    // menghasilkan genre sama sekali, dan yang menghasilkan kerap salah —
    // Rivals "sports" padahal Shooter, Anime Expeditions "anime" padahal Tower
    // Defense. Datanya sudah ikut di respons yang sama dengan jumlah pemain;
    // selama ini dibuang.
    // Empat angka ini datang dari respons yang SAMA dengan jumlah pemain, jadi
    // menyimpannya tak menambah satu pun permintaan. Semuanya informasi yang
    // memang dicari pembaca portal game: seberapa besar gamenya (visits,
    // favorit), seberapa tua (dibuat), dan — yang paling berguna — kapan
    // pengembangnya terakhir menyentuhnya (diperbarui), karena kode redeem
    // biasanya turun bersamaan pembaruan.
    //
    // `visits` sengaja DIBULATKAN ke ribuan terdekat. Nilai mentahnya bergerak
    // tiap jam untuk 494 game sekaligus, dan itu membuat seluruh isi
    // roblox-codes.json berubah tiap run tanpa menambah satu pun informasi yang
    // berarti bagi pembaca — riwayat git menggelembung tanpa alasan.
    if (pd?.visits != null) g.visits = Math.round(pd.visits / 1000) * 1000;
    if (pd?.favorit != null) g.favorit = Math.round(pd.favorit / 100) * 100;
    if (pd?.grup) g.grup = pd.grup; // grup pemilik gamenya: pengumumannya dibaca baca-grup.mjs
    if (pd?.dibuat) g.dibuat = pd.dibuat;
    if (pd?.diperbarui) g.diperbarui = pd.diperbarui;
    if (pd?.l1) {
      const resmi = genreDariRoblox(pd.l1, pd.l2);
      if (resmi.length) {
        const anime = (g.genres ?? []).includes("anime") ? ["anime"] : [];
        g.genres = [...new Set([...resmi, ...anime])];
        g.genreSrc = "roblox";
      }
    }
  }
  if (hilang.length) console.log(`[players] ${hilang.length} game HILANG dari Roblox (halamannya bilang tutup): ${hilang.join(", ")}`);
  if (menunggu.length) console.log(`[players] ${menunggu.length} game baru tak ditemukan, belum dinyatakan tutup: ${menunggu.join(", ")}`);
  if (belumRating?.size) console.log(`[players] ${belumRating.size} game disembunyikan Roblox karena belum punya rating usia`);

  // ── PROBE DESKRIPSI (mencatat saja, tak menyentuh situs) ──────────────────
  // Menguji satu-satunya jalur hulu yang tersisa setelah yang lain mati satu per
  // satu (Discord butuh bot di server, X berbayar, group shout Roblox null dan
  // throttle 429 setelah ~5 permintaan): apakah pengembang menempelkan kode di
  // deskripsi game LEBIH DULU daripada kode itu sampai ke Den/RoCodes.
  // Deskripsinya sudah terbawa di fetchPlayers, jadi ini nol permintaan tambahan.
  if (process.env.DESC_PROBE_OFF !== "1") {
    try {
      const PROBE = resolve(dirname(OUT), "desc-probe.json");
      let memoD = {};
      try { memoD = JSON.parse(await readFile(PROBE, "utf8")); } catch { /* pertama kali */ }
      const punyaSemua = new Map();
      const isiPunya = (arr, ms) => { for (const c of arr) { let m = punyaSemua.get(c.game); if (!m) punyaSemua.set(c.game, (m = new Map())); const k = String(c.code ?? "").toLowerCase(); const t = Date.parse(c.firstSeenAt ?? "") || ms; if (!m.has(k) || t < m.get(k)) m.set(k, t); } };
      isiPunya(active, Date.now()); isiPunya(archive, Date.now());
      const deskripsi = new Map();
      for (const [gid, g] of Object.entries(mergedGames)) {
        const pd = g.universeId ? players[g.universeId] : null;
        if (pd?.description) deskripsi.set(g.universeId, { desc: pd.description, gid });
      }
      const { memoBaru, baru, awal } = catatDeskripsi({
        deskripsi,
        kodeKita: (gid) => new Set((punyaSemua.get(gid) ?? new Map()).keys()),
        memo: memoD,
      });
      await writeFile(PROBE, JSON.stringify(memoBaru, null, 1));
      // Sengaja disebut KANDIDAT, bukan kode: ekstraksinya tak menyaring bentuk
      // sama sekali (lihat desc-probe.mjs), jadi mayoritasnya memang bukan kode.
      // Menyebutnya "kode baru" akan membuat angka ini terbaca sebagai temuan,
      // padahal pembuktiannya baru datang berminggu-minggu kemudian.
      if (awal) console.log(`[desc-probe] GARIS DASAR dipasang dari ${deskripsi.size} deskripsi — semuanya dicap "sudah di sana", tak satu pun bisa jadi bukti`);
      else {
        console.log(`[desc-probe] ${deskripsi.size} deskripsi dibaca · ${baru.length} token BARU muncul (deskripsi disunting sejak run lalu)`);
        for (const b of baru.slice(0, 8)) console.log(`  ? ${b.code} — ${b.game}`);
      }
      laporanDeskripsi(memoBaru, (gid) => punyaSemua.get(gid) ?? new Map());
    } catch (e) { console.log(`[desc-probe] dilewati: ${e.message}`); }
  }

  // ── DATABASE DESKRIPSI (bahan baca AI; tak menyentuh situs) ──────────────
  // Semua deskripsi yang berhasil diambil run ini dibandingkan dengan versi
  // terakhir; hanya yang berubah yang dicatat (terkini.json + riwayat bulanan).
  // AI membaca antrean versi yang belum dibaca — lihat src/deskripsi-db.mjs,
  // src/deskripsi-kode.mjs & AI-DESKRIPSI.md. Langkah ini TAK menulis
  // kode-ai.json; itu ditulis baca-deskripsi-api.mjs, langkah berikutnya di run yang sama.
  if (process.env.DESKRIPSI_DB_OFF !== "1") {
    try {
      const sekarang = new Map(), asal = new Map();
      for (const [gid, g] of Object.entries(mergedGames)) {
        const pd = g.universeId ? players[g.universeId] : null;
        if (pd && typeof pd.description === "string") sekarang.set(gid, pd.description);
      }
      // Calon game ramai: deskripsi yang menyebut kode ikut dibaca AI, supaya game-nya bisa masuk run berikutnya.
      for (const c of ramai.calon) {
        const teks = infoCalon[c.uid]?.description;
        if (typeof teks === "string" && !mergedGames[c.id] && (menyebutKode(teks) || deskTersimpan[c.id])) { sekarang.set(c.id, teks); asal.set(c.id, { nama: c.name, placeId: infoCalon[c.uid].rootPlaceId }); }
      }
      const r = await simpanDeskripsi(dirname(OUT), sekarang, now, diganti, asal);
      if (r.awal) console.log(`[deskripsi-db] POTRET PERTAMA: ${r.total} deskripsi game dicatat sebagai database`);
      else console.log(`[deskripsi-db] ${sekarang.size} deskripsi dibaca · ${r.berubah} berubah · ${r.baru} game baru · total ${r.total}`);
      for (const v of r.awal ? [] : r.versiBaru.slice(0, 8)) console.log(`  ✎ ${v.game}${v.sidikLama ? "" : " (baru)"}`);
    } catch (e) { console.log(`[deskripsi-db] dilewati: ${e.message}`); }
  }

  // ── AUDIT NAMA (lapis kedua, khusus game TANPA placeId) ───────────────────
  // Audit identitas di bawah mengadu universeId dengan placeId Den. Itu tak bisa
  // dipakai untuk game yang cuma bersumber RoCodes: mereka tak punya placeId,
  // jadi identitasnya tak punya pembanding sama sekali. Terukur 4 Agu 2026: 288
  // game begitu, 102 di antaranya cukup ramai untuk dibuatkan video.
  //
  // Pembandingnya nama universe dari API Roblox — dan ini GRATIS: fetchPlayers
  // di atas sudah memulangkannya (dipakai jadi rawName), jadi nol panggilan
  // tambahan. Nama meleset jauh = universeId mungkin menunjuk game lain, gejala
  // yang sama dengan Fighting Simulator sebelum ketahuan.
  //
  // Ambang sengaja longgar: nama game Roblox sering dijejali kata kunci & emoji
  // ("Haulers" → "🚚 drive and fight") tanpa berganti game. Uji sekali jalan 4
  // Agu 2026 atas 102 game menghasilkan 1 tanda tanya dan itupun positif palsu —
  // jadi alarm di sini jarang, dan yang muncul layak dilihat.
  try {
    const rapiN = (s) => String(s || "").toLowerCase().replace(/\[[^\]]*\]|\([^)]*\)/g, " ").replace(/[^a-z0-9]+/g, " ").trim();
    const bedaNama = [];
    for (const [id, g] of Object.entries(mergedGames)) {
      if (!g.universeId || g.placeId || !g.rawName) continue; // punya placeId → sudah diadu audit identitas
      if (NAMA_BEDA_OK[id]) continue; // sudah diperiksa mata & dinyatakan game yang sama
      const a = rapiN(g.name), b = rapiN(g.rawName);
      if (!a || !b) continue;
      const kata = a.split(" ").filter((w) => w.length > 3);
      const cocok = a === b || b.includes(a) || a.includes(b)
        || (kata.length > 0 && kata.filter((w) => b.includes(w)).length / kata.length >= 0.5);
      if (!cocok) bedaNama.push({ game: id, nama: g.name, namaRoblox: g.rawName, universeId: g.universeId, players: g.players ?? 0 });
    }
    bedaNama.sort((x, y) => y.players - x.players);
    await writeFile(resolve(dirname(OUT), "nama-beda.json"), JSON.stringify(bedaNama, null, 1));
    if (bedaNama.length) console.log(`[audit-nama] ${bedaNama.length} game tanpa placeId namanya jauh beda dari nama Roblox: ${bedaNama.slice(0, 5).map((b) => b.game).join(", ")}`);
  } catch (e) {
    console.log(`[audit-nama] dilewati: ${e.message}`);
  }

  // Kode PROMO Roblox platform (bukan per-game) — ditukar di roblox.com.
  let promo = prev.promo ?? { active: [], archive: [] };
  try {
    // VONIS MANUAL menang atas kedua sumber. Diuji 7 Agu 2026 di akun sungguhan:
    // 3 dari 4 kode yang RoCodes DAN Den sama-sama sebut aktif ternyata mati.
    // Lihat src/promo-verifikasi.mjs untuk kenapa di sini manual justru lebih
    // dipercaya daripada cross-check.
    const mentah = await fetchPromoCodes();
    const p = terapkanVonis(mentah);
    if (p.dipindah.length) console.log(`  promo: ${p.dipindah.length} diarsipkan oleh vonis manual — ${p.dipindah.join(", ")}`);
    // Data promo diganti selama halaman RoCodes terbaca, TERMASUK saat kode
    // aktifnya nol. Dulu syaratnya "ada ≥1 kode aktif" — maksudnya menahan
    // data lama saat RoCodes gagal, tapi akibatnya kode aktif terakhir tak
    // pernah bisa pensiun (16 Des 2026: hanya SPIDERCOLA yang tersisa).
    if (mentah.roOk) {
      // firstSeenAt dipertahankan lintas-run (utk deteksi kode promo baru di
      // auto-video). Yang belum pernah terlihat → firstSeenAt = now.
      const seen = new Map((prev.promo?.active ?? []).map((c) => [c.code, c.firstSeenAt]));
      const active = p.active.map((c) => ({ ...c, firstSeenAt: seen.get(c.code) ?? now }));
      promo = { updatedAt: now, active, archive: p.archive };
    }
    console.log(`  promo: ${p.active.length} aktif + ${p.archive.length} arsip`);
  } catch (e) {
    console.log(`  promo gagal: ${e.message} (pertahankan lama)`);
  }

  const payload = {
    updatedAt: now,
    counts: { active: active.length, archived: archive.length, games: Object.keys(mergedGames).length },
    games: mergedGames,
    active,
    archive,
    promo,
  };
  let ukuran = tulisRoblox(dirname(OUT), payload);

  // ── ISYARAT DEPLOY ───────────────────────────────────────────────────────
  // Gerbang deploy di update-codes.yml hemat build (batas Cloudflare 500/bln)
  // dengan hanya menerbitkan saat ada kode BARU, playlist berubah, atau jam
  // lantai. Gerbang itu PINCANG: ia cuma melihat kode yang BERTAMBAH.
  //
  // Padahal yang membuat situs SALAH justru kode yang HILANG. Terjadi 7 Agu
  // 2026 — run manual mengarsipkan 22 kode yang user buktikan mati langsung di
  // dalam game, commit-nya dapat [skip ci], dan situs tetap memajang kode mati
  // itu berjam-jam sesudahnya.
  //
  // Yang ditandai di sini SEMPIT dan jarang: hanya kalau vonis uji lapangan
  // BARU berlaku run ini (dibanding run sebelumnya). Vonis diterapkan ulang tiap
  // run, jadi selisihnya nol kecuali user baru saja mencatat uji baru — persis
  // saat situs perlu segera menyusul. Sengaja TIDAK menandai gelombang arsip
  // biasa: kode kedaluwarsa setiap jam, dan menerbitkan tiap kali akan
  // menghabiskan jatah build yang justru dijaga gerbang ini.
  const ujiSebelum = (prev.archive ?? []).filter((c) => c.expiredBy === "uji-manual").length;
  const ujiSesudah = archive.filter((c) => c.expiredBy === "uji-manual").length;
  const alasan = [];
  if (ujiSesudah > ujiSebelum) alasan.push(`vonis-uji-baru:${ujiSesudah - ujiSebelum}`);
  await writeFile(resolve(dirname(OUT), "deploy-alasan.json"), JSON.stringify({ at: new Date().toISOString(), alasan }, null, 1) + "\n");
  await simpanSeksi(SEKSI, memoSeksi, new Set(Object.keys(mergedGames)), new Date().toISOString());
  console.log(`[seksi sumber] ${seksiPakai} pemakaian dari memo · ${seksiCadangan} masih pakai cadangan lama · ${Object.keys(memoSeksi.g).length} game terekam`);
  if (alasan.length) console.log(`deploy WAJIB run ini — ${alasan.join(", ")}`);

  // ── DETEKTOR MISS (lapor saja) ───────────────────────────────────────────
  // Menjawab "apakah ada kode yang kelewat?" dengan pengukuran, bukan
  // penalaran. Dua kesimpulan yang ditarik dari penalaran pada 6 Agu 2026
  // ternyata dua-duanya salah, dan tak ada apa pun di pipeline ini yang bisa
  // membantahnya saat itu. Lihat src/miss-detector.mjs.
  if (process.env.MISS_OFF !== "1") {
    try {
      // aktif disimpan sbg Map code→item (bukan Set) supaya badge-nya ikut bisa
      // diperiksa, bukan cuma keberadaannya.
      const punyaAktif = new Map(), punyaArsip = new Map();
      for (const c of active) { let m = punyaAktif.get(c.game); if (!m) punyaAktif.set(c.game, (m = new Map())); m.set(String(c.code ?? "").toLowerCase(), c); }
      for (const c of archive) { let s = punyaArsip.get(c.game); if (!s) punyaArsip.set(c.game, (s = new Set())); s.add(String(c.code ?? "").toLowerCase()); }
      // Stempel tarikan PER SUMBER — audit menilai selisih memakai umur sumber
      // yang membuat klaimnya, bukan yang terbaru di antara keduanya.
      const ditarik = (gid) => {
        const g = mergedGames[gid] ?? {};
        return { ro: Number(g.roAt) || 0, den: Number(g.denAt) || 0 };
      };
      await deteksiMiss({
        set,
        milik: (gid) => ({ aktif: punyaAktif.get(gid) ?? new Map(), arsip: punyaArsip.get(gid) ?? new Set(), ditarik: ditarik(gid) }),
        jumlah: Number(process.env.MISS_SAMPLE || 8),
        sumber: [
          { field: "rocodesSlug", nama: "ro", ambil: fetchRoCodes },
          { field: "denSlug", nama: "den", ambil: fetchRobloxDen },
        ],
      });
      auditBadgeBaru(active);
    } catch (e) { console.log(`[miss] dilewati: ${e.message}`); }
  }

  // ── AUDIT IDENTITAS (lapor saja) ─────────────────────────────────────────
  // Celah yang paling berbahaya karena DIAM: universeId salah yang menunjuk game
  // LAIN yang RAMAI. Koreksi otomatis hanya berjalan saat pemain 0 — kalau uid
  // salahnya kebetulan hidup, jumlah pemainnya wajar, tak ada yang mencurigakan,
  // dan game itu bisa dibuatkan video memakai data pemain milik game lain.
  //
  // Pemeriksaannya: bandingkan universeId tersimpan dengan hasil resolve placeId
  // Den. Beda = salah satu identitas keliru. TIDAK diperbaiki otomatis — kalau
  // slug Den dan RoCodes kebetulan menunjuk game berbeda, menimpa sepihak justru
  // memperburuk. Ditulis ke identitas-beda.json untuk ditinjau.
  //
  // Dibatasi & bergilir: yang paling lama tak diperiksa didahulukan, supaya
  // seluruh katalog terlewati dalam beberapa hari tanpa membanjiri API Roblox.
  try {
    const UID_CEK_MAX = Number(process.env.UID_AUDIT_MAX || 15);
    const kandidat = Object.entries(games)
      // placeId Den = tempat utama game ini menurut Roblox: sudah terbukti cocok.
      .filter(([, g]) => g.placeId && g.universeId && Number(g.placeId) !== Number(g.rootPlaceId))
      .sort((a, b) => (a[1].uidAt ?? 0) - (b[1].uidAt ?? 0))
      .slice(0, UID_CEK_MAX);
    const beda = [];
    let bisu = 0;
    for (const [id, g] of kandidat) {
      const uid = Number(await resolveUniverse(g.placeId)) || 0;
      if (!uid) { bisu++; g.uidAt = Date.now(); continue; } // tak terjawab bukan berarti cocok
      g.uidAt = Date.now();
      if (uid && uid !== Number(g.universeId)) {
        beda.push({ game: id, tersimpan: Number(g.universeId), dariPlaceId: uid, placeId: g.placeId, players: g.players ?? 0 });
      }
    }
    const P = resolve(dirname(OUT), "identitas-beda.json");
    let lama = [];
    try { lama = JSON.parse(await readFile(P, "utf8")); } catch { /* pertama kali */ }
    const gabung = [...beda, ...lama.filter((x) => !beda.some((b) => b.game === x.game))].slice(0, 200);
    await writeFile(P, JSON.stringify(gabung, null, 1));
    if (beda.length) console.log(`[audit-identitas] ${beda.length} game universeId-nya BEDA dari placeId Den: ${beda.map((b) => b.game).join(", ")}`);
    else console.log(`[audit-identitas] ${kandidat.length - bisu} game diperiksa, identitas cocok semua`);
    if (bisu) console.log(`[audit-identitas] ${bisu} game tak bisa diperiksa (Roblox tak menjawab atau tempatnya hilang)`);
    ukuran = tulisRoblox(dirname(OUT), payload); // uidAt ikut tersimpan
  } catch (e) {
    console.log(`[audit-identitas] dilewati: ${e.message}`);
  }

  // Notif "kode baru" HANYA utk kode yg genuine baru di game yg SUDAH dipantau.
  // `!c.bulk` membuang import-pertama game baru di-discover (mis. sailor-piece 166
  // kode sekaligus) → cegah banjir notif tiap ada game baru.
  // `!denBackfill.has(c.game)`: saat halaman Den sebuah game ditarik PERTAMA
  // KALI, kode Den yang tak dimiliki RoCodes ikut masuk & firstSeenAt-nya = now
  // — padahal itu kode LAMA yang baru kita lihat, bukan kode yang baru rilis.
  // Tanpa saringan ini, backfill Den (304 game) mengirim notif "kode baru" massal
  // DAN memicu video "KODE BARU" utk puluhan game berisi kode berbulan-bulan.
  // Kode yang memang baru rilis tetap tertangkap: make-videos punya jalur "fresh"
  // (tanggal rilis ≤48 jam) yang menyapu semua game tiap run, lepas dari daftar ini.
  // Saringan dipersempit ke KODE-nya, bukan seluruh game: yang ditahan hanya
  // kode yang HANYA dimiliki Den. Kode yang juga muncul di RoCodes berarti baru
  // di sumber yang memang sudah kita baca tiap jam → itu genuine baru, tetap
  // memicu notif & video walau game-nya kebetulan sedang backfill run ini.
  const denSaja = (c) => {
    const src = c.sources?.length ? c.sources : [c.source];
    return src.length === 1 && src[0] === "Roblox Den";
  };
  // "Kode baru" = baru DIRILIS, bukan sekadar baru KITA LIHAT. Sumber bisa
  // sewaktu-waktu menambahkan kode lama ke daftarnya (mis. RoCodes memunculkan
  // 5YearSL2! & Year5ShindoLife! Shindo Life pada 2 Agu 2026, padahal rilisnya
  // 23 Des 2025 — 222 hari sebelumnya). Tanpa saringan usia, kode setengah tahun
  // memicu notifikasi "kode baru" dan video berjudul "KODE BARU!".
  // Kode TANPA tanggal rilis dibiarkan lolos: umurnya tak diketahui, dan itu
  // beda dari diketahui-tua.
  const USIA_BARU_MS = Number(process.env.NEW_MAX_AGE_DAYS || 7) * 24 * 3600 * 1000;
  const nowMsBaru = Date.parse(now);
  // Kode BERTANGGAL dinilai dari usia rilis. Kode TANPA tanggal (praktis semua
  // kode Den — halaman mereka tak pernah memberi tanggal) kini harus membawa
  // penanda "NEW CODE" dari Den. Sebelumnya semua kode tak bertanggal lolos,
  // jadi satu halaman Den berisi 300+ kode lama bisa mengirim puluhan "kode
  // baru" palsu begitu kita pertama kali membacanya.
  const usiaMasukAkal = (c) => {
    const d = Date.parse(c.date ?? "") || 0;
    if (d > 0) return nowMsBaru - d <= USIA_BARU_MS;
    if (c.srcNew !== true) return false;
    // Penanda NEW menempel sampai halamannya diperiksa ulang, jadi ia harus
    // dinilai dari kapan pemeriksaan itu terjadi (srcNewAt), bukan dari kapan
    // KITA menemukannya. Tanpa itu, game yang halamannya terakhir dicek pekan
    // lalu tetap mengirim "kode baru" begitu kita pertama membacanya.
    const at = Number(c.srcNewAt) || 0;
    return at > 0 ? nowMsBaru - at <= USIA_BARU_MS : true;
  };
  const newly = active.filter((c) => c.firstSeenAt === now && c.code && !c.bulk && !(denBackfill.has(c.game) && denSaja(c)) && usiaMasukAkal(c));

  // Probe keandalan <lastmod> kedua sumber — MENCATAT SAJA, tak mengubah alur.
  // Hasilnya menentukan dua keputusan yang belum bisa diambil: (a) apakah gerbang
  // lastmod pada Den memperlambat deteksi, (b) apakah RoCodes boleh ikut
  // digerbangi (memangkas 8.400 permintaan/hari). Lihat src/lastmod-probe.mjs.
  if (newly.length) {
    const PROBE = resolve(dirname(OUT), "lastmod-probe.json");
    let lama = [];
    try { lama = JSON.parse(await readFile(PROBE, "utf8")); } catch { /* pertama kali */ }
    try {
      const roIndex = await fetchRoCodesIndex();
      const sampel = rekamProbe(newly, roIndex, denIndex, mergedGames, lama);
      await writeFile(PROBE, JSON.stringify(sampel, null, 1));
      console.log(ringkasProbe(sampel));
    } catch (e) { console.log("probe lastmod gagal (abaikan):", e.message); }
  }
  // Game yang BARU masuk pantauan run ini (impor pertama). Kodenya bisa lama
  // semua (backfill) → dipakai make-videos utk video "semua kode aktif" pada game
  // besar. TAPI kalau sebuah kode punya tanggal rilis sumber dalam 48 jam, ia
  // benar-benar BARU (situs pun menandainya "New") → dicatat terpisah sbg `fresh`
  // supaya bisa dibuatkan video "KODE BARU" walau gamenya baru & tak sebesar 10K.
  const FRESH_MS = 48 * 3600 * 1000;
  const nowMs = Date.parse(now);
  const bulk = {};
  for (const c of active) {
    if (c.firstSeenAt !== now || !c.code || !c.bulk) continue;
    if (c.editorial && prev.games?.[c.game]) continue; // game lama: bukan impor pertama. Game baru tetap dicatat supaya halamannya dikabarkan ke IndexNow
    const b = (bulk[c.game] ??= { count: 0, fresh: [] });
    b.count++;
    const d = Date.parse(c.date ?? "");
    if (d > 0 && nowMs - d <= FRESH_MS && !c.perm) b.fresh.push({ code: c.code, reward: c.reward ?? "" });
  }
  const bulkGames = Object.entries(bulk).map(([game, b]) => ({ game, count: b.count, fresh: b.fresh }));
  // Halaman baru yang kodenya hanya di deskripsi resmi tak punya kode di `active`, tapi tetap perlu dikabarkan ke IndexNow.
  for (const [id, g] of Object.entries(mergedGames)) if (g.tanpaPrimer && !prev.games?.[id] && !bulk[id]) bulkGames.push({ game: id, count: 0, fresh: [] });
  await writeFile(resolve(dirname(OUT), "new-roblox-codes.json"), JSON.stringify({ generatedAt: now, codes: newly, bulkGames }, null, 2));

  console.log(
    `✓ data/roblox-codes.json — ${payload.counts.active} aktif, ${payload.counts.archived} arsip ` +
      `(+${newlyArchived} baru diarsipkan), ${covered.size}/${entries.length} game OK, ${Object.keys(mergedGames).length} total` +
      (failed ? `, ${failed} gagal` : ""),
  );
  console.log(`  ukuran: ${ringkasUkuran(ukuran)}`);
}

main().catch((e) => {
  console.error("fetch-roblox gagal:", e);
  process.exit(1);
});
