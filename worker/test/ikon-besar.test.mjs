// Helper ikon besar video (video/ikon-besar.mjs) — fetch palsu, tanpa jaringan.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { urlSah, ikonRobloxBesar, ikonMobileBesar } from "../video/ikon-besar.mjs";

const png = (n) => Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), Buffer.alloc(n)]);
const jawab = (body) => ({ ok: true, json: async () => body, arrayBuffer: async () => body });

test("urlSah: hanya state Completed", () => {
  const r = urlSah([
    { targetId: 1, state: "Completed", imageUrl: "u1" },
    { targetId: 2, state: "Blocked", imageUrl: "u2-pengganti" },
    { targetId: 3, state: "Pending", imageUrl: null },
  ]);
  assert.deepEqual(r, { 1: "u1" });
});

test("ikonRobloxBesar: unduh yang sah, tolak Blocked & gambar kosong, pakai cache", async () => {
  const dir = mkdtempSync(join(tmpdir(), "ikon-"));
  let panggilan = 0;
  const fetchFn = async (url) => {
    panggilan += 1;
    if (url.includes("thumbnails.roblox.com"))
      return jawab({
        data: [
          { targetId: 10, state: "Completed", imageUrl: "https://cdn/10" },
          { targetId: 20, state: "Blocked", imageUrl: "https://cdn/20" },
          { targetId: 30, state: "Completed", imageUrl: "https://cdn/30" },
        ],
      });
    if (url.endsWith("/10")) return jawab(png(8000));
    if (url.endsWith("/30")) return jawab(png(200)); // thumbnail kosong ~250 byte
    throw new Error("tak terduga " + url);
  };
  const r = await ikonRobloxBesar([10, 20, 30, null], { dir, fetchFn });
  assert.deepEqual(Object.keys(r), ["10"]);
  assert.ok(existsSync(r["10"]));
  const sebelum = panggilan;
  const lagi = await ikonRobloxBesar([10], { dir, fetchFn });
  assert.equal(lagi["10"], r["10"]);
  assert.equal(panggilan, sebelum); // dari cache, tak ada fetch
});

test("ikonRobloxBesar: API gagal → hasil kosong (pakai ikon situs)", async () => {
  const dir = mkdtempSync(join(tmpdir(), "ikon-"));
  const r = await ikonRobloxBesar([5], { dir, fetchFn: async () => { throw new Error("jaringan"); } });
  assert.deepEqual(r, {});
});

test("ikonMobileBesar: webp ada → path, tak ada → null", () => {
  const dir = mkdtempSync(join(tmpdir(), "ikon-"));
  writeFileSync(join(dir, "gi.webp"), "x");
  assert.equal(ikonMobileBesar("gi", { dir }), join(dir, "gi.webp"));
  assert.equal(ikonMobileBesar("hsr", { dir }), null);
});
