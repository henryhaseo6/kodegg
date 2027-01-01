// Satu halaman per class untuk Grimwilds (26 Des 2026): alamat, judul, kartu, dan ringkasan di atasnya.
// Isi lengkapnya tetap di modul class masing-masing (grimwilds-<class>.mjs); yang di sini diringkas dari baris
// "Race", "Heirloom", "Solo", dan "Party" di modul itu. Kalau baris itu berubah, ringkasannya ikut diubah.
// Kartunya potongan skill tree dari screenshot pemain (public/assets/catatan/grimwilds/kelas-<class>.webp).
import { bard } from "./grimwilds-bard.mjs";
import { berserker } from "./grimwilds-berserker.mjs";
import { brawler, devourer } from "./grimwilds-devourer.mjs";
import { gravewarden } from "./grimwilds-gravewarden.mjs";
import { ras } from "./grimwilds-halaman-ras.mjs";
import { stat } from "./grimwilds-halaman-stat.mjs";
import { mistwalker } from "./grimwilds-mistwalker.mjs";
import { occultist } from "./grimwilds-occultist.mjs";
import { paladin } from "./grimwilds-paladin.mjs";
import { priest } from "./grimwilds-priest.mjs";
import { ranger } from "./grimwilds-ranger.mjs";
import { rogue } from "./grimwilds-rogue.mjs";
import { STAT_BARU } from "./grimwilds-stat-baru.mjs";
import { stormslinger } from "./grimwilds-stormslinger.mjs";
import { visionary } from "./grimwilds-visionary.mjs";
import { warlock } from "./grimwilds-warlock.mjs";
import { warrior } from "./grimwilds-warrior.mjs";
import { wizard } from "./grimwilds-wizard.mjs";
import { t } from "./grimwilds-gambar.mjs";

// Gambar utama halamannya atas-<class>.webp (16:9, di belakang judul): potret dari layar "Choose Your Class" kalau ada screenshotnya,
// selain itu bagian tengah skill tree. Begitu ada potret baru: ganti berkasnya dan tambahkan class-nya di sini.
const POTRET = new Set(["Paladin", "Devourer", "Bard"]);
// Class dari New Beginnings: gambar resmi atau screenshot di ruang class-nya, dengan keterangannya sendiri.
const KHUSUS = {
  Warlock: [25, t("Gambar resmi Warlock dari update New Beginnings", "Official Warlock art from the New Beginnings update")],
  Gravewarden: [40, t("Gravewarden di ruang class-nya, dikelilingi para knight", "The Gravewarden in its class hall, surrounded by knights")],
  Occultist: [45, t("Warlock, class dasar untuk Occultist", "The Warlock, base class of the Occultist")],
  Visionary: [50, t("Lukisan di Painted House, tempat ujiannya", "The portrait in the Painted House trial")],
};
const utama = (nama) => ({
  src: `/assets/catatan/grimwilds/atas-${nama.toLowerCase()}.webp`, lebar: 768, tinggi: 432, posisi: KHUSUS[nama]?.[0] ?? (POTRET.has(nama) ? 15 : 50),
  ...(KHUSUS[nama]?.[1] ?? (POTRET.has(nama) ? t(`${nama} di layar pilih class`, `The ${nama} on the class selection screen`) : t(`Skill tree ${nama}`, `The ${nama} skill tree`))),
});

/** Bagian build satu class + data halamannya. `asal` = class yang harus dimainkan dulu untuk membuka subclass ini. */
const halaman = (nama, bagian, kelas) => {
  const slug = nama.toLowerCase(), baru = STAT_BARU[slug], baris = [...bagian.baris];
  // Aturan stat baru disisipkan tepat sesudah bagian stat class itu (Berserker: sesudah stat party).
  if (baru) baris.splice(baris.findLastIndex((x) => /^(Party: s|S)tats$/.test(x.nama.en ?? x.nama)) + 1, 0, baru);
  return { ...bagian, baris, soal: "kelas", kelas: { slug, nama, gambar: `/assets/catatan/grimwilds/kelas-${slug}.webp`, utama: utama(nama), ...kelas } };
};

export const kelas = [
  halaman("Warrior", warrior, {
    kartu: t("Block mengisi mana, lalu dihabiskan dalam satu putaran besar.", "Blocks fill your mana, then one big spin spends it."),
    topik: t("Whirlwind & Retribution", "Whirlwind & Retribution"),
    ringkas: t("Dua build Warrior, Whirlwind dan Retribution: stat, urutan skill tree, oath, boon, gear, dan urutan skill.", "Two Warrior builds, Whirlwind and Retribution: stats, skill tree order, oaths, boons, gear and skill order."),
    solo: t("Bisa, dengan merc Priest. Kebanyakan run gagal di area pertama.", "Possible with a Priest merc. Most failed runs end in the first area."),
    party: t("Tank atau DPS. Warrior DPS cocok dengan Paladin, Rogue, dan Bard.", "Tank or DPS. A DPS Warrior goes well with Paladin, Rogue and Bard."),
    ras: t("Stoneborn di awal, Hellsworn untuk damage.", "Stoneborn early on, Hellsworn for damage."),
    heirloom: t("Grandsire's Whetstone sampai sekitar level 30, lalu Reaver's Spur untuk Whirlwind.", "Grandsire's Whetstone until about level 30, then Reaver's Spur for Whirlwind."),
  }),
  halaman("Rogue", rogue, {
    kartu: t("Class stealth dengan Bleed, pisau, dan crit besar.", "The stealth class, with Bleed, knives and big crits."),
    topik: t("Coiled & Floodgate", "Coiled & Floodgate"),
    ringkas: t("Dua build Rogue, Coiled dan Floodgate: skill tree, stat, boon, gear tiap area, dan urutan skill.", "Two Rogue builds, Coiled and Floodgate: skill trees, stats, boons, gear for each area and skill order."),
    solo: t("Pakai Coiled dengan mercenary Priest atau Paladin. Lebih lemah dari class lain sampai Dread 30.", "Play Coiled with a Priest or Paladin mercenary. Weaker than other classes until Dread 30."),
    party: t("Floodgate, kalau tim sudah punya penyerang lain. Partner terbaiknya Priest atau Paladin.", "Floodgate, once the team has another damage dealer. The best partner is a Priest or Paladin."),
    ras: t("Kitsune untuk solo dan Dread tinggi, Corvin untuk Floodgate di party.", "Kitsune for solo and high Dread, Corvin for Floodgate in a party."),
    heirloom: t("Surgeon's Roll (level 25). Kedua build disusun di sekitarnya.", "Surgeon's Roll (level 25). Both builds are made around it."),
  }),
  halaman("Mistwalker", mistwalker, {
    asal: "Rogue",
    kartu: t("Menghindar, lalu membalas serangan dengan Riposte.", "Dodges attacks, then answers them with Riposte."),
    topik: t("Skill Tree Solo & Party", "Solo & Party Skill Tree"),
    ringkas: t("Build Mistwalker solo dan party: skill tree, oath, target dodge dan block, boon, gear, dan urutan skill.", "Solo and party Mistwalker builds: skill tree, oaths, dodge and block targets, boons, gear and skill order."),
    solo: t("Salah satu pilihan solo terbaik. Utamakan Con.", "One of the best solo picks. Put Con first."),
    party: t("Support dan penyerang kedua. Hindari teman yang memakai Taunt.", "Support and second attacker. Avoid allies who taunt."),
    ras: t("Kitsune untuk solo, Hellsworn untuk damage, Jadescale Wyrmkin untuk party.", "Kitsune for solo, Hellsworn for damage, Jadescale Wyrmkin for a party."),
    heirloom: t("Cracked Fencing Mask (level 25) atau tanpa heirloom. Pemain belum sepakat.", "Cracked Fencing Mask (level 25) or none at all. Players don't agree yet."),
  }),
  halaman("Berserker", berserker, {
    asal: "Warrior",
    kartu: t("Makin penuh Rage, makin sakit pukulannya.", "The fuller the Rage, the harder it hits."),
    topik: t("Build Solo & Party", "Solo & Party Builds"),
    ringkas: t("Build Berserker solo dan party yang terpisah: stat, skill tree, oath, heirloom, gear, boon, dan urutan skill.", "Separate solo and party Berserker builds: stats, skill tree, oaths, heirloom, gear, boons and skill order."),
    solo: t("Reckless Slashes dengan lifesteal dan banyak HP. Untuk berdua juga pakai build ini.", "Reckless Slashes with lifesteal and a lot of health. Use this build for a duo too."),
    party: t("Wrathfall dengan hampir semua poin di Str, kalau ada Priest atau Paladin.", "Wrathfall with nearly every point in Str, if you have a Priest or Paladin."),
    ras: t("Hellsworn. Kitsune kalau butuh membersihkan debuff.", "Hellsworn. Kitsune if you need to clear debuffs."),
    heirloom: t("Hrolf's Torc untuk solo, Bearsark War-Horn untuk party.", "Hrolf's Torc for solo, Bearsark War-Horn for a party."),
  }),
  halaman("Paladin", paladin, {
    asal: "Priest",
    kartu: t("Tank yang menyembuhkan tim, atau penyerang dengan api suci.", "A tank that heals the team, or an attacker with holy fire."),
    topik: t("Tank, DPS & Solo Dread 84", "Tank, DPS & Solo Dread 84"),
    ringkas: t("Build Paladin tank, DPS, dan solo Dread 84: skill tree, dua stance, Holy Flame, boon, gear, dan heirloom.", "Tank, DPS and solo Dread 84 Paladin builds: skill tree, the two stances, Holy Flame, boons, gear and heirloom."),
    solo: t("Salah satu class solo terkuat. Main sebagai DPS.", "One of the strongest solo classes. Play it as DPS."),
    party: t("Tank kalau tim belum punya. Cocok dengan Priest, Wizard, atau Stormslinger.", "Tank if the team has none. Goes well with a Priest, Wizard or Stormslinger."),
    ras: t("Kitsune (Tenko), lalu Runemend. Hellsworn untuk damage.", "Kitsune (Tenko), then Runemend. Hellsworn for damage."),
    heirloom: t("Twin-Sun Medallion untuk tank dan pemula, Sunforged Pommel (level 25) untuk DPS.", "Twin-Sun Medallion for tanks and beginners, Sunforged Pommel (level 25) for DPS."),
  }),
  halaman("Ranger", ranger, {
    kartu: t("Pemanah yang menandai musuh, lalu menghabisinya.", "An archer that marks enemies, then finishes them off."),
    topik: t("Stat, Boon & Gear Pemanah", "Archer Stats, Boons & Gear"),
    ringkas: t("Build Ranger pemanah: urutan skill tree, isi quiver, stat, urutan skill, boon, senjata, dan armor.", "The Ranger archer build: skill tree order, the quiver, stats, skill order, boons, weapons and armor."),
    solo: t("Pendapat pemain terbelah. Dapatkan lifesteal sebelum hutan selesai, dan sewa mercenary Priest.", "Players disagree. Get lifesteal before the forest ends, and hire a Priest mercenary."),
    party: t("Di sinilah class ini bersinar. Arrow Rain mengenai semua musuh sekaligus.", "This is where the class shines. Arrow Rain hits every enemy at once."),
    ras: t("Kitsune untuk solo, Hellsworn untuk party. Tanpa ras Mythic, Corvin.", "Kitsune for solo, Hellsworn for a party. Without a Mythic race, Corvin."),
    heirloom: t("Fletcher's Satchel (level 10).", "Fletcher's Satchel (level 10)."),
  }),
  halaman("Stormslinger", stormslinger, {
    asal: "Ranger",
    kartu: t("Memakai pistol dan mengejar beberapa giliran per ronde.", "Uses pistols and aims for several turns each round."),
    topik: t("Build Fisik & Hybrid", "Physical & Hybrid Builds"),
    ringkas: t("Build Stormslinger fisik, HP, dan hybrid: Discharge, skill tree, stat, oath, boon, gear, dan urutan skill.", "Physical, health and hybrid Stormslinger builds: Discharge, skill tree, stats, oaths, boons, gear and skill order."),
    solo: t("Kuat, terutama dengan build fisik.", "Strong, above all with the physical build."),
    party: t("Hybrid paling kuat di sini. Mistwalker adalah partner yang paling dipuji.", "Hybrid is at its best here. Mistwalker is the partner players praise most."),
    ras: t("Hellsworn untuk damage, Kitsune untuk solo dan build HP.", "Hellsworn for damage, Kitsune for solo and the health build."),
    heirloom: t("Tin Weathervane (level 18), atau Hair-Trigger Spring (level 25) kalau sering kehabisan mana.", "Tin Weathervane (level 18), or Hair-Trigger Spring (level 25) if you keep running out of mana."),
  }),
  halaman("Wizard", wizard, {
    kartu: t("Menabung mana untuk satu ledakan besar.", "Saves up mana for one big burst."),
    topik: t("Stat, Oath & Boon Mage", "Mage Stats, Oaths & Boons"),
    ringkas: t("Build Wizard (mage): Overcharge, urutan skill lawan boss, skill tree, oath, boon, gear, dan heirloom.", "The Wizard (mage) build: Overcharge, skill order against bosses, skill tree, oaths, boons, gear and heirloom."),
    solo: t("Sulit sebelum punya banyak oath. Di bawah Dread 30-40, ajak partner.", "Hard until you have many oaths. Below Dread 30 to 40, bring a partner."),
    party: t("Damage besar dalam satu waktu. Paladin adalah partner terbaik.", "Big damage all at once. Paladin is the best partner."),
    ras: t("Hellsworn, Corvin, atau Runeborn untuk damage. Cerythian atau Kitsune untuk bertahan.", "Hellsworn, Corvin or Runeborn for damage. Cerythian or Kitsune to survive."),
    heirloom: t("Ley-Bound Codex (level 25), yang paling mudah dan paling populer.", "Ley-Bound Codex (level 25), the easiest and most popular pick."),
  }),
  halaman("Gravewarden", gravewarden, {
    asal: "Wizard",
    kartu: t("Memanggil knight, lalu menggabungkannya jadi general raksasa.", "Raises knights, then fuses them into a giant general."),
    topik: t("Knight, General & Burst", "Knights, Generals & Burst"),
    ringkas: t("Build Gravewarden sesudah patch: keenam knight, tiga general, urutan skill, skill tree, oath, boon, dan gear.", "The Gravewarden build after the patch: six knights, three generals, skill order, skill tree, oaths, boons and gear."),
    solo: t("Bisa, tapi kamu mudah mati tanpa ward dan Con. Satu pemain menamatkan Dread 60 sendirian.", "Possible, but you die easily without wards and Con. One player cleared Dread 60 alone."),
    party: t("Satu pukulan raksasa dari Black King. Ajak Priest atau Paladin dan pemberi Vulnerable.", "One giant hit from the Black King. Bring a Priest or Paladin and someone who applies Vulnerable."),
    ras: t("Hellsworn untuk damage. Cerythian atau Runeborn untuk bertahan.", "Hellsworn for damage. Cerythian or Runeborn to survive."),
    heirloom: t("Coffin Nail (level 25): burst knight selalu crit.", "Coffin Nail (level 25): your knights' bursts always crit."),
  }),
  halaman("Priest", priest, {
    kartu: t("Penyembuh utama tim, dengan build DPS sebagai pilihan.", "The team's main healer, with a DPS build as an option."),
    topik: t("Panduan Healer & DPS", "Healer & DPS Guide"),
    ringkas: t("Build Priest healer dan DPS: Mercy dan Wrath, urutan skill, skill tree, oath, boon, gear, dan heirloom.", "Healer and DPS Priest builds: Mercy and Wrath, skill order, skill tree, oaths, boons, gear and heirloom."),
    solo: t("Bisa, tapi lambat.", "Possible, but slow."),
    party: t("Healer untuk hampir semua party. Paladin dan Rogue partner yang bagus.", "Healer for almost any party. Paladin and Rogue are good partners."),
    ras: t("Kitsune, lalu Runemend. Hellsworn untuk DPS.", "Kitsune, then Runemend. Hellsworn for DPS."),
    heirloom: t("Glowkeeper's Censer (level 10), untuk healer dan DPS.", "Glowkeeper's Censer (level 10), as a healer and as DPS."),
  }),
  halaman("Bard", bard, {
    kartu: t("Menguatkan teman dan melemahkan musuh lewat lagu.", "Strengthens allies and weakens enemies with songs."),
    topik: t("Urutan Lagu, Skill Tree & Stat", "Song Order, Skill Tree & Stats"),
    ringkas: t("Build Bard: isi ketiga alat musik, urutan lagu, siapa yang diberi buff, skill tree, stat, oath, dan boon.", "The Bard build: all three instruments, the song order, who gets each buff, skill tree, stats, oaths and boons."),
    solo: t("Hampir tidak bisa, kecuali di Dread rendah.", "Barely possible, except at low Dread."),
    party: t("Support. Paladin partner terbaik, dan penyerang dengan satu pukulan besar paling diuntungkan.", "Support. Paladin is the best partner, and attackers with one big hit gain the most."),
    ras: t("Runemend, lalu Kitsune atau Cerythian.", "Runemend, then Kitsune or Cerythian."),
    heirloom: t("Tuning Fork, yang pertama di daftar.", "Tuning Fork, the first in the list."),
  }),
  halaman("Visionary", visionary, {
    asal: "Bard",
    kartu: t("Pelukis yang mencampur warna untuk memukul, ward, dan heal.", "A painter who mixes colors to attack, ward and heal."),
    topik: t("Unlock & Warna", "Unlock & Color Mixes"),
    ringkas: t("Panduan Visionary: cara membuka Painted House, keenam campuran warna, skill tree hybrid, oath, dan boon.", "The Visionary guide: how to unlock it in the Painted House, all six color mixes, the hybrid skill tree, oaths and boons."),
    solo: t("Belum ada bukti solo di Dread tinggi.", "No proof of a high Dread solo clear yet."),
    party: t("Support hybrid untuk slot ketiga. Ward dan heal-nya bekerja saat itu juga.", "A hybrid support for the third slot. Its wards and heals work right away."),
    ras: t("Runemend, lalu Kitsune.", "Runemend, then Kitsune."),
    heirloom: t("Palette Knife (level 25) adalah satu-satunya yang sudah kami lihat.", "The Palette Knife (level 25) is the only one we have seen so far."),
  }),
  halaman("Warlock", warlock, {
    kartu: t("Bersembunyi di balik bayangan dan mengutuk musuh lewat chant.", "Hides behind shadows and curses enemies with chants."),
    topik: t("Bayangan & Chant", "Shadows & Chants"),
    ringkas: t("Build Warlock bayangan dan chant, solo dan party: semua skill, skill tree, urutan skill, stat, oath, boon, heirloom, dan gear.", "Warlock builds for shadows and chants: every skill, skill trees, skill order, stats, oaths, boons, heirlooms and gear."),
    solo: t("Build bayangan, atau Malice dengan lifesteal. Lemah di awal, lalu jauh lebih kuat sesudah boon-nya terkumpul.", "The shadow build, or Malice with lifesteal. Weak early on, then much stronger once you have the boons."),
    party: t("Build chant, sebagai penyerang kedua yang melemahkan musuh.", "The chant build, as a second attacker who weakens enemies."),
    ras: t("Hellsworn untuk damage, Kitsune untuk bertahan.", "Hellsworn for damage, Kitsune to survive."),
    heirloom: t("Paper Silhouette (level 25) untuk bayangan, Knotted Cord (level 18) untuk chant.", "Paper Silhouette (level 25) for shadows, Knotted Cord (level 18) for chants."),
  }),
  halaman("Occultist", occultist, {
    asal: "Warlock",
    kartu: t("Nuke besar dengan risiko: kehabisan Humanity, kamu jadi musuh.", "Huge nukes at a risk: run out of Humanity and you turn."),
    topik: t("Cara Unlock", "Unlock & Humanity"),
    ringkas: t("Panduan Occultist: cara membuka Sealed Level, fight di altar, keenam pact, aturan Humanity, semua skill, dan skill tree.", "The Occultist guide: how to unlock it, the altar fight, all six pacts, the Humanity rules, every skill and the skill tree."),
    solo: t("Beberapa pemain menyebutnya class solo, karena tak ada teman yang kena waktu kamu berubah.", "Some players call it a solo class, because no ally gets hurt when you turn."),
    party: t("DPS dengan pertahanan tipis. Bawa penyembuh, atau Visionary.", "A damage dealer with thin defense. Bring a healer, or a Visionary."),
    ras: t("Belum teruji. Pemain menyarankan Hellsworn atau Kitsune.", "Not tested yet. Players suggest Hellsworn or Kitsune."),
    heirloom: t("Belum ada yang memperlihatkan heirloom-nya.", "Nobody has shown its heirlooms yet."),
  }),
  halaman("Brawler", brawler, {
    kartu: t("Menabung Momentum untuk satu pukulan, Haymaker.", "Builds Momentum for one punch, Haymaker."),
    topik: t("Haymaker, Stat & Gear", "Haymaker, Stats & Gear"),
    ringkas: t("Build Brawler: skill tree, stat, urutan skill, boon, gear, dan cara mengalahkan Ember Eater sendirian.", "The Brawler build: skill tree, stats, skill order, boons, gear and how to beat the Ember Eater alone."),
    solo: t("Paling enak berdua atau bertiga. Kalau tetap solo, tambah Con.", "Plays best in a group of two or three. If you go solo, add more Con."),
    party: t("Damage ke satu musuh. Lemah di pertarungan panjang dan lawan kelompok.", "Damage to a single enemy. Weak in long fights and against groups."),
    ras: t("Hellsworn. Revenant dulu disarankan untuk Ember Eater solo, sebelum kit-nya diganti.", "Hellsworn. Revenant was the pick for a solo Ember Eater before its kit changed."),
    heirloom: t("Loaded Wraps (level 10) supaya lebih mudah memberi Daze, Sparring Pads (level 18) untuk party.", "Loaded Wraps (level 10) to Daze more easily, Sparring Pads (level 18) for a party."),
  }),
  halaman("Devourer", devourer, {
    asal: "Brawler",
    kartu: t("Menumpuk Witchburn, lalu meledakkannya sekaligus.", "Stacks Witchburn, then spends it all at once."),
    topik: t("Great Kindling & Inferno", "Great Kindling & Inferno"),
    ringkas: t("Build Devourer versi baru: tiga jalur skill tree, stat, urutan skill, boon, oath, heirloom, dan gear.", "The reworked Devourer build: three skill tree paths, stats, skill order, boons, oaths, heirloom and gear."),
    solo: t("Lebih sulit daripada di party. Kebanyakan pemain nyaman sampai sekitar Dread 40-50.", "Harder than in a party. Most players feel comfortable up to about Dread 40 to 50."),
    party: t("Sangat kuat. Partner terbaiknya Priest, Paladin, dan Bard.", "Very strong. The best partners are Priest, Paladin and Bard."),
    ras: t("Hellsworn kalau ada Priest atau tim besar, Kitsune atau Cerythian untuk solo dan berdua.", "Hellsworn with a Priest or a bigger team, Kitsune or Cerythian for solo and duo."),
    heirloom: t("Bellows Charm (level 10) atau Coven Ember (level 18), tergantung skill tree-mu.", "Bellows Charm (level 10) or Coven Ember (level 18), depending on your skill tree."),
  }),
];

/** Halaman topik di samping halaman class: punya `judul` dan `fakta`, tidak ikut tabel stat atau daftar class. */
export const topik = [
  {
    ...ras, soal: "kelas",
    kelas: {
      slug: "races", nama: "Races", judul: t("Panduan Ras Grimwilds", "Grimwilds Race Guide"), gambar: "/assets/catatan/grimwilds/kelas-races.webp",
      utama: { src: "/assets/catatan/grimwilds/atas-races.webp", lebar: 768, tinggi: 432, posisi: 50, ...t("Lambang Revenant di kartu rasnya", "The Revenant emblem on its race card") },
      kartu: t("Peluang tiap ras, ras pilihan pemain, dan isi varian yang baru.", "The odds, the races players pick and what the new variants do."),
      topik: t("Peluang & Varian", "Odds & Variants"),
      ringkas: t("Peluang tiap ras, ras yang paling disarankan pemain, dan isi varian Dustwing, Masquerader, dan Revenant.", "The odds of every race, the races players recommend most, and the Dustwing, Masquerader and Revenant variants."),
      fakta: [
        [t("Bertahan", "Survival"), t("Kitsune", "Kitsune")],
        [t("Damage", "Damage"), t("Hellsworn, terutama dengan healer", "Hellsworn, mostly with a healer")],
        [t("Tank & support", "Tank & support"), t("Runeborn (Runemend atau Runeward), lalu Cerythian", "Runeborn (Runemend or Runeward), then Cerythian")],
        [t("Ras baru", "New races"), t("Dustwing dan Masquerader, keduanya Epic", "Dustwing and Masquerader, both Epic")],
      ],
    },
  },
  {
    ...stat, soal: "kelas",
    kelas: {
      slug: "stats", nama: "Stats", judul: t("Panduan Stat Grimwilds", "Grimwilds Stat Guide"), gambar: "/assets/catatan/grimwilds/kelas-stats.webp",
      utama: { src: "/assets/catatan/grimwilds/atas-stats.webp", lebar: 768, tinggi: 432, posisi: 30, ...t("Serigala gaya baru, gambar resmi dari developer", "The new-style wolf, official developer art") },
      kartu: t("Isi kelima stat, batas crit, dan poin untuk tiap class.", "What all five stats do, the crit caps and points per class."),
      topik: t("Semua 16 Class", "All 16 Classes"),
      ringkas: t("Isi kelima stat sesudah New Beginnings, passive di 15 dan 35 poin, batas crit, dan stat untuk 16 class.", "All five stats after New Beginnings, the passives at 15 and 35 points, crit caps and stats for 16 classes."),
      fakta: [
        [t("Class Str", "Str classes"), t("Warrior, Berserker, Brawler, Devourer", "Warrior, Berserker, Brawler, Devourer")],
        [t("Class Dex", "Dex classes"), t("Ranger, Rogue, Mistwalker, Stormslinger", "Ranger, Rogue, Mistwalker, Stormslinger")],
        [t("Class Int", "Int classes"), t("Wizard, Gravewarden, Bard, Visionary", "Wizard, Gravewarden, Bard, Visionary")],
        [t("Class Faith", "Faith classes"), t("Priest, Warlock, Occultist, Paladin (bersama Con atau Str)", "Priest, Warlock, Occultist, Paladin (with Con or Str)")],
      ],
    },
  },
];
