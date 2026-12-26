// Build Priest untuk halaman panduan Grimwilds. Bahan: utas #builds "Priesty priest" (girolon, disunting 16 Desember dan
// dicek penulisnya lagi 22 Desember), "dps priest" (otoerqotoroyo, 16 Desember), serta utas Priest lain sampai 25
// Desember. Teks efek dari tooltip di screenshot pemain. Panduan "20 Strength" sengaja dilewati: ditulis setengah bercanda.
import { g, t } from "./grimwilds-gambar.mjs";

export const priest = {
  judul: t("Build Priest", "Priest build"),
  ket: t(
    "Penyembuh utama di party, dan kunci tim di Dread tinggi. Bagian healer dari girolon, yang mengecek ulang panduannya sesudah Christmas Update dan bilang tidak banyak yang berubah. Bagian DPS dari otoerqotoroyo, 16 Desember.",
    "The party's main healer, and what holds a team together at high Dread. The healer part is by girolon, who checked the guide again after the Christmas Update and said not much had changed. The DPS part is by otoerqotoroyo, 16 December.",
  ),
  baris: [
    {
      nama: t("Healer atau DPS", "Healer or DPS"),
      id: "Healer untuk hampir semua party. DPS cocok kalau tim sudah aman, atau kalau kamu main sendiri di Dread rendah. Penulis build healer bilang build-nya memang bukan untuk solo.",
      en: "Healer for almost any party. DPS fits when the team is already safe, or when you play alone at low Dread. The healer build's author says it isn't meant for solo.",
    },
    {
      nama: t("Cara kerjanya: Mercy dan Wrath", "How it works: Mercy and Wrath"),
      id: "Priest punya dua aspect, dan skill yang kamu pakai menentukan aspect-nya.",
      en: "Priest has two aspects, and the skill you use decides which one you are in.",
      butir: {
        id: [
          "Mercy, sisi penyembuh: Mend, Bless, dan Condemn versi Mercy.",
          "Wrath, sisi damage: Smite dan Condemn versi Wrath.",
          "Healer tinggal di Mercy hampir sepanjang fight. Node Conviction menguatkanmu selama tidak berpindah, jadi bolak-balik membuang bonus itu.",
        ],
        en: [
          "Mercy, the healing side: Mend, Bless and the Mercy version of Condemn.",
          "Wrath, the damage side: Smite and the Wrath version of Condemn.",
          "A healer stays in Mercy for almost the whole fight. The Conviction node strengthens you as long as you don't switch, so going back and forth throws that bonus away.",
        ],
      },
    },
    {
      nama: t("Skill dan kegunaannya", "Skills and what they do"),
      id: "Yang paling sering terlewat adalah Radiance.",
      en: "The one people forget most is Radiance.",
      butir: {
        id: [
          "Mend (15 mana, 5 lebih murah di Mercy dengan node-nya): heal utama, sekaligus mengisi Bless.",
          "Radiance (25 mana): menyembuhkan semua teman dan membutakan musuh. Pakai sesering mungkin, karena butanya bisa menyelamatkan run.",
          "Bless: menaikkan damage dan membersihkan efek buruk. Bisa satu untuk tiap teman, atau ketiganya ke satu orang yang mau memukul besar.",
          "Condemn (15 mana): pengisi kalau tidak ada yang perlu disembuhkan.",
          "Dawnbreak (terbuka di level 8): simpan untuk waktu ada teman yang hampir mati.",
        ],
        en: [
          "Mend (15 mana, 5 cheaper in Mercy with the right node): your main heal, which also charges Bless.",
          "Radiance (25 mana): heals every ally and blinds enemies. Use it as often as you can, because the blind can save a run.",
          "Bless: raises damage and clears harmful effects. Put one on each ally, or all three on whoever is about to hit big.",
          "Condemn (15 mana): a filler when nobody needs healing.",
          "Dawnbreak (opens at level 8): save it for the moment an ally is about to die.",
        ],
      },
      foto: [g("priest-skill-bar", "Bar skill Priest. Angka di bawah skill adalah biaya mananya", "The Priest skill bar. The number under each skill is its mana cost", true)],
    },
    {
      nama: t("Urutan skill healer", "Healer skill order"),
      id: "Di boss pun tetap begini. Jangan diam di Dawnbreak.",
      en: "Keep to this against bosses too. Don't sit in Dawnbreak.",
      langkah: {
        id: ["Focus di turn pertama. Kalau mana cukup dan ada yang terluka, langsung Mend.", "Mend.", "Radiance.", "Mend.", "Bless, lalu ulangi dari Mend."],
        en: ["Focus on the first turn. With enough mana and someone hurt, go straight to Mend.", "Mend.", "Radiance.", "Mend.", "Bless, then repeat from Mend."],
      },
      butir: {
        id: [
          "Lawan musuh yang memukul keras: buka dengan Radiance supaya mereka buta dulu.",
          "Tidak ada heal yang siap? Focus. Dengan node Vigil, Focus juga menyembuhkan.",
          "Waktu semua aman, pakai Condemn dari Wrath, lalu kembali ke Mend.",
        ],
        en: [
          "Against enemies that hit hard: open with Radiance so they are blind first.",
          "No heal ready? Focus. With the Vigil node, Focus heals too.",
          "When everyone is safe, use Condemn from Wrath, then go back to Mend.",
        ],
      },
    },
    {
      nama: t("Skill tree healer", "Healer skill tree"),
      id: "Jawaban penulisnya sama setiap kali ditanya: Ceaseless Prayer dulu, lalu Dread 15 seal, lalu kejar Blinding Radiance. Untuk sisanya, gambar pertama menunjukkan urutan dari pemain lain di utas yang sama.",
      en: "The author gives the same answer every time: Ceaseless Prayer first, then the Dread 15 seal, then rush Blinding Radiance. For the rest, the first picture shows the order another player in the same thread recommends.",
      butir: {
        id: [
          "Ceaseless Prayer: Mend siap lebih cepat dengan biaya mana sedikit lebih mahal.",
          "Blinding Radiance: Radiance membutakan musuh. Wajib lawan musuh yang memukul keras.",
          "Saving Grace wajib, Lingering Grace bagus kalau sempat.",
          "Holy Bearing menambah 15% heal, dan Aegis menambah 15% pengurangan damage dari Bless.",
          "Oath yang dipakai: Vigor, Mercy, Wide Mercy, Iron, Dawn, Unbroken Faith, Plenty, Stillness, Dawnlight.",
        ],
        en: [
          "Ceaseless Prayer: Mend is ready sooner, for slightly more mana.",
          "Blinding Radiance: Radiance blinds enemies. A must against enemies that hit hard.",
          "Saving Grace is a must, Lingering Grace is nice to have.",
          "Holy Bearing adds 15% healing, and Aegis adds 15% damage reduction from Bless.",
          "Oaths used: Vigor, Mercy, Wide Mercy, Iron, Dawn, Unbroken Faith, Plenty, Stillness, Dawnlight.",
        ],
      },
      foto: [
        g("priest-tree-order", "Urutan jalur 1 sampai 4 dari pemain lain di utasnya, 20 Desember", "The order of the routes, 1 to 4, from another player in the thread, 20 December"),
        g("priest-tree", "Skill tree healer penuh dengan 9 oath", "The full healer tree with all 9 oaths", true),
      ],
    },
    { nama: t("Ras", "Race"), id: "Semua ras bisa. Untuk healer: Runemend (heal terbaik untuk tim), Cerythian varian Gemstag (paling tahan), Kitsune (heal tanpa mana), atau Duskborn (sedikit lebih banyak damage). Untuk DPS: Kitsune.", en: "Any race works. For healers: Runemend (best healing for the team), the Gemstag variant of Cerythian (the sturdiest), Kitsune (a heal that costs no mana) or Duskborn (slightly more damage). For DPS: Kitsune." },
    {
      nama: t("Stat", "Stats"),
      id: "Di atas 20 Faith, heal sudah cukup. Yang kurang adalah daya tahanmu sendiri.",
      en: "Above 20 Faith, your healing is already enough. What you lack is your own survival.",
      butir: {
        id: [
          "Healer: Faith sampai 19-20, lalu Con sampai 20, sesudah itu semuanya ke Con.",
          "Dread rendah: boleh lebih banyak Faith, karena HP belum terlalu penting.",
          "DPS: 2 Con untuk setiap 1 Faith di hutan, lalu hanya Faith di Hollow.",
        ],
        en: [
          "Healer: Faith to 19 or 20, then Con to 20, then everything into Con.",
          "Low Dread: more Faith is fine, because health matters less there.",
          "DPS: 2 Con for every 1 Faith in the forest, then only Faith in the Hollow.",
        ],
      },
    },
    {
      nama: t("Boon healer", "Healer boons"),
      id: "Urutan prioritas dari girolon:",
      en: "girolon's order of priority:",
      butir: {
        id: [
          "Relic: Psalm of the Deep. Jangan ambil Twin Aspect, karena berlawanan dengan Conviction.",
          "Legendary: Twofold Light, Encore, Font of Life, Choir, Everlasting Glow. Menurut penulisnya, sesudah update Everlasting Glow jadi satu-satunya cara mendapat ward besar.",
          "Rare: Shared Light, Purifying Touch, Lingering Care, Purge, Judging Light, Cleansing Fire.",
          "Common: Searing Light, lalu yang menambah HP seperti Thickened Skin dan Stone Hide.",
        ],
        en: [
          "Relic: Psalm of the Deep. Don't take Twin Aspect, because it works against Conviction.",
          "Legendary: Twofold Light, Encore, Font of Life, Choir, Everlasting Glow. According to the author, since the update Everlasting Glow is the only way left to get a lot of ward.",
          "Rare: Shared Light, Purifying Touch, Lingering Care, Purge, Judging Light, Cleansing Fire.",
          "Common: Searing Light, then health boons such as Thickened Skin and Stone Hide.",
        ],
      },
      foto: [g("priest-choir", "Choir, 23 Desember: Radiance mengenai dua kali", "Choir, 23 December: Radiance hits twice")],
    },
    {
      nama: t("Gear healer", "Healer gear"),
      id: "Cari HP dan Faith.",
      en: "Look for health and Faith.",
      butir: {
        id: [
          "Hutan: Lightkeeper helm dan armor, Pilgrim's Psalter, Iron Stud, Deepvein Pendant atau Delver Lamp, Packleader's Cloak, Wardstone Talisman, Delver's Treads, cincin Amber atau Inquisitor.",
          "Hollow: Lampbearer helm dan armor, anting Veinglass atau Amber, Oriel's Psalter atau Book of Royal Decree.",
          "Senjata akhir: Monarch's Testament (bahan dari boss terakhir hutan) atau The Verdict (bahan dari boss di Hollow).",
          "Twinroot Ring masih disarankan sesudah update, walau tidak lagi membagi heal, karena satu-satunya cincin yang menambah heal. Jatuh dari boss terakhir hutan.",
        ],
        en: [
          "Forest: Lightkeeper helmet and armor, Pilgrim's Psalter, Iron Studs, Deepvein Pendant or Delver Lamp, Packleader's Cloak, Wardstone Talisman, Delver's Treads, an Amber or Inquisitor ring.",
          "Hollow: Lampbearer helmet and armor, Veinglass or Amber earrings, Oriel's Psalter or the Book of Royal Decree.",
          "Final weapon: Monarch's Testament (materials from the last forest boss) or The Verdict (materials from a boss in the Hollow).",
          "Twinroot Ring is still recommended after the update even though it no longer shares healing, because it is the only ring that adds healing. It drops from the last forest boss.",
        ],
      },
    },
    {
      nama: "Heirloom",
      id: "Penulisnya selalu menyarankan yang pertama. Belinya di Runekeeper.",
      en: "The author always recommends the first one. You buy them from the Runekeeper.",
      butir: {
        id: [
          "Glowkeeper's Censer (level 10, 350 Rune): waktu ward Afterglow di teman pecah, dia mendapat Blessing. Gantinya, tiap heal memberi ward 1 lebih sedikit.",
          "Saint's Knucklebone (level 18, 600 Rune): heal-mu membersihkan satu efek buruk, tapi Mend 10% lebih lemah.",
          "Chainwarden's Rosary (level 25, 900 Rune): kalau musuh yang terkena Condemn mati, rantainya pindah ke musuh terdekat, tapi Condemn 5 mana lebih mahal.",
        ],
        en: [
          "Glowkeeper's Censer (level 10, 350 Runes): when your Afterglow ward on an ally breaks, they gain a Blessing. In return, each heal wards 1 less.",
          "Saint's Knucklebone (level 18, 600 Runes): your heals clear one harmful effect, but Mend heals 10% less.",
          "Chainwarden's Rosary (level 25, 900 Runes): when a Condemned enemy dies, its chains move to the nearest enemy, but Condemn costs 5 more mana.",
        ],
      },
      foto: [g("priest-heirlooms", "Tiga heirloom Priest dengan efek dan harganya", "The three Priest heirlooms with their effects and costs", true)],
    },
    {
      nama: t("Build DPS", "The DPS build"),
      id: "Ambil heal secukupnya supaya ward tetap ada, lalu semua boon damage. Belum ada yang membagikan versi lengkap sesudah Christmas Update, padahal sisi damage Priest yang paling banyak diubah. Anggap ini titik awal.",
      en: "Take just enough healing to keep your wards up, then every damage boon. Nobody has shared a complete version since the Christmas Update, and Priest's damage side was changed the most. Treat this as a starting point.",
      butir: {
        id: [
          "Dasar heal: Shared Light, Font of Life, Brimming.",
          "Damage: Turning Tides, Twin Aspect, Psalm of the Deep, Choir, Unbound Chains, Wrathful Eye.",
          "Dread Relic: Vow Ring, lalu Crown of Thorns. Dua-duanya melemah sejak update.",
          "Gear awal: set Inquisitor, tome apa saja, anting dan cincin Amber, Coalforged Belt. Akhirnya tome Epic dan Veinglass.",
          "Hindari Bargain, kecuali ada teman yang bisa memberimu ward.",
          "Selama tim masih sering terluka, tetap di Mercy dan main sebagai healer biasa.",
        ],
        en: [
          "Healing base: Shared Light, Font of Life, Brimming.",
          "Damage: Turning Tides, Twin Aspect, Psalm of the Deep, Choir, Unbound Chains, Wrathful Eye.",
          "Dread Relic: Vow Ring, then Crown of Thorns. Both have been weaker since the update.",
          "Early gear: the Inquisitor set, any tome, Amber earrings and rings, the Coalforged Belt. Later the Epic tome and Veinglass.",
          "Avoid Bargains, unless a teammate can ward you.",
          "While the team still takes a lot of damage, stay in Mercy and play as a normal healer.",
        ],
      },
      foto: [g("priest-tree-damage", "Skill tree damage untuk solo Dread 20, dari masa uji 2 Desember, dengan nama node-nya", "A damage tree for solo Dread 20, from the test phase on 2 December, with the node names", true)],
    },
    {
      nama: "Solo",
      id: "Bisa, tapi pelan. Seorang pemain menamatkan Dread 20 sendirian dengan versi damage dan kesulitan di Dread 30. Kuncinya terus menyembuhkan diri supaya ward tetap ada, ditambah lifesteal dari Hollowheart Charm dan Orehide Girdle atau Plunderer's Purse.",
      en: "Possible, but slow. One player cleared Dread 20 alone with the damage version and struggled at Dread 30. The key is to keep healing yourself so the ward stays up, plus lifesteal from Hollowheart Charm and Orehide Girdle or Plunderer's Purse.",
    },
    { nama: "Party", id: "Dengan Rogue: turn pertama Radiance supaya musuh buta, turn kedua Bless ke Rogue lalu biarkan dia memukul. Menurut seorang pemain Rogue sebelum update, pasangan ini bisa menamatkan Dread 84. Dengan Paladin: dia menahan musuh, kamu menyembuhkan.", en: "With a Rogue: Radiance on the first turn to blind the enemies, Bless on the Rogue on the second, then let them hit. A Rogue player said before the update that this pair can clear Dread 84. With a Paladin: they hold the enemies, you heal." },
    { nama: t("Tips boss", "Boss tip"), id: "Selesaikan quest lilin di Oriel, dan simpan lilinnya sampai Magister. (otoerqotoroyo)", en: "Finish the candle quest at Oriel, and hold on to it until Magister. (otoerqotoroyo)" },
    {
      nama: t("Kesalahan umum", "Common mistakes"),
      id: "Yang paling sering dikoreksi:",
      en: "What gets corrected most:",
      butir: {
        id: ["Bolak-balik Mercy dan Wrath sampai bonus Conviction hilang.", "Lupa Radiance karena sibuk dengan Mend.", "Terus menaikkan Faith sesudah 20 dan mati karena HP kurang.", "Memakai Dawnbreak terlalu cepat."],
        en: ["Going back and forth between Mercy and Wrath and losing the Conviction bonus.", "Forgetting Radiance because you are busy with Mend.", "Raising Faith past 20 and dying from low health.", "Using Dawnbreak too early."],
      },
    },
    { nama: t("Sejak Christmas Update", "Since the Christmas Update"), id: "Twin Aspect: pukulan kedua Radiance 100% → 50% damage. Shared Light 40% → 25%. Font of Life sekarang mengalirkan 30% heal yang berlebih ke teman yang paling terluka. Kindled Ring membuat Radiance versi Wrath 5 mana lebih murah, bukan memotong cooldown. Even Scales: skill berikutnya sesudah pindah aspect 15% lebih kuat, menggantikan heal dari Smite. Condemn versi Wrath cuma menyimpan damage dari pukulan langsung.", en: "Twin Aspect: second Radiance hit 100% → 50% damage. Shared Light 40% → 25%. Font of Life now passes 30% of overhealing to your most wounded ally. Kindled Ring makes Wrath Radiance cost 5 less mana instead of cutting its cooldown. Even Scales: your next spell after changing aspect is 15% stronger, replacing the healing from Smite. Wrath Condemn only stores damage from direct hits." },
  ],
};
