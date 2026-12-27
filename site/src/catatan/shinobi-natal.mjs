// Halaman "Christmas & Ice Scythe" di panduan Shinobi Origins. Bahan: Christmas Update dan Christmas Patch (24 dan 25 Des 2026), layar game dari
// screenshot pemain, dan jawaban pemain di #questions Discord resminya sesudah patch itu. Pendapat pemain ditandai begitu. Tak ada yang diuji di dalam game.
import { g, t } from "./shinobi-gambar.mjs";

export const natal = {
  judul: t("Boss Natal, Candy Canes, dan Ice Scythe", "Christmas bosses, Candy Canes and the Ice Scythe"),
  ket: t(
    "Letak boss, cara cepat mengumpulkan Candy Canes, dan membuka 6 segel Ice Scythe. Dari catatan resmi, layar game, dan jawaban pemain setelah patch 25 Desember 2026.",
    "Where the bosses are, how to earn Candy Canes fast and how to break the 6 seals of the Ice Scythe. From the official notes, game screens and player answers after the 25 December 2026 patch.",
  ),
  baris: [
    {
      nama: t("Kapan event-nya berakhir?", "When does the event end?"),
      id: "Belum ada tanggal resmi. Update besar berikutnya sudah ditunda, dan halaman event resminya sekarang mencantumkan awal Januari 2027. Selesaikan yang kamu incar sebelum itu.",
      en: "There is no official date. The next big update has been postponed, and the official event page now lists early January 2027. Finish what you want before then.",
    },
    {
      nama: t("Letak tiga bossnya", "Where the three bosses are"),
      id: "Semuanya bisa ditandai dari peta dengan tombol TRACK. Dengan peta Kamui kamu tidak bisa langsung mendarat di Ice King. Titik terdekatnya Sand Village.",
      en: "You can mark all of them from the map with the TRACK button. The Kamui map cannot take you straight to the Ice King. The closest point is the Sand Village.",
      butir: {
        id: ["Santa: di luar gerbang Grass Village, lurus ke depan lalu sedikit ke kanan.", "Ice King: kiri bawah peta Sand Village.", "Raza: di Sand Village. Catatan patch tidak menyebut misi untuknya, jadi langsung cari dan lawan. Pemain menyebutnya paling mudah dari ketiganya."],
        en: ["Santa: outside the Grass Village gate, straight ahead and a bit to the right.", "Ice King: the lower left of the Sand Village map.", "Raza: in the Sand Village. The patch notes list no mission for him, so just find him and fight. Players call him the easiest of the three."],
      },
    },
    {
      nama: t("Apa yang memberi Candy Canes", "What gives Candy Canes"),
      id: "Angka Santa, Ice King, dan musuh lain dari catatan patch. Angka Raza dari pemain.",
      en: "The numbers for Santa, the Ice King and other enemies come from the patch notes. Raza's comes from players.",
      butir: {
        id: ["Ice King: 1.000 sampai 5.000.", "Santa: 1.000 sampai 2.000.", "Raza: sekitar 250, atau 500 dengan 2x Candy Canes.", "Musuh lain: 5 sampai 30.", "Kode SNOWY: 25.000. Cek dulu di halaman kode apakah masih aktif."],
        en: ["Ice King: 1,000 to 5,000.", "Santa: 1,000 to 2,000.", "Raza: about 250, or 500 with 2x Candy Canes.", "Other enemies: 5 to 30.", "The code SNOWY: 25,000. Check on the codes page whether it is still active."],
      },
    },
    {
      nama: t("Rute farm Candy Canes", "The Candy Cane route"),
      id: "Rute ini paling sering disarankan. Satu pemain mencatat sampai 30.000 Candy Canes dalam 15 menit dengan cara ini.",
      en: "This is the route players suggest most. One player counted up to 30,000 Candy Canes in 15 minutes with it.",
      langkah: {
        id: ["Cari server yang sepi, dan cek di peta bahwa Ice King sudah ada atau segera muncul.", "Beli 2x Candy Canes di Elf Shop. Harganya 500, berlaku 15 menit, dan bisa dibeli lagi tiap 1 jam.", "Kalahkan Ice King, lalu Raza, lalu Santa.", "Mereka muncul lagi setelah sekitar 10 menit, jadi pindah ke server sepi lain daripada menunggu."],
        en: ["Find a quiet server, and check on the map that the Ice King is up or about to appear.", "Buy 2x Candy Canes at the Elf Shop. It costs 500, lasts 15 minutes and can be bought again every 1 hour.", "Beat the Ice King, then Raza, then Santa.", "They return after about 10 minutes, so move to another quiet server instead of waiting."],
      },
    },
    {
      nama: t("Letak Elf Shop", "Where the Elf Shop is"),
      id: "Cari Pepper: satu di dekat Santa di Grass Village, satu lagi di dekat Ice King di Sand Village. Ada juga elf bernama Jingle, tapi di Sand Village dia kadang terjebak di dalam batu. Boost 2x yang kamu beli hanya berkurang selama kamu bermain.",
      en: "Look for Pepper: one near Santa in the Grass Village, another near the Ice King in the Sand Village. There is also an elf named Jingle, but in the Sand Village Jingle can be stuck inside a rock. The 2x boosts you buy only run down while you play.",
    },
    {
      nama: t("Beli apa dengan Candy Canes?", "What to buy with Candy Canes"),
      id: "Pedang dan outfit juga jatuh dari presents, jadi banyak pemain menyimpan Candy Canes untuk hal yang lebih sulit didapat.",
      en: "Swords and outfits also drop from presents, so many players save their Candy Canes for things that are harder to get.",
      butir: {
        id: ["Ice Scythe: 550.000. Pilihan kalau presents-nya tidak kunjung jatuh.", "Stat reset dan skill tree reset: kode sekarang jarang memberinya. Menurut seorang pemain, reset yang dibeli tersimpan di Inventory.", "2x Candy Canes: balik modal dari satu boss.", "2x Mastery: untuk menaikkan mata atau mode baru."],
        en: ["Ice Scythe: 550,000. The option if the present never drops.", "Stat resets and skill tree resets: codes rarely give them now. According to one player, resets you buy stay in your Inventory.", "2x Candy Canes: pays for itself with a single boss.", "2x Mastery: for leveling a new eye or mode."],
      },
    },
    {
      nama: t("Berapa lama sampai 550.000?", "How long until 550,000?"),
      id: "Pemain berpengalaman dengan 2x Candy Canes mencatat sampai 50.000 per jam, jadi sekitar 11 jam bermain. Kalau kamu masih butuh lama untuk mengalahkan Ice King, hitung lebih lama lagi.",
      en: "Experienced players with 2x Candy Canes count up to 50,000 an hour, so about 11 hours of play. If the Ice King still takes you a while, expect it to take longer.",
    },
    {
      nama: t("Dua cara mendapat Ice Scythe", "Two ways to get the Ice Scythe"),
      id: "Santa tidak bisa memberi scythe ini.",
      en: "Santa cannot give this scythe.",
      butir: {
        id: ["Dari Ice King: peluang 1%, atau 2% saat 2x Drops. Yang jatuh adalah Unique Limited Present. Pegang, lalu klik untuk membukanya.", "Dari Elf Shop: 550.000 Candy Canes.", "Kamu tidak bisa punya dua, baik dari drop maupun dari toko."],
        en: ["From the Ice King: a 1% chance, or 2% with 2x Drops. What drops is a Unique Limited Present. Hold it, then click to open it.", "From the Elf Shop: 550,000 Candy Canes.", "You cannot own two, neither from a drop nor from the shop."],
      },
      foto: [g("present", "Unique Limited Present, kado yang berisi Ice Scythe", "The Unique Limited Present, the gift that holds the Ice Scythe"), g("present-scythe", "Kado itu berubah menjadi Ice Scythe saat dibuka", "The present turns into the Ice Scythe when opened")],
    },
    {
      nama: t("Presents tidak pernah dobel", "Presents never repeat"),
      id: "Boss dan presents tidak memberi barang yang sudah kamu punya. Makin lengkap koleksimu, makin jarang presents jatuh, dan akhirnya berhenti. Jadi kalau Santa tidak memberi apa-apa lagi, mungkin kamu sudah punya semua barangnya.",
      en: "Bosses and presents never give an item you already own. The more you have, the fewer presents drop, until they stop. So if Santa gives you nothing anymore, you may already own everything he has.",
    },
    {
      nama: t("Cek peluang drop di dalam game", "Check drop chances in the game"),
      id: "Tekan tombol drop di sebelah bar health boss untuk melihat isinya dan peluangmu. Saat akhir pekan 2x Drops, angka di situ sudah dikali dua, jadi jangan dikalikan lagi.",
      en: "Press the drop button next to the boss's health bar to see what it can give and your chances. During a 2x Drops weekend those numbers are already doubled, so do not double them again.",
    },
    {
      nama: t("Urutan membuka 6 segel", "The order of the 6 seals"),
      id: "Ice Scythe datang tersegel. Selesaikan tugas tiap segel dengan scythe di tangan, lalu minta Blacksmith memecahkannya. Segel berikutnya terkunci sampai yang sebelumnya pecah.",
      en: "The Ice Scythe comes sealed. Do the task of each seal with the scythe in your hand, then have the Blacksmith break it. The next seal stays locked until the one before it is broken.",
      langkah: {
        id: ["Mulai dari bawah: First Frost.", "Lanjut ke kedua sisinya, boleh mulai dari mana saja. Kiri: Frostbite, lalu Shatter. Kanan: Glacier Breaker, lalu Winter Ward.", "Terakhir yang di atas: Absolute Winter."],
        en: ["Start at the bottom: First Frost.", "Go on with the two sides, in either order. Left: Frostbite, then Shatter. Right: Glacier Breaker, then Winter Ward.", "Last, the one at the top: Absolute Winter."],
      },
      foto: [g("seal-chained", "Tiga segel sudah pecah. Winter Ward dan Absolute Winter masih terkunci", "Three seals are broken. Winter Ward and Absolute Winter are still locked"), g("seals-broken", "Keenam segel sudah pecah dan rantainya hilang", "All six seals are broken and the chains are gone")],
    },
    {
      nama: t("Segel Frostbite: 20 full combo", "Frostbite seal: 20 full combos"),
      id: "Full combo berarti semua pukulan M1 mengenai musuh sampai dia terpental. Angka damage yang besar tidak dihitung. Pakai musuh sungguhan, bukan training log.",
      en: "A full combo means every M1 hit lands until the enemy is knocked away. A big damage number does not count. Use real enemies, not training logs.",
      foto: [g("frostbite", "Tugas Frostbite: 20 full combo dengan scythe di tangan, dan bonusnya", "The Frostbite task: 20 full combos with the scythe in your hand, and its bonus")],
    },
    {
      nama: t("Segel Glacier Breaker: 10 slam dari udara", "Glacier Breaker seal: 10 air slams"),
      id: "Banyak pemain mentok di sini. Mulai combo M1, lalu tahan Space (tombol lompat di HP) dari pukulan pertama sampai terakhir. Kamu naik bersama musuh dan membantingnya. Kalau tidak terhitung, coba tekan lompat baru di pukulan ke-4.",
      en: "Many players get stuck here. Start an M1 combo and keep holding Space (the jump button on mobile) from the first hit to the last. You go up with the enemy and slam it down. If it does not count, try pressing jump only at the 4th hit.",
      foto: [g("seal-glacier", "Tugas Glacier Breaker: banting 10 musuh dari udara", "The Glacier Breaker task: slam 10 enemies out of the air")],
    },
    {
      nama: t("Segel lain dan progres yang macet", "The other seals, and progress that is stuck"),
      id: "Untuk segel ini kami belum punya layar tugasnya, jadi isinya dari pemain. Kalau Absolute Winter tidak menghitung, kelima segel lainnya harus pecah dulu di Blacksmith.",
      en: "We have no screenshot of these tasks yet, so they come from players. If Absolute Winter does not count, the other five seals have to be broken at the Blacksmith first.",
      butir: {
        id: ["Winter Ward: tahan 20 pukulan dengan block sambil memegang scythe.", "Kalahkan satu boss, atau 6 musuh misi elite. Tugas ini sudah muncul di salah satu segel tengah, kemungkinan besar Shatter, dan Absolute Winter juga meminta boss.", "Habisi musuhnya dengan pukulan scythe, bukan jurus.", "Seorang pemain menyelesaikan Absolute Winter lewat dua misi rank A berlevel rendah di Grass Village."],
        en: ["Winter Ward: block 20 hits with the scythe in your hand.", "Defeat one boss, or 6 elite mission enemies. This task already shows up on one of the middle seals, most likely Shatter, and Absolute Winter asks for a boss too.", "Finish them with scythe hits, not jutsus.", "One player finished Absolute Winter with two low-level rank A missions in the Grass Village."],
      },
    },
    {
      nama: t("Bonus setelah semua segel pecah", "Bonuses with every seal broken"),
      id: "Angka damage di kartunya berbeda tiap pemain karena bergantung pada stat Weapon, jadi kami tidak menuliskan satu angka.",
      en: "The damage number on the card differs per player because it depends on the Weapon stat, so we do not list a single number.",
      butir: {
        id: ["+10% Ninjutsu, +5 block defense, dan +70% guard break.", "Pukulan beruntun memperlambat musuh sampai 30%, atau setengahnya pada pemain.", "Pukulan terakhir memunculkan garis es dari tanah, dan punya peluang 25% membekukan musuh."],
        en: ["+10% Ninjutsu, +5 block defense and +70% guard break.", "Hits in a row slow the enemy by up to 30%, or half of that on players.", "The last hit tears a line of ice out of the ground, and has a 25% chance to freeze the enemy."],
      },
      foto: [g("ice-scythe-card", "Kartu Ice Scythe saat masih tersegel", "The Ice Scythe card while it is still sealed")],
    },
    {
      nama: t("Perlu Ice Scythe atau cukup Blood Scythe?", "Ice Scythe, or is the Blood Scythe enough?"),
      id: "Menurut pemain, Blood Scythe dari Hidano memberi +10% Ninjutsu yang sama, dan bonus keduanya jalan hanya dengan dipasang. Kalau damage-mu dari jurus, kamu tidak rugi memakai Blood Scythe. Kejar Ice Scythe kalau kamu bertarung dengan senjata, atau suka tampilannya.",
      en: "According to players, Hidano's Blood Scythe gives the same +10% Ninjutsu, and both bonuses work just by having the weapon equipped. If your damage comes from jutsus, you lose nothing with the Blood Scythe. Go for the Ice Scythe if you fight with a weapon, or like how it looks.",
    },
    {
      nama: t("Memakai jurus scythe", "Using the scythe's skills"),
      id: "Scythe ini punya dua jurus yang dipakai berurutan. Tahan block dulu, lalu tekan tombol kunai.",
      en: "The scythe has two skills, used one after the other. Hold block first, then press the kunai button.",
      butir: {
        id: ["PC: tahan klik kanan, lalu tekan E.", "HP: tahan block. Kedua jurusnya muncul di slot kunai.", "Controller: tahan R1 atau RB, lalu tekan Square atau X."],
        en: ["PC: hold right click, then press E.", "Mobile: hold block. Both skills appear in the kunai slot.", "Controller: hold R1 or RB, then press Square or X."],
      },
    },
    {
      nama: t("Ice King Outfit", "Ice King Outfit"),
      id: "Outfit Limited untuk bertahan hidup. Beberapa pemain berpengalaman menaruhnya di urutan pertama karena pemulihannya ikut menambah pemulihan Kuromu Mode. Kebanyakan tetap memilih Obuto Outfit untuk +240 HP-nya.",
      en: "A Limited outfit for staying alive. A few experienced players rank it first because its healing adds to that of Kuromu Mode. Most still pick the Obuto Outfit for its +240 HP.",
      foto: [g("ice-king-outfit", "Kartu Ice King Outfit: +185 HP, +5% HP tiap 5 detik, dan +2% stamina per detik", "The Ice King Outfit card: +185 HP, +5% HP every 5 seconds and +2% stamina per second")],
    },
    {
      nama: t("Candy Cane Sword", "Candy Cane Sword"),
      id: "Greatsword Limited dengan ayunan lambat. Jurusnya menjatuhkan kado yang meledak di kepala musuh, dengan tombol yang sama seperti scythe.",
      en: "A Limited greatsword with slow swings. Its skill drops an exploding present on the enemy, with the same buttons as the scythe.",
      foto: [g("candy-cane-sword", "Kartu Candy Cane Sword. Angka damage-nya dari pemain dengan 2 poin Weapon", "The Candy Cane Sword card. The damage number is from a player with 2 Weapon points")],
    },
    {
      nama: t("Tips melawan boss Natal", "Tips for the Christmas bosses"),
      id: "Ketiganya membuat hand sign sebelum memakai jurus. Itu saat terbaik untuk menghentikannya.",
      en: "All three make hand signs before a skill. That is the best moment to stop them.",
      butir: {
        id: ["Pukul dengan serangan yang membuat stun saat hand sign muncul, dan jurusnya batal.", "Health boss naik untuk tiap pemain yang ikut memukul, dan menurut pemain tidak turun lagi saat mereka pergi. Kalau health-nya terlalu besar, pindah server.", "Terjebak di dalam kado Santa? Reset karaktermu."],
        en: ["Hit them with a stunning attack when the hand signs appear, and the skill is cancelled.", "A boss gains health for every player who hits it, and players say it does not drop when they leave. If its health is far too high, change servers.", "Stuck inside Santa's gift box? Reset your character."],
      },
    },
  ],
};
