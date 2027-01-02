// Alat bersama halaman topik Driving Empire: baris, gambar, dan ikon part. Ukuran gambarnya dipakai tes supaya tak ada yang gepeng atau yatim.
// Ikon part dan foto mobil dipotong dari screenshot pemain di forum tuning Discord resminya (Des 2026 sampai 1 Jan 2027), tanpa nama, chat, atau saldo.
const G = "/assets/catatan/driving-empire";
export const n = (id, en) => ({ id, en });
/** Baris: nama, teks ID, teks EN, lalu butir/langkah/foto. */
export const r = (nama, id, en, lain = {}) => ({ nama, id, en, ...lain });
export const butir = (id, en, lain = {}) => ({ butir: n(id, en), ...lain });
export const UKURAN = {
  "aircouch": [586, 380], "art-devel": [768, 432], "art-devel60": [768, 432], "art-drift-jepang": [768, 432], "art-elise": [768, 432], "art-hennessey": [768, 432], "art-lambo-trek": [768, 432], "art-nascar": [768, 432], "art-polisi": [768, 432], "art-racing-hub": [768, 432], "art-semi": [768, 432], "art-ssc": [768, 432], "art-urus": [768, 432], "art-xbow": [768, 432], "art-zenvo": [768, 432], "balingbaling": [1000, 500], "camber": [1000, 160], "daily-rewards": [1100, 613], "drift": [767, 432], "drivetrain": [347, 116], "hasil-firework": [558, 234], "heli": [1000, 563], "inventori": [950, 560], "jet-fang": [1100, 444], "jet-komersial": [1000, 548], "jet-peppermint": [800, 732], "jet-talon": [1100, 345], "kabin": [1000, 639], "kartu-candy": [204, 252], "kartu-cheerful": [201, 250], "kartu-muffler": [199, 248], "kartu-peppermint": [198, 254], "kartu-piston": [206, 250], "kartu-wreath": [203, 249], "kode-bolt": [600, 409], "kode-zoomer": [600, 572], "kokpit-hp": [1100, 443], "meadow": [1000, 400], "meadow-gratis": [415, 400], "mobil-demon": [780, 350], "mobil-devel-de": [1030, 310], "mobil-f5-revolution": [816, 307], "mobil-fenomeno": [940, 460], "mobil-firework": [743, 307], "mobil-huayra": [900, 330], "mobil-spear": [820, 300], "mobil-striker": [929, 315], "mobil-svj": [770, 320], "mobil-zonda": [740, 310], "motor-ktm": [768, 432], "motor-mekanik": [768, 432], "panel-pc": [375, 610], "pesawat-gerbang": [1000, 526], "rakitan-blackbird": [719, 267], "rakitan-demon": [800, 310], "rakitan-devel": [710, 220], "rakitan-huayra": [800, 250], "rakitan-mk4": [598, 218], "rakitan-svj": [820, 290], "rakitan-yaris": [860, 450], "sleigh": [940, 480], "stat-fang": [460, 240], "truk-bloodshot": [1000, 585], "truk-f250": [900, 607], "truk-ram": [1000, 515],
};
/** Foto: lebar di atas 940 selebar kolom, `penuh` angka = batas lebarnya. */
export const g = (nama, id, en, penuh) => ({ src: `${G}/${nama}.webp`, lebar: UKURAN[nama][0], tinggi: UKURAN[nama][1], id, en, ...(penuh ? { penuh } : UKURAN[nama][0] > 940 ? { penuh: true } : {}) });
export const gambarTopik = Object.keys(UKURAN);
const PART = {
  Engine: "mesin", Aspiration: "aspirasi", Brakes: "rem", Tires: "ban", Nitrous: "nitro",
  "Air Filter": "air-filter", Flexplate: "flexplate", "Steel Piston": "steel-piston", "Exhaust Manifold": "exhaust-manifold", "Gingerbread Piston": "gingerbread-piston",
  "Quad Turbo": "quad-turbo", "Twin Turbo": "twin-turbo", Supercharger: "supercharger", "Phantom Twin Turbo": "phantom-twin-turbo", "Merry Muffler": "merry-muffler",
  "Regen Alternator": "regen-alternator", Caliper: "caliper", "Cheerful Caliper": "cheerful-caliper",
  "Slick Tires": "slick-tires", "Stock Tires": "stock-tires", "Offroad Tires": "offroad-tires", "Peppermint Tires": "peppermint-tires", "Steering Kit": "steering-kit", "Steering Wreath": "steering-wreath",
  "Dual System": "dual-system", "Boost System": "boost-system", "Witch's Brew": "witchs-brew", "Candy Cane Canister": "candy-cane-canister", AWD: "awd", RWD: "rwd",
};
/** Ikon part dari dalam game. */
export const P = Object.fromEntries(Object.entries(PART).map(([nama, x]) => [nama, { src: `${G}/part-${x}.webp`, nama, potret: true }]));
/** Isi satu slot: "6 Air Filter" atau "2 Steering Kit + 3 Stock Tires". Namanya tetap seperti di game di kedua bahasa. */
const KOMPONEN = ["Engine", "Aspiration", "Brakes", "Tires", "Nitrous"];
/** Rakitan: lima slot berurutan, masing-masing dengan ikon part-nya. `isi` = [["6 Air Filter"], ...]; null = bebas. */
export const rakitan = (...isi) => {
  const nama = (x) => x.replace(/^\d+ /, "");
  const teks = (bebas) => isi.map((s, i) => `${KOMPONEN[i]}: ${s ? s.join(", ") : bebas}.`);
  return { butir: n(teks("bebas"), teks("any")), ikonButir: isi.map((s, i) => (s ? [...new Set(s.map(nama))].map((x) => { if (!P[x]) throw new Error(`ikon part tak ada: ${x}`); return P[x]; }) : [P[KOMPONEN[i]]])) };
};
const dua = (x) => (typeof x === "string" ? n(x, x) : x);
/** `nama` = satu teks untuk dua bahasa. */
export const halaman = (slug, nama, bagian, kelas) => ({
  ...bagian,
  soal: "kelas",
  kelas: { slug, nama, gambar: `${G}/kartu-${slug}.webp`, ...kelas, fakta: kelas.fakta.map((x) => x.map(dua)), utama: { src: `${G}/atas-${slug}.webp`, lebar: 768, tinggi: 432, ...kelas.utama } },
});
