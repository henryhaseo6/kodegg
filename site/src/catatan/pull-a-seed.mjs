// Catatan KodeGG untuk Pull a Seed (Roblox, Grows Underground). Bahan: deskripsi resminya di Roblox (versi 25 dan 27 Des 2026)
// dan empat event resminya di Roblox (12, 19, 26 Des 2026, dan 2 Jan 2027), dibaca 28 Des 2026. Discord resminya belum ditemukan.
//
// Catatannya tampil di halaman kode saja, tanpa halaman Update dan Panduan sendiri. LUCKY disebut "Old code" di deskripsi sejak
// 27 Des, tapi developer tak menulis bahwa kodenya mati, jadi di sini juga tidak. Tak ada yang diuji di dalam game.
const t = (id, en) => ({ id, en });

export default {
  diperbarui: "2026-12-28T07:05:00Z",
  ringkas: t(
    "Pull a Seed adalah game simulator di Roblox dari Grows Underground. Tanam benih misterius, biarkan tumbuh, lalu tarik untuk melihat hasilnya. Makin lama tumbuh, makin besar keberuntunganmu, sampai x10.000 Luck. Gamenya dibuat 3 Desember 2026.",
    "Pull a Seed is a simulator game on Roblox by Grows Underground. Plant a mystery seed, let it grow, then pull it out to see what you got. The longer it grows, the luckier you get, up to x10,000 Luck. The game was created on 3 December 2026.",
  ),
  ejaan: [{ kode: "PULL", id: "empat huruf, semuanya kapital", en: "four letters, all capitals" }],
  ditolak: t(
    "Pastikan kodenya PULL, bukan LUCKY. Sejak 27 Desember 2026 developer menulis LUCKY sebagai kode lama, jadi LUCKY mungkin sudah ditolak. Kalau tombol kodenya belum muncul, selesaikan dulu tutorial di awal game.",
    "Make sure you are using PULL, not LUCKY. Since 27 December 2026 the developer has listed LUCKY as the old code, so LUCKY may be rejected. If you cannot see the code button yet, finish the tutorial at the start of the game first.",
  ),
  angka: [
    {
      judul: t("Cara dapat tanaman yang lebih langka", "How to pull rarer plants"),
      ket: t("Dari deskripsi resmi gamenya, 27 Desember 2026.", "From the official game description, 27 December 2026."),
      baris: [
        { nama: t("Biarkan tumbuh lama", "Let it grow longer"), id: "Luck naik selama benih tumbuh, paling tinggi x10.000. Jangan buru-buru menariknya kalau mengejar yang langka.", en: "Luck rises while the seed grows, up to x10,000. Do not pull it early if you want something rare." },
        { nama: t("Siram benihnya", "Water the seed"), id: "Benih yang disiram tumbuh 5x lebih cepat.", en: "A watered seed grows 5x faster." },
        { nama: "Index", id: "Lengkapi Index untuk bonus permanen +10% Luck.", en: "Fill the Index for a permanent +10% Luck." },
        { nama: t("Saat kamu offline", "While you are offline"), id: "Benih tetap tumbuh dan tetap mengumpulkan Luck, jadi tanam sebelum keluar dari game.", en: "Seeds keep growing and keep earning Luck, so plant before you leave the game." },
      ],
    },
    {
      judul: t("Tanah, rarity, dan mutation", "Soil, rarities and mutations"),
      ket: t("Dari deskripsi resmi gamenya, 27 Desember 2026.", "From the official game description, 27 December 2026."),
      baris: [
        { nama: t("Lapisan tanah", "Soil layers"), id: "Ada 12 lapisan, dari Topsoil sampai Diamond Core. Tiap lapisan punya tanaman sendiri.", en: "There are 12 layers, from Topsoil down to the Diamond Core. Each layer has its own plants." },
        { nama: "Rarity", id: "Ada 7 tingkat, dari Common sampai Secret.", en: "There are 7 tiers, from Common to Secret." },
        { nama: t("Mutation dari cuaca", "Weather mutations"), id: "Event cuaca bisa memberi tanamanmu mutation yang melipatgandakan nilainya.", en: "Weather events can give your plants mutations that multiply their value." },
        { nama: t("Simpan atau jual", "Keep or sell"), id: "Tanaman terbaik yang disimpan terus menghasilkan uang. Sisanya bisa dijual untuk membeli benih yang lebih bagus.", en: "The best plants earn cash for as long as you keep them. Sell the rest to buy better seeds." },
      ],
    },
  ],
  lain: [
    {
      id: ["Kapan kode berikutnya keluar", "Developer menulis kode berikutnya keluar saat gamenya mencapai 5.000 like. Kode PULL muncul sesudah target sebelumnya, 1.000 like."],
      en: ["When the next code comes out", "The developer says the next code comes at 5,000 likes. PULL followed the previous target of 1,000 likes."],
    },
  ],
  gambar: [],
  sumberUpdate: {
    url: "https://www.roblox.com/games/102393510184784/Pull-a-Seed",
    id: ["Dirangkum dari deskripsi dan event resmi di", "halaman Roblox Pull a Seed"],
    en: ["Summarised from the official description and events on the", "Pull a Seed Roblox page"],
  },
  update: [
    { waktu: "2026-12-27T14:37:00Z", kode: ["PULL"],
      id: ["Kode PULL untuk satu Lucky Pull", "Menggantikan LUCKY di deskripsi gamenya. Target kode berikutnya 5.000 like."],
      en: ["The code PULL for a Lucky Pull", "It replaced LUCKY in the game description. The next code is set for 5,000 likes."] },
    { waktu: "2026-12-26T15:30:00Z", besar: true, kode: [],
      id: ["Update 2 dan Admin Abuse", "Update datang bersama event Admin Abuse selama 30 menit. Developer tidak menulis isi updatenya di halaman event."],
      en: ["Update 2 and Admin Abuse", "The update came with a 30-minute Admin Abuse event. The developer did not list its contents on the event page."] },
    { waktu: "2026-12-19T16:30:00Z", besar: true, kode: [],
      id: ["Update 1: Natal dan Admin Abuse", "Event bertema Natal yang disebut developer sebagai update besar pertama mereka."],
      en: ["Update 1: Christmas and Admin Abuse", "A Christmas-themed event that the developer called their first big update."] },
  ],
};
