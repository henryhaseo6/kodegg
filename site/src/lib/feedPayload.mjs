// Payload modal detail untuk satu item feed (event ATAU berita) — dipakai
// baris feed (FeedRow) dan daftar ringkas di Beranda, supaya semuanya membuka FeedModal
// dengan isi yang sama persis.
import { dateRange } from "./events.mjs";
import { newsDate } from "./news.mjs";

export function feedPayload(it, lang) {
  const isEvent = it.kind === "event";
  return JSON.stringify({
    kind: it.kind,
    game: it.gameName,
    type: it.type ?? "event",
    title: it.title,
    desc: it.desc ?? "",
    image: it.image ?? "",
    url: it.url ?? "",
    source: it.source ?? "",
    posted: newsDate(it.sortMs, lang),
    startsAt: it.startsAt ?? "",
    endsAt: it.endsAt ?? "",
    dates: isEvent ? dateRange(it.startsAt, it.endsAt, lang) : "",
    characters: it.characters ?? [],
    weapons: it.weapons ?? [],
    rewards: it.rewards ?? [],
  });
}

/** Untuk FeedRow: tanpa isian kosong dan tanpa yang sudah tertulis di barisnya (FeedModal membacanya dari sana). */
export function payloadBaris(it, lang) {
  const { game, title, desc, image, ...sisa } = JSON.parse(feedPayload(it, lang));
  return JSON.stringify(Object.fromEntries(Object.entries(sisa).filter(([, v]) => v.length)));
}
