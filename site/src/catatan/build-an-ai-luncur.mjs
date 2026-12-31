// Halaman "Launch & Landing" di panduan Build an AI: memuat cargo, papan LAUNCH, urutan terbang, landing pad, latihan
// mendarat, booster, dan launch letters. Bahan: layar game di screenshot dan klip pemain dari #community-help Discord
// resminya, 26 sampai 31 Desember 2026, dan Bug Fix Update di #announcements, 29 Desember 2026. Yang cuma dari obrolan pemain disebut begitu.
import { g, t } from "./build-an-ai-gambar.mjs";

export const luncur = {
  judul: t("Panduan Launch & Landing", "Launch & Landing guide"),
  ket: t(
    "Memuat cargo, membaca papan LAUNCH, lalu mendaratkan booster supaya bisa dipakai lagi. Memuat cargo adalah pertanyaan yang paling sering muncul di Discord resminya sejak update 26 Desember 2026.",
    "Loading cargo, reading the LAUNCH panel, then landing the booster so you can fly it again. Loading cargo has been the most common question on the official Discord since the 26 December 2026 update.",
  ),
  baris: [
    {
      nama: t("Cara memuat cargo", "How to load cargo"),
      id: "Cargo hanya bisa dimuat saat payload bay ada di assembly building. Kalau roketmu sudah berdiri di pad, bawa masuk dulu.",
      en: "Cargo can only be loaded while the payload bay is in the assembly building. If your rocket is already standing on the pad, bring it back in first.",
      langkah: {
        id: [
          "Buka papan Rocket Program, tab Board. Kalau roketnya di pad, tekan \"Bring the rocket back in\".",
          "Buka tab Flights dan beli yang mau dikirim. Untuk penerbangan pertama, itu core kit seharga $81B.",
          "Di bagian LOAD BY CREW, tekan Load. Engineer memuatnya, dan waktunya tertulis di tombol, misalnya \"Load 2: 2 min\".",
          "Kalau mau lebih cepat, angkat pallet dengan forklift ke payload door, yaitu pintu di payload bay and nose. Pallet server hanya bisa dimuat engineer, kata beberapa pemain.",
          "Tunggu sampai semua kotak di The cargo bay berwarna pekat dan daftar engineer kosong.",
          "Kembali ke tab Board, lalu tekan \"Roll out and stack on the pad\".",
        ],
        en: [
          "Open the Rocket Program board on the Board tab. If the rocket is on the pad, press \"Bring the rocket back in\".",
          "Open the Flights tab and buy what you want to send. For your first flight that is the core kit, for $81B.",
          "Under LOAD BY CREW, press Load. Your engineers load it, and the button shows the time, for example \"Load 2: 2 min\".",
          "To go faster, carry a pallet with the forklift to the payload door, which is the door on the payload bay and nose. Server pallets can only be loaded by engineers, several players say.",
          "Wait until every square in The cargo bay is solid and the engineers' list is empty.",
          "Go back to the Board tab and press \"Roll out and stack on the pad\".",
        ],
      },
      foto: [
        g("bring-back-in", "Tab Board di HP: tombol untuk membawa roket masuk lagi", "The Board tab on a phone: the button that brings the rocket back in", true),
        g("payload-bay", "Payload bay di assembly building, dengan pintunya di depan", "The payload bay in the assembly building, with its door at the front"),
      ],
    },
    {
      nama: t("Membaca kotak cargo", "Reading the cargo squares"),
      id: "Satu kotak adalah satu pallet. Kotak pucat baru direncanakan, dan kotak pekat sudah dimuat.",
      en: "One square is one pallet. A pale square is only planned, and a solid one is loaded.",
      butir: {
        id: [
          "Angka RATED adalah batas amannya: 8 dengan desain standar dan 5 dengan Glider. Cargo pods menambah 2, dan Spike engine menambah 1.",
          "Dua kotak bergaris sesudahnya boleh diisi, tapi tiap kerusakan jadi lebih mungkin terjadi: x1.5 untuk kotak pertama dan x2 untuk yang kedua.",
          "Muatan berlebih juga menambah bahan bakar. Satu layar dengan rated 8 menunjukkan $110B untuk 10 pallet, sedangkan layar lain $70B untuk 8.",
          "\"Take one off\" mengeluarkan pallet. Tombol ini mati selama kru masih memuat atau roketnya di pad.",
          "Tulisan OVER THE RATING selalu tampil, jadi belum tentu muatanmu berlebih.",
        ],
        en: [
          "The RATED number is the safe limit: 8 with the standard designs and 5 with the Glider. Cargo pods add 2 and the Spike engine adds 1.",
          "The two striped squares after it can be filled, but every fault is then more likely to go off: x1.5 for the first one and x2 for the second.",
          "Extra pallets burn more fuel too. One screen rated for 8 shows $110B with 10 aboard, while another shows $70B with 8.",
          "\"Take one off\" removes a pallet. The button is off while the crew is still loading or the rocket is on the pad.",
          "The words OVER THE RATING are always there, so they do not mean you loaded too much.",
        ],
      },
      foto: [g("cargo-bay", "Core kit yang sudah dimuat penuh: 8 aboard, rated 8", "A fully loaded core kit: 8 aboard, rated 8"), g("over-rating", "Rated 8 dengan 10 pallet: bahan bakarnya $110B", "Rated for 8 with 10 pallets aboard: the fuel is $110B")],
    },
    {
      nama: t("Kalau muatannya macet", "If loading gets stuck"),
      id: "Sejak Bug Fix Update (29 Desember), roket baru bisa keluar kalau pallet-nya sudah masuk.",
      en: "Since the Bug Fix Update (29 December), the rocket can't roll out until its pallets are in.",
      butir: {
        id: [
          "Roketmu sudah macet di pad? Bawa masuk lagi, dan muatannya akan selesai. Pallet yang tidak perlu bisa dilepas dengan \"Take one off\".",
          "Daftar engineer sekarang menulis nama tiap tugas. Sebelumnya, tugas memuat cargo tertulis \"nil\".",
          "Pallet yang menunggu dimuat tidak lagi menahan perbaikan dan tugas lain di belakangnya.",
          "Panah oranye di puncak roket yang berdiri di pad menyesatkan. Kamu tidak bisa memuat dari sana.",
          "Engineer diam saja? Masuk ulang atau coba private server. Ini membantu beberapa pemain, tapi tidak semuanya.",
          "Di HP, tombol ke pad bisa tidak terlihat. Seorang pemain menemukannya lewat bagian Static fire.",
        ],
        en: [
          "Is your rocket stuck on the pad? Bring it back in and it will finish loading. Press \"Take one off\" for pallets you do not need.",
          "The engineers' list now shows what each job is. Before, the cargo loading was called \"nil\".",
          "Pallets waiting to load no longer hold up repairs and other jobs behind them.",
          "The orange arrow at the top of a rocket on the pad is misleading. You cannot load from there.",
          "Engineers doing nothing? Rejoin or try a private server. It helped some players, but not everyone.",
          "On a phone the button to the pad may be missing. One player found it through the Static fire part.",
        ],
      },
    },
    {
      nama: t("Membaca papan LAUNCH", "Reading the LAUNCH panel"),
      id: "Papan ini ada di launch control, bangunan kecil di dekat pad. Hijau berarti siap, kuning bisa terbang dengan risiko lebih besar, dan merah tidak bisa terbang.",
      en: "The panel is in launch control, the small building near the pad. Green means ready, amber can fly at more risk, and red cannot fly.",
      butir: {
        id: [
          "Delapan syaratnya: roket di pad, pad utuh, 3 flight computer, muatan selesai, cargo, uang propellant, landing pad, dan booster yang sudah di-refurbish.",
          "Cargo reaches orbit adalah peluang cargo-mu sampai. Booster comes home adalah peluang booster mendarat.",
          "Kalau penerbangan gagal, cargo-nya ikut hilang. Ledakan di pad menambah biaya perbaikan $20B.",
          "Propellant $10B sekali terbang dengan desain standar. Spike engine menambah $20B dan Cargo pods $40B.",
          "Papan ini tetap membolehkan roket kosong terbang, jadi pastikan Cargo in the bay sesuai dengan isinya.",
        ],
        en: [
          "The eight checks: rocket on the pad, pad in one piece, 3 flight computers, loading finished, cargo, cash for the propellant, landing pad, and a refurbished booster.",
          "Cargo reaches orbit is the chance your cargo makes it. Booster comes home is the chance the booster lands.",
          "If the flight fails, you lose the cargo too. A blast on the pad adds a $20B repair.",
          "Propellant is $10B a launch with the standard designs. The Spike engine adds $20B and Cargo pods add $40B.",
          "The panel still lets an empty rocket fly, so make sure Cargo in the bay matches what you loaded.",
        ],
      },
      foto: [
        g("launch-panel", "Semua syarat siap. Cargo berwarna kuning karena ada 2 pallet di atas rating", "Everything is ready. Cargo is amber because 2 pallets are over the rating", true),
        g("launch-loading", "Belum bisa terbang: engineer masih memuat cargo", "It cannot fly yet: the engineers are still loading the bay", true),
      ],
    },
    {
      nama: t("Kapan aman meluncur", "When it is safe to launch"),
      id: "Banyak pemain menunggu sampai 100 untuk cargo dan 98 untuk booster. Angka booster bisa lebih tinggi lagi: 99 di beberapa layar, dan 100 di satu layar.",
      en: "Many players wait for 100 on cargo and 98 on the booster. The booster can go higher still: 99 on several screens, and 100 on one.",
      butir: {
        id: [
          "Angka cargo naik lewat inspeksi, perbaikan, dan static fire.",
          "Angka booster naik lewat landing practice, dan ikut turun kalau roketnya masih berisiko.",
          "Peluang tinggi tetap bukan jaminan. Booster pernah meleset di 92, 94, 98, dan bahkan 99, dan satu cargo hilang di 91.",
          "Ganti desain membuat angkanya turun lagi, karena bagian yang baru belum teruji. Seorang pemain turun dari 99 ke 90.",
          "Cara meluncur: tekan \"Lift the cover\", lalu tahan tombolnya sampai penuh. Hitungannya 30 detik dan tidak bisa dihentikan lagi.",
        ],
        en: [
          "The cargo number goes up with inspections, repairs and static fires.",
          "The booster number goes up with landing practice, and drops when the rocket itself still carries risk.",
          "High odds are still no guarantee. Boosters have missed at 92, 94, 98 and even 99, and one cargo was lost at 91.",
          "Changing designs lowers the numbers again, because the new part is untested. One player fell from 99 to 90.",
          "To launch, press \"Lift the cover\", then hold the button until it fills. The count is 30 seconds and cannot be stopped after that.",
        ],
      },
    },
    {
      nama: t("Urutan penerbangan", "What happens in flight"),
      id: "Seluruh penerbangan selesai dalam waktu kurang dari 2 menit. Kegagalan bisa terjadi di tahap mana pun.",
      en: "The whole flight is over in under 2 minutes. It can fail at any stage.",
      butir: {
        id: [
          "+0:00 Lift-off, +0:25 Max stress, dan +0:45 Stages apart.",
          "+1:05 Orbit. Kalau tahap ini gagal, cargo-nya hilang.",
          "+1:30 Booster lands. Kalau hanya ini yang gagal, cargo-mu tetap sampai.",
          "+1:50 Cargo out. Sesudah ini, laporan penerbangannya muncul.",
        ],
        en: [
          "+0:00 Lift-off, +0:25 Max stress and +0:45 Stages apart.",
          "+1:05 Orbit. If this fails, the cargo is lost.",
          "+1:30 Booster lands. If only this fails, your cargo still arrives.",
          "+1:50 Cargo out. The flight report appears after this.",
        ],
      },
      foto: [
        g("lift-off", "Roket meninggalkan pad", "The rocket leaving the pad"),
        g("flight-stages", "Penerbangan yang gagal di tahap Orbit", "A flight that was lost at the Orbit stage"),
        g("broke-up", "Pecah di Max stress: booster tanks lepas dan core kit $81B ikut hilang", "Broken up at Max stress: the booster tanks failed and the $81B core kit went with them", true),
      ],
    },
    {
      nama: t("Kalau roketnya gagal", "If the flight fails"),
      id: "Yang harus dibuat lagi bergantung pada tahap yang gagal.",
      en: "What you rebuild depends on which stage failed.",
      butir: {
        id: [
          "Pecah sebelum Stages apart: seluruh roket dan cargo hilang, termasuk Glider.",
          "Gagal di Orbit: cargo hilang, tapi booster masih mencoba mendarat.",
          "Booster meleset: landing pad rusak dan booster-nya hilang, jadi booster itu harus dibuat lagi.",
          "Laporan penerbangan menulis masalah yang baru ditemukan. Perbaiki sebelum terbang lagi.",
          "Bagian Reports di papan Rocket Program menyimpan laporannya.",
        ],
        en: [
          "Broken up before Stages apart: the whole rocket and its cargo are gone, the Glider included.",
          "Lost at Orbit: the cargo is gone, but the booster still tries to land.",
          "Booster missed: the landing pad is damaged and the booster is lost, so you build that booster again.",
          "The flight report lists new problems it found. Fix them before you fly again.",
          "The Reports tab on the Rocket Program board keeps the reports.",
        ],
      },
      foto: [g("empty-flight", "Penerbangan kosong tanpa landing pad: booster hilang dan bayarannya nol", "An empty flight without a landing pad: the booster is spent and it pays nothing", true)],
    },
    {
      nama: t("Launch pad rusak", "Repairing the launch pad"),
      id: "Ini pad tempat roketmu berangkat, jadi bukan landing pad. Selama rusak, roketnya tidak bisa diluncurkan.",
      en: "This is the pad your rocket leaves from, not the landing pad. While it is broken you cannot launch.",
      butir: {
        id: [
          "Sejak Bug Fix Update (29 Desember), perbaikannya bisa dipesan langsung di papan Rocket Program. Panahnya juga menunjuk ke tempat untuk memesannya. Test stand yang rusak diperbaiki dengan cara yang sama.",
          "Sebelum update itu, pemain memperbaikinya di launch control, gedung kecil tempat kamu menjalankan static fire, lewat komputer yang sama.",
        ],
        en: [
          "Since the Bug Fix Update (29 December), you can order the repair right on the Rocket Program board. The arrow also points to a place where you can order it. A broken test stand is repaired the same way.",
          "Before that update, players repaired it at launch control, the small building where you run static fires, on the same computer.",
        ],
      },
    },
    {
      nama: t("Membangun landing pad", "Building the landing pad"),
      id: "Tanpa landing pad, booster-mu tidak akan kembali. Bangun ini sebelum penerbangan pertama.",
      en: "Without a landing pad your booster will not come back. Build it before your first flight.",
      butir: {
        id: [
          "Pesan dari Arlo Quill di lantai 1 Desert Hall, tab Landing pad. Harganya $50B menurut seorang pemain.",
          "Kru 4 orang butuh kira-kira 60 menit, 8 orang 34 menit, 16 orang 20 menit, dan 32 orang 11 menit, menurut hitungan kami dari layarnya. Kru besar totalnya lebih mahal.",
          "Landing pad rusak? Pesan perbaikannya dari Arlo, atau di papan Rocket Program sejak Bug Fix Update. Biayanya $10B dan 120 engineer-minutes. Sampai diperbaiki, booster tidak bisa mendarat.",
        ],
        en: [
          "Order it from Arlo Quill on floor 1 of the Desert Hall, on the Landing pad tab. It costs $50B according to one player.",
          "A crew of 4 needs about 60 minutes, 8 about 34, 16 about 20 and 32 about 11, by our count from the screen. Bigger crews cost more in total.",
          "Landing pad damaged? Order the repair from Arlo, or on the Rocket Program board since the Bug Fix Update. It costs $10B and 120 engineer-minutes. Until then the booster cannot land.",
        ],
      },
      foto: [g("landing-pad", "Tab Landing pad di meja Arlo. Pad ini sudah 7% jadi, jadi waktunya sisa waktu", "The Landing pad tab at Arlo's table. This pad is already 7% done, so the times are what is left", true), g("pad-repair", "Landing pad rusak: perbaikannya $10B", "A damaged landing pad: the repair costs $10B")],
    },
    {
      nama: t("Landing practice", "Landing practice"),
      id: "Model AI-mu yang belajar mendaratkan booster. Tombolnya ada di tab Flights, dan bisa dimulai sebelum landing pad-nya jadi.",
      en: "Your AI model learns to land the booster. The button is on the Flights tab, and you can start before the landing pad is finished.",
      butir: {
        id: [
          "Peluangnya mulai dari 60, lalu 80, 90, 95, dan 98 dari 100. Angka 98 adalah batas latihannya, dan desain roket bisa menaikkannya lagi.",
          "Mau lebih dari 98? Pakai Radar ears dan Spider legs juga, kata seorang pemain. Layarnya menunjukkan 99, dan di satu layar pemain lain tab Flights menulis 100 dari 100.",
          "Tiap latihan 20 menit dan memakai seperempat compute-mu menurut hitungan kami, jadi pendapatanmu turun sementara.",
          "Menurut dua pemain, latihannya berhenti waktu kamu keluar dari game.",
          "Latihan bisa memunculkan masalah baru di roket menurut seorang pemain, jadi lakukan ini sebelum inspeksi terakhir.",
        ],
        en: [
          "The odds start at 60, then go to 80, 90, 95 and 98 in 100. 98 is as far as practice goes, and your rocket's designs can raise it further.",
          "Want more than 98? Fit Radar ears and Spider legs too, one player says. Their screen shows 99, and on another player's screen the Flights tab says 100 in 100.",
          "Each practice takes 20 minutes and uses a quarter of your compute by our count, so your income dips for a while.",
          "Two players say practice stops when you leave the game.",
          "Practice can turn up new problems in the rocket according to one player, so do it before your last inspections.",
        ],
      },
      foto: [g("landing-practice", "Sesudah dua kali latihan: 90 dari 100", "After two practices: 90 in 100"), g("odds-99", "Cargo 100 dan booster 99, dengan 8 pallet", "Cargo at 100 and booster at 99, with 8 pallets")],
    },
    {
      nama: t("Memakai booster lagi", "Using the booster again"),
      id: "Booster yang mendarat belum siap terbang. Dua tombolnya ada di tab Flights, bagian The booster.",
      en: "A booster that has landed is not ready to fly. Its two buttons are on the Flights tab, under The booster.",
      langkah: {
        id: [
          "Tekan \"Bring it in\". Ini butuh 3 menit, dan tombolnya hanya menyala kalau booster ada di landing pad.",
          "Tekan \"Refurbish\". Dengan desain standar $8B dan 10-19 menit. Di dua layar dengan Glider, $16B dan 23-27 menit.",
          "Buat upper stage baru, kecuali kamu memakai Glider.",
          "Muat cargo berikutnya, lalu gulung ke pad.",
        ],
        en: [
          "Press \"Bring it in\". It takes 3 minutes, and the button only works while the booster is on the landing pad.",
          "Press \"Refurbish\". With the standard designs it is $8B and 10 to 19 minutes. On two Glider screens it is $16B and 23 to 27 minutes.",
          "Build a new upper stage, unless you fly the Glider.",
          "Load the next cargo, then roll out to the pad.",
        ],
      },
      butir: {
        id: [
          "Tiap penerbangan tanpa refurbish menambah kerusakan tersembunyi, paling banyak di mesin.",
          "\"Your engineers are on it\" bisa berarti refurbish-nya sedang berjalan. Lihat daftar engineer di tab Board.",
        ],
        en: [
          "Every flight without refurbishing adds hidden faults, most of them in the engines.",
          "\"Your engineers are on it\" can mean the refurbishing is already under way. Check the engineers' list on the Board tab.",
        ],
      },
      foto: [
        g("booster-landed", "Booster yang mendarat dengan selamat", "A booster that landed safely"),
        g("booster-refurbish", "Bagian The booster di tab Flights", "The booster part of the Flights tab"),
        g("booster-missed", "Booster meleset dari pad, tapi Orbit sudah berhasil", "The booster missed the pad, but Orbit had already worked", true),
      ],
    },
    {
      nama: t("Launch letters: cargo klien", "Launch letters: client cargo"),
      id: "Klien membayar untuk mengirim pallet mereka. Kotaknya oranye dan hanya menghasilkan uang, tidak menambah apa pun ke station-mu.",
      en: "Clients pay you to fly their pallets. Their squares are orange and only earn money; they add nothing to your station.",
      butir: {
        id: [
          "Tawarannya ada di Mail, di komputer mana pun. Yang baru datang tiap 10 menit, atau langsung sesudah kamu menandatangani satu, kata seorang pemain. Paling banyak 3 yang ditandatangani.",
          "Bayaran awalnya $12B per pallet. Setelah penerbangan yang berhasil, naik jadi $16B, $22B, lalu $28B.",
          "Bayarannya mengikuti 5 penerbangan terakhirmu. Satu layar dengan 1 penerbangan gagal di antaranya menunjukkan $22B, bukan $28B, dan satu pengiriman lagi tetap $22B. Jadi menurut kami bayarannya baru pulih sesudah penerbangan yang gagal itu keluar dari 5 terakhir. Yang membawa kurang dari 4 pallet tidak dihitung.",
          "Penerbangan penuh dengan pallet klien: 8 x $28B = $224B. Dengan desain standar bahan bakarnya $10B, jadi sisanya $214B. Dengan Cargo pods dan Spike engine bahan bakarnya $70B, jadi sisanya $154B. Keduanya belum dikurangi refurbish, menurut hitungan kami.",
          "Tenggatnya kira-kira 24 jam sejak ditandatangani, jadi kirim core kit dulu dan sisipkan pesanan klien sesudahnya.",
          "Banyak pemain mengisi penerbangan pertama dengan pallet klien, lalu bingung karena station-nya tidak muncul.",
          "Tidak mau mengirimnya? Biarkan saja sampai habis, atau batalkan contract-nya. Tidak ada denda, kata beberapa pemain: kamu hanya kehilangan contract itu. Palletnya hilang sesudah kira-kira 1 hari, kata seorang pemain.",
        ],
        en: [
          "Offers arrive in Mail, on any computer. A new one comes every 10 minutes, or right after you sign one, a player says. You can have 3 signed at most.",
          "Pay starts at $12B a pallet. After successful flights it rises to $16B, $22B and then $28B.",
          "The pay follows your last 5 flights. One screen with 1 lost flight among them shows $22B instead of $28B, and one more delivery still leaves it at $22B. So by our reading the pay only recovers once the lost flight is out of the last 5. Flights with under 4 pallets do not count.",
          "A flight full of client pallets: 8 x $28B = $224B. With the standard designs fuel is $10B, so $214B is left. With Cargo pods and the Spike engine fuel is $70B, so $154B is left. Both are before refurbishing, by our count.",
          "They are due about 24 hours after you sign, so send the core kit first and fit client orders in later.",
          "Many players filled their first flight with client pallets, then wondered why no station appeared.",
          "Do not want to fly it? Let it run out, or cancel the contract. There is no fee, several players say: you only lose that contract. The pallets go away after about 1 day, one player says.",
        ],
      },
      foto: [g("launch-letters", "Dua letter yang sudah ditandatangani, $12B per pallet", "Two signed letters at $12B a pallet")],
    },
  ],
};
