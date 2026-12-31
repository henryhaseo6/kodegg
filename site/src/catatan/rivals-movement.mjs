// Halaman "Movement" di panduan RIVALS. Bahan: halaman Techs di robloxrivals.fandom.com (diedit 30 Des 2026). Yang diambil cuma
// teknik yang wiki itu daftar sebagai teknik biasa. Yang bergantung pada bug (noclip, reload cancel, Emote Jump, Ultimate Jump) dan
// yang ditandai Patched sengaja tidak ditulis: developer melarang glitch abuse. Tak ada yang diuji di dalam game.
import { t } from "./rivals-gambar.mjs";

export const gerak = {
  judul: t("Teknik gerak, dari slide jump sampai rocket jump", "Movement techs, from slide jumps to rocket jumps"),
  ket: t(
    "Dirangkum dari halaman Techs di wiki komunitas (30 Desember 2026), tulisan para pemain, bukan panduan resmi. Glitch sengaja tidak kami masukkan, karena developer melarangnya.",
    "Based on the community wiki's Techs page (30 December 2026), written by players, not by the developers. We left out glitches on purpose, because the developers do not allow abusing them.",
  ),
  baris: [
    {
      nama: t("Urutan belajarnya", "What to learn first"),
      id: "Kuasai yang tidak butuh senjata dulu. Setelah itu baru tambahkan ledakan dan double jump.",
      en: "Start with the moves that need no weapon. Add blasts and double jumps after that.",
      langkah: {
        id: [
          "Slide jump, sampai kamu melakukannya tanpa berpikir.",
          "Ramp super jump di Arena, karena map itu punya ramp di kedua sisi.",
          "Triple jump dengan Fists (gratis) dan Bow (15 Key).",
          "Grenade boost. Grenade juga gratis, jadi kamu cuma perlu berlatih.",
          "Rocket jump atau Satchel, setelah kamu membeli senjatanya.",
        ],
        en: [
          "Slide jumps, until you do them without thinking.",
          "Ramp super jumps on Arena, because that map has ramps on both sides.",
          "Triple jumps with the Fists (free) and Bow (15 Keys).",
          "Grenade boosts. The Grenade is free too, so all it takes is practice.",
          "Rocket jumps or the Satchel, once you own the weapon.",
        ],
      },
    },
    {
      nama: "Slide jump",
      id: "Dasar dari semua gerakan. Kamu lebih cepat, dan lawan lebih sulit membidikmu.",
      en: "The base of every other move. You go faster, and enemies find it harder to track you.",
      langkah: {
        id: ["Lari.", "Tekan tombol slide. Di PC itu crouch (C) sambil berlari.", "Lompat segera setelah slide mulai.", "Ulangi begitu kamu mendarat."],
        en: ["Sprint.", "Press slide. On PC that is crouch (C) while you run.", "Jump right after the slide starts.", "Repeat as soon as you land."],
      },
    },
    {
      nama: "Fast slide",
      id: "Versi untuk menyeberangi celah. Lompatnya lebih lambat, supaya kamu memakai hampir seluruh slide.",
      en: "The version for crossing gaps. You jump later, so you use most of the slide.",
      langkah: {
        id: ["Mulai slide.", "Tunggu sampai sekitar 2/3 jaraknya, lalu lompat.", "Tekan crouch bersamaan untuk lompatan yang lebih cepat."],
        en: ["Start a slide.", "Wait until you are about 2/3 of the way, then jump.", "Press crouch as well for a faster leap."],
      },
    },
    {
      nama: "Ramp super jump",
      id: "Cara gratis naik ke tempat tinggi di map yang punya ramp.",
      en: "A free way to reach high ground on maps with ramps.",
      butir: {
        id: ["Slide, lalu lompat tepat sebelum awal ramp. Kamu meluncur naik dan terlempar tinggi.", "Dengan kecepatan dari War Horn atau kemampuan Chainsaw, lompatannya lebih tinggi lagi."],
        en: ["Slide and jump just before the ramp starts. You ride up it and fly high.", "With the speed from a War Horn or the Chainsaw's ability you jump even higher."],
      },
    },
    {
      nama: "Triple jump",
      id: "Bow, Daggers, Fists, dan Grappler masing-masing memberi satu double jump. Dua di antaranya sudah cukup.",
      en: "The Bow, Daggers, Fists and Grappler each give one double jump. Two of them are enough.",
      langkah: {
        id: ["Lompat, lalu pakai double jump dari senjata pertama.", "Ganti ke senjata kedua di udara.", "Lompat lagi. Paling berguna untuk naik ke atap di Docks dan Station."],
        en: ["Jump, then use the first weapon's double jump.", "Switch to the second weapon in mid-air.", "Jump again. It helps most on the roofs of Docks and Station."],
      },
    },
    {
      nama: "Quadruple jump",
      id: "Sama seperti triple jump, tapi dengan tiga senjata: misalnya Bow, Daggers, dan Fists.",
      en: "The same as a triple jump, but with three weapons: for example the Bow, Daggers and Fists.",
      butir: {
        id: ["Kamu bisa mengulanginya tiap kali menyentuh tanah.", "Tiga slotmu sudah terpakai, jadi isi slot terakhir dengan Grenade, Molotov, atau Satchel. Lawan jarang sempat menghindar saat kamu melompat di sekitarnya."],
        en: ["You can repeat it every time you touch the ground.", "It uses three slots, so fill the last one with a Grenade, Molotov or Satchel. Enemies rarely dodge it while you jump around them."],
      },
    },
    {
      nama: "Grenade boost",
      id: "Ledakan Grenade-mu sendiri melemparmu jauh ke depan. Banyak dipakai pemain kompetitif di awal ronde.",
      en: "Your own Grenade throws you far ahead. Competitive players use it a lot at the start of a round.",
      langkah: {
        id: [
          "Tahan Grenade di tangan, sekitar 3 detik sampai meledak.",
          "Di setengah detik terakhir, slide dengan punggung ke arah tujuanmu.",
          "Lompat tepat sebelum meledak.",
          "Cocok di Arena, Big Arena, dan Docks. Hati-hati di dekat lubang Arena, karena kamu gampang ditembak saat melayang.",
        ],
        en: [
          "Hold the Grenade in your hand, for about 3 seconds until it goes off.",
          "In the last half second, slide with your back to where you want to go.",
          "Jump just before it explodes.",
          "Good on Arena, Big Arena and Docks. Be careful near the hole on Arena, because you are easy to shoot in the air.",
        ],
      },
    },
    {
      nama: "Quintuple boost",
      id: "Grenade boost yang disambung dengan quadruple jump. Ini cara terjauh untuk bergerak mendatar.",
      en: "A Grenade boost followed by a quadruple jump. This is the way to cover the most ground.",
      butir: {
        id: ["Butuh Bow, Daggers, Fists, dan Grenade, jadi kamu mengorbankan seluruh loadout.", "Latih kedua bagiannya terpisah dulu."],
        en: ["It needs the Bow, Daggers, Fists and Grenade, so it takes your whole loadout.", "Practise both parts on their own first."],
      },
    },
    {
      nama: "Rocket jump",
      id: "RPG (25 Key) atau Grenade Launcher (425 Key) mendorongmu dengan ledakannya.",
      en: "The RPG (25 Keys) or Grenade Launcher (425 Keys) pushes you with its blast.",
      butir: {
        id: [
          "Saat melayang, tembak dinding dengan arah agak ke bawah.",
          "Dengan Grenade Launcher, tembakkan granat berikutnya ke depan supaya meledak di bawahmu dan kecepatanmu bertahan.",
          "Paling enak di map terbuka: Big Arena dan Big Crossroads. Sulit di Construction dan Splash.",
        ],
        en: [
          "While you are in the air, fire at a wall, angled slightly down.",
          "With the Grenade Launcher, fire more grenades ahead so they go off below you and keep your speed up.",
          "Best on open maps: Big Arena and Big Crossroads. Hard on Construction and Splash.",
        ],
      },
    },
    {
      nama: "Satchel boost",
      id: "Tiga ledakan yang kamu atur sendiri (35 Key). Lebih lentur daripada Grenade, karena kamu yang menentukan waktunya.",
      en: "Three blasts that you control (35 Keys). More flexible than a Grenade, because you choose the moment.",
      butir: {
        id: ["Termudah: pasang satu di tanah, nyalakan, lalu nyalakan dua berikutnya.", "Bisa juga di dinding untuk bergerak ke samping.", "Tersulit: ketiganya di udara. Hasilnya paling berguna, karena lawan tetap terlihat dan kamu sempat menembak."],
        en: ["Easiest: put one on the ground, set it off, then set off two more.", "On walls it works for moving sideways.", "Hardest: all three in the air. It pays off most, because you keep enemies in view and have time to shoot."],
      },
    },
    {
      nama: "Subspace jump",
      id: "Injak Subspace Tripmine milikmu sendiri (250 Key). Kamu terlontar tinggi tanpa damage.",
      en: "Step on your own Subspace Tripmine (250 Keys). It launches you high without any damage.",
      butir: {
        id: ["Bagus di Construction, Splash, dan Big Arena, yang tidak punya banyak atap.", "Bidik dengan Sniper atau Crossbow dari atas cover.", "Arahnya lurus ke atas dan mudah ditebak. Kemampuan Chainsaw bisa membelokkanmu di udara."],
        en: ["Good on Construction, Splash and Big Arena, which have little cover overhead.", "Aim over cover with a Sniper or Crossbow.", "You go straight up, which is easy to predict. The Chainsaw's ability lets you steer in the air."],
      },
    },
    {
      nama: "Super jump",
      id: "Gabungan Warper dan Subspace Tripmine untuk titik tembak yang sangat tinggi.",
      en: "A Warper and a Subspace Tripmine together, for a very high shooting spot.",
      langkah: {
        id: ["Pasang Subspace Tripmine di tanah.", "Pasang satu portal setinggi mungkin, dan yang lain tepat di atas ranjau.", "Masuk ke portal. Kamu jatuh ke ranjau dan terlontar jauh ke atas."],
        en: ["Place a Subspace Tripmine on the ground.", "Put one portal as high as you can, and the other right above the mine.", "Go through the portal. You land on the mine and fly far up."],
      },
    },
    {
      nama: t("Kembali ke map saat hampir jatuh", "Getting back when you are about to fall"),
      id: "Banyak ronde hilang karena jatuh, bukan karena ditembak. Simpan satu alat untuk ini.",
      en: "Many rounds are lost to a fall, not to a bullet. Keep one tool for this.",
      butir: {
        id: ["Dash dari Scythe ke arah tepi.", "Double jump dari Fists, Bow, Daggers, atau Grappler.", "Warpstone, yang sejak Season 4 bisa dipakai saat batunya masih di udara."],
        en: ["Dash towards the edge with a Scythe.", "Double jump with the Fists, Bow, Daggers or Grappler.", "The Warpstone, which since Season 4 works while the stone is still in the air."],
      },
    },
    {
      nama: t("Serangan yang memanfaatkan gerakan", "Attacks that use movement"),
      id: "Tiga kombinasi yang sering dipakai pemain untuk masuk ke pertarungan.",
      en: "Three combinations players use to get into a fight.",
      butir: {
        id: [
          "Super Flashbang: lempar lurus ke atas, tetap lihat ke depan, lalu maju.",
          "Knife dan Grappler: tarik dirimu ke dinding di belakang lawan, lalu tusuk dari belakang. Jangan kaitkan lawannya, karena ia akan langsung menghadapmu.",
          "Riot Shield dan Satchel: berlindung di balik tameng, lempar Satchel, lalu nyalakan.",
        ],
        en: [
          "Super Flashbang: throw it straight up, keep looking ahead, then push.",
          "Knife and Grappler: pull yourself to a wall behind the enemy, then stab from behind. Do not hook the enemy, because that turns them to face you.",
          "Riot Shield and Satchel: stay behind the shield, toss a Satchel, then set it off.",
        ],
      },
    },
    {
      nama: t("Tempat berlatih", "Where to practise"),
      id: "Private Server gratis, jadi kamu bisa berlatih tanpa membuat timmu kesal.",
      en: "Private Servers are free, so you can practise without annoying your team.",
      butir: {
        id: ["Arena untuk ramp dan Grenade boost.", "Dimension untuk lompatan. Menurut wiki, map ini populer untuk latihan gerak.", "Shooting Range dari lobby, kalau kamu cuma ingin mencoba satu senjata."],
        en: ["Arena for ramps and Grenade boosts.", "Dimension for jumps. The wiki says this map is popular for movement training.", "The Shooting Range from the lobby, if you only want to try one weapon."],
      },
    },
  ],
};
