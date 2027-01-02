// Menyusun laporan pengunjung harian (dan mingguan tiap Senin) dari isi penghitung anonim
// (ringkasan-hari.mjs, satu berkas per hari). Hasilnya Markdown: baris pertama judul, sisanya isi.
// Hanya untuk repo PRIVAT dan email pemilik situs; angkanya tak pernah dicetak di log atau
// masuk repo ini. Murni, dites di worker/test/laporan-pengunjung.test.mjs.

/** Hari WIB pertama yang datanya utuh. Sebelum itu angkanya kosong atau cuma sebagian hari. */
export const MULAI = { asli: "2027-01-03", masuk: "2026-12-27", halaman: "2027-01-02" }; // halaman: hari pertamanya baru dari 19.11 WIB
const BATAS_TULIS = 100_000; // baris per hari, paket gratis D1

const geser = (hari, n) => new Date(Date.parse(`${hari}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
export const hariSebelum = (hari, n = 1) => geser(hari, -n);
const tgl = (hari, opsi) => new Intl.DateTimeFormat("id-ID", { timeZone: "UTC", ...opsi }).format(new Date(`${hari}T00:00:00Z`));
export const panjang = (hari) => tgl(hari, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
export const pendek = (hari) => tgl(hari, { day: "numeric", month: "short" });
export const ang = (n) => (n == null ? "belum ada" : Math.round(n).toLocaleString("id-ID"));
export const persen = (a, b) => (b ? `${Math.round((100 * a) / b)}%` : "0%");
export const lama = (d) => (d >= 3600 ? `${Math.floor(d / 3600)} jam ${Math.floor((d % 3600) / 60)} mnt` : d >= 60 ? `${Math.floor(d / 60)} mnt ${Math.floor(d % 60)} dtk` : `${Math.round(d)} dtk`);
/** Teks dari luar (kata pencarian, nama situs): dalam kode, jadi tak bisa menyebut orang atau jadi tautan. */
const mentah = (s) => `\`${String(s).replace(/[`|\n\r]/g, " ")}\``;
const jumlah = (o) => Object.values(o ?? {}).reduce((a, b) => a + b, 0);
export const urut = (o, n = Infinity) => Object.entries(o ?? {}).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)).slice(0, n);
export const tambah = (o, k, n) => ((o[k] = (o[k] ?? 0) + n), o);
/** Jumlahkan kunci menurut bagian tertentu: kelompok({ "google>US": 3 }, (k) => "google"). */
export const kelompok = (o, f) => Object.entries(o ?? {}).reduce((a, [k, n]) => { const g = f(k); return g == null ? a : tambah(a, g, n); }, {});
export const kiri = (k) => k.slice(0, k.indexOf(">")), kanan = (k) => k.slice(k.indexOf(">") + 1);
export const tabel = (kepala, baris) => [`| ${kepala.join(" | ")} |`, `|${kepala.map((_, i) => (i ? "--:" : "---")).join("|")}|`, ...baris.map((b) => `| ${b.join(" | ")} |`)].join("\n");

const SUMBER = { langsung: "Langsung", aplikasi: "Aplikasi KodeGG", chatgpt: "ChatGPT", google: "Google", bing: "Bing", youtube: "YouTube", duckduckgo: "DuckDuckGo", x: "X (Twitter)", tiktok: "TikTok", whatsapp: "WhatsApp", lain: "Situs lain" };
export const namaSumber = (s) => SUMBER[s] ?? (/[.:]/.test(s) ? mentah(s) : s[0].toUpperCase() + s.slice(1));
const NEGARA = new Intl.DisplayNames(["id"], { type: "region" });
function namaNegara(k) {
  if (k === "XX") return "Tidak diketahui";
  if (k === "T1") return "Tor";
  try {
    return NEGARA.of(k) ?? k;
  } catch {
    return k;
  }
}
export const KLIK = { discord: "Discord", mainkan: "Main game", youtube: "YouTube", tukar: "Tukar kode", isi: "Daftar isi", "game-lain": "Game lain", luar: "Tautan luar lain", salin: "Salin kode", vote: "Vote kode", lapor: "Lapor kode", cari: "Kotak pencarian", saring: "Saringan", buka: "Buka bagian terlipat atau lihat lagi", event: "Lihat event", bagikan: "Bagikan", favorit: "Favorit", notif: "Lonceng notifikasi", pasang: "Pasang aplikasi" };
const BERANDA = { cari: "Pencarian", header: "Menu atas", navbawah: "Menu bawah", footer: "Kaki halaman", hero: "Bagian atas", chip: "Game populer di atas", stats: "Kotak angka", pop: "Game populer", baru: "Baru masuk", end: "Berakhir segera", hot: "Roblox teramai", mine: "Game kamu", panduan: "Panduan terpopuler", "panduan-baru": "Panduan terbaru", promo: "Kode promo Roblox", update: "Update game terbaru", lain: "Lainnya" };
const JENIS_HAL = { panduan: "panduan", guide: "panduan", update: "update", updates: "update", event: "event", events: "event", hero: "hero", heroes: "hero", karakter: "karakter", characters: "karakter", riwayat: "riwayat", changelog: "riwayat" };
const HAL = { "": "Beranda", "kode-redeem": "Daftar kode", codes: "Daftar kode", jelajah: "Jelajah game", discover: "Jelajah game", panduan: "Daftar panduan", guides: "Daftar panduan", berita: "Berita", news: "Berita", kalender: "Kalender", calendar: "Kalender", roblox: "Daftar Roblox" };
const rapi = (slug) => slug.replace(/-/g, " ").replace(/\b[a-z]/g, (c) => c.toUpperCase());

/** `nama`: Map "roblox/fisch" → "Fisch" (dari /cari-game.json). */
export function penamaan(nama = new Map()) {
  const game = (p) => nama.get(p) ?? rapi(p.split("/")[1] ?? p);
  /** "en/roblox/fisch/guide/nevermoor" → "Fisch, panduan: nevermoor (EN)" */
  const hal = (h) => {
    const [bahasa, ...sisa] = h.split("/"), [a, b, c, d] = sisa, ujung = ` (${bahasa.toUpperCase()})`;
    if ((a === "game" || a === "roblox") && b && (c || nama.has(`${a}/${b}`))) return game(`${a}/${b}`) + (c ? `, ${JENIS_HAL[c] ?? c}${d ? `: ${d.replace(/-/g, " ")}` : ""}` : ", kode") + ujung;
    return (HAL[sisa.join("/")] ?? rapi(sisa.join(" "))) + ujung;
  };
  return { game, hal, tautan: (h) => `[${hal(h)}](https://kodegg.com/${h}/)` };
}

/** Banyak hari → satu, dengan bentuk yang sama. Hari yang tak ada dilewati. */
export function gabung(hari) {
  const o = { hitung: {}, halaman: {}, app: {}, suara: 0, laporan: 0 };
  for (const h of hari.filter(Boolean)) {
    for (const [j, x] of Object.entries(h.hitung ?? {})) for (const [k, n] of Object.entries(x)) tambah((o.hitung[j] ??= {}), k, n);
    for (const [k, v] of Object.entries(h.halaman ?? {})) o.halaman[k] = (o.halaman[k] ?? v.map(() => 0)).map((n, i) => n + v[i]);
    for (const [k, n] of Object.entries(h.app ?? {})) tambah(o.app, k, n);
    o.suara += h.suara ?? 0;
    o.laporan += h.laporan ?? 0;
  }
  return o;
}

/** Angka pokok satu hari atau satu rentang. `null` = belum dicatat waktu itu. */
function pokok(d, dari) {
  if (!d) return {};
  const asli = dari >= MULAI.asli, hal = Object.values(d.halaman).reduce((a, v) => a.map((n, i) => n + v[i]), [0, 0, 0, 0, 0, 0]);
  return {
    asli: asli ? jumlah(d.hitung["masuk-asli"]) : null,
    masuk: dari >= MULAI.masuk ? jumlah(d.hitung.masuk) : null,
    dilihat: asli ? hal[0] : null,
    detik: asli && hal[0] ? hal[4] / hal[0] : null,
    hp: asli && hal[0] ? hal[5] / hal[0] : null,
    salin: jumlah(d.hitung.salin),
    buka: d.app.sesi ?? 0,
    pasang: d.app.pasang ?? 0,
    suara: d.suara,
    laporan: d.laporan,
  };
}
export const beda = (a, b) => (a == null || !b ? "" : a === b ? "sama" : `${a > b ? "naik" : "turun"} ${Math.round((100 * Math.abs(a - b)) / b)}%`);

function tabelPokok(kolom) {
  const baris = [
    ["Kunjungan orang asli", "asli", ang],
    ["Semua kunjungan, termasuk bot", "masuk", ang],
    ["Halaman dilihat orang", "dilihat", ang],
    ["Rata-rata lama per halaman", "detik", (x) => (x == null ? "belum ada" : lama(x))],
    ["Pakai HP atau tablet", "hp", (x) => (x == null ? "belum ada" : `${Math.round(100 * x)}%`)],
    ["Kode disalin", "salin", ang],
    ["Aplikasi dibuka", "buka", ang],
    ["Aplikasi dipasang", "pasang", ang],
    ["Vote kode", "suara", ang],
    ["Laporan kode", "laporan", ang],
  ];
  return tabel(["", ...kolom.map((k) => k.judul)], baris.map(([nama, k, f]) => [nama, ...kolom.map(({ p }) => (p[k] === undefined ? "belum ada" : f(p[k])))]));
}

/** "en/roblox/fisch/guide" → "roblox/fisch"; null untuk halaman yang bukan milik satu game. */
export const gameHal = (h) => /^(?:id|en)\/((?:game|roblox)\/(?!(?:genre|promo-codes|codes-this-week)(?:\/|$))[a-z0-9-]+)/.exec(h)?.[1] ?? null;
/** Kunjungan halaman per game: dari orang asli bila semua harinya sudah tercatat, kalau belum dari semua pembukaan. */
const perGame = (d, asli) => (asli ? kelompok(Object.fromEntries(Object.entries(d.halaman).map(([h, v]) => [h, v[0]])), gameHal) : (d.hitung.buka ?? {}));
const pathGame = (k) => k.replace(/^(semua|komunitas|kode):/, "");

/**
 * Game yang ramai dan yang naik, dari data situs sendiri (Bing dan GSC telat 2 sampai 3 hari).
 * `rata`: rata-rata per hari sebelumnya (atau angka minggu sebelumnya), null bila belum cukup.
 */
function tren(d, { kini, rata, gerak, judulRata, nm, lengkap }) {
  const dicari = kelompok(d.hitung["cari-klik"], pathGame), salin = kelompok(d.hitung.salin, pathGame), asal = {};
  for (const [k, n] of Object.entries(d.hitung["masuk-hal"] ?? {})) { const g = gameHal(kanan(k)); if (g) tambah((asal[g] ??= {}), kiri(k), n); }
  const pilih = [...new Set([...urut(kini, 15).map(([k]) => k), ...(gerak?.naik ?? []).map((x) => x.k), ...urut(dicari, 5).map(([k]) => k)])].sort((a, b) => (kini[b] ?? 0) - (kini[a] ?? 0));
  if (!pilih.length) return null;
  const ubah = (k) => { const a = kini[k] ?? 0, b = rata[k] ?? 0; return b < 3 ? (a >= 10 ? "**baru ramai**" : "") : a >= 20 && a >= 1.3 * b ? `**${beda(a, b)}**` : beda(a, b); };
  return tabel(["Game", "Dibuka", ...(rata ? [judulRata, "Perubahan"] : []), "Dicari di situs", "Kode disalin", "Datang terutama dari"],
    pilih.map((k) => [lengkap ? `[${nm.game(k)}](${lengkap}#${jangkar(nm.game(k))})` : nm.game(k), ang(kini[k] ?? 0), ...(rata ? [ang(rata[k] ?? 0), ubah(k)] : []), ang(dicari[k] ?? 0), ang(salin[k] ?? 0), urut(asal[k], 2).map(([s, n]) => `${namaSumber(s)} ${ang(n)}`).join(", ")]));
}
/** Jangkar judul buatan GitHub: "Honkai: Star Rail" → "honkai-star-rail". */
export const jangkar = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, "").replace(/\s/g, "-");
/** Yang naik dan turun paling banyak dibanding angka pembanding (sudah disamakan panjangnya). */
function pergerakan(kini, dulu, { min = 20, rasio = 0.3, n = 5 } = {}) {
  const semua = [...new Set([...Object.keys(kini), ...Object.keys(dulu)])]
    .map((k) => ({ k, a: kini[k] ?? 0, b: dulu[k] ?? 0 }))
    .filter(({ a, b }) => Math.max(a, b) >= min && Math.abs(a - b) >= rasio * Math.max(b, 1));
  return { naik: semua.filter((x) => x.a > x.b).sort((x, y) => y.a - y.b - (x.a - x.b)).slice(0, n), turun: semua.filter((x) => x.a < x.b).sort((x, y) => x.a - x.b - (y.a - y.b)).slice(0, n) };
}

/** Bagian rincian, dipakai laporan harian dan mingguan. */
function rincian(d, { asli, nm, skala = 1 }) {
  const out = [], bagian = (judul, isi, ket = "") => isi && out.push(`## ${judul}`, ...(ket ? [ket] : []), isi);
  const H = d.hitung, per = (j, f) => kelompok(H[j], f);
  const baris = (o, n, f) => (Object.keys(o).length ? urut(o, n).map(f) : null);
  const daftar = (b) => b && b.map((x) => `- ${x}`).join("\n");

  const masuk = per("masuk", kiri), nyata = per("masuk-asli", kiri), salin = per("masuk-salin", kiri);
  const acuan = asli ? nyata : masuk;
  const s = baris(acuan, 12, ([k]) => (asli ? [namaSumber(k), ang(nyata[k]), persen(nyata[k], masuk[k] ?? nyata[k]), ang(salin[k] ?? 0)] : [namaSumber(k), ang(masuk[k]), ang(salin[k] ?? 0)]));
  bagian("Datang dari mana", s && tabel(asli ? ["Sumber", "Orang asli", "Dari semua", "Menyalin kode"] : ["Sumber", "Semua kunjungan", "Menyalin kode"], s),
    asli ? "\"Dari semua\" = berapa persen kunjungan sumber itu yang benar-benar orang. Sisanya bot, atau orang yang langsung menutup halaman." : "");
  const negara = baris(per(asli ? "masuk-asli" : "masuk", kanan), 10, ([k, n]) => `${namaNegara(k)} ${ang(n)}`);
  bagian("Negara", negara && negara.join(", "));

  const hal = Object.entries(d.halaman).sort((a, b) => b[1][0] - a[1][0] || (a[0] < b[0] ? -1 : 1));
  const kolom = ["Halaman", "Dibuka", "Rata-rata", "30 dtk+", "Sampai habis", "HP"];
  const sel = ([h, v]) => [nm.tautan(h), ang(v[0]), lama(v[4] / Math.max(1, v[0])), persen(v[1], v[0]), persen(v[3], v[0]), persen(v[5], v[0])];
  const ramai = hal.filter(([, v]) => v[0] > 0).slice(0, 15);
  if (asli) bagian("Halaman paling banyak dibuka orang", ramai.length && tabel(kolom, ramai.map(sel)));
  const cepat = hal.filter(([h, v]) => /\/(guide|panduan)(\/|$)/.test(h) && v[0] >= 15 * skala && v[1] / v[0] < 0.4).sort((a, b) => a[1][1] / a[1][0] - b[1][1] / b[1][0]).slice(0, 5);
  if (asli) bagian("Panduan yang cepat ditutup", cepat.length && tabel(kolom, cepat.map(sel)), "Kurang dari 40% pembacanya bertahan 30 detik. Isinya mungkin belum menjawab yang dicari.");

  bagian("Halaman pertama per sumber", daftar(baris(H["masuk-hal"] ?? {}, 10, ([k, n]) => `${namaSumber(kiri(k))} → ${nm.tautan(kanan(k))}: ${ang(n)}`)));
  bagian("Pindah dari halaman ke halaman", daftar(baris(H.pindah ?? {}, 10, ([k, n]) => `${nm.hal(kiri(k))} → ${nm.hal(kanan(k))}: ${ang(n)}`)));
  // Sampai 2 Jan 2027 kuncinya per game ("roblox/fisch>discord"), sesudahnya per halaman.
  const tempat = (p) => (/^(game|roblox)\//.test(p) ? nm.game(p) : gameHal(p) ? nm.game(gameHal(p)) : nm.hal(p));
  const klik = per("klik", kanan), klikGame = (b) => urut(kelompok(H.klik, (k) => (kanan(k) === b ? tempat(kiri(k)) : null)), 3).map(([g, n]) => `${g} ${ang(n)}`).join(", ");
  bagian("Yang dipakai di halaman", daftar(baris(klik, 18, ([b, n]) => `${KLIK[b] ?? b}: ${ang(n)} (${klikGame(b)})`)));

  const s2 = baris(per("salin", pathGame), 10, ([g, n]) => `${nm.game(g)} ${ang(n)}`);
  bagian("Kode paling banyak disalin", s2 && s2.join(", "));
  const k1 = baris(H["cari-kosong"] ?? {}, 15, ([k, n]) => `${mentah(k)} ${ang(n)}`);
  bagian("Dicari tapi tidak ketemu", k1 && k1.join(", "));
  const k2 = baris(per("cari-klik", pathGame), 10, ([g, n]) => `${nm.game(g)} ${ang(n)}`);
  bagian("Hasil pencarian yang dibuka", k2 && k2.join(", "));
  const b = baris(per("beranda", kiri), 10, ([k, n]) => `${BERANDA[k] ?? mentah(k)} ${ang(n)}`);
  bagian("Klik di beranda, per bagian", b && b.join(", "));
  return out;
}

function menonjol(d, { asli, nm, gerak, dasar }) {
  const out = [], H = d.hitung, sumber = kelompok(H[asli ? "masuk-asli" : "masuk"], kiri), [s] = urut(sumber, 1);
  if (s) out.push(`Sumber terbesar: **${namaSumber(s[0])}**, ${ang(s[1])} kunjungan (${persen(s[1], jumlah(sumber))} dari ${asli ? "orang asli" : "semua, termasuk bot"}).`);
  const [h] = Object.entries(d.halaman).sort((a, b) => b[1][0] - a[1][0]);
  if (asli && h?.[1][0]) out.push(`Halaman teratas: **${nm.tautan(h[0])}**, ${ang(h[1][0])} kali dibuka, rata-rata ${lama(h[1][4] / h[1][0])}.`);
  const arah = (x) => x.map(({ k, a, b }) => `${nm.game(k)} (${ang(b)} → ${ang(a)})`).join(", ");
  if (gerak?.naik.length) out.push(`Game yang naik dibanding ${dasar}: ${arah(gerak.naik)}.`);
  if (gerak?.turun.length) out.push(`Game yang turun dibanding ${dasar}: ${arah(gerak.turun)}.`);
  const [c] = urut(H["cari-kosong"], 1);
  if (c?.[1] >= 3) out.push(`Paling dicari tapi belum ada: ${mentah(c[0])}, ${ang(c[1])} kali.`);
  return out.map((x) => `- ${x}`).join("\n");
}

/**
 * @param hari "2027-01-03" yang dilaporkan
 * @param data (hari) → isi berkas hari itu, atau null
 * @param nama Map path game → nama
 * @param arsip "pemilik/repo" privat tempat laporan lengkap per halaman (laporan-halaman.mjs) disimpan
 */
export function susunLaporan({ hari, data, nama, arsip }) {
  const nm = penamaan(nama), d = data(hari);
  if (!d) return null;
  const lalu = (n) => hariSebelum(hari, n), kini = pokok(gabung([d]), hari), kemarin = pokok(data(lalu(1)) && gabung([data(lalu(1))]), lalu(1)), pekan = pokok(data(lalu(7)) && gabung([data(lalu(7))]), lalu(7));
  const asli = kini.asli != null, utama = asli ? "asli" : "masuk";
  const naik = beda(kini[utama], kemarin[utama]);
  const judul = `Pengunjung ${panjang(hari)}: ${ang(kini[utama])} ${asli ? "kunjungan orang asli" : "kunjungan (termasuk bot)"}${naik ? `, ${naik}` : ""}`;

  const tujuh = Array.from({ length: 7 }, (_, i) => lalu(i + 1)), ada = tujuh.filter((h) => data(h));
  const pakaiAsli = tujuh.every((h) => h >= MULAI.asli);
  const rata = ada.length >= 3 ? Object.fromEntries(Object.entries(perGame(gabung(ada.map(data)), pakaiAsli)).map(([k, n]) => [k, n / ada.length])) : null;
  const kiniGame = perGame(gabung([d]), pakaiAsli), gerak = rata && pergerakan(kiniGame, rata);
  const berkas = (nama) => (arsip && hari >= MULAI.halaman ? `https://github.com/${arsip}/blob/main/pengunjung/halaman/${nama}.md` : null), lengkap = berkas(hari);

  const isi = [
    `# ${judul}`,
    lengkap && `**[Buka laporan lengkap per halaman](${lengkap})**: tiap halaman dilihat berapa kali, berapa lama, datang dari mana, apa yang dipakai, dan lanjut ke mana.`,
    menonjol(gabung([d]), { asli, nm, gerak, dasar: `rata-rata ${ada.length} hari sebelumnya` }),
    tabelPokok([{ judul: pendek(hari), p: kini }, { judul: pendek(lalu(1)), p: kemarin }, { judul: `${pendek(lalu(7))} (minggu lalu)`, p: pekan }]),
  ];
  const t = tren(gabung([d]), { kini: kiniGame, rata, gerak, judulRata: `Rata-rata ${ada.length} hari`, nm, lengkap });
  if (t) isi.push("# Tren game hari ini", pakaiAsli ? "Dibuka oleh orang asli." : "Masih termasuk bot, sampai tujuh hari data orang asli terkumpul.", t);
  const tulis = jumlah(d.hitung.tulis);
  if (tulis > 0.4 * BATAS_TULIS) isi.push(`**Jatah database:** sekitar ${ang(tulis)} dari ${ang(BATAS_TULIS)} baris terpakai hari itu. Rincian halaman mulai dicontoh, jadi angkanya perkiraan.`);

  // Laporan hari Minggu dikirim Senin pagi: sekalian seminggu penuh, Senin sampai Minggu.
  if (new Date(`${hari}T00:00:00Z`).getUTCDay() === 0) isi.push(...mingguan({ hari, data, nm, lengkap: berkas(`minggu-${hari}`) }));
  isi.push("# Rincian hari ini", ...rincian(gabung([d]), { asli, nm }));
  isi.push("---", "Hari dihitung memakai WIB. Orang asli = ada sentuhan, gerakan mouse, atau tombol yang ditekan. Semua angka anonim, jadi satu orang yang datang tiga kali terhitung tiga kunjungan.");
  return { judul, teks: `${isi.filter(Boolean).join("\n\n")}\n` };
}

function mingguan({ hari, data, nm, lengkap }) {
  const pekan = Array.from({ length: 7 }, (_, i) => hariSebelum(hari, 6 - i)), dulu = pekan.map((h) => hariSebelum(h, 7));
  const a = gabung(pekan.map(data)), b = gabung(dulu.map(data)), adaDulu = dulu.filter((h) => data(h)).length, asli = pekan[0] >= MULAI.asli;
  const pa = pokok(a, pekan[0]), pb = adaDulu === 7 ? pokok(b, dulu[0]) : {};
  const sama = asli && dulu[0] >= MULAI.asli, kini = perGame(a, sama), rata = adaDulu === 7 ? perGame(b, sama) : null, gerak = rata && pergerakan(kini, rata, { min: 100, n: 8 });
  const t = tren(a, { kini, rata, gerak, judulRata: "Minggu lalu", nm, lengkap });
  const label = (h) => `${pendek(h[0])} sampai ${pendek(h[6])}`, utama = asli && pb.asli != null ? "asli" : "masuk", naik = beda(pa[utama], pb[utama]);
  return [
    `# Ringkasan minggu, ${label(pekan)}`,
    lengkap && `**[Buka laporan lengkap per halaman, seminggu](${lengkap})**`,
    [naik && `- ${utama === "asli" ? "Kunjungan orang asli" : "Semua kunjungan, termasuk bot,"} ${naik} dibanding minggu sebelumnya.`, menonjol(a, { asli, nm, gerak, dasar: "minggu sebelumnya" })].filter(Boolean).join("\n"),
    tabelPokok([{ judul: label(pekan), p: pa }, { judul: label(dulu), p: pb }]),
    ...(t ? [`## Seminggu: Tren game${sama ? "" : " (termasuk bot)"}`, t] : []),
    ...rincian(a, { asli, nm, skala: 4 }).map((x) => x.replace(/^## /, "## Seminggu: ")),
  ];
}
