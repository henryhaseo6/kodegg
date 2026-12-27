// Halaman "Peta, Rumah & Polisi" di panduan SUPES. Bahan: kartu Map, Garage, Houses, Scrapyard, Ironworks, Gun Stores, Crafting, Crew, Warehouse,
// Police, dan Character Slots di Trello resminya (diubah 24 dan 25 Des 2026), patch sampai 27 Des 2026, dan letak tempat dibaca dari screenshot
// map pemain di #questions (26 dan 27 Des). Tidak ditulis: harga Robux (slot karakter, anggota crew, antar mobil). Tak ada yang diuji di game.
import { g, t } from "./supes-gambar.mjs";

export const peta = {
  judul: t("Kota SUPES dan tempat pentingnya", "The SUPES city and its key places"),
  ket: t(
    "Letak toko dan bengkel, harga rumah, gudang crew, dan pangkat polisi. Dari Trello resmi dan map di screenshot pemain, 24 sampai 27 Desember 2026.",
    "Where the shops and workshops are, home prices, crew warehouses and police ranks. From the official Trello and maps in players' screenshots, 24 to 27 December 2026.",
  ),
  baris: [
    {
      nama: t("Cara memakai map", "How to use the map"),
      id: "Map menunjukkan hampir semua tempat penting, dari bank sampai power box.",
      en: "The map shows almost every important place, from banks to power boxes.",
      langkah: {
        id: ["Tekan M untuk membuka map.", "Klik satu jenis tempat di daftar samping untuk menampilkannya.", "Klik titik mana pun di map untuk memasang waypoint."],
        en: ["Press M to open the map.", "Click a type of place in the list on the side to show it.", "Click anywhere on the map to set a waypoint."],
      },
      foto: [g("map-legend", "Daftar tempat di sisi map, dengan jumlah lokasinya", "The list of places beside the map, with how many there are")],
    },
    {
      nama: t("Tempat di Downtown", "Places in Downtown"),
      id: "Banyak tempat penting berdekatan di tengah kota.",
      en: "Many of the important places are close together in the middle of the city.",
      butir: {
        id: ["Ikon bank hijau ada di selatan Downtown, dan polisi (perisai biru) tepat di timurnya.", "Garage ada di timur kantor polisi.", "Gunsmith (ikon merah tua) ada di antara Downtown dan pom bensin.", "Ikon Cyberware (chip) ada di utara Downtown, tapi lab-nya di bawah tanah, di dalam sewers.", "Dezer, tempat prestige, ada di dekat bank."],
        en: ["The green bank icon is south of Downtown, with the police (blue shield) just east of it.", "The Garage is east of the police station.", "The Gunsmith (dark red icon) is between Downtown and the gas station.", "The Cyberware icon (chip) is north of Downtown, but the lab is underground, in the sewers.", "Dezer, where you prestige, is close to the bank."],
      },
      foto: [g("map-downtown", "Downtown di map: bank, polisi, garage, gunsmith, dan Cyberware", "Downtown on the map: bank, police, garage, gunsmith and Cyberware", true)],
    },
    {
      nama: t("Tempat di pinggir kota", "Places at the edge of the city"),
      id: "Yang ini perlu perjalanan lebih jauh, jadi bawa kendaraan.",
      en: "These are further out, so bring a vehicle.",
      butir: {
        id: ["Scrapyard dan Ironworks ada di timur laut, di sekitar The Yards.", "Seals Fits, toko outfit dan mask, ada di tepi pantai sebelah timur East End.", "Dermaga ada di ujung tenggara, di timur Sunset Beach.", "Backyard ada di daftar map. Menurut pemain letaknya di sekitar The Hood, di barat kota."],
        en: ["The Scrapyard and the Ironworks are in the north-east, around The Yards.", "Seals Fits, the outfit and mask shop, is by the beach east of East End.", "The pier is in the far south-east, east of Sunset Beach.", "The Backyard is in the map list. Players place it around The Hood, in the west of the city."],
      },
      foto: [g("seals-fits", "Ikon Seals Fits di pantai sebelah timur", "The Seals Fits icon on the eastern beach")],
    },
    {
      nama: t("Gun store", "Gun stores"),
      id: "Ada 5 gun store di map. Dealer-nya menjual senjata, memasang part, dan menyediakan meja craft.",
      en: "There are 5 gun stores on the map. The dealer sells guns, fits parts and has a crafting bench.",
      butir: {
        id: ["Stoknya berubah tiap restock dan kadang berisi barang langka seperti Temp V.", "Tiap toko punya reputasi sendiri. Di 1,000 rep kamu bisa melihat restock berikutnya.", "Dealer juga mengisi semua ammo dan menyimpan loot-mu."],
        en: ["The stock changes with each restock and sometimes has rare items such as Temp V.", "Each shop has its own reputation. At 1,000 rep you can see the next restock.", "The dealer also refills all your ammo and stashes your loot."],
      },
    },
    {
      nama: t("Lockpick dan alat lain", "Lockpicks and other tools"),
      id: "Alat berikut dibuat di meja craft gun store. Dua lockpick yang lebih baik butuh blueprint.",
      en: "You make these at the crafting bench in a gun store. The two better lockpicks need a blueprint.",
      butir: {
        id: ["Lockpick: 2 steel wire, 6 scrap metal, 4 spring. Membuka gembok Grade 1.", "Pro Lockpick: 2 precision part, 6 steel wire, 10 spring, $1,500. Membuka sampai Grade 3.", "Master Lockpick: 4 precision part, 2 titanium alloy, 10 steel wire, $5,000. Membuka semua gembok.", "Medkit: 6 med supplies dan $150.", "Ammo crate: 3 gunpowder dan 6 scrap metal."],
        en: ["Lockpick: 2 steel wire, 6 scrap metal, 4 springs. Opens Grade 1 locks.", "Pro Lockpick: 2 precision parts, 6 steel wire, 10 springs, $1,500. Opens up to Grade 3.", "Master Lockpick: 4 precision parts, 2 titanium alloy, 10 steel wire, $5,000. Opens every lock.", "Medkit: 6 med supplies and $150.", "Ammo crate: 3 gunpowder and 6 scrap metal."],
      },
    },
    {
      nama: t("Scrapyard", "Scrapyard"),
      id: "Dekati bangkai mobil atau motor, lalu geledah untuk mendapat bahan craft, Cyberware, dan Ironworks.",
      en: "Walk up to a wrecked car or bike and search it for crafting, Cyberware and Ironworks materials.",
      butir: {
        id: ["Isinya scrap metal, gun part, servo motor, kevlar sheet, copper wiring, catalytic converter, dan dead power cell.", "Pekerja di kantornya menjual alat, membeli loot, dan memberi pekerjaan.", "Tab Craft di sana menjual dead power cell. Beberapa tawaran butuh reputasi lebih tinggi."],
        en: ["You can find scrap metal, gun parts, servo motors, kevlar sheets, copper wiring, catalytic converters and dead power cells.", "The worker in the office sells tools, buys your loot and gives out jobs.", "The Craft tab there sells dead power cells. Some offers need a higher reputation."],
      },
      foto: [g("materials", "Bahan craft di inventory", "Crafting materials in the inventory", true)],
    },
    {
      nama: t("Garage dan mobil", "The Garage and your cars"),
      id: "Tab Garage menampilkan semua mobilmu dengan health dan bensinnya. Pilih satu, lalu tekan Spawn.",
      en: "The Garage tab lists all your cars with their health and fuel. Pick one and press Spawn.",
      butir: {
        id: ["Mobil keluar di garage, jadi datang dulu ke sana.", "Senjata dan armour kendaraan juga dipasang di garage.", "Mobil dan livery dipakai bersama oleh semua slot karaktermu."],
        en: ["The car comes out at the garage, so go there first.", "Vehicle guns and armour are fitted at the garage too.", "Cars and liveries are shared by all your character slots."],
      },
      foto: [g("garage", "Mobil Centaur di tab Garage dengan health dan bensinnya", "The Centaur in the Garage tab with its health and fuel", true)],
    },
    {
      nama: t("Ironworks", "Ironworks"),
      id: "Satu-satunya tempat membuat senjata dan armour untuk mobil, motor, dan helikopter.",
      en: "The only place that makes guns and armour for cars, bikes and helicopters.",
      langkah: {
        id: ["Bicara dengan pekerjanya, lalu pilih Cars, Bikes, atau Helicopters.", "Tekan Make kalau bahannya sudah cukup.", "Bawa kendaraanmu ke garage atau hangar.", "Pasang plating di tab Armour dan senjata di tab Weapons."],
        en: ["Talk to the worker and pick Cars, Bikes or Helicopters.", "Press Make once you have the materials.", "Take your vehicle to a garage or hangar.", "Fit plating in the Armour tab and guns in the Weapons tab."],
      },
      butir: {
        id: ["Part-nya hilang kalau kendaraan hancur.", "Part-nya juga hilang kalau kendaraan tidak diparkir saat kamu keluar dari game."],
        en: ["You lose the parts if the vehicle is wrecked.", "You also lose them if the vehicle is not parked when you leave the game."],
      },
    },
    {
      nama: t("Harga dan isi tiap rumah", "Home prices and what you get"),
      id: "Rumah memberi safe, vault, tempat menyimpan senjata dan vest, dan titik spawn.",
      en: "A home gives you a safe, a vault, weapon and vest storage and a place to spawn.",
      butir: {
        id: ["Apartment: $15,000. Safe $50,000, tanpa garage.", "House: $75,000. Safe $200,000, garage 2 mobil.", "Beach house: $300,000. Safe $600,000, garage 3 mobil.", "Villa: $500,000. Safe $1,000,000, garage 4 mobil."],
        en: ["Apartment: $15,000. $50,000 safe, no garage.", "House: $75,000. $200,000 safe, garage for 2 cars.", "Beach house: $300,000. $600,000 safe, garage for 3 cars.", "Villa: $500,000. $1,000,000 safe, garage for 4 cars."],
      },
    },
    {
      nama: t("Pindah rumah dan keamanan", "Moving and home security"),
      id: "Pemain lain bisa membobol rumahmu, jadi jangan berhenti di membelinya saja.",
      en: "Other players can break into your home, so buying it is only the start.",
      butir: {
        id: ["Saat pindah, setengah harga rumah lamamu kembali.", "Tab Security menaikkan dinding, pintu, gembok, jendela, alarm, kamera, pintu vault, dan kunci mobil.", "Sejak 26 Desember bulletproof window di villa, beach house, dan apartment menahan peluru dari kedua sisi.", "Rumah dipakai bersama semua slot karakter, tapi isi simpanannya terpisah."],
        en: ["When you move, you get half of your old home's price back.", "The Security tab upgrades walls, doors, lock, windows, alarm, cameras, vault door and car lock.", "Since 26 December bulletproof windows in villas, beach houses and apartments stop bullets from both sides.", "Homes are shared by all your character slots, but what you store stays separate."],
      },
    },
    {
      nama: t("Gudang crew", "Crew warehouse"),
      id: "Crew sampai 10 anggota bisa membuka gudang seharga $1,000,000. Dana yang sudah disetor untuk gudang tidak bisa ditarik lagi.",
      en: "A crew of up to 10 members can unlock a warehouse for $1,000,000. Funds you add towards the warehouse cannot be taken back.",
      langkah: {
        id: ["Buka tab Crew, lalu Warehouse.", "Kumpulkan dana bersama sampai $1,000,000.", "Datangi pintu gudang yang belum dimiliki crew lain, lalu tekan Claim."],
        en: ["Open the Crew tab, then Warehouse.", "Add funds together until you reach $1,000,000.", "Go to the door of a warehouse no crew owns yet and press Claim."],
      },
      butir: {
        id: ["Level 1: 24 senjata, 8 vest, 30 slot vault, stash $3,000,000, 4 bay, 1 helipad.", "Level 2: 12 vest, 45 slot vault, stash $8,000,000.", "Level 3 ($6,000,000): 48 senjata, 16 vest, 60 slot vault, stash $15,000,000, 8 bay, 2 helipad."],
        en: ["Level 1: 24 weapons, 8 vests, 30 vault slots, $3,000,000 stash, 4 bays, 1 helipad.", "Level 2: 12 vests, 45 vault slots, $8,000,000 stash.", "Level 3 ($6,000,000): 48 weapons, 16 vests, 60 vault slots, $15,000,000 stash, 8 bays, 2 helipads."],
      },
    },
    {
      nama: t("Cara menjadi polisi", "How to join the police"),
      id: "Butuh level 5 dan biaya masuk $2,500. Bounty yang masih kamu punya ikut ditagih.",
      en: "You need level 5 and a $2,500 joining fee. Any bounty you still have is added to it.",
      langkah: {
        id: ["Kosongkan satu hotbar slot. Menurut pemain, slot itu untuk borgol.", "Pergi ke kantor polisi dan bicara di mejanya.", "Bayar biaya masuknya.", "Tangkap pemain yang wanted untuk mendapat notoriety dan naik pangkat."],
        en: ["Free one hotbar slot. Players say it is for the handcuffs.", "Go to the police station and talk at the desk.", "Pay the joining fee.", "Arrest wanted players to earn notoriety and rank up."],
      },
    },
    {
      nama: t("Pangkat polisi", "Police ranks"),
      id: "Tiap pangkat membuka kendaraan dan alat baru, dan mulai Officer ada bonusnya.",
      en: "Each rank unlocks new vehicles and gear, and from Officer on there is a bonus.",
      butir: {
        id: ["Officer: 100 notoriety. Besar bonusnya tidak tertulis di Trello.", "Sergeant: 400, bonus $2,500 dan 5 Gems. Membuka helikopter polisi.", "Lieutenant: 1,000, bonus $5,000 dan 10 Gems.", "Captain: 2,500, bonus $10,000 dan 15 Gems.", "Chief: 6,000, bonus $25,000 dan 25 Gems.", "Di bawah -500 notoriety kamu dikeluarkan."],
        en: ["Officer: 100 notoriety. The Trello does not give the bonus amount.", "Sergeant: 400, bonus $2,500 and 5 Gems. Unlocks the police helicopter.", "Lieutenant: 1,000, bonus $5,000 and 10 Gems.", "Captain: 2,500, bonus $10,000 and 15 Gems.", "Chief: 6,000, bonus $25,000 and 25 Gems.", "Below -500 notoriety you are kicked out."],
      },
      foto: [g("police-ranks", "Semua pangkat polisi dengan notoriety dan yang dibukanya", "All police ranks with their notoriety and unlocks", true)],
    },
    {
      nama: t("Corruption polisi", "Police corruption"),
      id: "Kelakuan buruk menaikkan corruption, yang mengubah XP misi dan harga di armory.",
      en: "Bad behaviour raises your corruption, which changes your mission XP and armory prices.",
      butir: {
        id: ["0 sampai 25, Exemplary: XP misi 30% lebih banyak, armory 20% lebih murah.", "26 sampai 50, Standard: normal.", "51 sampai 75, Suspect: XP 30% lebih sedikit, armory 20% lebih mahal.", "76 sampai 99, Corrupt: XP 60% lebih sedikit, armory 40% lebih mahal.", "100: kamu dipecat, diburu dengan 4 bintang, dan kehilangan 5 sampai 7% cash."],
        en: ["0 to 25, Exemplary: 30% more mission XP, armory 20% cheaper.", "26 to 50, Standard: normal.", "51 to 75, Suspect: 30% less XP, armory 20% dearer.", "76 to 99, Corrupt: 60% less XP, armory 40% dearer.", "100: you are off the force, hunted with 4 stars, and lose 5 to 7% of your cash."],
      },
    },
    {
      nama: t("Slot karakter", "Character slots"),
      id: "Kamu bisa punya sampai 10 karakter, misalnya satu supe dan satu human yang memakai Cyberware.",
      en: "You can have up to 10 characters, for example one supe and one human who uses Cyberware.",
      butir: {
        id: ["Slot 1 gratis dan slot 2 bisa dibuka dengan 250 Gems. Slot 3 juga bisa dibeli dengan Gems.", "Power, level, cash, bank, crew, dan barang simpanan terpisah untuk tiap slot.", "Mobil, rumah, dan livery dipakai bersama."],
        en: ["Slot 1 is free and slot 2 can be unlocked with 250 Gems. Slot 3 can be bought with Gems too.", "Power, level, cash, bank, crew and stashed items are separate for each slot.", "Cars, homes and liveries are shared."],
      },
    },
  ],
};
