// Tujuh halaman topik Driving Empire (/panduan/<slug>/). Isinya per berkas: -uang, -mobil, -tuning, -tune, -pesawat. Header dan kartunya art resmi dari #updates.
import { balap, beli } from "./driving-empire-mobil.mjs";
import { delivery, uang } from "./driving-empire-uang.mjs";
import { halaman, n } from "./driving-empire-alat.mjs";
import { pesawat } from "./driving-empire-pesawat.mjs";
import { tune } from "./driving-empire-tune.mjs";
import { tuning } from "./driving-empire-tuning.mjs";

export const topik = [
  halaman("make-money", "Money", uang, {
    judul: n("Cara Cepat Dapat Uang di Driving Empire", "How to Make Money Fast in Driving Empire"),
    topik: n("Delivery, Bank Heist, ATM & Balapan", "Delivery, Bank Heist, ATMs & Races"),
    kartu: n("Penghasilan tiap job, dan mana yang cocok tanpa gamepass", "What every job pays, and which one works without a gamepass"),
    ringkas: n("Job dengan bayaran terbaik di Driving Empire: Delivery sampai level 30, langkah Bank Heist, ATM, dan hadiah tiap balapan.", "The best paid jobs in Driving Empire: Delivery up to level 30, the Bank Heist step by step, ATMs and what each race pays."),
    utama: { posisi: 55, id: "Art resmi Driving Empire: tiga mobil polisi Chevrolet.", en: "Official Driving Empire art: three Chevrolet police cars." },
    fakta: [[n("Dengan pass", "With a pass"), "Delivery"], [n("Tanpa pass", "Without a pass"), "Bank Heist + ATM"], [n("Level tertinggi", "Top level"), "30"], [n("Private Server", "Private Server"), n("25% uang", "25% cash")]],
  }),
  halaman("cars-to-buy", "Cars to Buy", beli, {
    judul: n("Mobil yang Layak Dibeli di Driving Empire", "Best Cars to Buy in Driving Empire"),
    topik: n("Murah, $1 Juta, $10 Juta & Track Pass", "Cheap, $1 Million, $10 Million & Track Pass"),
    kartu: n("Mobil terbaik untuk tiap anggaran, mulai dari $55.000", "The best car for every budget, starting at $55,000"),
    ringkas: n("Mobil terbaik di Driving Empire untuk tiap anggaran, dari Supra Mk4 seharga $80.000 sampai Zenvo Aurora Agil, dan yang sudah tidak dijual.", "The best Driving Empire car for every budget, from the $80,000 Supra Mk4 to the Zenvo Aurora Agil, plus the ones no longer sold."),
    utama: { posisi: 55, id: "Art resmi Driving Empire: empat Chevrolet di atap parkiran.", en: "Official Driving Empire art: four Chevrolets on a parking deck." },
    fakta: [[n("Termurah", "Cheapest pick"), "Supra Mk4"], [n("Di bawah $1 juta", "Under $1 million"), "Demon 170"], [n("Sekitar $10 juta", "Around $10 million"), "Aurora Agil"], [n("Biaya slot", "Socket cost"), n("+60% harga", "+60% of price")]],
  }),
  halaman("tuning", "Tuning", tuning, {
    judul: n("Cara Upgrade Mobil di Driving Empire", "How to Upgrade Cars in Driving Empire"),
    topik: n("Tuning Kit, Part, Ban & Fuse", "Tuning Kits, Parts, Tires & Fuse"),
    kartu: n("Cara membuka slot, arti tiap part, dan cara menghentikan slip", "How to open sockets, what each part does, and how to stop sliding"),
    ringkas: n("Cara upgrade mobil di Driving Empire: biaya slot, Tuning Kit gratis, efek tiap part, cara Fuse, dan ban untuk mobil yang slip.", "How to upgrade cars in Driving Empire: socket costs, free Tuning Kits, what every part does, how Fuse works and tires for a sliding car."),
    utama: { posisi: 60, id: "Art resmi Driving Empire: Toyota Supra dengan kap terbuka di bengkel.", en: "Official Driving Empire art: a Toyota Supra with its hood open in a workshop." },
    fakta: [[n("Komponen", "Components"), "5"], [n("Slot per komponen", "Sockets each"), "6"], ["Tuning Kit", n("$20.000", "$20,000")], ["Fuse", n("Gratis", "Free")]],
  }),
  halaman("best-tunes", "Best Tunes", tune, {
    judul: n("Tune Terbaik Driving Empire", "Best Tunes in Driving Empire"),
    topik: n("Drag, Highway, Circuit & 15 Mobil", "Drag, Highway, Circuit & 15 Cars"),
    kartu: n("Part demi part untuk Demon 170, F5 Revolution, SVJ, dan lainnya", "Part by part for the Demon 170, F5 Revolution, SVJ and more"),
    ringkas: n("Tune siap pakai untuk Driving Empire per balapan dan per mobil, dengan ikon tiap part: Demon 170, Firework Car, F5 Revolution, dan lainnya.", "Ready-made Driving Empire tunes by race and by car, with an icon for every part: Demon 170, Firework Car, F5 Revolution and more."),
    utama: { posisi: 50, id: "Art resmi Driving Empire: Ford Mustang GTD dengan bodykit yang terlepas.", en: "Official Driving Empire art: a Ford Mustang GTD with its bodykit flying off." },
    fakta: [["Drag", n("Akselerasi", "Acceleration")], ["Highway", n("Campuran", "A mix")], ["Circuit", n("Alternator + grip", "Alternators + grip")], [n("Diperiksa", "Checked"), n("1 Jan 2027", "1 Jan 2027")]],
  }),
  halaman("race-cars", "Race Cars", balap, {
    judul: n("Mobil Tercepat di Driving Empire", "Fastest Cars in Driving Empire"),
    topik: n("Drag, Highway, Circuit & Cross Country", "Drag, Highway, Circuit & Cross Country"),
    kartu: n("Mobil terbaik per balapan, dan mana yang masih bisa dibeli", "The best car for each race, and which ones you can still buy"),
    ringkas: n("Mobil tercepat di Driving Empire untuk Drag, Highway, Circuit, dan Cross Country, dengan waktu pemain terbaru dan status penjualannya.", "The fastest cars in Driving Empire for Drag, Highway, Circuit and Cross Country, with recent player times and whether they are for sale."),
    utama: { posisi: 55, id: "Art resmi Driving Empire: tiga mobil Hennessey di depan kota.", en: "Official Driving Empire art: three Hennesseys in front of a city skyline." },
    fakta: [["Drag", "Firework Car"], ["Highway", "Sadair's Spear"], ["Circuit", "F5 Revolution"], [n("Tanpa pass", "No pass"), "Fenomeno"]],
  }),
  halaman("delivery", "Delivery & Trucks", delivery, {
    judul: n("Panduan Delivery Driving Empire", "Driving Empire Delivery Guide"),
    topik: n("Mobil Terbaik, Trailer & Level 30", "Best Cars, Trailers & Level 30"),
    kartu: n("Mobil dan trailer terbaik, dan kapan levelmu hilang", "The best cars and trailers, and when you lose your level"),
    ringkas: n("Mobil terbaik untuk Delivery di Driving Empire, arti trailer +2 dan +3, tune truk, Easy Mode dan Hard Mode, serta level 30.", "The best Delivery cars in Driving Empire, what +2 and +3 trailers mean, a truck tune, Easy and Hard Mode, and level 30."),
    utama: { posisi: 55, id: "Art resmi Driving Empire: Rivian R1S menanjak di hutan.", en: "Official Driving Empire art: a Rivian R1S climbing in the woods." },
    fakta: [[n("Bisa dibeli", "You can buy"), "F-150 Raptor R"], [n("Level tertinggi", "Top level"), "30"], [n("Paket", "Packages"), n("4, atau 8 dengan pass", "4, or 8 with the pass")], [n("Aman dari Outlaw", "Safe from Outlaws"), "Easy Mode"]],
  }),
  halaman("planes", "Planes", pesawat, {
    judul: n("Panduan Pesawat Driving Empire", "Driving Empire Planes Guide"),
    topik: n("Kontrol, Harga & Airport Island", "Controls, Prices & Airport Island"),
    kartu: n("Cara terbang, semua pesawat, dan kenapa jangan buru-buru membeli", "How to fly, every aircraft, and why you should not rush to buy"),
    ringkas: n("Cara terbang dan mendarat di Driving Empire, semua pesawat dan helikopter dengan harganya, Sky Race, dan Airport Island.", "How to fly and land in Driving Empire, every plane and helicopter with prices, the Sky Race and Airport Island."),
    utama: { posisi: 50, id: "Veycor Fang lepas landas saat matahari terbenam.", en: "A Veycor Fang taking off at sunset." },
    fakta: [[n("Tercepat", "Fastest"), "Veycor Fang"], [n("Pesawat", "Planes"), "9"], [n("Gratis", "Free"), "Aervin Meadow"], [n("Bisa dijual lagi", "Can be resold"), n("Tidak", "No")]],
  }),
];
