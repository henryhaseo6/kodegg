// Penggabungan hasil tarikan baru dengan state sebelumnya.
//
// Tiga tanggung jawab:
//  1. firstSeenAt — kapan worker PERTAMA melihat kode ini. Nilai lama selalu
//     dipertahankan; mengisi label "Terpantau sejak" untuk kode tanpa tanggal
//     sumber.
//  2. Arsip EKSPLISIT — kode yang sumber tandai kadaluarsa (mis. section Legacy
//     wiki) langsung dimasukkan ke arsip → database arsip terisi dari awal.
//  3. Arsip OTOMATIS — kode aktif yang hilang dari sumber dianggap expired dan
//     DIPINDAH ke arsip. Tidak pernah dihapus (arsip = database).
//  4. Arsip lewat endsAt — kode yang WAKTU BERAKHIRNYA SUDAH LEWAT, walau sumber
//     masih memajangnya sebagai aktif. Lihat catatan di bawah.
//
// Pengaman: hanya kode milik game yang tarikannya SUKSES yang boleh diarsipkan
// otomatis (biar sumber down tak mengarsipkan massal). Arsip eksplisit tidak
// kena pengaman ini karena memang ditandai kadaluarsa oleh sumber.
//
// "Sukses" dihitung per GAME, dan itu tak cukup untuk game bersumber banyak
// (21 Des 2026): crimsonwitch gagal dibuka satu run, wiki Infinity Nikki sukses,
// gamenya terhitung aman, lalu ±20 kode yang HANYA dicatat crimsonwitch diarsip
// "hilang" padahal berlaku sampai 5 Jan. Karena itu ada lapis kedua per SUMBER,
// opsi `tarikan`: kode yang semua sumbernya gagal ditarik run ini ikut ditahan.
//
// ARAH SEBALIKNYA: VONIS MATI DIINGAT (21 Des 2026). Vonis ("wiki mencatat
// COETTFFR36 di Legacy") dulu hanya dihitung dari tarikan run itu. Begitu wiki
// gagal satu run, vonisnya lenyap, "aktif menang", dan 22 kode Honkai Impact 3rd
// yang mati bertahun-tahun tampil aktif lagi karena hoyo-codes masih memajangnya
// (game.guide gagal → 11 kode AFK Arena, Epic Seven, Endfield). Kini tiap entri
// arsip menyimpan `vonis`: nama semua sumber yang menyatakannya mati. Selama salah
// satunya gagal ditarik, kodenya tetap di arsip; sumber itu terbaca dan tak lagi
// memvonisnya → namanya dicoret dan kodenya boleh hidup lagi. Yang disimpan nama
// SITUSNYA, bukan `source` entrinya: arsip editorial semuanya ber-source
// "editorial", dan `source` cuma mencatat siapa yang pertama mengarsipkan.
//
// TANGGUNG JAWAB (4) DULU TIDAK ADA, dan itu membuat kode mati bertahan di
// etalase selama sumbernya belum merapikan tabelnya sendiri. Terlihat 13 Agu
// 2026 di Wuthering Waves: situs memajang 4 kode aktif padahal cuma
// WUTHERINGGIFT yang hidup. HEARTOFSWORD, ETERNALFLAME, dan THEANSWER mati 9
// Agu 08:59 PT — dan kita SUDAH TAHU itu: ketiganya tersimpan dengan
// endsAt "2026-08-09T15:59:00.000Z", dibaca benar oleh parser wiki. Yang tak ada
// cuma satu baris yang menegakkannya.
//
// Kenapa lolos begitu lama: satu-satunya pemicu arsip otomatis adalah kode
// HILANG dari sumber. Fandom wiki tidak menghapus baris yang kedaluwarsa — ia
// membiarkannya di tabel (bahkan tetap berlatar hijau), jadi kodenya tak pernah
// "hilang" dan tak pernah diarsipkan. Sumber lain (wuwastatus) sudah benar
// memindahkannya ke arsip, tapi kode yang cuma dipegang wiki tak tertolong.
//
// Jalur ROBLOX sudah punya aturan ini sejak lama (fetch-roblox.mjs: "endsAt
// sudah lewat → definitif, tanpa grace", expiredBy "endsAt"); jalur mobile/gacha
// tak pernah kebagian. Ditaruh di sini, bukan di fetch-codes.mjs, supaya kedua
// pipeline dijaga aturan yang sama — di Roblox ia jadi jaring lapis kedua yang
// tak mengubah apa-apa karena keputusannya sudah diambil lebih dulu.
//
// TANPA GRACE, sengaja. Grace 48 jam yang dipakai aturan lain melindungi kode
// BARU dari sumber yang telat update — itu soal tebakan. endsAt bukan tebakan:
// sumbernya sendiri yang menyatakan kapan kode berhenti berlaku. Menahannya
// hanya memperpanjang umur kode yang sudah pasti mati di tangan pembaca.

import { codeKey } from "./normalize.mjs";
import { kunciKode } from "./deskripsi-kode.mjs";
import { kunciDicabut, waktuMassal, TENGGANG_DICABUT_MS } from "./kode-dicabut.mjs";

/**
 * @param {object[]} freshActive   kode aktif run ini (sudah dedup & difilter)
 * @param {object[]} freshArchive  kode yang sumber tandai kadaluarsa (eksplisit)
 * @param {object}   prev          isi codes.json run sebelumnya
 * @param {Set<string>} covered    id game yang sukses ditarik
 * @param {Set<string>} [opts.pensiun] id game PENSIUN — sumbernya sudah tak ada
 *   sama sekali, jadi "gagal ditarik" bukan lagi keadaan sementara.
 * @param {string}   now           ISO timestamp run ini
 * @param {Map<string,boolean>} [opts.tarikan] "game:sumber" → true (terbaca,
 *   jadi hilangnya kode dari sana bermakna) / false (gagal ditarik). Sumber
 *   tanpa entri tak ikut menentukan: pelengkap (Discord, YouTube), wiki basi,
 *   dan sumber yang sudah dicabut. Jalur Roblox tak memakainya, jadi `vonis` pun
 *   tak dicatat di sana (Roblox punya kunci sendiri: expiredBy "primer").
 * @param {Map<string,boolean>} [opts.tarikanVonis] sama, khusus daftar MATI-nya,
 *   untuk sumber yang nasib kedua daftarnya berbeda (halaman riwayat wiki gagal
 *   sendiri; cross-check editorial batal). Tanpa entri → ikut `tarikan`.
 * @param {Map<string,string>} [opts.diumumkan] kunci kode → waktu pengumuman resmi
 *   terbarunya. Diumumkan ulang SESUDAH diarsip → hidup lagi walau vonisnya diingat.
 * @param {Set<string>} [opts.dicabut] kode yang dicabut developer dari deskripsinya (kodeDicabut):
 *   tenggang "hilang"-nya cuma 12 jam, kecuali hilangnya massal.
 * @param {{ci?: boolean}} opt       ci=true → kunci kode case-INsensitive (jalur
 *   mobile/gacha: sumber menulis kode sama dg kapitalisasi beda). JANGAN untuk
 *   Roblox — di sana kapitalisasi bagian dari kode. Lihat codeKey di normalize.
 */
export function mergeWithPrevious(freshActive, freshArchive, prev, covered, now, { ci = false, sumberBaru = new Set(), pensiun = new Set(), tenggangHilangMs = 0, dicabut = new Set(), tarikan = new Map(), tarikanVonis = new Map(), diumumkan = new Map() } = {}) {
  const K = (item) => codeKey(item, ci);
  const prevActive = prev.active ?? [];
  const prevArchive = prev.archive ?? [];

  const prevByKey = new Map();
  const prevGames = new Set();
  for (const item of [...prevActive, ...prevArchive]) {
    prevByKey.set(K(item), item);
    if (item.game) prevGames.add(item.game);
  }
  const seenBefore = new Map(
    [...prevByKey].map(([k, v]) => [k, v.firstSeenAt ?? v.fetchedAt ?? now]),
  );

  // JEMBATAN KAPITALISASI. Kunci Roblox sengaja case-sensitive — di sana
  // kapitalisasi bagian dari kodenya, dan menyamakan "Farm" dengan "FARM" saat
  // MENUKAR kode bisa keliru. Tapi untuk MEWARISI RIWAYAT, aturan itu justru
  // merusak: sumber menulis kode yang sama dengan kapitalisasi berbeda
  // (RoCodes "FARM", Roblox Den "Farm"), sehingga entri arsip tak ketemu dan
  // kode dianggap belum pernah dilihat.
  //
  // Akibatnya berantai dan tak terlihat: firstSeenAt diisi `now` → kode
  // terhitung "fresh <=48 jam" → grace membuatnya kebal aturan expired → kode
  // yang sudah mati sejak Juli muncul lagi sebagai kode terbaru di beranda.
  // Terjadi 5 Agu 2026 pada Knockout: "FARM" diarsipkan 19 Jul (expiredBy
  // primer), lalu hidup kembali sebagai "Farm".
  //
  // Peta ini HANYA dipakai sebagai cadangan saat kunci persis tak ketemu, dan
  // HANYA untuk mewarisi firstSeenAt/bulk — identitas kode tetap case-sensitive,
  // jadi tak ada kode berbeda yang tergabung karenanya.
  const prevByKeyCI = new Map();
  for (const [k, v] of prevByKey) {
    const kci = k.toLowerCase();
    const lama = prevByKeyCI.get(kci);
    // Yang PALING TUA menang: itulah kapan kode ini benar-benar pertama dilihat.
    if (!lama || (Date.parse(v.firstSeenAt ?? "") || Infinity) < (Date.parse(lama.firstSeenAt ?? "") || Infinity)) prevByKeyCI.set(kci, v);
  }

  // `bulk` = kode yang umurnya TAK DIKETAHUI: bagian dari IMPORT PERTAMA sebuah
  // game (worker baru mulai memantau game ini). Dibedakan dari kode yang baru
  // dirilis di game yang SUDAH dipantau — yang itu genuine baru dan boleh nongol
  // paling atas di sort "Terbaru". Untuk kode tanpa tanggal-rilis sumber, flag
  // ini yang mencegah seluruh katalog game baru membanjiri puncak (lihat
  // site/src/lib/codes.mjs). Sekali di-set, dipertahankan antar-run.
  // Waktu run dipakai dari parameter `now`, BUKAN Date.now(): seluruh fungsi ini
  // memang menerima jamnya dari pemanggil (dan tesnya menyuntikkan jam tetap).
  const nowMs = Date.parse(now) || Date.now();
  /** Kode yang waktu berakhirnya sudah lewat. endsAt null/kosong = tak berbatas
   *  waktu (kode permanen), BUKAN "sudah lewat" — jangan sampai terbalik. */
  const kedaluwarsa = (it) => {
    const t = it?.endsAt ? Date.parse(it.endsAt) : 0;
    return t > 0 && t < nowMs;
  };
  /** Tanda arsip untuk kode ber-endsAt lewat. expiredAt = endsAt (waktu matinya
   *  yang sebenarnya, kita tahu persis), bukan `now` (waktu kita menyadarinya). */
  const tandaiKedaluwarsa = (it) => ({ ...it, status: "expired", expiredBy: "endsAt", expiredAt: it.endsAt });

  // Kode yang sumber pulangkan sebagai aktif tapi endsAt-nya sudah lewat
  // dibelokkan ke jalur arsip eksplisit sebelum apa pun yang lain.
  const freshHidup = [], freshKedaluwarsa = [], tetapMati = [];

  // Kode yang ada di arsip dan sumber pemvonisnya gagal ditarik run ini: daftar
  // aktif sumber lain tak cukup untuk menghidupkannya (lihat catatan di atas).
  const sumberDari = (it) => (it.sources?.length ? it.sources : [it.source]);
  const vonisGagal = (game, s) => (tarikanVonis.get(`${game}:${s}`) ?? tarikan.get(`${game}:${s}`)) === false;
  const arsipLama = new Map(prevArchive.map((it) => [K(it), it]));
  const masihMati = (item) => {
    const dulu = arsipLama.get(K(item));
    if (!dulu) return false;
    // Masa berlaku yang lewat juga vonis, dari sumber yang menyebut tanggalnya. Selama
    // sumbernya gagal, kartu TANPA tanggal dari sumber lain tak membantahnya; tanggal
    // baru yang belum lewat membantahnya.
    const lewat = kedaluwarsa(dulu) && !item.endsAt && sumberDari(dulu).some((s) => tarikan.get(`${item.game}:${s}`) === false);
    // Pemvonis yang kini memajang kodenya sendiri (halaman utama wiki terbaca, riwayatnya
    // tidak) sudah mencabut vonisnya.
    if (!lewat && !(dulu.vonis ?? []).some((s) => vonisGagal(item.game, s) && !sumberDari(item).includes(s))) return false;
    return !(Date.parse(diumumkan.get(K(item)) ?? "") > (Date.parse(dulu.expiredAt ?? "") || 0));
  };
  for (const item of freshActive) (kedaluwarsa(item) ? freshKedaluwarsa : masihMati(item) ? tetapMati : freshHidup).push(item);

  const active = freshHidup.map((item) => {
    const tercatat = prevByKey.get(K(item)) ?? prevByKeyCI.get(K(item).toLowerCase());
    // Kode yang tadinya hanya ada di situs editorial (kode-editorial.mjs) lalu dicatat RoCodes/Den dinilai
    // seperti kode yang baru ditemukan. Kalau tidak, jam ditemukannya milik situs editorial dan kode yang
    // memang baru rilis tak pernah dapat notifikasi.
    const prior = tercatat?.editorial && !item.editorial ? null : tercatat;
    // `bulk` = umur TAK DIKETAHUI, jadi kode tak boleh diperlakukan sebagai baru.
    //
    // Dua keadaan menghasilkan itu, dan yang kedua baru ketahuan 7 Agu 2026:
    //  (a) game baru masuk pantauan — seluruh katalognya baru bagi kita
    //  (b) game LAMA yang baru tersambung ke sebuah sumber — katalog sumber itu
    //      membanjir masuk sekaligus, isinya kode berbulan-bulan
    //
    // Keadaan (b) lolos selama ini karena gamenya sudah ada di prevGames,
    // sehingga bulk=false dan kodenya mendapat rankMs = firstSeen = sekarang —
    // langsung naik ke puncak "Kode Roblox terbaru" di beranda. Terlihat setelah
    // penyambung memperbaiki 23 ikatan Den: Booga Booga, K2 Climbing Simulator,
    // Skibi Defense, dan Hunty Zombies serentak memborong etalase dengan kode
    // lama. Badge BARU sendiri sudah aman (dijaga usiaMasukAkal), tapi URUTAN
    // tidak — dan etalase memajang urutan, bukan badge.
    const baruTersambung = sumberBaru.has(item.game);
    const bulk = prior ? prior.bulk === true : (!prevGames.has(item.game) || baruTersambung);
    // PENULISAN ALTERNATIF, dikumpulkan LINTAS-RUN. mergeCodes hanya melihat
    // ejaan dari sumber yang benar-benar ditarik pada run itu — dan karena
    // gating, kedua primer jarang tertarik bersamaan (Blox Fruits 5 Agu 2026:
    // Den 0,6 jam lalu, RoCodes 29,6 jam lalu). Akibatnya varian nyaris tak
    // pernah terekam, dan yang telanjur terekam hilang di run berikutnya.
    //
    // Tiga sumber varian digabung di sini, tempat riwayat memang dipegang:
    //   item.altCode  — dua sumber terbaca di run yang SAMA
    //   prior.altCode — pernah terekam sebelumnya, jangan sampai hilang
    //   prior.code    — ejaan berubah ANTAR-RUN (ini yang menangkap kasus
    //                   gating: run lalu "FARM", run ini "Farm")
    // `prior` sendiri sudah ditemukan lintas-kapitalisasi lewat prevByKeyCI,
    // jadi perubahan ejaan tak lagi terbaca sebagai kode yang berbeda.
    const dariPrior = prior?.code && prior.code !== item.code ? prior.code : null;
    // "Ejaan lain" HARUS kode yang sama: huruf & angkanya identik, cuma beda
    // huruf besar/kecil atau tanda baca (audit masalah 16, 16 Des 2026). Tanpa
    // penjaga ini, ejaan lama yang salah tempel terbawa selamanya lewat
    // prior.altCode — Legend of Elements LOE500K menawarkan "MUSHROOM", dan
    // Mushroom menawarkan "HAMMER", sisa entri dobel 11 Des.
    const sama = (k) => k && k !== item.code && kunciKode(k) === kunciKode(item.code);
    const alt = [item.altCode, prior?.altCode, dariPrior].find(sama) ?? null;
    const firstSeenAt = prior?.firstSeenAt ?? prior?.fetchedAt ?? now;
    // denSejak (jam kode ditemukan Roblox Den) hanya ada selama Den belum mengujinya →
    // diingat dari run lalu. Dibuang bila kita sudah mengenal kodenya jauh sebelum itu:
    // berarti Den baru mencatat kode lama, bukan kode baru.
    const { denSejak: denIni, ...isi } = item;
    const denSejak = [denIni, prior?.denSejak].find((x) => x && Date.parse(x) <= Date.parse(firstSeenAt) + 36e5) ?? null;
    return {
      ...isi,
      ...(denSejak ? { denSejak } : {}),
      firstSeenAt,
      fetchedAt: now,
      ...(alt && alt !== item.code ? { altCode: alt } : {}),
      ...(bulk ? { bulk: true } : {}),
    };
  });

  const activeKeys = new Set(active.map(K));
  const archiveByKey = new Map();
  for (const item of prevArchive) archiveByKey.set(K(item), item);
  let newlyArchived = 0;

  const addToArchive = (item) => {
    const key = K(item);
    if (activeKeys.has(key)) return; // aktif menang
    const existing = archiveByKey.get(key);
    if (existing) {
      // Backfill data yang dulu kosong (mis. tanggal/reward baru bisa diekstrak
      // di versi worker lebih baru) — entri arsip lama ikut diperkaya, tak beku.
      if (!existing.date && item.date) existing.date = item.date;
      if (!existing.reward && item.reward) existing.reward = item.reward;
      // Tanggal mati yang dulu tak diketahui (diarsip ≤2 jam sejak pertama terlihat, lihat
      // archiveDeathDate di situs), lalu pengumuman developer menyebut masa berlakunya
      // (The Legend of Neverland BlackCat & Bloom3rd, 18 Des 2026).
      const diarsip = Date.parse(existing.expiredAt ?? ""), terlihat = Date.parse(existing.firstSeenAt ?? "");
      if (item.expiredBy === "sumber" && kedaluwarsa(item) && !existing.endsAt && Math.abs(diarsip - terlihat) < 2 * 36e5) {
        existing.endsAt = item.endsAt;
        existing.expiredAt = item.endsAt;
      }
      // Masa berlaku dari developer menang atas tanggal situs lain: kode tak mungkin mati SESUDAH batas resminya
      // (NTE DRAGONGIRL habis 28 Jul 2026, tapi tercatat 16 Des, saat situs lain akhirnya mencabutnya; 21 Des 2026).
      // Cuma memajukan tanggal, jadi kode yang mati lebih cepat karena kuotanya habis tak ikut berubah.
      if (item.source === "Discord resmi" && existing.source !== "Discord resmi" && item.expiredBy === "sumber" && kedaluwarsa(item)
        && Date.parse(item.endsAt) < Math.min(diarsip, Date.parse(existing.endsAt ?? "") || Infinity) && !(Date.parse(existing.date ?? "") > Date.parse(item.endsAt))) {
        existing.endsAt = item.endsAt;
        existing.expiredAt = item.endsAt;
      }
      // Vonis PRIMER mengunci (audit masalah 13, 16 Des 2026). Alasan arsip dulu
      // tak pernah diperbarui, jadi kode yang diarsip lewat jalur lemah (hilang,
      // sepi-den, cek-mandek, editorial, atau entri lama tanpa alasan) tetap
      // berlabel lemah walau RoCodes/Den kemudian menyatakannya expired — dan
      // kunci "mati tetap mati" (hanya untuk expiredBy "primer") tak menjaganya.
      // 5.104 entri seperti itu terukur. Vonis uji lapangan tak ditimpa.
      if (item.expiredBy === "primer" && existing.expiredBy !== "primer" && existing.expiredBy !== "uji-manual") {
        existing.expiredBy = "primer";
      }
      return;
    }
    archiveByKey.set(key, {
      ...item,
      status: "expired",
      expiredAt: item.expiredAt ?? now,
      firstSeenAt: seenBefore.get(key) ?? item.firstSeenAt ?? now,
      // Alasan diarsipkan. Sumber sudah menetapkannya (endsAt/primer/editorial);
      // yang sampai sini tanpa alasan berarti kode HILANG dari sumber — lenyap
      // begitu saja tanpa ada yang menyatakannya expired.
      expiredBy: item.expiredBy ?? "hilang",
    });
    newlyArchived += 1;
  };

  // (2) Arsip eksplisit dari sumber (section Legacy/Expired).
  // Sumber yang cuma menyebut KODE-nya (editorial: huruf besar, tanpa reward)
  // mewarisi ejaan & reward dari entri AKTIF sebelumnya. Tanpa ini kode aktif
  // "Glory321" (Dragon Traveler, Des 2026) diarsip sebagai "GLORY321" tanpa
  // hadiah — dan entri aktifnya yang lengkap dilewati di langkah (3).
  const prevAktifByKey = new Map(prevActive.map((p) => [K(p), p]));
  for (const item of freshArchive) {
    const lama = prevAktifByKey.get(K(item));
    if (!lama) {
      addToArchive(item);
      continue;
    }
    const { stale: _s, ...l } = lama;
    addToArchive({ ...l, ...item, code: l.code, reward: item.reward ?? l.reward ?? null, date: item.date ?? l.date });
  }

  // (4) Arsip lewat endsAt: sumber masih memajangnya, waktunya sudah habis.
  for (const item of freshKedaluwarsa) addToArchive(tandaiKedaluwarsa(item));

  // TENGGANG "HILANG" (opsi tenggangHilangMs; dipakai jalur Roblox sejak 16 Des
  // 2026). Kode yang lenyap dari halaman sumber TANPA vonis expired dulu langsung
  // diarsip. Tapi Roblox Den menyajikan versi halaman yang lebih tua ke bot, dan
  // versinya berganti-ganti: 14 Des 17:03 UTC halaman 74 game mundur sekaligus
  // dan 204 kode diarsip "hilang" dalam satu jam — termasuk Garden Tower Defense
  // REINDEER & SNOWBALL, yang empat situs editorial sebut satu-satunya kode yang
  // masih jalan. 415 dari 416 arsip "hilang" sepekan itu kode Den saja.
  // Kini kode semacam itu tetap aktif dengan CEK DULU (`srcCheck`) selama masa
  // tenggang, dihitung dari `hilangSejak`; muncul lagi di sumber → normal lagi;
  // tenggang habis → baru diarsip "hilang" (dengan hilangSejak tetap tercatat,
  // supaya tak dihidupkan lagi oleh langkah di bawah).
  // Yang juga dicabut developernya dari deskripsi resmi: tenggangnya 12 jam (kode-dicabut.mjs).
  const massal = dicabut.size ? waktuMassal([...prevActive, ...prevArchive]) : new Set();
  const lamaTenggang = (item, sejak) => (dicabut.has(kunciDicabut(item.game, item.code)) && !massal.has(sejak) ? Math.min(tenggangHilangMs, TENGGANG_DICABUT_MS) : tenggangHilangMs);
  const dalamTenggang = (item, sejak) => tenggangHilangMs > 0 && nowMs - (Date.parse(sejak ?? "") || 0) < lamaTenggang(item, sejak);
  const tahanHilang = (item, sejak) => {
    active.push({ ...item, fetchedAt: item.fetchedAt ?? now, hilangSejak: sejak, srcCheck: true });
    activeKeys.add(K(item));
  };
  // Arsip "hilang" yang masih DALAM tenggang (termasuk yang terjadi sebelum
  // aturan ini ada) dikembalikan ke daftar aktif — kecuali run ini sumbernya
  // justru memvonisnya (freshArchive/endsAt) atau gamenya tak tertarik.
  if (tenggangHilangMs > 0) {
    const vonis = new Set([...freshArchive, ...freshKedaluwarsa].map(K));
    for (const [key, item] of [...archiveByKey]) {
      if (item.expiredBy !== "hilang" || activeKeys.has(key) || vonis.has(key) || !covered.has(item.game)) continue;
      const sejak = item.hilangSejak ?? item.expiredAt;
      if (!dalamTenggang(item, sejak) || kedaluwarsa(item)) continue;
      const { status: _st, expiredAt: _ea, expiredBy: _eb, ...sisa } = item;
      archiveByKey.delete(key);
      tahanHilang(sisa, sejak);
    }
  }

  /** Ada sumber kode ini yang gagal ditarik, dan tak satu pun sumbernya terbaca. */
  const sumberGagal = (item) => {
    const hasil = sumberDari(item).map((s) => tarikan.get(`${item.game}:${s}`));
    return hasil.includes(false) && !hasil.includes(true);
  };

  // (3) Arsip otomatis: kode aktif sebelumnya yang kini hilang.
  for (const item of prevActive) {
    const key = K(item);
    if (activeKeys.has(key) || archiveByKey.has(key)) continue;
    // Nasib kode editorial sudah diputus fetch-roblox. Yang tak dikembalikannya berarti kini dicatat
    // RoCodes/Den dengan ejaan lain; menahannya sebagai "hilang" menampilkan satu kode dua kali.
    if (item.editorial && covered.has(item.game)) continue;
    // Game PENSIUN: sumbernya sudah dicabut, bukan sedang ngadat. Menahannya
    // sbg `stale` berarti memajang kode yang tak akan pernah diverifikasi lagi
    // (Guardian Tales: 39 hari). Arsipkan — kodenya TIDAK hilang, statusnya
    // saja yang jujur, dan alarm "MOBILE beku" padam karena tak ada kode
    // aktif yang tersisa untuk dihitung.
    if (pensiun.has(item.game)) {
      addToArchive({ ...item, expiredBy: "pensiun" });
      continue;
    }
    if (!covered.has(item.game) || sumberGagal(item)) {
      // Sumber game ini (atau semua sumber kode ini) gagal ditarik → hilangnya
      // tak bermakna. Pertahankan.
      //
      // KECUALI endsAt-nya sudah lewat. Pengaman ini melindungi kode yang
      // nasibnya TAK DIKETAHUI karena sumber down; kode yang waktu berakhirnya
      // sudah lewat nasibnya justru satu-satunya yang kita tahu pasti. Tanpa
      // pengecualian ini, sumber yang mati berhari-hari (kejadian nyata: NIKKE
      // ~10 hari, Guardian Tales ~24 hari) menahan kode mati tetap tayang.
      if (!kedaluwarsa(item)) {
        active.push({ ...item, fetchedAt: item.fetchedAt ?? now, stale: true });
        activeKeys.add(key);
        continue;
      }
      addToArchive(tandaiKedaluwarsa(item));
      continue;
    }
    if (kedaluwarsa(item)) { addToArchive(tandaiKedaluwarsa(item)); continue; }
    if (tenggangHilangMs > 0) {
      const sejak = item.hilangSejak ?? now;
      if (dalamTenggang(item, sejak)) { tahanHilang(item, sejak); continue; }
      const { srcCheck: _sc, ...sisa } = item;
      addToArchive({ ...sisa, hilangSejak: sejak });
      continue;
    }
    addToArchive(item);
  }

  // Catat siapa saja yang memvonis tiap entri arsip: vonis run ini + vonis lama dari
  // sumber yang gagal ditarik. Vonis lama dari sumber yang terbaca (atau yang sudah
  // dicabut dari bot) tak diteruskan. "kuota" cuma perkiraan habis, bukan vonis.
  if (tarikan.size) {
    const vonisIni = new Map();
    for (const item of freshArchive) {
      if (item.expiredBy === "kuota") continue;
      const v = vonisIni.get(K(item)) ?? new Set();
      for (const s of item.vonis ?? [item.source]) if (s) v.add(s);
      vonisIni.set(K(item), v);
    }
    for (const [key, item] of archiveByKey) {
      const v = [...new Set([...(vonisIni.get(key) ?? []), ...(item.vonis ?? []).filter((s) => vonisGagal(item.game, s))])].sort();
      if (v.length) item.vonis = v;
      else delete item.vonis;
    }
  }

  // Kode yang HIDUP LAGI: sempat diarsipkan (hilang dari sumber), lalu muncul
  // kembali di run berikutnya. Entrinya tetap tertinggal di arsip karena arsip
  // di-seed dari prevArchive dan addToArchive cuma menolak MENAMBAH yg aktif —
  // bukan membuang yg sudah telanjur ada. Akibatnya satu kode tampil sbg AKTIF
  // sekaligus EXPIRED di halaman game (situs tak menyaring arsip thd aktif), dan
  // hitungan "N di arsip" ikut menggelembung. Kejadian 1 Agt 2026: 521 kode
  // Roblox di 45 game (Sailor Piece: 162 dari 171 kode aktifnya juga di arsip).
  // Ini BUKAN menghapus riwayat — kodenya tetap ada, statusnya saja yang benar.
  // Saat nanti benar-benar expired, ia diarsipkan lagi lewat jalur normal.
  // Perbandingan di sini SELALU case-insensitive, termasuk untuk Roblox yang
  // identitas kodenya case-sensitive. Alasannya beda: ini bukan menggabungkan
  // dua kode aktif (yg memang harus dibedakan), tapi mencegah arsip mengklaim
  // "expired" untuk kode yang huruf-hurufnya SAMA dg yg sedang aktif — mis.
  // gakuran "UMA" (aktif, RoCodes) vs "Uma" (arsip, sumber lain). Kodenya jelas
  // berfungsi; melabelinya expired menyesatkan visitor.
  const aktifCI = new Set(active.map((it) => `${it.game ?? "-"}:${String(it.code ?? "").toLowerCase()}`));
  const arsip = [...archiveByKey.values()].filter((it) => !aktifCI.has(`${it.game ?? "-"}:${String(it.code ?? "").toLowerCase()}`));
  return { active, archive: arsip, newlyArchived, tetapMati };
}
