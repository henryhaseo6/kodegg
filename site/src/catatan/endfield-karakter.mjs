// Arknights: Endfield: operator dan riwayat Headhunt.
// Nama, ★, kelas, dan elemen dari halaman operator resminya (endfield.gryphline.com/<bahasa>/operator, sama di EN dan ID); banner, tanggal, dan senjata dari
// pengumuman resmi tiap banner (news/<nomor>), EN dan ID, semuanya dibaca 23 Des 2026. Kumpulan 4★ dan 5★ tiap banner dari wiki komunitas (halaman Headhunt).
// Banner baru: tambah baris di K (limited terbaru di atas) dan BANNER (yang terbaru di atas), SELESAI kalau tanggal pastinya sudah ada, dan potretnya di
// public/assets/catatan/endfield-karakter/. Nama versi bahasa Indonesia = nama resmi di game.

/** Potret kecil operator (karya GRYPHLINE, dari halaman operator resminya, 23 Des 2026). */
export const potret = (nama) => `/assets/catatan/endfield-karakter/${nama.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}.webp`;

/** [operator, ★, kelas, elemen, dari]. Limited dari yang terbaru, lalu 6★ permanen, 5★, dan 4★. */
const K = [
  ["Kay", 6, "Vanguard", "Nature", "limited"],
  ["Argent Flow", 6, "Guard", "Electric", "limited"],
  ["Si", 6, "Supporter", "Cryo", "limited"],
  ["Typhoeus", 6, "Striker", "Nature", "limited"],
  ["Liino", 6, "Supporter", "Electric", "limited"],
  ["Arcane", 6, "Caster", "Nature", "limited"],
  ["Camille", 6, "Vanguard", "Heat", "limited"],
  ["Mi Fu", 6, "Guard", "Physical", "limited"],
  ["Zhuang Fangyi", 6, "Striker", "Electric", "limited"],
  ["Rossi", 6, "Guard", "Physical", "limited"],
  ["Tangtang", 6, "Caster", "Cryo", "limited"],
  ["Yvonne", 6, "Striker", "Cryo", "limited"],
  ["Gilberta", 6, "Supporter", "Nature", "limited"],
  ["Laevatain", 6, "Striker", "Heat", "limited"],
  ["Endministrator", 6, "Guard", "Physical", "awal"],
  ["Ardelia", 6, "Supporter", "Nature", "biasa"],
  ["Ember", 6, "Defender", "Heat", "biasa"],
  ["Last Rite", 6, "Striker", "Cryo", "biasa"],
  ["Lifeng", 6, "Guard", "Physical", "biasa"],
  ["Pogranichnik", 6, "Vanguard", "Physical", "biasa"],
  ["Mimino", 5, "Supporter", "Physical", "mimino"],
  ["Purrchena", 5, "Defender", "Physical", "purrchena"],
  ["Perlica", 5, "Caster", "Electric", "perlica"],
  ["Alesh", 5, "Vanguard", "Cryo", "semua"],
  ["Arclight", 5, "Vanguard", "Electric", "semua"],
  ["Avywenna", 5, "Striker", "Electric", "semua"],
  ["Chen Qianyu", 5, "Guard", "Physical", "semua"],
  ["Da Pan", 5, "Striker", "Physical", "semua"],
  ["Snowshine", 5, "Defender", "Cryo", "semua"],
  ["Wulfgard", 5, "Caster", "Heat", "semua"],
  ["Xaihi", 5, "Supporter", "Cryo", "semua"],
  ["Akekuri", 4, "Vanguard", "Heat", "semua"],
  ["Antal", 4, "Supporter", "Electric", "semua"],
  ["Catcher", 4, "Defender", "Physical", "semua"],
  ["Estella", 4, "Guard", "Cryo", "semua"],
  ["Fluorite", 4, "Caster", "Nature", "semua"],
];
export const NAMA = K.map((k) => k[0]);
export const operator = (n) => K.find((k) => k[0] === n);

/** Asal operator: [en, id]. */
const DARI = {
  limited: ["Limited: own Chartered banner", "Limited: Headhunt Khusus sendiri"],
  awal: ["Main character", "Karakter utama"],
  biasa: ["Every banner, or choose one after 300 Basic pulls", "Semua banner, atau pilih satu sesudah 300 Headhunt Biasa"],
  mimino: ["Free from Workers' Guards: Roll Call", "Gratis dari Penjaga Pekerja: Presensi"],
  purrchena: ["Was free from Purry Big Feline! RAWR!", "Dulu gratis dari Feline Besar Gemas! RAWR!"],
  perlica: ["Starting operator, every banner", "Operator awal, semua banner"],
  semua: ["Every banner", "Semua banner"],
};
export const karakter = (l) => K.map((k) => [k[0], `${k[1]}★`, k[2], k[3], DARI[k[4]][l === "id" ? 1 : 0]]);

/** Jenis senjata di versi bahasa Indonesia. */
export const JENIS_ID = { Sword: "Pedang", Greatsword: "Pedang Besar", Polearm: "Senjata Galah", Handcannon: "Meriam Tangan", "Arts Unit": "Unit Arts" };

/** Banner yang selesai "sebelum pembaruan versi", jadi tanggalnya belum diumumkan. */
const TERBUKA = ["before the next version", "sebelum versi berikutnya"];
/** [operator, banner EN, banner ID, mulai, selesai ("" = belum diumumkan), senjata, jenisnya, "RE" kalau RE-Factor]. Jam 12.00 waktu server; tanggal selesainya jam 11.59. */
export const BANNER = [
  ["Rossi", "Precious Scarlet", "Mustika Merah", "2026-12-16", "", "Lupine Scarlet", "Sword", "RE"],
  ["Kay", "Anvil, Backpack, Plus A Pot o'Honey", "Paron, Ransel, dan Madu", "2026-11-25", "2026-12-23", "Sweet Deal", "Polearm"],
  ["Gilberta", "To Every Wish Adrift", "Untuk Tiap Asa yang Hanyut", "2026-11-25", "2026-12-16", "Delivery Guaranteed", "Arts Unit", "RE"],
  ["Argent Flow", "The Hearth Fire Beckons the Starry Flow", "Hangatnya Perapian Mengundang Laut Gemintang", "2026-11-05", "2026-11-25", "Lunar Calling", "Sword"],
  ["Tangtang", "Ancestral Spring Flows Anew", "Mata Air Leluhur Kembali Mengalir", "2026-10-29", "2026-11-19", "Brigand's Calling", "Handcannon", "RE"],
  ["Si", "Rejuvenation", "Rejuvenasi", "2026-10-15", "2026-11-05", "Jade Vessel", "Greatsword"],
  ["Yvonne", "Resplendent Spectrum", "Spektrum Cerah", "2026-09-24", "2026-10-15", "Artzy Tyrannical", "Handcannon", "RE"],
  ["Typhoeus", "Winter Hunt", "Perburuan Musim Dingin", "2026-09-02", "2026-09-30", "Umbra of Frigid Eventide", "Arts Unit"],
  ["Liino", "Good Morning from Your Dawnstar", "Selamat Pagi dari Bintang Fajarmu", "2026-08-09", "2026-09-02", "Bedazzling Night Debut", "Polearm"],
  ["Arcane", "North Yearns the Rift Vigile", "Penjaga Celah Merindukan Utara", "2026-07-16", "2026-08-09", "Type 42: Solemn Phalanx", "Arts Unit"],
  ["Camille", "Expunger of Sin", "Pembasuh Dosa", "2026-06-26", "2026-07-16", "Blessing of Lustrous Carmine", "Polearm"],
  ["Mi Fu", "Fists of No Regrets", "Tinju Tanpa Sesal", "2026-06-05", "2026-06-26", "Amaranthine Tassel", "Greatsword"],
  ["Zhuang Fangyi", "Thunder of Renewal", "Guntur Pembaharu", "2026-04-17", "2026-05-22", "Lone Barge", "Arts Unit"],
  ["Rossi", "Wolf Pearl", "Mutiara Serigala", "2026-03-29", "2026-04-17", "Lupine Scarlet", "Sword"],
  ["Tangtang", "River's Daughter", "Putri Sungai", "2026-03-12", "2026-03-29", "Brigand's Calling", "Handcannon"],
  ["Yvonne", "Hues of Passion", "Rona Semangat", "2026-02-24", "2026-03-12", "Artzy Tyrannical", "Handcannon"],
  ["Gilberta", "The Floaty Messenger", "Kurir Melayang", "2026-02-07", "2026-02-24", "Delivery Guaranteed", "Arts Unit"],
  ["Laevatain", "Scars of the Forge", "Goresan Tempa", "2026-01-22", "2026-02-07", "Forgeborn Scathe", "Sword"],
];
export const banner = (l) => {
  const id = l === "id";
  return BANNER.map(([n, en, nid, a, b, s, j, re]) => [n, id ? nid : en, `${a} – ${b || TERBUKA[id ? 1 : 0]}`, re ? (id ? "RE-Faktor (rerun)" : "RE-Factor (rerun)") : id ? "Headhunt Khusus" : "Chartered", `${s} (${id ? JENIS_ID[j] : j})`]);
};
