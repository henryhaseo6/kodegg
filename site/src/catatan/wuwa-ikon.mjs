// Ikon senjata, Echo, Sonata, dan bahan Wuthering Waves untuk halaman topiknya (`ikon` di wuwa-topik-alat.mjs), plus potret Resonator.
// Gambarnya karya Kuro Games, dari wiki komunitasnya (wutheringwaves.fandom.com, lewat api.php), dikecilkan ke 96 px di server sendiri.
// Nama baru: tambah di sini, lalu jalankan `node site/scripts/ambil-ikon-wuwa.mjs`. Yang tak punya gambar disebutkan, dan teksnya tetap tampil.
import { NAMA, potret } from "./wuwa-karakter.mjs";

const TINGKAT = ["LF", "MF", "HF", "FF"];
/** Bahan bertingkat: [nama keluarga, tingkat dari yang terendah, nama lengkap satu tingkat]. */
export const KELUARGA = [
  ...["Mech Core", "Exoswarm Core", "Warborn Core", "Autopuppet Kernel", "Howler Core", "Carved Crystal", "Waveworn Shard", "Tidal Residuum", "Polygon Core"].map((k) => [k, TINGKAT, (t) => `${t} ${k}`]),
  ["Polarizer", ["Broken Wing", "Monowing", "Polywing", "Layered Wing"], (t) => `${t} Polarizer`],
  ["Metallic Drip", ["Inert", "Reactive", "Polarized", "Heterized"], (t) => `${t} Metallic Drip`],
  ["String", ["Spliced", "Broken", "Solidified", "Melodic"], (t) => `${t} String`],
  ["Whisperin Core", TINGKAT, (t) => `${t} Whisperin Core`],
  ["Helix", ["Lento", "Adagio", "Andante", "Presto"], (t) => `${t} Helix`],
  ["Combustor", ["Incomplete", "Aftertune", "Remnant", "Reverb"], (t) => `${t} Combustor`],
  ["Exoswarm Pendant", ["Fractured", "Worn", "Chipped", "Intact"], (t) => `${t} Exoswarm Pendant`],
  ["Etched Stone", ["Rain", "Drizzle", "Shower", "Storm"], (t) => `${t}-Etched Stone`],
];
export const SENJATA = [
  "Nightmare's Desire", "Whispers of Sirens", "Cosmic Ripples", "Rime-Draped Sprouts", "Radiant Dawn", "Augment", "Starfield Calibrator", "Discord",
  "Broadblade#41", "Broadblade of Voyager", "Radiance Cleaver", "Dauntless Evernight", "Everbright Polestar", "Emerald of Genesis", "Feather Edge",
  "Endless Collapse", "Forged Dwarf Star", "Stringmaster", "Glint of Clouds", "Frostburn", "Blazing Brilliance",
  "Azure Oath", "Emerald Sentence", "Lumingloss", "Fables of Wisdom",
  "Blooming Jadehaven", "Lethean Elegy", "Waltz in Masquerade", "Unspoken Rue", "Red Spring",
  "Stellar Symphony", "Variation", "Call of the Abyss", "Rectifier of Voyager", "Rectifier#25", "Comet Flare",
  "Thousandfold Deliverance", "Thunderflare Dominion", "Verdant Summit", "Lustrous Razor", "Aureate Zenith", "Autumntrace",
  "Moongazer's Sigil", "Verity's Handle", "Aether Strike", "Stonard",
  "Spectrum Blaster", "Static Mist", "Phasic Homogenizer", "The Last Dance", "Solar Flame", "Relativistic Jet",
  "Daybreaker's Spine", "Pulsation Bracer", "Celestial Spiral", "Abyss Surges", "Blazing Justice", "Hollow Mirage",
  "Firstlight's Herald", "Kumokiri", "Wildfire Mark", "Meditations on Mercy", "Lullaby", "Cadenza", "Freeze Frame", "Solsworn Ciphers", "Commando of Conviction", "Defier's Thorn", "Guardian Sword", "Unflickering Valor", "Overture", "Bloodpact's Pledge", "Woodland Aria", "Romance in Farewell", "Fusion Accretion",
];
export const ECHO = [
  "Polemos", "Hyvatia", "Voidwing Moth", "Nameless Explorer", "Impermanence Heron", "Reactor Husk", "Fallacy of No Return", "Sigillum", "Inferno Rider",
  "Reminiscence: Denia", "Calamity Effigy", "Reminiscence: Threnodian - Voidborne Construct",
  "Thousand-Puppet Pavilion", "Nightmare: Crownless", "Reminiscence: Suhsin the Inevitable", "Nightmare: Tempest Mephis", "Bell-Borne Geochelone",
  "Myriad Snare: Rustfire Chassis", "The False Sovereign", "Porcelain Picket", "Stone Picket", "Kernel Puppet: Grief", "Kernel Puppet: Fright",
  "Lady of the Sea", "Twin Nova: Nebulous Cannon", "Forbidden Bastion", "Reminiscence: Threnodian - Leviathan", "Formrender", "Skywatch Lancer", "Glommoth", "Nightmare: Feilian Beringal", "Reminiscence: Fenrico", "Reminiscence: Fleurdelys", "Nightmare: Kelpie", "Glacio Drake", "Fusion Drake", "Spectro Drake", "Havoc Drake", "Sacerdos", "Devotee's Flesh", "Kerasaur", "Capitaneus", "Pilgrim's Shell", "Nightmare: Hecate", "Chop Chop", "Nightmare: Tambourinist",
];
export const SONATA = [
  "Thorns of Ambition", "Pact of Neonlight Leap", "Reel of Spliced Memories", "Moonlit Clouds", "Halo of Starry Radiance", "Rejuvenating Glow", "Trailblazing Star",
  "Molten Rift", "Chromatic Foam", "Heart of Evil's Purge", "Sierra Gale", "Wishes of Quiet Snowfall", "Lingering Tunes",
  "Song of Feathered Trace", "Havoc Eclipse", "Heart of Sworn Vigil", "Void Thunder", "Flash of Electric Reflection",
  "Lamp of Nether Road", "Crown of Valor", "Gusts of Welkin", "Windward Pilgrimage", "Rite of Gilded Revelation", "Celestial Light", "Thread of Severed Fate", "Midnight Veil", "Flower of Tinged Yearning", "Sound of True Name", "Law of Harmony", "Dream of the Lost"
];
export const BAHAN = [
  "Suncoveter's Reach", "Rimewisp", "Dreamless Feather", "Edelschnee", "Flowborne Dream",
  "Cagebreaker's Slough", "Blood and Marrow", "To Tomorrow", "Burning Judgment", "Gemini Spore", "The Netherworld's Stare", "Our Choice", "Moss Amber", "Gold in Memory",
  "Dream of Stars", "We Who Question", "Forged Empyrean's Sigh", "Blade Blossom", "Redbell", "Solidarity's Loneflame", "Cloudperch Seed", "Skyward Glazed Heart", "Bloom of Hearkening", "Remnant of the Wheel", "Miasmic Branch", "Topological Confinement", "Nova", "Sentinel's Dagger", "Abyssal Husk", "Sliverglow Bloom", "Polygon Core", "Cadence Seed", "Summer Flower", "Waveworn Residue", "When Irises Bloom", "Reverie Lily", "Forget-Me-Not", "Arithmetic Shell", "Truth in Lies", "Wintry Bell", "Curse of the Abyss", "Unfading Glory", "Bamboo Iris", "\"Afterlife\"", ...KELUARGA.flatMap(([, t, f]) => t.map(f)),
  "Shell Credit", "Astrite", "Radiant Tide", "Forging Tide", "Lustrous Tide", "Waveplate", "Waveplate Crystal", "Premium Tuner", "Premium Sealed Tube",
];
export const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
/** Yang belum ada gambarnya: item baru 4.0 yang wikinya belum punya halamannya (dicek 1 Jan 2027). Nightmare's Desire dipotong dari gambar banner resminya, Bloom of Hearkening dari profil resmi Hsin (5492), karena gambar di wikinya bunga lain.
 * Ikon senjata dan Echo untuk halaman Jingran (Thousandfold Deliverance, Thunderflare Dominion, Verdant Summit, Rustfire Chassis, The False Sovereign, dua Picket, dua Kernel Puppet) dipotong dari gambar di pengumuman resmi Kuro Games; baris pertama di bawah belum punya gambar resmi yang bisa dipotong.
 * Ikon untuk halaman Iuno (empat senjata, Lady of the Sea, Crown of Valor, Gusts of Welkin, Windward Pilgrimage, dan empat bahan) juga dipotong dari pengumuman resminya (5557 dan 3071).
 * Ikon untuk halaman Lynae: senjata, Suncoveter's Reach, Rimewisp, dan Dreamless Feather dari Resonator Review-nya (5616), Phasic Homogenizer dari 3790, Rite of Gilded Revelation dari 5044, dan empat tingkat Combustor dari gambar bahan WW Echoes di Discord resminya.
 * Ikon untuk halaman Luuk Herssen: tiga senjata dan Edelschnee dari Resonator Review-nya (5044), Waveworn Shard dan Exoswarm Pendant dari gambar bahan WW Echoes, dan Twin Nova: Nebulous Cannon dari screenshot pemain di Discord resminya.
 * Ikon untuk halaman Suisui: Firstlight's Herald dan Flowborne Dream dari Resonator Review-nya (5811), Forbidden Bastion dari gambar Echo WW Echoes di Discord resminya.
 * Ikon untuk halaman Chisa: senjata, dua Sonata, dan tiga bahan dari Resonator Review-nya (5498); Wildfire Mark, Aureate Zenith, dan Leviathan dari gambar build WW Echoes di Discord resminya.
 * Ikon untuk halaman Lily: Reverie Lily dari profil resminya (5725); dua senjata, dua Echo, dan Sonatanya dari gambar build WW Echoes dan Haruyuki Noheka di Discord resminya.
 * Ikon untuk halaman Lucilla: Freeze Frame dan Forget-Me-Not dari Resonator Review resminya (5626), Glommoth dari gambar build di Discord resminya.
 * Ikon untuk halaman Sigrika: Solsworn Ciphers, Abyss Surges, Sound of True Name, dan Arithmetic Shell dari Resonator Review resminya (5737), Nightmare: Feilian Beringal dari gambar build Haruyuki Noheka di Discord resminya.
 * Ikon untuk halaman Qiuyuan: Commando of Conviction, Law of Harmony, Truth in Lies, Wintry Bell, dan Curse of the Abyss dari Resonator Review resminya (5757), Reminiscence: Fenrico dan Metallic Drip dari gambar build WW Echoes di Discord resminya.
 * Ikon untuk halaman Cartethyia: Defier's Thorn dan Guardian Sword dari Resonator Review resminya (4918), sisanya dari gambar build dan bahan Haruyuki Noheka, WW Echoes, Alex & Noela Gaming, dan Kanen di Discord resminya.
 * Ikon untuk halaman Phrolova: Dream of the Lost dari Resonator Review resminya (4690), sisanya dari gambar build dan bahan Haruyuki Noheka di Discord resminya. */
export const TANPA = [
  "Lamp of Nether Road",
  "The Last Dance", "Celestial Light",
  "Blazing Justice", "Hollow Mirage",
  "Polemos", "Thorns of Ambition", "Cagebreaker's Slough", "Blood and Marrow", "To Tomorrow", "Waveplate Crystal",
  ...KELUARGA.filter(([k]) => ["Warborn Core", "Etched Stone"].includes(k)).flatMap(([, t, f]) => t.map(f)),
];
export const GAMBAR = [...SENJATA, ...ECHO, ...SONATA, ...BAHAN].filter((x) => !TANPA.includes(x));
export { NAMA, potret };
