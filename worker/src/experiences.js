// src/experiences.js
// The /experiences hub: Christmas experiences (lights tours, Santa, sleigh rides, cruises,
// workshops, shows, walking tours) from OFFERS_DB, rendered at the edge into the site shell.
//
// Rules this page follows (see the hub plan):
//  - Christmas trains never appear here. Anything tagged "train" stays in /christmas-train-rides.
//  - "nonxmas" listings never appear here.
//  - Only listings with our own blurb, a price and an open date are printed into the HTML.
//    Everything else is reachable through site search and the Near me box (client side, not indexed).
//  - Counts and prices are computed from live data at build time; the page says when it was updated.
//  - One indexed URL: /experiences. Any query string is noindex, follow. /experiences.md is the twin for AI agents.
//
// Wired in src/index.js serve(), before the redirect tables. Sitemap: newPagesSitemap() in index.js lists /experiences
// while EXP_INDEXABLE is true.

import { PICK_BY_ID } from "./experience-picks.js";
import { BK_TRACK } from "./bktrack.js";
import { stripAds } from "./topstrip.js";
export const EXP_PATH = "/experiences";
// Dec 10 2026: demo behind noindex; Matt reviewed it through the day and asked to "improve the seo of this page", so
// it is indexable now. Query strings stay noindex, follow; /experiences.md stays noindex (a plain-text copy).
export const EXP_INDEXABLE = true;
export const EXP_NEAR = EXP_PATH + "/near.json";
export const EXP_PATHS = new Set([EXP_PATH, EXP_PATH + "/", EXP_PATH + ".md", EXP_NEAR]);
const SITE = "https://www.rallytakesthetrain.com";
const BOOK = "/__rtt/book/";
const REQ = "/rtt/search-request";
const BOOK_URL = "https://www.amazon.com/Rally-Takes-Train-Kelsey-Lizee/dp/B0BLJG8VKL";
const VERSION = "exp2";
// Ads (Dec 10 2026, Matt): Viator banners by the search and in the side rails, and an AdSense unit inside each
// section, added only when a reader opens it.
const VIATOR_PID = "P00336553";
const VIATOR_JS = "https://partners.vtrcdn.com/static/scripts/banners/banners.js";
const vbanner = (w, h, sel) => `<div data-id="viator-banner" data-partner-id="${VIATOR_PID}" data-url="https://www.viator.com/" data-banner-width="${w}" data-banner-height="${h}" data-banner-language="en" data-banner-selection="${sel}"></div>`;
const AS_CLIENT = "ca-pub-9969492367151468", AS_SLOT = "8923300643", AS_LAYOUT = "-hh+z+68-1u-8p";
const FRESH_H = { viator: 30 };
const FRESH_DEFAULT = 14;
const SLEIGH_RE = /sleigh|hay ?ride|wagon|carriage|horse|reindeer|pony|clydesdale/i;
const MIN_PRICE_SAMPLE = 8; // show a typical US price only when at least this many US prices back it
const MIN_SECTION = 3; // a section is printed only with at least this many qualifying cards
const PER_SECTION = 6;
const PICKS = 8;
const MIN_TOTAL = 200; // below this the data is probably broken, not the season

// Sections, in the order a listing is claimed (each listing is printed once on the page).
// page: set to the type page's path once it is live with 20+ qualifying cards; until then tiles link to the section.
export const EXP_SECTIONS = [
  { key: "santa", label: "Meet Santa", h2: "Santa experiences and breakfast with Santa", short: "Santa", group: "xmas", q: "santa", page: "",
    match: (k) => k.has("santa"), intro: "Breakfast with Santa, Santa on a boat, Santa at the farm: visits you book ahead, so there is no line." },
  { key: "sleigh", label: "Sleigh rides, reindeer and Christmas farms", short: "Sleigh and reindeer", group: "xmas", q: "sleigh", page: "",
    match: (k, o) => k.has("animals") || (k.has("ride") && SLEIGH_RE.test((o && o.name) || "")), intro: "Horse-drawn sleighs, wagon rides through the lights and farms where kids can meet the reindeer." },
  { key: "cruise", label: "Christmas lights cruises and holiday boat rides", short: "Holiday cruise", group: "year", q: "boat", page: "",
    match: (k) => k.has("water"), intro: "Boat parades, lights cruises and harbor rides with cocoa. The Christmas version of a year-round favorite." },
  { key: "workshop", label: "Gingerbread, wreath and ornament workshops", h2: "Gingerbread house, wreath and ornament workshops", short: "Workshop", group: "year", q: "gingerbread", page: "",
    match: (k) => k.has("craft"), intro: "Make something to take home: gingerbread houses, wreaths, ornaments and cookies." },
  { key: "show", label: "Christmas shows and elf experiences", h2: "Christmas shows for kids and elf experiences", short: "Show", group: "year", q: "show", page: "",
    match: (k) => k.has("show"), intro: "Elf academies, holiday shows and interactive experiences, mostly indoors." },
  { key: "lights", label: "Christmas lights tours", short: "Lights tour", group: "xmas", q: "lights", page: "",
    match: (k) => k.has("lights"), intro: "Trolleys, buses, carriages and walking routes through the best Christmas lights in town." },
  { key: "walk", label: "Holiday walking and history tours", short: "Walking tour", group: "year", q: "walking tour", page: "",
    match: (k) => k.has("walk") || k.has("history"), intro: "Guided walks through decorated old towns, holiday history and festive neighborhoods." },
  { key: "market", label: "Christmas market tours", short: "Market tour", group: "xmas", q: "christmas market", page: "",
    match: (k) => k.has("market"), intro: "Guided visits to the Christmas markets, mostly in Europe." },
];

const CC = { US: "the US", GB: "the UK", CA: "Canada", FI: "Finland", DE: "Germany", FR: "France", ES: "Spain", IT: "Italy", AU: "Australia", AT: "Austria", PT: "Portugal", IE: "Ireland", NO: "Norway", BE: "Belgium", CH: "Switzerland", PL: "Poland", NZ: "New Zealand", SE: "Sweden", MX: "Mexico", NL: "the Netherlands", HU: "Hungary", DK: "Denmark", CZ: "the Czech Republic", IS: "Iceland" };
const STATES = { AL: "Alabama", AK: "Alaska", AZ: "Arizona", AR: "Arkansas", CA: "California", CO: "Colorado", CT: "Connecticut", DE: "Delaware", DC: "Washington, DC", FL: "Florida", GA: "Georgia", HI: "Hawaii", ID: "Idaho", IL: "Illinois", IN: "Indiana", IA: "Iowa", KS: "Kansas", KY: "Kentucky", LA: "Louisiana", ME: "Maine", MD: "Maryland", MA: "Massachusetts", MI: "Michigan", MN: "Minnesota", MS: "Mississippi", MO: "Missouri", MT: "Montana", NE: "Nebraska", NV: "Nevada", NH: "New Hampshire", NJ: "New Jersey", NM: "New Mexico", NY: "New York", NC: "North Carolina", ND: "North Dakota", OH: "Ohio", OK: "Oklahoma", OR: "Oregon", PA: "Pennsylvania", RI: "Rhode Island", SC: "South Carolina", SD: "South Dakota", TN: "Tennessee", TX: "Texas", UT: "Utah", VT: "Vermont", VA: "Virginia", WA: "Washington", WV: "West Virginia", WI: "Wisconsin", WY: "Wyoming" };
const CCN = { GB: "United Kingdom", CA: "Canada", FI: "Finland", DE: "Germany", FR: "France", ES: "Spain", IT: "Italy", AU: "Australia", AT: "Austria", PT: "Portugal", IE: "Ireland", NO: "Norway", BE: "Belgium", CH: "Switzerland", PL: "Poland", NZ: "New Zealand", SE: "Sweden", MX: "Mexico", NL: "Netherlands", HU: "Hungary", DK: "Denmark", CZ: "Czech Republic", IS: "Iceland", CO: "Colombia", GR: "Greece", SK: "Slovakia", HR: "Croatia", EE: "Estonia", SI: "Slovenia", RO: "Romania", LV: "Latvia", CY: "Cyprus", JP: "Japan" };
const kmBetween = (a, b, c, d) => { const r = Math.PI / 180, x = (d - b) * r * Math.cos((a + c) / 2 * r), y = (c - a) * r; return Math.sqrt(x * x + y * y) * 6371; };
const CUR = { USD: "$", CAD: "CA$", AUD: "A$", NZD: "NZ$", GBP: "£", EUR: "€" };

// ---------- helpers ----------
const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const fmtN = (n) => Number(n || 0).toLocaleString("en-US");
const words = (s) => new Set(String(s || "").split(/\s+/).filter(Boolean));
function localDay(tz, now) {
  try { return new Intl.DateTimeFormat("en-CA", { timeZone: tz || "UTC", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(now)); }
  catch (e) { return new Date(now).toISOString().slice(0, 10); }
}
function addDays(d, n) { const t = new Date(d + "T12:00:00Z"); t.setUTCDate(t.getUTCDate() + n); return t.toISOString().slice(0, 10); }
function dayIndex(base, d) { return Math.round((Date.parse(d + "T12:00:00Z") - Date.parse(base + "T12:00:00Z")) / 864e5); }
function openDates(base, mask, from, to) {
  const out = [];
  if (!base || !mask) return out;
  for (let i = Math.max(0, dayIndex(base, from)); i < mask.length; i++) {
    const d = addDays(base, i);
    if (to && d > to) break;
    if (mask[i] === "1") out.push(d);
  }
  return out;
}
const shortDate = (d) => new Date(d + "T12:00:00Z").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" });
const longDate = (d) => new Date(d + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
function median(xs) { if (!xs.length) return null; const s = [...xs].sort((a, b) => a - b), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; }
const money = (n, cur) => (CUR[cur] || (cur ? cur + " " : "$")) + (n >= 100 ? Math.round(n) : Math.round(n));
const plural = (n, one, many) => `${fmtN(n)} ${n === 1 ? one : many || one + "s"}`;
// Dec 10 2026 (PageSpeed: "Improve image delivery, 1,312 KiB"): Filestack serves each card photo cropped to 16:9 in WebP
// at quality 70 (about a third of the JPEG), in three widths for srcset. Viator photos are already 480px.
const fsUrl = (img, w) => `https://cdn.filestackcontent.com/resize=width:${w},height:${Math.round(w * 9 / 16)},fit:crop/output=format:webp,quality:70/${img}`;
const image = (img) => !img ? "" : /^https:\/\//.test(img) ? img : fsUrl(img, 640);
const srcset = (img) => !img || /^https:\/\//.test(img) ? "" : [400, 640, 880].map((w) => `${fsUrl(img, w)} ${w}w`).join(", ");
const SIZES = "(max-width: 640px) 92vw, (max-width: 1100px) 46vw, 360px";
// rough USD value of a listing's lowest price, for the price chips (rates as of Dec 2026, rounded; unknown currency: none)
const USD_RATE = { USD: 1, EUR: 1.08, GBP: 1.27, CAD: 0.72, AUD: 0.66, NZD: 0.6, CHF: 1.13, SEK: 0.095, NOK: 0.092, DKK: 0.145, PLN: 0.25, CZK: 0.044, HUF: 0.0028, ISK: 0.0072, MXN: 0.05, JPY: 0.0066 };
export function usdLow(o) { const r = USD_RATE[String(o.currency || "USD").toUpperCase()]; if (o.free || o.price_low === 0) return 0; return r && o.price_low > 0 ? Math.round(o.price_low * r) : null; }
function titleCase(slug) {
  const small = new Set(["of", "the", "and", "on", "in", "de", "la", "le"]);
  return String(slug).split("-").map((w, i) => i && small.has(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}
const NAMES = { lisboa: "Lisbon", bruxelles: "Brussels", medellin: "Medellín", munchen: "Munich", koln: "Cologne", wien: "Vienna", praha: "Prague", roma: "Rome", firenze: "Florence", sevilla: "Seville" };
const AMBIG = new Set(["athens", "arlington", "birmingham", "cambridge", "paris", "portland", "springfield", "richmond", "columbus", "jackson", "aurora", "rochester", "kingston", "london", "manchester", "hamilton", "dublin", "berlin", "naples", "florence", "toledo", "lancaster", "york"]);
export function guideName(path, fallback) {
  const p = String(path || "");
  let m = p.match(/^\/([a-z-]+)-events\/([a-z0-9-]+)\/best-christmas-activities$/);
  if (m) {
    const country = /^(united-kingdom|france|germany|italy|spain|portugal|ireland|canada|australia|mexico|british-columbia|ontario|quebec|alberta)$/.test(m[1]);
    return AMBIG.has(m[2]) && !country ? `${titleCase(m[2])}, ${titleCase(m[1])}` : NAMES[m[2]] || titleCase(m[2]);
  }
  m = p.match(/\/christmas-in-([a-z0-9-]+)-with-kids$/);
  if (m) return titleCase(m[1]);
  m = p.match(/\/(?:navidad-con-ninos|natal-com-criancas|noel-avec-les-enfants|weihnachten-mit-kindern|kerst-met-kinderen|natale-con-i-bambini)-([a-z0-9-]+)$/);
  if (m) return NAMES[m[1]] || titleCase(m[1]);
  m = p.match(/\/christmas-events\/([a-z0-9-]+)-([a-z]{2})$/);
  if (m) return NAMES[m[1]] || (AMBIG.has(m[1]) ? `${titleCase(m[1])}, ${m[2].toUpperCase()}` : titleCase(m[1]));
  return String(fallback || "").replace(/^Near /, "");
}
export function season(now) {
  const d = localDay("America/Los_Angeles", now), y = +d.slice(0, 4), md = d.slice(5);
  const on = md >= "11-01" && md <= "12-25";
  return { on, year: on ? y : md > "12-25" ? y + 1 : y, today: d };
}

// ---------- when and who (filters) ----------
// w: this weekend (the coming Sat/Sun, or today if it is one), x: before Christmas (to Dec 24),
// c: Christmas week (Dec 24 to 31), a: after Christmas (Dec 26 on). From the listing's own open dates, in its time zone.
// Our price text, else "From" the lowest price the partner returned (Viator listings have no price text).
export function priceText(o) {
  const t = String(o.price_text || "").trim();
  if (t) return t;
  if (!(o.price_low > 0)) return "";
  const n = o.price_low, cur = o.currency || "USD", sym = { USD: "$", CAD: "CA$", AUD: "A$", NZD: "NZ$", GBP: "£", EUR: "€" }[cur];
  const amt = (n % 1 ? n.toFixed(2) : String(n)).replace(/\.00$/, "");
  return `From ${sym ? sym + amt : amt + " " + cur}${o.basis === "group" ? " for your group" : " a person"}`;
}
export function whenFlags(today, dates) {
  const dow = new Date(today + "T12:00:00Z").getUTCDay(), y = today.slice(0, 4);
  const sat = dow === 0 ? addDays(today, -1) : addDays(today, (6 - dow + 7) % 7), sun = addDays(sat, 1);
  const f = new Set();
  for (const d of dates) {
    if (d === sat || d === sun) f.add("w");
    if (d.slice(5) <= "12-24" && d.slice(0, 4) === y) f.add("x");
    if (d >= `${y}-12-24` && d <= `${y}-12-31`) f.add("c");
    if (d >= `${y}-12-26` || d.slice(0, 4) > y) f.add("a");
  }
  return [...f].join(" ");
}
// little: toddlers welcome (all ages, 0 to 3, "2 and under free"). family: kids allowed (12 and under).
// date: adults only, 12 and up, or an evening out for two (dinner, wine, cocktails, sunset, private boat).
export function audience(r, k) {
  const a = String(r.ages || "").toLowerCase(), p = String(r.price_text || "").toLowerCase(), n = String(r.name || "").toLowerCase();
  const m = a.match(/(\d{1,2})\s*(?:\+|and up|or older|years? and up)|ages?\s*(\d{1,2})/);
  const min = /all ages|any age/.test(a + " " + p) ? 0 : m ? +(m[1] || m[2]) : null;
  const adults = /21\+|18\+|adults? only|over 21|ages? 21|ages? 18/.test(a + " " + n + " " + p);
  const kids = /kid|child|youth|under free|and under|infant|lap bab/.test(p) || (min != null && min <= 12);
  const out = new Set(), teen = min != null && min > 12;
  if (!adults && !teen && (min === 0 || (min != null && min <= 3) || /and under free|2 and under|lap bab|infant/.test(p) || k.has("santa"))) out.add("little");
  if (!adults && !teen && (kids || k.has("santa") || k.has("animals") || k.has("craft"))) out.add("family");
  if (adults || (min != null && min >= 12) || /dinner|wine|cocktail|brew|bites & drinks|date night|sunset|romantic/.test(n) || (r.basis === "group" && k.has("water"))) out.add("date");
  return [...out].join(" ");
}

// ---------- data ----------
const SQL_OFFERS = `SELECT o.id, o.provider, o.name, o.operator, o.place, o.cc, o.region, o.lat, o.lng, o.tz, o.city_path, o.kinds, o.ages, o.duration, o.basis,
  o.price_text, o.currency, o.blurb, o.image, o.cta, o.tier, a.base, a.mask, a.open_days, a.price_low, a.price_high, a.checked_at, a.fails,
  p.status AS pstatus, p.fails AS pfails
  FROM offers o JOIN offer_avail a ON a.offer_id = o.id JOIN providers p ON p.id = o.provider
  WHERE o.status = 'live' AND (' ' || o.kinds || ' ') NOT LIKE '% nonxmas %'`;
const SQL_CLICKS = `SELECT offer_id, SUM(n) AS n FROM offer_clicks WHERE day >= ?1 AND page NOT LIKE '%:bot' GROUP BY offer_id`;

export async function expData(db, now = Date.now()) {
  const since = new Date(now - 14 * 864e5).toISOString().slice(0, 10);
  const [o, c] = await Promise.all([db.prepare(SQL_OFFERS).all(), db.prepare(SQL_CLICKS).bind(since).all()]);
  return shape(o.results || [], c.results || [], now);
}

export function shape(rows, clickRows, now = Date.now()) {
  const clicks = new Map(clickRows.map((r) => [r.offer_id, r.n || 0]));
  const xmas = season(now);
  const all = [];
  let trains = 0;
  for (const r of rows) {
    const k = words(r.kinds);
    if (k.has("nonxmas")) continue;
    if (k.has("train")) { trains++; continue; }
    if (r.pstatus === "paused" || (r.pfails || 0) >= 6 || (r.fails || 0) >= 3) continue;
    if (!r.checked_at || Date.parse(r.checked_at) < now - (FRESH_H[r.provider] || FRESH_DEFAULT) * 36e5) continue;
    const today = localDay(r.tz, now), dates = openDates(r.base, r.mask, today);
    if (!dates.length) continue;
    const xmasEve = `${today.slice(0, 4)}-12-24`;
    const sec = EXP_SECTIONS.find((s) => s.match(k, r));
    const when = whenFlags(today, dates);
    all.push({
      ...r, k, sec: sec ? sec.key : "", dates, next: dates[0], when, aud: audience(r, k), left: dates.length,
      beforeXmas: xmas.on && dates.some((d) => d <= xmasEve),
      clicks: clicks.get(r.id) || 0,
      ok: String(r.blurb || "").trim().length > 40 && !!priceText(r),
    });
  }
  return { all, trains, at: new Date(now).toISOString(), season: xmas };
}

// Everything the page prints, computed once.
export function expModel(D) {
  const all = D.all;
  const ccs = new Map();
  for (const o of all) ccs.set(o.cc, (ccs.get(o.cc) || 0) + 1);
  const usd = (xs) => xs.filter((o) => o.currency === "USD" && o.basis === "person" && o.price_low > 0).map((o) => o.price_low);
  const stat = (xs) => {
    const c = new Set(xs.map((o) => o.cc));
    const us = usd(xs), usShare = xs.length ? xs.filter((o) => o.cc === "US").length / xs.length : 0;
    const p = us.length >= MIN_PRICE_SAMPLE && usShare >= 0.4 ? median(us) : null;
    return { n: xs.length, countries: c.size, usMedian: p == null ? null : Math.round(p) };
  };
  const total = stat(all);
  total.fh = all.filter((o) => o.provider === "fareharbor").length;
  total.beforeXmas = all.filter((o) => o.beforeXmas).length;
  // Qualifying cards: our blurb + price + open date. FareHarbor first, then real clicks, then soonest date.
  const rank = (a, b) => (b.provider === "fareharbor") - (a.provider === "fareharbor") || b.clicks - a.clicks || String(a.next).localeCompare(String(b.next)) || a.name.localeCompare(b.name);
  const ok = all.filter((o) => o.ok).sort(rank);
  // Picks: spread across sections, at most 2 from one section and 1 from one operator.
  const picks = [], perSec = new Map(), ops = new Set();
  // Hand-picked first (src/experience-picks.js), in their order, while bookable; then the usual ranking fills the rest
  const hand = ok.filter((o) => PICK_BY_ID.has(o.id)).sort((a, b) => PICK_BY_ID.get(a.id).order - PICK_BY_ID.get(b.id).order);
  for (const o of [...hand, ...ok.filter((o) => !PICK_BY_ID.has(o.id))]) {
    if (picks.length >= PICKS) break;
    const s = o.sec || "-", op = o.operator || o.id;
    if (picks.includes(o) || ops.has(op) || (!PICK_BY_ID.has(o.id) && (perSec.get(s) || 0) >= 2)) continue;
    // Dec 10 2026 (Matt: "is there anything in our picks that isn't kid friendly?"): picks are for families first, so
    // nothing the listing marks teens or adults only (it can still show in its own section and under Date night)
    if (/\bdate\b/.test(o.aud) && !/\b(family|little)\b/.test(o.aud)) continue;
    picks.push(o); perSec.set(s, (perSec.get(s) || 0) + 1); ops.add(op);
  }
  const used = new Set(picks.map((o) => o.id));
  const sections = EXP_SECTIONS.map((s) => {
    const mine = all.filter((o) => s.match(o.k, o));
    const cards = ok.filter((o) => o.sec === s.key && !used.has(o.id)).slice(0, PER_SECTION);
    cards.forEach((o) => used.add(o.id));
    const st = stat(mine);
    return { ...s, ...st, cards, printed: cards.length >= MIN_SECTION };
  });
  // Give an experience: dates after Christmas, and not something that only makes sense at Christmas.
  // Something to enjoy in the new year: open dates from Jan 5 on, and nothing Christmas-only by kind or by name.
  const giftable = (o) => o.dates.some((d) => d.slice(5) >= "01-05" && d.slice(5) < "11-01") && !o.k.has("santa") && !o.k.has("lights") && !o.k.has("market") && !o.k.has("eve")
    && !/christmas|xmas|santa|noel|navidad|weihnacht|\belf\b|grinch|advent|nativity/i.test(o.name);
  const gifts = [], gops = new Set();
  for (const o of ok) { if (used.has(o.id) || !giftable(o)) continue; const op = o.operator || o.id; if (gops.has(op)) continue; gops.add(op); gifts.push(o); if (gifts.length >= PER_SECTION) break; }
  gifts.forEach((o) => used.add(o.id));
  const giftN = all.filter(giftable).length;
  const guides = new Map();
  for (const o of all) {
    if (!o.city_path) continue;
    const g = guides.get(o.city_path) || { path: o.city_path, n: 0, places: new Map(), cc: o.cc, region: o.region, lat: 0, lng: 0, ll: 0 };
    g.n++; g.places.set(o.place, (g.places.get(o.place) || 0) + 1);
    if (o.lat != null && o.lng != null) { g.lat += o.lat; g.lng += o.lng; g.ll++; }
    guides.set(o.city_path, g);
  }
  const allGuides = [...guides.values()].map((g) => {
    const top = [...g.places.entries()].sort((a, b) => b[1] - a[1])[0];
    return { path: g.path, n: g.n, name: guideName(g.path, top && top[0]), cc: g.cc, region: g.region, lat: g.ll ? g.lat / g.ll : null, lng: g.ll ? g.lng / g.ll : null };
  }).filter((g) => g.name).sort((a, b) => b.n - a.n);
  const places = allGuides.slice(0, 24);
  const guideByPath = new Map(allGuides.map((g) => [g.path, g]));
  // Every guide with 3 or more experiences, grouped: US by state, everywhere else by country.
  const groups = new Map();
  for (const g of allGuides.filter((x) => x.n >= 3)) {
    const key = g.cc === "US" ? "US-" + (g.region || "") : g.cc;
    const label = g.cc === "US" ? STATES[g.region] || g.region || "United States" : CCN[g.cc] || g.cc;
    const grp = groups.get(key) || { key, label, us: g.cc === "US", n: 0, guides: [] };
    grp.n += g.n; grp.guides.push(g); groups.set(key, grp);
  }
  const directory = [...groups.values()].sort((a, b) => (b.us - a.us) || b.n - a.n);
  for (const s of sections) {
    const by = new Map();
    for (const o of all) if (o.city_path && s.match(o.k, o)) by.set(o.city_path, (by.get(o.city_path) || 0) + 1);
    s.cities = [...by.entries()].filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([p, n]) => ({ path: p, n, name: (guideByPath.get(p) || {}).name || guideName(p) })).filter((c) => c.name);
  }
  const countries = [...ccs.entries()].sort((a, b) => b[1] - a[1]);
  return { total, sections, picks, gifts, giftN, places, directory, allGuides, guideByPath, countries, season: D.season, at: D.at, trains: D.trains, all };
}

// ---------- HTML ----------
const CSS = `@import url("https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=Nunito:wght@400;600;700;800;900&display=optional");
/* Dec 10 2026 (PageSpeed: layout shift from web fonts on the hero): fonts load "optional" (used if ready in time, else the
   matched fallback for that visit, so nothing jumps), and the fallbacks are sized to match Nunito and Fraunces. */
@font-face{font-family:"Nunito RX";src:local("Arial"),local("ArialMT"),local("Helvetica");size-adjust:101.8%;ascent-override:99%;descent-override:34.6%;line-gap-override:0%}
@font-face{font-family:"Fraunces RX";src:local("Georgia");font-weight:100 900;size-adjust:92.6%}
.rx{--ink:#2b2622;--mut:#6b625b;--red:#b8443a;--grn:#24553f;--paper:#fbf8f2;--line:rgba(43,38,34,.12);max-width:1080px;margin:0 auto!important;padding:calc(var(--header-height,120px) + 24px) 18px 64px!important;color:var(--ink);font:400 16px/1.55 "Nunito","Nunito RX",system-ui,sans-serif}
.rtt-post .rx *{box-sizing:border-box}
.rtt-post.rtt-post .rx h1,.rtt-post.rtt-post .rx h2,.rtt-post.rtt-post .rx h3{font-family:"Fraunces","Fraunces RX",Georgia,serif!important;color:var(--ink);letter-spacing:-.01em}
.rtt-post.rtt-post .rx p,.rtt-post.rtt-post .rx li{font-family:"Nunito","Nunito RX",system-ui,sans-serif!important}
.rtt-post.rtt-post .rx a{color:inherit}
.rx-sr{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.rx-bc{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 14px;font:700 13px/1.4 "Nunito","Nunito RX",sans-serif;color:var(--mut)}
.rtt-post.rtt-post .rx .rx-bc a{display:inline-flex;align-items:center;min-height:28px;color:var(--red)!important;text-decoration:none!important}
.rx-hero{padding:26px 22px 22px;border-radius:24px;background:linear-gradient(160deg,#fff7ec,#fbf1e4 60%,#f3e6d6);border:1px solid var(--line)}
.rtt-post.rtt-post .rx .rx-eb{margin:0 0 8px!important;font:800 12.5px/1.3 "Nunito","Nunito RX",sans-serif!important;letter-spacing:.12em;text-transform:uppercase;color:var(--red)}
.rtt-post.rtt-post .rx .rx-h1{margin:0 0 10px!important;font-weight:600!important;font-size:clamp(32px,6vw,52px)!important;line-height:1.05!important}
.rtt-post.rtt-post .rx .rx-h1 em{font-style:italic;color:var(--red)}
.rtt-post.rtt-post .rx .rx-deck{margin:0 0 12px!important;max-width:62ch;font-size:18px!important;color:#4a423c}
.rtt-post.rtt-post .rx .rx-stat{margin:0 0 16px!important;font-weight:700!important;font-size:15.5px!important}
.rtt-post.rtt-post .rx .rx-stat b{color:var(--grn)}
.rx-find{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.rtt-post.rtt-post .rx .rx-q{flex:1 1 280px;display:flex;align-items:center;gap:10px;min-height:54px;padding:0 18px;border-radius:999px;background:#fff;border:2px solid var(--ink);color:var(--ink)!important;text-decoration:none!important;font:700 16px/1.2 "Nunito","Nunito RX",sans-serif;cursor:pointer;box-shadow:0 3px 0 var(--ink)}
.rx-q svg{flex:none}
.rx-qt{min-width:0}.rx-qt small{font:600 15px/1.2 "Nunito","Nunito RX",sans-serif;color:var(--mut)}
.rx-btn{-webkit-appearance:none;appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:0 18px;border-radius:999px;border:2px solid var(--grn);background:var(--grn);color:#fff;font:800 15px/1 "Nunito","Nunito RX",sans-serif;cursor:pointer;box-shadow:0 2px 0 #173a2b}
.rx-find .rx-loc{width:100%;max-width:520px;min-height:58px;font-size:18px;background:var(--red);border-color:var(--red)}
.rx-find .rx-loc:hover{background:#9c372e;border-color:#9c372e}
.rx-find .rx-loc[disabled]{opacity:.8;cursor:progress}
.rx-locn{margin:10px 0 0;font-size:15px;color:var(--mut)}
.rtt-post.rtt-post .rx .rx-locn a{color:var(--ink)!important;font-weight:700;text-decoration:underline}
.rx-btn:hover{background:#1d4a35}.rx-btn:focus-visible,.rx-q:focus-visible,.rx-chip:focus-visible,.rx-go:focus-visible{outline:3px solid var(--ink);outline-offset:2px}
.rx-chips{display:flex;flex-wrap:wrap;gap:8px;list-style:none!important;margin:14px 0 0!important;padding:0!important}
.rx-chips li{margin:0!important;padding:0!important}.rx-chips li::before{display:none!important}
.rtt-post.rtt-post .rx .rx-chip{display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:0 14px;border-radius:999px;background:#fff;border:1px solid var(--line);color:var(--ink)!important;text-decoration:none!important;font:800 13.5px/1 "Nunito","Nunito RX",sans-serif;cursor:pointer}
.rx-chip:hover{border-color:var(--red)}
.rx-chip small{font-weight:600;color:var(--mut);font-size:12.5px}
.rtt-post.rtt-post .rx .rx-by{margin:12px 0 0!important;font:400 12.5px/1.5 "Nunito","Nunito RX",sans-serif!important;color:#6b625b;letter-spacing:.01em}
.rtt-post.rtt-post .rx .rx-by a{display:inline-block;padding:4px 0;color:inherit!important;text-decoration:underline dotted;text-decoration-color:rgba(107,98,91,.5);text-underline-offset:3px}
.rx-by span{margin:0 4px;opacity:.6}
.rx-s{margin:40px 0 0;scroll-margin-top:calc(var(--header-height,120px) + 12px)}
.rtt-post.rtt-post .rx .rx-h2{margin:0 0 6px!important;font-weight:600!important;font-size:clamp(24px,3.8vw,32px)!important;line-height:1.15!important}
.rtt-post.rtt-post .rx .rx-sub{margin:0 0 16px!important;color:var(--mut);max-width:68ch}
.rx-tiles{list-style:none!important;margin:0!important;padding:0!important;display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}
.rx-tiles li{margin:0!important;padding:0!important}.rx-tiles li::before{display:none!important}
.rtt-post.rtt-post .rx .rx-tile{position:relative;display:flex;flex-direction:column;gap:4px;height:100%;padding:16px 44px 16px 18px;border-radius:18px;background:#fff;border:1px solid var(--line);text-decoration:none!important;color:var(--ink)!important;transition:border-color .15s,transform .15s}
.rx-tile:hover{border-color:var(--red);transform:translateY(-2px)}
.rx-tile b{font:600 19px/1.2 "Fraunces","Fraunces RX",Georgia,serif}
.rx-tile span{font-size:14px;color:var(--mut)}
.rx-tile i{position:absolute;right:16px;top:50%;transform:translateY(-50%);font-style:normal;color:var(--red);font-size:18px}
.rx-tiles--big .rx-tile{background:var(--paper)}
.rx-cards{list-style:none!important;margin:0!important;padding:0!important;display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:14px}
.rx-cards>li{margin:0!important;padding:0!important}.rx-cards>li::before{display:none!important}
.rx-card{display:flex;flex-direction:column;height:100%;border-radius:18px;overflow:hidden;background:#fff;border:1px solid var(--line);scroll-margin-top:calc(var(--header-height,120px) + 12px)}
.rx-img{display:block;aspect-ratio:16/9;background:#efe6da}
.rx-img img{display:block;width:100%;height:100%;object-fit:cover}
.rx-body{display:flex;flex-direction:column;gap:6px;flex:1;padding:14px 16px 16px}
.rtt-post.rtt-post .rx .rx-k{margin:0!important;font:800 12.5px/1.3 "Nunito","Nunito RX",sans-serif!important;letter-spacing:.08em;text-transform:uppercase;color:var(--red)}
.rtt-post.rtt-post .rx .rx-n{margin:0!important;font-weight:600!important;font-size:19px!important;line-height:1.25!important}
.rtt-post.rtt-post .rx .rx-b{margin:0!important;font-size:15px!important;color:#4a423c}
.rx-facts{list-style:none!important;margin:2px 0 0!important;padding:0!important;display:flex;flex-wrap:wrap;gap:6px}
.rx-facts li{margin:0!important;padding:4px 10px!important;border-radius:999px;background:var(--paper);font:700 12.5px/1.3 "Nunito","Nunito RX",sans-serif!important;color:#4a423c}
.rx-facts li::before{display:none!important}
.rtt-post.rtt-post .rx .rx-go{margin-top:auto;align-self:flex-start;display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 18px;border-radius:999px;background:var(--red);color:#fff!important;text-decoration:none!important;font:800 14.5px/1 "Nunito","Nunito RX",sans-serif}
.rx-go:hover{background:#9e382f}
.rtt-post.rtt-post .rx .rx-more{display:inline-flex;align-items:center;min-height:32px;margin:14px 0 0;font-weight:800;color:var(--red)!important}
.rx-fine{margin:10px 0 0;font-size:13px;color:var(--mut)}
.rx-near[hidden]{display:none}
.rx-lnk{-webkit-appearance:none;appearance:none;border:0;background:none;padding:4px 0;min-height:28px;font:800 inherit;color:var(--grn);text-decoration:underline;text-underline-offset:3px;cursor:pointer}
.rx-train{margin:14px 0 0;padding:12px;border-radius:18px;background:var(--grn);color:#fff}
.rx-trow{display:flex;align-items:center;gap:12px}
.rx-tico{flex:none;display:grid;place-items:center;width:46px;height:46px;border-radius:14px;background:rgba(255,255,255,.14);color:#f3d9a4}
.rx-ttx{flex:1 1 auto;min-width:0}
.rtt-post.rtt-post .rx .rx-train .rx-tk{margin:0!important;font:800 12.5px/1.2 "Nunito","Nunito RX",sans-serif!important;letter-spacing:.06em;text-transform:uppercase;color:#f3d9a4!important}
.rtt-post.rtt-post .rx .rx-train h2{margin:1px 0 0!important;font-size:20px!important;line-height:1.2!important;color:#fff!important}
.rtt-post.rtt-post .rx .rx-train .rx-tsub{margin:2px 0 0!important;font-size:14.5px;line-height:1.4;color:rgba(255,255,255,.88)!important}
.rtt-post.rtt-post .rx .rx-train a{color:#fff!important;text-decoration:none!important}
.rtt-post.rtt-post .rx .rx-train .rx-tcta{flex:none;display:inline-flex;align-items:center;gap:8px;min-height:46px;padding:0 18px;border-radius:999px;background:#fff;color:var(--grn)!important;font:800 15px/1 "Nunito","Nunito RX",sans-serif}
.rx-tcta:hover{background:#f3d9a4}
.rx-tpills{list-style:none!important;margin:12px -12px 0!important;padding:0 12px 2px!important;display:flex;gap:8px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.rx-tpills::-webkit-scrollbar{display:none}.rx-tpills[hidden]{display:none}
.rx-tpills li{flex:0 0 auto;margin:0!important;padding:0!important;scroll-snap-align:start}.rx-tpills li::before{display:none!important}
.rtt-post.rtt-post .rx .rx-tpills a{display:flex;flex-direction:column;justify-content:center;gap:3px;width:216px;min-height:76px;height:100%;padding:10px 12px;border-radius:14px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.18)}
.rx-tpills a:hover{background:rgba(255,255,255,.2)}
.rx-tpills b{font:800 15px/1.25 "Nunito","Nunito RX",sans-serif;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.rx-tpills small{font-size:13px;line-height:1.35;color:rgba(255,255,255,.85)}
.rx-tpills .rx-tso{color:#f3d9a4;font-weight:800}
.rtt-post.rtt-post .rx .rx-tpills .rx-tall a{width:150px;align-items:flex-start;background:#f3d9a4;color:var(--grn)!important;border-color:#f3d9a4}
.rx-tpills .rx-tall b{-webkit-line-clamp:3}
.rx-train :focus-visible{outline:3px solid #f3d9a4;outline-offset:2px}
@media (max-width:640px){.rx-train{padding:10px}.rx-tico{width:40px;height:40px;border-radius:12px}.rx-tico svg{width:22px;height:22px}
.rtt-post.rtt-post .rx .rx-train h2{font-size:18px!important}.rtt-post.rtt-post .rx .rx-train .rx-tsub{display:none}
.rtt-post.rtt-post .rx .rx-train .rx-tcta{padding:0 14px;font-size:14px}.rx-tcx{display:none}.rx-tpills{margin:10px -10px 0!important;padding:0 10px 2px!important}}
.rx-btn--ghost{background:#fff;color:var(--grn);border-color:var(--grn)}.rx-btn--ghost:hover{background:#f1ede4}
.rx-near{scroll-margin-top:calc(var(--header-height,120px) + 130px);margin:18px 0 0;padding:18px;border-radius:20px;background:#fff;border:1px solid var(--line)}
.rtt-post.rtt-post .rx .rx-near h2{margin:0 0 10px!important;font-size:22px!important}
.rx-band{margin:40px 0 0;padding:22px;border-radius:22px;background:#172235;color:#fff}
.rtt-post.rtt-post .rx .rx-band h2,.rtt-post.rtt-post .rx .rx-band p{color:#fff!important}
.rtt-post.rtt-post .rx .rx-band a.rx-btn{color:#fff!important;text-decoration:none!important;background:var(--red);border-color:var(--red);box-shadow:none}
.rx-form{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px}
.rx-form input{flex:1 1 240px;min-height:48px;padding:0 16px;border-radius:999px;border:2px solid var(--line);font:600 16px "Nunito","Nunito RX",sans-serif}
@media (max-width:560px){#places>.rx-chips>li:nth-child(n+13){display:none}}
.rx-hp{position:absolute!important;left:-9999px!important;width:1px;height:1px;opacity:0}
.rx-qas{display:grid;gap:8px;max-width:820px}
.rx-qas .rx-q1{margin:0}
.rtt-post.rtt-post .rx .rx-qa h3{margin:0!important;font-size:17px!important;line-height:1.3!important;font-weight:700}
.rtt-post.rtt-post .rx .rx-qa .rx-q1 p{padding:0 16px 14px;font-size:15.5px;line-height:1.55}
.rtt-post.rtt-post .rx .rx-qa p{margin:0!important;color:#4a423c;max-width:70ch}
.rtt-post.rtt-post .rx .rx-qa a{display:inline-block;padding:3px 0;color:var(--red)!important;text-decoration:underline;text-underline-offset:2px}
.rx-show{display:none}
.rx-why{margin:4px 0 2px!important;padding:12px 14px!important;border-radius:14px;background:#f6f1e8;display:grid;gap:8px}
.rx-why>div{margin:0}
.rtt-post.rtt-post .rx .rx-why dt{margin:0!important;font:800 12.5px/1.3 "Nunito","Nunito RX",sans-serif!important;letter-spacing:.06em;text-transform:uppercase;color:var(--grn)}
.rtt-post.rtt-post .rx .rx-why dd{margin:2px 0 0!important;font:400 14.5px/1.5 "Nunito","Nunito RX",sans-serif!important;color:#3d3631}
.rx-vb{margin:14px auto 0;text-align:center;min-height:90px}.rx-vb>div{display:inline-block}
@media (max-width:759px){.rx-vb--top{display:none}}
.rx-rail{display:none}
@media (min-width:1420px){.rx-rail{display:block;position:fixed;top:calc(var(--header-height,120px) + 24px);width:120px;min-height:600px;z-index:4}.rx-rail--l{left:calc(50% - 540px - 150px)}.rx-rail--r{right:calc(50% - 540px - 150px)}}
.rx-d{border:1px solid var(--line);border-radius:20px;background:#fff}
.rx-sum{display:flex;align-items:center;gap:14px;padding:18px 18px 16px;cursor:pointer;list-style:none}
.rx-sum::-webkit-details-marker{display:none}
.rx-sumt{flex:1;min-width:0}
.rtt-post.rtt-post .rx .rx-sum .rx-sub{margin:0 0 10px!important}
.rx-tease{display:inline-flex;align-items:center;gap:10px;min-height:40px;padding:0 16px;border-radius:999px;background:var(--red);color:#fff;font:800 14px/1 "Nunito","Nunito RX",sans-serif}
.rx-tease .rx-close,.rx-d[open] .rx-tease .rx-open{display:none}.rx-d[open] .rx-tease .rx-close{display:inline}
.rx-d[open] .rx-tease{background:#fff;color:var(--ink);border:2px solid var(--line)}
.rx-fm{font-weight:700;opacity:.9}.rx-fm:empty{display:none}
.rx-th{display:flex;flex:none}.rx-th img{width:56px;height:56px;border-radius:50%;object-fit:cover;border:3px solid #fff;box-shadow:0 2px 6px rgba(43,38,34,.2)}.rx-th img+img{margin-left:-16px}
.rx-in{padding:0 18px 18px}
.rx-ad{margin:18px 0 0}.rx-ad:empty{display:none}.rx-ad small{display:block;font:700 12px/1 "Nunito","Nunito RX",sans-serif;color:var(--mut);text-transform:uppercase;letter-spacing:.08em;margin-bottom:6px}
@media (max-width:560px){.rx-th{display:none}.rx-sum{padding:16px 14px 14px}.rx-in{padding:0 12px 14px}}
.rx-filt{position:-webkit-sticky;position:sticky;top:var(--rx-top,calc(var(--header-height,72px)));z-index:20;margin:16px -4px 0;padding:8px 12px 8px;border-radius:0 0 16px 16px;background:#fffdf8;border:1px solid var(--line);border-top:0;box-shadow:0 12px 20px -18px rgba(43,38,34,.7)}
.rx-filt.is-stuck{border-radius:0 0 16px 16px;margin-left:-18px;margin-right:-18px;padding-left:18px;padding-right:18px}
.rx-fg{display:flex;gap:6px;align-items:center;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding:2px 0}.rx-fg::-webkit-scrollbar{display:none}
.rx-fg+.rx-fg{margin-top:4px}
.rx-fg>span{flex:none;width:44px;font:800 12.5px/1 "Nunito","Nunito RX",sans-serif;letter-spacing:.06em;text-transform:uppercase;color:var(--mut)}
.rtt-post.rtt-post .rx .rx-fg .rx-chip{flex:none;min-height:40px;font-size:13.5px}
.rtt-post.rtt-post .rx .rx-chip[aria-pressed="true"]{background:var(--ink);border-color:var(--ink);color:#fff!important}
.rtt-post.rtt-post .rx .rx-filt .rx-fine{margin:6px 0 0!important;font-size:12.5px!important}.rx-filt .rx-fine:empty{display:none}
.rx-cards>li.rx-off,.rx-cards>li.rx-clip,.rx-s.rx-none{display:none!important}
.rx-nmore{display:flex;justify-content:center;margin:16px 0 0}.rx-nmore[hidden]{display:none}
/* Accessibility: a visible focus ring on everything you can reach with a keyboard, big touch targets, no motion if asked */
.rx a:focus-visible,.rx button:focus-visible,.rx summary:focus-visible,.rx input:focus-visible{outline:3px solid #2b2622!important;outline-offset:3px!important;border-radius:12px}
.rx-sum:focus-visible{outline-offset:-3px!important;border-radius:20px}
.rx-sum:hover .rx-tease{filter:brightness(.95)}
@media (prefers-reduced-motion:reduce){.rx *{transition:none!important;scroll-behavior:auto!important}.rx-tile:hover{transform:none}}
@media (max-width:760px){
.rx-chips--jump{flex-wrap:nowrap!important;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;margin-right:-16px!important;padding-right:16px!important;mask-image:linear-gradient(90deg,#000 88%,transparent)}
.rx-chips--jump::-webkit-scrollbar{display:none}.rx-chips--jump li{flex:none}
.rtt-post.rtt-post .rx .rx-chip{min-height:44px}
.rx-filt{margin:12px -12px 0;padding:6px 0 6px 12px;border-radius:0;border-left:0;border-right:0;display:flex;align-items:center;gap:0;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none}
.rx-filt::-webkit-scrollbar{display:none}
.rx-filt{-webkit-mask-image:linear-gradient(90deg,#000 90%,transparent);mask-image:linear-gradient(90deg,#000 90%,transparent)}
.rx-filt.is-stuck{margin-left:-12px;margin-right:-12px;padding-left:12px;padding-right:0}
.rx-fg{flex:none;overflow:visible}.rx-fg+.rx-fg{margin:0 0 0 6px;padding-left:8px;border-left:1px solid var(--line)}
.rx-fg>span{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.rtt-post.rtt-post .rx .rx-fg .rx-chip{min-height:44px;font-size:14px}
.rx-filt .rx-fine{display:none!important}
.rx-fcm{display:block;margin:8px 0 0;font-size:13.5px;color:var(--mut)}.rx-fcm:empty{display:none}
.rtt-post.rtt-post .rx .rx-deck{font-size:16.5px!important}
.rx-find{flex-direction:column;align-items:stretch}.rtt-post.rtt-post .rx .rx-find .rx-q{flex:none;min-height:52px}.rx-find .rx-btn{width:100%}
.rx-cards{grid-template-columns:1fr!important}
.rx-acts{gap:10px}.rx-acts .rx-go{flex:1 1 auto;justify-content:center}
.rx-grp ul{columns:1}
}
@media (min-width:761px){.rx-fcm{display:none}}
.rtt-post.rtt-post .rx .rx-facts li.rx-few{background:#fbe6e2;color:#9e382f}
.rtt-post.rtt-post .rx .rx-facts li.rx-soon{background:var(--grn);color:#fff}
.rx-share{-webkit-appearance:none;appearance:none;margin-left:auto;display:inline-flex;align-items:center;gap:6px;min-height:44px;min-width:44px;padding:0 10px;border:0;border-radius:999px;background:none;color:var(--ink);font:800 14px/1 "Nunito","Nunito RX",sans-serif;cursor:pointer}
.rx-share:hover{background:var(--paper)}.rx-share:focus-visible{outline:3px solid var(--ink);outline-offset:2px}
.rx-card.rx-hit{box-shadow:0 0 0 3px var(--red)}
.rx-exact{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;margin:0 0 14px;padding:12px 14px;border-radius:14px;background:var(--paper)}
.rtt-post.rtt-post .rx .rx-exact p{margin:0!important;flex:1 1 220px;font-size:14.5px;color:#4a423c}
.rx-btn--sm{min-height:44px;padding:0 16px;font-size:14.5px}
.rx-chip--ic{display:inline-flex;align-items:center;gap:6px}.rx-chip--ic svg{width:18px;height:18px}
.rtt-post.rtt-post .rx .rx-chip--reset{background:var(--ink);color:#fff;border-color:var(--ink)}.rtt-post.rtt-post .rx .rx-chip[hidden]{display:none!important}
/* Dec 10 2026 (review: the bar covered a third of a laptop screen): on a wider screen it is one row that scrolls
   sideways, groups split by a thin line, small labels, 36px chips; the same height stuck or not, so nothing jumps */
@media (min-width:641px){.rx-filt{display:flex;flex-wrap:nowrap;align-items:center;gap:0;overflow-x:auto;scrollbar-width:none;padding:6px 12px!important}
.rx-filt::-webkit-scrollbar{display:none}.rx-filt .rx-fg{flex:none;display:flex;align-items:center;gap:6px;margin:0!important;padding:0 14px;border-left:1px solid var(--line)}
.rx-filt .rx-fg:first-child{padding-left:0;border-left:0}.rx-filt .rx-fg>span{font-size:12px!important;margin-right:2px}
.rtt-post.rtt-post .rx .rx-filt .rx-chip{min-height:36px;padding:0 12px;font-size:13px}.rx-filt .rx-fine{display:none}}
.rx-top{position:fixed;right:14px;bottom:calc(18px + env(safe-area-inset-bottom));z-index:30;width:48px;height:48px;border-radius:50%;border:0;background:var(--ink);color:#fff;font:800 22px/1 "Nunito","Nunito RX",sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.25);cursor:pointer}
.rx-top[hidden]{display:none}.rx-top:focus-visible{outline:3px solid var(--red);outline-offset:2px}
.rx-wmore{display:none}
.rx-hotel{display:none}
/* desktop conversion: hero column, rail panel, mini rows, booking sheet */
.rx-hnear{display:none}
/* Dec 10 2026 (review: the column filled in after load and pushed the hero 55px): on a desktop the hero is two columns
   from the first paint, the column starts with our picks, and every row is a fixed height, so Near you only swaps text */
@media (min-width:1024px){
.rx-hero{display:grid;grid-template-columns:minmax(0,1fr) 380px;column-gap:28px;align-items:start}
.rx-hero .rx-hnear{display:block;padding:16px;border-radius:18px;background:#fff;border:1px solid var(--line);box-shadow:0 10px 24px -18px rgba(43,38,34,.6)}
.rtt-post.rtt-post .rx .rx-hnear h2{margin:0 0 8px!important;font-size:19px!important;line-height:1.3!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rx-hnear .rx-mini{height:72px;box-sizing:border-box}
.rx-hnear .rx-more{margin-top:8px}
}
.rx-minis{list-style:none!important;margin:0!important;padding:0!important;display:grid;gap:6px}.rx-minis li{margin:0!important;padding:0!important}.rx-minis li::before{display:none!important}
.rtt-post.rtt-post .rx .rx-mini{display:flex;align-items:center;gap:10px;min-height:56px;padding:8px;border-radius:12px;background:var(--paper);color:var(--ink)!important;text-decoration:none!important}
.rx-mini:hover{background:#f3ece0}.rx-mini:focus-visible{outline:3px solid var(--ink);outline-offset:2px}
.rx-mini img{flex:none;width:56px;height:56px;border-radius:10px;object-fit:cover}
.rx-mini-t{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:2px}
.rx-mini-n{font:800 14.5px/1.3 "Nunito","Nunito RX",sans-serif;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.rx-mini-m{font-size:13px;color:var(--mut)}
.rx-mini-go{flex:none;display:inline-flex;align-items:center;min-height:36px;padding:0 14px;border-radius:999px;background:var(--red);color:#fff;font:800 13.5px/1 "Nunito","Nunito RX",sans-serif}
.rtt-post.rtt-post .rx .rx-hline{display:flex;align-items:center;gap:8px;margin-top:10px;padding:10px 12px;border-radius:12px;background:#eef4f0;color:var(--grn)!important;text-decoration:none!important;font-size:14.5px}
.rx-hline b{text-decoration:underline;text-underline-offset:3px}
.rx-rp{padding:12px 10px;border-radius:16px;background:#fff;border:1px solid var(--line);box-shadow:0 10px 24px -18px rgba(43,38,34,.6);min-height:0!important}
@media (min-width:1420px){.rx-rail.rx-rp{width:160px}.rx-rail--r.rx-rp{right:calc(50% - 540px - 176px)}}
.rtt-post.rtt-post .rx .rx-rp-k{margin:0!important;font:800 12px/1.2 "Nunito","Nunito RX",sans-serif;letter-spacing:.06em;text-transform:uppercase;color:var(--red)}
.rtt-post.rtt-post .rx .rx-rp h2{margin:2px 0 8px!important;font-size:16px!important;line-height:1.25!important}
.rx-minis--rail .rx-mini{flex-direction:column;align-items:stretch;gap:6px;padding:8px}
.rx-minis--rail .rx-mini-n{font-size:13.5px;-webkit-line-clamp:3}.rx-minis--rail .rx-mini-go{align-self:flex-start;min-height:32px;padding:0 12px}
.rtt-post.rtt-post .rx .rx-rp-hotel{display:flex;flex-direction:column;gap:6px;margin-top:8px;padding:10px 8px;border-radius:12px;background:var(--grn);color:#fff!important;text-decoration:none!important;font-size:13.5px;line-height:1.3}
.rx-rp-hotel svg{color:#f3d9a4}.rx-rp-hotel b{display:inline-flex;align-self:flex-start;min-height:32px;align-items:center;padding:0 12px;border-radius:999px;background:#fff;color:var(--grn)}
#rx-bk{position:fixed;inset:0;z-index:2147483600;display:flex;align-items:center;justify-content:center;background:rgba(15,22,35,.6)}#rx-bk[hidden]{display:none}
.rx-bk-p{display:flex;flex-direction:column;width:min(1000px,94vw);height:min(880px,92vh);background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 24px 70px rgba(0,0,0,.35)}
.rx-bk-bar{flex:none;display:flex;align-items:center;gap:10px;padding:8px 12px;background:#24553f;color:#fff;font:700 14px/1.2 "Nunito","Nunito RX",system-ui,sans-serif}
.rx-bk-x{display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:0 16px;border:0;border-radius:999px;background:#fff;color:#24553f;font:800 14px/1 "Nunito","Nunito RX",system-ui,sans-serif;cursor:pointer}
.rx-bk-t{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rx-bk-nt{color:#fff;font-size:13.5px;text-decoration:underline;text-underline-offset:3px}
.rx-bk-f{flex:1;width:100%;border:0;background:#fff}
#rx-bk :focus-visible{outline:3px solid #f3d9a4;outline-offset:2px}
@media (max-width:760px){#rx-bk{background:#fff}.rx-bk-p{width:100%;height:100dvh;border-radius:0;box-shadow:none}.rx-bk-bar{padding-top:max(8px,env(safe-area-inset-top))}.rx-bk-t{display:none}}
@media (max-width:640px){
.rx-hotel{position:fixed;left:8px;right:8px;bottom:calc(8px + env(safe-area-inset-bottom));z-index:2147482100;display:flex;align-items:center;gap:4px;padding:6px 4px 6px 6px;border-radius:16px;background:var(--grn);color:#fff;box-shadow:0 10px 28px rgba(0,0,0,.28);transform:translateY(0);transition:transform .25s ease}
.rx-hotel[hidden]{display:flex;transform:translateY(140%);visibility:hidden}
.rtt-post.rtt-post .rx .rx-hotel-a{flex:1 1 auto;min-width:0;display:flex;align-items:center;gap:10px;min-height:48px;padding:0 4px;color:#fff!important;text-decoration:none!important}
.rx-hotel-ic{flex:none;display:grid;place-items:center;width:36px;height:36px;border-radius:10px;background:rgba(255,255,255,.15);color:#f3d9a4}
.rx-hotel-a b{flex:1 1 auto;min-width:0;font:800 14.5px/1.25 "Nunito","Nunito RX",sans-serif}
.rx-hotel-go{flex:none;display:inline-flex;align-items:center;min-height:40px;padding:0 14px;border-radius:999px;background:#fff;color:var(--grn);font:800 14px/1 "Nunito","Nunito RX",sans-serif}
.rx-hotel-x{flex:none;width:36px;height:44px;border:0;background:none;color:#fff;font:400 26px/1 "Nunito","Nunito RX",sans-serif;cursor:pointer;opacity:.85}
.rx-hotel :focus-visible{outline:3px solid #f3d9a4;outline-offset:2px}
.rx.has-hotel{padding-bottom:calc(var(--rx-hb,72px) + 12px)!important}.rx.has-hotel .rx-top{bottom:calc(var(--rx-hb,72px) + 12px + env(safe-area-inset-bottom))}
@media (prefers-reduced-motion:reduce){.rx-hotel{transition:none}}
}
@media (max-width:640px){
.rx-why>div:first-child dd{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.rx-why>div+div{display:none}.rx-why.is-open>div:first-child dd{display:block;-webkit-line-clamp:unset}.rx-why.is-open>div+div{display:block}
.rx-wmore{-webkit-appearance:none;appearance:none;display:inline-flex;align-items:center;min-height:44px;margin:-4px 0 0;padding:0 2px;border:0;background:none;color:var(--grn);font:800 14.5px/1 "Nunito","Nunito RX",sans-serif;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
.rtt-post.rtt-post .rx .rx-deck{display:none}
.rtt-post.rtt-post .rx .rx-h1{min-height:2.1em}
.rx-share span{display:none}
}
.rtt-post.rtt-post .rx .rx-op{margin:0!important;font:700 13px/1.3 "Nunito","Nunito RX",sans-serif!important;color:var(--mut)}
.rx-acts{margin-top:auto;display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px}
.rx-acts .rx-go{margin-top:0}
.rtt-post.rtt-post .rx .rx-city{display:inline-flex;align-items:center;min-height:44px;padding:0 4px;font:800 14px/1.2 "Nunito","Nunito RX",sans-serif;color:var(--grn)!important;text-decoration:underline;text-underline-offset:3px}
.rtt-post.rtt-post .rx .rx-cl{margin:16px 0 0!important;font:800 13px/1.3 "Nunito","Nunito RX",sans-serif!important;letter-spacing:.06em;text-transform:uppercase;color:var(--mut)}
.rx-chips--sm{margin-top:8px!important}.rx-chips--sm .rx-chip{min-height:34px;font-size:12.5px}
.rtt-post.rtt-post .rx .rx-h3{margin:26px 0 10px!important;font-size:21px!important}
.rx-dir{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:8px;align-items:start}
.rx-dirf{margin:10px 0 0;border:1px solid var(--line);border-radius:16px;background:#fff}
.rx-dirf>summary{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:56px;padding:12px 16px;cursor:pointer;list-style:none}
.rx-dirf>summary::-webkit-details-marker{display:none}
.rx-dirf>summary b{display:block;font-size:17px}.rx-dirf>summary small{display:block;color:var(--mut);font-size:13.5px;font-weight:600;margin-top:2px}
.rx-dirf>summary i{flex:none;width:12px;height:12px;border-right:2.5px solid var(--ink);border-bottom:2.5px solid var(--ink);transform:rotate(45deg);margin:-4px 4px 0}
.rx-dirf[open]>summary i{transform:rotate(-135deg);margin-top:6px}
.rx-dirf>summary:focus-visible{outline:3px solid var(--ink);outline-offset:2px}
.rx-dirf>.rx-dir{padding:0 12px 12px}
.rx-grp{border:1px solid var(--line);border-radius:12px;background:#fff}
.rx-grp summary{cursor:pointer;padding:10px 14px;list-style:none;font-size:15px;display:flex;justify-content:space-between;align-items:baseline;gap:10px}
.rx-grp summary::-webkit-details-marker{display:none}
.rx-grp summary small{color:var(--mut);font-size:12.5px;font-weight:600;text-align:right}
.rx-grp[open] summary{border-bottom:1px solid var(--line)}
.rx-grp ul{list-style:none!important;margin:0!important;padding:8px 14px 12px!important;columns:2;column-gap:14px}
.rx-grp li{margin:0!important;padding:0!important;font-size:15px;break-inside:avoid}
.rtt-post.rtt-post .rx .rx-grp li a{display:inline-flex;align-items:center;min-height:32px}.rx-grp li::before{display:none!important}
.rtt-post.rtt-post .rx .rx-grp a{color:var(--ink)!important;text-decoration:underline;text-decoration-color:var(--line);text-underline-offset:3px}
.rx-grp li small{color:var(--mut)}
@media (max-width:560px){.rx-cards--sec>li:nth-child(n+4){display:none}.rx-chips--sm>li:nth-child(n+7){display:none}.rx-s.is-open .rx-chips--sm>li{display:block}.rx-s.is-open .rx-cards--sec>li{display:block}.rx-show{display:inline-flex;align-items:center;min-height:44px;margin:12px 0 0;padding:0 18px;border-radius:999px;border:2px solid var(--line);background:#fff;font:800 14.5px/1 "Nunito","Nunito RX",sans-serif;color:var(--ink);cursor:pointer}.rx-s.is-open .rx-show{display:none}.rx-qt small{display:none}}
@media (max-width:560px){.rx{padding:calc(max(var(--header-height,108px),108px) + 12px) 12px 48px!important}.rx-hero{padding:20px 16px}.rx-btn{flex:1 1 auto}.rx-band{padding:18px}}`;

const GRP = (g) => `<details class="rx-grp"><summary><b>${esc(g.label)}</b> <small>${plural(g.guides.length, "city", "cities")} · ${fmtN(g.n)} experiences</small></summary><ul>${g.guides.map((c) => `<li><a href="${esc(c.path)}">${esc(c.name)}</a> <small>${fmtN(c.n)}</small></li>`).join("")}</ul></details>`;
// Dec 10 2026 (Matt): a sticky bar on phones, "Need to book a hotel for Christmas?", to our Stay22 link.
const HOTEL_URL = "https://go.stay22.com/rallytakesthetrain/kRLpE-uGPn";
const BED_SVG = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="2"/></svg>';
// Dec 10 2026 (desktop conversion): small booking rows for the hero's "near you" column and the right rail.
// the rail before Near you loads: picks open this weekend first, soonest first
function railPicks(M, skip = 0) {
  const w = M.picks.filter((o) => /\bw\b/.test(o.when || ""));
  const all = [...w, ...M.picks.filter((o) => !w.includes(o))];
  return (all.length >= skip + 3 ? all.slice(skip, skip + 3) : all.slice(0, 3));
}
function miniHtml(o, from, thumbOn) {
  const up = usdLow(o), when = o.next ? shortDate(o.next) : "";
  return `<li><a class="rx-mini" href="${esc(bookHref(o, from))}" target="_blank" rel="sponsored nofollow noopener" data-partner="${esc(o.provider)}" data-rx-book="${esc(from)}" data-name="${esc(o.name)}" data-p="${up == null ? "" : up}">${thumbOn && o.image ? `<img src="${esc(thumb(o.image))}" alt="" width="56" height="56" loading="lazy" decoding="async" onerror="this.remove()">` : ""}<span class="rx-mini-t"><span class="rx-mini-n">${esc(o.name)}</span><span class="rx-mini-m">${esc([priceText(o), when].filter(Boolean).join(" · "))}</span></span><span class="rx-mini-go" aria-hidden="true">Book</span></a></li>`;
}
const TRAIN_SVG = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="13" rx="3"/><path d="M5 10h14M9 20l-2 2M15 20l2 2"/><circle cx="9" cy="13" r=".6" fill="currentColor"/><circle cx="15" cy="13" r=".6" fill="currentColor"/><path d="M8 16v1a3 3 0 0 0 3 3h2a3 3 0 0 0 3-3v-1"/></svg>';
const PIN_SVG = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>';
const SEARCH_SVG = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>';

function agesText(a) {
  a = String(a || "").trim();
  if (!a) return "";
  return /^all\b|^any\b|^adults?\b|\bages?\b|\+|^kids|^family/i.test(a) ? a.charAt(0).toUpperCase() + a.slice(1) : `Ages ${a}`;
}
// "Dec 10" for the soft byline (the full date stays in the datetime attribute and the structured data)
const shortUpd = (at) => new Date(at.slice(0, 10) + "T12:00:00Z").toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
export const cardId = (o) => "x-" + o.id.replace(/[^a-z0-9]+/gi, "-").toLowerCase();
function bookHref(o, from) { return `${BOOK}${encodeURIComponent(o.id)}?from=${encodeURIComponent(from)}`; }
const partnerName = (p) => p === "fareharbor" ? "FareHarbor" : p === "viator" ? "Viator" : "the operator";
function sectionOf(key) { return EXP_SECTIONS.find((s) => s.key === key); }

let GUIDE_NAMES = new Map();
function whyHtml(n) {
  return `<dl class="rx-why"><div><dt>Why we picked it</dt><dd>${esc(n.why)}</dd></div><div><dt>Best for</dt><dd>${esc(n.best)}</dd></div><div><dt>Good to know</dt><dd>${esc(n.know)}</dd></div></dl><button type="button" class="rx-wmore" data-rx-wmore aria-expanded="false">More about this pick</button>`;
}
const SHARE_SVG = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>';
const shareBtn = (name) => `<button type="button" class="rx-share" data-rx-share aria-label="Share ${esc(name)}">${SHARE_SVG}<span>Share</span></button>`;
export function cardHtml(o, from) {
  const s = sectionOf(o.sec), href = bookHref(o, from), img = image(o.image);
  const facts = [priceText(o), o.duration, agesText(o.ages), `Next date ${shortDate(o.next)}`].filter(Boolean);
  const few = o.left <= 3 ? `<li class="rx-few">Only ${o.left === 1 ? "1 date" : o.left + " dates"} left</li>` : "";
  const attrs = `href="${esc(href)}" target="_blank" rel="sponsored nofollow noopener" data-partner="${esc(o.provider)}" data-rx-book="${esc(from)}"`;
  const up = usdLow(o), ss = srcset(o.image);
  return `<li data-w="${esc(o.when || "")}" data-a="${esc(o.aud || "")}" data-d="${esc(o.next || "")}" data-p="${up == null ? "" : up}"><article class="rx-card" id="${esc(cardId(o))}">
${img ? `<a class="rx-img" ${attrs} tabindex="-1" aria-hidden="true"><img src="${esc(img)}"${ss ? ` srcset="${esc(ss)}" sizes="${SIZES}"` : ""} width="640" height="360" alt="" loading="lazy" decoding="async" onerror="this.parentNode.remove()"></a>` : ""}
<div class="rx-body"><p class="rx-k">${esc(s ? s.short : "Experience")} · ${esc(String(o.place || "").replace(/^Near /, "near "))}</p>
<h3 class="rx-n">${esc(o.name)}</h3>
${from === "exp_picks" && PICK_BY_ID.has(o.id) ? "" : `<p class="rx-b">${esc(o.blurb)}</p>`}
${o.operator ? `<p class="rx-op">By ${esc(o.operator)}</p>` : ""}
${from === "exp_picks" && PICK_BY_ID.has(o.id) ? whyHtml(PICK_BY_ID.get(o.id)) : ""}
<ul class="rx-facts">${few}${facts.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
<div class="rx-acts"><a class="rx-go" ${attrs}>${esc(o.cta || "Get tickets")}<span class="rx-sr"> for ${esc(o.name)} on ${partnerName(o.provider)} (opens in a new tab)</span></a>${o.city_path && GUIDE_NAMES.get(o.city_path) ? `<a class="rx-city" href="${esc(o.city_path)}">More in ${esc(GUIDE_NAMES.get(o.city_path))}</a>` : ""}${shareBtn(o.name)}</div></div></article></li>`;
}

const thumb = (img) => !img ? "" : /^https:\/\//.test(img) ? img : `https://cdn.filestackcontent.com/resize=width:112,height:112,fit:crop/output=format:webp,quality:70/${img}`;
// A section folded to a teaser: heading, one line on what is inside, the count and three photos. Opening it shows the
// cards and adds one ad unit. Dec 10 2026 (PageSpeed: 4,077 elements, Speed Index 11.5 s): the cards wait in a <template>
// until the section is opened or a filter needs them, so the first load builds about a quarter of the page; every card is
// still in the structured data and the .md copy.
function fold(key, title, sub, cards, inner) {
  const th = cards.filter((o) => o.image).slice(0, 3).map((o) => `<img src="${esc(thumb(o.image))}" alt="" width="56" height="56" loading="lazy" decoding="async" onerror="this.remove()">`).join("");
  return `<section class="rx-s rx-fold" id="${key}" aria-labelledby="rx-h-${key}"><details class="rx-d" data-rx-sec="${key}"><summary class="rx-sum"><span class="rx-sumt"><h2 class="rx-h2" id="rx-h-${key}">${esc(title)}</h2>
<p class="rx-sub">${sub}</p><span class="rx-tease"><span class="rx-open">See ${cards.length === 1 ? "our pick" : `our ${cards.length} picks`}</span><span class="rx-close">Hide</span><span class="rx-fm" data-rx-fm></span></span></span>${th ? `<span class="rx-th" aria-hidden="true">${th}</span>` : ""}</summary>
<div class="rx-in"><template data-rx-tpl>${inner}</template><div class="rx-ad" data-rx-ad></div></div></details></section>`;
}
function tileHtml(s) {
  const href = s.page ? s.page : s.printed ? `#${s.key}` : "/christmas-events-for-kids?q=" + encodeURIComponent(s.q);
  const open = !s.page && !s.printed ? ` data-rtt-ss-open data-rtt-ss-q="${esc(s.q)}" data-rtt-ss-how="exp_tile" role="button" aria-haspopup="dialog"` : "";
  const line = `${fmtN(s.n)} to book in ${plural(s.countries, "country", "countries")}${s.usMedian ? ` · about ${money(s.usMedian, "USD")} in the US` : ""}`;
  return `<li><a class="rx-tile" href="${esc(href)}"${open}><b>${esc(s.label)}</b><span>${esc(line)}</span><i aria-hidden="true">→</i></a></li>`;
}

export function faq(M) {
  // Dec 10 2026 (Matt: "make this section shorter"): short answers, one or two sentences, every number from the data.
  const T = M.total, S = Object.fromEntries(M.sections.map((s) => [s.key, s]));
  const qa = [];
  if (T.usMedian) qa.push(["How much does a Christmas experience cost?",
    `About ${money(T.usMedian, "USD")} a person in the US${S.lights && S.lights.usMedian ? `: lights tours about ${money(S.lights.usMedian, "USD")}` : ""}${S.santa && S.santa.usMedian ? `, Santa experiences about ${money(S.santa.usMedian, "USD")}` : ""}. Private tours are priced per group, which can work out cheaper for a big family.`]);
  if (M.season.on) qa.push(["Can I still book before Christmas?",
    `Yes, ${fmtN(T.beforeXmas)} still have dates before Christmas Eve. The weekends before Christmas sell out first.`]);
  const santaAll = M.all.filter((o) => o.k.has("santa"));
  const bfast = santaAll.filter((o) => /breakfast|brunch|pancake/i.test(o.name)).length;
  if (bfast) qa.push(["Where can we have breakfast with Santa?",
    `We list ${plural(bfast, "breakfast or brunch with Santa", "breakfasts and brunches with Santa")} and ${fmtN(santaAll.length - bfast)} other Santa visits. See <a href="#santa">Santa experiences</a>.`]);
  if (S.show && S.show.n) qa.push(["What Christmas shows can kids see?",
    `${fmtN(S.show.n)} shows and elf experiences, from magic shows to A Christmas Carol. See <a href="#show">Christmas shows for kids</a>.`]);
  const dates = M.all.filter((o) => /\bdate\b/.test(o.aud)).length;
  if (dates) qa.push(["What are good Christmas date night ideas?",
    `Evening lights tours, holiday dinner tours and Christmas shows. Tap Date night in the filter to see all ${fmtN(dates)}.`]);
  if (M.giftN) qa.push(["Can I give an experience as a gift?",
    `Yes. Book a date in the new year and wrap the confirmation: ${fmtN(M.giftN)} experiences have dates from January on.`]);
  qa.push(["What is the best Christmas experience for kids?",
    `A Christmas train ride. Most bring Santa on board, with cocoa and a story. See <a href="/christmas-train-rides">Christmas train rides near you</a>.`]);
  qa.push(["How do you choose these experiences?",
    `We are Kelsey and Matt, the parents behind Rally Takes the Train. We read every listing we feature and only show ones with dates to book. We may earn a small commission, at no cost to you.`]);
  return qa;
}

export function bodyHtml(M, opts = {}) {
  const T = M.total, sea = M.season, upd = longDate(M.at.slice(0, 10));
  GUIDE_NAMES = new Map(M.allGuides.map((g) => [g.path, String(g.name).split(",")[0]]));
  const xmas = M.sections.filter((s) => s.group === "xmas" && s.n > 0);
  const year = M.sections.filter((s) => s.group === "year" && s.n > 0);
  const printed = M.sections.filter((s) => s.printed);
  const nTop = M.countries.slice(0, 4).map(([c, n]) => `${CC[c] || c} (${fmtN(n)})`);
  const h1 = sea.on ? `Christmas Experiences to Book <em>Near You</em>` : `Christmas Experiences ${sea.year}: <em>Plan Ahead</em>`;
  const deck = sea.on
    ? `Lights tours, Santa visits, sleigh rides, holiday cruises and workshops you can book now, for kids, families and couples. Picked by Kelsey and Matt, the parents behind Rally Takes the Train.`
    : `Lights tours, Santa visits, sleigh rides and holiday cruises sell out every December. Here is what is open now, and how to hear first when next season's dates go on sale.`;
  const qa = faq(M);
  const notify = `<section class="rx-band" id="notify" aria-labelledby="rx-h-notify"><h2 class="rx-h2" id="rx-h-notify">${sea.on ? "Want our picks next November?" : `Hear first when Christmas ${sea.year} opens`}</h2>
<p>We send one email when next season's experiences open, before the best nights sell out. No spam, ever.</p>
<form class="rx-form" data-rx-notify><label class="rx-sr" for="rx-email">Email</label><input id="rx-email" type="email" name="email" required autocomplete="email" placeholder="you@example.com"><input type="text" name="company" tabindex="-1" autocomplete="off" aria-hidden="true" class="rx-hp"><button class="rx-btn" type="submit">Tell me first</button></form><p class="rx-fine" data-rx-msg role="status"></p></section>`;
  return `<style id="rtt-rx-css">${CSS}</style><div class="rtt-post"><div class="rx" data-rx data-today="${esc(sea.today)}">
<nav class="rx-bc" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">Christmas experiences</span></nav>
<header class="rx-hero">
<div class="rx-hl">
<p class="rx-eb">${sea.on ? `Christmas ${sea.year}` : `Christmas ${sea.year}`} · kids, families and couples</p>
<h1 class="rx-h1">${h1}</h1>
<p class="rx-deck">${esc(deck)}</p>
<p class="rx-stat"><b>${fmtN(T.n)}</b> Christmas experiences in <b>${fmtN(T.countries)}</b> countries${sea.on ? `, <b>${fmtN(T.beforeXmas)}</b> still bookable before Christmas` : ""}.</p>
<div class="rx-find">
<button class="rx-btn rx-loc" type="button" data-rx-near aria-controls="near">${PIN_SVG}<span data-rx-near-t>Show experiences near me</span></button>
<p class="rx-locn">Share your location and we jump to what you can book nearby. Planning a trip? <a href="/christmas-events-for-kids" role="button" aria-haspopup="dialog" data-rtt-ss-open data-rtt-ss-q="" data-rtt-ss-how="exp_hero">Search a city or ZIP</a></p></div>
<ul class="rx-chips rx-chips--jump" aria-label="Jump to a section">${printed.map((s) => `<li><a class="rx-chip" href="#${s.key}">${esc(s.short)}</a></li>`).join("")}${M.gifts.length >= MIN_SECTION ? `<li><a class="rx-chip" href="#gift">Give an experience</a></li>` : ""}<li><a class="rx-chip" href="#places">By city</a></li></ul>
<p class="rx-by">Picked by <a href="/our-story">Kelsey and Matt</a> <span aria-hidden="true">·</span> Updated <time datetime="${esc(M.at)}">${shortUpd(M.at)}</time> <span aria-hidden="true">·</span> We may earn a small commission when you book, at no cost to you</p>
</div>
${sea.on ? `<aside class="rx-hnear" data-rx-hnear aria-labelledby="rx-h-hnear"><h2 id="rx-h-hnear" data-rx-hnear-h>Our picks to book soon</h2><ul class="rx-minis" data-rx-hnear-list>${railPicks(M).map((o) => miniHtml(o, "exp_hero", true)).join("")}</ul><a class="rx-more" href="#near" data-rx-hnear-all>See everything near you →</a><a class="rx-hline" href="${HOTEL_URL}" target="_blank" rel="sponsored nofollow noopener" data-rx-hotel-go="hero">${BED_SVG}<span>Need a hotel for Christmas? <b>Find a hotel</b></span></a></aside>` : ""}
</header>
<aside class="rx-vb rx-vb--top" aria-label="Advertisement">${vbanner(728, 90, "banner3")}</aside>
<aside class="rx-rail rx-rail--l" aria-label="Advertisement">${vbanner(120, 600, "banner3")}</aside>
${sea.on ? `<aside class="rx-rail rx-rail--r rx-rp" aria-labelledby="rx-h-rp"><p class="rx-rp-k">Booking soon?</p><h2 id="rx-h-rp" data-rx-rp-h>Open this weekend</h2><ul class="rx-minis rx-minis--rail" data-rx-rp-list>${railPicks(M, 3).map((o) => miniHtml(o, "exp_rail", false)).join("")}</ul><a class="rx-rp-hotel" href="${HOTEL_URL}" target="_blank" rel="sponsored nofollow noopener" data-rx-hotel-go="rail">${BED_SVG}<span>Need a hotel for Christmas?</span><b>Find a hotel</b></a></aside>` : `<aside class="rx-rail rx-rail--r" aria-label="Advertisement">${vbanner(120, 600, "banner2")}</aside>`}
<div class="rx-filt" data-rx-filt role="region" aria-label="Filter experiences">
<div class="rx-fg rx-fg--x"><button type="button" class="rx-chip rx-chip--ic" data-rx-bnear aria-label="Show experiences near me">${PIN_SVG}<span>Near me</span></button><button type="button" class="rx-chip rx-chip--reset" data-rx-reset hidden>Reset <span data-rx-nact></span></button></div>
<div class="rx-fg" role="group" aria-labelledby="rx-fl-w"><span id="rx-fl-w">When</span>${[["", "Any day"], ["w", "This weekend"], ["x", "Before Christmas"], ["c", "Christmas week"], ["a", "After Christmas"]].filter(([k]) => sea.on || k === "" || k === "w").map(([k, l]) => `<button type="button" class="rx-chip" data-rx-w="${k}" aria-pressed="${k ? "false" : "true"}">${l}</button>`).join("")}</div>
<div class="rx-fg" role="group" aria-labelledby="rx-fl-a"><span id="rx-fl-a">Who</span>${[["", "Anyone"], ["little", "Little kids"], ["family", "Families"], ["date", "Date night"]].map(([k, l]) => `<button type="button" class="rx-chip" data-rx-a="${k}" aria-pressed="${k ? "false" : "true"}">${l}</button>`).join("")}</div>
<div class="rx-fg" role="group" aria-labelledby="rx-fl-p"><span id="rx-fl-p">Price</span>${[["", "Any price"], ["25", "Under $25"], ["50", "Under $50"], ...(M.all.some((o) => usdLow(o) === 0) ? [["0", "Free"]] : [])].map(([k, l]) => `<button type="button" class="rx-chip" data-rx-p="${k}" aria-pressed="${k ? "false" : "true"}">${l}</button>`).join("")}</div>
<div class="rx-fg" role="group" aria-labelledby="rx-fl-s"><span id="rx-fl-s">Sort</span>${[["", "Our order"], ["soon", "Soonest"], ["cheap", "Cheapest"], ["near", "Nearest"]].map(([k, l]) => `<button type="button" class="rx-chip" data-rx-s="${k}" aria-pressed="${k ? "false" : "true"}"${k === "near" ? " hidden" : ""}>${l}</button>`).join("")}</div>
<p class="rx-fine" data-rx-fcount aria-hidden="true"></p></div>
<button type="button" class="rx-top" data-rx-top hidden aria-label="Back to top">↑</button>
${sea.on ? `<aside class="rx-hotel" data-rx-hotel hidden aria-label="Hotels for Christmas"><a class="rx-hotel-a" href="${HOTEL_URL}" target="_blank" rel="sponsored nofollow noopener" data-rx-hotel-go><span class="rx-hotel-ic" aria-hidden="true">${BED_SVG}</span><b>Need to book a hotel for Christmas?</b><span class="rx-hotel-go">Find a hotel</span><span class="rx-sr"> (opens in a new tab)</span></a><button type="button" class="rx-hotel-x" data-rx-hotel-x aria-label="Close the hotel bar">×</button></aside>` : ""}
<p class="rx-fcm" data-rx-fcm role="status" aria-live="polite"></p>
${sea.on ? `<section class="rx-train" id="train" aria-labelledby="rx-h-train">
<div class="rx-trow"><span class="rx-tico" aria-hidden="true">${TRAIN_SVG}</span>
<div class="rx-ttx"><p class="rx-tk">Our number 1 pick</p><h2 id="rx-h-train">Ride a Christmas train</h2><p class="rx-tsub" data-rx-tsub>Santa on board, cocoa and the lights. The best nights sell out first.</p></div>
<a class="rx-tcta" href="/christmas-train-rides" data-rx-tcta><span class="rx-tcl" data-rx-tcl>Find trains<span class="rx-tcx"> near me</span></span><span aria-hidden="true">→</span></a></div>
<ul class="rx-tpills" data-rx-train-out hidden aria-label="Christmas trains near you"></ul></section>` : ""}
<section class="rx-near" id="near" hidden aria-live="polite" aria-labelledby="rx-h-near"><h2 class="rx-h2" id="rx-h-near">Christmas experiences near you</h2><p class="rx-sub" data-rx-near-sub></p><div data-rx-near-out></div></section>
${sea.on ? "" : notify}

${M.picks.length ? `<section class="rx-s" id="picks" aria-labelledby="rx-h-picks"><h2 class="rx-h2" id="rx-h-picks">Our picks this week</h2>
<p class="rx-sub">Picked by hand from ${fmtN(T.n)} experiences: what makes each one worth it, who it suits, and the one thing to know before you book. We read every listing ourselves, and every pick still has dates open.</p>
<ul class="rx-cards" id="rx-picks-cards" data-rx-clip="3" data-rx-label="picks" data-rx-ga="experience_picks_more">${M.picks.map((o, i) => { const c = cardHtml(o, "exp_picks"); return i >= 3 ? c.replace(/^<li\b/, '<li class="rx-clip"') : c; }).join("")}</ul>${M.picks.length > 3 ? `<p class="rx-nmore"><button type="button" class="rx-btn rx-btn--ghost" data-rx-nmore aria-controls="rx-picks-cards">See all ${M.picks.length} picks</button></p>` : ""}</section>` : ""}

<section class="rx-s" id="types" aria-labelledby="rx-h-types"><h2 class="rx-h2" id="rx-h-types">Experiences you can only do at Christmas</h2>
<p class="rx-sub">Counts are experiences with dates open to book, checked ${upd}.</p>
<ul class="rx-tiles rx-tiles--big">${xmas.map(tileHtml).join("")}</ul>
<h2 class="rx-h2" style="margin-top:28px!important">The Christmas version of year-round favorites</h2>
<ul class="rx-tiles">${year.map(tileHtml).join("")}</ul></section>

${printed.map((s) => fold(s.key, s.h2 || s.label, `${esc(s.intro)} ${fmtN(s.n)} to book in ${plural(s.countries, "country", "countries")}${s.usMedian ? `, about ${money(s.usMedian, "USD")} a person in the US` : ""}.`, s.cards, `<ul class="rx-cards rx-cards--sec">${s.cards.map((o) => cardHtml(o, "exp_" + s.key)).join("")}</ul>
${s.cards.length > 3 ? `<button class="rx-show" type="button" data-rx-show aria-expanded="false">Show ${s.cards.length - 3} more</button>` : ""}
${s.cities && s.cities.length ? `<p class="rx-cl">${esc(s.short)} experiences by city:</p><ul class="rx-chips rx-chips--sm">${s.cities.map((c) => `<li><a class="rx-chip" href="${esc(c.path)}">${esc(c.name)} <small>${fmtN(c.n)}</small></a></li>`).join("")}</ul>` : ""}
${s.page ? `<a class="rx-more" href="${esc(s.page)}">See all ${fmtN(s.n)} ${esc(s.label.toLowerCase())} →</a>` : `<a class="rx-more" href="/christmas-events-for-kids?q=${encodeURIComponent(s.q)}" data-rtt-ss-open data-rtt-ss-q="${esc(s.q)}" data-rtt-ss-how="exp_more" role="button" aria-haspopup="dialog">Find ${esc(s.short.toLowerCase())} experiences near you →</a>`}`)).join("\n")}

${M.gifts.length >= MIN_SECTION ? fold("gift", "Give an experience for Christmas", `A present they open now and enjoy in the new year: book a date after Christmas, then wrap the confirmation. ${fmtN(M.giftN)} experiences here have dates in the new year.`, M.gifts, `<ul class="rx-cards rx-cards--sec">${M.gifts.map((o) => cardHtml(o, "exp_gift")).join("")}</ul>
${M.gifts.length > 3 ? `<button class="rx-show" type="button" data-rx-show aria-expanded="false">Show ${M.gifts.length - 3} more</button>` : ""}
<p class="rx-fine">Shopping for something to wrap instead? See <a class="rx-city" href="/best-christmas-gifts-for-kids">our Christmas gift picks for kids</a>.</p>`) : ""}

<section class="rx-s" id="places" aria-labelledby="rx-h-places"><h2 class="rx-h2" id="rx-h-places">Christmas experiences by city</h2>
<p class="rx-sub">Each city guide has its own experiences next to the free Christmas events in town. Most experiences are in ${nTop.join(", ")}.</p>
<ul class="rx-chips">${M.places.map((g) => `<li><a class="rx-chip" href="${esc(g.path)}">${esc(g.name)} <small>${fmtN(g.n)}</small></a></li>`).join("")}</ul>
<h3 class="rx-h3">Every city guide with Christmas experiences</h3>
${[[true, "United States", "state", "states"], [false, "Around the world", "country", "countries"]].map(([us, lab, one, many]) => { const gs = M.directory.filter((g) => !!g.us === us); if (!gs.length) return "";
  const nc = gs.reduce((a, g) => a + g.guides.length, 0), ne = gs.reduce((a, g) => a + g.n, 0);
  return `<details class="rx-dirf"><summary><span><b>${lab}</b><small>${plural(gs.length, one, many)} · ${plural(nc, "city", "cities")} · ${fmtN(ne)} experiences</small></span><i aria-hidden="true"></i></summary><div class="rx-dir">${gs.map(GRP).join("")}</div></details>`; }).join("")}</section>

<section class="rx-s" id="more" aria-labelledby="rx-h-more"><h2 class="rx-h2" id="rx-h-more">More Christmas from Rally</h2>
<ul class="rx-tiles">
<li><a class="rx-tile" href="/christmas-train-rides"><b>Christmas train rides</b><span>Santa trains, lights trains and dinner trains near you</span><i aria-hidden="true">→</i></a></li>
<li><a class="rx-tile" href="/christmas-events-for-kids"><b>Christmas events near you</b><span>Tree lightings, parades, markets and free things to do</span><i aria-hidden="true">→</i></a></li>
<li><a class="rx-tile" href="/christmas-trains-europe"><b>Christmas trains in Europe</b><span>Holiday rides across Europe</span><i aria-hidden="true">→</i></a></li>
<li><a class="rx-tile" href="/best-christmas-gifts-for-kids"><b>Christmas gifts for kids</b><span>Our gift picks by age</span><i aria-hidden="true">→</i></a></li>
</ul></section>

<section class="rx-band" id="rally" aria-labelledby="rx-h-rally" style="background:#24553f"><h2 class="rx-h2" id="rx-h-rally">Why a corgi named Rally?</h2>
<p>Kelsey's mom always wanted to write a book about our corgi, Rally, taking the train up the California coast to see his grandparents. Kelsey wrote it for her. This site grew out of that book, and every experience on it is one we would take our own kids, Holden and Clara, to.</p>
<p><a class="rx-btn" href="${BOOK_URL}" target="_blank" rel="noopener">Read Rally Takes the Train<span class="rx-sr"> on Amazon (opens in a new tab)</span></a></p></section>

<section class="rx-s rx-qa" id="questions" aria-labelledby="rx-h-qa"><h2 class="rx-h2" id="rx-h-qa">Questions parents ask</h2>
<div class="rx-qas">${qa.map(([q, a]) => `<details class="rx-dirf rx-q1"><summary><h3>${esc(q)}</h3><i aria-hidden="true"></i></summary><p>${a}</p></details>`).join("\n")}</div></section>
${sea.on ? notify : ""}
</div></div>
<script async src="${VIATOR_JS}"></script>
<script id="rtt-rx-bk" data-rtt-inline>${BK_TRACK}</script>
<script id="rtt-rx-js">${clientJs()}</script>`;
}

function clientJs() {
  return `(function(){var R=document.querySelector('[data-rx]');if(!R)return;
var CUR=${JSON.stringify(CUR)};function e(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function ga(n,p){try{window.gtag&&window.gtag('event',n,Object.assign({transport_type:'beacon'},p||{}))}catch(x){}}
R.addEventListener('click',function(ev){var sh=ev.target.closest&&ev.target.closest('[data-rx-show]');if(sh){var sc=sh.closest('.rx-s');sc.classList.add('is-open');sh.setAttribute('aria-expanded','true');var li=sc.querySelectorAll('.rx-cards--sec>li')[3];if(li){var g=li.querySelector('.rx-go');if(g)g.focus()}return}var a=ev.target.closest&&ev.target.closest('[data-rx-book]');if(a)ga('experience_book',{section:a.getAttribute('data-rx-book'),partner:a.getAttribute('data-partner')})});
var nb=R.querySelector('[data-rx-near]'),nt=R.querySelector('[data-rx-near-t]'),box=R.querySelector('#near'),out=R.querySelector('[data-rx-near-out]'),sub=R.querySelector('[data-rx-near-sub]');
function card(o){var img=o.image?'<a class="rx-img" href="'+e(o.book)+'" target="_blank" rel="sponsored nofollow noopener" tabindex="-1" aria-hidden="true"><img src="'+e(o.image)+'"'+(o.srcset?' srcset="'+e(o.srcset)+'" sizes="${SIZES}"':'')+' alt="" loading="lazy" decoding="async" width="640" height="360" onerror="this.parentNode.remove()"></a>':'';
var f=[o.price,o.duration,o.ages,o.next?('Next date '+new Date(o.next+'T12:00:00Z').toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric',timeZone:'UTC'})):'',o.mi?(o.mi+' mi away'):''].filter(Boolean);
var few=o.left&&o.left<=3?'<li class="rx-few">Only '+(o.left===1?'1 date':o.left+' dates')+' left</li>':'';
return '<li data-w="'+e(o.w||'')+'" data-a="'+e(o.a||'')+'" data-d="'+e(o.next||'')+'" data-p="'+(o.p==null?'':e(o.p))+'" data-mi="'+e(o.mi||'')+'"><article id="n'+e(o.cid||'')+'" class="rx-card">'+img+'<div class="rx-body"><p class="rx-k">'+e(o.sec)+' · '+e((o.place||'').replace(/^Near /,'near '))+'</p><h3 class="rx-n">'+e(o.name)+'</h3>'+(o.blurb?'<p class="rx-b">'+e(o.blurb)+'</p>':'')+'<ul class="rx-facts">'+few+f.map(function(x){return '<li>'+e(x)+'</li>'}).join('')+'</ul><div class="rx-acts"><a class="rx-go" href="'+e(o.book)+'" target="_blank" rel="sponsored nofollow noopener" data-rx-book="exp_near" data-partner="'+e(o.partner)+'">'+e(o.cta)+'</a>'+(o.guide&&o.guideName?'<a class="rx-city" href="'+e(o.guide)+'">More in '+e(o.guideName)+'</a>':'')+'<button type="button" class="rx-share" data-rx-share aria-label="Share '+e(o.name)+'">${SHARE_SVG}<span>Share</span></button></div></div></article></li>'}
function paint(j,exact){if(!j||!j.offers||!j.offers.length){if(exact){box.hidden=false;sub.textContent='';out.innerHTML='<p>We do not have experiences to book within about 40 miles of you yet. Try searching a bigger city nearby, or see <a href="/christmas-events-for-kids">free Christmas events near you</a>.</p>'}return false}
var w=j.where&&!exact?(' around '+e(j.where)):exact?' of you':'';box.hidden=false;
sub.innerHTML=e(j.n)+' to book within about 40 miles'+w+'.';var ex=exact?'':'<div class="rx-exact"><p>Based on your internet connection, so it can be off by a town or two.</p><button type="button" class="rx-btn rx-btn--sm" data-rx-exact>${PIN_SVG}<span>Use my exact location</span></button></div>';
var ks=(j.kinds||[]).map(function(k){return '<li><a class="rx-chip" href="#'+e(k.key)+'">'+e(k.label)+' <small>'+e(k.n)+'</small></a></li>'}).join('');
out.innerHTML=ex+'<ul class="rx-cards" id="rx-near-cards" data-rx-clip="12" data-rx-label="near you" data-rx-ga="experience_near_more">'+j.offers.map(card).join('')+'</ul><p class="rx-nmore" hidden><button type="button" class="rx-btn rx-btn--ghost" data-rx-nmore aria-controls="rx-near-cards"></button></p>'+(j.guide?'<p class="rx-fine"><a class="rx-more" href="'+e(j.guide.path)+'">Everything in '+e(j.guide.name)+': experiences and free Christmas events →</a></p>':'')+(ks?'<ul class="rx-chips rx-chips--sm" aria-label="Kinds near you">'+ks+'</ul>':'');
deskFill(j);var x=out.querySelector('[data-rx-exact]')||sub.querySelector('[data-rx-exact]');if(x)x.addEventListener('click',exactLoc);var sn=R.querySelector('[data-rx-s="near"]');if(sn)sn.hidden=false;soon(box);order();if(R.__rxApply)R.__rxApply();return true}
function get(q,exact){return fetch('/experiences/near.json'+(q||''),{credentials:'omit'}).then(function(r){return r.json()}).then(function(j){var ok=paint(j,exact);if(ok)ga('experience_near_shown',{exact:!!exact,n:j.n});return ok})}
function jump(){box.hidden=false;box.scrollIntoView({behavior:'smooth',block:'start'})}
function exactLoc(){if(!navigator.geolocation){out.innerHTML='<p>Your browser cannot share a location. <a href="/christmas-events-for-kids" data-rtt-ss-open data-rtt-ss-how="exp_near_fail">Search your city or ZIP</a> instead.</p>';jump();return}
if(nb){nb.disabled=true;nt.textContent='Finding you…'}ga('experience_near',{});
navigator.geolocation.getCurrentPosition(function(p){get('?lat='+p.coords.latitude.toFixed(2)+'&lng='+p.coords.longitude.toFixed(2),true).then(function(){if(nb){nb.disabled=false;nt.textContent='Show experiences near me'}jump()}).catch(function(){if(nb){nb.disabled=false;nt.textContent='Show experiences near me'}})},
function(){if(nb){nb.disabled=false;nt.textContent='Show experiences near me'}out.innerHTML='<p>No problem. <a href="/christmas-events-for-kids" data-rtt-ss-open data-rtt-ss-how="exp_near_fail">Search your city or ZIP</a> instead.</p>';jump()},{timeout:10000,maximumAge:600000})}
if(nb)nb.addEventListener('click',exactLoc);
function trains(){var tb=R.querySelector('[data-rx-train-out]');if(!tb)return;var sub=R.querySelector('[data-rx-tsub]'),cta=R.querySelector('[data-rx-tcta]'),cl=R.querySelector('[data-rx-tcl]');
fetch('/christmas-train-rides/near.json',{credentials:'omit'}).then(function(r){return r.ok?r.json():null}).then(function(j){if(!j||!j.stName||!j.stRides||!j.stRides.length)return;
var li=j.stRides.map(function(t,i){var a=[t.town,t.mi?(t.mi+' mi'):''].filter(Boolean).join(' · '),b=[t.when,t.price].filter(Boolean).join(' · ');
return '<li><a href="'+e(t.url)+'" data-rx-tr="'+i+'"><b>'+e(t.name)+(t.polar&&!/polar/i.test(t.name)?' (The Polar Express)':'')+'</b><small>'+e(a)+'</small><small>'+(t.sold?'<span class="rx-tso">Sold out</span> · ':'')+e(b)+'</small></a></li>'}).join('');
li+='<li class="rx-tall"><a href="'+e(j.weekend)+'" data-rx-tr="weekend"><b>This weekend in '+e(j.stName)+' →</b></a></li>';
tb.innerHTML=li;tb.hidden=false;if(sub)sub.textContent=j.stN+' Christmas '+(j.stN===1?'train':'trains')+' in '+j.stName+', nearest first.';
if(cta){cta.setAttribute('href',j.guide);cl.innerHTML='All '+e(j.stN)+'<span class="rx-tcx"> in '+e(j.stName)+'</span>';cta.setAttribute('aria-label','All '+j.stN+' Christmas trains in '+j.stName)}
ga('experience_trains_shown',{st:j.stName,n:j.stN})}).catch(function(){})}
R.addEventListener('click',function(ev){var a=ev.target.closest&&ev.target.closest('#train a[href]');if(a)ga('experience_train_click',{to:a.getAttribute('href'),pill:a.getAttribute('data-rx-tr')||'cta'})});
var started=0;function auto(){if(started)return;started=1;get('',false).catch(function(){});trains()}
if('requestIdleCallback' in window)requestIdleCallback(auto,{timeout:1500});else setTimeout(auto,600);
var W='',A='',fc=R.querySelector('[data-rx-fcount]');
/* Dec 10 2026: Near you shows 12 cards, then "See all N" (N counts what fits the filters). */
/* Dec 10 2026: long card lists show N cards, then "See all X" (X counts what fits the When and Who filters).
   A list opts in with data-rx-clip="N"; the button sits in the .rx-nmore right after it. Used by Near you (12) and Our picks (3). */
function clipList(ul){var n=+ul.getAttribute('data-rx-clip')||12,open=ul.getAttribute('data-open')==='1',lis=[].slice.call(ul.children).filter(function(li){return !li.classList.contains('rx-off')}),k=0;
[].forEach.call(ul.children,function(li){li.classList.remove('rx-clip')});lis.forEach(function(li){if(!open&&++k>n)li.classList.add('rx-clip')});
var p=ul.nextElementSibling,b=p&&p.querySelector('[data-rx-nmore]');if(!b)return;p.hidden=open||lis.length<=n;b.textContent='See all '+lis.length+' '+(ul.getAttribute('data-rx-label')||'')}
function clipNear(){[].forEach.call(R.querySelectorAll('ul[data-rx-clip]'),clipList)}
R.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-rx-nmore]');if(!b)return;var ul=document.getElementById(b.getAttribute('aria-controls'));if(!ul)return;var first=ul.querySelector('li.rx-clip');ul.setAttribute('data-open','1');clipList(ul);ga(ul.getAttribute('data-rx-ga')||'experience_more',{});if(first){var a=first.querySelector('a[href],button');if(a)a.focus({preventScroll:true})}});
/* Dec 10 2026: filters When, Who, Price and a Sort; Reset; section cards hydrate from their <template> on demand. */
var P='',S='';
function hydrate(sc){var did=0;[].forEach.call((sc||R).querySelectorAll('template[data-rx-tpl]'),function(t){t.parentNode.replaceChild(t.content.cloneNode(true),t);did=1});if(did){soon(sc||R);order()}}
function fitP(li){if(!P)return true;var v=li.getAttribute('data-p');if(v===''||v==null)return false;v=+v;return P==='0'?v===0:v<+P}
function nAct(){return (W?1:0)+(A?1:0)+(P?1:0)+(S?1:0)}
function apply(){var any=W||A||P;if(any)hydrate();var shown=0,tot=0;[].forEach.call(R.querySelectorAll('.rx-cards>li[data-w]'),function(li){var ok=(!W||(' '+li.getAttribute('data-w')+' ').indexOf(' '+W+' ')>-1)&&(!A||(' '+li.getAttribute('data-a')+' ').indexOf(' '+A+' ')>-1)&&fitP(li);li.classList.toggle('rx-off',!ok);tot++;if(ok)shown++});
[].forEach.call(R.querySelectorAll('.rx-s'),function(sc){if(!sc.querySelector('.rx-cards>li[data-w]'))return;var m=sc.querySelectorAll('.rx-cards>li[data-w]:not(.rx-off)').length;sc.classList.toggle('rx-none',!m);if(any){sc.classList.add('is-open');var d=sc.querySelector('details[data-rx-sec]');if(d&&!d.open)d.open=true}var fm=sc.querySelector('[data-rx-fm]');if(fm)fm.textContent=any?'· '+m+' fit':''});
var msg=any?(shown?shown+' of '+tot+' experiences on this page fit.':'Nothing on this page fits all of these. Try another day or price, or Reset.'):'',fm2=R.querySelector('[data-rx-fcm]');if(fm2)fm2.textContent=msg;
var rs=R.querySelector('[data-rx-reset]'),na=nAct();if(rs){rs.hidden=!na;rs.querySelector('[data-rx-nact]').textContent='('+na+')'}
clipNear();if(fc)fc.textContent=msg}
function key(li,by){if(by==='soon')return li.getAttribute('data-d')||'9999-99';if(by==='cheap'){var v=li.getAttribute('data-p');return v===''||v==null?1e9:+v}if(by==='near'){var m=li.getAttribute('data-mi');return m?+m:1e9}return +li.getAttribute('data-i')}
function order(){[].forEach.call(R.querySelectorAll('ul.rx-cards'),function(ul){var lis=[].slice.call(ul.children);if(!lis.length||!lis[0].hasAttribute('data-w'))return;lis.forEach(function(li,i){if(!li.hasAttribute('data-i'))li.setAttribute('data-i',i)});
var by=S==='near'&&!lis[0].hasAttribute('data-mi')?'':S;lis.sort(function(a,b){var x=key(a,by),y=key(b,by);return x<y?-1:x>y?1:(+a.getAttribute('data-i'))-(+b.getAttribute('data-i'))});lis.forEach(function(li){ul.appendChild(li)})});clipNear()}
function press(attr,b){[].forEach.call(R.querySelectorAll('['+attr+']'),function(x){x.setAttribute('aria-pressed',String(x===b))})}
R.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-rx-w],[data-rx-a],[data-rx-p],[data-rx-s],[data-rx-reset],[data-rx-bnear]');if(!b||!R.contains(b))return;
if(b.hasAttribute('data-rx-bnear')){exactLoc();return}
if(b.hasAttribute('data-rx-reset')){W=A=P=S='';['data-rx-w','data-rx-a','data-rx-p','data-rx-s'].forEach(function(at){press(at,R.querySelector('['+at+'=""]'))});order();apply();ga('experience_filter_reset',{});return}
if(b.hasAttribute('data-rx-s')){S=b.getAttribute('data-rx-s');press('data-rx-s',b);if(S)hydrate();order();apply();ga('experience_sort',{by:S||'ours'});return}
if(b.hasAttribute('data-rx-p')){P=b.getAttribute('data-rx-p');press('data-rx-p',b)}else if(b.hasAttribute('data-rx-w')){W=b.getAttribute('data-rx-w');press('data-rx-w',b)}else{A=b.getAttribute('data-rx-a');press('data-rx-a',b)}
apply();ga('experience_filter',{when:W||'any',who:A||'anyone',price:P||'any'})});
/* Today and Tomorrow tags from the next open date, in the visitor's own day */
function ymd(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
var T0=new Date(),TD=ymd(T0),TM=ymd(new Date(T0.getFullYear(),T0.getMonth(),T0.getDate()+1));
function soon(root){[].forEach.call((root||R).querySelectorAll('.rx-cards>li[data-d]'),function(li){if(li.__s)return;li.__s=1;var d=li.getAttribute('data-d'),t=d===TD?'Today':d===TM?'Tomorrow':'';if(!t)return;var f=li.querySelector('.rx-facts');if(f)f.insertAdjacentHTML('afterbegin','<li class="rx-soon">'+t+'</li>')})}
/* Share: the phone's share sheet, or copy the link */
R.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-rx-share]');if(!b)return;var c=b.closest('.rx-card'),n=c&&c.querySelector('.rx-n'),k=c&&c.querySelector('.rx-k');var id=c&&c.id?c.id.replace(/^n(?=x-)/,''):'';var url=location.origin+location.pathname+(id?'#'+id:'');var data={title:n?n.textContent:'Christmas experience',text:(n?n.textContent:'')+(k?' ('+k.textContent+')':'')+' on Rally Takes the Train',url:url};
ga('experience_share',{item_name:data.title,how:navigator.share?'sheet':'copy'});if(navigator.share){navigator.share(data).catch(function(){})}else if(navigator.clipboard){navigator.clipboard.writeText(url).then(function(){var sp=b.querySelector('span');if(sp){sp.textContent='Link copied';setTimeout(function(){sp.textContent='Share'},2000)}})}});
/* Picks: "More about this pick" on phones */
R.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-rx-wmore]');if(!b)return;var dl=b.previousElementSibling,o=dl.classList.toggle('is-open');b.setAttribute('aria-expanded',String(o));b.textContent=o?'Less':'More about this pick'});
/* Back to top, after two screens */
/* Hotel bar on phones: shows once the hero is passed, until closed (kept closed for the visit) */
var hb=R.querySelector('[data-rx-hotel]'),hbOff=false,hbSeen=false;try{hbOff=sessionStorage.getItem('rx-hotel-x')==='1'}catch(x){}
function hbLift(){if(!hb||hb.hidden)return;var H=innerHeight,top=H,sel='.rpl-bar,ins.adsbygoogle[data-anchor-status="displayed"],[data-anchor-status="displayed"],.adsbygoogle-noablate[data-anchor-shown="true"],#rtt-live-peek,.rxp-peek.in';
[].forEach.call(document.querySelectorAll(sel),function(el){if(el===hb||hb.contains(el))return;var cs=getComputedStyle(el);if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity===0)return;var r=el.getBoundingClientRect();if(r.height<8||r.width<60||r.bottom<H-200||r.top>H)return;if(r.top<top)top=r.top});
var b=Math.max(8,Math.round(H-top+8));if(hb.__b!==b){hb.__b=b;hb.style.bottom='calc('+b+'px + env(safe-area-inset-bottom))';R.style.setProperty('--rx-hb',(b+64)+'px')}}
setInterval(hbLift,1200);
function hbCheck(){if(!hb||hbOff)return;var on=matchMedia('(max-width:640px)').matches&&scrollY>Math.min(600,innerHeight*.7);if(on===!hb.hidden)return;hb.hidden=!on;R.classList.toggle('has-hotel',on);if(on)hbLift();if(on&&!hbSeen){hbSeen=true;ga('experience_hotel_cta_shown',{})}}
if(hb){addEventListener('scroll',hbCheck,{passive:true});addEventListener('resize',hbCheck);hbCheck();
hb.querySelector('[data-rx-hotel-go]').addEventListener('click',function(){ga('experience_hotel_cta_click',{link_url:this.href})});
hb.querySelector('[data-rx-hotel-x]').addEventListener('click',function(){hbOff=true;hb.hidden=true;R.classList.remove('has-hotel');try{sessionStorage.setItem('rx-hotel-x','1')}catch(x){}ga('experience_hotel_cta_close',{})})}
var tb2=R.querySelector('[data-rx-top]'),topOn=false;if(tb2){tb2.addEventListener('click',function(){scrollTo({top:0,behavior:'smooth'});ga('experience_top',{})});addEventListener('scroll',function(){var on=scrollY>innerHeight*2;if(on!==topOn){topOn=on;tb2.hidden=!on}},{passive:true})}
/* A shared link to a card: open its section, scroll to it, mark it */
function toHash(){var h=location.hash;if(!/^#x-[a-z0-9-]+$/.test(h))return;if(!document.getElementById(h.slice(1)))hydrate();var c=document.getElementById(h.slice(1));if(!c){var nb2=R.querySelector('#near');return}var d=c.closest('details');if(d&&!d.open)d.open=true;var li=c.closest('li');if(li){li.classList.remove('rx-clip','rx-off')}c.classList.add('rx-hit');setTimeout(function(){c.scrollIntoView({block:'center'})},60)}
toHash();addEventListener('hashchange',toHash);soon(R);
R.__rxApply=apply;clipNear();
/* Keep the filter bar tight under the site header, whatever height the header and the nav bar have right now */
var bar=R.querySelector('[data-rx-filt]'),tk=0;
function hug(){tk=0;var b=0;[].forEach.call(document.querySelectorAll('header#header,#rtt-hn,.header-announcement-bar-wrapper'),function(h){var r=h.getBoundingClientRect(),cs=getComputedStyle(h);if(r.height&&r.bottom>0&&(cs.position==='fixed'||cs.position==='sticky'||h.closest('header#header')||cs.position==='absolute'))b=Math.max(b,r.bottom)});
R.style.setProperty('--rx-top',Math.max(0,Math.round(b))+'px');if(bar){var br=bar.getBoundingClientRect();bar.classList.toggle('is-stuck',br.top<=Math.round(b)+1)}}
function onS(){if(!tk){tk=1;requestAnimationFrame(hug)}}
addEventListener('scroll',onS,{passive:true});addEventListener('resize',onS);hug();setTimeout(hug,800);
var asLoaded=0;function adIn(d){var box=d.querySelector('[data-rx-ad]');if(!box||box.firstChild)return;
if(!asLoaded){asLoaded=1;var sc=document.createElement('script');sc.async=true;sc.crossOrigin='anonymous';sc.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${AS_CLIENT}';document.head.appendChild(sc)}
box.innerHTML='<small>Advertisement</small><ins class="adsbygoogle" style="display:block" data-ad-format="fluid" data-ad-layout-key="${AS_LAYOUT}" data-ad-client="${AS_CLIENT}" data-ad-slot="${AS_SLOT}"></ins>';
try{(window.adsbygoogle=window.adsbygoogle||[]).push({})}catch(x){}}
[].forEach.call(R.querySelectorAll('details[data-rx-sec]'),function(d){d.addEventListener('toggle',function(){if(!d.open)return;hydrate(d);adIn(d);ga('experience_section_open',{section:d.getAttribute('data-rx-sec')})})});
function openTo(h){if(!/^#[a-z][\w-]*$/.test(h||''))return;var t=R.querySelector(h);var d=t&&t.querySelector('details[data-rx-sec]');if(d&&!d.open)d.open=true}
R.addEventListener('click',function(ev){var a=ev.target.closest&&ev.target.closest('a[href^="#"]');if(a)openTo(a.getAttribute('href'))});
/* Dec 10 2026: one GA4 event per paid booking click, named by seller (GA4 names allow letters, digits and underscores
   only): experiences_fareharbor_paid and experiences_viator_paid. Capture phase, so it fires before the booking sheet
   takes the click; the cards painted later by Near you are covered too. */
document.addEventListener('click',function(ev){var a=ev.target.closest&&ev.target.closest('a[href*="/__rtt/book/"]');if(!a||!R.contains(a))return;
var h=a.getAttribute('href')||'',id='';try{id=decodeURIComponent(h.split('/__rtt/book/')[1].split('?')[0])}catch(x){}
var p=id.split(':')[0];if(p!=='fareharbor'&&p!=='viator')return;var fm=/[?&]from=([^&#]*)/.exec(h),sec=a.closest('[data-rx-sec],section[id]'),card=a.closest('article'),nm=card&&card.querySelector('.rx-n');
var dv=DESK()?'desktop':'mobile';if(!/[?&]from=[^&#]*-(d|m)(&|#|$)/.test(h)&&fm){h=h.replace('from='+fm[1],'from='+fm[1]+(dv==='desktop'?'-d':'-m'));a.setAttribute('href',h)}
ga('experiences_'+p+'_paid',{offer_id:id,partner:p,placement:fm?fm[1]:'',section:sec?(sec.getAttribute('data-rx-sec')||sec.id):'',item_name:(a.getAttribute('data-name')||(nm?nm.textContent:'')).slice(0,100),device:dv,link_url:location.origin+h});
if(p==='fareharbor'&&!ev.ctrlKey&&!ev.metaKey&&!ev.shiftKey&&!ev.button&&SHEET){ev.preventDefault();ev.stopPropagation();sheet(a,{id:id,from:fm?fm[1]:'',name:(a.getAttribute('data-name')||(nm?nm.textContent:'')).slice(0,100),price:+((a.closest('li')||a).getAttribute('data-p')||a.getAttribute('data-p')||0)})}},true);
/* Dec 10 2026 (desktop conversion): on a desktop, FareHarbor opens in a booking window on this page (FareHarbor allows
   framing), not a new tab; the address is still /__rtt/book/<offer>, so the click is counted and our referral tags and
   FareHarbor's GA4 linking ride along. Dec 10 evening (Matt: "all links open in new tab not on page"): every screen size now, full screen on a phone; Viator keeps a new tab. Close: the button, Escape, a click outside, or Back.
   Matt switched the weekend pages back to a new tab on Dec 9; this is for /experiences on desktop only (SHEET to turn off). */
/* Dec 11 2026 (Matt: "make sure fareharbor clicks from experiences are opening in a new tab"): off; every booking link
   opens a new tab again (target=_blank), still through /__rtt/book so the click is counted. Set true to bring the window back. */
var SHEET=false;function DESK(){return matchMedia('(min-width:1024px) and (hover:hover)').matches}
var bk=null,bkF=null,bkOpen=false,bkBack=null;
function bkClose(m,back){if(!bkOpen)return;bkOpen=false;bk.hidden=true;bkF.src='about:blank';document.documentElement.style.overflow='';try{window.rttBk.close(m)}catch(x){}if(back!==false&&history.state&&history.state.rxBk)history.back();if(bkBack)try{bkBack.focus({preventScroll:true})}catch(x){}}
function sheet(a,o){if(!bk){bk=document.createElement('div');bk.id='rx-bk';bk.hidden=true;bk.innerHTML='<div class="rx-bk-p" role="dialog" aria-modal="true" aria-labelledby="rx-bk-t"><div class="rx-bk-bar"><button type="button" class="rx-bk-x">← Back to experiences</button><span class="rx-bk-t" id="rx-bk-t"></span><a class="rx-bk-nt" target="_blank" rel="sponsored nofollow noopener">Open in a new tab</a></div><iframe class="rx-bk-f" title="Book this experience" allow="payment"></iframe></div>';document.body.appendChild(bk);bkF=bk.querySelector('iframe');
bk.querySelector('.rx-bk-x').onclick=function(){bkClose('back_button')};bk.addEventListener('click',function(e){if(e.target===bk)bkClose('outside')});
bk.querySelector('.rx-bk-nt').addEventListener('click',function(){try{window.rttBk.newTab()}catch(x){}bkClose('new_tab')});
bkF.addEventListener('load',function(){if(bkOpen&&bkF.src!=='about:blank')try{window.rttBk.step()}catch(x){}});
addEventListener('keydown',function(e){if(e.key==='Escape'&&bkOpen)bkClose('escape')});addEventListener('popstate',function(){if(bkOpen)bkClose('browser_back',false)})}
var src=a.getAttribute('href');try{src=window.rttBk.link(src)}catch(x){}
bkBack=a;bk.querySelector('#rx-bk-t').textContent=o.name;var nt=bk.querySelector('.rx-bk-nt');nt.href=src;
try{window.rttBk.open({surface:'experiences',lightframe:DESK()?'sheet':'sheet_mobile',placement:o.from,id:o.id,name:o.name,partner:(o.id.split(':')[1]||''),price:o.price,cur:'USD',kind:'christmas_experience',page_type:'experiences'})}catch(x){}
bkF.src=src;bk.hidden=false;bkOpen=true;document.documentElement.style.overflow='hidden';try{history.pushState({rxBk:1},'')}catch(x){}bk.querySelector('.rx-bk-x').focus()}
/* Hero column and right rail, filled from Near you: this weekend first, then soonest */
function mini(o,from,th){return '<li><a class="rx-mini" href="'+e(String(o.book).replace('from=exp_near','from='+from))+'" target="_blank" rel="sponsored nofollow noopener" data-partner="'+e(o.partner)+'" data-rx-book="'+from+'" data-name="'+e(o.name)+'" data-p="'+(o.p==null?'':e(o.p))+'">'+(th&&o.image?'<img src="'+e(o.image)+'" alt="" width="56" height="56" loading="lazy" onerror="this.remove()">':'')+'<span class="rx-mini-t"><span class="rx-mini-n">'+e(o.name)+'</span><span class="rx-mini-m">'+e([o.price,o.next?new Date(o.next+'T12:00:00Z').toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric',timeZone:'UTC'}):''].filter(Boolean).join(' · '))+'</span></span><span class="rx-mini-go" aria-hidden="true">Book</span></a></li>'}
function deskFill(j){if(!j||!j.offers||!j.offers.length)return;var wk=j.offers.filter(function(o){return /(^| )w( |$)/.test(o.w||'')}),rest=j.offers.filter(function(o){return wk.indexOf(o)<0}).sort(function(a,b){return (a.next||'9').localeCompare(b.next||'9')});var all6=wk.concat(rest),top=all6.slice(0,3),more=all6.slice(3,6),isWk=wk.length>0;
var hn=R.querySelector('[data-rx-hnear]');if(hn){hn.querySelector('[data-rx-hnear-list]').innerHTML=top.map(function(o){return mini(o,'exp_hero',true)}).join('');hn.querySelector('[data-rx-hnear-h]').textContent=(isWk?'Book this weekend':'Book soon')+(j.where&&!j.exact?' near '+j.where:' near you');hn.querySelector('[data-rx-hnear-all]').textContent='See all '+j.n+' near you →';if(!hn.__s){hn.__s=1;ga('experience_hero_near_shown',{n:j.n})}}
var rp=R.querySelector('[data-rx-rp-list]');if(rp){var two=more.length&&DESK();rp.innerHTML=(two?more:top).map(function(o){return mini(o,'exp_rail',false)}).join('');var rh=R.querySelector('[data-rx-rp-h]');if(rh)rh.textContent=two?'More near you':(isWk?'Open this weekend near you':'Coming up near you')}}
R.addEventListener('click',function(ev){var a=ev.target.closest&&ev.target.closest('[data-rx-hotel-go="hero"],[data-rx-hotel-go="rail"]');if(a)ga('experience_hotel_cta_click',{link_url:a.href,placement:a.getAttribute('data-rx-hotel-go')})});
if(location.hash&&/^#[a-z]+$/.test(location.hash))openTo(location.hash);
var f=R.querySelector('[data-rx-notify]'),msg=R.querySelector('[data-rx-msg]');
if(f)f.addEventListener('submit',function(ev){ev.preventDefault();var em=f.email.value.trim();if(!em)return;var b=f.querySelector('button');b.disabled=true;
fetch('${REQ}',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({email:em,wants:'Experiences hub: tell me when next season opens',page:location.pathname,nl:1,src:'experiences',hp:f.company.value,t:Math.round(performance.now())})}).then(function(r){return r.json()}).then(function(j){
msg.textContent=j&&j.ok?'Thank you. We will email you when the new season opens.':'That email did not look right. Try again?';b.disabled=false;if(j&&j.ok){f.reset();ga('experience_notify',{})}}).catch(function(){msg.textContent='Something went wrong. Try again?';b.disabled=false})});
})();`;
}

// ---------- structured data ----------
// One node per experience printed on the page, and only those: markup has to match what a reader can see.
export function tripLd(o, url, isPick) {
  const sec = sectionOf(o.sec), img = image(o.image);
  const place = String(o.place || "").replace(/^(Near|Outside) /i, "");
  const node = {
    "@type": "TouristTrip", "@id": url + "#" + cardId(o), name: o.name, description: (isPick && PICK_BY_ID.has(o.id)) ? PICK_BY_ID.get(o.id).why : o.blurb, url: url + "#" + cardId(o),
    ...(img ? { image: img } : {}),
    ...(sec ? { touristType: sec.label } : {}),
    ...(o.operator ? { provider: { "@type": "Organization", name: o.operator } } : {}),
    itinerary: { "@type": "Place", name: o.place || place,
      address: { "@type": "PostalAddress", ...(place ? { addressLocality: place } : {}), ...(o.cc === "US" && o.region ? { addressRegion: o.region } : {}), addressCountry: o.cc },
      ...(o.lat != null && o.lng != null ? { geo: { "@type": "GeoCoordinates", latitude: o.lat, longitude: o.lng } } : {}) },
    offers: { "@type": o.price_high > o.price_low && o.price_low > 0 ? "AggregateOffer" : "Offer", url: SITE + bookHref(o, "exp_ld"), description: priceText(o), availability: "https://schema.org/InStock", availabilityStarts: o.next,
      ...(o.price_high > o.price_low && o.price_low > 0 ? { lowPrice: String(o.price_low), highPrice: String(o.price_high), priceCurrency: o.currency || "USD" } : o.price_low > 0 ? { price: String(o.price_low), priceCurrency: o.currency || "USD" } : {}),
      ...(o.basis === "group" ? { eligibleQuantity: { "@type": "QuantitativeValue", unitText: "group" } } : {}) },
    additionalProperty: [o.duration ? { "@type": "PropertyValue", name: "Duration", value: o.duration } : null, o.ages ? { "@type": "PropertyValue", name: "Ages", value: agesText(o.ages) } : null,
      { "@type": "PropertyValue", name: "Next date", value: o.next }].filter(Boolean),
  };
  return node;
}
export function shownLists(M) {
  const lists = [];
  if (M.picks.length) lists.push({ key: "picks", name: "Our picks this week", items: M.picks });
  for (const s of M.sections) if (s.printed) lists.push({ key: s.key, name: s.label, items: s.cards });
  if (M.gifts && M.gifts.length >= MIN_SECTION) lists.push({ key: "gift", name: "Give an experience for Christmas", items: M.gifts });
  return lists;
}
export function ldJson(M, url) {
  const qa = faq(M);
  const lists = shownLists(M), seen = new Set(), shown = [];
  for (const l of lists) for (const o of l.items) if (!seen.has(o.id)) { seen.add(o.id); shown.push(o); }
  const strip = (h) => String(h).replace(/<[^>]+>/g, "");
  const graph = [
    { "@type": "CollectionPage", "@id": url + "#page", url, name: h1Text(M),
      description: describe(M), dateModified: M.at, inLanguage: "en-US", isPartOf: { "@id": SITE + "/#website" },
      about: M.sections.filter((s) => s.n).map((s) => ({ "@type": "Thing", name: s.label })),
      author: [{ "@type": "Person", name: "Kelsey Cecil", url: SITE + "/our-story" }, { "@type": "Person", name: "Matt Cecil", url: SITE + "/our-story" }],
      breadcrumb: { "@id": url + "#crumbs" }, mainEntity: lists.map((l) => ({ "@id": url + "#list-" + l.key })) },
    { "@type": "BreadcrumbList", "@id": url + "#crumbs", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" }, { "@type": "ListItem", position: 2, name: "Christmas experiences", item: url }] },
    ...lists.map((l) => ({ "@type": "ItemList", "@id": url + "#list-" + l.key, name: l.name, numberOfItems: l.items.length,
      itemListElement: l.items.map((o, i) => ({ "@type": "ListItem", position: i + 1, item: { "@id": url + "#" + cardId(o) } })) })),
    ...shown.map((o) => tripLd(o, url, M.picks.includes(o))),
    { "@type": "FAQPage", "@id": url + "#questions", mainEntity: qa.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: strip(a) } })) },
  ];
  return `<script type="application/ld+json" id="rtt-rx-ld">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c")}</script>`;
}

// Dec 10 2026 (Matt: "use super metrics to improve the seo title and description ... and h1"). Search Console, last 28
// days: "christmas experiences near me" (292 impressions, no page of ours owns it, average position 7.4),
// "christmas experience" (72), "christmas experience 2026" (43), "christmas experiences for kids near me" (48). The much
// bigger "christmas activities near me" (8,221) and "christmas things to do near me" (2,133) are local searches the city
// guides already rank for (Pittsburgh, Cincinnati, Columbus and others), so this page does not chase them: it takes
// "experiences", the year, and "to book" (paid things you reserve), which keeps it apart from the free events pages.
// Titles stay under 60 characters and descriptions under 160, so Google shows them whole.
// Dec 10 2026: the description leads with "near you" (the near-me searches) and names breakfast with Santa (about 3,400
// impressions a month across its variants, and the page has the bookable ones), and ends on today, matching the Today tags.
export function describe(M) {
  const T = M.total;
  return M.season.on
    ? `${fmtN(T.n)} Christmas experiences near you: breakfast with Santa, lights tours, sleigh rides and holiday cruises for kids, families and couples, open to book today.`
    : `Plan Christmas ${M.season.year}: lights tours, Santa, sleigh rides and holiday cruises for kids, families and couples, and how to hear first when dates open.`;
}
export function title(M) {
  return M.season.on ? `Christmas Experiences Near Me ${M.season.year}: Tours, Santa & Lights` : `Christmas Experiences ${M.season.year}: Lights Tours, Santa & More`;
}
export const h1Text = (M) => M.season.on ? "Christmas Experiences to Book Near You" : `Christmas Experiences ${M.season.year}: Plan Ahead`;

// ---------- markdown twin ----------
export function markdown(M) {
  const T = M.total, out = [];
  const line = (o) => `- **${o.name}** (${String(o.place || "").replace(/^Near /, "near ")}). ${o.blurb} ${[priceText(o), o.duration, agesText(o.ages), "Next date " + shortDate(o.next)].filter(Boolean).join(" · ")}. Book: ${SITE}${bookHref(o, "exp_md")}`;
  out.push(`# ${title(M)}`, "", `By Kelsey and Matt Cecil, the parents behind Rally Takes the Train. Updated ${longDate(M.at.slice(0, 10))}.`, "",
    `${fmtN(T.n)} Christmas experiences in ${plural(T.countries, "country", "countries")}${M.season.on ? `, ${fmtN(T.beforeXmas)} still bookable before Christmas` : ""}. Christmas train rides are in a separate guide: ${SITE}/christmas-train-rides`, "",
    "We earn a commission when you book through our links, at no extra cost to you.", "");
  if (M.season.on) out.push("## Our number 1 recommendation: book a Christmas train ride", "", `If you book one Christmas experience this year, make it a Christmas train. Most bring Santa on board, with cocoa, carols or a story on the way. Find Christmas train rides near you: ${SITE}/christmas-train-rides (by state: ${SITE}/blog/christmas-train-rides-by-state).`, "");
  if (M.picks.length) out.push("## Our picks this week", "", ...M.picks.map(line), "");
  out.push("## Experiences by type", "", ...M.sections.filter((s) => s.n).map((s) => `- ${s.label}: ${fmtN(s.n)} to book in ${s.countries} countries${s.usMedian ? `, about ${money(s.usMedian, "USD")} a person in the US` : ""}`), "");
  for (const s of M.sections.filter((x) => x.printed)) out.push(`## ${s.label}`, "", s.intro, "", ...s.cards.map(line), "");
  out.push("## By city", "", ...M.places.map((g) => `- ${g.name}: ${SITE}${g.path} (${g.n} experiences)`), "");
  out.push("## Questions parents ask", "", ...faq(M).flatMap(([q, a]) => [`### ${q}`, "", a.replace(/<a href="([^"]+)">([^<]+)<\/a>/g, `$2 (${SITE}$1)`), ""]));
  return out.join("\n");
}

// ---------- near you (approximate location, no permission prompt) ----------
let MEM = null; // { at, M } reused across requests in this isolate for 10 minutes
export function expReset() { MEM = null; GUIDE_NAMES = new Map(); } // tests
async function modelCached(db, now) {
  if (MEM && now - MEM.at < 6e5) return MEM.M;
  const M = expModel(await expData(db, now));
  if (M.total.n >= MIN_TOTAL) MEM = { at: now, M };
  return M;
}
const NEAR_MAX = 120;
export function nearFrom(M, pt, where) {
  const R = 60;
  const xs = M.all.filter((o) => o.lat != null && o.lng != null).map((o) => ({ o, km: kmBetween(pt.lat, pt.lng, o.lat, o.lng) })).filter((x) => x.km <= R);
  xs.sort((a, b) => (a.km > 25) - (b.km > 25) || (b.o.provider === "fareharbor") - (a.o.provider === "fareharbor") || b.o.ok - a.o.ok || b.o.clicks - a.o.clicks || a.km - b.km);
  // Dec 10 2026 (Matt: "it should show all the experiences when i have my location"): every experience within reach,
  // up to NEAR_MAX. The first six stay one per operator so the top row is varied; the rest follow in the same order.
  const ops = new Set(), out = [], rest = [];
  for (const x of xs) {
    const op = x.o.operator || x.o.id;
    if (out.length < 6 && !ops.has(op)) { ops.add(op); out.push(x); } else rest.push(x);
  }
  out.push(...rest.slice(0, NEAR_MAX - out.length));
  const g = M.allGuides.filter((c) => c.lat != null).map((c) => ({ c, km: kmBetween(pt.lat, pt.lng, c.lat, c.lng) })).filter((x) => x.km <= 80).sort((a, b) => a.km - b.km)[0];
  const secs = {};
  for (const x of xs) if (x.o.sec) secs[x.o.sec] = (secs[x.o.sec] || 0) + 1;
  return {
    ok: 1, where: where || "", n: xs.length, guide: g ? { name: String(g.c.name).split(",")[0], path: g.c.path, n: g.c.n } : null,
    kinds: EXP_SECTIONS.filter((s) => secs[s.key]).map((s) => ({ key: s.key, label: s.short, n: secs[s.key] })),
    offers: out.map(({ o, km }) => ({
      name: o.name, place: o.place, blurb: o.ok ? o.blurb : "", price: priceText(o), duration: o.duration || "", ages: agesText(o.ages),
      next: o.next, mi: Math.max(1, Math.round(km * 0.621)), image: image(o.image), srcset: srcset(o.image), p: usdLow(o), cid: cardId(o), book: bookHref(o, "exp_near"), partner: o.provider,
      cta: o.cta || "Get tickets", w: o.when, a: o.aud, left: o.left, sec: (sectionOf(o.sec) || {}).short || "Experience", guide: o.city_path || "", guideName: GUIDE_NAMES.get(o.city_path) || "",
    })),
  };
}
async function expNear(request, env, now) {
  const u = new URL(request.url), cf = request.cf || {};
  let lat = parseFloat(u.searchParams.get("lat")), lng = parseFloat(u.searchParams.get("lng")), where = "", exact = true;
  if (!isFinite(lat) || !isFinite(lng)) { exact = false; lat = parseFloat(cf.latitude); lng = parseFloat(cf.longitude); where = cf.city || ""; }
  const H = { "content-type": "application/json; charset=utf-8", "cache-control": "private, max-age=600", "x-robots-tag": "noindex", vary: "cf-connecting-ip" };
  if (!isFinite(lat) || !isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) return new Response('{"ok":1,"n":0,"offers":[]}', { headers: H });
  const M = await modelCached(env.OFFERS_DB, now);
  if (!GUIDE_NAMES.size) GUIDE_NAMES = new Map(M.allGuides.map((g) => [g.path, String(g.name).split(",")[0]]));
  const j = nearFrom(M, { lat: Math.round(lat * 100) / 100, lng: Math.round(lng * 100) / 100 }, where);
  j.exact = exact;
  return new Response(JSON.stringify(j), { headers: H });
}

// ---------- shell + serve ----------
async function shellHtml(request, env) {
  const hd = new Headers();
  for (const k of ["user-agent", "accept", "accept-language"]) { const v = request.headers.get(k); if (v) hd.set(k, v); }
  if (!hd.get("accept")) hd.set("accept", "text/html");
  try {
    const r = await fetch(new Request(new URL("/our-story", request.url).toString(), { headers: hd }), { cf: { cacheEverything: true, cacheTtl: 300 } });
    if (r.ok && (r.headers.get("content-type") || "").includes("text/html")) {
      const h = await r.text();
      if (h.includes('<main id="page"')) return h;
    }
  } catch (e) {}
  try {
    const kv = env && env.RTT_ASSETS, v = kv && await kv.get("tr-shell/any");
    if (v && v.includes('<main id="page"')) return v;
  } catch (e) {}
  return null;
}

// Dec 10 2026, Matt: no LeadConnector (GHL) chat widget on this page. The shell page carries its loader.
export function noChatWidget(html) {
  return html.replace(/<script\b[^>]*leadconnectorhq\.com[^>]*>\s*<\/script>/gi, "").replace(/<script\b[^>]*\bsrc="[^"]*msgsndr[^"]*"[^>]*>\s*<\/script>/gi, "")
    .replace("</head>", "<style id=\"rtt-rx-nochat\">chat-widget{display:none!important}</style></head>");
}
// One robots tag, ours: noindex for filtered copies, otherwise index with large image previews and full snippets.
function robotsTag(t, noindex) {
  return t.replace(/<meta name="robots"[^>]*>/g, "").replace("</head>", noindex ? '<meta name="robots" content="noindex, follow"></head>' : '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1"></head>');
}
export async function expServe(request, env, ctx, deps) {
  const u = new URL(request.url), method = request.method;
  if (u.pathname === EXP_PATH + "/") return new Response(null, { status: 301, headers: { location: SITE + EXP_PATH + u.search, "cache-control": "public, max-age=3600" } });
  const db = env && env.OFFERS_DB;
  if (!db) return null;
  if (u.pathname === EXP_NEAR) return expNear(request, env, Date.now());
  const isMd = u.pathname.endsWith(".md"), now = Date.now();
  const key = `https://rtt-exp.internal/${isMd ? "md" : "html"}?t=${Math.floor(now / 6e5)}&v=${VERSION}&b=${(deps && deps.build) || ""}`;
  const noindex = !isMd && (!EXP_INDEXABLE || u.search.length > 1);
  const H = (ct, extra) => ({ "content-type": ct, "cache-control": "no-cache", "x-rtt-exp": "1", ...extra });
  try {
    const hit = await caches.default.match(key);
    if (hit) {
      let t = await hit.text();
      if (!isMd) t = robotsTag(t, noindex);
      return new Response(method === "HEAD" ? null : t, { headers: H(isMd ? "text/markdown; charset=utf-8" : "text/html; charset=utf-8", isMd ? { link: `<${SITE}${EXP_PATH}>; rel="canonical"`, "x-robots-tag": "noindex" } : noindex ? { "x-robots-tag": "noindex, follow" } : {}) });
    }
  } catch (e) {}
  const M = await modelCached(db, now);
  const lastKey = `https://rtt-exp.internal/last-${isMd ? "md" : "html"}?v=${VERSION}`;
  if (M.total.n < MIN_TOTAL) {
    // Data looks broken (refresh outage, stale availability): serve the last good build instead of an empty page.
    try {
      const last = await caches.default.match(lastKey);
      if (last) return new Response(method === "HEAD" ? null : (isMd || typeof last.body !== "string" ? last.body : robotsTag(last.body, noindex)), { headers: H(isMd ? "text/markdown; charset=utf-8" : "text/html; charset=utf-8", { "x-rtt-exp": "last-good", ...(isMd || noindex ? { "x-robots-tag": isMd ? "noindex" : "noindex, follow" } : {}) }) });
    } catch (e) {}
    return null;
  }
  const keep = (body) => ctx.waitUntil(caches.default.put(lastKey, new Response(body, { headers: { "cache-control": "public, max-age=172800" } })).catch(() => {}));
  if (isMd) {
    const md = markdown(M);
    ctx.waitUntil(caches.default.put(key, new Response(md, { headers: { "cache-control": "public, max-age=600" } })).catch(() => {}));
    keep(md);
    return new Response(method === "HEAD" ? null : md, { headers: H("text/markdown; charset=utf-8", { link: `<${SITE}${EXP_PATH}>; rel="canonical"`, "x-robots-tag": "noindex" }) });
  }
  const shell = await shellHtml(request, env);
  if (!shell) return null;
  const url = SITE + EXP_PATH;
  const lead = M.picks.find((o) => o.image);
  const img = lead ? { wide: { url: /^https:\/\//.test(lead.image) ? lead.image : `https://cdn.filestackcontent.com/resize=width:1200,height:630,fit:crop/${lead.image}`, w: 1200, h: 630 } } : null;
  let page = deps.mdShell(shell, { title: title(M), desc: describe(M), url, md: EXP_PATH + ".md", body: bodyHtml(M), ld: ldJson(M, url), img });
  if (!page) return null;
  // The shell is another page: keep only the site-wide WebSite/Organization data, drop that page's own (videos, articles, books).
  page = page.replace(/<script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/g, (m) => m.includes('id="rtt-rx-ld"') || (/"WebSite"|"Organization"/.test(m) && !/"VideoObject"|"Article"|"BlogPosting"|"Book"|"Event"|"Person"/.test(m)) ? m : "");
  page = page.replace(/<meta name="robots"[^>]*>/, "");
  if (!/<link rel="alternate" type="text\/markdown"/.test(page)) page = page.replace("</head>", `<link rel="alternate" type="text/markdown" href="${EXP_PATH}.md" title="Christmas experiences as plain text"></head>`);
  // Site chrome (menu, search, header, popups) the same way every other page gets it.
  // Dec 19 2026 (Matt, of the phone strip that was still on this page: "strip it"): this page is built outside the main
  // path, so the header's phone strip was never switched off here (src/topstrip.js; it still said "Free Christmas Live App").
  try { page = stripAds(page); } catch (e) {}
  try { page = deps.siteDiet ? deps.siteDiet(page, EXP_PATH) : deps.ssInject ? deps.ssInject(page, EXP_PATH) : page; } catch (e) {}
  page = noChatWidget(page);
  ctx.waitUntil(caches.default.put(key, new Response(page, { headers: { "cache-control": "public, max-age=600" } })).catch(() => {}));
  keep(page);
  page = robotsTag(page, noindex);
  return new Response(method === "HEAD" ? null : page, { headers: H("text/html; charset=utf-8", noindex ? { "x-robots-tag": "noindex, follow" } : {}) });
}

export function expSitemap(xml) {
  const loc = `<loc>${SITE}${EXP_PATH}</loc>`;
  if (!xml || xml.includes(loc) || !xml.includes("</urlset>")) return xml;
  return xml.replace("</urlset>", `<url>${loc}<lastmod>${new Date().toISOString().slice(0, 10)}</lastmod><changefreq>daily</changefreq></url></urlset>`);
}
