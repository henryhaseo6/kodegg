// Bahasa pengumuman Discord (18 Des 2026). Server resmi yang di-Follow memakai
// banyak bahasa — Wuthering Waves saja tujuh (EN/DE/ES/FR/PT/KR/TH), 7DS Grand
// Cross & Tears of Themis tiga (EN/JP/KR), Star Sailors Thai. Pembaca kode
// (discord-kode.mjs) hanya mengenal kalimat Inggris, jadi di sini label, tanggal,
// masa berlaku, dan kuota dari bahasa lain disamakan ke padanan Inggrisnya DULU.
//
// Hasil terjemahan ini hanya untuk MEMBACA, tak pernah ditampilkan: kode selalu
// ASCII (tak tersentuh), dan hadiah dari pengumuman selain Inggris/Indonesia tak
// dipakai (situs dwibahasa ID/EN — hadiahnya datang dari pengumuman globalnya).

/** Bahasa yang hadiahnya boleh tampil di situs. */
export const BAHASA_SITUS = new Set(["en", "id"]);

// ── HURUF ──────────────────────────────────────────────────────────────────
const KAPITAL_KECIL = { ᴀ: "a", ʙ: "b", ᴄ: "c", ᴅ: "d", ᴇ: "e", ꜰ: "f", ɢ: "g", ʜ: "h", ɪ: "i", ᴊ: "j", ᴋ: "k", ʟ: "l", ᴍ: "m", ɴ: "n", ᴏ: "o", ᴘ: "p", ʀ: "r", ꜱ: "s", ᴛ: "t", ᴜ: "u", ᴠ: "v", ᴡ: "w", ʏ: "y", ᴢ: "z" };
const RX_KAPITAL_KECIL = new RegExp(`[${Object.keys(KAPITAL_KECIL).join("")}]`, "g");

/**
 * Huruf hias → huruf biasa: 𝗚𝗶𝗳𝘁 𝗖𝗼𝗱𝗲 (Whiteout Survival), ＡＢＣ lebar penuh, Ⓒ,
 * ᴄᴏᴅᴇ; karakter tak kasat mata dibuang. Huruf & tanda lain dibiarkan apa adanya.
 */
export function hurufBiasa(teks) {
  return String(teks ?? "")
    .replace(/[\u{1D400}-\u{1D7FF}\u{24B6}-\u{24E9}\uFF01-\uFF5E]/gu, (c) => c.normalize("NFKC"))
    .replace(RX_KAPITAL_KECIL, (c) => KAPITAL_KECIL[c])
    .replace(/[\u200B\u200E\u200F\u2060\uFEFF\u00AD]/g, "")
    .replace(/[\u00A0\u2007\u2009\u202F\u3000]/g, " ")
    .replace(/\r\n?/g, "\n");
}

// ── PENGENALAN BAHASA ──────────────────────────────────────────────────────
const KATA_UMUM = {
  en: "the and you your with for this are our will from have has can now is it we to of in on until new here get use all be at or out by",
  de: "der die das und ist nicht mit für auf ein eine euch ihr wir von zum zur bis im den dem des werden wird sich oder auch jetzt erhalten einlösen gültig",
  fr: "le la les des et est une un pour avec vous votre vos nous sur dans du au aux ce cette ces jusqu pas ou plus être utilisez obtenez recevez voici valable",
  es: "el la los las y es un una para con que del por en se su sus tu hasta más este esta como al lo nuestro usa canjea obtén válido aquí código",
  pt: "o os as e é um uma para com que do da dos das por em se seu seus você até mais este esta como ao no na não nosso use resgate receba válido código",
  it: "il lo la gli le e è un una per con che del della dei di su nel non vi voi fino più questo questa come codice valido riscatta ottieni",
  id: "yang dan di ke dari untuk dengan ini itu kode kamu kami akan sudah bisa tidak ada atau pada hingga sampai berlaku dapatkan gunakan tukar segera para hadiah pake buat dapet kalo kasih lagi gw gua lu udah nih ya aja gas makasih semua masukin",
  vi: "và là của cho với các bạn được không này những một đến mã quà nhận trong người chơi có",
  tr: "ve bir bu için ile da de kadar kodu kod hediye geçerli olan sizin yeni kullan oyuncular tarihine",
};
// Kata khas pengumuman kode: satu kata ini lebih meyakinkan daripada kata sambung,
// supaya teks pendek ("Codice regalo: X / Ricompense: …") tetap dikenali.
const KATA_KHAS = {
  de: "gutscheincode geschenkcode einlösecode belohnung belohnungen inhalt einlösen gültigkeit gültigkeitszeitraum spieler ersten abgelaufen",
  fr: "récompense récompenses cadeau échange joueurs valable expire premiers période",
  es: "recompensa recompensas canje regalo jugadores caduca vence primeros premios código códigos",
  pt: "recompensa recompensas resgate presente jogadores expira primeiros prêmios",
  it: "codice codici ricompensa ricompense riservato giocatori scadenza scade gemme regalo riscatto",
  id: "kode hadiah berlaku penukaran tukar kuota kupon pemain gratis hadiahnya",
  vi: "mã quà thưởng hạn", tr: "kodu ödül ödüller geçerlilik geçerli hediye oyuncular içerik",
};
const PETA_KHAS = Object.fromEntries(Object.entries(KATA_KHAS).map(([b, k]) => [b, new Set(k.split(" "))]));
const PETA_UMUM = Object.entries(KATA_UMUM).map(([b, k]) => [b, new Set(k.split(" "))]);
const KODE_KANAL = { de: "de", fr: "fr", es: "es", pt: "pt", br: "pt", it: "it", id: "id", vi: "vi", vn: "vi", tr: "tr", ru: "ru", th: "th", kr: "ko", ko: "ko", jp: "ja", ja: "ja", tw: "zh", zh: "zh", cn: "zh" };

/** Bahasa dari nama channel asal ("Wuthering Waves Official #de-twitter" → de), atau null. */
export function bahasaKanal(asal) {
  const kanal = String(asal ?? "").split("#").slice(1).join("#").toLowerCase();
  const m = kanal.match(/(?:^|[^a-z])([a-z]{2})(?=[^a-z]|$)/);
  return (m && KODE_KANAL[m[1]]) || null;
}

/** Bahasa teks pengumuman: en (bawaan), id, de, fr, es, pt, it, vi, tr, ja, ko, zh, th, ru. */
export function bahasaTeks(teks, asal = "") {
  const s = hurufBiasa(teks)
    .replace(/https?:\/\/\S+|<[^>\n]{1,120}>|`[^`\n]*`|[@#][\p{L}\p{N}_]+/gu, " ");
  const n = (rx) => (s.match(rx) ?? []).length;
  const kana = n(/[\u3041-\u30fa\u30fc-\u30ff]/g), hangul = n(/[\uac00-\ud7af]/g), thai = n(/[\u0e01-\u0e5b]/g), han = n(/[\u4e00-\u9fff]/g), kiril = n(/[\u0400-\u04ff]/g), latin = n(/[A-Za-z\u00c0-\u024f\u1ea0-\u1ef9]/g);
  // Aksara non-Latin padat makna: 12% sudah cukup (nama item & kode tetap Latin).
  const total = kana + hangul + thai + han + kiril + latin || 1;
  const bagian = (x) => x >= 4 && x / total > 0.12;
  if (bagian(hangul) && hangul >= kana) return "ko";
  if (bagian(kana)) return "ja";
  if (bagian(thai)) return "th";
  if (bagian(kiril)) return "ru";
  // Teks Jepang pendek hampir tanpa kana ("12月22日 正午に受付終了"); の kadang dipakai hiasan di teks Mandarin.
  if (bagian(han)) return /[\u3041-\u306d\u306f-\u30fa]/.test(s) ? "ja" : "zh";
  const kata = s.toLowerCase().match(/[\p{L}]+/gu) ?? [];
  const skor = PETA_UMUM.map(([b, set]) => [b, kata.reduce((j, k) => j + (set.has(k) ? 1 : 0) + (PETA_KHAS[b]?.has(k) ? 2 : 0), 0)]).sort((a, b) => b[1] - a[1]);
  const kanal = bahasaKanal(asal);
  // Huruf yang hanya dipakai satu bahasa.
  if (/[ăđơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i.test(s)) return "vi";
  if (/[ğış]/.test(s) && (skor[0][0] === "tr" || kanal === "tr")) return "tr";
  const en = skor.find(([b]) => b === "en")[1];
  const [juara, nilai] = skor[0];
  if (kanal && BAHASA_LATIN.has(kanal)) {
    const milik = skor.find(([b]) => b === kanal)?.[1] ?? 0;
    if (milik >= en || (milik === 0 && en < 3)) return kanal;
  }
  // Menang tipis dari Inggris = belum tentu ("Use code … la la la").
  return juara !== "en" && nilai >= 2 && nilai > en ? juara : "en";
}

const AKSARA_LAIN = /[\u0e01-\u0e5b\u3041-\u30ff\u4e00-\u9fff\uac00-\ud7af\u0400-\u04ff]/;
/**
 * Bagian Inggris/Indonesia dari pengumuman yang ditulis dalam beberapa bahasa sekaligus, atau "".
 * Native Southerner (19 Des 2026): Thai dulu, lalu versi Inggris, Melayu, Indonesia, Vietnam, dan
 * Filipina di pesan yang sama, jadi `bahasaTeks` menilai seluruhnya Thai. Hanya untuk pesan yang
 * bahasa utamanya bukan huruf Latin, dan sisanya harus betul-betul kalimat: tweet Korea/Thai yang
 * cuma memuat nama game, nama karakter, dan tagar dalam huruf Latin tetap dianggap bahasa asing.
 */
export function bagianSitus(teks) {
  const baris = hurufBiasa(teks).split("\n").filter((b) => !b.trim() || (!AKSARA_LAIN.test(b) && BAHASA_SITUS.has(bahasaTeks(b))));
  const s = baris.join("\n").replace(/\n{3,}/g, "\n\n").trim();
  const kata = s.toLowerCase().replace(/https?:\/\/\S+|[@#][\p{L}\p{N}_]+/gu, " ").match(/\p{L}+/gu) ?? [];
  return PETA_UMUM.some(([b, set]) => BAHASA_SITUS.has(b) && kata.filter((k) => set.has(k)).length >= 8) ? s : "";
}
const BAHASA_LATIN = new Set(["de", "fr", "es", "pt", "it", "id", "vi", "tr"]);

// ── TANGGAL ────────────────────────────────────────────────────────────────
const EN_BULAN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const BULAN = {
  de: ["januar|jan", "februar|feb", "märz|maerz|mär", "april|apr", "mai", "juni|jun", "juli|jul", "august|aug", "september|sept?", "oktober|okt", "november|nov", "dezember|dez"],
  fr: ["janvier|janv?", "février|fevrier|févr?", "mars", "avril|avr", "mai", "juin", "juillet|juil", "août|aout", "septembre|sept", "octobre|oct", "novembre|nov", "décembre|decembre|déc"],
  es: ["enero|ene", "febrero|feb", "marzo|mar", "abril|abr", "mayo|may", "junio|jun", "julio|jul", "agosto|ago", "septiembre|setiembre|sept?", "octubre|oct", "noviembre|nov", "diciembre|dic"],
  pt: ["janeiro|jan", "fevereiro|fev", "março|marco|mar", "abril|abr", "maio|mai", "junho|jun", "julho|jul", "agosto|ago", "setembro|set", "outubro|out", "novembro|nov", "dezembro|dez"],
  it: ["gennaio|gen", "febbraio|feb", "marzo|mar", "aprile|apr", "maggio|mag", "giugno|giu", "luglio|lug", "agosto|ago", "settembre|set", "ottobre|ott", "novembre|nov", "dicembre|dic"],
  id: ["januari|jan", "februari|feb", "maret|mar", "april|apr", "mei", "juni|jun", "juli|jul", "agustus|agu|agt", "september|sep", "oktober|okt", "november|nov", "desember|des"],
  tr: ["ocak", "şubat|subat", "mart", "nisan", "mayıs|mayis", "haziran", "temmuz", "ağustos|agustos", "eylül|eylul", "ekim", "kasım|kasim", "aralık|aralik"],
  ru: ["января|янв", "февраля|фев", "марта|мар", "апреля|апр", "мая", "июня|июн", "июля|июл", "августа|авг", "сентября|сен", "октября|окт", "ноября|ноя", "декабря|дек"],
  th: ["มกราคม|ม\\.?ค\\.?", "กุมภาพันธ์|ก\\.?พ\\.?", "มีนาคม|มี\\.?ค\\.?", "เมษายน|เม\\.?ย\\.?", "พฤษภาคม|พ\\.?ค\\.?", "มิถุนายน|มิ\\.?ย\\.?", "กรกฎาคม|ก\\.?ค\\.?", "สิงหาคม|ส\\.?ค\\.?", "กันยายน|ก\\.?ย\\.?", "ตุลาคม|ต\\.?ค\\.?", "พฤศจิกายน|พ\\.?ย\\.?", "ธันวาคม|ธ\\.?ค\\.?"],
};
const tahunMasehi = (y, bahasa) => { const n = Number(y); return n > 2400 ? n - 543 : n >= 100 ? n : bahasa === "th" && n >= 60 ? 2500 + n - 543 : 2000 + n; };

/** "20. Dezember 2026", "20 de diciembre de 2026", "20 ธันวาคม 2569" → "December 20, 2026". */
function tanggalNama(s, bahasa) {
  const daftar = BULAN[bahasa];
  if (!daftar) return s;
  daftar.forEach((rx, i) => {
    const hari = "(?<![\\d.:/])(\\d{1,2})(?:\\s*[.ºª]|er|°|-?го|')?";
    const sambung = bahasa === "es" || bahasa === "pt" ? "\\s*(?:de\\s+|d[eo]\\s+m[eê]s\\s+de\\s+)?" : "\\s*";
    const tahun = `(?:\\s*(?:de|del|do|,|พ\\.ศ\\.|ค\\.ศ\\.|ปี)?\\s*(\\d{4}${bahasa === "th" ? "|[67]\\d(?![\\d:.])" : ""}))?`;
    s = s.replace(new RegExp(`${hari}${sambung}(?:${rx})(?![\\p{L}\\p{M}])\\.?${tahun}`, "giu"), (_, h, y) => ` ${EN_BULAN[i]} ${Number(h)}${y ? `, ${tahunMasehi(y, bahasa)}` : ""} `);
  });
  return s;
}

/** Tanggal angka hari-bulan-tahun (Eropa, Amerika Latin, Thai, Indonesia) → 2026/12/20. */
function tanggalHariDulu(s, bahasa) {
  return s
    .replace(/(?<![\d.:/])(\d{1,2})\s?[./-]\s?(\d{1,2})\s?[./-]\s?(\d{4}|\d{2})(?![\d/])/g, (u, h, b, y) => (Number(b) >= 1 && Number(b) <= 12 && Number(h) <= 31 ? ` ${tahunMasehi(y, y.length === 2 ? bahasa : undefined)}/${Number(b)}/${Number(h)} ` : u))
    // Tanpa tahun hanya sesudah penanda masa berlaku ("bis 20.12.", "até 20/12").
    .replace(/(until[^\d\n]{0,12})(\d{1,2})[./](\d{1,2})(?![\d/]|\.\d)\.?/gi, (u, d, h, b) => (Number(b) >= 1 && Number(b) <= 12 && Number(h) <= 31 ? `${d}${EN_BULAN[b - 1]} ${Number(h)} ` : u));
}

/** Tanggal & jam Asia Timur → "2026/12/20 23:59" / "December 20 23:59". */
function tanggalTimur(s) {
  return s
    // Korea "2026. 12. 18.(금)", Jepang "2026.12.18(金)"; nama hari dalam kurung sesudah
    // tanggal apa pun ("12/8(二) 22:59").
    .replace(/(?<!\d)(20\d{2})\s?\.\s?(\d{1,2})\s?\.\s?(\d{1,2})\s?\.?(?!\d)/g, (_, y, b, h) => ` ${y}/${Number(b)}/${Number(h)} `)
    .replace(/(\d\s*)[(（〔]\s*(?:週|周|星期|礼拜|禮拜)?[日月火水木金土일월화수목금토一二三四五六]\s*(?:曜日?|요일)?(?:[・·]?祝)?\s*[)）〕]/g, "$1 ")
    .replace(/(?:正午|中午|정오|낮)\s*(?=\d)/g, " ").replace(/正午|中午|정오/g, " 12:00 ").replace(/(?:深夜|자정|午夜|凌晨)\s*(?=\d)/g, " ").replace(/자정|午夜/g, " 23:59 ")
    .replace(/(\d{1,2}\s*[日일号號])\s*[(（〔]\s*[日月火水木金土일월화수목금토一二三四五六週周요]{1,3}\s*[)）〕]/g, "$1 ")
    .replace(/(\d{4})\s*[年년]\s*(\d{1,2})\s*[月월]\s*(\d{1,2})\s*[日일号號]/g, (_, y, b, h) => ` ${tahunMasehi(y)}/${Number(b)}/${Number(h)} `)
    .replace(/(?<!\d)(\d{1,2})\s*[月월]\s*(\d{1,2})\s*[日일号號]/g, (u, b, h) => (Number(b) >= 1 && Number(b) <= 12 ? ` ${EN_BULAN[b - 1]} ${Number(h)} ` : u))
    .replace(/(午後|오후|下午|晚上|夜)\s*(\d{1,2})\s*[:：時时点點시]\s*(\d{1,2})?\s*[分분]?/g, (_, __, j, m) => ` ${Number(j) % 12 + 12}:${String(m ?? 0).padStart(2, "0")} `)
    .replace(/(午前|오전|上午|早上|朝)\s*(\d{1,2})\s*[:：時时点點시]\s*(\d{1,2})?\s*[分분]?/g, (_, __, j, m) => ` ${Number(j) % 12}:${String(m ?? 0).padStart(2, "0")} `)
    .replace(/(?<![\d:])(\d{1,2})\s*[時时点點시]\s*(?:(\d{1,2})\s*[分분]?)?/g, (_, j, m) => ` ${Number(j)}:${String(m ?? 0).padStart(2, "0")} `);
}

// Tanggal yang sudah baku + jam & zona opsional — untuk membalik "… まで" / "… 까지" /
// "… tarihine kadar" (penanda di BELAKANG tanggal) menjadi "valid until …".
const TGL_BAKU = `(?:\\d{4}[/.-]\\d{1,2}[/.-]\\d{1,2}|(?:${EN_BULAN.join("|")}) \\d{1,2}(?:, \\d{4})?|(?<![\\d/])\\d{1,2}/\\d{1,2}(?![\\d/]))`;
const JAM_BAKU = "(?:[ \\t]*(?:at[ \\t]+)?\\d{1,2}:\\d{2}(?::\\d{2})?)?";
const ZONA_BAKU = "(?:[ \\t]*[(（][^()（）\\n]{2,24}[)）]|[ \\t]*(?:UTC|GMT)[ \\t]*[+-]?\\d{0,2}|[ \\t]*[JK]ST)?";
const balik = (s, penanda) => s.replace(new RegExp(`(${TGL_BAKU}${JAM_BAKU}${ZONA_BAKU})[ \\t]*(?:${penanda})([ \\t]*[(（][^()（）\\n]{2,24}[)）])?`, "gi"), " valid until $1 $2 ");

// ── KATA ───────────────────────────────────────────────────────────────────
// Kata majemuk yang MEMUAT kata "kode" tapi bukan kode hadiah — disingkirkan lebih
// dulu: 디스코드 & ディスコード (Discord!) memuat 코드/コード.
const BUKAN = {
  ja: [[/ディスコード/g, " Discord "], [/(?:エラー|フレンド|招待|友達|ソース|バー|ＱＲ|QR|クリエイター|認証|確認|引き継ぎ|引継ぎ|連携|部屋|ルーム|サポーター)コード/g, " other-id "], [/(?:レ|ア)コード(?=[^A-Za-z0-9]|$)/g, " record "], [/コードネーム/g, " other-id "]],
  ko: [[/코드명/g, " other-id "], [/디스코드/g, " Discord "], [/(?:에러|오류|친구|초대|소스|바|QR|큐알|크리에이터|인증|이전|연동|방)\s?코드/g, " other-id "], [/레코드/g, " record "], [/코드네임/g, " other-id "]],
  zh: [[/(?:行動)?代號|代号/g, " other-id "], [/(?:錯誤|错误|好友|邀請|邀请|原始|源|驗證|验证|創作者|创作者|房間|房间|二維|二维)(?:代碼|代码|碼|码)/g, " other-id "]],
  th: [[/(?:โค้ดเนม|รหัสเรียกขาน|ชื่อรหัส)/g, " other-id "], [/รหัส(?:ผ่าน|ข้อผิดพลาด|เพื่อน|เชิญ|ยืนยัน|ผู้เล่น)/g, " other-id "], [/โค้ด(?:ผิดพลาด|เพื่อน|เชิญ|ครีเอเตอร์|ครีเอเทอร์)/g, " other-id "]],
  de: [[/\b(?:deckname|codename|kodename)\b/gi, " other-id "], [/\b(?:fehler|freundes|einladungs|quell|creator|ersteller|raum|verifizierungs|bestätigungs|qr|rabatt)-?\s?codes?\b/gi, " other-id "], [/\bverhaltenskodex\b/gi, " rules "]],
  fr: [[/\bnoms?\s+de\s+code\b/gi, " other-id "], [/\bcodes?\s+(?:d['’]erreur|d['’]ami|ami|d['’]invitation|source|créateur|de\s+créateur|de\s+conduite|de\s+vérification|qr|promo\s+boutique)\b/gi, " other-id "]],
  es: [[/\bnombres?\s+(?:en\s+clave|clave|de\s+c[óo]digo|en\s+c[óo]digo)(?![\p{L}])/giu, " other-id "], [/\bcódigos?\s+(?:de\s+)?(?:error|amigo|invitación|creador|conducta|verificación|fuente|qr|sala|descuento)\b/gi, " other-id "]],
  pt: [[/\b(?:codinomes?|nomes?\s+de\s+c[óo]digo)(?![\p{L}])/giu, " other-id "], [/\bcódigos?\s+(?:de\s+)?(?:erro|amigo|convite|criador|conduta|verificação|fonte|qr|sala|desconto)\b/gi, " other-id "]],
  it: [[/\bnom[ei]\s+in\s+codice\b/gi, " other-id "], [/\bcodic[ei]\s+(?:di\s+)?(?:errore|amico|invito|creatore|condotta|verifica|sorgente|qr|sconto)\b/gi, " other-id "]],
  id: [[/\bnama\s+(?:kode|sandi)\b/gi, " other-id "], [/\bkode\s+(?:error|eror|galat|teman|undangan|kreator|etik|verifikasi|otp|sumber|qr|room|ruangan|pos|diskon|referral)\b/gi, " other-id "]],
  vi: [[/(?<![\p{L}])(?:mật\s+danh|bí\s+danh)(?![\p{L}])/giu, " other-id "], [/\bmã\s+(?:lỗi|bạn bè|mời|giới thiệu|xác minh|nguồn|qr|phòng|giảm giá)(?![\p{L}])/giu, " other-id "]],
  tr: [[/(?<![\p{L}])kod\s+ad(?:ı|ları|i)(?![\p{L}])/giu, " other-id "], [/(?<![\p{L}])(?:hata|arkadaş|davet|kaynak|doğrulama|yaratıcı|qr|oda|indirim)\s+kod(?:u|ları|lar)?(?![\p{L}])/giu, " other-id "]],
  ru: [[/кодов\p{L}*\s+им\p{L}*|позывн\p{L}*/giu, " other-id "], [/(?:код(?:ы|а)?\s+(?:ошибки|друга|приглашения|подтверждения|автора|создателя|скидки)|исходн\p{L}*\s+код\p{L}*)/giu, " other-id "]],
};

// Kosakata tambahan, dipakai SEBELUM KATA: kata benda yang punya masa berlaku sendiri
// (event/toko/pemeliharaan), ralat, "segera habis", durasi, dan rentang "dari A sampai B".
const SATUAN = { hari: "days", jam: "hours", minggu: "weeks" };
const AWAL_KATA = {
  ja: [[/(?:合言葉|あいことば|キーワード)/g, " code "], [/(?<=[A-Z0-9]{5}["」]*\s*(?:を|と))\s*(?:入力|打ち込)/g, " (enter) "], 
    [/(?:開催|実施|イベント|公開|放送|販売|ピックアップ|募集|応募|投票|抽選|メンテナンス)(?:期間|期限|日時|時間|締切)/g, " event time "],
    [/上限に達しました|配布(?:が)?終了しました/g, " has expired "],
    [/(?:ピックアップ|イベント|キャンペーン|メンテナンス|ガチャ|召喚|セール|ショップ|シーズン|バンドル)(?!コード)/g, " event "],
    [/誤\s*[)）:：]\s*/g, " wrong: "], [/正\s*[)）:：]\s*/g, " correct code: "],
    [/(?:受付|配布|使用|交換|提供)(?:は|を|期間は)?(?:すでに|既に)?終了(?:いた|致)?しました|終了(?:いた|致)しました|(?:使用|利用|入力)(?:でき|は?でき)(?:ません|なくなりました)|無効(?:化|と)(?:され|なり)ました/g, " has expired "],
    [/(?:まもなく|もうすぐ|間もなく)(?:終了|期限|使えなく)[^\n。]{0,6}/g, " expires soon "], [/(\d{1,3})\s*(日|時間|週)間?\s*(?:有効|限定|以内)/g, (_, n, u) => ` valid for ${n} ${u === "日" ? "days" : u === "時間" ? "hours" : "weeks"} `], [/[（(]?日本時間[)）]?/g, " (JST) "],
  ],
  ko: [[/(?<=[A-Z0-9]{5}["」]*\s*(?:를|을)?\s*)입력/g, " (enter) "], 
    [/(?:이벤트|진행|개최|판매|점검|픽업|응모|접수|방송|투표)\s?(?:기간|기한|일시|시간)/g, " event time "],
    [/(?:모두\s?)?소진(?:되었|됐)[^\n.]{0,5}/g, " has expired "],
    [/(?:이벤트|픽업|점검|시즌|상점|패키지|배너|출석)(?!\s?(?:코드|쿠폰))/g, " event "],
    [/(?:비활성화|사용(?:이|은|을)?\s?중지|무효\s?처리|무효화)(?:되었|됐|된|되|했|하였)[^\n.]{0,6}|사용(?:이|은)?\s*(?:불가능?|불가)[^\n.]{0,8}|(?:종료|마감)되었(?:습니다|어요)/g, " has expired "],
    [/곧\s?(?:만료|종료|마감)[^\n.]{0,6}/g, " expires soon "], [/사용\s?가능\s?(?:기간|기한)/g, "유효기간"], [/(\d{1,3})\s*(일|시간|주)(?:\s?간|\s?동안)?\s*(?:유효|사용\s?가능|만)/g, (_, n, u) => ` valid for ${n} ${u === "일" ? "days" : u === "시간" ? "hours" : "weeks"} `], [/[（(]?한국\s?시간[)）]?/g, " (KST) "],
  ],
  zh: [[/(?:輸入|输入)\s*(?=[*_`"「]*\s?[A-Z0-9]{5})/g, " enter "], [/(?:口令|暗號|暗号)(?!紅包|红包)/g, " code "], 
    [/(?:活動|活动|開放|开放|舉辦|举办|維護|维护|卡池|銷售|销售|報名|报名)(?:期間|期间|時間|时间|期限)/g, " event time "],
    [/已(?:經|经)?(?:領完|领完|用完|兌換完畢|兑换完毕|達上限|达上限)/g, " has expired "],
    [/(?:活動|活动|卡池|商城|商店|維護|维护|賽季|赛季|禮包(?!碼)|礼包(?!码)|祈願|祈愿|跃迁|躍遷)(?!兌|兑)/g, " event "],
    [/(?:生效|有效|兌換|兑换|使用|領取|领取)(?:時間|时间|時限|时限)/g, "有效期限"], [/即[將将](?:到期|過期|过期|失效|結束|结束)/g, " expires soon "], [/(\d{1,3})\s*(天|小時|小时|週|周)(?:內|内)?(?:有效|可用)/g, (_, n, u) => ` valid for ${n} ${/天/.test(u) ? "days" : /時|时/.test(u) ? "hours" : "weeks"} `],
    [/更正為|更正为|正確(?:的)?(?:兌換碼|序號)?(?:是|為|：)|正确(?:的)?(?:兑换码)?(?:是|为|：)/g, " correct code: "],
  ],
  th: [[/(?:พิมพ์|กรอก|ใส่|ป้อน)(?:คำว่า|รหัส)?\s*(?=[*_`"]*\s?[A-Z0-9]{5})/g, " enter "], 
    [/ครบ(?:จำนวน|โควต้า|สิทธิ์)แล้ว|(?:สิทธิ์|โควต้า)(?:เต็ม|หมด)แล้ว/g, " has expired. "],
    // Nama hari dalam kurung ("8 ธ.ค. (อ.) เวลา …") dan jam gaya Thai: 2 ทุ่มครึ่ง = 20:30.
    [/[(（]\s*(?:จ|อ|พ|พฤ|ศ|ส|อา)\.?\s*[)）]/g, " "],
    [/(\d{1,2})\s*ทุ่ม(ครึ่ง)?/g, (_, j, k) => ` เวลา ${18 + Number(j)}:${k ? "30" : "00"} น. `], [/[\u0e00-\u0e7f]*(?:โมงเย็น|โมงเช้า|โมงตรง|โมง|ทุ่ม)(?:ครึ่ง|ตรง)?\s*(?=\(\d{1,2}[:.]\d{2})/g, " "], [/เที่ยงคืน/g, " เวลา 23:59 น. "], [/เที่ยงวัน|เที่ยงตรง/g, " เวลา 12:00 น. "], [/ตี\s*(\d)(ครึ่ง)?/g, (_, j, k) => ` เวลา ${j}:${k ? "30" : "00"} น. `], [/บ่าย\s*(\d)\s*(?:โมง)?(ครึ่ง)?/g, (_, j, k) => ` เวลา ${12 + Number(j)}:${k ? "30" : "00"} น. `], [/(\d{1,2})\s*โมงเย็น(ครึ่ง)?/g, (_, j, k) => ` เวลา ${12 + Number(j)}:${k ? "30" : "00"} น. `], [/(\d{1,2})\s*โมงเช้า(ครึ่ง)?/g, (_, j, k) => ` เวลา ${j}:${k ? "30" : "00"} น. `],
    [/(?:กิจกรรม|อีเวนต์|อีเวนท์|ตู้กาชา|กาชา|ปิดปรับปรุง|ซีซั่น|ร้านค้า|แพ็กเกจ)/g, " event "],
    [/(?:ไม่สามารถ(?:ใช้(?:งาน)?|แลก)ได้(?:แล้ว)?|ใช้(?:งาน)?ไม่ได้(?:แล้ว)?|ถูกยกเลิก(?:แล้ว)?)/g, " has expired. "], [/(?:ใกล้|กำลังจะ)หมดอายุ/g, " expires soon "], [/(\d{1,3})\s*(วัน|ชั่วโมง|สัปดาห์)(?:เท่านั้น)?(?=\s|$)/g, (_, n, u) => ` ${n} ${u === "วัน" ? "days" : u === "ชั่วโมง" ? "hours" : "weeks"} `], [/หมดแล้วหมดเลย/g, "จำนวนจำกัด"],
  ],
  ru: [[/(?:введите|вводите|активируйте|используйте|наберите)\s+(?=[*_`"«]*\s?[A-Z0-9]{5})/giu, " enter "], [/(?:закончил\p{L}*|исчерпан\p{L}*)(?!\p{L})/giu, " has expired "], [/(?:ивент|событи|баннер|магазин|сезон|техобслуживани)\p{L}*/giu, " event "], [/скоро\s+(?:истек|законч|перестан)\p{L}*/giu, " expires soon "], [/(?:актив|действ|работа)\p{L}*\s+(?:в\s+течение\s+|ещ[её]\s+)?(\d{1,3}|двое|трое|две|три|одн\p{L}+)\s+(сут|дн|ден|час|недел)\p{L}*/giu, (_, n, u) => ` valid for ${{ двое: 2, две: 2, трое: 3, три: 3 }[n.toLowerCase()] ?? (/^\d/.test(n) ? n : 1)} ${/сут|дн|ден/i.test(u) ? "days" : /час/i.test(u) ? "hours" : "weeks"} `]],
  de: [[/\b(?:gebt|gib|geben\s+sie|tippt?|löst)\s+(?=[*_`"„]*[A-Z0-9]{5})/g, " enter "], [/(?<=[A-Z0-9]{5}[*_`"“]*\s[^\n.]{0,50})\b(?:eintippen|eingeben|einlösen|eingebt|eingibt)\b/g, " (enter) "], 
    [/(?:wurde|wird)\s+(?:\p{L}+\s+und\s+)?durch(?=\s+[*_`"]*[A-Z0-9]{4})/giu, " has been replaced by "],
    [/\b(?:ist|sind|wurden?)\s+(?:leider\s+|bereits\s+)?(?:aufgebraucht|ausgeschöpft|vergriffen|beendet|deaktiviert|gesperrt|entfernt)\b/gi, " has expired "],
    [/\b(?:events?|veranstaltung(?:en)?|banner|wartung(?:sarbeiten)?|shop|laden|saison|paket(?:e)?|angebot(?:e)?)\b(?!-?code)/gi, " event "], [/\b(?:läuft|laufen)\s+(?:sehr\s+)?bald\s+ab\b/gi, " expires soon "],
    [/\b(?:für\s+)?(\d{1,3}|ein(?:e[nr]?)?|zwei|drei|vier|fünf|sieben)\s+(tag|woche|stunde)(?:e?n)?(?:\s+lang)?\s+(?:gültig|einlösbar|aktiv)|\b(?:gültig|einlösbar|aktiv)\s+für\s+(\d{1,3}|zwei|drei|vier)\s+(tag|woche|stunde)(?:e?n)?/gi, (_, a, b, c, d) => ` valid for ${angkaKata(a ?? c)} ${/tag/i.test(b ?? d) ? "days" : /woche/i.test(b ?? d) ? "weeks" : "hours"} `],
    [/\bvom\s+(\d[^\n]{3,40}?)\s+bis\s+(?:zum\s+)?(?=\d)/gi, " valid from $1 to "], [/\b(?:richtig(?:e[rn]?)?|korrekte?r?)\s+(?:code\s+)?(?:ist|lautet|heißt|:)\s*/gi, " correct code: "], [/\s(?:und\s+)?nicht\s+(?=[*_`"„]*[A-Z0-9]{5})/g, " not "],
  ],
  fr: [[/(?<![\p{L}])(?:tapez|entrez|saisissez|utilisez|entrer|saisir|taper)\s+(?=[*_`"«]*\s?[A-Z0-9]{5})/giu, " enter "], 
    [/(?:a\s+été|est)\s+(?:\p{L}+\s+et\s+)?remplacé\s+par/giu, " has been replaced by "],
    [/(?:a|ont|est|sont)\s+(?:déjà\s+)?(?:épuisée?s?|désactivée?s?|annulée?s?|été\s+(?:désactivée?s?|annulée?s?|retirée?s?|supprimée?s?)|atteint\s+(?:sa|la|leur)\s+limite)/gi, " has expired "],
    [/(?<![\p{L}])(?:événements?|évènements?|bannières?|maintenance|boutique|saisons?|offres?(?!\s+(?:est\s+)?valable)|packs?)(?![\p{L}])/giu, " event "], [/expirent?\s+bientôt|sur\s+le\s+point\s+d['’]expirer/gi, " expires soon "],
    [/(?<![\p{L}])périodes?\s+(?:d['’]\p{L}+|de\s+\p{L}+)\s*[:：]?/giu, " valid period: "], [/(?<![\p{L}])du\s+(\d[^\n]{3,40}?)\s+au\s+(?=\d)/giu, " from $1 to "], [/(?:valables?|valides?)\s+(?:pendant\s+)?(\d{1,3}|un|deux|trois)\s+(jour|semaine|heure)s?/gi, (_, n, u) => ` valid for ${angkaKata(n)} ${/jour/i.test(u) ? "days" : /sem/i.test(u) ? "weeks" : "hours"} `],
    [/,?\s*\(?\s*heure\s+de\s+paris\s*\)?/gi, " (CET) "], [/(?:avant\s+la\s+fin\s+du|jusqu['’]à\s+la\s+fin\s+du)\s+(?=\d)/gi, " jusqu'au "], [/le\s+(?:bon|vrai)\s+code\s+est|le\s+code\s+correct\s+est/gi, " correct code: "], [/\s(?:et\s+)?non\s+(?:pas\s+)?(?=[*_`"«]*\s?[A-Z0-9]{5})/g, " not "],
  ],
  es: [[/(?<![\p{L}])(?:escribe|introduce|ingresa|usa|utiliza|canjea|escriban|introduzcan|ingresen|introducid|escribid|pon)\s+(?=[*_`"«]*[A-Z0-9]{5})/gu, " enter "], [/(?<![\p{L}])(?:Escribe|Introduce|Ingresa|Usa|Utiliza|Canjea|Introducid)\s+(?=[*_`"«]*[A-Z0-9]{5})/gu, " enter "], [/palabras?\s+(?:clave|secreta|mágica)/giu, " code "], 
    [/(?:ha\s+sido|fue|ha\s+quedado)\s+(?:\p{L}+\s+y\s+)?(?:sustituido|reemplazado|cambiado)\s+por/giu, " has been replaced by "],
    [/(?:se\s+ha\s+agotado|se\s+agotó|está\s+agotado|ha\s+sido\s+(?:desactivado|cancelado|anulado|eliminado|retirado)|ha\s+alcanzado\s+(?:el|su)\s+límite[^\n.]{0,20}|alcanzó\s+(?:el|su)\s+límite[^\n.]{0,20}|fue\s+(?:desactivado|cerrado))/giu, " has expired "],
    [/(?<![\p{L}])(?:eventos?|mantenimiento|tienda|temporadas?|ofertas?(?!\s+válida)|paquetes?|gachapón)(?![\p{L}])/giu, " event "], [/a\s+punto\s+de\s+(?:caducar|expirar|vencer)|(?:caducan?|expiran?|vencen?)\s+(?:muy\s+)?pronto/gi, " expires soon "],
    [/(?<![\p{L}])per[ií]odo\s+de\s+\p{L}+\s*[:：]?/giu, " valid period: "], [/(?<![\p{L}])del\s+(\d[^\n]{3,40}?)\s+al\s+(?=\d)/giu, " from $1 to "], [/válidos?\s+(?:por|durante)\s+(\d{1,3}|una?|dos|tres)\s+(d[ií]a|semana|hora)s?/giu, (_, n, u) => ` valid for ${angkaKata(n)} ${/d/i.test(u[0]) ? "days" : /s/i.test(u[0]) ? "weeks" : "hours"} `],
    [/(?:el|la)\s+(?:código\s+)?correct[oa]\s+es|correct[oa]\s*[:：]/giu, " correct code: "], [/\s(?:y\s+)?no\s+(?=[*_`"«]*[A-Z0-9]{5})/g, " not "], [/,?\s*\(?hora\s+de\s+(?:españa|madrid)\)?/giu, " (CET) "],
  ],
  pt: [[/(?<![\p{L}])(?:[Dd]igitem?|[Ii]nsiram?|[Uu]sem?|[Rr]esgatem?|[Cc]oloquem?)\s+(?=[*_`"]*[A-Z0-9]{5})/gu, " enter "], [/palavras?[- ](?:chave|secreta|mágica)/giu, " code "], 
    [/(?:foi|será)\s+(?:\p{L}+\s+e\s+)?(?:substituído|trocado)\s+por|(?:foi|está)\s+(?:cancelado|invalidado)\s+e\s+substituído\s+por/giu, " has been replaced by "],
    [/(?:foi\s+(?:encerrado|desativado|cancelado|removido|anulado)|está\s+esgotado|esgotou|atingiu\s+o\s+limite(?:\s+de\s+\p{L}+)?)/giu, " has expired "],
    [/(?<![\p{L}])(?:eventos?|manutenção|loja|temporadas?|ofertas?(?!\s+válida)|pacotes?)(?![\p{L}])/giu, " event "], [/(?:expiram?|vencem?)\s+em\s+breve|prestes\s+a\s+(?:expirar|vencer)/gi, " expires soon "],
    [/(?<![\p{L}])per[ií]odo\s+de\s+\p{L}+\s*[:：]?/giu, " valid period: "], [/(?<![\p{L}])de\s+(\d[^\n]{3,40}?)\s+(?:a|até)\s+(?=\d)/giu, " from $1 to "], [/válidos?\s+por\s+(\d{1,3}|uma?|dois|duas|três)\s+(dia|semana|hora)s?/giu, (_, n, u) => ` valid for ${angkaKata(n)} ${/d/i.test(u[0]) ? "days" : /s/i.test(u[0]) ? "weeks" : "hours"} `],
    [/(?:o|a)\s+(?:código\s+)?corret[oa]\s+é|corret[oa]\s*[:：]/giu, " correct code: "], [/\s(?:e\s+)?não\s+(?=[*_`"«]*[A-Z0-9]{5})/g, " not "], [/horário\s+de\s+bras[íi]lia,?\s*(?=(?:UTC|GMT))/gi, ""], [/(?<![\p{L}])à\s+(?=\d{1,2}[:h])/giu, " "],
  ],
  it: [[/(?<![\p{L}])(?:[Ii]nserisci|[Ii]nserite|[Dd]igita(?:te)?|[Uu]sa(?:te)?|[Rr]iscatta(?:te)?)\s+(?=[*_`"«]*[A-Z0-9]{5})/gu, " enter "], 
    [/(?:è\s+stato|viene)\s+(?:\p{L}+\s+e\s+)?sostituito\s+(?:da|con)/giu, " has been replaced by "],
    [/(?:è|sono)\s+(?:stat[oi]\s+)?(?:esaurit[oi]|disattivat[oi]|terminat[oi]|annullat[oi]|rimoss[oi])|ha\s+raggiunto\s+il\s+limite[^\n.]{0,20}/giu, " has expired "],
    [/(?<![\p{L}])(?:eventi?|manutenzione|negozio|stagion[ei]|offert[ae]|pacchett[oi])(?![\p{L}])/giu, " event "], [/scad(?:e|ono)\s+(?:a\s+)?(?:breve|presto)|in\s+scadenza/gi, " expires soon "], [/(?<![\p{L}])periodo\s+di\s+\p{L}+\s*[:：]?/giu, " valid period: "], [/(?<![\p{L}])dal\s+(\d[^\n]{3,40}?)\s+al\s+(?=\d)/giu, " from $1 to "],
    [/fino\s+alle\s+(?:ore\s+)?(\d{1,2}[:.]\d{2})\s*(?:italiane\s+|ora\s+italiana\s+)?del(?:l['’])?\s*(?=\d)/gi, " valid until $1 (CET) "], [/,?\s*\(?ora\s+italiana\)?/gi, " (CET) "], [/(?:il\s+)?codice\s+(?:corretto|giusto)\s+è|corretto\s*[:：]/gi, " correct code: "], [/\s(?:e\s+)?non\s+(?=[*_`"«]*[A-Z0-9]{5})/g, " not "],
  ],
  id: [[/\b(?:[Mm]asuk(?:in|kan)|[Kk]etik(?:in|kan)?|[Pp]ak(?:e|ai)|[Gg]unakan|[Ii]nput)\s+(?=[*_`"]*[A-Z0-9]{5})/g, " enter "], 
    [/(?:diganti|digantikan)\s+(?:dengan|oleh|jadi|menjadi)/giu, " has been replaced by "],
    [/\b(?:kuota(?:nya)?\s+)?(?:sudah|udah|telah)\s+(?:habis|penuh|ditutup|dinonaktifkan)\b/gi, " has expired "],
    [/\b(?:event|acara|banner|toko|maintenance|pemeliharaan|musim|paket|diskon)(?:nya)?\b(?!\s+(?:kode|redeem))/gi, " event "], [/\b(?:segera|sebentar\s+lagi|hampir)\s+(?:berakhir|hangus|expired|kedaluwarsa|kadaluarsa|habis)\b/gi, " expires soon "],
    [/\b(?:berlaku|aktif|valid)\s+(?:selama|untuk|cuma|hanya)\s+(\d{1,3}|satu|dua|tiga|seminggu)\s*(hari|jam|minggu)?/gi, (_, n, u) => (/seminggu/i.test(n) ? " valid for 1 weeks " : ` valid for ${angkaKata(n)} ${SATUAN[(u ?? "hari").toLowerCase()]} `)], [/\b(?:senin|selasa|rabu|kamis|jum['’]?at|sabtu|minggu)\s*,\s*(?=\d)/gi, ""], [/,?\s*\bpada\s+(?=pukul|jam)/gi, " "], [/\b(?:kode\s+)?yang\s+benar\s+(?:adalah|itu|:)/gi, " correct code: "], [/\s(?:dan\s+)?bukan\s+(?=[*_`"]*[A-Z0-9]{5})/g, " not "],
  ],
  vi: [[/(?<![\p{L}])(?:nhập|gõ|dùng)\s+(?=[*_`"]*[A-Z0-9]{5})/gu, " enter "], [/đã\s+(?:hết\s+lượt|bị\s+khóa)/giu, " has expired "], [/(?<![\p{L}])(?:sự\s+kiện|bảo\s+trì|cửa\s+hàng|mùa\s+giải|banner)(?![\p{L}])/giu, " event "], [/sắp\s+hết\s+hạn/giu, " expires soon "], [/(\d{1,2}:\d{2})\s+ngày\s+(?=\d)/giu, "$1 "], [/(?:có\s+)?hiệu\s+lực\s+(?:trong\s+)?(\d{1,3})\s+(ngày|giờ|tuần)/giu, (_, n, u) => ` valid for ${n} ${/ng/i.test(u) ? "days" : /gi/i.test(u) ? "hours" : "weeks"} `]],
  tr: [[/(?<=[A-Z0-9]{5}[^\n.]{0,30})(?:kullanın|girin|kullan|gir)(?![\p{L}])/gu, " (enter) "], [/(?:tükendi|limiti?\s+doldu|devre\s+dışı\s+bırakıldı)/giu, " has expired "], [/(?<![\p{L}])(?:etkinlik|mağaza|bakım|sezon|paket)\p{L}*/giu, " event "], [/yakında\s+(?:sona\s+eri|bit)\p{L}*|bitmek\s+üzere/giu, " expires soon "], [/İlk/g, "ilk"]],
};
const KATA_ANGKA = { ein: 1, eine: 1, einen: 1, einer: 1, un: 1, una: 1, um: 1, uma: 1, uno: 1, satu: 1, zwei: 2, deux: 2, dos: 2, dois: 2, duas: 2, due: 2, dua: 2, drei: 3, trois: 3, tres: 3, "três": 3, tre: 3, tiga: 3, vier: 4, "fünf": 5, sieben: 7 };
const angkaKata = (x) => (/^\d/.test(String(x)) ? Number(x) : KATA_ANGKA[String(x).toLowerCase()] ?? 1);

// [pola, padanan]. Padanan diapit spasi: bahasa tanpa spasi (JP/TH/ZH) menempelkan
// kata ke kode, dan pembaca memakai batas kata.
const KATA = {
  ja: [
    [/(?:シリアル|ギフト|引き?換え?|引換|交換|プレゼント|特典|クーポン|キャンペーン|リワード|報酬|リディーム|プロモ(?:ーション)?)\s?(?:コード|番号)|コード|クーポン/g, " code "],
    [/(?:既に|すでに)?(?:期限切れ|使用できなく|使えなく|無効(?:に|と)?な)[^\n。]{0,10}/g, " has expired "],
    [/(?:有効|使用|利用|入力|引き?換え?|引換|交換|受取|受け取り|受付)?\s?(?:期限|期間|〆切|締切|締め切り)\s*(?:は|[:：])?/g, " valid until: "],
    [/(?:先着|早い者勝ち)(?:で|順で)?\s*([\d,，.]+)\s*(万)?\s*(?:名|人|回|個)?(?:様)?/g, (_, n, m) => ` first ${angka(n) * (m ? 10000 : 1)} players `],
    [/(\d[\d,，.]*)\s*(万)?\s*(?:名様?|人|回)\s*(?:まで|限定|限り)/g, (_, n, m) => ` first ${angka(n) * (m ? 10000 : 1)} players `],
    [/先着順?|早い者勝ち|数量限定|数に限り|なくなり次第/g, " first come "], [/報酬|特典|プレゼント内容/g, " rewards "],
  ],
  ko: [
    [/(?:리딤|교환|쿠폰|선물|기프트|보상|시리얼|히든|이벤트|프로모션)\s?(?:코드|번호)|코드|쿠폰/g, " code "],
    [/(?:이미\s*)?(?:만료(?:되었|됐|된)|사용할 수 없)[^\n.]{0,8}/g, " has expired "],
    [/(?:유효|사용|교환|입력|등록|이용|쿠폰)?\s?(?:기간|기한|마감일?)\s*(?:은|는|[:：])?/g, " valid until: "],
    [/선착순\s*([\d,.]+)\s*(만|천)?\s*(?:명|회|개)?/g, (_, n, m) => ` first ${angka(n) * (m === "만" ? 10000 : m === "천" ? 1000 : 1)} players `],
    [/(?:먼저[^\d\n]{0,14})?(\d[\d,.]*)\s*(만|천)?\s*(?:명|회|개)(?:께|에게|분)?\s*(?:까지만?|한정|께만|에게만)/g, (_, n, m) => ` first ${angka(n) * (m === "만" ? 10000 : m === "천" ? 1000 : 1)} players `],
    [/선착순|한정\s?수량|수량\s?한정|수량이?\s?(?:매우\s?)?제한/g, " first come "], [/보상/g, " rewards "],
  ],
  zh: [
    [/(?:兌換|兑换|禮包|礼包|禮品|礼品|激活|序號|序号|折扣|福利|虛寶|虚宝|通用)(?:序號|序号|代碼|代码|碼|码)|序號|序号|兌換碼|兑换码|代碼|代码/g, " code "],
    [/(?:已經?|已经)?(?:過期|过期|失效)(?!時|时|日)/g, " has expired "],
    [/(?:有效|兌換|兑换|使用|領取|领取)?(?:期限|期間|期间|期至|期|截止(?:時間|时间|日期|日|至)?|至)\s*(?:為|为|[:：])?(?=\s*(?:\d|[A-Z]|即日))/g, " valid until: "],
    [/(?:限量|前|限)\s*([\d,，.]+)\s*(萬|万)?\s*(?:名|位|人|份|次|個|个)/g, (_, n, m) => ` first ${angka(n) * (m ? 10000 : 1)} players `],
    [/先到先得|數量有限|数量有限|限量/g, " first come "], [/獎勵|奖励/g, " rewards "],
  ],
  th: [
    [/(?:(?:รี?ดีม|กิฟต?์?|ไอเทม|ของขวัญ|คูปอง|แลก(?:รางวัล|ของรางวัล|ของ)?|เติม)\s?)?(?:โค้ด|โค๊ด|โคด|รหัส(?:แลก(?:รับ)?(?:ของ)?(?:รางวัล)?|ของขวัญ|คูปอง|กิฟต์)?)(?:แลก(?:รับ)?(?:ของ)?(?:รางวัล)?|ของขวัญ)?|คูปอง/g, " code "],
    [/(?:หมดอายุ|ใช้(?:งาน)?ไม่ได้)(?:ไป)?แล้ว/g, " has expired "],
    [/(?:สามารถ)?(?:ใช้(?:งาน)?ได้|แลก(?:รับ)?ได้|มีผล|มีอายุ)?\s*(?:ตั้งแต่(?:วันที่|วันนี้)?|วันนี้)?\s*(?:จน)?(?:ถึง|ภายใน|หมดเขต|หมดอายุ|สิ้นสุด|ก่อน)(?:วันที่|ใน|วัน)?\s*[:：]?/g, " valid until "],
    [/(?:ระยะเวลา|วันหมดอายุ|กำหนดเวลา)[^\d\n:：]{0,20}[:：]?/g, " valid until: "],
    [/(?:มี(?:จำนวน)?|จำกัด(?:เพียง|จำนวน)?|เพียง|สำหรับ)?\s*([\d,]+)\s*(?:สิทธิ์?|คนแรก|ท่านแรก|ไอดีแรก|รหัสแรก|ครั้งแรก)/g, (_, n) => ` first ${angka(n)} players `],
    [/ใครมาก่อนได้ก่อน|มาก่อนได้ก่อน|จำนวนจำกัด|มีจำนวนจำกัด/g, " first come "], [/ของรางวัล|รางวัล/g, " rewards "],
    [/เวลา\s*(\d{1,2})[.:](\d{2})\s*(?:น\.?)?/g, " $1:$2 "], [/(\d{1,2}:\d{2})\s*น\.?(?![\u0e00-\u0e7f])/g, "$1 "],
  ],
  ru: [
    [/(?:промо-?|подарочн\p{L}*\s+)?код(?:ом|ы|ов|а|у|е)?(?![\p{L}])/giu, " code "],
    [/(?:больше\s+не\s+(?:действ\p{L}+|работа\p{L}+)|ист[её]к(?:ли|ло)?|недействител\p{L}+)/giu, " has expired "],
    [/(?:действ\p{L}+|работа\p{L}+|актив\p{L}+|можно\s+\p{L}+|срок\s+действия\s*[:：]?)?\s*(?:до|по)\s+(?=\d)/giu, " valid until "],
    [/перв\p{L}+\s+([\d\s.,]*\d)\s*(?:игрок\p{L}*|человек|пользовател\p{L}*|активаци\p{L}*)/giu, (_, n) => ` first ${angka(n)} players `],
    [/количество\s+ограничен\p{L}*|ограниченн\p{L}+\s+количеств\p{L}+/giu, " first come "], [/наград\p{L}*/giu, " rewards "], [/(?:по\s+)?(?:мск|московск\p{L}+(?:\s+времен\p{L}+)?)\s*[,/]?\s*(?=\(?(?:UTC|GMT))/giu, ""], [/(?:по\s+)?(?:мск|московск\p{L}+(?:\s+времен\p{L}+)?)/giu, " (UTC+3) "],
  ],
  de: [
    [/\b(?:einlöse|einloese|gutschein|geschenk|aktions|austausch|tausch|bonus|promo|gift|redeem|umtausch)-?\s?codes?\b|\bgutschein(?:e|s)?\b/gi, " code "],
    [/\b(?:ist|sind|wurde)\s+(?:leider\s+|bereits\s+|nun\s+|jetzt\s+)?(?:abgelaufen|ungültig|nicht\s+mehr\s+(?:gültig|einlösbar|verfügbar))\b/gi, " has expired "],
    [/\b(?:gültig(?:keit)?(?:szeitraum)?|einlösbar|verfügbar|aktiv|einlösezeitraum|ablaufdatum|läuft\s+ab|ablauf)\s*(?:noch\s+)?[:：]?\s*(?:ist\s+|am\s+)?(?:bis(?:\s+(?:zum|einschließlich))?|am)?(?=[\s:]*\d|\s*$)/gim, " valid until "],
    [/\bbis\s+(?:zum\s+|einschließlich\s+)?(?=\d)/gi, " until "], [/\bläuft\s+am\s+(?=\d)/gi, " expires on "],
    [/\b(?:die\s+|für\s+die\s+|nur\s+die\s+)?ersten\s+([\d.\s]*\d)\s*(?:spieler\w*|nutzer\w*|einlösungen|personen|rover|user)?/gi, (_, n) => ` first ${angka(n)} players `],
    [/\bkontingent[^\d\n]{0,20}([\d.]*\d)\s*(?:einlösungen|stück|codes?)?/gi, (_, n) => ` first ${angka(n)} players `],
    [/\b(?:auf|maximal|limitiert\s+auf|begrenzt\s+auf)\s+([\d.]*\d)\s+(?:einlösungen|verwendungen|nutzungen)\b/gi, (_, n) => ` first ${angka(n)} players `],
    [/\bsolange\s+(?:der\s+)?vorrat\s+reicht|wer\s+zuerst\s+kommt[^\n.]*|begrenzte[rn]?\s+(?:anzahl|stückzahl|menge|verfügbarkeit)|(?:anzahl|menge)\s+(?:ist\s+)?begrenzt/gi, " first come "], [/\bbelohnung(?:en)?\b/gi, " rewards "], [/(\d{1,2}:\d{2})\s*uhr\b/gi, "$1"], [/(\d{1,2})\s*uhr\b/gi, "$1:00"], [/\bMESZ\b/g, "CEST"], [/\bMEZ\b/g, "CET"], [/\bum\s+(?=\d{1,2}:\d{2})/gi, ""],
  ],
  fr: [
    [/\bcodes?\s+(?:d['’]échange|de\s+rédemption|cadeaux?|promo(?:tionnels?)?|d['’]activation|de\s+récompense|bonus)\b|\bcodes?\b/gi, " code "],
    [/\b(?:a|ont|est|sont)\s+(?:déjà\s+|désormais\s+|maintenant\s+)?(?:expirés?|expirées?|invalides?|plus\s+valables?|plus\s+valides?)(?![\p{L}])/giu, " has expired "], [/\bn['’](?:est|sont)\s+plus\s+(?:valables?|valides?|utilisables?|disponibles?)/gi, " has expired "],
    [/(?<![\p{L}])(?:valables?|valides?|utilisables?|disponibles?|validité|actifs?)?\s*[:：]?\s*(?:du\s+(?=\d[^\n]{3,30}\sau\s)|jusqu['’]?\s?(?:au|à|en)\s+(?=\d|\p{L}+\s+\d)|expirent?\s+le\s+|avant\s+le\s+(?=\d)|date\s+d['’]expiration\s*[:：]?\s*(?:le\s+)?|date\s+limite\s*[:：]?\s*(?:le\s+)?)/giu, (u) => (/v[aá]lid|dispon|a[ct]tiv|canje|resgat|riscatt|vigen|expir|vence|caduc|scad|utilis|data|date|fecha|dal\s/i.test(u) ? " valid until " : " until ")],
    [/(\d{1,2})\s?h\s?(\d{2})\b/gi, "$1:$2"], [/(?<=\d{4}|\d\s)\s*[àa]\s+(\d{1,2}:\d{2})/gi, " $1"], [/\b(\d{1,2})\s?h\b(?!\s*(?:de|d['’]))/gi, "$1:00"],
    [/(?<![\p{L}])(?:aux?|les?|pour\s+les|limité\s+aux)\s+([\d\s.]*\d)\s+premi(?:er|ère)s?(?:\s+\p{L}+)?/giu, (_, n) => ` first ${angka(n)} players `], [/(?<![\p{L}])premi(?:er|ère)s\s+([\d\s.]*\d)\s+\p{L}+/giu, (_, n) => ` first ${angka(n)} players `],
    [/(?<![\p{L}])(?:aux|les)\s+([\d\s.]*\d)\s+\p{L}+\s+les\s+plus\s+rapides/giu, (_, n) => ` first ${angka(n)} players `],
    [/\b(?:limité\s+à|maximum)\s+([\d\s.]*\d)\s+utilisations/gi, (_, n) => ` first ${angka(n)} players `],
    [/stocks?\s+limités?|premi(?:er|ère)s?\s+arrivée?s?[^\n.]*|quantité\s+limitée|dans\s+la\s+limite\s+des\s+stocks[^\n.]*|en\s+nombre\s+limité/gi, " first come "], [/\brécompenses?\b/gi, " rewards "],
  ],
  es: [
    [/(?<![\p{L}])(?:códigos?|codigos?|cup(?:ón|on|ones))(?:\s+(?:de\s+(?:canje|regalo|intercambio|cambio|recompensa|redención|cupón)|promocional(?:es)?))?(?![\p{L}])/giu, " code "],
    [/(?<![\p{L}])(?:ya\s+)?(?:ha|han|está|están)\s+(?:ya\s+)?(?:expirados?|caducados?|vencidos?)(?![\p{L}])|ya\s+no\s+(?:es|son|está|están|funciona[n]?)\s*(?:válidos?|disponibles?|activos?)?/giu, " has expired "],
    [/(?<![\p{L}])(?:válidos?|validos?|disponibles?|activos?|canjeables?|validez|vigencia|vigentes?)?\s*[:：]?\s*(?:hasta\s+(?:el\s+|las\s+(?=\d)|la\s+)?(?:día\s+)?|(?:expiran?|vencen?|caducan?)\s+(?:el\s+)?(?=\d)|fecha\s+(?:límite|de\s+(?:caducidad|vencimiento|expiración))\s*[:：]?\s*(?:el\s+)?|antes\s+del\s+(?=\d)|del\s+(?=\d[^\n]{3,40}\sal\s))/giu, (u) => (/v[aá]lid|dispon|a[ct]tiv|canje|resgat|riscatt|vigen|expir|vence|caduc|scad|utilis|data|date|fecha|dal\s/i.test(u) ? " valid until " : " until ")],
    [/(?<![\p{L}])a\s+las?\s+(?=\d)/giu, " "], [/(\d{1,2}:\d{2})\s*h(?:oras|rs?)?\b/gi, "$1"],
    [/(?<![\p{L}])(?:los\s+|a\s+los\s+|para\s+los\s+|solo\s+los\s+)?primer[oa]s\s+([\d.,\s]*\d)(?:\s+\p{L}+)?/giu, (_, n) => ` first ${angka(n)} players `], [/(?<![\p{L}])([\d.,]*\d)\s+primer[oa]s(?:\s+\p{L}+)?/giu, (_, n) => ` first ${angka(n)} players `], [/(?:limitado\s+a|máximo(?:\s+de)?)\s+([\d.,]*\d)\s+(?:usos|canjes)/gi, (_, n) => ` first ${angka(n)} players `],
    [/existencias\s+limitadas|cupos?\s+limitados?|por\s+orden\s+de\s+llegada|cantidad(?:es)?\s+limitadas?|hasta\s+agotar[^\n.]*|unidades\s+limitadas/gi, " first come "], [/\brecompensas?\b/gi, " rewards "],
  ],
  pt: [
    [/(?<![\p{L}])(?:códigos?|codigos?|cupo(?:m|ns))(?:\s+(?:de\s+(?:resgate|presente|troca|recompensa|brinde)|promociona(?:l|is)))?(?![\p{L}])/giu, " code "],
    [/(?<![\p{L}])(?:já\s+)?(?:expirou|expiraram|venceu|venceram|está\s+expirado|estão\s+expirados)(?![\p{L}])|não\s+(?:é|são|está|estão)\s+mais\s+(?:válidos?|disponíve(?:l|is)|ativos?)/giu, " has expired "],
    [/(?<![\p{L}])(?:válidos?|validos?|disponíve(?:l|is)|ativos?|validade|resgatáve(?:l|is))?\s*[:：]?\s*(?:até\s+(?:o\s+dia\s+|às?\s+(?=\d)|o\s+|dia\s+)?|(?:expiram?|vencem?)\s+(?:em\s+|no\s+dia\s+|dia\s+)?(?=\d)|data\s+(?:limite|de\s+(?:validade|expiração|vencimento))\s*[:：]?\s*|antes\s+de\s+(?=\d)|de\s+(?=\d[^\n]{3,40}\sa\s+\d))/giu, (u) => (/v[aá]lid|dispon|a[ct]tiv|canje|resgat|riscatt|vigen|expir|vence|caduc|scad|utilis|data|date|fecha|dal\s/i.test(u) ? " valid until " : " until ")],
    [/(?<![\p{L}])às?\s+(?=\d)/giu, " "], [/(\d{1,2})h(\d{2})(?:min)?\b/gi, "$1:$2"], [/\b(\d{1,2})h\b/gi, "$1:00"], [/\((?:horário\s+de\s+)?bras[íi]lia\)|horário\s+de\s+bras[íi]lia|\bBRT\b/gi, " (UTC-3) "],
    [/(?<![\p{L}])(?:os\s+|aos\s+|para\s+os\s+|apenas\s+os\s+)?primeir[oa]s\s+([\d.,\s]*\d)(?:\s+\p{L}+)?/giu, (_, n) => ` first ${angka(n)} players `], [/(?<![\p{L}])([\d.,]*\d)\s+primeir[oa]s(?:\s+\p{L}+)?/giu, (_, n) => ` first ${angka(n)} players `], [/(?:limitado\s+a|máximo(?:\s+de)?)\s+([\d.,]*\d)\s+(?:usos|resgates)/gi, (_, n) => ` first ${angka(n)} players `],
    [/estoque\s+limitado|vagas\s+limitadas|por\s+ordem\s+de\s+chegada|quantidade(?:s)?\s+limitadas?|enquanto\s+dura[^\n.]*/gi, " first come "], [/\brecompensas?\b/gi, " rewards "],
  ],
  it: [
    [/(?<![\p{L}])codic[ei](?:\s+(?:di\s+(?:riscatto|scambio)|regalo|promozional[ei]|bonus))?(?![\p{L}])|\bcoupon\b/giu, " code "],
    [/(?<![\p{L}])(?:è|sono)\s+(?:già\s+|ormai\s+)?(?:scadut[oi]|non\s+più\s+valid[oi])|non\s+(?:è|sono)\s+più\s+(?:valid[oi]|disponibil[ei]|attiv[oi])/giu, " has expired "],
    [/(?<![\p{L}])(?:valid[oi]|disponibil[ei]|attiv[oi]|validità|riscattabil[ei])?\s*[:：]?\s*(?:fino\s+(?:al(?:le|l['’])?|a)\s+|(?:scade|scadono|scadenza)\s*[:：]?\s*(?:il\s+)?(?=\d)|entro\s+(?:il\s+)?(?=\d)|dal\s+(?=\d[^\n]{3,40}\sal\s))/giu, (u) => (/v[aá]lid|dispon|a[ct]tiv|canje|resgat|riscatt|vigen|expir|vence|caduc|scad|utilis|data|date|fecha|dal\s/i.test(u) ? " valid until " : " until ")],
    [/(?<![\p{L}])(?:alle(?:\s+ore)?|ore)\s+(?=\d)/giu, " "], [/(\d{1,2})\.(\d{2})(?=\s*(?:\(|utc|cet|$))/gi, "$1:$2"],
    [/(?<![\p{L}])(?:i\s+|ai\s+|per\s+i\s+|solo\s+i\s+)?prim[ie]\s+([\d.\s]*\d)(?:\s+\p{L}+)?/giu, (_, n) => ` first ${angka(n)} players `], [/quantità\s+limitat[ae]|fino\s+a\s+esaurimento[^\n.]*/gi, " first come "], [/\b(?:ricompens[ae]|prem(?:io|i))\b/gi, " rewards "],
  ],
  id: [
    [/\b(?:kode|kupon)(?:nya)?(?:\s+(?:redeem|penukaran|tukar|hadiah|kupon|promo|gift|rahasia|spesial|baru))?(?:nya)?\b/gi, " code "],
    [/\b(?:sudah|telah|udah)\s+(?:tidak\s+(?:berlaku|aktif|bisa\s+(?:dipakai|digunakan))|kedaluwarsa|kadaluarsa|kadaluwarsa|expired|hangus|mati)\b|\btidak\s+(?:lagi\s+berlaku|berlaku\s+lagi|bisa\s+dipakai\s+lagi)\b/gi, " has expired "],
    [/\b(?:(?:masih\s+)?(?:berlaku|aktif|valid|bisa\s+(?:ditukar|dipakai|digunakan)|tersedia)(?:nya)?(?:\s+mulai[^\n]{0,30}?)?\s*(?:sampai(?:\s+dengan)?|hingga|s\/?d\.?|s\.d\.?)|masa\s+berlaku(?:nya)?\s*[:：]?(?:\s*(?:sampai|hingga))?|batas(?:\s+(?:waktu|penukaran|akhir))+\s*[:：]?|(?:kedaluwarsa|kadaluarsa|kadaluwarsa|expired|hangus|berakhir)\s*(?:pada|tanggal|tgl|di|[:：])?(?=\s*(?:tanggal\s+|tgl\s+)?\d)|(?:sampai|hingga|sebelum)(?=\s+(?:tanggal\s+|tgl\s+)?\d))\s*(?:tanggal|tgl)?/gi, " valid until "],
    [/\b(?:pukul|jam)\s+(\d{1,2})[.:](\d{2})/gi, " $1:$2 "],
    [/\b(?:untuk\s+|khusus\s+|hanya\s+)?([\d.]*\d)\s+(?:orang|pemain|player|user|pengguna|penukar|akun|klaim|penukaran)\s+(?:pertama|tercepat)\b/gi, (_, n) => ` first ${angka(n)} players `], [/\bkuota(?:nya)?\s*(?:hanya|cuma|terbatas|[:：])?\s*([\d.]*\d)\b/gi, (_, n) => ` first ${angka(n)} players `], [/\bterbatas\s+(?:hanya\s+)?(?:untuk\s+)?([\d.]*\d)\s+\w+/gi, (_, n) => ` first ${angka(n)} players `],
    [/\b(?:kuota|jumlah(?:nya)?|persediaan)\s+(?:sangat\s+)?terbatas|siapa\s+cepat[^\n.!]*|rebutan\b/gi, " first come "],
    [/\b(?:hadiah|isi|bonus)(?:nya)?\s*[:：]/gi, " rewards: "], [/\b(?:pakai|gunakan|masukkan|masukin|tukar(?:kan)?|klaim)\s+(?=code\b)/gi, " use "], [/\b(?:dan\s+)?(?:dapatkan|dapetin|dapat)\b/gi, " get "], [/\b(?:untuk|buat)\b/gi, " for "],
  ],
  vi: [
    [/(?<![\p{L}])(?:mã\s+(?:quà\s+tặng|đổi\s+(?:thưởng|quà)|code|giftcode|khuyến\s+mãi|coupon)|gift\s?codes?|mã)(?![\p{L}])/giu, " code "],
    [/(?<![\p{L}])đã\s+(?:hết\s+(?:hạn|hiệu\s+lực)|bị\s+vô\s+hiệu)/giu, " has expired "],
    [/(?<![\p{L}])(?:(?:có\s+)?hiệu\s+lực|hạn(?:\s+sử\s+dụng|\s+dùng|\s+chót|\s+nhập)?|thời\s+hạn|sử\s+dụng)?\s*[:：]?\s*(?:(?:cho\s+)?đến(?:\s+hết)?|hết\s+hạn(?:\s+vào)?|trước)\s*(?:lúc\s+)?(?:ngày\s+)?(?=[\s\d])/giu, " valid until "], [/(?<![\p{L}])(?:hạn\s+sử\s+dụng|hạn\s+dùng|thời\s+hạn)\s*[:：]/giu, " valid until: "],
    [/(?:ngày\s+)?(\d{1,2})\s+tháng\s+(\d{1,2})(?:\s+năm\s+(\d{4}))?/giu, (_, h, b, y) => (y ? ` ${y}/${Number(b)}/${Number(h)} ` : ` ${EN_BULAN[b - 1] ?? ""} ${Number(h)} `)], [/(\d{1,2})\s?(?:h|giờ)\s?(\d{2})?(?![\p{L}])/giu, (_, j, m) => ` ${j}:${m ?? "00"} `],
    [/([\d.,]*\d)\s+(?:người(?:\s+chơi)?|lượt(?:\s+nhập)?|bạn|tài\s+khoản)\s+(?:đầu\s+tiên|nhanh\s+nhất)/giu, (_, n) => ` first ${angka(n)} players `], [/số\s+lượng\s+có\s+hạn|giới\s+hạn\s+số\s+lượng/giu, " first come "], [/phần\s+thưởng/giu, " rewards "],
  ],
  tr: [
    [/(?<![\p{L}])(?:(?:hediye|kupon|promosyon|kullanım|ödül|bozdurma)\s+)?kod(?:unu|ları|lar|unuz|u|un)?(?![\p{L}])/giu, " code "],
    [/(?:süresi\s+(?:doldu|dolmuştur|geçti|geçmiştir)|artık\s+(?:geçerli\s+değil|çalışmıyor|geçersiz))/giu, " has expired "],
    [/(?<![\p{L}])(?:son\s+(?:kullanma|kullanım)(?:\s+tarihi)?|geçerlilik(?:\s+(?:süresi|tarihi))?|son\s+tarih)\s*[:：]?/giu, " valid until: "],
    [/(?<![\p{L}])ilk\s+([\d.]*\d)\s*(?:oyuncu|kişi|kullanıcı|kullanım)?\p{L}*/giu, (_, n) => ` first ${angka(n)} players `], [/sınırlı\s+sayıda|stok(?:lar|larla|lar\p{L}*)?\s+sınırlı\p{L}*|(?:kontenjan|adet|miktar)\s+sınırlı\p{L}*/giu, " first come "], [/ödül(?:ler|leri|ü)?/giu, " rewards "], [/(?<![\p{L}])saat\s+(?=\d)/giu, " "],
  ],
};
/** "5.000" / "5 000" / "5,000" → 5000. */
export const angka = (n) => Number(String(n).replace(/[^\d]/g, "")) || 0;

// Penanda "sampai" yang berdiri DI BELAKANG tanggal.
const BELAKANG = { ja: "(?:の)?(?:\\s*23:59)?\\s*(?:まで|迄|[にで]\\s*(?:受付|配布|使用|交換|利用)?(?:を)?\\s*(?:終了|締め?切|失効))", ko: "\\s*(?:까지|에\\s*(?:만료|종료|마감))", zh: "\\s*(?:前(?!瞻|往)|止|截止|為止|为止|之前|失效|到期|過期|过期|結束|结束)", tr: "\\s*(?:['’]?(?:e|a|ye|ya)\\s+kadar|tarihine\\s+kadar|kadar)" };
/** Zona bawaan bila pengumumannya tak menulis zona: waktu setempat bahasa itu. */
export const ZONA_BAHASA = { ja: 9, ko: 9, th: 7, zh: 8, id: 7 };

const NAMA_HARI = {
  de: "montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonnabend|sonntag", fr: "lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche",
  es: "lunes|martes|miércoles|miercoles|jueves|viernes|sábado|sabado|domingo", pt: "segunda(?:-feira)?|terça(?:-feira)?|quarta(?:-feira)?|quinta(?:-feira)?|sexta(?:-feira)?|sábado|sabado|domingo",
  it: "lunedì|martedì|mercoledì|giovedì|venerdì|sabato|domenica", id: "senin|selasa|rabu|kamis|jum['’]?at|sabtu|minggu|ahad",
  vi: "thứ\\s+(?:hai|ba|tư|năm|sáu|bảy)|chủ\\s+nhật", tr: "pazartesi|salı|çarşamba|perşembe|cumartesi|cuma|pazar", ru: "понедельник|вторник|сред[ау]|четверг|пятниц[ау]|суббот[ау]|воскресенье",
  th: "วัน(?:จันทร์|อังคาร|พุธ|พฤหัสบดี|พฤหัส|ศุกร์|เสาร์|อาทิตย์)",
};
// Lama waktu: "in fünf Tagen", "durante 7 días", "selama 3 hari", "в течение 48 часов".
const SATUAN_WAKTU = {
  de: ["tage?n?", "stunden?", "wochen?"], fr: ["jours?", "heures?", "semaines?"], es: ["d[ií]as?", "horas?", "semanas?"], pt: ["dias?", "horas?", "semanas?"], it: ["giorn[oi]", "or[ae]", "settiman[ae]"],
  id: ["hari", "jam", "minggu"], vi: ["ngày", "giờ|tiếng", "tuần"], tr: ["gün\\p{L}*", "saat\\p{L}*", "hafta\\p{L}*"], ru: ["дн\\p{L}+|день|сут\\p{L}+", "час\\p{L}*", "недел\\p{L}*"],
};
const DEPAN_WAKTU = {
  de: "(?:noch|nur|für|in|innerhalb\\s+von|binnen)", fr: "(?:pendant|dans|durant|sous|seulement|valables?|valides?)", es: "(?:durante|en|por|solo|dentro\\s+de|en\\s+un\\s+plazo\\s+de)", pt: "(?:durante|em|por|só|apenas|dentro\\s+de)", it: "(?:per|entro|in|tra|fra|solo)",
  id: "(?:selama|dalam(?:\\s+waktu)?|cuma|hanya|untuk|aktif|berlaku)", vi: "(?:trong(?:\\s+vòng)?|chỉ)", tr: "(?:sadece|yalnızca|tam)?", ru: "(?:в\\s+течение|через|только|ещ[её]|за)",
};
const ANGKA_LAIN = { fünf: 5, sechs: 6, sieben: 7, acht: 8, zehn: 10, vierzehn: 14, quatre: 4, cinq: 5, six: 6, sept: 7, dix: 10, quatorze: 14, cuatro: 4, cinco: 5, seis: 6, siete: 7, diez: 10, quatro: 4, sete: 7, dez: 10, quattro: 4, cinque: 5, sette: 7, dieci: 10, empat: 4, lima: 5, enam: 6, tujuh: 7, sepuluh: 10, hai: 2, ba: 3, bốn: 4, năm: 5, bảy: 7, iki: 2, üç: 3, dört: 4, beş: 5, yedi: 7, два: 2, две: 2, три: 3, четыре: 4, пять: 5, семь: 7, двух: 2, трёх: 3, трех: 3, семи: 7, пяти: 5, zwei: 2, drei: 3, vier: 4, deux: 2, trois: 3, dos: 2, tres: 3, dois: 2, duas: 2, três: 3, due: 2, tre: 3, dua: 2, tiga: 3 };
function durasi(s, bahasa) {
  const satuan = SATUAN_WAKTU[bahasa];
  if (!satuan) return s;
  const n = `(\\d{1,3}|${Object.keys(ANGKA_LAIN).join("|")})`;
  ["days", "hours", "weeks"].forEach((en, i) => {
    s = s.replace(new RegExp(`(?<![\\p{L}\\d])${DEPAN_WAKTU[bahasa]}\\s*(?:(?:los|las|les|die|den|os|as|i|le|próxim[oa]s|prochain(?:e)?s|nächsten|prossim[ie]|ke)\\s+){0,2}(?<![\\p{L}\\d])${n}\\s*(?:${satuan[i]})(?![\\p{L}])(?:\\s*(?:lang|ke\\s+depan|lagi|boyunca|içinde))?`, "giu"), (u, x) => ` valid for ${/^\d/.test(x) ? x : ANGKA_LAIN[x.toLowerCase()]} ${en} `);
  });
  return s;
}
// Kata kerja "berakhir pada": "O prazo se encerra em 29/12", "Schluss ist spätestens am …".
const BERAKHIR = {
  de: /\b(?:endet|laufen|schluss\s+ist)\s+(?:spätestens\s+)?(?:am\s+)?(?=\d)/gi, fr: /(?:(?:fin|clôture)\s+d(?:e\s+l)?'(?:enregistrement|échange|utilisation)\s*[:：]?|s'arrête|prend\s+fin|se\s+termine|tient\s+jusqu'au)\s+(?:le\s+)?(?=\d)/gi,
  es: /(?:termina|finaliza|acaba)n?\s+el\s+(?=\d)/gi, pt: /(?:(?:o\s+)?prazo\s+)?(?:se\s+encerra|encerra(?:-se)?|termina|acaba)\s+(?:em|no\s+dia|dia)\s+(?=\d)/gi, it: /(?:termina|finisce)\s+il\s+(?=\d)/gi,
  id: /\b(?:batas\s+akhir(?:nya)?|ditutup|tutup|s\/d)\s*(?:tanggal|tgl|pada|[:：])?\s*(?=\d)/gi, vi: /(?:kết\s+thúc|đến)\s+(?:vào\s+)?(?:ngày\s+)?(?=\d)/giu, ru: /(?:заканчива|заверша)\p{L}*\s+(?=\d)/giu,
  th: /(?:ปิดรับ|เวลา(?:แลกรับ|ใช้งาน|แลก)|ช่วงเวลา(?:แลก(?:รับ)?|ใช้งาน)?)/g, ja: /しめきり/g, ko: /(?<=\d[^\n]{0,12})이\s?지나면/g,
};
// "kodenya ADALAH X" → "code: X".
const ADALAH = { de: "ist|lautet|heißt|wäre", fr: "est|sera", es: "es|será", pt: "é|será", it: "è|sarà", id: "adalah|ialah|yaitu|yakni|itu|nya", vi: "là", ru: "это|—|–" };

function barisInggris(baris, bahasa) {
  let s = baris.replace(/[’ʼ]/g, "'");
  if (NAMA_HARI[bahasa]) {
    s = s.replace(new RegExp(`${bahasa === "th" ? "" : "(?<![\\p{L}])"}(?:${NAMA_HARI[bahasa]})(?:ที่)?\\s*,?\\s*(?:den\\s+|le\\s+|el\\s+|dia\\s+|d[ií]a\\s+|ngày\\s+)?(?=\\d{1,2}(?![\\d:h]))`, "giu"), "");
    if (bahasa === "tr") s = s.replace(new RegExp(`(\\d{4}|\\d\\s+\\p{L}+)\\s+(?:${NAMA_HARI.tr})(?![\\p{L}])(?:\\s+günü)?`, "giu"), "$1");
  }
  if (bahasa === "ru") s = s.replace(/(\d{4})\s*(?:г\.|года?)(?!\p{L})/giu, "$1");
  if (bahasa === "de") s = s.replace(/\bläuft\s+(in\s+[^\n.]{3,20}?)\s+ab\b/gi, "$1 ").replace(/\b(ist|sind|wurde)\b(?=[^\n!?]{1,30}\babgelaufen\b)[^\n!?]{1,30}\babgelaufen\b/gi, " has expired ");
  // Aksara tanpa spasi menempel ke kode ("코드는 ARONAPLZ2027입니다", "コードWINTER26を").
  if (/^(?:ja|ko|zh|th)$/.test(bahasa)) s = s.replace(/([A-Za-z0-9_!]{4,})(?=[\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7af\u0e00-\u0e7f])/g, "$1 ").replace(/([\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7af\u0e00-\u0e7f])(?=[A-Z][A-Za-z0-9_]{4,})/g, "$1 ");
  // "sampai 31 Des termasuk (waktu Paris)": kata di antara tanggal dan zonanya.
  s = s.replace(/\s*\(?(?:inclus(?:e|ive)?|einschließlich|incluido|incluso|inclusive|включительно|ちょうど|頃|termasuk)\)?(?=[\s(,]|$)(?:,\s*)?/giu, (u, i) => (/\d|\p{L}/u.test(s.slice(Math.max(0, i - 12), i)) ? " " : u));
  if (bahasa === "id") s = s.replace(/(?<![\d.])(\d{1,2})\.(\d{2})(?=\s*(?:WIB|WITA|WIT|\()|\s*$)/g, "$1:$2").replace(/\b(?:jam|pukul)\s+(\d{1,2})\s+(pagi|siang|sore|malam)\b/gi, (_, j, w) => ` ${/malam/i.test(w) && Number(j) === 12 ? "23:59" : `${/sore|malam/i.test(w) || (/siang/i.test(w) && Number(j) < 6) ? Number(j) + 12 : Number(j)}:00`} `);
  if (bahasa === "vi") s = s.replace(/giờ\s+việt\s+nam/giu, "times UTC+7");
  if (bahasa === "tr") s = s.replace(/(:\d{2})'(?:n?[ae]|y[ae])\s*(?=\()/gi, "$1 ");
  if (bahasa === "es") s = s.replace(/(\d{1,2}:\d{2})\s*h?(?:oras|rs)?\.?\s+del?\s+(?=\d{1,2}\s+de\s)/gi, "$1 ");
  if (bahasa === "ko") s = s.replace(/(?:밤|저녁)\s*(\d{1,2})\s*시/g, (_, j) => `오후 ${j}시`).replace(/아침\s*(?=\d)/g, "오전 ");
  if (BERAKHIR[bahasa]) s = s.replace(BERAKHIR[bahasa], bahasa === "ko" ? " 까지 " : bahasa === "th" ? " valid until: " : bahasa === "ja" ? "締切" : (u) => (/prazo|schluss|laufen|batas|s\/d|fin\s+d|clôture/i.test(u) ? " valid until " : " until "));
  s = durasi(s, bahasa);
  if (bahasa === "ja" || bahasa === "ko" || bahasa === "zh") s = tanggalTimur(s);
  for (const [rx, ganti] of BUKAN[bahasa] ?? []) s = s.replace(rx, ganti);
  for (const [rx, ganti] of AWAL_KATA[bahasa] ?? []) s = s.replace(rx, ganti);
  // Penanda "sampai" diikuti angka tanggal ("bis zum 7. Dezember") → nama bulan baru
  // dibakukan sesudahnya; bahasa dengan penanda di belakang tanggal → sebaliknya.
  const dulu = BELAKANG[bahasa] || bahasa === "th";
  if (dulu && BULAN[bahasa]) s = tanggalNama(s, bahasa);
  if (BELAKANG[bahasa]) s = balik(s, BELAKANG[bahasa]);
  for (const [rx, ganti] of KATA[bahasa] ?? []) s = s.replace(rx, ganti);
  if (!dulu && BULAN[bahasa]) s = tanggalNama(s, bahasa);
  if (bahasa !== "ja" && bahasa !== "ko" && bahasa !== "zh") s = tanggalHariDulu(s, bahasa);
  if (BELAKANG[bahasa]) s = balik(s, BELAKANG[bahasa]);
  if (bahasa === "ko") s = s.replace(/(\bcodes?)\s*(?:는|은|이|가)\s+(?=[*_`"']*[A-Za-z0-9]{4})/g, "$1: ");
  if (bahasa === "ja") s = s.replace(/(\bcodes?)\s*(?:は|が)\s*(?=[*_`"']*\s?[A-Za-z0-9]{4})/g, "$1: ");
  if (bahasa === "zh") s = s.replace(/(\bcodes?)\s*(?:是|為|为)\s*(?=[*_`"']*\s?[A-Za-z0-9]{4})/g, "$1: ");
  if (ADALAH[bahasa]) s = s.replace(new RegExp(`(\\bcodes?)\\s+(?:${ADALAH[bahasa]})(?:\\s*[:：])?\\s+(?=[*_\`"']*[A-Za-z0-9]*[A-Z0-9]{3})`, "gu"), "$1: ");
  return s;
}

/**
 * Pengumuman berbahasa lain → label, tanggal, masa berlaku & kuota berpadanan Inggris.
 * Teks Inggris dikembalikan apa adanya (hanya huruf hiasnya dinormalkan).
 */
export function keInggris(teks, bahasa) {
  let s = hurufBiasa(teks);
  if (!bahasa || bahasa === "en") return s;
  // Tautan & sebutan disimpan dulu supaya kata di dalamnya tak ikut diterjemahkan.
  const simpan = [];
  s = s.replace(/https?:\/\/\S+|<[^>\n]{1,120}>/g, (u) => `\uE000${simpan.push(u) - 1}\uE001`);
  s = s.replace(/[「『【〔《«„]/g, ' "').replace(/[」』】〕》»]/g, '" ');
  // Baris demi baris: pola yang dimulai spasi opsional tak boleh menelan ganti baris.
  s = s.split("\n").map((x) => barisInggris(x, bahasa)).join("\n");
  s = s.replace(/[：﹕]/g, ": ").replace(/(?:(?:valid )?until:?\s*){2,}/gi, "valid until ").replace(/[ \t]{2,}/g, " ");
  return s.replace(/\uE000(\d+)\uE001/g, (_, i) => ` ${simpan[i]} `).replace(/[ \t]+\n/g, "\n");
}
