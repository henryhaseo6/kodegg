// Server Discord RESMI game yang channel pengumumannya di-Follow ke server
// KodeGG (lihat baca-discord.mjs). Daftar ini DIKUMPULKAN 16 Des 2026 dari
// sumber resmi, bukan tebakan:
//  - Roblox: tautan sosial resmi yang developer pasang di halaman gamenya
//    (games.roblox.com social-links, dibaca sekali lewat akun pemilik situs);
//  - mobile: tautan Discord di deskripsi video channel YouTube resmi game.
// Tiap undangan dicek lewat API undangan publik Discord: guildId di bawah adalah
// ID server yang dirujuk undangan itu. Pesan yang di-Follow membawa
// message_reference.guild_id = ID server asal → dipetakan ke game di sini.
export const SERVER_RESMI = [
  { guildId: "1571332677007704127", game: "anime-pixel-legends", platform: "roblox", server: "Anime Pixel Legends", invite: "https://discord.gg/animepixelegend" },
  { guildId: "602275027802652673", game: "adoptme", platform: "roblox", server: "Adopt Me!", invite: "https://discord.gg/adoptme" },
  // studio rook.: undangan dari channel resminya, server menyebut "studio rook. is my Roblox Studio!" (20 Des 2026).
  { guildId: "1435354354533273663", game: "trench-decay", platform: "roblox", server: "TRENCH: DECAY", invite: "https://discord.gg/trenchdecay" },
  { guildId: "586704051148816385", game: "bloxfruits", platform: "roblox", server: "Blox Fruits", invite: "https://discord.gg/bloxfruits" },
  { guildId: "1376308559536455721", game: "nights99", platform: "roblox", server: "99 Nights in the Forest", invite: "https://discord.gg/nightsintheforest" },
  { guildId: "482699890741477376", game: "murder-mystery-2", platform: "roblox", server: "Murder Mystery 2", invite: "https://discord.gg/pnpbbtZ" },
  { guildId: "170261767480410112", game: "rivals", platform: "roblox", server: "Nosniy Games", invite: "https://discord.gg/ngUdx22" },
  { guildId: "1254502244926361620", game: "fisch", platform: "roblox", server: "Fisch", invite: "https://discord.gg/fisch" },
  { guildId: "1376018788041887795", game: "steal-a-brainrot", platform: "roblox", server: "Steal a Brainrot", invite: "https://discord.gg/GCxZdgU9je" },
  { guildId: "969934252844138496", game: "dandy-s-world", platform: "roblox", server: "BlushCrunch Studio", invite: "https://discord.gg/W5t424NwAc" },
  { guildId: "866699859813859349", game: "jujutsu-shenanigans", platform: "roblox", server: "the z's", invite: "https://discord.gg/bKaUchYTZK" },
  { guildId: "427553293862961153", game: "bee-swarm-simulator", platform: "roblox", server: "Bee Swarm Simulator", invite: "https://discord.gg/bee" },
  { guildId: "1298127149919637525", game: "fish-it", platform: "roblox", server: "Fish It!", invite: "https://discord.gg/3drcrjAru3" },
  { guildId: "833234386249056267", game: "animeadventures", platform: "roblox", server: "Anime Adventures", invite: "https://discord.gg/adventures" },
  { guildId: "1130182472924147854", game: "toilet-tower-defense", platform: "roblox", server: "Toilet Tower Defense", invite: "https://discord.gg/gMBrcxAyyp" },
  { guildId: "349051257702580224", game: "petsim99", platform: "roblox", server: "BIG Games", invite: "https://discord.gg/biggames" },
  { guildId: "871820516825116723", game: "the-strongest-battlegrounds", platform: "roblox", server: "Yielding Arts", invite: "https://discord.gg/uwfKcwafV5" },
  { guildId: "1151211652256112650", game: "dresstoimpress", platform: "roblox", server: "Dress To Impress ❄️", invite: "https://discord.gg/dresstoimpress" },
  { guildId: "1570993525959565333", game: "native-southerner", platform: "roblox", server: "คนใต้เนทีฟ", invite: "https://discord.gg/AQyZQ8qZg9" },
  { guildId: "796246474589470761", game: "evade", platform: "roblox", server: "Evade", invite: "https://discord.gg/evade" },
  { guildId: "1328110081136398427", game: "volleyballlegends", platform: "roblox", server: "Volleyball Legends", invite: "https://discord.gg/JK8bFRb5KR" },
  { guildId: "1563463451089571970", game: "steal-an-anime-pack", platform: "roblox", server: "Steal an Anime Pack", invite: "https://discord.gg/animepack" },
  { guildId: "1216386578856022066", game: "anime-crusaders", platform: "roblox", server: "Anime Crusaders X", invite: "https://discord.gg/animecrusaders" },
  { guildId: "1186570213077041233", game: "sols-rng", platform: "roblox", server: "Sol's RNG", invite: "https://discord.gg/solsrng" },
  { guildId: "1567118206815051927", game: "ragdoll-soccer", platform: "roblox", server: "Ragdoll Soccer", invite: "https://discord.gg/ragdollsoccer" },
  // Vikings Studio: satu server untuk Project Delta & Frontier 2086 (undangannya dicek 19 Des 2026;
  // deskripsi servernya menyebut keduanya, dan studionya = pembuat Project Delta di Roblox).
  // Frontier 2086 tak ada di data kita: ber-`mode` supaya kodenya tak tampil di Project Delta.
  { guildId: "445330765891371040", game: "project-delta", platform: "roblox", server: "Vikings Community", invite: "https://discord.gg/projectdelta", mode: [{ game: "frontier-2086", kata: "frontier(?:\\s*2086)?" }, { game: "project-delta", kata: "project\\s*delta" }] },
  // Resmi: deskripsi gamenya menyebut kode +10% luck khusus server ini, dan kodenya (TOSSCREW) ada di #codes.
  { guildId: "1576959632059138091", game: "throw-an-egg-into-space", platform: "roblox", server: "Throw An Egg Into Space", invite: "https://discord.gg/throwaneggintospace" },
  { guildId: "1568452897853677630", game: "voxel-wars", platform: "roblox", server: "Voxel Wars", invite: "https://discord.gg/VoxelWars" },
  { guildId: "1551684901907210300", game: "escape-huss-valley", platform: "roblox", server: "Huss Valley", invite: "https://discord.gg/hussvalleyhq" },
  { guildId: "706613146156138557", game: "driving-empire", platform: "roblox", server: "Driving Empire Community", invite: "https://discord.gg/driving" },
  { guildId: "1416561349387096237", game: "illegal-soccer", platform: "roblox", server: "Repotted", invite: "https://discord.gg/repotted", mode: [{ game: "overkill", kata: "overkill" }, { game: "illegal-soccer", kata: "illegal\\s*soccer" }] },
  { guildId: "1035306790222561414", game: "attack-on-titan-revolution", platform: "roblox", server: "Attack on Titan Revolution [AoTR]", invite: "https://discord.gg/aotrevolution" },
  { guildId: "522681957373575168", game: "gi", platform: "mobile", server: "Genshin Impact Official", invite: "https://discord.gg/genshinimpact" },
  { guildId: "884849473329692723", game: "hsr", platform: "mobile", server: "Honkai: Star Rail Official", invite: "https://discord.gg/honkaistarrail" },
  { guildId: "951972846152859699", game: "zzz", platform: "mobile", server: "Zenless Zone Zero Official", invite: "https://discord.gg/zenlesszonezero" },
  { guildId: "418652140454674432", game: "hi3", platform: "mobile", server: "Honkai Impact Official", invite: "https://discord.gg/hi3" },
  { guildId: "963760374543450182", game: "wuwa", platform: "mobile", server: "Wuthering Waves Official", invite: "https://discord.gg/wutheringwaves" },
  { guildId: "928141101846650890", game: "r1999", platform: "mobile", server: "Reverse: 1999", invite: "https://discord.gg/reverse1999" },
  { guildId: "1224197061889757204", game: "nte", platform: "mobile", server: "NTE Global Official", invite: "https://discord.gg/nte" },
  // Satu server untuk DUA game KodeGG: AFK Arena (Classic) dan AFK Arena:
  // Companions — kodenya berbeda ("Each code only works on its own server
  // (Classic or Companions)"). `mode` memetakan nama channel asal
  // (#classic-updates / #companions-updates) dan label di samping kode
  // (CLASSIC: / COMPANIONS: di gambar #gift-code) ke game yang benar.
  { guildId: "441477431501783060", game: "afka", platform: "mobile", server: "AFK Arena", invite: "https://discord.gg/afkarena", mode: [{ game: "afkac", kata: "companions?" }, { game: "afka", kata: "classic" }] },
  { guildId: "973157270554804264", game: "wos", platform: "mobile", server: "Whiteout Survival", invite: "https://discord.gg/whiteoutsurvival" },
  { guildId: "1260478586188730398", game: "kingshot", platform: "mobile", server: "Kingshot", invite: "https://discord.gg/kingshot" }, // undangan resmi di Play Store & App Store-nya, dicek 23 Des 2026
  // Tambahan 17 Des 2026: 57 game Roblox berikutnya (tautan sosial resmi di
  // halaman game, dibaca lewat akun pemilik situs) dan 9 server game mobile
  // (undangan resmi/terverifikasi; Diablo Immortal belum pasti resmi).
  { guildId: "1292354248213925918", game: "murderers-vs-sheriffs", platform: "roblox", server: "[DUELS] Murderers vs Sheriffs Community", invite: "https://discord.gg/nz97GJtUKw" },
  { guildId: "1060059704925098054", game: "practical-basketball", platform: "roblox", server: "Practical's Games", invite: "https://discord.gg/practicalbasketball" },
  { guildId: "1479412854057865381", game: "moped-drag", platform: "roblox", server: "rxdgarage", invite: "https://discord.gg/T2PyDjmhRk" },
  { guildId: "1542789045464207410", game: "malam-sama-opah", platform: "roblox", server: "𝙎𝘼𝘽𝙐𝙉 𝙎𝙏𝙐𝘿𝙄𝙊", invite: "https://discord.gg/5bgfaVjYU4" },
  { guildId: "1358536829636448418", game: "growagarden", platform: "roblox", server: "Grow a Garden", invite: "https://discord.gg/growagarden" },
  { guildId: "714722808009064492", game: "creatures-of-sonaria", platform: "roblox", server: "Creatures of Sonaria", invite: "https://discord.gg/upMvvPpbXv" },
  { guildId: "1560909121782415511", game: "criminal-simulator", platform: "roblox", server: "Criminal Simulator", invite: "https://discord.gg/oink" },
  { guildId: "1420886937463554120", game: "my-avatar", platform: "roblox", server: "My Avatar", invite: "https://discord.gg/NrvFRw9uJP" },
  { guildId: "658675654799130624", game: "kinglegacy", platform: "roblox", server: "King Legacy", invite: "https://discord.gg/KingLegacy" },
  { guildId: "1440719174899990612", game: "100-days-at-sea", platform: "roblox", server: "100 Days at Sea", invite: "https://discord.gg/NeVEvjPPZt" },
  { guildId: "1572449401169772596", game: "fish-for-secret-animals", platform: "roblox", server: "Fish for Secret Animals", invite: "https://discord.gg/YDtxawD8wW" },
  { guildId: "1366645415331627020", game: "hypershot", platform: "roblox", server: "Hypershot", invite: "https://discord.gg/hypershot" },
  { guildId: "1167165320612556830", game: "lifetogether", platform: "roblox", server: "LifeTogether", invite: "https://discord.gg/bChPZF6kFz" },
  { guildId: "891735733008744558", game: "squid-game-x", platform: "roblox", server: "Redifi", invite: "https://discord.gg/NZp7EM5yxX" },
  { guildId: "1301620892069269514", game: "drill-to-earths-core", platform: "roblox", server: "GameName Roblox", invite: "https://discord.gg/BYJdCFbhzx" },
  { guildId: "1557293066648297512", game: "stack-a-butter-squishy", platform: "roblox", server: "Stack A Butter Squishy", invite: "https://discord.gg/acHMBTrAZD" },
  { guildId: "1275593377819398256", game: "steal-with-spider-arms", platform: "roblox", server: "Steal with Spider Arms🕷️", invite: "https://discord.gg/H8pgBqrgpX" },
  { guildId: "1141515589924429869", game: "bladeball", platform: "roblox", server: "Blade Ball", invite: "https://discord.gg/bladeball" },
  { guildId: "1568500449114595448", game: "slap-volleyball", platform: "roblox", server: "Slap Volleyball!", invite: "https://discord.gg/g3qFFEW4FU" },
  { guildId: "1569862920144420904", game: "bloxng", platform: "roblox", server: "BloxNG", invite: "https://discord.gg/pHKv7SCvmV" },
  { guildId: "1393208556454543391", game: "rochess", platform: "roblox", server: "Soy Slop Games", invite: "https://discord.gg/nD4qaGtwky" },
  { guildId: "1304535758899777626", game: "bluelock", platform: "roblox", server: "Blue Lock: Rivals Unofficial Fans", invite: "https://discord.gg/bluelockrivals" },
  { guildId: "1380179800190222336", game: "ride-storm", platform: "roblox", server: "Ride Storm", invite: "https://discord.gg/CDdtT9NJVV" },
  { guildId: "1396649725989490738", game: "stand-out", platform: "roblox", server: "STAND OUT", invite: "https://discord.gg/standout" },
  { guildId: "1572330333364420729", game: "100-miles-down-the-river", platform: "roblox", server: "100 Miles Down The River", invite: "https://discord.gg/mNshxsnnWh" },
  { guildId: "676851335492272131", game: "survive-the-killer", platform: "roblox", server: "Survive the Killer", invite: "https://discord.gg/aWcbHYJCxz" },
  { guildId: "1517970304780206212", game: "anime-champions-x", platform: "roblox", server: "Anime Champions X", invite: "https://discord.gg/animechampionsx" },
  { guildId: "1572155420242485382", game: "silent-killer-simulator", platform: "roblox", server: "Silent Killer", invite: "https://discord.gg/Uf2mFTypf", undanganMati: true },
  { guildId: "350626675857293312", game: "build-a-boat-for-treasure", platform: "roblox", server: "Chillz Studios", invite: "https://discord.gg/ZTQEcX7UnU" },
  { guildId: "1440096030346576085", game: "1-speed-keyboard-escape", platform: "roblox", server: "SecretVerse Studio - OFFICIAL +1 Speed Keyboard Escape Candy and Chocolate", invite: "https://discord.gg/secretverse" },
  { guildId: "1220202927277473852", game: "a-dusty-trip", platform: "roblox", server: "a dusty trip", invite: "https://discord.gg/FN6cpgmz58" },
  { guildId: "1564705065619427381", game: "dont-splash", platform: "roblox", server: "DONT SPLASH", invite: "https://discord.gg/6W8n3sZcVe" },
  { guildId: "1330027698671718440", game: "the-forge", platform: "roblox", server: "The Forge Official Community", invite: "https://discord.gg/theforgers" },
  { guildId: "769222228813545523", game: "gacha-online-rp", platform: "roblox", server: "Gacha Online ✨", invite: "https://discord.gg/jxXzEYU" },
  { guildId: "587355301083349002", game: "tower-defense-simulator", platform: "roblox", server: "Tower Defense Simulator", invite: "https://discord.gg/tds" },
  { guildId: "1337420081382297682", game: "blockspin", platform: "roblox", server: "BlockSpin 🧨", invite: "https://discord.gg/blockspin" },
  { guildId: "856506094317469726", game: "anime-dimensions", platform: "roblox", server: "Albatross Games", invite: "https://discord.gg/animedimensions" },
  { guildId: "880434168297832498", game: "drag-drive-simulator", platform: "roblox", server: "ADV Gamers Team", invite: "https://discord.gg/tdZmyXQmMR" },
  { guildId: "1552714621318729820", game: "turbo-soccer", platform: "roblox", server: "Turbo Soccer", invite: "https://discord.gg/mTVSZ9Qxtm" },
  { guildId: "1250111779376332892", game: "baddies", platform: "roblox", server: "Baddies Entertainment", invite: "https://discord.gg/Yvh7FThEFp" },
  { guildId: "1224736328420167712", game: "dubai-rp", platform: "roblox", server: "Dubai RP", invite: "https://discord.gg/rXQxMfApx4" },
  { guildId: "1462864849187901501", game: "sniper-arena", platform: "roblox", server: "Sniper Arena - 9D GAMES", invite: "https://discord.gg/sniperarena" },
  { guildId: "1326199423499239424", game: "azure-latch", platform: "roblox", server: "Azure Latch", invite: "https://discord.gg/KBK5qrncuX" },
  { guildId: "297739172041457674", game: "nfl-universe-football", platform: "roblox", server: "NFL Universe Football", invite: "https://discord.gg/ufb" },
  { guildId: "350467905391034391", game: "bubble-gum-simulator-infinity", platform: "roblox", server: "Rumble Studios", invite: "https://discord.gg/rumble" },
  { guildId: "953635455923015700", game: "tap-simulator-reborn", platform: "roblox", server: "Tap Simulator", invite: "https://discord.gg/tapsim" },
  { guildId: "1541892153670762617", game: "my-anime-mine", platform: "roblox", server: "⛏ My Anime Mine", invite: "https://discord.gg/WfmYW8kk7w" },
  { guildId: "1147287919070027877", game: "realistic-street-soccer", platform: "roblox", server: "Realistic Street Soccer Community", invite: "https://discord.gg/pPaJDfZYWZ" },
  { guildId: "1203688408208113674", game: "anime-reborn", platform: "roblox", server: "Anime Reborn", invite: "https://discord.gg/animereborn" },
  { guildId: "1495498954698260690", game: "deagle-arena", platform: "roblox", server: "Deagle Arena", invite: "https://discord.gg/uzyj7XYPKw" },
  { guildId: "740566841801310218", game: "bloxstrike", platform: "roblox", server: "BloxStrike", invite: "https://discord.gg/bloxstrike" },
  { guildId: "1496440832524292127", game: "mini-war", platform: "roblox", server: "Pentagon Community", invite: "https://discord.gg/uW5TBwVYQs" },
  { guildId: "1064342490557202442", game: "neighbors", platform: "roblox", server: "West Corner ☃️", invite: "https://discord.gg/westcorner" },
  { guildId: "1116542509246591047", game: "untitled-boxing-game", platform: "roblox", server: "drowningsome", invite: "https://discord.gg/ubg" },
  { guildId: "1487106852025270385", game: "grimwilds", platform: "roblox", server: "Grimwilds", invite: "https://discord.gg/EVBxUR8bPx" },
  { guildId: "458441314023899159", game: "doors", platform: "roblox", server: "LSplash Official Discord", invite: "https://discord.gg/8TWD9V9" },
  { guildId: "1565189594473824457", game: "backseat-offroad", platform: "roblox", server: "Backseat Driving", invite: "https://discord.gg/9kkkfE5ECD" },
  // Ditambahkan 18 Des 2026: tautan Discord developer di halaman RoCodes tiap game, dicek lewat
  // API undangan (aktif, punya fitur channel pengumuman). Pemain ≥4.000, belum di-Follow semua.
  { guildId: "1501335717584834704", game: "knife-duels", platform: "roblox", server: "Knife DUELS", invite: "https://discord.gg/mqzhTC9KwV" },
  { guildId: "897153084478865438", game: "emergency-hamburg", platform: "roblox", server: "Emergency Hamburg", invite: "https://discord.gg/j9yptNPJGC" },
  { guildId: "1434421694440800369", game: "wanted", platform: "roblox", server: "Wanted", invite: "https://discord.gg/wanted" },
  { guildId: "1506675640999350312", game: "ghost-driver", platform: "roblox", server: "Ghost Driver", invite: "https://discord.gg/ghostdriver" },
  { guildId: "1261174603837997126", game: "pixel-blade", platform: "roblox", server: "Frost Blade Games", invite: "https://discord.gg/fbg" },
  { guildId: "1479065233711697951", game: "murder-duels", platform: "roblox", server: "Murder Duels", invite: "https://discord.gg/murderduels" },
  { guildId: "630170834647908373", game: "your-bizarre-adventure", platform: "roblox", server: "Your Bizarre Adventure!", invite: "https://discord.gg/yba" },
  { guildId: "1538597411440820296", game: "ball-vs-ball", platform: "roblox", server: "Ball vs Ball", invite: "https://discord.gg/9J9dQHXuVv" },
  { guildId: "346515443869286410", game: "dragon-adventures", platform: "roblox", server: "Dragon Adventures", invite: "https://discord.gg/ZARyQbvcUY" },
  { guildId: "1258054463198068857", game: "garden-tower-defense", platform: "roblox", server: "Garden Tower Defense", invite: "https://discord.gg/gtdrbx" },
  { guildId: "1298843253461876796", game: "anime-card-clash", platform: "roblox", server: "Anime Card Clash (BETA)", invite: "https://discord.gg/M3jGqKBSZu" },
  { guildId: "864477596866576394", game: "sakura-stand", platform: "roblox", server: "Sakura Stands Community", invite: "https://discord.gg/sakurastand" },
  // Satu channel #updates untuk semua game studionya. `modeKotak` = seperti `mode`, tapi hanya untuk
  // pesan di kotak-masuk: yang di-Follow dari server ini channel khusus RT3.
  { guildId: "285276870159630338", game: "restaurant-tycoon-3", platform: "roblox", server: "Ultraw Games", invite: "https://discord.gg/kqPwm9RmJm", modeKotak: [{ game: "restaurant-tycoon-3", kata: "restaurant tycoon 3|rt3" }, { game: "restaurant-tycoon-2", kata: "restaurant tycoon 2|rt2" }, { game: "gym-tycoon-2", kata: "gym tycoon(?: 2)?" }] },
  { guildId: "1371508633224871947", game: "climb-and-jump-tower", platform: "roblox", server: "Climb and Jump Tower", invite: "https://discord.gg/qUAuMNB3qw" },
  { guildId: "575471397665767434", game: "war-tycoon", platform: "roblox", server: "KizmoTek", invite: "https://discord.gg/kizmotek" },
  { guildId: "1237314603428483073", game: "heavyweight-fishing", platform: "roblox", server: "Unknown Journey VN", invite: "https://discord.gg/ukjvn" },
  { guildId: "1458213138758500469", game: "survive-zombie-arena", platform: "roblox", server: "Survive Zombie Arena", invite: "https://discord.gg/fPQDZ2Svtv" },
  { guildId: "1467180508604661985", game: "survive-the-apocalypse", platform: "roblox", server: "Survive the Apocalypse", invite: "https://discord.gg/aRXc8GS78F" },
  { guildId: "1393860442539032596", game: "racket-rivals", platform: "roblox", server: "Racket Rivals", invite: "https://discord.gg/racketrivals" },
  { guildId: "1245702850340978751", game: "nikki", platform: "mobile", server: "Infinity Nikki", invite: "https://discord.gg/infinitynikki" },
  { guildId: "946719263866101821", game: "gov", platform: "mobile", server: "NIKKE", invite: "https://discord.gg/nikke-en" },
  { guildId: "890474004094263357", game: "ba", platform: "mobile", server: "Blue Archive Official(GL)", invite: "https://discord.gg/bluearchiveglobal" },
  { guildId: "1318390752849432607", game: "sdsgc", wilayah: true, platform: "mobile", server: "<The Seven Deadly Sins:Grand Cross> Official", invite: "https://discord.gg/7dsgc" },
  { guildId: "1410146553573802088", game: "sxs", platform: "mobile", server: "Sword x Staff", invite: "https://discord.gg/swordxstaff" },
  { guildId: "685074259910852633", game: "gtales", platform: "mobile", server: "Guardian Tales Official", invite: "https://discord.gg/guardiantales" },
  { guildId: "836849831413547019", game: "tot", platform: "mobile", server: "Tears of Themis Official Server", invite: "https://discord.gg/tearsofthemis" },
  { guildId: "742609990094684170", game: "icre", platform: "mobile", server: "Illusion Connect Official", invite: "https://discord.gg/illusionconnect" },
  // KOMUNITAS, bukan resmi (17 Des 2026): situs resmi Diablo Immortal tak menautkan
  // Discord mana pun, berita Blizzard hanya menyebut Forums/Facebook/Instagram, dan
  // server ini tak bercentang verified. Pemilik situs memutuskan: tetap dibaca,
  // tapi sebagai sumber biasa "Discord komunitas" — tanpa label/badge resmi.
  { guildId: "1306678804848185344", game: "diablo", platform: "mobile", server: "Diablo Immortal", invite: "https://discord.gg/diabloimmortal", komunitas: true },
  // PENGGANTI redeem-code-tracker (dicabut 17 Des 2026, berhenti update sejak 19 Nov).
  // Tiap undangan dicek lewat API undangan Discord (semua punya channel pengumuman)
  // dan dibuktikan dari sumber resmi:
  //   Isekai — deskripsi App Store (Mars Era); Dragon Traveler — halaman Steam
  //   (HongKong GameTree); Star Sailors — starsailors.com2us.com; Legend of Elements
  //   — channel YouTube resmi @LegendofElementsOfficial; Mongil — App Store &
  //   stardive.netmarble.com; Epic Seven — channel YouTube resmi (server VERIFIED);
  //   AFK Journey — deskripsi channel YouTube resmi (discord.gg/afkjourney di header
  //   channel sudah mati); TLoN — tlon.arkgames.com & App Store.
  //   Ever Night: tanpa bukti resmi (hanya Facebook & yrlongxin.com di toko) →
  //   komunitas, sampai ada bukti.
  { guildId: "1039113542248431696", game: "isekai", platform: "mobile", server: "Isekai: Slow Life", invite: "https://discord.com/invite/YnKp2UXahQ" },
  { guildId: "1410463801639305289", game: "dtrav", platform: "mobile", server: "Dragon Traveler", invite: "https://discord.gg/jkpe8kETsW" },
  { guildId: "1403131179359797349", game: "starsail", platform: "mobile", server: "Star Sailors", invite: "https://discord.com/invite/vVQcyp76xS" },
  { guildId: "1404357737105723422", game: "loe", platform: "mobile", server: "Legend of Elements", invite: "https://discord.gg/SfCyzJ3pkr" },
  { guildId: "1358679255344615434", game: "mongil", platform: "mobile", server: "MONGIL: STAR DIVE", invite: "https://discord.com/invite/stardive" },
  { guildId: "595385354908073984", game: "e7", platform: "mobile", server: "Epic 7 Official Discord", invite: "https://discord.gg/8FeByWG" },
  { guildId: "988289998438690829", game: "afkj", platform: "mobile", server: "AFK Journey", invite: "https://discord.com/invite/WQDs8kQpJf" },
  // TLoN masih PENSIUN di src/games.mjs (tak ada sumber lain). Begitu Follow ini
  // mengirim kode pertama, cabut pensiunnya — kalau tidak, kodenya ikut diarsip.
  { guildId: "961211379472293908", game: "tlon", platform: "mobile", server: "The Legend of Neverland Global", invite: "https://discord.gg/tlonglobal" },
  // Ascendia Online (19 Des 2026): ID server dari tautan channel-nya, undangan dari pemilik situs.
  { guildId: "1571014994550849537", game: "ascendia-online", platform: "roblox", server: "Ascendia Online", invite: "https://discord.gg/v3MgWRKXB" },
  // 19 Des 2026. MLBB: server VERIFIED; Legend of Mushroom: deskripsi Google Play; Endfield &
  // CookieRun Kingdom: direktori server Discord (discord.com/servers, "official"). BLEACH: Soul
  // Resonance (discord.gg/EPCk8WC5D5, App Store) & Dragon Raja: ReRise (discord.gg/WWC8HCEmrz, App
  // Store) menyusul: ID servernya terbaca dari pesan Follow pertamanya.
  { guildId: "342452785658331137", game: "mlbb", platform: "mobile", server: "Mobile Legends: Bang Bang", invite: "https://discord.gg/mobilelegendsbangbang" },
  { guildId: "1196745368793264128", game: "lom", platform: "mobile", server: "Legend of Mushroom", invite: "https://discord.gg/lom" },
  { guildId: "950244160684834837", game: "endfield", platform: "mobile", server: "Arknights: Endfield Official", invite: "https://discord.gg/akendfield" },
  { guildId: "1123003699644596285", game: "crk", platform: "mobile", server: "CookieRun: Kingdom", invite: "https://discord.gg/crkingdomen" },
  { guildId: "1504750596933030000", game: "evernight", platform: "mobile", server: "Ever Night", invite: "https://discord.com/invite/5cJWYEj5wE", komunitas: true },
  // Shinobi Origins (21 Des 2026): #official-links servernya menaut place 134359460940511 dan grup Roblox 175661976, sama
  // dengan game aslinya, dan undangan di artikel Beebom menuju server yang sama. Undangannya yang ditulis developer di
  // #announcements 19 Des, sekaligus peringatan bahwa ada server palsu yang meniru.
  { guildId: "1572328438461890660", game: "shinobi-origins", platform: "roblox", server: "Shinobi Origins", invite: "https://discord.gg/shinobioriginsofc" },
  // Chop a Tree and Grow an Egg (21 Des 2026): #announcements menaut place 86473586185495 dan event Roblox
  // 7903856595881296500, dan event itu memang milik game ini di API Roblox. Undangannya dari artikel Beebom, guild-nya sama.
  { guildId: "1576877261209206834", game: "chop-a-tree-and-grow-an-egg", platform: "roblox", server: "Chop a Tree and Grow an Egg", invite: "https://discord.gg/JcaRBhhFWg" },
  // CAT HEIST (1 Jan 2027): #game-announcements menaut place 89701210885295, dan nama servernya, SSAMPPONG GAMES, sama dengan grup
  // Roblox 35048455 yang memiliki gamenya. Undangannya permanen, dari pemilik situs.
  { guildId: "1584964518705111112", game: "cat-heist", platform: "roblox", server: "SSAMPPONG GAMES", invite: "https://discord.gg/tWU4tDmAqf" },
  // Snipe For Animals (21 Des 2026): #official-links menaut place 134649509355224, grup Roblox 943135088, dan undangan ini.
  { guildId: "1573670144268574863", game: "snipe-for-animals", platform: "roblox", server: "Snipe For Animals", invite: "https://discord.gg/sS3RrxhbMz" },
  // Build an AI (21 Des 2026): pengumuman updatenya cocok dengan event resmi gamenya di Roblox sampai ke menitnya
  // ("UPD + The Rocket Program" 19 Des 17.00 UTC, diumumkan 16.59), dan undangan dari artikel Beebom menuju guild yang sama.
  { guildId: "1578094177370243194", game: "build-an-ai", platform: "roblox", server: "Build an AI", invite: "https://discord.gg/393Gy9cunD" },
  // Half Punch (21 Des 2026): jam rilis yang diumumkan (13 Des 19.00 dan 19 Des 21.00 UTC) sama dengan dua event resmi
  // gamenya di Roblox, dan pesannya menyebut grup pembuatnya, The Big G Studio.
  { guildId: "1579919080624754788", game: "half-punch", platform: "roblox", server: "Half Punch", invite: "https://discord.gg/halfpunchofficial" },
  // Roll for Cars (21 Des 2026): server studionya, Triple Fox Games. #announcements menaut event Roblox 7918362368179045037,
  // yang memang milik game ini, dan namanya sama dengan grup pembuatnya. Undangannya tidak tetap: yang dari artikel Beebom
  // habis 29 Des 2026, jadi tidak ditaut di situs (`undanganMati`).
  { guildId: "1561382357146144938", game: "roll-for-cars", platform: "roblox", server: "Roll for Cars", invite: "https://discord.gg/cmSe4TMNM", undanganMati: true },
  // Grow Wings! (21 Des 2026): #announcements menaut place 135213262003668 dan event Roblox 3639271688415347466, dua-duanya
  // milik game ini (Scute Studios). Undangannya nama tetap servernya (vanity_url_code dari API undangan Discord).
  { guildId: "1577257228296003614", game: "grow-wings", platform: "roblox", server: "Grow Wings!", invite: "https://discord.gg/grow-wings" },
  // Towers of Fortune (21 Des 2026): #announcements menaut event Roblox 3011552919853073080 dan 8641710948771562141,
  // dua-duanya milik game ini di API Roblox (900 Pixels). Undangannya permanen, dicek lewat API undangan Discord.
  { guildId: "1574899178876702750", game: "towers-of-fortune", platform: "roblox", server: "Towers of Fortune", invite: "https://discord.gg/YFQHd3Dhma" },
  // Blind But Dangerous (21 Des 2026): "Official Discord Server for Blind But Dangerous", 12 ribu anggota. #official-links menaut
  // place 112270456220062 dan grup 13105595 (nεхus), sama dengan pembuat gamenya di Roblox. Undangannya alamat khusus server,
  // tanpa batas waktu, dicek lewat API undangan Discord.
  { guildId: "1562633089761415239", game: "blind-but-dangerous", platform: "roblox", server: "nexus", invite: "https://discord.gg/nexusstudio" },
  // +1 Power Fruit Evolution (21 Des 2026): isi dan jam #announcements cocok dengan event resminya di Roblox (World 5 +
  // raid boss 14 Nov 14:30 UTC, Kaydo Hybrid 28 Nov 14:30 UTC), dan akun pengumumannya bernama sama dengan pemilik grup
  // Power Fruits. Undangannya permanen, dicek lewat API undangan Discord.
  { guildId: "1562810587702886520", game: "1-power-fruit-evolution", platform: "roblox", server: "+1 Power Fruit Evolution", invite: "https://discord.gg/NfSFApt3BY" },
  // Ability Craft (22 Des 2026): jam update di sana cocok dengan event resminya di Roblox (12 dan 19 Des 19:00 UTC), badge "Killed a
  // Developer" dipamerkan sebelum dirilis, dan pengurusnya menunjukkan panel kode HYPE26 dari dalam game.
  { guildId: "1574625832016678944", game: "ability-craft", platform: "roblox", server: "Ability Craft", invite: "https://discord.gg/YmKMpDZZwQ" },
  // Kizuna (22 Des 2026): #announcements menaut place 79285429406839 dan grup 206710124 (Kizuna High), pemilik gamenya di Roblox, dan jam
  // semua updatenya cocok dengan event resminya. Undangannya alamat khusus server itu sendiri ("New vanity url", 31 Agu 2026).
  { guildId: "1534551286375120979", game: "kizuna", platform: "roblox", server: "Kizuna", invite: "https://discord.gg/kizunahigh" },
  // Survive Dr Doom (25 Des 2026): #announcements menaut place 96834120797459 dan grup Highlands St (41864646), pemilik gamenya di
  // Roblox, dan papan kodenya "Updates by itself from the game". Undangan ini kedaluwarsa 11 Jan 2027: minta yang permanen.
  { guildId: "1579728667465224235", game: "survive-dr-doom", platform: "roblox", server: "Survive Dr. Doom", invite: "https://discord.gg/fHZJuBbpH", undanganHabis: "2027-01-11" },
  // Meme Defense (27 Des 2026): #information menaut place 84239731451245 dan grup Wunderkind Studio (34931713), pemilik gamenya di
  // Roblox, dan rilis 24 Des cocok dengan event resminya. Undangannya permanen (API undangan).
  { guildId: "1290114207462854737", game: "meme-defense", platform: "roblox", server: "Meme Defense", invite: "https://discord.gg/memedefense" },
  // Road to Area 51 (25 Des 2026): isi #update-log sama kata demi kata dengan event resminya di Roblox (grup Road to Area 51, 51718762).
  // Undangannya yang disebut developer satu-satunya yang resmi (#announcements, 13 Des 2026), karena banyak server tiruan.
  { guildId: "1575963981313474720", game: "road-to-area-51", platform: "roblox", server: "Road to Area 51", invite: "https://discord.gg/area51roblox" },
  // Skibidi Tower Defense (25 Des 2026): deskripsi server "The official discord server", 64 ribu anggota, #announcements menaut place
  // 15444929588 dan event resminya, jadwal Doomsday-nya cocok. Undangannya permanen (API undangan).
  { guildId: "1178626048821313586", game: "skibidi-tower-defense", platform: "roblox", server: "Skibidi Tower Defense", invite: "https://discord.gg/YaCnRPvBzH" },
  // Mighty Omega (29 Des 2026): deskripsi server "The official discord server for the roleplaying fighting game Mighty Omega on Roblox",
  // hampir 49 ribu anggota, dan kode di #codes sama dengan yang jalan di gamenya menurut situs pembanding sejak 2024. Undangannya nama
  // tetap server itu (API undangan).
  { guildId: "717443910598656121", game: "mighty-omega", platform: "roblox", server: "Mighty Omega", invite: "https://discord.gg/mightyomega" },
  // Doomsday Defense (25 Des 2026): kode, waktu update, dan nama event di #annoucements cocok dengan event resminya di Roblox (grup
  // Average Anime Tower Defense, 639876171), dan semua kode #codes jalan di gamenya menurut Den. Undangannya permanen (API undangan).
  { guildId: "1580292175906869372", game: "doomsday-defense", platform: "roblox", server: "Doomsday Defense", invite: "https://discord.gg/rKG6DBgQ8b" },
  // Get A Grip (24 Des 2026): server studionya, Intermediate Studios, bernama sama dengan grup pemilik gamenya di Roblox (33026353).
  // #announcements menaut place 76145207802145 dan grup itu, dan update 18 Des cocok dengan event resminya. Undangannya permanen,
  // dicek lewat API undangan Discord. Servernya juga memuat game lain studio ini.
  { guildId: "962331206509281310", game: "get-a-grip", platform: "roblox", server: "Intermediate Studios", invite: "https://discord.gg/bD63DgzQUx" },
  // Deceive (22 Des 2026): "This is the OFFICIAL Deceive community Discord Server!". Pengumumannya menyebut place 107432910600267 dan
  // romeupro2, pembuat gamenya di Roblox, dan kode BETA + DECEIVE di sana sama dengan di deskripsi resminya. Undangannya permanen,
  // dicek lewat API undangan Discord.
  { guildId: "1575988472617902331", game: "deceive", platform: "roblox", server: "Deceive", invite: "https://discord.gg/8FtJNAtJqA" },
  // STAY ALIVE (22 Des 2026): server studionya, "LARPers lair". #links menaut place 73274756083320 dan grup definitely not larpers
  // (407506657), pemilik gamenya di Roblox. Undangannya permanen, dicek lewat API undangan Discord.
  { guildId: "710812797025386516", game: "stay-alive", platform: "roblox", server: "STAY ALIVE", invite: "https://discord.gg/CXCNU8Qafx" },
  // SUPES (22 Des 2026): #announcements dan #links menaut place 83200528182906 dan dua event resminya di Roblox, dan akun
  // pengumumannya (okey) bernama sama dengan grup bird game okey. Undangannya permanen, dicek lewat API undangan Discord.
  { guildId: "1571873730735382548", game: "supes", platform: "roblox", server: "SUPES", invite: "https://discord.gg/UXXyxUuzwg" },
  // Blade Odyssey (22 Des 2026): #announcements menaut place 136167497667219, dan wiki yang diumumkan di sana diisi akun bernama
  // sama dengan pemilik grup TaleSun Studios. Undangannya permanen, dicek lewat API undangan Discord.
  { guildId: "1526292902312022036", game: "blade-odyssey", platform: "roblox", server: "Blade Odyssey", invite: "https://discord.gg/dsv5gpwMJY" },
  // Build an Army! (21 Des 2026): server studionya, Guff Inco. Tautan ini dipasang developer di Social Links halaman Roblox
  // gamenya ("JOIN FOR CODES!", screenshot pemilik situs), dan #announcements menaut place 85665362410523. Servernya juga
  // dipakai game mereka yang lain (Build a Snowman), jadi kode dari sini harus dicek milik game yang mana.
  // 30 Des 2026: #announcements Guff Inco. memindahkan Build an Army! ke server sendiri ("There is a new discord server for build
  // an army!", grZ6MGnSfE = "Build An Army", 1.157 anggota, permanen). Server lamanya dipakai game baru mereka ("That game will
  // stay with this server"), yang namanya belum diumumkan: pesan yang tak menyebut Build an Army tak lagi dianggap miliknya.
  // Server barunya harus di atas supaya tautan itu yang tampil di halaman gamenya.
  { guildId: "1584761099834757211", game: "build-an-army", platform: "roblox", server: "Build An Army", invite: "https://discord.gg/grZ6MGnSfE" },
  { guildId: "1569721273779753062", game: "guff-inco-game-baru", platform: "roblox", server: "Guff Inco.", invite: "https://discord.gg/uyVDZz5txh", mode: [{ game: "build-an-army", kata: "build\\s*an\\s*army" }] },
  // Operation Z-Day (21 Des 2026): server jCaffie, pembuat gamenya. Tautannya ada di Social Links halaman Roblox gamenya
  // (screenshot pemilik situs), dan deskripsi servernya menyebut Operation Z-Day. Pengumuman sebelum 24 Nov 2026 milik game lamanya.
  { guildId: "741281919135907991", game: "operation-z-day", platform: "roblox", server: "jCaffie's Games", invite: "https://discord.gg/jcaffie" },
  // Pixel Zombie Arena (21 Des 2026): "Official community for Pixel Zombie Arena on Roblox", 7 ribu anggota. Pengumumannya
  // menaut place 133429828096108 dan channel YouTube grup pembuatnya, OMG - One More Games. Undangannya tanpa batas waktu.
  { guildId: "1575633135474057227", game: "pixel-zombie-arena", platform: "roblox", server: "Pixel Zombie Arena", invite: "https://discord.gg/UJxyFfk434" },
  // Project Bikelife (21 Des 2026): 76 ribu anggota, undangan permanen (dicek lewat API undangan Discord). Pengumumannya
  // menaut place 140175932233171 dan grup Roblox 454248238, pemilik gamenya yang terverifikasi.
  { guildId: "1515766175471112323", game: "project-bikelife", platform: "roblox", server: "Project Bikelife", invite: "https://discord.gg/projectbikelife" },
  // THE PHONE (21 Des 2026): server "Zynapse Studio", "The official community for THE PHONE on Roblox", sama dengan grup Roblox 79003607
  // yang memiliki gamenya. Masa berlaku undangannya belum dicek.
  { guildId: "1531160030081191958", game: "the-phone", platform: "roblox", server: "Zynapse Studio", invite: "https://discord.gg/P4vur4zja4" },
  // Mechanic Legends (21 Des 2026): channel #information-nya menaut place 82854191372599 dan grup Roblox Wrench Work 229375011, pemilik gamenya
  // yang terverifikasi. Undangannya alamat khusus server (vanity).
  { guildId: "1491314257126756352", game: "mechanic-legends-wffi", platform: "roblox", server: "Mechanic Legends", invite: "https://discord.gg/mechanic" },
  // Paper To Plane (28 Des 2026): server studionya, BH STUDIO GAME, sama dengan nama grup Roblox 469587624 yang memiliki gamenya.
  // Pengumumannya (14 Nov 2026) menaut place 132583639194663. Undangannya permanen, dicek lewat API undangan Discord.
  { guildId: "1563026875016544287", game: "the-woods", platform: "roblox", server: "The Woods", invite: "https://discord.gg/8p7JSSsvQW" },
  { guildId: "1497954774279258184", game: "paper-to-plane", platform: "roblox", server: "BH STUDIO GAME", invite: "https://discord.gg/7szYB8yzgc" },
  // Zombie Castle Defense (30 Des 2026): server studionya, GROWS OFFLINE STUDIOS, sama dengan nama grup Roblox 92032235 yang memiliki
  // gamenya, dan #announcements menaut place 139613881315988. Undangannya permanen, dicek lewat API undangan Discord.
  { guildId: "1411520709942968394", game: "zombie-castle-defense", platform: "roblox", server: "Grows Offline Studios", invite: "https://discord.gg/SBPAcx5XDs" },
];

/** guildId → entri server resmi. */
export const PETA_SERVER = new Map(SERVER_RESMI.map((s) => [s.guildId, s]));

/**
 * Channel developer yang tak bisa di-Follow, dikenal dari ID-nya (pesan yang di-forward ke kotak-masuk
 * tak membawa nama channel): { "<ID channel>": { guildId, nama: "codes", game? } }. Opsional; `nama`
 * membantu pembaca kode, `game` untuk channel khusus satu game di server berisi beberapa game.
 */
const SHINOBI = "1572328438461890660", CHOP = "1576877261209206834", SNIPE = "1573670144268574863", BAI = "1578094177370243194", HALF = "1579919080624754788", ROLL = "1561382357146144938", WINGS = "1577257228296003614", GUFF = "1569721273779753062", JCAFFIE = "741281919135907991", PZA = "1575633135474057227", NEXUS = "1562633089761415239", PBL = "1515766175471112323", ZYNAPSE = "1531160030081191958", MEKANIK = "1491314257126756352"; // ID channel dari ekspor chat pemilik situs, 21 Des 2026
export const KANAL_ASAL = {
  "1571231952516944024": { guildId: "1411520709942968394", nama: "announcements" }, // Zombie Castle Defense
  "1194719452986617906": { guildId: "717443910598656121", nama: "codes" }, // Mighty Omega
  "718627132175024171": { guildId: "717443910598656121", nama: "announcements" },
  "828041876766195742": { guildId: "717443910598656121", nama: "sub-announcements" },
  "718627654756204565": { guildId: "717443910598656121", nama: "updates" },
  "1579264971148234752": { guildId: "1563026875016544287", nama: "codes" }, // The Woods
  "1563044810145931364": { guildId: "1563026875016544287", nama: "announcements" },
  "1563044836703998003": { guildId: "1563026875016544287", nama: "updates" },
  "1498913748772192410": { guildId: "1497954774279258184", nama: "code-game" }, // Paper To Plane
  "1498580333879230618": { guildId: "1497954774279258184", nama: "announcements" },
  "1498914137953275914": { guildId: "1497954774279258184", nama: "update-game" },
  "1060071649870884885": { guildId: "1060059704925098054", nama: "announcements" }, // Practical Basketball
  "1060071831622668358": { guildId: "1060059704925098054", nama: "updates" },
  "1573232393190514728": { guildId: "1572449401169772596", nama: "codes" }, // Fish for Secret Animals
  "1572450685600006165": { guildId: "1572449401169772596", nama: "announcement" },
  "1572450700217032824": { guildId: "1572449401169772596", nama: "game-updates" },
  "1575966903778672691": { guildId: "1575963981313474720", nama: "announcements" }, // Road to Area 51
  "1575966904517009739": { guildId: "1575963981313474720", nama: "update-log" },
  "1583501237045825577": { guildId: "1575963981313474720", nama: "community-news" },
  "1178627714748522536": { guildId: "1178626048821313586", nama: "announcements" }, // Skibidi Tower Defense
  "1182757236687245362": { guildId: "1178626048821313586", nama: "sub-news" },
  "1444946783057743903": { guildId: "1178626048821313586", nama: "update-log" },
  "1580407051983786115": { guildId: "1580292175906869372", nama: "annoucements" }, // Doomsday Defense (ejaan channel-nya memang begitu)
  "1580407034581491712": { guildId: "1580292175906869372", nama: "codes" },
  "1584247412925538344": { guildId: "1580292175906869372", nama: "updatelog" },
  "1551691084508307609": { guildId: "1551684901907210300", nama: "announcements" }, // Huss Valley
  "1551691086504923206": { guildId: "1551684901907210300", nama: "game-updates" },
  "1557013246823895061": { guildId: "1551684901907210300", nama: "sub-announcements" },
  "1579749106127998977": { guildId: "1579728667465224235", nama: "announcements" }, // Survive Dr Doom
  "1579749191628882000": { guildId: "1579728667465224235", nama: "codes" },
  "1579749134636810310": { guildId: "1579728667465224235", nama: "updates" },
  "1579749006324539523": { guildId: "1579728667465224235", nama: "common-questions" },
  "685130472224849932": { guildId: "685074259910852633", nama: "news" }, // Guardian Tales
  "1151174671023230996": { guildId: "685074259910852633", nama: "guides" },
  "1243132720004075571": { guildId: "685074259910852633", nama: "faq-frequent-issues" },
  "1427172717718929458": { guildId: "1410146553573802088", nama: "gift-code" }, // Sword x Staff
  "1427172679521407056": { guildId: "1410146553573802088", nama: "announcements" },
  "1516300871523238029": { guildId: "1410146553573802088", nama: "game-updates" },
  "1525131616605831300": { guildId: "1410146553573802088", nama: "dev-log" },
  "1254504632114352239": { guildId: "1254502244926361620", nama: "updates" }, // Fisch
  "1254504608676581376": { guildId: "1254502244926361620", nama: "announcements" },
  "1292973659341983848": { guildId: "1254502244926361620", nama: "sub-announcements" },
  "1523751763981893793": { guildId: "1254502244926361620", nama: "qa-alerts" },
  "706630209566146612": { guildId: "706613146156138557", nama: "announcements" }, // Driving Empire
  "763593853298671636": { guildId: "706613146156138557", nama: "updates" },
  "1060755561701965834": { guildId: "706613146156138557", nama: "changelog" },
  // RIVALS: servernya juga memuat Treasure Quest dan Super Golf, jadi `game` sengaja tidak dikunci di channel-channel ini.
  "1343344587258724362": { guildId: "170261767480410112", nama: "announcements" },
  "652632653895565362": { guildId: "170261767480410112", nama: "codes" },
  "554317618916360192": { guildId: "170261767480410112", nama: "updates" },
  "586706702649524234": { guildId: "586704051148816385", nama: "announcements" }, // Blox Fruits
  "586709988978851841": { guildId: "586704051148816385", nama: "game-updates" },
  "587000520791818251": { guildId: "586704051148816385", nama: "server-announcements" },
  "1352059967896555631": { guildId: "796246474589470761", nama: "announcements" }, // Evade
  "1352060296583184525": { guildId: "796246474589470761", nama: "change-log" },
  "1431782306275790960": { guildId: "796246474589470761", nama: "news" },
  "1352457733944905809": { guildId: "796246474589470761", nama: "faq" },
  "1353415857421815919": { guildId: "796246474589470761", nama: "codes" }, // thread "Codes" di forum #faq
  "946719766758973460": { guildId: "946719263866101821", nama: "game-news" }, // NIKKE
  "1037895627494916167": { guildId: "946719263866101821", nama: "cd-keys" },
  "946719788837797899": { guildId: "946719263866101821", nama: "discord-news" },
  "946719849361600562": { guildId: "946719263866101821", nama: "events" },
  "1464629301503594628": { guildId: "963760374543450182", nama: "game-updates" }, // Wuthering Waves
  "966212301747261452": { guildId: "963760374543450182", nama: "server-updates" },
  "1564579651710619688": { guildId: "962331206509281310", nama: "codes" }, // Get A Grip
  "1130183204666626128": { guildId: "1130182472924147854", nama: "update-logs" }, // Toilet Tower Defense
  "1130183265513394176": { guildId: "1130182472924147854", nama: "announcements" },
  "1560314485917614150": { guildId: "962331206509281310", nama: "game-updates" },
  "1092027939169763369": { guildId: "962331206509281310", nama: "announcements" },
  "1578183676036915230": { guildId: "1574625832016678944", nama: "codes" }, // Ability Craft
  "1578182828955541686": { guildId: "1574625832016678944", nama: "updates" },
  "1578182766548492461": { guildId: "1574625832016678944", nama: "game-announcements" },
  "1579629444715515935": { guildId: "1574625832016678944", nama: "server-announcements" },
  "1572445218983383040": { guildId: SHINOBI, nama: "codes" },
  "1572445806190137485": { guildId: SHINOBI, nama: "updates" },
  "1572407869205385388": { guildId: SHINOBI, nama: "announcements" },
  "1572434300400304138": { guildId: SHINOBI, nama: "change-logs" },
  "1572414035448561786": { guildId: SHINOBI, nama: "official-links" },
  "1576877913523888231": { guildId: CHOP, nama: "codes" },
  "1576877890530975805": { guildId: CHOP, nama: "updates" },
  "1576877880351391764": { guildId: CHOP, nama: "announcements" },
  "1576877678504452268": { guildId: CHOP, nama: "events" },
  "1576250868943290388": { guildId: SNIPE, nama: "codes" },
  "1573674628704894986": { guildId: SNIPE, nama: "announcements" },
  "1573674630286151742": { guildId: SNIPE, nama: "sub-announcements" },
  "1573674565916172348": { guildId: SNIPE, nama: "official-links" },
  "1578097667895197848": { guildId: BAI, nama: "announcements" },
  "1579867457919647896": { guildId: BAI, nama: "faq" },
  "1580907452281397258": { guildId: HALF, nama: "codes" },
  "1579948113358098512": { guildId: HALF, nama: "announcement" },
  "1579946549029634180": { guildId: HALF, nama: "update" },
  "1578862621753479369": { guildId: ROLL, nama: "codes" },
  "1561382360916688908": { guildId: ROLL, nama: "announcements" },
  "1579176385665179851": { guildId: ROLL, nama: "sub-announcements" },
  "1580169080932012133": { guildId: WINGS, nama: "codes" },
  "1579075121274945668": { guildId: WINGS, nama: "announcements" },
  "1579072736557408336": { guildId: WINGS, nama: "patch-notes" },
  "1583965856465944698": { guildId: GUFF, nama: "codes" },
  "1569722216608825475": { guildId: GUFF, nama: "announcements" },
  "1580050404404891751": { guildId: JCAFFIE, nama: "codes" },
  "741281919320195127": { guildId: JCAFFIE, nama: "announcements" },
  "1580542446713053204": { guildId: JCAFFIE, nama: "sub-announcement" },
  "1578581856667045888": { guildId: JCAFFIE, nama: "server-news" },
  "1575638168730992710": { guildId: PZA, nama: "announcements" },
  "1578532241943036014": { guildId: CHOP, nama: "tips-and-guides" },
  "1562986352641970276": { guildId: NEXUS, nama: "codes" },
  "1562857877297954987": { guildId: NEXUS, nama: "updates" },
  "1562635016541044808": { guildId: NEXUS, nama: "announcements" },
  "1545434511632769024": { guildId: PBL, nama: "codes" },
  "1515766176624410861": { guildId: PBL, nama: "update-log" },
  "1515766176171561050": { guildId: PBL, nama: "announcement" },
  "1572631291332001882": { guildId: ZYNAPSE, nama: "codes" },
  "1569614313881341963": { guildId: ZYNAPSE, nama: "updates" },
  "1569594057108226089": { guildId: ZYNAPSE, nama: "announcements" },
  "1570145014929948843": { guildId: MEKANIK, nama: "game-codes" },
  "1502177517770117251": { guildId: MEKANIK, nama: "announcements" },
  "1555382928861696113": { guildId: MEKANIK, nama: "sub-announcements" },
};

/**
 * Semua game KodeGG yang berbagi satu server resmi dengan `game` (server
 * ber-`mode`, mis. AFK Arena + AFK Arena: Companions). Game tanpa mode → [game].
 */
export function keluargaGame(game, daftar = SERVER_RESMI) {
  const s = daftar.find((x) => x.game === game || x.mode?.some((m) => m.game === game));
  if (!s?.mode) return [game];
  return [...new Set([s.game, ...s.mode.map((m) => m.game)])];
}

/** Daftar mode server resmi tempat `game` bernaung (lihat discord-mode.mjs); tanpa mode → null. */
export function modeGame(game, daftar = SERVER_RESMI) {
  return daftar.find((x) => x.mode?.length && (x.game === game || x.mode.some((m) => m.game === game)))?.mode ?? null;
}

/**
 * Tautan undangan server Discord RESMI sebuah game (termasuk game kedua di server yang
 * sama, mis. AFK Arena: Companions), atau null. Server komunitas tak ikut: tautannya tampil di
 * sebelah judul "Kode resmi dari developer" dan sebagai tombol "Discord resmi" di kepala halaman
 * game. `undanganMati` = undangannya kedaluwarsa (dicek 18 Des 2026 ke API Discord: 112 dari 113
 * hidup & menunjuk server yang benar); `undanganHabis` = tanggal (UTC) undangannya berhenti berlaku.
 */
export const undanganResmi = (game, now = Date.now()) => SERVER_RESMI.find((s) => !s.komunitas && !s.undanganMati && !(Date.parse(s.undanganHabis) <= now) && (s.game === game || s.mode?.some((m) => m.game === game)))?.invite ?? null;
