// Tanggal & sidik halaman di sitemap (lib/sitemap.mjs), memakai data yang ter-commit.
import test from "node:test";
import assert from "node:assert/strict";
import { semuaCatatan } from "../src/lib/catatan.mjs";
import { catatanUbahMs, daftarSidik, isiSitemap, sidikIsi } from "../src/lib/sitemap.mjs";

test("sidik: berubah bersama isinya, tidak bersama tanggal pembaruannya, dan kosong bila tak ada isinya", () => {
  const c = { diperbarui: "2026-12-20T00:00:00Z", ringkas: { id: "a", en: "b" } };
  assert.equal(sidikIsi([c, []]), sidikIsi([{ ...c, diperbarui: "2026-12-21T00:00:00Z", diperbaruiBot: "2026-12-21T01:00:00Z" }, []]));
  assert.notEqual(sidikIsi([c, []]), sidikIsi([{ ...c, ringkas: { id: "a", en: "c" } }, []]));
  assert.notEqual(sidikIsi([c, []]), sidikIsi([c, ["KODE1"]]));
  assert.equal(sidikIsi([null, [], undefined]), undefined);
});

test("tanggal catatan: yang terbaru antara tulisan kita dan bot", () => {
  assert.equal(catatanUbahMs({ diperbarui: "2026-12-20T00:00:00Z", diperbaruiBot: "2026-12-21T00:00:00Z" }), Date.parse("2026-12-21T00:00:00Z"));
  assert.equal(catatanUbahMs(null), 0);
});

test("halaman kode tak pernah bertanggal lebih tua dari catatannya, dan tiap halaman bercatatan punya sidik", async () => {
  const isi = await isiSitemap(), hariIni = new Date().toISOString().slice(0, 10);
  const halaman = new Map([...isi.game, ...isi.roblox].map((e) => [e.paths.id, e]));
  let dicek = 0;
  for (const [id, c] of semuaCatatan()) {
    const e = halaman.get(`/id/roblox/${id}`) ?? halaman.get(`/id/game/${id}`);
    if (!e) continue; // slug-nya lain, atau halamannya noindex
    const d = c.diperbarui.slice(0, 10);
    assert.ok(e.lastmod >= (d < hariIni ? d : hariIni), `${id}: sitemap ${e.lastmod}, catatan ${d}`);
    assert.ok(e.sidik, id);
    dicek++;
  }
  assert.ok(dicek >= 20, `cuma ${dicek} game`);
  for (const e of [...isi.game, ...isi.roblox, ...isi.panduan]) assert.ok(e.lastmod <= hariIni, e.paths.id);
  for (const e of isi.panduan) assert.ok(e.sidik, e.paths.id);
  const s = daftarSidik(isi);
  assert.deepEqual(s, daftarSidik(await isiSitemap()), "sidiknya sama di dua build berturut-turut");
  for (const [idn, [en]] of Object.entries(s.halaman)) assert.ok(idn.startsWith("/id/") && en.startsWith("/en/") && idn.endsWith("/") && en.endsWith("/"), idn);
});
