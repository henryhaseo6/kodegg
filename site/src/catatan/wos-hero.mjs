// Data hero Whiteout Survival untuk halaman /hero/ (21 Des 2026). Sumber utama: wiki resminya
// (whiteoutsurvival.wiki/hero/<nama>, 68 halaman dibaca 21 Des 2026, robots.txt membolehkan). Pembanding dan cara
// mendapatkan: panduan pemain di forum Discord resminya, ditempel pemilik situs hari yang sama.
// Patch 22 Des 2025 merombak skill beberapa hero lama. Panduan pemain dari 2024 masih menulis versi lamanya untuk
// Jeronimo, Natalia, Molly, Zinman, Flint, Philly, Alonso, Logan, Mia & Hector, jadi mereka memakai teks wiki.
// Angkanya skill Expedition di Lv. 5, dan skill senjata eksklusif di level maksimal.
//
// Skill = [nama, efek[], syarat?]. Efek = [siapa, stat, nilai, giliran?] atau { id, en } untuk yang tak bisa
// ditulis sebagai stat. Istilah stat memakai bahasa gamenya. siapa "" = semua pasukanmu.
const AT = "Attack", DF = "Defense", LT = "Lethality", HP = "Health", DD = "Damage Dealt", DT = "Damage Taken";
const x = (id, en) => ({ id, en });

export const KELAS = { I: "Infantry", L: "Lancer", M: "Marksman" };
/** Cara mendapatkan hero SSR. */
export const ASAL = { W: "Lucky Wheel", H: "Hall of Heroes", K: "State of Power, King of Icefield, Daily Deals, Hero Rally" };

const SIAPA = {
  I: ["Infantry", "Infantry"], L: ["Lancer", "Lancer"], M: ["Marksman", "Marksman"],
  IM: ["Infantry & Marksman", "Infantry & Marksman"], LM: ["Lancer & Marksman", "Lancer & Marksman"],
  e: ["musuh", "Enemy"], eI: ["Infantry musuh", "Enemy Infantry"], eM: ["Marksman musuh", "Enemy Marksman"],
  eIL: ["Infantry & Lancer musuh", "Enemy Infantry & Lancer"], eLM: ["Lancer & Marksman musuh", "Enemy Lancer & Marksman"], t: ["target", "Target"],
};
const giliran = (n, id) => (id ? `${n} giliran` : `${n} turn${n > 1 ? "s" : ""}`);

/** Satu skill → kalimat pendek. Murni. */
export function tulisSkill([, efek, s = {}], lang) {
  const id = lang === "id";
  const isi = efek.map((e) => {
    if (!Array.isArray(e)) return e[lang];
    const [w, stat, nilai, d] = e, n = w ? SIAPA[w][id ? 0 : 1] : "";
    return (id ? [stat, n, nilai] : [n, stat, nilai]).filter(Boolean).join(" ") + (d ? (id ? ` selama ${giliran(d, id)}` : ` for ${giliran(d, id)}`) : "");
  }).join(", ");
  const syarat = [
    s.p && (id ? `peluang ${s.p}%` : `${s.p}% chance`),
    s.k && (id ? `tiap ${giliran(s.k, id)}` : `every ${giliran(s.k, id)}`),
    s.h && (id ? `tiap ${s.h} serangan` : `every ${s.h} attacks`) + (s.oleh ? ` ${KELAS[s.oleh]}` : ""),
    s.d && (id ? `selama ${giliran(s.d, id)}` : `for ${giliran(s.d, id)}`),
  ].filter(Boolean);
  return isi[0].toUpperCase() + isi.slice(1) + (syarat.length ? ` (${syarat.join(", ")})` : "") + ".";
}

/** Skill Expedition senjata eksklusif: D = pasukan bertahan (Defender Troops), R = pasukan rally. Semuanya +15%. */
export const tulisSenjata = ([nama, untuk, stat], lang) => {
  const w = { D: ["pasukan bertahan", "Defender Troops"], R: ["pasukan rally", "Rally Troops"] }[untuk];
  return lang === "id" ? `${nama}: ${stat} ${w[0]} +15%.` : `${nama}: ${w[1]} ${stat} +15%.`;
};

// [nama, kelas, asal, skill[], senjata]
const G = (gen, hari, ...hero) => ({ gen, hari, hero: hero.map(([nama, kelas, asal, skill, senjata, bakat]) => ({ nama, kelas, asal: ASAL[asal] ?? asal, skill, senjata, bakat })) });

export const GENERASI = [
  G(18, null,
    ["Jordan", "I", "H", [["Blessings of the Deep", [["", HP, "+25%"]]], ["Tsunami Strike", [["LM", LT, "+30%"], ["e", DF, "-30%", 1]], { k: 2 }], ["Unbreakable Dam", [x("Infantry menerima 25% lebih sedikit damage dari serangan biasa dan 30% dari skill", "Infantry take 25% less damage from normal attacks and 30% less from skills")]]], ["Wavebreaker", "D", DF]],
    ["Nikola", "L", "W", [["Static Frailty", [["e", AT, "-25%"]]], ["Static Tips", [["L", DD, "+60%"], ["t", DF, "-25%", 1]]], ["Resonance Upgrade", [["IM", DT, "-15%"], ["IM", DD, "+15%"]]]], ["Stormbolt", "R", DF]],
    ["Aisha", "M", "K", [["Fire Armor", [["", DT, "-25%"]]], ["Scorching Tides", [["eIL", DF, "-60%"], ["M", AT, "+60%"]], { k: 3, d: 1 }], ["Light Blast", [x("Serangan Marksman memberi 100% damage tambahan ke semua musuh", "Marksman attacks deal 100% extra damage to all enemies")], { p: 20 }]], ["Glitterflame Staff", "D", LT]]),
  G(17, null,
    ["Aiden", "I", "W", [["Starfire Wall", [["", DF, "+50%"]], { p: 40, d: 1 }], ["Scarlet Brigade", [["", AT, "+15%"], ["", DF, "+10%"]]], ["Rush", [["", AT, "+50%"]], { k: 2, d: 1 }]], ["Burning Fist", "D", AT]],
    ["Bertha", "L", "K", [["Dissection", [["", LT, "+25%"]]], ["Vengeance", [["L", DD, "+125%"], ["M", AT, "+30%", 1]], { h: 2, oleh: "L" }], ["Lethal Precision", [["L", DD, "+60%"], ["t", DT, "+25%", 1]]]], ["Adjudicator", "D", LT]],
    ["Eleanor", "M", "H", [["Theoretical Advantage", [["e", DF, "-25%"]]], ["Pierce Caliber", [x("Marksman memberi 100% damage tambahan (peluang 50%)", "Marksmen deal 100% extra damage (50% chance)"), ["M", DD, "+40%", 1]]], ["Trajectoids", [x("Damage Marksman ke Marksman musuh +60%", "Marksman damage to enemy Marksmen +60%")], { h: 2 }]], ["The Warden", "R", LT]]),
  G(16, 1160,
    ["Seigel", "I", "K", [["Armor of Night", [["", HP, "+25%"]]], ["Night's Defense", [["I", AT, "-20%"], ["eLM", AT, "-35%"]]], ["Vanguard of Eternity", [x("Infantry menerima 25% lebih sedikit damage dari serangan biasa dan 30% dari skill", "Infantry take 25% less damage from normal attacks and 30% less from skills")]]], ["Blacklight Halberd", "D", LT]],
    ["Ursar", "L", "H", [["Forest Spores", [["e", AT, "-25%"]]], ["Horn of the Ancients", [["LM", LT, "+30%", 2], ["e", DF, "-30%", 1]]], ["Poison Tips", [["L", DD, "+100%"], ["t", DT, "+25%", 1]], { h: 2 }]], ["Progenitor Spear", "R", AT]],
    ["Aisling", "M", "W", [["Songs of the Ancestors", [["", DD, "+20%"]]], ["Rock Storm", [["M", DD, "+150%"], ["e", DD, "-30%", 1]], { k: 3 }], ["Forest Fury", [x("Serangan Marksman memberi 40% damage tambahan ke semua musuh", "Marksman attacks deal 40% extra damage to all enemies")], { k: 3 }]], ["Cord of Destiny", "D", DF]]),
  G(15, 1080,
    ["Hank", "I", "H", [["Roaring Rage", [["", LT, "+25%"]]], ["Flying Sparks", [["", DD, "+25%"], ["", DT, "-25%"]], { h: 5, oleh: "I", d: 2 }], ["Raging Force", [["eI", DT, "+30%"], ["eM", DD, "-30%"]], { k: 4, d: 2 }]], ["Roaring Rage", "D", HP]],
    ["Estrella", "L", "W", [["Corrosive Color", [["e", DF, "-25%"]]], ["Dawn Canvas", [["", AT, "+15%"], ["", DF, "+10%"]]], ["Splendid Scene", [["I", DT, "-25%"], ["L", DD, "+25%"]]]], ["Dreamscape Painting", "D", AT]],
    ["Viveca", "M", "K", [["Nightfall Legion", [["", AT, "+25%"]]], ["Shadow World", [x("Serangan Marksman memberi 100% damage tambahan ke semua musuh", "Marksman attacks deal 100% extra damage to all enemies")], { p: 20 }], ["Children of the Mist", [["I", DT, "-10%"], ["M", DD, "+10%"]]]], ["Dark Star", "R", LT]]),
  G(14, 1000,
    ["Elif", "I", "W", [["Shackling Veil", [["e", AT, "-25%"]]], ["Slash Formation", [["", AT, "+15%"], ["", DF, "+10%"]]], ["Enchanting Tapestry", [x("Infantry mendapat Shield sebesar 30% Attack setiap menyerang", "Infantry gain a Shield worth 30% of Attack whenever they attack")], { d: 1 }]], ["Moonscar", "D", DF]],
    ["Dominic", "L", "K", [["Mystic Mechanism", [["", DD, "+20%"]]], ["Spiky Assault", [["L", DD, "+60%"], ["t", DT, "+25%", 1]]], ["Mirror Maze", [["IM", DT, "-15%"], ["IM", DD, "+15%"]]]], ["Exobox", "R", LT]],
    ["Cara", "M", "H", [["Smoky Encounter", [["e", LT, "-20%"]]], ["Mech Pet", [x("Damage serangan biasa +30%", "Normal attack damage +30%")]], ["Witch's Wrath", [x("Damage Marksman ke Lancer musuh +40% dan ke Marksman musuh +20%", "Marksman damage to enemy Lancers +40% and to enemy Marksmen +20%")], { h: 2 }]], ["Velocomet", "D", LT]]),
  G(13, 920,
    ["Gisela", "I", "K", [["Alloyed Defense", [["I", DF, "+30%"]]], ["Scavengeworks", [["", DF, "+50%"]], { p: 40, d: 1 }], ["Trial Shield", [["", DT, "-50%"]], { p: 40 }]], ["Helacore", "D", AT]],
    ["Flora", "L", "H", [["Enmiring Vines", [["e", DT, "+50%"]], { p: 50 }], ["Plantage", [["I", DT, "-25%"], ["L", DD, "+25%"]]], ["Confusion Pollen", [["eI", DT, "+30%"], ["eM", DD, "-30%"]], { k: 4, d: 2 }]], ["Kernel of Plenty", "D", HP]],
    ["Vulcanus", "M", "W", [["Raging Storm", [["e", AT, "-20%"]]], ["Breaker Steel", [["", DD, "+100%"], x("target menerima 15% damage lebih besar dari serangan berikutnya", "the target takes 15% more damage from the next attack")], { h: 5 }], ["True Strike", [["eIL", DF, "-60%"], ["M", AT, "+60%"]], { k: 3, d: 1 }]], ["Doom Sigil", "R", AT]]),
  G(12, 840,
    ["Hervor", "I", "H", [["Call For Blood", [["", LT, "+25%"]]], ["Undying", [x("Infantry menerima 25% lebih sedikit damage dari serangan biasa dan 30% dari skill", "Infantry take 25% less damage from normal attacks and 30% less from skills")]], ["Battlethirsty", [["I", DT, "-15%"], ["I", DD, "+10%"]]]], ["Hammer of Sathla", "D", DF]],
    ["Karol", "L", "W", [["In the Wings", [["", DT, "-20%"]]], ["Shieldbreaker", [x("Damage ke Lancer musuh +30% dan ke Infantry musuh +25%", "Damage to enemy Lancers +30% and to enemy Infantry +25%")]], ["Standard of Ages", [["", AT, "+15%"], ["", DF, "+10%"]]]], ["Spirit of Winterwind", "R", AT]],
    ["Ligeia", "M", "K", [["Nerf Poison", [["e", DF, "-25%"]]], ["Corrosion", [["M", DD, "+100%"], ["t", DT, "+25%", 1]], { h: 2 }], ["Toxic Tip", [["M", DD, "+100%"], ["t", DD, "-20%", 1]], { h: 2 }]], ["Fateweaver", "D", LT]]),
  G(11, 760,
    ["Eleonora", "I", "W", [["Scorching Sun", [["", HP, "+25%"]]], ["Solaris Nexus", [["I", DT, "-10%"], ["M", DD, "+10%"]]], ["Soaring Flame", [["", DD, "+25%"], ["", DT, "-25%"]], { h: 5, oleh: "I", d: 2 }]], ["Scepter of Solaris", "D", HP]],
    ["Lloyd", "L", "K", [["Bird Invasion", [["e", LT, "-20%"]]], ["Iceflare Bomb", [["L", AT, "+150%"], ["e", LT, "-30%", 1]], { k: 3 }], ["Ingenious Mastery", [["", LT, "+50%"]], { p: 40 }]], ["Mastercraft Treasure", "D", AT]],
    ["Rufus", "M", "H", [["Inferno Regiment", [["", AT, "+25%"]]], ["Armor Crush", [["M", DD, "+60%"], ["t", DT, "+25%", 1]]], ["Wrathful Quake", [["e", LT, "-50%"]], { p: 20, d: 2 }]], ["Meteor Blaster", "R", AT]]),
  G(10, 680,
    ["Gregory", "I", "K", [["Legion of the Sun", [["", AT, "+15%"], ["", DF, "+10%"]]], ["Charged Assault", [x("Serangan biasa menjadi critical", "Normal attacks deal critical damage")], { p: 25 }], ["Unbroken", [["I", DT, "-20%"]]]], ["Solarsword", "D", LT]],
    ["Freya", "L", "H", [["Fog of War", [["e", AT, "-20%"]]], ["Blood Moon Scythe", [x("Serangan tambahan sebesar 100% damage", "An extra strike dealing 100% damage")], { p: 50 }], ["Night's Vengeance", [["IM", DT, "-15%"], ["IM", DD, "+15%"]]]], ["Blood Moon Scythe", "D", DF]],
    ["Blanchette", "M", "W", [["Armed to the Teeth", [["", LT, "+25%"]]], ["Blood Hunter", [["M", DD, "+75%"]], { k: 3 }], ["Crimson Sniper", [x("Damage Marksman ke Lancer musuh +40% dan ke Marksman musuh +20%", "Marksman damage to enemy Lancers +40% and to enemy Marksmen +20%")], { h: 2 }]], ["Wolf Hunter", "R", LT]]),
  G(9, 600,
    ["Magnus", "I", "H", [["Rapacious", [["", AT, "+25%"]]], ["Iron Phalanx", [["I", DF, "+50%"]], { p: 40, d: 1 }], ["Iceman", [["I", DT, "-10%"], ["M", DD, "+10%"]]]], ["Storm Axe", "D", HP]],
    ["Fred", "L", "W", [["Hydraulic Suppression", [["e", LT, "-20%"]]], ["Acidification", [["eI", DT, "+20%"]]], ["Floodbringer", [["L", DD, "+200%"], x("Damage Dealt musuh -20% di giliran berikutnya", "enemy Damage Dealt -20% on the next turn")], { h: 4 }]], ["Blazebearer", "R", AT]],
    ["Xura", "M", "K", [["Fungal Fog", [["", DT, "-20%"]]], ["Piercing Arrow", [["M", DD, "+100%"], ["t", DT, "+25%", 1]], { h: 2 }], ["Unorthodoxy", [["M", DD, "+15%"], ["M", DT, "-10%"]]]], ["Witch Mask", "D", AT]]),
  G(8, 520,
    ["Gatot", "I", "W", [["Golden Guard", [["I", DF, "+30%"]]], ["King's Bestowal", [x("Infantry mendapat Shield sebesar 30% Attack setiap menyerang", "Infantry gain a Shield worth 30% of Attack whenever they attack")], { d: 1 }], ["Royal Legion", [["e", AT, "-25%"]]]], ["Golden Fang", "D", DF]],
    ["Sonya", "L", "K", [["Treasure Hunter", [["", DD, "+20%"]]], ["Bounty Temptation", [["L", DD, "+75%"], ["", AT, "+25%", 1]], { h: 2 }], ["Torrential Impact", [x("Lancer memberi 250% damage dan membuat target stun 1 giliran", "Lancers deal 250% damage and stun the target for 1 turn")], { k: 5 }]], ["Mangrove Frog", "D", LT]],
    ["Hendrik", "M", "H", [["Worm's Ravage", [["e", DF, "-25%"]]], ["Armor of Barnacles", [["", DF, "+30%"]], { k: 4, d: 2 }], ["Dagon's Heir", [x("Marksman memberi 40% damage ke semua musuh", "Marksmen deal 40% damage to all enemies")], { k: 3 }]], ["Abyss Diver", "R", AT]]),
  G(7, 440,
    ["Edith", "I", "K", [["Strategic Balance", [["M", DT, "-20%"], ["L", DD, "+20%"]]], ["Ironclad", [["I", DT, "-20%"]]], ["Steel Sentinel", [["", HP, "+25%"]]]], ["Charm Toolkit", "D", HP]],
    ["Gordon", "L", "H", [["Venom Infusion", [["L", DD, "+100%"], ["t", DD, "-20%", 1]], { h: 2 }], ["Chemical Terror", [["L", DD, "+150%"], ["e", DD, "-30%"]], { k: 3, d: 1 }], ["Toxic Release", [["eI", DT, "+30%"], ["eM", DD, "-30%"]], { k: 4, d: 2 }]], ["Bonecrux Venom", "R", LT]],
    ["Bradley", "M", "W", [["Veteran's Might", [["", AT, "+25%"]]], ["Power Shot", [x("Damage ke Lancer musuh +30% dan ke Infantry musuh +25%", "Damage to enemy Lancers +30% and to enemy Infantry +25%")]], ["Tactical Assistance", [["", DD, "+30%"]], { k: 4, d: 2 }]], ["Thunder Cannon", "D", AT]]),
  G(6, 360,
    ["Wu Ming", "I", "H", [["Shadow's Evasion", [x("Infantry menerima 25% lebih sedikit damage dari serangan biasa dan 30% dari skill", "Infantry take 25% less damage from normal attacks and 30% less from skills")]], ["Crescent Uplift", [["", DD, "+20%"]]], ["Elemental Resonance", [x("Damage skill +25%", "Skill damage +25%")]]], ["Dragonslayer", "D", DF]],
    ["Renee", "L", "W", [["Nightmare Trace", [x("Lancer memasang Dream Mark yang memberi 200% damage tambahan di giliran berikutnya", "Lancers place a Dream Mark that deals 200% extra damage on the next turn")], { k: 2 }], ["Dreamcatcher", [x("Damage Lancer ke target ber-Dream Mark +150%", "Lancer damage to targets with a Dream Mark +150%")]], ["Dreamslice", [x("Damage semua pasukan ke target ber-Dream Mark +75%", "All troops' damage to targets with a Dream Mark +75%")]]], ["Illusion Magiball", "R", LT]],
    ["Wayne", "M", "K", [["Thunder Strike", [x("Semua pasukan melakukan serangan tambahan sebesar 100% damage", "All troops make an extra attack dealing 100% damage")], { k: 4 }], ["Roundabout Hit", [x("Damage Marksman ke Lancer musuh +40% dan ke Marksman musuh +20%", "Marksman damage to enemy Lancers +40% and to enemy Marksmen +20%")], { h: 2 }], ["Fleet", [x("Crit Rate +25%", "Crit Rate +25%")]]], ["Power Boomerang", "D", LT]]),
  G(5, 270,
    ["Hector", "I", "W", [["Survival Instincts", [["", DT, "-50%"]], { p: 40 }], ["Rampant", [["I", DD, "+200%"], ["M", DD, "+100%"], x("berlaku untuk 10 serangan, dan tiap serangan bonusnya tinggal 85% dari yang sebelumnya", "for 10 attacks, with each boost being 85% of the previous one")]], ["Blitz", [x("Serangan memberi 200% damage", "Attacks deal 200% damage")], { p: 25 }]], ["Steel Fangs", "D", AT]],
    ["Norah", "L", "K", [["Combined Arms", [["IM", DT, "-15%"], ["IM", DD, "+15%"]]], ["Sneak Strike", [x("Lancer memberi 100% damage tambahan ke semua musuh", "Lancers deal 100% extra damage to all enemies")], { p: 20 }], ["Momentum", [["", DD, "+25%"], ["", DT, "-25%"]], { h: 5, oleh: "L", d: 2 }]], ["Snow Cruiser", "D", DF]],
    ["Gwen", "M", "H", [["Eagle Vision", [["t", DT, "+25%"]]], ["Air Dominance", [["", DD, "+100%"], x("target menerima 15% damage lebih besar dari serangan berikutnya", "the target takes 15% more damage from the next attack")], { h: 5 }], ["Blastmaster", [x("Marksman memberi 50% damage tambahan ke semua musuh", "Marksmen deal 50% extra damage to all enemies")], { h: 4 }]], ["Wings of Hope", "R", LT]]),
  G(4, 195,
    ["Ahmose", "I", "K", [["Viper Formation", [["LM", DT, "-30%"], ["I", DT, "-70%"]], { h: 4, oleh: "I", d: 2 }], ["Prayer of Flame", [["I", DD, "+100%"]]], ["Blade of Light", [["I", DD, "+60%"], ["t", DT, "+25%", 1]]]], ["Guardian's Relic", "D", HP]],
    ["Reina", "L", "H", [["Assassin's Instinct", [x("Damage serangan biasa +30%", "Normal attack damage +30%")]], ["Swift Jive", [x("Menghindari serangan biasa", "Dodge normal attacks")], { p: 20 }], ["Shadow Blade", [x("Lancer melakukan serangan tambahan sebesar 200% damage", "Lancers make an extra attack dealing 200% damage")], { p: 25 }]], ["Raikiri", "R", LT]],
    ["Lynn", "M", "W", [["Song of Lion", [["", DD, "+50%"]], { p: 40 }], ["Melancholic Ballad", [["e", DD, "-20%"]]], ["Oonai Cadenza", [["M", AT, "+5%"], x("terus bertumpuk sampai pertempuran selesai", "stacking until the battle ends")], { h: 3 }]], ["Ella's Tear", "D", LT]]),
  G(3, 120,
    ["Logan", "I", "H", [["Lion's Might", [["e", AT, "-20%"]]], ["Lion Intimidation", [["", DT, "-20%"]]], ["Leader Inspiration", [["", HP, "+25%"]]]], ["Fists of Steel", "D", DF]],
    ["Mia", "L", "W", [["Bad Luck Streak", [["t", DT, "+50%"]], { p: 50 }], ["Lucky Charm", [["", DD, "+50%"]], { p: 50 }], ["Ritual Deciphering", [["", DT, "-50%"]], { p: 40 }]], ["Fate Crystal", "R", AT]],
    ["Greg", "M", "K", [["Sword of Justice", [["", DD, "+40%"]], { p: 20, d: 3 }], ["Deterrence of Law", [["e", DD, "-50%"]], { p: 20, d: 2 }], ["Law and Order", [["", HP, "+25%"]]]], ["State Edict", "R", HP]]),
  G(2, 40,
    ["Flint", "I", "W", [["Pyromaniac", [["I", DD, "+100%"]]], ["Burning Resolve", [["", AT, "+25%"]]], ["Immolation", [["", LT, "+25%"]]]], ["Dragonbane", "D", AT]],
    ["Philly", "L", "K", [["Vigor Tactics", [["", AT, "+15%"], ["", DF, "+10%"]]], ["Dosage Boost", [x("Serangan memberi 200% damage", "Attacks deal 200% damage")], { p: 25 }], ["Energizing Shot", [["", DT, "-50%"]], { p: 40 }]], ["Pharmacologica", "D", HP]],
    ["Alonso", "M", "H", [["Onslaught", [["", LT, "+50%"]], { p: 40 }], ["Iron Strength", [["e", DD, "-50%"]], { p: 20, d: 2 }], ["Poison Harpoon", [["", DD, "+50%"]], { p: 50 }]], ["Captain Ahab", "R", LT]]),
  G(1, 0,
    ["Jeronimo", "I", "Hall of Chiefs (Gen 1), VIP Packs", [["Battle Manifesto", [["", DD, "+25%"]]], ["Swordmentor", [["", AT, "+25%"]]], ["Expert Swordsmanship", [["", DD, "+30%"]], { k: 4, d: 2 }]], ["Dawnbreak", "R", AT], ["Natural Leader", [["", LT, "+15%"], ["", HP, "+15%"]]]],
    ["Natalia", "I", "1st Purchase, VIP Packs", [["Feral Protection", [["", DT, "-50%"]], { p: 40 }], ["Queen of the Wild", [["", AT, "+25%"]]], ["Call of the Wild", [["", DD, "+25%"]]]], ["Gale Force", "R", LT], ["Ursus Strength", [["", AT, "+10%"], ["", DF, "+10%"]]]],
    ["Molly", "L", "7 Daily Sign-in Gift, Hero Recruitment, Lighthouse Intel, Hall of Heroes", [["Snow's Grace", [["", DT, "-50%"]], { p: 40 }], ["Ice Dominion", [["", DD, "+50%"]], { p: 50 }], ["Youthful Rage", [["", DD, "+25%"]]]], ["Yeti Spirit", "D", LT]],
    ["Zinman", "M", "Lucky Wheel, Daily Deals", [["Implacable", [["", DF, "+10%"], ["", HP, "+10%"]]], ["Bastionist", [x("Biaya resource upgrade bangunan -15% dan kecepatannya +15%", "Building upgrades cost 15% less and finish 15% faster")]], ["Positional Battler", [["", LT, "+25%"]]]], ["Woodpecker", "D", AT]]),
];

const biasa = (nama, kelas, asal, skill) => ({ nama, kelas, asal, skill });
const REKRUT = "Hero Recruitment, Lighthouse Intel, Exploration";
export const EPIC = [
  biasa("Sergey", "I", REKRUT, [["Defenders' Edge", [["", DT, "-20%"]]], ["Weaken", [["e", AT, "-20%"]]]]),
  biasa("Jessie", "L", "Hero Recruitment, Lighthouse Intel", [["Stand of Arms", [["", DD, "+25%"]]], ["Bulwarks", [["", DT, "-20%"]]]]),
  biasa("Patrick", "L", "Hero Recruitment, Lighthouse Intel", [["Super Nutrients", [["", HP, "+25%"]]], ["Caloric Booster", [["", AT, "+25%"]]]]),
  biasa("Lumak Bokan", "L", "Hero Recruitment", [["Tactical Deception", [["e", DD, "-20%"]]], ["Emerald Warrior", [x("Kecepatan march saat berburu +100%", "Hunting March Speed +100%")]]]),
  biasa("Ling Xue", "L", null, [["Fearsome Aura", [["e", AT, "-20%"]]], ["Total Control", [x("Training Speed +20%", "Training Speed +20%")]]]),
  biasa("Bahiti", "M", "Furnace Lv. 4, Hero Recruitment, Lighthouse Intel", [["Sixth Sense", [["", DT, "-20%"]]], ["Fluorescence", [["", DD, "+50%"]], { p: 50 }]]),
  biasa("Gina", "M", "Gina's Revenge", [["Endurance Training", [x("Biaya Stamina -20%", "Stamina cost -20%")]], ["Quick Paced", [x("Kecepatan march di Wilderness +100%", "Wilderness March Speed +100%")]]]),
  biasa("Jasser", "M", "Hero Recruitment", [["Tactical Genius", [["", DD, "+25%"]]], ["Enlightened Warfare", [x("Research Speed +15%", "Research Speed +15%")]]]),
  biasa("Seo-yoon", "M", "Hero Recruitment", [["Rallying Beat", [["", AT, "+25%"]]], ["Soothing Dance", [x("Kecepatan penyembuhan di Infirmary +50%", "Infirmary Healing Speed +50%")]]]),
];
export const RARE = [
  biasa("Smith", "I", REKRUT, [["Burnished Iron", [x("Produksi Iron Mine di kota +25%", "City Iron Mine Output +25%")]], ["Craftsmanship", [x("Iron Gathering Speed +25%", "Iron Gathering Speed +25%")]]]),
  biasa("Eugene", "I", REKRUT, [["Woodland Inheritor", [x("Produksi Sawmill di kota +25%", "City Sawmill Output +25%")]], ["Master Woodcutter", [x("Wood Gathering Speed +25%", "Wood Gathering Speed +25%")]]]),
  biasa("Charlie", "L", REKRUT, [["Demolitions Expert", [x("Produksi Coal Mine di kota +25%", "City Coal Mine Output +25%")]], ["Coal Extraction", [x("Coal Gathering Speed +25%", "Coal Gathering Speed +25%")]]]),
  biasa("Cloris", "M", REKRUT, [["Top Hunter", [x("Produksi Hunter's Hut di kota +25%", "City Hunter's Hut Output +25%")]], ["Predator", [x("Meat Gathering Speed +25%", "Meat Gathering Speed +25%")]]]),
];

export default {
  ket: {
    id: `Semua ${GENERASI.reduce((n, g) => n + g.hero.length, 0) + EPIC.length + RARE.length} hero Whiteout Survival menurut generasinya, lengkap dengan cara mendapatkannya dan skill Expedition di Lv. 5.`,
    en: `All ${GENERASI.reduce((n, g) => n + g.hero.length, 0) + EPIC.length + RARE.length} Whiteout Survival heroes by generation, with how to get them and their Expedition skills at Lv. 5.`,
  },
  topik: { id: "Semua Generasi, Skill & Cara Dapat", en: "All Generations, Skills & Sources" },
  sumber: {
    url: "https://www.whiteoutsurvival.wiki/",
    id: ["Skill dicocokkan dengan", "wiki resmi Whiteout Survival", "pada 21 Desember 2026, termasuk hero lama yang skill-nya dirombak pada Desember 2025. Cara mendapatkannya dari wiki itu dan panduan pemain di forum Discord resminya."],
    en: ["Skills were checked against the", "official Whiteout Survival wiki", "on 21 December 2026, including the older heroes whose skills were reworked in December 2025. How to get them comes from that wiki and from player guides on the official Discord forum."],
  },
  baca: {
    id: "Kalau tidak disebut tipenya, efeknya berlaku untuk semua pasukanmu. Skill Expedition dipakai saat kamu membawa 3 hero, misalnya untuk rally, berburu, dan menyerang kota.",
    en: "If no troop type is named, the effect applies to all your troops. Expedition skills are used when you bring 3 heroes, for example in rallies, hunts and city attacks.",
  },
  hari: {
    id: "Harinya dihitung sejak state dibuka, dari Server Timeline di wiki resminya (Mei 2026). Itu perkiraan kasar, dan Gen 17 serta 18 belum tercantum di sana.",
    en: "Days are counted from when the state opened, taken from the Server Timeline on the official wiki (May 2026). It is a rough outline, and Gen 17 and 18 are not listed there yet.",
  },
  generasi: GENERASI, epic: EPIC, rare: RARE,
};
