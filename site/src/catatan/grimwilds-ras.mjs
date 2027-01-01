// Ras Wyrmkin sesudah Christmas Update: dari tooltip Wyrmsky (22 Des 2026) dan utas "Wyrmkin rework" di #builds.
import { g, t } from "./grimwilds-gambar.mjs";

export const wyrmkin = [
    {
      nama: t("Wyrmkin: cara kerja barunya", "Wyrmkin: how it works now"),
      id: "Ras Legendary ini dirombak total di Christmas Update. Bonus tetap yang lama, 20% damage dan 20% perlindungan, sudah hilang. Gantinya cuaca bernama Wyrmsky, dan scale-mu menentukan cuacanya.",
      en: "This Legendary race was rebuilt in the Christmas Update. The old flat bonuses, 20% damage and 20% protection, are gone. In their place comes a weather called Wyrmsky, and your scale decides which weather you get.",
      butir: {
        id: [
          "Tiap fight dimulai di bawah cuaca scale-mu. Kekuatannya naik 1 di tiap turn-mu, sampai 3, dan cuacanya menyerang di awal tiap turn-mu.",
          "Damage cuaca tidak bisa di-dodge dan ikut naik dengan stat damage tertinggimu. Tiap serangan punya peluang 15% per kekuatan untuk memberi efeknya ke tiap musuh.",
          "Dragon's Breath: serangan ke satu musuh tanpa biaya mana, sekali tiap 4 turn. Cuacamu jadi Tempest (kekuatan 4) untuk turn itu dan turn berikutnya, lalu mulai lagi dari 1.",
          "Kalau Dragon's Breath tidak dipakai, cuacamu tetap di 3. Seorang pemain bilang skill itu tetap layak dipakai.",
          "Kata strength di tooltip berarti kekuatan cuaca, jadi menambah stat Str tidak menaikkannya.",
          "Beberapa Wyrmkin dengan scale berbeda di satu party: tiap cuaca cuma bekerja setengah kalau ada dua, dan sepertiga kalau ada tiga.",
        ],
        en: [
          "Every fight starts under your scale's weather. Its strength grows by 1 at each of your turns, up to 3, and it strikes at the start of each of your turns.",
          "Weather damage can't be dodged and grows with your highest damage stat. Each strike has a 15% chance per strength to put its effect on each enemy.",
          "Dragon's Breath: an attack on one enemy that costs no mana, once every 4 turns. Your weather becomes a Tempest (strength 4) for that turn and the next, then starts again from 1.",
          "If you don't use Dragon's Breath, your weather stays at 3. One player says the skill is still worth using.",
          "The word strength in the tooltip means the strength of the weather, so adding points to the Str stat does not raise it.",
          "Several Wyrmkin with different scales in one party: each weather works at half when there are two, and at a third when there are three.",
        ],
      },
      foto: [g("wyrmkin-wyrmsky", "Tooltip Wyrmsky lengkap: ketujuh scale, cuacanya, dan efek Tempest-nya", "The full Wyrmsky tooltip: all seven scales, their weather and their Tempest effect")],
    },
    {
      nama: t("Wyrmkin: pilih scale yang mana", "Wyrmkin: which scale to pick"),
      id: "Angka di luar Tempest berlaku per kekuatan cuaca, jadi kalikan 3 untuk nilai penuhnya. Empat scale pertama umum, tiga terakhir langka. Jadescale cuma tersedia sampai 11 Januari.",
      en: "Numbers outside the Tempest count per strength of the weather, so multiply by 3 for the full value. The first four scales are common, the last three are rare. Jadescale is only available until 11 January.",
      butir: {
        id: [
          "Cinderscale: 0,6 fire damage ke semua musuh. Tempest: peluang Burning. Dulu sering disarankan untuk class penyerang, tapi bonus damage tetapnya sudah hilang.",
          "Rimescale: semua musuh memberi 6% damage lebih sedikit, jadi 18% di kekuatan 3. Tempest: peluang Chilled. Menarik untuk bertahan: seorang pemain Gravewarden mengganti Jadescale-nya dengan ini.",
          "Venomscale: peluang Poison dan heal musuh turun 10%. Tempest: dua stack sekaligus, Poison dua kali lebih sakit, dan musuh tidak bisa di-heal.",
          "Stormscale: petir 1 damage ke satu musuh acak. Tempest: dua petir dengan peluang Shocked. Kurang cocok untuk Stormslinger, yang sudah memberi Shocked sendiri.",
          "Shadowscale: serangan musuh 4% lebih sering meleset, dan party dapat 2% dodge. Tempest: peluang Blinded. Dipakai Mistwalker, terutama untuk solo.",
          "Dawnscale: party pulih 0,6% max HP dan semua musuh terkena 0,3 holy damage. Tempest: pulih 2% dan tiap teman kehilangan satu debuff. Ada yang menyarankannya untuk Bard dan Priest karena menghapus debuff, tapi pemain yang mencobanya di Paladin dan Warrior menilai heal-nya terlalu kecil, paling banyak sekitar 5 HP per turn.",
          "Jadescale: 0,5 wind damage ke semua musuh dan 2% dodge untuk party, ditambah peluang Windswept mulai kekuatan 2. Kata para pemain, musuh yang terkena Windswept lebih jarang menahan dan menghindar. Tempest: teman berikutnya bergerak tepat sesudahmu. Pilihan utama Mistwalker di party, dan dipuji pemain Stormslinger dan Devourer.",
          "Peluang di layar reroll, 22 Desember: 20,6% untuk tiap scale umum dan 5,9% untuk tiap scale langka. Scale langka dijamin keluar dalam 15 reroll.",
        ],
        en: [
          "Cinderscale: 0.6 fire damage to every enemy. Tempest: a chance of Burning. It used to be a common pick for damage classes, but its flat damage bonus is gone.",
          "Rimescale: every enemy deals 6% less damage, so 18% at strength 3. Tempest: a chance of Chilled. Attractive for survival: one Gravewarden player swapped their Jadescale for it.",
          "Venomscale: a chance of Poison, and enemy healing is cut by 10%. Tempest: two stacks at a time, Poison hits twice as hard, and enemies can't be healed.",
          "Stormscale: a bolt for 1 damage on one random enemy. Tempest: two bolts with a chance of Shocked. A poor fit for the Stormslinger, who already applies Shocked.",
          "Shadowscale: enemy attacks miss 4% more often, and the party gains 2% dodge. Tempest: a chance of Blinded. Used by Mistwalkers, mainly for solo.",
          "Dawnscale: the party heals 0.6% of max health and every enemy takes 0.3 holy damage. Tempest: a 2% heal, and each ally loses one debuff. Some suggest it for the Bard and Priest because it removes debuffs, but players who tested it on Paladin and Warrior found the heal too small, about 5 health per turn at most.",
          "Jadescale: 0.5 wind damage to every enemy and 2% dodge for the party, plus a chance of Windswept from strength 2. Players say an enemy with Windswept blocks and dodges less often. Tempest: the next ally acts right after you. The top pick for Mistwalkers in parties, and praised by Stormslinger and Devourer players.",
          "Odds on the reroll screen, 22 December: 20.6% for each common scale and 5.9% for each rare one. A rare scale is guaranteed within 15 rerolls.",
        ],
      },
    },
];
