// Wuthering Waves: halaman topik Lucilla (/panduan/lucilla/). Skill dari profil resminya (4870, Juni 2026), saran Echo, senjata, dan tim dari Resonator Review resminya (5626, Oktober 2026),
// tanggal banner dari pengumuman banner versi 3.4 (4885) dan 3.7. Angka skill dari wiki komunitas (wutheringwaves.fandom.com, Lucilla/Combat, halaman senjata, Echo, dan bahannya).
// Build, rotasi, dan tim dari panduan pemain di Discord resmi, Juni sampai Desember 2026, ditambah chat akhir Desember 2026. Hitungan kami sendiri ditandai di teksnya.
import { b, halaman, n, senjata, v } from "./wuwa-topik-alat.mjs";

const isi = {
  judul: n("Lucilla di Wuthering Waves", "Lucilla in Wuthering Waves"),
  ket: n(
    "Lucilla adalah support yang juga memberi DMG sendiri, untuk dua jenis tim: Glacio Chafe dan Echo Skill. Gilirannya cuma empat tombol, dan dia tidak butuh Energy Regen sama sekali. Halaman ini menjelaskan mode mana yang dipakai, cara mengenai Perfect Focus, tim terbaiknya, dan senjata yang cukup.",
    "Lucilla is a support who also deals her own damage, for two kinds of team: Glacio Chafe and Echo Skill. Her turn is only four buttons, and she needs no Energy Regen at all. This page covers which mode to use, how to hit Perfect Focus, her best teams, and which weapons are enough."
  ),
  baris: [
    b("Apakah Lucilla bisa didapat sekarang?", "Can you get Lucilla right now?", "Tidak. Banner terakhirnya selesai 11 November 2026, dan tanggal kembalinya belum diumumkan.", "No. Her last banner ended on 11 November 2026, and no return date has been announced.", {
      butir: [
        ["Banner pertama: Tomorrow in the Frame, 13 Juni sampai 9 Juli 2026, di versi 3.4.", "First banner: Tomorrow in the Frame, 13 June to 9 July 2026, in version 3.4."],
        ["Banner kedua: 22 Oktober sampai 11 November 2026, di versi 3.7.", "Second banner: 22 October to 11 November 2026, in version 3.7."],
        ["Jangan tertukar dengan Lucielle. Itu karakter lain, yang rilis 14 Januari 2027.", "Do not mix her up with Lucielle, a different character who releases on 14 January 2027."],
      ],
    }),
    b("Apakah dia layak ditarik saat kembali?", "Is she worth pulling when she returns?", "Ya, kalau kamu punya Hiyuki atau DPS Echo Skill. Tanpa salah satunya, sebagian besar buff-nya tidak terpakai.", "Yes, if you own Hiyuki or an Echo Skill DPS. Without one of them, most of her buffs go unused.", {
      ikon: [["Hiyuki"], ["Sigrika", "Galbrena", "Phrolova"], ["Lynae", "Qiuyuan"]],
      butir: [
        ["Punya Hiyuki: dia prioritas. Hiyuki, Lucilla, dan Suisui tim terbaiknya menurut beberapa panduan.", "You own Hiyuki: she is a priority. Several guides call Hiyuki, Lucilla and Suisui the best team for her."],
        ["Punya Sigrika, Galbrena, atau Phrolova: dia menaikkan Echo Skill DMG mereka.", "You own Sigrika, Galbrena or Phrolova: she raises their Echo Skill DMG."],
        ["Sudah punya Lynae untuk Hiyuki, atau Qiuyuan untuk tim Echo Skill? Lucilla tetap bagus, tapi tidak mendesak.", "Already using Lynae with Hiyuki, or Qiuyuan on an Echo Skill team? Lucilla is still good, but less urgent."],
      ],
    }),
    b("Cara kerjanya dalam satu kalimat", "How she works in one sentence", "Masuk, tahan Resonance Skill tepat di Perfect Focus, pasang Resonance Liberation, lalu tahan Basic Attack sampai serangan penutupnya selesai.", "Enter, hold Resonance Skill into Perfect Focus, cast Resonance Liberation, then hold Basic Attack until her finisher is done.", {
      butir: [
        ["Dua langkah pertama mengisi Photo-nya. Dengan 3 Photo, Resonance Liberation terbuka.", "The first two steps fill her Photos. With 3 Photos, Resonance Liberation unlocks."],
        ["Resonance Liberation-nya memakai 0 Resonance Energy, jadi kamu tidak perlu mengejar Energy Regen.", "Her Resonance Liberation costs 0 Resonance Energy, so you do not have to build Energy Regen."],
      ],
    }),
    b("Dua mode: pilih sebelum bertarung", "Two modes: choose before the fight", "Resonance Mode menentukan buff yang dia beri. Ini pengaturan yang paling penting di halaman ini.", "Her Resonance Mode decides which buffs she gives. It is the most important setting on this page.", {
      ikon: [["Hiyuki"], ["Sigrika", "Galbrena", "Phrolova"], []],
      butir: [
        ["Mode Glacio Chafe: untuk Hiyuki.", "Glacio Chafe mode: for Hiyuki."],
        ["Mode Echo: untuk Sigrika, Galbrena, dan Phrolova.", "Echo mode: for Sigrika, Galbrena and Phrolova."],
        ["Mengganti mode langsung menghapus semua buff-nya, jadi pilih sebelum mulai.", "Switching modes removes all of her buffs at once, so choose before you start."],
      ],
    }),
    b("Cek modenya tiap ganti tim", "Check her mode every time you change teams", "Kalau modenya salah, buff utamanya tidak terpakai. Seorang pemain di chat baru sadar setelah memakai mode Echo bersama Hiyuki di Endstate Matrix.", "In the wrong mode, her main buffs go to waste. One player in chat only noticed after using Echo mode with Hiyuki in Endstate Matrix.", {
      ikon: [["Wishes of Quiet Snowfall", "Moonlit Clouds"], []],
      butir: [
        ["Set Echo-nya juga berbeda untuk tiap mode: Wishes of Quiet Snowfall untuk Glacio Chafe, Moonlit Clouds untuk Echo.", "Her Echo set also differs by mode: Wishes of Quiet Snowfall for Glacio Chafe, Moonlit Clouds for Echo."],
        ["Rotasinya tetap sama di kedua mode, jadi kamu cukup belajar satu kali.", "Her rotation is the same in both modes, so you only learn it once."],
      ],
    }),
    b("Rotasi mudah", "The easy rotation", "Urutannya dari kartu rolang, dan sama di semua rotasi dasarnya.", "The order is from rolang's cards, and it is the same in all of their basic rotations.", {
      langkah: [
        ["Masuk dengan Intro Skill. Kamu langsung dapat 2 Photo.", "Enter with Intro Skill. You get 2 Photos at once."],
        ["Tahan Resonance Skill, lalu lepas saat kursornya di Perfect Focus. Photo ketiga terisi.", "Hold Resonance Skill and release it while the cursor is in Perfect Focus. That fills the third Photo."],
        ["Resonance Liberation.", "Resonance Liberation."],
        ["Echo Skill.", "Echo Skill."],
        ["Tahan Basic Attack sampai serangan penutupnya, Letting It Go, selesai.", "Hold Basic Attack until her finisher, Letting It Go, is done."],
        ["Ganti karakter.", "Swap out."],
      ],
    }),
    b("Cara mengenai Perfect Focus", "How to hit Perfect Focus", "Saat Resonance Skill ditahan, muncul cincin dengan kursor yang berputar. Lepas tombolnya ketika kursor berada di bagian yang menyala.", "While you hold Resonance Skill, a ring appears with a cursor moving around it. Release the button when the cursor is on the highlighted part.", {
      foto: [v("lucilla-spotlight", "Spotlight: tombol dilepas tepat di Perfect Focus", "Spotlight: the button released inside Perfect Focus"), v("lucilla-compensate", "Compensate: dilepas di luar Perfect Focus", "Compensate: released outside Perfect Focus")],
      butir: [
        ["Tepat: Spotlight. Total 548,98% di level 10, Trace 50, dan Concerto Energy 20.", "Hit: Spotlight. 548.98% in total at level 10, 50 Trace and 20 Concerto Energy."],
        ["Meleset: Compensate. 249,07% dan Trace 25, tanpa buff tim.", "Miss: Compensate. 249.07% and 25 Trace, with no team buff."],
        ["Selama cincinnya muncul, musuh di dalam bidikannya melambat.", "While the ring is up, enemies within her shot are slowed."],
        ["Tombolnya cuma ditekan sebentar? Hasilnya selalu Compensate, jadi biasakan menahannya.", "Only tapped the button? You always get Compensate, so make holding it a habit."],
      ],
    }),
    b("Perfect Focus meleset?", "Missed Perfect Focus?", "Gilirannya masih bisa diselamatkan, karena kamu cuma kurang 25 Trace.", "You can still save the turn, because you are only 25 Trace short.", {
      langkah: [
        ["Langsung tekan Basic Attack. Sesudah Compensate, serangannya mulai dari yang kedua.", "Press Basic Attack right away. After Compensate, the combo starts from the second hit."],
        ["Lanjut ke Basic Attack ketiga. Ditekan biasa memberi 25 Trace, dan itu sudah cukup.", "Go on to the third Basic Attack. A simple tap gives 25 Trace, which is enough."],
        ["Resonance Liberation terbuka. Lanjutkan seperti biasa.", "Resonance Liberation unlocks. Carry on as usual."],
        ["Compensate memotong 8 detik dari cooldown 16 detik, jadi Spotlight lebih cepat siap lagi. Tapi tidak bisa dipakai selama Reminiscence, jadi buff tim dari Spotlight biasanya baru ada di giliran berikutnya.", "Compensate cuts 8 seconds from the 16-second cooldown, so Spotlight is ready again sooner. You cannot use it during Reminiscence, though, so its team buff usually has to wait for her next turn."],
      ],
    }),
    b("Trace dan Photo: isi bar-nya", "Trace and Photos: filling her gauge", "Tiap 50 Trace menjadi 1 Photo. Kamu butuh 150, dan rotasi mudahnya pas mengisi sebanyak itu.", "Every 50 Trace becomes 1 Photo. You need 150, and the easy rotation fills exactly that.", {
      butir: [
        ["Intro Skill: 100.", "Intro Skill: 100."],
        ["Spotlight: 50.", "Spotlight: 50."],
        ["Basic Attack ketiga yang tepat (Commendable): 50.", "A well-timed third Basic Attack (Commendable): 50."],
        ["Compensate, atau Basic Attack ketiga yang tidak tepat (Unremarkable): 25.", "Compensate, or a poorly timed third Basic Attack (Unremarkable): 25."],
      ],
    }),
    b("Basic Attack ketiga juga punya cincin", "Her third Basic Attack has a ring too", "Cara paling mudah: terus tahan Basic Attack. Begitu cincinnya penuh, Commendable keluar sendiri.", "The easiest way is to keep holding Basic Attack. Once the ring is full, Commendable comes out by itself.", {
      foto: [v("lucilla-normal", "Basic Attack ditahan sampai cincinnya penuh", "Basic Attack held until the ring is full")],
      butir: [
        ["Commendable memberi 235,27% di level 10, dan Unremarkable 159,55%.", "Commendable deals 235.27% at level 10, and Unremarkable 159.55%."],
        ["Menahan tombolnya memainkan serangan pertama, kedua, lalu ketiga secara berurutan.", "Holding the button plays the first, second and third attacks in a row."],
        ["Dodge Counter langsung menyambung ke serangan ketiga, jadi Trace-nya tetap terisi saat kamu menghindar.", "A Dodge Counter leads straight into the third attack, so you keep gaining Trace while dodging."],
      ],
    }),
    b("Apa yang dilakukan Resonance Liberation?", "What does her Resonance Liberation do?", "Clear As Day membuka Reminiscence, keadaan di mana Basic Attack-nya menjadi serangan utama.", "Clear As Day opens Reminiscence, a state where Basic Attack becomes her main attack.", {
      foto: [v("lucilla-liberation", "Clear As Day membuka Reminiscence", "Clear As Day opens Reminiscence")],
      butir: [
        ["Syaratnya 3 Photo. Cooldown-nya 25 detik, dan Concerto Energy naik 20.", "It needs 3 Photos. The cooldown is 25 seconds, and it gives 20 Concerto Energy."],
        ["Dia mendapat DMG Bonus 30% selama 10 detik: Basic Attack DMG di mode Glacio Chafe, Echo Skill DMG di mode Echo.", "She gains a 30% DMG Bonus for 10 seconds: Basic Attack DMG in Glacio Chafe mode, Echo Skill DMG in Echo mode."],
        ["Selama Reminiscence dia lebih sulit diinterupsi, tapi tidak bisa memakai Resonance Skill dan Resonance Liberation.", "During Reminiscence she is harder to interrupt, but cannot use Resonance Skill or Resonance Liberation."],
        ["Bisa dipakai di udara, asal dekat dengan tanah.", "You can cast it in mid-air, as long as you are close to the ground."],
      ],
    }),
    b("Serangan utamanya: tahan Basic Attack", "Her main attack: hold Basic Attack", "Tiga serangan Tracing Forms keluar berurutan. Di serangan ketiga, tiap Photo dipakai untuk satu Oblivion.", "Three Tracing Forms attacks come out in a row. During the third, each Photo is spent on one Oblivion.", {
      foto: [v("lucilla-tracing", "Tracing Forms sampai Letting It Go", "Tracing Forms through to Letting It Go")],
      butir: [
        ["Oblivion: 285,48% di level 10, sampai tiga kali.", "Oblivion: 285.48% at level 10, up to three times."],
        ["Letting It Go: 848,07% secara total. Keluar sendiri di akhir, atau saat kamu melepas tombolnya.", "Letting It Go: 848.07% in total. It comes out by itself at the end, or when you release the button."],
        ["Jadi jangan lepas tombolnya sebelum ketiga Photo terpakai. Sisa Oblivion dan buff-nya ikut hilang.", "So do not release the button before all three Photos are spent. You lose the remaining Oblivions and their buffs."],
      ],
    }),
    b("Kapan boleh ganti karakter?", "When can you swap out?", "Sesudah Letting It Go selesai. Selama serangan itu kamu memang tidak bisa ganti, tapi dia juga kebal DMG dan interupsi.", "After Letting It Go is done. You cannot swap during that attack anyway, but she is also immune to damage and interruption.", {
      butir: [
        ["Letting It Go memberi 20 Concerto Energy, yang kamu butuhkan supaya teman masuk dengan Intro Skill.", "Letting It Go gives 20 Concerto Energy, which you need for your teammate to enter with an Intro Skill."],
        ["Mengganti karakter di tengah Spotlight menghentikan serangannya lebih awal.", "Swapping out in the middle of Spotlight ends the attack early."],
        ["Terpaksa keluar di tengah Reminiscence? Kalau dia kembali lewat Intro Skill sebelum Reminiscence selesai, tekan Basic Attack dan serangannya langsung ke Tracing Forms ketiga.", "Had to leave in the middle of Reminiscence? If she returns through Intro Skill before it ends, press Basic Attack to go straight to the third Tracing Forms attack."],
      ],
    }),
    b("Concerto Energy cepat penuh", "Her Concerto Energy fills quickly", "Skill-nya saja memberi 70 per giliran menurut hitungan kami. Sisanya dari serangan biasa, dan WW Echoes menulis giliran ini berakhir dengan Concerto Energy penuh.", "By our count, her skills alone give 70 per turn. The rest comes from hits, and WW Echoes says this turn ends with full Concerto Energy.", {
      butir: [
        ["Intro Skill 10, Spotlight 20, Resonance Liberation 20, dan Letting It Go 20.", "Intro Skill 10, Spotlight 20, Resonance Liberation 20, and Letting It Go 20."],
        ["Masih kurang sedikit? Cek apakah Spotlight-nya meleset. Compensate tidak memberi 20 tadi.", "Still slightly short? Check whether you missed Spotlight. Compensate does not give that 20."],
      ],
    }),
    b("Berapa lama gilirannya?", "How long is her turn?", "Panduan menyebut antara 7 dan 12 detik, tergantung seberapa lancar kamu memainkannya.", "Guides put it between 7 and 12 seconds, depending on how smoothly you play it.", {
      butir: [
        ["Aoi menghitung 7 sampai 8 detik untuk seluruh gilirannya, dan Flareinvain 8 sampai 12 detik.", "Aoi counts 7 to 8 seconds for her whole turn, and Flareinvain 8 to 12 seconds."],
        ["Baru belajar? Jangan mengejar kecepatan. Spotlight yang tepat lebih berharga daripada satu detik.", "Still learning? Do not chase speed. Hitting Spotlight is worth more than one second."],
      ],
    }),
    b("Di mana Echo Skill dipakai?", "Where does Echo Skill go?", "rolang menaruhnya sesudah Resonance Liberation, Aoi tepat sesudah Intro Skill. Dua-duanya masih dalam 15 detik sebelum keluar.", "rolang puts it after Resonance Liberation, Aoi right after Intro Skill. Both are still within 15 seconds of her exit.", {
      ikon: "teks",
      butir: [
        ["Syarat itu penting: Glommoth dan Impermanence Heron cuma memberi buff ke karakter berikutnya kalau Lucilla keluar dalam 15 detik.", "That limit matters: Glommoth and Impermanence Heron only buff the next character if Lucilla leaves within 15 seconds."],
        ["Memakai Whispers of Sirens? Echo Skill dalam 10 detik sesudah Intro Skill mengaktifkan bonusnya, jadi jangan menunda terlalu lama.", "Using Whispers of Sirens? Echo Skill within 10 seconds of Intro Skill turns on its bonus, so do not wait too long."],
      ],
    }),
    b("Lucilla sebaiknya tidak membuka", "Lucilla should not open the fight", "Tanpa Intro Skill dia mulai dari 0 Trace, jadi gilirannya lebih lama. Tidak ada kartu rolang yang membuka dengan Lucilla. Di rotasi dasarnya, yang membuka selalu healer timnya.", "Without Intro Skill she starts at 0 Trace, so her turn takes longer. None of rolang's cards open with Lucilla. In the basic rotations, the team's healer always goes first.", {
      butir: [
        ["Terpaksa membuka dengan dia: Spotlight memberi 50, lalu dua kali Commendable memberi 100 sisanya.", "If you must open with her: Spotlight gives 50, then two Commendable attacks give the other 100."],
        ["Lebih mudah: mulai dengan healer, isi Concerto Energy-nya, baru masuk sebagai Lucilla.", "The easier way: start with your healer, fill their Concerto Energy, then enter as Lucilla."],
      ],
    }),
    b("Mode Glacio Chafe: apa yang didapat tim?", "Glacio Chafe mode: what does the team get?", "Tiga bantuan sekaligus. Dua yang pertama berlaku di sekitar karakter yang sedang aktif, jadi tidak hilang saat kamu ganti karakter.", "Three kinds of help at once. The first two apply around whoever is active, so you keep them when you swap.", {
      butir: [
        ["Spotlight: Glacio RES musuh turun 8% selama 30 detik.", "Spotlight: enemies lose 8% Glacio RES for 30 seconds."],
        ["Outro Skill: Glacio Chafe DMG yang diterima musuh mendapat DMG Amplification 60% selama 30 detik.", "Outro Skill: Glacio Chafe DMG against enemies gains 60% DMG Amplification for 30 seconds."],
        ["Film Roll: saat teman yang aktif memasang Glacio Chafe, Lucilla memasang 2 lagi dari belakang.", "Film Roll: when an active teammate inflicts Glacio Chafe, Lucilla inflicts 2 more from the sidelines."],
      ],
    }),
    b("Film Roll: sampai 20 Glacio Chafe tambahan", "Film Roll: up to 20 extra Glacio Chafe", "Satu giliran penuh memberi 10 Film Roll, dan tiap tumpuk memasang Glacio Chafe 2 kali. Jumlah 20 itu hitungan kami.", "A full turn gives 10 Film Roll, and each stack inflicts Glacio Chafe 2 times. The total of 20 is our own sum.", {
      butir: [
        ["Resonance Liberation memberi 4, dan tiap Photo yang dipakai menambah 2.", "Resonance Liberation gives 4, and each Photo spent adds 2."],
        ["Batas 10 dan tambahan dari Photo berasal dari Inherent Skill Remembrance. Buka itu dulu. Tanpanya batasnya cuma 4.", "The limit of 10 and the bonus from Photos come from the Inherent Skill Remembrance. Unlock it first. Without it the limit is only 4."],
        ["Terpakai paling cepat tiap 0,5 detik, dan semuanya hilang sesudah 30 detik.", "It triggers at most once every 0.5 seconds, and all stacks are gone after 30 seconds."],
      ],
    }),
    b("Mode Echo: apa yang didapat tim?", "Echo mode: what does the team get?", "Dua buff berlaku 30 detik. Satu lagi cuma untuk karakter yang masuk sesudah Lucilla.", "Two buffs last 30 seconds. The third is only for the character who enters after Lucilla.", {
      butir: [
        ["Spotlight: Echo Skill DMG Bonus seluruh tim naik 25% selama 30 detik.", "Spotlight: the whole team gains 25% Echo Skill DMG Bonus for 30 seconds."],
        ["Zoom: Crit. DMG untuk Echo Skill karakter aktif naik 10% per tumpuk. Giliran penuh memberi 4, jadi 40%.", "Zoom: the active character's Echo Skills gain 10% Crit. DMG per stack. A full turn gives 4, so 40%."],
        ["Outro Skill: karakter berikutnya mendapat Echo Skill DMG Amplification 50% selama 14 detik. Hilang kalau dia keluar.", "Outro Skill: the next character gains 50% Echo Skill DMG Amplification for 14 seconds. It ends if they leave the field."],
      ],
    }),
    b("Echo Skill DMG bukan cuma tombol Echo", "Echo Skill DMG is not just the Echo button", "Beberapa karakter punya serangan yang dihitung sebagai Echo Skill DMG. Merekalah yang mendapat untung dari mode ini.", "Some characters have attacks that count as Echo Skill DMG. They are the ones who gain from this mode.", {
      ikon: [["Sigrika"], ["Lucilla"]],
      butir: [
        ["Sigrika contoh yang paling jelas: serangan utamanya dihitung sebagai Echo Skill DMG.", "Sigrika is the clearest example: her main attacks count as Echo Skill DMG."],
        ["Di mode Echo, tiap Oblivion Lucilla juga dihitung sebagai Echo Skill yang berbeda. Sigrika mengisi Soliskin Vitality dari Echo Skill timnya.", "In Echo mode, each of Lucilla's Oblivions also counts as a different Echo Skill. Sigrika gains Soliskin Vitality from her team's Echo Skills."],
      ],
    }),
    b("Apa itu Glacio Chafe?", "What is Glacio Chafe?", "Tumpukan es yang memberi DMG saat dipasang dan memperlambat musuh. Batasnya 10, lalu musuh membeku dan tumpukannya kembali kosong.", "A stack of frost that deals DMG when applied and slows the enemy. The limit is 10, then the enemy freezes and the stacks reset.", {
      ikon: [[], ["Hiyuki"]],
      butir: [
        ["Lucilla memasangnya lewat Intro Skill di kedua mode. Di mode Glacio Chafe, Spotlight, Oblivion, dan Film Roll juga memasangnya.", "Lucilla inflicts it with Intro Skill in both modes. In Glacio Chafe mode, Spotlight, Oblivion and Film Roll inflict it too."],
        ["Bersama Hiyuki, tumpukan ini berubah menjadi Glacio Bite. Penjelasannya ada di halaman Hiyuki.", "With Hiyuki on the team, it becomes Glacio Bite. The Hiyuki page explains how that works."],
      ],
    }),
    b("Intro Skill dan Outro Skill", "Intro Skill and Outro Skill", "Keduanya tidak perlu tombol tambahan. Cukup ganti karakter saat Concerto Energy penuh.", "Neither needs an extra button. Just swap when Concerto Energy is full.", {
      foto: [v("lucilla-intro", "Intro Skill: Clip It", "Intro Skill: Clip It"), v("lucilla-outro", "Outro Skill: Montage, lalu karakter berikutnya masuk", "Outro Skill: Montage, then the next character enters")],
      butir: [
        ["Intro Skill memberi 100 Trace dan memasang 1 Glacio Chafe.", "Intro Skill gives 100 Trace and inflicts 1 Glacio Chafe."],
        ["Di mode Echo, DPS utamamu harus masuk tepat sesudah Lucilla. Outro Skill-nya cuma untuk karakter itu.", "In Echo mode your main DPS must enter right after Lucilla. Her Outro Skill only helps that character."],
      ],
    }),
    b("Kamera Quick Glance: ambil bahan dari jauh", "Quick Glance camera: gather materials from afar", "Tekan tombol bidik untuk membuka kameranya. Semua yang bisa diambil di dalam bidikan akan ditandai, lalu satu foto mengambil semuanya.", "Press the aim button to open her camera. Everything you can collect in the shot gets marked, and one photo gathers it all.", {
      foto: [v("lucilla-kamera", "Satu foto mengambil semua yang ditandai", "One photo gathers everything that is marked")],
      butir: [
        ["Berlaku untuk bahan di alam dan Reverberation yang masih dalam jarak bidiknya.", "It works on materials in the open world and on Reverberations within her range."],
        ["Seorang pemain di chat memasukkannya ke tim jelajah khusus untuk mengambil bahan.", "One player in chat keeps her on their exploration team just to pick up materials."],
      ],
    }),
    b("Tim terbaik", "Best teams", "Empat tim pertama juga disarankan Kuro Games di Resonator Review-nya. Sisanya dari panduan pemain.", "Kuro Games also recommends the first four teams in its Resonator Review. The rest come from player guides.", {
      ikon: [["Hiyuki", "Lucilla", "Suisui"], ["Sigrika", "Lucilla", "Shorekeeper"], ["Galbrena", "Lucilla", "Shorekeeper"], ["Phrolova", "Lucilla", "Cantarella"], ["Sigrika", "Lucilla", "Lily"], ["Carlotta", "Lucilla", "Shorekeeper"], ["Lucilla", "Sanhua", "Verina"]],
      butir: [
        ["Hiyuki, Lucilla, Suisui: mode Glacio Chafe. Chisa juga cocok di tempat Suisui.", "Hiyuki, Lucilla, Suisui: Glacio Chafe mode. Chisa also fits in Suisui's place."],
        ["Sigrika, Lucilla, Shorekeeper: mode Echo.", "Sigrika, Lucilla, Shorekeeper: Echo mode."],
        ["Galbrena, Lucilla, Shorekeeper: mode Echo.", "Galbrena, Lucilla, Shorekeeper: Echo mode."],
        ["Phrolova, Lucilla, Cantarella: mode Echo. Shorekeeper juga bisa.", "Phrolova, Lucilla, Cantarella: Echo mode. Shorekeeper works too."],
        ["Sigrika, Lucilla, Lily: mode Echo, dari kartu rolang versi 3.8.", "Sigrika, Lucilla, Lily: Echo mode, from rolang's version 3.8 cards."],
        ["Carlotta, Lucilla, Shorekeeper: pilihan lain dari Aoi dan Alex & Noela Gaming, di mode Glacio Chafe.", "Carlotta, Lucilla, Shorekeeper: another option from Aoi and Alex & Noela Gaming, in Glacio Chafe mode."],
        ["Lucilla, Sanhua, Verina: tim awal dari Haruyuki Noheka, dengan Lucilla sebagai DPS.", "Lucilla, Sanhua, Verina: a starter team by Haruyuki Noheka, with Lucilla as the DPS."],
      ],
    }),
    b("Urutan main dengan Hiyuki dan Suisui", "Turn order with Hiyuki and Suisui", "Dari kartu rolang. Mode Glacio Chafe, dan Suisui membuka.", "From rolang's cards. Use Glacio Chafe mode, and Suisui opens.", {
      pajang: ["Suisui", "Lucilla", "Hiyuki"],
      langkah: [
        ["Suisui: gilirannya sampai Resonance Liberation. Langkahnya ada di halaman Suisui.", "Suisui: play her turn up to Resonance Liberation. The steps are on the Suisui page."],
        ["Lucilla: rotasi mudah di atas.", "Lucilla: the easy rotation above."],
        ["Hiyuki: gilirannya sampai selesai. Langkahnya ada di halaman Hiyuki.", "Hiyuki: play her whole turn. The steps are on the Hiyuki page."],
        ["Kembali ke Suisui, lalu ulangi.", "Back to Suisui, then repeat."],
      ],
    }),
    b("Suisui atau Chisa di tim Hiyuki?", "Suisui or Chisa on the Hiyuki team?", "Pakai yang kamu punya. Kuro Games menyarankan salah satu dari keduanya untuk tempat ini.", "Use whichever you own. Kuro Games lists either one for this slot.", {
      ikon: [["Suisui"], ["Chisa"], ["Mornye", "Lily"]],
      butir: [
        ["Suisui: pilihan yang paling sering disebut panduan sejak versi 3.5. Dia menaikkan batas tumpukan Glacio Chafe.", "Suisui: the one guides name most since version 3.5. She raises the Glacio Chafe stack limit."],
        ["Chisa: menurunkan DEF musuh, dan juga menaikkan batas tumpukannya.", "Chisa: lowers the enemy's DEF, and raises the stack limit as well."],
        ["Belum punya keduanya? Mornye atau Lily dipakai beberapa pemain sebagai healer sementara.", "Have neither? Some players use Mornye or Lily as a healer for now."],
      ],
    }),
    b("Urutan main dengan Sigrika dan Shorekeeper", "Turn order with Sigrika and Shorekeeper", "Dari kartu rolang. Mode Echo, dan Sigrika harus masuk tepat sesudah Lucilla.", "From rolang's cards. Use Echo mode, and Sigrika must enter right after Lucilla.", {
      pajang: ["Shorekeeper", "Lucilla", "Sigrika"],
      langkah: [
        ["Shorekeeper: gilirannya sampai Concerto Energy penuh. Langkahnya ada di halaman Shorekeeper.", "Shorekeeper: play her turn until Concerto Energy is full. The steps are on the Shorekeeper page."],
        ["Lucilla: rotasi mudah di atas.", "Lucilla: the easy rotation above."],
        ["Sigrika: Intro Skill, Echo Skill, tiga Basic Attack, satu Basic Attack yang diperkuat, lalu tahan Basic Attack.", "Sigrika: Intro Skill, Echo Skill, three Basic Attacks, one enhanced Basic Attack, then hold Basic Attack."],
        ["Masih Sigrika: Resonance Liberation, tiga Basic Attack, satu Basic Attack yang diperkuat, tahan Basic Attack, lalu tahan Resonance Skill.", "Still Sigrika: Resonance Liberation, three Basic Attacks, one enhanced Basic Attack, hold Basic Attack, then hold Resonance Skill."],
        ["Kembali ke Shorekeeper, lalu ulangi.", "Back to Shorekeeper, then repeat."],
      ],
    }),
    b("Urutan main dengan Galbrena dan Shorekeeper", "Turn order with Galbrena and Shorekeeper", "Dari WW Echoes, versi 3.4. Mode Echo.", "From WW Echoes, version 3.4. Use Echo mode.", {
      pajang: ["Shorekeeper", "Lucilla", "Galbrena"],
      langkah: [
        ["Shorekeeper: isi Concerto Energy sampai penuh, lalu keluar.", "Shorekeeper: fill her Concerto Energy, then leave."],
        ["Lucilla: rotasi mudah di atas.", "Lucilla: the easy rotation above."],
        ["Galbrena: Intro Skill, Resonance Skill, Echo Skill, tiga Heavy Attack, Dodge, Resonance Skill, lalu Resonance Liberation.", "Galbrena: Intro Skill, Resonance Skill, Echo Skill, three Heavy Attacks, Dodge, Resonance Skill, then Resonance Liberation."],
        ["Masih Galbrena: beberapa Basic Attack, Resonance Skill khususnya, lalu Basic Attack yang diperkuat sampai Concerto Energy penuh.", "Still Galbrena: several Basic Attacks, her special Resonance Skill, then enhanced Basic Attacks until Concerto Energy is full."],
        ["Kembali ke Shorekeeper, lalu ulangi.", "Back to Shorekeeper, then repeat."],
      ],
    }),
    b("Dipakai bersama Phrolova", "Using her with Phrolova", "Bisa, tapi Phrolova tidak menuntut tim tertentu. Seorang pemain di chat menyebut banyak susunan memberi hasil yang mirip.", "It works, but Phrolova does not demand one team. One player in chat says many line-ups give similar results.", {
      ikon: [["Cantarella"], ["Qiuyuan"], ["Shorekeeper"]],
      butir: [
        ["Cantarella: pilihan WW Echoes dan Kuro Games. Dia juga menyembuhkan.", "Cantarella: the pick of WW Echoes and Kuro Games. She also heals."],
        ["Qiuyuan: pilihan Alex & Noela Gaming dan Haruyuki Noheka. Tim ini tidak punya healer.", "Qiuyuan: the pick of Alex & Noela Gaming and Haruyuki Noheka. This team has no healer."],
        ["Shorekeeper: pilihan utama Aoi, dan juga disarankan Kuro Games. Dia menyembuhkan.", "Shorekeeper: Aoi's first choice, and Kuro Games suggests her too. She heals."],
      ],
    }),
    b("Lucilla atau Lynae untuk Hiyuki?", "Lucilla or Lynae for Hiyuki?", "Lucilla, kalau kamu punya keduanya. Selisihnya sekitar 9% menurut satu hitungan pemain dari Juni.", "Lucilla, if you own both. The gap is about 9% by one player's figures from June.", {
      ikon: [["Lucilla"], ["Lynae"], ["Anna"]],
      butir: [
        ["Lucilla memasang Glacio Chafe, yang memang dibutuhkan Hiyuki.", "Lucilla inflicts Glacio Chafe, which is what Hiyuki needs."],
        ["Lynae tetap pengganti yang bagus sambil menunggu Lucilla kembali.", "Lynae is still a good stand-in while you wait for Lucilla to return."],
        ["Anna: seorang pemain di chat menilai dia masih jauh di bawah Lucilla untuk Hiyuki.", "Anna: one player in chat still rates her well below Lucilla for Hiyuki."],
      ],
    }),
    b("Lucilla atau Qiuyuan di tim Echo Skill?", "Lucilla or Qiuyuan on an Echo Skill team?", "Seorang pemain di chat akhir Desember menilai keduanya kurang lebih setara. Kalau kamu punya Hiyuki, simpan Lucilla untuk dia.", "One player in late December chat calls them about the same. If you own Hiyuki, save Lucilla for her.", {
      ikon: [["Lucilla"], ["Qiuyuan"], ["Sigrika"]],
      butir: [
        ["Lucilla: rotasinya mudah. Kata pemain di chat, Photo-nya tidak hangus kalau kamu menunda.", "Lucilla: an easy rotation. Players in chat say her Photos do not expire if you wait."],
        ["Qiuyuan: bar-nya punya batas waktu, jadi urutannya harus lebih rapi.", "Qiuyuan: his gauge has a time limit, so his order has to be cleaner."],
        ["Punya keduanya dan Sigrika? Keduanya bisa dipasang bersama, tapi tim itu tanpa healer.", "Own both and Sigrika? You can run them together, but that team has no healer."],
      ],
    }),
    b("Tips lanjutan: Spotlight lebih awal", "Advanced tip: Spotlight early", "Untuk tim Hiyuki, supaya Resonance Liberation siap begitu Lucilla masuk. Versi Suisui ini saran seorang pemain di chat, dan rolang memakai cara yang sama di tim Chisa.", "For the Hiyuki team, to have Resonance Liberation ready the moment Lucilla enters. One player in chat suggested this Suisui version, and rolang does the same on the Chisa team.", {
      langkah: [
        ["Saat Suisui memainkan Resonance Skill yang diperkuat, ganti ke Lucilla.", "While Suisui is playing her enhanced Resonance Skill, swap to Lucilla."],
        ["Lucilla: tahan Resonance Skill sampai Spotlight selesai, lalu kembali ke Suisui.", "Lucilla: hold Resonance Skill until Spotlight is done, then go back to Suisui."],
        ["Selesaikan giliran Suisui, dan masuk lagi dengan Intro Skill.", "Finish Suisui's turn, and enter again with Intro Skill."],
        ["Lucilla: langsung Resonance Liberation, Echo Skill, lalu tahan Basic Attack.", "Lucilla: Resonance Liberation right away, Echo Skill, then hold Basic Attack."],
        ["Jangan terlalu lama. Lucilla perlu keluar dalam 15 detik sesudah Spotlight tadi, supaya bonus 25% dari set Echo-nya sampai ke Hiyuki. Ini kesimpulan kami dari teks set-nya.", "Do not take too long. Lucilla needs to leave within 15 seconds of that Spotlight, so the 25% bonus from her Echo set reaches Hiyuki. This is our own reading of the set text."],
      ],
    }),
    b("Dia bisa jadi DPS utama?", "Can she be the main DPS?", "Bisa untuk konten ringan, tapi kekuatannya ada di buff. Panduan hampir selalu menaruhnya sebagai sub-DPS dan support.", "For easier content, yes, but her strength is her buffs. Guides nearly always use her as a sub-DPS and support.", {
      ikon: [["Sanhua", "Verina"], []],
      butir: [
        ["Haruyuki Noheka menyarankan Sanhua dan Verina kalau kamu belum punya DPS lain.", "Haruyuki Noheka suggests Sanhua and Verina if you have no other DPS yet."],
        ["Resonance Liberation-nya punya cooldown 25 detik, jadi di antaranya DMG-nya jauh turun.", "Her Resonance Liberation has a 25-second cooldown, so her damage drops a lot in between."],
      ],
    }),
    b("Senjata khasnya: Freeze Frame", "Her signature weapon: Freeze Frame", "Crit. Rate 24,3% dan ATK 12%, ditambah ATK untuk seluruh tim. Bekerja di kedua mode, karena Intro Skill-nya selalu memasang Glacio Chafe.", "24.3% Crit. Rate and 12% ATK, plus ATK for the whole team. It works in both modes, because her Intro Skill always inflicts Glacio Chafe.", {
      foto: [senjata("Freeze Frame", "Freeze Frame, senjata khas Lucilla. Gambar dari pengumuman banner resminya.", "Freeze Frame, Lucilla's signature weapon. Artwork from its official banner notice.")],
      butir: [
        ["Sesudah memasang Glacio Chafe: Glacio DMG Lucilla naik 30% selama 12 detik.", "After inflicting Glacio Chafe: Lucilla gains 30% Glacio DMG for 12 seconds."],
        ["Sekaligus ATK seluruh tim naik 24% selama 30 detik. Efek dengan nama yang sama tidak bertumpuk.", "At the same time the whole team gains 24% ATK for 30 seconds. Effects with the same name do not stack."],
        ["Senjata ini cuma ada di banner senjatanya, dan banner itu juga sudah selesai.", "You can only get it from its weapon banner, which has ended as well."],
      ],
    }),
    b("Senjata lain yang cocok", "Other weapons that work", "Lucilla butuh ATK dan Crit., jadi pilihannya banyak. Semua senjata di bawah adalah Rectifier.", "Lucilla wants ATK and Crit. stats, so she has many options. Every weapon below is a Rectifier.", {
      ikon: "awal",
      butir: [
        ["Cosmic Ripples (5★): dari banner standar. ATK besar, dan Basic Attack DMG sampai 16%, yang kecil gunanya di mode Echo. Energy Regen-nya tidak berguna untuk dia.", "Cosmic Ripples (5★): from the standard banner. A lot of ATK, and up to 16% Basic Attack DMG, which does little in Echo mode. She has no use for its Energy Regen."],
        ["Whispers of Sirens (5★): Crit. DMG 72% dan ATK 12%. Bonus lainnya Basic Attack DMG, jadi lebih cocok di mode Glacio Chafe. Ini senjata khas Cantarella.", "Whispers of Sirens (5★): 72% Crit. DMG and 12% ATK. Its other bonus is Basic Attack DMG, so it suits Glacio Chafe mode better. It is Cantarella's signature."],
        ["Stringmaster (5★): Crit. Rate 36%, ditambah ATK dan DMG 12% untuk semua Attribute. Senjata khas Yinlin.", "Stringmaster (5★): 36% Crit. Rate, plus ATK and 12% DMG for every Attribute. Yinlin's signature weapon."],
        ["Augment (4★): Crit. Rate, dan ATK naik 15% selama 15 detik sesudah Resonance Liberation. Dari jalur berbayar Pioneer Podcast.", "Augment (4★): Crit. Rate, and 15% ATK for 15 seconds after Resonance Liberation. It comes from the paid Pioneer Podcast track."],
        ["Radiant Dawn (4★): Crit. DMG, dan 9% ATK serta Basic Attack DMG selama 10 detik sesudah Resonance Skill. Asalnya sama dengan Augment.", "Radiant Dawn (4★): Crit. DMG, and 9% ATK and Basic Attack DMG for 10 seconds after Resonance Skill. It comes from the same place as Augment."],
      ],
    }),
    b("Perlu senjata khasnya?", "Do you need her signature?", "Tidak wajib. Selisih DMG Lucilla sendiri berbeda jauh antara dua hitungan pemain, jadi jangan berpegang pada satu angka.", "It is not required. Two players' figures for Lucilla's own damage differ a lot, so do not rely on a single number.", {
      ikon: [["Freeze Frame", "Cosmic Ripples"], ["Freeze Frame", "Whispers of Sirens"], ["Hiyuki", "Sigrika"]],
      butir: [
        ["Kanen, versi 3.4: Freeze Frame 9% di atas Cosmic Ripples.", "Kanen, version 3.4: Freeze Frame is 9% ahead of Cosmic Ripples."],
        ["Shūhei, versi 3.4, dibagikan Mafo: Freeze Frame 30% di atas Cosmic Ripples, dan cuma 2% di atas Whispers of Sirens di mode Glacio Chafe.", "Shūhei, version 3.4, posted by Mafo: Freeze Frame is 30% ahead of Cosmic Ripples, and just 2% ahead of Whispers of Sirens in Glacio Chafe mode."],
        ["Dahulukan senjata DPS utamamu. Kalau DPS-mu sudah siap, WW Echoes menyarankan Freeze Frame sebelum Resonance Chain pertama Lucilla.", "Get your main DPS's weapon first. Once your DPS is set, WW Echoes suggests Freeze Frame before Lucilla's first Resonance Chain node."],
      ],
    }),
    b("Echo untuk mode Glacio Chafe", "Echoes for Glacio Chafe mode", "Wishes of Quiet Snowfall ×5 dengan Glommoth sebagai Echo utama. Saran Kuro Games dan semua panduan yang kami baca sama untuk set ini.", "Wishes of Quiet Snowfall ×5 with Glommoth as the main Echo. Kuro Games and every guide we read agree on this set.", {
      pajang: ["Wishes of Quiet Snowfall", "Glommoth", "Reminiscence: Threnodian - Voidborne Construct"],
      butir: [
        ["Dengan 2 potong: Glacio DMG 10%.", "With 2 pieces: 10% Glacio DMG."],
        ["Dengan 5 potong: kalau Lucilla keluar dalam 15 detik sesudah memasang Glacio Chafe, Outro Skill-nya menaikkan Glacio DMG karakter berikutnya 25% selama 15 detik.", "With 5 pieces: if Lucilla leaves within 15 seconds of inflicting Glacio Chafe, her Outro Skill gives the next character 25% Glacio DMG for 15 seconds."],
        ["Glommoth: karakter berikutnya mendapat 12% Glacio DMG lagi selama 15 detik.", "Glommoth: the next character gains another 12% Glacio DMG for 15 seconds."],
        ["Glommoth cuma COST 3. Jadi pasang Reminiscence: Threnodian - Voidborne Construct untuk COST 4-nya, di slot lain.", "Glommoth is only COST 3, so use Reminiscence: Threnodian - Voidborne Construct as your COST 4, in another slot."],
      ],
    }),
    b("Echo untuk mode Echo", "Echoes for Echo mode", "Moonlit Clouds ×5, karena Sigrika, Galbrena, dan Phrolova bukan Glacio. ATK berguna untuk semuanya.", "Moonlit Clouds ×5, because Sigrika, Galbrena and Phrolova are not Glacio. ATK helps all of them.", {
      pajang: ["Moonlit Clouds", "Impermanence Heron", "Bell-Borne Geochelone"],
      butir: [
        ["Dengan 5 potong: sesudah Outro Skill, ATK karakter berikutnya naik 22,5% selama 15 detik.", "With 5 pieces: after her Outro Skill, the next character gains 22.5% ATK for 15 seconds."],
        ["Impermanence Heron: DMG karakter berikutnya naik 12% selama 15 detik, kalau serangannya kena dan Lucilla keluar dalam 15 detik.", "Impermanence Heron: the next character deals 12% more DMG for 15 seconds, if it hits and Lucilla leaves within 15 seconds."],
        ["Bell-Borne Geochelone: DMG tim naik 10% selama 15 detik, dan kamu lebih aman. Hilang sesudah terkena tiga serangan. Waktunya jalan sejak Echo Skill dipakai, jadi pakai selambat mungkin sebelum keluar.", "Bell-Borne Geochelone: the team deals 10% more DMG for 15 seconds, and you are safer. It is gone after three hits taken. The time starts when you use Echo Skill, so use it as late in her turn as you can."],
      ],
    }),
    b("Stat Echo", "Echo stats", "WW Echoes memakai urutan yang sama untuk kedua mode.", "WW Echoes uses the same order for both modes.", {
      butir: [
        ["COST 4: Crit. Rate atau Crit. DMG, mana yang masih kurang.", "COST 4: Crit. Rate or Crit. DMG, whichever you lack."],
        ["COST 3: Glacio DMG di keduanya.", "COST 3: Glacio DMG on both."],
        ["COST 1: ATK di keduanya.", "COST 1: ATK on both."],
        ["Substat: Crit. Rate dan Crit. DMG, lalu ATK%, Basic Attack DMG Bonus, dan ATK biasa.", "Substats: Crit. Rate and Crit. DMG, then ATK%, Basic Attack DMG Bonus, and flat ATK."],
        ["Di mode Echo, Basic Attack DMG Bonus kurang berguna, karena serangan terbesarnya dihitung sebagai Echo Skill DMG.", "In Echo mode, Basic Attack DMG Bonus is worth less, because her biggest hits count as Echo Skill DMG."],
        ["Energy Regen: abaikan, walaupun game menandainya sebagai stat yang disarankan.", "Energy Regen: ignore it, even though the game highlights it as a recommended stat."],
      ],
    }),
    b("Crit. Rate atau Crit. DMG di COST 4?", "Crit. Rate or Crit. DMG on COST 4?", "Lihat senjatanya dulu. Lucilla punya 13% Crit. Rate tanpa Echo dan senjata: 5% bawaan dan 8% dari bonus stat di pohon skill-nya.", "Look at your weapon first. Lucilla has 13% Crit. Rate before Echoes and weapon: 5% by default and 8% from the stat bonuses in her skill tree.", {
      ikon: [["Freeze Frame", "Stringmaster", "Augment"], ["Cosmic Ripples", "Whispers of Sirens", "Radiant Dawn"]],
      butir: [
        ["Freeze Frame, Stringmaster, atau Augment: senjatanya sudah memberi Crit. Rate, jadi mulai dengan Crit. DMG.", "Freeze Frame, Stringmaster or Augment: the weapon already gives Crit. Rate, so start with Crit. DMG."],
        ["Cosmic Ripples, Whispers of Sirens, atau Radiant Dawn: tidak ada Crit. Rate dari senjata, jadi Crit. Rate biasanya lebih aman.", "Cosmic Ripples, Whispers of Sirens or Radiant Dawn: no Crit. Rate from the weapon, so Crit. Rate is usually safer."],
      ],
    }),
    b("Target stat", "Stat targets", "Angka di layar karakter, di luar pertarungan. Empat panduan memberi angka yang berdekatan.", "The numbers on her character screen, outside combat. Four guides give similar figures.", {
      butir: [
        ["ATK 2.200: target WW Echoes. Haruyuki Noheka menulis 2.100 dan Aoi 2.000.", "2,200 ATK: WW Echoes' target. Haruyuki Noheka says 2,100 and Aoi 2,000."],
        ["Crit. Rate 70%. Haruyuki Noheka sudah puas dengan 65%.", "70% Crit. Rate. Haruyuki Noheka is happy with 65%."],
        ["Crit. DMG 260%.", "260% Crit. DMG."],
        ["Target WW Echoes dihitung dengan Freeze Frame. Dengan senjata 4★, wajar kalau ATK-mu lebih rendah.", "WW Echoes calculated its target with Freeze Frame. With a 4★ weapon, it is normal for your ATK to be lower."],
      ],
    }),
    b("Urutan menaikkan skill", "Skill level order", "Resonance Liberation selalu pertama. Sekitar setengah DMG-nya datang dari sana.", "Resonance Liberation always comes first. About half of her damage comes from it.", {
      langkah: [
        ["Dua Inherent Skill-nya. Buff Spotlight dan batas penuh Film Roll serta Zoom berasal dari sana.", "Both Inherent Skills. The Spotlight buff and the full Film Roll and Zoom limits come from them."],
        ["Resonance Liberation sampai 10.", "Resonance Liberation to 10."],
        ["Forte Circuit sampai 10. Oblivion ada di sini, dan memberi sekitar 28 sampai 30% DMG-nya.", "Forte Circuit to 10. This is where Oblivion is, for about 28 to 30% of her damage."],
        ["Resonance Skill sampai 8.", "Resonance Skill to 8."],
        ["Intro Skill dan Normal Attack terakhir. Keduanya boleh ditinggal rendah.", "Intro Skill and Normal Attack last. Both can stay low."],
      ],
    }),
    b("Resonance Chain", "Resonance Chain", "S0 sudah cukup untuk perannya. Kalau mau lebih, WW Echoes dan Haruyuki Noheka menyebut S2 sebagai tempat berhenti yang bagus.", "S0 is enough for her role. If you want more, WW Echoes and Haruyuki Noheka name S2 as a good place to stop.", {
      butir: [
        ["S1: di cincin Resonance Skill, sesudah kursor masuk ke Perfect Focus sekali, seluruh cincinnya menjadi Perfect Focus. Crit. Rate naik 20% selama 10 detik sesudah Spotlight.", "S1: on the Resonance Skill ring, once the cursor enters Perfect Focus, the whole ring becomes Perfect Focus. Spotlight also gives 20% Crit. Rate for 10 seconds."],
        ["S2: buff tim lagi sampai 30 detik sesudah Reminiscence. Glacio Chafe DMG Amplification 80%, atau Echo Skill DMG Bonus 40%, sesuai modenya.", "S2: another team buff that lasts until 30 seconds after Reminiscence. 80% Glacio Chafe DMG Amplification or 40% Echo Skill DMG Bonus, depending on her mode."],
        ["S3: Multiplier Letting It Go naik 100%.", "S3: Letting It Go's multiplier goes up by 100%."],
        ["S4: Oblivion menarik musuh, dan tiap Oblivion menaikkan ATK-nya 10% selama 6 detik, sampai 3 kali.", "S4: Oblivion pulls enemies in, and each one raises her ATK by 10% for 6 seconds, up to 3 times."],
        ["S5: Multiplier Oblivion naik 50%.", "S5: Oblivion's multiplier goes up by 50%."],
        ["S6: tiap Photo yang dipakai menaikkan DMG Letting It Go 200%, sampai 600%.", "S6: each Photo spent raises Letting It Go's DMG by 200%, up to 600%."],
      ],
    }),
    b("Kelebihan dan kekurangannya", "Her strengths and weaknesses", "Ringkasan dari panduan dan chat pemain.", "A summary from player guides and chat.", {
      butir: [
        ["Kelebihan: satu karakter untuk dua jenis tim, dengan rotasi yang sama.", "Strength: one character for two kinds of team, with the same rotation."],
        ["Kelebihan: tidak butuh Energy Regen, jadi semua stat Echo bisa untuk DMG.", "Strength: she needs no Energy Regen, so every Echo stat can go to damage."],
        ["Kekurangan: dia butuh Echo Skill DPS atau Hiyuki. Di tim lain buff-nya kecil.", "Weakness: she needs an Echo Skill DPS or Hiyuki. Her buffs are small on other teams."],
        ["Kekurangan: dua mode berarti dua set Echo kalau kamu memakainya di kedua tim.", "Weakness: two modes mean two Echo sets if you use her on both teams."],
        ["Kekurangan: dia tidak menyembuhkan, jadi kamu masih butuh healer.", "Weakness: she does not heal, so you still need a healer."],
      ],
    }),
    b("Cocok untuk Endstate Matrix?", "Is she good in Endstate Matrix?", "Ya, bersama Hiyuki atau Sigrika. Di fase 4.0 dia punya 1 Vigor, jadi cuma bisa masuk satu tim di tiap zona.", "Yes, with Hiyuki or Sigrika. In the 4.0 phase she has 1 Vigor, so she can only join one team per zone.", {
      ikon: [["Hiyuki"], ["Sigrika"], []],
      butir: [
        ["Dengan Hiyuki: Power Circuit Negative Status.", "With Hiyuki: the Negative Status Power Circuit."],
        ["Dengan Sigrika: Power Circuit Echo Skill.", "With Sigrika: the Echo Skill Power Circuit."],
        ["Cek modenya sebelum mulai. Musuh dan tim lain ada di halaman Endstate Matrix.", "Check her mode before you start. The enemies and other teams are on the Endstate Matrix page."],
      ],
    }),
    b("Kesalahan yang sering terjadi", "Common mistakes", "DMG tim terasa kecil? Cek lima hal ini dulu.", "Does your team's damage feel low? Check these five things first.", {
      butir: [
        ["Modenya salah untuk DPS yang kamu pakai.", "She is in the wrong mode for your DPS."],
        ["Resonance Skill cuma ditekan, jadi yang keluar Compensate dan buff timnya tidak ada.", "You tapped Resonance Skill, so you got Compensate and no team buff."],
        ["Basic Attack dilepas sebelum ketiga Photo terpakai.", "You released Basic Attack before all three Photos were spent."],
        ["DPS utamanya tidak masuk tepat sesudah Lucilla.", "Your main DPS did not enter right after Lucilla."],
        ["Substat Energy Regen, yang tidak berguna untuk dia.", "Energy Regen substats, which do nothing useful for her."],
      ],
    }),
    b("Bahan level dan skill", "Ascension and skill materials", "Untuk level 1 sampai 90 dan semua skill sampai 10. Kamu bisa mencicilnya sebelum banner-nya kembali.", "For level 1 to 90 and every skill to 10. You can collect these before her banner returns.", {
      ikon: "teks",
      butir: [
        ["Level: Suncoveter's Reach ×46 dan Forget-Me-Not ×60.", "Levels: Suncoveter's Reach ×46 and Forget-Me-Not ×60."],
        ["Skill: We Who Question ×26, dari bos mingguan.", "Skills: We Who Question ×26, from a weekly boss."],
        ["Mech Core untuk level dan skill: LF ×29, MF ×40, HF ×52, FF ×61.", "Mech Core for levels and skills: LF ×29, MF ×40, HF ×52, FF ×61."],
        ["String untuk skill: Spliced ×25, Broken ×28, Solidified ×55, Melodic ×67.", "String for skills: Spliced ×25, Broken ×28, Solidified ×55, Melodic ×67."],
        ["Shell Credit sekitar 3,05 juta untuk semuanya.", "About 3.05 million Shell Credits for everything."],
      ],
    }),
    b("Tempat mencari bahannya", "Where to farm her materials", "Semuanya ada di Roya Frostlands.", "Everything is in the Roya Frostlands.", {
      ikon: "teks",
      butir: [
        ["Suncoveter's Reach: bos Hyvatia di Starward Riseway, tenggara Roya Frostlands. Lily memakai bahan yang sama.", "Suncoveter's Reach: the boss Hyvatia in Starward Riseway, in the southeast of the Roya Frostlands. Lily uses the same one."],
        ["Forget-Me-Not: rute WW Echoes di Dimmr Plains memberi 47. N.A.N.A. di City Square, Startorch Academy, menjual 15 tiap minggu, masing-masing 3.000 Shell Credit.", "Forget-Me-Not: WW Echoes' route in Dimmr Plains yields 47. N.A.N.A. in City Square, Startorch Academy, sells 15 each week, at 3,000 Shell Credits apiece."],
        ["We Who Question: bos mingguan Seed of Illusory Origin di Dimmr Deep.", "We Who Question: the weekly boss Seed of Illusory Origin in Dimmr Deep."],
        ["String: Forgery Challenge Lesson in Sunset di Etching Plains.", "Strings: the Forgery Challenge Lesson in Sunset in Etching Plains."],
        ["Mech Core: Tacet Discord di Lahai-Roi, atau Forgery Challenge.", "Mech Core: Tacet Discords in Lahai-Roi, or a Forgery Challenge."],
      ],
    }),
    b("Tempat mencari Echo-nya", "Where to farm her Echoes", "Dua yang pertama untuk mode Glacio Chafe, sisanya untuk mode Echo.", "The first two are for Glacio Chafe mode, the rest for Echo mode.", {
      ikon: "awal",
      butir: [
        ["Glommoth: di Frostlands Surface, Roya Frostlands.", "Glommoth: on the Frostlands Surface, Roya Frostlands."],
        ["Reminiscence: Threnodian - Voidborne Construct: bos mingguan Seed of Illusory Origin di Dimmr Deep. Bos ini juga memberi We Who Question.", "Reminiscence: Threnodian - Voidborne Construct: the weekly boss Seed of Illusory Origin in Dimmr Deep. It also drops We Who Question."],
        ["Impermanence Heron: Camp Overwatch di Desorock Highland.", "Impermanence Heron: Camp Overwatch in Desorock Highland."],
        ["Bell-Borne Geochelone: bos mingguan di Gorges of Spirits.", "Bell-Borne Geochelone: the weekly boss in Gorges of Spirits."],
      ],
    }),
  ],
};

export const lucilla = halaman("lucilla", "Lucilla", isi, {
  judul: n("Lucilla di Wuthering Waves", "Wuthering Waves Lucilla Guide"),
  topik: n("Build, Rotasi & Tim", "Build, Rotation & Teams"),
  kartu: n("Perfect Focus, dua mode, tim Hiyuki dan Echo Skill", "Perfect Focus, her two modes, Hiyuki and Echo Skill teams"),
  ringkas: n("Empat tombol per giliran, tanpa Energy Regen. Pilih mode yang tepat untuk Hiyuki atau DPS Echo Skill.", "Four buttons per turn and no Energy Regen. Pick the right mode for Hiyuki or an Echo Skill DPS."),
  utama: { posisi: "50% 40%", id: "Lucilla, Glacio 5★, rilis di versi 3.4", en: "Lucilla, 5★ Glacio, from Version 3.4" },
  fakta: [
    [n("Peran", "Role"), n("Support dan sub-DPS Glacio Chafe atau Echo Skill", "Support and sub-DPS for Glacio Chafe or Echo Skill teams")],
    [n("Attribute dan senjata", "Attribute and weapon"), n("Glacio, Rectifier", "Glacio, Rectifier")],
    [n("Mode", "Mode"), n("Glacio Chafe untuk Hiyuki, Echo untuk Sigrika, Galbrena, dan Phrolova", "Glacio Chafe for Hiyuki, Echo for Sigrika, Galbrena and Phrolova")],
    [n("Senjata", "Weapon"), n("Freeze Frame. Gantinya Cosmic Ripples", "Freeze Frame. Cosmic Ripples as the substitute")],
    [n("Echo", "Echoes"), n("Wishes of Quiet Snowfall ×5, atau Moonlit Clouds ×5 di mode Echo", "Wishes of Quiet Snowfall ×5, or Moonlit Clouds ×5 in Echo mode")],
    [n("Target", "Targets"), n("ATK 2.200, Crit. Rate 70%, Crit. DMG 260%", "2,200 ATK, 70% Crit. Rate, 260% Crit. DMG")],
    [n("Tim terbaik", "Best team"), n("Hiyuki dan Suisui, atau Sigrika dan Shorekeeper", "Hiyuki and Suisui, or Sigrika and Shorekeeper")],
    [n("Banner", "Banner"), n("Terakhir sampai 11 November 2026. Belum ada tanggal kembali", "Last one ended on 11 November 2026. No return date yet")],
  ],
});
