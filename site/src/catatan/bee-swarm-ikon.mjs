// Ikon bee, item, NPC, dan field Bee Swarm Simulator untuk halaman topiknya (`ikonTeks` di bee-swarm-alat.mjs) dan gambar susunan combo (gambar-combo.mjs).
// Gambarnya dari dalam game, karya Onett, diambil dari wiki Bee Swarm Simulator (bee-swarm-simulator.fandom.com, lewat api.php), dikecilkan ke 96 px di server sendiri.
// Nama baru: tambah di sini, lalu jalankan `node site/scripts/ambil-ikon-bss.mjs`. Yang tak punya gambar disebutkan skripnya.
import { SUSUNAN } from "./bee-swarm-susunan.mjs";

/** Bee tanpa kata "Bee": yang dipakai susunan combo, ditambah yang disebut di teks. */
export const BEE = [...new Set([
  ...Object.values(SUSUNAN).flat().map((x) => x[2].replace(/^G /, "")),
  "Tabby", "Photon", "Festive", "Puppy", "Cobalt", "Crimson", "Vicious", "Bear", "Gummy", "Honey", "Bucko", "Riley", "Ninja", "Carpenter", "Commander", "Windy", "Digital", "Shy", "Vector", "Fuzzy",
])].sort();
export const ITEM = [
  "Ticket", "Royal Jelly", "Star Jelly", "Gumdrops", "Gingerbread Bear", "Snowflake", "Slot-Swapper", "Rune Shard", "Ticket Voucher", "Present", "Translator",
  "Glitter", "Oil", "Enzymes", "Glue", "Stinger", "Treat", "Star Treat", "Atomic Treat", "Magic Bean", "Micro-Converter", "Blue Extract", "Red Extract", "Moon Charm",
  "Field Dice", "Smooth Dice", "Loaded Dice", "Neonberry", "Bitterberry", "Strawberry", "Blueberry", "Pineapple", "Sunflower Seed", "Super Smoothie", "Jelly Beans",
  "Soft Wax", "Hard Wax", "Swirled Wax", "Caustic Wax", "Honeysuckle", "Coconut", "Purple Potion", "Bloom Shaker", "Whirligig",
  "Festive Planter", "Ticket Planter", "Sticker Planter", "Basic Egg", "Silver Egg", "Gold Egg", "Diamond Egg", "Mythic Egg", "Star Egg", "Gifted Silver Egg",
  "Gifted Gold Egg", "Gifted Mythic Egg", "Turpentine", "Pink Balloon", "White Balloon", "Black Balloon", "Comforting Vial", "Invigorating Vial",
  "Nectar Shower Vial", "Offline Voucher", "Festive Bean", "Cog", "Snow Tiara", "Pinecone", "Thumbtack", "Icicles",
  "Gingerbread House", "Diamond Mask", "Petal Belt", "Porcelain Dipper", "Parachute", "Glider",
  "Paper Planter", "Plastic Planter", "Candy Planter", "Blue Clay Planter", "Red Clay Planter", "Tacky Planter", "Pesticide Planter", "Heat-Treated Planter", "Hydroponic Planter",
  "Petal Planter", "The Planter Of Plenty", "Cloud Vial", "Satisfying Vial", "Refreshing Vial", "Spirit Petal", "Night Bell", "Tropical Drink",
  "Red Drive", "Blue Drive", "White Drive", "Glitched Drive", "Fire Mask", "Demon Mask", "Gummy Mask", "Bubble Mask", "Tide Popper", "Dark Scythe", "Gummyballer", "Clippers",
];
export const NPC = [
  "Black Bear", "Mother Bear", "Brown Bear", "Panda Bear", "Science Bear", "Dapper Bear", "Polar Bear", "Spirit Bear", "Robo Bear", "Gummy Bear", "Bee Bear", "Onett", "Snowbear", "Stick Bug",
  "Coconut Crab", "Mondo Chick", "Commando Chick",
];
export const FIELD = [
  "Sunflower Field", "Mushroom Field", "Blue Flower Field", "Clover Field", "Strawberry Field", "Spider Field", "Bamboo Field", "Pineapple Patch",
  "Stump Field", "Pumpkin Patch", "Pine Tree Forest", "Rose Field", "Mountain Top Field", "Pepper Patch", "Coconut Field",
];
/** Berkas di wiki yang namanya lain dari nama di sini. */
export const BERKAS = {
  "Black Bear": "Blackcloseup", "Mother Bear": "Mothercloseup", "Brown Bear": "Browncloseup", "Panda Bear": "Pandacloseup", "Science Bear": "Sciencecloseup", "Polar Bear": "Polarcloseup",
  "Rune Shard": "Rune Shards", "Dapper Bear": "Dapperbearface", "Robo Bear": "RoboBearFace", "Mondo Chick": "MondoChicktransparent",
  "Spirit Bear": "Spiritcloseup", "Gummy Bear": "Gummycloseup", "Bee Bear": "Beecloseup", "Commando Chick": "TransparentCommandoChick", "Snowbear": "SnowBear",
};
export const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
