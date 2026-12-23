// Catatan KodeGG untuk Kingshot (Century Games). Bahan: deskripsi dan catatan versi 1.15.22 di App Store (rilis 21 Des 2026), serta
// Gift Code Center resminya (ks-giftcode.centurygame.com), semuanya dibaca 23 Des 2026. Versi Indonesianya tidak ada di App Store ID,
// jadi nama fitur, event, dan item dibiarkan dalam bahasa Inggris.
//
// Bahannya baru satu versi, jadi catatan ini tampil di halaman kode saja, tanpa halaman Update dan Panduan. Kode dari Kingshot Redeem
// JANGAN disebut di sini: syarat izinnya tautan kredit di samping tiap kode, dan itu cuma dipasang di daftar kodenya.
const t = (id, en) => ({ id, en });

export default {
  diperbarui: "2026-12-23T11:42:00Z",
  ringkas: t(
    "Kingshot adalah game strategi bertahan hidup bertema abad pertengahan dari Century Games, pembuat Whiteout Survival. Kamu jadi governor yang membangun kota, membagi tugas penduduk, mengumpulkan hero, lalu berebut takhta bersama Alliance. Kodenya bisa ditukar di situs resmi tanpa login, cukup dengan Player ID dan Kingdom.",
    "Kingshot is a medieval survival strategy game from Century Games, the maker of Whiteout Survival. You are a governor who builds a town, assigns jobs to survivors, recruits heroes and fights for the throne with an Alliance. Codes can be redeemed on the official site without logging in, using your Player ID and Kingdom.",
  ),
  ejaan: [],
  ditolak: t(
    "Salin kodenya persis, termasuk huruf besarnya. Di situs resmi, periksa juga Player ID dan Kingdom, karena dua-duanya wajib diisi. Keduanya ada di balik avatar di kiri atas layar game.",
    "Copy the code exactly, including capital letters. On the official site, also check your Player ID and Kingdom, because both are required. You can find them by tapping your avatar in the top left of the game.",
  ),
  gambar: [],
  angka: [
    {
      judul: t("Fitur baru dan syarat membukanya", "New features and how to unlock them"),
      ket: t("Dari catatan resmi versi 1.15.22 di App Store.", "From the official 1.15.22 release notes on the App Store."),
      baris: [
        { nama: "Hall of Glory", id: "Terbuka saat Town Center Lv. 15. Tempat memajang Skin permanen, dan poin galerinya membuka hadiah level serta Medallion yang menaikkan stat tempur.", en: "Opens at Town Center Lv. 15. It shows your permanent Skins, and its gallery points unlock level rewards and Medallions that boost combat stats." },
        { nama: t("Berbagi formasi", "Formation sharing"), id: "Terbuka saat Town Center Lv. 16. Governor lain bisa langsung memakai formasimu di preset mereka.", en: "Opens at Town Center Lv. 16. Other Governors can apply your formation directly to one of their presets." },
        { nama: "Alliance Affiliations", id: "Terbuka saat Alliance Lv. 5. R5 dan R4 bisa menandai Alliance lain sebagai Friendly atau Hostile.", en: "Opens at Alliance Lv. 5. R5 and R4 can mark other Alliances as Friendly or Hostile." },
        { nama: "Finder's Fortune: Express Mode", id: "Terbuka di putaran ke-2 event ini di Kingdom-mu, dengan Finder's Way Lv. 12. Pakai Focusbells untuk menyelesaikan satu chapter seketika.", en: "Opens in the event's 2nd run in your Kingdom, with Finder's Way at Lv. 12. Spend Focusbells to clear a chapter instantly." },
        { nama: "Ancient Trial", id: "Event yang segera datang. Setelah Kingdom mencapai progres yang diminta, Ancient Keeper bisa dilawan tiap hari sesudah 00:30 UTC (07:30 WIB).", en: "An event coming soon. Once the Kingdom reaches the required progress, the Ancient Keeper can be fought each day after 00:30 UTC (07:30 in Jakarta)." },
      ],
    },
  ],
  lain: [
    {
      id: ["Apakah harus login untuk menukar kode Kingshot?", "Tidak. Gift Code Center resminya cuma meminta Player ID, Kingdom, dan kodenya. Hadiahnya dikirim ke mail karaktermu di dalam game."],
      en: ["Do I need to log in to redeem Kingshot codes?", "No. The official Gift Code Center only asks for your Player ID, Kingdom and the code. The rewards are sent to your character's mail in the game."],
    },
    {
      id: ["Di mana server Discord resmi Kingshot?", "Di discord.gg/kingshot. Century Games menautkannya sendiri di halaman gamenya di App Store dan Google Play."],
      en: ["Where is the official Kingshot Discord?", "At discord.gg/kingshot. Century Games links to it on the game's App Store and Google Play pages."],
    },
  ],
  sumberUpdate: {
    url: "https://apps.apple.com/us/app/kingshot/id6739554056",
    id: ["Dirangkum dari catatan versi resmi di", "halaman Kingshot di App Store"],
    en: ["Summarised from the official release notes on the", "Kingshot page on the App Store"],
  },
  update: [
    {
      waktu: "2026-12-21T07:59:40Z", besar: true, kode: [],
      id: ["Versi 1.15.22", "Hall of Glory dan Popularity datang, event Ancient Trial menyusul, dan Alliance bisa ditandai kawan atau lawan."],
      en: ["Version 1.15.22", "Hall of Glory and Popularity arrived, the Ancient Trial event is coming next, and Alliances can be marked as friend or foe."],
      rincian: {
        id: [
          "Popularity: Like dari Governor lain sekarang dihitung dan tampil di Governor Profile. Like lama tidak ikut, kecuali yang dari Oasis Island",
          "Swordland Summit League: jadwal dan prediksi bisa dilihat dalam UTC atau waktu setempat",
          "Flamedragon Tyrant: laporan pertarungannya dikumpulkan di satu tempat",
          "Group Chat: undangan sekarang menampilkan level Town Center tiap Governor",
        ],
        en: [
          "Popularity: Likes from other Governors now add up and show on your Governor Profile. Old Likes don't count, except those from Oasis Island",
          "Swordland Summit League: the schedule and predictions can be shown in UTC or local time",
          "Flamedragon Tyrant: battle reports are grouped in one place",
          "Group Chat: invitations now show each Governor's Town Center level",
        ],
      },
    },
  ],
};
