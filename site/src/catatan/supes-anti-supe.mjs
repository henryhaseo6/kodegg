// Halaman "Supe Slayer & Rare Dealer" di panduan SUPES. Bahan: kartu Events, Rare Dealer, Gun Customisation, Crafting, Missions, Insurance, dan FAQ
// di Trello resminya (file ekspor dari pemilik situs, diubah 24 dan 25 Des 2026), patch #updates 19 sampai 27 Des 2026, kartu peluru di layar
// gunsmith (screenshot pemain 27 Des), dan jawaban pemain di #questions dan #general. Tidak ditulis: harga Robux, dan jadwal muncul Supe Slayer
// (tak ada sumbernya). Trello menulis token bisa dibeli dengan uang, tapi dua pemain gagal pada 26 Des, jadi keduanya ditulis. Tak ada yang diuji.
import { g, t } from "./supes-gambar.mjs";

export const antiSupe = {
  judul: t("Supe Slayer, peluru khusus, dan Rare Dealer", "Supe Slayer, special rounds and the Rare Dealer"),
  ket: t(
    "Cara melawan supe tanpa power: pedang Supe Slayer, peluru khusus, dan dealer langka. Dari Trello resmi, 25 Desember 2026, dan patch sampai 27 Desember.",
    "How to fight supes without a power: the Supe Slayer sword, special rounds and the rare dealer. From the official Trello, 25 December 2026, and the patches up to 27 December.",
  ),
  baris: [
    {
      nama: t("Cara mendapat pedang Supe Slayer", "How to get the Supe Slayer sword"),
      id: "Kalahkan bos Supe Slayer di event-nya, atau beli pedangnya dari Rare Dealer seharga $32,000. Pedang ini hanya bisa dipakai kalau kamu tidak punya power.",
      en: "Beat the Supe Slayer boss in his event, or buy the sword from the Rare Dealer for $32,000. You can only use it if you have no power.",
      butir: {
        id: [
          "Bos-nya selalu menjatuhkan pedang. Armour dan mask-nya masing-masing punya peluang 1%. Menurut pemain, set ini cuma kosmetik.",
          "Supe Slayer muncul sendiri. Jadwalnya tidak ditulis di Trello, dan pemain juga belum tahu.",
          "Event-nya juga bisa dimulai dengan token di tab Events. Menurut Trello harganya $12,500 dan 6 Gems, tapi beberapa pemain melapor tidak bisa membelinya dengan uang.",
          "Outfit Supe Slayer dipakai bersama di semua character slot sejak 25 Desember.",
        ],
        en: [
          "The boss always drops the sword. His armour and mask each have a 1% chance. Players say the set is cosmetic only.",
          "The Supe Slayer shows up on his own. The Trello does not give a schedule, and players do not know it either.",
          "You can also start the event with a token from the Events tab. The Trello lists it at $12,500 and 6 Gems, but some players report they could not buy it with cash.",
          "The Supe Slayer outfit has been shared across all character slots since 25 December.",
        ],
      },
      foto: [g("slayer-sword", "Pedang Supe Slayer di punggung pemain", "The Supe Slayer sword on a player's back")],
    },
    {
      nama: t("Arti tiga bar di pedang Supe Slayer", "What the three bars on the Supe Slayer sword mean"),
      id: "Bar itu nyawa pedangnya. Kamu mulai dengan 3, dan pedangnya hilang kalau ketiganya habis. Menurut seorang pemain, nyawanya cuma berkurang kalau kamu dibunuh pemain lain.",
      en: "The bars are the sword's lives. You start with 3, and you lose the sword once all of them are gone. One player says you only lose a life when another player kills you.",
      butir: {
        id: [
          "Ambil pedang Supe Slayer kedua untuk mengisi lagi nyawanya. Sejak 26 Desember gamenya bertanya apakah kamu mau mengisi atau menukar.",
          "Serum V tidak mengisi nyawa pedang.",
          "Pedangnya tidak bisa dipakai saat Sandevistan aktif, sejak 26 Desember.",
        ],
        en: [
          "Pick up a second Supe Slayer sword to refill the lives. Since 26 December the game asks whether you want to replenish or swap.",
          "Serum V does not refill the sword's lives.",
          "Since 26 December you cannot use the sword while the Sandevistan is active.",
        ],
      },
    },
    {
      nama: t("Memasang peluru khusus", "Fitting special rounds"),
      id: "Ada lima jenis peluru khusus, dan satu senjata hanya bisa memakai satu jenis sekaligus.",
      en: "There are five kinds of special rounds, and a gun can only use one kind at a time.",
      langkah: {
        id: ["Pergi ke gun store dan bicara dengan dealer-nya.", "Pilih Customise my guns, lalu buka tab Upgrades.", "Pilih peluru di bagian Rounds. Panel kanan membandingkan senjatamu sebelum dan sesudahnya."],
        en: ["Go to a gun store and talk to the dealer.", "Pick Customise my guns, then open the Upgrades tab.", "Choose a round under Rounds. The panel on the right compares your gun before and after."],
      },
      foto: [g("rounds", "Lima peluru khusus di gunsmith. Neutraliser sedang terpasang", "The five special rounds at the gunsmith, with Neutraliser fitted", true)],
    },
    {
      nama: t("Anti-supe rounds", "Anti-supe rounds"),
      id: "Menembus 50% resistance supe. Dibuat di gunsmith dengan V vial, mulai level 10.",
      en: "Pierce 50% of a supe's resistance. You make them at the gunsmith with V vials, from level 10.",
      butir: {
        id: ["Kekurangannya: damage 20% lebih kecil ke pemain tanpa power, dan recoil vertikal 15% lebih besar.", "Supe juga bisa memakainya."],
        en: ["The downsides: 20% less damage to players without a power, and 15% more vertical recoil.", "Supes can use them too."],
      },
      foto: [g("anti-supe-rounds", "Anti-supe rounds: menembus 50%, -20% ke non-supe, dan +15% recoil", "Anti-supe rounds: pierce 50%, -20% vs non-supes and +15% recoil", true)],
    },
    {
      nama: t("Neutraliser rounds", "Neutraliser rounds"),
      id: "Menembus 74% resistance supe, tapi hanya untuk pemain tanpa power.",
      en: "Pierce 74% of a supe's resistance, but only for players without a power.",
      butir: {
        id: [
          "Butuh Neutraliser round kit. Satu kit untuk satu senjata.",
          "Bank heist memberi peluang 8% untuk mendapat kit ini.",
          "Kartunya juga bertuliskan Limited. Belum ada penjelasan resmi, tapi menurut beberapa pemain peluru ini hilang kalau kamu mati dan kehilangan senjatanya.",
        ],
        en: [
          "They need a Neutraliser round kit. One kit works on one gun.",
          "The Bank heist has an 8% chance to give a kit.",
          "The card also says Limited. There is no official explanation, but several players say the rounds are gone if you die and lose the gun.",
        ],
      },
      foto: [g("neutraliser-rounds", "Neutraliser rounds: menembus 74% resistance supe, khusus non-supe", "Neutraliser rounds: pierce 74% supe resistance, non-supes only", true)],
    },
    {
      nama: t("Peluru mana yang dipilih", "Which rounds to pick"),
      id: "Tidak ada angka damage resmi untuk Hellfire, Explosive, dan Incendiary, jadi ini pendapat pemain.",
      en: "There are no official damage numbers for Hellfire, Explosive and Incendiary, so this is what players say.",
      butir: {
        id: [
          "Neutraliser untuk legendary yang tebal, seperti The Patriot dan Soldier Man.",
          "Hellfire untuk melawan pemain Cyberware, karena menurut banyak pemain perisainya cepat pecah.",
          "Anti-supe kalau kamu punya power, karena Neutraliser tidak bisa kamu pakai.",
        ],
        en: [
          "Neutraliser for tough legendaries such as The Patriot and Soldier Man.",
          "Hellfire against Cyberware players, because many players say it breaks their shield fast.",
          "Anti-supe if you have a power yourself, because you cannot use Neutraliser.",
        ],
      },
    },
    {
      nama: t("Kapan dan di mana Rare Dealer muncul", "When and where the Rare Dealer appears"),
      id: "Ia muncul setiap 30 menit dan tinggal selama 8 menit di salah satu dari 4 tempat ini.",
      en: "He appears every 30 minutes and stays for 8 minutes in one of these 4 places.",
      butir: {
        id: [
          "Construction site: di balik tembok, barat laut.",
          "Train line: di bawah rel layang, antara The Hood dan Westside.",
          "Pier: di pintu masuk dermaga, di pantai.",
          "The Yards: dekat kontainer, timur laut.",
          "Gamepass VIP memberi peringatan dan menampilkannya di map. Tanpa itu, cek keempat tempatnya.",
        ],
        en: [
          "Construction site: behind the wall, in the north west.",
          "Train line: under the elevated track, between The Hood and Westside.",
          "Pier: at the entrance of the pier, on the beach.",
          "The Yards: near the containers, in the north east.",
          "The VIP gamepass alerts you and shows him on the map. Without it, check all four places.",
        ],
      },
      foto: [g("dealer-tent", "Tenda Rare Dealer saat ia sedang tidak ada", "The Rare Dealer's tent while he is away")],
    },
    {
      nama: t("Harga senjata Rare Dealer", "Rare Dealer weapon prices"),
      id: "Stoknya berganti tiap kunjungan, dan sering cuma ada satu untuk tiap barang.",
      en: "His stock changes every visit, and he often has only one of each item.",
      butir: {
        id: [
          "Flamethrower atau FPV Drone: $30,000 dan 20 Gems.",
          "Pedang Supe Slayer: $32,000, tanpa Gems.",
          "Minigun: $40,000 dan 30 Gems.",
          "BFG-50A atau Grenade Launcher: $45,000 dan 35 Gems.",
          "RPG: $50,000 dan 40 Gems.",
          "Keeper-50: $55,000 dan 40 Gems. V-Lock Quad: $55,000 dan 45 Gems.",
          "Bunker Buster: $60,000 dan 45 Gems.",
          "Homing Launcher: $65,000 dan 50 Gems.",
        ],
        en: [
          "Flamethrower or FPV Drone: $30,000 and 20 Gems.",
          "Supe Slayer sword: $32,000, no Gems.",
          "Minigun: $40,000 and 30 Gems.",
          "BFG-50A or Grenade Launcher: $45,000 and 35 Gems.",
          "RPG: $50,000 and 40 Gems.",
          "Keeper-50: $55,000 and 40 Gems. V-Lock Quad: $55,000 and 45 Gems.",
          "Bunker Buster: $60,000 and 45 Gems.",
          "Homing Launcher: $65,000 and 50 Gems.",
        ],
      },
    },
    {
      nama: t("Armor dan alat dari Rare Dealer", "Armour and tools from the Rare Dealer"),
      id: "Barang ini juga butuh Gems, dan stoknya ikut berganti tiap kunjungan.",
      en: "These need Gems too, and they also change with every visit.",
      butir: {
        id: [
          "Heavy Vest: $5,000 dan 6 Gems.",
          "Tactical HUD Helmet: $12,000 dan 8 Gems.",
          "Aegis-7 Quartz Armor: $15,000 dan 10 Gems.",
          "Safecracker: $12,000 dan 10 Gems. Membuka brankas apa pun tanpa minigame.",
          "Blowtorch: $80,000 dan 20 Gems. Membobol vault rumah dan gudang crew.",
          "Tab Craft-nya membuat V Incubator, yang bisa mengembalikan power yang hilang.",
        ],
        en: [
          "Heavy Vest: $5,000 and 6 Gems.",
          "Tactical HUD Helmet: $12,000 and 8 Gems.",
          "Aegis-7 Quartz Armor: $15,000 and 10 Gems.",
          "Safecracker: $12,000 and 10 Gems. Opens any safe without the minigame.",
          "Blowtorch: $80,000 and 20 Gems. Breaks into home vaults and crew warehouses.",
          "His Craft tab makes the V Incubator, which can bring back a lost power.",
        ],
      },
      foto: [g("blowtorch", "Blowtorch di Rare Dealer: $80,000 dan 20 Gems", "The Blowtorch at the Rare Dealer: $80,000 and 20 Gems")],
    },
    {
      nama: t("Barang mythic tidak bisa diasuransikan", "Mythic gear cannot be insured"),
      id: "Insurance di bank tidak menanggung mythic gear dan kit items. Jadi kalau kamu mati membawanya, tidak ada jaminan barangnya kembali.",
      en: "Insurance at the bank does not cover mythic gear or kit items. If you die carrying them, nothing guarantees you get them back.",
      butir: {
        id: [
          "Tactical HUD Helmet, misalnya, bertanda Mythic.",
          "Simpan barang yang tidak sedang dipakai di vault rumah atau gudang crew. Keduanya masih bisa dibobol dengan Blowtorch, jadi pakai Fortify di vault rumah untuk barang termahalmu.",
          "Menurut pemain, Rare Dealer juga membeli barang mythic.",
        ],
        en: [
          "The Tactical HUD Helmet, for example, is marked Mythic.",
          "Keep what you are not using in your home vault or crew warehouse. A Blowtorch can still break into both, so use Fortify on your home vault for your most valuable items.",
          "Players say the Rare Dealer also buys mythic items.",
        ],
      },
    },
  ],
};
