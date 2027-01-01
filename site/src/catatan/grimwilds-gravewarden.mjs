// Build Grave Warden untuk halaman panduan Grimwilds (subclass Wizard, menggantikan Soulwarden sejak 31 Des 2026). Bahan: utas #builds
// "Gravewarden 101" karya NAVlGATOR dan jawabannya sampai 1 Jan 2027, pertanyaan di #questions, kartu skill di screenshot pemain, dan catatan resmi
// New Beginnings serta patch 1 Jan 2027 02:35 dan 07:54 UTC. Semua angka memakai versi sesudah kedua patch itu, kecuali ditulis lain.
import { g, t } from "./grimwilds-gambar.mjs";
import { b } from "./grimwilds-ikon.mjs";

export const gravewarden = {
  judul: t("Build Gravewarden", "Gravewarden build"),
  ket: t(
    "Gravewarden (Grave Warden) menggantikan Soulwarden sejak 31 Desember 2026. Kamu memanggil knight, memberi mereka perintah, lalu meledakkan atau menggabungkan mereka menjadi general raksasa. Angkanya sesudah kedua patch 1 Januari 2027. Build-nya dari panduan NAVlGATOR dan musictheloves di Discord resmi. Semua build Soulwarden yang lama sudah tidak berlaku.",
    "The Gravewarden (Grave Warden) replaced the Soulwarden on 31 December 2026. You raise knights, give them orders, then burst them or fuse them into a giant general. The numbers are after both patches of 1 January 2027. The builds come from the guides by NAVlGATOR and musictheloves on the official Discord. None of the old Soulwarden builds work any more.",
  ),
  baris: [
    b("Pernah punya Soulwarden?", "Did you own the Soulwarden?",
      "Class-mu berubah otomatis dan level-nya tetap.", "Your class changes automatically and keeps its level.", {
      butir: [
        ["Rune untuk Oath dan heirloom Soulwarden dikembalikan. Skill point-mu juga bisa dibagi ulang.", "The Runes you spent on Soulwarden Oaths and heirlooms are refunded. You can spend your skill points again too."],
        ["Con tidak lagi membuat knight lebih kuat, karena mereka tidak punya HP. Build burst dan Black King di bawah tetap memakai 2 Con untuk 1 Int, tapi untuk HP-mu sendiri.", "Con no longer makes your knights tougher, because they have no health. The burst and Black King builds below still use 2 Con for every 1 Int, but for your own health."],
        ["Soul Chains, Soulforce, Ghostly Armament, dan Soul Imbue sudah tidak ada.", "Soul Chains, Soulforce, Ghostly Armament and Soul Imbue are gone."],
        ["Quest yang dulu khusus Soulwarden sekarang dihitung untuk Gravewarden.", "Quests locked to the Soulwarden now count for the Gravewarden."],
      ],
      foto: g("gravewarden-kept-level", "Pesan di dalam game untuk pemilik Soulwarden. Jumlah Rune-nya berbeda tiap pemain", "The in-game message for Soulwarden owners. The number of Runes differs per player", true),
    }),
    b("Cara membukanya", "How to unlock it",
      "Gravewarden adalah subclass Wizard. Langkah ini dari pemain, karena developer belum menulis caranya.", "The Gravewarden is a Wizard subclass. These steps come from players, because the developer has not written them down.", {
      langkah: [
        ["Beli quest Gravewarden di toko Rune.", "Buy the Gravewarden quest in the Rune shop."],
        ["Mainkan run Dread 25 atau lebih sebagai Wizard.", "Play a run at Dread 25 or higher as a Wizard."],
        ["Cari Sunken Yard di pilihan jalan. Dulu namanya Sunken Barrow.", "Look for the Sunken Yard among the roads. It used to be called the Sunken Barrow."],
        ["Kalahkan boss barunya, pengganti Barrow King. Bawa tim: seorang pemain menyebutnya sangat sulit, dengan lebih dari 100 damage per serangan di Dread 25.", "Beat the new boss that replaced the Barrow King. Bring a team: one player calls it extremely hard, with over 100 damage per attack at Dread 25."],
      ],
    }),
    b("Cara kerjanya", "How it works",
      "Knight bertarung untukmu, tapi kamu yang memberi perintah dan membayar mananya.", "Knights fight for you, but you give the orders and pay the mana.", {
      langkah: [
        ["Pakai Raise untuk memanggil satu knight depan dan satu knight belakang. Raise pertama di tiap fight tidak memakai turn-mu.", "Use Raise to call one front knight and one back knight. The first Raise of a fight doesn't use your turn."],
        ["Pilih perintah di kartu kecil di atas bar HP dan mana-mu. Tanda X berarti diam.", "Pick an order on the small cards above your health and mana bars. X means do nothing."],
        ["Lakukan turn-mu. Sesudah itu para knight bergerak memakai mana-mu. Kalau mana habis, mereka diam.", "Take your turn. Then the knights act, using your mana. With no mana left they stand still."],
        ["Angka di bar knight, misalnya 3/4, adalah sisa turn, bukan HP. Mereka tidak bisa diserang dan tidak menahan damage untukmu.", "The number on a knight's bar, such as 3/4, is turns left, not health. They can't be hit and they don't tank for you."],
        ["Knight yang pergi harus beristirahat dulu sebelum bisa dipanggil lagi.", "A knight who leaves has to rest before you can raise him again."],
      ],
      foto: g("gravewarden-legion", "Passive Grave Legion", "The Grave Legion passive", true),
    }),
    b("Semua skill", "Every skill",
      "Biaya dan angkanya dari kartu di dalam game.", "Costs and numbers are from the in-game cards.", {
      ikon: true,
      butir: [
        ["Soul Pull (gratis): 6 magic damage ke satu musuh, dan kamu mendapat 4 mana. Sejak patch kedua ia juga menyembuhkanmu 5% max HP.", "Soul Pull (free): 6 magic damage to one enemy, and you get back 4 mana. Since the second patch it also heals you for 5% of your max health."],
        ["Raise (5 mana): memanggil knight. Ia langsung menyerang dan tinggal 4 turn.", "Raise (5 mana): calls a knight. He attacks as he climbs out and stays for 4 of your turns."],
        ["Borrowed Death (10 mana): pilih satu knight. Serangan berikutnya ke kamu dalam 3 turn mengenai dia, lalu dia meledak di penyerangnya.", "Borrowed Death (10 mana): choose a knight. The next attack that hits you within 3 turns hits him instead, and he bursts on the attacker."],
        ["Death Bargain (gratis, cooldown 5, mulai level 3): bayar 20% max HP. Selama 2 turn perintah knight gratis dan 30% lebih keras. Sesudah itu semua knight meledak dan beristirahat.", "Death Bargain (free, 5-turn cooldown, from level 3): pay 20% of your max health. For 2 turns your knights' moves cost no mana and hit 30% harder. Then every knight bursts and rests."],
        ["Open Grave (15 mana, cooldown 3, mulai level 4): musuh yang mati dalam 3 turn bangkit dan bertarung untukmu selama 3 turn. Kalau ia bertahan, kuburnya memberi 10 damage.", "Open Grave (15 mana, 3-turn cooldown, from level 4): an enemy that dies within 3 turns rises and fights for you for 3 turns. If it lives, the grave slams shut on it for 10."],
        ["Wisps (10 mana, cooldown 4, mulai level 6): selama 4 turn mencakar musuh 4 damage di awal turn-nya, dan membuat knight-mu memukulnya lebih keras. Tiap cakaran menyembuhkanmu 1%.", "Wisps (10 mana, 4-turn cooldown, from level 6): for 4 turns they claw an enemy for 4 at the start of its turns and make your knights hit it harder. Each claw heals you for 1%."],
        ["Grave Union (30 mana, cooldown 6, mulai level 8): menggabungkan kedua knight menjadi satu Grave General selama 5 turn.", "Grave Union (30 mana, 6-turn cooldown, from level 8): fuses both knights into one Grave General for 5 turns."],
      ],
      foto: [g("gravewarden-raise", "Kartu Raise", "The Raise card", 300), g("gravewarden-death-bargain", "Kartu Death Bargain", "The Death Bargain card", 340), g("gravewarden-open-grave", "Kartu Open Grave", "The Open Grave card", 300), g("gravewarden-wisps", "Kartu Wisps", "The Wisps card", 300)],
    }),
    b("Keenam knight", "The six knights",
      "Tiga yang pertama berdiri di depan, tiga yang terakhir di belakang.", "The first three stand in front, the last three in the back.", {
      ikon: true,
      butir: [
        ["Chained Beast (depan): damage ke satu musuh, makin kuat makin lama ia berdiri. Pilihan utama untuk damage.", "Chained Beast (front): single-target damage that grows the longer he is out. The main pick for damage."],
        ["Mourning Guard (depan): waktu dipanggil, tim menerima 25% lebih sedikit damage. Halberd Cut memberi 4 damage dan melemahkan musuh 20%. Vigil (6 mana) menjaga teman dengan HP terendah: serangan berikutnya 50% lebih lemah dan dibalas 10 damage.", "Mourning Guard (front): when raised, your party takes 25% less damage. Halberd Cut deals 4 and weakens the enemy by 20%. Vigil (6 mana) guards the lowest ally: the next hit is 50% weaker and he strikes back for 10."],
        ["Headsman (depan): menghabisi musuh yang HP-nya 50% atau kurang. Kill dengan Execution mengembalikan mana.", "Headsman (front): finishes enemies at 50% health or less. A kill with Execution refunds mana."],
        ["Blind Marksman (belakang): memberi Vulnerable, lalu menembak dengan peluang crit 35%.", "Blind Marksman (back): makes an enemy Vulnerable, then shoots it with a 35% crit chance."],
        ["Iron Reaper (belakang): menyerang banyak musuh sekaligus. Bagus untuk membersihkan kelompok.", "Iron Reaper (back): hits many enemies at once. Good for clearing groups."],
        ["Soulbinder (belakang): membuat knight depan menyerang sekali lagi dengan kekuatan 50%. Soul Thread, jurus pertamanya menurut pemain, sekarang menyembuhkan teman terlemah 5% max HP.", "Soulbinder (back): makes the front knight attack again at 50% strength. Soul Thread, his first move according to players, now heals your weakest teammate for 5% of their max health."],
      ],
    }),
    b("Apa itu burst", "What a burst is",
      "Burst adalah ledakan waktu knight pergi. Ini inti build yang paling populer.", "A burst is the explosion when a knight leaves. The most popular build is made around it.", {
      butir: [
        ["Dasarnya 1 damage, dan berlipat dua tiap turn knight itu berdiri, sampai 8. Knight yang baru datang meledak hampir tanpa damage.", "It starts at 1 damage and doubles for each turn the knight was out, up to 8. A fresh knight bursts for almost nothing."],
        ["Cara memicunya: panggil knight lain di baris yang sama, pakai Borrowed Death, atau tunggu akhir Death Bargain.", "To trigger it: raise another knight in the same row, use Borrowed Death or wait for Death Bargain to end."],
        ["Waktu yang habis cuma memicu burst kalau kamu punya keystone No Rest for the Dead.", "Running out of time only causes a burst with the No Rest for the Dead keystone."],
        ["General juga bisa meledak: mulai dari 5 dan berlipat dua sampai 40.", "Generals can burst too: from 5, doubling up to 40."],
      ],
      foto: g("gravewarden-burst", "Perintah Burst milik general", "The general's Burst order", 340),
    }),
    b("Tiga general dan cara memanggilnya", "The three generals and how to call them",
      "Knight belakang menentukan siapa yang datang.", "The back knight decides who comes.", {
      butir: [
        ["Iron Reaper → Black King: satu pukulan raksasa. Hampir semua pemain memakainya untuk damage.", "Iron Reaper → Black King: one giant hit. Nearly every player uses him for damage."],
        ["Blind Marksman → The Prince: damage ke satu musuh sambil melemahkannya.", "Blind Marksman → The Prince: single-target damage that also weakens the enemy."],
        ["Soulbinder → Pale Queen: ward dan tambahan damage untuk seluruh tim.", "Soulbinder → Pale Queen: wards and extra damage for the whole party."],
      ],
      foto: [g("gravewarden-black-king", "Black King bersama Soulbinder dan Mourning Guard", "The Black King with Soulbinder and Mourning Guard", 480), g("gravewarden-prince", "The Prince. Barnya masih 3 turn karena diambil sebelum patch", "The Prince. His bar still shows 3 turns because this was taken before the patch", 340), g("gravewarden-pale-queen", "Pale Queen, juga sebelum patch", "The Pale Queen, also before the patch", 300)],
    }),
    b("Passive dari knight depan", "The front knight's passive",
      "Knight depan yang ikut digabung memberi general-nya bonus.", "The front knight you fuse gives the general a bonus.", {
      ikon: true,
      butir: [
        ["Chained Beast: general memukul makin keras tiap turn.", "Chained Beast: the general hits harder every turn."],
        ["Mourning Guard: selama general ada, tim menerima 15% lebih sedikit damage. Angka ini dari sebelum patch kedua, yang menaikkan Raise milik knight-nya ke 25% tanpa menyebut general.", "Mourning Guard: while the general is out, the party takes 15% less damage. That number is from before the second patch, which raised the knight's own Raise to 25% without mentioning generals."],
        ["Headsman: general menghabisi musuh yang terluka, dan menurut panduan pemain ia tinggal lebih lama.", "Headsman: the general finishes wounded enemies, and player guides say he stays longer."],
      ],
      foto: g("gravewarden-early-night", "Node Early Night di cabang Court: general meledak waktu pergi, dan kedua knight-nya tidak perlu istirahat", "The Early Night node in the Court branch: a leaving general bursts, and his two knights don't have to rest", 397),
    }),
    b("Perintah tiap general", "Each general's orders",
      "Angkanya sesudah patch 1 Januari 2027.", "The numbers are after the 1 January 2027 patch.", {
      butir: [
        ["Black King, Lift (gratis): menaikkan pedangnya satu tingkat, sampai tingkat 3.", "Black King, Lift (free): raises his sword one step, up to height 3."],
        ["Black King, Let It Fall (gratis): 10, 22, atau 100 damage sesuai tinggi pedangnya, dan setengahnya ke musuh lain (paling banyak 19). Dari tingkat 3 selalu crit.", "Black King, Let It Fall (free): 10, 22 or 100 damage by height, and half to every other enemy (19 at most). From height 3 it always crits."],
        ["The Prince, Skewer (4 mana): 18 damage, dan musuh itu memukul 20% lebih lemah selama satu turn.", "The Prince, Skewer (4 mana): 18 damage, and the enemy deals 20% less damage for a turn."],
        ["The Prince, Impale (10 mana): 26 damage dan musuh kehilangan turn berikutnya. Boss cuma memukul 30% lebih lemah.", "The Prince, Impale (10 mana): 26 damage and the enemy loses its next turn. A boss deals 30% less damage instead."],
        ["Pale Queen, Soul Glaive (4 mana): 16 damage, plus ward 20% max HP yang naik dengan Int.", "Pale Queen, Soul Glaive (4 mana): 16 damage, plus a ward worth 20% max health that grows with Int."],
        ["Pale Queen, Pale Blessing (10 mana): tim memukul 30% lebih keras selama satu turn dan mendapat ward 15% max HP, naik dengan Int.", "Pale Queen, Pale Blessing (10 mana): the party deals 30% more damage for a turn and is warded for 15% of max health, more with Int."],
      ],
      foto: [g("gravewarden-let-it-fall", "Let It Fall", "Let It Fall", 340), g("gravewarden-skewer", "Skewer sesudah patch", "Skewer after the patch", 275), g("gravewarden-impale", "Impale sesudah patch", "Impale after the patch", 257), g("gravewarden-pale-blessing", "Pale Blessing sesudah patch", "Pale Blessing after the patch", 265)],
    }),
    b("Apa yang berubah di dua patch 1 Januari 2027", "What the two patches of 1 January 2027 changed",
      "Yang pertama membuat general jauh lebih kuat. Yang kedua, lima jam kemudian, mengubah cara kamu bertahan hidup.", "The first one made generals much stronger. The second, five hours later, changed how you stay alive.", {
      butir: [
        ["General punya tempat sendiri. Kamu bisa memanggil 2 knight lagi di sampingnya.", "Generals have their own spot. You can raise 2 more knights next to one."],
        ["General tinggal 5 turn, bukan 3.", "Generals stay 5 turns instead of 3."],
        ["Skewer 6 → 18, Impale 8 → 26, Soul Glaive 5 → 16, dan Pale Blessing 20% → 30%.", "Skewer 6 → 18, Impale 8 → 26, Soul Glaive 5 → 16 and Pale Blessing 20% → 30%."],
        ["Lift jadi gratis, dulu 5 mana.", "Lift is now free, it used to cost 5 mana."],
        ["Buff dari temanmu sekarang sampai ke knight yang sudah berdiri, dan Oath of the Reaper serta Oath of Blood menghitung kill mereka.", "Buffs from allies now reach knights who are already out, and Oath of the Reaper and Oath of Blood count their kills."],
        ["Patch kedua: knight dan general tidak lagi memberimu lifesteal.", "Second patch: your minions no longer give you lifesteal."],
        ["Patch kedua: Soul Pull, Soul Thread, dan Wisps sekarang menyembuhkan, dan ketiganya naik dengan Int.", "Second patch: Soul Pull, Soul Thread and Wisps now heal, and all three grow with Int."],
        ["Patch kedua: Mourning Guard lebih kuat. Raise 15% → 25%, Halberd Cut 3 → 4 damage dan 10% → 20% lemah, Vigil 30% → 50%, balasannya 5 → 10, dan biayanya 8 → 6 mana.", "Second patch: a stronger Mourning Guard. Raise 15% → 25%, Halberd Cut 3 → 4 damage and 10% → 20% weaker, Vigil 30% → 50%, its counter 5 → 10 and its cost 8 → 6 mana."],
      ],
    }),
    b("Urutan skill lawan boss", "Skill order against bosses",
      "Urutan seorang pemain sesudah patch, untuk satu pukulan besar Black King.", "One player's order after the patch, aimed at one huge Black King hit.", {
      langkah: [
        ["Turn 1: panggil Iron Reaper dan Chained Beast, lalu Focus.", "Turn 1: raise Iron Reaper and Chained Beast, then Focus."],
        ["Turn 2: pakai Grave Union. Black King datang dengan pedang di tingkat 2.", "Turn 2: use Grave Union. The Black King arrives with his sword at height 2."],
        ["Turn 3: panggil Blind Marksman dan Headsman. Ini butuh keystone No Rest for the Dead, yang membuat satu Raise tiap turn tidak memakai turn-mu. Wisps bisa menyusul di turn 4.", "Turn 3: raise Blind Marksman and Headsman. This needs the No Rest for the Dead keystone, which lets one Raise each turn not use your turn. Wisps can follow on turn 4."],
        ["Pakai Lift satu kali supaya pedangnya di tingkat 3.", "Use Lift once to bring the sword to height 3."],
        ["Turn 4 atau 5: perintahkan Let It Fall sewaktu boss kena Vulnerable.", "Turn 4 or 5: order Let It Fall while the boss is Vulnerable."],
      ],
    }),
    b("Build Black King dari musictheloves", "The Black King build by musictheloves",
      "Build ini menjaga knight tetap berdiri dan menghabisi boss dengan Black King. Ditulis dua jam sebelum patch kedua, jadi saran lifesteal-nya sudah berubah.", "This build keeps your knights up and kills bosses with the Black King. It was written two hours before the second patch, so its lifesteal advice has changed.", {
      langkah: [
        ["Panggil Iron Reaper bersama Headsman, favorit penulisnya, atau Chained Beast. Pakai Focus di turn yang sama lewat passive 15 Int.", "Raise Iron Reaper with Headsman, the author's favourite, or Chained Beast. Use Focus in the same turn with the 15 Int passive."],
        ["Pakai Grave Union.", "Use Grave Union."],
        ["Pakai Wisps kalau pukulannya butuh damage tambahan.", "Use Wisps if the hit needs more damage."],
        ["Pakai Death Bargain, lalu jatuhkan pedang Black King dari tingkat tertinggi. Dua hal inilah yang paling penting.", "Use Death Bargain, then drop the Black King's sword from full height. These two things matter most."],
        ["Habisi musuh yang tersisa dengan burst.", "Clean up whatever is left with a burst."],
      ],
      foto: g("gravewarden-tree-king", "Skill tree musictheloves dengan kesembilan oath", "musictheloves' skill tree with all nine oaths", true),
    }),
    b("Tree, oath, dan heirloom build Black King", "Tree, oaths and heirloom for the Black King build",
      "Pilihan musictheloves untuk build di atas. Gear dan boon-nya ada di bagian Gear dan Boon.", "musictheloves' picks for the build above. The gear and boons are in the Gear and Boons sections.", {
      butir: [
        ["Heirloom: Coffin Nail, supaya pukulan besar dan burst-nya selalu crit. Mourner's Bell tidak berguna di build ini, karena cuma menguatkan knight, bukan general.", "Heirloom: Coffin Nail, so the big hit and the bursts always crit. Mourner's Bell does nothing for this build, because it only strengthens knights, not generals."],
        ["Shrine oath: Oath of the Sun, untuk ward-nya.", "Shrine oath: Oath of the Sun, for its ward."],
        ["Tree-nya mengisi lima cabang: Court, Graves, Bursts, Bargains, dan Wayfarer, dengan keystone No Rest for the Dead.", "The tree fills five branches: Court, Graves, Bursts, Bargains and Wayfarer, with the No Rest for the Dead keystone."],
        ["Oath I sampai IX: Might, First Watch, Extra Bite, Ruin, Long Rope, Thick Walls, Handshake, Roster, dan Second Crown.", "Oaths I to IX: Might, First Watch, Extra Bite, Ruin, Long Rope, Thick Walls, Handshake, Roster and Second Crown."],
        ["Hati-hati dengan relic yang membuat Grave Union tidak memakai turn. Kata penulisnya, kadang general pergi sebelum sempat memukul.", "Be careful with the relic that lets Grave Union not use your turn. The author says it sometimes ends the general before he can strike."],
      ],
    }),
    b("Cara bertahan hidup sejak patch kedua", "Staying alive since the second patch",
      "Lifesteal dari knight sudah hilang. Heal dan ward-mu sekarang datang dari sini.", "Lifesteal through your knights is gone. Your healing and wards now come from these.", {
      butir: [
        ["Soul Pull menyembuhkan 5% max HP dan gratis. Pakai di turn yang kosong, sambil mengisi mana.", "Soul Pull heals 5% of your max health and is free. Use it on a spare turn, and it refills your mana too."],
        ["Wisps menyembuhkan 1% tiap cakaran. Pasang di musuh yang hidup lama, seperti boss.", "Wisps heal you for 1% with each claw. Put them on an enemy that lives long, such as a boss."],
        ["Int menguatkan kedua heal itu, jadi poin Int sekarang juga membantu kamu bertahan.", "Int makes both heals stronger, so points in Int now help you survive as well."],
        ["Boon New Faces: pertama kali tiap knight muncul di satu fight, semua hero mendapat ward 4% max HP di rank III. Good Send-Off: waktu satu knight habis, teman dengan HP terendah mendapat ward 6% di rank II.", "New Faces boon: the first time each knight climbs out in a fight, every hero is Warded for 4% of max health at rank III. Good Send-Off: when a knight's time runs out, the ally lowest on health is Warded for 6% at rank II."],
        ["Mourner's Cerements tetap berguna, karena heal-nya dihitung dari burst, bukan dari lifesteal.", "Mourner's Cerements still helps, because it heals from bursts, not from lifesteal."],
      ],
      foto: g("gravewarden-ward-boons", "Boon Good Send-Off dan New Faces", "The Good Send-Off and New Faces boons", true),
    }),
    b("Urutan skill build burst", "Skill order for the burst build",
      "Untuk fight biasa dan sebelum kamu punya Grave Union.", "For normal fights and before you have Grave Union.", {
      langkah: [
        ["Panggil dua knight. Headsman dan Iron Reaper cocok untuk membersihkan kelompok.", "Raise two knights. Headsman and Iron Reaper are good for clearing groups."],
        ["Biarkan mereka menyerang selama beberapa turn supaya burst-nya tumbuh.", "Let them attack for a few turns so their burst grows."],
        ["Pakai Death Bargain. Serangan mereka gratis dan lebih keras, lalu keduanya meledak.", "Use Death Bargain. Their attacks are free and harder, then both burst."],
        ["Panggil dua knight lain dan ulangi.", "Raise two other knights and repeat."],
      ],
    }),
    b("Dua keystone", "The two keystones",
      "Hampir semua pemain memilih No Rest for the Dead.", "Almost every player picks No Rest for the Dead.", {
      butir: [
        ["No Rest for the Dead: sekali tiap turn, Raise tidak memakai turn-mu, tapi serangan pertama knight itu setengah kekuatan. Knight juga meledak waktu waktunya habis, dan knight yang kamu ganti meledak ke semua musuh lain dengan seperempat kekuatan. Istirahatnya setengah lebih singkat, dan ia tinggal 3 turn, bukan 4.", "No Rest for the Dead: once a turn, Raise doesn't use your turn, but that knight's first attack is half as strong. Knights also burst when their time runs out, and one you replace bursts on every other enemy for a quarter. They rest half as long and stay 3 turns instead of 4."],
        ["Passed Down: jiwa knight yang waktunya habis masuk ke knight berikutnya di baris itu, dan tiap turn mengulang perintah murahnya gratis dengan damage dua kali. Knight yang diganti, meledak, atau digabung tidak meninggalkan jiwa.", "Passed Down: when a knight's time runs out, his soul joins the next knight in that row and repeats his cheaper move each turn, free and at double damage. Knights who are replaced, burst or fuse leave no soul."],
      ],
      foto: [g("gravewarden-no-rest", "Keystone No Rest for the Dead", "The No Rest for the Dead keystone", 379), g("gravewarden-passed-down", "Keystone Passed Down sesudah patch", "The Passed Down keystone after the patch", 379)],
    }),
    b("Urutan skill tree", "Skill tree order",
      "Urutan yang digambar NAVlGATOR sendiri sesudah patch.", "The order NAVlGATOR drew himself after the patch.", {
      pajang: ["Loose Change", "Loose Dirt", "Thick Dust", "Back Already", "Fair Trade", "Fresh Souls"],
      langkah: [
        ["Merah (1): jalur Bursts di kanan, lalu cabang Bargains di kanan bawah.", "Red (1): the Bursts line on the right, then the Bargains branch at the lower right."],
        ["Keystone No Rest for the Dead boleh diambil kapan saja.", "Take the No Rest for the Dead keystone whenever you like."],
        ["Oranye (2): cabang Wayfarer, lurus ke bawah.", "Orange (2): the Wayfarer branch, straight down."],
        ["Hijau (3): cabang Court sampai ke puncak. Crowned Heads di sini menguatkan ketiga general.", "Green (3): the Court branch to the very top. Crowned Heads in this branch strengthens all three generals."],
        ["Biru muda (4): dua node kecil ke arah Back Row.", "Light blue (4): two small nodes towards Back Row."],
      ],
      foto: [g("gravewarden-tree-order", "Urutan skill tree dari NAVlGATOR", "NAVlGATOR's skill tree order", true), g("gravewarden-tree-full", "Build yang sama sesudah selesai, dengan kesembilan oath", "The same build finished, with all nine oaths", true), g("gravewarden-crowned-heads", "Node Crowned Heads", "The Crowned Heads node", 400), g("gravewarden-first-swing", "Node First Swing di cabang Graves", "The First Swing node in the Graves branch", 340)],
    }),
    b("Oath dari Dread Seal", "Dread Seal Oaths",
      "Daftar NAVlGATOR untuk build burst. Kamu bisa menukarnya di lobby.", "NAVlGATOR's list for the burst build. You can swap them in the lobby.", {
      butir: [
        ["I sampai III: Oath of Might (+3% damage), Oath of the Shovel, dan Extra Bite (Wisps menggigit 1 lebih keras).", "I to III: Oath of Might (+3% damage), Oath of the Shovel and Extra Bite (Wisps bite for 1 more)."],
        ["IV dan V: Oath of Ruin (+6% damage) dan Oath of the Passing. Belakangan ia memakai Oath of the Long Rope: istirahat knight 1 turn lebih singkat.", "IV and V: Oath of Ruin (+6% damage) and Oath of the Passing. He later switched to Oath of the Long Rope: your knights rest 1 turn less."],
        ["VI: Thick Walls, 4% lebih sedikit damage untuk tiap knight yang berdiri. Mau lebih banyak damage? Ganti dengan Good Measure.", "VI: Thick Walls, 4% less damage taken for each knight who is out. Want more damage? Swap it for Good Measure."],
        ["VII dan VIII: Oath of the Loud Grave (6 mana kalau burst membunuh) dan Oath of the Full Cart (tiap burst menguatkan yang berikutnya 5%, sampai 25%).", "VII and VIII: Oath of the Loud Grave (6 mana when a burst kills) and Oath of the Full Cart (each burst makes later ones 5% stronger, up to 25%)."],
        ["IX: Oath of the Mass Grave, kedua knight naik lagi sesudah Death Bargain. Sering memakai general? Pilih Oath of the Second Crown.", "IX: Oath of the Mass Grave, both knights climb back out after Death Bargain. Use generals a lot? Pick Oath of the Second Crown."],
      ],
      foto: [g("gravewarden-long-rope", "Oath of the Long Rope", "Oath of the Long Rope", 400), g("gravewarden-oath-9", "Kedua pilihan oath kesembilan", "Both choices for the ninth oath", 391)],
    }),
    b("Stat", "Stats",
      "Int adalah stat utama. Kejar 15 poin secepatnya.", "Int is your main stat. Get to 15 points as soon as you can.", {
      butir: [
        ["15 Int membuka Clear Head: sekali tiap fight, Focus tidak memakai turn-mu. Persiapan turn pertama jadi jauh lebih mudah.", "15 Int unlocks Clear Head: once a fight, Focus doesn't use your turn. That makes your first turn much easier to set up."],
        ["Sesudah itu yang paling sering disebut: 2 Int untuk setiap 1 Con.", "After that, the split players name most is 2 Int for every 1 Con."],
        ["NAVlGATOR belakangan memakai kebalikannya, 2 Con untuk 1 Int, karena satu node mengubah 20% max HP menjadi damage burst tambahan.", "NAVlGATOR later runs the opposite, 2 Con for every 1 Int, because one node turns 20% of max health into extra burst damage."],
        ["musictheloves juga memakai 2 Con untuk 1 Int, berhenti di 15 sampai 20 Int, lalu semuanya Con. Di akhir run HP-nya sekitar 200.", "musictheloves also runs 2 Con for every 1 Int, stops at 15 to 20 Int, then puts everything into Con. That gives about 200 health by the end of a run."],
        ["Sejak patch kedua, Int juga menguatkan heal Soul Pull, Soul Thread, dan Wisps. Semua saran di atas ditulis sebelum itu.", "Since the second patch, Int also strengthens the heals of Soul Pull, Soul Thread and Wisps. All the splits above were written before that."],
        ["Lewati stat crit. Magic damage lebih berguna, kata seorang pemain.", "Skip crit stats. Magic damage is more useful, one player says."],
      ],
      foto: g("intelligence-passives", "Passive Intelligence di 15 dan 35 poin", "The Intelligence passives at 15 and 35 points", 374),
    }),
    b("Heirloom", "Heirloom",
      "Coffin Nail adalah pilihan hampir semua pemain burst.", "Coffin Nail is the pick of almost every burst player.", {
      butir: [
        ["Coffin Nail (level 25): burst knight selalu crit. Gantinya, knight yang waktunya habis beristirahat 1 turn lebih lama.", "Coffin Nail (level 25): your knights' bursts always crit. The cost is that knights whose time runs out rest 1 turn longer."],
        ["Mourner's Bell (level 18): di turn terakhirnya, knight memukul 60% lebih keras. Gantinya, burst 25% lebih lemah. Cocok untuk build tanpa burst.", "Mourner's Bell (level 18): on a knight's last turn his move deals 60% more damage. The cost is 25% weaker bursts. It fits a build without bursts."],
        ["Gaoler's Keyring (level 10): sekali tiap turn kamu bisa memanggil knight yang sedang istirahat, dengan bayaran 15% max HP.", "Gaoler's Keyring (level 10): once a turn you can raise a knight who is still resting, for 15% of your max health."],
      ],
      foto: g("gravewarden-heirlooms", "Ketiga heirloom Gravewarden", "All three Gravewarden heirlooms", true),
    }),
    b("Boon", "Boons",
      "Catch Your Breath adalah boon umum terpenting, karena kamu bisa melewati Focus di turn pertama.", "Catch Your Breath is the most important general boon, because it lets you skip Focus on turn one.", {
      butir: [
        ["Changing of the Guard (Legendary): tiap kali kamu memanggil knight, knight di baris lain mengulang serangan kedatangannya dengan kekuatan 50%.", "Changing of the Guard (Legendary): when you raise a knight, the knight in the other row makes the attack he climbed out with again at 50% strength."],
        ["Mass Funeral (Legendary): waktu satu knight meledak, yang lain ikut meledak 50% tanpa pergi.", "Mass Funeral (Legendary): when a knight bursts, the other knight bursts for 50% too, without leaving."],
        ["Encore (Legendary): skill bermana pertamamu di tiap fight gratis, kecuali final move.", "Encore (Legendary): the first skill you cast each fight that costs mana is free, except your final move."],
        ["Parting Gift (Rare): musuh yang kamu bangkitkan meledak ke semua musuh waktu waktunya habis, 15% max HP-nya sampai 20.", "Parting Gift (Rare): when a risen enemy runs out of time, it bursts on every enemy for 15% of its max health, up to 20."],
        ["Common lain yang disarankan musictheloves: Flying Dirt, Marching Orders, New Faces, dan Fine Print. Rare: Big Shoulders, Good Soldiers, Royal Welcome, dan Grave Goods.", "Other Commons musictheloves suggests: Flying Dirt, Marching Orders, New Faces and Fine Print. Rares: Big Shoulders, Good Soldiers, Royal Welcome and Grave Goods."],
        ["Royal March (relic): Grave Union pertamamu di tiap fight tidak memakai turn-mu.", "Royal March (relic): your first Grave Union each fight doesn't use your turn."],
      ],
      foto: [g("gravewarden-boons-legendary", "Tiga boon Legendary Gravewarden", "Three Legendary Gravewarden boons", true), g("gravewarden-royal-march", "Relic Royal March", "The Royal March relic", 220)],
    }),
    b("Gear", "Gear",
      "Cari magic damage dan max HP. Satu armor menonjol untuk build burst.", "Look for magic damage and max health. One armor stands out for the burst build.", {
      butir: [
        ["Mourner's Cerements (Rare, tier III): waktu knight meledak, kamu sembuh 20% dari damage-nya. Pemain menyebutnya alasan utama build burst sulit mati.", "Mourner's Cerements (Rare, tier III): when a knight bursts, you heal for 20% of the damage. Players call it the main reason burst builds are hard to kill."],
        ["Ia juga memberi +10% magic damage, +8 max HP, dan +12 max mana.", "It also gives +10% magic damage, +8 max health and +12 max mana."],
        ["Zone 1, kata musictheloves: Deepbound Cowl, Threadbound Shroud, Nightshade atau Raven Quill Earrings, cincin Hexstone, Waystation Belt, Delver Boots, dan senjata wardstone.", "Zone 1, says musictheloves: Deepbound Cowl, Threadbound Shroud, Nightshade or Raven Quill Earrings, Hexstone rings, Waystation Belt, Delver Boots and a wardstone weapon."],
        ["Zone 2: Mourner's Hood, Mourner's Cerements, dan Heartwood Lantern. Leechhide Belt dan Hollowheart Charm dipilih untuk lifesteal. Sejak patch kedua, itu tidak bekerja lagi lewat knight.", "Zone 2: Mourner's Hood, Mourner's Cerements and the Heartwood Lantern. Leechhide Belt and Hollowheart Charm were picked for lifesteal. Since the second patch that no longer works through your knights."],
      ],
      foto: g("gravewarden-mourners-cerements", "Armor Mourner's Cerements", "The Mourner's Cerements armor", 420),
    }),
    b("Ras", "Race",
      "Belum ada yang disepakati. Pilih menurut apa yang kurang di build-mu.", "Players don't agree yet. Pick by what your build is missing.", {
      butir: [
        ["Damage: Hellsworn, yang paling banyak disebut.", "Damage: Hellsworn, the one named most."],
        ["Bertahan: Cerythian atau Runeborn. Kitsune juga berhasil untuk beberapa pemain.", "Survival: Cerythian or Runeborn. Kitsune works for some players too."],
      ],
    }),
    b("Solo atau party", "Solo or party",
      "Lebih kuat di party. Solo bisa, tapi beberapa pemain bilang class ini cepat mati sendirian. Damage-mu datang dari satu pukulan besar, bukan terus-menerus.", "Stronger in a party. Solo is possible, but several players say this class dies fast alone. Your damage comes from one huge hit, not steadily.", {
      butir: [
        ["Party: ajak Priest atau Paladin, dan siapa pun yang memberi Vulnerable sebelum Let It Fall. Satu tim berempat menamatkan Dread 45 dengan Gravewarden sebagai pemberi damage terbesar.", "Party: bring a Priest or Paladin, and anyone who applies Vulnerable before Let It Fall. One team of four cleared Dread 45 with the Gravewarden dealing the most damage."],
        ["Solo: seorang pemain menamatkan Dread 60 sendirian dalam 1 jam 38 menit, tanpa jatuh sekali pun. Dia memakai 15 Con, 30 Int, ras Kitsune, heirloom Mourner's Bell, Wisps, dan dua boon ward. Run itu dimulai sebelum patch kedua.", "Solo: one player cleared Dread 60 alone in 1 hour 38 minutes without falling once. They used 15 Con, 30 Int, the Kitsune race, the Mourner's Bell heirloom, Wisps and two ward boons. That run started before the second patch."],
        ["Pemain itu bilang hampir tidak punya lifesteal di run tersebut, jadi hilangnya lifesteal dari knight di patch kedua tidak banyak mengubah caranya.", "The player says they had almost no lifesteal in that run, so losing lifesteal through knights in the second patch changes little for this approach."],
        ["Pukulan terbesar yang terlihat di Discord: 7.580 damage dari Let It Fall.", "The biggest hit shown on Discord: 7,580 damage from Let It Fall."],
      ],
      foto: [g("gravewarden-dread-60", "Hasil run solo itu: 49 turn, 82 musuh, 6 boss", "The result of that solo run: 49 turns, 82 enemies, 6 guardians", 290), g("gravewarden-dread-60-seal", "Segel Dread 60 dari run yang sama", "The Dread 60 seal from the same run", 290)],
    }),
    b("Pertanyaan yang sering muncul", "Common questions",
      "Dijawab dari kartu skill dan catatan patch.", "Answered from the skill cards and patch notes.", {
      butir: [
        ["Kenapa Black King-ku cepat pergi? Karena Death Bargain meledakkan semua yang berdiri begitu habis, termasuk general.", "Why does my Black King leave so early? Because Death Bargain bursts everyone who is out when it ends, generals included."],
        ["Kenapa knight-ku diam? Pilih perintah di kartunya dan pastikan mana-mu cukup.", "Why do my knights stand still? Pick an order on their cards and make sure you have enough mana."],
        ["Apakah Open Grave membangkitkan boss? Tidak. Hantu boss cuma menyerang sampai dua musuh lain untuk 8 damage.", "Does Open Grave raise bosses? No. A boss's ghost only hits up to two other enemies for 8."],
        ["Berapa knight sekaligus? Satu depan, satu belakang, dan satu general. Musuh yang bangkit tidak dihitung.", "How many knights at once? One in front, one in the back and one general. Risen enemies come on top."],
        ["Masih perlu mana potion? Tidak kalau kamu punya boon Catch Your Breath, kata NAVlGATOR, karena Soul Pull dan Iron Reaper mengembalikan mana. Untuk solo NAVlGATOR tetap menyarankan Oath of the Apothecary, karena moth mencuri mana.", "Do I still need mana potions? Not if you have the Catch Your Breath boon, says NAVlGATOR, because Soul Pull and Iron Reaper give mana back. For solo play NAVlGATOR still advises Oath of the Apothecary, because moths steal mana."],
      ],
    }),
    b("Kesalahan yang sering terjadi", "Common mistakes",
      "Yang paling sering muncul di channel builds.", "The ones that come up most in the builds channel.", {
      butir: [
        ["Memakai Death Bargain terlalu awal. Sesudah 2 turn semua yang berdiri meledak, termasuk general-mu. Pakai cuma kalau Let It Fall pasti jatuh dalam 2 turn itu.", "Using Death Bargain too early. After 2 turns everyone who is out bursts, your general included. Use it only when Let It Fall is sure to land within those 2 turns."],
        ["Mengganti knight di turn pertamanya. Burst-nya cuma 1.", "Replacing a knight on his first turn. His burst is only 1."],
        ["Membiarkan Wickmoth hidup di Hollow Below. Mereka mencuri mana, dan tanpa mana knight-mu diam dan Grave Union tidak bisa dipakai. Seorang pemain kalah solo karena ini.", "Leaving Wickmoths alive in the Hollow Below. They steal mana, and without mana your knights stand still and you can't use Grave Union. One player lost a solo run to this."],
        ["Menghabiskan mana sendiri, sehingga kedua knight tidak bisa bergerak.", "Spending all your mana yourself, so both knights can't act."],
        ["Mengira knight melindungimu. Musuh tetap menyerang kamu, jadi bawa heal atau ward.", "Expecting knights to protect you. Enemies still attack you, so bring healing or wards."],
      ],
    }),
  ],
};
