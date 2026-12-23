// Pemilihan sumber langkah redeem Roblox (RoCodes atau Roblox Den).
import { ROBLOX_HOWTO_PIN, ROBLOX_REDEEM_NOTE } from "./roblox-games.mjs";

const LETAK = /\b(?:left|right|top|bottom|upper|lower|corner|cent(?:er|re)|middle|npc|main menu)\b/i;
const SYARAT = /\b(?:must|required?|join|like the game|level \d+|tutorial|gameplay)\b/i;
const gabung = (h) => (h ?? []).join(" | ").replace(/scroll[^|.,]*/gi, "");

/**
 * RoCodes menang secara baku, tapi 75 dari 242 langkahnya (23 Des 2026) cuma
 * "Find and tap the Codes button inside the game" tanpa letak apa pun, padahal
 * halaman Den game yang sama menyebut tombol dan sudut layarnya. Dari 152 game
 * yang dibandingkan, 45 begitu. Kalau RoCodes memuat SYARAT yang tak ada di Den
 * (join grup, level), RoCodes tetap dipakai: syarat lebih penting dari letak.
 */
export function denLebihJelas(ro, den) {
  if (!ro?.length || !den?.length) return false;
  const r = gabung(ro), d = gabung(den);
  return !LETAK.test(r) && LETAK.test(d) && !(SYARAT.test(r) && !SYARAT.test(d));
}

// Pilih langkah redeem antara RoCodes & Roblox Den, hormati ROBLOX_HOWTO_PIN.
// Langkah yang cuma mengulang SYARAT (redeemNote) dibuang: situs sudah memajang
// syarat itu sebagai callout tersendiri di ATAS daftar langkah, jadi tanpa ini
// pembaca melihat kalimat yang sama dua kali (kejadian di rivals — langkah Den
// memuat "You must follow the developers …" sebagai butir ke-4).
// `prev`/`prevSrc` = hasil run sebelumnya. WAJIB dipakai: halaman Den digerbangi
// <lastmod>, jadi pada run yang Den-nya tak ditarik `den` kosong — tanpa
// carry-forward, game yang di-pin ke Den akan JATUH BALIK ke RoCodes dan
// langkahnya bolak-balik tiap jam. (Kejadian: pin rivals dipasang 09:37 WIB,
// run 16:02 WIB masih memajang langkah RoCodes yang usang.)
export function pilihHowTo(id, ro, den, prev, prevSrc) {
  const pin = ROBLOX_HOWTO_PIN[id];
  const punya = { den, rocodes: ro };
  let dipakai, src;
  if (pin && punya[pin]?.length) { dipakai = punya[pin]; src = pin; }
  else if (pin && prevSrc === pin && prev?.length) { dipakai = prev; src = pin; } // sumber pin tak ditarik run ini
  else if (!pin && denLebihJelas(ro, den)) { dipakai = den; src = "den"; }
  else if (!pin && !den?.length && prevSrc === "den" && denLebihJelas(ro, prev)) { dipakai = prev; src = "den"; } // Den tak ditarik run ini
  else if (ro?.length) { dipakai = ro; src = "rocodes"; }
  // RoCodes tak ditarik run ini: jangan pindah ke Den hanya karena Den kebetulan ditarik.
  else if (prevSrc === "rocodes" && prev?.length && !denLebihJelas(prev, den)) { dipakai = prev; src = "rocodes"; }
  else if (den?.length) { dipakai = den; src = "den"; }
  else { dipakai = prev?.length ? prev : []; src = prev?.length ? prevSrc : null; }

  // Buang langkah yang cuma mengulang SYARAT (redeemNote): situs sudah memajang
  // syarat itu sebagai callout tersendiri di ATAS daftar langkah.
  const note = ROBLOX_REDEEM_NOTE[id]?.en;
  if (note) {
    const inti = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "");
    const n = inti(note);
    const out = dipakai.filter((s) => inti(s) !== n);
    if (out.length) dipakai = out; // jangan sampai daftar jadi kosong
  }
  return { howTo: dipakai, howToSrc: src };
}
