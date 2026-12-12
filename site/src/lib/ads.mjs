// Iklan (Google AdSense) — MATI sampai env di-set saat build (Cloudflare Pages →
// Settings → Environment variables), jadi aman di-deploy kapan pun:
//   PUBLIC_ADSENSE_CLIENT       = ca-pub-XXXXXXXXXXXXXXXX   (ID publisher)
//   PUBLIC_ADSENSE_SLOT_SIDE    = ID unit "samping" (kotak/vertikal, sidebar)
//   PUBLIC_ADSENSE_SLOT_INLINE  = ID unit "di konten" (horizontal responsif)
// Selama CLIENT kosong: tak ada skrip Google, slot tak dirender, ads.txt kosong,
// dan Kebijakan Privasi tetap versi "tanpa pelacakan".
//   PUBLIC_ADS_PREVIEW=1 → kotak penanda posisi slot (cek tata letak saja; JANGAN di produksi).
//
// Aturan penempatan (kebijakan AdSense + kenyamanan): tak pernah di atas daftar
// kode, tak dempet tombol SALIN (klik tak sengaja dilarang), tak di halaman
// error/tanpa konten (404) maupun halaman pribadi (Favorit), maks ±2 slot/halaman.
const env = import.meta.env;
const client = String(env.PUBLIC_ADSENSE_CLIENT ?? "").trim();
export const adsOn = /^ca-pub-\d{10,20}$/.test(client);
export const ADS = {
  client,
  pub: client.replace(/^ca-/, ""),
  slots: {
    side: String(env.PUBLIC_ADSENSE_SLOT_SIDE ?? "").trim(),
    inline: String(env.PUBLIC_ADSENSE_SLOT_INLINE ?? "").trim(),
  },
  preview: env.PUBLIC_ADS_PREVIEW === "1",
};
