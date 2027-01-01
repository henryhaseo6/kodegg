// Syarat kode dari Roblox Den ("You must be at least level 20 to use this code") untuk ditampilkan di kartu.
// EN: kalimat sumbernya apa adanya. ID: terjemahan kita untuk pola yang dikenal; selain itu kalimat aslinya.
// Angka dan istilah game (Rolls, Wave, Faz-Rating, nama akun) tak diubah.
const EKOR = /,?\s*(?:in order )?to (?:use|claim|redeem) (?:this |the )?codes?$/i;
const AWAL = /^(?:(?:in order )?to (?:use|claim|redeem) (?:this |the )?codes?, )/i;
const POLA = [
  [/^only roblox premium subscribers can redeem this code$/i, () => "Khusus pelanggan Roblox Premium"],
  [/^requires roblox plus subscription$/i, () => "Perlu langganan Roblox Plus"],
  [/^(?:only works|can only be redeemed) on new servers$/i, () => "Hanya bisa dipakai di server baru"],
  [/^(?:you must |must |this code requires you to )?(?:first )?join (?:the )?(.+?)(?: first)?$/i, (m) => `Perlu bergabung dengan ${m[1]}`],
  [/^(?:you must )?be in the group "([^"]+)"(?: to redeem this code)?\.?$/i, (m) => `Perlu bergabung dengan grup Roblox ${m[1]}`],
  [/^(?:you must )?follow (\S+) (?:in|on) roblox$/i, (m) => `Perlu follow ${m[1]} di Roblox`],
  [/^(?:you must )?(?:have )?rebirth (?:at least once)$/i, () => "Perlu rebirth minimal sekali"],
  [/^(?:you must )?rebirth (\d[\d,]*)(?:x| times?)$/i, (m) => `Perlu rebirth ${m[1]} kali`],
  [/^(?:you must )?have rolled at least once$/i, () => "Perlu sudah roll minimal sekali"],
  [/^(?:you must )?have at least (\d+) hours of playtime$/i, (m) => `Perlu sudah bermain minimal ${m[1]} jam`],
  [/^(?:you must )?have rolled (\d[\d,]*) times$/i, (m) => `Perlu sudah roll ${m[1]} kali`],
  // Level, wave, prestige, dst. "at least", "or above", "+" = batas bawah.
  [/^(?:(?:you )?(?:must|need to) |this code requires you to |requires? |this code requires |for )?(?:first |at least |atleast )*(?:be |reach |at least |atleast |first )*(level|wave|stage|world|prestige|fame) (\d[\d,]*)(\+?)(?: (?:or|and) above)?(?: only)?(?: in-game)?$/i,
    (m, asli) => `Perlu ${/at ?least|above|\+|minimum/i.test(asli) ? "minimal " : "mencapai "}${m[1]} ${m[2]}`],
  [/^(?:you )?(?:must |need to |need )?(?:at ?least )?(?:have |ahve )?(?:at ?least |a minimum of |the )?(\d[\d,.]*[KMB]?\+?) (.+)$/i,
    (m, asli) => `Perlu ${/at ?least|minimum|\+/i.test(asli) ? "minimal " : ""}${m[1].replace(/\+$/, "")} ${m[2]}`],
  [/^(?:[Yy]ou )?[Mm]ust (?:first )?(?:already )?(?:have|own) (?:the )?([A-Z\d].+)$/, (m) => `Perlu punya ${m[1]}`],
];

/** @returns {string} syarat untuk ditampilkan; belum dikenal = kalimat aslinya */
export function syaratKode(syarat, lang) {
  if (lang !== "id") return syarat;
  const inti = syarat.replace(AWAL, "").replace(EKOR, "").trim();
  for (const [re, jadi] of POLA) {
    const m = re.exec(inti);
    // Kalimat dengan syarat tambahan (". …") tak diterjemahkan setengah-setengah.
    if (m && !/\. \S/.test(inti)) return jadi(m, inti);
  }
  return syarat;
}
