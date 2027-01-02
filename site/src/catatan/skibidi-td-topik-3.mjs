// Halaman topik Skibidi Tower Defense: event Tahun Baru 2027. Rute pemula dan unit ada di skibidi-td-topik-2.mjs.
// Bahan: jendela event dan kartu unit di dalam game (1 dan 2 Jan 2027), catatan HERBERT'S VISION 0.2, event resmi di Roblox, dan jawaban pemain.
// Event-nya selesai 8 Jan 2027 18:00 UTC (`selesai` di skibidi-td-topik.mjs memindahkannya ke arsip).
// Belum diketahui: Fireworks dari chapter dan kesulitan selain Brutal, serta isi lengkap dan peluang persis New Year Crate (sebagian tertutup tooltip).
import { g, ik } from "./skibidi-td-topik-2.mjs";
const n = (id, en) => ({ id, en });

export const tahunBaru = {
  judul: n("Event Tahun Baru dan resep Firecracker Cameraman", "The New Year event and the Firecracker Cameraman recipe"),
  ket: n(
    "Dari layar di dalam game sesudah update 1 Januari 2027, catatan resminya, dan jawaban pemain. Hitungan kami diberi tanda.",
    "From in-game screens after the 1 January 2027 update, the official notes and player answers. Our own calculations are marked.",
  ),
  baris: [
    { nama: n("Yang dikerjakan sebelum event selesai", "What to do before the event ends"),
      id: "Event-nya berjalan sampai 8 Januari pukul 18:00 UTC menurut jadwal resminya di Roblox. Di Indonesia itu dini hari tanggal 9.",
      en: "The event runs until 8 January, 18:00 UTC, according to its official Roblox schedule. In Indonesia that is the early morning of the 9th.",
      langkah: {
        id: ["Menangkan 5 pertandingan, karena kode baru bisa ditukar sesudahnya.", "Tukar HAPPY2027 (500 Fireworks) dan SORRYFORTHENERFS (1.000 Fireworks). Bersama-sama itu cukup untuk 3 crate.", "Buka jendela New Year Event di lobby. Tab-nya Crate, Fireworks, dan Recipes.", "Putuskan targetmu: unit dari crate, atau Firecracker Cameraman dari resep. Yang kedua butuh jauh lebih banyak waktu.", "Habiskan semua Fireworks sebelum event selesai. Belum ada kabar apakah saldonya bisa dipakai lagi nanti."],
        en: ["Win 5 matches, because codes only work after that.", "Redeem HAPPY2027 (500 Fireworks) and SORRYFORTHENERFS (1,000 Fireworks). Together they pay for 3 crates.", "Open the New Year Event window in the lobby. Its tabs are Crate, Fireworks and Recipes.", "Choose your goal: units from the crate, or Firecracker Cameraman from the recipe. The second takes far more time.", "Spend all your Fireworks before the event ends. There is no word on whether leftovers can be used later."],
      },
      foto: [g("new-year-window", "Jendela New Year Event dengan resep Firecracker Cameraman", "The New Year Event window with the Firecracker Cameraman recipe")] },
    { nama: n("Cara mendapat Fireworks dan bahannya", "How to get Fireworks and materials"), kelas: "beginner",
      id: "Main Endurance di Brutal kalau kamu bisa menang. Hanya Endurance yang memberi ketiga bahannya, dan layar event-nya menulis \"Brutal gives the most!\".",
      en: "Play Endurance on Brutal if you can win it. Only Endurance pays all three, and the event screen says \"Brutal gives the most!\".",
      ikonButir: [[ik("Fireworks")], [ik("Gunpowder")], [ik("Wrappers")]],
      butir: {
        id: ["Fireworks: dari menang di chapter dan Endurance. Endurance Brutal memberi 250, kata beberapa pemain.", "Gunpowder: hanya dari menang di Endurance. Seorang pemain mendapat 12 sampai 18 tiap pertandingan.", "Wrapper: juga hanya dari Endurance, 18 sampai 22 tiap pertandingan menurut pemain yang sama."],
        en: ["Fireworks: from winning chapters and Endurance. Endurance Brutal pays 250, several players say.", "Gunpowder: only from winning Endurance. One player gets 12 to 18 per match.", "Wrappers: also only from Endurance, 18 to 22 per match according to the same player."],
      },
      foto: [g("firecracker-craft", "Resep satu Firecracker dan asal tiap bahan", "The recipe for one Firecracker and where each material comes from")] },
    { nama: n("Mode yang tidak memberi Fireworks", "Modes that pay no Fireworks"),
      id: "Jangan farming event ini di Doomsday atau Endless. Beberapa pemain melaporkan tidak mendapat Fireworks di Doomsday, dan seorang pemain bilang hal yang sama tentang Endless.",
      en: "Don't farm this event in Doomsday or Endless. Several players report getting no Fireworks in Doomsday, and one player says the same about Endless." },
    { nama: "New Year Crate",
      id: "Satu crate berharga 500 Fireworks, jadi dua kemenangan Endurance Brutal. Tersedia tombol untuk membuka 1, 3, atau 9 sekaligus.",
      en: "One crate costs 500 Fireworks, so two Endurance Brutal wins. There are buttons for opening 1, 3 or 9 at once.",
      ikonButir: [[ik("Starflare Titan Speakerman")], [ik("Firework Chief Scientist Cameraman")], [ik("Jubilee TV Woman")]],
      butir: {
        id: ["Starflare Titan Speakerman (Godly): peluang yang tertulis antara 0,1% dan 0,2%. Digit berikutnya tertutup di screenshot yang kami punya.", "Firework Chief Scientist Cameraman (Mythic): sekitar 9,7%.", "Jubilee TV Woman: peluangnya tidak terlihat. Seorang pemain menyebutnya unit awal yang bagus."],
        en: ["Starflare Titan Speakerman (Godly): the listed chance is between 0.1% and 0.2%. The next digit is covered in the screenshot we have.", "Firework Chief Scientist Cameraman (Mythic): about 9.7%.", "Jubilee TV Woman: her chance is not visible. One player calls her a good starter unit."],
      } },
    { nama: n("Perlukah mengejar Starflare?", "Should you chase Starflare?"),
      id: "Tidak, kecuali kamu menikmati grind-nya. Dengan peluang itu, rata-rata butuh 500 sampai 1.000 crate, atau 1.000 sampai 2.000 kemenangan Endurance Brutal menurut hitungan kami. Firework Chief jauh lebih realistis: rata-rata sekitar 10 crate.",
      en: "No, unless you enjoy the grind. At those odds the average is 500 to 1,000 crates, or 1,000 to 2,000 Endurance Brutal wins by our calculation. Firework Chief is far more realistic: about 10 crates on average." },
    { nama: "Starflare Titan Speakerman", kelas: "units",
      id: "Godly dengan 100K DPS saat penuh. Serangannya lambat tapi memakai splash, jadi pasang di tempat musuh berkerumun.",
      en: "A Godly with 100K DPS at full upgrade. He attacks slowly but with splash, so place him where enemies bunch up.",
      butir: {
        id: ["DPS 2.000 sampai 100K, range 40 sampai 68, splash 4 sampai 8.", "Sound Surprise: peluang kecil untuk ledakan 1,5x damage yang memberi stun 2 detik dan memperlambat 10%.", "Disco Wave: laser yang memberi damage sebesar damage-nya saat itu, tiap detik selama 5 detik. Simpan untuk boss.", "Pada 2 Januari baru ada sekitar 100 di seluruh game."],
        en: ["2,000 to 100K DPS, range 40 to 68, splash 4 to 8.", "Sound Surprise: a low chance of a shockwave for 1.5x damage that stuns for 2 seconds and slows by 10%.", "Disco Wave: a laser that deals his current damage every second for 5 seconds. Save it for a boss.", "On 2 January only about 100 existed in the whole game."],
      },
      foto: [g("starflare-stats", "Tooltip Starflare Titan Speakerman", "Starflare Titan Speakerman's tooltip")] },
    { nama: "Firework Chief Scientist Cameraman", kelas: "units",
      id: "Farm dan booster dalam satu slot, tapi lebih lemah daripada Chief Scientist Cameraman yang biasa: pendapatan farm lain naik sampai 1,5x, bukan 2x.",
      en: "A farm and a booster in one slot, but weaker than the normal Chief Scientist Cameraman: other farms earn up to 1.5x, not 2x.",
      butir: {
        id: ["Menghasilkan $350 sampai $1.000, range 25 sampai 40.", "New Year Spirit: unit di dekatnya mendapat range +5% dan cooldown -10%. Dua kali lipat untuk unit Tahun Baru dan unit yang rarity-nya sama atau lebih rendah.", "Research Fireworks: menaikkan atau menurunkan satu stat unit di dekatnya sebesar 10% selama 20 detik. Efeknya acak, jadi bisa merugikan."],
        en: ["Earns $350 to $1,000, range 25 to 40.", "New Year Spirit: nearby units get +5% range and -10% cooldown. That doubles for New Year units and for units of the same or a lower rarity.", "Research Fireworks: raises or lowers one stat of a nearby unit by 10% for 20 seconds. It is random, so it can hurt you."],
      },
      foto: [g("firework-chief-stats", "Tooltip Firework Chief Scientist Cameraman", "Firework Chief Scientist Cameraman's tooltip")] },
    { nama: n("Resep Firecracker Cameraman", "The Firecracker Cameraman recipe"),
      id: "Tertulis \"Limited recipe\" di jendela event, jadi buat sebelum event selesai. Semua ini dibutuhkan:",
      en: "The event window calls it a \"Limited recipe\", so craft him before the event ends. You need all of this:",
      ikonButir: [[ik("2025 Firework Master Cameraman")], [ik("Camera")], [ik("Firecracker")], [ik("Gunpowder")], [ik("Wrappers")]],
      butir: {
        id: ["1 unit 2025 Firework Master Cameraman di level 25. Unit ini habis terpakai.", "100 kamera. Gambarnya mirip dengan yang dipakai untuk G-Toilet 5.0, dan dua pemain menyebut Cyber City sebagai tempat mencarinya.", "100 Firecracker. Satu Firecracker dibuat dari 10 Gunpowder dan 15 Wrapper.", "200 Gunpowder di luar yang dipakai untuk Firecracker.", "250 Wrapper, juga di luar yang untuk Firecracker."],
        en: ["1 unit of 2025 Firework Master Cameraman at level 25. He is used up.", "100 cameras. They look like the ones for G-Toilet 5.0, and two players name Cyber City as the place to find them.", "100 Firecrackers. One Firecracker takes 10 Gunpowder and 15 Wrappers.", "200 Gunpowder on top of what goes into the Firecrackers.", "250 Wrappers, also on top of the Firecrackers."],
      } },
    { nama: n("Berapa lama membuatnya?", "How long does he take?"),
      id: "Sekitar 80 sampai 100 kemenangan Endurance Brutal hanya untuk Gunpowder dan Wrapper, menurut hitungan kami dari angka drop di atas. Seorang pemain memperkirakan 16 sampai 18 jam bermain.",
      en: "About 80 to 100 Endurance Brutal wins for the Gunpowder and Wrappers alone, by our calculation from the drop numbers above. One player estimates 16 to 18 hours of play.",
      ikonButir: [[ik("Gunpowder")], [ik("Wrappers")], [ik("Camera")]],
      butir: {
        id: ["Total Gunpowder: 1.200.", "Total Wrapper: 1.750. Biasanya ini yang terakhir penuh.", "Kamera dicari terpisah. Seorang pemain menulis bahwa 100 kamera terlalu berat, jadi cek dulu jumlah yang kamu punya."],
        en: ["Total Gunpowder: 1,200.", "Total Wrappers: 1,750. These usually fill up last.", "Cameras are a separate hunt. One player writes that 100 of them is too much, so check how many you have first."],
      } },
    { nama: n("Apakah Firecracker Cameraman sepadan?", "Is Firecracker Cameraman worth it?"), kelas: "units",
      id: "Untuk kebanyakan pemain tidak. DPS-nya dua kali lipat unit asalnya, tapi kamu kehilangan stun, sedikit range, dan unit level 25-mu.",
      en: "For most players, no. He has twice the DPS of the unit you give up, but you lose the stun, a little range and your level 25 unit.",
      ikonButir: [[ik("Firecracker Cameraman")], [ik("2025 Firework Master Cameraman")], [], []],
      butir: {
        id: ["Firecracker Cameraman: 20.000 DPS, range 60, splash 8, tanpa stun. Harga pasangnya $750 menurut hitungan kami, dari harga $2.250 yang terlihat dengan trait Grandmaster.", "2025 Firework Master Cameraman: 10.000 DPS, range 70, splash 10, dengan stun sampai 0,5 detik. Harga pasangnya $400.", "Keduanya dibatasi 5 per pertandingan, kata pemain.", "Trait unit asalnya tidak ikut pindah, kata seorang penguji. Jangan pakai unit dengan Grandmaster atau Master."],
        en: ["Firecracker Cameraman: 20,000 DPS, range 60, splash 8, no stun. He costs $750 to place by our calculation, based on the $2,250 shown with the Grandmaster trait.", "2025 Firework Master Cameraman: 10,000 DPS, range 70, splash 10, with a stun of up to 0.5 seconds. He costs $400 to place.", "Both are limited to 5 per match, players say.", "The old unit's trait does not carry over, says one tester. Don't use one with Grandmaster or Master."],
      },
      foto: [g("firecracker-stats", "Tooltip Firecracker Cameraman", "Firecracker Cameraman's tooltip")] },
    { nama: n("Tim untuk Endurance Brutal", "A team for Endurance Brutal"), kelas: "beginner",
      id: "Mode ini berisi 50 wave, dan uang awalmu cuma $2K menurut beberapa pemain. Seorang penguji menang sesudah patch dengan lima unit ini:",
      en: "The mode has 50 waves, and several players say you start with only $2K. One tester won it after the patch with these five units:",
      pajang: [ik("Icethrower"), ik("Astro Upgraded Titan Cameraman"), ik("Upgraded Cinema Titan"), ik("Reindeer Speakerman")],
      butir: {
        id: ["Buka dengan Icethrower, karena paling murah. Punya penguji itu tanpa trait.", "Astro Upgraded Titan Cameraman dan Upgraded Cinema Titan memakai Prime III. Dari statistiknya, keduanya sumber damage utama tim ini.", "Satu Scientist Cameraman untuk uang, satu Reindeer Speakerman untuk menaikkan damage.", "Kemenangan di screenshot pemain lain butuh sekitar 8 sampai 11 menit."],
        en: ["Open with Icethrower, because he is the cheapest. The tester's had no trait.", "Astro Upgraded Titan Cameraman and Upgraded Cinema Titan use Prime III. Going by their stats, they are this team's main damage.", "One Scientist Cameraman for money, one Reindeer Speakerman to raise damage.", "Wins in other players' screenshots took about 8 to 11 minutes."],
      } },
    { nama: "Redux Crate",
      id: "Crate ini bukan bagian dari event gratisnya dan hanya dibuka dengan Robux. Lewati saja. Sebagian besar isinya coin dan gem, yang juga kamu dapat dari bermain.",
      en: "This crate is not part of the free event and only opens with Robux. Skip it. Most of what it holds is coins and gems, which you also get by playing." },
  ],
};
