// Catatan KodeGG untuk TRENCH: DECAY (Roblox, studio rook.). Bahan: 22 event resmi gamenya di Roblox (12 Jul
// 2026 sampai yang dijadwalkan 2 Jan 2027), 137 badge resminya beserta jumlah pemain yang mendapatkannya, dan
// deskripsi resminya (API publik Roblox, 20 Des 2026), serta #codes dan #update-log Discord resminya (disalin
// pemilik situs 20 Des 2026; #update-log sampai 11 Des 2026, kodenya di worker/src/riwayat-trench.mjs). Tiap tabel
// menyebut tanggal bahannya. Sengaja TIDAK ditulis karena sudah diubah sesudahnya: bayaran Medals per leg (17 Jul),
// jarak pandang musuh (31 Jul, AI-nya dirombak 10 Nov), aturan Lieutenant (26 Jul), berat senjata (7 Jul), area lewat
// The Ironworks dan Rothenberg (dihapus 3 Des), serta mode Hold The Line, Infection, Juggernaut Twins (ditarik 12 Sep). Nama boss, mode, faction, class, warbond, dan badge
// verbatim. Beberapa event cuma menulis "TBD"; isinya tidak ditebak, dan halamannya menyebut begitu. Badge
// menyebut "Battery" untuk misi yang di event bernama "The Marine Fort". Tak ada yang diuji di dalam game.
const t = (id, en) => ({ id, en });
/** 454109 → "454 ribu" / "454 thousand"; 4683 → "4.683" / "4,683". */
const jumlah = (n, id) => n >= 1e6 ? `${(Math.floor(n / 1e5) / 10).toLocaleString(id ? "id-ID" : "en-US")} ${id ? "juta" : "million"}`
  : n >= 1e5 ? `${Math.round(n / 1e3)} ${id ? "ribu" : "thousand"}` : n.toLocaleString(id ? "id-ID" : "en-US");
/** Baris tabel dengan jumlah pemain di belakangnya (null = tak ada badge untuk menghitungnya). */
const baris = (L, id, en) => L.map(([nama, n, kId, kEn]) => ({
  nama,
  id: [kId, n === null ? null : n ? `${id} ${jumlah(n, true)} pemain.` : "Belum ada pemain yang punya badge-nya."].filter(Boolean).join(" "),
  en: [kEn, n === null ? null : n ? `${en} ${jumlah(n, false)} players.` : "Nobody has its badge yet."].filter(Boolean).join(" "),
}));
const TANGGAL = t("20 Desember 2026", "20 December 2026");

// [nama, jumlah pemain, keterangan ID, keterangan EN]
const BOSS = [
  ["Heavy Emissary", 16441, "Boss yang paling sering dikalahkan.", "The boss players beat most often."],
  ["Jaeger", 13936, "Datang bersama update Skyfall, Agustus 2026.", "Arrived with the Skyfall update in August 2026."],
  ["Commissar Cerebus", 9039, "Menunggu di The Keep. Tiap kill punya peluang 2% menjatuhkan Commissar Mask.", "Waits in The Keep. Every kill has a 2% chance to drop his Commissar Mask."],
  ["Big Bertha", 6433, "Bisa dihancurkan atau direbut. Cara merebutnya ada di tabel sendiri.", "Can be destroyed or seized. Seizing it has its own table below."],
  ["The Blinded", 3414, "Menunggu di terowongan tergelap di Mines. Dia tidak bisa melihatmu, tapi bisa mendengarmu.", "Lurks in the darkest tunnel of the Mines. He can't see you, but he can hear you."],
  ["The Hallowed", null, "Muncul sesudah The Cathedral atau The Catacombs. Perhatikan aba-abanya: SHOOT HIM berarti tembak, USE THE BLADE berarti pakai melee.", "Comes after The Cathedral or The Catacombs. Watch his stance: SHOOT HIM means guns, USE THE BLADE means melee."],
  ["The Panzerzug", null, "Kereta lapis baja. Pasang peledak di gerbongnya dan hancurkan sarang senapan mesinnya.", "An armoured train. Plant charges on its cars and shoot out the gun nests."],
];
const VOSTOK_BOSS = [
  ["The Red Echelon", 4683], ["The Iron Hedgehog", 3858], ["The Bile Colossus", 1022], ["The Storm Crow", 917], ["The Grey Widow", 0], ["The Armoured Train", 0],
];
const TARTARUS = [
  ["Floor 1", 27140, "Hadiah 200 Medals.", "Pays 200 Medals."], ["Floor 2", 21420, "Hadiah 300 Medals.", "Pays 300 Medals."],
  ["Floor 3", 17881, "Hadiah 650 Medals.", "Pays 650 Medals."], ["Floor 4", 16084, "Hadiah 1.200 Medals.", "Pays 1,200 Medals."],
  ["Floor 5", 17435, "Hadiah 1.000 sampai 4.000 Medals, tergantung rank F sampai S.", "Pays 1,000 to 4,000 Medals, depending on your F to S rank."],
  ["The Reaper", 14223, "Boss-nya. Badge-nya bernama Death Denied.", "The boss. His badge is called Death Denied."],
];
// [nama faction, capai 100 reputation, capai reputation maksimal]
const FACTION = [
  ["The Fourth Coalition", 19200, 14058, "Reputation maksimal membuka Warbond The Savior.", "Max reputation unlocks The Savior Warbond."],
  ["The Nomads", 16216, 9685, "Quest-nya dari The Hunter dan The Trader.", "Its quests come from The Hunter and The Trader."],
  ["The Oathkeepers", 6271, 3894, "Reputation maksimal membuka Warbond The High Priest.", "Max reputation unlocks The High Priest Warbond."],
];
// [class, HP, stamina, sprint, bonus EN, terjemahan ID]. Stat: tabel developer 28 Sep 2026 (Marksman sesudah buff di
// hari yang sama). Bonus: patch 26 Sep, kecuali Engineer (dirombak 9 Okt) dan Enlisted (dirombak 10 Nov).
const CLASS = [
  ["Enlisted", 100, 200, 17.5, "Rebuilt around SMGs, with a free MP18.", "Dirombak jadi class SMG, dengan MP18 gratis."],
  ["Sapper", 90, 190, 19, "Every kill heals 10 HP and gives 20 stamina; 35% faster stamina regen; 20% slower sprint drain; +15% melee damage.", "Tiap kill memulihkan 10 HP dan 20 stamina; stamina regen 35% lebih cepat; sprint 20% lebih hemat; melee damage +15%."],
  ["Quartermaster", 110, 210, 16.5, "+1 inventory slot; 15% faster reloads; +25% ammo from pickups.", "Inventory +1 slot; reload 15% lebih cepat; ammo dari pickup +25%."],
  ["Medic", 100, 220, 18, "+35% healing; revives twice as fast; kills heal 5 HP; faster stamina regen.", "Healing +35%; revive dua kali lebih cepat; tiap kill memulihkan 5 HP; stamina regen lebih cepat."],
  ["Marksman", 105, 210, 18, "+20% headshot damage; 20% faster aiming; 15% less recoil.", "Headshot damage +20%; membidik 20% lebih cepat; recoil berkurang 15%."],
  ["Defender", 130, 230, 15.5, "Takes 20% less damage; 25% less explosive damage; melee kills give 15 stamina; kills heal 8 HP.", "Damage yang diterima berkurang 20%, dari ledakan 25%; kill dengan melee memberi 15 stamina; tiap kill memulihkan 8 HP."],
  ["Engineer", 110, 200, 16.5, "Places builds with Build Points: start with 10, +1 per kill, +3 per elite, +8 per saferoom sealed.", "Memasang bangunan dengan Build Points: mulai dari 10, +1 tiap kill, +3 tiap elite, +8 tiap saferoom yang di-seal."],
  ["Infiltrator", 85, 190, 18.5, "15% faster aiming; 15% faster reloads; kills give 10 stamina.", "Membidik 15% lebih cepat; reload 15% lebih cepat; tiap kill memberi 10 stamina."],
  ["The Decayed", 120, 170, 18, "Kills give 15 stamina; slower sprint drain.", "Tiap kill memberi 15 stamina; sprint lebih hemat."],
];
// [senjata khusus class, efek EN, efek ID], QOL update 30 Okt 2026
const SENJATA_CLASS = [
  ["Line Rifle M23", "Each kill adds damage, up to +40%.", "Tiap kill menambah damage, sampai +40%."],
  ["Trench Carbine", "Hits make enemies bleed.", "Musuh yang kena jadi bleed."],
  ["Provisioner Carbine", "Kills drop ammo for your squad.", "Tiap kill menjatuhkan ammo untuk regu."],
  ["Mercy Revolver", "Hits heal your most wounded squadmate nearby.", "Tembakan yang kena memulihkan teman terdekat yang paling terluka."],
  ["Deadeye Rifle", "Hits mark enemies for your squad, and headshots give the round back.", "Musuh yang kena ditandai untuk regu, dan headshot mengembalikan pelurunya."],
  ["Bulwark Machine Pistol", "Take 25% less damage while firing.", "Damage yang kamu terima berkurang 25% selama menembak."],
  ["Siege Grenade Launcher", "Knocks enemies down and sets them on fire.", "Menjatuhkan musuh dan membakarnya."],
  ["Whisper Pistol", "Extra damage from behind, or on enemies that are not fighting.", "Damage ekstra dari belakang, atau ke musuh yang belum bertarung."],
  ["Blight Thrower", "Stronger poison.", "Racunnya lebih kuat."],
];
const LANGKA = [
  ["The Long Road Home", 13, "Extract dari 500 misi.", "Extract from 500 missions."],
  ["Bunker 5000?!", 14, "Seal total 5.000 bunker.", "Seal 5,000 bunkers in total."],
  ["The Completionist", 22, "Kumpulkan semua badge lain.", "Collect all the other badges."],
  ["Ten out of Ten", 31, "Dapat 10 kali S rank di misi bertahan.", "Earn 10 S ranks on defence missions."],
  ["The Hundred Days", 46, "Login 100 hari berturut-turut.", "Log in 100 days in a row."],
  ["Patron Saint", 58, "Hidupkan kembali 1.000 Enlisted yang tumbang.", "Revive 1,000 fallen Enlisted."],
  ["The Immovable", 79, "Menangkan 50 misi bertahan.", "Win 50 defence missions."],
  ["The Big Game Hunter", 89, "Kalahkan Jaeger, Emissary, Blinded, Bertha, dan Cerebus masing-masing 50 kali.", "Defeat Jaeger, Emissary, Blinded, Bertha and Cerebus 50 times each."],
  ["Bunkerball Run", 90, "Selesaikan 500 bunker dalam satu run.", "Complete 500 bunkers in a single run."],
  ["The Jack of Trades", 99, "Selesaikan skill tree semua class.", "Complete the skill trees of every class."],
];

// [waktu UTC, judul ID, isi ID, judul EN, isi EN, rincian?, video resmi?]. Yang punya rincian tampil sebagai update besar.
const UPDATE = [
  ["2026-12-24T00:00:00Z", "Maps and Mayhem", "Verfall Cathedral kembali sebagai cerita baru, bersama senjata Flamethrower dan dua kode.", "Maps and Mayhem", "Verfall Cathedral is back as a new story, together with Flamethrower weapons and two codes.", {
    id: ["Verfall Cathedral: dibuat ulang seluruhnya supaya tidak lag, dengan gaya Telltale", "Cerita: lore baru dalam jumlah besar", "Senjata: Flamethrower pertama", "Warbond gratis: outfit dari The Good, The Bad, and The Ugly, lewat kode ATRIBUTETOTHEWEST"],
    en: ["Verfall Cathedral: fully remade so it no longer lags, with a Telltale spin", "Story: a massive new lore drop", "Weapons: the first Flamethrowers", "Free Warbond: the outfit from The Good, The Bad, and The Ugly, through the code ATRIBUTETOTHEWEST"] }],
  ["2026-12-23T02:42:00Z", "Verfall 2.0 diperbarui", "Hasil playtest dipakai untuk membenahi Verfall 2.0, dan Warbond berikutnya bisa dilihat di toko.", "Verfall 2.0 updated", "Verfall 2.0 was updated after the playtest, and the next Warbond could be previewed in the store."],
  ["2026-12-22T15:00:00Z", "Open playtest Verfall 2.0", "Playtest terbuka pertama, selama 24 jam. Kodenya untuk membuat lobby, sedangkan ikut bermain bebas untuk semua orang.", "Verfall 2.0 open playtest", "The first open playtest, for 24 hours. The code was for hosting a lobby, while anyone could join one."],
  ["2026-12-19T00:00:00Z", "Merry Christmas! dan Vostokoslavia", "Perjalanan akhirnya sampai di negeri es, bersamaan dengan event Natal.", "Merry Christmas! and Vostokoslavia", "The journey finally reached the icy lands, together with the Christmas event.", {
    id: ["Event Natal: mode terbatas, kosmetik, dan musuh baru", "Vostokoslavia: map, misi, dan cerita baru", "Faction: yang baru di Vostokoslavia", "Lainnya: item, kosmetik, dan musuh baru"],
    en: ["Christmas event: a limited mode, cosmetics and enemies", "Vostokoslavia: new maps, missions and story", "Factions: new ones in Vostokoslavia", "Also: new items, cosmetics and enemies"] }],
  ["2026-12-11T16:59:00Z", "Fitur baru Road to Vostokoslavia", "Puluhan fitur dan perbaikan dari formulir masukan pemain.", "New Road to Vostokoslavia features", "Dozens of features and fixes from the players' feedback form.", {
    id: ["Penembak sewaan: mengisi senapan kereta yang kosong", "Solo dan duo: musuh dan kendaraannya lebih sedikit", "Bolt-action: damage naik 15% dan kokangnya lebih cepat", "Defender: perisainya bisa ditancapkan sebagai perlindungan", "Perintah /unstuck: kembali ke saferoom terakhir atau ke kereta"],
    en: ["Hired gunners: man any free gun on the train", "Solo and duo: fewer enemies and vehicles", "Bolt-actions: 15% more damage and a faster bolt", "Defender: can plant his shield as cover", "/unstuck command: takes you back to the last saferoom or the train"] }],
  ["2026-12-05T00:00:00Z", "Road to Vostokoslavia", "Chapter baru: menembus Trenchline di atas kendaraan menuju negara berikutnya di map.", "Road to Vostokoslavia", "A new chapter: ride across new Trenchlines to reach the next country on the map.", {
    id: ["Kendaraan: pilih Armored Train, Heavy Tanker, atau Farben Automobile, lalu pertahankan sampai tujuan", "Boss: enam nama baru tercatat di badge-nya", "Warbond: The Kazaki Crusader, The Red Union Specialist, dan The Winterman", "Senjata: Experimental PTR 12.7mm, dengan damage 2x ke tank", "Penyeimbangan: 65 senjata diubah", "Dihapus: The Ironworks dan Rothenberg Village", "Misi cerita: ditutup untuk perbaikan"],
    en: ["Vehicles: pick the Armored Train, Heavy Tanker or Farben Automobile, then defend it all the way", "Bosses: six new names appear in the badges", "Warbonds: The Kazaki Crusader, The Red Union Specialist and The Winterman", "Weapon: the Experimental PTR 12.7mm, with 2x damage to tanks", "Balance: changes to 65 guns", "Removed: The Ironworks and Rothenberg Village", "Story missions: closed for repairs"] }],
  ["2026-11-21T00:00:00Z", "Thanksgiving", "Kosmetik dan musuh bertema Thanksgiving.", "Thanksgiving", "Thanksgiving themed cosmetics and enemies."],
  ["2026-11-14T00:00:00Z", "Don't Fear the Reaper", "Event-nya tidak menyebut isinya, tapi tujuh papan skor mingguan muncul sehari sebelumnya dan puluhan bug dibereskan sesudahnya.", "Don't Fear the Reaper", "The event does not list its contents, but seven weekly leaderboards appeared the day before and dozens of bugs were fixed right after."],
  ["2026-11-10T00:21:00Z", "Subclass, stealth, dan regu musuh", "Musuh bertarung beregu, dan kamu bisa menyusup tanpa ketahuan.", "Subclasses, stealth and enemy squads", "Enemies fight in squads, and you can sneak through unseen.", {
    id: ["Subclass: 23 pilihan, masing-masing dengan senjata dan kemampuan sendiri", "Stealth: kill diam-diam, tanda ? dan !, serta hadiah UNSEEN KILL", "Musuh: regu dengan peran, ditambah Flamer", "Rounds: slot peluru khusus, dari Phosphor sampai Tracer", "Lobby: arena tembak untuk mencoba semua senjata", "Rejoin: kembali ke permainan sesudah crash"],
    en: ["Subclasses: 23 of them, each with its own weapon and ability", "Stealth: quiet kills, ? and ! markers, and UNSEEN KILL rewards", "Enemies: squads with roles, plus the Flamer", "Rounds: a special ammo slot, from Phosphor to Tracer", "Lobby: a shooting range to test every weapon", "Rejoin: get back into your run after a crash"] }],
  ["2026-10-30T23:00:00Z", "Home by Spring", "Salah satu update terbesar, dengan Tartarus, area campaign, dan World Event baru.", "Home by Spring", "One of the biggest updates, with Tartarus, new campaign areas and a new World Event.", {
    id: ["Tartarus Protocol: lima floor dengan The Reaper di ujungnya", "Senjata class: masing-masing mendapat efek sendiri", "Elemen: Fire, Shock, Poison, dan Bleed", "Modifier: The Grinder dan The Gauntlet", "Regalia: sekarang memberi bonus menurut rarity-nya", "Vanity: pakai kosmetik apa saja tanpa kehilangan bonus", "Perlengkapan: Capes dan slot Regalia"],
    en: ["Tartarus Protocol: five floors with The Reaper at the end", "Class weapons: each got an effect of its own", "Elements: Fire, Shock, Poison and Bleed", "Modifiers: The Grinder and The Gauntlet", "Regalia: now gives a bonus based on its rarity", "Vanity: wear any cosmetic without losing your bonuses", "Gear: Capes and a Regalia slot"] }],
  ["2026-10-23T23:00:00Z", "Trenchline Improvements", "Semua layar mendapat UI baru, dan HP serta console didukung penuh.", "Trenchline Improvements", "Every screen got a new UI, with full support for mobile and console.", {
    id: ["Armor: musuh punya armor, dan tiap senjata punya nilai Pierce", "Trading: Playing Cards, Regalia, dan Charms bisa ditukar", "Tarot Cards: kartu baru yang bisa dipasang", "Prestige: hadiah baru, termasuk untuk class", "Daily Shelf: toko harian dengan 6 barang yang berganti", "Attachment: sistem baru untuk mengubah senjata"],
    en: ["Armor: enemies have it, and every weapon has a Pierce rating", "Trading: swap Playing Cards, Regalia and Charms", "Tarot Cards: new cards to equip", "Prestige: new rewards, for classes too", "Daily Shelf: a shop with 6 items that rotate every day", "Attachments: a new system for modifying weapons"] }],
  ["2026-10-14T04:21:00Z", "Intel dari The New Order", "Pasukan The New Order sekarang membawa Intel yang bisa kamu kumpulkan.", "New Order Intel", "The New Order now carries Intel for you to collect."],
  ["2026-10-12T03:13:00Z", "Lebih dari 100 badge baru", "Termasuk badge The Codex, yang cuma bisa didapat lewat kode.", "Over 100 new badges", "Including The Codex, a badge you can only get through a code."],
  ["2026-10-09T23:00:00Z", "Hold the Line", "Update Halloween dengan tiga misi cerita dan enam area campaign baru.", "Hold the Line", "The Halloween update, with three story missions and six new campaign areas.", {
    id: ["Misi cerita: Verfall Cathedral, Ungebrochen Battery, dan Heeresfeldbahn Railway", "Boss: The Hallowed dan The Panzerzug, sedangkan Commissar Cerebus dirombak jadi lima babak", "Senjata: Henry 1909, The Breaker, The Pepperbox, The Eight, dan Bladed Hallow", "Pinfire Sabre: 5 part-nya tersembunyi di balik teka-teki", "Weapon Trials: naikkan grade senjata dari Issued sampai Anointed", "Engineer: dirombak dengan Build Points dan Vickers MG"],
    en: ["Story missions: Verfall Cathedral, Ungebrochen Battery and Heeresfeldbahn Railway", "Bosses: The Hallowed and The Panzerzug, while Commissar Cerebus was remade in five acts", "Weapons: Henry 1909, The Breaker, The Pepperbox, The Eight and Bladed Hallow", "Pinfire Sabre: its 5 parts are hidden behind puzzles", "Weapon Trials: raise a weapon's grade from Issued to Anointed", "Engineer: rebuilt around Build Points and the Vickers MG"] }, { id: "iV838UsUoXE", judul: "Hold The Line | Trench Decay Update Trailer" }],
  ["2026-09-28T14:55:00Z", "Payload lebih singkat", "Misi The Payload jadi 30 sampai 40% lebih pendek, dan ada mode kamera baru.", "A shorter Payload", "The Payload is 30 to 40% shorter, and there are new camera modes."],
  ["2026-09-28T04:22:00Z", "Stat class dibedakan", "Tiap class sekarang punya HP, stamina, kecepatan, dan suara langkah sendiri.", "Class stats split", "Every class now has its own health, stamina, speed and footstep sounds."],
  ["2026-09-28T02:59:00Z", "Boss Jaeger dirombak", "Pertarungannya dibuat ulang, lengkap dengan suara berbahasa Jerman.", "Jaeger boss rework", "The fight was remade, complete with German voice lines."],
  ["2026-09-26T04:31:00Z", "Bonus class dirombak", "Semua class mendapat bonus baru, dan skill tree-nya jadi lebih murah.", "Class bonus rework", "Every class got new bonuses, and skill trees became cheaper.", {
    id: ["Bonus: sembilan class diperbarui, termasuk The Decayed dan Infiltrator", "Skill node: biayanya turun banyak", "Revive: kamu bangkit di tempat jatuh, bukan di ruangan awal", "Console: sekarang bisa memasang bayonet"],
    en: ["Bonuses: nine classes updated, including The Decayed and Infiltrator", "Skill nodes: much cheaper", "Revives: you get up where you fell, not in the first room", "Console: can now attach bayonets"] }],
  ["2026-09-25T23:00:00Z", "Zona The Deep", "Zona yang sepenuhnya baru.", "The Deep zone", "An entirely new zone.", {
    id: ["The Deep: nama zona barunya", "Musuh: jenis baru dan boss baru", "Hadiah: rebut senjata mereka"],
    en: ["The Deep: the name of the new zone", "Enemies: new ones, plus new bosses", "Rewards: claim their weapons"] }],
  ["2026-09-13T22:29:00Z", "Run panjang tanpa lag", "Tiap 5 bunker sekarang ada Turn Bunker yang berbelok ke kanan, jadi map tidak lagi menjauh terus.", "Long runs without lag", "Every 5 bunkers there is now a Turn Bunker that bends right, so the map no longer stretches out forever."],
  ["2026-09-12T05:52:00Z", "Tutorial baru", "Tutorialnya dibuat ulang. Ketik /tutorial di lobby untuk mengulangnya.", "New tutorial", "The tutorial was remade. Type /tutorial in the lobby to replay it."],
  ["2026-09-08T04:01:00Z", "Division Wars", "Tiga Division diadu tiap musim, dan bisa menyabotase misi lawannya.", "Division Wars", "Three Divisions face off each season, and can sabotage each other's missions."],
  ["2026-09-05T00:00:00Z", "The Final Push", "Faction hadir lengkap dengan quest dan outpost-nya, bersama tiga Warbond baru.", "The Final Push", "Factions arrived with quests and outposts of their own, along with three new Warbonds.", {
    id: ["Faction: The Fourth Coalition, The Oathkeepers, dan The Nomads, lengkap dengan NPC dan quest", "Warbond Ordem Independance: untuk merayakan kemerdekaan Brasil", "Warbond The Savior dan The High Priest: dari reputation maksimal", "Outpost: markas faction di area terbuka", "Saferoom: jauh lebih lancar, sesudah penyebab lag-nya ketemu"],
    en: ["Factions: The Fourth Coalition, The Oathkeepers and The Nomads, with NPCs and quests", "Ordem Independance Warbond: made for Brazil's Independence Day", "The Savior and The High Priest Warbonds: from maxed out reputation", "Outposts: faction bases in open areas", "Saferooms: much smoother, once the cause of the lag was found"] }],
  ["2026-08-28T23:00:00Z", "Into the Deep", "Turun ke Mines yang gelap, tempat musuhnya berubah karena tidak kena matahari.", "Into the Deep", "Down into the dark Mines, where enemies have changed without the sun.", {
    id: ["Mines: area baru dengan boss di terowongan tergelapnya", "Warbond The Yanks: seragam dan BAR rifle", "Warbond The Trench Diggers: alat peledak dan lampu untuk terowongan", "The New Order: menyerbu acak dengan Tank, Soldier, dan Zeppelin", "Senjata: sistem tembak dan crosshair dirombak", "Inventory: tampilan baru"],
    en: ["Mines: a new area with a boss in its darkest tunnel", "The Yanks Warbond: a uniform and the BAR rifle", "The Trench Diggers Warbond: explosive tools and a light for the tunnels", "The New Order: random raids with Tanks, Soldiers and Zeppelins", "Guns: the gun system and crosshairs were overhauled", "Inventory: a new look"] }],
  ["2026-08-31T10:31:00Z", "Lobby baru", "Semua menu lobby dibuat ulang, dan Major Order tampil sebagai koran.", "New lobby", "Every lobby menu was remade, and the Major Order is now a newspaper."],
  ["2026-08-24T05:00:00Z", "Lost Pages", "Halaman cerita yang tersebar di parit, untuk dikumpulkan.", "Lost Pages", "Lore pages scattered across the trenches to collect."],
  ["2026-08-23T08:04:00Z", "Perbaikan besar dan Classic Defense", "Puluhan bug dibereskan, dan mode bertahan yang lama kembali.", "Big fixes and Classic Defense", "Dozens of bugs were fixed, and the original defense mode came back."],
  ["2026-08-21T23:00:00Z", "The Raid", "Mode bertahan mendapat tiga mode baru dan lobby 15 pemain.", "The Raid", "The Defense mode got three new modes and 15 player lobbies.", {
    id: ["Infection Mode: PvPvE", "Raiders: PvPvE", "Defend the Point: PvE", "Lainnya: 2 Warbond dan 3 senjata baru"],
    en: ["Infection Mode: PvPvE", "Raiders: PvPvE", "Defend the Point: PvE", "Also: 2 new Warbonds and 3 new guns"] }],
  ["2026-08-17T04:00:00Z", "Perbaikan Commissar dan Jaeger", "Kedua boss tidak lagi tembus lantai. Slider Gamma juga ditambahkan.", "Commissar and Jaeger fixes", "Both bosses stopped falling through the floor. A Gamma slider was added too."],
  ["2026-08-15T15:52:00Z", "Skyfall", "Boss Jaeger dan perluasan sistem Division.", "Skyfall", "The Jaeger boss and a bigger Division system.", {
    id: ["Boss: Jaeger", "Warbond: Entombed In Steel dan The Syndicate", "Division: Garrison penuh dan sumbangan lewat War Table"],
    en: ["Boss: the Jaeger", "Warbonds: Entombed In Steel and The Syndicate", "Divisions: a full Garrison and War Table contributions"] }],
  ["2026-08-11T05:30:00Z", "Fraud Watch", "Boss Commissar Cerebus dibuat jauh lebih pintar.", "Fraud Watch", "Commissar Cerebus became a much smarter boss.", {
    id: ["Serangan: heavy attack baru dengan damage area", "Gerakan: dorongan area, menghindar, dan pathfinding baru", "Drop: peluang 2% mendapat Commissar Mask"],
    en: ["Attacks: new heavy attacks with area damage", "Movement: area pushback, dodging and new pathfinding", "Drop: a 2% chance at his Commissar Mask"] }],
  ["2026-08-10T04:30:00Z", "Weather Report!", "Sembilan jenis cuaca dan sekitar 20 random event baru. Musiknya juga bisa dimatikan.", "Weather Report!", "Nine kinds of weather and around 20 new random events. The music can be turned off too."],
  ["2026-08-04T03:00:00Z", "Modifiers!", "Modifier yang bisa dipilih untuk mengubah cara bermain. Makin sulit, makin besar hadiahnya.", "Modifiers!", "Modifiers you can pick to change how a run plays, with rewards for higher challenges."],
  ["2026-08-01T15:00:00Z", "Enter the Zone (BETA 2.0.0)", "Tiga area baru, boss baru, dan Campaign Map menggantikan sistem vote.", "Enter the Zone (BETA 2.0.0)", "Three new areas, a new boss, and a Campaign Map instead of the old vote.", {
    id: ["The Railway: rel bawah tanah penuh jebakan tripwire", "The Keep: benteng The New Order, tempat Commissar Cerebus", "Rothenberg Village: desa terinfeksi yang dibuka lewat misi The Payload", "Campaign Map: pilih jalurmu, dan semuanya bertemu di stage 5", "The New Order: Brutes dengan senjata melee dan Enforcers berbaju tebal", "Cerita: 20 halaman jurnal untuk ditemukan"],
    en: ["The Railway: underground tracks full of tripwires", "The Keep: the New Order's fort, home of Commissar Cerebus", "Rothenberg Village: an infected village, opened through The Payload", "Campaign Map: pick your path, and they all meet at stage 5", "The New Order: Brutes with melee weapons and armored Enforcers", "Story: 20 journal entries to find"] }],
  ["2026-07-27T05:05:00Z", "Dead Man's Hand dirombak", "Kartunya mendapat kemampuan baru yang bisa dipakai.", "Dead Man's Hand overhaul", "The cards got new abilities to use."],
  ["2026-07-26T07:30:00Z", "Big Bertha Escalation", "Big Bertha sekarang bisa direbut, bukan cuma dihancurkan.", "Big Bertha Escalation", "Big Bertha can now be seized instead of only destroyed.", {
    id: ["Radio Terminal: diretas untuk mengambil alih meriamnya", "Hadiah perang: 1.000 region point untuk tiap meriam yang direbut", "Hellfire: serangan artileri kawan sesudah berhasil", "Musuh: datang bergelombang selama perebutan"],
    en: ["Radio Terminals: hack them to take over the cannon", "War effort: 1,000 region points per cannon seized", "Hellfire: friendly artillery strikes once you succeed", "Enemies: attack in waves during the capture"] }],
  ["2026-07-22T16:00:00Z", "The Class Update", "Tiap class mendapat skill tree penuh dan kemampuannya sendiri.", "The Class Update", "Every class got a full skill tree and its own abilities.", {
    id: ["Skill tree: satu untuk tiap class", "Skill point: didapat dari menyelesaikan tantangan", "Kosmetik: yang tembus badan sudah diperbaiki"],
    en: ["Skill trees: one for every class", "Skill points: earned by completing challenges", "Cosmetics: clipping issues were fixed"] }],
  ["2026-07-20T22:00:00Z", "Cosmetics Update!", "Dua Warbond, empat senjata, dan banyak kosmetik baru.", "Cosmetics Update!", "Two Warbonds, four firearms and plenty of cosmetics."],
  ["2026-07-17T04:00:00Z", "Bayaran dirombak", "Medals dan Dog Tags sekarang dikalikan menurut tingkat kesulitan, yang dipilih sejak di lobby.", "Pay overhaul", "Medals and Dog Tags now scale with the difficulty, which is chosen in the lobby."],
  ["2026-07-15T22:50:00Z", "Tingkat kesulitan (BETA 1.1.6)", "Misi serangan mendapat pilihan tingkat kesulitan. Lieutenant yang paling berat.", "Difficulty levels (BETA 1.1.6)", "Offensive missions got difficulty levels, with Lieutenant as the hardest."],
  ["2026-07-12T03:30:00Z", "Defend Our Country (BETA 1.1.4)", "Tiga misi utama pertama, satu untuk tiap kota.", "Defend Our Country (BETA 1.1.4)", "The first three key missions, one for each city.", {
    id: ["Misi: Big Bertha, Heavy Emissary, dan Capture The Flag", "Letaknya: di ruangan ke-10, sesudah saferoom kesembilan", "Hadiah: Lewis Gun untuk yang menyelesaikannya"],
    en: ["Missions: Big Bertha, the Heavy Emissary and Capture The Flag", "Where: in the 10th room, after the ninth saferoom", "Reward: the Lewis Gun for completing them"] }],
  ["2026-07-10T03:30:00Z", "Enemy AI (BETA 1.1.2)", "Musuh jadi jauh lebih pintar dan lebih sulit.", "Enemy AI (BETA 1.1.2)", "Enemies became much smarter and harder.", {
    id: ["The New Order: berlindung saat reload, menghindar, dan memanggil regunya", "Mutated: berburu berkelompok, dan Shrieker membangunkan musuh di sekitarnya", "Mimic: menyamar jadi tentara kita", "Api: flare gun dan sumber api membuat mutated mundur"],
    en: ["The New Order: take cover to reload, dodge, and alert their squad", "Mutated: hunt in packs, and Shriekers alert everything nearby", "Mimics: disguise themselves as our own soldiers", "Fire: the flare gun and other fire sources scare mutated away"] }],
  ["2026-07-09T03:54:00Z", "Rank Progression (BETA 1.1.1)", "Naik level sekarang memberi Medals dan crate, dan prestige dibuka.", "Rank Progression (BETA 1.1.1)", "Levelling up now gives Medals and crates, and prestige opened."],
  ["2026-07-07T20:09:00Z", "The Division Update (BETA 1.0.9)", "Pemain bisa membentuk Division sendiri mulai level 10.", "The Division Update (BETA 1.0.9)", "Players can form their own Division from level 10.", {
    id: ["Division: nama, lambang, dan deskripsi buatan sendiri", "Anggota: sampai 100 orang", "Level: naik dari rank anggota dan misi yang dimenangkan"],
    en: ["Divisions: a name, emblem and description of your own", "Members: up to 100", "Levels: raised by member ranks and missions won"] }],
  ["2026-07-07T06:02:00Z", "Lewis Gun dan berat senjata (BETA 1.0.8)", "Senjata berat memperlambat gerakmu, dan ammo bisa dibeli di sebagian saferoom.", "The Lewis Gun and weapon weight (BETA 1.0.8)", "Heavy weapons slow you down, and some saferooms sell ammo."],
  ["2026-07-06T01:44:00Z", "Escalation of Steel, Phase 1 (BETA 1.0.6)", "Dua area baru dan Major Objective pertama.", "Escalation of Steel, Phase 1 (BETA 1.0.6)", "Two new areas and the first Major Objective.", {
    id: ["The Blockhouse: markas The New Order yang diperkuat", "The Buried Line: bunker terinfeksi jauh di bawah tanah, jadi bawa trench lighter", "Over the Top: Major Objective pertama, di No Mans Land", "Rute: regu memilih sendiri area berikutnya"],
    en: ["The Blockhouse: fortified New Order holdouts", "The Buried Line: infested bunkers deep underground, so bring a trench lighter", "Over the Top: the first Major Objective, in No Mans Land", "Route: squads choose the next area themselves"] }],
  ["2026-07-05T16:44:00Z", "Dukungan console (BETA 1.0.4)", "Console didukung penuh, dan Dead Man's Hand dibatasi 5 kartu.", "Console support (BETA 1.0.4)", "Full console support, and Dead Man's Hand capped at 5 cards."],
  ["2026-07-04T02:21:00Z", "BETA 1.0.0", "Gamenya dibuka untuk umum.", "BETA 1.0.0", "The game was released."],
];

// Kode yang dibagikan di #codes pada hari update itu (worker/src/riwayat-trench.mjs).
const KODE = {
  "2026-12-24T00:00:00Z": ["ATRIBUTETOTHEWEST", "VERFALLAGAIN"],
  "2026-12-22T15:00:00Z": ["VERFALLOPENTEST"],
  "2026-08-23T08:04:00Z": ["HIDDENCODELOLUFOUNDME"],
  "2026-08-21T23:00:00Z": ["4MVISITS", "DEFENSEWEEKENDBASH"],
  "2026-07-27T05:05:00Z": ["DMH1AMTESTING"],
  "2026-12-19T00:00:00Z": ["SANTASNICELIST", "DONTOPENTOOSOON", "MEDALSFORCHRISTMAS", "NOTREALLYAWRAPPEDGIFT"],
  "2026-12-05T00:00:00Z": ["BUGFIXER", "ROADTOMEDALS", "COSMETICALKINGDOM", "OPERANDUSRELEASE", "DEADWESTISINTRENCHDECAYSUNIVERSE"],
  "2026-11-21T00:00:00Z": ["THANKSGIVINGBOUNTY", "THANKSGIVINGFEAST", "THANKSGIVINGRAFFLE", "THANKSGIVINGDANCE", "THANKSGIVINGMANIFEST", "CODEWORKYPRIVATEPROPERTEH"],
  "2026-11-14T00:00:00Z": ["LIVEANDLETLIVE", "10MVISITS", "QOLFINALLYUPDATE", "20KENLISTEES", "BOSSTOKENHEADSTART"],
  "2026-10-30T23:00:00Z": ["PUMPKINPLEASE", "TARTARUSTARTARSAUCE", "REGARDINGREGALIA", "HEAVYMEDAL", "OKAYONEMORECODE"],
  "2026-10-23T23:00:00Z": ["INFODOC1500", "REGALIAYESPLEASE", "CHARMSOHMY", "COSMETICSNEW", "GIVEMEMYHAND", "WHATISMYFUTURE", "LETSGETTHISPARTYSTARTED", "FINALMEDALCODE"],
  "2026-10-14T04:21:00Z": ["INTELFACTOR"],
  "2026-10-12T03:13:00Z": ["THECODEXBADGE"],
  "2026-09-25T23:00:00Z": ["INTOTHEDEEP", "BELLSARECHIMING"],
  "2026-09-05T00:00:00Z": ["FINALPUSHUPDATE", "BRAZILINDEP"],
  "2026-08-28T23:00:00Z": ["FREECOLUMBIAWARBONDCEF"],
  "2026-07-12T03:30:00Z": ["MajorObjectives"],
  "2026-07-05T16:44:00Z": ["BetaT3st3r", "EarlySupporterTimeAddUp", "100MedalsForFree", "MajorDefenseBackUp"],
  "2026-07-04T02:21:00Z": ["MeleeCrateFreebie1", "CosmeticCrateTryMeOut", "FirearmsMoreLikeArmFire"],
};

export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: { id: "Class, Boss & Vostokoslavia", en: "Classes, Bosses & Vostokoslavia" },
    update: {
      id: "Semua update TRENCH: DECAY sejak BETA Juli 2026: Road to Vostokoslavia, Home by Spring, Hold the Line, The Deep, dan event Natalnya, beserta kodenya.",
      en: "Every TRENCH: DECAY update since the July 2026 BETA: Road to Vostokoslavia, Home by Spring, Hold the Line, The Deep and the Christmas event, with the codes.",
    },
    panduan: {
      id: "Tips Road to Vostokoslavia, stat tiap class, armor dan Pierce, semua boss, hadiah Tartarus, dan area campaign.",
      en: "Road to Vostokoslavia tips, class stats, armor and Pierce, every boss, Tartarus rewards and campaign areas.",
    },
  },
  diperbarui: "2026-12-24T05:18:00Z",
  ringkas: {
    id: "TRENCH: DECAY adalah squad PvE roguelite shooter di Roblox dari studio rook. Tiap permainan membawamu lewat campaign yang berbeda dan ikut mengisi peta dunia yang dipakai semua pemain. Gamenya dibuat Juli 2026, masih BETA, dan sudah dikunjungi 12,9 juta kali. Kodenya kebanyakan memberi Medals dan crate.",
    en: "TRENCH: DECAY is a squad PvE roguelite shooter on Roblox by studio rook. Every playthrough takes you through a different campaign and adds to a world map all players share. It was created in July 2026, is still in BETA, and has passed 12.9 million visits. Most of its codes give Medals and crates.",
  },
  mendatang: [
    {
      sampai: "2026-12-26T08:00:00Z",
      id: ["Kalahkan Krampus tepat di hari Natal", "Ada badge khusus bernama Krampus on Christmas Day untuk yang mengalahkannya di Christmas Crash pada 25 Desember. Developer tidak menyebut zona waktunya."],
      en: ["Beat Krampus on Christmas Day itself", "A special badge called Krampus on Christmas Day goes to players who defeat him in Christmas Crash on 25 December. The developer does not name a time zone."],
    },
    {
      sampai: "2027-01-01T21:43:00Z",
      id: ["Event Natal sampai 2 Januari, 04.43 WIB", "Itu jam berakhirnya event di halaman Roblox resminya, dengan mode Christmas Crash dan Christmas Pass 20 tier."],
      en: ["The Christmas event runs until 1 January, 21:43 UTC", "That is when the event ends on its official Roblox page. It includes the Christmas Crash mode and a 20 tier Christmas Pass."],
    },
    {
      sampai: "2027-01-02T02:00:00Z",
      id: ["The New Order, 2 Januari 07.00 WIB", "Update besar berikutnya sudah dijadwalkan. Developer cuma menulis bahwa mereka akan kembali."],
      en: ["The New Order, 2 January 00:00 UTC", "The next major update is already scheduled. All the developer says is that they shall return."],
    },
  ],
  ejaan: [
    { kode: "ATRIBUTETOTHEWEST", id: "A, TRIBUTE, TO, THE, dan WEST disambung, jadi cuma satu huruf T sesudah A", en: "A, TRIBUTE, TO, THE and WEST joined together, so only one T after the A" },
    { kode: "SANTASNICELIST", id: "SANTAS, NICE, dan LIST disambung, tanpa apostrof", en: "SANTAS, NICE and LIST joined together, no apostrophe" },
    { kode: "DONTOPENTOOSOON", id: "DONT tanpa apostrof, dan TOO dengan dua huruf O", en: "DONT without an apostrophe, and TOO with a double O" },
    { kode: "NOTREALLYAWRAPPEDGIFT", id: "ada huruf A di antara REALLY dan WRAPPED", en: "there is an A between REALLY and WRAPPED" },
    { kode: "DEADWESTISINTRENCHDECAYSUNIVERSE", id: "enam kata disambung tanpa tanda baca, paling aman disalin", en: "six words joined with no punctuation, so it is safest to copy it" },
    { kode: "CODEWORKYPRIVATEPROPERTEH", id: "ujungnya PROPERTEH, bukan PROPERTY", en: "it ends in PROPERTEH, not PROPERTY" },
  ],
  ditolak: {
    id: "Penyebab tersering: kamu belum react di Discord. Masuk ke server resminya, buka channel #codes, lalu tekan reaction di pengumuman kodenya. Bot Appy mencocokkan username-mu, dan baru sesudah itu kodenya bisa dipakai lewat tombol CODES di kanan atas layar menu. CODEWORKYPRIVATEPROPERTEH dan THANKFULRUSSIANTURKEY juga meminta kamu mendaftar ke 2 event gamenya di Roblox.",
    en: "The most common reason: you have not reacted on Discord yet. Join the official server, open the #codes channel and press the reaction on the post with your code. The Appy bot matches your username, and only then does the code work through the CODES button at the top right of the menu screen. CODEWORKYPRIVATEPROPERTEH and THANKFULRUSSIANTURKEY also ask you to sign up for 2 of the game's Roblox events.",
  },
  angka: [
    {
      judul: t("Tips Road to Vostokoslavia", "Road to Vostokoslavia tips"),
      ket: t("Dari catatan developer, 11 Desember 2026.", "From the developer's notes, 11 December 2026."),
      baris: [
        { nama: t("Sewa penembak", "Hire gunners"), id: "Ada di penjual konvoi, 100 Dog Tags kalau sendirian atau 150 kalau beregu. Mereka mengisi senapan kereta yang kosong.", en: "Sold by the convoy seller for 100 Dog Tags solo or 150 in a group. They man any free gun on the train." },
        { nama: t("Tahan keretanya", "Hold the train"), id: "Bicara dengan masinis sesudah satu level bersih, dan kereta menunggu 5 menit supaya kamu bisa menjelajah.", en: "Talk to the driver after clearing a level and the train waits 5 minutes while you explore." },
        { nama: t("Angkut rongsokan", "Haul junk"), id: "Karungmu muat 6 rongsokan kecil. GRIND ALL di saferoom menggiling semuanya sekaligus.", en: "Your sack holds up to 6 small junk. GRIND ALL at the saferoom grinds everything at once." },
        { nama: t("Lawan kendaraan", "Fighting vehicles"), id: "Pakai senapan anti-tank. Tankgewehr dan Experimental PTR 12.7mm memberi damage 2x ke kendaraan, dan pelurunya menghancurkan barikade.", en: "Use anti-tank rifles. The Tankgewehr and the Experimental PTR 12.7mm deal 2x damage to vehicles, and their rounds break barricades." },
        { nama: t("Cari seragam", "Find uniforms"), id: "Seragam dan topi berkilau kalau kamu dekat. Pedagang di hideout memberi tahu tempat seragam faction-nya.", en: "Uniforms and hats glint when you are close. Hideout traders tell you where their faction's uniforms turn up." },
        { nama: t("Main sendirian", "Playing solo"), id: "Musuhnya kira-kira separuh, dan 70% kalau berdua.", en: "You face about half the enemies, or 70% as a duo." },
        { nama: t("XP tiap hangar", "XP per hangar"), id: "125 sampai 200, atau 250 sampai 400 di Lieutenant.", en: "125 to 200, or 250 to 400 on Lieutenant." },
      ],
    },
    {
      judul: t("Boss di Road to Vostokoslavia", "Bosses on the Road to Vostokoslavia"),
      ket: t(`Urut dari yang paling banyak dikalahkan, ${TANGGAL.id}. Kamu naik Armored Train, Heavy Tanker, atau Farben Automobile, dan harus menjaganya sepanjang jalan.`, `Ordered by how many players have beaten them, ${TANGGAL.en}. You ride the Armored Train, Heavy Tanker or Farben Automobile and have to defend it along the way.`),
      baris: baris(VOSTOK_BOSS, "Dikalahkan", "Beaten by"),
    },
    {
      judul: t("Stat dan bonus tiap class", "Stats and bonuses of every class"),
      ket: t("Dari tabel dan catatan patch developer, akhir September 2026. Enlisted dan Engineer ditulis menurut rombakan terbarunya.", "From the developer's table and patch notes, late September 2026. Enlisted and Engineer follow their latest rework."),
      baris: CLASS.map(([nama, hp, st, sp, en, id]) => ({ nama, id: `HP ${hp}, stamina ${st}, sprint ${sp.toLocaleString("id-ID")}. ${id}`, en: `${hp} HP, ${st} stamina, ${sp} sprint. ${en}` })),
    },
    {
      judul: t("Efek senjata khusus class", "What each class weapon does"),
      ket: t("Dari update 30 Oktober 2026.", "From the 30 October 2026 update."),
      baris: SENJATA_CLASS.map(([nama, en, id]) => ({ nama, id, en })),
    },
    {
      judul: t("Armor musuh dan Pierce senjatamu", "Enemy armor and your weapon's Pierce"),
      ket: t("Pierce dibandingkan dengan armor musuh. Dari catatan developer, 24 Oktober 2026.", "Pierce is compared with the enemy's armor. From the developer's notes, 24 October 2026."),
      baris: [
        { nama: t("Pierce sama dengan armor", "Pierce equals armor"), id: "Damage 80%.", en: "80% damage." },
        { nama: t("Pierce di bawah armor", "Pierce below armor"), id: "Damage tinggal 25%, atau 45% ke kendaraan.", en: "Only 25% damage, or 45% against vehicles." },
        { nama: t("Bagian tanpa armor", "Unarmored parts"), id: "Kepala, tangan, dan kaki yang tidak berlapis selalu kena damage penuh, jadi bidik ke sana.", en: "Heads, arms and legs without armor always take full damage, so aim there." },
        { nama: "Pierce 5", id: "Deadeye Rifle. Damage penuh ke musuh berat seperti Jaeger dan Zeppelin.", en: "The Deadeye Rifle. Full damage to heavy enemies such as the Jaeger and Zeppelins." },
        { nama: "Pierce 4", id: "Chauchat, Lewis Gun, M1918 BAR, Huot Huntermarch, Behemoth LMG, Musket, dan Siege Grenade Launcher. Damage penuh ke musuh sedang.", en: "Chauchat, Lewis Gun, M1918 BAR, Huot Huntermarch, Behemoth LMG, Musket and Siege Grenade Launcher. Full damage to medium enemies." },
        { nama: "Pierce 3", id: "Demolisher, Trench Shotgun, Benediction, Coach Gun, Breaker, dan Blight Thrower. Damage 80% ke musuh sedang.", en: "Demolisher, Trench Shotgun, Benediction, Coach Gun, Breaker and Blight Thrower. 80% damage to medium enemies." },
      ],
    },
    {
      judul: t("Bergerak tanpa ketahuan", "Staying unseen"),
      ket: t("Sesudah AI musuh dirombak, 10 November 2026.", "After the enemy AI rework, 10 November 2026."),
      baris: [
        { nama: t("Tanda ? dan !", "The ? and ! markers"), id: "Tanda tanya berarti mereka curiga, tanda seru berarti kamu ketahuan. Panah di tepi layar menunjuk yang di luar pandangan.", en: "A question mark means they are suspicious, an exclamation mark means you are spotted. Arrows at the edge point to those off screen." },
        { nama: t("Kill diam-diam", "Quiet kills"), id: "Membunuh tentara yang belum melihatmu tidak membangunkan yang lain, dan memberi hadiah UNSEEN KILL.", en: "Killing a soldier who never saw you stays quiet and earns an UNSEEN KILL reward." },
        { nama: t("Suar alarm", "Alarm flares"), id: "Tentara bisa lari menyalakan suar untuk memanggil bantuan, jadi tembak yang berlari duluan.", en: "Soldiers can run to fire a flare for reinforcements, so shoot the runner first." },
        { nama: t("Regu musuh", "Enemy squads"), id: "Mereka bergerak dengan peran: leader, pointman, flanker, machine gunner, sniper, dan medic.", en: "They move with roles: leader, pointman, flanker, machine gunner, sniper and medic." },
      ],
    },
    {
      judul: t("Efek elemen", "Elemental effects"),
      ket: t("Ikon di atas musuh menunjukkan efek yang sedang aktif. Dari update 30 Oktober 2026.", "Icons over enemies show which effects are on them. From the 30 October 2026 update."),
      baris: [
        { nama: "Fire", id: "Musuh terbakar dan berguling di tanah.", en: "Enemies burn and roll on the ground." },
        { nama: "Shock", id: "Musuh terkejut dan terjatuh.", en: "Enemies are stunned and ragdolled." },
        { nama: "Poison", id: "Musuh yang mati meninggalkan awan gas yang meracuni musuh di dekatnya.", en: "Enemies leave a gas cloud when they die that poisons others nearby." },
        { nama: "Bleed", id: "HP musuh terkikis sedikit demi sedikit. Barbed wire juga memberi efek ini.", en: "Slowly chips away enemy health. Barbed wire causes it too." },
      ],
    },
    {
      judul: t("Area Campaign dan bahayanya", "Campaign areas and their dangers"),
      ket: t("The Ironworks dan Rothenberg Village sudah dihapus pada 3 Desember 2026, jadi abaikan panduan lama yang menyebutnya.", "The Ironworks and Rothenberg Village were removed on 3 December 2026, so ignore older guides that mention them."),
      baris: [
        { nama: "The Keep", id: "Lewat The Blockhouse. Di sinilah Commissar Cerebus.", en: "Through The Blockhouse. This is where Commissar Cerebus is." },
        { nama: "The Cathedral, The Catacombs", id: "Sesudahnya selalu ada boss The Hallowed.", en: "Always followed by The Hallowed, a boss." },
        { nama: "The Trainstation", id: "Kereta melaju di jalurnya sesudah lonceng berbunyi dan lampu merah menyala.", en: "Trains ram down the lanes after a bell and a red lamp." },
        { nama: "The Battery", id: "Kapal menembaki tembok, dan U-Boat menembakkan misil.", en: "Gunboats shell the wall-walk and U-Boats fire missiles." },
        { nama: "The Buried Line", id: "Dead Zone yang gelap, jadi bawa trench lighter.", en: "A dark Dead Zone, so bring a trench lighter." },
        { nama: "The Mines", id: "Tempat The Blinded, di terowongan tergelapnya.", en: "Home of The Blinded, in its darkest tunnel." },
        { nama: "The Dockyards, The Deep", id: "Zona yang datang September 2026.", en: "Zones that arrived in September 2026." },
      ],
    },
    {
      judul: t("Cara merebut Big Bertha", "How to seize Big Bertha"),
      ket: t("Merebutnya menyumbang jauh lebih banyak untuk perang daripada menghancurkannya. Dari catatan developer, 26 Juli 2026.", "Seizing it helps the war effort far more than destroying it. From the developer's notes, 26 July 2026."),
      baris: [
        { nama: t("1. Buka terminalnya", "1. Unlock the terminal"), id: "Satu pemain menebak 6 input panah atau D-pad. Salah satu saja mengulang inputmu, tapi kodenya tetap sama, jadi ingat yang sudah benar.", en: "One player works out 6 arrow or D-pad inputs. One mistake resets your inputs but not the code, so remember what was right." },
        { nama: t("2. Nyalakan 6 Activator Terminal", "2. Start 6 Activator Terminals"), id: "Pemain di terminal membacakan urutannya, dan regunya menyalakan satu per satu.", en: "The player at the terminal calls out the order, and the squad switches them on one by one." },
        { nama: t("3. Pilih target dan tembak", "3. Pick a target and fire"), id: "Kembali ke terminal utama untuk mengganti target dan menembakkan meriamnya. Sesudah itu artileri kawan ikut membantumu.", en: "Go back to the main terminal, change its targets and fire the cannon. Friendly artillery then starts helping you." },
      ],
    },
    {
      judul: t("Aturan Dog Tags dan Medals", "How Dog Tags and Medals work"),
      ket: t("Dari Field Pay Manual di dalam game, 17 Juli 2026. Jumlah bayarannya sudah beberapa kali diubah, jadi yang ditulis cuma aturannya.", "From the in-game Field Pay Manual, 17 July 2026. The amounts have changed several times since, so only the rules are listed."),
      baris: [
        { nama: "Dog Tags", id: "Didapat dari kill, tumpukan, crate, dan bunker yang di-seal. Dipakai di tengah run untuk membeli senjata dan ammo.", en: "Earned from kills, piles, crates and sealed bunkers. Spend them mid-run on weapons and ammo." },
        { nama: "Medals", id: "Disimpan selama run, dan baru dibayar kalau kamu extract hidup-hidup. Dipakai di lobby untuk Armoury, kosmetik, dan crate.", en: "Banked during the run and only paid if you extract alive. Spend them in the lobby on the Armoury, cosmetics and crates." },
        { nama: t("Extract atau lanjut", "Extract or push on"), id: "Dipilih sendiri oleh tiap pemain sesudah bunker di-seal. Mati berarti Medals yang disimpan hangus.", en: "Each player decides after a bunker is sealed. Dying means the banked Medals are lost." },
      ],
    },
    {
      judul: t("Boss dan yang sudah mengalahkannya", "Every boss and who has beaten it"),
      ket: t(`Jumlah pemain yang sudah mengalahkan boss itu 10 kali, dari badge resminya pada ${TANGGAL.id}. Yang tanpa angka belum punya badge. Boss Tartarus dan Vostokoslavia ada di tabel sendiri.`, `Players who have beaten each boss 10 times, from the official badges on ${TANGGAL.en}. Those without a number have no badge yet. The Tartarus and Vostokoslavia bosses have their own tables.`),
      baris: baris(BOSS, "Dikalahkan 10 kali oleh", "Beaten 10 times by"),
    },
    {
      judul: t("Sejauh apa pemain sampai di Road to Vostokoslavia", "How far players get on the Road to Vostokoslavia"),
      ket: t(`Dari badge resminya, ${TANGGAL.id}.`, `From the official badges, ${TANGGAL.en}.`),
      baris: baris([
        [t("Hangar pertama", "First hangar"), 14460],
        ["Chapter 1", 6254],
        [t("Chapter 5 dalam satu run", "Chapter 5 in one run"), 120],
        [t("Chapter 10 dalam satu run", "Chapter 10 in one run"), 22],
        [t("Seragam atau topi tersembunyi", "A folded uniform or hidden hat"), 4540, "Dicari di sepanjang jalan.", "Look for them along the road."],
        [t("10 seragam atau topi", "10 uniforms or hats"), 1234],
      ], "Dicapai", "Reached by"),
    },
    {
      judul: t("Lima floor Tartarus", "The five floors of Tartarus"),
      ket: t(`Hadiahnya dari catatan developer, 31 Oktober 2026. Jumlah pemainnya per ${TANGGAL.id}.`, `Rewards are from the developer's notes, 31 October 2026. Player counts are from ${TANGGAL.en}.`),
      baris: baris(TARTARUS, "Diselesaikan", "Cleared by"),
    },
    {
      judul: t("Misi cerita: Railway, Battery, Cathedral", "Story missions: Railway, Battery, Cathedral"),
      ket: t("Developer menutup misi ini untuk perbaikan pada 3 Desember 2026. Verfall Cathedral dibuka lagi di update 24 Desember dengan map yang dibuat ulang, sedangkan dua lainnya belum diumumkan. Angkanya jumlah pemain yang punya badge-nya.", "The developer closed these missions for repairs on 3 December 2026. Verfall Cathedral reopened with the 24 December update on a rebuilt map, while the other two have not been announced. The numbers are players who own each badge."),
      baris: baris([
        [t("Menang di Cathedral", "Win the Cathedral"), 12896],
        [t("Menang di Railway", "Win the Railway"), 10805],
        [t("Menang di Battery", "Win the Battery"), 10804],
        [t("Menang di ketiganya", "Win all three"), 4796],
        [t("Satu kali S rank", "One S rank"), 1225, "Butuh skor 94 ke atas, tanpa ada yang mati, dan semua ikut naik saat evakuasi.", "Needs a score of 94 or more, no deaths, and everyone aboard at the end."],
        [t("Ketiganya di tingkat Lieutenant", "All three on Lieutenant"), 302],
        [t("S rank di ketiganya", "An S rank on all three"), 113],
      ], "Dicapai", "Done by"),
    },
    {
      judul: t("Tantangan event Natal", "Christmas event challenges"),
      selesai: "2027-01-01T21:43:00Z",
      ket: t(`Semuanya dari badge Christmas Crash dan Christmas Pass, ${TANGGAL.id}.`, `All from the Christmas Crash and Christmas Pass badges, ${TANGGAL.en}.`),
      baris: baris([
        [t("Main Christmas Crash sekali", "Play Christmas Crash once"), 7675],
        [t("Kalahkan Krampus", "Defeat Krampus"), 2091],
        [t("4 miniboss Natal dalam satu run", "All 4 Christmas minibosses in one run"), 1999],
        [t("Kalahkan Krampus 5 kali", "Defeat Krampus 5 times"), 60],
        [t("Pecahkan teka-teki Natal", "Solve the Christmas riddle"), 31],
        [t("Buka 12 kado di bawah pohon", "Open all 12 gifts under the tree"), 25],
        [t("Selesaikan 20 tier Christmas Pass", "Finish all 20 Christmas Pass tiers"), 6],
        [t("Kumpulkan 6 Christmas Cores", "Collect all 6 Christmas Cores"), 0],
      ], "Dicapai", "Done by"),
    },
    {
      judul: t("Faction dan reputation", "Factions and reputation"),
      ket: t("Tiga faction yang reputation-nya bisa dinaikkan. The New Order adalah musuhnya.", "The three factions you can build reputation with. The New Order is the enemy."),
      baris: FACTION.map(([nama, seratus, penuh, hId, hEn]) => ({ nama, id: `${hId} 100 reputation dicapai ${jumlah(seratus, true)} pemain, maksimal ${jumlah(penuh, true)} pemain.`, en: `${hEn} 100 reputation reached by ${jumlah(seratus, false)} players, maxed out by ${jumlah(penuh, false)}.` })),
    },
    {
      judul: t("Level, prestige, dan class", "Levels, prestige and classes"),
      ket: t("Skill point didapat dengan memakai class-nya. Sesudah node terakhir skill tree, terbuka 23 subclass dengan senjata dan kemampuan sendiri.", "You earn skill points by playing a class. After the last node of its skill tree, 23 subclasses open up with weapons and abilities of their own."),
      baris: baris([
        [t("Punya 3 class", "Own 3 classes"), 36832],
        ["Level 50", 23546],
        [t("Satu skill tree selesai", "One skill tree completed"), 16516],
        ["Level 100", 7922],
        [t("Punya semua class yang tersedia", "Own every open class"), 6318],
        [t("Prestige, lalu level 100 lagi", "Prestige, then level 100 again"), 3716],
        [t("Prestige dua kali, lalu level 100 lagi", "Prestige twice, then level 100 again"), 2183],
        [t("3 skill tree selesai", "3 skill trees completed"), 1823],
      ], "Dicapai", "Reached by"),
    },
    {
      judul: t("Barang yang dicari di parit", "What to collect in the trenches"),
      ket: t(`Field page berisi cerita dunianya dan tersebar di parit. Jumlah pemainnya per ${TANGGAL.id}.`, `Field pages tell the story of the world and are scattered across the trenches. Player counts are from ${TANGGAL.en}.`),
      baris: baris([
        [t("Field page pertama", "Your first field page"), 56351],
        [t("5 part Pinfire", "All 5 Pinfire parts"), 6806, "Tersembunyi di balik teka-teki di tiga misi cerita. Hadiahnya Pinfire Sabre dan 3.000 Medals.", "Hidden behind puzzles across the three story missions. The reward is the Pinfire Sabre and 3,000 Medals."],
        [t("Semua senjata", "Every gun"), 1206],
        [t("Semua 22 field page", "All 22 field pages"), 497],
        [t("Semua collectible", "Every collectible"), 175],
      ], "Dicapai", "Done by"),
    },
    {
      judul: t("Semua jenis cuaca", "Every type of weather"),
      ket: t("Daftar resmi dari update Weather Report!, Agustus 2026. Modifier Natural Disaster Survival membuat cuacanya lebih sering berubah.", "The official list from the Weather Report! update, August 2026. The Natural Disaster Survival modifier raises the weather rate."),
      baris: [
        { nama: t("Tenang", "Calm"), id: "Clear Sky.", en: "Clear Sky." },
        { nama: t("Kabut", "Fog"), id: "Drifting Haze dan Heavy Fog.", en: "Drifting Haze and Heavy Fog." },
        { nama: t("Hujan", "Rain"), id: "Drizzle, Rain, dan Thunderstorm.", en: "Drizzle, Rain and Thunderstorm." },
        { nama: t("Debu dan abu", "Dust and ash"), id: "Dust, Ashfall, dan Emberfall.", en: "Dust, Ashfall and Emberfall." },
      ],
    },
    {
      judul: t("Badge yang paling jarang", "The rarest badges"),
      ket: t(`Dari 137 badge resminya, ${TANGGAL.id}. Badge event, juara mingguan, dan Vostokoslavia tidak dihitung.`, `Out of 137 official badges, ${TANGGAL.en}. Event, weekly winner and Vostokoslavia badges are left out.`),
      baris: baris(LANGKA, "Dimiliki", "Owned by"),
    },
  ],
  sumberUpdate: {
    url: "https://discord.gg/trenchdecay",
    id: ["Diringkas dari event resminya di Roblox dan #update-log di", "Discord resmi TRENCH: DECAY"],
    en: ["Summarised from its official Roblox events and #update-log in the", "official TRENCH: DECAY Discord"],
  },
  update: [...UPDATE].sort((a, b) => Date.parse(b[0]) - Date.parse(a[0])).map(([waktu, jId, iId, jEn, iEn, rincian, video]) => ({ waktu, kode: KODE[waktu] ?? [], ...(rincian ? { besar: true, rincian } : {}), ...(video ? { video } : {}), id: [jId, iId], en: [jEn, iEn] })),
  lain: [
    {
      soal: "kode",
      id: ["ATRIBUTETOTHEWEST membuka Warbond gratis", "Isinya outfit ikonik dari The Good, The Bad, and The Ugly, untuk mengenang Clint Eastwood. Kodenya dibagikan bersama VERFALLAGAIN di #codes pada 24 Desember. Tekan reaction api di postingan itu dulu, baru tukarkan kodenya."],
      en: ["ATRIBUTETOTHEWEST unlocks a free Warbond", "It holds the iconic outfit from The Good, The Bad, and The Ugly, in honor of Clint Eastwood. The code was shared together with VERFALLAGAIN in #codes on 23 December, UTC. Press the fire reaction on that post first, then redeem the code."],
    },
    {
      soal: "kode",
      id: ["Kode harian Natal cuma berlaku beberapa jam", "Kode hari pertama, FREEGIFTDAYONE dan STANDOUTAGAIN, habis dalam 10 jam. Keduanya memberi Medals dan jatah membuka kado di bawah pohon, jadi cek lagi setiap hari selama event Natal."],
      en: ["Daily Christmas codes only last a few hours", "The first day's codes, FREEGIFTDAYONE and STANDOUTAGAIN, ran out after 10 hours. Both gave Medals and extra gift opens under the tree, so check back every day during the Christmas event."],
    },
    {
      soal: "kode",
      id: ["Kode lama mungkin sudah mati", "Pada 21 November 2026 developer menulis bahwa kode lama sudah diarsipkan, tanpa menyebut yang mana. Situs lain masih mencatat banyak di antaranya sebagai aktif, jadi kami beri label CEK DULU. Mulailah dari kode Desember."],
      en: ["Older codes may be dead", "On 21 November 2026 the developer wrote that old codes had been archived, without naming them. Other sites still list many of them as active, so we mark those CHECK FIRST. Start with the December codes."],
    },
    {
      soal: "kode",
      id: ["Kode baru keluar bersama update", "Di #codes, kode biasanya muncul beberapa menit sebelum atau sesudah update besar dimulai. Update besar berikutnya, The New Order, dijadwalkan 2 Januari pukul 07.00 WIB."],
      en: ["New codes arrive with updates", "In #codes they usually appear within minutes of a big update. The next major one, The New Order, is scheduled for 2 January, 00:00 UTC."],
    },
    {
      soal: "kode",
      id: ["Aktif di Discord memberi kode pribadi", "Level 10 di server resminya memberi kode 50 Medals, level 20 memberi 70, dan level 30 memberi 90. Kodenya sekali pakai, jadi jangan dibagikan."],
      en: ["Being active on Discord earns a personal code", "Level 10 on the official server gives a code for 50 Medals, level 20 gives 70 and level 30 gives 90. They work only once, so do not share yours."],
    },
    {
      soal: "kode",
      id: ["Semuanya bisa didapat tanpa membayar", "Developer menulis bahwa semua senjata, gamepass, dan kosmetik bisa dibuka gratis. Kode yang memberi Medals mempercepatnya."],
      en: ["Everything can be unlocked for free", "The developer says all weapons, gamepasses and cosmetics are free-to-play unlockable. Codes that give Medals speed that up."],
    },
    {
      soal: "update",
      id: ["Update datang Sabtu pagi waktu Indonesia", "Sejak akhir Agustus 2026, hampir semuanya dijadwalkan Sabtu pukul 06.00 atau 07.00 WIB. Pengecualiannya Lost Pages, yang keluar hari Senin, dan update Natal yang dimajukan ke Kamis 24 Desember."],
      en: ["Updates arrive late on Friday, UTC", "Since late August 2026, almost every one has been scheduled for 23:00 UTC on Friday or 00:00 UTC on Saturday. The exceptions are Lost Pages, which came out on a Monday, and the Christmas week update, moved up to Thursday 24 December."],
    },
    {
      soal: "update",
      id: ["Flamethrower sudah hadir sejak 24 Desember", "Yang pertama bernama The Brazier. Developer menyebutnya flamethrower sungguhan pertama di gamenya, dan bisa dipakai di story maupun Campaign Mode."],
      en: ["Flamethrowers have been in the game since 24 December", "The first one is called The Brazier. The developer calls it the first real flamethrower weapon, and it works in both the story and Campaign Mode."],
    },
    {
      id: ["Nyalakan Aim Assist dan Auto Shoot kalau main di HP", "Keduanya ada di Preferences Menu, bersama FOV, Brightness, Sensitivity, dan Gamma. Daftar kontrolnya juga di menu itu."],
      en: ["Turn on Aim Assist and Auto Shoot on mobile", "Both are in the Preferences Menu, along with FOV, Brightness, Sensitivity and Gamma. The list of controls is there too."],
    },
    {
      id: ["Division butuh 1.000 Medals", "Membuat Division sendiri terbuka mulai level 10 dan harganya 1.000 Medals. Nama dan lambangnya permanen, jadi pikirkan dulu. Satu Division memuat sampai 100 orang."],
      en: ["A Division costs 1,000 Medals", "You can create one from level 10. Its name and emblem are permanent, so think them through. A Division holds up to 100 members."],
    },
    {
      id: ["Ketik /unstuck kalau tersangkut", "Perintah ini mengembalikanmu ke saferoom terakhir atau ke kereta. Ada juga di Settings, bagian Game."],
      en: ["Type /unstuck when you get stuck", "It takes you back to the last saferoom or to the train. It is also in Settings, under Game."],
    },
    {
      id: ["Naikkan grade senjatamu", "Senjata baru mulai dari grade Issued. Selesaikan trial tempurnya, lalu bayar Medals di Armoury untuk menaikkannya sampai Anointed. Senjata dari Warbond sudah Anointed sejak awal."],
      en: ["Raise your weapon's grade", "New weapons start at Issued. Complete their combat trials, then pay Medals at the Armoury to raise them up to Anointed. Warbond weapons come Anointed."],
    },
    {
      id: ["Dua modifier untuk yang cari tantangan", "The Grinder menggandakan jumlah dan HP musuh. The Gauntlet mengisi Campaign Map dengan boss saja, dengan HP dua kali lipat."],
      en: ["Two modifiers for a real challenge", "The Grinder doubles enemy spawns and HP. The Gauntlet fills the campaign map with boss fights only, at twice the HP."],
    },
    {
      id: ["Senjata yang sama bisa punya perk berbeda", "Perk tiap senjata acak, jadi bandingkan dulu sebelum membuang yang dobel."],
      en: ["The same gun can have different perks", "Every weapon rolls random perks, so compare duplicates before getting rid of one."],
    },
    {
      id: ["Major Orders dikerjakan semua pemain", "Misi ini dihitung dari semua server sekaligus, jadi permainanmu ikut menyumbang walau kamu bermain sendiri."],
      en: ["Major Orders are shared by everyone", "These missions count progress from every server at once, so your runs contribute even when you play alone."],
    },
    {
      id: ["Tujuh papan skor mingguan", "Classic, Tartarus Keep, Modifier Mayhem, One Chance, Boss Rush, The Long Mile, dan Scavenger Hunt. Juara tiap minggunya mendapat badge sendiri."],
      en: ["Seven weekly leaderboards", "Classic, Tartarus Keep, Modifier Mayhem, One Chance, Boss Rush, The Long Mile and Scavenger Hunt. Each week's winner gets a badge of its own."],
    },
  ],
  gambar: [],
};
