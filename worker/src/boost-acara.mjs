// BOOST SELURUH GAME YANG TERBACA SEBAGAI HADIAH KODE (25 Des 2026).
//
// Anime Crusaders X, 24 Des 2026: "we've activated a **250%** currency boost ONLY for this weekend" lalu
// "Use Code: `MERRYCHRISTMASEVEAC`". Boost-nya sudah dinyalakan developer untuk semua pemain, dan hadiah
// kodenya tak disebut. AI mencatat "250% currency boost" sebagai hadiah, dan itu yang tampil di situs.
//
// Yang dibuang cuma boost yang pengumumannya SENDIRI bilang sudah aktif, di kalimat yang tak membicarakan
// kode. "CODE: 2x Luck Boost" dan "Use code X for 2x Luck" tetap hadiah. Hadiahnya jadi null, bukan ditebak:
// sumber lain (Roblox Den, RoCodes) yang mengisinya.

/** Kata-kata sebuah teks tanpa tanda format dan emoji, untuk mencocokkan hadiah dengan pengumumannya. */
export const katanya = (s) => String(s ?? "").replace(/<a?:\w+:\d+>|:\w{2,40}:/g, " ").replace(/[*_~`|]+/g, " ").toLowerCase().match(/[\p{L}\p{N}\p{M}]+(?:[.,'’][\p{L}\p{N}]+)*|[$%€£¥]/gu) ?? [];

const BOOST = /\bboost(?:s|ed)?\b|\d\s*%|\b\d+(?:\.\d+)?\s*[x×](?![\p{L}\p{N}])|(?<![\p{L}\p{N}])[x×]\s*\d|\b(?:double|triple)\b/iu;
// "we've activated", "is now live", "are active". Bukan "activate" ("Use code X to activate 2x Luck").
const AKTIF = /\b(?:we(?:['’]ve|\s+have)?(?:\s+(?:just|now|also))*\s+(?:activated|enabled|turned\s+on)|(?:is|are|has\s+been|have\s+been)(?:\s+(?:now|currently|already|officially))*\s+(?:live|active|activated|enabled|running|turned\s+on))\b/i;
const SOAL_KODE = /\b(?:codes?|kode|redeem(?:ing|ed)?|claim(?:ing|ed)?)\b/i;
// "Use code X to claim it / to get the boost": boost-nya memang datang dari kodenya.
const UNTUK_ITU = /\b(?:codes?|kode|redeem)\b[^.!?\n]{0,80}\b(?:to|and|untuk)\s+(?:get|claim|redeem|receive|activate|unlock|enjoy|use|dapat(?:kan)?|klaim)\s+(?:it|this|them|(?:the|your|this|these)\s+(?:\S+\s+){0,3}boosts?)\b/i;

// Batas kalimat: baris baru, tanda akhir kalimat, dan ajakan memakai kode ("…boost, use code X").
const kalimat = (teks) => String(teks ?? "").split(/\n+|(?<=[.!?])\s+|[,;]?\s+(?=(?:and\s+)?(?:use|enter|redeem|type)\s+(?:the\s+|this\s+|our\s+)?codes?\b)/i);

function bagianBoostAcara(teks, bagian, kode) {
  if (!BOOST.test(bagian) || UNTUK_ITU.test(teks)) return false;
  const dicari = ` ${katanya(bagian).join(" ")} `;
  let acara = false;
  for (const k of kalimat(teks)) {
    if (!` ${katanya(k).join(" ")} `.includes(dicari)) continue;
    const soalKode = SOAL_KODE.test(k) || (kode && k.toLowerCase().includes(String(kode).toLowerCase()));
    if (!soalKode && AKTIF.test(k)) acara = true;
    else if (soalKode || !/^\s*(?:-#|#{1,3})\s/.test(k)) return false; // disebut juga di luar kalimat acaranya; judul tak dihitung
  }
  return acara;
}

/**
 * Hadiah tanpa bagian yang ternyata boost seluruh game, atau null kalau tak ada yang tersisa. Murni.
 * @param {string} teks    pengumumannya
 * @param {string|null} hadiah  hadiah terbaca, beberapa bagian dipisah " + "
 * @param {string} kode    kode pemilik hadiah itu
 */
export function tanpaBoostAcara(teks, hadiah, kode = "") {
  if (!hadiah || !teks) return hadiah ?? null;
  const bagian = String(hadiah).split(/\s*\+\s+|\s+\+\s*/), sisa = bagian.filter((b) => !bagianBoostAcara(teks, b, kode));
  return sisa.length === bagian.length ? hadiah : sisa.join(" + ") || null;
}
