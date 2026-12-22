// Catatan KodeGG untuk Deceive (Roblox, dibuat romeupro2). Bahan: #announcements, #codes, dan #tips-and-guides Discord resminya
// (30 Nov sampai 22 Des 2026, diekspor pemilik situs 22 Des 2026; kodenya di worker/src/pengumuman-manual.mjs), gambar update DEADEYE,
// serta deskripsi resminya di Roblox (22 Des 2026).
//
// Penjelasan perk ditulis tim Discord-nya (8 Des). Tips pemain ditandai sebagai pendapat pemain. Nama map "Prison Break" hanya dipakai
// pemain di #tips-and-guides; pengumumannya cuma menyebut "new map". Monster yang bisa membuat klon tak disebut namanya di pengumuman,
// tapi fotonya sama dengan monster berlabel "Mimicry" yang diumumkan 6 Des.
// 11 sampai 16 Des game utamanya tidak dipegang developernya dan ia memakai game sementara, DECEIVE OG (sudah ditutup). Cukup ditulis satu
// kalimat netral: nama pelaku, surat tuntutan, lowongan staf, dan urusan tiket sengaja TIDAK ditulis. Tak ada yang diuji di dalam game.
const t = (id, en) => ({ id, en });
const gbr = (nama, id, en) => ({ src: `/assets/catatan/deceive/${nama}.webp`, lebar: 768, tinggi: 432, id, en });

export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: t("Perk, Monster & Tips", "Perks, Monsters & Tips"),
    update: t(
      "Semua update Deceive: monster Deadeye, shotgun, hadiah AFK, map penjara, serta kode yang dirilis bersamanya.",
      "Every Deceive update: the Deadeye monster, the shotgun, AFK rewards, the prison map, and the codes that came along.",
    ),
    panduan: t(
      "Cara main Deceive sebagai Innocent atau Infected: arti semua perk, monster yang ada, kegunaan item, dan tips pemain.",
      "How to play Deceive as Innocent or Infected: what every perk does, the known monsters, item uses, and player tips.",
    ),
  },
  gambarMilik: "romeupro2",
  gambarAsal: t("dari halaman resminya di Roblox dan pengumuman di Discord-nya", "comes from its official Roblox page and the announcements on its Discord"),
  diperbarui: "2026-12-22T08:01:04Z",
  ringkas: t(
    "Deceive adalah game horor social deduction di Roblox untuk 7 pemain. Satu atau dua orang di antara kalian terinfeksi. Saat lampu padam mereka berubah jadi monster dan memburu yang lain. Pemain lain memperbaiki breaker box, menarik exit lever, dan keluar sebelum waktu habis. Gamenya masih alpha, dan sudah dikunjungi lebih dari 3 juta kali.",
    "Deceive is a social deduction horror game on Roblox for 7 players. One or two of you are infected. When the lights go out they turn into monsters and hunt the rest. Everyone else fixes breaker boxes, pulls the exit levers and gets out before time runs out. The game is still in alpha and has passed 3 million visits.",
  ),
  ejaan: [
    { kode: "3MDECEIVE", id: "angka 3, huruf M, lalu DECEIVE, tanpa spasi", en: "the number 3, the letter M, then DECEIVE, no spaces" },
    { kode: "Christmas2026", id: "huruf C besar, sisanya kecil, lalu 2026", en: "a capital C, the rest in lower case, then 2026" },
  ],
  ditolak: t(
    "Pastikan kamu membuka game yang bernama Deceive, bukan DECEIVE OG. Game sementara itu sudah ditutup setelah versi aslinya kembali pada 16 Desember.",
    "Make sure you are in the game called Deceive, not DECEIVE OG. That temporary game was closed after the original came back on 16 December.",
  ),
  tabel: [
    {
      judul: t("Arti semua perk", "What every perk does"),
      ket: t("Penjelasan tim Discord resminya, 8 Desember. Di HP teks perk ini sempat tidak terbaca, jadi simpan tabelnya.", "Explained by the official Discord team on 8 December. The perk text was unreadable on mobile at the time, so keep this table handy."),
      kolom: { id: ["Perk", "Efeknya"], en: ["Perk", "Effect"] },
      data: {
        id: [
          ["Adrenaline", "Menambah kecepatan untuk kabur saat terkena serangan monster"],
          ["Med Vision", "Menandai medkit terdekat menembus dinding selama kamu terluka"],
          ["Overexposure", "Memperlambat monster 50% selama ia buta oleh kameramu"],
          ["Aim Assist", "Tiap tembakan mengunci target terdekat dari crosshair, tapi kecepatan tembakmu jadi 2x lebih lambat"],
          ["Pickpocket", "Mengambil item terakhir yang dipungut seseorang saat kamu menjatuhkannya"],
          ["Sixth Sense", "Menampakkan semua monster menembus dinding selama 5 detik setelah monster menyerangmu"],
          ["Overcharge", "Defibrillator yang kamu ambil bisa menghidupkan dua kali, bukan sekali"],
          ["Detective", "Melihat blood stand yang kosong menunjukkan berapa lama sejak darahnya diminum"],
          ["Hyperaware", "Menandai infected di dekatmu menembus dinding selama beberapa detik saat ia berubah jadi monster"],
          ["Handyman", "Memulai tiap match dengan 5 peluru tambahan"],
          ["Trapper", "Memulai tiap match dengan satu stun trap, dan hanya bisa membawa 1"],
          ["Shed Skin (Infected)", "Tahan F sebagai monster untuk kembali jadi manusia kapan saja. Semua darahmu hilang, jadi kamu harus minum lagi untuk berubah"],
        ],
        en: [
          ["Adrenaline", "Gives you a speed boost to escape when hit by a monster"],
          ["Med Vision", "Highlights the closest medkit through walls while you're hurt"],
          ["Overexposure", "Slows a monster's movement by 50% while it is blinded by your camera"],
          ["Aim Assist", "Locks onto the target nearest your crosshair with every gun shot, but makes your firing rate 2x slower"],
          ["Pickpocket", "Takes the last item someone picked up when you knock them down"],
          ["Sixth Sense", "Reveals every monster through walls for 5 seconds after a monster hits you"],
          ["Overcharge", "Lets defibrillators you pick up revive twice instead of once"],
          ["Detective", "Shows how long ago an empty blood stand was drunk when you look at it"],
          ["Hyperaware", "Highlights a nearby infected player through walls for a few seconds when they transform into the monster"],
          ["Handyman", "Starts every match with 5 extra bullets"],
          ["Trapper", "Starts every match with a stun trap, and holds 1 at most"],
          ["Shed Skin (Infected)", "Lets you hold F as the monster to turn back human anytime. You lose all your blood, so you have to drink it all again to transform"],
        ],
      },
    },
    {
      judul: t("Monster yang diketahui", "Known monsters"),
      ket: t("Dari pengumuman resmi dan channel tips. Umbra dan Stalker hanya disebut pemain, jadi kemampuannya belum pasti.", "From the official announcements and the tips channel. Umbra and Stalker are only mentioned by players, so their abilities are not confirmed."),
      kolom: { id: ["Monster", "Yang diketahui", "Sumber"], en: ["Monster", "What is known", "Source"] },
      data: {
        id: [
          ["Deadeye", "Monster penembak jitu. Ia mengisi tembakan, lalu menembak lurus menembus dinding. Laser muncul lebih dulu sebagai peringatan", "Resmi"],
          ["Mimicry", "Bisa membuat dan mengendalikan klon. Developer menyebutnya kemampuan favoritnya, dan yang paling kuat saat itu", "Resmi"],
          ["Snowman", "Kemampuannya melukai sekaligus memperlambat target. Hitbox-nya diperbaiki 21 Desember", "Resmi dan pemain"],
          ["Umbra", "Dipuji pemain sebagai infected yang bagus, tanpa penjelasan kemampuannya", "Pemain"],
          ["Stalker", "Bisa melompati tangga, jadi berputar di tangga tidak menahannya", "Pemain"],
        ],
        en: [
          ["Deadeye", "A sniper monster. He charges his shot, then fires it straight through the walls. A laser shows first as a warning", "Official"],
          ["Mimicry", "Can create and control clones. The developer called it a favourite ability, and the strongest at the time", "Official"],
          ["Snowman", "Its ability damages and slows the target. Its hitboxes were fixed on 21 December", "Official and players"],
          ["Umbra", "Praised by players as a strong infected, with no details on what it does", "Players"],
          ["Stalker", "Can jump over the stairs, so circling them does not hold it back", "Players"],
        ],
      },
    },
  ],
  angka: [
    {
      judul: t("Tugas tiap peran", "What each role does"),
      ket: t("Dari deskripsi resmi gamenya.", "From the official game description."),
      baris: [
        { nama: "Innocent", id: "Perbaiki breaker box, tarik exit lever, dan keluar lewat gerbang sebelum waktu habis. Hidupkan yang jatuh dengan defibrillator.", en: "Fix the breaker boxes, pull the exit levers and make it through the gates before time runs out. Bring the fallen back with a defibrillator." },
        { nama: "Vote", id: "Tembak pemain yang sudah jatuh untuk mengeluarkannya. Pastikan orangnya benar.", en: "Shoot a downed player to vote them out. Make sure you picked the right one." },
        { nama: "Infected", id: "Membaur, berbohong, pilih waktu yang tepat, lalu berubah. Minum darah di map untuk bisa berubah.", en: "Blend in, lie, pick your moment, then transform. You drink the blood found on the map to be able to change." },
        { nama: t("Suara saat gelap", "Voices in the dark"), id: "Saat lampu padam semua suara terdengar sama, jadi tidak ada yang tahu siapa yang bicara.", en: "When the lights are out every voice sounds the same, so nobody knows who is talking." },
      ],
    },
    {
      judul: t("Kegunaan item", "What the items do"),
      ket: t("Dirangkum dari tips pemain di Discord resminya, 13 sampai 21 Desember. Ini pengalaman pemain, bukan catatan resmi.", "Summarised from player tips on the official Discord, 13 to 21 December. These are player experiences, not official notes."),
      baris: [
        { nama: t("Kamera", "Camera"), id: "Infected yang terkena kilatnya tidak bisa menyerang sebentar. Bisa dipakai 2 kali. Infected menangkalnya dengan membalikkan badan.", en: "An infected hit by the flash cannot attack for a moment. It has 2 uses. Infected counter it by turning around." },
        { nama: "Stun trap", id: "Menahan monster yang mengejar, tapi butuh waktu untuk dipasang.", en: "Holds back a monster that chases you, but takes a while to set up." },
        { nama: "Tracker", id: "Pasang di pemain yang kamu curigai atau di blood bag. Kalau darahnya diambil, kamu diberi tahu dan lokasinya ditandai.", en: "Put it on a player you suspect or on a blood bag. If the blood is taken, you are told and the location is marked." },
        { nama: "Scanner", id: "Memastikan seseorang infected atau bukan. Cukup dekat saat mulai, sesudahnya boleh menjauh.", en: "Confirms whether someone is infected. You only need to be close when you start, and can walk away afterwards." },
        { nama: "Syringe", id: "Membunuh satu orang langsung. Pemain menyarankan menyimpannya sampai kamu yakin.", en: "Kills one person outright. Players suggest keeping it until you are sure." },
        { nama: "Defibrillator", id: "Menghidupkan pemain yang jatuh. Karena itu infected sering memborongnya.", en: "Revives a downed player. That is why infected often hoard them." },
      ],
    },
    {
      judul: t("Tips sebagai Innocent", "Tips as Innocent"),
      ket: t("Pendapat pemain di channel tips Discord resminya.", "Player opinions from the tips channel of the official Discord."),
      baris: [
        { nama: t("Pakai Detective", "Use Detective"), id: "Blood stand yang diminum kurang dari 6 detik lalu, dan cuma ada satu orang di dekatnya? Hampir pasti dia infected-nya.", en: "A blood stand drunk under 6 seconds ago, with only one person nearby? That is almost surely the infected." },
        { nama: t("Pancing dengan scan", "Bait with a scan"), id: "Dekati orang yang kamu curigai dan diam seolah sedang scan. Infected biasanya kabur.", en: "Walk up to a suspect and stand still as if you were scanning. The infected usually runs." },
        { nama: t("Jatuhkan dulu", "Knock down first"), id: "Tembak jatuh orangnya sebelum scan, supaya tidak kabur di tengah jalan.", en: "Knock the person down before you scan, so they cannot run away halfway through." },
        { nama: t("Tahan monster", "Slow the monster"), id: "Menembak monster tiap 3 detik membuatnya terus melambat. Meja juga bisa dipakai untuk berputar.", en: "Shooting the monster every 3 seconds keeps it slowed. You can also circle around a table." },
        { nama: t("Saat dicengkeram", "When grabbed"), id: "Kamu masih bisa menembak untuk lepas.", en: "You can still shoot to get free." },
        { nama: t("Tinggal kamu sendiri", "Last one standing"), id: "Pakai kamera ke infected tepat sebelum keluar. Kalau terkena serangan, hitungan keluarmu mulai dari awal.", en: "Use the camera on the infected right before you escape. If you get hit, your escape timer starts over." },
        { nama: t("Jalan lebih cepat", "Walk faster"), id: "Membawa item di tangan sedikit memperlambatmu. Simpan dulu saat kabur.", en: "Holding an item slows you down a little. Put it away when you run." },
      ],
    },
    {
      judul: t("Tips sebagai Infected", "Tips as Infected"),
      ket: t("Pendapat pemain di channel tips Discord resminya.", "Player opinions from the tips channel of the official Discord."),
      baris: [
        { nama: t("Fase 1", "Phase 1"), id: "Main tenang. Ikut rombongan, minum darah saat tidak ada yang melihat, lalu susul lagi.", en: "Stay calm. Follow a group, drink blood when nobody is looking, then catch up." },
        { nama: t("Saat lampu padam", "During lights out"), id: "Darah yang kamu minum hanya 1/2-nya, tapi tidak ada yang bisa melacaknya ke kamu.", en: "You only get 1/2 as much blood, but nobody can trace it back to you." },
        { nama: t("Fase 2", "Phase 2"), id: "Rebut scanner, atau atur siapa yang di-scan. Di sini kamu bisa lebih agresif.", en: "Grab the scanner, or control who gets scanned. You can be more aggressive here." },
        { nama: "Defibrillator", id: "Ambil sebanyak mungkin supaya tidak ada yang dihidupkan lagi. Tapi kalau ketahuan memborong, kamu jadi tersangka.", en: "Take as many as you can so nobody gets revived. If people notice you hoarding them, you become a suspect." },
        { nama: t("Mode 2 infected", "2 infected mode"), id: "Jangan terus menempel ke temanmu, karena kalian berdua jadi mencurigakan. Cukup satu yang berubah, yang lain membantu dengan pistol.", en: "Do not stick to your teammate, since it makes you both look suspicious. Only one should transform while the other helps with the gun." },
        { nama: t("Perk yang membocorkan", "Perks that give you away"), id: "Kalau memakai Aim Assist, pakai di kedua peran. Kalau hanya di satu peran, orang bisa menebak peranmu.", en: "If you use Aim Assist, use it in both roles. Using it in only one lets people guess your role." },
      ],
    },
    {
      judul: t("Hadiah AFK", "AFK rewards"),
      ket: t("Satu hadiah gratis tiap 30 menit AFK. Peluangnya dari gambar update resmi 17 Desember, dan mungkin tidak memuat semua hadiah.", "One free prize for every 30 minutes AFK. The odds come from the official update image of 17 December and may not cover every prize."),
      baris: [
        { nama: "500 Coins", id: "47%", en: "47%" },
        { nama: t("1 Case (Containment atau Daydream)", "1 Case (Containment or Daydream)"), id: "30%", en: "30%" },
        { nama: "Legendary skin: Vampire", id: "1%", en: "1%" },
        { nama: "Mythic skin: Pumpkin King", id: "0,2%", en: "0.2%" },
      ],
    },
  ],
  lain: [
    {
      soal: "kode",
      id: ["Di mana memasukkan kode Deceive?", "Buka Shop di dalam game, lalu bagian Codes. Tempel kodenya persis, termasuk huruf besar dan kecilnya."],
      en: ["Where do I enter Deceive codes?", "Open the Shop in the game, then the Codes section. Paste the code exactly, including upper and lower case."],
    },
    {
      soal: "kode",
      id: ["Di mana kode baru diumumkan?", "Di channel codes Discord resminya. Sebagian juga ditulis di deskripsi gamenya di Roblox."],
      en: ["Where are new codes posted?", "In the codes channel of the official Discord. Some are also listed in the game description on Roblox."],
    },
    {
      id: ["Apakah DECEIVE OG masih ada?", "Tidak. DECEIVE OG adalah game pengganti sementara, 12 sampai 16 Desember 2026, saat game utamanya tidak bisa dipakai developernya. Sekarang semuanya kembali ke Deceive."],
      en: ["Is DECEIVE OG still around?", "No. DECEIVE OG was a temporary replacement from 12 to 16 December 2026, while the developer had no access to the main game. Everything is back in Deceive now."],
    },
    {
      id: ["Berapa umur minimal untuk main?", "13 tahun. Batasnya diturunkan dari 16 tahun pada 30 November 2026."],
      en: ["What is the minimum age to play?", "13. The limit was lowered from 16 on 30 November 2026."],
    },
  ],
  gambar: [],
  sumberUpdate: {
    url: "https://discord.gg/8FtJNAtJqA",
    id: ["Dirangkum dari pengumuman di", "Discord resmi Deceive"],
    en: ["Summarised from the announcements on the", "official Deceive Discord"],
  },
  update: [
    { waktu: "2026-12-21T00:23:41Z", kode: [],
      id: ["Perbaikan Snowman", "Hitbox Snowman lebih baik, jadi serangannya sekarang benar-benar kena."],
      en: ["Snowman fixes", "Snowman has better hitboxes, so its attacks now actually land."] },
    { waktu: "2026-12-20T19:04:25Z", kode: ["3MDECEIVE"],
      id: ["Kode 3MDECEIVE", "Kode baru di channel codes. Developernya tidak menyebut hadiahnya."],
      en: ["Code 3MDECEIVE", "A new code in the codes channel. The developer did not name the reward."] },
    { waktu: "2026-12-17T18:21:01Z", kode: ["COMMUNITY"],
      id: ["Kode COMMUNITY", "Dirilis sehari setelah game utamanya dibuka lagi. Hadiahnya tidak disebut."],
      en: ["Code COMMUNITY", "Released a day after the main game reopened. The reward was not named."] },
    { waktu: "2026-12-17T00:47:36Z", besar: true, kode: [],
      id: ["Deadeye, shotgun, dan hadiah AFK", "Monster penembak jitu yang menembak menembus dinding. Update ini lebih dulu tampil di DECEIVE OG pada 14 Desember."],
      en: ["Deadeye, shotgun and AFK rewards", "A sniper monster that fires straight through walls. The update first appeared in DECEIVE OG on 14 December."],
      gambar: gbr("deadeye", "Gambar resmi Deceive: monster Deadeye di dalam tabung kaca merah dengan papan nama DEADEYE", "Official Deceive image: the Deadeye monster inside a red glass tube with a DEADEYE name plate"),
      rincian: {
        id: ["Deadeye: laser muncul dulu, tembakannya menyusul", "Senjata: shotgun", "AFK: hadiah gratis tiap 30 menit", "Balance: penyesuaian monster"],
        en: ["Deadeye: the laser shows first, the shot comes next", "Weapon: shotgun", "AFK: a free prize every 30 minutes", "Balance: monster adjustments"],
      } },
    { waktu: "2026-12-16T20:03:37Z", besar: true, kode: [],
      id: ["Deceive yang asli dibuka lagi", "Game utamanya kembali setelah lima hari tidak bisa diurus developernya. Data dari DECEIVE OG diusahakan digabung, dan itu butuh waktu."],
      en: ["The original Deceive is back", "The main game returned after five days out of the developer's hands. The team is working on merging data from DECEIVE OG, which takes time."] },
    { waktu: "2026-12-12T12:40:03Z", kode: [],
      id: ["Mode 2 impostor dan skin monster", "Dirilis di DECEIVE OG, game pengganti sementara, bersama challenge FIGHT THE HACKER."],
      en: ["2 impostor mode and monster skins", "Released in DECEIVE OG, the temporary replacement, along with the FIGHT THE HACKER challenges."] },
    { waktu: "2026-12-09T23:04:19Z", besar: true, kode: [],
      id: ["Map baru: penjara", "Blok sel, halaman berpagar, dan lobi besar. Pemain menyebutnya Prison Break."],
      en: ["New map: the prison", "Cell blocks, a fenced yard and a large lobby. Players call it Prison Break."],
      gambar: gbr("penjara", "Gambar resmi Deceive: blok sel di map penjara, dengan mesin di tengah ruangan", "Official Deceive image: the cell block of the prison map, with a machine in the middle of the room") },
    { waktu: "2026-12-08T09:46:02Z", kode: [],
      id: ["Mimicry kembali", "Monster ini bisa membuat dan mengendalikan klon. Developer menyebutnya yang paling kuat saat itu."],
      en: ["Mimicry returns", "This monster can create and control clones. The developer called it the strongest one at the time."],
      gambar: gbr("mimicry", "Gambar resmi Deceive: Mimicry yang berwarna-warni duduk di atas tabung monster", "Official Deceive image: the colourful Mimicry sitting on top of a monster tube") },
    { waktu: "2026-12-06T23:09:06Z", kode: [],
      id: ["Update 6 Desember", "Dirilis tanpa map baru, yang waktu itu belum selesai. Developernya mengingatkan masih mungkin ada bug."],
      en: ["6 December update", "Released without the new map, which was not finished yet. The developer warned there could be bugs."] },
    { waktu: "2026-12-03T02:49:09Z", besar: true, kode: ["Christmas2026"],
      id: ["Update Natal", "Kodenya memberi 5 Christmas cases. Gambar pertama map penjara juga dibagikan hari itu."],
      en: ["Christmas update", "The code gives 5 Christmas cases. The first picture of the prison map was shared that day too."],
      gambar: gbr("lobi", "Gambar resmi Deceive: lobi map penjara saat masih dibuat, dengan meja resepsionis bundar dan lampu gantung", "Official Deceive image: the prison map lobby while it was being built, with a round reception desk and a chandelier") },
    { waktu: "2026-12-02T17:34:32Z", kode: ["BETA", "DECEIVE"],
      id: ["Dua kode pertama", "BETA dan DECEIVE ditukar di Shop, bagian Codes. Keduanya juga tercantum di deskripsi gamenya."],
      en: ["The first two codes", "Redeem BETA and DECEIVE in the Shop, under Codes. Both are listed in the game description too."] },
    { waktu: "2026-11-30T16:56:17Z", kode: [],
      id: ["Batas umur jadi 13+", "Sebelumnya game ini hanya untuk 16+."],
      en: ["Age limit now 13+", "The game used to be limited to 16+."] },
  ],
};
