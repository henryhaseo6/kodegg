// Wuthering Waves: halaman topik event dadu Square Up: Game of Fate (/panduan/game-of-fate/). Syarat, aturan main, duel, batas Reroll, dan hadiah permanennya
// dari gambar pengumuman resmi 6043. Tabel skor, efek Square, Fate Level, dan Environment Effects dibaca dari layar game yang dibagikan pemain di Discord resminya.
// Build dan cara mainnya dari tiga panduan pemain (xris, WiseSam, MurderManTX) dan percakapan #gameplay-help 30 Des 2026 sampai 1 Jan 2027.
import { b, halaman, layar, n, v } from "./wuwa-topik-alat.mjs";

const isi = {
  judul: n("Cara menang di Square Up: Game of Fate", "How to win Square Up: Game of Fate"),
  ket: n(
    "Square Up: Game of Fate adalah event dadu di Sierra Buffalo dengan hadiah Astrite ×1.200. Halaman ini menjelaskan cara mencetak skor, lawan mana yang didahulukan, build dadu yang dipakai pemain, dan apa yang dilakukan kalau kamu kalah terus.",
    "Square Up: Game of Fate is the dice event in Sierra Buffalo, worth Astrite ×1,200. This page explains how scoring works, which opponents to fight first, the dice builds players use, and what to do if you keep losing."
  ),
  baris: [
    b("Cara membuka event ini", "How to unlock the event", "Event ini dibuka lewat halaman Events, dan butuh dua syarat.", "You open it from the Events page, and it has two requirements.", {
      butir: [
        ["Union Level 14.", "Union Level 14."],
        ["Sudah sampai di Old Eden dalam Main Quest Rustbone's Plaint, atau sudah sampai di Buffalo Rock lalu meninggalkannya.", "You have reached Old Eden in the Main Quest Rustbone's Plaint, or you have reached Buffalo Rock and left it again."],
        ["Belum sampai Chapter V? Pioneer Experience membukanya lebih awal.", "Not at Chapter V yet? Pioneer Experience opens it early."],
      ],
    }),
    b("Hadiah dan batas waktunya", "Rewards and the deadline", "Hadiah terbatasnya bisa diklaim sampai 1 Februari 2027 pukul 11.59 waktu server. Sesudah itu eventnya tetap bisa dimainkan untuk hadiah permanennya.", "You can claim the limited-time rewards until 1 February 2027, 11:59 server time. After that you can still play for the permanent ones.", {
      pajang: ["Astrite"],
      butir: [
        ["Hadiahnya: Astrite ×1.200, Phantom: Wreck Shark, title Fate in Your Grasp, Modifier, dan livery Mechsuit First Light.", "The rewards: Astrite ×1,200, Phantom: Wreck Shark, the title Fate in Your Grasp, Modifiers and the Mechsuit livery First Light."],
        ["First Light, satu bingkai foto, satu pose selfie, dan satu ekspresi selfie ditandai permanen di pengumuman resminya.", "The official notice marks First Light, a photo frame, a selfie pose and a selfie expression as permanent."],
        ["Kerjakan tugas event untuk mendapat Fate Points. Poin itu menaikkan level Collector's Stash, dan hadiahnya diklaim di tiap level.", "Complete event tasks to earn Fate Points. They raise your Collector's Stash level, and you claim rewards at each level."],
        ["Lupa klaim? Sisanya dikirim ke mail kalau kamu login dalam 30 hari sesudah masa klaimnya habis.", "Forgot to claim? The rest arrives by mail if you log in within 30 days after the claim period ends."],
      ],
      foto: [v("dadu-first-light", "Livery Mechsuit First Light, hadiah permanen event ini", "The Mechsuit livery First Light, a permanent reward of this event")],
    }),
    b("Cara bermainnya", "How a match works", "Kamu dan lawan bergantian melempar enam dadu, yang di game ini disebut Square. Yang HP-nya habis duluan kalah.", "You and your opponent take turns rolling six dice, which the game calls Squares. Whoever runs out of HP first loses.", {
      langkah: [
        ["Lempar semua Square.", "Roll all your Squares."],
        ["Simpan Square yang membentuk skor. Yang sudah disimpan terkunci.", "Keep the Squares that score. Those are now locked in."],
        ["Pilih Reroll untuk melempar sisanya, atau End untuk berhenti.", "Choose Reroll to roll the rest, or End to stop."],
        ["Saat kamu menekan End, skor giliran itu menjadi DMG ke HP lawan.", "When you press End, that turn's score becomes damage to your opponent's HP."],
      ],
      foto: [v("dadu-main", "Papan Game of Fate: enam Square, Reroll, lalu End", "The Game of Fate board: six Squares, then Reroll or End")],
    }),
    b("Tabel skor", "The scoring table", "Tekan ikon dadu di kiri atas saat bertanding untuk melihat tabelmu sendiri. TD Emblem bisa mengubah tabel ini, jadi cek lagi setiap ganti build.", "Press the dice icon at the top left during a match to see your own table. Your TD Emblem can change it, so check again whenever you switch builds.", {
      butir: [
        ["Satu Square: angka 1 bernilai 100, angka 5 bernilai 50. Angka lain tidak bernilai kalau sendirian.", "A single Square: a 1 is worth 100 and a 5 is worth 50. Other numbers are worth nothing alone."],
        ["Straight di tabel pertama: 1 sampai 5 bernilai 500, 2 sampai 6 bernilai 750, dan 1 sampai 6 bernilai 1.500.", "Straights in the first table: 1 to 5 is worth 500, 2 to 6 is worth 750, and 1 to 6 is worth 1,500."],
        ["Tiga pasang di tabel pertama: 1.000.", "Three pairs in the first table: 1,000."],
        ["Dengan Emblem of Ensemble, straight cukup 3 Square berurutan: 600. Untuk 4, 5, dan 6 Square nilainya 750, 900, dan 1.250.", "With the Emblem of Ensemble, 3 Squares in a row already make a straight, worth 600. For 4, 5 and 6 Squares it is 750, 900 and 1,250."],
      ],
      foto: [
        layar("dadu-skor", "Tabel skor di salah satu build, dari layar game pemain", "The scoring table of one build, from a player's game screen"),
        layar("dadu-skor-ensemble", "Tabel skor dengan Emblem of Ensemble, dari layar game pemain", "The scoring table with the Emblem of Ensemble, from a player's game screen"),
      ],
    }),
    b("Kenapa Square-nya tidak bisa dipilih?", "Why can't I select these Squares?", "Biasanya karena angkanya belum membentuk skor di tabelmu. Pertanyaan ini berulang kali muncul di Discord resminya.", "Usually because they do not form a score in your table yet. This comes up again and again on the official Discord.", {
      butir: [
        ["Hanya hasil lemparan sekarang yang dihitung. Square yang sudah disimpan di samping tidak menyambung straight baru.", "Only the current roll counts. Squares you already kept at the side do not extend a new straight."],
        ["Build pasangan butuh dua angka yang sama. Di gambar ini, jawabannya kedua angka 4.", "A pair build needs two matching numbers. In this picture, the answer is the two 4s."],
        ["Emblem of Ensemble mencari angka berurutan, jadi tiga angka 2 tidak bisa dipakai.", "The Emblem of Ensemble looks for numbers in a row, so three 2s do not work."],
        ["Warna merah di sekitar Square berarti pilihanmu belum sah.", "A red glow around your Squares means the selection is not valid yet."],
      ],
      foto: [layar("dadu-pasangan", "Lemparan 3, 4, 4, 6 dengan build pasangan: simpan kedua angka 4", "A roll of 3, 4, 4, 6 with a pair build: keep the two 4s")],
    }),
    b("Reroll atau berhenti?", "Reroll or stop?", "Skor baru menjadi DMG saat kamu menekan End. Kalau lemparan berikutnya tidak punya Square yang bernilai, giliranmu gagal, jadi Reroll selalu taruhan.", "Your score only becomes damage when you press End. If the next roll has no Square that scores, your turn fails, so every Reroll is a gamble.", {
      butir: [
        ["Lemparannya jelek? Simpan satu angka 1 atau 5 saja, lalu Reroll sisanya. Dua panduan pemain memakai cara ini.", "Bad roll? Keep just one 1 or 5, then Reroll the rest. Two player guides use this method."],
        ["Semakin banyak Square yang tersisa, semakin besar peluang dapat skor lagi. Jadi jangan simpan terlalu banyak di awal.", "The more Squares you have left, the better your chance to score again. So do not keep too many early on."],
        ["Tinggal satu atau dua Square dan skormu sudah besar? End lebih aman.", "Down to one or two Squares with a good score? End is the safer choice."],
        ["Batasnya 99 Reroll per giliran dan 999 pertandingan per hari, jadi kamu tidak akan kehabisan.", "The limits are 99 Rerolls per turn and 999 matches per day, so you will not run out."],
      ],
    }),
    b("Lawan mana yang didahulukan?", "Which opponents should you fight first?", "Lawan Ranked Match dulu. Mereka menaikkan Fate Level, dan itu membuat semua pertandingan berikutnya lebih mudah.", "Ranked Match opponents first. They raise your Fate Level, and that makes every later match easier.", {
      langkah: [
        ["Kalahkan lawan Ranked Match sampai kamu macet. Square, TD Emblem, dan Curio baru juga datang dari sini.", "Beat Ranked Match opponents until you get stuck. New Squares, TD Emblems and Curios come from them too."],
        ["Di Fate Level 6, Max HP menjadi 5.750, slot Curio menjadi 3, dan semua TD Emblem naik ke Level 3.", "At Fate Level 6 your Max HP becomes 5,750, you have 3 Curio slots, and every TD Emblem goes up to Level 3."],
        ["Kembali ke lawan biasa. Menurut satu panduan, kemenangan pertama atas tiap lawan memberi Astrite.", "Go back to the regular opponents. One guide says your first win against each of them gives Astrite."],
        ["Hard Mode paling akhir, sesudah build-mu lengkap.", "Leave Hard Mode for last, once your build is complete."],
      ],
      foto: [layar("dadu-fate-level", "Yang didapat di Fate Level 6, dari layar game pemain", "What Fate Level 6 gives you, from a player's game screen")],
    }),
    b("Build untuk awal permainan", "What to use at the start", "Pakai preset yang disarankan game. Pembuat panduan xris menamatkan event ini dengan preset, tapi dua pemain lain tetap macet di lawan akhir.", "Use the preset the game recommends. Guide author xris cleared the event with presets, but two other players still got stuck on a late opponent.", {
      butir: [
        ["Satu build berisi 6 Square, 1 TD Emblem, dan sampai 3 Curio. TD Emblem menentukan gaya mainnya.", "A build has 6 Squares, 1 TD Emblem and up to 3 Curios. The TD Emblem sets the play style."],
        ["Buka Edit Build, lalu Presets. Square yang cocok dengan emblem-mu diberi tanda jempol.", "Open Edit Build, then Presets. Squares that suit your emblem have a thumbs-up mark."],
        ["Kurang satu Square? Tekan Square itu. Keterangan di bawahnya menyebut lawan mana yang memberikannya.", "Missing a Square? Press it. The text at the bottom says which opponent gives it."],
        ["Begitu Emblem of Resound terbuka, pindah ke sana. Lalu coba Emblem of Ensemble.", "Once you unlock the Emblem of Resound, switch to it. After that, try the Emblem of Ensemble."],
      ],
    }),
    b("Emblem of Resound: build pasangan", "Emblem of Resound: the pair build", "Mudah dipelajari. Kamu cuma mencari dua angka yang sama, dan itu sering keluar.", "Easy to learn. You only look for two matching numbers, and those come up often.", {
      butir: [
        ["Tiga pemain di Discord resminya menyarankan build ini, dan satu panduan memakainya sebelum Ensemble terbuka.", "Three players on the official Discord suggest this build, and one guide used it before unlocking Ensemble."],
        ["Pasangan angka 6 bernilai 250 di satu layar pemain.", "A pair of 6s is worth 250 on one player's screen."],
        ["Emblem ini tidak menghitung tiga atau empat angka kembar, menurut satu pemain.", "According to one player, this emblem does not count three or four of a kind."],
        ["Susunan di gambar: Goldvein Square, Obsidian Square ×2, Gunmetal Square ×2, dan Ebony Square. Pemainnya bilang ini mirip preset bawaan.", "The setup in the picture: Goldvein Square, Obsidian Square ×2, Gunmetal Square ×2 and Ebony Square. Its owner says it is close to the default preset."],
      ],
      foto: [layar("dadu-resound", "Build pasangan seorang pemain dengan Emblem of Resound", "One player's pair build with the Emblem of Resound")],
    }),
    b("Emblem of Ensemble: build straight", "Emblem of Ensemble: the straight build", "Panduan xris memakai preset ini untuk menamatkan seluruh event, dan hampir selalu menang di percobaan pertama.", "The guide by xris uses this preset to clear the whole event, nearly always on the first try.", {
      butir: [
        ["Isinya Startrace Square, Amethyst Square ×4, dan Rose Salt Square.", "It holds the Startrace Square, Amethyst Square ×4 and the Rose Salt Square."],
        ["Startrace Square: kalau keluar angka 1, dia bisa menjadi angka apa saja. Berlaku sekali per giliran.", "Startrace Square: when it rolls a 1, it can count as any number. This works once per turn."],
        ["Rose Salt Square: tambahan 75 poin kalau disimpan sendirian atau di dalam straight. Jadi kalau angkanya 1 atau 5 dan kamu hanya menyimpan satu, pilih ini dulu.", "Rose Salt Square: 75 extra points when kept as a single or in a straight. So if it shows a 1 or 5 and you keep only one, pick this one first."],
        ["Usahakan dua Amethyst Square dan Startrace Square tetap di papan. Peluang straight berikutnya jadi lebih besar.", "Try to leave two Amethyst Squares and the Startrace Square on the board. That improves your odds of another straight."],
        ["Terus Reroll selama masih banyak Square. Panduannya mengakui ini kadang gagal, tapi satu putaran bagus bisa langsung menghabisi lawan.", "Keep using Reroll while you have plenty of Squares. The guide admits this sometimes fails, but one good turn can finish an opponent outright."],
      ],
      foto: [
        layar("dadu-preset-ensemble", "Preset Emblem of Ensemble", "The Emblem of Ensemble preset"),
        layar("dadu-startrace", "Efek Startrace Square", "What the Startrace Square does"),
        layar("dadu-rose-salt", "Efek Rose Salt Square I", "What Rose Salt Square I does"),
      ],
    }),
    b("Emblem of Elixir: build yang lebih aman", "Emblem of Elixir: a safer build", "Dari panduan WiseSam. Elixir memberi lebih banyak Square yang bisa disimpan, jadi giliranmu lebih jarang gagal. DMG langsungnya tetap masuk walau giliran itu gagal.", "From the guide by WiseSam. Elixir gives you more Squares you can keep, so your turn fails less often. Its direct damage still lands even if the turn fails.", {
      butir: [
        ["Square legendary di susunan ini menjamin Elixir di lemparan pertama, sebelum ada combo.", "The legendary Square in this setup guarantees Elixir on your first roll, before any combo."],
        ["Emerald Square ×2 bisa memberi Elixir tambahan, yang tidak mengurangi batasmu.", "Emerald Square ×2 can give extra Elixir that does not use up your limit."],
        ["Lapis Square ×2 memberi skor tambahan saat disimpan, dan Rose Salt Square memberi 75.", "Lapis Square ×2 adds score when kept, and the Rose Salt Square adds 75."],
        ["Curio-nya menaikkan skor 5%, menaikkan skor dua giliran pertama 10%, dan memberi 150 poin saat kamu mendapat 2 Elixir dalam satu giliran.", "The Curios raise your score by 5%, raise your first two turns by 10%, and give 150 points when you get 2 Elixir in one turn."],
        ["Kumpulkan dulu Fate Level 6 atau 7 sebelum mengejar semua bagiannya.", "Reach Fate Level 6 or 7 before you chase all of its parts."],
      ],
      foto: [layar("dadu-preset-elixir", "Susunan Elixir dari panduan WiseSam", "The Elixir setup from WiseSam's guide")],
    }),
    b("Build combo panjang dengan Elixir", "A long-combo build with Elixir", "Dari panduan MurderManTX. Tujuannya menghabiskan seluruh papan berkali-kali dalam satu giliran.", "From the guide by MurderManTX. The goal is to clear the whole board several times in one turn.", {
      butir: [
        ["Square: Laurel Square ×1, Obsidian Square ×2, Turquoise Square ×2, dan Forest Square ×1.", "Squares: Laurel Square ×1, Obsidian Square ×2, Turquoise Square ×2 and Forest Square ×1."],
        ["Curio, dari yang paling penting: Shimmer Star, Mobile Phone, lalu Rainbow Candy.", "Curios, most important first: Shimmer Star, Mobile Phone, then Rainbow Candy."],
        ["Simpan satu angka 1, satu angka 5, atau satu Elixir, lalu Reroll sampai seluruh papan bisa disimpan.", "Keep a single 1, a single 5 or one Elixir, then Reroll until you can keep the whole board."],
        ["Mau memakai emblem lain? Beli Forest Square kedua dari Curated Collections Owner di Old Eden.", "Want to use another emblem? Buy a second Forest Square from the Curated Collections Owner in Old Eden."],
      ],
      foto: [layar("dadu-deep-combo", "Susunan combo panjang dari panduan MurderManTX", "The long-combo setup from MurderManTX's guide")],
    }),
    b("Kalah terus dari satu lawan?", "Stuck on one opponent?", "Baca Environment Effects di kiri atas dulu. Aturan tambahan itu bisa mematikan strategimu, jadi siapkan dua build.", "Read the Environment Effects at the top left first. Those extra rules can shut down your strategy, so keep two builds ready.", {
      butir: [
        ["Tasia: jangan pakai Ensemble. Efek arenanya membuat straight 3 Square tidak bisa dipakai, kata panduan xris.", "Tasia: do not use Ensemble. The guide by xris says the arena effect makes 3-Square straights unusable."],
        ["Upheaval IV membuat lawan mengabaikan efek TD Emblem dan Curio-mu. Build yang bergantung pada keduanya kurang cocok di situ.", "Upheaval IV makes your opponent ignore the effects of your TD Emblem and Curios. Builds that depend on those fit poorly there."],
        ["Efek lain membatasi Square yang boleh disimpan menjadi 4. Build yang butuh papan penuh tidak cocok di situ.", "Another effect limits you to keeping 4 Squares. Builds that need the full board do not fit there."],
        ["Manfred: lawan yang paling sering dikeluhkan. Satu pemain menyebut combo di giliran awal sebagai kuncinya, jadi ulangi saja kalau awalnya jelek.", "Manfred: the opponent people complain about most. One player says an early combo decides it, so just try again after a bad start."],
      ],
      foto: [layar("dadu-upheaval", "Upheaval IV, salah satu Environment Effects", "Upheaval IV, one of the Environment Effects")],
    }),
    b("Duel dan Old Bottle Cap", "Duels and Old Bottle Caps", "Duel memakai taruhan. Menang memberi Old Bottle Cap milik lawan, dan kalah mengurangi punyamu.", "Duels have a stake. Winning gives you your opponent's Old Bottle Caps, and losing takes some of yours.", {
      butir: [
        ["Duel tidak harus menunggu akhir. Mulai saat build-mu sudah sering menang.", "Duels do not have to wait until the end. Start once your build wins regularly."],
        ["Simpan cukup Old Bottle Cap sebelum mulai, supaya kamu bisa mencoba lagi setelah kalah.", "Keep enough Old Bottle Caps before you start, so you can try again after a loss."],
        ["Jangan belanjakan semuanya sebelum duelnya selesai. Itu saran satu panduan.", "Do not spend them all until your duels are done. That is one guide's advice."],
      ],
    }),
    b("Lawannya terkunci oleh quest", "An opponent is blocked by a quest", "Kadang lawan di peta tertulis Blocked by the quest. Lawannya tidak hilang, hanya sedang dipakai quest lain.", "Sometimes an opponent on the map shows Blocked by the quest. They are not gone, just busy with another quest.", {
      butir: [
        ["Silent Man di Northern Mount Archspring bisa terkunci oleh quest Robbery? Hijacking!", "The Silent Man at Northern Mount Archspring can be blocked by the quest Robbery? Hijacking!"],
        ["Datangi tempatnya dan bicara dengan orang yang duduk di tanah. Itu saran pemain lain untuk yang mengalaminya.", "Go there and talk to the person sitting on the ground. That is what another player told someone with this problem."],
        ["Di lawan lain, baca nama quest di peta, lalu selesaikan quest itu dulu.", "For other opponents, read the quest name on the map and finish that quest first."],
      ],
    }),
    b("Berapa lama selesainya?", "How long does it take?", "Lama, karena lawannya banyak. Satu pemain butuh 4 sampai 5 jam untuk hampir semuanya, sampai Collector's Stash level 28. Kamu bisa mencicilnya sampai 1 Februari.", "A while, because there are many opponents. One player needed 4 to 5 hours for almost everything, up to Collector's Stash level 28. You can spread it out until 1 February.", {
      butir: [
        ["Nyalakan 2.0X di kanan atas supaya animasinya lebih cepat.", "Turn on 2.0X at the top right to speed up the animations."],
        ["Mengejar Astrite? Kerjakan event ini sebelum eksplorasi, karena peti di peta tidak akan hilang.", "After Astrite? Do this before exploring, because the chests on the map will not go away."],
        ["Tidak suka dadunya? Ambil sebagian hadiahnya saja. Satu pemain berhenti di tengah dan tetap mendapat sebagian Astrite-nya.", "Not enjoying the dice? Take part of the rewards. One player stopped halfway and still got some of the Astrite."],
      ],
    }),
  ],
};

export const dadu = halaman("game-of-fate", "Game of Fate Guide", isi, {
  judul: n("Panduan Game of Fate Wuthering Waves", "Wuthering Waves Game of Fate Guide"),
  topik: n("Build Dadu & Cara Skor", "Dice Builds & Scoring"),
  kartu: n("Cara skor, build dadu terbaik, dan urutan lawan.", "Scoring, the best dice builds and who to fight first."),
  ringkas: n("Cara skor, kapan Reroll, urutan lawan, build Resound, Ensemble, dan Elixir, serta hadiah event dadunya.", "How scoring works, when to Reroll, who to fight first, the Resound, Ensemble and Elixir builds, and the dice event's rewards."),
  utama: { posisi: 50, id: "Artwork resmi Square Up: Game of Fate", en: "Official Square Up: Game of Fate artwork" },
  fakta: [
    [n("Hadiah terbatas sampai", "Limited rewards until"), n("1 Februari 2027, 11.59 waktu server", "1 February 2027, 11:59 server time")],
    [n("Syarat", "Requirement"), n("Union Level 14 dan progres Chapter V", "Union Level 14 and Chapter V progress")],
    [n("Hadiah utama", "Main reward"), n("Astrite ×1.200", "Astrite ×1,200")],
    [n("Mulai dari", "Start with"), n("Lawan Ranked Match", "Ranked Match opponents")],
    [n("Build awal", "First build"), n("Preset Emblem of Resound", "The Emblem of Resound preset")],
    [n("Build untuk menamatkan", "Build to clear it all"), n("Preset Emblem of Ensemble", "The Emblem of Ensemble preset")],
  ],
});
