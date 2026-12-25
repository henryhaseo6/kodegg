// Aplikasi (PWA) dibuka dalam bahasa yang terakhir dipilih. Salah di sini berarti pengunjung browser ikut
// dialihkan, atau aplikasinya berputar-putar antara /id/ dan /en/.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { bahasaApp } from "../src/lib/bahasa-app.mjs";

/** Satu perangkat; `buka` = satu halaman di jendela yang sama, `tutup` = aplikasinya ditutup. */
function perangkat({ app = true, online = true, ios = false } = {}) {
  const gudang = () => { const m = new Map(); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)), clear: () => m.clear(), m }; };
  const lokal = gudang(), sesi = gudang(), jalan = new Function(`return ${bahasaApp}`)(); // persis cara Base.astro memasangnya
  let klik = null;
  return {
    lokal, tutup: () => sesi.clear(),
    buka(alamat) {
      const u = new URL(alamat, "https://kodegg.com"); let ke = null;
      klik = null;
      jalan({
        navigator: { onLine: online, ...(ios ? { standalone: true } : {}) }, localStorage: lokal, sessionStorage: sesi,
        matchMedia: (q) => ({ matches: app && !ios && q.includes("standalone") }),
        location: { pathname: u.pathname, search: u.search, replace: (t) => { ke = t; } },
        document: { addEventListener: (_, f) => { klik = f; } },
      });
      return ke;
    },
    pilih: (l) => klik?.({ target: { closest: (s) => (s === ".kg-lang a[hreflang]" ? { hreflang: l } : null) } }),
  };
}

test("bahasa yang dipilih di aplikasi dipakai lagi waktu aplikasinya dibuka", () => {
  for (const p of [perangkat(), perangkat({ ios: true })]) {
    assert.equal(p.buka("/id/"), null, "belum pernah memilih: ikut bahasa waktu dipasang");
    p.pilih("en"); p.tutup();
    assert.equal(p.buka("/id/"), "/en/");
    assert.equal(p.buka("/en/"), null, "tak berputar balik");
    p.pilih("id"); p.tutup();
    assert.equal(p.buka("/id/"), null);
  }
});

test("hanya halaman pertama, hanya beranda, dan tidak waktu offline", () => {
  const p = perangkat();
  p.buka("/id/"); p.pilih("en");
  assert.equal(p.buka("/id/"), null, "tombol kembali ke beranda lama tetap bekerja");
  p.tutup();
  assert.equal(p.buka("/id/roblox/grimwilds/"), null, "tautan notifikasi");
  const off = perangkat({ online: false });
  off.lokal.setItem("kodegg:bahasa", "en");
  assert.equal(off.buka("/id/"), null);
});

test("di browser tak ada yang dialihkan atau disimpan; isi tersimpan yang aneh diabaikan", () => {
  const b = perangkat({ app: false });
  b.lokal.setItem("kodegg:bahasa", "en");
  assert.equal(b.buka("/id/"), null);
  b.pilih("id");
  assert.equal(b.lokal.getItem("kodegg:bahasa"), "en");
  const p = perangkat();
  p.lokal.setItem("kodegg:bahasa", "//situs-lain.com");
  assert.equal(p.buka("/id/"), null);
});

test("selektor tombol bahasa masih ada di header, dan halaman Privasi menyebutkannya", () => {
  const baca = (f) => readFileSync(new URL(`../src/${f}`, import.meta.url), "utf8");
  assert.match(baca("components/Header.astro"), /class="kg-lang"[\s\S]{0,160}<a href=\{paths\[l\]\} hreflang=\{l\}/);
  assert.match(baca("layouts/Base.astro"), /<script is:inline set:html=\{`\(\$\{bahasaApp\}\)\(window\)`\} \/>/);
  const p = baca("components/PrivasiPage.astro");
  assert.match(p, /bahasa yang terakhir kamu pilih juga disimpan/); assert.match(p, /the language you last picked is also kept/);
});
