// Halaman Stat Grimwilds (1 Jan 2027): aturan stat New Beginnings, isi kelima stat, batas crit dan damage resist, dan stat tiap class.
// Angka dari kartu stat di dalam game dan catatan resmi (31 Des 2026 dan 1 Jan 2027). Saran per class = ringkasan halaman class masing-masing.
import { g, t } from "./grimwilds-gambar.mjs";

export const stat = {
  judul: t("Panduan stat", "Stat guide"),
  ket: t(
    "New Beginnings mengubah cara kerja stat di Grimwilds, dan empat class pindah dari Strength ke Dexterity. Di sini ada isi kelima stat, passive di 15 dan 35 poin, batas crit, dan pembagian stat untuk ke-16 class.",
    "New Beginnings changed how stats work in Grimwilds, and four classes moved from Strength to Dexterity. This page covers what all five stats do, the passives at 15 and 35 points, the crit caps, and how to split your points on all 16 classes.",
  ),
  baris: [
    {
      nama: t("Jawaban singkat: stat utama tiap class", "The short answer: each class's main stat"),
      id: "Isi stat utama class-mu, lalu Con supaya tidak cepat mati. Paladin pengecualian: tank mengisi Con paling banyak, dan build DPS-nya juga memakai Str. Dua poin ke stat utama untuk setiap satu poin Con adalah awal yang aman di banyak build.",
      en: "Put points into your class's main stat, then Con so you don't die quickly. The Paladin is the exception: tanks put the most into Con, and its DPS builds also use Str. Two points in the main stat for every point of Con is a safe start in many builds.",
      butir: {
        id: [
          "Strength: Warrior, Berserker, Brawler, Devourer.",
          "Dexterity: Ranger, Rogue, Mistwalker, Stormslinger.",
          "Intelligence: Wizard, Gravewarden, Bard, Visionary.",
          "Faith: Priest, Warlock, Occultist, dan Paladin (bersama Con atau Str).",
        ],
        en: [
          "Strength: Warrior, Berserker, Brawler, Devourer.",
          "Dexterity: Ranger, Rogue, Mistwalker, Stormslinger.",
          "Intelligence: Wizard, Gravewarden, Bard, Visionary.",
          "Faith: Priest, Warlock, Occultist, and the Paladin (with Con or Str).",
        ],
      },
      foto: [g("stat-overview", "Layar stat di dalam game, dengan passive di 15 dan 35 poin. Faith ada di bawahnya.", "The stat screen in the game, with passives at 15 and 35 points. Faith is below these.")],
    },
    {
      nama: t("Satu skill, satu stat utama", "One skill, one main stat"),
      id: "Sejak New Beginnings, hampir tiap skill naik dengan satu stat utama. Stat lain tetap membantu, tapi cuma setengahnya.",
      en: "Since New Beginnings, almost every skill grows with one main stat. Your other stats still help, but only at half their rate.",
      butir: {
        id: [
          "Lihat Scales With di kartu skill-mu. Power berarti Str, Finesse berarti Dex, Arcane berarti Int, dan Devout berarti Faith.",
          "Sebagian skill Paladin dan Stormslinger memakai dua stat.",
          "Jadi membagi poin rata ke tiga stat damage sekarang lebih lemah daripada mengejar satu.",
        ],
        en: [
          "Look at Scales With on your skill card. Power means Str, Finesse means Dex, Arcane means Int and Devout means Faith.",
          "Some Paladin and Stormslinger skills use two stats.",
          "So spreading points evenly over three damage stats is now weaker than chasing one.",
        ],
      },
    },
    {
      nama: "Strength",
      id: "Tiap poin memberi 3,25% Power dan 0,75% crit damage. Sebelum update: 3% dan 1%.",
      en: "Each point gives 3.25% Power and 0.75% crit damage. Before the update it was 3% and 1%.",
      butir: {
        id: [
          "15 Str, Guardbreaker: di tiap fight, pertama kali musuh menahan seranganmu, pukulanmu tetap masuk penuh.",
          "35 Str, Cleave Through: separuh damage yang berlebih waktu membunuh musuh pindah ke musuh berikutnya.",
        ],
        en: [
          "15 Str, Guardbreaker: the first time an enemy blocks you each fight, your hit still lands in full.",
          "35 Str, Cleave Through: half of the damage left over from a kill carries on to the next enemy.",
        ],
      },
      foto: [g("stat-strength", "Kartu Strength", "The Strength card", 420)],
    },
    {
      nama: "Dexterity",
      id: "Tiap poin memberi 2,75% Finesse, 0,5% crit chance, 0,5% crit damage, dan 0,2% dodge. Sebelum update damage-nya 2,25% dan crit chance-nya 0,3%. Dex tidak lagi menambah initiative.",
      en: "Each point gives 2.75% Finesse, 0.5% crit chance, 0.5% crit damage and 0.2% dodge. Before the update the damage was 2.25% and the crit chance 0.3%. Dex no longer adds initiative.",
      butir: {
        id: [
          "15 Dex, Never Still: crit memotong cooldown terpanjangmu 1 turn, paling sering sekali tiap 3 turn. Final move tidak dihitung.",
          "35 Dex, And Again: sekali tiap fight, membunuh musuh dengan crit memberimu giliran lagi.",
        ],
        en: [
          "15 Dex, Never Still: a crit takes 1 turn off your longest cooldown, at most once every 3 turns. Final moves don't count.",
          "35 Dex, And Again: once a fight, killing an enemy with a crit lets you act again right away.",
        ],
      },
      foto: [g("stat-dexterity", "Kartu Dexterity", "The Dexterity card", 420)],
    },
    {
      nama: "Constitution",
      id: "Tiap poin memberi 2 max HP dan 0,3% block. Sejak 16 Desember, Con di atas 20 menambah HP lebih sedikit.",
      en: "Each point gives 2 max health and 0.3% block. Since 16 December, Con above 20 adds less health.",
      butir: {
        id: [
          "15 Con, Share the Pain: efek buruk pertama yang mengenaimu di tiap fight juga kena ke musuh yang memberinya. Stun tidak dihitung.",
          "35 Con, Walk It Off: setiap pukulan ketiga yang kamu terima menghapus efek burukmu yang paling lama.",
        ],
        en: [
          "15 Con, Share the Pain: the first harmful effect put on you each fight also lands on the enemy who gave it. Stuns don't count.",
          "35 Con, Walk It Off: every third hit you take clears your oldest harmful effect.",
        ],
      },
      foto: [g("stat-constitution", "Kartu Constitution", "The Constitution card", 420)],
    },
    {
      nama: "Intelligence",
      id: "Tiap poin memberi 2% Arcane, 2 max mana, dan 1,5% mana regen.",
      en: "Each point gives 2% Arcane, 2 max mana and 1.5% mana regen.",
      butir: {
        id: [
          "15 Int, Clear Head: sekali tiap fight, Focus tidak memakai turn-mu. Jadi kamu bisa mengisi mana dan tetap menyerang.",
          "35 Int, Deep Calm: Focus yang gratis itu juga membuatmu Guard sampai turn berikutnya.",
        ],
        en: [
          "15 Int, Clear Head: once a fight, Focus doesn't use your turn. So you can refill mana and still attack.",
          "35 Int, Deep Calm: that free Focus also Guards you until your next turn.",
        ],
      },
      foto: [g("intelligence-passives", "Kedua passive Intelligence", "The two Intelligence passives", 374)],
    },
    {
      nama: "Faith",
      id: "Tiap poin memberi 2% Devout, 2,4% healing, dan membuat buff dan debuff-mu 0,5% lebih kuat. Healing-nya 2% sebelum patch 1 Januari.",
      en: "Each point gives 2% Devout and 2.4% healing, and makes your buffs and debuffs 0.5% stronger. The healing was 2% before the 1 January patch.",
      butir: {
        id: [
          "15 Faith, Spread the Word: buff atau debuff pertamamu di tiap fight juga kena ke target kedua dengan setengah kekuatan.",
          "35 Faith, Lasting Word: buff dan debuff yang habis bertahan 1 turn lagi dengan setengah kekuatan.",
          "Heal dengan jumlah tetap dari skill tree, oath, boon, dan gear sekarang ikut naik dengan Faith. Heal dari ras tidak.",
          "Arahkan kursor ke skill heal untuk melihat jumlah heal-nya yang sebenarnya dengan stat-mu.",
        ],
        en: [
          "15 Faith, Spread the Word: your first buff or debuff each fight also lands on a second target at half strength.",
          "35 Faith, Lasting Word: buffs and debuffs that run out stay 1 more turn at half strength.",
          "Set-amount heals from the skill tree, oaths, boons and gear now grow with Faith. Heals from races don't.",
          "Hover over a healing skill to see how much it really heals with your stats.",
        ],
      },
      foto: [g("stat-faith", "Kartu Faith", "The Faith card", 420)],
    },
    {
      nama: t("Berhenti di 15 atau lanjut ke 35?", "Stop at 15 or go on to 35?"),
      id: "Poin dari skill tree ikut dihitung, jadi lihat angka di layar stat, bukan cuma poin yang kamu isi sendiri.",
      en: "Points from the skill tree count, so look at the number on the stat screen, not just the points you placed yourself.",
      butir: {
        id: [
          "15 mudah dicapai di dua stat. Untuk class Dex, 15 Dex dan 15 Con memberi dua passive sekaligus.",
          "35 cocok kalau class-mu memang menumpuk satu stat. Contohnya Devourer: satu penulis build mengejar 35 Str dulu, baru Con.",
          "Jangan mengejar 35 kalau Con-mu masih tipis. Passive-nya tidak berguna kalau kamu mati lebih dulu.",
        ],
        en: [
          "15 is easy to reach in two stats. On a Dex class, 15 Dex and 15 Con give you two passives at once.",
          "35 fits a class that stacks one stat anyway. The Devourer is an example: one build's author goes to 35 Str first, then Con.",
          "Don't chase 35 while your Con is still thin. The passive is no use if you die first.",
        ],
      },
    },
    {
      nama: t("Batas crit chance dan damage resist", "Limits on crit chance and damage resist"),
      id: "Dua angka ini makin lambat naiknya. Kartu di dalam game menulis sendiri batasnya.",
      en: "These two numbers grow more slowly the higher they get. The in-game cards state the limits.",
      butir: {
        id: [
          "Crit chance: di atas 30% dihitung lebih sedikit, dan tidak pernah mencapai 55%.",
          "Damage resist: di atas 33% dihitung lebih sedikit, dan tidak pernah mencapai 50%. Di satu screenshot, total 63,6% cuma dihitung 47,2%.",
          "Crit damage juga melambat. Build Rogue dan Ranger di sini berhenti di sekitar 138% sampai 140%, karena tambahan di atas itu dipotong.",
        ],
        en: [
          "Crit chance: past 30% it counts for less, and it never reaches 55%.",
          "Damage resist: past 33% it counts for less, and it never reaches 50%. In one screenshot, a total of 63.6% only counts as 47.2%.",
          "Crit damage slows down too. The Rogue and Ranger builds here stop at around 138% to 140%, because anything beyond that is cut.",
        ],
      },
      foto: [g("crit-chance-cap", "Kartu Critical Chance di dalam game", "The in-game Critical Chance card", 300)],
    },
    {
      nama: t("Class Strength: pembagian poin", "Strength classes: how to split points"),
      id: "Dari build pemain. Alasan dan build lengkapnya ada di halaman tiap class.",
      en: "From player builds. The reasons and the full builds are on each class page.",
      butir: {
        id: [
          "Warrior: 9-12 Con dulu, lalu 2:1 Str dan Con. Mulai Dread 60, 1:1.",
          "Berserker: solo 2:1 Str dan Con di hutan, lalu semuanya Con di Hollow. Dengan Priest atau Paladin, 10:1.",
          "Brawler: 2:1 Str dan Con sampai sekitar 12 Con, sisanya Str. Solo 2:1 Con dan Str.",
          "Devourer: 2:1 Str dan Con di hutan, 1:2 di Hollow. Sejak update, penulis build-nya menyarankan 35 Str dulu, baru Con.",
        ],
        en: [
          "Warrior: 9 to 12 Con first, then 2:1 Str and Con. From Dread 60, 1:1.",
          "Berserker: solo 2:1 Str and Con in the forest, then everything into Con in the Hollow. With a Priest or Paladin, 10:1.",
          "Brawler: 2:1 Str and Con until about 12 Con, the rest into Str. Solo 2:1 Con and Str.",
          "Devourer: 2:1 Str and Con in the forest, 1:2 in the Hollow. Since the update, the build's author says to get 35 Str first, then Con.",
        ],
      },
    },
    {
      nama: t("Class Dexterity: pembagian poin", "Dexterity classes: how to split points"),
      id: "Keempat class ini dulu memakai Str. Kalau build lamamu masih mengisi Str, pindahkan ke Dex.",
      en: "These four classes used to run Str. If your old build still puts points into Str, move them to Dex.",
      butir: {
        id: [
          "Ranger: party 2:1 Dex dan Con, solo 2:1 Con dan Dex.",
          "Rogue: 2:1 Dex dan Con.",
          "Mistwalker: 15 Con dan 15 Dex dulu. Lalu 2:1 Con dan Dex di Dread tinggi, atau kebalikannya di Dread rendah.",
          "Stormslinger physical: 10-15 Con atau 15-20 Con, tergantung penulis build-nya, sisanya Dex. Hybrid: 10 Dex, lalu 3 Dex, 1 Con, 2 Int, berulang.",
        ],
        en: [
          "Ranger: in a party 2:1 Dex and Con, solo 2:1 Con and Dex.",
          "Rogue: 2:1 Dex and Con.",
          "Mistwalker: 15 Con and 15 Dex first. Then 2:1 Con and Dex at high Dread, or the reverse at low Dread.",
          "Physical Stormslinger: 10 to 15 or 15 to 20 Con, depending on the build's author, the rest into Dex. Hybrid: 10 Dex, then 3 Dex, 1 Con, 2 Int, repeated.",
        ],
      },
    },
    {
      nama: t("Class Intelligence dan Faith: pembagian poin", "Intelligence and Faith classes: how to split points"),
      id: "Visionary dan Occultist masih terlalu baru untuk angka yang pasti. Untuk Visionary, seorang tester menyarankan Con lebih banyak dari biasanya dan sisanya Int.",
      en: "The Visionary and the Occultist are still too new for firm numbers. For the Visionary, one tester suggests more Con than usual and the rest into Int.",
      butir: {
        id: [
          "Wizard: Int sampai 100 mana, 15 Con, 10 Dex, lalu 2:1 Int dan Con. Sejak update, satu penulis build bilang Dex boleh dilewati.",
          "Gravewarden: 15 Int dulu, lalu 2:1 Int dan Con. Build burst dan build Black King memakai 2:1 Con dan Int. Sejak patch 1 Januari, heal-nya juga naik dengan Int.",
          "Bard: 20 Int dulu, lalu Con dan Int seimbang. Satu penulis build menyarankan 2:1 Int dan Con pada 1 Januari.",
          "Priest: healer 20 Faith, 20 Con, sisanya Faith. DPS 9 atau 19 Con, lalu hanya Faith.",
          "Paladin: tank 10 Faith dengan Priest atau 15 tanpa Priest, sisanya Con. DPS solo di Dread tinggi: 35 Con, lalu Faith.",
          "Warlock: 2:1 Faith dan Con. Untuk Malice solo, satu penulis build memakai Con dulu, lalu 1:1. Mulai Occultist dengan 2:1 yang sama.",
        ],
        en: [
          "Wizard: Int until 100 mana, 15 Con, 10 Dex, then 2:1 Int and Con. Since the update, one build's author says you can skip the Dex.",
          "Gravewarden: 15 Int first, then 2:1 Int and Con. The burst and Black King builds run 2:1 Con and Int. Since the 1 January patch, its healing grows with Int too.",
          "Bard: 20 Int first, then Con and Int evenly. One build's author suggested 2:1 Int and Con on 1 January.",
          "Priest: as a healer 20 Faith, 20 Con, the rest into Faith. As DPS 9 or 19 Con, then only Faith.",
          "Paladin: as a tank 10 Faith with a Priest or 15 without one, the rest into Con. Solo DPS at high Dread: 35 Con, then Faith.",
          "Warlock: 2:1 Faith and Con. For solo Malice, one build's author takes Con first, then 1:1. Start the Occultist with the same 2:1 split.",
        ],
      },
    },
    {
      nama: t("Kesalahan yang sering terjadi", "Common mistakes"),
      butir: {
        id: [
          "Mengikuti build Ranger, Rogue, Mistwalker, atau Stormslinger dari sebelum 31 Desember. Semuanya masih menulis Str.",
          "Mengisi Dex supaya jalan duluan. Dex tidak lagi menambah initiative.",
          "Menumpuk crit chance jauh di atas 30%. Nilainya turun dan tidak pernah mencapai 55%.",
          "Lupa menghitung poin dari skill tree, lalu berhenti satu atau dua poin sebelum passive.",
        ],
        en: [
          "Following a Ranger, Rogue, Mistwalker or Stormslinger build from before 31 December. Those still say Str.",
          "Putting points into Dex to act first. Dex no longer adds initiative.",
          "Stacking crit chance far past 30%. It counts for less and never reaches 55%.",
          "Forgetting the points from the skill tree, and stopping one or two points short of a passive.",
        ],
      },
      id: "Dua yang pertama datang dari panduan yang lebih tua dari update ini.",
      en: "The first two come from guides that are older than this update.",
    },
  ],
};
