/* Site-wide search (Dec 6 2026, Matt: "enable sitewide search in the header ... from any page to discover Christmas
   trains, experiences, events, and Christmas Eve services just as is available on the main Christmas events for kids
   hub ... English only ... mobile optimized and ADA compliant, super fast, efficient, and drive results").

   Two parts:
   1. GET /rtt/search.json?q=&lat=&lng=&near=1 answers one query with everything a parent might want, grouped:
        place  the city guide the query names, if any ("glasgow", "santa london", "nutcracker austin tx")
        g      city, state and country guides by name (typeahead: "manch" finds Manchester)
        ev     events: around the named place (filtered by any other words or kind), else by title (findJson)
        tr     Christmas train rides (around the place, else by name)
        ch     Christmas Eve churches with times (around the place, else by name)
        ex     things to book (the rally-offers database, live offers with open dates)
      One answer per query, cached 10 minutes at the edge. Only reads data the hub already uses.
   2. ssInject adds a search button to the header of every English page (desktop: next to Login; phone: beside the
      menu button) and a tiny loader. The search sheet itself (/rtt/ss.v1.js, about 5 KB compressed, cached a year)
      loads when the browser is idle or the first time a reader reaches for the button, so pages stay as fast as before.
      The sheet is an ARIA 1.2 combobox in a modal dialog: arrow keys, Enter, Escape, a focus trap (inert), a live
      region, 48px touch rows, 16px text (no iOS zoom), safe areas, reduced motion and visible focus rings.
      Enter (or "See all results") opens the full hub finder (/christmas-events-for-kids?q=) so ZIP codes, nicknames,
      "near me" and towns without a guide keep working exactly as on the hub.
   GA4: site_search_open, search (search_term), site_search_select (type, position), site_search_no_results. */
import { nearAllJson, findJson, nfTokens } from "./nearall.js";
import { XN_Z3 } from "./hubsearch.js";

export const SS_PATH = "/rtt/search.json";
export const SS_JS_PATH = "/rtt/ss.v1.js";
const SS_YEAR = 2026;

const US = { AL: "Alabama", AK: "Alaska", AZ: "Arizona", AR: "Arkansas", CA: "California", CO: "Colorado", CT: "Connecticut", DE: "Delaware", DC: "District of Columbia", FL: "Florida", GA: "Georgia", HI: "Hawaii", ID: "Idaho", IL: "Illinois", IN: "Indiana", IA: "Iowa", KS: "Kansas", KY: "Kentucky", LA: "Louisiana", ME: "Maine", MD: "Maryland", MA: "Massachusetts", MI: "Michigan", MN: "Minnesota", MS: "Mississippi", MO: "Missouri", MT: "Montana", NE: "Nebraska", NV: "Nevada", NH: "New Hampshire", NJ: "New Jersey", NM: "New Mexico", NY: "New York", NC: "North Carolina", ND: "North Dakota", OH: "Ohio", OK: "Oklahoma", OR: "Oregon", PA: "Pennsylvania", RI: "Rhode Island", SC: "South Carolina", SD: "South Dakota", TN: "Tennessee", TX: "Texas", UT: "Utah", VT: "Vermont", VA: "Virginia", WA: "Washington", WV: "West Virginia", WI: "Wisconsin", WY: "Wyoming", PR: "Puerto Rico" };
const CAP = { AB: "Alberta", BC: "British Columbia", MB: "Manitoba", NB: "New Brunswick", NL: "Newfoundland and Labrador", NS: "Nova Scotia", NT: "Northwest Territories", NU: "Nunavut", ON: "Ontario", PE: "Prince Edward Island", QC: "Quebec", SK: "Saskatchewan", YT: "Yukon" };
const CC_WORDS = { uk: "United Kingdom", gb: "United Kingdom", england: "United Kingdom", scotland: "United Kingdom", wales: "United Kingdom", usa: "United States", us: "United States", canada: "Canada" };
// a guide in another language is not offered in the English search
const NOT_EN = /\/(?:christmas-events\/)?(?:[a-z-]*-)?(navidad|weihnacht|noel|natale|natal|kerst|jul-|julen|joulu|ziemas|kaledu|kaledos|boze|swieta|vanoce|vianoce|karacsony|craciun|bozic|novyy-god|rozhdestvo|kerstmis|activites|actividades|attivita|aktivitaeten|nadal|eguberri|juleaktiviteter)/;
const KIND_WORDS = {
  santa: "santa santas claus father grotto grottos elf elves northpole", lights: "lights light lighting illuminations illumination glow lightscape",
  parade: "parade parades", show: "nutcracker panto pantomime ballet carol show shows theatre theater concert concerts musical symphony",
  market: "market markets christkindl christkindlmarket christkindlmarkt bazaar fair", crafts: "craft crafts gingerbread ornament workshop workshops",
  story: "story storytime storytimes", train: "train trains polar express railway railroad steam", eve: "church churches eve service services mass candlelight midnight"
};
const KIND_OF = {}; for (const [k, ws] of Object.entries(KIND_WORDS)) for (const w of ws.split(" ")) KIND_OF[w] = k;

const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/['’`.]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
const miles = (a, b) => { const r = Math.PI / 180, dl = (b.lat - a.lat) * r, dg = (b.lng - a.lng) * r; const h = Math.sin(dl / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dg / 2) ** 2; return 7917.5 * Math.asin(Math.min(1, Math.sqrt(h))); };

/* ---- the guides index: every live English city, state and country guide, at its current address ---- */
let GX = { src: null, list: [] };
export function buildGuides(live, moves) {
  const out = [], to = (moves && moves.to) || new Map();
  for (const [p, c] of Object.entries((live && live.cities) || {})) {
    if (!Array.isArray(c) || NOT_EN.test(p)) continue;
    const code = ((p.match(/-([a-z]{2})$/) || [])[1] || "").toUpperCase(), country = c[3] || "";
    const reg = country === "United States" && US[code] ? code : country === "Canada" && CAP[code] ? code : "";
    const regName = reg ? (US[reg] || CAP[reg]) : "";
    const label = reg ? `${c[2]}, ${reg}` : country && country !== c[2] ? `${c[2]}, ${country === "United Kingdom" ? "UK" : country}` : c[2];
    const lat = typeof c[7] === "number" ? c[7] : null, lng = typeof c[8] === "number" ? c[8] : null;
    out.push({ u: to.get(p) || p, op: p, nm: c[2], label, n: c[0] || 0, f: c[1] || 0, lat, lng, k: "city", fl: to.has(p) ? 1 : 0,
      name: norm(c[2]), extra: norm([reg, regName, country, country === "United Kingdom" ? "uk england scotland wales" : ""].join(" ")) });
  }
  for (const [p, g] of Object.entries((live && live.guides) || {})) {
    if (!g || (g.kind !== "state" && g.kind !== "country") || NOT_EN.test(p)) continue;
    out.push({ u: p, op: p, nm: g.name, label: g.kind === "state" ? `${g.name} guide` : `${g.name} guide`, n: g.e || 0, f: g.f || 0, lat: null, lng: null, k: g.kind, fl: 0, name: norm(g.name), extra: g.kind === "state" ? "state" : "country" });
  }
  return out;
}
function guides(live, moves) {
  const k = `${live.generated || ""}|${live.today || ""}|${(moves && moves.at) || 0}|${(moves && moves.to && moves.to.size) || 0}`;
  if (GX.key !== k) GX = { key: k, list: buildGuides(live, moves) };
  return GX.list;
}
/* the guides a query names. Returns [{entry, score, used: Set of token indexes}] best first */
const ALIAS = { nyc: "new york city", ny: "new york", la: "los angeles", sf: "san francisco", dc: "washington", philly: "philadelphia", vegas: "las vegas", nola: "new orleans", dfw: "dallas", chi: "chicago", atl: "atlanta", saint: "st", ste: "st", mount: "mt", fort: "ft" };
export function matchGuides(list, toks) {
  const kindOnly = toks.length > 0 && toks.every((w) => KIND_OF[norm(w)]);
  const T = [].concat(...toks.map(norm).map((w) => (ALIAS[w] && !(w === "ny" && toks.length > 1) ? ALIAS[w] : w).split(" "))), q = T.join(" "), res = [];
  if (!q) return res;
  for (const e of list) {
    if (!e.name) continue;
    const N = e.nameN || (e.nameN = e.name.replace(/\b(saint|ste)\b/g, "st").replace(/\bmount\b/g, "mt").replace(/\bfort\b/g, "ft").split(" "));
    const nm = N.join(" ");
    let score = 0, used = new Set(), exact = false;
    // the whole name inside the query ("santa london" contains "london")
    for (let i = 0; i + N.length <= T.length && !score; i++) {
      if (N.every((w, j) => T[i + j] === w)) { score = 100 + 3 * (N.length - 1); exact = true; for (let j = 0; j < N.length; j++) used.add(i + j); }
    }
    // typeahead: the query is the start of the name ("manch", "new yo"); whole words ("new york" for New York City) rank high
    if (!score && q.length >= 3 && !kindOnly && nm.startsWith(q)) { score = nm.startsWith(q + " ") ? (T.length > 1 ? 98 : 85) : 70; exact = score === 98; T.forEach((_, i) => used.add(i)); }
    if (!score) continue;
    // the other words name its state, province or country ("london ontario", "portland or", "austin texas")
    const ex = " " + e.extra + " ";
    T.forEach((w, i) => { if (!used.has(i) && w.length >= 2 && ex.includes(" " + w + " ")) { score += 30; used.add(i); } });
    T.forEach((w, i) => { if (!used.has(i) && CC_WORDS[w] && e.extra.includes(norm(CC_WORDS[w]))) { score += 30; used.add(i); } });
    if (e.k !== "city") score -= 12;
    // words left over that are not a kind of event ("new" in "new york" when matching York) count against the match
    T.forEach((w, i) => { if (!used.has(i) && !KIND_OF[w]) score -= 15; });
    res.push({ e, score: score + Math.min(9, Math.log10(1 + e.n) * 3) + e.fl * 2, used, exact });
  }
  return res.sort((a, b) => b.score - a.score || b.e.n - a.e.n).slice(0, 8);
}

// Dec 6 2026: most guides carry no coordinates in live.json; the page's place in the events database has them
const COORDS = new Map();
async function coordsFor(env, e) {
  if (e.lat != null) return { lat: e.lat, lng: e.lng };
  const k = e.op; if (COORDS.has(k)) return COORDS.get(k);
  let pt = null; const db = env && env.EVENTS_DB;
  if (db) try {
    const r = await db.prepare(`SELECT pl.lat AS lat, pl.lng AS lng FROM pages pg JOIN places pl ON pl.place_id = pg.place_id
      WHERE pg.path IN (?1, ?2) AND pl.lat IS NOT NULL LIMIT 1`).bind(e.op, e.u).first();
    if (r && r.lat != null) pt = { lat: +r.lat, lng: +r.lng };
  } catch (err) { console.log("ss coords", err && err.message); }
  if (COORDS.size > 5000) COORDS.clear();
  COORDS.set(k, pt); return pt;
}
function evRow(x) { return { u: x.u, nm: x.nm, city: x.city || "", st: x.st || "", mi: x.mi == null ? null : Math.round(x.mi), d: x.nx || x.s || "", e: x.end || x.e || "", free: x.free ? 1 : 0, one: x.one ? 1 : 0, w: x.w ? 1 : 0 }; }
const has = (s, ws) => { const h = norm(s); return ws.every((w) => h.includes(w)); };

async function offersFor(env, toks, place, kind, day) {
  const db = env && env.OFFERS_DB; if (!db) return [];
  try {
    let sql = `SELECT o.id AS id, o.name AS name, o.place AS place, o.price_text AS price, o.lat AS lat, o.lng AS lng, a.next_open AS nx
      FROM offers o JOIN offer_avail a ON a.offer_id = o.id
      WHERE o.status = 'live' AND a.open_days > 0 AND a.next_open >= ?1`;
    const b = [day];
    if (place && place.lat != null) { sql += ` AND o.lat BETWEEN ?2 AND ?3 AND o.lng BETWEEN ?4 AND ?5`; b.push(place.lat - 0.7, place.lat + 0.7, place.lng - 1, place.lng + 1); }
    else { if (!toks.length) return []; toks.slice(0, 4).forEach((t, i) => { sql += ` AND (lower(o.name) LIKE ?${b.length + 1} OR lower(COALESCE(o.place,'')) LIKE ?${b.length + 1} OR lower(o.kinds) LIKE ?${b.length + 1})`; b.push(`%${t}%`); }); }
    if (kind && /^(santa|lights|show|market|crafts|train)$/.test(kind)) { sql += ` AND (' ' || o.kinds || ' ') LIKE ?${b.length + 1}`; b.push(`% ${kind === "crafts" ? "craft" : kind} %`); }
    sql += ` ORDER BY a.next_open LIMIT 12`;
    const r = await db.prepare(sql).bind(...b).all();
    let rows = (r.results || []).map((o) => ({ id: o.id, u: "/__rtt/book/" + encodeURIComponent(o.id), nm: o.name, place: o.place || "", price: o.price || "", d: o.nx || "", mi: place && place.lat != null && o.lat != null ? Math.round(miles(place, o)) : null }));
    if (place && place.lat != null) rows.sort((a, b) => (a.mi ?? 1e9) - (b.mi ?? 1e9));
    return rows.slice(0, 3);
  } catch (e) { console.log("ss offers", e && e.message); return []; }
}

export async function siteSearchJson(request, env, ctx, deps) {
  const u = new URL(request.url), cf = request.cf || {};
  const raw = (u.searchParams.get("q") || "").slice(0, 80);
  const toks = nfTokens(raw).filter((w) => !/^(nearby|around|closest|close|today|tonight|weekend|this|free|whats|things|do|fun|best|top|ideas)$/.test(w));
  // "near me" typed, or only a kind of event ("santa", "christmas lights", "polar express"): around the reader
  const near = u.searchParams.get("near") === "1" || /\b(near me|nearby|around me|close to me|closest)\b/i.test(raw) || (toks.length > 0 && toks.every((w) => KIND_OF[norm(w)]));
  let lat = parseFloat(u.searchParams.get("lat")), lng = parseFloat(u.searchParams.get("lng"));
  const hasLoc = isFinite(lat) && isFinite(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180;
  if (!toks.length && !near) return { ok: 1, q: "", g: [], ev: [], tr: [], ch: [], ex: [] };
  const day = new Date(Date.now() - 5 * 3600e3).toISOString().slice(0, 10);
  const locKey = hasLoc ? `${lat.toFixed(1)},${lng.toFixed(1)}` : near ? `ip:${cf.latitude != null ? (+cf.latitude).toFixed(1) + "," + (+cf.longitude).toFixed(1) : "x"}` : "x";
  const key = `https://rtt-ss.internal/v1/${day}/${near ? "n" : ""}${locKey}/${encodeURIComponent(toks.join(" "))}`;
  try { const hit = await caches.default.match(key); if (hit) return await hit.json(); } catch (e) { }

  let live = null, moves = null;
  try { [live, moves] = await Promise.all([deps.getLive(ctx, env), deps.loadMoves(env)]); } catch (e) { }
  const G = live ? guides(live, moves) : [];
  const M = toks.length ? matchGuides(G, toks) : [];
  let top = M.length && M[0].exact ? M[0] : null, topPt = null;
  if (top) { topPt = await coordsFor(env, top.e); if (!topPt) top = null; }
  // a U.S. ZIP code: the middle of its area (the hub finder's ZIP3 table)
  const zip = /^\d{5}$/.test(toks[0] || "") && toks.length <= 2 ? toks[0] : "", zpt = zip && XN_Z3[zip.slice(0, 3)];
  const rest = top ? toks.filter((_, i) => !top.used.has(i)) : zpt ? toks.slice(1) : toks;
  const kind = rest.map((w) => KIND_OF[norm(w)]).find(Boolean) || "";
  const words = rest.filter((w) => !KIND_OF[norm(w)]).map(norm).filter(Boolean);

  // where to look around: the named place, else the reader (near me), else nowhere
  let pt = null, placeOut = null;
  let where = "";
  if (top) { pt = topPt; placeOut = { nm: top.e.label, u: top.e.u, n: top.e.n, f: top.e.f }; }
  else if (zpt && zpt[0]) { pt = { lat: zpt[0], lng: zpt[1] }; placeOut = { nm: "ZIP " + zip, u: "", zip }; }
  else if (near) {
    if (hasLoc) { pt = { lat, lng }; where = "you"; }
    else if (cf.latitude != null) { pt = { lat: +cf.latitude, lng: +cf.longitude }; where = cf.city || ""; }
  }

  let ev = [], tr = [], ch = [];
  if (pt) {
    const nu = new URL(request.url); nu.pathname = "/christmas-events-for-kids/near.json"; nu.search = "";
    nu.searchParams.set("lat", pt.lat.toFixed(1)); nu.searchParams.set("lng", pt.lng.toFixed(1));
    if (kind && kind !== "train" && kind !== "eve") nu.searchParams.set("kind", kind);
    let A = null; try { A = await nearAllJson(new Request(nu.toString(), { cf: request.cf }), env, ctx, { getServices: deps.getServices }); } catch (e) { console.log("ss near", e && e.message); }
    if (A && A.ok) {
      let L = (A.ev && A.ev.list) || [];
      if (words.length) L = L.filter((x) => has(x.nm, words));
      ev = L.slice(0, 12).map(evRow);
      tr = ((A.tr && A.tr.list) || []).filter((t) => !words.length || has(t.nm + " " + t.town, words)).slice(0, 3).map((t) => ({ u: t.u, nm: t.nm, town: t.town, st: t.st, mi: t.mi, d: t.nx || "", low: t.low == null ? null : Math.round(t.low), free: t.free ? 1 : 0, sold: t.sold ? 1 : 0 }));
      ch = ((A.ce && A.ce.list) || []).slice(0, 3).map((c) => ({ u: c.u, nm: c.nm, town: c.town || c.city, mi: Math.round(c.mi), t: [...new Set((c.s || []).map((s) => s[1]).filter(Boolean))].slice(0, 4) }));
      if (!ch.length) ch = ((A.sv && A.sv.list) || []).slice(0, 2).map((s) => ({ u: s.u, nm: `${s.city} Christmas Eve services`, town: s.st || "", mi: s.mi, n: s.ch || 0 }));
    }
    // other words that are not a kind ("nutcracker" is a kind, "zoo" is not): also look titles up near the place
    if (words.length && ev.length < 3) {
      const fu = new URL(request.url); fu.pathname = "/christmas-events-for-kids/find.json"; fu.search = "";
      fu.searchParams.set("q", words.join(" ")); fu.searchParams.set("lat", pt.lat.toFixed(1)); fu.searchParams.set("lng", pt.lng.toFixed(1));
      try { const F = await findJson(new Request(fu.toString(), { cf: request.cf }), env, ctx); const seen = new Set(ev.map((x) => x.u)); for (const x of F.ev || []) if (!seen.has(x.u) && (x.mi == null || x.mi <= 60)) ev.push(evRow(x)); ev = ev.slice(0, 12); } catch (e) { }
    }
  } else if (toks.length) {
    try {
      const F = await findJson(request, env, ctx);
      ev = (F.ev || []).slice(0, 6).map(evRow);
      tr = (F.tr || []).slice(0, 3).map((t) => ({ u: t.u, nm: t.nm, town: t.town, st: t.st, mi: t.mi, d: "" }));
      ch = (F.ch || []).slice(0, 3).map((c) => ({ u: c.u, nm: c.nm, town: c.town, mi: c.mi, t: (c.t || []).slice(0, 4) }));
    } catch (e) { console.log("ss find", e && e.message); }
  }
  if (kind === "train") ev = ev.filter((x) => /train|express|railway|railroad/i.test(x.nm)).concat(ev.filter((x) => !/train|express|railway|railroad/i.test(x.nm))).slice(0, 12);
  const ex = await offersFor(env, words.length ? words : toks.filter((w) => !top || !top.used.has(toks.indexOf(w))), pt, kind, day);

  // guides: the named place first, then other matches; with only a kind or "near me", the closest guides
  let g = M.filter((m) => m.e.k === "city" || m.exact).slice(0, 4).map((m) => ({ u: m.e.u, nm: m.e.label, n: m.e.n, f: m.e.f, k: m.e.k }));
  if (!g.length && pt) {
    g = G.filter((e) => e.k === "city" && e.lat != null && e.n > 0).map((e) => ({ e, d: miles(pt, e) })).filter((x) => x.d < 120)
      .sort((a, b) => a.d - b.d).slice(0, 3).map((x) => ({ u: x.e.u, nm: x.e.label, n: x.e.n, f: x.e.f, k: "city", mi: Math.round(x.d) }));
  }
  const out = { ok: 1, q: toks.join(" "), day, place: placeOut, where, kind, near: !!(near && pt && !placeOut), g, ev, tr, ch, ex };
  if (ctx) ctx.waitUntil(caches.default.put(key, new Response(JSON.stringify(out), { headers: { "cache-control": "public, max-age=600" } })).catch(() => { }));
  return out;
}

/* ---- the page side ---- */
// the button and the loader, on every English page (about 1.6 KB). The sheet script loads on idle or first intent.
const ICON = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M15.5 15.5 21 21" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
export const SS_LOADER = `<style id="rtt-ss-css0">
.rtt-ss-btn{-webkit-appearance:none;appearance:none;display:inline-flex;align-items:center;gap:8px;min-height:44px;min-width:44px;padding:0 14px;margin:0 6px 0 0;border:1.5px solid rgba(31,55,98,.28);border-radius:999px;background:#fff;color:#1f3762;font-weight:600;font-size:15px;line-height:1;font-family:inherit;cursor:pointer;white-space:nowrap;box-shadow:0 1px 2px rgba(0,0,0,.06);transition:border-color .15s,box-shadow .15s}
.rtt-ss-btn:hover{border-color:#1f3762;box-shadow:0 2px 8px rgba(31,55,98,.16)}
.rtt-ss-btn:focus-visible{outline:3px solid #1f3762;outline-offset:2px}
.rtt-ss-btn kbd{font:600 12px/1 ui-monospace,Menlo,monospace;color:#5b6577;border:1px solid #d5dbe6;border-radius:5px;padding:3px 6px;background:#f6f8fb}
.rtt-ss-btn--m{padding:0;width:44px;justify-content:center;margin:0 2px 0 0;border:0;box-shadow:none;background:transparent;color:inherit}
@media (max-width:1279px){.rtt-ss-btn--d .rtt-ss-btn__k{display:none}}
@media (max-width:1099px){.rtt-ss-btn--d{padding:0;width:44px;justify-content:center}.rtt-ss-btn--d .rtt-ss-btn__t{display:none}}
@media (prefers-reduced-motion:reduce){.rtt-ss-btn{transition:none}}
</style><script id="rtt-ss0">(function(){var d=document,w=window;if(w.__rttSS)return;w.__rttSS=1;
var ICON='${ICON}';var st=0,cbs=[];
function load(cb){if(w.RTTSS){cb&&cb();return}cb&&cbs.push(cb);if(st)return;st=1;var s=d.createElement('script');s.src='${SS_JS_PATH}';s.async=true;s.onload=function(){var c=cbs;cbs=[];c.forEach(function(f){try{f()}catch(e){}})};s.onerror=function(){st=0;var c=cbs;cbs=[];if(c.length)location.href='/christmas-events-for-kids'};d.head.appendChild(s)}
function open(btn,how){var tmp=null;if(!w.RTTSS){tmp=d.createElement('input');tmp.setAttribute('aria-hidden','true');tmp.setAttribute('tabindex','-1');tmp.style.cssText='position:fixed;top:0;left:0;opacity:0;height:1px;width:1px;font-size:16px';d.body.appendChild(tmp);try{tmp.focus()}catch(e){}}
load(function(){w.RTTSS.open(btn,how,tmp)})}
function mk(m){var b=d.createElement('button');b.type='button';b.className='rtt-ss-btn '+(m?'rtt-ss-btn--m':'rtt-ss-btn--d');b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-label','Search Christmas events, trains and Christmas Eve services');b.innerHTML=ICON+(m?'':'<span class="rtt-ss-btn__t">Search</span><kbd class="rtt-ss-btn__k" aria-hidden="true">/</kbd>');
b.addEventListener('click',function(){open(b,m?'header_mobile':'header_desktop')});['pointerenter','focus','touchstart'].forEach(function(e){b.addEventListener(e,function(){load()},{passive:true,once:true})});return b}
function place(){var n=0;[].forEach.call(d.querySelectorAll('.header-display-desktop .header-actions--right'),function(r){if(!r.querySelector('.rtt-ss-btn')){r.insertBefore(mk(0),r.firstChild);n++}});
[].forEach.call(d.querySelectorAll('.header-display-mobile .header-burger'),function(b){var p=b.parentNode;if(p&&!p.querySelector('.rtt-ss-btn--m')){p.insertBefore(mk(1),b);n++}});return n}
if(!place())d.addEventListener('DOMContentLoaded',place);
d.addEventListener('keydown',function(e){var t=e.target,tag=t&&t.tagName;if(e.defaultPrevented||(t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(tag))))return;if((e.key==='/'&&!e.metaKey&&!e.ctrlKey&&!e.altKey)||((e.metaKey||e.ctrlKey)&&(e.key==='k'||e.key==='K'))){e.preventDefault();open(d.querySelector('.rtt-ss-btn'),'shortcut')}});
var idle=w.requestIdleCallback||function(f){return setTimeout(f,2500)};w.addEventListener('load',function(){idle(function(){load()},{timeout:4000})})})();</script>`;

export function ssInject(html, path) {
  if (!html || html.includes('id="rtt-ss0"') || !html.includes("header-display")) return html;
  const p = (path || "/").replace(/\/+$/, "") || "/";
  if (p === "/christmas-events-for-kids" || /^\/(config|cart|checkout|commerce|account|s|api|static|__rtt|rtt)(\/|$)/.test(p)) return html;
  if (NOT_EN.test(p) || /^\/(weihnachten|noel|navidad|natale|natal|kerst|jul|ziemassvetki|boze|vanoce|karacsony|joulu)[a-z-]*(\/|$)/.test(p)) return html;   // other-language pages, whatever their lang tag says yet
  const head = html.slice(0, 3000);
  if (/<html[^>]*\blang="(?!en)[a-z]/i.test(head)) return html;   // English pages only
  const b = html.lastIndexOf("</body>");
  if (b < 0) return html;
  return html.slice(0, b) + SS_LOADER + html.slice(b);
}

/* ---- the sheet (served at SS_JS_PATH) ---- */
export const SS_JS = String.raw`(function(){'use strict';
var d=document,w=window,HUB='/christmas-events-for-kids',API='${SS_PATH}';
var CSS='.rtt-ss{position:fixed;inset:0;z-index:2147483000;display:flex;justify-content:center;align-items:flex-start;font-family:inherit;color:#1d2533}'+
'.rtt-ss[hidden]{display:none}'+
'.rtt-ss__scrim{position:absolute;inset:0;background:rgba(15,23,42,.55);-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px)}'+
'.rtt-ss__p{position:relative;display:flex;flex-direction:column;width:min(720px,94vw);max-height:min(80vh,760px);margin-top:9vh;background:#fff;border-radius:18px;box-shadow:0 24px 64px rgba(15,23,42,.35);overflow:hidden;animation:rttssin .16s ease-out}'+
'@keyframes rttssin{from{opacity:0;transform:translateY(-8px) scale(.99)}to{opacity:1;transform:none}}'+
'.rtt-ss__bar{display:flex;align-items:center;gap:6px;padding:10px 10px 10px 16px;border-bottom:1px solid #e6eaf1;margin:0}'+
'.rtt-ss__ic{flex:none;color:#1f3762;display:flex}'+
'.rtt-ss__in{flex:1;min-width:0;height:48px;border:0;outline:0;background:transparent;font-weight:500;font-size:18px;line-height:1.2;font-family:inherit;color:#1d2533;-webkit-appearance:none;appearance:none}'+
'.rtt-ss__in::placeholder{color:#6b7484}.rtt-ss__in::-webkit-search-cancel-button{display:none}'+
'.rtt-ss__bar:focus-within{box-shadow:inset 0 -3px 0 #1f3762}'+
'.rtt-ss__btn{flex:none;min-height:44px;min-width:44px;padding:0 12px;border:0;border-radius:10px;background:transparent;color:#1f3762;font-weight:600;font-size:15px;line-height:1;font-family:inherit;cursor:pointer}'+
'.rtt-ss__btn:hover{background:#eef2f8}.rtt-ss__btn:focus-visible,.rtt-ss__o:focus-visible{outline:3px solid #1f3762;outline-offset:-3px}'+
'.rtt-ss__esc{font:600 12px/1 ui-monospace,Menlo,monospace;color:#5b6577;border:1px solid #d5dbe6;border-radius:6px;padding:4px 7px;background:#f6f8fb}'+
'.rtt-ss__b{overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:6px 0 10px}'+
'.rtt-ss__g{padding:6px 0 2px}.rtt-ss__h{margin:0;padding:10px 18px 6px;font-weight:700;font-size:12px;line-height:1.2;font-family:inherit;letter-spacing:.06em;text-transform:uppercase;color:#4a5568}'+
'.rtt-ss__o{display:flex;align-items:center;gap:12px;min-height:52px;padding:8px 18px;color:inherit;text-decoration:none;cursor:pointer;border-left:3px solid transparent}'+
'.rtt-ss__o[aria-selected=true]{background:#eef2f8;border-left-color:#1f3762}'+
'@media (hover:hover){.rtt-ss__o:hover{background:#f4f6fa}}'+
'.rtt-ss__oi{flex:none;width:36px;height:36px;border-radius:10px;display:flex;align-items:center;justify-content:center;background:#f1f4f9;font-size:18px;line-height:1}'+
'.rtt-ss__ot{flex:1;min-width:0}.rtt-ss__on{display:block;font-weight:600;font-size:16px;line-height:1.3;font-family:inherit;color:#1d2533;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}'+
'.rtt-ss__om{display:block;margin-top:2px;font-weight:400;font-size:14px;line-height:1.35;font-family:inherit;color:#4a5568}'+
'.rtt-ss__on mark{background:#fff1b8;color:inherit;border-radius:3px;padding:0 1px}'+
'.rtt-ss__tag{display:inline-block;margin-left:6px;padding:2px 7px;border-radius:999px;font-weight:700;font-size:11px;line-height:1.4;font-family:inherit;vertical-align:1px}'+
'.rtt-ss__tag--free{background:#e3f4e8;color:#16632f}.rtt-ss__tag--ad{background:#f1f4f9;color:#4a5568}'+
'.rtt-ss__go{flex:none;color:#7a8597}'+
'.rtt-ss__all{margin:8px 12px 2px;border-radius:12px;background:#1f3762;color:#fff;justify-content:center;font-weight:700;border-left:0}'+
'.rtt-ss__all[aria-selected=true]{background:#14284a;color:#fff;outline:3px solid #f0b429;outline-offset:2px}'+
'.rtt-ss__all .rtt-ss__on,.rtt-ss__all .rtt-ss__go{color:#fff}.rtt-ss__all .rtt-ss__om{color:#dbe3f0}.rtt-ss__all .rtt-ss__oi{background:rgba(255,255,255,.14)}.rtt-ss__all mark{background:transparent;color:inherit}'+
'.rtt-ss__chips{display:flex;flex-wrap:wrap;gap:8px;padding:4px 16px 8px}'+
'.rtt-ss__chip{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 14px;border-radius:999px;border:1.5px solid #d5dbe6;background:#fff;color:#1d2533;font-weight:600;font-size:15px;line-height:1;font-family:inherit;text-decoration:none}'+
'.rtt-ss__chip[aria-selected=true]{border-color:#1f3762;background:#eef2f8;box-shadow:0 0 0 2px #1f3762}'+
'.rtt-ss__dt{flex:none;width:44px;height:46px;border-radius:10px;background:#fff;border:1.5px solid #d5dbe6;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1;color:#1d2533}'+
'.rtt-ss__dt b{font-size:11px;font-weight:800;letter-spacing:.06em;color:#b42318;text-transform:uppercase}.rtt-ss__dt i{font-style:normal;font-size:19px;font-weight:800;margin-top:3px}'+
'.rtt-ss__dt--now{background:#e3f4e8;border-color:#b7e1c3}.rtt-ss__dt--now b{color:#16632f;font-size:12px}'+
'.rtt-ss__f{display:flex;gap:8px;overflow-x:auto;padding:10px 16px 4px;scrollbar-width:none;-webkit-overflow-scrolling:touch}.rtt-ss__f::-webkit-scrollbar{display:none}.rtt-ss__f[hidden]{display:none}'+
'.rtt-ss__fb{flex:none;min-height:40px;padding:0 14px;border-radius:999px;border:1.5px solid #d5dbe6;background:#fff;color:#1d2533;font-weight:600;font-size:14px;line-height:1;font-family:inherit;cursor:pointer}'+
'.rtt-ss__fb[aria-pressed=true]{background:#1f3762;border-color:#1f3762;color:#fff}.rtt-ss__fb:focus-visible{outline:3px solid #1f3762;outline-offset:2px}'+
'.rtt-ss__om{overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}'+
'.rtt-ss__loc .rtt-ss__on{color:#1f3762}'+
'.rtt-ss__note{margin:0;padding:14px 18px;color:#4a5568;font-weight:400;font-size:15px;line-height:1.45;font-family:inherit}'+
'.rtt-ss__sk{height:52px;margin:6px 18px;border-radius:10px;background:linear-gradient(90deg,#f1f4f9 25%,#e7ecf3 37%,#f1f4f9 63%);background-size:400% 100%;animation:rttsssk 1.2s ease infinite}'+
'@keyframes rttsssk{0%{background-position:100% 50%}100%{background-position:0 50%}}'+
'.rtt-ss__vh{position:absolute!important;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}'+
'.rtt-ss__ft{display:flex;gap:16px;justify-content:space-between;align-items:center;padding:10px 18px;border-top:1px solid #e6eaf1;color:#5b6577;font-weight:400;font-size:13px;line-height:1.3;font-family:inherit}'+
'@media (max-width:640px){.rtt-ss{align-items:stretch}.rtt-ss__p{width:100%;max-height:none;height:100%;height:100dvh;margin:0;border-radius:0;animation:rttssup .18s ease-out}'+
'@keyframes rttssup{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}'+
'.rtt-ss__bar{padding:calc(8px + env(safe-area-inset-top)) 8px 8px 14px}.rtt-ss__b{flex:1;padding-bottom:calc(16px + env(safe-area-inset-bottom))}.rtt-ss__ft,.rtt-ss__esc{display:none}.rtt-ss__o{min-height:56px}}'+
'@media (prefers-reduced-motion:reduce){.rtt-ss__p{animation:none}.rtt-ss__sk{animation:none}}'+
'@media (forced-colors:active){.rtt-ss__o[aria-selected=true]{outline:2px solid Highlight}}';
var MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],WD=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function today(){var t=new Date();return t.getFullYear()+'-'+('0'+(t.getMonth()+1)).slice(-2)+'-'+('0'+t.getDate()).slice(-2)}
function dlabel(s,e,one){if(!s)return'';var t=new Date(s+'T12:00:00'),td=today(),tm=new Date(Date.now()+864e5),tms=tm.getFullYear()+'-'+('0'+(tm.getMonth()+1)).slice(-2)+'-'+('0'+tm.getDate()).slice(-2);
 var a=s<=td?(e&&e>td&&!one?'On now':'Today'):s===tms?'Tomorrow':WD[t.getDay()]+', '+MON[t.getMonth()]+' '+t.getDate();
 if(a==='On now'&&e){var te=new Date(e+'T12:00:00');a+=' to '+MON[te.getMonth()]+' '+te.getDate()}return a}
function tm(t){var m=/^(\d\d):(\d\d)/.exec(t||'');if(!m)return'';var h=+m[1],ap=h>=12?'pm':'am';h=h%12||12;return h+(m[2]==='00'?'':':'+m[2])+' '+ap}
function mark(s,q){s=esc(s);var ws=String(q||'').toLowerCase().split(/\s+/).filter(function(x){return x.length>1}).map(function(x){return x.replace(/[.*+?^${'$'}{}()|[\]\\]/g,'\\$&')});if(!ws.length)return s;try{return s.replace(new RegExp('\\b('+ws.join('|')+')','gi'),'<mark>$1</mark>')}catch(e){return s}}
function track(n,p){try{p=p||{};p.page_path=location.pathname;if(w.gtag)w.gtag('event',n,p);else if(w.dataLayer)w.dataLayer.push(Object.assign({event:n},p))}catch(e){}}
function store(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
var fbar,F='all',LJ=null,LQ='',LN=false,GEO=null,FINE=!!(w.matchMedia&&w.matchMedia('(pointer:fine)').matches),root,panel,input,list,live,clr,opener,seq=0,ctl=null,cache={},act=-1,opts=[],lastQ='',tmr=0,sentQ='',inerted=[],scrollY0=0,how='';
var ICONS={g:'\uD83D\uDCCD',ev:'\uD83C\uDF84',tr:'\uD83D\uDE82',ch:'\u26EA',ex:'\uD83C\uDF9F\uFE0F',near:'\uD83D\uDCCD',q:'\uD83D\uDD0D',rec:'\u21BA'};
function build(){
 var st=d.createElement('style');st.id='rtt-ss-css';st.textContent=CSS;d.head.appendChild(st);
 root=d.createElement('div');root.className='rtt-ss';root.hidden=true;
 root.innerHTML='<div class="rtt-ss__scrim" data-ss-x></div><div class="rtt-ss__p" role="dialog" aria-modal="true" aria-labelledby="rtt-ss-h"><h2 id="rtt-ss-h" class="rtt-ss__vh">Search Christmas events, trains and services</h2>'+
 '<form class="rtt-ss__bar" role="search" action="'+HUB+'" method="get"><span class="rtt-ss__ic">'+'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M15.5 15.5 21 21" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></span>'+
 '<label for="rtt-ss-q" class="rtt-ss__vh">Search by city, ZIP code, or what you are looking for</label>'+
 '<input id="rtt-ss-q" class="rtt-ss__in" name="q" type="search" role="combobox" aria-autocomplete="list" aria-expanded="true" aria-controls="rtt-ss-l" aria-describedby="rtt-ss-hint" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" maxlength="80" placeholder="City, ZIP, Santa, Polar Express\u2026">'+
 '<button type="button" class="rtt-ss__btn" data-ss-clr hidden aria-label="Clear search">Clear</button>'+
 '<button type="button" class="rtt-ss__btn" data-ss-x aria-label="Close search"><span class="rtt-ss__esc" aria-hidden="true">Esc</span><span class="rtt-ss__cx">Cancel</span></button></form>'+
 '<p id="rtt-ss-hint" class="rtt-ss__vh">Results appear as you type. Use the up and down arrow keys to move through them and Enter to open one.</p>'+
 '<div class="rtt-ss__f" role="group" aria-label="Show events" hidden><button type="button" class="rtt-ss__fb" data-ss-f="all" aria-pressed="true">All</button><button type="button" class="rtt-ss__fb" data-ss-f="today" aria-pressed="false">Today</button><button type="button" class="rtt-ss__fb" data-ss-f="wk" aria-pressed="false">This weekend</button><button type="button" class="rtt-ss__fb" data-ss-f="free" aria-pressed="false">Free</button></div>'+
 '<div class="rtt-ss__b"><div id="rtt-ss-l" role="listbox" aria-label="Search suggestions"></div></div>'+
 '<div class="rtt-ss__ft" aria-hidden="true"><span>\u2191 \u2193 to move \u00b7 Enter to open \u00b7 Esc to close</span><span>Events, trains, Christmas Eve services and things to book</span></div>'+
 '<p class="rtt-ss__vh" role="status" aria-live="polite" aria-atomic="true" id="rtt-ss-live"></p></div>';
 d.body.appendChild(root);
 panel=root.querySelector('.rtt-ss__p');fbar=root.querySelector('.rtt-ss__f');input=root.querySelector('#rtt-ss-q');list=root.querySelector('#rtt-ss-l');live=root.querySelector('#rtt-ss-live');clr=root.querySelector('[data-ss-clr]');
 var cx=root.querySelector('.rtt-ss__cx');if(w.matchMedia&&w.matchMedia('(min-width:641px)').matches)cx.className='rtt-ss__vh';
 root.addEventListener('click',function(e){if(e.target.closest('[data-ss-x]')){e.preventDefault();close(true);return}
  var o=e.target.closest('.rtt-ss__o');if(o){pick(o,e);return}
  var fb=e.target.closest('[data-ss-f]');if(fb&&fbar.contains(fb)){setF(fb.getAttribute('data-ss-f'));if(LJ)render(LQ,LJ,LN,true);track('site_search_filter',{filter:F});return}
  if(e.target.closest('[data-ss-clr]')){input.value='';onInput();input.focus()}});
 root.querySelector('form').addEventListener('submit',function(e){e.preventDefault();if(act>-1&&opts[act]){pick(opts[act]);return}go(input.value)});
 input.addEventListener('input',onInput);
 input.addEventListener('keydown',onKey);
 root.addEventListener('keydown',function(e){if(e.key==='Escape'){e.preventDefault();if(input.value){input.value='';onInput()}else close(true)}else if(e.key==='Tab'){trap(e)}});
}
function setF(f){F=f||'all';[].forEach.call(fbar.querySelectorAll('[data-ss-f]'),function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-ss-f')===F))})}
function trap(e){var f=[].filter.call(panel.querySelectorAll('input,button:not([hidden]),a[href]'),function(x){return x.offsetParent!==null&&!x.closest('[role=listbox]')});if(!f.length)return;var a=f[0],z=f[f.length-1];if(e.shiftKey&&d.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&d.activeElement===z){e.preventDefault();a.focus()}}
function setAct(i,scroll){if(act>-1&&opts[act])opts[act].setAttribute('aria-selected','false');act=i;if(i>-1&&opts[i]){opts[i].setAttribute('aria-selected','true');input.setAttribute('aria-activedescendant',opts[i].id);if(scroll!==false&&opts[i].scrollIntoView)try{opts[i].scrollIntoView({block:'nearest'})}catch(e){}}else input.removeAttribute('aria-activedescendant')}
function onKey(e){var n=opts.length;if(!n)return;
 if(e.key==='ArrowDown'){e.preventDefault();setAct(act<n-1?act+1:0)}
 else if(e.key==='ArrowUp'){e.preventDefault();setAct(act>0?act-1:n-1)}
 else if(e.key==='Home'&&e.ctrlKey){e.preventDefault();setAct(0)}else if(e.key==='End'&&e.ctrlKey){e.preventDefault();setAct(n-1)}}
function go(q){q=String(q||'').trim();rec(q);track('search',{search_term:q.slice(0,80),source:'site_search'});w.location.href=HUB+(q?'?q='+encodeURIComponent(q):'')}
function pick(o,e){var href=o.getAttribute('href'),q=input.value.trim();
 if(o.hasAttribute('data-ss-loc')){if(e)e.preventDefault();locate(o);return}
 if(o.hasAttribute('data-ss-q')){if(e)e.preventDefault();var nq=o.getAttribute('data-ss-q');if(o.hasAttribute('data-ss-near')){input.value='';setF(o.getAttribute('data-ss-fl')||'all');track('site_search_quick',{quick:o.getAttribute('data-ss-lbl')||nq});run(nq,true);return}input.value=nq;onInput();input.focus();return}
 track('site_search_select',{type:o.getAttribute('data-t')||'',position:+(o.getAttribute('data-i')||0),search_term:q.slice(0,80),link_url:href});
 if(q&&sentQ!==q){sentQ=q;track('search',{search_term:q.slice(0,80),source:'site_search'})}
 if(q)rec(q);
 if(!e||!(e.metaKey||e.ctrlKey||e.shiftKey||e.button===1)){if(e)e.preventDefault();w.location.href=href}}
function rec(q){if(!q||q.length<2)return;var r=(store('rtt_ss_recent')||[]).filter(function(x){return x.toLowerCase()!==q.toLowerCase()});r.unshift(q);store('rtt_ss_recent',r.slice(0,5))}
function opt(t,i,href,ic,name,meta,extra,attrs){return '<a class="rtt-ss__o" role="option" aria-selected="false" id="rtt-ss-o'+i+'" data-t="'+t+'" data-i="'+i+'" href="'+esc(href)+'"'+(attrs||'')+' tabindex="-1"><span class="rtt-ss__oi" aria-hidden="true">'+ic+'</span><span class="rtt-ss__ot"><span class="rtt-ss__on">'+name+(extra||'')+'</span>'+(meta?'<span class="rtt-ss__om">'+esc(meta)+'</span>':'')+'</span><span class="rtt-ss__go" aria-hidden="true">\u203A</span></a>'}
function group(id,label,inner){return inner?'<div class="rtt-ss__g" role="group" aria-labelledby="rtt-ss-gh-'+id+'"><h3 class="rtt-ss__h" id="rtt-ss-gh-'+id+'" role="presentation">'+label+'</h3>'+inner+'</div>':''}
function plural(n,a,b){return n+' '+(n===1?a:b)}
function mi(x){return x!=null&&x>=2&&x<150?x+' mi':''}
function dtile(s,e,one){if(!s)return ICONS.ev;var td=today();if(s<=td)return '<span class="rtt-ss__dt rtt-ss__dt--now" aria-hidden="true"><b>'+(e&&e>td&&!one?'Now':'Today')+'</b></span>';var t=new Date(s+'T12:00:00');return '<span class="rtt-ss__dt" aria-hidden="true"><b>'+MON[t.getMonth()]+'</b><i>'+t.getDate()+'</i></span>'}
// the line under an event when its date tile already shows the day: the weekday, or how long it runs
function emeta(x){var td=today();if(!x.d)return'';var t=new Date(x.d+'T12:00:00'),te=x.e?new Date(x.e+'T12:00:00'):null;
 if(x.d<=td)return x.e&&x.e>td&&!x.one?'Until '+MON[te.getMonth()]+' '+te.getDate():'Today';
 var a=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][t.getDay()];return x.e&&x.e>x.d&&!x.one?a+' to '+MON[te.getMonth()]+' '+te.getDate():a}
function isWk(x){if(x.w)return true;var t=new Date(),dw=t.getDay(),sat=new Date(t.getTime()+((6-dw+7)%7)*864e5),sun=new Date(sat.getTime()+864e5);if(dw===0){sat=new Date(t.getTime()-864e5);sun=t}var f=function(z){return z.getFullYear()+'-'+('0'+(z.getMonth()+1)).slice(-2)+'-'+('0'+z.getDate()).slice(-2)},a=f(sat),b=f(sun);return x.d<=b&&(x.e||x.d)>=a}
function idle(){var r=store('rtt_ss_recent')||[],i=0,h='';
 var chips=[['','all','Christmas events near me',ICONS.near,HUB+'?q=near%20me'],['','wk','This weekend near me','\uD83D\uDDD3\uFE0F',HUB+'?q=this%20weekend%20near%20me'],['santa','all','Santa near me','\uD83C\uDF85',HUB+'?q=santa%20near%20me'],['lights','all','Christmas lights near me','\u2728',HUB+'?q=christmas%20lights%20near%20me'],['train','all','Christmas train rides near me',ICONS.tr,'/christmas-train-rides'],['church','all','Christmas Eve services near me',ICONS.ch,'/christmas-eve-services-near-me'],['','free','Free events near me','\uD83C\uDD93',HUB+'?q=free%20near%20me']];
 var c='';chips.forEach(function(x){c+=opt('quick',i++,x[4],x[3],esc(x[2]),'',' ',' data-ss-q="'+x[0]+'" data-ss-near data-ss-fl="'+x[1]+'" data-ss-lbl="'+esc(x[2])+'"')});
 h+=group('quick','Popular',c);
 if(r.length){var rr='';r.forEach(function(q){rr+=opt('recent',i++,HUB+'?q='+encodeURIComponent(q),ICONS.rec,esc(q),'',' ',' data-ss-q="'+esc(q)+'"')});h+=group('recent','Recent searches',rr)}
 list.innerHTML=h;list.removeAttribute('aria-busy');fbar.hidden=true;LJ=null;index();say('');}
function index(){opts=[].slice.call(list.querySelectorAll('[role=option]'));act=-1;input.removeAttribute('aria-activedescendant')}
function say(t){live.textContent='';if(t)setTimeout(function(){live.textContent=t},60)}
function skel(){list.setAttribute('aria-busy','true');list.innerHTML='<div aria-hidden="true"><div class="rtt-ss__sk"></div><div class="rtt-ss__sk"></div><div class="rtt-ss__sk"></div><div class="rtt-ss__sk"></div></div>';opts=[];act=-1}
function onInput(){var q=input.value.trim();clr.hidden=!input.value;if(q!==LQ)setF('all');clearTimeout(tmr);if(q.length<2){if(ctl)try{ctl.abort()}catch(e){};idle();return}
 if(cache[q]){render(q,cache[q]);return}
 if(!list.querySelector('.rtt-ss__o[data-t]:not([data-t=quick]):not([data-t=recent])'))skel();
 tmr=setTimeout(function(){run(q)},140)}
function run(q,near){var my=++seq;if(ctl)try{ctl.abort()}catch(e){}ctl=w.AbortController?new AbortController():null;
 if(near)skel();
 var u=API+'?q='+encodeURIComponent(q)+(near?'&near=1':'');
 var send=function(extra){fetch(u+(extra||''),{credentials:'omit',signal:ctl?ctl.signal:undefined}).then(function(r){if(!r.ok)throw r.status;return r.json()}).then(function(j){if(my!==seq)return;if(!near)cache[q]=j;render(near?'':q,j,near)}).catch(function(e){if(my!==seq||(e&&e.name==='AbortError'))return;fail(q)})};
 send(near&&GEO?'&lat='+GEO.lat.toFixed(2)+'&lng='+GEO.lng.toFixed(2):'')}
function locate(o){if(!navigator.geolocation)return;var on=o.querySelector('.rtt-ss__on');if(on)on.textContent='Finding your location\u2026';say('Finding your location');
 navigator.geolocation.getCurrentPosition(function(p){GEO={lat:p.coords.latitude,lng:p.coords.longitude};track('site_search_locate',{ok:1});run(LQ,true)},function(){if(on)on.textContent='Location is off. Type your city or ZIP instead.';say('Location is not available. Type your city or ZIP code instead.');track('site_search_locate',{ok:0});input.focus()},{maximumAge:6e5,timeout:8000})}
function fail(q){list.removeAttribute('aria-busy');list.innerHTML='<p class="rtt-ss__note">Quick results are taking a moment. Press Enter to search every guide.</p><div role="presentation">'+opt('all',0,HUB+'?q='+encodeURIComponent(q),ICONS.q,'See all results for \u201c'+esc(q)+'\u201d','')+'</div>';index();if(opts[0]){opts[0].classList.add('rtt-ss__all');setAct(0,false)}say('Press Enter to search every guide.')}
function render(q,j,near,refilter){list.removeAttribute('aria-busy');var i=0,h='',total=0;lastQ=q;LJ=j;LQ=q;LN=!!near;
 var g='';(j.g||[]).forEach(function(x){g+=opt('guide',i++,x.u,ICONS.g,mark(x.nm,q)+(x.k==='city'?'':''),(x.n?plural(x.n,'event','events')+(x.f?' \u00b7 '+x.f+' free':''):'City guide')+(x.mi!=null?' \u00b7 '+x.mi+' mi':''))});
 var EV=(j.ev||[]),td=today();fbar.hidden=EV.length<4;
 var EVf=EV.filter(function(x){return F==='all'||(F==='free'&&x.free)||(F==='today'&&x.d<=td&&(x.e||x.d)>=td)||(F==='wk'&&isWk(x))});
 var ev='';EVf.slice(0,5).forEach(function(x){ev+=opt('event',i++,x.u,dtile(x.d,x.e,x.one),mark(x.nm,q),[emeta(x),x.city+(x.st&&x.st.length===2?', '+x.st:''),mi(x.mi)].filter(Boolean).join(' \u00b7 '),x.free?'<span class="rtt-ss__tag rtt-ss__tag--free">Free</span>':'')});
 var tr='';(j.tr||[]).forEach(function(x){tr+=opt('train',i++,x.u,x.d?dtile(x.d,'',1):ICONS.tr,mark(x.nm,q),[x.d?'Next ride '+['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][new Date(x.d+'T12:00:00').getDay()]:'',[x.town,x.st].filter(Boolean).join(', '),mi(x.mi),x.free?'Free':x.low!=null&&/^[A-Z]{2}$/.test(x.st||'')?'from $'+x.low:'',x.sold?'Sold out':''].filter(Boolean).join(' \u00b7 '))});
 var ch='';(j.ch||[]).forEach(function(x){ch+=opt('service',i++,x.u,ICONS.ch,mark(x.nm,q),[x.town,mi(x.mi),(x.t&&x.t.length?x.t.map(tm).filter(Boolean).join(', '):x.n?plural(x.n,'church','churches'):'')].filter(Boolean).join(' \u00b7 '))});
 var ex='';(j.ex||[]).forEach(function(x){ex+=opt('book',i++,x.u,ICONS.ex,mark(x.nm,q),[x.place,x.d?'Next '+dlabel(x.d,'',1):'',x.price].filter(Boolean).join(' \u00b7 '),'<span class="rtt-ss__tag rtt-ss__tag--ad">Partner</span>',' rel="sponsored nofollow"')});
 var pl=j.place?j.place.nm:near?(j.where&&j.where!=='you'?j.where:'you'):'';
 var fl={free:'Free ',today:'',wk:''}[F]||'',fw={today:' today',wk:' this weekend'}[F]||'';
 if(EV.length&&!EVf.length)ev='<p class="rtt-ss__note" role="presentation">Nothing '+(F==='free'?'free ':'')+'listed'+fw+' yet. Try All.</p>';
 var kindName={santa:'Santa',lights:'Christmas lights',parade:'Parades',show:'Shows',market:'Christmas markets',crafts:'Crafts',story:'Story times',train:'Christmas trains',eve:'Christmas Eve'}[j.kind]||'';
 var nr=pl?' near '+esc(pl):'';
 var G={g:group('g',pl&&!near?'City guide':near?'City guides near you':'City guides',g),ev:group('ev',fl+(kindName&&kindName!=='Christmas trains'&&kindName!=='Christmas Eve'?kindName:'Events')+fw+nr,ev),tr:group('tr','Christmas trains'+nr,tr),ch:group('ch','Christmas Eve services'+nr,ch),ex:group('ex','Things to book'+nr,ex)};
 var order=j.kind==='train'?['tr','g','ev','ex','ch']:j.kind==='eve'?['ch','g','ev','tr','ex']:['g','ev','tr','ex','ch'];
 order.forEach(function(k){h+=G[k]});
 total=i;
 if(j.kind==='eve'&&!ch)h=group('ch','Christmas Eve services',opt('service',i++,'/christmas-eve-services-near-me',ICONS.ch,'Find Christmas Eve services near you','Candlelight, children\u2019s and midnight services with times'))+h;
 if(j.kind==='train'&&!tr)h=group('tr','Christmas trains',opt('train',i++,'/christmas-train-rides',ICONS.tr,'Find Christmas train rides near you','Polar Express rides, Santa trains and light trains'))+h;
 var zip=/^\d{5}$/.test(q)?q:'';
 if(zip&&!total)h=group('zip','ZIP code',opt('zip',i++,HUB+'?q='+zip,ICONS.near,'Christmas events near '+zip,'The city guides closest to ZIP code '+zip))+h;
 if(!total&&!near&&!zip)h='<p class="rtt-ss__note">No quick matches for \u201c'+esc(q)+'\u201d. Search every guide, or try a city, ZIP code or kind of event.</p>'+h;
 if(near&&!GEO&&navigator.geolocation)h+=group('loc','Not where you are?',opt('loc',i++,'#',ICONS.near,'Use my precise location',j.where?'Results are near '+j.where+', from your approximate location':'Results are from your approximate location','',' data-ss-loc'));
 var allq=near?'near me':q;
 h+='<div role="presentation">'+opt('all',i++,HUB+'?q='+encodeURIComponent(allq),ICONS.q,near?'See everything near you':'See all results for \u201c'+esc(q)+'\u201d',near?'':'ZIP codes, towns and every city guide','')+'</div>';
 list.innerHTML=h;index();var a=list.querySelector('[data-t=all]');if(a)a.classList.add('rtt-ss__all');var lc=list.querySelector('[data-t=loc]');if(lc)lc.classList.add('rtt-ss__loc');
 if(total&&!near&&FINE)setAct(0,false);if(refilter){say(EVf.length+' events shown');return}
 if(!total&&q)track('site_search_no_results',{search_term:q.slice(0,80)});
 say(total?plural(total,'result','results')+(pl?' near '+pl:'')+'. Use the arrow keys to review.':'No quick matches. Press Enter to search every guide.')}
function lockScroll(on){var b=d.body,de=d.documentElement;if(on){scrollY0=w.scrollY;de.style.overflow='hidden';b.style.overflow='hidden'}else{de.style.overflow='';b.style.overflow=''}}
function setInert(on){if(on){inerted=[];[].forEach.call(d.body.children,function(el){if(el!==root&&el.tagName!=='SCRIPT'&&el.tagName!=='STYLE'&&!el.hasAttribute('inert')){el.setAttribute('inert','');el.setAttribute('data-ss-inert','');inerted.push(el)}})}else{inerted.forEach(function(el){el.removeAttribute('inert');el.removeAttribute('data-ss-inert')});inerted=[]}}
function open(btn,h,tmp){if(!root)build();if(!root.hidden){input.focus();return}opener=btn||d.activeElement;how=h||'';root.hidden=false;
 input.focus({preventScroll:true});if(tmp&&tmp.parentNode)tmp.parentNode.removeChild(tmp);
 setInert(true);lockScroll(true);
 [].forEach.call(d.querySelectorAll('.rtt-ss-btn'),function(b){b.setAttribute('aria-expanded','true')});
 if(input.value.trim().length>=2)onInput();else idle();
 track('site_search_open',{placement:how})}
function close(back){if(!root||root.hidden)return;root.hidden=true;setInert(false);lockScroll(false);
 [].forEach.call(d.querySelectorAll('.rtt-ss-btn'),function(b){b.setAttribute('aria-expanded','false')});
 if(ctl)try{ctl.abort()}catch(e){}if(back&&opener&&opener.focus)try{opener.focus()}catch(e){}}
w.addEventListener('pageshow',function(e){if(e.persisted&&root&&!root.hidden)close(false)});
w.RTTSS={open:open,close:close};
})();`;
