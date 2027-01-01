// Susunan Hive Combo Bee Swarm Simulator untuk gambar heksagonnya: [kolom, setengah baris, nama bee]. Sel hive berderet per kolom, dan kolom sebelahnya
// bergeser setengah sel. Bentuknya dibaca dari halaman Hive Combo di wiki game-nya (1 Jan 2027), gambarnya digambar sendiri: node site/scripts/gambar-combo.mjs.
// Nama di kunci = nama berkas combo-<kunci>.webp. `G ` di depan nama bee = harus Gifted.
export const SUSUNAN = {
  "leafy-landmines": [[0, 0, "Looker"], [0, 2, "Bomber"], [1, 1, "Rascal"]],
  "explosively-cool": [[0, 0, "Cool"], [1, 1, "Bomber"], [2, 0, "Cool"]],
  "blue-team-go": [[0, 1, "Bucko"], [1, 0, "Bumble"], [2, 1, "Cool"]],
  "red-team-go": [[0, 0, "Rad"], [1, 1, "Rascal"], [2, 0, "Riley"]],
  "mischief-maker": [[0, 0, "Rascal"], [0, 2, "Rascal"], [1, 1, "Rascal"]],
  "bumble-buddies": [[0, 1, "Bumble"], [1, 0, "Basic"], [2, 1, "Bumble"]],
  "the-undyed": [[0, 0, "Hasty"], [1, 1, "Brave"], [2, 0, "Bomber"]],
  microboosters: [[0, 0, "Cool"], [1, 1, "Basic"], [2, 0, "Rad"]],
  "the-defenders": [[0, 1, "Brave"], [1, 0, "Brave"], [1, 2, "Basic"]],
  "the-observed": [[0, 0, "Looker"], [0, 2, "Basic"], [1, 1, "Looker"]],
  "tnt-time": [[0, 0, "Bomber"], [1, 1, "Demo"], [1, 3, "Bomber"]],
  "the-three-kings": [[0, 0, "Lion"], [0, 2, "Lion"], [1, 1, "Lion"]],
  normies: [[0, 0, "Brave"], [0, 2, "Bumble"], [0, 4, "Bomber"], [0, 6, "Stubborn"], [0, 8, "Hasty"]],
  sillies: [[0, 2, "Rascal"], [1, 1, "Basic"], [2, 0, "Bubble"], [2, 2, "Bumble"]],
  safari: [[0, 0, "Hasty"], [1, 1, "Looker"], [2, 0, "Shocked"], [3, 1, "Lion"]],
  "rare-squad": [[0, 1, "Brave"], [1, 0, "Cool"], [2, 1, "Stubborn"], [3, 0, "Rad"], [4, 1, "Looker"]],
  "true-blue": [[0, 0, "Frosty"], [2, 0, "Bubble"], [1, 1, "Bucko"], [0, 2, "Diamond"], [2, 2, "Ninja"], [1, 3, "Cool"]],
  "walk-on-the-wild-side": [[0, 0, "G Spicy"], [0, 2, "G Lion"], [1, 3, "G Ninja"], [0, 4, "G Vicious"], [1, 5, "G Music"]],
  "emboldening-song": [[0, 0, "Bumble"], [0, 2, "Buoyant"], [1, 3, "Music"]],
  "hyper-pop": [[0, 0, "G Stubborn"], [0, 2, "G Tadpole"], [1, 3, "G Music"]],
  "rest-azured": [[0, 0, "Exhausted"], [0, 2, "Diamond"], [0, 4, "Ninja"]],
  "evapor-hate": [[0, 2, "Cool"], [1, 1, "Demon"], [2, 0, "Bucko"]],
  "fusion-bomb": [[0, 1, "Bubble"], [1, 0, "Bomber"], [2, 1, "Fire"]],
  "flames-of-fury": [[0, 1, "G Spicy"], [1, 0, "G Rage"], [2, 1, "G Spicy"]],
  "the-handsome": [[0, 0, "Honey"], [1, 1, "Honey"], [2, 2, "Honey"]],
  "bounce-brigade": [[0, 0, "Demo"], [1, 1, "Precise"], [0, 2, "Buoyant"], [1, 3, "Bomber"]],
};
/** Bentuk rune tiap field. Pembagiannya dari bagan buatan pemain di Discord resminya (31 Des 2026), cocok dengan dua screenshot rune, tapi belum ada di wiki. */
export const RUNE = {
  bamboo: [[[0, 0], [0, 2], [0, 4]], [[0, 1], [1, 0], [1, 2]], [[0, 0], [0, 2], [1, 1]]],
  sunflower: [[[0, 0], [1, 1], [2, 0]], [[0, 1], [1, 0], [2, 1]], [[0, 2], [1, 1], [2, 0]], [[0, 0], [1, 1], [2, 2]]],
  rose: [[[0, 0], [0, 2], [1, 3]], [[1, 0], [1, 2], [0, 3]], [[1, 0], [0, 1], [0, 3]], [[0, 0], [1, 1], [1, 3]]],
};
/** Kelangkaan tiap bee = warna selnya, sama dengan di dalam game. */
export const KELANGKAAN = {
  Common: ["Basic"],
  Rare: ["Brave", "Bumble", "Bomber", "Stubborn", "Hasty", "Cool", "Rad", "Rascal", "Looker"],
  Epic: ["Bubble", "Bucko", "Riley", "Demo", "Shocked", "Frosty", "Honey", "Commander", "Exhausted", "Fire", "Rage"],
  Legendary: ["Lion", "Ninja", "Diamond", "Music", "Shy", "Demon", "Carpenter", "Baby"],
  Mythic: ["Spicy", "Tadpole", "Vector", "Precise", "Fuzzy", "Buoyant"],
  Event: ["Vicious", "Windy", "Photon", "Tabby", "Puppy", "Bear", "Festive", "Gummy", "Digital", "Cobalt", "Crimson"],
};
/** Ukuran gambarnya: mendatar, atau tegak untuk susunan yang memanjang ke bawah. */
export const kanvas = (nama) => (Math.max(...SUSUNAN[nama].map(([, s]) => s)) > 3 ? [360, 600] : [480, 320]);
