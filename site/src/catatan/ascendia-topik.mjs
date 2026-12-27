// Halaman topik Ascendia Online (boss dan leveling ada di ascendia-rute.mjs): build (race, lineage, blessing, skill) dan perlengkapan (Krampus, senjata, forge). Angka item, skill,
// dan peluang dibaca dari kartu dan panel di dalam game (screenshot pemain di #general Discord resminya, 26 dan 27 Des 2026, dipotong
// tanpa chat dan nama). Pilihan build = pendapat pemain dari chat yang sama dan forum panduannya (terakhir diubah 20 Des 2026), dan
// halamannya menyebut begitu. Tak ada yang diuji di dalam game.
import { g, n } from "./ascendia-panduan.mjs";
import { boss, leveling } from "./ascendia-rute.mjs";
const G = "/assets/catatan/ascendia-online";
const halaman = (slug, nama, bagian, kelas) => ({
  ...bagian, soal: "kelas",
  kelas: { slug, nama, gambar: `${G}/kartu-${slug}.webp`, ...kelas, utama: { src: `${G}/atas-${slug}.webp`, lebar: 768, tinggi: 432, ...kelas.utama } },
});

const build = {
  judul: n("Build, race, lineage, dan blessing", "Builds, races, lineages and blessings"),
  ket: n(
    "Susunan yang paling sering disebut pemain sesudah Floor 3 dan update Natal, ditambah angka dari kartu skill di dalam game. Pilihan build adalah pendapat pemain, dibaca dari chat Discord resminya 26 dan 27 Desember 2026.",
    "The setups players name most often since Floor 3 and the Christmas update, plus numbers from the in-game skill cards. Build picks are player opinion, read from the official Discord chat on 26 and 27 December 2026.",
  ),
  baris: [
    { nama: n("Tiga build yang paling sering disebut", "The three builds players name most"),
      butir: {
        id: ["Cyborg + Otsutsuki + Sin of Wrath: paling serbaguna, dan ini yang paling sering disebut. Mode Cyborg memakan health, jadi pasang penyembuhan sebelum AFK.", "Monarch + Ackerman + Heavenly Restriction: serangan biasa terkuat ke boss, tapi Monarch butuh keberuntungan besar.", "Viltrumite + Ackerman + Heavenly Restriction: gaya main yang sama, ditambah bisa terbang. Seorang trial moderator mengukur damage-nya di bawah build Cyborg."],
        en: ["Cyborg + Otsutsuki + Sin of Wrath: the most versatile, and the one named most often. Cyborg's mode costs health, so set up a heal before you AFK.", "Monarch + Ackerman + Heavenly Restriction: the strongest basic attacks on bosses, but Monarch takes a lot of luck.", "Viltrumite + Ackerman + Heavenly Restriction: the same playstyle, plus flight. One trial moderator measured its damage below the Cyborg build."],
      },
      id: "Urutannya race, lineage, lalu blessing. Kalau baru mulai, main saja dengan hasil spin yang kamu punya, karena senjata dan level lebih terasa di awal.", en: "Listed as race, lineage, then blessing. If you are just starting, play what you rolled, because your weapon and level matter more early on." },
    { nama: n("Lineage: Ackerman atau Otsutsuki", "Lineage: Ackerman or Otsutsuki"),
      butir: {
        id: ["Ackerman: bonus damage yang selalu aktif, dan lebih besar lagi ke boss.", "Otsutsuki: damage-nya sekitar 10% di bawah Ackerman, tapi punya life steal.", "Hanma: damage-nya 1,75x, tapi cuma bertahan sekitar 15 detik. Banyak pemain sekarang menaruhnya di bawah dua lineage tadi.", "Gojo: Limitless membuatmu kebal 10 detik, dengan cooldown 70 detik kalau semua skill pengurang cooldown diambil."],
        en: ["Ackerman: a damage bonus that is always on, and larger against bosses.", "Otsutsuki: about 10% less damage than Ackerman, but it has life steal.", "Hanma: 1.75x damage, but only for about 15 seconds. Many players now rank it below the two above.", "Gojo: Limitless makes you invincible for 10 seconds, with a 70 second cooldown once every cooldown skill is taken."],
      },
      id: "Ackerman untuk damage murni, Otsutsuki kalau kamu sering kehabisan health.", en: "Pick Ackerman for pure damage, or Otsutsuki if you keep running out of health." },
    { nama: n("Kelebihan tiap race", "What each race is good at"),
      butir: {
        id: ["Cyborg: attack speed, damage, dan gerakan cepat.", "Viltrumite: damage dan terbang.", "Angel: penyembuhan, dan bisa terbang.", "Demon: damage, dengan skill yang mengambil kekuatan dari anggota party.", "Dwarf: satu-satunya race yang bisa menggabungkan senjata di Forge."],
        en: ["Cyborg: attack speed, damage and mobility.", "Viltrumite: damage and flight.", "Angel: healing, and it can fly.", "Demon: damage, with an ability that feeds on party members.", "Dwarf: the only race that can merge weapons at the Forge."],
      },
      id: "Simpan Dwarf di Storage Bag kalau kamu mendapatkannya, supaya bisa ditukar saat mau menempa. Pemain lain memakai slot karakter kedua untuk Dwarf, seharga 250 Crowns, dan memindahkan senjatanya lewat Bank di Merchant.", en: "If you roll a Dwarf, keep it in the Storage Bag so you can swap to it when it is time to forge. Other players use a second character slot for a Dwarf, at 250 Crowns, and move weapons through the Merchant's Bank." },
    { nama: n("Race Monarch", "The Monarch race"),
      butir: {
        id: ["Damage +30%, Stamina regen +25%, Move speed +15%.", "Defense, Stamina, dan Experience masing-masing +10%.", "Monarch's Domain: selama 15 detik, damage naik 25% dan gerakmu 30% lebih cepat. Pasukanmu menyerang 50% lebih cepat, dan tiap warrior mendapat shadow copy dengan 40% power.", "Command of the Monarch: menyuruh warrior yang aktif memakai signature attack ke monster dalam jarak 60 studs. Serangan Captain 50% lebih sakit."],
        en: ["Damage +30%, Stamina regen +25%, Move speed +15%.", "Defense, Stamina and Experience at +10% each.", "Monarch's Domain: for 15 seconds, deal 25% more damage and move 30% faster. Your army attacks 50% faster and each warrior gains a shadow copy at 40% power.", "Command of the Monarch: orders your active warriors to use their signature attacks on a monster within 60 studs. The Captain's attack deals 50% more damage."],
      },
      id: "Race Secret pertama, dengan peluang 0,05%. Pemain yang memilikinya bilang Monarch terasa lemah di awal dan baru kuat sesudah pasukannya lengkap. Angkanya dari gambar developer, 20 Desember 2026.", en: "The first Secret race, at 0.05% odds. Players who own it say Monarch feels weak early and only gets strong once the army is complete. The numbers are from the developer's image of 20 December 2026." },
    { nama: n("Mengisi pasukan Monarch", "Filling the Monarch's army"),
      butir: {
        id: ["Arise punya peluang 1% tiap kill yang dihitung milikmu. Trial moderator menulis peluang untuk boss cuma 0,5%.", "World boss dan boss Floor 3 tidak bisa dibangkitkan. Menurut seorang tester, Tusk juga tidak.", "Sampai 5 warrior bisa aktif, dan salah satunya menjadi Captain.", "Membangkitkan monster yang sama lagi menaikkan pangkatnya. Di layar bawah ini, 10 extraction dibutuhkan untuk menjadi Marshal."],
        en: ["Arise has a 1% chance per credited kill. A trial moderator wrote that bosses are only 0.5%.", "World bosses and Floor 3 bosses cannot be raised. A tester says Tusk can't be either.", "Up to 5 warriors can be active, and one of them is the Captain.", "Raising the same monster again ranks it up. On the screen below, it takes 10 extractions to reach Marshal."],
      },
      foto: [g("monarch-army", "Pasukan dengan The Crimson Knight sebagai Captain: +35,25% army DPS.", "An army with the Crimson Knight as Captain: +35.25% army DPS.", true)],
      id: "Yang paling dicari pemain adalah The Crimson Knight, Sin of Pride, dan Vaelrime.", en: "The ones players want most are the Crimson Knight, Sin of Pride and Vaelrime." },
    { nama: "Sin of Wrath",
      butir: {
        id: ["Skill aktifnya bertahan 30 detik dan memberi damage 2x senjatamu.", "Pemain bilang bonusnya paling terasa dengan senjata ringan satu tangan, tapi menurut seorang tester senjata berat tetap bisa lebih sakit karena damage dasarnya."],
        en: ["Its active ability lasts 30 seconds and deals 2x your current weapon.", "Players say light one-handed weapons gain the most from it, but a tester says heavy weapons can still hit harder thanks to their base damage."],
      },
      id: "Pilihan utama kalau race-mu Cyborg, karena skill Cyborg tetap bisa dipakai.", en: "The top choice if you are a Cyborg, because your Cyborg skills stay usable." },
    { nama: "Heavenly Restriction",
      butir: {
        id: ["1,7x sprint speed, 1,6x damage, dan attack speed sampai 2x lewat skill tree.", "Skill aktif dari race dan lineage mati selama bentuk ini aktif.", "Karena itu, jangan pasangkan dengan Cyborg. Life steal Otsutsuki juga ikut mati."],
        en: ["1.7x sprint speed, 1.6x damage, and up to 2x attack speed through the skill tree.", "Active race and lineage skills are disabled in this form.", "So don't pair it with Cyborg. You also lose the life steal from Otsutsuki."],
      },
      id: "Cocok dengan Ackerman yang bonusnya selalu aktif. Pemain Monarch menyalakan Monarch's Domain dulu, baru masuk ke bentuk ini.", en: "It fits Ackerman, whose bonus is always on. Monarch players use Monarch's Domain first, then switch to this form." },
    { nama: n("Star Platinum dan Sun Collar", "Star Platinum and the Sun Collar"),
      butir: {
        id: ["Stand bertahan 30 detik dan tidak memakai stamina. Butuh 10 detik tersimpan sebelum bisa dipanggil lagi.", "Sun Collar menambah damage Star Platinum +100% dan stamina regen +25%.", "Sun Collar berasal dari bundle terbatas, bukan drop boss."],
        en: ["The stand lasts 30 seconds and uses no stamina. It needs 10 seconds stored before it can be summoned again.", "The Sun Collar adds +100% damage to Star Platinum and +25% stamina regen.", "The Sun Collar came from a limited bundle, not from a boss."],
      },
      foto: [g("sun-collar", "Kartu Sun Collar di inventory.", "The Sun Collar card in the inventory.")],
      id: "Tanpa Sun Collar, pemain menyarankan blessing lain.", en: "Without the Sun Collar, players suggest another blessing." },
    { nama: n("Blessing lainnya", "The other blessings"),
      butir: {
        id: ["Godspeed: bentuk khusus dengan 2x sprint speed dan 2x attack speed.", "Phoenix: saat mati, kamu bangkit lagi. Kalau sudah maksimal, health dan stamina kembali penuh. Ada juga mount yang bisa terbang.", "Sunshine: sampai 20% damage resistance dan 1,8x damage boost. Paling bagus dengan Divine Axe Rhitta."],
        en: ["Godspeed: a form with 2x sprint speed and 2x attack speed.", "Phoenix: you rise again when you die, with full health and stamina once maxed. It also comes with a flying mount.", "Sunshine: up to 20% damage resistance and a 1.8x damage boost. Best with the Divine Axe Rhitta."],
      },
      id: "Angkanya disalin pemain dari keterangan di dalam game dan bisa berubah di update berikutnya.", en: "The numbers were copied by players from the in-game descriptions and may change in the next update." },
    { nama: n("Build tongkat dan jarak jauh", "Staff and ranged build"),
      butir: {
        id: ["Viltrumite, lineage Ackerman atau Otsutsuki, dan Sin of Wrath.", "Pakai Orb of Magic dari Tusk. Menurut pemain, orb ini menggandakan damage tongkat, yaitu 2x."],
        en: ["Viltrumite, the Ackerman or Otsutsuki lineage, and Sin of Wrath.", "Wear the Orb of Magic from Tusk. Players say it doubles staff damage, to 2x."],
      },
      id: "Blessing-nya masih diperdebatkan: ada pemain yang bilang Sin of Wrath justru melemahkan tongkat. Tongkat level 200 yang dicari adalah Scepter of the Underworld dari Overlord.", en: "The blessing is disputed: one player says Sin of Wrath actually weakens staffs. The level 200 staff to look for is the Scepter of the Underworld from the Overlord." },
    { nama: n("Skill dari boss", "Skills from bosses"),
      butir: {
        id: ["Prideful, dari Sin of Pride (0,1%): monster yang levelnya sama atau di bawahmu tidak bisa membuatmu terpental, stun, atau beku. Selalu aktif, dan jadi andalan untuk AFK.", "Ruler's Authority, menurut pemain dari The Crimson Knight: mencengkeram monster dalam jarak 35 studs dan membantingnya sebesar 4,5x ayunan. Boss tidak bisa dicengkeram. Cooldown 45 detik, stamina 15%.", "Frost Breath, dari Vaelrime: semburan es 3 detik setara 7 ayunan. Cooldown 18 detik, stamina 20%.", "Saint's Grace: menyembuhkanmu dan seluruh party sebesar 10% health-mu. Cooldown 15 detik, stamina 25%. Asalnya belum kami temukan."],
        en: ["Prideful, from Sin of Pride (0.1%): monsters at or below your level can't knock you down, stun you or freeze you. It is always on, and the key skill for AFK.", "Ruler's Authority, from the Crimson Knight according to players: seizes monsters within 35 studs and slams them for 4.5x a swing. Bosses can't be seized. 45 second cooldown, 15% stamina.", "Frost Breath, from Vaelrime: a 3 second cone of frost worth 7 swings. 18 second cooldown, 20% stamina.", "Saint's Grace: heals you and your whole party for 10% of your health. 15 second cooldown, 25% stamina. We have not found where it drops."],
      },
      foto: [g("boss-skills", "Empat kartu skill boss dari dalam game.", "Four boss skill cards from the game.")],
      id: "Prideful tidak menahan serangan Krampus, yang tetap bisa mementalkanmu.", en: "Prideful does not stop Krampus, who can still knock you back." },
    { nama: n("Urutan mengisi skill point", "Where to spend skill points first"),
      langkah: {
        id: ["Penyembuhan di pohon ki.", "Endless Stride, supaya lari tidak memakan stamina.", "Penguat senjata yang kamu pakai.", "Penguat blessing.", "Penguat race."],
        en: ["The heal in the ki tree.", "Endless Stride, so sprinting costs no stamina.", "Buffs for the weapon you use.", "Blessing buffs.", "Race buffs."],
      },
      id: "Urutan dari seorang trial moderator. Menurut pemain, poinnya kembali saat kamu mengganti race, lineage, atau blessing.", en: "This order comes from a trial moderator. Players say the points come back when you change race, lineage or blessing." },
    { nama: n("Pity spin", "Spin pity"),
      butir: {
        id: ["Race dan Lineage dijamin Legendary dalam 45 spin. Sisa hitungannya terlihat di layar Destiny.", "Jaminan itu untuk Legendary, bukan untuk Divine atau Monarch.", "Cyborg termasuk Legendary, jadi pemain sering mendapatkannya lewat pity."],
        en: ["Race and Lineage guarantee a Legendary within 45 spins. The Destiny screen shows how many are left.", "The guarantee is for a Legendary, not for a Divine race or Monarch.", "Cyborg is a Legendary, so many players get it through pity."],
      },
      id: "Kalau spin dari kode belum cukup untuk mencapai jaminan, kumpulkan dulu.", en: "If the spins from codes don't reach the guarantee yet, save them up first." },
    { nama: "Storage Bag",
      butir: {
        id: ["Menyimpan 1 race, 1 lineage, dan 1 blessing untuk slot karakter itu.", "Simpan milikmu, spin untuk yang baru, lalu tukar kembali kapan saja."],
        en: ["Keeps 1 race, 1 lineage and 1 blessing for that character slot.", "Put yours in, spin for a new one, and swap back any time."],
      },
      foto: [g("storage-bag", "Storage Bag berisi race, lineage, dan blessing cadangan.", "A Storage Bag holding a spare race, lineage and blessing.")],
      id: "Dibuka dari Customize, lalu Destiny. Jangan spin sebelum race bagusmu masuk ke sini.", en: "Open it from Customize, then Destiny. Don't spin before your good race is in here." },
  ],
};

const perlengkapan = {
  judul: n("Krampus, senjata, dan Forge", "Krampus, weapons and the Forge"),
  ket: n(
    "Drop Krampus dan statnya dibaca dari panel boss dan kartu item di dalam game, 26 dan 27 Desember 2026. Damage di kartu ikut berubah menurut quality dan level upgrade, jadi yang ditulis di sini adalah stat yang tetap.",
    "Krampus drops and their stats, read from the boss panel and item cards in the game on 26 and 27 December 2026. The damage on a card changes with quality and upgrades, so this page lists the stats that stay the same.",
  ),
  baris: [
    { nama: n("Cara melawan Krampus", "How to fight Krampus"),
      langkah: {
        id: ["Capai level 15, lalu buka Menu dan Travel. Lantai Natal punya pilihan sendiri di sana.", "Pergi ke Krampus's Court. Krampus level 150 dan muncul lagi sekitar 1 menit sesudah dikalahkan.", "Beri minimal 600.000 damage. Hitunganmu terlihat di layar.", "Kalau levelmu rendah, pakai senjata yang cepat. Tiap pukulan memberi minimal 2.500 damage, jadi paling banyak 240 pukulan sudah cukup."],
        en: ["Reach level 15, then open Menu and Travel. The Christmas floor has its own entry there.", "Go to Krampus's Court. Krampus is level 150 and returns about 1 minute after he is beaten.", "Deal at least 600,000 damage. Your count shows on screen.", "At a low level, use a fast weapon. Every hit deals at least 2,500 damage, so 240 hits at most are enough."],
      },
      foto: [g("krampus-boss", "Krampus, level 150, saat mengeluarkan serangan esnya.", "Krampus, level 150, during his ice attack.", true)],
      id: "Tiap kill yang memenuhi syarat memberi 1.000 Candys dan sekitar 1.000 EXP. Bagus untuk berburu item, kurang bagus untuk naik level.", en: "Every kill that counts gives 1,000 Candys and about 1,000 EXP. Great for items, poor for leveling." },
    { nama: n("Peluang drop Krampus", "Krampus drop rates"),
      butir: {
        id: ["5 item Divine: 0,1% masing-masing.", "9 item Legendary: 1% masing-masing.", "1 armor Rare: 5%.", "Dengan drop 3x dan luck akhir pekan 2x, peluangnya menjadi 6x.", "Title Lord of Greed menambahnya sampai 7,2x. Title itu didapat sesudah membuka 1.000 S chest, dan dipasang di Settings, bagian Titles."],
        en: ["5 Divine items: 0.1% each.", "9 Legendary items: 1% each.", "1 Rare armor: 5%.", "With 3x drops and the 2x weekend luck, the odds become 6x.", "The Lord of Greed title takes that to 7.2x. It is earned by opening 1,000 S chests, and you equip it under Settings, Titles."],
      },
      foto: [g("krampus-drops", "Panel drop Krampus dengan luck 6x. Angka yang dicoret adalah peluang dasarnya.", "The Krampus drop panel at 6x luck. The crossed-out numbers are the base odds.")],
      id: "Peluang dasarnya tertulis di panel boss, lalu dikalikan luck yang sedang kamu punya.", en: "The boss panel lists the base odds, which are then multiplied by the luck you have at the time." },
    { nama: n("Lima drop Divine", "The five Divine drops"),
      id: "Krampus Spear paling sering disebut terbaik oleh pemain, dan Krampus Chainwarden armor terkuat yang pernah kami lihat kartunya.", en: "Krampus Spear is the one players call best most often, and Krampus Chainwarden is the strongest armor we have seen a card for.",
      foto: [
        g("i-krampus-spear", "Krampus Spear, level 200. Ayunan 0,47 detik, crit 20%.", "Krampus Spear, level 200. 0.47s swing, 20% crit."),
        g("i-krampus-chainwarden", "Krampus Chainwarden, level 200. +1.320 health, damage yang diterima -30%.", "Krampus Chainwarden, level 200. +1,320 health, -30% damage taken."),
        g("i-baruka-ice-dagger", "Baruka Ice Dagger, level 193. Ayunan 0,32 detik, crit 30%.", "Baruka Ice Dagger, level 193. 0.32s swing, 30% crit."),
        g("i-candy-cane-rapier", "Candy Cane Rapier, level 185. Ayunan 0,32 detik, crit 30%.", "Candy Cane Rapier, level 185. 0.32s swing, 30% crit."),
        g("i-aurora-scythe", "Aurora Scythe, level 130. Ayunan 0,54 detik, crit 20%.", "Aurora Scythe, level 130. 0.54s swing, 20% crit."),
      ] },
    { nama: n("Drop Legendary", "The Legendary drops"),
      id: "Ada juga Aurora Staff, level 144, dengan ayunan 0,85 detik. Tiga Legendary lain di panel belum kami lihat kartunya, jadi namanya tidak kami tulis.", en: "There is also the Aurora Staff, level 144, with a 0.85s swing. We have not seen cards for the other three Legendaries on the panel, so we leave their names out.",
      foto: [
        g("i-yule-axe", "Yule Axe, level 180. Ayunan 0,66 detik, crit 18%.", "Yule Axe, level 180. 0.66s swing, 18% crit."),
        g("i-froststar", "Froststar, level 170. Ayunan 0,48 detik, crit 20%.", "Froststar, level 170. 0.48s swing, 20% crit."),
        g("i-krampus-hammer", "Krampus Hammer, level 160. Ayunan 0,69 detik, crit 15%.", "Krampus Hammer, level 160. 0.69s swing, 15% crit."),
        g("i-candy-cane-carver", "Candy Cane Carver, level 135. Ayunan 0,32 detik, crit 30%.", "Candy Cane Carver, level 135. 0.32s swing, 30% crit."),
        g("i-nutcracker-captain", "Nutcracker Captain. +810 health, damage yang diterima -17%.", "Nutcracker Captain. +810 health, -17% damage taken."),
      ] },
    { nama: n("Krampus Spear atau Yule Axe", "Krampus Spear or Yule Axe"),
      butir: {
        id: ["Mastered +20 dengan quality 100%, Krampus Spear memberi 8.967 damage tiap 0,47 detik.", "Mastered +20 dengan quality 98,9%, Yule Axe memberi 8.371 damage tiap 0,66 detik.", "Senjata Mastered butuh 4 salinan. Peluang Yule Axe 1%, sedangkan Krampus Spear 0,1%."],
        en: ["At Mastered +20 and 100% quality, a Krampus Spear hits for 8,967 every 0.47 seconds.", "At Mastered +20 and 98.9% quality, a Yule Axe hits for 8,371 every 0.66 seconds.", "A Mastered weapon takes 4 copies. Yule Axe drops at 1%, Krampus Spear at 0.1%."],
      },
      foto: [g("nutcracker", "Yule Axe yang dipakai bersama armor Nutcracker Captain.", "A Yule Axe worn with the Nutcracker Captain armor.")],
      id: "Yule Axe jauh lebih mudah dilengkapi. Tapi seorang trial moderator menulis senjata ini akan di-nerf, tanpa tanggal, jadi pikirkan dulu sebelum menghabiskan banyak bahan.", en: "The Yule Axe is far easier to finish. A trial moderator did write that it will be nerfed, with no date, so think twice before you pour materials into it." },
    { nama: n("Belanja Candys", "Spending Candys"),
      butir: {
        id: ["Cape seperti Krampus's Cape: 25.000 Candys, atau 25 kill.", "Santa's Sack: 60.000 Candys, atau 60 kill.", "Stat keduanya sekarang sama: Defense +24%, stamina regen +24%, dan health regen +24%."],
        en: ["Capes such as Krampus's Cape: 25,000 Candys, or 25 kills.", "Santa's Sack: 60,000 Candys, or 60 kills.", "Their stats are the same right now: +24% Defense, +24% stamina regen and +24% health regen."],
      },
      foto: [g("i-krampuss-cape", "Krampus's Cape, 25.000 Candys.", "Krampus's Cape, 25,000 Candys."), g("i-santas-sack", "Santa's Sack, 60.000 Candys.", "Santa's Sack, 60,000 Candys.")],
      id: "Beli cape dulu karena lebih murah. Tapi seorang tester menulis stat cape itu keliru dan yang benar milik Santa's Sack, jadi cape bisa saja diturunkan nanti.", en: "Get a cape first because it is cheaper. A tester did write that the cape stats are a mistake and only Santa's Sack is correct, so capes may be lowered later." },
    { nama: n("Senjata level 200 di luar event", "Level 200 weapons outside the event"),
      foto: [
        g("i-scepter", "Scepter of the Underworld, dari Overlord. Ayunan 0,85 detik, crit 18%.", "Scepter of the Underworld, from the Overlord. 0.85s swing, 18% crit."),
        g("i-rose-sword", "Rose Sword, menurut pemain dari Cerberus. Ayunan 0,53 detik, crit 18%.", "Rose Sword, from Cerberus according to players. 0.53s swing, 18% crit."),
      ],
      id: "Overlord juga menjatuhkan Caldera, pedang berat Legendary dengan ayunan 0,67 detik dan crit 15%.", en: "The Overlord also drops Caldera, a heavy Legendary weapon with a 0.67s swing and 15% crit." },
    { nama: n("Menggabungkan senjata sampai Mastered", "Merging weapons up to Mastered"),
      langkah: {
        id: ["Pakai race Dwarf, karena cuma Dwarf yang bisa menggabungkan.", "Gabungkan 2 salinan senjata yang sama menjadi Enhanced.", "Ulangi dengan 2 salinan lain, sehingga kamu punya 2 Enhanced.", "Gabungkan 2 Enhanced itu menjadi 1 Mastered, yang damage-nya 60% lebih besar."],
        en: ["Play as a Dwarf, because only Dwarves can merge.", "Merge 2 copies of the same weapon into an Enhanced one.", "Do it again with 2 more copies, so you have 2 Enhanced.", "Merge those 2 Enhanced into 1 Mastered, which deals 60% more damage."],
      },
      foto: [g("forge-merge", "Layar Merge: 25 Crowns dan 1 Moonstone untuk Rose Sword Mastered.", "The Merge screen: 25 Crowns and 1 Moonstone for a Mastered Rose Sword.")],
      id: "Senjata hasil Merge memakai quality yang lebih baik dan level upgrade yang lebih tinggi dari kedua salinannya. Armor tidak bisa digabungkan.", en: "A merged weapon keeps the better quality and the higher upgrade level of the two copies. Armor can't be merged." },
    { nama: n("Arti quality", "What quality means"),
      butir: {
        id: ["Quality cuma memengaruhi damage, begitu tulisan di kartunya.", "Quality 100% memberi damage +30%, dan 93,8% memberi +26,3%.", "Tingkatnya dari bawah: Poor, Average, Excellent, Masterpiece, lalu Perfect."],
        en: ["Quality only affects damage, as the card itself says.", "100% quality gives +30% damage, and 93.8% gives +26.3%.", "From the bottom up: Poor, Average, Excellent, Masterpiece, then Perfect."],
      },
      id: "Reroll di Forge mengganti quality. Karena Merge memakai quality terbaik, cukup satu salinan yang bagus.", en: "Reroll at the Forge changes the quality. Since Merge keeps the best one, a single good copy is enough." },
    { nama: n("Upgrade senjata", "Upgrading weapons"),
      butir: {
        id: ["Bahannya Marks dan crystal sesuai rarity item.", "Menurut pemain, upgrade bisa gagal. Kalau gagal, coba lagi.", "Level tertinggi yang kami lihat +20."],
        en: ["It costs Marks and crystals that match the item's rarity.", "Players say upgrades can fail. If one does, try again.", "The highest level we have seen is +20."],
      },
      id: "Tidak ada pemain yang melaporkan levelnya turun saat gagal, tapi developer juga belum menjelaskannya.", en: "No player reported losing levels on a fail, but the developer has not explained it either." },
    { nama: n("Armor yang layak dipakai", "Armor worth wearing"),
      butir: {
        id: ["Krampus Chainwarden: +1.320 health, damage yang diterima -30%.", "Shadow Armor: 1.180 health, peluang 0,01% dari The Crimson Knight.", "Nutcracker Captain: +810 health, damage yang diterima -17%.", "Crimson Armor: +590 health, damage yang diterima -24%."],
        en: ["Krampus Chainwarden: +1,320 health, -30% damage taken.", "Shadow Armor: 1,180 health, a 0.01% drop from the Crimson Knight.", "Nutcracker Captain: +810 health, -17% damage taken.", "Crimson Armor: +590 health, -24% damage taken."],
      },
      foto: [g("i-crimson-armor", "Crimson Armor dari The Crimson Knight.", "Crimson Armor from the Crimson Knight.")],
      id: "Nutcracker Captain paling mudah didapat selama event Natal, dengan peluang 1%.", en: "Nutcracker Captain is the easiest to get while the Christmas event is open, at 1%." },
    { nama: n("Berat perlengkapan", "Gear weight"),
      id: "Tiap item punya berat, dan totalnya menentukan loadout-mu Light, Medium, atau Heavy. Di layar stat seorang pemain level 200, loadout Light menambah stamina regen 18,2%.", en: "Every item has a weight, and the total decides whether your loadout is Light, Medium or Heavy. On one level 200 player's stat screen, a Light loadout added 18.2% stamina regen." },
  ],
};

export const topik = [
  halaman("builds", "Builds", build, {
    judul: n("Build terbaik Ascendia Online", "Ascendia Online best builds"),
    topik: n("Race, Lineage, Blessing & Skill Boss", "Races, Lineages, Blessings & Boss Skills"),
    kartu: n("Tiga build teratas, Monarch, skill boss, dan pity.", "The top three builds, Monarch, boss skills and pity."),
    ringkas: n("Kombinasi race, lineage, dan blessing pilihan pemain, pasukan Monarch, skill boss, dan pity spin.", "The race, lineage and blessing combos players pick, the Monarch army, boss skills and spin pity."),
    utama: { posisi: 14, id: "Sin of Wrath. Gambar: Joycade Studios", en: "Sin of Wrath. Art: Joycade Studios" },
    fakta: [[n("Paling disebut", "Most named"), n("Cyborg, Otsutsuki, Sin of Wrath", "Cyborg, Otsutsuki, Sin of Wrath")], [n("Untuk boss", "For bosses"), n("Ackerman dan Heavenly Restriction", "Ackerman and Heavenly Restriction")], [n("Pity", "Pity"), n("Legendary dalam 45 spin", "Legendary within 45 spins")]],
  }),
  halaman("gear", "Krampus & Gear", perlengkapan, {
    judul: n("Drop Krampus dan senjata Ascendia Online", "Ascendia Online Krampus drops and weapons"),
    topik: n("Stat, Peluang & Cara Merge", "Stats, Odds & Merging"),
    kartu: n("Peluang drop, stat item Natal, dan cara membuat Mastered.", "Drop odds, Christmas item stats and how to make a Mastered."),
    ringkas: n("Peluang drop Krampus, stat senjata dan armor Natal, belanja Candys, Merge, dan quality.", "Krampus drop odds, stats of the Christmas weapons and armor, what to buy with Candys, merging and quality."),
    utama: { posisi: 6, id: "Gambar item: Joycade Studios", en: "Item art: Joycade Studios" },
    fakta: [[n("Syarat", "Needed"), n("Level 15 dan 600.000 damage", "Level 15 and 600,000 damage")], [n("Divine", "Divine"), n("0,1% per item", "0.1% per item")], [n("Mastered", "Mastered"), n("4 salinan, +60% damage", "4 copies, +60% damage")]],
  }),
  halaman("bosses", "Bosses", boss, {
    judul: n("Boss Ascendia Online", "Ascendia Online bosses"),
    topik: n("Lokasi, Boss Rahasia & Drop", "Locations, Secret Bosses & Drops"),
    kartu: n("Lokasi boss utama, dua boss rahasia, dan drop-nya.", "Where the main bosses are, two secret ones and drops."),
    ringkas: n("Lokasi boss Floor 1 sampai Underworld, cara memanggil Vespera dan The Crimson Knight, parry, dan drop.", "Boss locations from Floor 1 to the Underworld, how to reach Vespera and the Crimson Knight, parrying and drops."),
    utama: { posisi: 30, id: "Gambar: Joycade Studios", en: "Art: Joycade Studios" },
    fakta: [[n("Boss rahasia", "Secret bosses"), n("Vespera dan The Crimson Knight", "Vespera and the Crimson Knight")], [n("Sering dipakai AFK", "Popular for AFK"), n("Vaelrime, menara Floor 2", "Vaelrime, Floor 2 tower")], [n("Boss terakhir", "Last boss"), n("Overlord di The Underworld", "The Overlord in The Underworld")]],
  }),
  halaman("leveling", "Leveling", leveling, {
    judul: n("Rute leveling Ascendia Online", "Ascendia Online leveling guide"),
    topik: n("Cara Cepat Level 1 sampai 200", "The Fast Way from Level 1 to 200"),
    kartu: n("Rute level 1-200, pindah floor, dan putaran boss.", "The route from 1-200, changing floors and boss loops."),
    ringkas: n("Rute level 1 sampai 200, cara pindah ke Floor 2 dan 3, quest board terbaik, dan putaran boss untuk EXP.", "The route from level 1 to 200, how to reach Floors 2 and 3, the best quest boards and boss loops for EXP."),
    utama: { posisi: 45, id: "Bocoran Floor 4. Gambar: Joycade Studios", en: "Floor 4 preview. Art: Joycade Studios" },
    fakta: [[n("Batas level", "Level cap"), n("200", "200")], [n("Level 40 sampai 70", "Level 40 to 70"), n("Vespera di Floor 1", "Vespera on Floor 1")], [n("Level 70 sampai 190", "Level 70 to 190"), n("Menara Floor 2", "The Floor 2 tower")]],
  }),
];
