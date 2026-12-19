// Kode yang jelas ditulis di dalam kalimat tapi dulu lewat tanpa jejak (src/discord-kode.mjs →
// kodeDiKalimat): dilaporkan ke email, tak pernah dipasang sendiri. Kalimat nyata Discord Repotted.
import { test } from "node:test";
import assert from "node:assert/strict";
import { kodeDariPengumuman, kodeDiKalimat } from "../src/discord-kode.mjs";
import { catatPesan } from "../baca-discord.mjs";

const pesan = (kanal, content, kenal = []) => catatPesan({ id: "1583786790748291094", timestamp: "2026-12-19T12:00:00Z", content, author: { username: `Repotted #${kanal}` }, message_reference: { guild_id: "1416561349387096237" } }, new Map([["illegal-soccer", new Set(kenal)], ["overkill", new Set(kenal)]]));
const ragu = (m) => (m.ragu ?? []).map((r) => r.code);

test("tiga kalimat Repotted: dilaporkan, tidak dipasang", () => {
  for (const [kanal, teks, kode] of [
    ["update-log", 'Redeem codes!\n   * Use code "Discord" for an exclusive player card\n   * Type codes into the new "Codes" section at the top of Settings for free items & coins', "Discord"],
    ["overkill-update-log", '   * New reward available for 1000 free tokens (use server code "Repotted")', "Repotted"],
    ["announcements", "The code in the shop is Repotted ", "Repotted"],
  ]) {
    const m = pesan(kanal, teks);
    assert.deepEqual([m.kode, ragu(m)], [[], [kode]], teks);
    assert.deepEqual(ragu(pesan(kanal, teks, [kode.toLowerCase()])), [], "yang sudah kita punya tak diemailkan");
  }
});

test("kode yang sudah terbaca aturan biasa tak dilaporkan dua kali", () => {
  const r = kodeDariPengumuman('Use code "Snowball26" for free coins');
  assert.deepEqual([r.kode.map((k) => k.code), r.polos], [["Snowball26"], undefined]);
});

test("bukan kode game: keadaan kode, kode kreator, undangan, private server, dan kode mati", () => {
  for (const t of [
    "The new code is LIVE!", "The code is Out now", "Our code is Expired.", "The code is Here", "The code is not working",
    'Use creator code "Repotted" in the shop', 'Use my referral code "FRIEND" to join', 'Join with private server code "HALLOWEEN"', 'Enter the error code "ABC" in a ticket',
    'The old code "WINTER" is gone, use code "WINTER" no more', "Read the code of conduct", "The code in the game was rewritten",
  ]) assert.deepEqual(kodeDiKalimat(t), [], t);
});

test("butir daftar promosi bukan judul daftar kode (event Jump to Animals, issue #14)", () => {
  const jump = "ADMIN ABUSE🤯\nEXCLUSIVE ANIMALS\n-NEW CODES\n-EXCLUSIVE ANIMALS\n-EGG DROPS\n-FREE PRESENTS\n-BOOSTS";
  for (const t of [jump, jump.replace(/^-/gm, "- "), jump.replace(/^-/gm, "• ")]) {
    const r = kodeDariPengumuman(t, { asal: "Roblox #event" });
    assert.deepEqual([r.kode, r.polos, r.mungkin, r.mirip], [[], undefined, undefined, undefined], t);
  }
  // Judul sungguhan tetap terbaca, juga yang bertanda butir tapi kodenya menjorok.
  for (const t of ["NEW CODES\n- SNOWFALL26\n- WINTERGIFT", "**NEW CODES**\nSNOWFALL26\nWINTERGIFT", "• New Codes\n   - SNOWFALL26\n   - WINTERGIFT", "--- NEW CODES ---\nSNOWFALL26\nWINTERGIFT"])
    assert.deepEqual(kodeDariPengumuman(t).kode.map((k) => k.code), ["SNOWFALL26", "WINTERGIFT"], t);
});
