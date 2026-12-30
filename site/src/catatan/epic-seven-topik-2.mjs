// Halaman topik Epic Seven, bagian kedua: pilih hero, endgame PvE dan Imprint Circuit, PvP, dan resource. Sumbernya sama dengan epic-seven-topik.mjs.
// Yang berubah menurut jadwal: banner dan Coin Shop (7, 21, dan 28 Januari 2027), Imprint Circuit (baru dirombak 30 Des 2026, jadi saran pemainnya masih awal).
import { abyss, gear, hunt, pemula } from "./epic-seven-topik.mjs";
import { b, g, halaman, n } from "./epic-seven-alat.mjs";

const pilih = {
  judul: n("Pilih hero dan summon", "Which heroes to pick and summon"),
  ket: n(
    "Pertanyaan yang paling sering muncul di Discord resminya. Sarannya dari pemain senior, per 30 Desember 2026, dan bisa berubah setelah penyesuaian balance.",
    "The questions asked most on the official Discord. The advice comes from veteran players, as of 30 December 2026, and balance changes can shift it.",
  ),
  baris: [
    b("Moonlight Blessing pertama", "First Moonlight Blessing", "Arbiter Vildred untuk maju di PvE, Dark Corvus untuk Guild War, atau Ruele of Light untuk PvP. Kamu cuma bisa menukar pilihan ini sekali.", "Arbiter Vildred to progress in PvE, Dark Corvus for Guild War, or Ruele of Light for PvP. You can swap this pick only once."),
    b("Moonlight Blessing kedua (Fallen Land)", "Second Moonlight Blessing (Fallen Land)", "Tidak ada pilihan yang menonjol. Commander Pavel paling sering disarankan, tapi dia butuh rekan yang memicu S2-nya. Death Dealer Ray mulai layak sesudah perubahan 19 November.", "No choice stands out. Commander Pavel is suggested most, but he needs partners who trigger his S2. Death Dealer Ray became usable after the 19 November changes.", {
      butir: [
        ["Tidak perlu buru-buru. Tahan pilihanmu sampai salah satunya benar-benar kamu butuhkan.", "There is no rush. Hold your pick until you really need one of them."],
        ["Blessing ini terbuka lewat Act 1 dan 2 Fallen Land di Moonlight Theater, asalkan Blessing pertama sudah selesai sepenuhnya.", "This Blessing opens through Acts 1 and 2 of Fallen Land in the Moonlight Theater, once the first Blessing is fully completed."],
      ],
      foto: [g("blessing-2", "Sebagian pilihan Moonlight Blessing kedua, termasuk Mediator Kawerik, Commander Pavel, dan Death Dealer Ray.", "Some of the choices in the second Moonlight Blessing, including Mediator Kawerik, Commander Pavel and Death Dealer Ray.")],
    }),
    b("5★ Moonlight Hero Selector untuk pemain baru", "New player 5★ Moonlight Hero Selector", "Ambil Lady of the Scales kalau kamu belum punya. Tunggu sampai hari terakhirnya, karena bisa saja dia keluar dari summon lebih dulu.", "Take Lady of the Scales if you do not own her. Wait until its last day, because a summon may give her to you first."),
    b("Selector di Glorious Trajectory: beli?", "The Glorious Trajectory selector: buy it?", "Umumnya disarankan jangan. Harganya 1.500 Glory Coin, dan koin itu lebih berguna untuk Cosmonium. Kalau sudah terlanjur beli, Dark Corvus cocok untuk Guild War dan Zio untuk World Arena.", "Most players say no. It costs 1,500 Glory Coins, which are better spent on Cosmonium. If you already bought it, Dark Corvus suits Guild War and Zio suits World Arena."),
    b("Memilih dari chest acak", "Picking from a random chest", "Panduan singkat untuk pilihan yang sering muncul.", "A short guide to the choices that come up often.", {
      butir: [
        ["Bagus: Zio, Dark Corvus, New Moon Luna, dan Lady of the Scales.", "Good: Zio, Dark Corvus, New Moon Luna and Lady of the Scales."],
        ["Tidak main World Arena? Pilih Dark Corvus daripada Zio.", "Not playing World Arena? Take Dark Corvus over Zio."],
        ["Bystander Hwayoung atau Desert Jewel Basar: keduanya tidak salah.", "Bystander Hwayoung or Desert Jewel Basar: neither is a mistake."],
        ["Sebaiknya dilewati: Architect Laika, Operator Sigret, dan Martial Artist Ken.", "Better skipped: Architect Laika, Operator Sigret and Martial Artist Ken."],
        ["Untuk hero biasa, hindari Yuna, Krau, Ilynav, dan Iseria, karena mereka bisa didapat gratis.", "For regular heroes, avoid Yuna, Krau, Ilynav and Iseria, because you can get them for free."],
      ],
    }),
    b("Perlu summon Psyche?", "Should you summon Psyche?", "Kalau kamu bermain PvP, ya, dan 30 summon pertamanya lebih murah 30%. Untuk PvE dia tidak dibutuhkan. Bannernya selesai 7 Januari, 09.59 WIB.", "If you play PvP, yes, and the first 30 summons cost 30% less. You do not need her for PvE. Her banner ends on 7 January, 02:59 UTC.", {
      butir: [
        ["Jangan mengejar jaminan penuh kalau Mystic Medal-mu belum cukup.", "Do not chase the full guarantee without enough Mystic Medals saved."],
        ["Tidak punya Psyche tidak merusak akunmu. Di World Arena dia bisa diblokir.", "Missing Psyche does not ruin your account. In World Arena you can ban her."],
      ],
    }),
    b("Perlu summon Nil?", "Should you summon Nil?", "Boleh ditunda. Nil bukan hero limited dan akan masuk wishlist sesudah bannernya selesai 7 Januari. Akun baru yang belum punya rencana untuknya lebih baik menyimpan bookmark.", "You can wait. Nil is not limited and joins the wishlist after her banner ends on 7 January. New accounts without a plan for her should save their bookmarks."),
    b("Azure Blood Dancer Ravi (7 Januari)", "Azure Blood Dancer Ravi (7 January)", "Hero Ice Thief baru yang mengorbankan Health-nya untuk buff, lalu memberi damage besar. Drop Rate Up-nya 7 Januari, 10.00 sampai 28 Januari, 09.59 WIB.", "A new Ice Thief who spends her own Health on buffs, then deals heavy damage. Her Drop Rate Up runs from 7 January, 03:00 to 28 January, 02:59 UTC.", {
      butir: [
        ["Rate-nya 1%, dan pasti dapat kalau 120 summon belum berhasil.", "Her rate is 1%, and she is guaranteed if 120 summons fail."],
        ["Pemain menghitung dia butuh 25.000 Health untuk efek penuh, atau 22.800 dengan artifact-nya di level maksimal.", "Players work out that she needs 25,000 Health for the full effect, or 22,800 with her artifact at max level."],
        ["Rencana awal: 50% crit chance, sekitar 280% crit damage, sisanya Attack. Ini masih teori dari video perkenalannya.", "Early plans: 50% crit chance, about 280% crit damage and the rest in Attack. This is still theory from her preview video."],
      ],
    }),
    b("Newbie Mystic Summon: sekarang atau nanti?", "Newbie Mystic Summon: now or later?", "Nanti saja. Diskonnya tetap ada, dan hero Moonlight yang lebih baru terus masuk. Kumpulkan dulu semua hero gratis. Diskonnya habis sesudah 200 summon.", "Later. The discount does not go away, and newer Moonlight heroes keep joining. Collect all the free heroes first. The discount ends after 200 summons.", {
      butir: [["Incaran yang sering disebut: Rhianna and Luciella, Notos, dan School Nurse Yulha.", "Targets named most often: Rhianna and Luciella, Notos and School Nurse Yulha."], ["Banner ini terbuka di Account Rank 30.", "This banner opens at Account Rank 30."]],
    }),
    b("Hero Selector +15 untuk PvP", "The +15 PvP Hero Selector", "Ambil Vildred kalau dia belum kamu bangun, atau Yulha kalau ingin hero baru. Jangan pilih Mort, karena dia gratis dari Milestone of Radiance.", "Take Vildred if you have not built him, or Yulha if you want a new hero. Do not pick Mort, because Milestone of Radiance gives him for free.", {
      foto: [g("selector-pvp", "Special PvP-Specialized 5★ Covenant Hero Selector, dengan Mort yang sedang dipilih.", "The Special PvP-Specialized 5★ Covenant Hero Selector, with Mort selected.")],
    }),
    b("Build Arbiter Vildred", "Arbiter Vildred build", "Pemula memakai set Speed atau Destruction dengan crit chance 100%. Sesudah equipment-mu lebih baik, pakai Speed + Torrent, atau tiga Torrent untuk satu serangan besar.", "Beginners use Speed or Destruction with 100% crit chance. With better gear, go Speed + Torrent, or triple Torrent for one big hit.", {
      butir: [["Artifact: Double-Edged Decrescent, Shadow Winds 7, atau artifact damage lain. Alexa's Basket sudah tidak cocok, karena efek itu sekarang ada di dirinya sendiri.", "Artifact: Double-Edged Decrescent, Shadow Winds 7 or another damage artifact. Alexa's Basket no longer fits, because he now has that effect himself."], ["Tambah imprint-nya dengan Vildred biasa dari wishlist, bukan dengan slate.", "Imprint him with regular Vildred copies from the wishlist, not with slates."]],
    }),
    b("Build Dark Corvus", "Dark Corvus build", "Damage-nya datang dari Health sendiri, jadi dia tidak butuh crit. Utamakan Health sampai di atas 32.000, lalu Defense dan Speed. Set terbaiknya Warfare.", "His damage comes from his own Health, so he needs no crit stats. Get Health above 32,000 first, then Defense and Speed. Warfare is his best set.", {
      butir: [["Contoh yang dipakai pemain: 40.000 Health tanpa Speed, atau 36.000 Health dengan 200 Speed.", "Examples players use: 40,000 Health with no Speed, or 36,000 Health with 200 Speed."], ["Naikkan S2 dan S3. S1 boleh rendah.", "Level S2 and S3. S1 can stay low."], ["Artifact: Thorn of the Blue Rose atau Idol's Cheer. Yang pertama sama kuatnya di +15 tanpa limit break.", "Artifact: Thorn of the Blue Rose or Idol's Cheer. The first works just as well at +15 without limit breaks."]],
      foto: [g("dark-corvus", "Contoh Dark Corvus dengan 32.565 Health, 1.823 Defense, dan 169 Speed.", "A Dark Corvus with 32,565 Health, 1,823 Defense and 169 Speed.")],
    }),
    b("Build Tamarinne", "Tamarinne build", "Health, Defense, dan Speed. Effect Resistance boleh, Effectiveness tidak wajib. Set Speed + Health dari toko Milestone sudah cukup.", "Health, Defense and Speed. Effect Resistance is fine, Effectiveness is optional. The Speed + Health set from the Milestone shop is enough.", {
      foto: [g("tamarinne", "Contoh Tamarinne: 223 Speed dan 16.568 Health, set Speed + Health.", "A Tamarinne with 223 Speed and 16,568 Health, Speed + Health sets.")],
    }),
    b("Hero ganda dan slate", "Duplicates and slates", "Slate bisa dipakai sebagai imprint untuk hero apa pun, jadi simpan untuk hero limited, kolaborasi, atau Moonlight yang tidak punya versi biasa.", "Slates count as an imprint for any hero, so keep them for limited heroes, collab heroes, or Moonlight heroes without a regular version.", {
      butir: [["Salinan hero biasa juga bisa menaikkan imprint versi Moonlight-nya. Pikirkan dulu sebelum menghabiskannya.", "Copies of a regular hero can also imprint its Moonlight version. Think before you use them up."], ["Naikkan satu salinan tiap hero 3★ dan 4★ ke imprint SSS untuk quest reputasi.", "Imprint one copy of every 3★ and 4★ hero to SSS for the reputation quest."], ["Simpan semua artifact 5★, karena artifact lama bisa dikuatkan.", "Keep every 5★ artifact, because old ones can be buffed."]],
    }),
    b("Isi wishlist dengan siapa?", "Who goes on the wishlist?", "Hero dan artifact yang belum kamu punya. Pengecualiannya Vildred, untuk imprint Arbiter Vildred. Chronicle Bookmark hijau cuma bisa dipakai di banner ini, jadi pakai saja.", "Heroes and artifacts you do not own yet. The exception is Vildred, for Arbiter Vildred's imprint. Green Chronicle Bookmarks only work on this banner, so use them freely."),
  ],
};

const akhir = {
  judul: n("Imprint Circuit dan endgame PvE", "Imprint Circuit and endgame PvE"),
  ket: n(
    "Aturannya dari pengumuman resmi 30 Desember 2026. Saran susunannya dari pemain di hari pertama, jadi masih bisa berubah.",
    "The rules come from the official notice of 30 December 2026. The build advice is from players on the first day, so it can still change.",
  ),
  baris: [
    b("Imprint Circuit yang baru", "The new Imprint Circuit", "Sejak 30 Desember, efeknya berlaku untuk semua hero milikmu di PvE. Kamu tidak perlu lagi memasang hero di papannya.", "Since 30 December, its effects apply to every hero you own in PvE. You no longer place heroes on the board.", {
      butir: [
        ["Ada dua papan, Onslaught dan Mana, dan keduanya bisa aktif bersamaan.", "There are two boards, Onslaught and Mana, and both can be active at the same time."],
        ["Tiap papan memakai 10 node, bukan 25. Epic Node menyala sesudah semuanya aktif.", "Each board uses 10 nodes instead of 25. The Epic Node turns on once all of them are active."],
        ["Papan lama direset dan bahannya dikembalikan, jadi kamu harus mengisinya lagi.", "Old boards were reset and refunded, so you have to fill them again."],
        ["Tidak berlaku di PvE yang memakai aturan PvP, seperti Strategic Archive, dan tidak untuk Guest Hero.", "It does not work in PvE that uses PvP rules, such as Strategic Archive, or for Guest Heroes."],
      ],
    }),
    b("Imprint Circuit: isi yang mana dulu?", "Imprint Circuit: what comes first?", "Pemain menyarankan dua hal lebih dulu: node yang menaikkan batas crit damage, dan node yang membuat Effectiveness bisa sampai 100%.", "Players suggest two things first: the node that raises the crit damage cap, and the node that lets Effectiveness reach 100%.", {
      butir: [
        ["Kalau Abyss-mu sudah selesai, dahulukan crit damage.", "If you have finished the Abyss, go for crit damage first."],
        ["Seorang pemain menghemat dengan memilih jalur yang melewati node Attack, crit damage, dan Defense, karena hero PvE juga perlu bertahan.", "One player saves crystals by taking a path through the Attack, crit damage and Defense nodes, since PvE heroes need to survive too."],
      ],
      foto: [g("circuit-onslaught", "Papan Onslaught seorang pemain dengan 10 node aktif, 30 Desember.", "One player's Onslaught board with 10 active nodes, 30 December."), g("circuit-mana", "Papan Mana yang sudah penuh, dari pemain lain.", "A finished Mana board from another player.")],
    }),
    b("Dari mana bahannya?", "Where do the materials come from?", "Circuit terbuka di Soul Rank 1, yaitu sesudah Account Rank 70. Tiap Soul Rank memberi Faint Mana Crystal, tapi itu tidak cukup untuk dua papan.", "The circuit opens at Soul Rank 1, right after Account Rank 70. Each Soul Rank gives Faint Mana Crystals, but they are not enough for both boards.", {
      butir: [["Sisanya dari toko Glorious Trajectory, bagian Milestone of Radiance sesudah chest 100.", "The rest comes from the Glorious Trajectory shop, the part of Milestone of Radiance after chest 100."], ["Papan kedua tidak mendesak. Seorang pemain senior bilang PvE cukup mudah tanpanya.", "The second board is not urgent. One veteran says PvE is easy enough without it."]],
    }),
    b("Stat dari circuit tidak kelihatan?", "Can't see the circuit stats?", "Layar hero memang tidak menampilkannya. Buka layar Ready di stage PvE, lalu pakai filter stat.", "The hero screen does not show them. Open the Ready screen of a PvE stage and use the stat filter."),
    b("Jadwal konten musiman", "Seasonal content schedule", "Dari 31 Desember, 10.00 WIB sampai 21 Januari, 09.59 WIB: Hall of Trials, God of Battle's Colosseum, dan Expedition. Misinya memberi Shadow Token untuk Shadow Company.", "From 31 December, 03:00 UTC to 21 January, 02:59 UTC: Hall of Trials, God of Battle's Colosseum and Expedition. Their missions give Shadow Tokens for the Shadow Company.", {
      foto: [g("menu-musiman", "Menu Seasonal di musim sebelumnya: Strategic Archive, Automaton Tower, dan Hall of Trials.", "The Seasonal menu last season: Strategic Archive, Automaton Tower and Hall of Trials.")],
    }),
    b("Hall of Trials", "Hall of Trials", "Isi Exhaustion Gauge bosnya, lalu serang habis-habisan waktu dia kelelahan. Di sini tidak ada counter, dual attack, maupun soul, jadi set Counter dan Unity tidak berguna.", "Fill the boss's Exhaustion Gauge, then hit with everything while it is exhausted. There are no counters, dual attacks or souls here, so Counter and Unity sets do nothing.", {
      butir: [
        ["Kejar 100% Effectiveness, dan atur Speed supaya giliran tim berurutan. Sejak 30 Desember batas 100% itu datang dari Imprint Circuit.", "Aim for 100% Effectiveness, and tune Speed so your team acts in order. Since 30 December that 100% cap comes from the Imprint Circuit."],
        ["Rank SSS+ memberi Wisdom's Gaze maksimal tiap minggu.", "Rank SSS+ gives the maximum Wisdom's Gaze each week."],
        ["Fate's Gaze tergantung peringkat: 40 untuk 5% teratas, 30 untuk 10%, dan 20 untuk 20%. Satu Exclusive Equipment Moonlight 5★ butuh 40.", "Fate's Gaze depends on your rank: 40 for the top 5%, 30 for 10% and 20 for 20%. One Moonlight 5★ Exclusive Equipment costs 40."],
        ["Challenge Mode tidak punya batas skor. Normal Mode berhenti di 4 juta.", "Challenge Mode has no score limit. Normal Mode stops at 4 million."],
      ],
    }),
    b("Trial of the Constellations", "Trial of the Constellations", "Lima bos dengan tingkat Hard, Hell, Nightmare, dan Perdition. Target utamanya Nightmare, karena hadiahnya sama dengan Perdition selain satu hadiah reputasi per musim.", "Five bosses on Hard, Hell, Nightmare and Perdition. Nightmare is the main target, because Perdition only adds one reputation reward per season.", {
      butir: [
        ["Hadiahnya cuma dari kemenangan pertama tiap refresh. Kalau kamu menang di Hell dulu, hadiah Nightmare baru bisa diambil di refresh berikutnya.", "Only your first clear per refresh is rewarded. If you beat Hell first, the Nightmare reward has to wait for the next refresh."],
        ["Blessing dihitung dari skor equipment, level artifact, dan peningkatan skill. Pasang artifact +30 apa saja, bahkan yang 3★.", "Blessings count gear score, artifact level and skill upgrades. Use any +30 artifact, even a 3★ one."],
        ["Slot 4 dan 5 meminta kelas tertentu tapi memberi poin dua kali lipat.", "Slots 4 and 5 ask for a specific class but give double points."],
        ["Hero di Blessing of the Stars tidak bisa ikut bertarung di sini, jadi jangan pasang hero utamamu.", "Heroes in Blessing of the Stars cannot fight here, so do not place your main heroes."],
      ],
    }),
    b("Dimensional Exploration", "Dimensional Exploration", "Mode bergaya roguelike dengan 15 tingkat. Tingkat Hard, 11 sampai 15, baru dibuka 30 Desember.", "A roguelike mode with 15 difficulties. The Hard ones, 11 to 15, opened on 30 December.", {
      butir: [
        ["Kamu bertarung dengan 4 hero dan bisa mengganti dengan 3 cadangan. Mengganti hero menghapus buff dan debuff-nya.", "You fight with 4 heroes and can tag in 3 more. Tagging a hero out removes their buffs and debuffs."],
        ["Bawa beberapa elemen. Element Gauge musuh habis lebih cepat oleh elemen yang unggul.", "Bring several elements. The enemy's Element Gauge empties faster against an element with the advantage."],
        ["Habiskan Astral Energy untuk riset sebelum mulai, karena riset terkunci selama eksplorasi berjalan.", "Spend Astral Energy on research before you start, because research is locked during a run."],
        ["Rest Node sekarang memulihkan 100% Health, dan batas Theme Level naik dari 50 ke 100.", "Rest Nodes now heal 100% Health, and the Theme Level cap went from 50 to 100."],
        ["Gagal pun tetap memberi EXP Theme Level.", "Even failed runs give Theme Level EXP."],
      ],
    }),
    b("Automaton Tower", "Automaton Tower", "25 lantai dengan 5 level. Health hero terbawa ke lantai berikutnya, dan hero yang mati baru bisa dipakai lagi sesudah Recover.", "25 floors with 5 levels. Health carries over between floors, and a dead hero stays out until you use Recover.", {
      butir: [["Selesaikan Abyss 100 dulu supaya bisa langsung mulai dari level 4. Level 5 terbuka di rotasi berikutnya.", "Clear Abyss 100 first so you can start straight at level 4. Level 5 opens in the next rotation."], ["Hadiahnya cuma sekali per rotasi.", "You are paid only once per rotation."]],
      foto: [g("menu-tower", "Automaton Tower level 1. Level di atasnya terkunci sampai kamu maju di Abyss.", "Automaton Tower level 1. The higher levels stay locked until you progress in the Abyss.")],
    }),
    b("Expedition", "Expedition", "Lawan tiap bos sekali dengan tim terkuatmu. Sesudah itu Sweep memakai damage terbaikmu di musim itu untuk 20 poster sendiri dan 20 poster teman.", "Fight each boss once with your strongest team. After that, Sweep uses your best damage of the season for 20 of your own posters and 20 from friends.", {
      butir: [["Tahan paling banyak 10 Wanted Poster, dan ambil hadiahnya dalam 24 jam.", "You can hold up to 10 Wanted Posters. Claim the rewards within 24 hours."], ["Panduannya menyarankan 350.000 damage di tiap Expedition level 3 untuk membuka Open Expedition.", "The guide suggests 350,000 damage on every level 3 Expedition to unlock Open Expedition."]],
    }),
    b("Ancient Inheritance Season 19", "Ancient Inheritance Season 19", "Global dan Foundry: 4 Januari, 17.00 sampai 18 Januari, 16.59 WIB. Europe mulai 4 Januari, 10.00 WIB, dan Korea, Asia, serta Japan mulai 4 Januari, 01.00 WIB.", "Global and Foundry: 4 January, 10:00 to 18 January, 09:59 UTC. Europe starts on 4 January at 03:00 UTC, and Korea, Asia and Japan on 3 January at 18:00 UTC.", {
      butir: [
        ["Butuh guild dengan 16 anggota dan Account Rank 40.", "You need a guild with 16 members and Account Rank 40."],
        ["Semua hero dinaikkan ke level 60 dengan skill +15, jadi pemain baru pun berguna.", "All heroes are raised to level 60 with +15 skills, so new players can help too."],
        ["Bos bisa dilawan dua kali sehari. Jangan pindah guild di tengah musim, karena progresmu hilang.", "You can fight the boss twice a day. Do not change guild mid-season, because your progress is reset."],
        ["Hadiah bos: sepatu Hit di zona 1, cincin Hit di zona 2, dan helm Health di zona 3.", "Boss rewards: Hit boots in zone 1, a Hit ring in zone 2 and a Health helmet in zone 3."],
      ],
    }),
    b("Royal Capital Azmakalis", "Royal Capital Azmakalis", "Tamarinne, Brieg, Commander Lorina, dan Mercedes mengalahkan Devourer Arahakan dengan auto. Sesudah itu Queen Azumashik terbuka, dan mengalahkannya membuka Azmakalis of Cycle dengan bos bulanan.", "Tamarinne, Brieg, Commander Lorina and Mercedes beat Devourer Arahakan on auto. That opens Queen Azumashik, and beating her opens Azmakalis of Cycle with its monthly bosses."),
    b("Advent", "Advent", "Tiga tim berisi tiga hero melawan satu bos, jadi siapkan minimal 9 hero. Dua hero dengan elemen sama di satu tim mengaktifkan Enhanced Element. Hadiah terbaiknya gem untuk mengubah substat.", "Three teams of three heroes against one boss, so have at least 9 heroes ready. Two heroes of the same element on a team turn on Enhanced Element. The best rewards are substat modification gems."),
  ],
};

const lawan = {
  judul: n("Arena, Guild War, dan World Arena", "Arena, Guild War and World Arena"),
  ket: n(
    "Dari jawaban pemain senior di Discord resminya, sebagian besar 25 sampai 30 Desember 2026. Meta PvP cepat berubah.",
    "From answers by veteran players on the official Discord, mostly 25 to 30 December 2026. The PvP meta changes fast.",
  ),
  baris: [
    b("Tim Arena pertama", "First Arena team", "Arbiter Vildred, Mercedes, Brieg, dan Ras membawa pembuat panduannya sampai Challenger. Kalau mulai kalah, pakai NPC Challenge.", "Arbiter Vildred, Mercedes, Brieg and Ras took the guide's author to Challenger. When you start losing, use NPC Challenges.", {
      butir: [["Pola dasarnya: satu healer, satu knight, satu penyerang, dan satu slot bebas.", "The basic pattern: one healer, one knight, one attacker and one flexible slot."], ["Untuk defense, tiru susunan dari puncak Total Ranking.", "For defense, copy line-ups from the top of the Total Ranking."]],
      foto: [g("arena-awal", "Tim Arena awal: Arbiter Vildred, Mercedes, Brieg, dan Ras.", "An early Arena team: Arbiter Vildred, Mercedes, Brieg and Ras.")],
    }),
    b("Siapa yang diserang AI?", "Who does the AI attack?", "AI memilih hero yang kalah elemen lebih dulu, lalu elemen netral, lalu persentase Health terendah (acak kalau semuanya penuh). Karena itu pemain memasang umpan: tank dengan elemen yang lemah terhadap musuhnya.", "The AI goes for the hero it has the element advantage over, then neutral elements, then the lowest Health percentage (random if everyone is full). That is why players use bait: a tank whose element is weak to the enemy."),
    b("Hadiah tiap mode", "What each mode pays", "Arena memberi skystone tiap minggu, Guild War memberi Mystic Medal, dan World Arena kebanyakan skin, frame, serta latar.", "Arena gives weekly skystones, Guild War gives Mystic Medals, and World Arena mostly gives skins, frames and backgrounds.", {
      butir: [["Guild War buka Senin, Rabu, dan Jumat. Tetap serang walau kemungkinan kalah, karena hadiahnya tetap ada.", "Guild War runs on Monday, Wednesday and Friday. Attack even if you will probably lose, because you still get rewards."], ["45 serangan Arena seminggu memberi tambahan 150 skystone.", "45 Arena attacks a week give 150 extra skystones."]],
    }),
    b("Mulai World Arena", "Starting World Arena", "Butuh Account Rank 60 dan 30 hero: lima dari tiap kelas dengan bintang asli 2★ ke atas. Tapi jangan langsung main begitu terbuka.", "You need Account Rank 60 and 30 heroes: five of each class with a starting grade of 2★ or higher. But do not start the minute it opens.", {
      butir: [
        ["Satu hero cuma bisa dipilih satu pihak, jadi siapkan lebih dari 5 hero yang sudah jadi.", "Only one side can pick each hero, so have more than 5 built heroes ready."],
        ["Pertandingan awal melawan bot. Menang beruntun di sana belum berarti banyak.", "The first matches are against bots. A winning streak there says little."],
        ["Ambil equipment gratis di tab E7WC sebelum mulai.", "Claim the free gear in the E7WC tab before you start."],
        ["Selesai di Master atau lebih tinggi memberi skin epik Disciplinary Prefect Aria musim ini.", "Finishing in Master or higher gives the epic skin for Disciplinary Prefect Aria this season."],
      ],
    }),
    b("Gaya main di World Arena", "World Arena play styles", "Pilih satu gaya yang cocok dengan hero-mu.", "Choose one style that fits your heroes.", {
      butir: [["Cleave: bergerak dulu dan habisi semuanya. Ini butuh equipment terbaik, jadi bukan untuk akun baru.", "Cleave: move first and kill everyone. It needs the best gear, so it is not for new accounts."], ["Aggro: ambil giliran pertama lalu lumpuhkan musuh.", "Aggro: take the first turn and cripple the enemy."], ["Standard: bawa jawaban untuk tiap situasi.", "Standard: bring an answer for every situation."], ["Turn 2: bertahan dari serangan pertama, lalu balas.", "Turn 2: survive the first hit, then strike back."]],
    }),
    b("Cara draft yang aman", "How to draft safely", "Mulai dari 3-4 hero yang paling kamu kuasai, lalu pakai pilihan akhir untuk melawan susunan musuh. Kalau dari awal cuma melawan pilihan lawan, timmu sering kekurangan damage.", "Start with the 3-4 heroes you know best, then use the late picks to counter the enemy. If you only counter from the start, your team often lacks damage."),
    b("Melawan Psyche", "Beating Psyche", "Tidak ada satu hero yang bisa mengalahkannya sendirian. Cara termudah di World Arena adalah memblokirnya.", "No single hero beats her alone. The easiest answer in World Arena is to ban her.", {
      butir: [["Bawa beberapa penyerang Fire, Ice, dan Earth, karena Aether lemah terhadap mereka. Usahakan dia mati sebelum S3.", "Bring several Fire, Ice and Earth attackers, because Aether is weak to them. Try to kill her before her S3."], ["S3-nya memakai mana. Hero yang mengurangi resource, seperti Lidica, Sea Phantom Politis, dan Eligos, mengganggunya.", "Her S3 costs mana. Heroes who cut resources, such as Lidica, Sea Phantom Politis and Eligos, get in her way."], ["Damage tetap atau additional damage juga bekerja.", "Fixed damage and additional damage work too."], ["Aki bisa menghabisi Notos dan Psyche sekaligus di Guild War, dengan sekitar 245-250 Speed.", "Aki can take out Notos and Psyche together in Guild War, with about 245-250 Speed."]],
    }),
    b("Build Psyche", "Psyche build", "Buat dia tahan lama: Health, Defense, dan 100 Effect Resistance. Resistance lebih dari itu terbuang. Speed berguna di mode yang dijalankan AI, tapi di World Arena beberapa pemain tidak memberinya Speed sama sekali.", "Make her bulky: Health, Defense and 100 Effect Resistance. Anything above that is wasted. Speed helps in modes run by the AI, but in World Arena some players give her none.", {
      foto: [g("psyche", "Contoh Psyche dengan set Counter + Immunity, sekitar 31.000 Health, dan 100 Speed.", "A Psyche with Counter + Immunity sets, about 31,000 Health and 100 Speed.")],
    }),
    b("Build Notos", "Notos build", "Dua angka yang tetap cuma 50% crit chance dan 175% crit damage. Setelah itu cari Health dan Defense, dengan 180-230 Speed. Dia butuh set Warfare.", "Only two numbers are fixed: 50% crit chance and 175% crit damage. After that, get Health and Defense, with 180-230 Speed. He needs the Warfare set.", {
      butir: [["Patokan awal: 30.000 Health dan 200 Speed.", "A starting target: 30,000 Health and 200 Speed."], ["Untuk Guild War, Health lebih penting daripada Speed.", "For Guild War, Health matters more than Speed."], ["Sedikit Effect Resistance tidak menolongnya. Kalau ingin aman dari debuff, pasangkan dengan Christy.", "A little Effect Resistance does not help him. If you want him safe from debuffs, pair him with Christy."]],
      foto: [g("notos", "Contoh Notos yang dinilai bagus: 36.100 Health dan 181 Speed, set Warfare + Immunity.", "A Notos that players rated well: 36,100 Health and 181 Speed, Warfare + Immunity sets.")],
    }),
    b("Melawan Notos", "Beating Notos", "Sekarang banyak jawabannya: Estelle, Bunny Girl Mafia Yufine, Sea Phantom Politis, Church of Ilryos Axe, atau Kawerik untuk mereset dia.", "He has many answers now: Estelle, Bunny Girl Mafia Yufine, Sea Phantom Politis, Church of Ilryos Axe, or Kawerik to reset him.", {
      butir: [["Kawerik cukup 180-220 Speed, atau sekitar 250 supaya pasti lebih cepat.", "180-220 Speed can be enough for Kawerik, or about 250 to be sure he is faster."], ["Jangan pakai Kawerik kalau Psyche berdiri di samping Notos, karena reset-nya tidak akan terjadi.", "Do not use Kawerik if Psyche stands next to Notos, because he will not get the reset."]],
      foto: [g("lawan-notos", "Empat jawaban untuk Notos: Estelle, Bunny Girl Mafia Yufine, Kawerik, dan Sea Phantom Politis.", "Four answers to Notos: Estelle, Bunny Girl Mafia Yufine, Kawerik and Sea Phantom Politis.")],
    }),
    b("Melawan Zio", "Beating Zio", "Pakai Belian, Barunka, atau hero yang mengurangi damage seperti Estelle dan Bunny Girl Mafia Yufine. Ruele of Light bersama Lady of the Scales juga disarankan. Harsetti kurang cocok di sini.", "Use Belian, Barunka, or heroes who reduce damage such as Estelle and Bunny Girl Mafia Yufine. Ruele of Light with Lady of the Scales is also suggested. Harsetti is a poor pick here."),
    b("Menyerang di Guild War", "Attacking in Guild War", "Jangan menyiapkan tim dari awal. Lihat defense-nya dulu, baru pilih jawabannya. Lewati defense Lisette selagi akunmu masih baru.", "Do not plan your teams ahead. Look at the defense first, then choose the answer. Skip Lisette defenses while your account is new.", {
      butir: [["Mort + Young Senya: segel Senya, atau pakai New Moon Luna atau Sea Phantom Politis.", "Mort + Young Senya: seal Senya, or use New Moon Luna or Sea Phantom Politis."], ["School Nurse Yulha + Psyche + Genesis Ras: Notos dan Lisette, ditambah satu hero seperti Mort.", "School Nurse Yulha + Psyche + Genesis Ras: Notos and Lisette, plus one hero such as Mort."]],
    }),
    b("Aturan seri Guild War", "Guild War draw rule", "Kalau seri, guild dengan skor serangan lebih tinggi menang. Sejak 30 Desember, menyerang bangunan dengan 0 Defense ikut dihitung. Musim 2026-3 selesai 23 Januari, 09.59 WIB.", "In a draw, the guild with the higher attack score wins. Since 30 December, attacks on buildings with 0 Defense count too. The 2026-3 season ends on 23 January, 02:59 UTC."),
    b("Patokan Speed", "Speed targets", "Angka yang disebut pemain untuk World Arena dan Guild War.", "Numbers players mention for World Arena and Guild War.", {
      butir: [["Rhianna and Luciella: 317 masih bisa dipakai, dan 330-335 termasuk yang tercepat.", "Rhianna and Luciella: 317 still works, and 330-335 is among the fastest."], ["Lady of the Scales: 290 ke atas sebagai pembuka, atau 220 Effect Resistance ke atas untuk giliran kedua.", "Lady of the Scales: 290 or more as an opener, or 220 Effect Resistance or more to go second."], ["Tactical Archetype Coli: 265 sudah lumayan, 281 kuat, dengan 200-250% Effectiveness.", "Tactical Archetype Coli: 265 is decent, 281 is strong, with 200-250% Effectiveness."], ["Zio: 240 Speed dengan dorongan 30% Combat Readiness setara dengan sekitar 343 Speed.", "Zio: 240 Speed with a 30% Combat Readiness push is worth about 343 Speed."]],
    }),
  ],
};

const hemat = {
  judul: n("Skystone, bookmark, dan toko", "Skystones, bookmarks and shops"),
  ket: n(
    "Isi toko dan jadwal dari pengumuman resmi 30 Desember 2026. Saran belanjanya dari Discord resmi dan panduan Moriyaism. Harga uang asli tidak dibahas.",
    "Shop contents and dates come from the official notices of 30 December 2026. Spending advice is from the official Discord and Moriyaism's guide. Real-money prices are left out.",
  ),
  baris: [
    b("Skystone dipakai untuk apa?", "What to spend skystones on", "Refresh Secret Shop. Rata-rata sekitar 70 skystone per Covenant Summon, dibanding 95 kalau membeli langsung.", "Refreshing the Secret Shop. It averages about 70 skystones per Covenant Summon, compared with 95 when you buy directly.", {
      butir: [["Beli Covenant Bookmark dan Mystic Medal yang muncul. Siapkan gold juga.", "Buy the Covenant Bookmarks and Mystic Medals that appear. Keep gold ready too."], ["Peluang bookmark dan Mystic Medal tidak tergantung level toko, jadi kamu boleh mulai kapan saja.", "The odds for bookmarks and Mystic Medals do not depend on your shop level, so you can start any time."], ["Lewat Secret Shop, satu Mystic Summon rata-rata seharga 270 skystone.", "Through the Secret Shop, one Mystic Summon costs about 270 skystones on average."], ["Jangan beli Energy atau Spectral Core dengan skystone.", "Do not buy Energy or Spectral Cores with skystones."]],
    }),
    b("Bookmark: simpan atau pakai?", "Bookmarks: save or spend?", "Simpan Covenant Bookmark untuk hero limited dan kolaborasi. Hero biasa akan datang sendiri lewat wishlist. Jangan pakai Choice Summon.", "Save Covenant Bookmarks for limited and collab heroes. Regular heroes will come through the wishlist in time. Skip Choice Summon."),
    b("Mystic Medal gratis", "Free Mystic Medals", "Akun baru bisa mengumpulkan sekitar 10.000 dari hadiah sekali ambil, cukup untuk satu jaminan penuh. Sesudah itu jauh lebih lambat.", "A new account can collect about 10,000 from one-time rewards, enough for one full guarantee. After that it slows down a lot.", {
      butir: [["Sumber rutinnya Guild War, tiap Senin, Rabu, dan Jumat.", "The regular source is Guild War, every Monday, Wednesday and Friday."], ["Moonlight Theater memberi 50 per Act.", "The Moonlight Theater gives 50 per Act."]],
    }),
    b("Mystic Summon mulai 7 Januari", "Mystic Summon from 7 January", "School Nurse Yulha, Lady of the Scales, Arbiter Vildred, dan Silver Blade Aramintha, dengan General Purrgis sebagai hero 4★. Berjalan 7 Januari, 10.00 sampai 21 Januari, 09.59 WIB.", "School Nurse Yulha, Lady of the Scales, Arbiter Vildred and Silver Blade Aramintha, with General Purrgis as the 4★ hero. It runs from 7 January, 03:00 to 21 January, 02:59 UTC.", {
      foto: [g("mystic-januari", "Hero 5★ di Mystic Summon 7 sampai 21 Januari.", "The 5★ heroes in Mystic Summon from 7 to 21 January.")],
    }),
    b("Galaxy Coin Shop Januari", "January Galaxy Coin Shop", "Masing-masing 40 Galaxy Coin, sekali sebulan, mulai 1 Januari, 10.00 WIB. Hero ganda Moonlight adalah sumber koin utamanya, jadi wajar kalau kamu cuma punya sedikit.", "Each costs 40 Galaxy Coins, once a month, from 1 January, 03:00 UTC. Duplicate Moonlight heroes are the main source of these coins, so having few is normal.", {
      foto: [g("galaxy-januari", "Dragon Bride Senya, Conqueror Lilias, Archdemon's Shadow, Apocalypse Ravi, dan Designer Lilibet.", "Dragon Bride Senya, Conqueror Lilias, Archdemon's Shadow, Apocalypse Ravi and Designer Lilibet.")],
    }),
    b("Covenant Coin Shop Januari", "January Covenant Coin Shop", "Masing-masing 64 Covenant Coin, sekali sebulan. Toko ini juga menjual sampai 10 MolaGora per bulan. Koinnya didapat dari salinan keenam hero 5★ dan seterusnya.", "Each costs 64 Covenant Coins, once a month. The shop also sells up to 10 MolaGora per month. You get the coins from the sixth copy of a 5★ hero onwards.", {
      foto: [g("covenant-januari", "Guard Captain Krau, Kawerik, Kise, Roana, dan Charles.", "Guard Captain Krau, Kawerik, Kise, Roana and Charles.")],
    }),
    b("Toko Glorious Trajectory: beli apa dulu?", "Glorious Trajectory shop: what first?", "Glory Coin sangat terbatas dan tidak akan cukup untuk semuanya. Pemain baru sebaiknya menahan koinnya dulu.", "Glory Coins are very limited and will not cover everything. New players should hold on to them at first.", {
      langkah: [["Cosmonium (1.250). Sebagian pemain mendahulukan Astrium bulanan (200), karena stoknya terisi lagi.", "Cosmonium (1,250). Some players put the monthly Astrium (200) first, because it restocks."], ["Kalung dan cincin +15.", "The +15 necklace and ring."], ["Mana Control Catalyst dan Bottle of Knowledge.", "Mana Control Catalysts and Bottle of Knowledge."], ["Selector hero paling akhir, dan cuma kalau tujuanmu jelas.", "Hero selectors last, and only with a clear plan."]],
      foto: [g("toko-glory", "Harga di toko Glorious Trajectory. Tidak semua barang terlihat di sini.", "Prices in the Glorious Trajectory shop. Not every item is visible here.")],
    }),
    b("Powder of Knowledge", "Powder of Knowledge", "Toko berganti 31 Desember, 10.00 WIB dan bertahan sampai 11 Februari, 09.59 WIB. Beli Bottle of Knowledge (240) lebih dulu.", "The shop changes on 31 December, 03:00 UTC and stays until 11 February, 02:59 UTC. Buy Bottle of Knowledge (240) first.", {
      butir: [["Artifact 5★ seharga 180: Crimson Moon of Nightmares, Iron Fan, Samsara Prayer Beads, dan Rise of a Monarch.", "5★ artifacts at 180: Crimson Moon of Nightmares, Iron Fan, Samsara Prayer Beads and Rise of a Monarch."], ["Powder didapat dengan menjual artifact 3★ dan 4★ yang berlebih.", "You get powder by selling spare 3★ and 4★ artifacts."]],
    }),
    b("Heart of Orbis", "Heart of Orbis", "Hadiahnya diambil sekali sebulan, dan kamu bisa menyimpan 5 hasil. Undian barunya datang tiap minggu, jadi jangan mengambil hasil pertama.", "You claim one reward a month and can store 5 results. New rolls come every week, so do not take the first one.", {
      butir: [["Pilihan yang paling sering disarankan: 50 Leif.", "The pick suggested most: 50 Leifs."], ["Akun baru juga boleh memilih charm aksesori atau kotak equipment.", "New accounts can also take accessory charms or a gear box."], ["Ambil sebelum bulan berganti.", "Claim before the month ends."]],
      foto: [g("heart-of-orbis", "Penyimpanan Heart of Orbis, tiga hari sebelum reset bulanan.", "Heart of Orbis storage, three days before the monthly reset.")],
    }),
    b("Catalyst: yang paling cepat habis", "Catalysts: what you run out of first", "Awakening dan skill sama-sama memakainya. Side story kira-kira tiga kali lebih hemat daripada AP Episode, tapi dibatasi sekitar 25 catalyst per 2 minggu.", "Awakening and skills both use them. Side stories are about three times cheaper than Episode AP, but limited to about 25 catalysts per 2 weeks.", {
      butir: [["Tukar poin side story dengan catalyst dulu, dan selalu main di tingkat tertinggi yang kamu bisa.", "Trade side story points for catalysts first, and always play the highest difficulty you can clear."], ["Sesudah itu farm stage Episode yang memberi catalyst yang kamu cari.", "After that, farm an Episode stage that drops the catalyst you need."], ["Side story bisa diganti tiap 2 minggu.", "You can switch side stories every 2 weeks."]],
    }),
    b("Milestone in Time untuk cerita mana?", "Which stories for Milestones in Time?", "Yang pertama untuk Bittersweet Dessert Festival demi Tamarinne, lalu Eulogy of a Saint, tempat mencari bahan equipment. Jangan membelinya dengan skystone di awal, karena harganya 900.", "The first for Bittersweet Dessert Festival to get Tamarinne, then Eulogy of a Saint, a place to farm gear materials. Do not buy them with skystones early on, because they cost 900 each."),
    b("Daftar harian dan mingguan", "Daily and weekly list", "Yang paling mudah terlewat.", "The things people miss most.", {
      butir: [["Tiap hari: Huche di Labyrinth, tepatnya Tirel Castle Area 1 atau 4. Dia menjual charm, bookmark, dan catalyst.", "Daily: Huche in the Labyrinth, in Tirel Castle Area 1 or 4. He sells charms, bookmarks and catalysts."], ["Tiap hari kecuali Kamis: World Boss, sampai 2 serangan dengan 20 Energy masing-masing.", "Daily except Thursday: World Boss, up to 2 attacks at 20 Energy each."], ["Guild Aid: sumbangkan Lesser Spirit Bloom, karena memberi 120 Brave Crest.", "Guild Aid: donate Lesser Spirit Blooms, because they give 120 Brave Crests."], ["Tiap minggu: 200 Tainted Relic untuk Heart of Orbis.", "Weekly: 200 Tainted Relics for Heart of Orbis."], ["Tiap 3 minggu: selesaikan misi Shadow Company.", "Every 3 weeks: finish the Shadow Company missions."]],
    }),
    b("Event tahun baru: 1 sampai 21 Januari", "New Year events: 1 to 21 January", "Dua event resmi berjalan bersamaan.", "Two official events run side by side.", {
      butir: [["New Year Play: sampai 720 poin per hari untuk Leif dan charm. Energy yang dipakai jadi poin, satu Spectral Core bernilai 160, dan satu pertarungan Arena 80.", "New Year Play: up to 720 points a day for Leifs and charms. Energy you use becomes points, one Spectral Core is worth 160 and one Arena fight 80."], ["Record of a Bright Beginning: 14 cap, satu per hari. Hadiah hari terakhir 1.000 skystone. Ambil semua chest reputasi harian untuk dapat capnya. Syaratnya Episode 6 Stage 2-8, dan mulai paling lambat 7 Januari supaya lengkap.", "Record of a Bright Beginning: 14 stamps, one per day. The last day gives 1,000 skystones. Clear all daily reputation chests to get the stamp. You need Episode 6 Stage 2-8, and to start by 7 January to collect them all."]],
    }),
    b("Golden Destiny: teruskan?", "Golden Destiny: keep going?", "Umumnya tidak sepadan, kecuali kamu tinggal beberapa langkah lagi. Undian ini memakai Mystic Medal yang juga kamu butuhkan untuk summon. Selesai 7 Januari, 09.59 WIB.", "Mostly not worth it, unless you are only a few steps from the end. It uses the Mystic Medals you also need for summons. It ends on 7 January, 02:59 UTC."),
  ],
};

export const topik = [
  halaman("beginner", "Beginner guide", pemula, {
    judul: n("Panduan pemula Epic Seven", "Epic Seven beginner guide"), topik: n("langkah pertama akun baru", "First steps on a new account"),
    kartu: n("Urutan akun baru, tim pertama, dan hero gratis", "What to do first, your first team and free heroes"),
    ringkas: n("Urutan untuk akun baru, tim PvE pertama, hero gratis yang layak dibuka, dan kesalahan yang sering terjadi.", "What to do first, the first PvE team, free heroes worth unlocking, and the most common mistakes."),
    utama: { posisi: 40, id: "Ras di gambar resmi 3.000 hari Epic Seven", en: "Ras in the official 3,000 days artwork" },
    fakta: [[n("Tujuan pertama", "First goal"), n("Wyvern Hell", "Wyvern Hell")], [n("Tim awal", "First team"), n("Brieg, Tamarinne, Fenne, Arbiter Vildred", "Brieg, Tamarinne, Fenne, Arbiter Vildred")], [n("Reroll", "Reroll"), n("Tidak perlu", "Not needed")], [n("Rank tertinggi", "Highest rank"), n("70, lalu Soul Rank", "70, then Soul Rank")]],
  }),
  halaman("hero-picks", "Hero picks", pilih, {
    judul: n("Pilih hero di Epic Seven", "Epic Seven hero picks"), topik: n("selector, Blessing, dan banner", "Selectors, Blessings and banners"),
    kartu: n("Siapa yang diambil dari Blessing, selector, dan banner", "Who to take from Blessings, selectors and banners"),
    ringkas: n("Hero untuk Moonlight Blessing, selector, dan banner Januari, plus build Arbiter Vildred dan Dark Corvus.", "Heroes for the Moonlight Blessing, selectors and January banners, plus Arbiter Vildred and Dark Corvus builds."),
    utama: { posisi: 40, id: "Psyche, hero Aether pertama", en: "Psyche, the first Aether hero" },
    fakta: [[n("Blessing pertama", "First Blessing"), n("Arbiter Vildred", "Arbiter Vildred")], [n("Banner sekarang", "Current banners"), n("Psyche dan Nil, sampai 7 Januari", "Psyche and Nil, until 7 January")], [n("Berikutnya", "Next"), n("Azure Blood Dancer Ravi, 7 Januari", "Azure Blood Dancer Ravi, 7 January")], [n("Jaminan", "Guarantee"), n("120 summon di banner Nil dan Ravi", "120 summons on the Nil and Ravi banners")]],
  }),
  halaman("hunts", "Hunts", hunt, {
    judul: n("Hunt Epic Seven", "Epic Seven Hunts"), topik: n("tim Wyvern, Golem, dan Banshee", "Wyvern, Golem and Banshee teams"),
    kartu: n("Tim gratis dan tim cepat, plus set dari tiap bos", "Free and fast teams, and the sets each boss drops"),
    ringkas: n("Set dari tiap Hunt, tim gratis Wyvern 13 dan Golem 13, tim yang lebih cepat, dan Otherworldly Hunt.", "Sets from each Hunt, free Wyvern 13 and Golem 13 teams, faster teams, and Otherworldly Hunts."),
    utama: { posisi: 35, id: "Ivana, hero Fire Soul Weaver", en: "Ivana, a Fire Soul Weaver" },
    fakta: [[n("Mulai dari", "Start with"), n("Wyvern, untuk set Speed", "Wyvern, for the Speed set")], [n("Tim Wyvern 13", "Wyvern 13 team"), n("Brieg, Furious, Muwi, Fenne", "Brieg, Furious, Muwi, Fenne")], [n("Tim Golem 13", "Golem 13 team"), n("Tamarinne, Adventurer Ras, Mercedes, Cermia", "Tamarinne, Adventurer Ras, Mercedes, Cermia")], [n("Bisa ditunda", "Can wait"), n("Azimanak dan Caides", "Azimanak and Caides")]],
  }),
  halaman("gear", "Gear", gear, {
    judul: n("Panduan gear Epic Seven", "Epic Seven gear guide"), topik: n("set, substat, dan Idle Forge", "Sets, substats and Idle Forge"),
    kartu: n("Yang disimpan, dinaikkan, dan dibuat di Idle Forge", "What to keep, upgrade and make in the Idle Forge"),
    ringkas: n("Set untuk tiap peran, kapan berhenti menaikkan, cara mengubah substat, dan pilihan di Artena's Idle Forge.", "Sets for each role, when to stop upgrading, how to modify substats, and what to make in Artena's Idle Forge."),
    utama: { posisi: 45, id: "Aubade Ludwig, hero Ice Ranger", en: "Aubade Ludwig, an Ice Ranger" },
    fakta: [[n("Set awal", "First set"), n("Speed untuk semua hero", "Speed on every hero")], [n("Cek pertama", "First check"), n("Di +6", "At +6")], [n("Ubah substat", "Modify a substat"), n("Cuma yang naik 0-1 kali", "Only one that rolled 0-1 times")], [n("Idle Forge", "Idle Forge"), n("Sampai 11 Februari", "Until 11 February")]],
  }),
  halaman("abyss", "Abyss", abyss, {
    judul: n("Abyss Epic Seven", "Epic Seven Abyss guide"), topik: n("tim untuk lantai 1 sampai 120", "Teams for floors 1 to 120"),
    kartu: n("Tim tiap lantai, dan cara lewat Tywin di lantai 92", "Teams for every floor, and how to pass Tywin on 92"),
    ringkas: n("Tim dan cara lewat tiap lantai yang sulit, dari Sez di 62 dan Tywin di 92 sampai lantai 120.", "Teams and tricks for every hard floor, from Sez on 62 and Tywin on 92 to floor 120."),
    utama: { posisi: 40, id: "Eye of the Abyss Fumyr", en: "Eye of the Abyss Fumyr" },
    fakta: [[n("Biaya", "Cost"), n("10 Energy per percobaan", "10 Energy per attempt")], [n("Hero inti", "Core heroes"), n("Adventurer Ras, Tamarinne, Camilla, Commander Lorina", "Adventurer Ras, Tamarinne, Camilla, Commander Lorina")], [n("Paling sering buntu", "Where players get stuck"), n("Lantai 92", "Floor 92")], [n("Challenge Abyss", "Challenge Abyss"), n("Sesudah lantai 80", "After floor 80")]],
  }),
  halaman("endgame-pve", "Imprint Circuit & endgame", akhir, {
    judul: n("Imprint Circuit Epic Seven", "Epic Seven Imprint Circuit"), topik: n("Hall of Trials dan endgame PvE", "Hall of Trials and endgame PvE"),
    kartu: n("Circuit baru, Hall of Trials, dan Constellations", "The new circuit, Hall of Trials and Constellations"),
    ringkas: n("Aturan baru Imprint Circuit, plus Hall of Trials, Constellations, Dimensional Exploration, dan Expedition.", "The new Imprint Circuit rules, plus Hall of Trials, Constellations, Dimensional Exploration and Expedition."),
    utama: { posisi: 45, id: "Nil dan naganya", en: "Nil and her dragon" },
    fakta: [[n("Dirombak", "Revamped"), n("30 Desember 2026", "30 December 2026")], [n("Node per papan", "Nodes per board"), n("10, dulu 25", "10, down from 25")], [n("Terbuka di", "Opens at"), n("Soul Rank 1", "Soul Rank 1")], [n("Berlaku di", "Works in"), n("PvE saja", "PvE only")]],
  }),
  halaman("pvp", "PvP", lawan, {
    judul: n("PvP Epic Seven", "Epic Seven PvP guide"), topik: n("lawan Psyche dan Notos", "Beating Psyche and Notos"),
    kartu: n("Tim Arena, draft World Arena, dan jawaban untuk Psyche", "Arena teams, World Arena drafts and answers to Psyche"),
    ringkas: n("Tim Arena pertama, cara draft World Arena, serta cara membangun dan melawan Psyche, Notos, dan Zio.", "A first Arena team, how to draft in World Arena, and how to build and beat Psyche, Notos and Zio."),
    utama: { posisi: 45, id: "Rhianna and Luciella", en: "Rhianna and Luciella" },
    fakta: [[n("World Arena", "World Arena"), n("Account Rank 60 dan 30 hero", "Account Rank 60 and 30 heroes")], [n("Guild War", "Guild War"), n("Senin, Rabu, Jumat", "Monday, Wednesday, Friday")], [n("Lawan Psyche", "Beat Psyche"), n("Fire, Ice, dan Earth", "Fire, Ice and Earth")], [n("Musim Guild War", "Guild War season"), n("Sampai 23 Januari", "Until 23 January")]],
  }),
  halaman("resources", "Resources", hemat, {
    judul: n("Resource Epic Seven", "Epic Seven resources"), topik: n("skystone, toko, dan bookmark", "Skystones, shops and bookmarks"),
    kartu: n("Skystone, Coin Shop Januari, dan daftar harian", "Skystones, the January Coin Shop and a daily list"),
    ringkas: n("Pemakaian skystone, isi Coin Shop Januari, toko Glorious Trajectory, catalyst, dan daftar harian.", "How to spend skystones, the January Coin Shop, the Glorious Trajectory shop, catalysts and a daily list."),
    utama: { posisi: 45, id: "Gambar resmi Epic Seven dari Agustus 2026", en: "Official Epic Seven art from August 2026" },
    fakta: [[n("Pakai skystone", "Spend skystones on"), n("Refresh Secret Shop", "Secret Shop refreshes")], [n("Coin Shop baru", "New Coin Shop"), n("1 Januari", "1 January")], [n("Heart of Orbis", "Heart of Orbis"), n("50 Leif", "50 Leifs")], [n("Paling cepat habis", "First to run out"), n("Catalyst", "Catalysts")]],
  }),
];
