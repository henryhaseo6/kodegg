// Menggambar susunan Hive Combo Bee Swarm Simulator (src/catatan/bee-swarm-susunan.mjs) ke public/assets/catatan/bee-swarm-simulator/combo-*.webp.
// Jalankan dari mana saja: node site/scripts/gambar-combo.mjs
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { KELANGKAAN, RUNE, SUSUNAN, kanvas } from "../src/catatan/bee-swarm-susunan.mjs";
import { slug } from "../src/catatan/bee-swarm-ikon.mjs";

const TUJUAN = fileURLToPath(new URL("../public/assets/catatan/bee-swarm-simulator/", import.meta.url));
const IKON = fileURLToPath(new URL("../public/assets/catatan/bee-swarm-ikon/", import.meta.url));
const WARNA = { Common: "#a8733c", Rare: "#dfe3ea", Epic: "#f6c52e", Legendary: "#3fe0da", Mythic: "#b99bff", Event: "#8fe05a" };
const langka = (bee) => Object.keys(KELANGKAAN).find((k) => KELANGKAAN[k].includes(bee)) ?? (() => { throw new Error(`gambar-combo: kelangkaan ${bee} belum ditulis`); })();
const H = Math.sqrt(3) / 2;
mkdirSync(TUJUAN, { recursive: true });
for (const [nama, sel] of Object.entries(SUSUNAN)) {
  const [LEBAR, TINGGI] = kanvas(nama);
  const X = sel.map(([k]) => k * 1.5), Y = sel.map(([, s]) => s * H), x0 = Math.min(...X) - 1, y0 = Math.min(...Y) - H;
  const l = Math.max(...X) + 1 - x0, t = Math.max(...Y) + H - y0, R = Math.min((LEBAR - 32) / l, (TINGGI - 32) / t, 88);
  const kx = (LEBAR - l * R) / 2, ky = (TINGGI - t * R) / 2;
  const muka = [];
  const isi = sel.map(([, , n], i) => {
    const gifted = n.startsWith("G "), bee = n.replace("G ", ""), cx = kx + (X[i] - x0) * R, cy = ky + (Y[i] - y0) * R;
    const titik = [0, 1, 2, 3, 4, 5].map((j) => `${(cx + R * 0.95 * Math.cos((j * Math.PI) / 3)).toFixed(1)},${(cy + R * 0.95 * Math.sin((j * Math.PI) / 3)).toFixed(1)}`).join(" ");
    // Wajah bee-nya (ambil-ikon-bss.mjs) di atas, namanya di bawah, lalu GIFTED kalau harus Gifted.
    const f = Math.min(R * 0.28, (R * 1.95) / bee.length), s = Math.round(R * 1.16);
    muka.push({ input: `${IKON}${slug(`${bee} Bee`)}.webp`, s, left: Math.round(cx - s / 2), top: Math.round(cy - R * 0.84) });
    const teks = (y, besar, x) => `<text x="${cx.toFixed(1)}" y="${y.toFixed(1)}" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="${besar.toFixed(1)}" text-anchor="middle" fill="#10141d">${x}</text>`;
    return `<polygon points="${titik}" fill="${WARNA[langka(bee)]}" stroke="#090C12" stroke-width="3" stroke-linejoin="round"/>${teks(cy + R * 0.52, f, bee)}${gifted ? teks(cy + R * 0.73, R * 0.18, "GIFTED") : ""}`;
  }).join("");
  await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${LEBAR}" height="${TINGGI}"><rect width="100%" height="100%" fill="#151B27"/>${isi}</svg>`)).composite(await Promise.all(muka.map(async ({ input, s, left, top }) => ({ input: await sharp(input).resize(s, s).toBuffer(), left, top })))).webp({ quality: 90 }).toFile(`${TUJUAN}combo-${nama}.webp`);
}
// Bentuk rune per field: 3 atau 4 bentuk berjajar.
const WARNA_RUNE = { bamboo: "#5fd0ff", sunflower: "#ffd84a", rose: "#ff6f7d" };
for (const [field, bentuk] of Object.entries(RUNE)) {
  const L = 640, T = 200, petak = L / bentuk.length, R = bentuk.length > 3 ? 27 : 32;
  const isi = bentuk.map((sel, i) => {
    const X = sel.map(([k]) => k * 1.5), Y = sel.map(([, s]) => s * H), cx = petak * (i + 0.5) - ((Math.min(...X) + Math.max(...X)) / 2) * R, cy = T / 2 - ((Math.min(...Y) + Math.max(...Y)) / 2) * R;
    return sel.map((_, j) => `<polygon points="${[0, 1, 2, 3, 4, 5].map((k) => `${(cx + X[j] * R + R * 0.95 * Math.cos((k * Math.PI) / 3)).toFixed(1)},${(cy + Y[j] * R + R * 0.95 * Math.sin((k * Math.PI) / 3)).toFixed(1)}`).join(" ")}" fill="${WARNA_RUNE[field]}" stroke="#090C12" stroke-width="2"/>`).join("");
  }).join("");
  await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${L}" height="${T}"><rect width="100%" height="100%" fill="#151B27"/>${isi}</svg>`)).webp({ quality: 90 }).toFile(`${TUJUAN}rune-${field}.webp`);
}
console.log(Object.keys(SUSUNAN).length, "susunan dan", Object.keys(RUNE).length, "bentuk rune digambar");
