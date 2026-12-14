/* Dec 3 2026 (Matt: "pull in events and make it interconnected ... Christmas trains, events, Christmas Eve services so the
   whole site ties together"): what is around one place, for the hub search.

   GET /christmas-events-for-kids/near.json?lat=&lng=[&kind=santa|lights|parade|show|market|crafts|story|train|eve]
   (no lat/lng: the visitor's approximate location from Cloudflare, U.S. only)

   ev  Christmas events from the events database (live English event pages) within 25 miles (50 when fewer than 3),
       still to come, soonest first: name, page, town, miles, next day, free, kind; with counts for today, this weekend
       and free. The day a series next runs comes from its listed dates (occurrences) when it has them.
   tr  the closest Christmas train rides still running (getTrains, the same list as the ride pages), with their next day.
   sv  the closest Christmas Eve service guides (U.S.), with how many churches and service times each lists.
   Cached 10 minutes per area (0.1 degree), kind and day. Nothing about the visitor is stored. */
import { getTrains, trDayState, trLocal, trWeekend } from "./trains.js";
import { getGlobe, liveFor } from "./livelink.js";

const NA_YEAR = 2026;
const NA_KINDS = {
  santa: /\b(santa|father christmas|north pole|elf|elves|st\.? nicholas)\b/i,
  lights: /\b(lights?|lighting|illumination|lightscape|glow|luminaria)\b/i,
  parade: /\bparade/i,
  show: /\b(nutcracker|christmas carol|ballet|concert|musical|theat(er|re)|show|symphony|choir|messiah)\b/i,
  market: /\b(market|markt|bazaar|craft fair|christkindl)/i,
  crafts: /\b(craft|crafts|gingerbread|ornament|cookie decorating|workshop)\b/i,
  story: /\b(story ?time|stories|storytelling)\b/i
};
// the events database's own kinds (events_v3.kind) for each search kind
const NA_DBKIND = { santa: ["santa", "nicholas"], lights: ["lights"], parade: ["parade"], show: ["show"], market: ["market"], crafts: ["workshop"], story: [] };
const NA_SQL = `SELECT pg.slug AS slug, COALESCE(pg.title, e.canonical_name) AS name, e.kind AS kind, p.name AS city,
  substr(p.subdivision_iso, 4) AS st, COALESCE(v.lat, p.lat) AS lat, COALESCE(v.lng, p.lng) AS lng,
  ed.start_date AS s, ed.end_date AS e, ed.is_free AS free,
  (SELECT MIN(o.date) FROM occurrences o WHERE o.edition_id = ed.edition_id AND o.date >= ?2) AS nx,
  (SELECT COUNT(*) FROM occurrences o WHERE o.edition_id = ed.edition_id) AS nocc,
  (SELECT COUNT(*) FROM occurrences o WHERE o.edition_id = ed.edition_id AND o.date IN (?7, ?8)) AS wkocc,
  (SELECT MIN(o.date) FROM occurrences o WHERE o.edition_id = ed.edition_id AND o.date BETWEEN ?9 AND ?10) AS nxr
FROM editions ed
JOIN pages pg ON pg.event_id = ed.event_id AND pg.kind = 'event' AND pg.status = 'live' AND pg.lang LIKE 'en%'
JOIN events_v3 e ON e.event_id = ed.event_id
JOIN places p ON p.place_id = e.place_id
LEFT JOIN venues v ON v.venue_id = e.venue_id
WHERE ed.season = ?1 AND ed.end_date >= ?2 AND ed.status != 'cancelled'
  AND p.lat BETWEEN ?3 AND ?4 AND p.lng BETWEEN ?5 AND ?6
LIMIT 800`;
const NA_PLACES_SQL = `SELECT name, slug, substr(subdivision_iso, 4) AS st, lat, lng FROM places
WHERE kind = 'city' AND country_iso2 = 'US' AND lat BETWEEN ?1 AND ?2 AND lng BETWEEN ?3 AND ?4 LIMIT 400`;

// Christmas Eve services from the ce_* tables (tools/ce): each church near the point with its service times this season
const NA_CE_SQL = `SELECT ch.church_id AS id, ch.name AS name, ch.page_path AS page, ch.denomination AS den, ch.lat AS lat, ch.lng AS lng,
  ch.locality AS town, ci.guide_path AS guide, ci.name AS city, ci.region AS st,
  s.service_date AS d, s.start_time AS t, s.kind AS kind, s.candlelight AS cl, s.family AS fam, s.communion AS com, s.online AS onl, s.verified AS v
FROM ce_churches ch
JOIN ce_cities ci ON ci.city_id = ch.city_id AND ci.status != 'hidden'
JOIN ce_services s ON s.church_id = ch.church_id AND s.season = ?1 AND s.status = 'live'
WHERE ch.status = 'live' AND ch.lat BETWEEN ?2 AND ?3 AND ch.lng BETWEEN ?4 AND ?5
ORDER BY ch.church_id, s.service_date, s.start_time
LIMIT 3000`;
// a service that is late at night: kind midnight / vigil, or starts 10 pm or later
function naLate(x) { return x.kind === "midnight" || x.kind === "vigil" || (x.t && x.t >= "22:00"); }
// pure: service rows to churches, closest first (25 miles, 50 when fewer than 3), with what each offers
export function naChurches(rows, me) {
  const by = new Map();
  for (const x of rows || []) {
    if (!x || !x.id || x.lat == null) continue;
    let c = by.get(x.id);
    if (!c) { const mi = naMiles(me, x); if (!(mi <= 50)) continue; c = { u: x.page || x.guide, nm: x.name, den: x.den || "", town: x.town || x.city || "", g: x.guide || "", city: x.city || "", mi: Math.round(mi * 10) / 10, v: 0, s: [] }; by.set(x.id, c); }
    c.s.push([x.d, x.t || "", x.kind || "", x.fam ? 1 : 0, x.cl ? 1 : 0, naLate(x) ? 1 : 0, x.onl ? 1 : 0]);
    if (x.v) c.v = 1;
  }
  let all = [...by.values()].map((c) => ({ ...c, fam: c.s.some((r) => r[3] || r[2] === "family" || r[2] === "pageant") ? 1 : 0, cl: c.s.some((r) => r[4] || r[2] === "candlelight") ? 1 : 0,
    late: c.s.some((r) => r[5]) ? 1 : 0, onl: c.s.some((r) => r[6]) ? 1 : 0, aft: c.s.some((r) => r[1] && r[1] < "17:00") ? 1 : 0 }));
  let near = all.filter((c) => c.mi <= 25); if (near.length < 3) near = all;
  near.sort((a, b) => a.mi - b.mi);
  const n = (k) => near.filter((c) => c[k]).length;
  return { n: near.length, fam: n("fam"), cl: n("cl"), late: n("late"), onl: n("onl"), aft: n("aft"), v: n("v"), list: near.slice(0, 30) };
}
export function naMiles(a, b) {
  if (a.lat == null || b.lat == null) return Infinity;
  const r = Math.PI / 180, dl = (b.lat - a.lat) * r, dg = (b.lng - a.lng) * r;
  const x = Math.sin(dl / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dg / 2) ** 2;
  return 2 * 3958.8 * Math.asin(Math.sqrt(x));
}
// local day at a longitude (whole hours), good enough to say "today" for a place
function naLocal(lng, now) { return trLocal(`${lng < 0 ? "-" : "+"}${String(Math.min(12, Math.round(Math.abs(lng) / 15))).padStart(2, "0")}:00`, now); }
function naKindOf(row, kind) {
  if (!kind) return true;
  if (row.kind && (NA_DBKIND[kind] || []).includes(row.kind)) return true;
  return !!(NA_KINDS[kind] && NA_KINDS[kind].test(row.name || ""));
}
// pure: rows from the events database to the "ev" block
// a day range the reader picked (today, tomorrow, a weekend, a date): from/to, YYYY-MM-DD
export function naRange(from, to, day) {
  const ok = (d) => /^20\d\d-\d\d-\d\d$/.test(d || "");
  if (!ok(from)) return null;
  let f = from < day ? day : from, t = ok(to) && to >= f ? to : f;
  const max = new Date(Date.parse(f + "T12:00:00Z") + 16 * 864e5).toISOString().slice(0, 10);
  if (t > max) t = max;
  return { from: f, to: t };
}
export function naEvents(rows, me, day, wk, kind, mins, rg) {
  const seen = new Set(), all = [];
  for (const x of rows || []) {
    if (!x || !x.slug || seen.has(x.slug)) continue;
    const mi = naMiles(me, x); if (!(mi <= 50)) continue;
    if (!naKindOf(x, kind)) continue;
    // a one-day event today is over by 9 pm local (the database has no times): not shown as Today that late
    if (mins >= 1260 && x.s === day && x.e === day && !((x.nocc || 0) > 0) && (!rg || rg.from === day)) continue;
    seen.add(x.slug);
    const listed = (x.nocc || 0) > 0;
    // a series with listed dates runs next on its next listed date; without them, today once it has started
    let nx = listed ? x.nx : (x.s && x.s > day ? x.s : day);
    if (rg) {
      // on a picked day or range: listed dates inside it, or a run that spans it
      if (listed) nx = x.nxr || null;
      else nx = x.s && x.s <= rg.to && (x.e || "") >= rg.from ? (x.s > rg.from ? x.s : rg.from) : null;
    }
    if (!nx) continue;   // every listed date has passed
    const w = listed ? (x.wkocc || 0) > 0 : !!(wk.length && x.s <= wk[wk.length - 1] && x.e >= wk[0]);
    all.push({ u: "/christmas-events/" + x.slug, nm: x.name || x.slug, city: x.city || "", st: x.st || "", mi: Math.round(mi * 10) / 10,
      nx, end: x.e || "", one: !!(x.s && x.s === x.e), w: w ? 1 : 0, free: x.free ? 1 : 0, k: x.kind || "" });
  }
  let near = all.filter((x) => x.mi <= 25);
  if (near.length < 3) near = all;
  // soonest first; on the same day, one-day events (what makes that day special), then the closest
  near.sort((a, b) => (a.nx < b.nx ? -1 : a.nx > b.nx ? 1 : 0) || (b.one - a.one) || a.mi - b.mi);
  const kinds = {};
  for (const x of near) for (const k of Object.keys(NA_KINDS)) if (naKindOf({ kind: x.k, name: x.nm }, k)) kinds[k] = (kinds[k] || 0) + 1;
  return { n: near.length, kinds, today: near.filter((x) => x.nx === day).length, wk: near.filter((x) => x.w).length,
    free: near.filter((x) => x.free).length, r: near === all ? 50 : 25, list: near.slice(0, 40) };
}
function naAddDays(d, n) { return new Date(Date.parse(d + "T12:00:00Z") + n * 864e5).toISOString().slice(0, 10); }
// the first day in the range a ride runs (or is inside its season when its exact days are not listed)
function naRunsIn(t, rg) { for (let d = rg.from; d <= rg.to; d = naAddDays(d, 1)) { const st = trDayState(t, d); if (st === "runs" || st === "season") return d; } return null; }
function naNextRun(t, day) { if (t.exact && t.dates) return t.dates.find((d) => d >= day) || null; if (t.start && day < t.start) return t.start; if (t.end && day <= t.end) return day; return null; }
// "The Christmas Train at The Christmas Train at Victory Camp" (a ride named after its railroad) reads once
export function naName(n) { return String(n || "").replace(/^(.{6,}?) at \1 at /, "$1 at ").replace(/^(.{6,}?) at \1$/, "$1"); }
export function naTrains(T, me, day, rg) {
  if (!T || !T.uniq) return { n: 0, list: [] };
  const l = T.uniq.filter((t) => t.lat != null && t.status !== "cancelled" && t.status !== "postponed" && trDayState(t, day) !== "ended" && (!rg || naRunsIn(t, rg)))
    .map((t) => ({ t, mi: naMiles(me, t) })).filter((x) => x.mi <= 250).sort((a, b) => a.mi - b.mi).slice(0, 4);
  return { n: l.length, list: l.map(({ t, mi }) => ({ u: t.page, nm: naName(t.name), town: t.town || "", st: t.st || "", mi: Math.round(mi),
    nx: (rg ? naRunsIn(t, rg) : naNextRun(t, day)) || "", santa: t.santa ? 1 : 0, free: t.free ? 1 : 0, sold: t.sold_out ? 1 : 0 })) };
}
// pure: places near the point to the Christmas Eve guides that exist for them
export function naServices(places, sv, me) {
  const cities = (sv && sv.cities) || {}, out = [], seen = new Set();
  for (const p of places || []) {
    const st = String(p.st || "").toLowerCase(), base = String(p.slug || "").replace(/^us-[a-z]{2}\//, "");
    for (const c of [`${base}-${st}`, base]) {
      const path = "/christmas-eve-services/" + c, v = cities[path];
      if (!c || !v || seen.has(path)) continue;
      seen.add(path); out.push({ u: path, city: p.name, st: p.st, mi: Math.round(naMiles(me, p)), ch: v[0] || 0, tm: v[1] || 0 }); break;
    }
  }
  out.sort((a, b) => a.mi - b.mi);
  return { n: out.length, list: out.slice(0, 3) };
}
export async function nearAllJson(request, env, ctx, deps, now) {
  const u = new URL(request.url), cf = request.cf || {};
  let lat = parseFloat(u.searchParams.get("lat")), lng = parseFloat(u.searchParams.get("lng"));
  let where = "";
  if (!isFinite(lat) || !isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) {
    if (cf.latitude == null || (cf.country && cf.country !== "US")) return { ok: 0 };
    lat = +cf.latitude; lng = +cf.longitude; where = cf.city || cf.region || "";
  }
  const kind = /^(santa|lights|parade|show|market|crafts|story|train|eve)$/.test(u.searchParams.get("kind") || "") ? u.searchParams.get("kind") : "";
  lat = Math.round(lat * 10) / 10; lng = Math.round(lng * 10) / 10;
  const me = { lat, lng }, L = naLocal(lng, now), day = L.day, wk = trWeekend(day), rg = naRange(u.searchParams.get("from"), u.searchParams.get("to"), day);
  const key = `https://rtt-near.internal/v5/${rg ? rg.from + "_" + rg.to : "any"}/${day}/${L.mins >= 1260 ? "late" : "day"}/${lat}/${lng}/${kind}`;
  try { const hit = await caches.default.match(key); if (hit) return await hit.json(); } catch (e) { }
  const db = env && env.EVENTS_DB;
  const [evRows, places, T, sv, ceRows] = await Promise.all([
    db ? db.prepare(NA_SQL).bind(NA_YEAR, day, lat - 0.75, lat + 0.75, lng - 0.95, lng + 0.95, wk[0], wk[1] || wk[0], rg ? rg.from : day, rg ? rg.to : day).all().then((r) => r.results || []).catch((e) => { console.log("near ev", e && e.message); return []; }) : [],
    db ? db.prepare(NA_PLACES_SQL).bind(lat - 0.6, lat + 0.6, lng - 0.75, lng + 0.75).all().then((r) => (r.results || []).filter((p) => p.lat != null)).catch(() => []) : [],
    getTrains(ctx, env).catch(() => null),
    deps && deps.getServices ? deps.getServices(ctx).catch(() => null) : null,
    db ? db.prepare(NA_CE_SQL).bind(NA_YEAR, lat - 0.75, lat + 0.75, lng - 0.95, lng + 0.95).all().then((r) => r.results || []).catch((e) => { console.log("near ce", e && e.message); return []; }) : []
  ]);
  const out = { ok: 1, where, day, wk, kind, rg, ev: naEvents(evRows, me, day, wk, kind === "train" || kind === "eve" ? "" : kind, L.mins, rg), tr: naTrains(T, me, day, rg), sv: naServices(places, sv, me), ce: naChurches(ceRows, me) };
  // Dec 4 2026: the closest city on Christmas Live with videos (livelink.js), so the panel can open the globe there
  let G = null; try { G = await getGlobe(ctx); out.live = liveFor(G, me); } catch (e) { out.live = null; }
  // the globe's list not read yet: answer without it, but keep no copy, so the next search gets the live card
  if (ctx && G) ctx.waitUntil(caches.default.put(key, new Response(JSON.stringify(out), { headers: { "cache-control": "public, max-age=600" } })).catch(() => { }));
  return out;
}
export const NEAR_ALL_PATH = "/christmas-events-for-kids/near.json";

/* Dec 3 2026 (Matt: "make it better"): search by name. Parents type what they heard about ("zoo lights", "polar express
   galveston", "nutcracker houston", "st anne", "chapelwood"), not only a city.
   GET /christmas-events-for-kids/find.json?q=&lat=&lng=  (lat/lng: the place in view; else the visitor, U.S. only)
   ev  live English event pages still to come whose title has every word (dropping words from the end until something
       matches, never below one), closest first when a place is known
   ch  churches with Christmas Eve times (ce_churches) by name
   tr  Christmas train rides by name, railroad or town
   Cached 10 minutes per query, area and day. */
const NF_STOP = new Set("the a an of and at in on for to near me christmas xmas holiday holidays event events kids kid family families 2026 with".split(" "));
export function nfTokens(q) {
  return String(q || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/['’`]/g, "").replace(/[^a-z0-9]+/g, " ").trim()
    .split(" ").filter((w) => w.length >= 2 && !NF_STOP.has(w)).slice(0, 5);
}
const nfLike = (n, col) => Array.from({ length: n }, (_, i) => `lower(${col}) LIKE ?${i + 1}`).join(" AND ");
export async function findJson(request, env, ctx, now) {
  const u = new URL(request.url), cf = request.cf || {};
  const toks = nfTokens(u.searchParams.get("q"));
  if (!toks.length) return { ok: 1, ev: [], ch: [], tr: [] };
  let lat = parseFloat(u.searchParams.get("lat")), lng = parseFloat(u.searchParams.get("lng"));
  if (!isFinite(lat) || !isFinite(lng)) { lat = cf.latitude != null && (!cf.country || cf.country === "US") ? +cf.latitude : null; lng = lat != null ? +cf.longitude : null; }
  const me = lat != null ? { lat: Math.round(lat * 10) / 10, lng: Math.round(lng * 10) / 10 } : null;
  const day = naLocal(me ? me.lng : -90, now).day;
  const key = `https://rtt-near.internal/find1/${day}/${me ? me.lat + "/" + me.lng : "x"}/${encodeURIComponent(toks.join(" "))}`;
  try { const hit = await caches.default.match(key); if (hit) return await hit.json(); } catch (e) { }
  const db = env && env.EVENTS_DB;
  const dist = (x) => (me && x.lat != null ? Math.round(naMiles(me, x)) : null);
  const byDist = (a, b) => (a.mi == null ? 1e9 : a.mi) - (b.mi == null ? 1e9 : b.mi);
  let ev = [];
  if (db) for (let n = toks.length; n >= 1 && !ev.length; n--) {
    const sql = `SELECT pg.slug AS slug, pg.title AS name, p.name AS city, substr(p.subdivision_iso, 4) AS st, p.lat AS lat, p.lng AS lng,
      ed.start_date AS s, ed.end_date AS e, ed.is_free AS free
      FROM pages pg JOIN editions ed ON ed.event_id = pg.event_id AND ed.season = ${NA_YEAR} AND ed.end_date >= ?${n + 1} AND ed.status != 'cancelled'
      JOIN events_v3 e ON e.event_id = pg.event_id LEFT JOIN places p ON p.place_id = e.place_id
      WHERE pg.kind = 'event' AND pg.status = 'live' AND pg.lang LIKE 'en%' AND ${nfLike(n, "pg.title")} LIMIT 300`;
    try { const r = await db.prepare(sql).bind(...toks.slice(0, n).map((t) => `%${t}%`), day).all(); ev = r.results || []; } catch (e) { console.log("find ev", e && e.message); break; }
    if (n < toks.length && me) ev = ev.filter((x) => dist(x) != null && dist(x) <= 150);   // a looser match must at least be near
  }
  if (db && !ev.length && toks.length >= 3) for (let n = toks.length - 1; n >= 2 && !ev.length; n--) {
    // Dec 14 2026: the same search without the first word (a typo or a section name from an old address)
    const W = toks.slice(1, 1 + n);
    const sql = `SELECT pg.slug AS slug, pg.title AS name, p.name AS city, substr(p.subdivision_iso, 4) AS st, p.lat AS lat, p.lng AS lng,
      ed.start_date AS s, ed.end_date AS e, ed.is_free AS free
      FROM pages pg JOIN editions ed ON ed.event_id = pg.event_id AND ed.season = ${NA_YEAR} AND ed.end_date >= ?${W.length + 1} AND ed.status != 'cancelled'
      JOIN events_v3 e ON e.event_id = pg.event_id LEFT JOIN places p ON p.place_id = e.place_id
      WHERE pg.kind = 'event' AND pg.status = 'live' AND pg.lang LIKE 'en%' AND ${nfLike(W.length, "pg.title")} LIMIT 300`;
    try { const r = await db.prepare(sql).bind(...W.map((t) => `%${t}%`), day).all(); ev = r.results || []; } catch (e) { break; }
  }
  const seen = new Set();
  ev = ev.filter((x) => x.slug && !seen.has(x.slug) && seen.add(x.slug)).map((x) => ({ u: "/christmas-events/" + x.slug, nm: x.name || x.slug, city: x.city || "", st: x.st || "", mi: dist(x), s: x.s || "", e: x.e || "", free: x.free ? 1 : 0 })).sort(byDist).slice(0, 8);
  let ch = [];
  if (db) {
    try {
      const r = await db.prepare(`SELECT ch.name AS name, ch.page_path AS page, ci.guide_path AS guide, ch.locality AS town, ci.region AS st, ch.lat AS lat, ch.lng AS lng,
        (SELECT group_concat(t, ',') FROM (SELECT DISTINCT s.start_time AS t FROM ce_services s WHERE s.church_id = ch.church_id AND s.season = ${NA_YEAR} AND s.status = 'live' AND s.start_time IS NOT NULL ORDER BY s.start_time)) AS times
        FROM ce_churches ch JOIN ce_cities ci ON ci.city_id = ch.city_id WHERE ch.status = 'live' AND ${nfLike(toks.length, "ch.name")} LIMIT 60`).bind(...toks.map((t) => `%${t}%`)).all();
      ch = (r.results || []).map((x) => ({ u: x.page || x.guide, nm: x.name, town: x.town || "", st: x.st || "", mi: dist(x), t: x.times ? x.times.split(",") : [] })).sort(byDist).slice(0, 5);
    } catch (e) { console.log("find ch", e && e.message); }
  }
  let tr = [];
  try {
    const T = await getTrains(ctx, env);
    if (T && T.uniq) {
      const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ");
      // Dec 14 2026: most words matching is enough ("museums coopersville marne railway michigan", an old address read
      // as words, names Coopersville & Marne Railway); the rides matching the most words win, nearest first
      const S = T.uniq.map((t) => { const h = norm([t.name, t.railroad, t.town, t.state, t.tag].join(" ")); return { t, k: toks.filter((w) => h.includes(w)).length }; });
      const best = Math.max(0, ...S.map((x) => x.k)), need = toks.length <= 2 ? toks.length : Math.max(2, toks.length - 2);
      tr = best >= need ? S.filter((x) => x.k === best).map(({ t }) => ({ u: t.page, nm: naName(t.name), town: t.town || "", st: t.st || "", mi: dist(t) })).sort(byDist).slice(0, 5) : [];
    }
  } catch (e) { }
  const out = { ok: 1, q: toks.join(" "), ev, ch, tr };
  if (ctx) ctx.waitUntil(caches.default.put(key, new Response(JSON.stringify(out), { headers: { "cache-control": "public, max-age=600" } })).catch(() => { }));
  return out;
}
export const FIND_PATH = "/christmas-events-for-kids/find.json";
