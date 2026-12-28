// Catatan KodeGG untuk Paper To Plane (Roblox, BH STUDIO GAME). Bahan, dibaca 28 Des 2026: ekspor Discord resminya dari pemilik situs
// (#announcements, #update-game, #code-game, #questions, #chat, 5 Nov sampai 28 Des 2026), event resmi di Roblox, dan deskripsi game.
// Angkanya dibaca dari layar game di screenshot pemain (14 sampai 25 Nov 2026); nama pemain tidak ditulis.
//
// Catatannya tampil di halaman kode saja: sejak 21 Nov developer belum menulis update apa pun. Pesan kode resminya menulis REALEASE,
// salah ketik; yang diterima game RELEASE. Yang sengaja tidak ditulis: trik membatalkan lipatan (dilaporkan sebagai bug), harga Robux, dan
// toko permen Halloween. Tak ada yang diuji di dalam game.
const t = (id, en) => ({ id, en });

export default {
  diperbarui: "2026-12-28T10:20:00Z",
  ringkas: t(
    "Paper To Plane adalah game simulator di Roblox dari BH STUDIO GAME. Lipat kertas jadi pesawat, kumpulkan Power, lalu lempar pesawatmu sejauh mungkin melewati 10 stage di tiap world. Gamenya rilis 14 November 2026 dan sekarang punya 6 world.",
    "Paper To Plane is a simulator game on Roblox by BH STUDIO GAME. Fold paper into planes, build up Power, then throw your plane as far as you can through 10 stages in each world. The game launched on 14 November 2026 and now has 6 worlds.",
  ),
  ejaan: [
    { kode: "RELEASE", id: "bukan REALEASE. Pengumuman resminya salah ketik, kelebihan satu huruf A", en: "not REALEASE. The official post has a typo with one extra A" },
    { kode: "26KCCU", id: "angkanya 26. Kode 25KCCU yang beredar di chat tidak pernah diumumkan developer", en: "the number is 26. The 25KCCU that goes around in chat was never announced by the developer" },
    { kode: "BIDAITHAN", id: "satu kata, tanpa spasi", en: "one word, no spaces" },
  ],
  ditolak: t(
    "Kotak kodenya ada di dalam Shop, bukan di Settings. Tekan Shop di sisi kiri layar, lalu geser sampai paling bawah.",
    "The code box is inside the Shop, not in Settings. Press Shop on the left side of the screen, then scroll all the way down.",
  ),
  angka: [
    {
      judul: t("Power yang dibutuhkan tiap world", "Power needed for each world"),
      ket: t("Finish Power adalah Power untuk sampai ke garis akhir. Angkanya dari menu World Teleport di dalam game. Angka World 6 dari pemain yang membacanya di gerbangnya.", "Finish Power is the Power it takes to reach the finish line. The numbers come from the World Teleport menu in the game. The World 6 number comes from players who read it at its gate."),
      baris: [
        { nama: "1. Nature World", id: "60K", en: "60K" },
        { nama: "2. School World", id: "500K", en: "500K" },
        { nama: "3. Aero City", id: "10M", en: "10M" },
        { nama: "4. Elemental World", id: "500M", en: "500M" },
        { nama: "5. Celestial Kingdom", id: "10B", en: "10B" },
        { nama: "6. Grand Aquarium", id: "62.1B. Dibuka di Update 1.", en: "62.1B. Added in Update 1." },
      ],
    },
    {
      judul: t("Seberapa penting melipat dengan rapi", "How much a clean fold matters"),
      ket: t("Peluang mendapat pesawat Mythic dari Mythical Paper di World 5, menurut layar Plane Odds di dalam game pada 16 November 2026.", "The chance of a Mythic plane from Mythical Paper in World 5, from the in-game Plane Odds screen on 16 November 2026."),
      baris: [
        { nama: "NORMAL", id: "Nilai di bawah 60%: peluang 20,0%", en: "Score under 60%: 20.0% chance" },
        { nama: "GOOD", id: "Nilai 60-89%: peluang 20,9%", en: "Score 60-89%: 20.9% chance" },
        { nama: "GREAT", id: "Nilai 90-99%: peluang 21,7%", en: "Score 90-99%: 21.7% chance" },
        { nama: "PERFECT", id: "Semua langkah sempurna: peluang 23,9%. Tetap tidak menjamin Mythic.", en: "Every step perfect: 23.9% chance. It still never guarantees a Mythic." },
        { nama: t("Stok kertas", "Paper stock"), id: "Paper Shop diisi ulang tiap 5 menit. Legendary dan Mythical Paper jarang muncul, jadi sisihkan Coins untuk saat keduanya ada.", en: "The Paper Shop restocks every 5 minutes. Legendary and Mythical Paper rarely show up, so keep some Coins ready for when they do." },
      ],
    },
    {
      judul: t("Bintang, rebirth, dan skill", "Stars, rebirths and skills"),
      ket: t("Cara kerjanya menurut layar di dalam game pada November 2026.", "How they work, from the in-game screens in November 2026."),
      baris: [
        { nama: "Plane Fuse", id: "Pakai 5 pesawat dan Coins untuk mencoba menaikkan satu bintang, paling tinggi 5. Pesawat dari world yang lebih rendah menambah peluang lebih sedikit.", en: "Spend 5 planes and Coins to try for one more star, up to 5. Planes from lower worlds add less chance." },
        { nama: t("Kalau Fuse gagal", "If a Fuse fails"), id: "Pesawat dan Coins tetap terpakai, dan bintangnya bisa turun. Nyalakan Star Protection dulu supaya bintangmu tidak berkurang. Menemukan semua 12 pesawat World 6 memberi 3 Star Protection.", en: "The planes and Coins are used up anyway, and you can lose a star. Turn on Star Protection first so your stars stay. Finding all 12 World 6 planes gives you 3 of them." },
        { nama: "Rebirth", id: "Level dan Power kembali dari awal. Coins, pesawat, pet, dan item tetap ada. Tiap rebirth menambah pengali Power 0,05, dan berhenti di x6. Pengali Coins naik terus.", en: "Your level and Power start over. Coins, planes, pets and items stay. Each rebirth adds 0.05 to your Power multiplier, which stops at x6. The Coins multiplier keeps rising." },
        { nama: "Skill Rolls", id: "Ada 10 skill. Yang paling sering keluar Shockwave dan Wind Burst, masing-masing 25%. Yang paling langka Dimensional Highway dan Heaven Splitter, masing-masing 0,75%.", en: "There are 10 skills. Shockwave and Wind Burst are the most common at 25% each. Dimensional Highway and Heaven Splitter are the rarest at 0.75% each." },
        { nama: t("Memasang skill", "Equipping a skill"), id: "Skill menempel di satu pesawat. Beberapa pemain kehilangan skill sesudah menggantinya atau pindah pesawat, jadi pasang yang langka di pesawat yang akan lama kamu pakai.", en: "A skill is tied to one plane. Several players lost skills after swapping them or changing planes, so put rare ones on a plane you plan to keep." },
      ],
    },
    {
      judul: t("Tips melewati world yang sulit", "Tips for the harder worlds"),
      ket: t("Pengalaman pemain di Discord resminya, November 2026. Bisa berubah sesudah update.", "Player experience from the official Discord, November 2026. Updates can change this."),
      baris: [
        { nama: t("Pilih pesawat yang tahan", "Pick a plane that can take hits"), id: "Angka Destruction di layar adalah jumlah tabrakan yang bisa ditahan. Menurut pemain, Mythic tahan 5 dan Legendary tahan 3, tapi cuma di world asal pesawat itu.", en: "The Destruction number on screen is how many crashes your plane survives. Players say Mythic takes 5 and Legendary takes 3, but only in the world that plane comes from." },
        { nama: t("Pesawat dari kode BIDAITHAN", "The plane from the code BIDAITHAN"), id: "Seorang pemain bilang pesawat ini tetap tahan 5 tabrakan dari World 1 sampai World 3. Pemain lain menyarankannya untuk World 2 sampai 4.", en: "One player says this plane still takes 5 hits all the way from World 1 to World 3. Another suggests it for World 2 to 4." },
        { nama: t("Pesawat kecil lebih lincah", "Small planes dodge better"), id: "Pesawat Mythic besar dan sulit menghindar. Dua pemain merasa pesawat Rare yang kecil lebih gampang dipakai, asal kamu jago menghindar.", en: "Mythic planes are big and hard to steer clear of things. Two players found small Rare planes easier, as long as you are good at dodging." },
        { nama: t("Tiba-tiba terbakar di World 3", "Suddenly burning in World 3"), id: "Penyebabnya laser, tiang api dari lantai, dan mesin penembak. Jaga jarak dari ketiganya.", en: "Lasers, fire columns from the floor and shooting machines cause it. Keep your distance from all three." },
        { nama: t("Power mentok di 10B di World 6", "Stuck at 10B Power in World 6"), id: "Beberapa pemain dengan lebih dari 100 rebirth melaporkan ini, walau satu pemain dengan 212 rebirth bisa melewatinya. Saran mereka: berhenti di 77 rebirth, latih Power sampai 62.1B, selesaikan World 6, baru rebirth lagi.", en: "Several players with more than 100 rebirths reported this, although one player with 212 rebirths got past it. Their advice: stop at 77 rebirths, train to 62.1B Power, finish World 6, then rebirth again." },
        { nama: "The Octopus King", id: "Bos di Stage 9 World 6. Kamu tidak bisa mengalahkannya, cukup hindari serangannya sampai lewat.", en: "The boss in Stage 9 of World 6. You cannot defeat it, so just dodge its attacks until you are past." },
      ],
    },
    {
      judul: t("Hadiah gratis di dalam game", "Free rewards in the game"),
      ket: t("Selain dari kode, menurut layar game pada November 2026.", "On top of the codes, from the in-game screens in November 2026."),
      baris: [
        { nama: "Free Reward", id: "Gabung ke grup Roblox BH STUDIO GAME dan jadikan gamenya favorit untuk 5.000 Coins dan x2 Power selama 5 menit.", en: "Join the BH STUDIO GAME Roblox group and favourite the game for 5,000 Coins and x2 Power for 5 minutes." },
        { nama: "Free Rolls", id: "Tiga tugas harian untuk gacha aura gratis: lempar 30 pesawat, terbang 3.600 studs, dan tetaskan 10 telur pet.", en: "Three daily tasks for free aura rolls: throw 30 planes, fly 3,600 studs and hatch 10 pet eggs." },
        { nama: "Reward Portal", id: "Kotak ungu di layar menunjukkan stage tempat portalnya muncul. Terbang ke dalamnya untuk mengambil tiket skill. Kalau menabrak di dalam, kamu langsung keluar.", en: "The purple box on screen shows which stage the portal is in. Fly into it to collect skill tickets. If you crash inside, you are sent out." },
      ],
    },
  ],
  lain: [
    {
      id: ["Mengatur kontrol di HP", "Di Settings, Mobile Assist membuat belokan lebih stabil, Quick Turn mempercepat putar balik, dan Wide Camera memperlihatkan rintangan lebih awal. Kontrolnya bisa geser, joystick, atau tombol. Lock Flight Camera menahan kamera tetap diam saat terbang, dan bisa dimatikan kalau tidak perlu."],
      en: ["Setting up the controls on a phone", "In Settings, Mobile Assist steadies your turns, Quick Turn makes reversing faster, and Wide Camera shows obstacles sooner. You can steer by dragging, with a joystick or with buttons. Lock Flight Camera keeps the camera still in flight, and you can turn it off if you do not need it."],
    },
    {
      id: ["Apakah ada kode Natal?", "Belum ada. Judul dan gambar gamenya sudah bertema Natal, dan gamenya terakhir diperbarui 27 Desember 2026, tapi developer tidak menulis isi updatenya. Kode terakhir di Discord resminya keluar 21 November 2026."],
      en: ["Is there a Christmas code?", "Not yet. The title and pictures have a Christmas theme and the game was last updated on 27 December 2026, but the developer has not said what changed. The last code on the official Discord came out on 21 November 2026."],
    },
  ],
  gambar: [],
  sumberUpdate: {
    url: "https://discord.gg/7szYB8yzgc",
    id: ["Dirangkum dari pengumuman resmi di", "Discord BH STUDIO GAME"],
    en: ["Summarised from the official announcements on the", "BH STUDIO GAME Discord"],
  },
  update: [
    { waktu: "2026-11-21T12:45:00Z", besar: true, kode: ["UPDATE1", "DELAY", "P2W", "1M5VISIT"],
      id: ["Update 1: World 6, skill, dan Reward Portal", "World baru Grand Aquarium dengan pesawat dan bos baru, skill pesawat, Daily Spin, dan Daily Question. Aura dan Nitro juga dirombak."],
      en: ["Update 1: World 6, skills and the Reward Portal", "The new world Grand Aquarium with new planes and a boss, plane skills, a Daily Spin and a Daily Question. Auras and Nitro were reworked too."] },
    { waktu: "2026-11-15T13:49:00Z", kode: [],
      id: ["Pengaturan baru untuk HP", "Lock Flight Camera, Mobile Assist, Quick Turn, Wide Camera, pilihan Flight Controls, dan Mobile Sensitivity. Khusus untuk pemain di HP."],
      en: ["New settings for phones", "Lock Flight Camera, Mobile Assist, Quick Turn, Wide Camera, a choice of Flight Controls and Mobile Sensitivity. For mobile players only."] },
    { waktu: "2026-11-15T13:37:00Z", kode: [],
      id: ["Mini Update: Auto Throw lebih jauh", "Dengan Smart Flight menyala, Auto Throw terbang otomatis sampai Stage 6 di semua world. Sebelumnya bantuan ini cuma 15 detik."],
      en: ["Mini Update: Auto Throw goes further", "With Smart Flight on, Auto Throw flies by itself up to Stage 6 in every world. Before this, the help lasted only 15 seconds."] },
    { waktu: "2026-11-14T18:53:00Z", kode: [],
      id: ["Tampilan di HP dirapikan", "Tombol dan menunya dibuat lebih bersih dan lebih nyaman dipakai."],
      en: ["A cleaner look on phones", "Buttons and menus were made cleaner and more comfortable to use."] },
    { waktu: "2026-11-14T12:00:00Z", besar: true, kode: ["RELEASE", "BIDAITHAN", "20KCCU", "26KCCU"],
      id: ["Paper To Plane rilis", "Rilisnya mundur seminggu dari 7 November karena menunggu batas umur 16+ dicabut Roblox. Di hari pertama, 26.000 orang bermain bersamaan."],
      en: ["Paper To Plane launches", "The launch moved back a week from 7 November while Roblox lifted a 16+ age limit. On day one, 26,000 people played at the same time."] },
  ],
};
