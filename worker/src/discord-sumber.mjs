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
  { guildId: "1571332677007704127", game: "anime-pixel-legends", platform: "roblox", server: "Anime Pixel Legends", invite: "https://discord.gg/zdR76HZvra" },
  { guildId: "602275027802652673", game: "adoptme", platform: "roblox", server: "Adopt Me!", invite: "https://discord.gg/adoptme" },
  { guildId: "586704051148816385", game: "bloxfruits", platform: "roblox", server: "Blox Fruits", invite: "https://discord.gg/bloxfruits" },
  { guildId: "1376308559536455721", game: "nights99", platform: "roblox", server: "99 Nights in the Forest", invite: "https://discord.gg/nightsintheforest" },
  { guildId: "482699890741477376", game: "murder-mystery-2", platform: "roblox", server: "Murder Mystery 2", invite: "https://discord.gg/pnpbbtZ" },
  { guildId: "170261767480410112", game: "rivals", platform: "roblox", server: "Nosniy Games", invite: "https://discord.gg/ngUdx22" },
  { guildId: "1254502244926361620", game: "fisch", platform: "roblox", server: "Fisch", invite: "https://discord.gg/cuKz5SK3md" },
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
  { guildId: "1567118206815051927", game: "ragdoll-soccer", platform: "roblox", server: "Ragdoll Soccer", invite: "https://discord.gg/j5Sxqky5CW" },
  { guildId: "1568452897853677630", game: "voxel-wars", platform: "roblox", server: "Voxel Wars", invite: "https://discord.gg/WnHSS4ZdEZ" },
  { guildId: "1551684901907210300", game: "escape-huss-valley", platform: "roblox", server: "Huss Valley", invite: "https://discord.gg/hussvalleyhq" },
  { guildId: "706613146156138557", game: "driving-empire", platform: "roblox", server: "Driving Empire Community", invite: "https://discord.gg/driving" },
  { guildId: "1416561349387096237", game: "illegal-soccer", platform: "roblox", server: "Repotted", invite: "https://discord.gg/repotted" },
  { guildId: "1035306790222561414", game: "attack-on-titan-revolution", platform: "roblox", server: "Attack on Titan Revolution [AoTR]", invite: "https://discord.gg/aotrevolution" },
  { guildId: "522681957373575168", game: "gi", platform: "mobile", server: "Genshin Impact Official", invite: "https://discord.gg/genshinimpact" },
  { guildId: "884849473329692723", game: "hsr", platform: "mobile", server: "Honkai: Star Rail Official", invite: "https://discord.gg/honkaistarrail" },
  { guildId: "951972846152859699", game: "zzz", platform: "mobile", server: "Zenless Zone Zero Official", invite: "https://discord.gg/zenlesszonezero" },
  { guildId: "418652140454674432", game: "hi3", platform: "mobile", server: "Honkai Impact Official", invite: "https://discord.gg/hi3" },
  { guildId: "963760374543450182", game: "wuwa", platform: "mobile", server: "Wuthering Waves Official", invite: "https://discord.gg/wutheringwaves" },
  { guildId: "928141101846650890", game: "r1999", platform: "mobile", server: "Reverse: 1999", invite: "https://discord.gg/reverse1999" },
  { guildId: "1224197061889757204", game: "nte", platform: "mobile", server: "NTE Global Official", invite: "https://discord.gg/nte" },
  { guildId: "441477431501783060", game: "afka", platform: "mobile", server: "AFK Arena", invite: "https://discord.gg/afkarena" },
  { guildId: "973157270554804264", game: "wos", platform: "mobile", server: "Whiteout Survival", invite: "https://discord.gg/whiteoutsurvival" },
];

/** guildId → entri server resmi. */
export const PETA_SERVER = new Map(SERVER_RESMI.map((s) => [s.guildId, s]));
