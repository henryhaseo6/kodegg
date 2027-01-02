// Memindahkan gambar hasil build dari situs (Cloudflare Pages) ke penyimpanan R2 (2 Jan 2027, pilihan pemilik situs).
// Pages paket gratis dibatasi 20.000 berkas per situs; gambar panduan menambah ratusan berkas sehari.
//
//   node worker/pindah-gambar.mjs site/dist        dijalankan deploy-situs.yml sesudah build, sebelum diperiksa
//
// Gambar tetap di-commit di site/public/assets seperti biasa, dan kode situs tetap menulis /assets/…: yang diubah
// hanya hasil build. Urutannya: (1) unggah gambar yang baru/berubah, (2) pastikan terbuka dari alamat publiknya,
// (3) baru ganti alamat di semua halaman, pasang pengalihan alamat lama, dan buang foldernya dari hasil build.
// Gagal di (1) atau (2) = hasil build tak disentuh sama sekali, situs memuat gambar sendiri seperti dulu (selama
// jumlah berkasnya masih di bawah batas). Gagal di (3) = exit 1, jangan diunggah.
//
// Gambar di R2 tak pernah dihapus: halaman lama yang masih terbuka di peramban orang tetap lengkap.
import { createHash } from "node:crypto";
import { execFile } from "node:child_process";
import { copyFile, mkdir, mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, extname, join } from "node:path";
import { pathToFileURL } from "node:url";
import { promisify } from "node:util";
import { daftarBerkas } from "./cek-hasil-build.mjs";

/** Folder di /assets/ yang pindah. Yang tak disebut (favicon, og.png, ikon game mobile) tetap di situs. */
export const FOLDER = ["catatan", "roblox", "og", "kode", "item", "event", "galeri", "banner", "atas"];
export const ALAMAT = "https://img.kodegg.com", BUCKET = "kodegg-img", CATATAN = "_sidik.json";
export const JENIS = { ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".gif": "image/gif", ".svg": "image/svg+xml", ".avif": "image/avif", ".mp4": "video/mp4", ".webm": "video/webm" };
// Halaman menyertakan ?v=<sidik>, jadi gambar yang diganti langsung tampil; seminggu cuma berlaku untuk alamat tanpa ?v.
const SIMPAN = "public, max-age=604800";
const TEKS = new Set([".html", ".json", ".xml", ".js", ".css", ".txt"]);

/** Yang perlu diunggah: belum pernah, atau isinya berubah. */
export const perluUnggah = (sidik, tersimpan) => Object.keys(sidik).filter((k) => tersimpan[k] !== sidik[k]);

/** Ganti alamat gambar di satu berkas teks. `versi` = tempelkan ?v=<sidik> (halaman saja; indeks JSON & skrip tidak). */
export function gantiAlamat(teks, sidik, { versi = true, alamat = ALAMAT } = {}) {
  const hilang = [];
  const hasil = teks.replace(new RegExp(`(?:https://kodegg\\.com|(?<![\\w.-]))/assets/((?:${FOLDER.join("|")})/[^"'\`\\s()<>&\\\\?#,]+)`, "g"), (asli, jalur) => {
    if (Object.hasOwn(sidik, jalur)) return `${alamat}/${jalur}${versi ? `?v=${sidik[jalur].slice(0, 8)}` : ""}`;
    if (jalur.includes("{}")) return `${alamat}/${jalur}`; // pola yang diisi skrip di peramban
    hilang.push(jalur);
    return asli;
  });
  return { hasil, hilang };
}

/** Alamat lama → alamat baru. Ditaruh paling atas: aturan pertama yang cocok yang dipakai. */
export const pengalihan = (alamat = ALAMAT) => FOLDER.map((f) => `/assets/${f}/*  ${alamat}/${f}/:splat  301`).join("\n") + "\n";

/** Sambungan ke server gambar dibuka lebih awal supaya gambar pertama tak menunggu. */
export const sambungAwal = (html, alamat = ALAMAT) => (html.includes(`${alamat}/`) ? html.replace(/<head([^>]*)>/, `<head$1><link rel="preconnect" href="${alamat}">`) : html);

export async function pindahkan({ dist, toko, alamat = ALAMAT, log = console.log }) {
  const gambar = (await daftarBerkas(join(dist, "assets"))).map((b) => b.nama).filter((n) => FOLDER.includes(n.split("/")[0]));
  const asing = gambar.filter((n) => !JENIS[extname(n).toLowerCase()]);
  if (asing.length) throw new Error(`jenis berkas tak dikenal: ${asing.slice(0, 3).join(", ")}`);
  const sidik = {};
  for (const n of gambar) sidik[n] = createHash("sha1").update(await readFile(join(dist, "assets", n))).digest("hex");

  const tersimpan = await toko.bacaCatatan(), baru = perluUnggah(sidik, tersimpan);
  if (baru.length) {
    await toko.unggah(baru.map((n) => ({ nama: n, asal: join(dist, "assets", n), jenis: JENIS[extname(n).toLowerCase()] })));
    await toko.tulisCatatan({ ...tersimpan, ...sidik });
  }
  // Beberapa yang baru dan beberapa yang lama harus benar-benar terbuka dari alamat publik.
  const contoh = [...new Set([...baru.slice(0, 3), ...baru.slice(-2), ...[0.1, 0.5, 0.9].map((x) => gambar[Math.floor(gambar.length * x)])])].filter(Boolean);
  for (const n of contoh) await toko.pastikan(`${alamat}/${n}?v=${sidik[n].slice(0, 8)}`, { jenis: JENIS[extname(n).toLowerCase()], sidik: sidik[n] });
  log(`gambar: ${gambar.length} berkas, ${baru.length} diunggah, ${contoh.length} dicoba dari ${alamat}`);

  // Mulai sini hasil build berubah.
  return async function terapkan() {
    const hilang = new Set();
    let berubah = 0;
    for (const { nama } of await daftarBerkas(dist)) {
      if (nama.startsWith("assets/") || !TEKS.has(extname(nama))) continue;
      const p = join(dist, nama), teks = await readFile(p, "utf8"), html = nama.endsWith(".html");
      const r = gantiAlamat(teks, sidik, { versi: html, alamat });
      r.hilang.forEach((h) => hilang.add(h));
      if (r.hasil === teks) continue;
      await writeFile(p, html ? sambungAwal(r.hasil, alamat) : r.hasil);
      berubah++;
    }
    const aturan = join(dist, "_redirects");
    await writeFile(aturan, pengalihan(alamat) + (await readFile(aturan, "utf8")));
    for (const f of FOLDER) await rm(join(dist, "assets", f), { recursive: true, force: true });
    log(`alamat gambar diganti di ${berubah} berkas, ${gambar.length} gambar dibuang dari hasil build`);
    if (hilang.size) log(`::warning title=Gambar tak ada di build::${[...hilang].slice(0, 5).join(", ")} (${hilang.size})`);
    return { berubah, hilang: [...hilang] };
  };
}

/** R2 lewat aws CLI bawaan runner GitHub (S3). Kunci dibaca dari lingkungan, tak pernah dicetak. */
export function tokoR2({ akun, bucket = BUCKET, env = process.env, jalankan = promisify(execFile), ambil = fetch }) {
  // R2 menolak checksum tambahan yang sejak 2025 dipasang aws CLI secara bawaan.
  const lingkungan = { ...env, AWS_ACCESS_KEY_ID: env.R2_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY: env.R2_SECRET_ACCESS_KEY, AWS_DEFAULT_REGION: "auto", AWS_REQUEST_CHECKSUM_CALCULATION: "when_required", AWS_RESPONSE_CHECKSUM_VALIDATION: "when_required", AWS_MAX_ATTEMPTS: "5" };
  const aws = (...arg) => jalankan("aws", [...arg, "--endpoint-url", `https://${akun}.r2.cloudflarestorage.com`], { env: lingkungan, maxBuffer: 64 * 1024 * 1024 });
  return {
    async bacaCatatan() {
      // Daftar isi dulu: "belum ada catatan" harus dibedakan dari "gagal membaca", supaya gangguan sesaat tak mengunggah ulang semuanya.
      const { stdout } = await aws("s3api", "list-objects-v2", "--bucket", bucket, "--prefix", CATATAN, "--output", "json");
      if (!(stdout.trim() && JSON.parse(stdout).Contents?.some((o) => o.Key === CATATAN))) return {};
      return JSON.parse((await aws("s3", "cp", `s3://${bucket}/${CATATAN}`, "-")).stdout);
    },
    async unggah(daftar) {
      const sementara = await mkdtemp(join(tmpdir(), "gambar-"));
      try {
        for (const jenis of new Set(daftar.map((d) => d.jenis))) {
          const akar = join(sementara, jenis.replace(/\W/g, "-"));
          for (const d of daftar.filter((x) => x.jenis === jenis)) {
            await mkdir(dirname(join(akar, d.nama)), { recursive: true });
            await copyFile(d.asal, join(akar, d.nama));
          }
          await aws("s3", "cp", akar, `s3://${bucket}/`, "--recursive", "--only-show-errors", "--content-type", jenis, "--cache-control", SIMPAN);
        }
      } finally {
        await rm(sementara, { recursive: true, force: true });
      }
    },
    async tulisCatatan(isi) {
      const dir = await mkdtemp(join(tmpdir(), "catatan-"));
      await writeFile(join(dir, CATATAN), JSON.stringify(isi));
      await aws("s3", "cp", join(dir, CATATAN), `s3://${bucket}/${CATATAN}`, "--only-show-errors", "--content-type", "application/json", "--cache-control", "no-store");
      await rm(dir, { recursive: true, force: true });
    },
    async pastikan(url, { jenis, sidik, jeda = 2000 }) {
      let sebab = "";
      for (let i = 0; i < 3; i++) {
        if (i) await new Promise((r) => setTimeout(r, jeda * i));
        try {
          const r = await ambil(url, { headers: { "User-Agent": "KodeGGBot/1.0 (+https://kodegg.com)" }, signal: AbortSignal.timeout(15_000) });
          const isi = Buffer.from(await r.arrayBuffer());
          if (r.status !== 200) sebab = `status ${r.status}`;
          else if (r.headers.get("content-type") !== jenis) sebab = `jenis ${r.headers.get("content-type")}`;
          else if (createHash("sha1").update(isi).digest("hex") !== sidik) sebab = "isinya beda";
          else return;
        } catch (e) {
          sebab = e.message;
        }
      }
      throw new Error(`${url}: ${sebab}`);
    },
  };
}

async function main() {
  const dist = process.argv[2] ?? "site/dist", { env } = process;
  if (!env.R2_ACCESS_KEY_ID || !env.R2_SECRET_ACCESS_KEY) return console.log("kunci R2 belum dipasang: gambar tetap ikut situs");
  let terapkan;
  try {
    terapkan = await pindahkan({ dist, toko: tokoR2({ akun: env.CLOUDFLARE_ACCOUNT_ID }) });
  } catch (e) {
    // Pesan galat aws tak memuat kunci; dipotong supaya log tetap terbaca.
    return console.log(`::warning title=Gambar tak dipindah ke R2::${String(e.stderr || e.message).trim().split("\n").at(-1).slice(0, 300)} (gambar tetap ikut situs di deploy ini)`);
  }
  await terapkan();
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) await main();
