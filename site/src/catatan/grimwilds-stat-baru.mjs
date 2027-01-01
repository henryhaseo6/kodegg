// Bagian "Stats since New Beginnings" untuk kedua belas class yang build-nya ditulis sebelum aturan stat baru (31 Des 2026).
// Angka dan teks passive dari kartu stat di dalam game sesudah update. Saran per class = hitungan kami dari saran stat di halaman itu.
import { g } from "./grimwilds-gambar.mjs";
import { b } from "./grimwilds-ikon.mjs";

const kartu = {
  str: g("stat-strength", "Strength: Guardbreaker di 15, Cleave Through di 35", "Strength: Guardbreaker at 15, Cleave Through at 35", 420),
  con: g("stat-constitution", "Constitution: Share the Pain di 15, Walk It Off di 35", "Constitution: Share the Pain at 15, Walk It Off at 35", 420),
  dex: g("stat-dexterity", "Dexterity: Never Still di 15, And Again di 35", "Dexterity: Never Still at 15, And Again at 35", 420),
  int: g("intelligence-passives", "Intelligence: Clear Head di 15, Deep Calm di 35", "Intelligence: Clear Head at 15, Deep Calm at 35", 374),
  fth: g("stat-faith", "Faith: Spread the Word di 15, Lasting Word di 35", "Faith: Spread the Word at 15, Lasting Word at 35", 420),
};
export const kartuStat = Object.values(kartu);

const STR15 = ["15 Str, Guardbreaker: di tiap fight, pertama kali musuh menahan seranganmu, pukulanmu tetap masuk penuh.", "15 Str, Guardbreaker: the first time an enemy blocks you each fight, your hit still lands in full."];
const STR35 = ["35 Str, Cleave Through: separuh damage yang berlebih waktu membunuh musuh pindah ke musuh berikutnya.", "35 Str, Cleave Through: half of the damage left over from a kill carries on to the next enemy."];
const CON15 = ["15 Con, Share the Pain: efek buruk pertama yang mengenaimu di tiap fight juga kena ke musuh yang memberinya. Stun tidak dihitung.", "15 Con, Share the Pain: the first harmful effect put on you each fight also lands on the enemy who gave it. Stuns don't count."];
const CON35 = ["35 Con, Walk It Off: setiap pukulan ketiga yang kamu terima menghapus efek burukmu yang paling lama.", "35 Con, Walk It Off: every third hit you take clears your oldest harmful effect."];
const INT15 = ["15 Int, Clear Head: sekali tiap fight, Focus tidak memakai turn-mu.", "15 Int, Clear Head: once a fight, Focus doesn't use your turn."];
const INT35 = ["35 Int, Deep Calm: Focus yang gratis itu juga membuatmu Guard sampai turn berikutnya.", "35 Int, Deep Calm: that free Focus also Guards you until your next turn."];
const FTH15 = ["15 Faith, Spread the Word: buff atau debuff pertamamu di tiap fight juga kena ke target kedua dengan setengah kekuatan.", "15 Faith, Spread the Word: your first buff or debuff each fight also lands on a second target at half strength."];
const FTH35 = ["35 Faith, Lasting Word: buff dan debuff yang habis bertahan 1 turn lagi dengan setengah kekuatan.", "35 Faith, Lasting Word: buffs and debuffs that run out stay 1 more turn at half strength."];

const baris = (id, en, butir, ...foto) => b("Stat sesudah New Beginnings", "Stats since New Beginnings", id, en, { butir, foto: foto.map((k) => kartu[k]) });
const SISA = ["Saran stat di atas ditulis sebelum aturan ini. Poin dari skill tree ikut dihitung ke batas 15 dan 35.", "The stat advice above was written before these rules. Points from the skill tree count toward 15 and 35."];

/** slug class: bagian yang disisipkan sesudah bagian stat-nya. */
export const STAT_BARU = {
  warrior: baris(...SISA, [
    STR15, STR35,
    ["SinonPFS berhenti di 30 Str. Dengan poin Str dari skill tree, kamu mungkin sudah dekat ke 35, jadi cek dulu sebelum menaruh sisanya ke Con.", "SinonPFS stops at 30 Str. With Str from the skill tree you may already be close to 35, so check before you put the rest into Con."],
    ["Strength sekarang memberi 3,25% damage per poin, dulu 3%, tapi crit damage-nya turun dari 1% ke 0,75%.", "Strength now gives 3.25% damage per point, up from 3%, but its crit damage fell from 1% to 0.75%."],
    CON35,
  ], "str", "con"),
  rogue: baris(...SISA, [
    ["Dex jadi jauh lebih berguna: 2,75% damage per poin, dulu 2,25%, ditambah 0,5% crit chance dan 0,5% crit damage.", "Dex got much better: 2.75% damage per point, up from 2.25%, plus 0.5% crit chance and 0.5% crit damage."],
    ["Lihat Scales With di kartu skill-mu. Stat utama skill itu dihitung penuh, stat lain cuma setengahnya.", "Check Scales With on your skill cards. A skill's main stat counts in full, other stats at half their rate."],
    ["15 Dex, Never Still: crit memotong cooldown terpanjangmu 1 turn, paling sering sekali tiap 3 turn. Final move tidak dihitung.", "15 Dex, Never Still: a crit takes 1 turn off your longest cooldown, at most once every 3 turns. Final moves don't count."],
    ["35 Dex, And Again: sekali tiap fight, membunuh musuh dengan crit memberimu giliran lagi.", "35 Dex, And Again: once a fight, killing an enemy with a crit lets you act again right away."],
    STR15,
  ], "dex", "str"),
  mistwalker: baris(...SISA, [
    CON15, CON35,
    ["Con tinggi sudah jadi inti build di atas, jadi kedua passive ini datang sendiri di run yang panjang.", "High Con is already the core of the builds above, so both passives come on their own in a long run."],
    ["Dex masih memberi 0,2% dodge per poin, dan sekarang juga 0,5% crit chance dan 0,5% crit damage.", "Dex still gives 0.2% dodge per point, and now also 0.5% crit chance and 0.5% crit damage."],
  ], "con", "dex"),
  berserker: baris(...SISA, [
    STR15, STR35,
    ["Di party, build dengan hampir semua poin di Str mencapai 35 dengan mudah. Kelebihan damage dari pukulan besar tidak lagi terbuang.", "In a party, a build with almost everything in Str reaches 35 easily. The extra damage from a big hit is no longer wasted."],
    ["Crit damage dari Str turun dari 1% ke 0,75% per poin, jadi gear crit damage lebih berharga.", "Crit damage from Str fell from 1% to 0.75% per point, so crit damage on gear matters more."],
    CON15,
  ], "str", "con"),
  paladin: baris(...SISA, [
    ["Sebagian skill Paladin sekarang naik dengan dua stat. Lihat Scales With di kartunya.", "Some Paladin skills now scale with two stats. Look at Scales With on the card."],
    ["Heal dari Faith naik dari 2% ke 2,4% per poin, dan heal berjumlah tetap dari skill tree, oath, boon, serta gear ikut naik dengan Faith.", "Healing from Faith went from 2% to 2.4% per point, and set-amount heals from the skill tree, oaths, boons and gear now grow with Faith."],
    FTH15, CON15, CON35,
  ], "fth", "con"),
  ranger: baris(...SISA, [
    ["Dex sekarang memberi 2,75% damage, 0,5% crit chance, dan 0,5% crit damage per poin. Saran lama untuk melewatinya belum diuji ulang.", "Dex now gives 2.75% damage, 0.5% crit chance and 0.5% crit damage per point. The old advice to skip it has not been tested again."],
    ["Lihat Scales With di kartu skill-mu. Stat utama dihitung penuh, stat lain cuma setengahnya.", "Check Scales With on your skill cards. The main stat counts in full, other stats at half their rate."],
    STR15,
    ["15 Dex, Never Still: crit memotong cooldown terpanjangmu 1 turn, paling sering sekali tiap 3 turn. Final move tidak dihitung.", "15 Dex, Never Still: a crit takes 1 turn off your longest cooldown, at most once every 3 turns. Final moves don't count."],
    CON15,
  ], "str", "dex"),
  stormslinger: baris(...SISA, [
    ["Sebagian skill Stormslinger sekarang naik dengan dua stat. Lihat Scales With di kartunya sebelum memilih physical atau hybrid.", "Some Stormslinger skills now scale with two stats. Look at Scales With on the card before you choose physical or hybrid."],
    ["Dex tidak lagi menambah initiative, tapi memberi 0,5% crit chance dan 0,5% crit damage per poin.", "Dex no longer adds initiative, but gives 0.5% crit chance and 0.5% crit damage per point."],
    STR15, STR35, INT15,
  ], "str", "int"),
  wizard: baris(...SISA, [
    INT15, INT35,
    ["Clear Head cocok untuk class yang menabung mana: kamu bisa Focus dan tetap menyerang di turn yang sama.", "Clear Head suits a class that saves mana: you can Focus and still attack on the same turn."],
    ["Int memberi 2% magic damage, 2 max mana, dan 1,5% mana regen per poin.", "Int gives 2% magic damage, 2 max mana and 1.5% mana regen per point."],
  ], "int"),
  priest: baris(...SISA, [
    FTH15, FTH35,
    ["Faith sekarang memberi 2,4% healing per poin, dulu 2%, dan membuat buff serta debuff-mu 0,5% lebih kuat.", "Faith now gives 2.4% healing per point, up from 2%, and makes your buffs and debuffs 0.5% stronger."],
    ["Heal berjumlah tetap dari skill tree, oath, boon, dan gear juga naik dengan Faith. Heal dari ras tidak.", "Set-amount heals from the skill tree, oaths, boons and gear grow with Faith too. Heals from races don't."],
  ], "fth"),
  bard: baris(...SISA, [
    INT15, INT35,
    ["Saran 20 Int di atas sudah melewati batas 15, jadi kamu mendapat Clear Head dengan sendirinya.", "The 20 Int suggested above is already past 15, so you get Clear Head along the way."],
    ["Faith juga menguatkan buff dan debuff, 0,5% per poin. Belum ada pemain yang menunjukkan bahwa itu lebih baik daripada Int untuk Bard.", "Faith also strengthens buffs and debuffs, 0.5% per point. No player has shown yet that it beats Int on a Bard."],
    CON15,
  ], "int", "con"),
  brawler: baris(...SISA, [
    STR15, STR35,
    ["Cleave Through cocok dengan Haymaker, karena satu pukulan besar sering melebihi sisa HP musuh.", "Cleave Through suits Haymaker, because one big punch often deals more than the enemy has left."],
    ["Strength sekarang memberi 3,25% damage per poin, dulu 3%. Crit damage-nya turun dari 1% ke 0,75%.", "Strength now gives 3.25% damage per point, up from 3%. Its crit damage fell from 1% to 0.75%."],
  ], "str"),
  devourer: baris(...SISA, [
    STR15, STR35, CON15,
    ["Dex sekarang memberi 0,5% crit chance per poin, dulu 0,3%. Untuk Inferno kamu butuh lebih sedikit Dex supaya apinya sering crit.", "Dex now gives 0.5% crit chance per point, up from 0.3%. For Inferno you need less Dex to make the fire crit often."],
  ], "str", "con"),
};
