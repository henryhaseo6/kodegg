// Halaman Occultist untuk panduan Grimwilds (subclass baru Warlock, 31 Des 2026). Bahan: kartu resmi developer di Trello (1 Jan 2027 00:15 UTC),
// catatan patch New Beginnings dan 1 Jan 2027 02:35 UTC, dan pesan pemain serta tester di Discord resminya. Sampai 1 Jan 05:36 UTC belum ada build
// Occultist yang dibagikan, jadi skill tree, oath, boon, dan heirloom-nya belum ditulis.
import { g, t } from "./grimwilds-gambar.mjs";
import { b } from "./grimwilds-ikon.mjs";

export const occultist = {
  judul: t("Build Occultist", "Occultist build"),
  ket: t(
    "Occultist adalah subclass baru dari Warlock: penyerang dengan nuke besar, tapi mudah mati dan bisa berubah jadi musuh kalau kekuatannya dipakai berlebihan. Di sini ada cara membukanya langkah demi langkah dari kartu resmi developer, cara kerja Humanity, dan persiapan yang masuk akal. Build lengkap belum ada karena hampir belum ada yang punya class ini.",
    "The Occultist is the Warlock's new subclass: an attacker with huge nukes who dies easily and can turn into an enemy if you overuse the power. Here you find how to unlock it step by step from the developer's official card, how Humanity works and how to prepare. There is no full build yet, because almost nobody has the class.",
  ),
  baris: [
    b("Syarat membukanya", "What you need to unlock it",
      "Siapkan ini di lobby sebelum berangkat.", "Get this ready in the lobby before you leave.", {
      butir: [
        ["Warlock level 25.", "A level 25 Warlock."],
        ["The Sealed Summons dari toko Runekeeper. The Painted Summons di toko yang sama untuk Visionary, jadi jangan tertukar.", "The Sealed Summons from the Runekeeper's shop. The Painted Summons in the same shop is for the Visionary, so don't mix them up."],
        ["Run di Dread 25 atau lebih, dan kamu harus bermain sebagai Warlock.", "A run at Dread 25 or higher, and you must play as the Warlock."],
        ["Teman. Developer menulis dengan huruf besar bahwa quest ini tidak disarankan untuk solo.", "Friends. The developer writes in capital letters that this quest is not recommended solo."],
      ],
    }),
    b("Cara menemukan Sealed Level", "How to find the Sealed Level",
      "Ujiannya ada di Hollow Below, area kedua.", "The trial is in the Hollow Below, the second area.", {
      langkah: [
        ["Beli The Sealed Summons, lalu mulai run Dread 25+ sebagai Warlock.", "Buy The Sealed Summons, then start a Dread 25+ run as a Warlock."],
        ["Selesaikan Grimwood dan masuk ke Hollow Below.", "Clear Grimwood and enter the Hollow Below."],
        ["Cari Sealed Level di pilihan jalan. Ia muncul secara acak, jadi bisa saja tidak ada di satu run.", "Look for the Sealed Level among the roads. It appears at random, so a run can go by without it."],
        ["Di dalam, selesaikan tiga ruangan untuk membangunkan tiga demon, lalu kembali ke altar.", "Inside, complete three rooms to wake three demons, then return to the altar."],
      ],
    }),
    b("Ruangan 1: Issith dan lilin", "Room 1: Issith and the candles",
      "Di depanmu ada tiga jalan masuk, masing-masing dengan lilin.", "You face three entrances, each with a candle.", {
      langkah: [
        ["Lihat api lilinnya. Jalan yang benar punya api yang berdiri tegak.", "Look at the flames. The correct entrance has a flame that stands upright."],
        ["Masuk lewat jalan itu. Kalau salah, kamu kehilangan HP dan ditarik kembali.", "Take that entrance. If you are wrong, you lose health and get pulled back."],
        ["Ulangi sampai ujung, lalu periksa loker-loker di sana untuk menemukan sebuah rahasia.", "Repeat until the end, then search the lockers there for a secret."],
        ["Bisikkan rahasia itu ke kolam.", "Whisper the secret to the pool."],
      ],
      foto: g("occultist-correct-candle", "Lilin yang benar: apinya tegak ke atas", "The correct candle: its flame points straight up", 200),
    }),
    b("Ruangan 2: Noum dan matanya", "Room 2: Noum and its eyes",
      "Ini permainan diam dan jalan.", "This one is about moving and freezing.", {
      langkah: [
        ["Jalan ke ujung ruangan, tempat sebuah lentera menyala.", "Walk to the end of the room, where a lantern is burning."],
        ["Berhenti total setiap kali mata Noum terbuka. Kalau kamu bergerak, kamu diseret kembali ke awal.", "Stand completely still whenever Noum's eyes open. If you move, you are dragged back to the start."],
        ["Tiup lenteranya sampai padam.", "Blow out the lantern."],
        ["Tetap waspada sesudahnya. Mata itu terus muncul sampai seluruh ujian selesai.", "Stay alert afterwards. The eyes keep appearing for the rest of the encounter."],
      ],
    }),
    b("Ruangan 3: Othrak dan tiga pilar", "Room 3: Othrak and the three pillars",
      "Lengan Othrak menyerang dari bawah waktu kamu bergerak. Manfaatkan itu.", "Othrak's arm attacks from below when you move. Use that against it.", {
      langkah: [
        ["Bergeraklah di dekat salah satu pilar. Lengannya cuma menyerang waktu kamu bergerak.", "Keep moving near one of the pillars. The arm only attacks while you move."],
        ["Menghindar supaya serangannya mengenai pilar.", "Move out of the way so the attack hits the pillar."],
        ["Ulangi sampai ketiga pilar kena.", "Repeat until all three pillars have been hit."],
        ["Lengannya masih muncul sesekali sesudah itu, sama seperti mata Noum.", "The arm still shows up now and then afterwards, just like Noum's eyes."],
      ],
    }),
    b("Fight terakhir di altar", "The final fight at the altar",
      "Kembali ke altar dan letakkan tanganmu di atasnya. Di sinilah tim dibutuhkan.", "Go back to the altar and put your hand on it. This is where you need the team.", {
      butir: [
        ["Ketiga demon, Issith, Noum, dan Othrak, melawanmu bersamaan.", "All three demons, Issith, Noum and Othrak, fight you at the same time."],
        ["Sesudah ketiganya kalah, demon keempat muncul. Simpan mana dan cooldown besarmu untuk itu.", "Once all three are down, a fourth demon appears. Save mana and your big cooldowns for it."],
        ["Kalahkan semuanya, lalu buat perjanjian dengan tiap demon. Sesudah itu Occultist terbuka.", "Beat them, then make a pact with each demon. After that the Occultist is unlocked."],
      ],
    }),
    b("Peran dan gaya bermain", "Role and playstyle",
      "Occultist adalah DPS. Ia mengejar satu pukulan besar, bukan menolong tim.", "The Occultist is a damage dealer. It goes for one huge hit, not for helping the team.", {
      butir: [
        ["Cocok untuk kamu yang suka menghitung kapan harus memakai kekuatan besar.", "It suits you if you like planning when to use big power."],
        ["Seorang pemain yang baru membaca skill-nya menyebutnya glass cannon: damage tinggi, pertahanan tipis.", "One player who had only read its skills calls it a glass cannon: high damage, thin defense."],
        ["Jangan pilih class ini untuk menyembuhkan. Kata seorang pemain, ia kebalikan dari Priest.", "Don't pick it to heal. One player calls it the complete opposite of a Priest."],
      ],
    }),
    b("Cara kerja Humanity", "How Humanity works",
      "Selain mana, kamu punya bar Humanity. Keterangan ini dari pemain dan tester, bukan dari catatan resmi.", "Besides mana you have a Humanity bar. This comes from players and testers, not from official notes.", {
      butir: [
        ["Skill-skill kuatmu memakai Humanity. Tiap skill punya sekitar tiga versi.", "Your strong skills use up Humanity. Each skill has about three versions."],
        ["Bar itu berlaku untuk seluruh run, bukan cuma satu fight.", "The bar lasts for the whole run, not just one fight."],
        ["Kalau habis, kamu berubah jadi makhluk buas yang melawan timmu sendiri, sekitar 3 turn.", "When it runs out, you turn into a beast that fights your own team, for about 3 turns."],
        ["Humanity kabarnya bisa didapat kembali. Seorang tester mendengarnya dari temannya dan belum mencobanya sendiri. Caranya belum dijelaskan.", "Humanity can reportedly be regained. One tester heard it from a friend and has not tried it. Nobody has explained how."],
      ],
    }),
    b("Skill yang sudah diketahui", "Skills known so far",
      "Nama dan biaya mana ini dari catatan patch resmi 1 Januari 2027. Empat skill di bawah baru saja dimurahkan.", "These names and mana costs are from the official patch notes of 1 January 2027. All four skills just got cheaper.", {
      butir: [
        ["Othrak's Arm: 15 → 10 mana.", "Othrak's Arm: 15 → 10 mana."],
        ["Issith's Tail: 15 → 10 mana.", "Issith's Tail: 15 → 10 mana."],
        ["Noum's Tendrils: 15 → 10 mana.", "Noum's Tendrils: 15 → 10 mana."],
        ["The Reaver: 40 → 30 mana.", "The Reaver: 40 → 30 mana."],
        ["Satu skill di screenshot pemain gratis mananya: ia mengangkat satu musuh dan meremukkannya untuk 70 unholy damage dasar, lalu menyembuhkanmu 25% dari damage itu. Kartunya juga menyebut sebuah syarat, tapi syarat itu dan nama skill-nya terpotong di screenshot.", "One skill in a player's screenshot costs no mana: it snatches up an enemy and crushes it for 70 base unholy damage, then heals you for 25% of it. The card also names a condition, but that condition and the name of the skill are cut off in the screenshot."],
      ],
      foto: g("occultist-heavy-move", "Kartu skill 70 unholy damage dari screenshot seorang pemain", "The card of the 70 unholy damage skill, from a player's screenshot", 344),
    }),
    b("Stat dan gear", "Stats and gear",
      "Belum ada build yang teruji. Ini titik awal yang paling aman.", "There is no tested build yet. This is the safest starting point.", {
      butir: [
        ["Skill yang terlihat memberi unholy damage, sama seperti Warlock. Jadi mulai dengan Faith, lalu Con supaya tidak cepat mati.", "The skill we can see deals unholy damage, like the Warlock's. So start with Faith, then Con so you don't die fast."],
        ["Seorang pemain yang mengejar class ini memakai 2 Faith untuk setiap 1 Con, dengan mercenary Priest.", "One player working towards this class runs 2 Faith for every 1 Con, with a Priest mercenary."],
        ["New Beginnings menambah senjata, armor, dan gear craft untuk Occultist. Cari yang menambah unholy damage.", "New Beginnings added weapons, armor and craftable gear for the Occultist. Look for unholy damage."],
        ["Ras: pemain menyarankan Hellsworn untuk damage dan Kitsune untuk bertahan. Belum ada yang membuktikannya di class ini.", "Race: players suggest Hellsworn for damage and Kitsune for survival. Nobody has proven it on this class yet."],
      ],
    }),
    b("Solo atau party", "Solo or party",
      "Pendapat pemain terbelah, dan alasannya sama: Humanity.", "Players are split, and for the same reason: Humanity.", {
      butir: [
        ["Solo: kalau kamu berubah, tidak ada teman yang kena. Beberapa pemain menyebutnya class solo.", "Solo: if you turn, no ally gets hurt. Some players call it a solo class."],
        ["Party: bawa penyembuh, dan beri tahu tim kalau Humanity-mu hampir habis.", "Party: bring a healer, and tell your team when your Humanity is almost gone."],
        ["Partner: seorang tester bilang Visionary bekerja sangat baik dengan Occultist.", "Partner: one tester says the Visionary works really well with the Occultist."],
      ],
    }),
    b("Persiapan dari Warlock", "Getting ready as a Warlock",
      "Kamu tetap harus menaikkan Warlock sampai level 25 dulu.", "You still have to level a Warlock to 25 first.", {
      langkah: [
        ["Mulai dengan build chant Warlock. Seorang pemain menganggapnya paling cepat untuk mengejar Occultist.", "Start with the Warlock's chant build. One player thinks it is the fastest way to the Occultist."],
        ["Kumpulkan Rune untuk The Sealed Summons sambil naik level.", "Save Runes for The Sealed Summons while you level."],
        ["Buka Dread 25 sebelum mencari Sealed Level.", "Unlock Dread 25 before you look for the Sealed Level."],
        ["Cari tim dengan penyembuh dan satu penyerang kuat sebelum run ujiannya.", "Find a team with a healer and one strong attacker before the trial run."],
      ],
    }),
    b("Pertanyaan yang sering muncul", "Common questions",
      "Yang paling sering ditanyakan di Discord pada hari pertama.", "What players asked most on Discord on the first day.", {
      butir: [
        ["Kenapa Occultist tidak ada di daftar class? Karena ini subclass. Kamu harus membukanya lewat Warlock.", "Why is the Occultist not in the class list? Because it is a subclass. You unlock it through the Warlock."],
        ["Ujiannya di Grimwood atau Hollow? Di Hollow Below. Yang di Grimwood adalah ujian Visionary.", "Is the trial in Grimwood or the Hollow? In the Hollow Below. The one in Grimwood is the Visionary's trial."],
        ["Occultist DPS atau support? DPS.", "Is the Occultist DPS or support? DPS."],
        ["Apakah Warlock-nya boleh di bawah level 25? Tidak. Kartu resminya meminta level 25.", "Can the Warlock be below level 25? No. The official card asks for level 25."],
      ],
    }),
  ],
};
