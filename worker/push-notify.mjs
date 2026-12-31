// KodeGG — kirim notifikasi push "kode baru" + pengingat "event berakhir
// besok" (dijalankan GitHub Actions tiap jam setelah update-codes).
//
// Jenis per subscriber (KV, field `types`): "codes" dan/atau "events".
// Subscriber lama tanpa `types` = "codes" saja (tak tiba-tiba dapat notif baru).
// Pengingat event: event yang berakhir dalam jendela (H+24 jam, H+25 jam],
// H = awal jam run ini → tiap event tepat sekali selama run tiap jam berjalan.
// `node push-notify.mjs --dry` = hanya cetak apa yang AKAN dikirim.
//
// Kripto Web Push (VAPID + enkripsi) ditangani library `web-push` di Node —
// battle-tested, jauh lebih aman daripada hand-roll di Worker. Cloudflare hanya
// menyimpan subscription (KV). Alur:
//   fetch-codes menulis data/new-codes.json (kode baru run ini) →
//   ambil subscription dari <SITE>/api/list (Bearer PUSH_SECRET) →
//   web-push.sendNotification ke tiap subscriber; subscription mati (404/410)
//   dihapus via DELETE /api/subscribe.
//
// Env: VAPID_PUBLIC, VAPID_PRIVATE, VAPID_SUBJECT, PUSH_SECRET, SITE_URL.
// Tak pernah menggagalkan Actions (exit 0 saat error/kekurangan konfig).

import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import webpush from "web-push";
import { gameSlug } from "./src/games.mjs";
import { kodeLikeHabis } from "./src/kode-like.mjs";
const DRY = process.argv.includes("--dry");
const T = (x) => (x && typeof x === "object" ? x.id || x.en || "" : x || "");

const HERE = dirname(fileURLToPath(import.meta.url));
const {
  VAPID_PUBLIC,
  VAPID_PRIVATE,
  VAPID_SUBJECT = "mailto:admin@kodegg.com",
  PUSH_SECRET,
  SITE_URL = "https://kodegg.com",
} = process.env;

const MAX = 3; // maksimal notifikasi kode individual per run (sisanya diringkas)

/** Halaman yang dibuka penerima. Game mobile memakai slug, bukan ID data: /id/game/tlon/ dan delapan lainnya 404 sampai 24 Des 2026. */
export const halamanKode = (c) => (c.platform === "roblox" ? `${SITE_URL}/id/roblox/${c.gameSlug}/` : `${SITE_URL}/id/game/${gameSlug(c.game)}/`);

/**
 * Notifikasi tak boleh mendahului situs. Commit data memicu build Cloudflare
 * (fetch ulang + build + deploy ≈ 1-3 menit); kalau notif dikirim saat itu,
 * penerima mengetuk dan kodenya BELUM ADA — kesan pertamanya: bohong.
 *
 * Bukan sekadar sleep tetap: halaman Kode di situs live di-poll sampai salah
 * satu kode baru benar-benar muncul. Biasanya jauh lebih cepat dari jeda tetap,
 * dan otomatis menyesuaikan saat deploy sedang lambat. Kalau melewati batas
 * tunggu, notif tetap dikirim — telat lebih baik daripada hilang.
 */
async function tungguSitusSegar(codes, { maksDetik = 360, jedaDetik = 20 } = {}) {
  // Dicek di halaman yang PERSIS akan dibuka penerima notifikasi — rumus URL-nya
  // sama dengan yang dipakai payload di bawah. Dulu selalu menunjuk
  // /id/kode-redeem/, padahal halaman itu HANYA memuat kode MOBILE: diuji 4 Agu
  // 2026, 20 dari 20 sampel mobile ada di sana, 0 dari 20 sampel Roblox. Karena
  // mayoritas kode baru sekarang Roblox, pengecekannya menunggu sesuatu yang tak
  // akan pernah muncul → SELALU mentok 360 detik (terlihat di 4 dari 5 run
  // terakhir yang punya kode baru), membakar 6 menit lalu mengirim juga.
  const target = codes.slice(0, 5).filter((c) => c.code).map((c) => ({
    code: c.code,
    url: halamanKode(c),
  }));
  if (target.length === 0) return;
  const batas = Date.now() + maksDetik * 1000;
  let putaran = 0;
  while (Date.now() < batas) {
    putaran++;
    for (const t of target.slice(0, 3)) { // maks 3 halaman per putaran — cukup, jangan membanjiri
      try {
        const r = await fetch(t.url, { headers: { "cache-control": "no-cache" } });
        if (r.ok && (await r.text()).includes(t.code)) {
          console.log(`push-notify: situs sudah memuat kode baru (${t.code}) setelah ${putaran} pengecekan.`);
          return;
        }
      } catch { /* jaringan goyang → coba lagi */ }
    }
    await new Promise((r) => setTimeout(r, jedaDetik * 1000));
  }
  console.log(`push-notify: ⚠ situs belum memuat kode baru setelah ${maksDetik}s — notifikasi tetap dikirim.`);
}

/** Event yang berakhir di jendela pengingat run ini (lihat kepala berkas). */
export async function eventReminders(nowMs = Date.now()) {
  const HOUR = 3600e3;
  const H = Math.floor(nowMs / HOUR) * HOUR;
  try {
    const ev = JSON.parse(await readFile(resolve(HERE, "data/events.json"), "utf8")).events ?? [];
    return ev.filter((e) => {
      const end = Date.parse(e.endsAt ?? "");
      const start = Date.parse(e.startsAt ?? "");
      return end > H + 24 * HOUR && end <= H + 25 * HOUR && !(start > nowMs);
    });
  } catch {
    return [];
  }
}

/**
 * Kode Roblox baru run ini: ditandai platform + slug-nya (id ≠ slug) untuk URL /roblox/<slug>. Kode like yang batas
 * like-nya sudah lewat dibuang: sumbernya bisa telat mencatatnya, dan di halaman gamenya kode itu sudah di arsip
 * (Blind But Dangerous 32klikes, 31 Des 2026: baru tercatat di 33.119 like, saat 33KLIKES sudah menggantikannya).
 */
export async function kodeRobloxBaru(dir = resolve(HERE, "data")) {
  const baca = (f, cadangan) => readFile(resolve(dir, f), "utf8").then(JSON.parse).catch(() => cadangan);
  const rb = (await baca("new-roblox-codes.json", {})).codes ?? [];
  if (!rb.length) return [];
  const habis = kodeLikeHabis(await baca("like-roblox.json", null));
  const mati = (c) => habis.has(`${c.game}:${String(c.code).toLowerCase()}`);
  const buang = rb.filter(mati);
  if (buang.length) console.log(`push-notify: ${buang.length} kode like sudah lewat batasnya, tak dikirim: ${buang.map((c) => `${c.game}:${c.code}`).join(", ")}`);
  const games = (await baca("roblox-codes.json", {})).games ?? {};
  return rb.filter((c) => !mati(c)).map((c) => ({ ...c, platform: "roblox", gameSlug: games[c.game]?.slug ?? c.game }));
}

async function main() {
  if (!DRY && (!VAPID_PUBLIC || !VAPID_PRIVATE || !PUSH_SECRET)) {
    console.log("push-notify: VAPID/PUSH_SECRET belum lengkap — dilewati.");
    return;
  }

  let codes = [];
  try {
    codes = JSON.parse(await readFile(resolve(HERE, "data/new-codes.json"), "utf8")).codes ?? [];
  } catch {
    /* tak ada kode mobile baru — mungkin ada kode Roblox baru di bawah */
  }
  // Subscriber yg memilih game Roblox (id) di picker menerimanya.
  codes.push(...(await kodeRobloxBaru()));
  const reminders = await eventReminders();
  if (DRY) {
    console.log(`push-notify --dry: ${codes.length} kode baru, ${reminders.length} pengingat event:`);
    for (const e of reminders) console.log(`  · [${e.game}] ${T(e.title)} — berakhir ${e.endsAt}`);
    return;
  }
  if (codes.length === 0 && reminders.length === 0) {
    console.log("push-notify: tak ada kode baru & tak ada event yang berakhir besok.");
    return;
  }

  if (codes.length) await tungguSitusSegar(codes);

  const res = await fetch(`${SITE_URL}/api/list`, { headers: { authorization: `Bearer ${PUSH_SECRET}` } });
  if (!res.ok) {
    console.log(`push-notify: gagal ambil subscription (HTTP ${res.status}).`);
    return;
  }
  const subs = await res.json();
  if (!subs.length) {
    console.log("push-notify: belum ada subscriber.");
    return;
  }

  webpush.setVapidDetails(VAPID_SUBJECT, VAPID_PUBLIC, VAPID_PRIVATE);

  const msgFor = (c) => ({
    title: `Kode ${c.gameName} baru!`,
    body: c.reward ? `${c.code} — ${c.reward}` : c.code,
    url: halamanKode(c),
    tag: `kodegg-${c.code}`,
  });
  // Pengingat: teks netral zona waktu ("±24 jam") — server tak tahu zona penerima.
  const msgEvent = (e) => ({
    title: `${e.gameName}: event berakhir besok`,
    body: `${T(e.title)} — tinggal ±24 jam lagi.`,
    url: `${SITE_URL}/id/game/${gameSlug(e.game)}/#event`,
    tag: `kodegg-ev-${e.game}-${Date.parse(e.endsAt)}-${T(e.title).length}`,
  });

  let sent = 0;
  let pruned = 0;
  for (const entry of subs) {
    // Kompat: entri baru = {sub, games}; lama = subscription polos (→ semua game).
    const sub = entry && entry.sub ? entry.sub : entry;
    const games = Array.isArray(entry?.games) ? entry.games : [];
    const types = Array.isArray(entry?.types) ? entry.types : ["codes"];
    const wantsAll = games.length === 0;

    // Yang relevan buat subscriber ini (sesuai pilihan game & jenis notifnya).
    const mine = !types.includes("codes") ? [] : wantsAll ? codes : codes.filter((c) => games.includes(c.game));
    const mineEv = !types.includes("events") ? [] : wantsAll ? reminders : reminders.filter((e) => games.includes(e.game));
    if (mine.length === 0 && mineEv.length === 0) continue;

    const messages = mine.slice(0, MAX).map(msgFor);
    if (mine.length > MAX) {
      messages.push({
        title: "KodeGG",
        body: `+${mine.length - MAX} kode baru lainnya. Buka untuk lihat semua.`,
        url: `${SITE_URL}/id/kode-redeem`,
        tag: "kodegg-more",
      });
    }
    messages.push(...mineEv.slice(0, 2).map(msgEvent));
    if (mineEv.length > 2) {
      messages.push({
        title: "KodeGG",
        body: `+${mineEv.length - 2} event lain berakhir besok. Buka kalender.`,
        url: `${SITE_URL}/id/kalender/`,
        tag: "kodegg-ev-more",
      });
    }

    for (const m of messages) {
      try {
        await webpush.sendNotification(sub, JSON.stringify(m));
        sent += 1;
      } catch (err) {
        if (err.statusCode === 404 || err.statusCode === 410) {
          await fetch(`${SITE_URL}/api/subscribe`, {
            method: "DELETE",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ endpoint: sub.endpoint }),
          }).catch(() => {});
          pruned += 1;
          break; // subscription mati → berhenti kirim ke sini
        }
      }
    }
  }
  console.log(`push-notify: ${sent} notifikasi terkirim, ${pruned} subscription mati dihapus (${subs.length} subscriber, ${codes.length} kode baru, ${reminders.length} pengingat event).`);
}

// Hanya jalan bila dieksekusi langsung (bukan saat di-import untuk uji).
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main().catch((e) => {
  console.error("push-notify error:", e.message);
  process.exit(0); // jangan gagalkan Actions karena notifikasi
});
