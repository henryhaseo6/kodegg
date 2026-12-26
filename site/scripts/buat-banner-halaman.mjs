// Banner halaman utama (beranda, kode, Roblox, panduan, update, jelajah): potongan gambar resmi beberapa game
// populer yang disatukan, dengan pola potongan berbeda tiap halaman (permintaan user 26 Des 2026).
// Bahannya cuma gambar resmi yang sudah ada di public/assets (versi yang lebih tajam disimpan di scripts/bahan-banner). Jalankan dari site/: node scripts/buat-banner-halaman.mjs [halaman…]
// Hasil: public/assets/banner/<halaman>.webp (1600×640) dan <halaman>-800.webp, lalu src/data/banner-halaman.json.
import { mkdirSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import sharp from "sharp";
import { loadRobloxCatalog } from "../src/lib/roblox.mjs";

const L = 1600, T = 640, LATAR = "#050607", LIME = "#CBFF46", UNGU = "#8B6BFF";
// g(berkas, nama game, x fokus, y fokus, perbesaran, turun): fokus = bagian gambar yang ditaruh di tengah potongan (0..1);
// turun = gambar digeser ke bawah sekian piksel, untuk potongan miring yang sudut atasnya di luar kanvas.
const g = (src, nama, fx = 0.5, fy = 0.4, zoom = 1, turun = 0) => ({ src, nama, fx, fy, zoom, turun });
const c = "catatan/", k = "kode/", gl = "galeri/", a = "atas/";

/** Titik persegi yang diputar `d` derajat mengelilingi tengah kanvas. */
const putar = (x, y, w, h, d) => {
  const r = (d * Math.PI) / 180, cx = L / 2, cy = T / 2;
  return [[x, y], [x + w, y], [x + w, y + h], [x, y + h]].map(([px, py]) => [cx + (px - cx) * Math.cos(r) - (py - cy) * Math.sin(r), cy + (px - cx) * Math.sin(r) + (py - cy) * Math.cos(r)]);
};
const heks = (x, y, r) => Array.from({ length: 6 }, (_, i) => [x + r * Math.cos((Math.PI / 3) * i), y + r * Math.sin((Math.PI / 3) * i)]);
/** Bilah miring dari x1 ke x2 (di tepi atas), antara tinggi y1 dan y2. */
const bilah = (x1, x2, y1 = 0, y2 = T, miring = 170) => { const s = (x, y) => [x - (miring * y) / T, y]; return [s(x1, y1), s(x2, y1), s(x2, y2), s(x1, y2)]; };

/** Garis batas antar potongan dari atas ke bawah, dipusatkan di x. Dipakai pola(). */
const BATAS = {
  panah: (x) => [[x - 55, 0], [x + 55, 320], [x - 55, 640]],
  panahKiri: (x) => [[x + 55, 0], [x - 55, 320], [x + 55, 640]],
  miring: (x) => [[x - 75, 0], [x + 75, 640]],
  ombak: (x) => Array.from({ length: 33 }, (_, i) => [x + 34 * Math.sin((i / 32) * Math.PI * 2), i * 20]),
  busur: (x) => Array.from({ length: 33 }, (_, i) => [x + 95 * Math.sin((i / 32) * Math.PI) - 60, i * 20]),
  tangga: (x) => [[x + 45, 0], [x + 45, 210], [x, 210], [x, 430], [x - 45, 430], [x - 45, 640]],
  gerigi: (x) => [[x - 26, 0], [x + 26, 107], [x - 26, 213], [x + 26, 320], [x - 26, 427], [x + 26, 533], [x - 26, 640]],
  kipas: (x) => [[L / 2 + (x - L / 2) * 1.22, 0], [L / 2 + (x - L / 2) * 0.78, 640]],
};
/** Bagian garis di antara tinggi y1 dan y2. */
const iris = (garis, y1, y2) => {
  const di = (y) => { for (let i = 1; i < garis.length; i++) { const [a, b] = [garis[i - 1], garis[i]]; if (y >= a[1] && y <= b[1] && b[1] > a[1]) return [a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]), y]; } return garis.at(-1); };
  return [di(y1), ...garis.filter(([, y]) => y > y1 && y < y2), di(y2)];
};
/** Potongan berjajar: batas = posisi x di antara kolom; isi = gambar tiap kolom, atau [gambar, tinggi, gambar] untuk kolom yang dibelah dua. Kolom `utama` bertepi warna. */
const pola = (jenis, batas, isi, utama, tepi = UNGU) => {
  const garis = [[[-100, 0], [-100, T]], ...batas.map(BATAS[jenis]), [[L + 100, 0], [L + 100, T]]];
  const kotak = (i, y1, y2) => [...iris(garis[i], y1, y2), ...iris(garis[i + 1], y1, y2).reverse()];
  const semua = isi.flatMap((x, i) => (Array.isArray(x) ? [[kotak(i, 0, x[1]), x[0]], [kotak(i, x[1], T), x[2]]] : [[kotak(i, 0, T), x, ...(i === utama ? [tepi] : [])]]));
  return semua.sort((a, b) => (a[2] ? 1 : 0) - (b[2] ? 1 : 0));
};
const namaRoblox = Object.fromEntries((await loadRobloxCatalog()).map((x) => [x.id, x.name]));
/** Gambar halaman kode sebuah game Roblox. */
const r = (id, ...f) => g(`${k}${id}.webp`, namaRoblox[id] ?? id, ...f);

// Tiap halaman: [titik potongan, gambar, warna tepi khusus?]. Yang belakangan menumpuk di atas.
const HALAMAN = {
  // Pecahan kaca mengelilingi satu potongan besar.
  beranda: [
    [[[0, 0], [620, 0], [870, 100], [770, 350], [0, 220]], g(gl + "adoptme.webp", "Adopt Me!", 0.46, 0.36)],
    [[[0, 220], [770, 350], [430, 640], [0, 640]], g(gl + "road-to-area-51.webp", "Road to Area 51", 0.62, 0.42)],
    [[[770, 350], [910, 600], [880, 640], [430, 640]], g(gl + "driving-empire.webp", "Driving Empire", 0.62, 0.68, 1.5)],
    [[[620, 0], [1200, 0], [1140, 50], [870, 100]], g(a + "nte-karakter.webp", "Neverness to Everness", 0.95, 0.36, 1.5)],
    [[[1200, 0], [1600, 0], [1600, 190], [1290, 250], [1140, 50]], g(gl + "petsim99.webp", "Pet Simulator 99", 0.5, 0.42)],
    [[[1600, 190], [1600, 500], [1190, 540], [1290, 250]], g(c + "tlon/1.24-1200.webp", "The Legend of Neverland", 0.82, 0.32, 1.25)],
    [[[1600, 500], [1600, 640], [880, 640], [910, 600], [1190, 540]], g(k + "fisch.webp", "Fisch", 0.55, 0.6)],
    [[[870, 100], [1140, 50], [1290, 250], [1190, 540], [910, 600], [770, 350]], g(c + "genshin/1.3-1080.webp", "Genshin Impact", 0.66, 0.36, 1.1), LIME],
  ],
  // Bilah miring dengan lebar dan ketinggian berbeda-beda.
  kode: [
    [bilah(-20, 300), g(c + "mlbb/dori-besar.webp", "Mobile Legends: Bang Bang", 0.46, 0.36, 1.05)],
    [bilah(300, 500, 0, 330), g(a + "kingshot-hero.webp", "Kingshot", 0.27, 0.4, 1.3)],
    [bilah(300, 500, 330, 640), g(a + "wos-hero.webp", "Whiteout Survival", 0.435, 0.42, 1.2)],
    [bilah(500, 735), g(c + "genshin/1.4-1080.webp", "Genshin Impact", 0.375, 0.42, 1.15)],
    [bilah(735, 925, 0, 410), g(c + "nikki/1.1-1200.webp", "Infinity Nikki", 0.508, 0.33, 1.33)],
    [bilah(735, 925, 410, 640), g(k + "e7-1200.webp", "Epic Seven", 0.33, 0.4, 1.3)],
    [bilah(925, 1190), g(c + "hsr/1.4-1200.webp", "Honkai: Star Rail", 0.46, 0.2, 1.4), LIME],
    [bilah(1190, 1380, 0, 230), g(c + "nte/1.0-1200.webp", "Neverness to Everness", 0.5, 0.36, 1.75)],
    [bilah(1190, 1380, 230, 640), g(c + "endfield/angin-salju-1200.webp", "Arknights: Endfield", 0.5, 0.2, 1.55)],
    [bilah(1380, 1790), g(a + "zzz-karakter.webp", "Zenless Zone Zero", 0.38, 0.4)],
  ],
  // Balok beda ukuran, miring, seperti tumpukan blok Roblox.
  roblox: [
    [putar(-140, -200, 420, 420, -13), g(gl + "chop-a-tree-and-grow-an-egg.webp", "Chop a Tree and Grow an Egg", 0.72, 0.6)],
    [putar(-140, 220, 260, 260, -13), g(gl + "ragdoll-soccer.webp", "Ragdoll Soccer", 0.5, 0.5, 1.4)],
    [putar(120, 220, 340, 340, -13), g(gl + "illegal-soccer.webp", "Illegal Soccer", 0.27, 0.5)],
    [putar(280, -200, 180, 420, -13), g(k + "nights99.webp", "99 Nights in the Forest", 0.55, 0.2, 1.3)],
    [putar(460, -120, 300, 300, -13), g(gl + "practical-basketball.webp", "Practical Basketball", 0.8, 0, 1.25)],
    [putar(460, 180, 460, 460, -13), g(gl + "grow-wings.webp", "Grow Wings!", 0.42, 0.42)],
    [putar(460, 640, 460, 300, -13), g(gl + "mechanic-legends-wffi.webp", "Mechanic Legends", 0.5, 0.6)],
    [putar(760, -120, 160, 300, -13), g(k + "road-to-area-51.webp", "Road to Area 51", 0.5, 0.4)],
    [putar(920, 0, 500, 500, -13), g(k + "toilet-tower-defense.webp", "Toilet Tower Defense", 0.52, 0.45), UNGU],
    [putar(920, 500, 240, 300, -13), g(k + "evade.webp", "Evade", 0.5, 0.3, 1.2)],
    [putar(1160, 500, 260, 300, -13), g(gl + "throw-an-egg-into-space.webp", "Throw an Egg into Space", 0.22, 0.4)],
    [putar(1420, -80, 360, 360, -13), g(gl + "adoptme.webp", "Adopt Me!", 0.42, 0.33, 1.5)],
    [putar(1420, 280, 360, 520, -13), g(gl + "volleyballlegends.webp", "Volleyball Legends", 0.385, 0, 1, 34)],
  ],
  // Segitiga tajam yang saling mengunci, dengan puncak di ketinggian berbeda.
  panduan: [
    [[[0, 0], [320, 0], [100, 640], [0, 640]], g(gl + "voxel-wars.webp", "Voxel Wars", 0.33, 0.4)],
    [[[320, 0], [505, 0], [430, 640], [100, 640]], g("../../scripts/bahan-banner/kingshot-raja.webp", "Kingshot", 0.2, 0.435, 1.75)],
    [[[505, 0], [900, 0], [760, 380], [630, 640], [430, 640]], g(gl + "toilet-tower-defense.webp", "Toilet Tower Defense", 0.61, 0.38, 1.15)],
    [[[760, 380], [1010, 640], [630, 640]], g(k + "sxs-1200.webp", "Sword x Staff", 0.518, 0.4, 2)],
    [[[900, 0], [1330, 0], [1230, 270], [1010, 640], [760, 380]], g(k + "grimwilds.webp", "Grimwilds", 0.58, 0.38), LIME],
    [[[1330, 0], [1600, 0], [1600, 330], [1230, 270]], g(c + "wuwa/1.3-1200.webp", "Wuthering Waves", 0.215, 0.21, 2.3)],
    [[[1230, 270], [1600, 330], [1600, 640], [1010, 640]], g(gl + "operation-z-day.webp", "Operation Z-Day", 0.45, 0.36)],
  ],
  // Garis petir zigzag.
  update: [
    [[[0, 0], [330, 0], [250, 270], [340, 250], [170, 640], [0, 640]], g(gl + "evade.webp", "Evade", 0.2, 0.45)],
    [[[330, 0], [640, 0], [540, 330], [640, 300], [480, 640], [170, 640], [340, 250], [250, 270]], g(c + "nte/1.1-chaos-1200.webp", "Neverness to Everness", 0.66, 0.3, 1.2)],
    [[[640, 0], [930, 0], [860, 220], [970, 195], [760, 640], [480, 640], [640, 300], [540, 330]], g(c + "zzz/1.1-1200.webp", "Zenless Zone Zero", 0.4, 0.38)],
    [[[930, 0], [1270, 0], [1150, 360], [1270, 330], [1120, 640], [760, 640], [970, 195], [860, 220]], g(a + "grow-wings-update.webp", "Grow Wings!", 0.42, 0.42), LIME],
    [[[1270, 0], [1600, 0], [1600, 640], [1120, 640], [1270, 330], [1150, 360]], g(gl + "fisch.webp", "Fisch", 0.72, 0.45)],
  ],
  // Sarang lebah dengan satu segi enam besar di depan.
  jelajah: [
    [heks(60, 130, 215), g(gl + "fish-for-secret-animals.webp", "Fish for Secret Animals", 0.08, 0.9, 1.5)],
    [heks(60, 502, 215), g(gl + "a-dusty-trip.webp", "A Dusty Trip", 0.45, 0.55)],
    [heks(382, -56, 215), g(c + "wuwa/1.2-1200.webp", "Wuthering Waves", 0.45, 0.17, 1.5)],
    [heks(382, 316, 215), g(gl + "petsim99.webp", "Pet Simulator 99", 0.5, 0.42)],
    [heks(382, 688, 215), g(gl + "native-southerner.webp", "Native Southerner", 0.25, 0.4)],
    [heks(704, 130, 215), g(c + "nikki/1.2-1200.webp", "Infinity Nikki", 0.45, 0.5, 1.05)],
    [heks(704, 502, 215), g(gl + "grimwilds.webp", "Grimwilds", 0.3, 0.9, 1.25)],
    [heks(1026, -56, 215), g(gl + "driving-empire.webp", "Driving Empire", 0.5, 0.6)],
    [heks(1026, 688, 215), g(k + "fisch.webp", "Fisch", 0.55, 0.6)],
    [heks(1470, 80, 215), g(k + "road-to-area-51.webp", "Road to Area 51", 0.5, 0.45)],
    [heks(1470, 560, 215), g(c + "tlon/1.26-1200.webp", "The Legend of Neverland", 0.81, 0.3, 1.3)],
    [heks(1110, 320, 290), g(c + "genshin/1.4-1080.webp", "Genshin Impact", 0.375, 0.42, 1.15), LIME],
  ],
  // Tujuh bilah untuk tujuh hari.
  "minggu-ini": pola("miring", [215, 440, 665, 890, 1115, 1350], [r("jailbreak", 0.13), r("dandy-s-world", 0.4), r("bladeball", 0.42), r("the-forge", 0.65), r("malam-sama-opah", 0.72), r("sneaky-thief", 0.34), r("bluelock", 0.49)], 4),
  promo: pola("busur", [290, 590, 900, 1290], [r("berry-avenue", 0.8), r("twilight-daycare", 0.42), r("club-roblox", 0.72), r("dresstoimpress", 0.68), r("my-avatar", 0.4)], 3),
  // Kotak-kotak seperti kalender, satu harinya besar.
  kalender: [
    [[[0, 0], [270, 0], [270, 315], [0, 315]], g(gl + "roll-for-cars.webp", "Roll for Cars", 0.14, 0.8, 1.45)],
    [[[0, 315], [270, 315], [270, 640], [0, 640]], r("sell-fries", 0.75, 0.4, 1.3)],
    [[[270, 0], [560, 0], [560, 315], [270, 315]], g(c + "tlon/1.24-1200.webp", "The Legend of Neverland", 0.82, 0.32, 1.25)],
    [[[270, 315], [560, 315], [560, 640], [270, 640]], g(gl + "adoptme.webp", "Adopt Me!", 0.44, 0.36, 1.7)],
    [[[560, 0], [850, 0], [850, 315], [560, 315]], r("roblox-knockout", 0.62, 0.35, 1.3)],
    [[[560, 315], [850, 315], [850, 640], [560, 640]], g(gl + "petsim99.webp", "Pet Simulator 99", 0.5, 0.42, 1.1)],
    [[[1310, 0], [1600, 0], [1600, 315], [1310, 315]], g(gl + "fisch.webp", "Fisch", 0.87, 0.62, 1.5)],
    [[[1310, 315], [1600, 315], [1600, 640], [1310, 640]], g(c + "endfield/angin-salju-1200.webp", "Arknights: Endfield", 0.5, 0.2, 1.55)],
    [[[850, 0], [1310, 0], [1310, 640], [850, 640]], g(c + "genshin/1.3-1080.webp", "Genshin Impact", 0.66, 0.36, 1.1), LIME],
  ],
  // Satu banner untuk tiap genre Roblox (lib/robloxGenres.mjs), isinya game dari genre itu.
  "genre-simulator": pola("ombak", [300, 600, 900, 1270], [r("petsim99", 0.5), r("chop-a-tree-and-grow-an-egg", 0.2), r("sneaky-thief", 0.34), r("knife-for-animals", 0.24), r("destroy-planets-for-powers", 0.25)], 3),
  "genre-fighting": pola("panah", [310, 640, 960, 1330], [r("blockspin", 0.62), r("bladeball", 0.42), r("realistic-ragdoll-mma", 0.7), r("untitled-boxing-game", 0.46), r("wanted", 0.33)], 3),
  "genre-survival": pola("kipas", [330, 640, 920, 1270], [r("sell-fries", 0.3), r("nights99", 0.5), r("evade", 0.52), r("find-the-anomaly", 0.47), r("dont-brake", 0.62)], 3),
  "genre-rpg": pola("gerigi", [300, 610, 900, 1270], [r("bloxfruits", 0.41, 0.34, 1.45), r("the-forge", 0.66), r("dragon-adventures", 0.73), r("pixel-blade", 0.5), r("grimwilds", 0.6)], 3),
  "genre-anime": pola("panahKiri", [310, 620, 920, 1290], [r("anime-crusaders", 0.42), r("bluelock", 0.49), r("anime-card-clash", 0.42), r("basketballzero", 0.42), r("volleyballlegends", 0.4)], 3),
  "genre-sports": pola("miring", [320, 640, 960, 1310], [r("be-a-soccer-legend", 0.62), r("racket-rivals", 0.3), r("illegal-soccer", 0.32), r("super-league-soccer", 0.49), [r("crazy-8-ball", 0.75, 0.75, 1.5), 330, r("practical-basketball", 0.5, 0.45, 1.3)]], 3),
  "genre-strategy": pola("tangga", [310, 610, 930, 1290], [r("rochess", 0.55), r("tower-defense-x", 0.4), r("skibidi-tower-defense", 0.42, 0.36, 1.35), r("toilet-tower-defense", 0.52), r("toilet-masters-tower-defense", 0.45)], 3),
  "genre-tower-defense": pola("panah", [300, 600, 900, 1260], [r("skibidi-tower-defense", 0.42, 0.36, 1.35), r("sorcerer-tower-defense", 0.64), r("tower-defense-simulator", 0.55), r("toilet-masters-tower-defense", 0.45), r("toilet-tower-defense", 0.54)], 3),
  "genre-roleplay": pola("ombak", [290, 580, 880, 1290], [r("emergency-hamburg", 0.32), r("berry-avenue", 0.8), r("dresstoimpress", 0.68), r("lifetogether", 0.55), r("savannah-life", 0.4)], 3),
  "genre-adventure": pola("gerigi", [310, 620, 930, 1290], [r("river-hunter", 0.6), r("runaways", 0.38), r("road-to-area-51", 0.5), r("drill-to-earths-core", 0.62), r("a-dusty-trip", 0.62)], 3),
  "genre-casual": pola("busur", [300, 600, 910, 1290], [r("super-tag", 0.7, 0.54, 1.35), r("ball-vs-ball", 0.13), r("hide-or-die", 0.68), r("hot-potato", 0.48), r("silly-simon-says", 0.18)], 3),
  "genre-shooter": pola("tangga", [310, 620, 940, 1290], [r("voxel-wars", 0.36), r("protect-the-house-from-monsters", 0.28), r("arsenal", 0.4), r("bloxstrike", 0.4), r("strike-back", 0.27)], 3),
  "genre-obby": pola("kipas", [330, 640, 1190], [r("enter-brainrot", 0.75), r("drive-a-bed-downhill", 0.42), r("climb-keyboard-dumpling-tower", 0.52), r("dont-splash", 0.72)], 2),
};

const teks = (t) => t.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

async function potongan([titik, gbr, tepi], i) {
  const xs = titik.map((p) => p[0]), ys = titik.map((p) => p[1]);
  const x0 = Math.floor(Math.max(-40, Math.min(...xs))), y0 = Math.floor(Math.max(0, Math.min(...ys))) + gbr.turun;
  const w = Math.ceil(Math.min(L + 40, Math.max(...xs))) - x0, h = Math.ceil(Math.min(T + 40, Math.max(...ys))) - y0;
  if (w < 60 || h < 60) return null; // praktis di luar kanvas
  const src = `public/assets/${gbr.src}`, m = await sharp(src).metadata();
  const s = Math.max(w / m.width, h / m.height) * gbr.zoom, pw = w / s, ph = h / s;
  const jepit = (v, maks) => Math.max(0, Math.min(maks, v));
  const kiri = Math.floor(jepit(gbr.fx * m.width - pw / 2, m.width - pw)), atas = Math.floor(jepit(gbr.fy * m.height - ph / 2, m.height - ph));
  const buf = await sharp(src).extract({ left: kiri, top: atas, width: Math.min(m.width - kiri, Math.round(pw)), height: Math.min(m.height - atas, Math.round(ph)) }).resize(w, h, { fit: "fill", kernel: "lanczos3" }).jpeg({ quality: 95 }).toBuffer();
  const p = teks(titik);
  return `<clipPath id="k${i}"><polygon points="${p}"/></clipPath>
  ${tepi ? `<polygon points="${p}" fill="#000" stroke="#000" stroke-width="46" stroke-linejoin="round" opacity="0.55" filter="url(#kabur)"/>` : ""}
  <g clip-path="url(#k${i})"><image x="${x0}" y="${y0}" width="${w}" height="${h}" href="data:image/jpeg;base64,${buf.toString("base64")}"/>
  <polygon points="${p}" fill="none" stroke="#fff" stroke-opacity="0.35" stroke-width="15"/></g>
  <polygon points="${p}" fill="none" stroke="${LATAR}" stroke-width="10" stroke-linejoin="miter"/>
  ${tepi ? `<polygon points="${p}" fill="none" stroke="${tepi}" stroke-width="5" stroke-linejoin="miter"/>` : ""}`;
}

mkdirSync("public/assets/banner", { recursive: true });
const DATA = "src/data/banner-halaman.json", data = existsSync(DATA) ? JSON.parse(readFileSync(DATA, "utf8")) : {};
for (const nama of process.argv.length > 2 ? process.argv.slice(2) : Object.keys(HALAMAN)) {
  const isi = [], game = new Set();
  for (const [i, p] of HALAMAN[nama].entries()) { const x = await potongan(p, i); if (x) { isi.push(x); game.add(p[1].nama); } else console.log("  tak terlihat:", p[1].nama); }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${L}" height="${T}"><defs><filter id="kabur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="14"/></filter></defs><rect width="${L}" height="${T}" fill="${LATAR}"/>${isi.join("")}</svg>`;
  const jadi = await sharp(Buffer.from(svg), { unlimited: true }).png().toBuffer();
  const out = `public/assets/banner/${nama}`;
  const b = await sharp(jadi).webp({ quality: 78 }).toFile(`${out}.webp`), kc = await sharp(jadi).resize(800).webp({ quality: 74 }).toFile(`${out}-800.webp`);
  data[nama] = [...game];
  console.log(nama, Math.round(b.size / 1024), "KB,", Math.round(kc.size / 1024), "KB");
}
writeFileSync(DATA, JSON.stringify(data, null, 1) + "\n");
