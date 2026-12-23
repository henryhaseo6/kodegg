// URUTAN KODE DI VIDEO: kode mana yang dapat slot kartu & baris deskripsi.
//
// Slotnya sedikit (10 kartu, 8 baris deskripsi), jadi urutan menentukan kode mana
// yang benar-benar dilihat penonton. Tiga kelompok:
//   1. PEMICU — kode baru yang belum pernah divideokan; karena merekalah video dibuat.
//   2. kode baru yang sudah ada di video sebelumnya.
//   3. kode aktif lain.
// Di tiap kelompok kode RESMI (`resmi`: ditulis developer di Discord / deskripsi game)
// di depan kode yang cuma dicatat situs lain, sama seperti susunan halaman game; lalu
// terbaru dulu.
//
// Pengecualian: pemicu LEMAH (`lemah`: cuma dicatat Roblox Den) mengalah pada semua kode
// resmi yang baru. Video Ascendia Online 23 Des 2026 dibuka LOVEYOUGUYS, yang mungkin salah
// ketik Den, di atas enam kode yang baru diumumkan developernya. Ia tetap dijamin tampil.
//
// Kenapa pemicu didahulukan (23 Des 2026): Ascendia Online punya 16–22 kode berumur
// ≤48 jam, dan ketiga videonya memajang 8 kode yang itu-itu saja — kode yang memicu
// videonya (IBYISGOATED, MOVIENIGHT, …) tak pernah tampil. Sebabnya dua: tanggal kode
// dibuang sebelum diurutkan (semua seri di nilai 0, jadi posisi array yang menentukan),
// dan kode resmi Discord selalu ditempel di ekor daftar.

/** Pencocokan kode; `ci` = MOBILE, yang kapitalisasinya bisa berbeda antar-sumber. */
export const norm = (code, ci) => (ci ? String(code).toLowerCase() : code);

/** Field umur yang WAJIB ikut saat kode disalin ke kandidat video — tanpa ini urutannya hilang. */
export const umurKode = (c) => ({
  ...(c.date ? { date: c.date } : {}),
  ...(c.denSejak ? { denSejak: c.denSejak } : {}),
  ...(c.firstSeenAt ? { firstSeenAt: c.firstSeenAt } : {}),
  ...(c.bulk ? { bulk: true } : {}),
  ...(c.srcNew === true ? { srcNew: true } : {}),
});

// URUTAN KEBARUAN sebuah kode, dipakai memilih kode mana yang tampil saat slotnya
// tak muat semua. HARUS sama persis dengan rankMs di site/src/lib/roblox.mjs, kalau
// tidak urutan kartu video berbeda dari urutan kartu di halaman game — pembaca yang
// menonton video lalu membuka situs melihat dua daftar "terbaru" yang bertentangan.
//
// Dulu `max(date, firstSeen)`, dan itu melanggar prinsip yang sama yang sudah
// ditegakkan di badge & roundup: kode yang RILIS lama tapi baru KITA TEMUKAN
// ikut terangkat ke atas. Tanggal rilis adalah kebenarannya: `date` (sumber),
// `denSejak` (jam kode ditemukan Den, sama dengan situs), atau `sejak` (jam
// pengumuman Discord). firstSeen cuma cadangan saat ketiganya tak ada. `bulk` =
// impor pertama game baru → umurnya tak diketahui, jangan diangkat.
//
// JEBAKAN: pakai `?? ""`, JANGAN `?? 0`. Untuk kode tanpa tanggal, Date.parse(0)
// memulangkan 1999-12-31 (angka 0 dikoersi jadi string "0" = tahun 2000), bukan
// NaN — nilainya truthy sehingga cadangan firstSeen tak pernah terpakai.
export const recency = (c) => (Date.parse(c.date ?? c.denSejak ?? c.sejak ?? "") || 0) || (c.bulk ? 0 : Date.parse(c.firstSeenAt ?? "") || 0);

// PEMECAH SERI: kode yang SUMBER tandai "baru" menang saat skor kebaruannya sama.
//
// JUJUR SOAL DAMPAKNYA: diukur 7 Agu 2026, ini mengubah NOL dari 262 game yang
// kodenya melebihi jumlah slot. Bukan perbaikan, melainkan penghapus
// kesewenangan. 693 kode (12%) berskor NOL — tanpa tanggal rilis DAN bulk,
// sehingga cadangan firstSeen pun mati — dan untuk mereka urutan selama ini
// ditentukan POSISI ARRAY, yang bisa berubah kapan saja tanpa alasan. Kebetulan
// hari ini posisi array sudah menaruh yang ber-srcNew di depan; besok belum tentu.
//
// Alasan srcNew yang dipilih sebagai pemecah, bukan kriteria lain: uji lapangan
// 7 Agu 2026 (34 kode, 4 game) menunjukkan di antara kode yang kita sebut bisa
// dipakai, yang ber-srcNew 10 hidup 0 mati, yang tanpa 2 hidup 3 mati. Ketiga
// kesalahan kita — IDULADHA2026, WEHEARYOU, DRAGDRIVEDANGCAP — semuanya tanpa
// srcNew.
//
// Yang TIDAK boleh disimpulkan dari situ: menyaring kode tanpa srcNew. Dua kode
// hidup di sampel juga tak punya penanda itu — Den mencabut badge NEW seiring
// waktu, jadi ketiadaannya berarti "tak tahu", bukan "mati".
//
// Sengaja TIDAK memakai srcNewAt sebagai tanggal, walau tersedia di 849 kode:
// nilainya adalah jam KITA menarik halaman, bukan jam kode dirilis. Memasukkannya
// ke recency akan membuat kode ber-srcNew selalu mengalahkan kode yang benar-benar
// rilis hari ini. Sebagai pemecah seri ia aman — hanya bekerja saat recency sama.
export const terbaruDulu = (arr) =>
  [...arr].sort((a, b) => recency(b) - recency(a) || (b.srcNew === true ? 1 : 0) - (a.srcNew === true ? 1 : 0));

/**
 * Pilih kode yang tampil: kode BARU dulu (pemicu paling depan), lalu kode aktif; resmi dulu di tiap kelompok.
 *
 * Penyortiran DILAKUKAN DI SINI, bukan di pemanggil. Dulu `terbaruDulu()` cuma
 * dipasang di dua pemanggil jalur manual (--game=), sedangkan 6 pemanggil jalur
 * OTOMATIS mengoper daftar apa adanya — video Genshin memilih kode rilis Juni &
 * melewatkan kode hari itu, semata karena posisi array.
 *
 * Kode aktif pengisi sisa slot MURNI berdasarkan KEBARUAN — reward tidak menyalip.
 * Dulu kode ber-reward didahulukan supaya kartunya lebih informatif, tapi akibatnya
 * kode yang lebih baru kalah oleh kode lama yang kebetulan punya reward — padahal
 * yang dicari penonton adalah kode yang MASIH JALAN. Kartu tanpa reward tetap layak:
 * render mengisinya "Reward in-game".
 *
 * @param {object[]} newCodes kode baru (kartunya berbadge BARU)
 * @param {object[]} active   semua kode aktif game itu
 * @param {{ci?: boolean, max: number, pemicu?: (c: object) => boolean, ket?: (c: object) => object}} o
 *   `pemicu` = kode ini belum pernah divideokan; `c.resmi` / `c.lemah` = mutu sumbernya (halaman-game.mjs); `ket` = field keterangan (masa berlaku, kuota)
 */
export function pilihTampil(newCodes, active, { ci = false, max, pemicu = () => false, ket = () => ({}) }) {
  const seen = new Set();
  const disp = [];
  const isi = (daftar, isNew, sampai = max) => {
    for (const c of daftar) {
      if (disp.length >= sampai) return;
      const kunci = norm(c.code, ci);
      if (seen.has(kunci)) continue;
      seen.add(kunci);
      disp.push({ code: c.code, reward: c.reward || "", isNew, ...ket(c) });
    }
  };
  const resmiDulu = (arr) => { const t = terbaruDulu(arr); return [...t.filter((c) => c.resmi), ...t.filter((c) => !c.resmi)]; };
  const depan = [], lemah = [], belakang = [];
  for (const c of newCodes) (!pemicu(c) ? belakang : c.lemah ? lemah : depan).push(c);
  // Slot yang dijaga untuk pemicu lemah: seperempat, supaya kode pemicu selalu kelihatan.
  const jaga = Math.min(lemah.length, Math.ceil(max / 4));
  isi([...resmiDulu(depan), ...terbaruDulu(belakang.filter((c) => c.resmi))], true, max - jaga);
  isi([...terbaruDulu(lemah), ...resmiDulu(belakang)], true);
  isi(resmiDulu(active), false);
  return disp;
}
