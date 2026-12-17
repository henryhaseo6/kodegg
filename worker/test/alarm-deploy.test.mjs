// Alarm situs tidak ter-deploy (src/alarm-deploy.mjs) — logika murni, tanpa GitHub API.
import { test } from "node:test";
import assert from "node:assert/strict";
import { cekDeploy, rencanaAlarmDeploy, waktuBuild, isiIssue } from "../src/alarm-deploy.mjs";

const NOW = Date.parse("2026-12-24T12:00:00Z");
const jamLalu = (j) => NOW - j * 36e5;
let n = 0;
const commit = (jam, pesan = "chore: update data (kode/event/berita)") => ({ waktuMs: jamLalu(jam), sha: `sha${++n}`.padEnd(40, "0"), pesan });

test("waktuBuild membaca v base36 dari cari-kode.json", () => {
  assert.equal(new Date(waktuBuild("mxr80sbc")).toISOString(), "2026-12-17T07:11:27.576Z");
  assert.equal(waktuBuild(undefined), null);
  assert.equal(waktuBuild("zz"), null);
});

test("situs live lebih baru dari semua commit deploy → ok", () => {
  const s = cekDeploy({ commits: [commit(5), commit(3)], liveMs: jamLalu(2.5), now: NOW });
  assert.equal(s.basi, false);
  assert.equal(s.terlewat.length, 0);
});

test("commit [skip ci] dan commit < 90 menit tidak dihitung terlewat", () => {
  const s = cekDeploy({
    commits: [commit(8, "ci: rem build [skip ci]"), commit(6, "chore(ikon): x [skip ci]"), commit(1)],
    liveMs: jamLalu(10),
    now: NOW,
  });
  assert.equal(s.basi, false);
  assert.equal(s.terlewat.length, 0);
});

test("satu build gagal sesaat → belum alarm", () => {
  const s = cekDeploy({ commits: [commit(5), commit(2)], liveMs: jamLalu(6), now: NOW });
  assert.equal(s.terlewat.length, 2);
  assert.equal(s.basi, true); // 2 commit, 6 jam basi
  const s1 = cekDeploy({ commits: [commit(5)], liveMs: jamLalu(6), now: NOW });
  assert.equal(s1.basi, false); // cuma 1 commit terlewat
  const s2 = cekDeploy({ commits: [commit(2), commit(1.6)], liveMs: jamLalu(2.5), now: NOW });
  assert.equal(s2.basi, false); // situs baru 2,5 jam tak berubah
});

test("hitung build bulan ini hanya commit tanpa [skip ci] sejak tanggal 1 UTC", () => {
  const awal = Date.parse("2026-12-01T00:00:00Z");
  const s = cekDeploy({
    commits: [
      { waktuMs: awal - 60e3, sha: "a", pesan: "nov" },
      { waktuMs: awal + 60e3, sha: "b", pesan: "des" },
      { waktuMs: awal + 120e3, sha: "c", pesan: "des [skip ci]" },
    ],
    liveMs: NOW,
    now: NOW,
  });
  assert.equal(s.buildBulanIni, 1);
});

test("rencana: buka, diam bila isi sama, tutup saat pulih, diam bila situs tak terbaca", () => {
  const basi = cekDeploy({ commits: [commit(9), commit(4)], liveMs: jamLalu(10), now: NOW });
  const buka = rencanaAlarmDeploy(basi, null, { mention: "henryhaseo6" });
  assert.equal(buka.aksi, "buka");
  assert.match(buka.body, /2 commit/);
  assert.match(buka.body, /@henryhaseo6/);
  assert.equal(rencanaAlarmDeploy(basi, { body: buka.body }, { mention: "henryhaseo6" }).aksi, "diam");

  const pulih = cekDeploy({ commits: [commit(9)], liveMs: jamLalu(1), now: NOW });
  assert.equal(rencanaAlarmDeploy(pulih, { number: 7, body: buka.body }).aksi, "tutup");
  assert.equal(rencanaAlarmDeploy(pulih, null).aksi, "diam");

  const takTerbaca = cekDeploy({ commits: [commit(9), commit(4)], liveMs: null, now: NOW });
  assert.equal(rencanaAlarmDeploy(takTerbaca, { number: 7, body: buka.body }).aksi, "diam");
});

test("isi issue menyebut lewat 500 bila jatah bulan ini habis", () => {
  const commits = Array.from({ length: 510 }, (_, i) => commit(5 + i * 0.1));
  const s = cekDeploy({ commits, liveMs: jamLalu(60), now: NOW });
  assert.equal(s.basi, true);
  assert.match(isiIssue(s), /sudah lewat 500/);
});
