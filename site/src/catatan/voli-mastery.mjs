// Halaman topik "Masteries" dan "Spins & Pity". Tantangan dan hadiah Mastery disalin dari tangkapan layar menu gamenya di panduan tim penjawab
// (18 Okt sampai 14 Des 2026), apa adanya dalam bahasa Inggris; versi Indonesianya terjemahan kami, istilah gamenya dibiarkan. Cara kerja pity dari
// #faq resmi. Isi bundle dan cara mendapat spin dari panduan tim penjawab. Harga Robux tidak ditulis.
import { n, utama, kartu } from "./voli-gambar.mjs";

const angkaId = (s) => s.replace(/(\d),(\d{3})/g, "$1.$2");
/** Terjemahan satu tantangan Mastery. Istilah game (Spike, Bump, JumpSet, Ace, Assist, Save, MVP, Ranked, Jetpack …) tidak diterjemahkan. */
export function tantanganId(en) {
  const pola = [
    [/^Get 3 serves in a row ([\d,]+) times$/, "Dapat 3 servis beruntun sebanyak $1 kali"],
    [/^Win ([\d,]+) games in a row(.*)$/, "Menang $1 kali berturut-turut$2"],
    [/^Win ([\d,]+) games in Ranked ([\d,]+) points or more$/, "Menang $1 kali di Ranked dengan $2 poin atau lebih"],
    [/^Win ([\d,]+) games(.*)$/, "Menang $1 kali$2"],
    [/^Score ([\d,]+) times within 5 seconds of Juggling$/, "Cetak $1 poin dalam 5 detik sesudah Juggling"],
    [/^Score ([\d,]+) times(.*)$/, "Cetak $1 poin$2"],
    [/^Spend ([\d,]+) seconds using Jetpack$/, "Pakai Jetpack selama $1 detik"],
    [/^Hit the ball ([\d,]+) times(.*)$/, "Pukul bola $1 kali$2"],
    [/^(Spike|JumpSet|Jump Set|Ground Set|Set) the ball ([\d,]+) times(.*)$/, "$1 $2 kali$3"],
    [/^Block the ball ([\d,]+) times(.*)$/, "Blok $1 kali$2"],
    [/^Block ([\d,]+) times(.*)$/, "Blok $1 kali$2"],
    [/^Serve the ball ([\d,]+) times$/, "Servis $1 kali"],
    [/^Use ability ([\d,]+) times$/, "Pakai ability $1 kali"],
    [/^Activate special ([\d,]+) times$/, "Aktifkan Special $1 kali"],
    [/^Jump ([\d,]+) times(.*)$/, "Lompat $1 kali$2"],
    [/^(MVP|Bump|Assist|Ace|Save) ([\d,]+) times(.*)$/, "$1 $2 kali$3"],
  ];
  const p = pola.find(([re]) => re.test(en));
  if (!p) throw new Error(`Tantangan Mastery belum ada polanya: ${en}`);
  return angkaId(en.replace(p[0], p[1]))
    .replace("with a Parry that knocks back an opponent", "dengan Parry yang mementalkan lawan").replace(/ in (?:the )?/g, " di ").replace(/ with an? /g, " dengan ")
    .replace(" using ", " memakai ").replace(" while ", " saat ").replace(" after ", " sesudah ").replace(" behind ", " dari belakang ").replace(/ Charged$/, " saat Charged");
}
/** [hadiah id, hadiah en, "tantangan 1|tantangan 2|…"] per level menjadi daftar 5 langkah dwibahasa. */
const level = (isi) => ({
  id: isi.map(([h, , t]) => `Hadiah: ${h}. Tantangan: ${t.split("|").map(tantanganId).join(", ")}.`),
  en: isi.map(([, h, t]) => `Reward: ${h}. Challenges: ${t.split("|").join(", ")}.`),
});
const ab = (x) => [`${x} Lucky Ability Spins`, `${x} Lucky Style Spins`];
const A = (x) => [ab(x)[0], ab(x)[0]], S = (x) => [ab(x)[1], ab(x)[1]];
const KARTU = ["player card", "a player card"];

const mastery = {
  judul: n("Tantangan dan hadiah Mastery tiap style", "Mastery challenges and rewards for every style"),
  ket: n(
    "Dari tangkapan layar menu gamenya di panduan tim penjawab, Oktober sampai Desember 2026. Nomor di daftar adalah level Mastery-nya. Tantangannya kami terjemahkan, istilah gamenya dibiarkan. KUMO juga punya Masteries sejak Update 103, dengan hadiah lucky spin, rain emote, dan jersey KUMO, tapi tantangannya belum ada di daftar ini.",
    "From in-game menu screenshots in the question helpers' guides, October to December 2026. The number in each list is the Mastery level. KUMO has Masteries too since Update 103, with lucky spins, a rain emote and his own jersey, but his challenges are not in this list yet.",
  ),
  baris: [
    { nama: n("Cara kerja Mastery", "How Masteries work"),
      id: "Tiap style di bawah punya 5 level. Selesaikan 5 tantangan di satu level untuk mendapat hadiahnya dan lanjut ke level berikutnya.",
      en: "Each style below has 5 levels. Complete the 5 challenges of a level to get its reward and move on to the next one." },
    { nama: n("Mastery mana yang menambah kekuatan", "Which Masteries make you stronger"),
      id: "Keempat style ULTRA: AKARI, RONIN, HAKKA, dan MAMORI. Hadiah style SECRET berupa spin, kosmetik, player card, dan title.",
      en: "The four ULTRA styles: AKARI, RONIN, HAKKA and MAMORI. SECRET styles reward you with spins, cosmetics, player cards and titles.",
      butir: {
        id: ["AKARI: kejar level 3 dulu untuk CHARGED Dash.", "RONIN: level 3 membuka Sheathe Ability, jadi tenaga katananya bisa disimpan.", "MAMORI: level 1 sudah membuka Perfect Parry.", "Mengincar Lucky Style Spins? JINKO memberi paling banyak, 9 dari level 2 dan 3."],
        en: ["AKARI: go for level 3 first to get CHARGED Dash.", "RONIN: level 3 unlocks the Sheathe Ability, so you can save the katana's power.", "MAMORI: level 1 already unlocks Perfect Parry.", "After Lucky Style Spins? JINKO gives the most, 9 from levels 2 and 3."],
      } },
    { nama: n("Cara mendapat Mastery Skip", "How to get Mastery Skips"),
      id: "Mastery Skip melewati tantangan tanpa mengerjakannya. Menurut tim penjawab, skip tidak berlaku untuk quest IKASAMA dan ENCHO.",
      en: "A Mastery Skip completes a challenge for you. According to the question helpers, skips do not work on the quests of IKASAMA and ENCHO.",
      butir: {
        id: ["Gem Shop: sekitar 1.500 sampai 2.500 Gems.", "Starter Bundle seharga 235 Gems: 1 skip dan 5 Lucky Style Spins.", "Masteries Bundle: 3 skip dan 3.000 Yen seharga 2.000 Gems.", "Diamond Bundle memberi 1 skip, dan Pro Bundle 2 skip, di samping lucky spin.", "Daily Tasks: peluang 2% dari tugas mode musiman.", "3-Strike Tournament: hadiah acak tiap menang, saat turnamennya sedang ada."],
        en: ["Gem Shop: about 1,500 to 2,500 Gems.", "The Starter Bundle for 235 Gems: 1 skip and 5 Lucky Style Spins.", "Masteries Bundle: 3 skips and 3,000 Yen for 2,000 Gems.", "The Diamond Bundle includes 1 skip and the Pro Bundle 2, on top of lucky spins.", "Daily Tasks: a 2% chance from the seasonal game mode task.", "3-Strike Tournament: a random reward for each win, while the tournament is running."],
      } },
    { nama: "AKARI (ULTRA)", id: "Ketiga kenaikan charge speed-nya mempercepat pengisian dash.", en: "All three charge speed boosts make the dash recharge faster.",
      langkah: level([
        ["+15% Charge Speed", "+15% Charge Speed", "Activate special 50 times|JumpSet the ball 50 times|Win 12 games in 2v2 Ranked|Spike the ball 100 times|Assist 25 times"],
        ["+15% Charge Speed", "+15% Charge Speed", "Use ability 75 times|Bump 250 times|MVP 25 times in Ranked|Spike the ball 200 times after Dashing|Win 20 games in 3v3 Ranked"],
        ["CHARGED Dash", "CHARGED Dash", "Activate special 150 times|Bump 250 times|Assist 300 times|Score 250 times|Win 50 games in 3v3 Ranked"],
        ["+10% Charge Speed", "+10% Charge Speed", "Win 7 games in a row in Ranked|MVP 75 times in 2v2 Ranked|Win 100 games in 2v2 Ranked|Activate special 1,000 times|Spike the ball 500 times"],
        ["DOUBLE Dash", "DOUBLE Dash", "Spike the ball 250 times after Dashing|Score 750 times|Win 200 games in Ranked|Assist 750 times|MVP 200 times in Ranked"],
      ]) },
    { nama: "RONIN (ULTRA)", id: "Banyak tantangannya meminta Charge Spiking, jadi isi katananya di tiap rally.", en: "Many challenges ask for Charge Spiking, so charge the katana in every rally.",
      langkah: level([
        ["SERVE BUFF", "SERVE BUFF", "Spike the ball 75 times after Charge Spiking|Win 10 games in 1v1 Ranked|Assist 20 times|MVP 8 times in Ranked|Ace 30 times"],
        ["+5% Speed", "+5% Speed", "MVP 20 times in Ranked|JumpSet the ball 225 times|Save 50 times|Win 25 games in 2v2 Ranked|Spike the ball 150 times after Charge Spiking"],
        ["Sheathe Ability", "Sheathe Ability", "Spike the ball 500 times|Spike the ball 250 times after Charge Spiking|MVP 40 times in Ranked|Score 300 times|Win 40 games in 3v3 Ranked"],
        ["BASE SPIKE BUFF", "BASE SPIKE BUFF", "Spike the ball 400 times after Charge Spiking|Win 6 games in a row in Ranked|MVP 75 times in 2v2 Ranked|Win 100 games in 1v1 Ranked|Ground Set the ball 800 times"],
        ["SPIKE BUFF", "SPIKE BUFF", "Score 800 times|Spike the ball 600 times after Charge Spiking|MVP 180 times in Ranked|Win 170 games in Ranked|Win 8 games in a row in Ranked"],
      ]) },
    { nama: "HAKKA (ULTRA)", id: "Biarkan klonnya mencetak poin, spike, dan memberi set. Empat level memintanya.", en: "Let your clone score, spike and set. Four levels ask for it.",
      langkah: level([
        ["+10% Clone Charge Speed", "+10% Clone Charge Speed", "Ace 25 times|Activate special 20 times|Ground Set the ball 50 times|Win 15 games in Ranked|Bump 50 times"],
        ["Clones get MAX Block", "Clones get MAX Block", "MVP 25 times in Ranked|Score 100 times with a Clone|JumpSet the ball 250 times|Win 50 games in 2v2 Ranked|Assist 100 times"],
        [...KARTU, "JumpSet the ball 200 times with a Clone|Ace 100 times|Assist 300 times|Win 50 games in 3v3 Ranked|Bump 400 times"],
        ["Clones get MAX Spike", "Clones get MAX Spike", "Spike the ball 250 times with a Clone|Win 10 games in a row|MVP 50 times in Ranked|Win 100 games in 2v2 Ranked|Ground Set the ball 1,000 times"],
        ["2nd Clone", "2nd Clone", "Score 500 times with a Clone|Assist 500 times|Win 250 games in Ranked|JumpSet the ball 500 times with a Clone|MVP 200 times in Ranked"],
      ]) },
    { nama: "MAMORI (ULTRA)", id: "Tiap level meminta blok dengan Parry, jadi latih waktunya sejak awal.", en: "Every level asks for blocks with a Parry, so practise the timing from the start.",
      langkah: level([
        ["Perfect Parry", "Perfect Parry", "Use ability 40 times|Win 10 games in 2v2 Ranked|Block the ball 20 times with a Parry|Spike the ball 40 times|Assist 25 times"],
        ["+15% Speed", "+15% Speed", "Use ability 80 times|Win 15 games in 1v1 Ranked|MVP 25 times in Ranked|Block the ball 20 times with a Parry that knocks back an opponent|Spike the ball 50 times"],
        ["Parry Dash", "Parry Dash", "Use ability 200 times|Win 35 games in 3v3 Ranked|Block the ball 50 times with a Parry|Score 150 times|Assist 200 times"],
        ["+10% Block", "+10% Block", "Use ability 500 times|Win 6 games in a row in Ranked|MVP 70 times in 2v2 Ranked|Spike the ball 300 times|Block the ball 200 times with a Parry"],
        ["+15% Parry Time", "+15% Parry Time", "Score 700 times|MVP 150 times in Ranked|Assist 700 times|Block the ball 300 times with a Parry|Win 150 games in Ranked"],
      ]) },
    { nama: "TIMESKIP HINTO", id: "Mastery-nya baru ada sejak Update 100, 12 Desember 2026.", en: "These Masteries are new since Update 100 on 12 December 2026.",
      langkah: level([
        [...S(3), "Spike the ball 50 times with a Super Spike|Win 12 games in 2v2 Ranked|Score 25 times|Block the ball 15 times|Ace 20 times"],
        ["TSH Title", "TSH Title", "Spike the ball 150 times with a Super Spike|Win 25 games in 3v3 Ranked|MVP 20 times in Ranked|Spike the ball 300 times|Bump 200 times"],
        [...KARTU, "Score 100 times with a Super Spike|Win 50 games in 3v3 Ranked|MVP 40 times in Ranked|Block the ball 150 times|Ace 100 times"],
        ["TSH Jersey", "TSH Jersey", "Spike the ball 500 times with a Super Spike|Win 5 games in a row|Win 100 games in 2v2 Ranked|MVP 50 times in the Classic Pro Gamemode|Spike the ball 1,000 times"],
        ["Super Spike Trail", "Super Spike Trail", "Score 300 times with a Super Spike|Score 1,000 times|Win 250 games in Ranked|MVP 200 times in Ranked|Block the ball 500 times"],
      ]) },
    { nama: "JINKO", id: "Tantangan Curve terhitung saat spike-mu melengkung, jadi selalu tahan tilt.", en: "The Curve challenges count curved spikes, so always hold a tilt.",
      langkah: level([
        ["Jinko Juggle", "Jinko Juggle", "Spike the ball 75 times with a Curve|Win 10 games in 2v2 Ranked|Assist 20 times|MVP 10 times in Ranked|Ace 25 times"],
        [...S(3), "Spike the ball 150 times with a Curve|MVP 20 times in Ranked|Bump 250 times|Win 20 games in 3v3 Ranked|Score 3 times within 5 seconds of Juggling"],
        [...S(6), "Spike the ball 250 times with a Curve|Score 275 times|MVP 40 times in Ranked|Win 45 games in 3v3 Ranked|Assist 150 times"],
        [...KARTU, "Spike the ball 400 times with a Curve|Win 6 games in a row in Ranked|MVP 75 times in 2v2 Ranked|Win 100 games in 2v2 Ranked|Ace 75 times"],
        ["title JINKO", "the JINKO title", "Score 250 times with a Curve|Score 775 times|Win 185 games in Ranked|MVP 190 times in Ranked|Win 8 games in a row in Ranked"],
      ]) },
    { nama: "KAZANA", id: "Super Jumping berarti lompatan yang diisi dulu dengan menahan tombol lompat.", en: "Super Jumping means a jump you charge first by holding the jump button.",
      langkah: level([
        [...A(5), "Score 25 times while Super Jumping|Bump 50 times|Win 12 games in 2v2 Ranked|Ace 10 times|Save 15 times"],
        [...KARTU, "MVP 20 times in Ranked|Jump 250 times while Super Jumping|JumpSet the ball 200 times|Win 25 games in 3v3 Ranked|Spike the ball 200 times"],
        [...S(6), "Ace 150 times|Save 100 times|Assist 300 times|Win 50 games in 1v1 Ranked|Bump 400 times"],
        ["title Kazana", "the Kazana title", "Win 10 games in a row in 1v1 Ranked|Score 100 times while Super Jumping|Win 100 games in 2v2 Ranked|Ground Set the ball 250 times while Receiving|JumpSet the ball 500 times"],
        ["Extreme Jump Effect", "Extreme Jump Effect", "Score 350 times|Win 50 games in the Hardcore Gamemode|Win 250 games in Ranked|Jump 800 times|MVP 150 times in Ranked"],
      ]) },
    { nama: "HIDARI", id: "Level 2 justru meminta poin dari sisi kanannya yang lemah.", en: "Level 2 asks for points from the weak right side instead.",
      langkah: level([
        [...A(5), "Get 3 serves in a row 10 times|Score 50 times with a Left-Side Spike|MVP 8 times in Ranked|Bump 75 times|Assist 50 times"],
        ["Bot Emoji Score Effect", "Bot Emoji Score Effect", "Score 100 times with a Right-Side Weak Spike|Win 20 games in the Hardcore Gamemode|JumpSet the ball 100 times|Win 5 games in a row in Ranked|Ground Set the ball 100 times while Receiving"],
        [...S(7), "Bump 300 times|Win 20 games in Ranked 20 points or more|MVP 30 times in the Classic Pro Gamemode|Spike the ball 600 times with a Left-Side Spike|Jump 1,000 times"],
        ["Robot Dance", "Robot Dance", "Block the ball 500 times|Spike the ball 250 times behind Backline|Win 10 games in a row in Ranked|Ace 250 times|JumpSet the ball 450 times"],
        ["Robot Arm Hidari", "Robot Arm Hidari", "Win 200 games in Ranked|Set the ball 800 times while Receiving|MVP 50 times in 4v4 Ranked|Get 3 serves in a row 15 times|Save 500 times"],
      ]) },
    { nama: "YOGAN", id: "Tantangan Raged cuma terhitung saat Rage aktif.", en: "The Raged challenges only count while Rage is active.",
      langkah: level([
        ["Angry Emoji Ball", "Angry Emoji Ball", "Ace 10 times while Raged|Activate special 25 times|Save 15 times|Win 10 games in 2v2 Ranked|Bump 50 times"],
        [...A(6), "MVP 20 times in Ranked|Score 100 times while Raged|JumpSet the ball 250 times|Win 25 games in 4v4 Ranked|Block the ball 100 times"],
        [...S(7), "Save 200 times|Ace 100 times while Raged|Assist 300 times|Win 50 games in 3v3 Ranked|Bump 400 times while Raged"],
        [...KARTU, "JumpSet the ball 100 times while Raged|Win 5 games in a row|MVP 50 times in the Classic Pro Gamemode|Win 100 games in 2v2 Ranked|Spike the ball 1,000 times while Raged"],
        ["Blue Fire", "Blue Fire", "Score 1,000 times while Raged|Win 15 games in Ranked 30 points or more|Win 200 games in Ranked|Save 500 times|MVP 200 times in Ranked"],
      ]) },
    { nama: "TAICHOU", id: "Beberapa tantangannya terhitung untuk bola yang sedang Charged.", en: "Some challenges count balls that are Charged.",
      langkah: level([
        ["Sailor Flex", "Sailor Flex", "Assist 20 times|Win 12 games in 2v2 Ranked|JumpSet the ball 50 times|MVP 20 times|Bump 50 times"],
        [...A(5), "JumpSet the ball 100 times Charged|Spike the ball 400 times|Win 5 games in a row|Ground Set the ball 200 times|Win 30 games in 2v2 Ranked"],
        [...S(6), "Assist 300 times|Ground Set the ball 250 times Charged|Win 50 games in 6v6 Ranked|Bump 500 times|Save 200 times"],
        [...KARTU, "Ace 100 times|Win 10 games in Ranked 30 points or more|MVP 50 times in Ranked|Win 100 games in the Hardcore Gamemode|Spike the ball 100 times Charged"],
        ["title TAICHOU", "the TAICHOU title", "Ground Set the ball 1,000 times Charged|Win 10 games in a row|Win 200 games in 2v2 Ranked|Save 500 times|MVP 250 times in the Classic Pro Gamemode"],
      ]) },
    { nama: "SHIRO", id: "Hampir sama dengan TAICHOU, tapi tanpa syarat Charged.", en: "Almost the same as TAICHOU, but without the Charged condition.",
      langkah: level([
        [...A(5), "Assist 20 times|Win 12 games in 2v2 Ranked|Jump Set the ball 50 times|MVP 20 times|Bump 50 times"],
        [...KARTU, "Jump Set the ball 100 times|Spike the ball 400 times|Win 5 games in a row|Ground Set the ball 200 times|Win 30 games in 2v2 Ranked"],
        [...S(7), "Assist 300 times|Jump Set the ball 250 times|Win 50 games in 6v6 Ranked|Bump 500 times|Save 200 times"],
        ["title UNC", "the UNC title", "Ace 100 times|Win 10 games in Ranked 30 points or more|MVP 50 times in Ranked|Win 100 games in the Hardcore Gamemode|Jump Set the ball 500 times"],
        ["Rainbow Boost", "Rainbow Boost", "Jump Set the ball 1,000 times|Win 10 games in a row|Win 200 games in 2v2 Ranked|Save 500 times|MVP 250 times in the Classic Pro Gamemode"],
      ]) },
    { nama: "ROKETTO", id: "Nyalakan Jetpack sesering mungkin. Level 5 meminta total 10.800 detik, atau 3 jam.", en: "Use the Jetpack as often as you can. Level 5 asks for 10,800 seconds in total, or 3 hours.",
      langkah: level([
        [...A(5), "Score 25 times|Hit the ball 50 times using Jetpack|Win 10 games in 2v2 Ranked|Spend 240 seconds using Jetpack|Block the ball 15 times"],
        ["Skater", "Skater", "Block the ball 30 times using Jetpack|Spike the ball 250 times using Jetpack|Jump Set the ball 200 times using Jetpack|Win 25 games in 2v2 Ranked|MVP 25 times in Ranked"],
        [...S(7), "Score 100 times using Jetpack|Spend 3,600 seconds using Jetpack|Assist 250 times|Win 35 games in 3v3 Ranked|Bump 250 times"],
        ["title ROCKET", "the ROCKET title", "Win 6 games in a row|MVP 50 times in Ranked|Win 100 games in 2v2 Ranked|Spike the ball 750 times using Jetpack|Jump Set the ball 500 times using Jetpack"],
        ["Bubble Jetpack", "Bubble Jetpack", "Score 1,000 times using Jetpack|Ace 150 times using Jetpack|Win 250 games in Ranked|Spend 10,800 seconds using Jetpack|MVP 200 times in Ranked"],
      ]) },
    { nama: "TIMESKIP OKAZU", id: "Servis jadi kuncinya di hampir semua level.", en: "Serving is the key in almost every level.",
      langkah: level([
        ["Ground Crack", "Ground Crack", "Ace 25 times|JumpSet the ball 50 times|Win 12 games in 2v2 Ranked|Use ability 30 times|Save 15 times"],
        [...S(5), "Get 3 serves in a row 25 times|Bump 250 times|JumpSet the ball 200 times|Win 25 games in 3v3 Ranked|MVP 20 times in Ranked"],
        [...A(6), "Ace 100 times|Activate special 75 times|Assist 300 times|Win 50 games in 3v3 Ranked|Bump 400 times"],
        [...KARTU, "Win 5 games in a row|MVP 50 times in the Classic Pro Gamemode|Win 100 games in 2v2 Ranked|Spike the ball 1,000 times|JumpSet the ball 500 times"],
        ["Bomb Serve", "Bomb Serve", "Score 1,000 times|Ace 200 times|Win 250 games in Ranked|Serve the ball 500 times|MVP 200 times in Ranked"],
      ]) },
    { nama: "ENCHO & IKASAMA (EVO)",
      id: "Dua EVO ini memakai quest menang Ranked, bukan tantangan Mastery biasa.",
      en: "These two EVO styles use Ranked win quests instead of normal Mastery challenges.",
      butir: {
        id: ["ENCHO: 15, 35, 75, 125, 175, lalu 250 kemenangan. Tiap quest memberi 1 poin upgrade.", "IKASAMA: 10, 15, 20, 25, lalu 30 kemenangan. Tiap quest memberi 1 roll kartu."],
        en: ["ENCHO: 15, 35, 75, 125, 175, then 250 wins. Each quest gives 1 upgrade point.", "IKASAMA: 10, 15, 20, 25, then 30 wins. Each quest gives 1 card roll."],
      } },
  ],
};

const spin = {
  judul: n("Pity, lucky spin, Gems, dan tag OG", "Pity, lucky spins, Gems and OG tags"),
  ket: n(
    "Cara kerja pity dari FAQ resminya. Isi bundle dan daftar tag dari panduan tim penjawab di Discord resminya, sampai 28 Desember 2026.",
    "Pity rules come from the official FAQ. Bundle contents and tag lists come from the question helpers' guides on the official Discord, up to 28 December 2026.",
  ),
  baris: [
    { nama: n("Pity spin biasa", "Regular spin pity"),
      id: "Sesudah 50 spin biasa, spin berikutnya pasti LEGENDARY atau lebih tinggi. SECRET, ULTRA, dan EVO dikejar dengan Lucky Style Spins.",
      en: "After 50 regular spins, the next one is guaranteed to be LEGENDARY or higher. Use Lucky Style Spins to go for SECRET, ULTRA and EVO styles." },
    { nama: n("Pity SECRET dan style pilihanmu", "SECRET pity and your chosen style"),
      id: "Kamu bisa memilih style SECRET yang kamu incar. Pilih dulu sebelum mulai spin.",
      en: "You can choose the SECRET style you want. Pick it before you start spinning.",
      langkah: {
        id: ["Buka menu spin dan tekan ikon SECRET.", "Pilih style yang sedang tersedia.", "Pakai Lucky Style Spins. Pity-nya penuh di 200, atau di 100 selama 2X Lucky.", "Pity pertama adalah Coinflip: 50% dapat style pilihanmu, 50% dapat SECRET lain.", "Kalau meleset, isi pity sekali lagi. Yang kedua pasti style pilihanmu."],
        en: ["Open the spin menu and press the SECRET icon.", "Choose a style that is available right now.", "Use Lucky Style Spins. The pity fills at 200, or at 100 during 2X Lucky.", "The first pity is a Coinflip: 50% for your chosen style, 50% for another SECRET.", "If you lose it, fill the pity once more. The second one is guaranteed to be your chosen style."],
      } },
    { nama: n("Berapa lucky spin yang harus disiapkan", "How many lucky spins to save"),
      id: "Untuk memastikan satu SECRET pilihan, siapkan sebanyak ini.",
      en: "To be certain of one chosen SECRET style, save this many.",
      butir: {
        id: ["Selama 2X Lucky: paling banyak 200, yaitu dua kali pity 100.", "Tanpa 2X Lucky: paling banyak 400 menurut FAQ resminya, yaitu dua kali pity 200. Panduan tim penjawab menulis Guaranteed Pity sudah tercapai di 200.", "Yang pasti, pity SECRET penuh dengan separuh spin selama 2X Lucky.", "Coinflip dan Guaranteed Pity cuma ada untuk style, bukan ability."],
        en: ["During 2X Lucky: 200 at most, which is the 100 pity twice.", "Without 2X Lucky: 400 at most according to the official FAQ, which is the 200 pity twice. The question helpers' guide says you already reach Guaranteed Pity at 200.", "Either way, the SECRET pity fills with half the spins during 2X Lucky.", "Coinflip and Guaranteed Pity only exist for styles, not for abilities."],
      } },
    { nama: n("Pity ULTRA dan EVO", "ULTRA and EVO pity"),
      id: "Pity-nya di 400 lucky spin, atau 200 selama 2X Lucky.",
      en: "The pity is at 400 lucky spins, or 200 during 2X Lucky.",
      butir: {
        id: ["Dapat ULTRA: cuma pity ULTRA yang kembali ke nol.", "Dapat EVO: pity ULTRA dan EVO sama-sama kembali ke nol. Menurut tim penjawab, ini disengaja.", "Mau dua-duanya? Ambil ULTRA dulu."],
        en: ["Rolling an ULTRA: only the ULTRA pity goes back to zero.", "Rolling an EVO: both your ULTRA and EVO pity go back to zero. The question helpers say this is intended.", "Want both? Get the ULTRA first."],
      } },
    { nama: n("Cara mendapat lucky spin gratis", "How to get free lucky spins"),
      id: "Sembilan cara tanpa membeli apa pun.",
      en: "Nine ways that cost nothing.",
      butir: {
        id: ["Level Rewards, dengan menaikkan levelmu.", "Lucky Spin Handout: tetap di dalam game saat hari update.", "Season Pass, lewat quest-nya.", "Hadiah Ranked: buka Career, Ranked, lalu Season Rewards.", "Kode, mulai level 15.", "Daily Tasks di sisi kanan lobi.", "Mastery style tertentu, misalnya JINKO dan KAZANA.", "Roda AFK di AFK Server, yang berputar tiap 10 menit dan kadang memberi lucky spin.", "Acara di Discord resminya."],
        en: ["Level Rewards, by raising your level.", "The Lucky Spin Handout: stay in the game on update days.", "The Season Pass, through its quests.", "Ranked rewards: open Career, Ranked, then Season Rewards.", "Codes, from level 15.", "Daily Tasks on the right side of the lobby.", "Masteries of certain styles, such as JINKO and KAZANA.", "The AFK wheel in AFK Servers, which turns every 10 minutes and sometimes gives a lucky spin.", "Events on the official Discord."],
      } },
    { nama: n("Bundle Gems mana yang paling hemat", "Which Gem bundle is the best value"),
      id: "Isi dan harganya dari panduan tim penjawab awal Desember, jadi cek lagi di Gem Shop. Silver, Gold, Diamond, dan Pro di sana disebut Ranked Bundles.",
      en: "Contents and prices come from a question helpers' guide of early December, so check the Gem Shop too. It lists Silver, Gold, Diamond and Pro as Ranked Bundles.",
      butir: {
        id: ["Starter Bundle, 235 Gems: 5 Lucky Style Spins dan 1 Mastery Skip. Paling murah per spin.", "Silver Bundle, 1.000 Gems: 10 lucky spin.", "Gold Bundle, 1.500 Gems: 15 lucky spin.", "Diamond Bundle, 2.000 Gems: 20 lucky spin dan 1 Mastery Skip. Harga per spin-nya sama dengan Silver dan Gold, tapi ada bonus skip.", "Pro Bundle, 5.000 Gems: 40 lucky spin dan 2 Mastery Skip.", "Value Bundle, 4.500 Gems: 15 Lucky Style Spins, 15 Lucky Ability Spins, 1 Mastery Skip, dan 5.000 Yen.", "Super Style Luck Bundle, 12.000 Gems: 60 Lucky Style Spins, 3.000 Yen, dan 1 Mastery Skip. Per spin-nya 2x harga Silver."],
        en: ["Starter Bundle, 235 Gems: 5 Lucky Style Spins and 1 Mastery Skip. The cheapest per spin.", "Silver Bundle, 1,000 Gems: 10 lucky spins.", "Gold Bundle, 1,500 Gems: 15 lucky spins.", "Diamond Bundle, 2,000 Gems: 20 lucky spins and 1 Mastery Skip. The price per spin matches Silver and Gold, but you get the skip on top.", "Pro Bundle, 5,000 Gems: 40 lucky spins and 2 Mastery Skips.", "Value Bundle, 4,500 Gems: 15 Lucky Style Spins, 15 Lucky Ability Spins, 1 Mastery Skip and 5,000 Yen.", "Super Style Luck Bundle, 12,000 Gems: 60 Lucky Style Spins, 3,000 Yen and 1 Mastery Skip. Each spin costs 2x the Silver price."],
      } },
    { nama: n("Cara mendapat Gems", "How to get Gems"),
      id: "Selain membelinya, Gems terutama datang dari tiga tempat. Hadiah harian Natal kadang juga berisi Gems.",
      en: "Besides buying them, Gems mainly come from three places. The daily Christmas gifts sometimes contain Gems too.",
      butir: {
        id: ["Ranked: capai Pro, lalu selesaikan langkah di Champion League.", "Season Pass: selesaikan quest untuk membuka tingkat yang berisi Gems.", "Daily Tasks di sisi kanan lobi."],
        en: ["Ranked: reach Pro, then complete the steps in the Champion League.", "Season Pass: finish quests to unlock tiers that contain Gems.", "Daily Tasks on the right side of the lobby."],
      } },
    { nama: n("Cara mendapat Yen", "How to get Yen"),
      id: "Setiap match di mode apa pun memberi Yen saat selesai. Yen juga dipakai untuk membuat clan.",
      en: "Every match in any mode pays Yen when it ends. You also need Yen to create a clan.",
      butir: {
        id: ["Level Rewards dan Daily Tasks.", "Hadiah Ranked dan papan peringkat Ranked.", "Gem Shop, dengan menukar Gems."],
        en: ["Level Rewards and Daily Tasks.", "Ranked rewards and the Ranked leaderboard.", "The Gem Shop, in exchange for Gems."],
      } },
    { nama: n("Cara mendapat tag OG", "How to get the OG tag"),
      id: "Dapatkan sebuah style selama update rilisnya, lalu simpan. Tag-nya muncul saat style itu kembali. Kalau kamu melepasnya lalu mendapatnya lagi, tag-nya hilang.",
      en: "Get a style during its release updates and keep it. The tag appears once that style returns. If you spin it off and roll it again later, the tag is gone.",
      butir: {
        id: ["TIMESKIP HINTO: Update 9-10. TIMESKIP KYAMO: 13-14. THE TWINS: 15-21. TIMESKIP OKAZU: 19-20.", "TAICHOU: Update 23-24. KAZANA: 26-27. MIKAGE: 29-30. JINKO: 32-33.", "YOGAN: Update 36-37. HIDARI: 40-41. HAKKA: 45-46. FEIKO: 51-52.", "AKARI: Update 54-55. RONIN: 58-59. KIJO: 60-61. ENCHO: 63-64. KUMO: 74-75.", "SANJU dan KISUKI tidak punya tag OG, karena selalu tersedia."],
        en: ["TIMESKIP HINTO: Updates 9-10. TIMESKIP KYAMO: 13-14. THE TWINS: 15-21. TIMESKIP OKAZU: 19-20.", "TAICHOU: Updates 23-24. KAZANA: 26-27. MIKAGE: 29-30. JINKO: 32-33.", "YOGAN: Updates 36-37. HIDARI: 40-41. HAKKA: 45-46. FEIKO: 51-52.", "AKARI: Updates 54-55. RONIN: 58-59. KIJO: 60-61. ENCHO: 63-64. KUMO: 74-75.", "SANJU and KISUKI have no OG tag, because they are always available."],
      } },
    { nama: n("Style yang tag OG-nya belum dibagikan", "Styles still waiting for their OG tag"),
      id: "Style ini belum kembali lewat update biasa. Kalau kamu mendapatnya di salah satu update di bawah ini, jangan dilepas.",
      en: "These styles have not returned in a normal update yet. If you got one in these updates, do not spin it off.",
      butir: {
        id: ["IBARA: Update 71-72. RIKU: 77-78.", "ROKETTO: Update 82-83. SHIRO: 85-86.", "MAMORI: Update 92-93. KORUTO: 98-99. IKASAMA: 102."],
        en: ["IBARA: Updates 71-72. RIKU: 77-78.", "ROKETTO: Updates 82-83. SHIRO: 85-86.", "MAMORI: Updates 92-93. KORUTO: 98-99. IKASAMA: 102."],
      } },
    { nama: n("Tag pohon Natal 2026", "The 2026 Christmas tree tag"),
      id: "Style yang kamu dapat selama kembalinya di event musim dingin ini memakai tag pohon Natal. Pergantiannya pukul 23.30 WIB. Style dari acara Tahun Baru mendapat NEW YEARS tag.",
      en: "Styles you get while they are back during this winter event carry a Christmas tree tag. The changeover is at 16:30 UTC. Styles from the New Year event get a NEW YEARS tag instead.",
      butir: {
        id: ["FEIKO: 5 sampai 19 Desember. TIMESKIP HINTO: 12 sampai 23 Desember. TIMESKIP KYAMO: 19 sampai 23 Desember.", "KAZANA: 23 sampai 25 Desember. AKARI dan JINKO: 25 sampai 26 Desember.", "ENCHO dan HIDARI: 26 sampai 27 Desember. HAKKA dan YOGAN: 27 sampai 28 Desember.", "MAMORI dan MIKAGE: 28 sampai 29 Desember. RONIN dan THE TWINS: 29 sampai 30 Desember. KIJO: 30 sampai 31 Desember."],
        en: ["FEIKO: 5 to 19 December. TIMESKIP HINTO: 12 to 23 December. TIMESKIP KYAMO: 19 to 23 December.", "KAZANA: 23 to 25 December. AKARI and JINKO: 25 to 26 December.", "ENCHO and HIDARI: 26 to 27 December. HAKKA and YOGAN: 27 to 28 December.", "MAMORI and MIKAGE: 28 to 29 December. RONIN and THE TWINS: 29 to 30 December. KIJO: 30 to 31 December."],
      } },
    { nama: n("Tag pohon Natal 2025", "The 2025 Christmas tree tag"),
      id: "Dari event Natal 25 sampai 31 Desember 2025: HAKKA, TIMESKIP HINTO, MIKAGE, TIMESKIP OKAZU, THE TWINS, TIMESKIP KYAMO, dan HIDARI. Tag ini tidak bisa didapat lagi.",
      en: "From the Christmas event of 25 to 31 December 2025: HAKKA, TIMESKIP HINTO, MIKAGE, TIMESKIP OKAZU, THE TWINS, TIMESKIP KYAMO and HIDARI. You can no longer get this tag." },
  ],
};

export const masterySpin = [
  { ...mastery, soal: "kelas", kelas: {
    slug: "masteries", nama: "Masteries", gambar: kartu("masteries"),
    judul: n("Daftar Mastery Volleyball Legends", "Volleyball Legends Mastery List"),
    topik: n("Tantangan & Hadiah", "Quests & Rewards"),
    kartu: n("Tantangan dan hadiah 13 style, level 1-5.", "Challenges and rewards for 13 styles, levels 1-5."),
    ringkas: n("Tantangan dan hadiah Mastery 13 style, plus cara mendapat Mastery Skip.", "Mastery challenges and rewards for 13 styles, plus how to get Mastery Skips."),
    utama: utama("masteries", 100),
    fakta: [[n("Style", "Styles"), n("13", "13")], [n("Level per style", "Levels per style"), n("5", "5")], [n("Menambah kekuatan", "Boost your power"), n("4 style ULTRA", "4 ULTRA styles")]],
  } },
  { ...spin, soal: "kelas", kelas: {
    slug: "spins-pity", nama: "Spins & Pity", gambar: kartu("spins-pity"),
    judul: n("Pity dan Lucky Spin Volleyball Legends", "Volleyball Legends Pity & Lucky Spins"),
    topik: n("Coinflip, Gems & Tag OG", "Coinflip, Gems & OG Tags"),
    kartu: n("Cara pity bekerja, spin gratis, dan tag OG.", "How pity works, free spins and OG tags."),
    ringkas: n("Cara kerja pity dan Coinflip, 9 cara dapat lucky spin gratis, bundle paling hemat, dan tag OG.", "How pity and Coinflip work, 9 ways to get free lucky spins, the best value bundle and OG tags."),
    utama: utama("spins-pity", 100),
    fakta: [[n("Pity SECRET", "SECRET pity"), n("200 lucky spin", "200 lucky spins")], [n("Saat 2X Lucky", "In 2X Lucky"), n("100 lucky spin", "100 lucky spins")], [n("Coinflip", "Coinflip"), n("50%", "50%")]],
  } },
];
