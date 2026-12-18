// "Just released" Roblox Den: jam kode ditemukan (denSejak). Potongan halaman asli 18 Des 2026.
import { test } from "node:test";
import assert from "node:assert/strict";
import { fetchRobloxDen } from "../src/sources/robloxden.mjs";
import { mergeWithPrevious } from "../src/archive.mjs";

const baris = (kode, { status, temu, isi, badge }) => `<tr class="${status ? "untested-row table__tr--untested " : ""}filter-tags__target" ${status ? `data-untested-code="${kode}" data-untested-status="${status}" ` : ""}data-expired="false" data-search="game-codes"><td class="table__td table__td--35">${status ? '<span class="codes-list__new-badge untested-tab"><span>Just released</span></span>' : ""}<div class="copy-button" data-copy="${kode}" data-code-status="untested"><span>${kode}</span></div></td><td class="table__td table__td--35 search-term"><p class="untested-note">${temu ? `<span class="untested-ago" data-found-at="${temu}">Found 11 hours ago</span> and not tested by Roblox Den's team yet.` : isi}</p></td><td><span class="badge badge--large badge--${badge}">x</span></td></tr>`;
const HTML = `<title>Exoria Codes</title><table><tbody>${baris("LAMA1", { isi: "10 Rolls", badge: "active" })}${baris("GUILDUPDATE", { status: "untested", temu: "2026-12-17T23:09:02.075Z", badge: "untested" })}${baris("FLOOR3HYPE", { status: "passed", isi: "Rewards not confirmed. Confirmed working by Roblox Den users", badge: "untested" })}</tbody></table>`;

test("jam ditemukan dibaca dari barisnya sendiri; catatan status bukan hadiah", async () => {
  const asli = globalThis.fetch;
  globalThis.fetch = async () => ({ ok: true, text: async () => HTML });
  try {
    const { active } = await fetchRobloxDen("exoria");
    assert.deepEqual(active.map((c) => [c.code, c.denSejak ?? null, c.reward, c.date, !!c.srcNew]), [
      ["LAMA1", null, "10 Rolls", null, false],
      ["GUILDUPDATE", "2026-12-17T23:09:02.075Z", null, null, false], // date kosong → tak memicu notif/deploy
      ["FLOOR3HYPE", null, null, null, false],
    ]);
  } finally {
    globalThis.fetch = asli;
  }
});

test("diingat sesudah Den menghapusnya; ditolak bila kodenya sudah kita kenal jauh sebelum itu", () => {
  const K = { game: "exoria", sources: ["Roblox Den"], source: "Roblox Den" };
  const jalan = (item, prior, now) => mergeWithPrevious([{ ...K, ...item }], [], { active: prior ? [{ ...K, ...prior }] : [{ ...K, code: "LAIN", firstSeenAt: "2026-11-01T00:00:00Z" }], archive: [] }, new Set(["exoria"]), now, {}).active.find((c) => c.code === item.code);
  const T = "2026-12-17T23:09:02.075Z";
  const a = jalan({ code: "BARU", denSejak: T }, null, "2026-12-18T02:00:00.000Z");
  assert.equal(a.denSejak, T);
  assert.equal(jalan({ code: "BARU" }, a, "2026-12-19T02:00:00.000Z").denSejak, T);
  // UNFAMILIAR AGONYUPDATE: Den "menemukannya" 17 Des, padahal sudah dikenal sejak 5 Des.
  assert.ok(!("denSejak" in jalan({ code: "TUA", denSejak: T }, { code: "TUA", firstSeenAt: "2026-12-05T00:00:00.000Z" }, "2026-12-18T02:00:00.000Z")));
});

test("halaman yang menyatakan tak ada kode dibedakan dari halaman yang gagal terparse", async () => {
  const asli = globalThis.fetch, tarik = (html) => { globalThis.fetch = async () => ({ ok: true, text: async () => html }); return fetchRobloxDen("x").then(() => null, (e) => e); };
  try {
    const kosong = await tarik(`<title>Anime Pixel Legends Codes</title><meta name="description" content="No working Anime Pixel Legends codes right now. New codes are added as soon as they're found."><h2>No Active Game Codes Available</h2>`);
    assert.equal(kosong.kosong, true);
    assert.equal((await tarik("<title>Exoria Codes</title><div>markup baru</div>")).kosong, false);
  } finally {
    globalThis.fetch = asli;
  }
});
