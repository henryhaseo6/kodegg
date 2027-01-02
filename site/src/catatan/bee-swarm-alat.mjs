// Alat bantu halaman topik Bee Swarm Simulator (/panduan/<slug>/): teks dua bahasa, baris, gambar, dan kepala halamannya.
// Gambar: thumbnail dan badge resmi di Roblox (Onett), serta tampilan di dalam game yang dipotong dari screenshot pemain di Discord resminya.
// Susunan Hive Combo (combo-*.webp) gambar KodeGG sendiri: node site/scripts/gambar-combo.mjs.
import { BEE, FIELD, ITEM, NPC, slug } from "./bee-swarm-ikon.mjs";
const G = "/assets/catatan/bee-swarm-simulator", I = "/assets/catatan/bee-swarm-ikon";
/** Ukuran asli tiap gambar: [lebar, tinggi]. Tes membandingkannya dengan berkasnya. */
export const UKURAN = {
  "amulet-dua": [362, 402], "amulet-king-beetle": [184, 97], "amulet-stick-bug": [318, 194], "autocomplete": [222, 88], "badge-ace": [144, 144],
  "badge-cadet": [144, 144], "badge-grandmaster": [144, 144], "badge-hotshot": [144, 144], "badge-master": [144, 144], "balloon-blessing": [180, 84],
  "bee-menu": [310, 800], "beesmas-timer": [304, 310], "biru-17": [480, 878], "biru-diamond": [480, 869], "black-bear-quest": [306, 640],
  "campuran-11": [480, 789], "combo-blue-team-go": [480, 320], "combo-bounce-brigade": [480, 320], "combo-bumble-buddies": [480, 320],
  "combo-daftar": [285, 435], "combo-emboldening-song": [480, 320], "combo-evapor-hate": [480, 320], "combo-explosively-cool": [480, 320],
  "combo-flames-of-fury": [480, 320], "combo-fusion-bomb": [480, 320], "combo-hyper-pop": [480, 320], "combo-leafy-landmines": [480, 320],
  "combo-microboosters": [480, 320], "combo-mischief-maker": [480, 320], "combo-normies": [360, 600], "combo-rare-squad": [480, 320],
  "combo-red-team-go": [480, 320], "combo-rest-azured": [360, 600], "combo-safari": [480, 320], "combo-sillies": [480, 320],
  "combo-the-defenders": [480, 320], "combo-the-handsome": [480, 320], "combo-the-observed": [480, 320], "combo-the-three-kings": [480, 320],
  "combo-the-undyed": [480, 320], "combo-tnt-time": [480, 320], "combo-true-blue": [480, 320], "combo-walk-on-the-wild-side": [360, 600],
  "diamond-mask": [378, 199], "digital-kartu": [356, 412], "egg-shop": [370, 390], "eggs": [306, 365], "feed-window": [425, 224],
  "gift-box": [470, 210], "hive-20-bees": [720, 673], "hive-32-bees": [680, 850], "hive-35-bees": [520, 780], "hive-blue-18": [508, 920],
  "hive-blue-team": [720, 749], "hive-mixed": [720, 1129], "hive-red-18": [470, 850], "hive-true-blue": [650, 460], "kartu-blunter": [266, 334],
  "kartu-dazzling": [262, 384], "kartu-myth": [270, 300], "katalog-tree": [302, 122], "kode-grup": [680, 44], "merah-19": [480, 878],
  "merah-combo": [480, 878], "petal-planter-toko": [480, 534], "pinecone": [420, 625], "planter-pesticide": [340, 370], "present": [391, 104],
  "promo-codes": [540, 344], "quest-gummy": [302, 686], "quest-honey": [303, 486], "quest-polar": [300, 382], "quest-riley": [302, 430],
  "quest-robo": [302, 588], "quest-science": [300, 386], "quest-spirit": [302, 532], "red-cannon": [660, 380], "robo-pilih": [497, 290],
  "rune-bamboo": [640, 200], "rune-red": [165, 120], "rune-rose": [640, 200], "rune-sunflower": [640, 200], "snail-amulet": [337, 378],
  "star-hall": [520, 620], "stick-bug": [720, 273],
};
export const gambarBee = Object.keys(UKURAN);
export const n = (id, en) => ({ id, en });
export const g = (nama, id, en, penuh) => ({ src: `${G}/${nama}.webp`, lebar: UKURAN[nama][0], tinggi: UKURAN[nama][1], id, en, ...(penuh ?? (UKURAN[nama][0] > 700) ? { penuh: penuh ?? true } : {}) });
/** Badge Hive Combo resmi, untuk `pajang`. */
export const BADGE = ["Cadet", "Hotshot", "Ace", "Master", "Grandmaster"].map((x) => ({ src: `${G}/badge-${x.toLowerCase()}.webp`, nama: x }));
const BERGAMBAR = new Map([...ITEM, ...NPC, ...FIELD].map((x) => [x, x]).concat(BEE.map((x) => [`${x} Bee`, `${x} Bee`])));
/** Ikon satu nama ("Royal Jelly", "Tabby Bee", "Black Bear"). Salah tulis = galat, jadi tak ada ikon yang diam-diam hilang. */
export const ikon = (nama) => { if (!BERGAMBAR.has(nama)) throw new Error(`bee-swarm: tak ada ikon untuk ${nama}`); return { nama, src: `${I}/${slug(nama)}.webp` }; };
const NAMA_PANJANG = [...BERGAMBAR.keys()].sort((a, b) => b.length - a.length);
const utuh = (x) => new RegExp(`(?<![\\p{L}\\p{N}])${x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?!(?!s(?![\\p{L}\\p{N}]))[\\p{L}\\p{N}])`, "u"); // sama dengan TeksIkon.astro
/** Nama yang memuat nama item tapi bukan item itu: teks berisi salah satunya tidak diberi ikon item di dalamnya. */
const BUKAN = { Ticket: /Ticket Tent/, Present: /Presents? (?:bundle|paket)/i, Strawberry: /Strawberry, Spider/, Onett: /Onett's Lid Art/, "Gummy Bee": /Gummy Bee Egg/, "Puppy Bee": /, Festive and Puppy Bee/ };
/**
 * { nama: gambar } untuk ikon di dalam satu butir: item, NPC, field, dan "X Bee" yang disebut di kedua bahasa. Nama bee pendek ("Bucko") hanya di daftar
 * susunan dalam kurung, dan hanya kalau kata itu tidak muncul di luar kurung ("Basic Squad (5 Basic)" tidak diberi ikon di nama combonya).
 */
export const ikonTeks = (id, en) => {
  const p = {}, sisa = [id, en];
  for (const k of NAMA_PANJANG) { // yang terpanjang dulu, lalu dihapus dari teksnya: "Star Treat" tidak ikut dihitung sebagai "Treat"
    const jamak = k.replace(/y$/, "ies"), ada = [k, jamak].filter((x, i, a) => a.indexOf(x) === i); // "Blueberry" di Indonesia, "Blueberries" di Inggris
    if (sisa.every((x) => ada.some((y) => utuh(y).test(x))) && !BUKAN[k]?.test(en)) for (const y of ada) if (sisa.some((x) => utuh(y).test(x))) p[y] = ikon(k);
    for (const i of [0, 1]) for (const y of ada) sisa[i] = sisa[i].replace(new RegExp(utuh(y).source, "gu"), "#");
  }
  const kurung = (en.match(/\([^)]*\)/g) ?? []).filter((x) => /^\((?:(?:\d |Gifted )*[A-Z][a-z]+(?:, |\)))+$/.test(x)).join(" "), luar = [id, en].map((x) => x.replace(/\([^)]*\)/g, " ")).join(" ");
  for (const k of BEE) if (utuh(k).test(kurung) && utuh(k).test(id) && !utuh(k).test(luar)) p[k] = ikon(`${k} Bee`);
  return p;
};
const dua = (x) => ({ id: x.map((y) => y[0]), en: x.map((y) => y[1]) });
/** Satu baris: judul, isi, lalu butir atau langkah berpasangan [Indonesia, Inggris]. Sisanya (foto, kelas) diteruskan. */
export const b = (namaId, namaEn, id, en, { butir, langkah, pajang, ...sisa } = {}) => ({
  nama: namaId === namaEn ? namaId : n(namaId, namaEn), id, en,
  ...(langkah ? { langkah: dua(langkah) } : {}), ...(butir ? { butir: dua(butir), ikonTeks: butir.map((x) => ikonTeks(...x)) } : {}),
  ...(pajang ? { pajang: pajang.map((x) => (typeof x === "string" ? ikon(x) : x)) } : {}), ...sisa,
});
export const halaman = (slug, nama, bagian, kelas) => ({
  ...bagian, soal: "kelas",
  kelas: { slug, nama, gambar: `${G}/kartu-${slug}.webp`, ...kelas, utama: { src: `${G}/atas-${slug}.webp`, lebar: 768, tinggi: 432, ...kelas.utama } },
});
