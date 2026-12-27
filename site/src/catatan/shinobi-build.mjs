// Bagian "Stat, gear, dan title" di panduan umum Shinobi Origins. Bahan: layar stat dan kartu item dari screenshot pemain, dan jawaban pemain di
// #questions Discord resminya (25 sampai 27 Des 2026, sesudah batas level naik ke 275). Tak ada yang diuji di dalam game.
import { g, t } from "./shinobi-gambar.mjs";

export const build = {
  judul: t("Stat, gear, dan title terbaik", "Best stats, gear and titles"),
  ket: t(
    "Dari layar stat pemain dan jawaban mereka di Discord resmi, 25 sampai 27 Desember 2026. Urutannya pendapat pemain, angkanya dari layar game.",
    "From players' stat screens and their answers on the official Discord, 25 to 27 December 2026. The order is player opinion, the numbers come from game screens.",
  ),
  baris: [
    {
      nama: t("Jumlah poin stat", "How many stat points you get"),
      id: "Di level 200 totalnya 602 poin, dan di level 275 totalnya 827. Batas tiap stat 225, jadi di level maksimal kamu bisa memenuhi tiga stat dan masih punya 152 poin.",
      en: "At level 200 you have 602 points in total, and at level 275 you have 827. Each stat is capped at 225, so at max level you can fill three stats and still have 152 points.",
    },
    {
      nama: t("Tiap stat menguatkan apa", "What each stat powers"),
      id: "Pilih stat sesuai serangan yang paling sering kamu pakai.",
      en: "Pick stats to match the attacks you use most.",
      butir: {
        id: ["Ninjutsu: semua jurus, termasuk jurus Bloodline, dan cakar Kuromu.", "Taijutsu: pukulan tangan kosong dan pukulan Suzanu.", "Weapon: pukulan senjata saja.", "Defense dan Chakra: HP dan cadangan chakra."],
        en: ["Ninjutsu: every jutsu, Bloodline jutsus included, and Kuromu's claws.", "Taijutsu: bare-handed hits and Suzanu's punches.", "Weapon: weapon hits only.", "Defense and Chakra: HP and your chakra pool."],
      },
    },
    {
      nama: t("Urutan stat yang paling disarankan", "The stat order players suggest most"),
      id: "Untuk melawan boss dengan jurus dan mode:",
      en: "For fighting bosses with jutsus and modes:",
      langkah: {
        id: ["Ninjutsu sampai penuh.", "Chakra dulu selama Suzanu belum terbuka, lalu Taijutsu setelah terbuka.", "Di level 275, kebanyakan pemain memenuhi ketiganya, lalu menaruh sisa 152 poin di Defense.", "Sebagian berhenti di Chakra 100 sampai 150, karena mode sudah banyak menambah chakra. Weapon dilewati kecuali kamu bertarung dengan senjata."],
        en: ["Ninjutsu until it is full.", "Chakra next while Suzanu is locked, then Taijutsu once you have it.", "At level 275 most players fill all three and put the last 152 points into Defense.", "Some stop at 100 to 150 Chakra, because modes already add a lot. Skip Weapon unless you fight with one."],
      },
    },
    {
      kelas: "builds-weapons",
      nama: t("Contoh stat di level 275", "Example stats at level 275"),
      id: "Dua susunan yang terlihat di layar pemain:",
      en: "Two spreads seen on players' screens:",
      butir: {
        id: ["Jurus dan mode: Ninjutsu 225, Taijutsu 225, Chakra 225, Defense 150, Weapon 2.", "Campuran senjata dan mode: Ninjutsu 225, Taijutsu 225, Weapon 225, Defense 76, Chakra 76."],
        en: ["Jutsus and modes: Ninjutsu 225, Taijutsu 225, Chakra 225, Defense 150, Weapon 2.", "Weapon and modes mixed: Ninjutsu 225, Taijutsu 225, Weapon 225, Defense 76, Chakra 76."],
      },
    },
    {
      nama: t("Kenapa Defense belakangan", "Why Defense comes last"),
      id: "Pemain level 275 dengan Defense 76 dan Chakra 76 masih punya 2.576 HP dan 2.922 chakra tanpa mode. Dengan mata Akuma, Shikaku Mode, dan Suzanu menyala jadi 3.741 HP dan 6.220 chakra. Mengisi Defense sampai penuh menurut pemain cuma menambah beberapa ratus HP.",
      en: "A level 275 player with 76 Defense and 76 Chakra still has 2,576 HP and 2,922 chakra without any mode. With the Akuma eye, Shikaku Mode and Suzanu on, that becomes 3,741 HP and 6,220 chakra. Filling up Defense only adds a few hundred HP according to players.",
    },
    {
      kelas: "builds-weapons",
      nama: t("Gear yang paling sering dipakai", "The gear most players use"),
      id: "Untuk build jurus:",
      en: "For a jutsu build:",
      butir: {
        id: ["Outfit: Obuto Outfit, untuk +240 HP dan mata Obuto yang bertahan 30% lebih lama.", "Aksesori: Hidano Necklace, untuk +5% damage Ninjutsu.", "Senjata: Blood Scythe atau Ice Scythe yang semua segelnya pecah. Keduanya memberi +10% Ninjutsu hanya dengan dipasang.", "Untuk build senjata: Flash Cloak dari Minado, +4% damage senjata."],
        en: ["Outfit: the Obuto Outfit, for +240 HP and an Obuto eye that lasts 30% longer.", "Accessory: the Hidano Necklace, for +5% Ninjutsu damage.", "Weapon: the Blood Scythe, or an Ice Scythe with every seal broken. Both give +10% Ninjutsu just by being equipped.", "For a weapon build: Minado's Flash Cloak, +4% weapon damage."],
      },
    },
    {
      nama: t("Jangan bandingkan persen damage senjata", "Do not compare weapon damage percentages"),
      id: "Persen di kartu senjata dihitung dari damage dasarmu sendiri. Makin banyak poin Weapon, makin kecil persennya, padahal pukulanmu makin sakit. Seorang pemain melihat +640% di 0 poin dan 64% di 225 poin.",
      en: "The percentage on a weapon card is relative to your own base damage. The more Weapon points you have, the smaller it gets, even though you hit harder. One player saw +640% at 0 points and 64% at 225 points.",
      foto: [g("shark-sword", "Kartu Shark Sword dari pemain dengan 2 poin Weapon. Pedang ini juga mencuri 4 chakra tiap pukulan", "The Shark Sword card from a player with 2 Weapon points. This sword also steals 4 chakra per hit")],
    },
    {
      kelas: "builds-weapons",
      nama: t("Elemen yang layak diambil", "The elements worth taking"),
      id: "Pemain menyarankan Lightning dulu, lalu Fire. Yang paling dicari jurus terakhirnya: Kyrin (70 chakra, cooldown 24 detik) dan Fireflys (70 chakra, cooldown 18 detik).",
      en: "Players suggest Lightning first, then Fire. The last jutsu of each is the one they want: Kyrin (70 chakra, 24-second cooldown) and Fireflys (70 chakra, 18-second cooldown).",
      foto: [g("jutsu-list", "Biaya chakra dan cooldown jurus Lightning dan Fire", "Chakra cost and cooldown of the Lightning and Fire jutsus", true)],
    },
    {
      kelas: "levels-ranks",
      nama: t("Title terkuat", "The strongest titles"),
      id: "Kamu bisa memasang 3 title. Dipakai bersama, seorang pemain menghitung total +15% damage, +5% HP, dan +5% XP dari tiga ini:",
      en: "You can equip 3 titles. Together, one player counted +15% damage, +5% HP and +5% XP from these three:",
      butir: {
        id: ["Great Shinobi War Hero: kalahkan Kuromu 50 kali.", "World Threat: kalahkan 100 boss.", "Legend of the Shinobi World: selesaikan 50 misi rank S, menurut hitungan pemain.", "Sementara belum dapat: Sanin dari ujian rank, atau Beast Hunter dari 10 kemenangan melawan Kuromu."],
        en: ["Great Shinobi War Hero: beat Kuromu 50 times.", "World Threat: beat 100 bosses.", "Legend of the Shinobi World: finish 50 rank S missions, by players' count.", "Until you have them: Sanin from the rank exam, or Beast Hunter from 10 wins against Kuromu."],
      },
    },
  ],
};
