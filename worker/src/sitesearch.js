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
import { MUSEUMS } from "./museum-index.js";   // Dec 29 2026: train museums in the search, when the database does not answer
import { siteMuseums } from "./museum-search.js";   // Dec 29 2026: every train museum page, from the database (tools/museum-db)
import { museumHubData } from "./museum-hub.js";
import { viatorRank } from "./viator.js";
import { liveFor } from "./livelink.js";
import { nearAllJson, findJson, nfTokens } from "./nearall.js";
import { XN_Z3, geoShard } from "./hubsearch.js";
import { WK_CITIES } from "./wk-cities/index.js";
import { BK_TRACK } from "./bktrack.js";
import { PROMO } from "./pass-price.js";
import { PASS_LOGO } from "./pass-one.js";
/* The search paywall (Dec 16 2026, Matt: "paywall search and only allow 2 free searches and make them sign up for the
   christmas lifetime pass to get unlimited search", "2 free searches remaining"). A search counts the way the search
   log's "view" does: results with at least one guide, event, train or service stayed on screen 1.4 seconds. Searching
   the same words again, or opening one of its results, is free. Searches for one of Rally's pages ("contact", "ad free")
   never count and are never stopped. Pass holders (html.rtt-adfree, or {"member":true} from /rtt/pass) search without a
   limit. The count lives in this browser (localStorage rtt_ss_used), so it is a soft wall, not a lock: a private window
   starts again at 2. Off switch: SS_PAYWALL_ON. GA4: search_paywall_view, search_paywall_click, site_search_free_used. */
/* Dec 29 2026: the sheet opens on trains, not Santa: its tip, the examples it types and the tiles are train pages. What
   is on near the reader and what families are searching are Christmas events, so they rest too. For Christmas 2027: false. */
export const SS_TRAINS_FIRST = true;
/* Dec 30 2026 (Matt: "the city guides are still in search. We have 410d all those pages so all christmas events,
   christmas eve services everything christmas needs to be removed"). false: search answers with train museums, train
   experiences to book and Rally's pages, and nothing else. No city guides, events, Christmas trains, church services,
   Christmas experiences, Christmas Live rows, trending searches, holiday hotel, flight, car, gift or decoration cards,
   and no link to the Christmas finder (Enter and "search every..." go to /train-museums?q=). City names still work:
   the guide list is only used to know where a city is. For Christmas 2027: true brings all of it back as it was. */
export const SS_XMAS_ON = false || globalThis.RTT_SS_XMAS === true;   // the second half is only for tests: sitesearch.test.mjs keeps checking the Christmas search so it still works when this goes back to true
export const SS_PAYWALL_ON = false;   // Dec 30 2026, Matt: "remove the limits on search completely". true brings the 2 free searches back
export const SS_FREE = 2;
export const SS_BONUS = 3;   // more searches for an email, once (Dec 16 2026)
export const SS_PASS_HREF = "/ad-free?buy=search_paywall";
const PW_PRICE = PROMO.code ? `One time payment, ${PROMO.now} with code ${PROMO.code}` : "One time payment, yours for life";

export const SS_PATH = "/rtt/search.json";
const SS_YEAR = 2026;

const US = { AL: "Alabama", AK: "Alaska", AZ: "Arizona", AR: "Arkansas", CA: "California", CO: "Colorado", CT: "Connecticut", DE: "Delaware", DC: "District of Columbia", FL: "Florida", GA: "Georgia", HI: "Hawaii", ID: "Idaho", IL: "Illinois", IN: "Indiana", IA: "Iowa", KS: "Kansas", KY: "Kentucky", LA: "Louisiana", ME: "Maine", MD: "Maryland", MA: "Massachusetts", MI: "Michigan", MN: "Minnesota", MS: "Mississippi", MO: "Missouri", MT: "Montana", NE: "Nebraska", NV: "Nevada", NH: "New Hampshire", NJ: "New Jersey", NM: "New Mexico", NY: "New York", NC: "North Carolina", ND: "North Dakota", OH: "Ohio", OK: "Oklahoma", OR: "Oregon", PA: "Pennsylvania", RI: "Rhode Island", SC: "South Carolina", SD: "South Dakota", TN: "Tennessee", TX: "Texas", UT: "Utah", VT: "Vermont", VA: "Virginia", WA: "Washington", WV: "West Virginia", WI: "Wisconsin", WY: "Wyoming", PR: "Puerto Rico" };
const CAP = { AB: "Alberta", BC: "British Columbia", MB: "Manitoba", NB: "New Brunswick", NL: "Newfoundland and Labrador", NS: "Nova Scotia", NT: "Northwest Territories", NU: "Nunavut", ON: "Ontario", PE: "Prince Edward Island", QC: "Quebec", SK: "Saskatchewan", YT: "Yukon" };
const CC_WORDS = { uk: "United Kingdom", gb: "United Kingdom", england: "United Kingdom", scotland: "United Kingdom", wales: "United Kingdom", usa: "United States", us: "United States", canada: "Canada",
  // Dec 14 2026: the search log has "poza rica mx", "nuernberg de", "roma it", "uberlandia br"
  mx: "Mexico", mexico: "Mexico", de: "Germany", germany: "Germany", it: "Italy", italy: "Italy", br: "Brazil", brazil: "Brazil", fr: "France", france: "France", es: "Spain", spain: "Spain",
  ie: "Ireland", ireland: "Ireland", au: "Australia", australia: "Australia", nz: "New Zealand", jp: "Japan", japan: "Japan", ph: "Philippines", philippines: "Philippines", nl: "Netherlands", netherlands: "Netherlands" };
// the language of a guide written for local parents, from its address (shown beside its name when no English guide matches)
const LANG_OF = [[/navidad|actividades/, "Spanish"], [/weihnacht|aktivitaeten/, "German"], [/noel|activites/, "French"], [/natale|attivita/, "Italian"], [/natal/, "Portuguese"], [/kerst/, "Dutch"], [/jul|joulu/, "Nordic"], [/swieta|boze/, "Polish"]];
// a guide in another language is not offered in the English search
const NOT_EN = /\/(?:christmas-events\/)?(?:[a-z-]*-)?(navidad|weihnacht|noel|natale|natal|kerst|jul-|julen|joulu|ziemas|kaledu|kaledos|boze|swieta|vanoce|vianoce|karacsony|craciun|bozic|novyy-god|rozhdestvo|kerstmis|activites|actividades|attivita|aktivitaeten|nadal|eguberri|juleaktiviteter)/;
const KIND_WORDS = {
  santa: "santa santas claus father grotto grottos elf elves northpole", lights: "lights light lighting illuminations illumination glow lightscape",
  parade: "parade parades", show: "nutcracker panto pantomime ballet carol show shows theatre theater concert concerts musical symphony",
  market: "market markets christkindl christkindlmarket christkindlmarkt bazaar fair", crafts: "craft crafts gingerbread ornament workshop workshops",
  story: "story storytime storytimes", train: "train trains polar express railway railroad steam", eve: "church churches eve service services mass candlelight midnight"
};
const XM_ASK = /\b(christmas|xmas|santa(?! (cruz|fe|barbara|rosa|ana|clara|maria|monica|clarita|paula|ynez))|santas|claus|grotto|elf|elves|polar express|north pole|nutcracker|grinch|reindeer|advent|christkindl\w*|tree lighting|holiday lights|candlelight|midnight mass)\b/;
const KIND_OF = {}; for (const [k, ws] of Object.entries(KIND_WORDS)) for (const w of ws.split(" ")) KIND_OF[w] = k;

const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/['’`.]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
const miles = (a, b) => { const r = Math.PI / 180, dl = (b.lat - a.lat) * r, dg = (b.lng - a.lng) * r; const h = Math.sin(dl / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dg / 2) ** 2; return 7917.5 * Math.asin(Math.min(1, Math.sqrt(h))); };

/* ---- the guides index: every live English city, state and country guide, at its current address ---- */
let GX = { src: null, list: [] };
export function buildGuides(live, moves, other) {
  const out = [], to = (moves && moves.to) || new Map();
  for (const [p, c] of Object.entries((live && live.cities) || {})) {
    if (!Array.isArray(c) || NOT_EN.test(p) !== !!other) continue;
    const code = ((p.match(/-([a-z]{2})$/) || [])[1] || "").toUpperCase(), country = c[3] || "";
    const reg = country === "United States" && US[code] ? code : country === "Canada" && CAP[code] ? code : "";
    const regName = reg ? (US[reg] || CAP[reg]) : "";
    let label = reg ? `${c[2]}, ${reg}` : country && country !== c[2] ? `${c[2]}, ${country === "United Kingdom" ? "UK" : country}` : c[2];
    if (other) { const L = LANG_OF.find(([rx]) => rx.test(p)); label += ` (${L ? L[1] : "local language"})`; }
    const lat = typeof c[7] === "number" ? c[7] : null, lng = typeof c[8] === "number" ? c[8] : null;
    out.push({ u: to.get(p) || p, op: p, nm: c[2], label, n: c[0] || 0, f: c[1] || 0, lat, lng, k: "city", fl: to.has(p) ? 1 : 0, reg,
      name: norm(c[2]), extra: norm([reg, regName, country, country === "United Kingdom" ? "uk england scotland wales" : ""].join(" ")) });
  }
  for (const [p, g] of Object.entries((!other && live && live.guides) || {})) {
    if (!g || (g.kind !== "state" && g.kind !== "country") || NOT_EN.test(p)) continue;
    out.push({ u: p, op: p, nm: g.name, label: g.kind === "state" ? `${g.name} guide` : `${g.name} guide`, n: g.e || 0, f: g.f || 0, lat: null, lng: null, k: g.kind, fl: 0, name: norm(g.name), extra: g.kind === "state" ? "state" : "country" });
  }
  return out;
}
function guides(live, moves) {
  const k = `${live.generated || ""}|${live.today || ""}|${(moves && moves.at) || 0}|${(moves && moves.to && moves.to.size) || 0}`;
  if (GX.key !== k) GX = { key: k, list: buildGuides(live, moves), other: null };
  return GX.list;
}
function otherGuides(live, moves) { guides(live, moves); if (!GX.other) GX.other = buildGuides(live, moves, true); return GX.other; }
/* the guides a query names. Returns [{entry, score, used: Set of token indexes}] best first */
const ALIAS = { nyc: "new york city", ny: "new york", la: "los angeles", sf: "san francisco", dc: "washington", philly: "philadelphia", vegas: "las vegas", nola: "new orleans", dfw: "dallas", chi: "chicago", atl: "atlanta", saint: "st", ste: "st", mount: "mt", fort: "ft",
  // Dec 14 2026: local names people type for cities with English guides
  nurnberg: "nuremberg", nuernberg: "nuremberg", munchen: "munich", muenchen: "munich", koln: "cologne", koeln: "cologne", roma: "rome", wien: "vienna", praha: "prague", firenze: "florence", venezia: "venice", milano: "milan", napoli: "naples", lisboa: "lisbon", kobenhavn: "copenhagen", bruxelles: "brussels" };
const STATE_OF = {}; for (const [c, n] of Object.entries(US)) { STATE_OF[c.toLowerCase()] = c; STATE_OF[norm(n)] = c; }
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
    let pre = 0;
    if (!score && q.length >= 3 && !kindOnly && nm.startsWith(q)) { score = nm.startsWith(q + " ") ? (T.length > 1 ? 98 : 85) : 70; exact = score === 98; pre = 1; T.forEach((_, i) => used.add(i)); }
    if (!score) continue;
    // Dec 14 2026 ("salem ma" found Salem, OR): a different U.S. state named right after the name, or anywhere by its
    // full name, means another town of that name
    if (e.reg && US[e.reg]) {
      const last = Math.max(...used), nx = T[last + 1], nx2 = nx && T[last + 2] ? nx + " " + T[last + 2] : "";
      const named = (nx && nx.length === 2 && STATE_OF[nx]) || (nx2 && STATE_OF[nx2]) || T.map((w, i) => !used.has(i) && w.length > 3 && STATE_OF[w]).find(Boolean);
      if (named && named !== e.reg) { score -= 60; exact = false; }
    }
    // the other words name its state, province or country ("london ontario", "portland or", "austin texas")
    const ex = " " + e.extra + " ";
    T.forEach((w, i) => { if (!used.has(i) && w.length >= 2 && ex.includes(" " + w + " ")) { score += 30; used.add(i); } });
    T.forEach((w, i) => { if (!used.has(i) && CC_WORDS[w] && e.extra.includes(norm(CC_WORDS[w]))) { score += 30; used.add(i); } });
    if (e.k !== "city") score -= 12;
    // words left over that are not a kind of event ("new" in "new york" when matching York) count against the match
    T.forEach((w, i) => { if (!used.has(i) && !KIND_OF[w]) score -= 15; });
    res.push({ e, score: score + Math.min(9, Math.log10(1 + e.n) * 3) + e.fl * 2, used, exact, pre });
  }
  if (!res.length && !kindOnly && q.length >= 4) {
    // Dec 6 2026: typos ("glasow", "manchster", "edinburg"): the closest names one or two letters away, same first letter
    const max = q.length >= 8 ? 2 : 1;
    for (const e of list) {
      // Dec 14 2026: a wrong first letter too, for longer names ("oasadena")
      if (!e.name || (e.name[0] !== q[0] && q.length < 6) || Math.abs(e.name.length - q.length) > max) continue;
      const dd = lev(e.name, q, max);
      if (dd <= max) res.push({ e, score: 90 - dd * 6 + Math.min(9, Math.log10(1 + e.n) * 3) - (e.k !== "city" ? 12 : 0), used: new Set(T.map((_, i) => i)), exact: true, fuzzy: 1 });
    }
  }
  return res.sort((a, b) => b.score - a.score || b.e.n - a.e.n).slice(0, 8);
}
function lev(a, b, max) {
  if (a === b) return 0;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i]; let lo = i;
    for (let j = 1; j <= b.length; j++) { cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (cur[j] < lo) lo = cur[j]; }
    if (lo > max) return max + 1;
    prev = cur;
  }
  return prev[b.length];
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

// Dec 8 2026: Viator tours abroad are priced in the destination's own currency. Symbols before the number, the euro and
// the Nordic krone/krona after it; currencies without cents (yen, won, forint, krona of Iceland) are whole numbers.
const CUR = { USD: "$", CAD: "CA$", AUD: "A$", NZD: "NZ$", GBP: "\u00a3", EUR: "\u20ac", JPY: "\u00a5", CHF: "CHF\u00a0", INR: "\u20b9", HKD: "HK$", SGD: "S$", MXN: "MX$", BRL: "R$", ZAR: "R", KRW: "\u20a9", ILS: "\u20aa", PHP: "\u20b1", THB: "\u0e3f", TWD: "NT$", PLN: "z\u0142", CZK: "K\u010d", DKK: "kr", SEK: "kr", NOK: "kr", ISK: "kr", HUF: "Ft" };
const CUR_AFTER = new Set(["EUR", "PLN", "CZK", "DKK", "SEK", "NOK", "ISK", "HUF"]), NO_CENTS = new Set(["JPY", "KRW", "HUF", "ISK", "CLP", "VND", "IDR", "COP", "TWD"]);
export function money(n, cur) { const c = String(cur || "USD").toUpperCase(), v = NO_CENTS.has(c) ? Math.round(n) : Math.round(n * 100) / 100, s = Number.isInteger(v) ? (v >= 10000 ? v.toLocaleString("en-US") : String(v)) : v.toFixed(2);
  return CUR[c] ? (CUR_AFTER.has(c) ? s + "\u00a0" + CUR[c] : CUR[c] + s) : s + " " + c; }
export async function offersFor(env, toks, place, kind, day, opt) {
  opt = opt || {};
  const db = env && env.OFFERS_DB; if (!db) return [];
  try {
    let sql = `SELECT o.id AS id, o.provider AS pv, o.name AS name, o.place AS place, o.price_text AS price, o.image AS img, o.duration AS dur, o.company AS co, o.currency AS cur, o.basis AS bs, a.price_low AS lo, o.lat AS lat, o.lng AS lng, a.next_open AS nx
      FROM offers o JOIN offer_avail a ON a.offer_id = o.id
      WHERE o.status = 'live' AND a.open_days > 0 AND a.next_open >= ?1`
      + (opt.trains ? ` AND (' ' || o.kinds || ' ') LIKE '% train %'` + (opt.noXmas ? ` AND (' ' || o.kinds || ' ') LIKE '% nonxmas %'` : ``) : ` AND (' ' || o.kinds || ' ') NOT LIKE '% nonxmas %'`);
    const b = [day];
    if (place && place.lat != null) { const r0 = opt.trains ? 1.2 : 0.7; sql += ` AND o.lat BETWEEN ?2 AND ?3 AND o.lng BETWEEN ?4 AND ?5`; b.push(place.lat - r0, place.lat + r0, place.lng - r0 * 1.4, place.lng + r0 * 1.4); }
    else { if (!toks.length) return []; toks.slice(0, 4).forEach((t, i) => { sql += ` AND (lower(o.name) LIKE ?${b.length + 1} OR lower(COALESCE(o.place,'')) LIKE ?${b.length + 1} OR lower(o.kinds) LIKE ?${b.length + 1})`; b.push(`%${t}%`); }); }
    if (!opt.trains && kind && /^(santa|lights|show|market|crafts|train)$/.test(kind)) { sql += ` AND (' ' || o.kinds || ' ') LIKE ?${b.length + 1}`; b.push(`% ${kind === "crafts" ? "craft" : kind} %`); }
    // Dec 7 2026 (Matt: "I want them to show here"): FareHarbor and Viator are read separately, so a city full of
    // FareHarbor listings cannot push every Viator tour past the row limit
    const [r, rv] = await Promise.all([db.prepare(sql + ` AND o.provider <> 'viator' ORDER BY a.next_open LIMIT 40`).bind(...b).all(), db.prepare(sql + ` AND o.provider = 'viator' ORDER BY a.next_open LIMIT 12`).bind(...b).all()]);
    let rows = [...(r.results || []), ...(rv.results || [])].map((o) => ({ id: o.id, co: o.co || "", lo: o.lo > 0 ? o.lo : 0, cur: o.cur || "USD", u: "/__rtt/book/" + encodeURIComponent(o.id), nm: o.name, place: o.place || "", price: o.price || (o.lo > 0 ? "From " + money(o.lo, o.cur) + (o.bs === "group" ? " per group" : "") : ""), d: o.nx || "", img: /^https:\/\//.test(o.img || "") ? o.img : /^[A-Za-z0-9_-]{8,64}$/.test(o.img || "") ? "https://cdn.filestackcontent.com/resize=width:160,height:160,fit:crop/" + o.img : "", dur: o.dur || "", mi: place && place.lat != null && o.lat != null ? Math.round(miles(place, o)) : null }));
    if (place && place.lat != null) rows.sort((a, b) => (a.mi ?? 1e9) - (b.mi ?? 1e9));
    // Dec 7 2026: FareHarbor experiences first, Viator tours after. Since Dec 9 both open their booking page in a new tab.
    rows.sort((a, b) => (/^viator:/.test(a.id) - /^viator:/.test(b.id)));
    // one per seller: several listings from one company are usually the same outing by age group or seat class
    const cos = new Set(opt.skipP ? await opt.skipP : opt.skip || []); rows = rows.filter((o) => { const c = o.co || o.id; if (cos.has(c) || cos.has(o.id)) return false; cos.add(c); return true; });
    // three cards: FareHarbor first, and the third goes to the best Viator tour when there is one (Viator fills any
    // place FareHarbor leaves empty)
    { const fh = rows.filter((o) => !/^viator:/.test(o.id)), vi = rows.filter((o) => /^viator:/.test(o.id)).sort((a, b) => viatorRank(a.nm, a.lo, a.cur) - viatorRank(b.nm, b.lo, b.cur)), nf = Math.min(fh.length, vi.length ? 2 : 3);
      rows = [...fh.slice(0, nf), ...vi.slice(0, 3 - nf)]; }
    if (opt.keep) return rows;
    return rows.map(({ co, ...o }) => o);
  } catch (e) { console.log("ss offers", e && e.message); return []; }
}

/* Christmas Live badges (Dec 6 2026, Matt: "for cities and events on the search feature I want there to be a live icon
   if they are on earth and take them to that event or city on the app, so people can see what an event is like before
   they go"). A city guide gets lv (the globe city, with lvn videos) when Christmas Live has videos there; an event gets
   lv when one of the videos was filmed at that event (a video's page is the event's slug). Christmas Live opens on a
   city (?city=<hub>), where the event's videos play. The globe is read once per 10 minutes (livelink.js getGlobe); a
   city's video list once per 10 minutes, for at most 4 cities per search, and never for longer than 900 ms. */
const LIVE_BASE = "https://rally-social.billowing-wave-c5de.workers.dev";
const LPAGES = new Map();
async function livePages(hub) {
  const c = LPAGES.get(hub); if (c && Date.now() - c.at < 6e5) return c.set;
  const set = new Set();
  try {
    const r = await fetch(`${LIVE_BASE}/api/live?limit=30&hub=${encodeURIComponent(hub)}`, { cf: { cacheTtl: 600, cacheEverything: true } });
    if (r.ok) { const j = await r.json(); for (const p of (j && j.posts) || []) if (p && p.page) set.add(String(p.page)); }
  } catch (e) { }
  LPAGES.set(hub, { at: Date.now(), set }); if (LPAGES.size > 400) LPAGES.delete(LPAGES.keys().next().value);
  return set;
}
const segs = (u) => String(u || "").replace(/^https?:\/\/[^/]+/, "").split(/[?#]/)[0].replace(/^\/+|\/+$/g, "").split("/").filter(Boolean);
const within = (p, ms, dflt) => Promise.race([p, new Promise((r) => setTimeout(() => r(dflt), ms))]);
export async function addLive(out, ctx, deps) {
  if (!deps || !deps.getGlobe) return out;
  const G = await within(Promise.resolve(deps.getGlobe(ctx)).catch(() => null), 900, null);
  if (!G || !G.by) return out;
  for (const x of out.g || []) {
    const s = segs(x.u); if (!s.length) continue;
    const c = G.by.get(s[s.length - 1]) || G.by.get(s.slice(1).join("-")) || G.by.get(s.join("-"));
    if (c && c.n > 0) { x.lv = c.hub; x.lvn = c.n; }
  }
  const evs = (out.ev || []).slice(0, 8).map((x) => ({ x, slug: segs(x.u).pop() || "" })).filter((o) => /^[a-z0-9-]+$/.test(o.slug));
  const hubs = [];
  for (const o of evs) { const L = liveFor(G, { evslug: o.slug }); if (L && !L.near) { o.hub = L.hub; if (!hubs.includes(L.hub)) hubs.push(L.hub); } }
  const want = hubs.slice(0, 4), get = deps.livePages || livePages;
  const sets = await within(Promise.all(want.map((h) => Promise.resolve(get(h)).catch(() => new Set()))), deps.liveWait || 900, []);
  const by = new Map(want.map((h, i) => [h, sets[i]]));
  for (const o of evs) { const S = o.hub && by.get(o.hub); if (S && S.has(o.slug)) o.x.lv = o.hub; }
  return out;
}

/* Dec 14 2026 (Matt: "improve search speed and accuracy"), from two weeks of the search log:
   - kind words typed wrong ("nurcracker") are read as the kind;
   - a U.S. town without a guide ("winnemucca", "salem ma", "elkin", "seneca sc") is found in the U.S. place list
     (/rtt/geo/us, the hub finder's) and answered with the guides and events around it;
   - Rally's own pages ("contact", "about", "wholesale", "register my event") come back as pages;
   - "this weekend" / "today" set the sheet's filter, and a city with a weekend page offers it. */
const KIND_FIX = Object.keys(KIND_OF).filter((w) => w.length >= 6);
function fixKind(w) {
  if (KIND_OF[w] || w.length < 6 || /^\d/.test(w)) return w;
  const max = w.length >= 9 ? 2 : 1;
  for (const k of KIND_FIX) if (Math.abs(k.length - w.length) <= max && k[0] === w[0] && lev(k, w, max) <= max) return k;
  return w;
}
/* Dec 30 2026 (search log: "tra", "stea train"): a train word typed part way is read as the word */
const HALF = "train steam trolley museum caboose railroad railway locomotive".split(" ");
function fixHalf(w) {
  if (w.length < 3 || w.length > 6 || KIND_OF[w] || HALF.includes(w)) return w;
  const H = HALF.filter((k) => k.length > w.length && k.startsWith(w)); if (H.length !== 1 || (w.length < 4 && H[0] !== "train")) return w;
  return H[0];
}
/* Dec 30 2026 (search log: "harry potter" was Potter, WI; "winter" was Winter, WI; "thomas" was Thomas, WV): everyday
   words that are also the name of a very small town are not read as that town unless a state follows */
const NOT_TOWN = new Set("winter summer spring autumn fall thomas potter santa holiday christmas polar express starlight photos photo writer book books gift gifts toy toys dinner lunch brunch birthday party kids family dog dogs steam diesel caboose engine trolley tram subway metro model lego brio price prices ticket tickets schedule map hours open today friendship story stories hope joy grace star north pole reading home railroad junction depot union center centre liberty harmony".split(" "));
const PAGES = [
  // Dec 14 2026 (Matt: "if someone searches contact. say we would love to connect, please email us at hello@...")
  ["mailto:hello@rallytakesthetrain.com", "We would love to connect", "Please email us at hello@rallytakesthetrain.com", "contact email mail reach touch hello connect support help question questions"],
  ["/our-story", "Our story", "Rally Takes the Train, written by Kelsey in memory of her mom", "about story author kelsey who us team"],
  ["/the-book", "Rally Takes the Train, the book", "The corgi train picture book behind this site", "book rally rtt corgi buy picture amazon kindle"],
  ["/verified-event-badge", "For event organizers: get Verified", "List your event and unlock your Verified badge", "organizer organizers register registration verified verify badge host list add submit management manage claim"],
  ["/press", "Press kit", "Media, reviews and images", "press media kit journalist reviews"],
  ["/wholesale", "Wholesale", "Order the book for your store", "wholesale bookstore retailer retail stockist bulk"],
  ["/for-educators", "For teachers", "Classroom ideas and a free book for teachers", "teacher teachers educator educators classroom school library librarian"],
  ["/coloring-pages", "Free coloring pages", "Train coloring pages to print", "coloring colouring printable printables activity sheets"],
  ["/ad-free", "Go ad free", "Browse Rally with no ads", "ads ad free adfree advert adverts advertising"],
  ["/returns", "Returns", "Returns and refunds", "return returns refund refunds"],
  ["/privacy", "Privacy", "How Rally handles your data", "privacy cookies data"],
  ["/blog", "Blog", "Stories and guides from Rally", "blog articles"],
  ["/train-museums", "Train museums", "All 650, by state or near you", "museum museums"],
  ["/dogs-on-trains", "Dogs on trains", "Taking your dog on the train", "dog dogs pet pets"],
  ["/amtrak-routes-with-kids", "Amtrak with kids", "Every Amtrak route, planned for families", "amtrak"],
  ["/train-trips-with-kids", "Train trips with kids", "42 trips, stop by stop", "amtrak trip trips"]
];
const PG_OF = {}; PAGES.forEach((p, i) => p[3].split(" ").forEach((w) => { (PG_OF[w] = PG_OF[w] || []).push(i); }));
/* Dec 30 2026 (Matt: "improve search"; "coast starlight" was read as Starlight, PA): every Amtrak route by name opens
   its "with kids" guide. A route is named when every word of one of its names is typed; the longest name wins. */
const ROUTES = [
  ["amtrak-cascades", "Amtrak Cascades", "cascades"], ["capitol-corridor", "Capitol Corridor", "capitol corridor"], ["coast-starlight", "Coast Starlight", "coast starlight|starlight"],
  ["gold-runner", "Gold Runner", "gold runner|san joaquins"], ["pacific-surfliner", "Pacific Surfliner", "pacific surfliner|surfliner"], ["california-zephyr", "California Zephyr", "california zephyr|zephyr"],
  ["empire-builder", "Empire Builder", "empire builder"], ["heartland-flyer", "Heartland Flyer", "heartland flyer"], ["southwest-chief", "Southwest Chief", "southwest chief"],
  ["sunset-limited", "Sunset Limited", "sunset limited"], ["texas-eagle", "Texas Eagle", "texas eagle"], ["blue-water", "Blue Water", "blue water"],
  ["borealis", "Borealis", "borealis"], ["city-of-new-orleans", "City of New Orleans", "city new orleans"], ["hiawatha", "Hiawatha", "hiawatha"],
  ["illini-saluki", "Illini and Saluki", "illini|saluki"], ["illinois-zephyr-carl-sandburg", "Illinois Zephyr and Carl Sandburg", "illinois zephyr|carl sandburg"], ["lincoln-service", "Lincoln Service", "lincoln service"],
  ["missouri-river-runner", "Missouri River Runner", "missouri river runner|river runner"], ["pere-marquette", "Pere Marquette", "pere marquette"], ["wolverine", "Wolverine", "wolverine"],
  ["acela", "Acela", "acela"], ["adirondack", "Adirondack", "adirondack"], ["downeaster", "Downeaster", "downeaster"],
  ["empire-service", "Empire Service", "empire service"], ["ethan-allen-express", "Ethan Allen Express", "ethan allen"], ["hartford-line-valley-flyer", "Hartford Line and Valley Flyer", "hartford line|valley flyer"],
  ["keystone-service", "Keystone Service", "keystone service|keystone"], ["lake-shore-limited", "Lake Shore Limited", "lake shore limited|lake shore"], ["maple-leaf", "Maple Leaf", "maple leaf"],
  ["northeast-regional", "Northeast Regional", "northeast regional"], ["pennsylvanian", "Pennsylvanian", "pennsylvanian"], ["vermonter", "Vermonter", "vermonter"],
  ["auto-train", "Auto Train", "auto train"], ["cardinal", "Cardinal", "cardinal"], ["carolinian", "Carolinian", "carolinian"],
  ["crescent", "Crescent", "crescent"], ["floridian", "Floridian", "floridian"], ["mardi-gras-service", "Mardi Gras Service", "mardi gras"],
  ["palmetto", "Palmetto", "palmetto"], ["piedmont", "Piedmont", "piedmont"], ["silver-meteor", "Silver Meteor", "silver meteor"]
];
const RT = ROUTES.map((r) => ({ r, keys: r[2].split("|").map((k) => k.split(" ")) }));
const RT_FILL = new Set("amtrak train trains route routes line kids with the of and on a to ride riding tickets".split(" "));
const RT_PLACE = new Set("piedmont crescent cardinal palmetto keystone adirondack starlight zephyr cascades hiawatha wolverine".split(" "));
export function routeFor(toks) {
  const T = toks.map(norm).filter(Boolean), S = new Set(T); let best = null;
  for (const x of RT) for (const k of x.keys) if (k.every((w) => S.has(w)) && (!best || k.length > best.k.length)) best = { x, k };
  if (!best) return null;
  const used = new Set(best.k);
  // a one word name that is also a place ("piedmont", "crescent", "cardinal") is the route only by itself or next to "amtrak"
  if (best.k.length === 1 && RT_PLACE.has(best.k[0]) && !T.every((w) => used.has(w) || RT_FILL.has(w))) return null;
  return { u: "/blog/" + best.x.r[0] + "-with-kids", nm: best.x.r[1] + " with kids", m: "Amtrak: tickets, seats and every stop", rt: 1, only: T.every((w) => used.has(w) || RT_FILL.has(w)) };
}
export function pagesFor(toks) {
  const T = toks.map(norm).filter(Boolean); if (!T.length) return [];
  const route = routeFor(toks); if (route) return [route];
  if (T.length > 4) return [];
  const hit = new Map(); T.forEach((w) => { let L = PG_OF[w]; if (!L && w.length >= 6) { const k = Object.keys(PG_OF).find((k) => k.length >= 6 && k[0] === w[0] && Math.abs(k.length - w.length) <= 1 && lev(k, w, 1) <= 1); L = k ? PG_OF[k] : null; } (L || []).forEach((i) => hit.set(i, (hit.get(i) || 0) + 1)); });
  return [...hit.entries()].sort((a, b) => b[1] - a[1] || a[0] - b[0]).slice(0, 2).map(([i]) => ({ u: PAGES[i][0], nm: PAGES[i][1], m: PAGES[i][2] }));
}
/* Dec 29 2026 (Matt: the header search says "Search trains, museums and cities"): train museums by name ("georgetown
   loop"), by town or state ("strasburg", "steam museum ohio"), and the closest ones to a named place or the reader.
   Returns { rows, top }: top when the words name a museum, so it is listed first. */
const MU_GEN = new Set("train trains railroad railroads railway railways rail museum museums steam depot station the of and at in a for ride rides with kids scenic heritage trolley near me experience experiences".split(" "));
const MU = MUSEUMS.map((m) => ({ m, n: " " + norm(m[1]) + " ", h: " " + norm(m[1] + " " + m[2] + " " + (US[m[3]] || "")) + " " + String(m[3]).toLowerCase() + " " }));
export function museumsFor(toks, pt, kind) {
  const W = toks.map(norm).join(" ").split(" ").filter(Boolean), own = W.filter((w) => !MU_GEN.has(w)), rail = W.some((w) => MU_GEN.has(w) && w.length > 4);
  const row = (x, d) => ({ u: "/museums/" + x.m[0], nm: x.m[1], town: [x.m[2], x.m[3]].filter(Boolean).join(", "), r: x.m[6], ...(d != null ? { mi: Math.round(d) } : {}) });
  if (own.length && own.join("").length >= 3) {
    const hit = MU.filter((x) => own.every((w) => x.h.includes(" " + w)));
    const byName = hit.filter((x) => own.every((w) => x.n.includes(" " + w)));
    // a town's own name in a museum's name is not a search for the museum ("denver"), two words of a name or a rail word is
    const top = byName.length > 0 && (own.length > 1 || rail || (!pt && !kind));
    const say = W.join(" "), at = (x) => (x.n.startsWith(" " + say) ? 0 : x.n.includes(" " + say) ? 1 : 2); byName.sort((x, y) => at(x) - at(y));
    const list = [...byName, ...hit.filter((x) => !byName.includes(x))].slice(0, 4);
    if (list.length && (top || rail || (!pt && !kind))) return { rows: list.map((x) => row(x)), top: top || rail };
  }
  if (kind && kind !== "train") return { rows: [], top: false };
  if (!pt || pt.lat == null) return { rows: [], top: false };
  const near = MU.filter((x) => x.m[4] != null).map((x) => ({ x, d: miles(pt, { lat: x.m[4], lng: x.m[5] }) })).filter((o) => o.d < 100).sort((a, b) => a.d - b.d).slice(0, 3);
  return { rows: near.map((o) => row(o.x, o.d)), top: false };
}
const GEO = new Map();
async function geoRows(name, ctx, deps) {
  const sh = name.slice(0, 2); if (!/^[a-z0-9_]{2}$/.test(sh)) return null;
  if (!GEO.has(sh)) {
    let S = null;
    try { S = deps && deps.geo ? await deps.geo(sh) : await (await geoShard("/rtt/geo/us/" + sh + ".json", "GET", ctx || { waitUntil() { } })).json(); } catch (e) { S = null; }
    if (GEO.size > 120) GEO.delete(GEO.keys().next().value);
    GEO.set(sh, S || {});
  }
  return (GEO.get(sh) || {})[name] || null;
}
/* a U.S. town the words name: the longest run of words that is a town, with a state if one is named; most ZIP codes first */
export async function geoTown(toks, ctx, deps) {
  let W = toks.map(norm).filter((w) => w && !KIND_OF[w]); if (!W.length) return null;
  let st = "";
  const last = W[W.length - 1], last2 = W.length > 2 ? W[W.length - 2] + " " + last : "";
  if (last2 && STATE_OF[last2] && W.length > 2) { st = STATE_OF[last2]; W = W.slice(0, -2); }
  else if (STATE_OF[last] && W.length > 1) { st = STATE_OF[last]; W = W.slice(0, -1); }
  W = W.map((w) => (w === "saint" || w === "ste" ? "st" : w === "mount" ? "mt" : w === "fort" ? "ft" : w));
  let tries = 0;
  for (let n = Math.min(4, W.length); n >= 1; n--) for (let i = 0; i + n <= W.length; i++) {
    const name = W.slice(i, i + n).join(" "); if (name.length < 4 || STATE_OF[name]) continue;
    if (++tries > 6) return null;
    let rows = await geoRows(name, ctx, deps); if (!rows || !rows.length) continue;
    if (st) rows = rows.filter((r) => r[1] === st); if (!rows.length) continue;
    const r = rows.slice().sort((a, b) => (b[4] || 0) - (a[4] || 0))[0];
    return { nm: `${r[0]}, ${r[1]}`, lat: r[2], lng: r[3], used: new Set(W.slice(i, i + n)), st: st ? 1 : 0, sz: r[4] || 0 };
  }
  return null;
}
const WK_BASE = new Set(WK_CITIES.map((c) => c.base));
/* Dec 14 2026 (Matt: "make it even more engaging"): "Families are searching" in the empty sheet. Only searches people
   opened a result from at least twice in 3 days, that named a place or a kind of event, in plain words: no ZIP codes,
   nothing personal, no stray test words. Read once an hour per copy of the Worker. */
let HOT = { at: 0, list: [] };
export async function trending(env, now = Date.now()) {
  if (now - HOT.at < 36e5 && HOT.at) return HOT.list;
  const db = env && env.OFFERS_DB; if (!db) return [];
  let list = [];
  try {
    const r = await db.prepare(`SELECT lower(q) AS q, SUM(picks) AS p, MAX(place) AS place, MAX(kind) AS kind FROM search_log
      WHERE day >= date('now','-3 days') AND q NOT LIKE '%(%' GROUP BY lower(q)
      HAVING SUM(picks) >= 2 AND (MAX(place) IS NOT NULL OR MAX(kind) IS NOT NULL) ORDER BY p DESC LIMIT 40`).all();
    const seen = new Set();
    for (const x of r.results || []) {
      const q = String(x.q || "").trim();
      if (!/^[a-z][a-z ,'.-]{2,30}$/.test(q) || q.split(" ").length > 4 || personal(q) || /\b(test|xyz|sitemap|exist|asdf|null|undefined)\b/.test(q)) continue;
      // the place the search found, not the words typed ("san marcoos" is San Marcos, "washington tacoma this weekend" is Tacoma)
      const pl = x.place && !x.kind && !/^ZIP /.test(x.place) ? String(x.place).split(",")[0].trim() : "";
      if (x.kind && q.split(" ").length > 3) continue;
      const qq = pl || q, k = String(x.place || q).toLowerCase(); if (seen.has(k) || !/^[A-Za-z][A-Za-z .'-]{1,30}$/.test(qq)) continue; seen.add(k);
      list.push({ q: qq.toLowerCase(), nm: qq.replace(/\b[a-z]/g, (c) => c.toUpperCase()) });
      if (list.length >= 6) break;
    }
  } catch (e) { console.log("ss trending", e && e.message); }
  HOT = { at: now, list }; return list;
}

/* Dec 14 2026 (Matt: "if someone searches sitemap xml or a bot does it say this search is blocked"): searches for site
   files and probes ("sitemap xml", "robots txt", "wp-admin", ".env", SQL or script bits, runs of brackets) and searches
   from crawlers and scripts get "This search is blocked." and are left out of the search log and the dashboard. */
const SS_BLOCK = /\b(?:site\s*map|sitemap|robots(?:\s*|\.)txt|wp[\s_-]*(?:admin|login|content|includes|json)|xmlrpc|phpmyadmin|cgi[\s_-]*bin|etc\s*passwd|union\s+select|select\s+\S+\s+from|drop\s+table|javascript\s*:)\b|\.env\b|\.(?:php|asp|aspx|jsp|xml)\b|<\s*script|[{}<>|\\$;`]{3,}|(.)\1{7,}/i;
const SS_BOT = /bot\b|bot\/|crawl|spider|slurp|headless|python-requests|python-urllib|curl\/|wget|scrapy|go-http-client|httpclient|java\/|okhttp|axios\/|node-fetch|libwww|facebookexternalhit|preview/i;
export function ssBlocked(raw, request) { const ua = (request && request.headers && request.headers.get("user-agent")) || ""; return SS_BLOCK.test(String(raw || "")) || (!!ua && SS_BOT.test(ua)); }
export async function siteSearchJson(request, env, ctx, deps) {
  const u = new URL(request.url), cf = request.cf || {};
  // Dec 29 2026: the new train museum hub reads everything it searches in one go (museum-hub.js), free and uncounted
  if (u.searchParams.get("hub") === "1") { const hub = await museumHubData(env, ctx); const idle = { q: "", g: [], ev: [], tr: [], ch: [], ex: [], xt: [], pg: [], mu: [] }; return hub ? { ok: 1, ...idle, hub } : { ok: 0, ...idle }; }
  const raw = (u.searchParams.get("q") || "").slice(0, 80).replace(/([a-z]{3,})[\s,]+me\s*$/i, (m, w) => (/^(near|around|to|for|with|by|help|tell|show)$/i.test(w) ? m : w + " maine"));
  const toks = nfTokens(raw).filter((w) => !/^(nearby|around|closest|close|today|tonight|weekend|this|free|whats|things|do|fun|best|top|ideas)$/.test(w)).map(fixKind).map(fixHalf);
  // Dec 16 2026 (Matt: "when someone searches for ad free take them to this link"): ad free, no ads, remove ads
  const adFree = /\bad[\s-]*free\b|\b(no|remove|without|block|hide|stop|turn off|get rid of)\s+(the\s+)?ads?\b|^\s*ads?\s*$/i.test(raw);
  const when = adFree ? "" : /\bweekend\b/i.test(raw) ? "wk" : /\b(today|tonight)\b/i.test(raw) ? "today" : /\bfree\b/i.test(raw) ? "free" : "";
  if (ssBlocked(u.searchParams.get("q") || "", request)) return { ok: 1, blocked: 1, q: "", g: [], ev: [], tr: [], ch: [], ex: [], xt: [], pg: [] };
  // "near me" typed, or only a kind of event ("santa", "christmas lights", "polar express"): around the reader
  const near = u.searchParams.get("near") === "1" || /\b(near me|nearby|around me|close to me|closest)\b/i.test(raw) || (toks.length > 0 && toks.every((w) => KIND_OF[norm(w)])) || (!toks.length && !!when);   // "free events", "this weekend": around the reader
  let lat = parseFloat(u.searchParams.get("lat")), lng = parseFloat(u.searchParams.get("lng"));
  const hasLoc = isFinite(lat) && isFinite(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180;
  if (!toks.length && !near) return { ok: 1, q: "", g: [], ev: [], tr: [], ch: [], ex: [], xt: [] };
  const day = new Date(Date.now() - 5 * 3600e3).toISOString().slice(0, 10);
  const locKey = hasLoc ? `${lat.toFixed(1)},${lng.toFixed(1)}` : near ? `ip:${cf.latitude != null ? (+cf.latitude).toFixed(1) + "," + (+cf.longitude).toFixed(1) : "x"}` : "x";
  const key = `https://rtt-ss.internal/v11/${day}/${when}${near ? "n" : ""}${locKey}/${encodeURIComponent(toks.join(" "))}/${encodeURIComponent(norm(raw))}`;
  try { const hit = await caches.default.match(key); if (hit) return await hit.json(); } catch (e) { }

  const T0 = Date.now(), tm = {};
  // the Christmas Live globe is read while everything else runs, not after (it can take up to 900 ms)
  const globeP = deps && deps.getGlobe ? Promise.resolve().then(() => deps.getGlobe(ctx)).catch(() => null) : null;
  let live = null, moves = null;
  try { [live, moves] = await Promise.all([deps.getLive(ctx, env), deps.loadMoves(env)]); } catch (e) { }
  const G = live ? guides(live, moves) : [];
  let M = toks.length ? matchGuides(G, toks) : [];
  // typeahead: one city clearly ahead ("san die", "corpus chr") is the place
  if (M.length && !M[0].exact && M[0].pre && M[0].e.k === "city" && toks.join(" ").length >= 4 && (M.length === 1 || M[0].score >= M[1].score + 8)) M[0].exact = true;
  // no English guide by that name: a guide written in the city's own language ("poza rica mx", "regensburg")
  if (live && toks.length && !(M.length && M[0].exact && !M[0].fuzzy)) { const O = matchGuides(otherGuides(live, moves), toks).filter((m) => m.exact && !m.fuzzy); if (O.length) M = O.concat(M.filter((m) => !m.exact)).slice(0, 8); }
  // Dec 15 2026 (search log, "museums lebanon mason monroe railroad ohio" opened nothing: Lebanon, TN): a U.S. state
  // spelled out anywhere in the words, even past the five the matcher reads, puts that state's towns first
  { const W = norm(raw).split(" "); let named = "";
    for (let i = W.length - 1; i >= 0 && !named; i--) { const two = i ? W[i - 1] + " " + W[i] : ""; named = (two && STATE_OF[two]) || (W[i].length > 3 && STATE_OF[W[i]]) || ""; }
    if (named && M.length) { const off = (m) => m.e.reg && US[m.e.reg] && m.e.reg !== named; M.forEach((m) => { if (off(m)) m.exact = false; }); M = M.filter((m) => !off(m)).concat(M.filter(off)); } }
  let top = M.length && M[0].exact ? M[0] : null, topPt = null;
  // a U.S. town the guides don't name ("winnemucca", "salem ma", "elkin"): before guessing a near spelling
  let town = null;
  if (toks.length && (!top || top.fuzzy) && !/^\d{5}$/.test(toks[0] || "") && !toks.every((w) => KIND_OF[norm(w)])) {
    try { town = await within(geoTown(toks, ctx, deps), 1500, null); } catch (e) { town = null; }
    // a very small town next to words that are not about it, or an everyday word: not the place meant
    if (town && !town.st && town.sz <= 1) { const other = toks.map(norm).filter((w) => w && !town.used.has(w) && !KIND_OF[w] && !MU_GEN.has(w)); if (other.length || [...town.used].every((w) => NOT_TOWN.has(w))) town = null; }
    if (town) { top = null; M = M.filter((m) => !m.fuzzy); }
  }
  // an Amtrak route by name ("coast starlight", "city of new orleans") is the route, not a place
  const route = toks.length ? routeFor(toks) : null;
  if (route && route.only) { top = null; town = null; }
  tm.place = Date.now() - T0;
  let stTop = null;
  if (top) { topPt = await coordsFor(env, top.e); if (!topPt) { if (top.e.k === "state" || top.e.k === "country") stTop = top; top = null; } }
  tm.coords = Date.now() - T0 - tm.place;
  // a U.S. ZIP code: the middle of its area (the hub finder's ZIP3 table)
  const zip = /^\d{5}$/.test(toks[0] || "") && toks.length <= 2 ? toks[0] : "", zpt = zip && XN_Z3[zip.slice(0, 3)];
  const rest = top ? toks.filter((_, i) => !top.used.has(i)) : zpt ? toks.slice(1) : town ? toks.filter((w) => !town.used.has(norm(w)) && !STATE_OF[norm(w)]) : toks;
  const kind = rest.map((w) => KIND_OF[norm(w)]).find(Boolean) || "";
  const words = rest.filter((w) => !KIND_OF[norm(w)]).map(norm).filter(Boolean);

  // where to look around: the named place, else the reader (near me), else nowhere
  let pt = null, placeOut = null;
  let where = "";
  if (top) { pt = topPt; placeOut = { nm: top.e.label, u: top.e.u, n: top.e.n, f: top.e.f }; if (WK_BASE.has(top.e.op) && top.e.u !== top.e.op) placeOut.wk = top.e.u.replace(/\/$/, "") + "/this-weekend"; }
  else if (town) { pt = { lat: town.lat, lng: town.lng }; placeOut = { nm: town.nm, u: "", town: 1 }; }
  else if (stTop) placeOut = { nm: stTop.e.label, u: stTop.e.u, n: stTop.e.n, f: stTop.e.f, area: 1 };   // "wisconsin": its guide on top
  else if (zpt && zpt[0]) { pt = { lat: zpt[0], lng: zpt[1] }; placeOut = { nm: "ZIP " + zip, u: "", zip }; }
  else if (near) {
    if (hasLoc) { pt = { lat, lng }; where = "you"; }
    else if (cf.latitude != null) { pt = { lat: +cf.latitude, lng: +cf.longitude }; where = cf.city || ""; }
  }

  // Dec 30 2026: with Christmas off the place is only a name and a spot on the map: no link to its (gone) guide, no counts
  if (!SS_XMAS_ON && placeOut) placeOut = { nm: String(placeOut.nm).replace(/ guide$/, ""), u: "", ...(placeOut.area ? { area: 1 } : {}), ...(placeOut.town ? { town: 1 } : {}), ...(placeOut.zip ? { zip: placeOut.zip } : {}) };

  /* Dec 29 2026 (Matt: "ok connect to search"): train museums from the database (src/museum-search.js), read while the
     events are. It answers "dog friendly train rides", "sleep in a caboose", "4-8-4", misspelled names and old names.
     No answer in 1.8 seconds, or an error: the list in museum-index.js, as before. */
  const now = new Date(Date.now() - 6 * 3600e3), dow = (k) => ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][(now.getUTCDay() + k) % 7];
  const placed = !pt || !placeOut ? null : { lat: pt.lat, lng: pt.lng, nm: placeOut.zip ? "ZIP " + zip : placeOut.nm, used: top ? [...top.used].map((i) => norm(toks[i])).filter(Boolean) : town ? [...town.used] : zip ? [zip] : [] };
  const area = !!(stTop || (top && top.e.k !== "city"));   // "pennsylvania": the whole state, not a point in it
  // Christmas is off: a Christmas search says so, shows the museums around a named place, and never lists loosely
  // matched rides from anywhere (Dec 30 2026)
  const xm = !SS_XMAS_ON && !adFree && XM_ASK.test(norm(raw));
  const tMu = Date.now();
  const muP = adFree || !(env && env.EVENTS_DB) ? Promise.resolve(null) : within(Promise.resolve().then(() => siteMuseums(env.EVENTS_DB, raw, area ? { kind, day: { today: dow(0), tomorrow: dow(1) } } : xm && pt && placeOut ? { pt, placed, placeOnly: true, kind: "" } : { pt, placed, placeOnly: !!placeOut && !words.length && !kind, kind, day: { today: dow(0), tomorrow: dow(1) } })).then((x) => { tm.museums = Date.now() - tMu; return x; }).catch((e) => { console.log("ss museum db", e && e.message); return null; }), 1800, null);

  const offerToks = words.length ? words : toks.filter((w) => !top || !top.used.has(toks.indexOf(w)));
  const T1 = Date.now();
  const ex0P = SS_XMAS_ON ? offersFor(env, kind === "train" && pt ? [] : offerToks, pt, kind === "train" ? "" : kind, day, { keep: 1 }) : Promise.resolve([]);
  const xtP = offersFor(env, pt ? [] : (kind === "train" && !words.length ? ["train"] : offerToks), pt, "", day, { trains: 1, noXmas: !SS_XMAS_ON, skipP: ex0P.then((r) => (r || []).map((o) => o.co).filter(Boolean)) });
  let ev = [], tr = [], ch = [];
  if (!SS_XMAS_ON) { /* no events, Christmas trains or services */ }
  else if (pt) {
    const nu = new URL(request.url); nu.pathname = "/christmas-events-for-kids/near.json"; nu.search = "";
    nu.searchParams.set("lat", pt.lat.toFixed(1)); nu.searchParams.set("lng", pt.lng.toFixed(1));
    if (kind && kind !== "train" && kind !== "eve") nu.searchParams.set("kind", kind);
    let A = null; try { A = await nearAllJson(new Request(nu.toString(), { cf: request.cf }), env, ctx, { getServices: deps.getServices }); } catch (e) { console.log("ss near", e && e.message); }
    if (A && A.ok) {
      let L = (A.ev && A.ev.list) || [];
      if (words.length) L = L.filter((x) => has(x.nm, words));
      ev = L.slice(0, 12).map(evRow);
      tr = ((A.tr && A.tr.list) || []).filter((t) => kind !== "train" || !words.length || has(t.nm + " " + t.town, words)).slice(0, 3).map((t) => ({ u: t.u, nm: t.nm, town: t.town, st: t.st, mi: t.mi, d: t.nx || "", low: t.low == null ? null : Math.round(t.low), free: t.free ? 1 : 0, sold: t.sold ? 1 : 0 }));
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
      const F = await findJson(new Request(request.url), env, ctx);   // no reader location: the same answer for everyone, cached once
      ev = (F.ev || []).slice(0, 6).map(evRow);
      tr = (F.tr || []).slice(0, 3).map((t) => ({ u: t.u, nm: t.nm, town: t.town, st: t.st, mi: t.mi, d: "" }));
      ch = (F.ch || []).slice(0, 3).map((c) => ({ u: c.u, nm: c.nm, town: c.town, mi: c.mi, t: (c.t || []).slice(0, 4) }));
    } catch (e) { console.log("ss find", e && e.message); }
  }
  tm.events = Date.now() - T1;
  // Dec 15 2026, from "results nobody opened": events whose name has the kind word typed come first ("nutcracker"
  // showed Lightshow Spectacular first); a search by title keeps events with every word at the start of a word ("gra"
  // showed "Advent programme")
  { const kw = toks.map(norm).filter((w) => KIND_OF[w] && w.length >= 4);
    if (kw.length && ev.length) { const hit = (x) => kw.some((w) => norm(x.nm).includes(w)); ev = ev.filter(hit).concat(ev.filter((x) => !hit(x))); }
    if (!pt) { const W = toks.map(norm).filter((w) => w && !KIND_OF[w]); if (W.length) ev = ev.filter((x) => { const h = " " + norm(x.nm) + " "; return W.every((w) => h.includes(" " + w)); }); } }
  if (kind === "train") ev = ev.filter((x) => /train|express|railway|railroad/i.test(x.nm)).slice(0, 12);   // Dec 15 2026: only train events ("polar express" listed gingerbread houses)
  // more train experiences to book (Dec 6 2026, Matt: every train on FareHarbor, Christmas or not, in its own section):
  // near the place, or by name for a train search, never a seller already shown above (read at the same time, Dec 14)
  const [ex0, xt0] = await Promise.all([ex0P, xtP]); const xt = xt0 || [];
  tm.offers = Date.now() - T1;
  const ex = (ex0 || []).map(({ co, ...o }) => o);

  // guides: the named place first, then other matches; with only a kind or "near me", the closest guides
  let g = !SS_XMAS_ON || town ? [] : M.filter((m) => m.e.k === "city" || m.exact).slice(0, 4).map((m) => ({ u: m.e.u, nm: m.e.label, n: m.e.n, f: m.e.f, k: m.e.k }));
  if (SS_XMAS_ON && !g.length && pt) {
    g = G.filter((e) => e.k === "city" && e.lat != null && e.n > 0).map((e) => ({ e, d: miles(pt, e) })).filter((x) => x.d < 300)
      .sort((a, b) => a.d - b.d).filter((x, i) => x.d < 120 || i < 2).slice(0, 3).map((x) => ({ u: x.e.u, nm: x.e.label, n: x.e.n, f: x.e.f, k: "city", mi: Math.round(x.d) }));
  }
  const pg = pagesFor(toks);
  let mu = await muP; const muOld = !mu && !adFree;
  if (!mu) { mu = { rows: [], top: false }; try { mu = museumsFor(toks, pt, kind); } catch (e) { console.log("ss museums", e && e.message); } }
  /* Dec 30 2026 (Matt: "improve search"). A museum or railroad typed by name is the answer: a place read out of its
     name ("durango silverton" was Silverton, OR; "blue ridge scenic railway georgia" was all of Georgia) is dropped
     unless the museum is there, and the rides to book are the ones at that museum, not the nearest of anything. */
  let xtAt = null;
  if (mu.named && mu.top && mu.at && !adFree) {
    if (placeOut && !(pt && miles(pt, mu.at) < 40)) { placeOut = null; pt = null; where = ""; }
    try { xtAt = ((await within(offersFor(env, [], mu.at, "", day, { trains: 1, noXmas: !SS_XMAS_ON }), 900, null)) || []).filter((o) => o.mi != null && o.mi <= 8); } catch (e) { xtAt = null; }
  }
  // Christmas is off: a Christmas search says so, and never lists loosely matched rides from anywhere
  if (pg.length && !mu.top && !pt && kind !== "train") mu.rows = [];   // "contact", "wholesale": one of Rally's pages, not a museum
  if ((pg.length || mu.top) && !pt) { ev = []; tr = []; }
  if (adFree) { const i = pg.findIndex((x) => x.u === "/ad-free"); const a = i >= 0 ? pg.splice(i, 1)[0] : { u: "/ad-free", nm: PAGES.find((x) => x[0] === "/ad-free")[1], m: PAGES.find((x) => x[0] === "/ad-free")[2] };
    pg.unshift(Object.assign({}, a, { top: 1 })); ev = []; tr = []; ch = []; ex.length = 0; xt.length = 0; g.length = 0; mu = { rows: [], top: false }; }
  const hot = SS_XMAS_ON && !toks.length && near ? await within(trending(env), 400, []) : undefined;
  // Dec 14 2026: where the results are, for the Stay22 hotel row (two decimals is about a kilometer)
  const geo = pt ? { lat: Math.round(pt.lat * 100) / 100, lng: Math.round(pt.lng * 100) / 100, nm: placeOut ? String(placeOut.nm).replace(/^ZIP \d+$/, "") : where !== "you" ? where : "" } : null;
  const out = { ok: 1, q: toks.join(" "), day, place: placeOut, where, kind, when, geo, near: !!(near && pt && !placeOut), g, ev, tr, ch, ex, xt: xtAt || (xm && !pt ? [] : xt), pg, mu: mu.rows, ...(xm ? { xm: 1 } : {}), ...(mu.top ? { mt: 1 } : {}), ...(mu.answer ? { ma: mu.answer } : {}), hot };
  const T2 = Date.now();
  if (SS_XMAS_ON) try { await addLive(out, ctx, Object.assign({}, deps, globeP ? { getGlobe: () => globeP } : {}, { liveWait: 250 })); } catch (e) { console.log("ss live", e && e.message); }
  tm.live = Date.now() - T2;
  tm.all = Date.now() - T0; out.t = tm;   // where the time went, for checking speed live
  if (ctx) ctx.waitUntil(caches.default.put(key, new Response(JSON.stringify(out), { headers: { "cache-control": `public, max-age=${muOld ? 60 : near ? 600 : 1800}` } })).catch(() => { }));
  return out;
}

/* ---- what people search for, and "We'll find it for you" (Dec 6 2026, Matt: "keep a record of what people are
   searching so that we can optimize the platform ... if they don't see a result ... have them email us") ----
   POST /rtt/search-log      a finished search (stopped on, opened, Enter, left): one daily row per search (search_log)
   POST /rtt/search-request  a request we answer by email: kept in search_requests and sent to the lead hook (Zapier)
   Both in the rally-offers database (worker/offers/search.sql). Only from our own pages; tiny bodies; nothing personal
   in the log (a search that looks like an email or phone number is not kept). */
export const SS_LOG_PATH = "/rtt/search-log";
export const SS_REQ_PATH = "/rtt/search-request";
const LEAD_HOOK = "https://hooks.zapier.com/hooks/catch/29219243/49kh13v/";   // the plan's lead hook (src/plan-core.js)
const ourPage = (request) => { const o = request.headers.get("origin") || request.headers.get("referer") || ""; return /^https:\/\/(www\.)?rallytakesthetrain\.com(\/|$)/.test(o); };
const cleanQ = (q) => String(q || "").toLowerCase().replace(/\s+/g, " ").trim().slice(0, 80);
const personal = (q) => /@|\b\d{3}[\s.-]?\d{3}[\s.-]?\d{4}\b|\b\d{6,}\b/.test(q);
const reply = (status, body) => new Response(body ? JSON.stringify(body) : null, { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" } });
async function bodyJson(request, max) {
  const t = await request.text(); if (!t || t.length > max) return null;
  try { const j = JSON.parse(t); return j && typeof j === "object" ? j : null; } catch (e) { return null; }
}
/* Dec 7 2026: how many plans each event was added to (Create Your Christmas keeps plans on the device, so the count is
   the only thing that reaches us: an event slug and a day, nothing about the person). Read by the today pages
   ("What NYC families are picking"). Table plan_counts in worker/offers/search.sql. */
export const PLAN_COUNT_PATH = "/rtt/plan-count";
export async function planCount(request, env) {
  if (request.method !== "POST" || !ourPage(request)) return reply(204);
  const j = await bodyJson(request, 300), db = env && env.OFFERS_DB, k = j && String(j.k || "");
  if (!db || !/^[a-z0-9][a-z0-9-]{2,150}$/.test(k)) return reply(204);
  const day = new Date().toISOString().slice(0, 10);
  try { await db.prepare(`INSERT INTO plan_counts (day, slug, n) VALUES (?1, ?2, 1) ON CONFLICT(day, slug) DO UPDATE SET n = n + 1`).bind(day, k).run(); } catch (e) { }
  return reply(204);
}
export { personal as ssPersonal };
export async function searchLog(request, env, ctx) {
  if (request.method !== "POST" || !ourPage(request)) return reply(204);
  const j = await bodyJson(request, 1500), db = env && env.OFFERS_DB;
  if (!j || !db) return reply(204);
  const q = cleanQ(j.q), ev = String(j.ev || "");
  if (q.length < 2 || personal(q) || ssBlocked(q, request) || !/^(view|zero|pick|enter|left)$/.test(ev)) return reply(204);
  const day = new Date().toISOString().slice(0, 10), cc = String((request.cf && request.cf.country) || "").slice(0, 2);
  const col = { view: "n", zero: "zero", pick: "picks", enter: "enters", left: "left_" }[ev];
  const st = [db.prepare(`INSERT INTO search_log (day, q, country, ${col}, place, kind, results) VALUES (?1, ?2, ?3, 1, ?4, ?5, ?6)
    ON CONFLICT(day, q, country) DO UPDATE SET ${col} = ${col} + 1, place = COALESCE(excluded.place, place), kind = COALESCE(excluded.kind, kind), results = COALESCE(excluded.results, results)`)
    .bind(day, q, cc, j.place ? String(j.place).slice(0, 80) : null, j.kind ? String(j.kind).slice(0, 12) : null, Number.isFinite(+j.results) ? +j.results : null)];
  if (ev === "zero") st.push(db.prepare(`INSERT INTO search_log (day, q, country, n) VALUES (?1, ?2, ?3, 1) ON CONFLICT(day, q, country) DO UPDATE SET n = n + 1`).bind(day, q, cc));
  const url = String(j.url || "");
  if (ev === "pick" && /^\/[^\s]{1,300}$/.test(url)) st.push(db.prepare(`INSERT INTO search_picks (day, q, url, type, n) VALUES (?1, ?2, ?3, ?4, 1) ON CONFLICT(day, q, url) DO UPDATE SET n = n + 1`).bind(day, q, url, String(j.type || "").slice(0, 12)));
  const run = db.batch(st).catch((e) => console.log("search log", e && e.message));
  // Dec 14 2026: the same event with its time, for the live feed on the search dashboard (worker/offers/search_live.sql).
  // Its own statement, so the daily log never fails with it; about 1 in 200 writes also clears rows older than 3 days.
  const live = db.prepare(`INSERT INTO search_live (ev, q, country, place, kind, results, url, type) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8)`)
    .bind(ev, q, cc, j.place ? String(j.place).slice(0, 80) : null, j.kind ? String(j.kind).slice(0, 12) : null, Number.isFinite(+j.results) ? +j.results : null, ev === "pick" && /^\/[^\s]{1,300}$/.test(url) ? url : null, ev === "pick" ? String(j.type || "").slice(0, 12) : null).run()
    .then(() => (Math.random() < 0.005 ? db.prepare(`DELETE FROM search_live WHERE at < strftime('%Y-%m-%dT%H:%M:%SZ', 'now', '-3 days')`).run() : null))
    .catch((e) => console.log("search live", e && e.message));
  if (ctx) { ctx.waitUntil(run); ctx.waitUntil(live); } else await Promise.all([run, live]);
  return reply(204);
}
async function sha(s) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)); return [...new Uint8Array(b)].slice(0, 8).map((x) => x.toString(16).padStart(2, "0")).join(""); }
const SRC_TAGS = { experiences: { tag: "experiences", source: "experiences hub" },
  // Dec 16 2026 (Matt: "Give an email address to unlock 3 more searches ... send through zapier webhook"): the search
  // wall's email unlock. Tagged search-unlock (source, lead_source, list, tags), newsletter yes: the form says so.
  search_unlock: { tag: "search-unlock", source: "search unlock", unlock: 1 } };
export async function searchRequest(request, env, ctx, hook = LEAD_HOOK) {
  if (request.method !== "POST") return reply(405, { ok: 0 });
  if (!ourPage(request)) return reply(403, { ok: 0 });
  const j = await bodyJson(request, 4000);
  if (!j) return reply(400, { ok: 0, error: "bad" });
  if (j.hp) return reply(200, { ok: 1 });                       // the hidden field a person never fills: say thanks, keep nothing
  const email = String(j.email || "").trim().slice(0, 160), wants = String(j.wants || "").trim().slice(0, 600);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return reply(400, { ok: 0, error: "email" });
  const unlock = !!(SRC_TAGS[String(j.src || "")] || {}).unlock;
  if (!unlock && wants.length < 3) return reply(400, { ok: 0, error: "wants" });
  if (!(+j.t >= (unlock ? 800 : 1500))) return reply(200, { ok: 1 });            // filled in faster than a person can: thanks, nothing kept
  const cf = request.cf || {}, db = env && env.OFFERS_DB;
  const ipHash = await sha((request.headers.get("cf-connecting-ip") || "") + "|rtt-ss");
  const row = { email, wants: unlock ? `Unlocked ${SS_BONUS} more searches` : wants, q: cleanQ(j.q), place: String(j.place || "").slice(0, 80), page: String(j.page || "").slice(0, 200), country: String(cf.country || ""), region: String(cf.region || ""), city: String(cf.city || ""), newsletter: j.nl || unlock ? 1 : 0 };
  if (db) {
    try {
      const c = await db.prepare(`SELECT COUNT(*) AS n FROM search_requests WHERE ip_hash = ?1 AND at >= datetime('now','-1 day')`).bind(ipHash).first();
      if (c && c.n >= 5) return reply(429, { ok: 0, error: "many" });
      await db.prepare(`INSERT INTO search_requests (email, wants, q, place, page, country, region, city, newsletter, ip_hash) VALUES (?1,?2,?3,?4,?5,?6,?7,?8,?9,?10)`)
        .bind(row.email, row.wants, row.q, row.place, row.page, row.country, row.region, row.city, row.newsletter, ipHash).run();
    } catch (e) { console.log("search request", e && e.message); }
  }
  // the lead hook, so the request reaches the inbox and the CRM the same way the plan's leads do
  // Dec 10 2026: the /experiences "tell me first" box sends src "experiences": the lead arrives tagged experiences
  // (source, lead_source, list and tags), not as a search request. Only known sources pass.
  const src = SRC_TAGS[String(j.src || "")] || null;
  const b = new URLSearchParams({ email, source: src ? src.source : "search request", lead_source: src ? src.tag : "search_request", list: src ? src.tag : "search-requests", tags: src ? src.tag : "search-request", search_wants: row.wants, search_query: row.q,
    search_place: row.place, page: row.page, page_url: "https://www.rallytakesthetrain.com" + (row.page.startsWith("/") ? row.page : "/"), city: row.city, region: row.region, country: row.country,
    newsletter: row.newsletter ? "yes" : "no", consent: unlock ? "search_unlock_form" : row.newsletter ? "checkbox" : "reply_only", submitted_at: new Date().toISOString() });
  const send = hook ? fetch(hook, { method: "POST", body: b }).catch((e) => console.log("search request hook", e && e.message)) : null;
  if (send && ctx) ctx.waitUntil(send);
  return reply(200, { ok: 1 });
}

/* ---- the page side (v3, Dec 6 2026: Matt: "no emojis ... modern and next level. Not heavy ... optimized for Cloudflare") ----
   Cloudflare: the sheet script lives at a content-named address (/rtt/ss.<hash>.js) cached for a year, and is fetched
   only when a reader reaches for search (hover, focus, touch or the / shortcut), never on idle, so a page view without
   a search costs no extra request. Typing waits 180ms and cancels the request before; answers are kept in the tab. */
const SVG = {
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  pin: '<path d="M12 21s-6.5-5.8-6.5-11a6.5 6.5 0 0 1 13 0c0 5.2-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>',
  cal: '<rect x="4" y="5.5" width="16" height="14.5" rx="2.5"/><path d="M8 3.5v4M16 3.5v4M4 10h16"/>',
  hat: '<path d="M4 18.5h16"/><path d="M5.5 18.5C6.5 12 9.5 7 14 7c2.6 0 4.3 1.6 4.8 4.3"/><circle cx="19" cy="13.6" r="1.7"/><path d="M5 21h14"/>',
  gift: '<rect x="4" y="9" width="16" height="11" rx="1.5"/><path d="M3 9h18M12 9v11M12 9c-1.6-3.6-6-4.2-6-1.6C6 9 12 9 12 9Zm0 0c1.6-3.6 6-4.2 6-1.6C18 9 12 9 12 9Z"/>',
  star: '<path d="m12 3.5 2.4 5 5.4.7-4 3.8 1 5.4L12 15.8l-4.8 2.6 1-5.4-4-3.8 5.4-.7Z"/>',
  train: '<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 10.5h12M9.5 20.5l1-3.5M14.5 20.5l-1-3.5"/><circle cx="9.5" cy="13.5" r=".9" fill="currentColor"/><circle cx="14.5" cy="13.5" r=".9" fill="currentColor"/>',
  church: '<path d="M12 2.5v4M10 4.5h4M6.5 21V12l5.5-4.5 5.5 4.5v9M4 21h16"/><path d="M10.5 21v-4.5h3V21"/>',
  tag: '<path d="M3.5 12.2V5a1.5 1.5 0 0 1 1.5-1.5h7.2L20.5 12 12 20.5Z"/><circle cx="8" cy="8" r="1.4"/>',
  ticket: '<path d="M4 7.5A1.5 1.5 0 0 1 5.5 6h13A1.5 1.5 0 0 1 20 7.5V10a2 2 0 0 0 0 4v2.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 16.5V14a2 2 0 0 0 0-4Z"/><path d="M14 6v12" stroke-dasharray="2 2"/>',
  clock: '<circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3 2"/>',
  arrow: '<path d="m9.5 6 6 6-6 6"/>',
  x: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
  mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4.5 7 7.5 6 7.5-6"/>',
  tree: '<path d="M12 3 6.5 10h3L5.5 15.5h4L6 20.5h12l-3.5-5h4L14.5 10h3z"/><path d="M12 20.5V22"/>',
  plane: '<path d="M10.5 13.5 3 11l1.2-1.6 7.8.9 4.6-5.2c.8-.9 2.1-1 3-.2.8.8.7 2.1-.1 2.9l-5.2 4.6.9 7.8L13.6 21l-2.5-7.5Z"/>',
  car: '<path d="M4 16.5v-4l2-5h12l2 5v4M4 16.5h16M4 12.5h16"/><circle cx="7.5" cy="16.5" r="1.8"/><circle cx="16.5" cy="16.5" r="1.8"/>',
  bed: '<path d="M3.5 18.5v-10M3.5 14.5h17v4M20.5 14.5v-2a3 3 0 0 0-3-3h-7v5.5"/><circle cx="7" cy="11.5" r="1.8"/>',
  locate: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3"/><circle cx="12" cy="12" r="7"/>'
};
const ICON = `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${SVG.search}</svg>`;

/* the sheet script, built below; its address carries a hash of its content so it can be cached for a year */
function fnv(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }

export const SS_JS = String.raw`${BK_TRACK}
(function(){'use strict';
var d=document,w=window,XM=${SS_XMAS_ON ? 1 : 0},HUB=XM?'/christmas-events-for-kids':'/train-museums',API='${SS_PATH}',LOG='/rtt/search-log',REQ='/rtt/search-request';
var BONUS=${SS_BONUS},PWL='${PASS_LOGO}',PW=${SS_PAYWALL_ON?1:0},FREE=${SS_FREE},PASS='${SS_PASS_HREF}',PWP='${PW_PRICE}',MEM,memP;
var IC=${JSON.stringify(SVG)};
function ic(n,c){return '<svg class="'+(c||'s-i')+'" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+IC[n]+'</svg>'}
var CSS=':root{--ss-ink:#14213d;--ss-sub:#55607a;--ss-line:#e7eaf0;--ss-soft:#f4f6fa;--ss-acc:#1f3762;--ss-red:#b4232a;--ss-grn:#146c34}'+
'.s-r{position:fixed;inset:0;z-index:2147483000;display:flex;justify-content:center;align-items:flex-start;color:var(--ss-ink);font-family:inherit;-webkit-font-smoothing:antialiased}.s-r[hidden]{display:none}'+
'.s-sc{position:absolute;inset:0;background:rgba(10,16,32,.42);-webkit-backdrop-filter:blur(6px) saturate(120%);backdrop-filter:blur(6px) saturate(120%);animation:s-f .18s ease-out}'+
'.s-p{position:relative;display:flex;flex-direction:column;width:min(680px,94vw);max-height:min(78vh,720px);margin-top:10vh;background:#fff;border-radius:20px;box-shadow:0 1px 0 rgba(255,255,255,.6) inset,0 30px 80px -20px rgba(10,16,32,.45),0 0 0 1px rgba(10,16,32,.06);overflow:hidden;animation:s-in .2s cubic-bezier(.2,.8,.2,1)}'+
'@keyframes s-f{from{opacity:0}}@keyframes s-in{from{opacity:0;transform:translateY(-10px) scale(.985)}}'+
'.s-bar{display:flex;align-items:center;gap:4px;margin:0;padding:12px 10px 12px 18px}'+
'.s-bar .s-i{width:22px;height:22px;flex:none;color:var(--ss-acc)}'+
'.s-in{flex:1;min-width:0;height:44px;border:0;outline:0;background:transparent;padding:0 6px;font-family:inherit;font-size:19px;font-weight:500;color:var(--ss-ink);-webkit-appearance:none;appearance:none;caret-color:var(--ss-acc)}'+
'.s-in::placeholder{color:#8a93a6;font-weight:400}.s-in::-webkit-search-cancel-button{display:none}'+
'.s-b{display:inline-flex;align-items:center;justify-content:center;flex:none;min-width:44px;min-height:44px;padding:0 10px;border:0;border-radius:12px;background:transparent;color:var(--ss-sub);font:inherit;font-size:15px;font-weight:600;cursor:pointer}'+
'.s-b:hover{background:var(--ss-soft);color:var(--ss-ink)}.s-b .s-i{width:20px;height:20px}.s-b[hidden]{display:none}'+
'.s-bar,.s-prog,.s-fl,.s-ft{flex:none}'+
'.s-left{margin:10px 18px 4px;padding:9px 12px;border-radius:12px;background:#fff8e6;border:1px solid #f1dfa6;color:var(--ss-ink);font-size:14px;line-height:1.45}.s-left b{font-weight:800}.s-left a{color:var(--ss-acc);font-weight:700;text-decoration:underline;text-underline-offset:2px}'+
'.s-pw{margin:18px 16px 8px;padding:24px 20px 20px;border-radius:18px;border:1px solid #f1dfa6;background:linear-gradient(180deg,#fffaf0,#fff);text-align:center}.s-pwi{display:block;width:96px;height:96px;margin:0 auto;object-fit:contain;mix-blend-mode:multiply}.s-pwl2{display:none}'+
'@media (max-width:520px){.s-pw{margin:10px 12px 6px;padding:14px 14px 10px;border-radius:16px}.s-pwt{display:flex;align-items:center;gap:12px;text-align:left}.s-pwi{flex:none;width:58px;height:58px;margin:0}.s-pw h3{margin:0!important;font-size:18px!important;line-height:1.25!important}'+
'.s-pwl1{display:none}.s-pwl2{display:block;margin:10px 0 10px!important;text-align:left;font-size:15px!important;color:var(--ss-ink)!important}.s-uf label{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}'+
'.s-ur{gap:8px}.s-ur input,.s-ub{flex:1 1 100%;min-height:48px}.s-uf .s-fine{margin:6px 0 0!important;font-size:12px;line-height:1.4}.s-or{margin:10px auto!important}'+
'.s-pwb{min-height:46px;font-size:15.5px}.s-pw small{margin-top:6px;font-size:12.5px}.s-pwl{min-height:44px;margin-top:2px}}'+
'@media (max-width:380px){.s-pwb{font-size:14.5px;padding:0 10px;white-space:nowrap}.s-pwl2{font-size:14.5px!important}.s-ub{font-size:15px}}'+
'@media (max-width:520px) and (max-height:600px){.s-pwi{width:46px;height:46px}.s-pw h3{font-size:17px!important}.s-uf .s-fine{font-size:11.5px}}'+
'.s-pw h3{margin:14px 0 6px!important;font-size:20px!important;line-height:1.25!important;font-weight:800;color:var(--ss-ink)}.s-pw p{margin:0 auto 16px!important;max-width:30em;color:var(--ss-sub);font-size:15px;line-height:1.5}'+
'.s-pwb{display:flex;align-items:center;justify-content:center;min-height:50px;max-width:360px;margin:0 auto;padding:0 20px;border-radius:999px;background:var(--ss-red);color:#fff!important;font-weight:800;font-size:16px;text-decoration:none!important}.s-pwb:hover{filter:brightness(1.06)}.s-pwb:focus-visible,.s-pwl:focus-visible{outline:3px solid #f0b429;outline-offset:2px}'+
'.s-uf{max-width:420px;margin:0 auto;text-align:left}.s-uf label{display:block;margin:0 0 6px;font-size:14px;font-weight:700;color:var(--ss-ink)}.s-ur{display:flex;gap:8px;flex-wrap:wrap}.s-ur input{flex:1 1 200px;min-width:0;min-height:48px;padding:0 14px;border:1.5px solid #c9cfdb;border-radius:12px;font:inherit;font-size:16px;color:var(--ss-ink);background:#fff}.s-ur input:focus-visible{outline:3px solid #f0b429;outline-offset:1px;border-color:var(--ss-acc)}.s-ur input[aria-invalid=true]{border-color:var(--ss-red)}'+
'.s-ub{flex:1 1 180px;min-height:48px;padding:0 18px;border:0;border-radius:999px;background:var(--ss-red);color:#fff;font:inherit;font-size:15.5px;font-weight:800;cursor:pointer}.s-ub:disabled{opacity:.7;cursor:default}.s-ub:focus-visible{outline:3px solid #f0b429;outline-offset:2px}.s-uf .s-fine{margin:8px 0 0!important;font-size:12.5px;color:var(--ss-sub)}.s-uf .s-fine a{color:var(--ss-acc)}.s-uf .s-er{margin:6px 0 0!important;color:var(--ss-red);font-size:13.5px;font-weight:700}'+
'.s-or{display:flex;align-items:center;gap:10px;max-width:420px;margin:14px auto!important;color:var(--ss-sub);font-size:13px}.s-or:before,.s-or:after{content:"";flex:1;height:1px;background:var(--ss-line)}'+
'.s-left--out{padding:12px 14px;background:linear-gradient(180deg,#fff8e6,#fffdf6);border:1.5px solid #ebcf7c}.s-left--out p{margin:0 0 10px!important;font-size:15px;line-height:1.45}.s-ub--line{display:flex;align-items:center;justify-content:center;width:100%;min-height:46px}.s-left--out .s-uf{max-width:none;margin-top:4px}.s-lpass{display:inline-flex;align-items:center;min-height:44px;margin-top:2px;font-size:13.5px}'+
'.s-pwb--2{background:#fff!important;color:var(--ss-acc)!important;border:2px solid var(--ss-acc);min-height:48px}.s-left--ok{background:#ecf7ef;border-color:#b9e2c4}'+
'.s-pw small{display:block;margin-top:8px;color:var(--ss-sub);font-size:13px}.s-pwl{display:inline-flex;align-items:center;min-height:44px;margin-top:6px;color:var(--ss-acc)!important;font-size:14px;font-weight:700;text-decoration:underline!important;text-underline-offset:2px}'+
'.s-tip{margin:12px 18px 2px;color:var(--ss-sub);font-size:14.5px;line-height:1.5}.s-tip b{color:var(--ss-ink);font-weight:700}'+
'.s-nm{flex:none;display:inline-flex;align-items:center;gap:6px;min-height:40px;min-width:44px;margin:0 4px;padding:0 12px;border:1px solid var(--ss-line);border-radius:999px;background:#fff;color:var(--ss-acc);font:inherit;font-size:14px;font-weight:700;line-height:1;white-space:nowrap;cursor:pointer;transition:background .12s,border-color .12s}'+
'.s-nm:hover{border-color:#c9cfdb;background:var(--ss-soft)}.s-bar .s-nm .s-i{width:18px;height:18px;color:inherit}.s-nm[aria-pressed=true]:hover{background:var(--ss-acc)}.s-nm[aria-pressed=true]{background:var(--ss-acc);border-color:var(--ss-acc);color:#fff}.s-nm[aria-busy=true] .s-i{animation:s-nmp 1s ease-in-out infinite}@keyframes s-nmp{50%{opacity:.35}}'+
'.s-nmm{display:none}.s-nmw{max-width:190px;overflow:hidden;text-overflow:ellipsis}.s-nm .s-nmw:not([hidden])~.s-nmm{display:none}'+
'@media (max-width:640px){.s-bar{flex-wrap:wrap;row-gap:8px}.s-nm{order:9;flex:1 0 100%;justify-content:flex-start;gap:10px;min-height:46px;margin:0 8px 0 0;padding:0 14px;border-radius:14px;border-color:transparent;background:var(--ss-soft);font-size:15px}'+
'.s-nm .s-nml{display:none}.s-nm .s-nmm{display:inline}.s-nm .s-nmw:not([hidden]){display:inline;max-width:none}.s-nm .s-nmw:not([hidden])~.s-nmm{display:none}.s-nm[aria-pressed=true]{background:var(--ss-acc)}'+
'.s-ch{min-height:36px;padding:0 13px;font-size:14px}.s-fl{gap:6px;padding:10px 14px 2px}}'+
'@media (max-width:380px){.s-ch{padding:0 11px;font-size:13.5px}.s-fl .s-ch{gap:5px}}'+
'.s-k{font:600 12px/1 ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--ss-sub);border:1px solid var(--ss-line);border-bottom-width:2px;border-radius:6px;padding:4px 7px;background:#fff}'+
'.s-prog{height:2px;background:var(--ss-line);overflow:hidden}.s-prog i{display:block;height:100%;width:30%;background:var(--ss-acc);transform:translateX(-100%);opacity:0}'+
'.s-busy .s-prog i{opacity:1;animation:s-pg 1s ease-in-out infinite}@keyframes s-pg{to{transform:translateX(340%)}}'+
'.s-fl{display:flex;gap:8px;overflow-x:auto;padding:12px 18px 2px;scrollbar-width:none}.s-fl::-webkit-scrollbar{display:none}.s-fl[hidden]{display:none}'+
'.s-ch{flex:none;display:inline-flex;align-items:center;gap:7px;min-height:38px;padding:0 14px;border-radius:999px;border:1px solid var(--ss-line);background:#fff;color:var(--ss-ink);font:inherit;font-size:14px;font-weight:600;line-height:1;cursor:pointer;text-decoration:none;transition:background .12s,border-color .12s}'+
'.s-ch:hover{border-color:#c9cfdb;background:var(--ss-soft)}.s-ch .s-i{width:17px;height:17px;color:var(--ss-acc)}'+
'.s-ch[aria-pressed=true]{background:var(--ss-ink);border-color:var(--ss-ink);color:#fff}.s-ch[aria-pressed=true] .s-i{color:#fff}'+
'.s-ls{overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:4px 0 12px;flex:1}'+
'.s-g{padding:8px 0 0}.s-h{margin:0;padding:12px 18px 6px;font-size:12px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--ss-sub);font-family:inherit;display:flex;justify-content:space-between;align-items:center}'+
'.s-h button{border:0;background:none;color:var(--ss-sub);font:inherit;font-size:12px;letter-spacing:.04em;cursor:pointer;padding:4px;min-height:32px}'+
'.s-qk{display:flex;flex-wrap:wrap;gap:8px;padding:4px 18px 8px}'+
'.s-qk .s-o{min-height:44px;padding:0 16px 0 12px;border:1px solid var(--ss-line);border-radius:999px;gap:8px;background:#fff}.s-qk .s-o .s-on{font-size:15px;white-space:nowrap}.s-qk .s-ar{display:none}'+
'.s-qk .s-o:active{transform:scale(.97)}'+
'.s-o{display:flex;align-items:center;gap:14px;min-height:56px;padding:9px 18px;color:inherit;text-decoration:none;cursor:pointer;position:relative;-webkit-tap-highlight-color:transparent}'+
'.s-o:active{background:var(--ss-soft)}@media (hover:hover){.s-o:hover{background:var(--ss-soft)}}'+
'.s-o[aria-selected=true]{background:#edf1f8;box-shadow:inset 3px 0 0 var(--ss-acc)}.s-qk .s-o[aria-selected=true]{box-shadow:0 0 0 2px var(--ss-acc)}'+
'.s-ib{flex:none;width:40px;height:40px;border-radius:12px;background:var(--ss-soft);display:flex;align-items:center;justify-content:center;color:var(--ss-acc)}.s-ib .s-i{width:20px;height:20px}'+
'.s-qk .s-ib{width:20px;height:20px;border-radius:0;background:none}.s-qk .s-ib .s-i{width:19px;height:19px}'+
'.s-dt{flex:none;width:40px;height:44px;border-radius:12px;border:1px solid var(--ss-line);background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1}'+
'.s-dt b{font-size:10px;font-weight:800;letter-spacing:.08em;color:var(--ss-red);text-transform:uppercase}.s-dt i{font-style:normal;font-size:18px;font-weight:750;margin-top:3px;color:var(--ss-ink)}'+
'.s-dt--now{background:#ecf7ef;border-color:#cbe9d4}.s-dt--now b{color:var(--ss-grn);font-size:11px}'+
'.s-t{flex:1;min-width:0}.s-on{display:block;font-size:16px;font-weight:600;line-height:1.3;color:var(--ss-ink);overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}'+
'.s-om{display:block;margin-top:2px;font-size:14px;line-height:1.35;color:var(--ss-sub);overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}'+
'.s-on mark{background:none;color:inherit;font-weight:800;text-decoration:underline;text-decoration-color:#f0b429;text-decoration-thickness:2px;text-underline-offset:3px}'+
'.s-tg{display:inline-block;margin-left:6px;padding:2px 7px;border-radius:6px;font-size:11px;font-weight:700;line-height:1.4;vertical-align:2px;font-family:inherit}'+
'.s-tg--free{background:#e6f5ea;color:var(--ss-grn)}.s-tg--days{background:#fde8e7;color:#b3261e}'+
'.s-prw{display:grid;grid-template-columns:minmax(0,1fr)}.s-pr-t{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px;margin:4px 12px;min-width:0}.s-pr-t .s-o.s-gpo{margin:0;min-width:0}.s-pr-t .s-ar{display:none}.s-pr-g,.s-pr-d{min-width:0}'+
'@media (max-width:640px){.s-prw{gap:8px;padding:6px 12px 4px}.s-prw .s-o.s-gpo,.s-prw .s-hc{margin:0}.s-pr2{grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-areas:"g d" "h h" "t t"}.s-pr2 .s-pr-g{grid-area:g}.s-pr2 .s-pr-d{grid-area:d}.s-pr2 .s-pr-h{grid-area:h}.s-pr2 .s-pr-t{grid-area:t}.s-prw .s-pr-t{margin:0;gap:8px}.s-prw .s-pr-t .s-o.s-gpo{min-height:52px;padding:8px 10px;gap:8px}.s-prw .s-pr-t .s-ib{width:30px;height:30px;border-radius:9px}.s-prw .s-pr-t .s-on{font-size:14px;line-height:1.25}.s-prw .s-pr-t .s-om{display:none}'+
'.s-pr2 .s-o.s-gpo{min-height:52px;padding:8px 10px;gap:8px}.s-pr2 .s-gpo .s-ar{display:none}.s-pr2 .s-gpo .s-ib{width:30px;height:30px;border-radius:9px}.s-pr2 .s-gpo .s-on{display:flex;flex-wrap:wrap;align-items:center;gap:2px 6px;font-size:14px;line-height:1.25}.s-pr2 .s-gpo .s-tg{margin:0}'+
'.s-prw .s-hc{padding:8px 10px;gap:6px 10px}.s-prw .s-hc>.s-ib{display:none}.s-prw .s-hc>.s-t{flex:0 1 auto}.s-prw .s-hc{flex-wrap:nowrap;justify-content:space-between}.s-prw .s-hp{flex:0 1 auto;margin-left:auto;gap:6px}.s-prw .s-o.s-hpo{flex:0 0 auto;min-height:40px;padding:3px 10px}.s-prw .s-hpo .s-on{font-size:13px}.s-prw .s-hpo .s-om{font-size:11.5px}}'+
'@media (max-width:380px){.s-prw .s-hc{flex-wrap:wrap;justify-content:flex-start}.s-prw .s-hc>.s-ib{display:flex;width:30px;height:30px}.s-prw .s-hp{flex:1 1 100%}.s-prw .s-o.s-hpo{flex:1 1 0}}'+
'.s-hc{display:flex;flex-wrap:wrap;align-items:center;gap:10px 12px;margin:4px 12px 4px;padding:10px 12px;border:1px solid #f1d9a8;border-radius:14px;background:linear-gradient(90deg,#fff7e6,#fff 70%)}'+
'.s-hc>.s-ib{background:#fde8e7;color:#b3261e}.s-hc>.s-t{flex:1 1 220px;min-width:0}.s-hc>.s-t .s-on{font-weight:700}.s-hp{display:flex;gap:8px;margin-left:auto}'+
'.s-o.s-hpo{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:1px;min-height:46px;margin:0;padding:5px 14px;border:1px solid #e9cf96;border-radius:12px;background:#fff;width:auto}'+
'.s-hpo .s-t{display:flex;flex-direction:column}.s-hpo .s-on{font-size:14px;font-weight:700;white-space:nowrap}.s-hpo .s-om{font-size:12.5px;white-space:nowrap}.s-hpo .s-ar{display:none}.s-hpo:hover{border-color:#c98a00;background:#fffaf0}.s-hpo[aria-selected=true]{box-shadow:0 0 0 2px var(--ss-acc)}'+
'@media (max-width:640px){.s-hp{flex:1 1 100%;margin-left:0}.s-o.s-hpo{flex:1 1 0;min-height:42px}.s-gx2,.s-gpo .s-om,.s-hc>.s-t .s-om{display:none}.s-o.s-gpo{min-height:50px;margin:6px 12px 4px;padding-top:6px;padding-bottom:6px}.s-hc{padding:8px 10px;gap:8px}.s-hc>.s-ib,.s-gpo .s-ib{width:34px;height:34px}}'+
'.s-o.s-gpo{margin:8px 12px 4px;border:1px solid #f1d9a8;border-radius:14px;background:linear-gradient(90deg,#fff7e6,#fff 70%)}.s-gpo .s-ib{background:#fde8e7;color:#b3261e}.s-gpo .s-on{font-weight:700}'+
'.s-tg--ad{background:var(--ss-soft);color:var(--ss-sub)}'+
'.s-ar{flex:none;width:18px;height:18px;color:#a3abbb}'+
'.s-top{margin:4px 12px 2px;padding:14px;border:1px solid var(--ss-line);border-radius:16px;background:linear-gradient(180deg,#fff,#f7f9fc)}'+
'.s-top .s-ib{width:46px;height:46px;background:var(--ss-acc);color:#fff}.s-top .s-on{font-size:17px}.s-top[aria-selected=true]{box-shadow:0 0 0 2px var(--ss-acc)}'+
'.s-gx{margin:6px 0 4px;padding:6px 0 8px;background:linear-gradient(180deg,#fff8eb,rgba(255,248,235,0))}.s-gx .s-h{color:#8a5a00;font-size:13px;letter-spacing:.05em;justify-content:flex-start;gap:7px}.s-gx .s-h>span{display:flex;align-items:flex-start;gap:7px}.s-hs{width:15px;height:15px;margin-top:1px;color:#c98a00;flex:none}'+
'.s-xp{margin:6px 12px;padding:10px 10px 10px 10px;border:1px solid #f0dcb4;border-radius:16px;background:#fff;box-shadow:0 1px 2px rgba(16,24,40,.04),0 6px 16px rgba(138,90,0,.08)}.s-xp[aria-selected=true]{box-shadow:0 0 0 2px #c98a00}.s-xp .s-on{font-size:15.5px;font-weight:700}'+
'.s-xi{flex:none;width:64px;height:64px;border-radius:12px;overflow:hidden;background:#f3ead8}.s-xi img{display:block;width:100%;height:100%;object-fit:cover}'+
'.s-xb{display:flex;align-items:center;gap:8px;margin-top:5px;min-width:0}.s-xpr{min-width:0;font-size:14px;font-weight:800;color:#14213d;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.s-xb .s-tg{flex:none;margin:0}'+
'.s-lw{position:relative}.s-lw>.s-o:first-child{padding-right:96px}.s-lw>.s-o:first-child .s-ar{display:none}'+
'.s-o.s-lv{position:absolute;right:14px;top:50%;transform:translateY(-50%);display:inline-flex;align-items:center;gap:6px;width:auto;min-height:32px;margin:0;padding:0 12px;border-radius:999px;background:#e0241b;color:#fff;font-size:12px;font-weight:800;letter-spacing:.09em;line-height:1;box-shadow:0 4px 12px rgba(224,36,27,.3)}'+
'.s-o.s-lv:hover{background:#c81e16}.s-o.s-lv[aria-selected=true]{outline:3px solid #14213d;outline-offset:2px;background:#c81e16}'+
'.s-lvd{flex:none;width:7px;height:7px;border-radius:50%;background:#fff;animation:sslv 1.2s ease-in-out infinite}@keyframes sslv{50%{opacity:.25}}'+
'.s-o.s-lv.s-lvrow{position:static;transform:none;display:flex;gap:10px;min-height:50px;margin:6px 12px 2px;padding:0 14px;border-radius:14px;letter-spacing:0;font-size:15px;background:radial-gradient(120% 160% at 100% 0%,#2a4793 0%,#13224a 45%,#0b1530 100%);box-shadow:0 6px 16px rgba(11,21,48,.25)}'+
'.s-lvrow b{display:inline-flex;align-items:center;gap:5px;padding:4px 7px;border-radius:6px;background:#e0241b;font-size:11px;letter-spacing:.09em}.s-lvt{flex:1;min-width:0;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.s-lvn{flex:none;font-size:13px;font-weight:600;color:rgba(255,255,255,.75)}'+
'@media (prefers-reduced-motion:reduce){.s-lvd{animation:none}}'+
'.s-gt{background:linear-gradient(180deg,#eef3fb,rgba(238,243,251,0))}.s-gt .s-h{color:#1f3762}.s-gt .s-hs{color:#1f3762}.s-gt .s-xp{border-color:#d6e0f0;box-shadow:0 1px 2px rgba(16,24,40,.04),0 6px 16px rgba(31,55,98,.08)}'+
'.s-hg{padding:10px 12px 2px}.s-o.s-hero{position:relative;overflow:hidden;display:flex;align-items:center;gap:14px;min-height:92px;padding:14px 14px 14px 16px;border-radius:20px;color:#fff;text-decoration:none;background:radial-gradient(120% 140% at 100% 0%,#2f4f9f 0%,#15275a 42%,#0b1532 100%);box-shadow:0 10px 28px rgba(11,21,50,.32),inset 0 1px 0 rgba(255,255,255,.12);transition:transform .15s ease,box-shadow .15s ease}'+
'.s-o.s-hero:before,.s-o.s-hero:after{content:"";position:absolute;border-radius:50%;background:#fff;opacity:.5;pointer-events:none}.s-o.s-hero:before{width:3px;height:3px;top:16px;right:84px;box-shadow:38px 22px 0 -0.5px #fff,-60px 40px 0 0 rgba(255,255,255,.7),-120px 10px 0 -0.5px rgba(255,255,255,.6),22px 58px 0 0 rgba(255,255,255,.55)}.s-o.s-hero:after{width:180px;height:180px;right:-70px;bottom:-110px;opacity:.07}'+
'.s-o.s-hero:hover{transform:translateY(-1px);box-shadow:0 14px 32px rgba(11,21,50,.38),inset 0 1px 0 rgba(255,255,255,.14)}.s-o.s-hero[aria-selected=true]{outline:3px solid #f2c14e;outline-offset:2px}'+
'.s-hx{position:relative;flex:none;display:grid;place-items:center;width:52px;height:52px;border-radius:16px;background:linear-gradient(180deg,#ffd76a,#f2b736);color:#14213d;box-shadow:0 6px 14px rgba(242,183,54,.35)}.s-hx svg{width:28px;height:28px}'+
'.s-hero .s-t{position:relative;min-width:0}.s-hk{display:block;margin-bottom:3px;font-size:11.5px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#f2c14e}.s-hero .s-on{display:block;font-size:18px;line-height:1.2;font-weight:800;color:#fff;white-space:normal}.s-hero .s-om{display:block;margin-top:3px;font-size:13.5px;color:rgba(255,255,255,.78);white-space:normal}'+
'.s-hgo{position:relative;flex:none;display:grid;place-items:center;width:38px;height:38px;margin-left:auto;border-radius:50%;background:#f2c14e;color:#14213d}.s-hgo svg{width:18px;height:18px}'+
'@media (prefers-reduced-motion:reduce){.s-o.s-hero{transition:none}}'+
'.s-go.s-go--b{background:#c2463f;min-height:36px;padding:0 16px}'+
'.s-go{flex:none;display:inline-flex;align-items:center;min-height:36px;padding:0 14px;border-radius:999px;background:var(--ss-acc);color:#fff;font-size:14px;font-weight:700}'+
'.s-all{margin:10px 12px 2px;justify-content:center;border-radius:14px;border:1px solid var(--ss-line);min-height:52px}.s-all .s-on{font-size:15px;color:var(--ss-acc)}.s-all .s-ar{color:var(--ss-acc)}'+
'.s-all[aria-selected=true]{box-shadow:0 0 0 2px var(--ss-acc);background:#edf1f8}'+
'.s-ma .s-om,.s-mu .s-om{-webkit-line-clamp:3}.s-ma .s-om{-webkit-line-clamp:5;color:var(--ss-ink,#14213d)}.s-ma .s-on{white-space:normal}'+
'.s-nt{margin:0;padding:14px 18px;color:var(--ss-sub);font-size:15px;line-height:1.5}'+
'.s-sk{height:56px;margin:4px 18px;border-radius:14px;background:linear-gradient(90deg,var(--ss-soft) 30%,#eaeef5 50%,var(--ss-soft) 70%);background-size:300% 100%;animation:s-sk 1.1s linear infinite}@keyframes s-sk{from{background-position:100% 0}to{background-position:0 0}}'+
'.s-ft{display:flex;gap:14px;align-items:center;padding:10px 18px;border-top:1px solid var(--ss-line);color:var(--ss-sub);font-size:12.5px}.s-ft .s-k{margin-right:4px}'+
'.s-ask{padding:6px 12px 4px}.s-ak{display:flex;align-items:center;gap:12px;width:100%;min-height:52px;padding:10px 12px;border:1px dashed #c9cfdb;border-radius:14px;background:#fff;color:var(--ss-ink);font:inherit;font-size:15px;font-weight:600;text-align:left;cursor:pointer}'+
'.s-ak:hover{background:var(--ss-soft)}.s-ak .s-i{width:20px;height:20px;color:var(--ss-acc);flex:none}.s-ak small{display:block;font-weight:400;font-size:13.5px;color:var(--ss-sub);margin-top:2px}'+
'.s-af{margin:4px 0 0;padding:16px;border:1px solid var(--ss-line);border-radius:16px;background:linear-gradient(180deg,#fff,#f8fafc)}'+
'.s-af h3{margin:0 0 4px;font-size:17px;font-weight:700;line-height:1.3;color:var(--ss-ink);font-family:inherit}.s-af p{margin:0 0 12px;font-size:14px;line-height:1.45;color:var(--ss-sub)}'+
'.s-af label{display:block;margin:10px 0 6px;font-size:13.5px;font-weight:600;color:var(--ss-ink)}'+
'.s-af textarea,.s-af input[type=email]{display:block;width:100%;box-sizing:border-box;min-height:46px;padding:11px 12px;border:1px solid #cfd5e0;border-radius:12px;background:#fff;font:inherit;font-size:16px;line-height:1.35;color:var(--ss-ink);resize:vertical}'+
'.s-af textarea:focus,.s-af input[type=email]:focus{outline:0;border-color:var(--ss-acc);box-shadow:0 0 0 3px rgba(31,55,98,.15)}.s-af [aria-invalid=true]{border-color:var(--ss-red)}'+
'.s-af .s-cb{display:flex;gap:10px;align-items:flex-start;font-weight:400;font-size:14px;color:var(--ss-sub);margin:12px 0 0;cursor:pointer}.s-af .s-cb input{width:20px;height:20px;margin:0;flex:none;accent-color:var(--ss-acc)}'+
'.s-af .s-sb{display:inline-flex;align-items:center;justify-content:center;width:100%;min-height:48px;margin-top:14px;border:0;border-radius:12px;background:var(--ss-acc);color:#fff;font:inherit;font-size:16px;font-weight:700;cursor:pointer}'+
'.s-af .s-sb:hover{background:#14284a}.s-af .s-sb[disabled]{opacity:.6;cursor:default}.s-af .s-sb:focus-visible,.s-ak:focus-visible{outline:3px solid var(--ss-acc);outline-offset:2px}'+
'.s-er{margin:6px 0 0!important;color:var(--ss-red)!important;font-size:13.5px!important}.s-fine{margin:10px 0 0!important;font-size:12.5px!important}.s-fine a{color:var(--ss-sub)}'+
'.s-ok{padding:16px;border-radius:16px;background:#ecf7ef;border:1px solid #cbe9d4;color:#0f4d26;font-size:15px;line-height:1.5}.s-ok:focus{outline:3px solid var(--ss-grn);outline-offset:2px}'+
'.s-vh{position:absolute!important;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}'+
'@media (max-width:640px){.s-r{align-items:stretch}.s-sc{display:none}.s-p{width:100%;max-height:none;height:100%;height:100dvh;margin:0;border-radius:0;box-shadow:none;animation:s-up .2s cubic-bezier(.2,.8,.2,1)}'+
'@keyframes s-up{from{opacity:0;transform:translateY(16px)}}'+
'.s-bar{padding:calc(8px + env(safe-area-inset-top)) 6px 8px 14px;border-bottom:1px solid var(--ss-line)}.s-in{font-size:18px}.s-ls{padding-bottom:calc(24px + env(safe-area-inset-bottom))}.s-ft,.s-k{display:none}}'+
'.s-more{position:absolute;left:50%;bottom:64px;z-index:4;display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 18px;border:0;border-radius:999px;background:var(--ss-acc);color:#fff;font:inherit;font-size:14.5px;font-weight:700;white-space:nowrap;box-shadow:0 12px 28px -8px rgba(10,16,32,.55);cursor:pointer;transform:translateX(-50%);animation:s-mo .25s ease-out}'+
'.s-more[hidden]{display:none}.s-mi{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;animation:s-mb 1.2s ease-in-out .3s infinite}'+
'@keyframes s-mo{from{opacity:0;transform:translate(-50%,10px)}to{opacity:1;transform:translate(-50%,0)}}@keyframes s-mb{0%,100%{transform:translateY(0)}50%{transform:translateY(4px)}}'+
'.s-p.s-hasmore .s-ls{-webkit-mask-image:linear-gradient(#000 calc(100% - 90px),rgba(0,0,0,.35));mask-image:linear-gradient(#000 calc(100% - 90px),rgba(0,0,0,.35))}'+
'@media (prefers-reduced-motion:reduce){.s-more,.s-mi{animation:none}}'+
'@media (prefers-reduced-motion:reduce){.s-p,.s-sc{animation:none}.s-sk,.s-busy .s-prog i{animation:none}}'+
'@media (forced-colors:active){.s-o[aria-selected=true]{outline:2px solid Highlight}}';
var MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],DAY=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function ymd(t){return t.getFullYear()+'-'+('0'+(t.getMonth()+1)).slice(-2)+'-'+('0'+t.getDate()).slice(-2)}
function today(){return ymd(new Date())}
/* Dec 14 2026 (Matt: "add a need a hotel during christmas or new years? to search under gifts and integrate with stay
   22"): Stay22's Allez link (aid rallytakesthetrain) opens hotel results for the place searched, on the partner site
   Stay22 picks, with Rally's affiliate tag. Christmas nights (Dec 24 to 26) until Christmas, then New Year's (Dec 31 to
   Jan 2); gone after Jan 1. The click is its own GA4 event, search_hotel_click (Matt: "make this click from search a
   unique event"). */
function stay(j){var n=new Date(),y=n.getFullYear(),m=n.getMonth(),dd=n.getDate();if(m!==11&&!(m===0&&dd<=1))return[];var g=j&&j.geo;if(!g||g.lat==null)return[];
 var yy=m===0?y-1:y,L=[],u=function(ci,co){return 'https://www.stay22.com/allez/roam?'+['aid=rallytakesthetrain','lat='+g.lat,'lng='+g.lng,'checkin='+ci,'checkout='+co,'adults=2','campaign=site_search'].join('&')};
 // Dec 14 2026 (Matt: "make it better ux", then "i liked the previous design when it was just christmas gifts"):
 // the gold gift banner stays as it was, and a matching hotel card under it offers both stays as buttons
 if(m===11&&dd<=25)L.push({k:'christmas',t:'Christmas',dt:'Dec 24 to 26',u:u(yy+'-12-24',yy+'-12-26')});
 L.push({k:'new_year',t:'New Year\u2019s',dt:'Dec 31 to Jan 2',u:u(yy+'-12-31',(yy+1)+'-01-02')});
 return L}
function dleft(){var n=new Date(),c=new Date(n.getFullYear(),11,25);return Math.ceil((c-new Date(n.getFullYear(),n.getMonth(),n.getDate()))/864e5)}
function md(s){var t=new Date(s+'T12:00:00');return MON[t.getMonth()]+' '+t.getDate()}
function tm(t){var m=/^(\d\d):(\d\d)/.exec(t||'');if(!m)return'';var h=+m[1],ap=h>=12?'pm':'am';h=h%12||12;return h+(m[2]==='00'?'':':'+m[2])+' '+ap}
function mark(s,q){s=esc(s);var ws=String(q||'').toLowerCase().split(/\s+/).filter(function(x){return x.length>1}).map(function(x){return x.replace(/[.*+?^${'$'}{}()|[\]\\]/g,'\\$&')});if(!ws.length)return s;try{return s.replace(new RegExp('\\b('+ws.join('|')+')','gi'),'<mark>$1</mark>')}catch(e){return s}}
function track(n,p){try{p=p||{};p.page_path=location.pathname;if(w.gtag)w.gtag('event',n,p);else if(w.dataLayer)w.dataLayer.push(Object.assign({event:n},p))}catch(e){}}
function store(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
function plural(n,a,b){return n+' '+(n===1?a:b)}
function mi(x){return x!=null&&x>=2&&x<150?x+'\u00a0mi':''}
var ask,logged={},picked=false,shown=0,lastView='',vt=0,qlabel='',root,panel,input,list,live,clr,fbar,opener,seq=0,ctl=null,cache={},act=-1,opts=[],tmr=0,sentQ='',inerted=[],how='',F='all',LJ=null,LQ='',LN=false,GEO=null,comp=false,nmb=null,
FINE=!!(w.matchMedia&&w.matchMedia('(pointer:fine)').matches);
var PH0='',mArm=0,mT=0,moreB=null,moreTx=null,lsEl=null,moreN=0,moreTo=null;
// Dec 14 2026 (Matt: "make it better"): the hint names what waits below ("6 more events and 2 trains below") and a tap
// lands on the first result the reader could not see
var MORE_W={event:['event','events'],train:['train','trains'],book:['thing to book','things to book'],guide:['city guide','city guides'],service:['Christmas Eve service','Christmas Eve services']};
function moreLabel(L){var c={},o=[],k,x;L.forEach(function(e){k=e.getAttribute('data-t');k=MORE_W[k]?k:'r';if(!c[k]){c[k]=0;o.push(k)}c[k]++});
 o.sort(function(a,b){return (a==='r')-(b==='r')||c[b]-c[a]});
 x=o.slice(0,2).map(function(k,i){var n=c[k],wd=k==='r'?['result','results']:MORE_W[k];return (i?(n===1?'a':n)+' ':n+' more ')+(n===1?wd[0]:wd[1])});
 var nm=o.filter(function(k){return k!=='r'});
 if(nm.length&&nm.length<=2)return nm.map(function(k,i){var n=c[k],wd=MORE_W[k];return (i?(n===1?'a':n)+' ':n+' more ')+(n===1?wd[0]:wd[1])}).join(' and ')+' below';
 if(nm.length>2||!nm.length)return L.length+(L.length===1?' more result':' more results')+' below';
 return x.join(' and ')+' below'}
/* Dec 14 2026 (Matt: "if they are looking or dont click/tap after 2 seconds i want to hint to keep scrolling so they
   can see all of the results, mobile first"): 2 s after a list of results, if the reader has not scrolled, tapped or
   pressed a key and results lie below what they can see (above the phone keyboard too), a button says "8 more results
   below" with a bobbing arrow and the list's bottom fades. Any scroll, tap, key or new search puts it away; a tap on
   it closes the keyboard and scrolls the list down. */
/* Dec 16 2026 (Matt: "auto pull to first result so they still get something but see at least 2 of the promotions"):
   when the first result is below what can be seen, the list scrolls so the last two rows of the promo box (on phones
   the flight and rental car cards) sit at the top with the first result under them. Not while the out-of-searches
   offer is showing (it would scroll away), not when the first result is already in view. */
function pullFirst(){if(!lsEl||!root||root.hidden)return;var pr=list.querySelector('.s-prw');if(!pr||list.querySelector('.s-left--out'))return;
 var r0=pr.nextElementSibling;while(r0&&!r0.querySelector('[role=option]'))r0=r0.nextElementSibling;var o=r0&&r0.querySelector('[role=option]');if(!o)return;
 var lb=lsEl.getBoundingClientRect(),vv=w.visualViewport,bot=vv?Math.min(lb.bottom,vv.offsetTop+vv.height):lb.bottom;
 if(o.getBoundingClientRect().bottom<=bot-8)return;
 var tops=[];[].forEach.call(pr.children,function(c){if(!c.offsetHeight)return;var t=Math.round(c.getBoundingClientRect().top);if(tops.indexOf(t)<0)tops.push(t)});tops.sort(function(a,b){return a-b});if(tops.length<3)return;
 var y=lsEl.scrollTop+tops[tops.length-2]-lb.top-10,need=lsEl.scrollTop+o.getBoundingClientRect().bottom-bot+12;
 lsEl.scrollTop=Math.max(0,Math.min(y,Math.max(need,0)))}
function moreHide(){clearTimeout(mT);mT=0;if(moreB&&!moreB.hidden){moreB.hidden=true;panel.classList.remove('s-hasmore')}}
function moreArm(){moreHide();mArm=Date.now();if(moreB)mT=setTimeout(moreShow,2000)}
function moreScroll(){if(Date.now()-mArm>400)moreHide()}
function moreShow(){mT=0;if(!root||root.hidden||!lsEl||!moreB)return;if(lsEl.scrollHeight-lsEl.scrollTop-lsEl.clientHeight<60)return;
 var lb=lsEl.getBoundingClientRect(),vv=w.visualViewport,vis=vv?Math.min(lb.bottom,vv.offsetTop+vv.height):lb.bottom,n=0;
 var f0=null;[].some.call(list.querySelectorAll('[role=option]'),function(o){if(!/^(book|hub|gift_promo|hotel|decor|flight|car|all|page)$/.test(o.getAttribute('data-t'))){f0=o;return true}});
 if(f0){var fr=f0.getBoundingClientRect();if(fr.top<vis&&fr.bottom>vis-84)return}   // Dec 16 2026: never cover the first result (pullFirst parks it near the bottom)
 var L=[];list.querySelectorAll('[role=option]').forEach(function(o){if(o.getBoundingClientRect().top>vis-24)L.push(o)});n=L.length;
 if(!n)return;moreN=n;moreTo=L[0];moreTx.textContent=moreLabel(L);
 moreB.style.bottom=Math.max(16,Math.round(panel.getBoundingClientRect().bottom-vis+16))+'px';
 moreB.hidden=false;panel.classList.add('s-hasmore')}
function build(){
 var st=d.createElement('style');st.id='rtt-ss-css';st.textContent=CSS;d.head.appendChild(st);
 root=d.createElement('div');root.className='s-r';root.hidden=true;
 root.innerHTML='<div class="s-sc" data-ss-x></div><div class="s-p" role="dialog" aria-modal="true" aria-labelledby="rtt-ss-h"><h2 id="rtt-ss-h" class="s-vh">'+(XM?'Search Christmas events, trains and services':'Search train museums, train rides and Rally')+'</h2>'+
 '<form class="s-bar" role="search" action="'+HUB+'" method="get">'+ic('search')+
 '<label for="rtt-ss-q" class="s-vh">Search by city, ZIP code, or what you are looking for</label>'+
 '<input id="rtt-ss-q" class="s-in" name="q" type="search" role="combobox" aria-autocomplete="list" aria-expanded="true" aria-controls="rtt-ss-l" aria-describedby="rtt-ss-hint" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" maxlength="80" placeholder="'+(w.matchMedia&&w.matchMedia('(min-width:641px)').matches?'Try a city, ZIP code, Santa or trains':'City, ZIP, Santa or trains')+'">'+
 '<button type="button" class="s-b" data-ss-clr hidden aria-label="Clear search">'+ic('x')+'</button>'+
 '<button type="button" class="s-nm" data-ss-nm aria-pressed="false" aria-label="Show results near me">'+ic('locate')+'<span class="s-nml">Near me</span><span class="s-nmw" hidden></span><span class="s-nmm">'+(XM?'Show Christmas events near me':'Show train museums near me')+'</span></button>'+
 '<button type="button" class="s-b" data-ss-x aria-label="Close search"><span class="s-k" aria-hidden="true">Esc</span><span class="s-cx">Cancel</span></button></form>'+
 '<div class="s-prog" aria-hidden="true"><i></i></div>'+
 '<p id="rtt-ss-hint" class="s-vh">Results appear as you type. Use the up and down arrow keys to move through them and Enter to open one.</p>'+
 '<div class="s-fl" role="group" aria-label="Show events" hidden>'+['all:All','today:Today','wk:This weekend','free:Free'].map(function(x){x=x.split(':');return '<button type="button" class="s-ch" data-ss-f="'+x[0]+'" aria-pressed="'+(x[0]==='all')+'">'+x[1]+'</button>'}).join('')+'</div>'+
 '<div class="s-ls"><div id="rtt-ss-l" role="listbox" aria-label="Search suggestions"></div><div class="s-ask" id="rtt-ss-ask"></div></div>'+
 '<button type="button" class="s-more" data-ss-more hidden><span data-ss-moret>More results below</span><svg class="s-mi" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v13M6 12l6 6 6-6"/></svg></button>'+
 '<div class="s-ft" aria-hidden="true"><span><span class="s-k">\u2191</span><span class="s-k">\u2193</span>move</span><span><span class="s-k">Enter</span>open</span><span><span class="s-k">Esc</span>close</span></div>'+
 '<p class="s-vh" role="status" aria-live="polite" aria-atomic="true" id="rtt-ss-live"></p></div>';
 d.body.appendChild(root);
 panel=root.querySelector('.s-p');moreB=root.querySelector('[data-ss-more]');moreTx=root.querySelector('[data-ss-moret]');lsEl=root.querySelector('.s-ls');PH0=root.querySelector('#rtt-ss-q').placeholder;ask=root.querySelector('#rtt-ss-ask');input=root.querySelector('#rtt-ss-q');list=root.querySelector('#rtt-ss-l');live=root.querySelector('#rtt-ss-live');clr=root.querySelector('[data-ss-clr]');fbar=root.querySelector('.s-fl');nmb=root.querySelector('[data-ss-nm]');
 if(w.matchMedia&&w.matchMedia('(min-width:641px)').matches)root.querySelector('.s-cx').className='s-vh';
 root.addEventListener('click',function(e){var t=e.target;
  if(t.closest('[data-ss-x]')){e.preventDefault();close(true);return}
  if(t.closest('[data-ss-rclr]')){e.preventDefault();store('rtt_ss_recent',null);idle();input.focus();return}
  if(t.closest('[data-ss-ask]')){e.preventDefault();askForm(LQ||input.value.trim(),true);return}
  if(t.closest('[data-ss-nm]')){e.preventDefault();nearMe();return}
  var fb=t.closest('[data-ss-f]');if(fb){setF(fb.getAttribute('data-ss-f'));if(LJ)render(LQ,LJ,LN,true);track('site_search_filter',{filter:F});return}
  var o=t.closest('.s-o');if(o){pick(o,e);return}
  if(t.closest('[data-ss-clr]')){input.value='';onInput();input.focus()}});
 root.addEventListener('auxclick',function(e){if(e.button!==1)return;var o=e.target.closest&&e.target.closest('.s-o[data-t="book"]');if(o)pick(o,e)});
 root.querySelector('form').addEventListener('submit',function(e){e.preventDefault();if(act>-1&&opts[act]){pick(opts[act]);return}go(input.value)});
 input.addEventListener('input',onInput);
 input.addEventListener('compositionstart',function(){comp=true});input.addEventListener('compositionend',function(){comp=false;onInput()});
 input.addEventListener('keydown',onKey);
 lsEl.addEventListener('scroll',moreScroll,{passive:true});panel.addEventListener('pointerdown',function(e){if(!e.target.closest('[data-ss-more]'))moreHide()},{passive:true});input.addEventListener('keydown',moreHide);
 moreB.addEventListener('click',function(){var n=moreN;moreHide();if(!FINE)try{input.blur()}catch(e){}var to=moreTo&&lsEl.contains(moreTo)?Math.round(moreTo.getBoundingClientRect().top-lsEl.getBoundingClientRect().top-56):Math.round(lsEl.clientHeight*.75);lsEl.scrollBy({top:Math.max(40,to),behavior:w.matchMedia&&w.matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});track('site_search_more_click',{n:n})});
 list.addEventListener('touchstart',function(){if(!FINE&&d.activeElement===input)try{input.blur()}catch(e){}},{passive:true});
 root.addEventListener('keydown',function(e){if(e.key==='Escape'){e.preventDefault();if(ask.contains(e.target)){input.focus();return}if(input.value){input.value='';onInput()}else close(true)}else if(e.key==='Tab')trap(e)});
 ask.addEventListener('submit',sendAsk);
}
function setF(f){F=f||'all';[].forEach.call(fbar.querySelectorAll('[data-ss-f]'),function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-ss-f')===F))})}
function trap(e){var f=[].filter.call(panel.querySelectorAll('input:not([tabindex="-1"]),textarea,button:not([hidden]),.s-ask a,.s-ok'),function(x){return x.offsetParent!==null});if(!f.length)return;var a=f[0],z=f[f.length-1];if(e.shiftKey&&d.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&d.activeElement===z){e.preventDefault();a.focus()}}
function setAct(i,scroll){if(act>-1&&opts[act])opts[act].setAttribute('aria-selected','false');act=i;if(i>-1&&opts[i]){opts[i].setAttribute('aria-selected','true');input.setAttribute('aria-activedescendant',opts[i].id);if(scroll!==false&&opts[i].scrollIntoView)try{opts[i].scrollIntoView({block:'nearest'})}catch(e){}}else input.removeAttribute('aria-activedescendant')}
function onKey(e){var n=opts.length;if(!n)return;
 if(e.key==='ArrowDown'){e.preventDefault();setAct(act<n-1?act+1:0)}else if(e.key==='ArrowUp'){e.preventDefault();setAct(act>0?act-1:n-1)}
 else if(e.key==='Home'&&e.ctrlKey){e.preventDefault();setAct(0)}else if(e.key==='End'&&e.ctrlKey){e.preventDefault();setAct(n-1)}}
function beacon(u,o){try{var b=JSON.stringify(o);if(navigator.sendBeacon&&navigator.sendBeacon(u,new Blob([b],{type:'text/plain'})))return;fetch(u,{method:'POST',body:b,keepalive:true,credentials:'omit'})}catch(e){}}
function logS(ev,o){var q=qlabel||LQ||input.value.trim();if(!q||q.length<2)return;o=o||{};o.q=q;o.ev=ev;if(LJ){o.place=LJ.place?LJ.place.nm:LJ.where||'';o.kind=LJ.kind||''}beacon(LOG,o)}
function go(q){q=String(q||'').trim();if(walled(key(q),LJ&&key(LQ||'')===key(q)?LJ:null)){paywall(q);return}logS('enter');picked=true;rec(q);track('search',{search_term:q.slice(0,80),source:'site_search'});w.location.href=HUB+(q?'?q='+encodeURIComponent(q):'')}
function pick(o,e){var href=o.getAttribute('data-h')||o.getAttribute('href'),q=input.value.trim();if(LJ&&!o.hasAttribute('data-ss-q')&&!o.hasAttribute('data-ss-loc'))spend(LN?'near '+key(LQ||''):key(LQ||''),LJ);
 if(o.hasAttribute('data-ss-loc')){if(e)e.preventDefault();locate(o);return}
 if(o.hasAttribute('data-ss-q')){if(e)e.preventDefault();var nq=o.getAttribute('data-ss-q');
  if(o.hasAttribute('data-ss-near')){qlabel=(o.getAttribute('data-ss-lbl')||nq)+' (near me)';input.value='';clr.hidden=true;setF(o.getAttribute('data-ss-fl')||'all');track('site_search_quick',{quick:o.getAttribute('data-ss-lbl')||nq});run(nq,true);return}
  input.value=nq;onInput();input.focus();return}
 track('site_search_select',{type:o.getAttribute('data-t')||'',position:+(o.getAttribute('data-i')||0),search_term:q.slice(0,80),link_url:href});
 picked=true;var tt=o.getAttribute('data-t');if(tt==='decor')track('search_decor_click',{search_term:q.slice(0,80),days_left:dleft(),link_url:href});
 if(tt==='gift_promo'||tt==='gifts')track('search_gift_click',{placement:tt==='gift_promo'?'banner':'gift_search',search_term:q.slice(0,80),days_left:dleft(),link_url:href});if(tt==='live')track('live_header_click',{placement:'search',city:o.getAttribute('data-hub')||''});if(tt==='all')logS('enter');else logS('pick',{url:href,type:tt});
 if(q&&sentQ!==q){sentQ=q;track('search',{search_term:q.slice(0,80),source:'site_search'})}
 if(q)rec(q);
 if(tt==='book'&&/\/__rtt\/book\/viator%3A/i.test(href)){var vi=decodeURIComponent((href.match(/\/__rtt\/book\/([^?#]+)/)||['',''])[1]),von=o.querySelector('.s-on');track('site_search_book_sheet',{link_url:href,item_name:von?von.textContent:'',offer_id:vi,search_term:String(q||'').slice(0,80)});try{w.rttBk.open({surface:'search',lightframe:'new_tab',placement:'site_search',id:vi,name:von?von.textContent:'',partner:'viator',price:+(o.getAttribute('data-lo')||0),cur:o.getAttribute('data-cur')||'USD',pos:+(o.getAttribute('data-i')||0),city:'',page_type:'search',kind:'christmas_experience'});w.rttBk.newTab()}catch(x){}
  if(!(e&&(e.metaKey||e.ctrlKey||e.shiftKey||e.button===1))){if(e)e.preventDefault();w.open(href+(href.indexOf('?')<0?'?':'&')+'from=site_search','_blank','noopener')}return}
 if(tt==='book'){bookTab(href,o,q,e);return}
 if(tt==='car'){track('search_car_click',{placement:'site_search',partner:'getrentacar',city:LJ&&LJ.geo?LJ.geo.nm:'',search_term:q.slice(0,80),link_url:href});
  if(!(e&&(e.metaKey||e.ctrlKey||e.shiftKey||e.button===1))){if(e)e.preventDefault();w.open(href,'_blank','noopener')}return}
 if(tt==='flight'){track('search_flight_click',{placement:'site_search',partner:'kiwi',city:LJ&&LJ.geo?LJ.geo.nm:'',search_term:q.slice(0,80),link_url:href});
  if(!(e&&(e.metaKey||e.ctrlKey||e.shiftKey||e.button===1))){if(e)e.preventDefault();w.open(href,'_blank','noopener')}return}
 if(tt==='hotel'){track('search_hotel_click',{placement:'site_search',partner:'stay22',stay:o.getAttribute('data-stay')||'',city:LJ&&LJ.geo?LJ.geo.nm:'',search_term:q.slice(0,80),link_url:href});
  if(!(e&&(e.metaKey||e.ctrlKey||e.shiftKey||e.button===1))){if(e)e.preventDefault();w.open(href,'_blank','noopener')}return}
 if(!e||!(e.metaKey||e.ctrlKey||e.shiftKey||e.button===1)){if(e)e.preventDefault();w.location.href=href}}
/* Dec 9 2026 (Matt: "for all fareharbor links in search change to open in new tab v.s. use lightframe", "track and
   search fareharbor paid"): the booking sheet over the search is gone. A FareHarbor partner row opens FareHarbor in a new
   tab through the counted /__rtt/book link (from=site_search, with FareHarbor's GA4 linking so a booking can reach GA4 as
   a purchase), search stays open underneath, and the click is one GA4 event, fareharbor_paid_click (from: site_search),
   the same event every other FareHarbor link on the site sends. A click or tap follows the link itself (target=_blank),
   so no pop-up blocker is involved; Enter from the search box opens the tab from the script. */
function bookTab(href,o,q,e){var id='',nm='',lo=0,cur='USD',pos=0,on=o.querySelector('.s-on');
 try{id=decodeURIComponent((href.match(/\/__rtt\/book\/([^?#]+)/)||['',''])[1])}catch(x){}
 nm=on?on.textContent:'';lo=+(o.getAttribute('data-lo')||0);cur=o.getAttribute('data-cur')||'USD';pos=+(o.getAttribute('data-i')||0);
 var u=href.split('#')[0];if(!/[?&]from=/.test(u))u+=(u.indexOf('?')<0?'?':'&')+'from=site_search';try{u=w.rttBk.link(u)}catch(x){}
 var p={from:'site_search',offer_id:id,item_name:String(nm).slice(0,100),partner:id.split(':')[1]||'',search_term:String(q||'').slice(0,80),list_position:pos,link_url:href.split('?')[0],page_path:location.pathname,transport_type:'beacon'};
 if(lo>0){p.value=lo;p.currency=cur}track('fareharbor_paid_click',p);
 if(e){o.setAttribute('data-h',href);o.setAttribute('href',u);o.setAttribute('target','_blank')}else{try{w.open(u,'_blank','noopener')}catch(x){}}}
function rec(q){if(!q||q.length<2)return;var r=(store('rtt_ss_recent')||[]).filter(function(x){return x.toLowerCase()!==q.toLowerCase()});r.unshift(q);store('rtt_ss_recent',r.slice(0,4))}
function opt(t,i,href,lead,name,meta,extra,attrs,cls){return '<a class="s-o'+(cls?' '+cls:'')+'" role="option" aria-selected="false" id="rtt-ss-o'+i+'" data-t="'+t+'" data-i="'+i+'" href="'+esc(href)+'"'+(attrs||'')+' tabindex="-1">'+lead+'<span class="s-t"><span class="s-on">'+name+(cls==='s-xp'?'':(extra||''))+'</span>'+(meta?'<span class="s-om">'+esc(meta)+'</span>':'')+(cls==='s-xp'&&extra?'<span class="s-xb">'+extra+'</span>':'')+'</span>'+(cls==='s-top'?'<span class="s-go" aria-hidden="true">Open</span>':cls==='s-xp'?'<span class="s-go s-go--b" aria-hidden="true">Book</span>':ic('arrow','s-ar'))+'</a>'}
function lvo(i,hub,aria,inner,cls){return '<a class="s-o s-lv'+(cls||'')+'" role="option" aria-selected="false" id="rtt-ss-o'+i+'" data-t="live" data-i="'+i+'" data-hub="'+esc(hub)+'" href="'+esc(LIVE+'?city='+encodeURIComponent(hub)+'&utm_source=site&utm_medium=search&utm_campaign=christmas-live')+'" aria-label="'+esc(aria)+'" tabindex="-1">'+inner+'</a>'}
function box(n){return '<span class="s-ib">'+ic(n)+'</span>'}
function group(id,label,inner,cls,act,gc){return inner?'<div class="s-g'+(gc||'')+'" role="group" aria-labelledby="rtt-ss-gh-'+id+'">'+(label?'<h3 class="s-h" id="rtt-ss-gh-'+id+'" role="presentation"><span>'+label+'</span>'+(act||'')+'</h3>':'<span class="s-vh" id="rtt-ss-gh-'+id+'">'+id+'</span>')+(cls?'<div class="'+cls+'">'+inner+'</div>':inner)+'</div>':''}
function dtile(s,e,one){if(!s)return box('cal');var td=today();if(s<=td)return '<span class="s-dt s-dt--now" aria-hidden="true"><b>'+(e&&e>td&&!one?'Now':'Today')+'</b></span>';var t=new Date(s+'T12:00:00');return '<span class="s-dt" aria-hidden="true"><b>'+MON[t.getMonth()]+'</b><i>'+t.getDate()+'</i></span>'}
function emeta(x){var td=today();if(!x.d)return'';var a=DAY[new Date(x.d+'T12:00:00').getDay()];if(x.d<=td)return x.e&&x.e>td&&!x.one?'Until '+md(x.e):'Today';return x.e&&x.e>x.d&&!x.one?a+', '+md(x.d)+' to '+md(x.e):a+', '+md(x.d)}
function isWk(x){var t=new Date(),dw=t.getDay(),sat,sun;if(dw===0){sat=new Date(t.getTime()-864e5);sun=t}else if(dw===6){sat=t;sun=new Date(t.getTime()+864e5)}else{sat=new Date(t.getTime()+(6-dw)*864e5);sun=new Date(sat.getTime()+864e5)}if(x.w)return true;return x.d<=ymd(sun)&&(x.e||x.d)>=ymd(sat)}
var FLY='https://kiwi.tpk.lv/SjZdSmVi',CAR='https://getrentacar.tpk.lv/HtL7PS1C',LIVE='/christmas-live-around-the-world',GIFTS=XM?'/best-christmas-gifts-for-kids':'/best-train-gifts-for-kids',GIFTL=XM?'Christmas gifts for kids':'Train gifts for kids',DECOR='/gift-guides/best-christmas-decorations',DECOR_RX=/\b(decorat\w*|ornaments?|wreaths?|garlands?|tree\s*toppers?|stockings?|tinsel|mantel)\b/i,GIFT_RX=/\b(gifts?|presents?|toys?|stocking ?stuffers?|stuffers?|wish ?list|what to buy|gift ideas?)\b/i;
var QUICK=[['','wk','This weekend','cal'],['santa','all','Santa','hat'],['lights','all','Christmas lights','star'],['church','all','Christmas Eve','church'],['','free','Free events','tag']];
var HERO='Christmas trains and experiences',PRE=null,PREst=0,phT=0,phN=0;
// Dec 14 2026 (Matt: "make it even more engaging"): the empty sheet shows what is on near the reader this weekend
// (approximate location, no prompt) and what families are searching, and the box types examples with their own city
function preload(){if(PREst)return;PREst=1;(w.__rttPreP||fetch(API+'?q=&near=1',{credentials:'omit'}).then(function(r){return r.ok?r.json():null})).then(function(j){if(!j||!j.ok)return;PRE=j;if(root&&!root.hidden&&input.value.trim().length<2&&!LJ)idle();phStart()}).catch(function(){})}
function phStop(){clearTimeout(phT);phT=0;if(input)input.placeholder=PH0}
function phStart(){if(!input||phT||input.value||(w.matchMedia&&w.matchMedia('(prefers-reduced-motion:reduce)').matches))return;
 var W=PRE&&PRE.where&&PRE.where!=='you'?PRE.where:'',big=w.matchMedia&&w.matchMedia('(min-width:641px)').matches,pre=big?'Try: ':'';
 var X=${SS_TRAINS_FIRST?1:0}?[W?'Trains near '+W:'Your city or ZIP code','Steam train museum','Amtrak with kids','Strasburg Rail Road','Your ZIP code']:W?['Santa in '+W,'Christmas lights in '+W,'Nutcracker near me','Your ZIP code','Santa train','Christmas markets']:['Santa near me','Christmas lights near me','Your city or ZIP code','Santa train','Nutcracker'];
 var k=0,del=0;(function step(){if(!root||root.hidden||input.value){phStop();return}var t=pre+X[phN%X.length],ms=60;
  if(!del){input.placeholder=t.slice(0,++k);if(k>=t.length){del=1;ms=2200}}else{input.placeholder=t.slice(0,--k);ms=24;if(k<=pre.length){del=0;phN++;k=pre.length;ms=350}}
  phT=setTimeout(step,ms)})()}
function idle(){var r=store('rtt_ss_recent')||[],i=0,h='',c='';
 if(${SS_TRAINS_FIRST?1:0}){h='<p class="s-tip" role="presentation">Type your <b>city</b> or <b>ZIP code</b> to see what is near you, or a name, like <b>Strasburg</b>, <b>steam trains</b> or <b>Amtrak</b>.</p>';
  h+='<div class="s-g s-hg" role="group" aria-label="Featured"><a class="s-o s-hero" role="option" aria-selected="false" id="rtt-ss-o'+i+'" data-t="page" data-i="'+(i++)+'" href="/train-museums?show=rides#find" tabindex="-1"><span class="s-hx" aria-hidden="true">'+ic('train')+'</span><span class="s-t"><span class="s-hk">Near you</span><span class="s-on">Find a train to ride</span><span class="s-om">Type your town and see the closest ones</span></span><span class="s-hgo" aria-hidden="true">'+ic('arrow')+'</span></a></div>';
  [['/train-museums','Train museums','pin'],['/amtrak-routes-with-kids','Amtrak with kids','train'],['/train-trips-with-kids','Train trips with kids','cal'],['/christmas-train-rides','Christmas trains','star'],['/coloring-pages','Free coloring pages','tag'],['/the-book','The book','gift']].filter(function(x){return XM||!/christmas/.test(x[0])}).forEach(function(x){c+=opt('page',i++,x[0],box(x[2]),esc(x[1]),'','','')});
  h+=group('quick','Popular',c,'s-qk');
  if(r.length){var r2='';r.forEach(function(q){r2+=opt('recent',i++,HUB+'?q='+encodeURIComponent(q),box('clock'),esc(q),'','',' data-ss-q="'+esc(q)+'"')});h+=group('recent','Recent',r2,'','<button type="button" data-ss-rclr>Clear</button>')}
  list.innerHTML=h;busy(0);fbar.hidden=true;LJ=null;index();say('');if(ask)ask.innerHTML='';return}
 h+='<p class="s-tip" role="presentation">Type your <b>city</b> or <b>ZIP code</b> to see everything near you, or what you want, like <b>Santa</b>, <b>train rides</b> or <b>Christmas lights</b>.</p>';
 if(PRE&&PRE.ev&&PRE.ev.length&&PRE.where&&PRE.where!=='you'){var wk=PRE.ev.filter(isWk),L=wk.length>=2?wk:PRE.ev,pv='';
  L.slice(0,3).forEach(function(x){pv+=opt('event',i++,x.u,dtile(x.d,x.e,x.one),esc(x.nm),[emeta(x),x.city+(x.st&&x.st.length===2?', '+x.st:''),mi(x.mi)].filter(Boolean).join(' \u00b7 '),x.free?'<span class="s-tg s-tg--free">Free</span>':'')});
  pv+=opt('quick',i++,HUB+'?q=near me',box('pin'),'See everything near '+esc(PRE.where),'','',' data-ss-q="" data-ss-near data-ss-fl="'+(wk.length>=2?'wk':'all')+'" data-ss-lbl="'+(wk.length>=2?'This weekend':'Everything near me')+'"');
  h+=group('pv',(wk.length>=2?'This weekend near ':'Coming up near ')+esc(PRE.where),pv)}
 h+='<div class="s-g s-hg" role="group" aria-label="Featured"><a class="s-o s-hero" role="option" aria-selected="false" id="rtt-ss-o'+i+'" data-t="quick" data-i="'+(i++)+'" href="'+esc(HUB+'?q=train near me')+'" data-ss-q="train" data-ss-near data-ss-fl="all" data-ss-lbl="'+HERO+'" tabindex="-1"><span class="s-hx" aria-hidden="true">'+ic('train')+'</span><span class="s-t"><span class="s-hk">Book near you</span><span class="s-on">'+HERO+'</span><span class="s-om">Santa trains, lights cruises, sleigh rides and more</span></span><span class="s-hgo" aria-hidden="true">'+ic('arrow')+'</span></a></div>';
 QUICK.forEach(function(x){c+=opt('quick',i++,HUB+'?q='+encodeURIComponent((x[0]||'')+' near me'),box(x[3]),esc(x[2]),'','',' data-ss-q="'+x[0]+'" data-ss-near data-ss-fl="'+x[1]+'" data-ss-lbl="'+esc(x[2])+'"')});
 c+=opt('gifts',i++,GIFTS,box('gift'),GIFTL,'','',' data-ss-lbl="'+GIFTL+'"');
 h+=group('quick','Popular',c,'s-qk');
 if(PRE&&PRE.hot&&PRE.hot.length){var hc='';PRE.hot.forEach(function(x){hc+=opt('quick',i++,HUB+'?q='+encodeURIComponent(x.q),box('search'),esc(x.nm),'','',' data-ss-q="'+esc(x.q)+'" data-ss-lbl="trending"')});h+=group('hot','Families are searching',hc,'s-qk')}
 if(r.length){var rr='';r.forEach(function(q){rr+=opt('recent',i++,HUB+'?q='+encodeURIComponent(q),box('clock'),esc(q),'','',' data-ss-q="'+esc(q)+'"')});h+=group('recent','Recent',rr,'','<button type="button" data-ss-rclr>Clear</button>')}
 list.innerHTML=h;busy(0);fbar.hidden=true;LJ=null;index();say('');if(ask)ask.innerHTML=''}
function index(){opts=[].slice.call(list.querySelectorAll('[role=option]'));act=-1;input.removeAttribute('aria-activedescendant')}
function say(t){live.textContent='';if(t)setTimeout(function(){live.textContent=t},60)}
function busy(on){if(!root)return;root.classList.toggle('s-busy',!!on);if(on)list.setAttribute('aria-busy','true');else list.removeAttribute('aria-busy')}
function skel(){list.innerHTML='<div aria-hidden="true"><div class="s-sk"></div><div class="s-sk"></div><div class="s-sk"></div></div>';opts=[];act=-1}
function key(q){return q.toLowerCase().replace(/\s+/g,' ').trim()}
function onInput(){moreHide();var q=input.value.trim();if(input.value)phStop();else setTimeout(phStart,600);if(q)qlabel='';if(nmb){nmb.setAttribute('aria-pressed','false');nmb.querySelector('.s-nmw').hidden=true;nmb.querySelector('.s-nml').hidden=false}clr.hidden=!input.value;if(key(q)!==key(LQ))setF('all');clearTimeout(tmr);
 if(comp)return;
 if(q.length<2){if(ctl)try{ctl.abort()}catch(e){};idle();return}
 var k=key(q);if(cache[k]){render(q,cache[k]);return}
 busy(1);if(!list.querySelector('[data-t=guide],[data-t=event],[data-t=train],[data-t=service],[data-t=book]'))skel();
 tmr=setTimeout(function(){run(q)},130)}
function run(q,near){var my=++seq;if(ctl)try{ctl.abort()}catch(e){}ctl=w.AbortController?new AbortController():null;busy(1);if(near)skel();
 var u=API+'?q='+encodeURIComponent(q)+(near?'&near=1'+(GEO?'&lat='+GEO.lat.toFixed(2)+'&lng='+GEO.lng.toFixed(2):''):'');
 fetch(u,{credentials:'omit',signal:ctl?ctl.signal:undefined}).then(function(r){if(!r.ok)throw r.status;return r.json()}).then(function(j){if(my!==seq)return;if(!near)cache[key(q)]=j;render(near?'':q,j,near)}).catch(function(e){if(my!==seq||(e&&e.name==='AbortError'))return;fail(q)})}
function nearMe(){var q=input.value.trim();if(!FINE)try{input.blur()}catch(e){}qlabel=(q?q+' ':'')+'near me';clr.hidden=!input.value;setF('all');nmb.setAttribute('aria-pressed','true');
 track('site_search_near_me',{search_term:q.slice(0,80),precise:GEO?1:0});run(q,true);
 if(GEO||!navigator.geolocation)return;nmb.setAttribute('aria-busy','true');
 navigator.geolocation.getCurrentPosition(function(p){nmb.removeAttribute('aria-busy');GEO={lat:p.coords.latitude,lng:p.coords.longitude};track('site_search_locate',{ok:1,from:'near_me'});if(nmb.getAttribute('aria-pressed')==='true')run(q,true)},function(){nmb.removeAttribute('aria-busy');track('site_search_locate',{ok:0,from:'near_me'})},{maximumAge:6e5,timeout:8000})}
function locate(o){if(!navigator.geolocation)return;var on=o.querySelector('.s-on');if(on)on.textContent='Finding your location';say('Finding your location');busy(1);
 navigator.geolocation.getCurrentPosition(function(p){GEO={lat:p.coords.latitude,lng:p.coords.longitude};track('site_search_locate',{ok:1});run(LQ,true)},function(){busy(0);if(on)on.textContent='Location is off. Type your city or ZIP code instead.';say('Location is not available. Type your city or ZIP code instead.');track('site_search_locate',{ok:0});input.focus()},{maximumAge:6e5,timeout:8000})}
function fail(q){busy(0);askArea(q,false);list.innerHTML='<p class="s-nt">Quick results are taking a moment. Press Enter to search every '+(XM?'guide':'train museum')+'.</p><div role="presentation">'+opt('all',0,HUB+'?q='+encodeURIComponent(q),box('search'),(XM?'Search every guide for \u201c':'Search all 650 train museums for \u201c')+esc(q)+'\u201d','','','','s-all')+'</div>';index();setAct(0,false);say('Press Enter to search every '+(XM?'guide':'train museum')+'.')}
function askArea(q,open){if(!ask)return;if(open){askForm(q,false);return}
 ask.innerHTML='<button type="button" class="s-ak" data-ss-ask>'+ic('locate')+'<span>Can\u2019t find what you\u2019re looking for?<small>Tell us and we\u2019ll find it for you.</small></span></button>'}
function askForm(q,focus){var em=store('rtt_ss_email')||'';
 ask.innerHTML='<form class="s-af" novalidate aria-labelledby="rtt-ss-ah"><h3 id="rtt-ss-ah">Can\u2019t find it? We\u2019ll find it for you.</h3>'+
 '<p>Tell us what you\u2019re looking for. We read every request and email you what we find.</p>'+
 '<label for="rtt-ss-aw">What are you looking for?</label><textarea id="rtt-ss-aw" rows="2" maxlength="600" placeholder="'+(XM?'For example: a Santa train near Fort Worth on Dec 19':'For example: a steam train ride near Fort Worth')+'">'+esc(q||'')+'</textarea>'+
 '<label for="rtt-ss-ae">Your email</label><input id="rtt-ss-ae" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" maxlength="160" value="'+esc(em)+'" aria-describedby="rtt-ss-aer">'+
 '<p class="s-er" id="rtt-ss-aer" hidden></p>'+
 '<label class="s-cb"><input type="checkbox" id="rtt-ss-anl"><span>'+(XM?'Also send me free Christmas picks for my area':'Also send me train ideas for my area')+'</span></label>'+
 '<input type="text" name="hp" class="s-vh" tabindex="-1" autocomplete="off" aria-hidden="true">'+
 '<button type="submit" class="s-sb">Send request</button>'+
 '<p class="s-fine">We only use your email to reply, unless you tick the box. <a href="/privacy">Privacy</a></p></form>';
 ask.__t=Date.now();track('site_search_request_open',{search_term:String(q||'').slice(0,80),auto:focus?0:1});
 if(focus){var x=ask.querySelector(q?'#rtt-ss-ae':'#rtt-ss-aw');if(x)x.focus();try{ask.scrollIntoView({block:'nearest'})}catch(e){}}}
function sendAsk(e){e.preventDefault();var f=ask.querySelector('form');if(!f)return;var wt=f.querySelector('#rtt-ss-aw'),em=f.querySelector('#rtt-ss-ae'),er=f.querySelector('#rtt-ss-aer'),bt=f.querySelector('.s-sb');
 var wv=wt.value.trim(),ev=em.value.trim(),bad=null;wt.removeAttribute('aria-invalid');em.removeAttribute('aria-invalid');er.hidden=true;
 if(wv.length<3){bad=wt;er.textContent='Tell us what you\u2019re looking for.';}else if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(ev)){bad=em;er.textContent='Enter an email address we can reply to.';}
 if(bad){bad.setAttribute('aria-invalid','true');er.hidden=false;bad.setAttribute('aria-describedby','rtt-ss-aer');bad.focus();return}
 bt.disabled=true;bt.textContent='Sending';
 var body={email:ev,wants:wv,q:LQ||qlabel||'',place:LJ&&LJ.place?LJ.place.nm:(LJ&&LJ.where)||'',page:location.pathname,nl:f.querySelector('#rtt-ss-anl').checked?1:0,hp:f.querySelector('[name=hp]').value,t:Date.now()-(ask.__t||Date.now())};
 fetch(REQ,{method:'POST',body:JSON.stringify(body),headers:{'content-type':'application/json'},credentials:'omit'}).then(function(r){return r.json().catch(function(){return{ok:r.ok?1:0}})}).then(function(j){
  if(!j||!j.ok){bt.disabled=false;bt.textContent='Send request';er.textContent=j&&j.error==='many'?'You\u2019ve sent a few requests today. We\u2019ll get back to you on those first.':j&&j.error==='email'?'Enter an email address we can reply to.':'That didn\u2019t send. Please try again.';er.hidden=false;return}
  store('rtt_ss_email',ev);picked=true;
  ask.innerHTML='<div class="s-ok" role="status" tabindex="-1"><b>Thanks, we\u2019re on it.</b><br>We\u2019ll look for \u201c'+esc(wv.slice(0,120))+'\u201d and email you at '+esc(ev)+'.</div>';
  var ok=ask.querySelector('.s-ok');if(ok)ok.focus();
  track('site_search_request',{search_term:String(body.q).slice(0,80),newsletter:body.nl});track('generate_lead',{lead_source:'search_request',value:1,currency:'USD'})
 }).catch(function(){bt.disabled=false;bt.textContent='Send request';er.textContent='That didn\u2019t send. Please check your connection and try again.';er.hidden=false})}
var KIND={santa:'Santa',lights:'Christmas lights',parade:'Parades',show:'Shows',market:'Christmas markets',crafts:'Crafts',story:'Story times'};
function used(){var u=store('rtt_ss_used');return u&&u.length?u:[]}
function allow(){return FREE+(store('rtt_ss_bonus')?BONUS:0)}
d.addEventListener('click',function(e){var g3=e.target&&e.target.closest&&e.target.closest('[data-ss-get3]');if(g3){e.preventDefault();var box=g3.parentNode;g3.outerHTML=uForm();var f=box.querySelector('.s-uf');uArm(f,'results');track('search_unlock_open',{where:'results'});var ue=f&&f.querySelector('#rtt-ss-ue');if(ue)try{ue.focus()}catch(x){}return}
 var pw=e.target&&e.target.closest&&e.target.closest('[data-ss-pw]');if(pw)track('search_paywall_click',{where:pw.getAttribute('data-ss-pw'),used:used().length})},true);
function member(){return d.documentElement.classList.contains('rtt-adfree')||MEM===true}
function memAsk(){if(memP||member()||!PW)return;memP=fetch('/rtt/pass',{credentials:'same-origin',cache:'no-store'}).then(function(r){return r.json()}).then(function(o){MEM=o&&o.member===true?true:o&&o.member===false?false:null;if(MEM!==false)memP=null;if(MEM===true&&root&&!root.hidden&&LJ&&list.querySelector('.s-pw'))render(LQ,LJ,LN)}).catch(function(){MEM=null;memP=null})}
function pageOnly(j){return !!(j&&j.pg&&j.pg.length&&!(j.g||[]).length&&!(j.ev||[]).length&&!(j.tr||[]).length&&!(j.ch||[]).length)}
function walled(k,j){if(!PW||member()||MEM===null||!k||pageOnly(j)||(j&&j.blocked))return false;var u=used();return u.length>=allow()&&u.indexOf(k)<0}
function spend(k,j){if(!PW||member()||!k||pageOnly(j))return;var u=used();if(u.indexOf(k)>=0)return;u.push(k);store('rtt_ss_used',u.slice(-50));var left=Math.max(0,allow()-u.length);track('site_search_free_used',{left:left});if(left<=1)memAsk();var n=list.querySelector('.s-left');if(n){n.outerHTML=leftLine();if(left===0&&!store('rtt_ss_bonus'))track('search_unlock_offer',{where:'results'})}}
function uForm(){return '<form class="s-uf" novalidate aria-label="Unlock '+BONUS+' more searches"><label for="rtt-ss-ue">Your email</label><div class="s-ur"><input id="rtt-ss-ue" type="email" inputmode="email" enterkeyhint="go" autocomplete="email" autocapitalize="off" spellcheck="false" maxlength="160" placeholder="you@example.com" value="'+esc(store('rtt_ss_email')||'')+'" aria-describedby="rtt-ss-uer rtt-ss-ufn"><button type="submit" class="s-ub">Unlock '+BONUS+' more searches</button></div>'+
  '<p class="s-er" id="rtt-ss-uer" role="alert" hidden></p><input type="text" name="hp" class="s-vh" tabindex="-1" autocomplete="off" aria-hidden="true">'+
  '<p class="s-fine" id="rtt-ss-ufn">We will email you Christmas picks for your area. Unsubscribe anytime. <a href="/privacy">Privacy</a></p></form>'}
function uArm(f,where){if(!f)return;f.__t=Date.now();f.__w=where;f.addEventListener('submit',unlock);var ue=f.querySelector('#rtt-ss-ue');ue.addEventListener('focus',function(){if(FINE)return;setTimeout(function(){try{f.scrollIntoView({block:'center',behavior:'smooth'})}catch(x){}},320)})}
function leftLine(){if(!PW||member())return '';var left=Math.max(0,allow()-used().length);
 if(left===0&&!store('rtt_ss_bonus'))return '<div class="s-left s-left--out"><p><b>That was your last free search.</b> Add your email to get '+BONUS+' more, free.</p><button type="button" class="s-ub s-ub--line" data-ss-get3 aria-expanded="false">Get '+BONUS+' more free searches</button><a class="s-lpass" href="'+PASS+'" data-ss-pw="counter">Or get the Christmas Event Lifetime Pass for unlimited search</a></div>';
 return '<p class="s-left" role="presentation"><b>'+(left===0?'That was your last free search.':(left===1?'1 free search':left+' free searches')+' remaining.')+'</b> <a href="'+PASS+'" data-ss-pw="counter">Get the Christmas Event Lifetime Pass for unlimited search</a></p>'}
function paywall(q){busy(0);moreHide();fbar.hidden=true;if(ask)ask.innerHTML='';var n=allow(),can=!store('rtt_ss_bonus');
 list.innerHTML='<div class="s-pw" role="group" aria-labelledby="rtt-ss-pwh"><div class="s-pwt"><img class="s-pwi" src="'+PWL+'" width="96" height="96" alt="" decoding="async"><h3 id="rtt-ss-pwh">You have used your '+n+' free searches</h3></div>'+
 (can?'<p class="s-pwl1">Unlock '+BONUS+' more searches free with your email, or get the Christmas Event Lifetime Pass for unlimited search and every ad gone for good.</p><p class="s-pwl2">Add your email to unlock '+BONUS+' more, free.</p>'+
  uForm()+'<p class="s-or" aria-hidden="true"><span>or</span></p>'
 :'<p>Get the Christmas Event Lifetime Pass for unlimited search, and every ad gone for good.</p>')+
 '<a class="s-pwb'+(can?' s-pwb--2':'')+'" href="'+PASS+'" data-ss-pw="wall">Get the Christmas Event Lifetime Pass</a><small>'+esc(PWP)+'</small><a class="s-pwl" href="/account" data-ss-pw="signin">Already have the pass? Sign in</a></div>';
 index();uArm(list.querySelector('.s-uf'),'wall');
 say('You have used your '+n+' free searches. '+(can?'Unlock '+BONUS+' more free with your email, or get':'Get')+' the Christmas Event Lifetime Pass for unlimited search.');track('search_paywall_view',{search_term:String(q||'').slice(0,80),free:n,email_offer:can?1:0});memAsk()}
function unlock(e){e.preventDefault();var f=e.currentTarget,em=f.querySelector('#rtt-ss-ue'),er=f.querySelector('#rtt-ss-uer'),bt=f.querySelector('.s-ub'),v=em.value.trim();
 em.removeAttribute('aria-invalid');er.hidden=true;
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)){em.setAttribute('aria-invalid','true');er.textContent='Enter your email to unlock '+BONUS+' more searches.';er.hidden=false;em.focus();return}
 bt.disabled=true;bt.textContent='Unlocking';
 var body={src:'search_unlock',email:v,q:LQ||qlabel||'',place:LJ&&LJ.place?LJ.place.nm:(LJ&&LJ.where)||'',page:location.pathname,nl:1,hp:f.querySelector('[name=hp]').value,t:Date.now()-(f.__t||Date.now())};
 fetch(REQ,{method:'POST',body:JSON.stringify(body),headers:{'content-type':'application/json'},credentials:'omit'}).then(function(r){return r.json().catch(function(){return{ok:r.ok?1:0}})}).then(function(o){
  if(!o||!o.ok){bt.disabled=false;bt.textContent='Unlock '+BONUS+' more searches';er.textContent=o&&o.error==='email'?'That email does not look right. Check it and try again.':o&&o.error==='many'?'Too many tries today. Get the pass for unlimited search.':'That did not go through. Try again.';er.hidden=false;em.setAttribute('aria-invalid','true');em.focus();track('search_unlock_error',{error:o&&o.error||'fail'});return}
  store('rtt_ss_bonus',1);store('rtt_ss_email',v);track('search_unlock_email',{search_term:String(LQ||qlabel||'').slice(0,80),bonus:BONUS,where:f.__w||'wall'});
  if(f.__w==='results'){var bx=list.querySelector('.s-left');if(bx)bx.outerHTML='<p class="s-left s-left--ok" role="status"><b>Unlocked.</b> You have '+BONUS+' more free searches.</p>';say('Unlocked. You have '+BONUS+' more free searches.');return}
  if(LJ)render(LQ,LJ,LN);var n=list.querySelector('.s-left');if(n)n.outerHTML='<p class="s-left s-left--ok" role="status"><b>Unlocked.</b> '+BONUS+' more free searches, this one included.</p>';say('Unlocked. '+BONUS+' more free searches, this one included.');try{input.focus({preventScroll:true})}catch(x){}
 }).catch(function(){bt.disabled=false;bt.textContent='Unlock '+BONUS+' more searches';er.textContent='That did not go through. Check your connection and try again.';er.hidden=false;track('search_unlock_error',{error:'network'})})}
function render(q,j,near,refilter){var pk=near?'near '+key(q||''):key(q||'');if(!refilter&&walled(pk,j)){LJ=j;LQ=q;LN=!!near;paywall(qlabel||q);return}busy(0);setTimeout(moreArm,0);var i=0,h='',total=0;LJ=j;LQ=q;LN=!!near;
 if(j&&j.blocked){list.innerHTML='<p class="s-nt" role="status">This search is blocked.</p>';fbar.hidden=true;index();if(ask)ask.innerHTML='';logged[qlabel||q]=1;sentQ=qlabel||q;say('This search is blocked.');return}if(!refilter&&j.when&&F==='all')setF(j.when);if(nmb){nmb.setAttribute('aria-pressed',String(!!near));var nw=nmb.querySelector('.s-nmw'),wh=near?(j.where&&j.where!=='you'?j.where:''):'';nw.textContent=wh?'Near '+wh:'';nw.hidden=!wh;if(!wh)nmb.querySelector('.s-nml').hidden=false;else nmb.querySelector('.s-nml').hidden=true}
 var pl=j.place?j.place.nm:near?(j.where&&j.where!=='you'?j.where:'you'):'',nr=pl&&!(j.place&&j.place.area)?' near '+esc(pl):'';
 var g='';(j.g||[]).forEach(function(x,k){var top=k===0&&j.place&&(x.u===j.place.u||!j.place.u);var row=opt('guide',i++,x.u,box('pin'),mark(x.nm,q),(x.n?plural(x.n,'event','events')+(x.f?', '+x.f+' free':''):'City guide')+(x.mi!=null&&x.mi<150?' \u00b7 '+x.mi+'\u00a0mi':''),'','',top?'s-top':'');
 if(x.lv){var cn=String(x.nm).split(',')[0];if(top)row+=lvo(i++,x.lv,'Watch Christmas live in '+cn+' on Christmas Live','<b><span class="s-lvd"></span>LIVE</b><span class="s-lvt">Watch live in '+esc(cn)+'</span>'+(x.lvn?'<span class="s-lvn">'+plural(x.lvn,'video','videos')+'</span>':''),' s-lvrow');else row='<div class="s-lw" role="presentation">'+row+lvo(i++,x.lv,'Watch Christmas live in '+cn+' on Christmas Live','<span class="s-lvd"></span>LIVE')+'</div>'}
 g+=row;if(top&&j.place.wk&&j.when==='wk')g+=opt('weekend',i++,j.place.wk,box('cal'),'This weekend in '+esc(String(j.place.nm).split(',')[0]),'Events, trains and things to book, Saturday and Sunday')});
 var EV=j.ev||[],td=today();fbar.hidden=EV.length<4;
 var EVf=EV.filter(function(x){return F==='all'||(F==='free'&&x.free)||(F==='today'&&x.d<=td&&(x.e||x.d)>=td)||(F==='wk'&&isWk(x))});
 var ev='';EVf.slice(0,5).forEach(function(x){var row=opt('event',i++,x.u,dtile(x.d,x.e,x.one),mark(x.nm,q),[emeta(x),x.city+(x.st&&x.st.length===2?', '+x.st:''),mi(x.mi)].filter(Boolean).join(' \u00b7 '),x.free?'<span class="s-tg s-tg--free">Free</span>':'');
 if(x.lv)row='<div class="s-lw" role="presentation">'+row+lvo(i++,x.lv,'Watch '+x.nm+' live on Christmas Live','<span class="s-lvd"></span>LIVE')+'</div>';ev+=row});
 var fw={today:' today',wk:' this weekend'}[F]||'',fl=F==='free'?'Free ':'';
 if(EV.length&&!EVf.length)ev='<p class="s-nt" role="presentation">Nothing '+(F==='free'?'free ':'')+'listed'+fw+' yet.</p>';
 var tr='';(j.tr||[]).forEach(function(x){tr+=opt('train',i++,x.u,x.d?dtile(x.d,'',1):box('train'),mark(x.nm,q),[x.d?'Next ride '+DAY[new Date(x.d+'T12:00:00').getDay()]+', '+md(x.d):'',[x.town,x.st].filter(Boolean).join(', '),mi(x.mi),x.free?'Free':x.low!=null&&/^[A-Z]{2}$/.test(x.st||'')?'from $'+x.low:'',x.sold?'Sold out':''].filter(Boolean).join(' \u00b7 '))});
 var ch='';(j.ch||[]).forEach(function(x){ch+=opt('service',i++,x.u,box('church'),mark(x.nm,q),[x.town,mi(x.mi),(x.t&&x.t.length?x.t.map(tm).filter(Boolean).join(', '):x.n?plural(x.n,'church','churches'):'')].filter(Boolean).join(' \u00b7 '))});
 function xcard(x){var th=x.img?'<span class="s-xi" aria-hidden="true"><img src="'+esc(x.img)+'" alt="" loading="lazy" decoding="async" width="64" height="64"></span>':box('ticket');return opt('book',i++,x.u,th,mark(x.nm,q),[x.place,x.d?(x.d<=td?'Open today':'Next '+DAY[new Date(x.d+'T12:00:00').getDay()]+', '+md(x.d)):'',x.dur].filter(Boolean).join(' \u00b7 '),(x.price?'<span class="s-xpr">'+esc(x.price)+'</span>':'')+'<span class="s-tg s-tg--ad">'+(/^viator:/.test(x.id||'')?'Viator':'Partner')+'</span><span class="s-vh"> (opens in a new tab)</span>',' target="_blank" rel="sponsored nofollow noopener" data-ke-skip data-no-rbo'+(x.lo>0?' data-lo="'+x.lo+'" data-cur="'+esc(x.cur||'USD')+'"':''),'s-xp')}
 var ex='';(j.ex||[]).forEach(function(x){ex+=xcard(x)});if(ex&&j.kind!=='train'&&j.kind!=='eve')ex+=opt('hub',i++,'/experiences'+(j.kind&&/^(santa|lights|show|market|crafts)$/.test(j.kind)?'#'+({santa:'santa',lights:'lights',show:'show',market:'types',crafts:'workshop'})[j.kind]:''),box('star'),'See every Christmas experience to book','Lights tours, Santa, sleigh rides, cruises and workshops','','','s-hub');
 var xt='';(j.xt||[]).forEach(function(x){xt+=xcard(x)});
 var pg='';(j.pg||[]).forEach(function(x){pg+=opt('page',i++,x.u,box(/^mailto:/.test(x.u)?'mail':'star'),mark(x.nm,q),x.m||'','','',x.top?'s-top':'')});
 var mu='';(j.mu||[]).forEach(function(x){mu+=opt('museum',i++,x.u,box('train'),mark(x.nm,q),[x.town,mi(x.mi),x.r?'Train rides':'',x.w].filter(Boolean).join(' \u00b7 '),'','','s-mu')});
 if(mu&&j.ma)mu=opt('museum_answer',i++,j.ma.u,box('star'),esc(j.ma.t),j.ma.a,'','','s-top s-ma')+mu;
 var gf='';if(!near&&GIFT_RX.test(q))gf=opt('gifts',i++,GIFTS,box('gift'),GIFTL,XM?'Gift ideas by age, picked by Rally':'Every kind of train gift, picked by Rally','','','s-top');
 total=i;
 var gp='',dl=XM?dleft():0;if(!gf&&(g||ev||tr||ex)&&dl>0&&j.kind!=='eve')gp='<div role="presentation">'+opt('gift_promo',i++,GIFTS,box('gift'),'Still need a gift?<span class="s-gx2"> Our picks for kids</span>','The best Christmas gifts for ages 1 to 10','<span class="s-tg s-tg--days">'+(dl===1?'1 day left':dl+' days left')+'</span>','','s-gpo')+'</div>';
 var G={g:group('g',j.place&&!near?(j.place.u?'':'City guides near '+esc(j.place.nm)):near?'City guides near you':'City guides',g),ev:group('ev',fl+(KIND[j.kind]||'Events')+fw+nr,ev),tr:group('tr','Christmas trains'+nr,tr),ch:group('ch','Christmas Eve services'+nr,ch),ex:group('ex',ic('star','s-hs')+'The Best Christmas Experiences to Book Now'+nr,ex,'','',' s-gx'),xt:group('xt',ic('train','s-hs')+(XM?'More Train Experiences to Book':'Train Experiences to Book')+nr,xt,'','',' s-gx s-gt')};
 G.pg=group('pg','On Rally',pg);G.mu=group('mu',j.mt?'Train museums':'Train museums'+nr,mu);
 if(XM&&j.kind==='eve'&&!ch)G.ch=group('ch','Christmas Eve services',opt('service',i++,'/christmas-eve-services-near-me',box('church'),'Find Christmas Eve services near you','Candlelight, children\u2019s and midnight services with times'));
 if(XM&&j.kind==='train'&&!tr)G.tr=group('tr','Christmas trains',opt('train',i++,'/christmas-train-rides',box('train'),'Find Christmas train rides near you','Santa trains, light trains and holiday rail rides'));
 if(gf)h+=group('gifts','Gift ideas',gf);
 // Dec 14 2026 (Matt: "make the mobile experience better"): the gift, hotel and decorations cards sit in one box. On a
 // computer they stack as before (gift, hotel, decorations); on a phone gift and decorations share a row and the hotel
 // card is one line where it fits, so results start about 100 px higher (an iPhone SE showed no event before)
 var pv=!gf&&gp?gp.replace('<div role="presentation">','<div class="s-pr-g" role="presentation">'):'',ph='',pd='';
 var hs=j.kind!=='eve'&&(g||ev||tr||ex)?stay(j):[],hn=j.geo&&j.geo.nm?String(j.geo.nm).split(',')[0]:'';
 if(hs.length){var hp='';hs.forEach(function(x){hp+=opt('hotel',i++,x.u,'',x.t+'<span class="s-vh"> hotels'+(hn?' near '+esc(hn):'')+'</span>',x.dt,'<span class="s-vh"> (opens in a new tab)</span>',' target="_blank" rel="sponsored nofollow noopener" data-ke-skip data-no-rbo data-stay="'+x.k+'"','s-hpo')});
  ph='<div class="s-hc s-pr-h" role="presentation"><span class="s-ib" aria-hidden="true">'+ic('bed')+'</span><span class="s-t" aria-hidden="true"><span class="s-on">Need a hotel<span class="s-gx2"> for the holidays</span>?</span><span class="s-om">Family hotels '+(hn?'near '+esc(hn):'nearby')+', dates filled in</span></span><span class="s-hp" role="presentation">'+hp+'</span></div>'}
 // Dec 14 2026 (Matt: "add a 4th thing under gifts, same style and have it say still need to decorate?"): the
 // decorations guide, in the gift banner's gold, under the hotel card; a decorations search shows it even with no results
 if(dl>0&&j.kind!=='eve'&&((g||ev||tr||ex)||DECOR_RX.test(q)))pd='<div class="s-pr-d" role="presentation">'+opt('decor',i++,DECOR,box('tree'),'Still need to decorate?<span class="s-gx2"> Our picks for your home</span>','Decorations for the tree, front door, mantel and table','','','s-gpo')+'</div>';
 // Dec 16 2026 (Matt: "add another button below hotels in search that says need a last minute flight for the holidays?"):
 // Kiwi.com through Travelpayouts (kiwi.tpk.lv), Dec 1 to Jan 1, wherever the hotel card could show
 var fn=new Date(),pf='',NT='<span class="s-vh"> (opens in a new tab)</span>',NA=' target="_blank" rel="sponsored nofollow noopener" data-ke-skip data-no-rbo';
 // Dec 16 2026 (Matt: "make it better"): flight and rental car share one row, like gift and decorations, so the promo
 // box is a row shorter and the first result comes up sooner
 if(XM&&j.kind!=='eve'&&(g||ev||tr||ex)&&(fn.getMonth()===11||(fn.getMonth()===0&&fn.getDate()<=1)))pf='<div class="s-pr-t" role="presentation">'+
  opt('flight',i++,FLY,box('plane'),'Need a <span class="s-gx2">last minute </span>flight?','Cheap flights home for the holidays',NT,NA,'s-gpo')+
  opt('car',i++,CAR,box('car'),'Need a rental car?','For your Christmas and New Year\u2019s trips',NT,NA,'s-gpo')+'</div>';
 if(pv||ph||pd||pf)h+='<div class="s-prw'+(pv&&pd?' s-pr2':'')+'" role="presentation">'+pv+ph+pf+pd+'</div>';
 (j.kind==='eve'?['ch','g','ev','ex','tr','xt','pg']:j.kind==='train'?['tr','g','ev','xt','ex','ch','pg']:j.place?['g','ev','ex','tr','xt','ch','pg']:['pg','g','ev','ex','tr','xt','ch']).reduce(function(o,k){if(k==='pg'&&!j.mt&&XM)o.push('mu');o.push(k);return o},j.mt||!XM?['mu']:[]).forEach(function(k){h+=G[k]});
 if(j.xm&&!XM)h='<p class="s-nt">That season is over for this year.'+(total?' Here are train museums and rides to visit now.':'')+'</p>'+h;
 else if(!total&&!near)h='<p class="s-nt">No quick matches for \u201c'+esc(q)+'\u201d. '+(XM?'Try a city, a ZIP code or a kind of event, or search every guide.':'Try a city, a ZIP code or the name of a museum or railroad.')+'</p>'+h;
 if(near&&!GEO&&navigator.geolocation)h+=group('loc','Not where you are?',opt('loc',i++,'#',box('locate'),'Use my precise location',j.where?'Results are near '+j.where+', from your approximate location':'Results are from your approximate location','',' data-ss-loc'));
 h+='<div role="presentation">'+opt('all',i++,HUB+'?q='+encodeURIComponent(near?'near me':q),box('search'),near?(XM?'See everything near you':'See every train museum near you'):(XM?'Search every guide for \u201c':'Search all 650 train museums for \u201c')+esc(q)+'\u201d','','','','s-all')+'</div>';
 list.innerHTML=(total&&!pageOnly(j)?leftLine():'')+h;index();if(!refilter&&lsEl)lsEl.scrollTop=0;if(!refilter&&total)setTimeout(pullFirst,0);
 if(!refilter)askArea(q,!total&&!near);
 clearTimeout(vt);var lq=qlabel||q;if(!refilter&&lq&&!logged[lq]){vt=setTimeout(function(){if((qlabel||LQ)!==lq||logged[lq])return;if(total)spend(pk,j);logged[lq]=1;shown++;lastView=lq;logS(total?'view':'zero',{results:total});if(sentQ!==lq){sentQ=lq;track('search',{search_term:lq.slice(0,80),source:'site_search',results:total})}},1400)}
 if(total&&!near&&FINE&&!refilter){var k0=0;while(opts[k0]&&/^(book|hub|gift_promo|hotel|decor|flight|car)$/.test(opts[k0].getAttribute('data-t')))k0++;if(opts[k0])setAct(k0,false)}
 if(refilter){say(EVf.length+' events shown');return}
 if(!total&&q)track('site_search_no_results',{search_term:q.slice(0,80)});
 say(total?plural(total,'result','results')+(pl?' near '+pl:'')+'.':'No quick matches. Press Enter to search every guide.')}
function setInert(on){if(on){inerted=[];[].forEach.call(d.body.children,function(el){if(el!==root&&!/^(SCRIPT|STYLE|LINK)$/.test(el.tagName)&&!el.hasAttribute('inert')){el.setAttribute('inert','');inerted.push(el)}})}else{inerted.forEach(function(el){el.removeAttribute('inert')});inerted=[]}}
function lock(on){var v=on?'hidden':'';d.documentElement.style.overflow=v;d.body.style.overflow=v}
function open(btn,h,tmp,pre){if(!root)build();preload();if(used().length>=FREE-1)memAsk();setTimeout(phStart,400);if(!root.hidden){input.focus();return}picked=false;opener=btn||d.activeElement;how=h||'';root.hidden=false;if(pre){input.value=pre+' ';clr.hidden=false}
 input.focus({preventScroll:true});if(tmp&&tmp.parentNode)tmp.parentNode.removeChild(tmp);
 setInert(true);lock(true);[].forEach.call(d.querySelectorAll('.rtt-ss-btn,[data-rtt-ss-open]'),function(b){b.setAttribute('aria-expanded','true')});
 if(input.value.trim().length>=2)onInput();else idle();if(pre)try{input.setSelectionRange(input.value.length,input.value.length)}catch(e){}track('site_search_open',{placement:how})}
function close(back){if(!root||root.hidden)return;phStop();moreHide();if(lastView&&!picked)logS('left');lastView='';picked=false;root.hidden=true;setInert(false);lock(false);busy(0);
 [].forEach.call(d.querySelectorAll('.rtt-ss-btn,[data-rtt-ss-open]'),function(b){b.setAttribute('aria-expanded','false')});
 if(ctl)try{ctl.abort()}catch(e){}if(back&&opener&&opener.focus)try{opener.focus()}catch(e){}}
w.addEventListener('pageshow',function(e){if(e.persisted&&root&&!root.hidden)close(false)});
w.RTTSS={open:open,close:close};
})();`;
export const SS_JS_PATH = "/rtt/ss." + fnv(SS_JS) + ".js";
export const SS_JS_PREFIX = "/rtt/ss.";

// the button and the loader, on every English page (about 1.6 KB compressed). Nothing else loads until a reader reaches for search.
export const SS_LOADER = `<style id="rtt-ss-css0">
.rtt-ss-btn{-webkit-appearance:none;appearance:none;display:inline-flex;align-items:center;gap:8px;min-height:40px;min-width:44px;padding:0 8px 0 12px;margin:0 8px 0 0;border:1px solid rgba(20,33,61,.16);border-radius:999px;background:#fff;color:#14213d;font-family:inherit;font-size:14px;font-weight:600;line-height:1;cursor:pointer;white-space:nowrap;transition:border-color .15s,box-shadow .15s}
.rtt-ss-btn:hover{border-color:rgba(20,33,61,.4);box-shadow:0 2px 10px rgba(20,33,61,.1)}
.rtt-ss-btn:focus-visible{outline:3px solid #1f3762;outline-offset:2px}
.rtt-ss-btn svg{width:18px;height:18px;flex:none}
.rtt-ss-btn__t{color:#55607a;font-weight:500;padding-right:18px}
.rtt-ss-btn kbd{font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;color:#55607a;border:1px solid #e1e5ec;border-bottom-width:2px;border-radius:6px;padding:3px 6px;background:#f6f8fb}
.rtt-ss-btn--m{padding:0;width:44px;height:44px;justify-content:center;margin:0 2px 0 0;border:0;background:transparent;color:inherit}.rtt-ss-btn--m svg{width:22px;height:22px}
.rtt-ss-btn--m:hover{box-shadow:none;background:rgba(20,33,61,.06)}.rtt-ss-btn--m .rtt-ss-btn__t,.rtt-ss-btn--m .rtt-ss-btn__s{display:none}
@media (max-width:1279px){.rtt-ss-btn--d .rtt-ss-btn__t{padding-right:4px}.rtt-ss-btn--d kbd{display:none}}
@media (max-width:1099px){.rtt-ss-btn--d{padding:0;width:40px;justify-content:center}.rtt-ss-btn--d .rtt-ss-btn__t{display:none}}
@media (prefers-reduced-motion:reduce){.rtt-ss-btn{transition:none}}
:is(.rtt-ss-btn,.hp-pill,.tf-pill,.rtt-find__q){position:relative;isolation:isolate}
:is(.rtt-ss-btn,.hp-pill,.tf-pill,.rtt-find__q)::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:linear-gradient(100deg,transparent 38%,rgba(255,206,92,.5) 47%,rgba(255,236,170,.8) 50%,rgba(255,206,92,.5) 53%,transparent 62%) no-repeat 130% 0/300% 100%;mix-blend-mode:multiply;animation:rtt-shim 7s ease-in-out 1.2s 5}
:is(.rtt-ss-btn,.hp-pill,.tf-pill,.rtt-find__q)::before{content:"";position:absolute;inset:-3px;border-radius:inherit;pointer-events:none;box-shadow:0 0 0 2px rgba(242,183,54,.6),0 0 18px 2px rgba(242,183,54,.4);opacity:0;animation:rtt-glow 7s ease-in-out 1.2s 5}
.rtt-ss-btn--m{background:rgba(20,33,61,.05)}:is(.rtt-ss-btn,.hp-pill,.tf-pill,.rtt-find__q):hover::after{animation:rtt-shim 5s ease-out 1}
.rtt-ss-seen :is(.rtt-ss-btn,.hp-pill,.tf-pill,.rtt-find__q)::before{animation:none}.rtt-ss-seen :is(.rtt-ss-btn,.hp-pill,.tf-pill,.rtt-find__q)::after{animation:rtt-shim 9s ease-in-out 2s 1}
.rtt-ty{white-space:nowrap;overflow:hidden;text-overflow:clip}.rtt-ty__x::after{content:"";display:inline-block;width:2px;height:1.1em;margin-left:2px;vertical-align:-.18em;background:#c98a00;animation:rtt-car 1s steps(1) infinite}@keyframes rtt-car{50%{opacity:0}}
@keyframes rtt-shim{0%{background-position:130% 0}20%,to{background-position:-30% 0}}@keyframes rtt-glow{0%,to{opacity:0}9%{opacity:1}24%{opacity:0}}
@media (prefers-reduced-motion:reduce){:is(.rtt-ss-btn,.hp-pill,.tf-pill,.rtt-find__q)::after,:is(.rtt-ss-btn,.hp-pill,.tf-pill,.rtt-find__q)::before{animation:none!important;opacity:0}}
</style><script id="rtt-ss0">(function(){var d=document,w=window;if(w.__rttSS)return;w.__rttSS=1;
var ICON='${ICON}';var st=0,cbs=[];
function seen(){d.documentElement.classList.add('rtt-ss-seen');try{localStorage.setItem('rtt_ss_seen','1')}catch(e){}}try{if(localStorage.getItem('rtt_ss_seen'))d.documentElement.classList.add('rtt-ss-seen')}catch(e){}
d.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.rtt-ss-btn,.hp-pill,.tf-pill,.rtt-find__q,[data-rtt-ss-open]')){seen();setTimeout(tyStop,0)}},true);
var TY=['Ready for some Christmas magic?','Try \\u201cSanta near me\\u201d','Try your city or ZIP code','Ready for some Christmas magic?','Try \\u201cSanta train\\u201d','Try \\u201cChristmas lights\\u201d'],TT=['Where will the train take you?','Try \\u201csteam train museum\\u201d','Try your city or ZIP code','Try \\u201cAmtrak with kids\\u201d'],tyT=null,tyO='',tyX=null,tyH=0;
function tyStop(){if(!tyT)return;clearTimeout(tyH);tyT.innerHTML=tyO;tyT.scrollLeft=0;tyT.classList.remove('rtt-ty');tyT.style.minWidth=tyT.style.maxWidth='';tyT=null}
function tyGo(){if(tyT||(w.matchMedia&&w.matchMedia('(prefers-reduced-motion:reduce)').matches))return;
['.rhx__qt','.hp-pill__t','.tf-pill__t','[data-rtt-ss-q=""] .rtt-find__t','.rtt-ss-btn--d .rtt-ss-btn__t'].some(function(q){var e=d.querySelector(q),r=e&&e.getBoundingClientRect();if(r&&r.width>60&&r.bottom>0&&r.top<innerHeight){tyT=e;return true}});
if(!tyT)return;var once=d.documentElement.classList.contains('rtt-ss-seen'),n=0,k=0,del=0,wd=tyT.offsetWidth;tyO=tyT.innerHTML;
if(tyT.closest('.rtt-ss-btn'))tyT.style.minWidth=tyT.style.maxWidth=wd+'px';tyT.classList.add('rtt-ty');tyT.innerHTML='<span class="rtt-ty__x"></span>';tyX=tyT.firstChild;
var L=tyT.closest('.rtt-ss-btn,.rhx__q')?TT:TY;(function step(){if(!tyT)return;var t=L[n%L.length],ms=55;if(d.hidden){tyH=setTimeout(step,500);return}
 if(!del){tyX.textContent=t.slice(0,++k);tyT.scrollLeft=1e4;if(k>=t.length){del=1;ms=2400;if(once){tyH=setTimeout(tyStop,ms);return}}else if(t.charAt(k-1)===' ')ms=90}
 else{tyX.textContent=t.slice(0,--k);tyT.scrollLeft=1e4;ms=22;if(k<=0){del=0;n++;ms=450}}
 tyH=setTimeout(step,ms)})()}
if(d.readyState==='complete')setTimeout(tyGo,900);else w.addEventListener('load',function(){setTimeout(tyGo,900)});
function load(cb){if(!w.__rttPreP&&w.fetch)w.__rttPreP=fetch('${SS_PATH}?q=&near=1',{credentials:'omit'}).then(function(r){return r.ok?r.json():null}).catch(function(){return null});if(w.RTTSS){cb&&cb();return}cb&&cbs.push(cb);if(st)return;st=1;var s=d.createElement('script');s.src='${SS_JS_PATH}';s.async=true;s.onload=function(){var c=cbs;cbs=[];c.forEach(function(f){try{f()}catch(e){}})};s.onerror=function(){st=0;var c=cbs;cbs=[];if(c.length)location.href='/christmas-events-for-kids'};d.head.appendChild(s)}
function open(btn,how,pre){tyStop();var tmp=null;if(!w.RTTSS){tmp=d.createElement('input');tmp.setAttribute('aria-hidden','true');tmp.setAttribute('tabindex','-1');tmp.style.cssText='position:fixed;top:0;left:0;opacity:0;height:1px;width:1px;font-size:16px';d.body.appendChild(tmp);try{tmp.focus()}catch(e){}}
load(function(){w.RTTSS.open(btn,how,tmp,pre)})}
function mk(m){var b=d.createElement('button');b.type='button';b.className='rtt-ss-btn '+(m?'rtt-ss-btn--m':'rtt-ss-btn--d');b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-expanded','false');b.setAttribute('aria-label','Search trains, museums, events and cities');b.innerHTML=ICON+(m?'<span class="rtt-ss-btn__t">Search trains, events, cities</span><span class="rtt-ss-btn__s">Search</span>':'<span class="rtt-ss-btn__t" data-short="Search">Search trains, museums and cities</span><kbd class="rtt-ss-btn__k" aria-hidden="true">/</kbd>');
b.addEventListener('click',function(){open(b,m?'header_mobile':'header_desktop')});['pointerenter','focus','touchstart'].forEach(function(e){b.addEventListener(e,function(){load()},{passive:true,once:true})});return b}
function place(){var n=0;d.documentElement.classList.add('rtt-ss-on');[].forEach.call(d.querySelectorAll('.header-display-desktop .header-actions--right'),function(r){if(!r.querySelector('.rtt-ss-btn')){r.insertBefore(mk(0),r.firstChild);n++}});
[].forEach.call(d.querySelectorAll('.header-display-mobile .header-burger'),function(b){var p=b.parentNode;if(p&&!p.querySelector('.rtt-ss-btn--m')){p.insertBefore(mk(1),b);n++}});return n}
if(!place())d.addEventListener('DOMContentLoaded',place);
/* Dec 14 2026 (Matt: "improve mobile friendliness and speed"): the sheet is fetched ahead (prefetch, low priority, cached a
   year) 2.5 s after the page has loaded and gone idle, unless the reader saves data or is on 2G; a tap then opens it
   without waiting for the network. The first reach also starts the near-you answer, so it arrives with the sheet. */
w.addEventListener('load',function(){setTimeout(function(){(w.requestIdleCallback||function(f){f()})(function(){var c=navigator.connection;if(c&&(c.saveData||/2g/.test(c.effectiveType||'')))return;var l=d.createElement('link');l.rel='prefetch';l.as='script';l.href='${SS_JS_PATH}';d.head.appendChild(l)})},2500)});
d.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-rtt-ss-open]');if(!t||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;e.preventDefault();open(t,t.getAttribute('data-rtt-ss-how')||'in_page',t.getAttribute('data-rtt-ss-q')||'')});
d.addEventListener('keydown',function(e){var t=e.target;if(e.key===' '&&t&&t.hasAttribute&&t.hasAttribute('data-rtt-ss-open')){e.preventDefault();t.click()}});
['pointerover','focusin','touchstart'].forEach(function(n){d.addEventListener(n,function(e){if(e.target.closest&&e.target.closest('[data-rtt-ss-open]'))load()},{passive:true})});
d.addEventListener('keydown',function(e){var t=e.target,tag=t&&t.tagName;if(e.defaultPrevented||(t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(tag))))return;if((e.key==='/'&&!e.metaKey&&!e.ctrlKey&&!e.altKey)||((e.metaKey||e.ctrlKey)&&(e.key==='k'||e.key==='K'))){e.preventDefault();open(d.querySelector('.rtt-ss-btn'),'shortcut')}})})();</script>`;

export function ssInject(html, path) {
  if (!html || html.includes('id="rtt-ss0"') || !html.includes("header-display")) return html;
  const p = (path || "/").replace(/\/+$/, "") || "/";
  // Dec 9 2026 (Matt, a screenshot of the events hub beside the trains hub: "the main navigation is wrong on the main
  // christmas events page it should look like the christmas trains page where there is search and it is centered"): the
  // events hub was left out because it has its own finder, which left it with the old one-row header (no search, the
  // Christmas Live button pushed off the edge). It gets the header search like every other English page.
  if (/^\/(config|cart|checkout|commerce|account|s|api|static|__rtt|rtt)(\/|$)/.test(p)) return html;
  if (NOT_EN.test(p) || /^\/(weihnachten|noel|navidad|natale|natal|kerst|jul|ziemassvetki|boze|vanoce|karacsony|joulu)[a-z-]*(\/|$)/.test(p)) return html;   // other-language pages, whatever their lang tag says yet
  if (/<html[^>]*\blang="(?!en)[a-z]/i.test(html.slice(0, 3000))) return html;   // English pages only
  const b = html.lastIndexOf("</body>");
  if (b < 0) return html;
  // Dec 7 2026: no layout shift. The search buttons used to be added by the loader script at the end of the page, so a phone
  // drew the plain header first and then grew it by a whole row (52px to 120px) while the page was on screen, and Squarespace
  // pushed the page down. Now the buttons are in the header HTML, their styles are in <head>, and <html> carries rtt-ss-on
  // from the first byte. The loader still runs: it finds the buttons and leaves them (place() only adds missing ones); their
  // clicks go through its delegated [data-rtt-ss-open] handler.
  const st = SS_LOADER.indexOf("</style>") + 8, css = SS_LOADER.slice(0, st), rest = SS_LOADER.slice(st);
  let out = html.slice(0, b) + rest + html.slice(b);
  out = ssButtons(out);
  out = htmlClass(out, "rtt-ss-on");
  const h = out.indexOf("</head>");
  return h > -1 ? out.slice(0, h) + css + out.slice(h) : css + out;
}
// a class on the <html> tag, added once
export function htmlClass(html, cls) {
  return html.replace(/<html\b([^>]*)>/i, (m, a) => {
    const c = /\sclass="([^"]*)"/i.exec(a);
    if (c) return (" " + c[1] + " ").includes(" " + cls + " ") ? m : m.replace(c[0], ' class="' + (c[1] + " " + cls).trim() + '"');
    return "<html" + a.replace(/\s+$/, "") + ' class="' + cls + '">';
  });
}
const ssBtn = (m) => '<button type="button" class="rtt-ss-btn ' + (m ? "rtt-ss-btn--m" : "rtt-ss-btn--d") + '" aria-haspopup="dialog" aria-expanded="false" aria-label="Search trains, museums, events and cities" data-rtt-ss-open data-rtt-ss-how="' + (m ? "header_mobile" : "header_desktop") + '">' + ICON + (m ? '<span class="rtt-ss-btn__t">Search trains, events, cities</span><span class="rtt-ss-btn__s">Search</span>' : '<span class="rtt-ss-btn__t" data-short="Search">Search trains, museums and cities</span><kbd class="rtt-ss-btn__k" aria-hidden="true">/</kbd>') + "</button>";
// the same two buttons the loader's place() makes, in the same places: first thing in the desktop header's right-hand
// actions, and just before the phone header's menu button. Only inside the <header>, once each.
export function ssButtons(html) {
  const hs = html.search(/<header\b[^>]*\bid="header"/), he = hs > -1 ? html.indexOf("</header>", hs) : -1;
  if (hs < 0 || he < 0) return html;
  let hd = html.slice(hs, he);
  if (hd.includes("rtt-ss-btn")) return html;   // the header already has them (the loader script elsewhere names them too)
  const di = hd.indexOf('class="header-display-desktop"'), mi = hd.indexOf('class="header-display-mobile"');
  if (mi > -1) {
    const bm = /<div class="header-burger[\s"]/.exec(hd.slice(mi));
    if (bm) { const at = mi + bm.index; hd = hd.slice(0, at) + ssBtn(1) + hd.slice(at); }
  }
  if (di > -1) {
    const end = hd.indexOf('class="header-display-mobile"') > di ? hd.indexOf('class="header-display-mobile"') : hd.length;
    const am = /<div class="header-actions header-actions--right"[^>]*>/.exec(hd.slice(di, end));
    if (am) { const at = di + am.index + am[0].length; hd = hd.slice(0, at) + ssBtn(0) + hd.slice(at); }
  }
  return html.slice(0, hs) + hd + html.slice(he);
}
