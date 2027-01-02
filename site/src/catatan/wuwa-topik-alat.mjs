// Alat bantu halaman topik Wuthering Waves (/panduan/<slug>/): teks dua bahasa, baris, gambar, animasi skill, dan kepala halamannya.
// Gambar kepala, kartu, dan animasinya karya Kuro Games, dari pengumuman karakter di situs resminya (wutheringwaves.kurogames.com). Animasinya dipotong dari GIF
// skill resmi ke bagian yang bergerak, lalu diubah ke MP4 tanpa suara (libx264, lebar 352-560 px). Lucy dan Rebecca (kolaborasi) tidak digambar.
// Gambar senjata khas (senjata-*.webp): dari pengumuman banner senjatanya (6027, 5830, 5689, 5332, 5318, 5310, 5056, 4894, 5754, 3861, 3623, 3501, 2943, 3274, 3178; Blooming Jadehaven dan Unspoken Rue lewat wiki komunitasnya), dipotong tanpa logo dan tulisan.
// Ikon di daftar, di dalam teks, dan di deretan gambar: namanya dicocokkan dengan wuwa-ikon.mjs dan daftar Resonator, jadi teksnya tidak ditulis dua kali.
import { GAMBAR, KELUARGA, NAMA, SENJATA, potret, slug } from "./wuwa-ikon.mjs";
import { KOLAB } from "./wuwa-karakter.mjs";

const G = "/assets/catatan/wuwa-topik", I = "/assets/catatan/wuwa-ikon";
/** Animasi skill: [lebar, tinggi]. Tiap nama punya <nama>.mp4 dan <nama>.webp (gambar awalnya). */
const KLIP = {
  "anna-pyre": [560, 304], "anna-eclipse": [560, 304], "anna-thorncage": [560, 304], "anna-crescent": [560, 304],
  "mornye-intro": [560, 380], "mornye-forte": [548, 372], "mornye-skill": [560, 380], "mornye-liberation": [560, 380], "mornye-basic": [560, 380], "mornye-meriam": [560, 380], "mornye-outro": [560, 380],
  "aemeath-skill": [508, 344], "aemeath-forte": [508, 344], "aemeath-liberation": [508, 344],
  "denia-final-stagecraft": [506, 276], "denia-erosion": [506, 280], "denia-final-breakdown": [506, 276], "denia-banish": [506, 276],
  "qingxiao-heavy": [560, 308], "qingxiao-transcendence": [520, 286], "qingxiao-reckoning": [520, 286], "qingxiao-liberation": [560, 308],
  "dadu-main": [428, 240], "dadu-first-light": [504, 282], "matriks-skin": [500, 400],
  "hiyuki-splinter": [560, 302], "hiyuki-inward": [506, 276], "hiyuki-blade": [506, 276], "hiyuki-iai": [506, 280],
  "xuanling-flow": [520, 286], "xuanling-heavy-azure": [520, 286], "xuanling-heavy-feather": [520, 286], "xuanling-bloom": [520, 286], "xuanling-liberation": [520, 286],
  "hsin-realm": [484, 264], "hsin-mechanism": [550, 304], "hsin-dominion": [548, 298], "hsin-pillars": [392, 212], "hsin-fox": [434, 236], "hsin-coord": [560, 308],
  "suoming-canopy": [386, 214], "suoming-rift": [412, 230], "suoming-heart": [442, 244], "suoming-crest": [352, 200],
  "shorekeeper-skill": [386, 214], "shorekeeper-stellarealm": [386, 214], "shorekeeper-illation": [386, 214], "shorekeeper-discernment": [386, 214], "shorekeeper-dodge": [386, 214],
  "jingran-soul-raid": [386, 212], "jingran-stardome": [386, 214], "jingran-liberation": [386, 212], "jingran-skill": [386, 214], "jingran-intro": [386, 212],
  "iuno-lunar-cycle": [440, 248], "iuno-moon-domain": [440, 248], "iuno-skill": [440, 246], "iuno-moonbow": [440, 248], "iuno-outro": [440, 248], "iuno-liberation": [440, 248],
  "lynae-spark": [440, 298], "lynae-leap": [440, 298], "lynae-liberation": [440, 298], "lynae-additive": [440, 298], "lynae-intro": [440, 298], "lynae-outro": [440, 298],
  "luuk-basic": [560, 380], "luuk-aureole": [560, 380], "luuk-aureole-akhir": [560, 380], "luuk-gavel": [560, 380], "luuk-hover": [560, 380], "luuk-intro": [560, 380], "luuk-liberation": [560, 380],
  "suisui-basic": [520, 288], "suisui-awakening": [520, 286], "suisui-drizzle": [520, 286], "suisui-dodge": [520, 286], "suisui-swallow": [520, 286], "suisui-intro": [560, 308], "suisui-liberation": [560, 308], "suisui-outro": [560, 308],
  "chisa-normal": [560, 330], "chisa-skill": [560, 330], "chisa-liberation": [560, 330], "chisa-forte": [560, 330], "chisa-intro": [560, 326], "chisa-outro": [560, 324],
  "lily-normal": [418, 170], "lily-skill": [460, 214], "lily-liberation": [416, 224], "lily-forte": [400, 212], "lily-intro": [500, 240], "lily-eternal": [500, 268], "lily-outro": [496, 176],
  "lucilla-normal": [500, 272], "lucilla-compensate": [460, 252], "lucilla-spotlight": [460, 256], "lucilla-liberation": [460, 256], "lucilla-tracing": [420, 228], "lucilla-kamera": [500, 274], "lucilla-intro": [500, 278], "lucilla-outro": [500, 278],
  "sigrika-normal": [500, 250], "sigrika-skill": [460, 236], "sigrika-soliskin": [460, 230], "sigrika-schemata": [460, 230], "sigrika-true-name": [460, 226], "sigrika-liberation": [460, 238], "sigrika-intro": [500, 278], "sigrika-outro": [460, 256],
  "qiuyuan-normal": [480, 230], "qiuyuan-inkwash": [480, 230], "qiuyuan-heavy": [480, 230], "qiuyuan-skill": [480, 230], "qiuyuan-skill-tahan": [480, 230], "qiuyuan-liberation": [480, 230], "qiuyuan-intro": [480, 230], "qiuyuan-outro": [480, 230],
  "cartethyia-basic": [506, 246], "cartethyia-three-swords": [506, 246], "cartethyia-heavy": [506, 246], "cartethyia-skill": [506, 242], "cartethyia-intro": [506, 246], "cartethyia-final": [506, 246], "fleurdelys-basic": [506, 244], "fleurdelys-skill": [506, 244],
  "phrolova-basic": [506, 244], "phrolova-scarlet-coda": [506, 244], "phrolova-skill": [506, 244], "phrolova-forte": [506, 244], "phrolova-liberation": [506, 244], "phrolova-hecate": [506, 244], "phrolova-intro": [506, 244], "phrolova-outro": [506, 244],
};
export const animasi = Object.keys(KLIP);
export const n = (id, en) => ({ id, en });
/** Animasi skill resmi, dengan keterangan apa yang terlihat. */
export const v = (nama, id, en) => ({ src: `${G}/${nama}.webp`, video: `${G}/${nama}.mp4`, lebar: KLIP[nama][0], tinggi: KLIP[nama][1], id, en, penuh: KLIP[nama][0] });
/** Key art satu versi, gambar yang sama dengan halaman Update. */
export const seni = (berkas, id, en) => ({ src: `/assets/catatan/wuwa/${berkas}.webp`, lebar: 768, tinggi: 432, id, en, penuh: 480 });
/** Potongan layar game untuk event dadu (wuwa-dadu.mjs) dan Endstate Matrix (wuwa-matrix.mjs), dari gambar yang dibagikan pemain di Discord resminya, tanpa nama dan User ID. "mornye-foto" dari Resonator Review resminya (6026): [lebar, tinggi, paling lebar tampil]. */
export const LAYAR = {
  "dadu-skor": [420, 575, 300], "dadu-skor-ensemble": [420, 600, 300], "dadu-pasangan": [480, 452, 340], "dadu-fate-level": [760, 386, 620], "dadu-resound": [560, 457, 440], "dadu-deep-combo": [560, 447, 440],
  "dadu-preset-ensemble": [640, 173, 560], "dadu-preset-elixir": [640, 170, 560], "dadu-startrace": [420, 363, 300], "dadu-rose-salt": [420, 294, 300], "dadu-upheaval": [640, 258, 520],
  "matriks-hasil": [760, 323, 680], "matriks-musuh": [560, 127, 560], "matriks-tugas": [700, 381, 620], "matriks-hadiah": [760, 65, 680], "matriks-support": [560, 477, 440],
  "matriks-tune": [420, 652, 300], "matriks-vigor": [432, 388, 360], "matriks-panah": [426, 252, 360],
  "mornye-foto": [760, 401, 560],
};
export const layar = (nama, id, en) => ({ src: `${G}/${nama}.webp`, lebar: LAYAR[nama][0], tinggi: LAYAR[nama][1], id, en, penuh: LAYAR[nama][2] });
/** Senjata khas, dari gambar banner resminya: [nama, tinggi gambar]. */
export const SENJATA_BESAR = { "Nightmare's Desire": 464, "Everbright Polestar": 400, "Starfield Calibrator": 400, Frostburn: 400, "Forged Dwarf Star": 450, "Glint of Clouds": 400, "Azure Oath": 360, "Blooming Jadehaven": 432, "Unspoken Rue": 400, "Stellar Symphony": 432, "Thousandfold Deliverance": 335, "Moongazer's Sigil": 466, "Spectrum Blaster": 433, "Daybreaker's Spine": 423, "Firstlight's Herald": 439, Kumokiri: 420, Lullaby: 379, "Freeze Frame": 520, "Solsworn Ciphers": 501, "Emerald Sentence": 400, "Defier's Thorn": 402, "Lethean Elegy": 448 };
export const senjata = (nama, id, en) => ({ src: `${G}/senjata-${slug(nama.replace("'", ""))}.webp`, lebar: 640, tinggi: SENJATA_BESAR[nama], id, en, penuh: 440 });

const gambar = (nama) => (GAMBAR.includes(nama) ? { src: `${I}/${slug(nama)}.webp`, nama } : NAMA.includes(nama) && potret(nama) ? { src: potret(nama), nama, potret: true } : null);
// Akhiran "s" boleh menempel ("Shell Credits"), sama dengan di TeksIkon.astro.
const pola = (x) => new RegExp(`(?<![\\p{L}\\p{N}])(?:${[...x].sort((a, b) => b.length - a.length).map((y) => y.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})(?!(?!s(?![\\p{L}\\p{N}]))[\\p{L}\\p{N}])`, "gu");
const SEMUA = pola([...GAMBAR, ...NAMA]);
/** Ikon nama yang disebut di awal satu butir, sebelum titik dua atau akhir kalimat pertamanya. Butir yang menyebut Resonator kolaborasi tidak diberi ikon. */
const diAwal = (en) => {
  const nama = [...en.matchAll(SEMUA)].filter((m) => !/: |\. | \(/.test(en.slice(0, m.index))).map((m) => m[0]);
  return nama.some((x) => KOLAB.includes(x)) ? [] : [...new Set(nama)].map(gambar).filter(Boolean);
};
/** { nama: gambar } untuk ikon di dalam teks. Tanpa `karakter`: cuma bahan, Echo, dan Sonata ("Tacet Discords" bukan senjata Discord). Tingkat bahan ("LF", "Broken Wing") mengikuti keluarga yang disebut di teks yang sama. */
export const ikonTeks = (en, karakter = false) => {
  const p = Object.fromEntries([...en.matchAll(SEMUA)].map((m) => gambar(m[0])).filter((x) => x && (karakter || (!x.potret && !SENJATA.includes(x.nama)))).map((x) => [x.nama, x]));
  for (const [k, tingkat, penuh] of KELUARGA) if (en.includes(k)) for (const t of tingkat) if (GAMBAR.includes(penuh(t)) && en.includes(`${t} ×`)) p[t] = { ...gambar(penuh(t)), nama: penuh(t) };
  return p;
};
const dua = (x) => ({ id: x.map((y) => y[0]), en: x.map((y) => y[1]) });
/**
 * Satu baris: judul, isi, lalu butir atau langkah berpasangan [Indonesia, Inggris], dan foto. Urutan butir dan langkah mengikuti penulisannya.
 * `pajang` = nama yang dideretkan bergambar di atas isinya. `ikon` = ikon butirnya: "awal" (nama di awal tiap butir), "teks" (di dalam kalimatnya),
 * atau daftar nama per butir ([] = tanpa ikon).
 */
export const b = (namaId, namaEn, id, en, { foto, pajang, ikon, ...isi } = {}) => {
  const en1 = isi.butir?.map((x) => x[1]) ?? [];
  const perButir = ikon === "awal" ? en1.map(diAwal) : Array.isArray(ikon) ? ikon.map((x) => x.map((y) => gambar(y) ?? salah(y))) : null;
  return {
    nama: namaId === namaEn ? namaId : n(namaId, namaEn), id, en,
    ...Object.fromEntries(Object.entries(isi).map(([k, x]) => [k, dua(x)])), ...(foto ? { foto } : {}),
    ...(pajang ? { pajang: pajang.map((x) => gambar(x) ?? salah(x)) } : {}), ...(perButir ? { ikonButir: perButir } : {}), ...(ikon === "teks" ? { ikonTeks: en1.map((x) => ikonTeks(x)) } : {}),
  };
};
const salah = (x) => { throw new Error(`wuwa-topik: tak ada gambar untuk ${x}`); };
export const halaman = (slug, nama, bagian, kelas) => ({
  ...bagian,
  soal: "kelas",
  kelas: { slug, nama, gambar: `${G}/kartu-${slug}.webp`, ...kelas, ikonFakta: kelas.fakta.map(([, x]) => ikonTeks(x.en, true)), utama: { src: `${G}/atas-${slug}.webp`, lebar: 768, tinggi: 432, ...kelas.utama } },
});
