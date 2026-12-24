// kodegg.com/ memilih bahasa sesuai pengunjung (functions/index.js).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequest, pilihBahasa } from "../../functions/index.js";

const buka = (url, { negara, terima } = {}) => {
  const request = new Request(url, { headers: terima ? { "accept-language": terima } : {} });
  if (negara) Object.defineProperty(request, "cf", { value: { country: negara } });
  return onRequest({ request });
};

test("Indonesia: dari negaranya atau dari bahasa browsernya", () => {
  for (const [negara, terima] of [["ID", "en-US,en;q=0.9"], ["ID", undefined], ["AM", "id-ID,id;q=0.9,en;q=0.8"], ["US", "en-US,en;q=0.9,id;q=0.8"], ["MY", "in-ID"], [undefined, "ID"]])
    assert.equal(pilihBahasa({ negara, terima }), "id", `${negara} ${terima}`);
});

test("selain itu Inggris, termasuk perayap tanpa bahasa dan bahasa yang awalannya mirip", () => {
  for (const [negara, terima] of [["US", "en-US,en;q=0.9"], ["US", undefined], ["TH", "th-TH,th;q=0.9"], ["MY", "ms-MY,ms;q=0.9"], ["IN", "hi-IN,en-IN;q=0.9"], ["US", "*"], ["US", "en,id;q=0"], [undefined, ""]])
    assert.equal(pilihBahasa({ negara, terima }), "en", `${negara} ${terima}`);
});

test("pengalihan: 302 sekali lompat, kueri dibawa, tak di-cache", () => {
  const r = buka("https://kodegg.com/?utm_source=yt", { negara: "US", terima: "en" });
  assert.equal(r.status, 302);
  assert.equal(r.headers.get("location"), "/en/?utm_source=yt");
  assert.match(r.headers.get("cache-control"), /no-store/);
  assert.equal(buka("https://kodegg.com/", { negara: "ID" }).headers.get("location"), "/id/");
});

test("fungsi hanya jalan di / dan /api/*, dan cadangan di _redirects menuju Inggris", () => {
  const baca = (p) => readFileSync(new URL(`../../site/public/${p}`, import.meta.url), "utf8");
  assert.deepEqual(JSON.parse(baca("_routes.json")), { version: 1, include: ["/", "/api/*"], exclude: [] });
  assert.match(baca("_redirects"), /^\/\s+\/en\/\s+302$/m);
});
