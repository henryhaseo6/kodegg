// Laporan lengkap per halaman: SEMUA halaman yang dibuka orang hari itu (atau minggu itu), dikelompokkan
// per game. Tiap halaman: berapa kali dibuka, berapa lama, sampai mana dibaca, datang dari mana, apa yang
// dipakai, dan lanjut ke mana. Pelengkap email harian (laporan-pengunjung.mjs), disimpan di repo PRIVAT
// pengunjung/halaman/. Murni, dites di worker/test/laporan-pengunjung.test.mjs.
import { KLIK, MULAI, ang, beda, gabung, gameHal, hariSebelum, jangkar, kanan, kelompok, kiri, lama, namaSumber, panjang, penamaan, pendek, persen, tabel, tambah, urut } from "./laporan-pengunjung.mjs";

const jumlahkan = (daftar) => daftar.reduce((a, v) => a.map((n, i) => n + v[i]), [0, 0, 0, 0, 0, 0]); // KOLOM: asli, baca, g50, g90, detik, hp
const isiList = (x, f) => x.map(([k, n]) => f(k, n)).join(", ");

/**
 * @param hari hari yang dilaporkan; `minggu`: 7 hari yang berakhir di `hari`
 * @returns Markdown, atau null bila belum ada data per halaman
 */
export function susunHalaman({ hari, data, nama, minggu = false }) {
  const nm = penamaan(nama), n = minggu ? 7 : 1;
  const rentang = Array.from({ length: n }, (_, i) => hariSebelum(hari, n - 1 - i)), lalu = rentang.map((h) => hariSebelum(h, n));
  if (rentang.at(-1) < MULAI.halaman || !data(hari)) return null;
  const d = gabung(rentang.map(data)), dulu = lalu[0] >= MULAI.asli && lalu.every((h) => data(h)) ? gabung(lalu.map(data)) : null;
  const sebelumnya = minggu ? "minggu sebelumnya" : "sehari sebelumnya", banding = (a, b) => (dulu ? ` (${sebelumnya} ${ang(b ?? 0)}${beda(a, b) ? `, ${beda(a, b)}` : ""})` : "");

  // Satu kali jalan per jenis, lalu tinggal diambil per halaman.
  const sumber = {}, dari = {}, ke = {}, klik = {}, H = d.hitung;
  for (const [k, n] of Object.entries(H["masuk-hal"] ?? {})) tambah((sumber[kanan(k)] ??= {}), kiri(k), n);
  for (const [k, n] of Object.entries(H.pindah ?? {})) { tambah((dari[kanan(k)] ??= {}), kiri(k), n); tambah((ke[kiri(k)] ??= {}), kanan(k), n); }
  for (const [k, n] of Object.entries(H.klik ?? {})) tambah((klik[kiri(k)] ??= {}), kanan(k), n);
  const path = (k) => k.replace(/^(semua|komunitas|kode):/, ""), salin = kelompok(H.salin, path), dicari = kelompok(H["cari-klik"], path);

  const halaman = Object.entries(d.halaman).filter(([, v]) => v[0] > 0).sort((a, b) => b[1][0] - a[1][0] || (a[0] < b[0] ? -1 : 1));
  const grup = new Map();
  for (const x of halaman) { const g = gameHal(x[0]) ?? ""; grup.set(g, [...(grup.get(g) ?? []), x]); }
  const total = (g) => jumlahkan(grup.get(g).map(([, v]) => v)), totalDulu = (g) => (dulu ? Object.entries(dulu.halaman).reduce((a, [h, v]) => a + ((gameHal(h) ?? "") === g ? v[0] : 0), 0) : null);
  const judulGrup = (g) => (g ? nm.game(g) : "Halaman lain"), urutan = [...grup.keys()].sort((a, b) => total(b)[0] - total(a)[0]);

  /** Nama halaman lain, dipendekkan kalau masih di game yang sama. */
  const sebut = (h, g) => { const s = nm.hal(h), awal = `${nm.game(g || "x/x")}, `; return g && gameHal(h) === g && s.startsWith(awal) ? s.slice(awal.length) : s; };
  const blok = ([h, v], g) => {
    const s = sebut(h, g), pakai = urut(klik[h]), masuk = [...urut(sumber[h]).map(([k, n]) => [namaSumber(k), n]), ...urut(dari[h], 8).map(([k, n]) => [`halaman ${sebut(k, g)}`, n])].sort((a, b) => b[1] - a[1]);
    const lanjut = Object.values(ke[h] ?? {}).reduce((a, b) => a + b, 0);
    return [
      `### [${s[0].toUpperCase()}${s.slice(1)}](https://kodegg.com/${h}/)`,
      [
        `- **Dibuka ${ang(v[0])} kali**${banding(v[0], dulu?.halaman[h]?.[0])}, ${persen(v[5], v[0])} dari HP atau tablet`,
        `- **Lama dilihat:** rata-rata ${lama(v[4] / v[0])}, total ${lama(v[4])}. ${persen(v[1], v[0])} bertahan 30 detik atau lebih`,
        `- **Dibaca:** ${persen(v[2], v[0])} sampai separuh, ${persen(v[3], v[0])} sampai habis`,
        `- **Datang dari:** ${masuk.length ? isiList(masuk, (k, n) => `${k} ${ang(n)}`) : "tidak tercatat"}`,
        `- **Dipakai:** ${pakai.length ? isiList(pakai, (k, n) => `${KLIK[k] ?? k} ${ang(n)} (${persen(Math.min(n, v[0]), v[0])})`) : "tidak ada yang diklik"}`,
        `- **Lanjut ke:** ${lanjut ? `${isiList(urut(ke[h], 8), (k, n) => `${sebut(k, g)} ${ang(n)}`)}. ${persen(Math.min(lanjut, v[0]), v[0])} membuka halaman lain` : "tidak ada, semuanya berhenti di sini"}`,
      ].join("\n"),
    ];
  };

  const semua = jumlahkan(halaman.map(([, v]) => v)), semuaDulu = dulu && jumlahkan(Object.values(dulu.halaman));
  return `${[
    `# Laporan per halaman, ${minggu ? `${pendek(rentang[0])} sampai ${panjang(hari)}` : panjang(hari)}`,
    `**${ang(halaman.length)} halaman** dibuka orang, total **${ang(semua[0])} kali**${banding(semua[0], semuaDulu?.[0])}, dilihat ${lama(semua[4])}.`,
    rentang[0] <= MULAI.halaman && "Penghitung per halaman baru tayang 2 Januari 2027 pukul 19.11 WIB, jadi yang sebelum itu tidak ada di sini.",
    "Cuma kunjungan orang asli. \"Dipakai\" dihitung sekali per kunjungan untuk tiap jenis tombol, jadi persennya berarti berapa banyak pengunjung halaman itu yang memakainya.",
    "## Daftar game",
    tabel(["Game", "Dibuka", ...(dulu ? [minggu ? "Minggu sebelumnya" : "Sehari sebelumnya"] : []), "Halaman", "Total dilihat", "Kode disalin", "Dicari di situs"],
      urutan.map((g) => [`[${judulGrup(g)}](#${jangkar(judulGrup(g))})`, ang(total(g)[0]), ...(dulu ? [ang(totalDulu(g))] : []), ang(grup.get(g).length), lama(total(g)[4]), g ? ang(salin[g] ?? 0) : "", g ? ang(dicari[g] ?? 0) : ""])),
    ...urutan.flatMap((g) => [`## ${judulGrup(g)}`, `${ang(grup.get(g).length)} halaman, dibuka ${ang(total(g)[0])} kali${banding(total(g)[0], totalDulu(g))}, dilihat ${lama(total(g)[4])}.`, ...grup.get(g).flatMap((x) => blok(x, g))]),
  ].filter(Boolean).join("\n\n")}\n`;
}
