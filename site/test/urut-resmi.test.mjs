// Urutan kelompok "Kode resmi" halaman game Roblox (src/lib/roblox.mjs → urutResmi).
import { test } from "node:test";
import assert from "node:assert/strict";
import { urutResmi, tanggalResmiMs } from "../src/lib/roblox.mjs";

const jam = (h) => new Date(Date.parse("2026-12-17T10:00:00Z") + h * 3600e3).toISOString();

test("kode deskripsi yang lebih baru tampil DI ATAS kode Discord (tak lagi selalu di depan)", () => {
  const daftar = [
    { code: "LAMADESK", dariDeskripsi: true, deskripsiSejak: jam(-48) },
    { code: "BARUDESK", dariDeskripsi: true, deskripsiSejak: jam(1) },
    { code: "DISCORD1", dariDiscord: true, deskripsiSejak: jam(0), discordSejak: jam(0) },
    { code: "DISCORDLAMA", dariDiscord: true, deskripsiSejak: jam(-200), discordSejak: jam(-200) },
  ];
  assert.deepEqual(urutResmi(daftar).map((c) => c.code), ["BARUDESK", "DISCORD1", "LAMADESK", "DISCORDLAMA"]);
});

test("kode yang sama di deskripsi & Discord: tanggalnya kemunculan paling awal", () => {
  assert.equal(tanggalResmiMs({ dariDeskripsi: true, dariDiscord: true, deskripsiSejak: jam(5), discordSejak: jam(0) }), Date.parse(jam(0)));
  assert.equal(tanggalResmiMs({ dariDeskripsi: true, dariDiscord: true, deskripsiSejak: jam(-3), discordSejak: jam(0) }), Date.parse(jam(-3)));
});

test("kode resmi yang juga dicatat sumber: tanggal sumber dipakai bila lebih awal; impor massal (rankMs 0) diabaikan", () => {
  assert.equal(tanggalResmiMs({ dariDiscord: true, terkonfirmasi: true, discordSejak: jam(0), rankMs: Date.parse(jam(-30)) }), Date.parse(jam(-30)));
  assert.equal(tanggalResmiMs({ dariDiscord: true, terkonfirmasi: true, discordSejak: jam(0), rankMs: 0 }), Date.parse(jam(0)));
  assert.equal(tanggalResmiMs({ code: "X" }), 0);
});

test("kode yang kuotanya mungkin habis turun ke bawah kode yang masih jalan, walau lebih baru", () => {
  const daftar = [
    { code: "HABIS", dariDiscord: true, discordSejak: jam(5), cekKuota: true },
    { code: "JALAN", dariDiscord: true, discordSejak: jam(-20) },
    { code: "JALAN2", dariDiscord: true, discordSejak: jam(0) },
  ];
  assert.deepEqual(urutResmi(daftar).map((c) => c.code), ["JALAN2", "JALAN", "HABIS"]);
});
