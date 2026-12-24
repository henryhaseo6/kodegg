// Cara redeem kode per-game. Metode tiap game BEDA — data ini diverifikasi dari
// halaman resmi + guide tepercaya (pockettactics, prydwen, game8, fandom), bukan
// karangan. Dipakai oleh halaman /game/[game] untuk section "Cara redeem" +
// HowTo JSON-LD. Game baru yang belum terdaftar pakai FALLBACK (langkah umum
// yang jujur, ditandai `generic`), jadi worker auto-generate tetap aman.
//
// Struktur tiap entri:
//   web      : URL halaman redeem resmi, atau null (in-game only)
//   isi      : true = halaman itu mengisi kolom kodenya sendiri dari ?code= (dicoba di browser 22 Des 2026)
//   account  : nama akun untuk login di web ("HoYoverse"/"Bluepoch"/dst)
//   req      : {id,en} syarat sebelum kode bisa dipakai, atau null
//   note     : {id,en} catatan penting (iOS/case-sensitive), atau null
//   ingame   : {id:[...],en:[...]} langkah redeem DI DALAM game (selalu ada)

export const REDEEM = {
  gi: {
    web: "https://genshin.hoyoverse.com/en/gift",
    isi: true,
    account: "HoYoverse",
    req: { id: "Adventure Rank 10 ke atas", en: "Adventure Rank 10 or higher" },
    note: {
      id: "Redeem lewat dalam game tidak tersedia di iOS — pakai halaman web.",
      en: "In-game redeem isn't available on iOS — use the web page.",
    },
    ingame: {
      id: [
        "Buka Menu Paimon di dalam game",
        "Masuk ke Settings → Account",
        "Ketuk Redeem Code",
        "Tempel kode, lalu tekan Exchange",
      ],
      en: [
        "Open the Paimon Menu in-game",
        "Go to Settings → Account",
        "Tap Redeem Code",
        "Paste the code, then press Exchange",
      ],
    },
  },

  hsr: {
    web: "https://hsr.hoyoverse.com/gift",
    isi: true,
    account: "HoYoverse",
    req: {
      id: "Fitur Mail sudah terbuka (selesaikan misi awal “A Moment of Peace”)",
      en: "Mail feature unlocked (finish the early mission “A Moment of Peace”)",
    },
    note: {
      id: "Redeem lewat dalam game tidak tersedia di iOS — pakai halaman web.",
      en: "In-game redeem isn't available on iOS — use the web page.",
    },
    ingame: {
      id: [
        "Buka Menu (ikon telepon)",
        "Ketuk Profile Settings (ikon •••)",
        "Pilih Redemption Code",
        "Masukkan kode, lalu tekan Confirm",
      ],
      en: [
        "Open the Menu (phone icon)",
        "Tap Profile Settings (••• icon)",
        "Select Redemption Code",
        "Enter the code, then press Confirm",
      ],
    },
  },

  zzz: {
    web: "https://zenless.hoyoverse.com/redemption",
    isi: true,
    account: "HoYoverse",
    req: {
      id: "Inter-Knot Level 5 (selesaikan prolog untuk membuka Mailbox)",
      en: "Inter-Knot Level 5 (finish the prologue to unlock the Mailbox)",
    },
    note: null,
    ingame: {
      id: ["Buka Menu → More", "Pilih Redemption Code", "Masukkan kode, lalu tekan Confirm"],
      en: ["Open Menu → More", "Select Redemption Code", "Enter the code, then press Confirm"],
    },
  },

  hi3: {
    web: null,
    account: null,
    req: { id: "Kode Global hanya berfungsi di server NA/EU", en: "Global codes only work on NA/EU servers" },
    note: null,
    ingame: {
      id: [
        "Dari layar utama, ketuk Player ID/avatar di pojok kiri atas",
        "Masuk ke Account",
        "Buka kotak “Enter Redemption Code”",
        "Tempel kode (case-sensitive), lalu tekan Get",
      ],
      en: [
        "From the main screen, tap your Player ID/avatar at the top-left",
        "Go to Account",
        "Open the “Enter Redemption Code” box",
        "Paste the code (case-sensitive), then press Get",
      ],
    },
  },

  tot: {
    web: "https://tot.hoyoverse.com/gift/",
    isi: true,
    account: "HoYoverse",
    req: {
      id: "Sudah membuat karakter & menautkan akun HoYoverse di User Center",
      en: "Created a character and linked your HoYoverse account in the User Center",
    },
    note: null,
    ingame: {
      id: [
        "Buka Profile → Settings",
        "Pilih Code Redemption (ada juga di Customer Service)",
        "Masukkan kode (case-sensitive), lalu tekan Submit",
      ],
      en: [
        "Open Profile → Settings",
        "Select Code Redemption (also under Customer Service)",
        "Enter the code (case-sensitive), then press Submit",
      ],
    },
  },

  wuwa: {
    web: null,
    account: null,
    req: { id: "Union Level 2 (kalahkan boss tutorial pertama)", en: "Union Level 2 (beat the first tutorial boss)" },
    note: null,
    ingame: {
      id: [
        "Buka Terminal (menu utama) → Settings",
        "Buka tab “Other Settings”",
        "Di bagian Account, tekan Redeem di sebelah “Redemption Code”",
        "Masukkan kode, lalu ambil hadiah dari Mailbox (ikon amplop)",
      ],
      en: [
        "Open the Terminal (main menu) → Settings",
        "Go to the “Other Settings” tab",
        "Under Account, press Redeem next to “Redemption Code”",
        "Enter the code, then claim rewards from the Mailbox (envelope icon)",
      ],
    },
  },

  r1999: {
    web: null, // halaman /en/gift lama sudah 404 (22 Des 2026) dan beranda resminya tak punya tautan tukar
    account: null,
    req: { id: "Selesaikan tutorial awal untuk mencapai layar utama", en: "Finish the opening tutorial to reach the main screen" },
    note: { id: "Kode tidak case-sensitive.", en: "Codes are not case-sensitive." },
    ingame: {
      id: [
        "Ketuk avatar pemain/ikon menu (pojok kiri atas)",
        "Masuk ke Settings → tab Account",
        "Pilih “Exchange Code Reward”",
        "Masukkan kode, lalu tekan Confirm",
      ],
      en: [
        "Tap the player avatar/menu icon (top-left)",
        "Go to Settings → Account tab",
        "Select “Exchange Code Reward”",
        "Enter the code, then press Confirm",
      ],
    },
  },

  afkj: {
    web: null,
    account: null,
    req: { id: "Selesaikan tutorial awal untuk mencapai layar utama", en: "Finish the opening tutorial to reach the main screen" },
    note: null,
    ingame: {
      id: [
        "Ketuk avatar pemain (pojok kiri atas)",
        "Ketuk ikon roda gigi/Settings (sisi kanan)",
        "Buka tab “Others” → tombol “Promo Code”",
        "Tempel kode — hadiah dikirim ke Mailbox",
      ],
      en: [
        "Tap your player avatar (top-left)",
        "Tap the cog/Settings wheel (right side)",
        "Open the “Others” tab → “Promo Code” button",
        "Paste the code — rewards are sent to your Mailbox",
      ],
    },
  },

  nikki: {
    web: "https://infinitynikki.infoldgames.com/proj/redeem_code.html",
    account: "Infold",
    req: { id: "Selesaikan tutorial awal & capai kota pertama", en: "Finish the opening tutorial and reach the first city" },
    note: { id: "Kode bersifat case-sensitive.", en: "Codes are case-sensitive." },
    ingame: {
      id: [
        "Buka menu Pear-Pal (tekan Esc di PC) → ikon gear (Settings)",
        "Buka tab “Other”",
        "Klik Redeem di sebelah “Redeem Code”",
        "Masukkan kode, lalu tekan Confirm",
      ],
      en: [
        "Open the Pear-Pal menu (press Esc on PC) → gear icon (Settings)",
        "Go to the “Other” tab",
        "Click Redeem next to “Redeem Code”",
        "Enter the code, then press Confirm",
      ],
    },
  },

  // --- Game via redeem-code-tracker/editorial (riset per-game, diverifikasi) ---
  e7: {
    web: "https://epic7.onstove.com/en/coupon",
    account: "STOVE",
    req: null,
    note: null,
    webSteps: {
      id: [
        "Buka halaman kupon resmi (tombolnya ada di halaman ini)",
        "Login akun STOVE, atau masukkan Membership Number + pilih server",
        "Masukkan kode kupon",
        "Klik Redeem — hadiah masuk ke in-game mail",
      ],
      en: [
        "Open the official coupon page (the button is on this page)",
        "Log in with STOVE, or enter your Membership Number + pick your server",
        "Enter the coupon code",
        "Click Redeem — rewards arrive in your in-game mail",
      ],
    },
    ingame: {
      id: [
        "Ketuk ikon Menu (pojok kanan atas)",
        "Buka bagian Event / News",
        "Ketuk tombol/tab 'COUPON'",
        "Masukkan kode di kotak teks",
        "Ketuk Redeem lalu ambil hadiah dari mailbox",
      ],
      en: [
        "Tap the Menu icon (top-right corner)",
        "Go to the Event / News section",
        "Tap the 'COUPON' button/tab",
        "Enter the code in the text box",
        "Tap Redeem and claim rewards from the mailbox",
      ],
    },
  },

  endfield: {
    web: null,
    account: null,
    req: { id: "Sistem Mail sudah terbuka (setelah misi 'Break the Siege', usai prolog)", en: "Mail system unlocked (after the 'Break the Siege' mission, past the prologue)" },
    note: { id: "Kode tidak case-sensitive. Sebagian kode terkunci platform (mis. ENDFIELD4PC hanya PC).", en: "Codes are not case-sensitive. Some codes are platform-locked (e.g. ENDFIELD4PC is PC-only)." },
    ingame: {
      id: [
        "Buka Menu (ESC di PC / tombol Options di PS5)",
        "Pilih ikon Settings (kiri atas)",
        "Buka tab 'Platform & Account'",
        "Pilih 'Exchange Code'",
        "Masukkan kode, Confirm, lalu ambil dari Mail",
      ],
      en: [
        "Open Menu (ESC on PC / Options button on PS5)",
        "Select the Settings icon (top-left)",
        "Open the 'Platform & Account' tab",
        "Select 'Exchange Code'",
        "Enter the code, Confirm, then claim from Mail",
      ],
    },
  },

  nte: {
    web: null,
    account: null,
    req: { id: "Selesaikan tutorial & Episode 0 'Unforeseen Yet Foretold'", en: "Finish the tutorial and Episode 0 'Unforeseen Yet Foretold'" },
    note: { id: "Kode case-sensitive. Buka mailbox dan klaim manual — memasukkan kode saja belum memberi item.", en: "Codes are case-sensitive. Open the mailbox and claim manually — entering the code alone doesn't grant items." },
    ingame: {
      id: [
        "Buka game dan login",
        "Ketuk tombol Menu (pojok kanan atas)",
        "Ketuk opsi tiga titik '...' (kanan atas)",
        "Pilih 'Redeem Code'",
        "Masukkan/tempel kode, Confirm, lalu ambil dari mailbox",
      ],
      en: [
        "Open the game and log in",
        "Tap the Menu button (top-right corner)",
        "Tap the three-dots '...' option (top-right)",
        "Select 'Redeem Code'",
        "Enter/paste the code, Confirm, then claim from the mailbox",
      ],
    },
  },

  diablo: {
    web: "https://diabloimmortalredeem.com/", // resmi: diabloimmortal.com/redeem milik Blizzard mengarah ke sini (dicek 22 Des 2026)
    account: null,
    req: null,
    note: { id: "Sebagian kode terkunci region.", en: "Some codes are region-locked." },
    webSteps: {
      id: [
        "Perbarui Diablo Immortal ke versi terbaru",
        "Buka halaman redeem resmi (tombolnya ada di halaman ini)",
        "Masukkan kode dan UID kamu (lihat di Settings dalam game), lalu pilih server",
        "Klik Redeem Code — hadiah masuk ke in-game mail",
      ],
      en: [
        "Update Diablo Immortal to the latest version",
        "Open the official redeem page (the button is on this page)",
        "Enter the code and your UID (found in the in-game Settings), then select your server",
        "Click Redeem Code — the reward arrives via in-game mail",
      ],
    },
    ingame: {
      id: [
        "Buka Settings dari menu utama",
        "Pilih tab 'Accounts' (sisi kiri)",
        "Di bagian 'Redeem Code', ketuk 'Redeem'",
        "Masukkan kode di kotak teks",
        "Tekan 'Redeem' lalu ambil dari mailbox",
      ],
      en: [
        "Open Settings from the main menu",
        "Select the 'Accounts' tab (left side)",
        "Under 'Redeem Code', tap 'Redeem'",
        "Enter the code in the text box",
        "Press 'Redeem' then claim from the mailbox",
      ],
    },
  },

  afka: {
    web: "https://cdkey.lilith.com/afk-global",
    account: null,
    req: null,
    note: { id: "Kode case-sensitive; spasi berlebih membatalkannya. Tombol redeem di dalam game sudah dihapus — pakai web.", en: "Codes are case-sensitive; an extra space invalidates them. The in-game redeem button was removed — use the web." },
    webSteps: {
      id: [
        "Buka halaman resmi (tombolnya ada di halaman ini)",
        "Masukkan UID (lihat di avatar pojok kiri atas game)",
        "Buat Verification Code di dalam game (Settings), berlaku ~2 menit, lalu masukkan",
        "Tempel kode redeem, klik Redeem — hadiah ke Mailbox",
      ],
      en: [
        "Open the official page (the button is on this page)",
        "Enter your UID (found on your avatar, top-left in-game)",
        "Generate a Verification Code in-game (Settings), valid ~2 min, then enter it",
        "Paste the redeem code and click Redeem — rewards go to your Mailbox",
      ],
    },
    ingame: {
      id: [
        "Redeem TIDAK tersedia di dalam game (tombolnya dihapus)",
        "Buka avatar (kiri atas) untuk melihat UID",
        "Buka Settings → buat Verification Code",
        "Lanjutkan penukaran di halaman web di atas",
      ],
      en: [
        "In-game redeem is NOT available (the button was removed)",
        "Open your avatar (top-left) to see your UID",
        "Go to Settings → generate a Verification Code",
        "Finish redeeming on the web page above",
      ],
    },
  },
  // Halaman yang sama dengan AFK Arena, dari pengumuman resmi #gift-code (Thanksgiving 2026).
  afkac: {
    web: "https://cdkey.lilith.com/afk-global",
    account: null,
    req: null,
    note: { id: "Kode Companions hanya berlaku di server Companions, bukan di AFK Arena Classic. Satu kali per UID.", en: "Companions codes only work on the Companions server, not in AFK Arena Classic. One redemption per UID." },
    webSteps: {
      id: [
        "Lihat UID di avatar kamu di dalam game",
        "Buka halaman Gift Redemption resmi (tombolnya ada di halaman ini)",
        "Pilih server dan masukkan UID, juga Verification Code dari Settings kalau diminta",
        "Tempel kodenya, lalu konfirmasi",
      ],
      en: [
        "Find your UID on your in-game avatar",
        "Open the official Gift Redemption page (the button is on this page)",
        "Select your server and enter your UID, plus the Verification Code from Settings if asked",
        "Paste the code, then confirm",
      ],
    },
    ingame: {
      id: ["Buka avatar kamu untuk melihat UID", "Lanjutkan penukaran di halaman web resmi"],
      en: ["Open your avatar to see your UID", "Finish redeeming on the official web page"],
    },
  },

  gtales: {
    // Sejak 27 Okt 2026 game ini dikelola Kong Studios sendiri. Halaman kupon lama (coupon.kakaogames.com) milik Kakao Games; FAQ kupon resmi menulis
    // alamat baru untuk iOS "TO BE ANNOUNCED" (dicek 25 Des 2026). Kalau sudah diumumkan: isi `web`, webSteps, dan redeemUrl di worker/src/games.mjs.
    web: null,
    account: null,
    req: { id: "Tukar di dalam game cuma bisa di Android. Alamat halaman kupon untuk iOS belum diumumkan Kong Studios", en: "In-game redeeming is Android only. Kong Studios has not announced the new coupon page for iOS yet" },
    note: { id: "Satu kupon cuma bisa dipakai sekali per akun, dan kupon punya tanggal berakhir. Tidak berlaku di versi Nintendo Switch.", en: "Each coupon works once per account, and coupons do expire. They do not work on the Nintendo Switch version." },
    ingame: {
      id: [
        "Buka Options, ikon roda gigi di pojok kanan atas",
        "Buka Account Settings",
        "Ketuk Enter Coupon Code",
        "Tempel kodenya, lalu tekan Confirm",
        "Ambil hadiahnya di mailbox, tab Manage",
      ],
      en: [
        "Open Options, the cogwheel at the top right",
        "Open Account Settings",
        "Tap Enter Coupon Code",
        "Paste the code, then press Confirm",
        "Collect your reward in the mailbox, under Manage",
      ],
    },
  },

  mongil: {
    web: "https://coupon.netmarble.com/monster2",
    account: null,
    req: null,
    note: { id: "Kode case-sensitive; satu kode sekali per akun. Di iOS tombol redeem in-game tak ada — wajib pakai web.", en: "Codes are case-sensitive; one code once per account. On iOS the in-game redeem button is missing — you must use the web." },
    webSteps: {
      id: [
        "Buka halaman kupon resmi (tombolnya ada di halaman ini)",
        "Masukkan Player ID (32 karakter) di kolom 'Member code'",
        "Masukkan Coupon code",
        "Klik Redeem — hadiah masuk ke Mail",
      ],
      en: [
        "Open the official coupon page (the button is on this page)",
        "Enter your Player ID (32 characters) in the 'Member code' field",
        "Enter the Coupon code",
        "Click Redeem — rewards arrive in your Mail",
      ],
    },
    ingame: {
      id: [
        "Buka Settings dari menu",
        "Buka tab 'Other'",
        "Di 'Customer Support' gulir ke 'Redemption Code'",
        "Masukkan kode di jendela",
        "Pilih 'Use' lalu ambil dari Mail",
      ],
      en: [
        "Open Settings from the menu",
        "Go to the 'Other' tab",
        "Under 'Customer Support' scroll to 'Redemption Code'",
        "Enter the code in the window",
        "Select 'Use' then claim from Mail",
      ],
    },
  },

  mlbb: {
    web: "https://www.mobilelegends.com/redeem", // alamat lama (m.mobilelegends.com/en/codexchange) kini membuka beranda
    account: null,
    req: null,
    note: { id: "Verification code berlaku 30 menit. Kode redeem case-sensitive — masukkan persis, tanpa spasi.", en: "The verification code is valid 30 minutes. Redemption codes are case-sensitive — enter exactly, no spaces." },
    webSteps: {
      id: [
        "Buka halaman code exchange resmi (tombolnya ada di halaman ini)",
        "Masukkan Game ID + Zone/Server ID (lihat di profil avatar in-game)",
        "Minta Verification Code — cek in-game Mail lalu masukkan (berlaku 30 menit)",
        "Masukkan kode redeem, klik Redeem",
      ],
      en: [
        "Open the official code exchange page (the button is on this page)",
        "Enter your Game ID + Zone/Server ID (from your in-game avatar profile)",
        "Request a Verification Code — check your in-game Mail then enter it (valid 30 min)",
        "Enter the redemption code and click Redeem",
      ],
    },
    ingame: {
      id: [
        "Redeem hanya lewat web — tak ada menu kode di dalam game",
        "Buka profil avatar untuk melihat Game ID + Zone ID",
        "Verification code dikirim ke ikon Mail in-game",
        "Lanjutkan penukaran di halaman web di atas",
      ],
      en: [
        "Redeem is web-only — there's no code menu in-game",
        "Open your avatar profile to see your Game ID + Zone ID",
        "The verification code is sent to your in-game Mail icon",
        "Finish redeeming on the web page above",
      ],
    },
  },

  sdsgc: {
    web: "https://coupon.netmarble.com/nanagb",
    account: "Netmarble",
    req: { id: "Selesaikan tutorial awal", en: "Finish the tutorial levels" },
    note: {
      id: "Kode dimasukkan satu per satu. Di metode web, Netmarble ID perlu dimasukkan ulang untuk tiap kode.",
      en: "Enter codes one at a time. On the web method, re-enter your Netmarble ID for each code.",
    },
    webSteps: {
      id: [
        "Buka halaman kupon resmi Netmarble (tombolnya ada di halaman ini)",
        "Login / masukkan Netmarble ID kamu",
        "Masukkan kode kupon",
        "Klik Redeem — hadiah masuk ke in-game mail",
      ],
      en: [
        "Open the official Netmarble coupon page (the button is on this page)",
        "Log in / enter your Netmarble ID",
        "Enter the coupon code",
        "Click Redeem — rewards arrive in your in-game mail",
      ],
    },
    ingame: {
      id: [
        "Buka game (selesaikan dulu tutorial)",
        "Ketuk menu di pojok kanan bawah",
        "Ketuk 'Misc'",
        "Pilih opsi 'Coupons'",
        "Masukkan kode satu per satu, lalu ambil hadiah dari in-game mail",
      ],
      en: [
        "Open the game (finish the tutorial first)",
        "Tap the menu in the bottom-right",
        "Tap 'Misc'",
        "Select the 'Coupons' option",
        "Enter codes one at a time, then claim rewards from in-game mail",
      ],
    },
  },

  gov: {
    sebutan: "CD Key", // nama kode redeem di dalam gamenya; ikut ditulis di judul & deskripsi halaman kode
    web: "https://www.blablalink.com/cdk", // Blablalink = situs komunitas resmi NIKKE, ditautkan dari nikke-en.com
    account: null,
    req: { id: "Selesaikan Stage 1-4 untuk membuka portal CD-Key", en: "Clear Stage 1-4 to unlock the CD-Key portal" },
    note: { id: "CD-Key sekali pakai per akun; sebagian terkunci region.", en: "CD-Keys are single-use per account; some are region-restricted." },
    webSteps: {
      id: [
        "Buka halaman CDKey di Blablalink (tombolnya ada di halaman ini)",
        "Login dengan akun yang kamu pakai main NIKKE",
        "Tempel kode di kolom Redeem CDK, lalu klik Confirm",
        "Ambil hadiahnya di Mailbox dalam game",
      ],
      en: [
        "Open the CDKey page on Blablalink (the button is on this page)",
        "Log in with the account you play NIKKE on",
        "Paste the code under Redeem CDK, then click Confirm",
        "Collect the rewards from your in-game Mailbox",
      ],
    },
    ingame: {
      id: [
        "Di Lobby, ketuk tombol Notice (kanan atas)",
        "Di bagian Event Notice, ketuk CD-Key Redemption Portal",
        "Masukkan CD Key",
        "Ketuk Redeem Now",
        "Kembali ke Lobby dan ambil hadiah lewat Mailbox",
      ],
      en: [
        "From the Lobby, tap the Notice button (top-right)",
        "Under Event Notice, tap the CD-Key Redemption Portal",
        "Enter the CD Key",
        "Tap Redeem Now",
        "Return to the Lobby and collect rewards from the Mailbox",
      ],
    },
  },

  wos: {
    web: "https://wos-giftcode.centurygame.com/",
    account: null,
    req: null,
    note: { id: "Kode case-sensitive & sekali pakai per akun; cepat kedaluwarsa. Hadiah lewat in-game mail.", en: "Codes are case-sensitive & single-use per account; they expire quickly. Rewards via in-game mail." },
    webSteps: {
      id: [
        "Buka halaman gift code resmi (tombolnya ada di halaman ini)",
        "Masukkan Player ID (lihat di profil avatar in-game)",
        "Masukkan kode, klik Redeem",
        "Hadiah masuk ke in-game mail",
      ],
      en: [
        "Open the official gift code page (the button is on this page)",
        "Enter your Player ID (from your in-game avatar profile)",
        "Enter the code and click Redeem",
        "Rewards arrive in your in-game mail",
      ],
    },
    ingame: {
      id: [
        "Ketuk avatar (kiri atas)",
        "Buka Settings",
        "Pilih Gift Code",
        "Masukkan kode dan ketuk Redeem",
      ],
      en: [
        "Tap your avatar (top-left)",
        "Open Settings",
        "Select Gift Code",
        "Enter the code and tap Redeem",
      ],
    },
  },

  // Langkah web dari Gift Code Center resminya sendiri (dibuka 23 Des 2026: Player ID, Kingdom, Gift Code). Langkah di
  // dalam game dari beebom; batas Android dari pengumuman kode di Discord resminya ("Android users only").
  kingshot: {
    web: "https://ks-giftcode.centurygame.com/",
    account: null,
    req: null,
    note: { id: "Kode peka huruf besar/kecil. Situs resminya meminta Player ID dan Kingdom. Hadiah lewat mail di dalam game. Tombol Gift Code di dalam game hanya ada di Android, jadi pemain iPhone dan iPad menukarnya di situs itu.", en: "Codes are case-sensitive. The official site asks for your Player ID and Kingdom. Rewards arrive in your in-game mail. The in-game Gift Code button is Android only, so iPhone and iPad players redeem on that site." },
    webSteps: {
      id: [
        "Buka Gift Code Center resmi (tombolnya ada di halaman ini)",
        "Masukkan Player ID dan Kingdom. Keduanya ada di balik avatar di kiri atas layar game",
        "Masukkan kode di Enter Gift Code, lalu klik Confirm",
        "Hadiah langsung dikirim ke mail karaktermu",
      ],
      en: [
        "Open the official Gift Code Center (the button is on this page)",
        "Enter your Player ID and Kingdom. Both are behind your avatar in the top left of the game",
        "Type the code in Enter Gift Code and click Confirm",
        "Rewards are sent directly to your character's mail",
      ],
    },
    ingame: {
      id: ["Pakai versi Android. Selesaikan tutorial, lalu ketuk avatar di kiri atas", "Buka Settings", "Pilih Gift Code", "Masukkan kode dan ketuk Redeem"],
      en: ["Use the Android version. Finish the tutorial, then tap your avatar in the top left", "Open Settings", "Select Gift Code", "Enter the code and tap Redeem"],
    },
  },

  // --- Ditambah Des 2026. Langkah dicocokkan dari DUA sumber yang sama-sama
  // menulisnya (game.guide & pocketgamer, 13 Des 2026). Nama tombol/menu in-game
  // dibiarkan dalam bahasa aslinya (aturan CLAUDE.md). ---
  lom: {
    web: null,
    account: null,
    req: null,
    note: {
      id: "Kode di sini dikumpulkan untuk Legend of Mushroom versi global (Joy Nice Games). Versi Asia Tenggara “Legend of Mushroom: Rush - SEA” adalah aplikasi terpisah dari penerbit lain — kodenya bisa jadi tidak berlaku di sana.",
      en: "These codes are collected for the global version of Legend of Mushroom (Joy Nice Games). The Southeast Asia version, “Legend of Mushroom: Rush - SEA”, is a separate app from another publisher — these codes may not work there.",
    },
    ingame: {
      id: [
        "Ketuk avatar kamu di pojok kiri atas, lalu ketuk lagi untuk membuka profil",
        "Ketuk Redeem Code",
        "Masukkan kode, lalu ketuk Exchange",
      ],
      en: [
        "Tap your avatar in the top-left corner, then tap it again to open your profile",
        "Tap Redeem Code",
        "Enter the code and tap Exchange",
      ],
    },
  },

  ba: {
    web: "https://mcoupon.nexon.com/bluearchive", // diumumkan GM-Arona di forum resmi Nexon
    account: null,
    req: { id: "Selesaikan tutorial", en: "Finish the tutorial" },
    note: {
      id: "Untuk Blue Archive versi Global (NEXON), bukan server Jepang.",
      en: "For the Global version of Blue Archive (NEXON), not the Japanese server.",
    },
    webSteps: {
      id: [
        "Lihat Member Code di game: Menu Tab → Account → Customer Center",
        "Buka halaman kupon resmi Nexon (tombolnya ada di halaman ini)",
        "Pilih server, lalu masukkan Member Code dan kode kupon",
        "Klik Redeem",
      ],
      en: [
        "Find your Member Code in-game: Menu Tab → Account → Customer Center",
        "Open Nexon's official coupon page (the button is on this page)",
        "Select your server, then enter your Member Code and the coupon code",
        "Click Redeem",
      ],
    },
    ingame: {
      id: [
        "Ketuk tombol menu di pojok kanan atas",
        "Buka Account",
        "Ketuk Coupon, masukkan kode, lalu konfirmasi",
      ],
      en: [
        "Tap the menu button in the top-right corner",
        "Open Account",
        "Tap Coupon, enter the code and confirm",
      ],
    },
  },

  bsr: {
    web: null,
    account: null,
    req: {
      id: "Tamatkan stage 1-6 dan adegan atap sesudahnya (membuka menu Event)",
      en: "Clear stage 1-6 and the rooftop scene after it (unlocks the Event menu)",
    },
    note: {
      id: "Kode case-sensitive — salin persis. Dikumpulkan dari daftar kode versi Nuverse (Asia Tenggara), versi yang ada di toko aplikasi Indonesia; versi global Crunchyroll adalah aplikasi terpisah.",
      en: "Codes are case-sensitive — copy them exactly. Collected from the code list for the Nuverse (Southeast Asia) version, the one in Indonesian app stores; Crunchyroll's global release is a separate app.",
    },
    ingame: {
      id: [
        "Ketuk tombol Event di pojok kanan atas (ikon kotak berbintang)",
        "Buka tab terakhir, Treasure Redeem",
        "Ketik kode, lalu ketuk Redeem",
        "Ambil hadiahnya di Mailbox (Menu → Mailbox)",
      ],
      en: [
        "Tap the Event button in the top-right corner (a box with a star)",
        "Open the last tab, Treasure Redeem",
        "Type the code and tap Redeem",
        "Claim the rewards from your Mailbox (Menu → Mailbox)",
      ],
    },
  },

  crk: {
    web: "https://coupon.devplay.com/coupon/ck/en",
    account: "DevPlay",
    req: null,
    note: {
      id: "Kode ditukar di halaman kupon resmi DevPlay memakai User ID kamu. Hadiah masuk ke mailbox dalam game — buka ulang game kalau belum muncul.",
      en: "Codes are redeemed on DevPlay's official coupon page using your User ID. Rewards arrive in your in-game mailbox — restart the game if they don't show up.",
    },
    webSteps: {
      id: [
        "Buka halaman kupon resmi DevPlay (tombolnya ada di halaman ini)",
        "Masukkan User ID kamu (lihat langkah di dalam game)",
        "Masukkan kode kupon, lalu klik Claim Reward",
        "Buka ulang game — hadiah masuk ke mailbox",
      ],
      en: [
        "Open DevPlay's official coupon page (the button is on this page)",
        "Enter your User ID (see the in-game steps)",
        "Enter the coupon code and click Claim Reward",
        "Restart the game — rewards arrive in your mailbox",
      ],
    },
    ingame: {
      id: [
        "Ketuk menu (ikon tiga garis) di pojok kanan atas",
        "Buka Settings, lalu tab Info",
        "Salin User ID kamu (email akun DevPlay atau GUEST-XXXXX)",
        "Tukar kodenya di halaman kupon resmi DevPlay (bagian Lewat Web)",
      ],
      en: [
        "Tap the menu (three-line icon) in the top-right corner",
        "Open Settings, then the Info tab",
        "Copy your User ID (your DevPlay account email or GUEST-XXXXX)",
        "Redeem the code on DevPlay's official coupon page (Via Web section)",
      ],
    },
  },

  dtrav: {
    web: null,
    account: null,
    req: { id: "Selesaikan Chapter 1 untuk membuka opsi Redeem Code", en: "Complete Chapter 1 to unlock the Redeem Code option" },
    note: { id: "Kode tidak case-sensitive. Satu klaim berhasil per akun.", en: "Codes are not case-sensitive. One successful claim per account." },
    ingame: {
      id: [
        "Ketuk avatar karakter (pojok kiri atas)",
        "Di layar profil pemain, ketuk Redeem Code (kiri bawah)",
        "Masukkan kode",
        "Ketuk Confirm",
      ],
      en: [
        "Tap your character avatar (top-left corner)",
        "On the player profile screen, tap Redeem Code (bottom-left)",
        "Enter your code",
        "Tap Confirm",
      ],
    },
  },

  sxs: {
    // Dari tombol redeem di swordxstaff.boltray.com. Alamatnya memuat "202607", jadi bisa berganti: ambil lagi dari sana.
    web: "https://webcp01.boltray.com/zjcs/act/202607/exch/?lang=en",
    account: null,
    // Pengumuman kode resmi (24 Des 2026): iOS cuma lewat web, mail terbuka di Lv. 10, dan kode ini tak berlaku di server SEA.
    req: { id: "Mail di dalam game terbuka di Lv. 10", en: "In-game mail unlocks at Lv. 10" },
    note: { id: "Pemain iOS cuma bisa menukar lewat web. Kode ini untuk versi Amerika Utara dan Eropa (Player ID berawalan 7), bukan server SEA. Huruf besar dan kecil dibedakan.", en: "iOS players can only redeem on the web. These codes are for the North America and Europe version (Player IDs starting with 7), not the SEA server. Upper and lower case matter." },
    webSteps: {
      id: [
        "Buka halaman gift code resmi (tombolnya ada di halaman ini)",
        "Login dengan akun game kamu",
        "Tempel gift code dan pilih karakter kamu",
        "Konfirmasi, lalu cek Mailbox di game",
      ],
      en: [
        "Open the official gift code page (the button is on this page)",
        "Log in with your game account",
        "Paste the gift code and select your character",
        "Confirm, then check your in-game Mailbox",
      ],
    },
    ingame: {
      id: [
        "Di Home, ketuk Main Menu (kanan bawah)",
        "Pilih User Center",
        "Pilih Gift Code",
        "Ketik kode persis seperti tertulis dan konfirmasi",
        "Ambil hadiah dari Mailbox (burung di rumah kamu)",
      ],
      en: [
        "At Home, tap Main Menu (bottom-right corner)",
        "Select User Center",
        "Select Gift Code",
        "Type the code exactly as written and confirm",
        "Collect rewards from the Mailbox (bird at your house)",
      ],
    },
  },

  evernight: {
    web: null,
    account: null,
    req: null,
    note: { id: "Kode case-sensitive — masukkan persis termasuk huruf besar/kecil.", en: "Codes are case-sensitive — enter exactly, including letter case." },
    ingame: {
      id: [
        "Ketuk Avatar (pojok kiri atas)",
        "Pilih Settings dari menu pop-up",
        "Pilih opsi Gift Code",
        "Masukkan kode di kolom teks",
        "Tekan Submit",
      ],
      en: [
        "Tap your Avatar (top-left corner)",
        "Select Settings from the pop-up menu",
        "Choose the Gift Code option",
        "Enter the code in the text field",
        "Press Submit",
      ],
    },
  },

  isekai: {
    web: null,
    account: null,
    req: null,
    note: { id: "Kode case-sensitive; hindari spasi berlebih. Sekali pakai per akun.", en: "Codes are case-sensitive; avoid extra spaces. One use per account." },
    ingame: {
      id: [
        "Ketuk avatar profil (pojok kiri atas)",
        "Di menu halaman profil, ketuk Gift Code",
        "Masukkan kode yang valid dan konfirmasi",
        "Ambil hadiah dari mailbox dalam game",
      ],
      en: [
        "Tap the profile avatar (top-left corner)",
        "On the profile page menu, tap Gift Code",
        "Enter a valid code and confirm",
        "Collect rewards from the in-game mailbox",
      ],
    },
  },

  loe: {
    web: null,
    account: null,
    req: null,
    note: { id: "Kadang case-sensitive — disarankan copy-paste. Sekali pakai per akun.", en: "Sometimes case-sensitive — copy-paste recommended. One use per account." },
    ingame: {
      id: [
        "Ketuk ikon Avatar (pojok kiri atas)",
        "Pilih Settings dari menu",
        "Klik Gift Code",
        "Masukkan kode di kolom 'Enter gift code'",
        "Ketuk Exchange",
      ],
      en: [
        "Tap your Avatar icon (top-left corner)",
        "Select Settings from the menu",
        "Click Gift Code",
        "Input the code in the 'Enter gift code' field",
        "Tap Exchange",
      ],
    },
  },

  starsail: {
    web: "https://coupon.withhive.com/3167",
    account: null,
    req: null,
    note: { id: "Kode case-sensitive; tiap kupon sekali per CS Code. Hadiah di Mailbox (disimpan 7 hari).", en: "Codes are case-sensitive; each coupon once per CS Code. Rewards in the Mailbox (kept 7 days)." },
    webSteps: {
      id: [
        "Ambil CS Code dari game (Menu → Settings → Account)",
        "Buka halaman kupon resmi (tombolnya ada di halaman ini)",
        "Masukkan CS Code + kode kupon",
        "Klik Use Coupon — hadiah masuk ke Mailbox",
      ],
      en: [
        "Get your CS Code from the game (Menu → Settings → Account)",
        "Open the official coupon page (the button is on this page)",
        "Enter your CS Code + the coupon code",
        "Click Use Coupon — rewards go to your Mailbox",
      ],
    },
    ingame: {
      id: [
        "Ketuk ikon Menu (kanan atas)",
        "Ketuk Account (Settings → Account)",
        "Salin CS Code (sisi kiri); ketuk tombol Redeem",
        "Masukkan kode kupon di kolom teks",
        "Ketuk Use Coupon dan ambil hadiah dari Mailbox",
      ],
      en: [
        "Tap the Menu icon (top-right)",
        "Tap Account (Settings → Account)",
        "Copy your CS Code (left side); tap the Redeem button",
        "Enter the coupon code in the text field",
        "Tap Use Coupon and collect rewards from the Mailbox",
      ],
    },
  },

  // Langkah resmi dari pengumuman developer di Discord (8 & 15 Sep 2022, "How to redeem your codes");
  // "case sensitive" ditulis di hampir semua pengumuman kodenya.
  tlon: {
    web: null,
    account: null,
    req: null,
    note: {
      id: "Huruf besar dan kecilnya berpengaruh. Salin kodenya persis seperti tertulis.",
      en: "Codes are case sensitive. Copy them exactly as written.",
    },
    ingame: {
      id: [
        "Ketuk tombol Menu di pojok kanan atas layar utama",
        "Pilih Setting di bagian bawah",
        "Ketuk Redeem Code di bawah avatar",
        "Masukkan kode, lalu ketuk Confirm",
      ],
      en: [
        "Tap the Menu button in the top right corner of the main screen",
        "Choose Setting at the bottom",
        "Tap Redeem Code under your avatar",
        "Enter the code, then tap Confirm",
      ],
    },
  },
};

// Langkah umum untuk game yang belum terdaftar (worker auto-generate game baru).
// Sengaja generik + jujur — tidak mengarang menu spesifik yang belum diverifikasi.
const FALLBACK = {
  web: null,
  account: null,
  req: null,
  note: {
    id: "Langkah umum — cek situs resmi game untuk metode pastinya.",
    en: "General steps — check the game's official site for the exact method.",
  },
  ingame: {
    id: [
      "Buka game, lalu masuk ke menu Settings/Pengaturan",
      "Cari opsi “Redeem Code” / “Redemption Code” (biasanya di bagian Account)",
      "Masukkan kode persis seperti tertulis",
      "Konfirmasi — hadiah biasanya masuk ke in-game mail",
    ],
    en: [
      "Open the game and go to Settings",
      "Find the “Redeem Code” / “Redemption Code” option (usually under Account)",
      "Enter the code exactly as written",
      "Confirm — rewards usually arrive in your in-game mail",
    ],
  },
  generic: true,
};

// Langkah metode WEB — polanya sama untuk semua game yang punya halaman resmi,
// cuma nama akun & URL yang beda. Dibangun dari `account`.
function webSteps(account, lang) {
  const acc = account || "";
  return lang === "id"
    ? [
        "Buka halaman redeem resmi (tombolnya ada di halaman ini)",
        `Login akun ${acc} lalu pilih server/karakter kamu`,
        "Masukkan kode redeem",
        "Klik Redeem — hadiah masuk ke in-game mail",
      ]
    : [
        "Open the official redeem page (the button is on this page)",
        `Log in with your ${acc} account and pick your server/character`,
        "Enter the redeem code",
        "Click Redeem — rewards arrive in your in-game mail",
      ];
}

/**
 * Tautan ke halaman tukar RESMI satu game, atau null kalau kodenya cuma bisa ditukar di dalam game.
 * Halaman yang menerima ?code= (`isi`) langsung terisi kodenya; di halaman lain kodenya tinggal ditempel,
 * karena tombolnya sekaligus menyalin (CopyScript).
 */
export function tautanTukar(gameId, code = null) {
  const e = REDEEM[gameId];
  if (!e?.web) return null;
  return e.isi && code ? `${e.web}?code=${encodeURIComponent(code)}` : e.web;
}

// Info redeem siap-render untuk satu game + bahasa. gameId tak dikenal → FALLBACK.
export function redeemInfo(gameId, lang) {
  const e = REDEEM[gameId] || FALLBACK;
  return {
    generic: !!e.generic,
    web: e.web || null,
    isi: !!e.isi,
    account: e.account || null,
    sebutan: e.sebutan || null,
    req: e.req ? e.req[lang] : null,
    note: e.note ? e.note[lang] : null,
    ingame: e.ingame[lang],
    // webSteps custom (mis. flow UID + Verification Code) mengalahkan pola
    // generik "login akun + pilih server" yang hanya pas untuk game ala HoYo.
    webSteps: e.webSteps ? e.webSteps[lang] : e.web ? webSteps(e.account, lang) : null,
  };
}
