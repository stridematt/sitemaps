// Dec 6 2026 (Matt: "fix all of these", the 404s in Analytics): a page that would be a 404 sends the reader to the page
// that took its place, with a permanent redirect, when there is a clear one. Nothing is guessed: no match, still a 404.
// Only runs for 404s (never for a page that works, and never for the 410 of a city page with no replacement).
//   /christmas-events/<event or city>[/today|/this-weekend]  the page without the ending, if it is live; else the live
//     city guide for that event's or city's place (pages.place_id, or the place spelled in the address, e.g.
//     hiroshima-jp, new-hope-pa-christmas-events), after any move to a flagship guide
//   /christmas-train-rides/...  see trRescue (src/trains.js)
//   /blog/tag/<State>  that state's Christmas train guide; a cut-off address of a hub (/christmas-train-rid): the hub
import { trRescue } from "./trains.js";
import { museumRescue } from "./museum-search.js";   // Dec 30 2026: old museum addresses go to the museum, not to a search

const US = new Set("al ak az ar ca co ct de dc fl ga hi id il in ia ks ky la me md ma mi mn ms mo mt ne nv nh nj nm ny nc nd oh ok or pa ri sc sd tn tx ut vt va wa wv wi wy".split(" "));
const US_NAMES = { alabama: 1, alaska: 1, arizona: 1, arkansas: 1, california: 1, colorado: 1, connecticut: 1, delaware: 1, florida: 1, georgia: 1, hawaii: 1, idaho: 1, illinois: 1, indiana: 1, iowa: 1, kansas: 1, kentucky: 1, louisiana: 1, maine: 1, maryland: 1, massachusetts: 1, michigan: 1, minnesota: 1, mississippi: 1, missouri: 1, montana: 1, nebraska: 1, nevada: 1, "new-hampshire": 1, "new-jersey": 1, "new-mexico": 1, "new-york": 1, "north-carolina": 1, "north-dakota": 1, ohio: 1, oklahoma: 1, oregon: 1, pennsylvania: 1, "rhode-island": 1, "south-carolina": 1, "south-dakota": 1, tennessee: 1, texas: 1, utah: 1, vermont: 1, virginia: 1, washington: 1, "west-virginia": 1, wisconsin: 1, wyoming: 1 };
// cut-off addresses (a link or a paste that lost its end): only these hubs, and only a long enough start
const HUBS = ["/christmas-train-rides", "/christmas-live-around-the-world", "/christmas-events-for-kids", "/christmas-eve-services-near-me", "/best-christmas-gifts-for-kids"];
// old addresses with no page of their own, sent to the city they were about (place_id)
const PLACES = { "/texas-christmas-gruene-new-braunfels-cowboy-kringle": "US-TX/new-braunfels", "/travelblog/cowboy-kringle-gruene-santa-photos": "US-TX/new-braunfels" };

const memo = new Map();   // path -> { to, at } ("" = no rescue), per copy of the Worker, for 10 minutes
async function cityFor(db, placeId, preferLang) {
  if (!placeId) return null;
  const r = await db.prepare(`SELECT path FROM pages WHERE kind='city' AND status='live' AND role='main' AND place_id=?1 AND path IS NOT NULL
    ORDER BY (lang = ?2) DESC, (lang LIKE 'en%') DESC LIMIT 1`).bind(placeId, preferLang || "en-US").first();
  return r ? r.path : null;
}
async function eventsTarget(p, db) {
  const m = /^\/christmas-events\/([a-z0-9-]+)(?:\/(today|this-weekend))?$/.exec(p);
  if (!m) return null;
  const [, slug, end] = m;
  const self = "/christmas-events/" + slug;
  if (end) { const r = await db.prepare(`SELECT 1 FROM pages WHERE path=?1 AND status='live'`).bind(self).first(); if (r) return self; }
  const row = await db.prepare(`SELECT place_id, lang FROM pages WHERE slug=?1`).bind(slug).first();
  if (row && row.place_id) { const c = await cityFor(db, row.place_id, row.lang); if (c) return c; }
  // the place spelled in the address: <city>-<state or country code>, with or without "-christmas-events"
  // A two-letter ending can be a state or a country (de: Delaware or Germany, ca: California or Canada), so both are
  // tried. The city is the end of what comes before it, longest first: an event's address ends with its city
  // (ben-sharkey-christmas-show-rochester-mi: rochester, Michigan).
  const s = slug.replace(/-christmas-events$/, "");
  const pm = /^([a-z0-9-]+)-([a-z]{2})$/.exec(s);
  if (pm) {
    const cc = pm[2], toks = pm[1].split("-"), regions = (US.has(cc) ? ["US-" + cc.toUpperCase()] : []).concat([cc.toUpperCase()]);
    for (let k = Math.min(4, toks.length); k >= 1; k--) {
      const city = toks.slice(-k).join("-");
      for (const r of regions) { const c = await cityFor(db, r + "/" + city); if (c) return c; }
    }
  }
  return null;
}
// Dec 15 2026 (Matt: "404 errors on these pages", GA4 missing_path): Google Alerts emails link pages with their tags
// joined by "&" where a "?" belongs (/christmas-events/rochester-hills-mi/this-weekend&source=alertsmail&hl=en...), so
// the tags read as part of the address. The address before the first "&" is the page that was meant.
function mangledQuery(p) {
  const m = /^(\/[^&?=]+?)\/?&[a-z0-9_.-]+=/i.exec(p);
  return m ? m[1] : null;
}
// Dec 15 2026: a city's guide has moved to /<state>-events/<city>/best-christmas-activities, but its weekend page moves
// one city at a time (WK_MOVED in index.js). Until it does, the new-style weekend address is a 404 (Greensboro, seen in
// GA4): send it to the weekend page at the city's old address, which is live.
function unmovedWeekend(p, moves) {
  const m = /^(\/[a-z0-9-]+-events(?:\/[a-z0-9-]+)?\/best-christmas-activities)\/this-weekend$/.exec(p);
  if (!m || !moves || !moves.from) return null;
  const old = moves.from.get(m[1]);
  return old ? old + "/this-weekend" : null;
}
async function rescue404(path, env, ctx, moves) {
  const p = String(path || "").replace(/\/+$/, "");
  { const q = mangledQuery(p); if (q) return q; }
  if (!p || p.length > 300 || /\/null$|'/.test(p)) return null;
  { const w = unmovedWeekend(p, moves); if (w) return w; }
  const hit = memo.get(p); if (hit && Date.now() - hit.at < 6e5) return hit.to || null;
  let to = null;
  try {
    if (/^\/christmas-train-rides\//.test(p)) to = await trRescue(p, ctx, env);
    else if (/^\/museums\//.test(p) && env && env.EVENTS_DB) to = await museumRescue(env.EVENTS_DB, p);
    else if (PLACES[p] && env && env.EVENTS_DB) to = await cityFor(env.EVENTS_DB, PLACES[p]);
    else if (/^\/christmas-events\//.test(p) && env && env.EVENTS_DB) to = await eventsTarget(p, env.EVENTS_DB);
    else { const tm = /^\/blog\/tag\/([^/]+)$/.exec(p);
      if (tm) { const st = decodeURIComponent(tm[1]).toLowerCase().trim().replace(/\s+/g, "-"); if (US_NAMES[st]) to = `/blog/christmas-train-ride-${st}`; } }
    if (!to && p.length >= 12) { const h = HUBS.filter((x) => x.startsWith(p) && x !== p); if (h.length === 1) to = h[0]; }
  } catch (e) { console.log("rescue", p, e && e.message); return null; }
  if (to && moves && moves.to && moves.to.get(to)) to = moves.to.get(to);
  if (to === p) to = null;
  if (memo.size > 5000) memo.clear();
  memo.set(p, { to: to || "", at: Date.now() });
  return to;
}
export { rescue404 };
