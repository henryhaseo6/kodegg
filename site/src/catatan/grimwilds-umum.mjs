// Jawaban untuk pertanyaan tersering di #questions Discord resmi Grimwilds (20.478 pesan, 26-28 Des 2026), dicocokkan
// dengan #builds dan screenshot di dalam game. Pengirimnya pemain, jadi yang diperdebatkan ditulis dua sisinya.
import { g, t } from "./grimwilds-gambar.mjs";

/** Ras per class, diambil dari ringkasan halaman class supaya tidak pernah berbeda dengan halamannya. */
export const rasPerClass = (kelas) => ({
  judul: t("Ras terbaik untuk tiap class", "Best race for each class"),
  ket: t("Pertanyaan paling sering di Discord resminya. Ini pilihan pemain di utas build tiap class, dan alasannya ada di halaman class itu.", "The most asked question on the official Discord. These are the picks from players in each class's build threads, and the reasons are on the page for that class."),
  baris: kelas.map(({ kelas: k }) => ({ nama: k.nama, kelas: k.slug, ...k.ras })),
});

export const reroll = {
  judul: t("Reroll ras dan varian", "Race and variant rerolls"),
  ket: t("Cara mengganti ras dan variannya, dan kenapa kadang ras yang sama tidak mau keluar lagi.", "How to change your race and its variant, and why the same race sometimes won't come up again."),
  baris: [
    {
      nama: t("Tempat membelinya", "Where to buy them"),
      id: "Tekan R di lobby untuk membuka toko Rune (The Runekeeper), lalu pilih Looks dan Rerolls. Race Reroll 350 Rune dan Variant Reroll 275 Rune. Keduanya dipakai di layar pembuatan karakter. Kode gamenya juga sering memberi reroll.",
      en: "Press R in the lobby to open the Rune shop (The Runekeeper), then pick Looks and Rerolls. A Race Reroll costs 350 Runes and a Variant Reroll 275 Runes. You spend both in the character creator. The game's codes often give rerolls too.",
      foto: [g("reroll-shop", "Harga Race Reroll dan Variant Reroll di toko Rune, 28 Desember", "Race Reroll and Variant Reroll prices in the Rune shop, 28 December")],
    },
    { nama: t("Ras yang punya varian", "Races with variants"), id: "Menurut pemain, ras dari tingkat Epic ke atas punya beberapa varian dengan passive yang sedikit berbeda.", en: "According to players, races from Epic rarity upwards have several variants with slightly different passives." },
    { nama: "Duplicate Races", id: "Kalau kamu punya lebih dari satu slot ras, ras yang sudah ada di slot lain tidak keluar lagi. Nyalakan Duplicate Races di pengaturan kalau kamu mau ras yang sama di dua slot.", en: "If you have more than one race slot, a race you already own in another slot won't come up again. Turn on Duplicate Races in the settings if you want the same race in two slots." },
  ],
};

export const ujian = {
  judul: t("Ujian subclass: tempat dan aturannya", "Subclass trials: where they are and how they work"),
  ket: t("Berlaku untuk kedelapan subclass. Langkah tiap ujian ada di bagian berikutnya. Dari pemain, ditambah kartu resmi untuk Occultist dan Visionary, diperbarui sesudah New Beginnings.", "This applies to all eight subclasses. The steps for each trial are in the next section. From players, plus the official cards for the Occultist and the Visionary, updated after New Beginnings."),
  baris: [
    {
      nama: t("Tempat tiap ujian", "Where each trial is"),
      id: "Empat ada di Grimwood (area pertama) dan empat di Hollow Below.",
      en: "Four are in the Grimwood (the first area) and four in the Hollow Below.",
      butir: {
        id: ["Berserker: Red Cairn, Grimwood, sesudah camp kedua", "Mistwalker: Pale Hedge, Grimwood", "Devourer: Hedgewood, Grimwood", "Visionary: Painted House, Grimwood", "Paladin: Saintsmire, Hollow", "Stormslinger: The Stormbreak, Hollow", "Gravewarden: Sunken Yard, Hollow (dulu Sunken Barrow)", "Occultist: Sealed Level, Hollow"],
        en: ["Berserker: Red Cairn, Grimwood, after the second camp", "Mistwalker: Pale Hedge, Grimwood", "Devourer: Hedgewood, Grimwood", "Visionary: Painted House, Grimwood", "Paladin: Saintsmire, Hollow", "Stormslinger: The Stormbreak, Hollow", "Gravewarden: Sunken Yard, Hollow (formerly the Sunken Barrow)", "Occultist: the Sealed Level, Hollow"],
      },
      foto: [g("trial-roads", "Kartu jalan bertanda TRIAL: The Saintsmire dan The Stormbreak", "Road cards marked TRIAL: The Saintsmire and The Stormbreak", true)],
    },
    {
      nama: t("Syarat Dread 25", "The Dread 25 rule"),
      id: "Yang dihitung Dread run-nya, bukan seal-mu. Jadi kamu boleh ikut run Dread 25 milik orang lain, asal quest-nya sudah dibeli dan kamu memakai class dasarnya di level 25.",
      en: "What counts is the Dread of the run, not your own seal. So you can join someone else's Dread 25 run, as long as you own the quest and play the base class at level 25.",
    },
    {
      nama: t("Kapan subclass-nya terbuka", "When the subclass unlocks"),
      id: "Begitu boss ujiannya kalah. Banyak pemain bilang run-nya tidak perlu ditamatkan, juga kalau kamu mati sesudahnya. Tekan V dan pastikan subclass-nya sudah ada sebelum keluar.",
      en: "As soon as the trial boss falls. Many players say you don't have to finish the run, and dying afterwards is fine too. Press V and check that the subclass is there before you leave.",
    },
    { nama: t("Membuka beberapa subclass sekaligus", "Several subclasses in one run"), id: "Bisa, kalau pemainnya berbeda. Dalam satu run tiap pemain bisa membuka subclass-nya sendiri, tapi satu pemain cuma bisa satu.", en: "Possible, as long as they are for different players. In one run each player can unlock their own subclass, but one player only gets one." },
    {
      nama: t("Kalau ujiannya tidak muncul", "If the trial does not show up"),
      id: "Tidak ada jaminan muncul di setiap run. Penuhi dulu syaratnya, baru masuk, karena ujian yang sudah dimasuki tidak datang lagi di run itu. Kalau cuma dilewati, ujiannya masih bisa muncul lagi di run yang sama, tapi jarang, kata banyak pemain.",
      en: "It is not guaranteed in every run. Meet its requirements first, then enter, because a trial you have entered does not come back in that run. If you only skip it, it can still come up again in the same run, but rarely, many players say.",
    },
  ],
};

export const mercenary = [
  {
    nama: t("Cara membawa mercenary", "Bringing a mercenary"),
    id: "Tambahkan dari layar party. Cuma satu mercenary per party, dan sekali dibeli dia milikmu seterusnya. Dia dihitung sebagai pemain, jadi musuhnya ikut lebih kuat.",
    en: "Add one from the party screen. Only one mercenary fits in a party, and once bought it is yours for good. It counts as a player, so the enemies get stronger too.",
  },
  {
    nama: t("Skill point mercenary", "A mercenary's skill points"),
    id: "Poinnya terpakai otomatis sampai kamu me-refund satu poin. Sesudah itu semua poinnya bisa kamu atur sendiri, juga yang datang dari level berikutnya. Paling enak dilakukan begitu dia dibeli. Refund satu poin 230 Rune. Oath-nya tetap dipilih otomatis, kata seorang pemain, dan menggantinya 575 Rune per oath.",
    en: "The points are spent automatically until you refund one. After that you choose where every point goes, including the ones from later levels. It is easiest to do this right after buying it. Refunding one point costs 230 Runes. The oaths are still picked automatically, one player says, and swapping one costs 575 Runes.",
  },
  {
    nama: t("Gear untuk mercenary", "Gear for a mercenary"),
    id: "Satu gear acak per run yang kamu menangkan bersamanya. Menamatkan Grimwood sudah cukup, kata kebanyakan pemain, dan lanjut ke Hollow tidak menambah jumlahnya. Kalau mati di Hollow, gear-nya hilang. Pasang di lobby.",
    en: "One random piece per run you win with it. Clearing the Grimwood is enough, most players say, and going on into the Hollow does not add another. If you die in the Hollow, the piece is lost. Equip it in the lobby.",
    foto: [g("mercenary-gear", "Layar gear mercenary: 4 slot dan Armoury berisi 40 tempat", "The mercenary's gear screen: 4 slots and an Armoury with 40 places")],
  },
  {
    nama: t("Mercenary subclass dan Priest", "Subclass and Priest mercenaries"),
    id: "Yang perlu kamu tahu sebelum memilih:",
    en: "What to know before you pick one:",
    butir: {
      id: ["Mercenary subclass cuma muncul kalau kamu sudah membuka subclass itu.", "Priest: pasang mode Support, dan pilih keystone Mercy, bukan Judgement.", "Jangan berharap dia menghidupkanmu. Banyak pemain bilang itu jarang sekali terjadi."],
      en: ["Subclass mercenaries only show up for subclasses you have unlocked yourself.", "Priest: set it to Support mode, and take the Mercy keystone, not Judgement.", "Don't count on it to revive you. Many players say that hardly ever happens."],
    },
  },
];

export const istilah = {
  judul: t("Istilah yang sering ditanyakan", "Terms players often ask about"),
  ket: t("Kata-kata di kartu skill dan boon yang tidak dijelaskan gamenya di awal.", "Words on the skill and boon cards that the game does not explain early on."),
  baris: [
    { nama: t("Memilih beberapa target", "Picking several targets"), id: "Untuk skill yang mengenai beberapa sasaran, klik papan nama di sisi layar, bukan karakternya. Ini berlaku untuk teman dan musuh.", en: "For skills that hit several targets, click the name bars at the side of the screen, not the characters. It works for allies and enemies." },
    { nama: "Encore", id: "Boon Legendary: skill bermana pertamamu di tiap fight gratis, kecuali final move. Baru bisa muncul sesudah kamu mengambil Oath VI di skill tree, yang terbuka di seal Dread 30.", en: "A Legendary boon: the first skill you use each fight that costs mana is free, except your final move. It can only show up once you have sworn Oath VI on the skill tree, which opens at the Dread 30 seal.", foto: [g("encore-unlock", "Kartu Encore di Reliquary dengan syaratnya: Oath VI", "The Encore card in the Reliquary with its requirement: Oath VI")] },
    { nama: "Reliquary", id: "Tekan N di lobby. Isinya semua boon dan cara membukanya. Lihat di sini kalau ada boon yang tidak pernah muncul.", en: "Press N in the lobby. It lists every boon and how to unlock it. Look here when a boon never shows up." },
    { nama: "Flow", id: "Bar kuning di bawah skill. Terisi waktu kamu memakai skill yang berbeda-beda, menghindar, atau kena serangan. Tanpa node Flow di skill tree, efeknya hampir tidak ada.", en: "The yellow bar under your skills. It fills when you use different skills in a row, dodge or get hit. Without the Flow nodes in the skill tree it does almost nothing." },
    { nama: "Ward", id: "Perisai sementara yang habis dulu sebelum HP-mu berkurang.", en: "A temporary shield that is used up before you lose health." },
    { nama: "Marks", id: "Mata uang untuk skin class. Lihat jumlahnya dengan M, tab Looks, lalu The Vault. Ini beda dari Mark di kartu boon.", en: "The currency for class skins. See how many you have with M, the Looks tab, then The Vault. It is not the same as a Mark on a boon card." },
    { nama: "Gloom, Glow", id: "Malam dan siang di Hollow. Gloom malamnya, Glow siangnya.", en: "Night and day in the Hollow. Gloom is its night, Glow is its day." },
    { nama: t("Cooldown yang berhenti turun", "A cooldown that stops moving"), id: "Kamu terkena Poison. Mulai 3 tumpukan, skill dengan cooldown terpanjang berhenti menghitung sampai Poison-nya dibersihkan.", en: "You are Poisoned. From 3 stacks, the skill with your longest cooldown stops counting down until the Poison is cleansed." },
    { nama: "Rune Charm, Hearth Feast", id: "Dipakai di layar persiapan sebelum run. Rune Charm memberi 50% Rune lebih banyak untukmu, dan Hearth Feast 25% untuk seluruh party.", en: "Used on the ready screen before a run. A Rune Charm gives you 50% more Runes, and a Hearth Feast gives the whole party 25% more." },
  ],
};

export const berikutnya = {
  judul: t("Yang akan datang: Zone 3 dan gaya monster baru", "What's next: Zone 3 and the new mob style"),
  ket: t("Bocoran dari developer, 28 Desember. Model Zone 3 belum final, dan tanggal rilisnya belum disebut.", "Sneak peeks from the developer, 27 December. The Zone 3 models are not final, and there is no release date yet."),
  baris: [
    { nama: t("Gaya monster baru", "The new mob style"), id: "Developer mengadakan polling untuk mengganti monster kotak-kotak dengan model yang lebih halus, karena gerakan dan desainnya bisa lebih bagus. Zone 3 sudah dikerjakan dengan gaya baru itu. Di New Beginnings, hampir semua makhluk di Hollow Below dan banyak musuh di Grimwood juga sudah mendapat model baru.", en: "The developer ran a poll on replacing the blocky mobs with smoother models, because they allow better animations and designs. Zone 3 is already being made in the new style. In New Beginnings, nearly every creature in the Hollow Below and many enemies in the Grimwood got new models too.", foto: [g("mob-style-wolf", "Serigala: gaya lama di kiri, gaya baru di kanan", "The wolf: old style on the left, new style on the right", true), g("mob-style-undercoil", "Undercoil: gaya lama di kiri, gaya baru di kanan", "The Undercoil: old style on the left, new style on the right", true)] },
    { nama: t("Boss rahasia", "A secret boss"), id: "Developer cuma menyebutnya boss rahasia yang akan segera datang. Gambarnya memperlihatkan gurita raksasa di geladak kapal, dengan pajangan ikan dan kail di sekelilingnya.", en: "The developer only calls it a secret boss coming soon. The picture shows a giant octopus on a ship's deck, surrounded by mounted fish and hooks.", foto: [g("secret-boss", "Bocoran resmi boss rahasia: gurita raksasa di geladak kapal", "Official sneak peek of the secret boss: a giant octopus on a ship's deck", true)] },
  ],
};
