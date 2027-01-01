// Build Warlock untuk halaman panduan Grimwilds (class baru, 31 Des 2026). Bahan: utas #builds "warlock 2027" karya kkinouee dan jawaban pemain
// di bawahnya, utas build Malice milik pairocoolducks dan dk1O3, semuanya sampai 1 Jan 2027 08:30 UTC, pertanyaan di #questions, dan teks kartu di screenshot pemain. Efek dikutip dari kartunya.
// Teks lengkap False Self, kedua chant, The Long Dark, dan keystone Crowd of Shadows belum terlihat: isinya dari kartu lain yang menyebutnya dan dari pemain.
import { g, t } from "./grimwilds-gambar.mjs";
import { b } from "./grimwilds-ikon.mjs";

export const warlock = {
  judul: t("Build Warlock", "Warlock build"),
  ket: t(
    "Warlock adalah class dasar baru dari update New Beginnings, jadi kamu bisa memakainya tanpa quest. Ia menyamarkan hero dengan bayangan dan mengutuk musuh lewat chant. Build di sini dari panduan kkinouee, pairocoolducks, dan dk1O3 serta jawaban pemain di Discord resmi pada hari pertama, jadi masih bisa berubah.",
    "The Warlock is a new base class from the New Beginnings update, so you can play it without a quest. It hides heroes behind shadows and curses enemies with chants. The builds come from guides by kkinouee, pairocoolducks and dk1O3 plus player answers on the official Discord from the first day, so they can still change.",
  ),
  baris: [
    b("Pilih build dulu: bayangan atau chant", "Pick a build first: shadows or chants",
      "Kedua build memakai Faith dan Dark Bolt. Bedanya ada di skill tree.", "Both builds use Faith and Dark Bolt. The difference is in the skill tree.", {
      pajang: ["Dark Bolt", "False Self", "Turn Loose", "Chant of Malice", "Chant of Ruin", "The Long Dark"],
      butir: [
        ["Bayangan (Many Shadows): untuk solo dan satu musuh. Kamu sulit dikenai, dan Dark Bolt menembak lebih banyak selama bayanganmu ada.", "Shadows (Many Shadows): for solo play and single targets. You are hard to hit, and Dark Bolt fires more while your shadow is out."],
        ["Chant (Dark Voice): untuk party dan kelompok musuh. Chant of Malice menambah damage ke musuh yang terus dipukul, jadi paling terasa kalau banyak yang menyerang. Dua pemain juga memakainya solo.", "Chants (Dark Voice): for parties and groups. Chant of Malice adds damage to enemies that keep getting hit, so it pays off most when many heroes attack. Two players also use it solo."],
        ["Baru mulai? Seorang pemain menyarankan Malice sampai sekitar level 20, lalu pindah ke bayangan, karena False Self lemah di level rendah.", "Just starting? One player suggests Malice until about level 20, then switching to shadows, because False Self is weak at low levels."],
      ],
      foto: g("warlock-hall", "Warlock di ruang class-nya, gambar dari developer", "The Warlock in its class hall, a picture by the developer", true),
    }),
    b("Fungsi tiap skill", "What each skill does",
      "Biaya mana dan angkanya dari kartu di dalam game. Semua damage Warlock bertipe unholy dan naik dengan Faith.", "Mana costs and numbers are from the in-game cards. All Warlock damage is unholy and grows with Faith.", {
      ikon: true,
      butir: [
        ["Dark Bolt (gratis): 8 unholy damage ke satu musuh. Ini serangan yang paling sering kamu pakai.", "Dark Bolt (free): 8 unholy damage to one enemy. This is the attack you use the most."],
        ["False Self (20 mana): memasang bayangan di samping satu hero. Musuh harus menebak mana yang asli, dan bayangan yang kena pukul akan meledak. Cooldown-nya 3 turn, kata seorang pemain.", "False Self (20 mana): puts a shadow next to one hero. Enemies have to guess which one is real, and a shadow that gets hit bursts. Its cooldown is 3 turns, one player says."],
        ["Chant of Malice (15 mana): kutukan yang memberi damage tambahan tiap kali targetnya dipukul. Makin lama berjalan, makin kuat.", "Chant of Malice (15 mana): a curse that deals extra damage each time its target is hit. It grows the longer it runs."],
        ["Turn Loose (20 mana, cooldown 2 turn): semua bayangan meninggalkan hero-nya dan menyerang satu musuh, 9 unholy damage per bayangan.", "Turn Loose (20 mana, 2-turn cooldown): every shadow leaves its hero and strikes one enemy for 9 unholy damage each."],
        ["Chant of Ruin (30 mana, terbuka di level 6 dalam run): chant kedua, lebih untuk melemahkan musuh.", "Chant of Ruin (30 mana, unlocks at level 6 in the run): the second chant, more about weakening enemies."],
        ["The Long Dark (50 mana, terbuka di level 8 dalam run): final move. Kata pemain, skill ini juga memberi bayangan ke teman.", "The Long Dark (50 mana, unlocks at level 8 in the run): your final move. Players say it also gives shadows to your allies."],
      ],
      foto: [g("warlock-skill-bar", "Keenam skill Warlock dan biaya mananya", "All six Warlock skills and their mana costs", 800), g("warlock-turn-loose", "Kartu Turn Loose di dalam game", "The Turn Loose card in the game", 520)],
    }),
    b("Cara kerja bayangan", "How shadows work",
      "Bayangan melindungi sekaligus menyerang. Ia habis dengan dua cara, dan dua-duanya memberi damage.", "A shadow protects and attacks. It ends in one of two ways, and both deal damage.", {
      butir: [
        ["Meledak: musuh memilih bayangan, bukan hero-nya. Pukulan itu tidak mengenai kamu.", "It bursts: the enemy picks the shadow instead of the hero. That hit does not reach you."],
        ["Dilepas: kamu memakai Turn Loose, dan semua bayangan menyerang satu target.", "You let it go: you cast Turn Loose, and every shadow strikes one target."],
        ["Jangan buru-buru memakai Turn Loose. Dengan node Longer They Wait, tiap turn bayangan berdiri menambah 3 damage ke ledakan atau serangan terakhirnya.", "Don't rush Turn Loose. With the Longer They Wait node, each turn a shadow stands adds 3 damage to its burst or last strike."],
        ["Tanpa keystone Crowd of Shadows, False Self cuma membuat satu bayangan. Dengan keystone itu jadi dua, kata pemain.", "Without the Crowd of Shadows keystone, False Self makes only one shadow. With it you get two, players say."],
        ["Boon Walks Beside You menambah satu bayangan tetap. Dengan keystone-nya, totalnya tiga bayangan.", "The Walks Beside You boon adds one permanent shadow. Together with the keystone that makes three."],
      ],
    }),
    b("Cara kerja chant", "How chants work",
      "Chant terus berjalan sendiri sesudah kamu memakainya. Kamu tidak perlu mengulangnya tiap turn.", "A chant keeps running on its own after you cast it. You don't need to cast it again every turn.", {
      butir: [
        ["Pasang Chant of Malice di musuh, lalu pukul musuh itu terus dengan Dark Bolt. Karena itu Malice lebih terasa di party.", "Put Chant of Malice on an enemy, then keep hitting that enemy with Dark Bolt. That is why Malice pays off more in a party."],
        ["Pukulan knight milik Gravewarden tidak memicu Malice, kata seorang pemain.", "Hits from a Gravewarden's knights don't trigger Malice, one player says."],
        ["Biasanya cuma satu chant yang bisa berjalan. Boon Two Voices membuat Malice dan Ruin jalan bersamaan.", "Normally only one chant can run. The Two Voices boon lets Malice and Ruin run at the same time."],
        ["Selama chant berjalan, tombolnya berubah jadi Shout dan gratis. Tekan lagi untuk memukul musuh dengan chant itu. Dengan heirloom Knotted Cord, Shout juga mengembalikan mana sesuai lamanya chant berjalan.", "While a chant is running, its button turns into Shout and is free. Press it again to hit enemies with that chant. With the Knotted Cord heirloom, a Shout also gives back mana based on how long the chant ran."],
        ["Waktu kamu memakai Shout, chant-nya berhenti. Keystone Never Silent mengubah itu: chant turun ke kekuatan turn pertamanya dan terus berjalan. Gantinya, kamu cuma bisa punya 1 bayangan, bukan 2.", "A Shout normally ends the chant. The Never Silent keystone changes that: the chant drops back to its first turn and keeps going. In return you can only keep 1 shadow out instead of 2."],
        ["Malice lebih bagus untuk damage. Ruin dipakai untuk debuff dan, dengan boon Something Back, untuk menyembuhkan.", "Malice is better for damage. Ruin is for debuffs and, with the Something Back boon, for healing."],
      ],
      foto: g("warlock-never-silent", "Kartu keystone Never Silent", "The Never Silent keystone card", 380),
    }),
    b("Urutan skill solo", "Skill order when playing solo",
      "Untuk build bayangan. Simpan mana supaya False Self selalu siap begitu cooldown-nya habis.", "For the shadow build. Keep mana ready so you can cast False Self as soon as its cooldown ends.", {
      langkah: [
        ["Pakai Chant of Malice di musuh yang mau kamu habisi.", "Cast Chant of Malice on the enemy you want to kill."],
        ["Pakai False Self ke dirimu sendiri.", "Cast False Self on yourself."],
        ["Serang terus dengan Dark Bolt. Dengan node Same Hand, selama ada bayangan kamu menembak bolt kedua dengan 40% damage.", "Keep attacking with Dark Bolt. With the Same Hand node, you fire a second bolt for 40% damage while a shadow is out."],
        ["Pakai Turn Loose kalau ada dua bayangan atau lebih, atau untuk menghabisi musuh yang hampir mati.", "Use Turn Loose when you have two or more shadows, or to finish an enemy that is almost dead."],
        ["Ulangi False Self. Pakai The Long Dark kalau mananya cukup.", "Cast False Self again. Use The Long Dark when you have the mana."],
      ],
    }),
    b("Build Malice solo", "The solo Malice build",
      "Dua penulis membuat build yang hampir sama: satu kutukan, lalu Dark Bolt terus-menerus. pairocoolducks menamatkan Dread 20 sendirian dengan 0 Con. dk1O3 baru mengujinya di Dread rendah.", "Two authors made nearly the same build: one curse, then Dark Bolt over and over. pairocoolducks cleared Dread 20 alone with 0 Con. dk1O3 has only tested it at low Dread.", {
      langkah: [
        ["Turn 1: Guard atau Dark Bolt, untuk mengisi mana.", "Turn 1: Guard or Dark Bolt, to build mana."],
        ["Turn 2: Chant of Malice ke musuh yang mau dihabisi.", "Turn 2: Chant of Malice on the enemy you want dead."],
        ["Turn 3 dan seterusnya: Dark Bolt saja.", "Turn 3 and on: nothing but Dark Bolt."],
      ],
      foto: [g("warlock-tree-malice-solo", "Skill tree pairocoolducks, 20 poin di Dread 20: cabang Malice, Ruin, dan Shouts", "pairocoolducks's skill tree, 20 points at Dread 20: the Malice, Ruin and Shouts branches", true), g("warlock-malice-notables", "Ketujuh node penting di tree itu", "The seven notables in that tree", 300)],
    }),
    b("Stat, boon, dan oath Malice solo", "Stats, boons and oaths for solo Malice",
      "Kedua penulis sepakat soal lifesteal, tapi membagi stat dengan cara berbeda.", "Both authors agree on lifesteal but split their stats differently.", {
      butir: [
        ["Dapatkan lifesteal secepatnya. dk1O3 menyebut Drain Touch wajib, karena tanpa itu kamu cepat mati.", "Get lifesteal as early as you can. dk1O3 calls Drain Touch a must-have, because without it you die fast."],
        ["Kedua penulis tidak memakai False Self. Kata dk1O3, bayangannya hilang sesudah satu pukulan dan cooldown-nya panjang. pairocoolducks lebih memilih lifesteal.", "Neither author uses False Self. dk1O3 says the shadow is gone after one hit and the cooldown is long. pairocoolducks prefers lifesteal."],
        ["Stat pairocoolducks: hanya Faith, sampai 49 Faith di level 20. Untuk pemain lain disarankan tetap mengambil sedikit Con.", "pairocoolducks's stats: only Faith, up to 49 Faith at level 20. Other players are still advised to take some Con."],
        ["Stat dk1O3: Con dulu, lalu 1:1 Con dan Faith.", "dk1O3's stats: Con first, then 1:1 Con and Faith."],
        ["Shrine oath: pairocoolducks biasanya memakai Oath of the Apothecary, dk1O3 menyarankan Oath of the Sun kalau kamu punya lifesteal.", "Shrine oath: pairocoolducks mainly takes Oath of the Apothecary, dk1O3 suggests Oath of the Sun once you have lifesteal."],
        ["Heirloom pairocoolducks: yang kedua, Knotted Cord, supaya Shout bisa mengisi mana.", "pairocoolducks's heirloom: the second one, Knotted Cord, so a Shout can refill mana."],
      ],
    }),
    b("Urutan skill di party", "Skill order in a party",
      "Untuk build chant. Tugasmu membuat semua orang memukul lebih keras.", "For the chant build. Your job is to make everyone hit harder.", {
      langkah: [
        ["Pakai Focus kalau mana awalmu tidak cukup untuk dua chant.", "Use Focus if your starting mana is too low for two chants."],
        ["Pasang Chant of Malice di musuh yang akan dipukul seluruh tim.", "Put Chant of Malice on the enemy the whole team will attack."],
        ["Tambahkan Chant of Ruin kalau kamu punya boon Two Voices. Urutan seorang pemain: Dark Bolt, Malice, Dark Bolt, Ruin, lalu Dark Bolt terus.", "Add Chant of Ruin if you have the Two Voices boon. One player's order: Dark Bolt, Malice, Dark Bolt, Ruin, then only Dark Bolt."],
        ["Serang terus dengan Dark Bolt supaya Malice terus terpicu.", "Keep attacking with Dark Bolt so Malice keeps triggering."],
        ["Beri False Self ke teman yang paling sering diserang.", "Give False Self to the ally who gets attacked the most."],
      ],
    }),
    b("Stat", "Stats",
      "Faith adalah stat utama. Semua skill Warlock naik 100% dengan Faith, dan Faith juga memperkuat debuff serta heal.", "Faith is your main stat. Every Warlock skill scales 100% with Faith, and Faith also strengthens debuffs and healing.", {
      butir: [
        ["Saran kkinouee: 2 Faith untuk setiap 1 Con.", "kkinouee's advice: 2 Faith for every 1 Con."],
        ["Seorang pemain membaliknya jadi 2 Con untuk setiap 1 Faith mulai Dread 50.", "One player flips that to 2 Con for every 1 Faith from Dread 50 on."],
        ["15 Faith membuka Spread the Word: buff atau debuff pertamamu di tiap fight juga mengenai target kedua dengan setengah kekuatan.", "15 Faith unlocks Spread the Word: the first buff or debuff you use each fight also lands on a second target at half strength."],
        ["35 Faith membuka Lasting Word: buff dan debuff yang habis bertahan 1 turn lagi dengan setengah kekuatan.", "35 Faith unlocks Lasting Word: buffs and debuffs that run out stay 1 more turn at half strength."],
        ["Jangan isi Strength. Int menambah mana, dan 15 Int membuka Clear Head: sekali tiap fight, Focus tidak memakai turn-mu. Lebih dari itu belum perlu.", "Put nothing into Strength. Int adds mana, and 15 Int unlocks Clear Head: once a fight, Focus doesn't use your turn. You don't need more than that yet."],
      ],
    }),
    b("Skill tree build bayangan", "Skill tree for the shadow build",
      "Tree milik kkinouee untuk solo, dengan kesembilan oath-nya. Lebih dari separuhnya ada di sisi kanan.", "kkinouee's solo tree with all nine oaths. More than half of it is on the right side.", {
      pajang: ["Longer They Wait", "Same Hand"],
      langkah: [
        ["Isi dulu cabang False Self di kanan, termasuk Longer They Wait. Keystone Crowd of Shadows baru terbuka sesudah sekitar 15 poin di sisi Many Shadows. Ambil begitu bisa, karena tanpa keystone ini bayanganmu terlalu sedikit.", "Fill the False Self branch on the right first, including Longer They Wait. The Crowd of Shadows keystone only opens after about 15 points on the Many Shadows side. Take it as soon as you can, because without it you have too few shadows."],
        ["Ambil keystone Crowd of Shadows di kanan bawah begitu syarat poinnya terpenuhi.", "Take the Crowd of Shadows keystone at the lower right once you meet its point requirement."],
        ["Naik ke cabang Turn Loose di kanan atas dan ambil Same Hand.", "Move up to the Turn Loose branch at the upper right and take Same Hand."],
        ["Sesudah itu baru cabang The Long Dark di kanan bawah, cabang Shouts di atas, dan ujung bawah cabang Ruin di kiri atas.", "Only then take The Long Dark branch at the lower right, the Shouts branch at the top and the lower end of the Ruin branch at the upper left."],
      ],
      foto: [g("warlock-tree", "Skill tree solo milik kkinouee, build bayangan", "kkinouee's solo skill tree, the shadow build", true), g("warlock-same-hand", "Node Same Hand", "The Same Hand node"), g("warlock-longer-they-wait", "Node Longer They Wait", "The Longer They Wait node")],
    }),
    b("Skill tree build chant", "Skill tree for the chant build",
      "Mulai dari kiri, lalu kiri atas. Di gambarnya, jalur yang menyala adalah yang sudah diambil pemainnya.", "Start on the left, then go to the upper left. In the picture, the glowing path is what the player has taken.", {
      pajang: ["Passed On", "Same Breath", "Talk Back", "Worn Down"],
      butir: [
        ["Menurut seorang pemain, node-node Malice melakukan tiga hal: kutukannya terpicu dua kali dari Dark Bolt, tetap berkekuatan penuh waktu pindah ke musuh lain, dan Shout-nya memberi 40% damage ke semua musuh lain.", "One player sums up what the Malice nodes do: the curse triggers twice off Dark Bolt, keeps its full strength when it moves to another enemy, and its Shout deals 40% of its damage to every other enemy."],
        ["Passed On, Same Breath, dan Talk Back ada di cabang Malice. Worn Down ada di cabang Ruin.", "Passed On, Same Breath and Talk Back are in the Malice branch. Worn Down is in the Ruin branch."],
      ],
      langkah: [
        ["Ambil cabang Malice di kiri dulu sampai ke ujungnya.", "Take the Malice branch on the left first, all the way to its end."],
        ["Keystone Never Silent di kiri atas butuh sekitar 15 poin di sisi Dark Voice. kkinouee menyarankannya untuk party, dan pairocoolducks memakainya untuk solo. Pemain di gambar ini tidak mengambilnya, dan seorang pemain lain menganggapnya biasa saja.", "The Never Silent keystone at the upper left needs about 15 points on the Dark Voice side. kkinouee suggests it for parties and pairocoolducks uses it solo. The player in this picture did not take it, and another player finds it unimpressive."],
        ["Mau memakai Ruin juga? Lanjut ke cabang Ruin dan ambil Worn Down.", "Want to use Ruin as well? Continue into the Ruin branch and take Worn Down."],
        ["Sisa poinnya bisa ke cabang Turn Loose di kanan atas, seperti di gambar. Node Same Hand ada di cabang itu.", "Spend what is left on the Turn Loose branch at the upper right, as in the picture. The Same Hand node is in that branch."],
      ],
      foto: [g("warlock-tree-malice", "Skill tree chant milik seorang pemain, dengan tambahan jalur ke cabang Turn Loose", "One player's chant tree, with an extra path into the Turn Loose branch", true)],
    }),
    b("Oath dari Dread Seal", "Dread Seal Oaths",
      "Ini pilihan kkinouee untuk build bayangan. Angkanya nomor cincin di skill tree.", "These are kkinouee's picks for the shadow build. The numbers are the rings on the skill tree.", {
      butir: [
        ["I sampai III: Oath of Might (+3% damage), Oath of the Low Voice, dan Closing In.", "I to III: Oath of Might (+3% damage), Oath of the Low Voice and Closing In."],
        ["IV sampai VI: Oath of Ruin (+6% damage), Oath of the Crowd, dan Half Price.", "IV to VI: Oath of Ruin (+6% damage), Oath of the Crowd and Half Price."],
        ["VII sampai IX: Oath of the Steady Voice, Oath of the Wrong Face, dan Oath of the Last Shadow.", "VII to IX: Oath of the Steady Voice, Oath of the Wrong Face and Oath of the Last Shadow."],
      ],
    }),
    b("Boon Legendary", "Legendary boons",
      "Class ini sangat bergantung pada tiga boon ini. Kalau salah satunya muncul, ambil.", "The class leans heavily on these three boons. If one shows up, take it.", {
      butir: [
        ["Walks Beside You: satu bayangan tambahan selalu berdiri di sampingmu. Kalau meledak, ia kembali di awal turn-mu berikutnya. Terbaik untuk build bayangan.", "Walks Beside You: one extra shadow always stands beside you. If it bursts, it's back at the start of your next turn. Best for the shadow build."],
        ["Two Voices: Malice dan Ruin bisa berjalan bersamaan. Untuk build chant.", "Two Voices: Malice and Ruin can run at the same time. For the chant build."],
        ["Every Word: skill yang memukul lebih dari sekali memicu Malice dua kali, bukan sekali.", "Every Word: a move that hits an enemy more than once sets off Malice twice instead of once."],
      ],
      foto: [g("warlock-walks-beside-you", "Boon Walks Beside You", "The Walks Beside You boon", 400), g("warlock-two-voices", "Boon Two Voices", "The Two Voices boon", 400), g("warlock-every-word", "Kartu Every Word", "The Every Word card", 240)],
    }),
    b("Boon Common dan Rare", "Common and Rare boons",
      "Ambil yang cocok dengan build-mu. Angkanya dari kartu di tingkat yang terlihat di screenshot.", "Take the ones that fit your build. The numbers are from cards at the level shown in the screenshots.", {
      butir: [
        ["Thick Dark (Common): False Self memberi hero-nya Ward senilai 6% max HP di level 3, level tertingginya. Kata seorang pemain, bayangan dari Walks Beside You tidak ikut memberi Ward.", "Thick Dark (Common): False Self Wards its hero for 6% of their max health at level 3, its highest level. One player says the shadow from Walks Beside You gives no Ward."],
        ["Quick Change (Common): waktu bayangan meledak, ada peluang 15% cooldown False Self berkurang 1 turn.", "Quick Change (Common): when a shadow bursts, there is a 15% chance to take 1 turn off False Self's cooldown."],
        ["Something Back (Common): Shout dari Ruin menyembuhkan teman dengan HP terendah, 1% max HP untuk tiap musuh yang kena.", "Something Back (Common): Ruin's Shout heals the ally lowest on health for 1% of their max health for each enemy it hits."],
        ["Opportunist (Rare): +15% damage ke musuh yang punya efek buruk apa pun.", "Opportunist (Rare): +15% damage to enemies with any harmful effect."],
        ["Stubborn Dark (Rare): bayangan yang kena pukul punya peluang 35% untuk tetap berdiri. Cocok untuk build bayangan.", "Stubborn Dark (Rare): a shadow that gets hit has a 35% chance to stay standing. Good for the shadow build."],
        ["Spreading Word (Rare): Malice juga melilit musuh di sebelah targetnya, dengan kekuatan turn pertama. Kedua penulis build Malice memilihnya.", "Spreading Word (Rare): Malice also winds round the enemy beside its target, at first-turn strength. Both Malice authors pick it."],
        ["Full Stop (Rare): Shout dari Malice yang sudah berkekuatan penuh membuat targetnya Vulnerable selama 2 turn.", "Full Stop (Rare): a full-strength Malice Shout leaves its target Vulnerable for 2 turns."],
        ["Pile On (Common): seranganmu memberi 3% lebih banyak damage untuk tiap efek buruk di musuh, paling banyak 3 efek.", "Pile On (Common): your attacks deal 3% more damage for each harmful effect on the enemy, counting up to 3."],
      ],
      foto: [g("warlock-spreading-word", "Kartu Spreading Word", "The Spreading Word card", 240), g("warlock-full-stop", "Kartu Full Stop", "The Full Stop card", 240)],
    }),
    b("Wand dan gear", "Wands and gear",
      "Warlock memakai wand. Cari yang menambah unholy damage dan max HP. Dua wand ini yang sudah terlihat di screenshot pemain.", "The Warlock uses wands. Look for unholy damage and max health. These are the two wands seen in player screenshots.", {
      butir: [
        ["Heartwood Wand (Epic, tier IV, 16 base damage): memakai chant menyembuhkan 4% max HP semua hero yang punya bayanganmu.", "Heartwood Wand (Epic, tier IV, 16 base damage): casting a chant heals every hero who has one of your shadows for 4% of their max health."],
        ["Fool's Baton (Rare, tier III, 13 base damage): musuh pertama yang harus menebak di tiap fight selalu memilih bayangan.", "Fool's Baton (Rare, tier III, 13 base damage): the first enemy each fight that has to guess always picks the shadow."],
        ["Ada juga gear dengan passive Still Humming: chant yang berjalan waktu fight terakhir selesai, mulai lagi sendiri di turn pertamamu.", "There is also gear with the Still Humming passive: the chant you had running when the last fight ended starts again by itself on your first turn."],
      ],
      foto: [g("warlock-heartwood-wand", "Heartwood Wand", "Heartwood Wand", 280), g("warlock-fools-baton", "Fool's Baton", "Fool's Baton", 280)],
    }),
    b("Heirloom", "Heirlooms",
      "Ada tiga, dan semuanya dibeli dengan Rune. Saran seorang pemain: yang kedua untuk chant, yang ketiga untuk bayangan.", "There are three, all bought with Runes. One player's advice: the second for chants, the third for shadows.", {
      butir: [
        ["Worn Bookmark (level 10, 350 Rune): memakai False Self selama chant berjalan membuat chant itu tumbuh satu turn. Gantinya, max HP turun 10%.", "Worn Bookmark (level 10, 350 Runes): casting False Self while a chant is running grows the chant by a turn. The cost is 10% less max health."],
        ["Knotted Cord (level 18, 600 Rune): Shout mengembalikan 3 mana untuk tiap turn chant-nya berjalan, sampai 15. Gantinya, bayangan False Self bertahan 1 turn lebih sebentar.", "Knotted Cord (level 18, 600 Runes): a Shout restores 3 mana for each turn its chant ran, up to 15. The cost is that False Self's shadows last 1 turn less."],
        ["Paper Silhouette (level 25, 900 Rune): melepas 2 bayangan atau lebih dengan Turn Loose membuat False Self siap lagi. Gantinya, chant butuh 5 mana lebih banyak.", "Paper Silhouette (level 25, 900 Runes): turning loose 2 or more shadows makes False Self ready again. The cost is that chants need 5 more mana."],
      ],
      foto: [g("warlock-heirlooms", "Ketiga heirloom Warlock di toko Rune", "All three Warlock heirlooms in the Rune shop", true)],
    }),
    b("Ras", "Race",
      "Pemain belum sepakat. Ini yang disarankan kkinouee.", "Players don't agree yet. These are kkinouee's suggestions.", {
      butir: [
        ["Hellsworn: pilihan pertama untuk damage.", "Hellsworn: the first pick for damage."],
        ["Kitsune: untuk solo, karena ada heal dan pengurang damage.", "Kitsune: for solo play, because it brings a heal and damage reduction."],
        ["Corvin: mungkin bagus, kata kkinouee, tapi belum yakin. Pemain lain menyarankan Corvin atau Runeborn kalau kamu belum punya Kitsune.", "Corvin: might be good, says kkinouee, without being sure. Another player suggests Corvin or Runeborn if you don't have Kitsune."],
      ],
    }),
    b("Solo atau party", "Solo or party",
      "Dua-duanya bisa. Jangan berharap jadi penyerang terkuat di tim.", "Both work. Don't expect to be the strongest attacker on the team.", {
      butir: [
        ["Solo: kekuatanmu bertahan hidup. Seorang pemain menamatkan Dread 50 sendirian dengan build bayangan dan lifesteal sejak awal.", "Solo: your strength is staying alive. One player cleared Dread 50 alone with a shadow build and early lifesteal."],
        ["Solo di level rendah: bawa mercenary Priest dan utamakan Malice. Awal permainannya lemah, kata banyak pemain.", "Solo at low level: bring a Priest mercenary and focus on Malice. Many players say the early game is weak."],
        ["Party: kamu penyerang kedua yang melemahkan musuh. Ajak teman yang memukul berkali-kali dalam satu skill, karena Every Word memberi Malice tambahan.", "Party: you are the second attacker who weakens enemies. Team up with someone whose skills hit many times, because Every Word gives extra Malice."],
        ["Tim tetap butuh penyerang utama dan penyembuh.", "The team still needs a main attacker and a healer."],
      ],
    }),
    b("Lanjut ke Occultist", "Moving on to the Occultist",
      "Begitu Warlock level 25, kamu bisa membeli The Sealed Summons di Runekeeper dan membuka subclass Occultist. Langkah ujiannya ada di halaman Occultist.", "Once your Warlock is level 25, you can buy The Sealed Summons at the Runekeeper and unlock the Occultist subclass. The trial steps are on the Occultist page."),
    b("Pertanyaan yang sering muncul", "Common questions",
      "Dari channel questions dan builds di hari pertama.", "From the questions and builds channels on the first day.", {
      butir: [
        ["Faith atau Int? Faith. Lihat bagian bawah kartu skill-mu: tertulis Devout 100%, dan Devout naik dengan Faith.", "Faith or Int? Faith. Look at the bottom of your skill cards: they say Devout 100%, and Devout grows with Faith."],
        ["Apakah holy damage menguatkan Warlock? Skill-nya unholy. Pakai gear yang tertulis unholy damage, seperti kedua wand di atas. Pemain belum sepakat: satu penulis build bilang cincin holy tetap dihitung, yang lain menghindarinya.", "Does holy damage help the Warlock? Its skills are unholy. Use gear that says unholy damage, like the two wands above. Players disagree: one build's author says holy rings still count, another avoids them."],
        ["Warlock perlu dibuka? Tidak, ini class dasar. Yang harus dibuka cuma subclass-nya, Occultist.", "Do you need to unlock the Warlock? No, it is a base class. Only its subclass, the Occultist, has to be unlocked."],
        ["Kenapa bayanganku cepat hilang? Satu pukulan cukup untuk meledakkannya. Ambil Crowd of Shadows dan Walks Beside You supaya selalu ada gantinya.", "Why does my shadow vanish so fast? One hit is enough to burst it. Take Crowd of Shadows and Walks Beside You so you always have another."],
      ],
    }),
    b("Kesalahan yang sering terjadi", "Common mistakes",
      "Tiga hal yang paling sering membuat class ini terasa lemah.", "Three things that most often make this class feel weak.", {
      butir: [
        ["Menekan tombol chant lagi tepat sesudah memakainya. Tekanan kedua adalah Shout, dan chant yang baru berjalan belum sempat tumbuh. Serang dulu dengan Dark Bolt.", "Pressing the chant button again right after casting it. The second press is the Shout, and a fresh chant has had no time to grow. Attack with Dark Bolt first."],
        ["Memakai Turn Loose dengan satu bayangan yang baru dipasang. Damage-nya cuma 9 dasar, dan perlindunganmu hilang.", "Using Turn Loose with one fresh shadow. It deals only 9 base damage, and you lose your protection."],
        ["Membagi poin ke kedua sisi skill tree sejak awal. Selesaikan satu keystone dulu.", "Splitting points between both sides of the skill tree early. Finish one keystone first."],
      ],
    }),
  ],
};
