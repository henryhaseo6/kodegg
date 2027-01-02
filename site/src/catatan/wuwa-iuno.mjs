// Wuthering Waves: halaman topik Iuno (/panduan/iuno/). Skill dari pengumuman profil resminya (3252), tanggal banner dari catatan versi 2.6, 3.0, 3.3, dan 3.7, Echo, senjata, dan tim resmi dari Resonator Review (5557, September 2026),
// angka skill dari wiki komunitas (wutheringwaves.fandom.com, Iuno/Combat, halaman senjata, Echo, dan bahannya, dan skill teman setimnya). Build, rotasi, dan tim dari panduan pemain di Discord resmi,
// September 2025 sampai September 2026 (versi 2.6 sampai 3.7), ditambah chat akhir Desember 2026. Hitungan DMG ditandai siapa pembuatnya dan dari versi berapa. Jumlah Concerto Energy dan persen buff dihitung sendiri dari angka level 10.
import { b, halaman, n, senjata, v } from "./wuwa-topik-alat.mjs";

const isi = {
  judul: n("Iuno di Wuthering Waves", "Iuno in Wuthering Waves"),
  ket: n(
    "Iuno adalah karakter Aero dengan dua peran: teman terbaik untuk DPS yang memakai Heavy Attack dan Shield, atau DPS utama sendiri. Halaman ini membantu kamu memilih perannya, lalu menjelaskan rotasi, tim, senjata, dan build untuk masing-masing.",
    "Iuno is an Aero character with two roles: the best partner for a DPS who uses Heavy Attacks and Shields, or a main DPS herself. This page helps you choose her role, then covers the rotation, teams, weapons and build for each one."
  ),
  baris: [
    b("Apakah Iuno bisa didapat sekarang?", "Can you get Iuno right now?", "Tidak lewat banner biasa. Akun baru mungkin bisa memilihnya di New Voyage Convene.", "Not on a regular banner. New accounts may be able to choose her on New Voyage Convene.", {
      butir: [
        ["Banner terakhirnya di versi 3.7, 30 September sampai 22 Oktober 2026. Itu yang keempat, sesudah versi 2.6, 3.0, dan 3.3.", "Her last banner was in version 3.7, from 30 September to 22 October 2026. That was her fourth, after versions 2.6, 3.0 and 3.3."],
        ["Banner versi 4.0 yang sudah diumumkan tidak memuat dia, dan tanggal kembalinya belum ada.", "She is not on any of the version 4.0 banners announced so far, and there is no return date yet."],
        ["New Voyage Convene: menurut dua pemain, di sini kamu memilih satu karakter limited lama, dan Iuno salah satunya. Kamu tetap harus menariknya dengan tarikan limited, dan pemain lain bilang bisa kalah 50/50 dan pity-nya tidak terbawa.", "New Voyage Convene: two players say you choose one older limited character here, and Iuno is one of them. You still have to pull with limited pulls, and another player says you can lose the 50/50 and pity does not carry over."],
        ["Sebagian pemain menebak dia kembali bersama Jingran. Itu cuma tebakan.", "Some players guess she will return together with Jingran. That is only a guess."],
      ],
    }),
    b("Support atau DPS utama?", "Support or main DPS?", "Punya Jingran atau Augusta? Jadikan support. Punya Lynae dan Mornye? Dia bisa jadi DPS utama. Skill dan rotasinya sama, yang berubah cuma teman dan build-nya.", "Own Jingran or Augusta? Make her the support. Own Lynae and Mornye? She can be the main DPS. Her skills and rotation stay the same. Only her teammates and build change.", {
      ikon: [["Jingran", "Iuno"], ["Iuno", "Lynae", "Mornye"], []],
      butir: [
        ["Support: dia masuk sebentar, lalu memberi sampai 90% bonus DMG ke Heavy Attack temannya. Tidak butuh senjata mahal.", "Support: she comes in briefly, then gives up to 90% bonus DMG to her partner's Heavy Attacks. She needs no expensive weapon."],
        ["DPS utama: DMG datang dari Iuno sendiri. Senjata, Echo, dan Resonance Chain jadi jauh lebih penting.", "Main DPS: the damage comes from Iuno herself. Weapon, Echoes and Resonance Chain matter far more."],
        ["Baru mulai dan belum yakin? Bangun sebagai support dulu. Echo yang sama tetap terpakai kalau nanti kamu pindah ke DPS utama.", "Just starting and not sure? Build her as a support first. The same Echoes still work if you move her to main DPS later."],
      ],
    }),
    b("Siapa yang cocok mengambil dia?", "Who should get her?", "Dia paling sepadan untuk pemilik Jingran atau Augusta.", "She is best value if you own Jingran or Augusta.", {
      ikon: [["Jingran"], ["Augusta", "Shorekeeper"], [], []],
      butir: [
        ["Punya Jingran, atau mau menunggu dia: ambil Iuno. Hampir semua panduan dan pemain menyebutnya teman terbaik Jingran.", "You own Jingran, or plan to wait for him: get Iuno. Almost every guide and player calls her his best partner."],
        ["Punya Augusta: WW Echoes menyarankannya, apalagi kalau Shorekeeper juga sudah ada.", "You own Augusta: WW Echoes recommends her, even more so if you also have Shorekeeper."],
        ["Pemain baru yang cuma mencari DPS utama: opsional. Karakter yang lebih baru lebih mudah dibuat kuat.", "A new player who only wants a main DPS: optional. Newer characters are easier to make strong."],
        ["Tidak punya teman yang cocok dan tidak merencanakannya: lewati saja.", "You have no fitting partner and are not planning one: skip her."],
      ],
    }),
    b("Cara kerjanya dalam satu kalimat", "How she works in one sentence", "Isi Sentience, habiskan dengan panah di wujud New Moon, lalu tahan Basic Attack saat Concerto Energy penuh untuk memanggil bulan besar.", "Fill her Sentience, spend it on arrows in New Moon, then hold Basic Attack once Concerto Energy is full to call down the big moon.", {
      pajang: ["Iuno"],
      langkah: [
        ["Intro Skill memberi 40 Sentience dan Resonance Liberation 60. Jadi dia langsung penuh di 100.", "Intro Skill gives 40 Sentience and Resonance Liberation gives 60. So she is full at 100 right away."],
        ["Resonance Liberation juga memulai Lunar Cycle, mode bertarungnya, selama 15 detik.", "Resonance Liberation also starts Lunar Cycle, her combat mode, for 15 seconds."],
        ["Lompat untuk pindah ke New Moon. Panahnya memakai Sentience, menyembuhkan tim, dan mengisi Concerto Energy dengan cepat.", "Jump to switch to New Moon. Her arrows spend Sentience, heal the team and fill Concerto Energy fast."],
        ["Concerto Energy penuh? Tahan Basic Attack untuk Absolute Fullness. Yang dicari medannya, bukan DMG-nya. Lalu ganti karakter.", "Concerto Energy full? Hold Basic Attack for Absolute Fullness. You want the field it leaves, not its damage. Then swap."],
      ],
      foto: [v("iuno-liberation", "Resonance Liberation-nya", "Her Resonance Liberation")],
    }),
    b("Dua wujud: Half Moon dan New Moon", "Two states: Half Moon and New Moon", "Lunar Cycle selalu mulai dari Half Moon. Satu lompatan memindahkan dia ke New Moon.", "Lunar Cycle always starts in Half Moon. One jump moves her to New Moon.", {
      butir: [
        ["Half Moon: serangan dengan cincin. Tiap serangan yang kena mengisi Sentience.", "Half Moon: she attacks with rings. Every hit restores Sentience."],
        ["New Moon: serangan dengan busur. Semuanya dihitung sebagai Resonance Liberation DMG, jadi bonus untuk jenis DMG itu yang dicari.", "New Moon: she attacks with a bow. All of it counts as Resonance Liberation DMG, so that is the damage bonus to look for."],
        ["Kena lempar atau terdorong musuh? Tekan Resonance Skill. Di New Moon itu langsung memulihkan posisinya.", "Hit or launched by an enemy? Press Resonance Skill. In New Moon it recovers her at once."],
        ["Menahan Jump, memakai Utilities, atau berinteraksi dengan benda mengakhiri Lunar Cycle. Jadi cukup ketuk Jump sekali.", "Holding Jump, using Utilities or interacting with something ends Lunar Cycle. So just tap Jump once."],
      ],
      foto: [v("iuno-lunar-cycle", "Pindah antara Half Moon dan New Moon", "Switching between Half Moon and New Moon"), v("iuno-moonbow", "Basic Attack di New Moon", "Basic Attack in New Moon")],
    }),
    b("Rotasi mudah", "The easy rotation", "Dari WW Echoes, dan sama untuk kedua peran. Kamu cuma perlu hafal satu urutan ini.", "From WW Echoes, and the same for both roles. This one order is all you need to remember.", {
      langkah: [
        ["Masuk dengan Intro Skill.", "Enter with Intro Skill."],
        ["Resonance Liberation dan Echo Skill.", "Resonance Liberation and Echo Skill."],
        ["Ketuk Jump sekali untuk pindah ke New Moon.", "Tap Jump once to switch to New Moon."],
        ["Basic Attack 3 kali, lalu Resonance Skill 2 kali.", "Basic Attack 3 times, then Resonance Skill 2 times."],
        ["Concerto Energy penuh: tahan Basic Attack untuk Absolute Fullness.", "Concerto Energy full: hold Basic Attack for Absolute Fullness."],
        ["Langsung ganti karakter. Serangannya tetap berjalan sampai selesai.", "Swap at once. The attack still plays out to the end."],
      ],
      foto: [v("iuno-skill", "Resonance Skill-nya", "Her Resonance Skill"), v("iuno-outro", "Ganti karakter sesudah Absolute Fullness", "Swapping out after Absolute Fullness")],
    }),
    b("Concerto Energy belum penuh?", "Concerto Energy not full yet?", "Rotasi tadi memberi 86 dari skill saja. Sisanya datang dari serangan yang kena, jadi tiap panah yang meleset terasa.", "The rotation above gives 86 from skills alone. The rest comes from landing hits, so every arrow that misses hurts.", {
      butir: [
        ["Rinciannya: Intro Skill 10, Resonance Liberation 20, tiga Basic Attack di New Moon 20, dan dua Resonance Skill 36. Ini hitungan kami dari angka skill-nya.", "The breakdown: Intro Skill 10, Resonance Liberation 20, three New Moon Basic Attacks 20, and two Resonance Skills 36. This is our own math from her skill numbers."],
        ["Masih kurang? Tambah beberapa Basic Attack lagi sebelum menahannya. Dodge Counter di New Moon juga memberi tambahan 8.", "Still short? Add a few more Basic Attacks before you hold. A Dodge Counter in New Moon also gives 8 extra."],
        ["TheCollector menekan Resonance Skill sekali di awal, sebelum Jump dan Resonance Liberation. Gilirannya lebih panjang, tapi skill tambahan itu memberi 8 Concerto Energy.", "TheCollector presses Resonance Skill once at the start, before Jump and Resonance Liberation. The turn is longer, but that extra skill gives 8 Concerto Energy."],
      ],
    }),
    b("Full Moon Domain: lingkaran yang menguatkan tim", "Full Moon Domain: the circle that powers the team", "Absolute Fullness meninggalkan medan selama 30 detik. Bertarunglah di dalamnya, karena HP, STA, dan tumpukan baru cuma didapat di sana.", "Absolute Fullness leaves a field for 30 seconds. Fight inside it, because HP, STA and new stacks only come from there.", {
      butir: [
        ["Tiap 5 detik medannya memulihkan HP dan 20 STA.", "Every 5 seconds the field restores HP and 20 STA."],
        ["Tiap kali karakter di dalamnya mendapat Shield, semua DMG-nya naik 4%. Paling banyak 10 tumpuk, jadi 40%.", "Each time the character inside gains a Shield, all their DMG goes up by 4%. It stacks up to 10 times, for 40%."],
        ["Tumpukan itu bertahan 10 detik, diperbarui oleh Shield berikutnya, dan hilang saat kamu mengganti karakter itu.", "The stacks last 10 seconds, are refreshed by the next Shield, and are lost when you swap that character out."],
        ["Medan baru cuma bisa dibuat tiap 25 detik. Di rotasi normal itu pas dengan gilirannya.", "A new field can only be made every 25 seconds. In a normal rotation that lines up with her turn."],
      ],
      foto: [v("iuno-moon-domain", "Absolute Fullness dan Full Moon Domain", "Absolute Fullness and the Full Moon Domain")],
    }),
    b("Siapa yang mendapat 40% itu?", "Who gets that 40%?", "Cuma karakter yang membuat Shield sendiri. Shield milik Iuno tidak ikut pindah ke teman berikutnya.", "Only characters who make their own Shields. Iuno's Shield does not pass on to the next teammate.", {
      ikon: [["Jingran"], ["Augusta"], ["Iuno"], ["Jiyan", "Mortefi"]],
      butir: [
        ["Jingran: mendapat Shield tiap 0,5 detik saat menyerang. Tumpukannya penuh dalam sekitar 5 detik.", "Jingran: gains a Shield every 0.5 seconds while attacking. His stacks are full in about 5 seconds."],
        ["Augusta: sama, Shield-nya datang tiap 0,5 detik saat dia memberi DMG.", "Augusta: the same, with a Shield every 0.5 seconds while she deals damage."],
        ["Iuno sendiri: Intro Skill dan Resonance Liberation masing-masing langsung memberi 5 tumpuk. Jadi dia sudah di 40% sejak awal gilirannya.", "Iuno herself: Intro Skill and Resonance Liberation each give 5 stacks at once. So she is already at 40% at the start of her turn."],
        ["DPS tanpa Shield seperti Jiyan: cuma mendapat bonus Outro Skill. Di sini keunggulan Iuno atas Mortefi jauh mengecil.", "A DPS without Shields, like Jiyan: only gets the Outro Skill bonus. Here Iuno's lead over Mortefi shrinks a lot."],
      ],
    }),
    b("Outro Skill: Heavy Attack 50%, tapi cuma 10 detik", "Outro Skill: 50% Heavy Attack, but only 10 seconds", "Karakter sesudah Iuno harus langsung menyerang. Jangan membuka gilirannya dengan bergerak atau menunggu.", "Whoever follows Iuno has to attack right away. Do not open their turn by walking around or waiting.", {
      butir: [
        ["Bonusnya cuma untuk satu karakter berikutnya, dan hilang kalau dia keluar.", "The bonus only goes to the next character, and is lost if they leave."],
        ["Bersama 40% dari medannya, Heavy Attack dengan Shield bisa naik 90%.", "Together with the 40% from her field, a Heavy Attack user with Shields can gain 90%."],
        ["Jadi urutannya selalu healer, Iuno, lalu DPS utamamu.", "So the order is always healer, Iuno, then your main DPS."],
      ],
    }),
    b("Tim support terbaik", "Best teams with her as support", "Semuanya memakai Shorekeeper. Tim Jingran dan Augusta ada di rekomendasi resmi Kuro Games, September 2026.", "All of them use Shorekeeper. The Jingran and Augusta teams are in Kuro Games' official recommendation from September 2026.", {
      ikon: [["Jingran", "Iuno", "Shorekeeper"], ["Augusta", "Iuno", "Shorekeeper"], ["Jiyan", "Iuno", "Shorekeeper"]],
      butir: [
        ["Jingran: pasangan terkuatnya sekarang. Dia memakai bonus Heavy Attack, Shield, dan healing sekaligus.", "Jingran: her strongest partner now. He uses the Heavy Attack bonus, the Shields and the healing all at once."],
        ["Augusta: pasangan aslinya dari versi 2.6, dan masih berjalan dengan cara yang sama.", "Augusta: her original partner from version 2.6, and it still works the same way."],
        ["Jiyan: pilihan WW Echoes kalau kamu punya dia. Ingat, dia tidak mengisi 40% dari medannya.", "Jiyan: WW Echoes' pick if you own him. Remember that he does not fill the 40% from her field."],
      ],
    }),
    b("Tim DPS utama: Lynae dan Mornye", "Main DPS team: Lynae and Mornye", "Ini tim yang disebut pemain di chat akhir Desember untuk Iuno DPS utama, dan juga ada di rekomendasi resminya.", "This is the team players name in chat in late December for main DPS Iuno, and it is in the official recommendation too.", {
      pajang: ["Iuno", "Lynae", "Mornye"],
      butir: [
        ["Lynae menaikkan semua DMG 15% dan Resonance Liberation DMG 25% selama 14 detik. Sebagian besar DMG Iuno termasuk jenis itu.", "Lynae raises all DMG by 15% and Resonance Liberation DMG by 25% for 14 seconds. Most of Iuno's damage is that type."],
        ["Mornye menaikkan semua DMG 25%. Dia ada di banner sampai 14 Januari. Lynae sedang tidak ada.", "Mornye raises all DMG by 25%. She is on a banner until 14 January. Lynae is not on one."],
        ["Urutannya Mornye, Lynae, lalu Iuno dengan rotasi mudah di atas.", "The order is Mornye, Lynae, then Iuno with the easy rotation above."],
        ["Anna sebagai ganti Lynae? Pemain di chat menyarankan tetap Lynae, karena dia menaikkan Resonance Liberation DMG.", "Anna in place of Lynae? Players in chat say to stay with Lynae, because she raises Resonance Liberation DMG."],
      ],
    }),
    b("Belum punya Lynae?", "No Lynae yet?", "Ciaccona dulu. Jianxin pilihan murahnya, tapi timnya jauh lebih lemah menurut hitungan Kanen.", "Ciaccona first. Jianxin is the cheap option, but her team is much weaker in Kanen's figures.", {
      ikon: [["Ciaccona"], ["Jianxin"], [], ["Aalto"]],
      butir: [
        ["Ciaccona: medannya menaikkan Aero DMG 24%. Anggota ketiganya Aero Rover atau Shorekeeper. Dia juga menunggu banner, yang terakhir di Januari 2026.", "Ciaccona: her field raises Aero DMG by 24%. The third member is Aero Rover or Shorekeeper. She is waiting for a banner too, and her last one was in January 2026."],
        ["Jianxin: menaikkan Resonance Liberation DMG 38% selama 14 detik. Dia karakter 5★ standar, jadi mungkin kamu sudah punya.", "Jianxin: raises Resonance Liberation DMG by 38% for 14 seconds. She is a standard 5★, so you may already own her."],
        ["Tim murah: Jianxin dengan senjata 4★ Marcato, dan Verina atau Aero Rover sebagai healer.", "Cheap team: Jianxin with the 4★ weapon Marcato, and Verina or Aero Rover as the healer."],
        ["Aalto tidak disarankan, kata Kanen saat menjawab seorang pemain. Pakai dia cuma kalau tidak ada pilihan lain.", "Aalto is not recommended, Kanen told one player. Use him only if you have nobody else."],
      ],
    }),
    b("Mortefi bisa menggantikan Iuno?", "Can Mortefi replace Iuno?", "Bisa, kalau kamu belum punya dia. Mortefi cuma 4★, tapi selisihnya besar untuk DPS yang punya Shield.", "Yes, if you do not own her. Mortefi is only a 4★, but the gap is big for a DPS with Shields.", {
      ikon: [["Iuno"], ["Mortefi"], ["Jingran", "Mortefi"]],
      butir: [
        ["Iuno: Heavy Attack DMG 50% selama 10 detik, semua DMG sampai 40%, dan healing.", "Iuno: 50% Heavy Attack DMG for 10 seconds, up to 40% to all DMG, and healing."],
        ["Mortefi: Heavy Attack DMG 38% selama 14 detik. Lebih lama, jadi lebih mudah dipakai habis.", "Mortefi: 38% Heavy Attack DMG for 14 seconds. It lasts longer, so it is easier to use up."],
        ["Jingran tanpa Iuno: pakai Mortefi dulu, dan simpan Astrite untuk senjata Jingran.", "Jingran without Iuno: use Mortefi for now, and save your Astrite for Jingran's weapon."],
      ],
    }),
    b("Perlu healer lagi?", "Do you still need a healer?", "Ya, di hampir semua tim. Iuno memang menyembuhkan, tapi healer sungguhan juga membawa bonus DMG.", "Yes, in almost every team. Iuno does heal, but a real healer also brings bonus damage.", {
      ikon: [["Shorekeeper"], ["Mornye"], ["Verina"], ["Rejuvenating Glow"]],
      butir: [
        ["Shorekeeper: untuk Jingran dan Augusta. Di chat, pemain memilihnya di atas Mornye untuk tim Jingran.", "Shorekeeper: for Jingran and Augusta. In chat, players pick her over Mornye for the Jingran team."],
        ["Mornye: untuk tim DPS utama bersama Lynae.", "Mornye: for the main DPS team with Lynae."],
        ["Verina: pengganti terbaik kalau Shorekeeper belum ada, menurut Kanen.", "Verina: the best replacement if you lack Shorekeeper, according to Kanen."],
        ["Mau Iuno jadi healer satu-satunya? Alex & Noela Gaming menyarankan Rejuvenating Glow ×5 di tim tanpa Shorekeeper.", "Want Iuno to be the only healer? Alex & Noela Gaming suggest Rejuvenating Glow ×5 in teams without Shorekeeper."],
      ],
    }),
    b("Senjata terbaik: Moongazer's Sigil", "Best weapon: Moongazer's Sigil", "Senjata khasnya yang terkuat, tapi cuma layak dikejar kalau dia DPS utamamu.", "Her signature weapon is the strongest, but only worth chasing if she is your main DPS.", {
      butir: [
        ["Crit. Rate 36% di level 90, dan ATK 12%.", "36% Crit. Rate at level 90, and 12% ATK."],
        ["Intro Skill atau Resonance Liberation menaikkan Resonance Liberation DMG 20% selama 15 detik.", "Intro Skill or Resonance Liberation raises Resonance Liberation DMG by 20% for 15 seconds."],
        ["Tiap Shield membuat Resonance Liberation DMG mengabaikan 7,2% DEF musuh, sampai 5 tumpuk. Intro Skill langsung memberi tumpukan penuh selama 3 detik.", "Each Shield lets Resonance Liberation DMG ignore 7.2% of the enemy's DEF, up to 5 stacks. Intro Skill gives full stacks at once for 3 seconds."],
        ["Angka di atas untuk rank 1. Senjata ini terakhir ada di banner bersama Iuno.", "The figures above are for rank 1. This weapon was last on a banner together with Iuno."],
      ],
      foto: [senjata("Moongazer's Sigil", "Moongazer's Sigil, senjata khas Iuno", "Moongazer's Sigil, Iuno's signature weapon")],
    }),
    b("Senjata lain untuk Iuno support", "Other weapons for support Iuno", "Hampir tidak ada bedanya. Hitungan Kanen dari versi 2.6, bersama Augusta dan Shorekeeper, menaruh semuanya dalam jarak 6%. Jangan menarik senjata baru untuk peran ini.", "There is almost no difference. Kanen's version 2.6 figures with Augusta and Shorekeeper put all of these within about 6%. Do not pull a new weapon for this role.", {
      ikon: [["Moongazer's Sigil"], ["Verity's Handle"], ["Aether Strike"], []],
      butir: [
        ["Moongazer's Sigil: 106%.", "Moongazer's Sigil: 106%."],
        ["Verity's Handle: 105%. Senjata Xiangli Yao.", "Verity's Handle: 105%. Xiangli Yao's weapon."],
        ["Aether Strike rank 5: 101%. Cuma 4★, dari jalur berbayar Pioneer Podcast versi 2.6.", "Aether Strike at rank 5: 101%. Only a 4★, from the paid track of the version 2.6 Pioneer Podcast."],
        ["Abyss Surges: 100%, patokan hitungannya. Senjata 5★ standar.", "Abyss Surges: 100%, the baseline for these figures. A standard 5★ weapon."],
      ],
    }),
    b("Senjata lain untuk Iuno DPS utama", "Other weapons for main DPS Iuno", "Di sini pilihannya terasa. Patokannya tetap Abyss Surges di 100%, kali ini bersama Ciaccona dan Aero Rover.", "Here the choice matters. The baseline is still Abyss Surges at 100%, this time with Ciaccona and Aero Rover.", {
      ikon: [["Moongazer's Sigil"], ["Verity's Handle"], ["Blazing Justice"], ["Pulsation Bracer"], ["Aether Strike"], ["Stonard"]],
      butir: [
        ["Moongazer's Sigil: 119%.", "Moongazer's Sigil: 119%."],
        ["Verity's Handle: 109%. Pengganti terbaik kalau kamu sudah punya.", "Verity's Handle: 109%. The best substitute if you already own it."],
        ["Blazing Justice 105% dan Tragicomedy 103%: senjata Zani dan Roccia. Pakai kalau sedang menganggur.", "Blazing Justice 105% and Tragicomedy 103%: Zani's and Roccia's weapons. Use one if it is sitting idle."],
        ["Pulsation Bracer: 101% di kartu Kanen Januari 2026. Senjata 5★ standar dengan Crit. Rate, dan ini yang disarankan seorang pemain untuk pemilih senjata 5★.", "Pulsation Bracer: 101% on Kanen's January 2026 card. It is a standard 5★ weapon with Crit. Rate, and one player's pick for the 5★ weapon selector."],
        ["Aether Strike rank 5: 98%. Satu-satunya senjata 4★ yang dihitung Kanen.", "Aether Strike at rank 5: 98%. The only 4★ weapon Kanen calculated."],
        ["Stonard: 4★ dengan Crit. Rate, dari jalur berbayar Pioneer Podcast versi 1.0. Ada di rekomendasi resmi, dan cocok untuk pemain lama yang masih menyimpannya.", "Stonard: a 4★ with Crit. Rate, from the paid track of the version 1.0 Pioneer Podcast. It is in the official recommendation, and suits veterans who still have one."],
      ],
    }),
    b("Echo terbaik", "Best Echoes", "Crown of Valor ×3 dengan set Aero ×2, untuk kedua peran. Shield dari Iuno sendiri yang mengisi bonusnya.", "Crown of Valor ×3 with an Aero set ×2, for both roles. Iuno's own Shields fill its bonus.", {
      ikon: [["Crown of Valor"], ["Sierra Gale", "Gusts of Welkin", "Windward Pilgrimage"], ["Lady of the Sea"], ["Sierra Gale"]],
      butir: [
        ["Crown of Valor ×3: tiap Shield memberi ATK 6% dan Crit. DMG 4% selama 4 detik, sampai 5 tumpuk. Itu ATK 30% dan Crit. DMG 20%.", "Crown of Valor ×3: each Shield gives 6% ATK and 4% Crit. DMG for 4 seconds, up to 5 stacks. That is 30% ATK and 20% Crit. DMG."],
        ["Set Aero ×2: Sierra Gale, Gusts of Welkin, atau Windward Pilgrimage. Ketiganya sama-sama memberi Aero DMG 10%.", "Aero set ×2: Sierra Gale, Gusts of Welkin or Windward Pilgrimage. All three give the same 10% Aero DMG."],
        ["Echo utama: Lady of the Sea. Aero DMG dan Resonance Liberation DMG masing-masing naik 12%.", "Main Echo: Lady of the Sea. It raises Aero DMG and Resonance Liberation DMG by 12% each."],
        ["Belum lengkap? Sierra Gale ×5 cukup untuk sementara.", "Not complete yet? Sierra Gale ×5 is fine for now."],
      ],
    }),
    b("Moonlit Clouds untuk Iuno support?", "Moonlit Clouds for support Iuno?", "Boleh, dan hasilnya dekat. Pilihannya tergantung apakah DPS utamamu mengandalkan ATK.", "You can, and the result is close. It depends on whether your main DPS relies on ATK.", {
      ikon: [["Moonlit Clouds", "Impermanence Heron"], ["Jingran"], ["Crown of Valor"]],
      butir: [
        ["Moonlit Clouds ×5 menaikkan ATK karakter berikutnya 22,5% selama 15 detik. Impermanence Heron jadi Echo utamanya.", "Moonlit Clouds ×5 raises the next character's ATK by 22.5% for 15 seconds. Impermanence Heron is the main Echo."],
        ["Untuk Jingran, pemain berbeda pendapat. Kekuatannya datang dari HP, jadi tambahan ATK lebih kecil artinya.", "For Jingran, players disagree. His power comes from HP, so extra ATK means less to him."],
        ["Crown of Valor lebih aman: panduan WW Echoes memakainya, dan kamu tidak perlu set kedua kalau nanti dia jadi DPS utama.", "Crown of Valor is the safer choice: WW Echoes uses it in its guides, and you need no second set if she becomes your main DPS later."],
      ],
    }),
    b("Main stat dan substat", "Main stats and substats", "Susunan 4-3-3-1-1. Main stat ini dari rekomendasi resmi Kuro Games.", "A 4-3-3-1-1 layout. These main stats are from Kuro Games' official recommendation.", {
      butir: [
        ["COST 4: Crit. DMG kalau kamu memakai Moongazer's Sigil, karena Crit. Rate-nya sudah tinggi. Dengan senjata lain, pilih yang masih kurang.", "COST 4: Crit. DMG if you use Moongazer's Sigil, since it already gives a lot of Crit. Rate. With another weapon, pick whichever is lower."],
        ["COST 3: Aero DMG di keduanya.", "COST 3: Aero DMG on both."],
        ["COST 1: ATK% di keduanya.", "COST 1: ATK% on both."],
        ["Substat: Crit. Rate dan Crit. DMG dulu. Sesudah itu WW Echoes memilih ATK%, sedangkan Kanen memilih Resonance Liberation DMG.", "Substats: Crit. Rate and Crit. DMG first. After that WW Echoes picks ATK%, while Kanen picks Resonance Liberation DMG."],
      ],
    }),
    b("Target stat", "Stat targets", "Untuk level 90 dengan senjata khasnya: ATK 2.200, Crit. Rate 80%, Crit. DMG 260%, dan Energy Regen 130%. Dari hitungan WW Echoes di versi 2.6.", "For level 90 with her signature weapon: 2,200 ATK, 80% Crit. Rate, 260% Crit. DMG and 130% Energy Regen. From WW Echoes' math in version 2.6.", {
      butir: [
        ["Dengan Moongazer's Sigil, kamu mulai dari Crit. Rate 49% tanpa Echo, asal stat di pohon skill sudah dibuka. Jadi 80% tidak sesulit kelihatannya.", "With Moongazer's Sigil you start at 49% Crit. Rate before Echoes, once the skill tree stats are unlocked. So 80% is easier than it looks."],
        ["Target yang lebih ringan: Crit. Rate 70% dan ATK 2.000, dari panduan versi 2.6 oleh Mafo, Shuhei, dan Awa.", "An easier target: 70% Crit. Rate and 2,000 ATK, from the version 2.6 guide by Mafo, Shuhei and Awa."],
        ["Energy Regen penting untuk kedua peran. Resonance Liberation butuh 125 Energy, dan seluruh gilirannya dimulai dari situ.", "Energy Regen matters in both roles. Resonance Liberation costs 125 Energy, and her whole turn starts from it."],
      ],
    }),
    b("Urutan menaikkan skill", "Skill level order", "Forte Circuit dulu. Menurut hitungan Kanen, sekitar 68% DMG Iuno datang dari sini.", "Forte Circuit first. By Kanen's figures, about 68% of Iuno's damage comes from here.", {
      langkah: [
        ["Buka kedua Inherent Skill. Yang satu membuat Shield-nya, yang lain memberi 10 tumpuk di awal giliran.", "Unlock both Inherent Skills. One makes her Shields, the other gives her 10 stacks at the start of her turn."],
        ["Forte Circuit sampai 10.", "Forte Circuit to 10."],
        ["Resonance Liberation berikutnya, sekitar 20% DMG-nya.", "Resonance Liberation next, about 20% of her damage."],
        ["Normal Attack, Resonance Skill, dan Intro Skill belakangan. Untuk support, ketiganya boleh ditunda lama.", "Normal Attack, Resonance Skill and Intro Skill come last. On a support you can leave all three for a long time."],
      ],
    }),
    b("Resonance Chain mana yang layak", "Which Resonance Chain is worth it", "Tanpa Resonance Chain pun dia sudah berfungsi penuh. Untuk support, berhenti di yang kedua. Untuk DPS utama, di yang ketiga.", "She works fully with none. For a support, stop at the second node. For a main DPS, stop at the third.", {
      butir: [
        ["Pertama: ATK 40% selama Lunar Cycle, dan dua serangan pentingnya tidak bisa diganggu.", "First: 40% ATK during Lunar Cycle, and two of her key attacks cannot be interrupted."],
        ["Kedua: karakter dengan 10 tumpuk dari medannya mendapat 40% lagi. Jadi totalnya 80%, dan ini berlaku untuk DPS utamamu juga.", "Second: anyone with 10 stacks from her field gains another 40%. That makes 80%, and it applies to your main DPS too."],
        ["Ketiga: serangan New Moon naik 65%. Ini cuma untuk DMG Iuno sendiri.", "Third: her New Moon attacks gain 65%. This only raises Iuno's own damage."],
        ["Keempat dan kelima: Shield untuk seluruh tim, lalu Resonance Liberation DMG 20%.", "Fourth and fifth: a Shield for the whole team, then 20% Resonance Liberation DMG."],
        ["Keenam: Absolute Fullness jadi jauh lebih kuat, dan sesudahnya dia langsung kembali ke New Moon dengan Sentience penuh.", "Sixth: Absolute Fullness becomes far stronger, and afterwards she goes straight back to New Moon with full Sentience."],
      ],
    }),
    b("Seberapa besar naiknya?", "How big is each jump?", "Hitungan Kanen, dengan tanpa Resonance Chain sebagai 100%. Angka support dari September 2025, angka DPS utama dari Januari 2026.", "Kanen's figures, with no nodes as 100%. The support numbers are from September 2025, the main DPS numbers from January 2026.", {
      butir: [
        ["Pertama: 103% sebagai support, 105% sebagai DPS utama.", "First: 103% as support, 105% as main DPS."],
        ["Kedua: 120% dan 119%.", "Second: 120% and 119%."],
        ["Ketiga: 126% dan 135%.", "Third: 126% and 135%."],
        ["Kelima: 130% dan 142%. Yang keempat tidak menambah DMG.", "Fifth: 130% and 142%. The fourth adds no damage."],
        ["Keenam: 143% dan 167%.", "Sixth: 143% and 167%."],
      ],
    }),
    b("Senjata khas atau Resonance Chain dulu?", "Signature weapon or Resonance Chain first?", "Tergantung perannya, dan untuk support jawabannya sering bukan keduanya.", "It depends on her role, and for a support the answer is often neither.", {
      pajang: ["Iuno", "Moongazer's Sigil"],
      butir: [
        ["Support: simpan Astrite untuk DPS utamamu dulu. Untuk Jingran, senjatanya jauh lebih berharga daripada senjata Iuno.", "Support: save your Astrite for your main DPS first. For Jingran, his weapon is worth far more than Iuno's."],
        ["DPS utama: senjata dulu, sesuai WW Echoes. Dari senjata 5★ standar naiknya sekitar 19%, sedangkan Resonance Chain pertama cuma sekitar 5%.", "Main DPS: the weapon first, as WW Echoes says. Coming from a standard 5★ weapon it adds about 19%, while her first node adds only about 5%."],
        ["Sudah punya Verity's Handle? Selisihnya turun ke sekitar 9%. Di sini Resonance Chain kedua atau ketiga lebih menarik.", "Already own Verity's Handle? The gap drops to about 9%. In that case, her second or third node is more attractive."],
      ],
    }),
    b("Bertarung di udara", "Fighting in the air", "Hampir semua gilirannya dihabiskan di udara. Itu bagus melawan musuh terbang, tapi STA-nya cepat habis.", "She spends most of her turn in the air. That is great against flying enemies, but it burns STA quickly.", {
      butir: [
        ["Pindah wujud memakai 25 STA. Bergerak di udara memakai 10 STA per detik, dan STA tidak pulih selama dia melayang.", "Switching state costs 25 STA. Moving in the air costs 10 STA per second, and STA does not recover while she floats."],
        ["Jadi dekati musuh sebelum melompat, lalu diam di tempat sambil menembak.", "So get close to the enemy before you jump, then stay in place while you shoot."],
        ["Resonance Liberation dan Absolute Fullness bisa dipakai di udara. Kamu tidak perlu mendarat dulu.", "Resonance Liberation and Absolute Fullness both work in mid-air. You do not need to land first."],
      ],
    }),
    b("Cocok untuk Endstate Matrix?", "Is she good in Endstate Matrix?", "Ya, terutama di ronde dengan musuh terbang atau yang menguntungkan Shield. Di siklus 4.0, seorang pemain mencatat 7.063 poin dengan Lynae dan Mornye.", "Yes, above all in rounds with flying enemies or ones that favour Shields. In the 4.0 cycle, one player scored 7,063 points with Lynae and Mornye.", {
      butir: [
        ["Di versi 3.6, WiseSam memakainya sebagai DPS utama melawan Sentry Construct, karena bosnya sering terbang.", "In version 3.6, WiseSam used her as the main DPS against Sentry Construct, because that boss flies a lot."],
        ["Di versi 3.7, WiseSam menyarankannya untuk ronde Fusion dan Glacio. Di sana karakter dengan Shield menerima DMG jauh lebih kecil, atau memberi DMG lebih besar.", "In version 3.7, WiseSam suggested her for the Fusion and Glacio rounds. Characters with a Shield took far less damage there, or dealt more."],
        ["Power Circuit: Tune Break kalau ada Lynae. Tanpa Lynae, seorang pemain menyarankan General. Echo Skill juga bisa, karena memberi 25% selama 2 detik tiap kali dia mendapat Shield.", "Power Circuit: Tune Break if Lynae is on the team. Without Lynae, one player suggests General. Echo Skill works too, as it gives 25% for 2 seconds each time she gains a Shield."],
      ],
    }),
    b("Kesalahan yang sering terjadi", "Common mistakes", "Kalau timnya terasa lemah, cek lima hal ini dulu.", "If the team feels weak, check these five things first.", {
      butir: [
        ["Keluar sebelum Absolute Fullness. Tanpa itu tidak ada medan, jadi bonus 40% ke temannya hilang.", "Leaving before Absolute Fullness. Without it there is no field, so her partner loses the 40% bonus."],
        ["Bertarung di luar lingkarannya. Tarik bos ke dalam, bukan mengejar bosnya keluar.", "Fighting outside the circle. Bring the boss in rather than chasing it out."],
        ["Tetap di Half Moon dan menyerang dari sana. Serangan kuatnya ada di New Moon.", "Staying in Half Moon and attacking from there. Her strong attacks are in New Moon."],
        ["Menahan Jump, yang mengakhiri Lunar Cycle.", "Holding Jump, which ends Lunar Cycle."],
        ["Menahan Basic Attack sebelum Concerto Energy penuh. Yang keluar bukan Absolute Fullness, dan waktunya terbuang.", "Holding Basic Attack before Concerto Energy is full. You do not get Absolute Fullness, and you waste time."],
      ],
    }),
    b("Bahan level dan skill", "Ascension and skill materials", "Untuk level 1 sampai 90 dan semua skill sampai 10. Kamu bisa mencicilnya sebelum banner-nya kembali.", "For level 1 to 90 and every skill to 10. You can collect these before her banner returns.", {
      ikon: "teks",
      butir: [
        ["Level: Abyssal Husk ×46 dan Sliverglow Bloom ×60.", "Levels: Abyssal Husk ×46 and Sliverglow Bloom ×60."],
        ["Skill: The Netherworld's Stare ×26, dari bos mingguan.", "Skills: The Netherworld's Stare ×26, from a weekly boss."],
        ["Polygon Core untuk level dan skill: LF ×29, MF ×40, HF ×52, FF ×61.", "Polygon Core for levels and skills: LF ×29, MF ×40, HF ×52, FF ×61."],
        ["Untuk skill juga: Cadence Seed ×25, Cadence Bud ×28, Cadence Leaf ×55, Cadence Blossom ×67.", "Also for skills: Cadence Seed ×25, Cadence Bud ×28, Cadence Leaf ×55, Cadence Blossom ×67."],
        ["Shell Credit sekitar 3,05 juta untuk semuanya.", "About 3.05 million Shell Credits for everything."],
      ],
    }),
    b("Tempat mencari bahan dan Echo-nya", "Where to farm materials and Echoes", "Mulai dari bos Lady of the Sea. Dia memberi bahan level dan Echo utamanya sekaligus.", "Start with the boss Lady of the Sea. It gives both her level material and her main Echo.", {
      ikon: "teks",
      butir: [
        ["Abyssal Husk: bos Lady of the Sea di Capitoline Hill, Septimont, Rinascita.", "Abyssal Husk: the boss Lady of the Sea at Capitoline Hill, Septimont, Rinascita."],
        ["Sliverglow Bloom: 50 dalam satu rute WW Echoes di Sanguis Plateaus, kebanyakan di sekitar Asphodel Barrens. Atau beli 15 per minggu dari Danvers di The Silver Helmet, masing-masing 3.000 Shell Credit.", "Sliverglow Bloom: 50 in one WW Echoes route through the Sanguis Plateaus, mostly around the Asphodel Barrens. Or buy 15 per week from Danvers at The Silver Helmet, at 3,000 Shell Credits each."],
        ["The Netherworld's Stare: bos mingguan Hecate di Beyond the Crimson Curtain, di barat laut Ragunna.", "The Netherworld's Stare: the weekly boss Hecate in Beyond the Crimson Curtain, northwest of Ragunna."],
        ["Cadence Seed dan tingkat di atasnya: Forgery Challenge Moonlit Groves di selatan Distribution Center, atau Abyss of Sacrifice di barat Twin Peaks. Yang kedua juga memberi Polygon Core.", "Cadence Seed and its higher tiers: the Forgery Challenge Moonlit Groves south of the Distribution Center, or Abyss of Sacrifice west of Twin Peaks. The second one also gives Polygon Core."],
        ["Polygon Core: musuh seperti Chop Chop, Junrock, dan Prism. Masked Reverie di Ragunna juga menjual 60 LF dan 20 MF, sekali saja.", "Polygon Core: enemies such as Chop Chop, Junrocks and Prisms. Masked Reverie in Ragunna also sells 60 LF and 20 MF, one time only."],
      ],
    }),
  ],
};

export const iuno = halaman("iuno", "Iuno", isi, {
  judul: n("Iuno di Wuthering Waves", "Wuthering Waves Iuno Guide"),
  topik: n("Build, Rotasi & Tim", "Build, Rotation & Teams"),
  kartu: n("Support atau DPS utama, tim Jingran, dan senjata murah", "Support or main DPS, Jingran's team, and cheap weapons"),
  ringkas: n("Pilih perannya, kuasai satu rotasi mudah, lalu cari tim, senjata, dan Echo yang cocok.", "Choose her role, learn one easy rotation, then find the right team, weapon and Echoes."),
  utama: { posisi: "60% 30%", id: "Iuno, Aero 5★, rilis di versi 2.6", en: "Iuno, 5★ Aero, from Version 2.6" },
  fakta: [
    [n("Peran", "Role"), n("Support Heavy Attack dan healer, atau DPS utama", "Heavy Attack support and healer, or main DPS")],
    [n("Attribute dan senjata", "Attribute and weapon"), n("Aero, Gauntlets", "Aero, Gauntlets")],
    [n("Senjata", "Weapon"), n("Moongazer's Sigil. Support: Aether Strike (4★) cukup", "Moongazer's Sigil. As support: Aether Strike (4★) is enough")],
    [n("Echo", "Echoes"), n("Crown of Valor ×3, set Aero ×2, Lady of the Sea", "Crown of Valor ×3, an Aero set ×2, Lady of the Sea")],
    [n("Target", "Targets"), n("ATK 2.200, Crit. Rate 80%, Crit. DMG 260%, Energy Regen 130%", "2,200 ATK, 80% Crit. Rate, 260% Crit. DMG, 130% Energy Regen")],
    [n("Tim terbaik", "Best team"), n("Jingran dan Shorekeeper. DPS utama: Lynae dan Mornye", "Jingran and Shorekeeper. As main DPS: Lynae and Mornye")],
    [n("Banner", "Banner"), n("Terakhir sampai 22 Oktober 2026. Belum ada tanggal kembali", "Last one ended on 22 October 2026. No return date yet")],
  ],
});
