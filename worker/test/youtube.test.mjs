// Sumber kode resmi dari feed RSS YouTube (src/sources/youtube.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { parseYoutube, masaBerlaku, bacaFeed } from "../src/sources/youtube.mjs";

const entri = ({ judul, desk, terbit, id = "abc" }) => `<entry>
  <title>${judul}</title>
  <link rel="alternate" href="https://www.youtube.com/watch?v=${id}"/>
  <published>${terbit}</published>
  <media:group><media:description>${desk}</media:description></media:group>
</entry>`;
const feed = (...e) => `<?xml version="1.0"?><feed>${e.join("\n")}</feed>`;
const META = { name: "Honkai Impact 3rd" };
const NOW = Date.parse("2026-12-16T14:00:00Z");

test("masa berlaku: tahun eksplisit, tahun tersirat, dan pergantian tahun", () => {
  assert.equal(masaBerlaku("※ Kiana&#39;s Gift Validity: Today ~ 23:59, JAN 6, 2027 (UTC+8)", "2026-12-07T11:00:19+00:00"), "2027-01-06T15:59:59.000Z");
  assert.equal(masaBerlaku("※ Susannah's Gift Validity: Today ~ 23:59, DEC 29 (UTC+8)", "2026-11-29T11:00:03+00:00"), "2026-12-29T15:59:59.000Z");
  assert.equal(masaBerlaku("Gift Validity: Today ~ 23:59, JAN 5 (UTC+8)", "2026-12-06T11:00:00+00:00"), "2027-01-05T15:59:59.000Z");
  assert.equal(masaBerlaku("Download: GLB", "2026-12-06T11:00:00+00:00"), null);
});

test("kode ulang tahun HI3: aktif dengan endsAt resmi, tanggal = waktu video terbit", () => {
  const xml = feed(entri({ judul: "Happy birthday, Kiana!", terbit: "2026-12-07T11:00:19+00:00", id: "k1",
    desk: "Let&#39;s send her our best wishes: Happy birthday, Kiana!\n\nKiana&#39;s Gift: N61QCLK6JK\n※ Kiana&#39;s Gift Validity: Today ~ 23:59, JAN 6, 2027 (UTC+8)\n\n#HonkaiImpact3rd" }));
  const { items, expiredItems } = parseYoutube(xml, "hi3", META, NOW);
  assert.equal(expiredItems.length, 0);
  assert.equal(items.length, 1);
  assert.deepEqual(
    { code: items[0].code, endsAt: items[0].endsAt, date: items[0].date, source: items[0].source, url: items[0].sourceUrl, reward: items[0].reward },
    { code: "N61QCLK6JK", endsAt: "2027-01-06T15:59:59.000Z", date: "2026-12-07T11:00:19.000Z", source: "YouTube", url: "https://www.youtube.com/watch?v=k1", reward: null },
  );
});

test("kode yang masa berlakunya lewat → expired; video terlalu tua diabaikan", () => {
  const xml = feed(
    entri({ judul: "Happy birthday, Elysia!", terbit: "2026-11-11T11:00:09+00:00", desk: "Elysia&#39;s Gift: ZBL0W0QI8T\n※ Elysia&#39;s Gift Validity: Today ~ 23:59, DEC 11 (UTC+8)" }),
    entri({ judul: "Happy birthday, Carole!", terbit: "2026-09-23T11:00:06+00:00", desk: "Carole&#39;s Gift: BV8FVTZX6K\n※ Carole&#39;s Gift Validity: Today ~ 23:59, OCT 23 (UTC+8)" }),
  );
  const { items, expiredItems } = parseYoutube(xml, "hi3", META, NOW);
  assert.equal(items.length, 0);
  assert.deepEqual(expiredItems.map((x) => [x.code, x.expiredAt]), [["ZBL0W0QI8T", "2026-12-11T15:59:59.000Z"]]);
});

test("pembacaan ketat: nama karakter/event di judul & tagar bukan kode", () => {
  const xml = feed(entri({ judul: "Version 7.3 Now Available #Anastasya #TheWorldSheLoves", terbit: "2026-12-16T03:00:00+00:00",
    desk: "Don&#39;t miss the exclusive redemption code from Hyperion Lounge!\n#NEWFEDERATION\nGLB: https://hoyo.link/cdsICNAd\nJoin Official Discord Server:\nhttps://discord.gg/hi3" }));
  assert.deepEqual(parseYoutube(xml, "hi3", META, NOW), { items: [], expiredItems: [] });
});

test("baris 'Code:' tanpa masa berlaku hanya dipercaya dari video ≤14 hari", () => {
  const baru = entri({ judul: "Livestream", terbit: "2026-12-10T12:00:00+00:00", desk: "Redemption Code: AB12CD34EF" });
  const lama = entri({ judul: "Livestream lama", terbit: "2026-11-20T12:00:00+00:00", desk: "Code: ZZ98YY76XX" });
  const { items } = parseYoutube(feed(baru, lama), "hi3", META, NOW);
  assert.deepEqual(items.map((x) => [x.code, x.endsAt]), [["AB12CD34EF", null]]);
});

test("bacaFeed mengurai entri RSS", () => {
  const v = bacaFeed(feed(entri({ judul: "A &amp; B", terbit: "2026-12-01T00:00:00+00:00", desk: "x" })));
  assert.equal(v.length, 1);
  assert.equal(v[0].judul, "A & B");
});
