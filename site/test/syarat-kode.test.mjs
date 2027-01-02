// Syarat kode Roblox Den tampil terpisah dari hadiahnya, diterjemahkan di halaman Indonesia (25 Des 2026).
import { test } from "node:test";
import assert from "node:assert/strict";
import { syaratKode } from "../src/lib/syarat-kode.mjs";
import { urutanKode } from "../src/lib/catatan.mjs";
import { readRobloxActive, loadRobloxGame } from "../src/lib/roblox.mjs";

test("pola yang dikenal diterjemahkan, sisanya kalimat aslinya", () => {
  for (const [en, id] of [
    ["To use this code, you must be at least level 12,500 in-game", "Perlu minimal level 12,500"],
    ["You must be level 10,000 to claim this code", "Perlu mencapai level 10,000"],
    ["For level 12,500+ only", "Perlu minimal level 12,500"],
    ["You must have 8 Gym Badges to use this code", "Perlu 8 Gym Badges"],
    ["To use this code, you must at least have 50K Rolls", "Perlu minimal 50K Rolls"],
    ['You must be in the group "Bee Swarm Simulator Club" to redeem this code.', "Perlu bergabung dengan grup Roblox Bee Swarm Simulator Club"],
    ["You must follow dj_ayden500 on Roblox to claim this code", "Perlu follow dj_ayden500 di Roblox"],
    ["You must have rolled at least once to claim this code", "Perlu sudah roll minimal sekali"],
    ["Only Roblox Premium subscribers can redeem this code", "Khusus pelanggan Roblox Premium"],
    ["You must be growing eggs to redeem this code", "You must be growing eggs to redeem this code"],
    ["Mastery 5 is required to claim this code. Make sure to add a space at the end of the code, or it won't work", "Mastery 5 is required to claim this code. Make sure to add a space at the end of the code, or it won't work"],
  ]) {
    assert.equal(syaratKode(en, "id"), id);
    assert.equal(syaratKode(en, "en"), en);
  }
});

test("level minimal dibaca dari syaratnya, termasuk yang memakai koma", () => {
  assert.deepEqual(urutanKode([{ code: "A", syarat: "For level 12,500+ only" }, { code: "B", reward: "50K gems. LEVEL REQ: 5" }, { code: "C", syarat: "You need at least 100 Rolls" }]).level, { jumlah: 2, min: 5, maks: 12500 });
});

test("tak ada kartu yang hadiahnya masih memuat syarat atau tombol Den", async () => {
  const per = new Set((await readRobloxActive()).filter((c) => c.syarat || /\.(?:You|To|Show) |Show more/.test(c.reward ?? "")).map((c) => c.game));
  for (const id of [...per].slice(0, 60)) {
    const g = await loadRobloxGame(id);
    for (const c of [...(g?.resmi ?? []), ...(g?.lain ?? [])]) assert.ok(!/Show more|\.(?:You|To) /.test(c.reward ?? ""), `${id} ${c.code}: ${c.reward}`);
  }
});
