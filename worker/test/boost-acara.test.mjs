// Boost yang sudah dinyalakan developer untuk seluruh game bukan hadiah kode (Anime Crusaders X, 21 & 24 Des 2026).
import test from "node:test";
import assert from "node:assert/strict";
import { tanpaBoostAcara } from "../src/boost-acara.mjs";
import { kodeDariPengumuman } from "../src/discord-kode.mjs";
import { bacaKodeAi, bandingkan, hadiahSah, tinjauKode } from "../src/kode-ai.mjs";
import { kodeDiscord, pengumumanPertama } from "../src/sources/discord-resmi.mjs";

const GAME = "\n\nGame Link:  https://www.roblox.com/games/107573139811370/Anime-Crusaders\n\n||@everyone ||\n[❄️CHRISTMAS🎁] Anime Crusaders X\n💫 NEW CODE at 500K Likes 💫 ⭐ NEW CODE at 2M Favorites ⭐";
const EVE = "Merry Christmas to everyone to who celebrates it, for this occasion we've activated a **250%** currency boost ONLY for this weekend do NOT miss it ( This will be our final major boost )\n\nUse Code:  `MERRYCHRISTMASEVEAC`" + GAME;
const RUKIA = "# Snowflake Currency boost\n\nTo help out with the grind we've activated a **70%** currency boost that's only available for the next 4 days\n\nUse Code: `CHRISTMASSPIRITRUKIA`" + GAME;
const KASUS = [["MERRYCHRISTMASEVEAC", EVE, "250% currency boost"], ["CHRISTMASSPIRITRUKIA", RUKIA, "70% currency boost"]];

const klien = (hasil) => ({ messages: { create: async () => ({ stop_reason: "end_turn", usage: {}, content: [{ type: "text", text: JSON.stringify({ hasil }) }] }) } });
const waktu = "2026-12-24T13:00:54Z", now = Date.parse("2026-12-25T00:00:00Z");
const P = (x) => ({ id: "1", waktu, game: "anime-crusaders", platform: "roblox", server: "Anime Crusaders X", url: "https://discord.com/channels/1/2/3", kandidat: [], ...x });
const cuplikan = (t) => t.replace(/\s+/g, " ").trim().slice(0, 280);

test("dua pengumuman ACX: boost yang diaktifkan developer tak jadi hadiah di jalur mana pun", async () => {
  for (const [code, teks, salah] of KASUS) {
    const k = code.toLowerCase();
    assert.equal(kodeDariPengumuman(teks, { asal: "Anime Crusaders X #announcements" }).kode[0].reward, null, "pembaca aturan");
    assert.equal(hadiahSah(teks, salah, [], code), null);
    const r = await bacaKodeAi(klien([{ id: "1", kode: [{ kode: code, hadiah: salah }], mati: [], ragu: [] }]), [{ id: "1", teks }], { model: "x" });
    assert.deepEqual([r.hasil["1"].kode, r.hasil["1"].hadiah], [[code], {}], "bacaan AI: kodenya tetap, hadiahnya kosong");
    const t = await tinjauKode(klien([{ id: "1", putusan: [{ teks: code, alasan: "-", putusan: "kode", hadiah: salah }] }]), [{ id: "1", teks, dipertanyakan: [code] }], { model: "x" });
    assert.deepEqual([t.tinjau["1"][k], t.hadiah], ["kode", {}], "peninjau");
    const lama = bandingkan(P({ kode: [{ code, reward: null, endsAt: null }] }), { kode: [code], hadiah: { [k]: salah }, mati: [], ragu: [] }, null, teks);
    assert.equal(lama.kode[0].reward, null, "hasil AI yang terlanjur tersimpan");
  }
});

test("feed yang terlanjur salah: hadiahnya kosong, juga lewat pengumuman ulang", () => {
  for (const [code, teks, salah] of KASUS) {
    const pesan = [P({ kode: [{ code, reward: salah, endsAt: null }], cuplikan: cuplikan(teks) })];
    const aktif = (daftar) => kodeDiscord({ pesan: daftar }, { platform: "roblox", now, manual: [] }).aktif.get("anime-crusaders");
    assert.deepEqual(aktif(pesan).map((x) => [x.code, x.reward]), [[code, null]]);
    const ulang = P({ id: "2", waktu: "2026-12-24T14:00:00Z", kode: [{ code, reward: null, endsAt: null }], cuplikan: `Use Code: ${code}` });
    assert.deepEqual(aktif([...pesan, ulang]).map((x) => x.reward), [null], "hadiah lama tak dipakai lagi");
    assert.equal(pengumumanPertama({ pesan }, { platform: "roblox", manual: [] }).get(`anime-crusaders:${code.toLowerCase()}`).reward, null);
  }
});

test("kode yang memang memberi boost tetap berhadiah", () => {
  for (const [teks, hadiah, code] of [
    ["CODE: 2x Luck Boost", "2x Luck Boost", ""],
    ["LUCKYDAY - 2x Luck Boost", "2x Luck Boost", "LUCKYDAY"],
    ["Use code LUCKYDAY for a 2x Luck Boost", "2x Luck Boost", "LUCKYDAY"],
    ["Use code LUCKYDAY to activate a 2x Luck Boost!", "2x Luck Boost", "LUCKYDAY"],
    ["2x Luck Boost code is now live!\nLUCKYDAY", "2x Luck Boost", "LUCKYDAY"],
    ["New code is live: LUCKYDAY - 2x Luck Boost", "2x Luck Boost", "LUCKYDAY"],
    ["A 2x Luck Boost is now active with LUCKYDAY", "2x Luck Boost", "LUCKYDAY"],
    ["We've activated a 2x Luck Boost!\nUse code LUCKYDAY to claim it", "2x Luck Boost", "LUCKYDAY"],
    ["The event is live!\n10KMEMBERS :- 5x cash boost for 20 minutes", "5x cash boost for 20 minutes", "10KMEMBERS"],
    ["2x Luck Boost is live this weekend!\n\nNew code\nLUCKYDAY\n2x Luck Boost", "2x Luck Boost", "LUCKYDAY"],
    ["We've activated 2x Luck!\nUse code LUCKYDAY for 500 Gems", "500 Gems", "LUCKYDAY"],
  ]) {
    assert.equal(tanpaBoostAcara(teks, hadiah, code), hadiah, teks);
    assert.equal(hadiahSah(teks, hadiah, [], code), hadiah, teks);
  }
  assert.equal(kodeDariPengumuman("Use code: LUCKYDAY for a 2x Luck Boost").kode[0].reward, "2x Luck Boost");
});

test("boost acara di kalimat yang sama dengan ajakan, dan hadiah campuran", () => {
  assert.equal(tanpaBoostAcara("2x Luck is now live! Use code LUCKYDAY", "2x Luck", "LUCKYDAY"), null);
  assert.equal(tanpaBoostAcara("We have activated a 50% cash boost, use code LUCKYDAY", "50% cash boost", "LUCKYDAY"), null);
  assert.equal(tanpaBoostAcara("We've activated a 2x Luck boost!\nUse code LUCKYDAY for 500 Gems", "2x Luck boost + 500 Gems", "LUCKYDAY"), "500 Gems");
  assert.equal(tanpaBoostAcara("x", null), null);
  assert.equal(tanpaBoostAcara(undefined, "500 Gems"), "500 Gems", "tanpa teks → apa adanya");
});
