// Builds tools/offers/fh-global-2026-12-06.sql from the worldwide FareHarbor Marketplace sweep of Dec 6 2026
// (Matt: "load in every christmas event possible to our db from fare harbor to power our new search experience to
// maximize revenue").
//
// The sweep (partner.fareharbor.com, signed in as hello@): 32 search terms (christmas, santa, holiday, festive,
// nutcracker, sleigh, gingerbread, carol, north pole, polar express, elf, grinch, yuletide, advent, reindeer,
// ornament, wreath, tree lighting, winter wonderland, light show, holiday lights, christmas market, and weihnacht,
// christkind, noël, navidad, natale, kerst...) gave 10,214 listings. Kept in the browser: a Christmas word in the
// name, summary or headline ("Santa Croce", "Santa Barbara" and other place names don't count), bookable days in the
// next 30 days, and none of 21+, adults only, bars, breweries, tastings, shuttles, rentals, gift cards or vouchers in
// the name or headline. 1,778 listings, 1,538 with coordinates, are in fh-global-2026-12-06.json.
//
// This builder applies the second read:
// - a Christmas or season word in the name or headline; a listing whose name is generic ("General Admission",
//   "Day Pass") is kept when its summary is clearly Christmas, and named "<operator>: <name>"
// - out: corporate, team and business parties, charters, party cruises, hotel cabanas, fishing, couples nights,
//   distillery and moonshine tours, and the like (DROP below)
// - offers already in rally-offers stay as they are: every row is INSERT ... ON CONFLICT DO NOTHING, so a reviewed
//   row is never overwritten
// The rows are for search: tier 'auto', status 'live', no city_path (the city guides' Book ahead sections stay
// hand-picked). Prices and open dates come from the offers cron (40 offers per 10 minutes), which reads the seller's
// own calendar and price list; nothing shows in search until a row has open days.
//
// Run: node tools/offers/build_fh_global.mjs
// Apply: npx wrangler d1 execute rally-offers --remote --file tools/offers/fh-global-2026-12-06.sql --yes
import { readFileSync, writeFileSync } from "node:fs";
import { geohash } from "../../worker/src/offers.js";

const { rows } = JSON.parse(readFileSync(new URL("./fh-global-2026-12-06.json", import.meta.url)));

const STRONG = /\bchristmas\b|\bxmas\b|\bsanta\b(?!\s+(cruz|barbara|monica|fe\b|croce|maria|ana\b|rosa|catalina|clara|teresa|marta|lucia|eulalia|ynez|elena|margherita|cristina|clarita|ponsa|susana|giulia|sofia|chiara|caterina|trinita|pola|susanna|ines|isabel|marina|rita|luzia))|santa'?s\b|\bst\.? nick|nutcracker|\bsleigh|gingerbread|carol(l)?ing|\bcarols?\b|north pole|polar express|\belf\b|\belves\b|grinch|\byule|\badvent(?!ur)|reindeer|holiday lights?|christmas lights|lights? (show|festival|spectacular|extravaganza|display)|winter wonderland|tree lighting|weihnacht|christkind|nikolaus|no[eë]l\b|navidad|natale\b|natalizi|kerst|julemarked|hanukk?ah|chanukah/i;
const SEASON = /holiday|festive|merry|jolly|lights|illumination|parade|winter|snow|cocoa|ornament|wreath|joulu|jul\b|frost|tinsel|peppermint/i;
const GENERIC = /^(general admission|day pass|fast pass|admission|tickets?|entry|standard ticket|ga|vip|family pass|adult|child)\b/i;
const DROP = /corporate|\bteam\b|business|staff party|office party|bucks|hens|charter|party cruise|cabana|hotel guests only|fishing|couples night|night out|ale dinner|4th of july|memorial day|listener appreciation|holiday hours|preview party|watch party|distill|moonshine|bourbon|whisk(e)?y|brewery|speakeasy|bottomless|prosecco|champagne|\bnye\b|new year/i;
const DROP_SUMMARY = /distill|moonshine|bourbon|whisk(e)?y tasting|brewery tour|adults only|21\+|must be 21/i;

const CC = { "United States": "US", "United Kingdom": "GB", Finland: "FI", Canada: "CA", Australia: "AU", Ireland: "IE", Spain: "ES", Germany: "DE", Italy: "IT", "New Zealand": "NZ", France: "FR", Norway: "NO", Austria: "AT", Netherlands: "NL", Sweden: "SE", Belgium: "BE", "Puerto Rico": "PR", "U.S. Virgin Islands": "VI", Portugal: "PT", Hungary: "HU", Cyprus: "CY", Switzerland: "CH", Argentina: "AR", Denmark: "DK", Czechia: "CZ", Poland: "PL", Slovakia: "SK", Greece: "GR" };
const TZC = { GB: "Europe/London", FI: "Europe/Helsinki", IE: "Europe/Dublin", ES: "Europe/Madrid", DE: "Europe/Berlin", IT: "Europe/Rome", NZ: "Pacific/Auckland", FR: "Europe/Paris", NO: "Europe/Oslo", AT: "Europe/Vienna", NL: "Europe/Amsterdam", SE: "Europe/Stockholm", BE: "Europe/Brussels", PR: "America/Puerto_Rico", VI: "America/St_Thomas", PT: "Europe/Lisbon", HU: "Europe/Budapest", CY: "Asia/Nicosia", CH: "Europe/Zurich", AR: "America/Argentina/Buenos_Aires", DK: "Europe/Copenhagen", CZ: "Europe/Prague", PL: "Europe/Warsaw", SK: "Europe/Bratislava", GR: "Europe/Athens" };
const US = { Alabama: ["AL", "America/Chicago"], Alaska: ["AK", "America/Anchorage"], Arizona: ["AZ", "America/Phoenix"], Arkansas: ["AR", "America/Chicago"], California: ["CA", "America/Los_Angeles"], Colorado: ["CO", "America/Denver"], Connecticut: ["CT", "America/New_York"], Delaware: ["DE", "America/New_York"], "District of Columbia": ["DC", "America/New_York"], Florida: ["FL", "America/New_York"], Georgia: ["GA", "America/New_York"], Hawaii: ["HI", "Pacific/Honolulu"], Idaho: ["ID", "America/Boise"], Illinois: ["IL", "America/Chicago"], Indiana: ["IN", "America/Indiana/Indianapolis"], Iowa: ["IA", "America/Chicago"], Kansas: ["KS", "America/Chicago"], Kentucky: ["KY", "America/New_York"], Louisiana: ["LA", "America/Chicago"], Maine: ["ME", "America/New_York"], Maryland: ["MD", "America/New_York"], Massachusetts: ["MA", "America/New_York"], Michigan: ["MI", "America/Detroit"], Minnesota: ["MN", "America/Chicago"], Mississippi: ["MS", "America/Chicago"], Missouri: ["MO", "America/Chicago"], Montana: ["MT", "America/Denver"], Nebraska: ["NE", "America/Chicago"], Nevada: ["NV", "America/Los_Angeles"], "New Hampshire": ["NH", "America/New_York"], "New Jersey": ["NJ", "America/New_York"], "New Mexico": ["NM", "America/Denver"], "New York": ["NY", "America/New_York"], "North Carolina": ["NC", "America/New_York"], "North Dakota": ["ND", "America/Chicago"], Ohio: ["OH", "America/New_York"], Oklahoma: ["OK", "America/Chicago"], Oregon: ["OR", "America/Los_Angeles"], Pennsylvania: ["PA", "America/New_York"], "Rhode Island": ["RI", "America/New_York"], "South Carolina": ["SC", "America/New_York"], "South Dakota": ["SD", "America/Chicago"], Tennessee: ["TN", "America/Chicago"], Texas: ["TX", "America/Chicago"], Utah: ["UT", "America/Denver"], Vermont: ["VT", "America/New_York"], Virginia: ["VA", "America/New_York"], Washington: ["WA", "America/Los_Angeles"], "West Virginia": ["WV", "America/New_York"], Wisconsin: ["WI", "America/Chicago"], Wyoming: ["WY", "America/Denver"] };
const CAP = { Ontario: ["ON", "America/Toronto"], "British Columbia": ["BC", "America/Vancouver"], Alberta: ["AB", "America/Edmonton"], Manitoba: ["MB", "America/Winnipeg"], "New Brunswick": ["NB", "America/Moncton"], "Québec": ["QC", "America/Toronto"], Quebec: ["QC", "America/Toronto"], Saskatchewan: ["SK", "America/Regina"], "Nova Scotia": ["NS", "America/Halifax"] };
const AUS = { "New South Wales": ["NSW", "Australia/Sydney"], Queensland: ["QLD", "Australia/Brisbane"], Victoria: ["VIC", "Australia/Melbourne"], "South Australia": ["SA", "Australia/Adelaide"], Tasmania: ["TAS", "Australia/Hobart"], "Western Australia": ["WA", "Australia/Perth"] };
// East Tennessee is Eastern; the panhandle and the far west of other states are left to the state's main zone
const ET = /knoxville|gatlinburg|pigeon forge|sevierville|chattanooga|townsend|johnson city|bristol|kingsport/i;

function where(r) {
  const country = r.country || (r.state === "Northern Ireland" ? "United Kingdom" : "");
  const cc = CC[country]; if (!cc) return null;
  if (cc === "US") { const s = US[r.state]; if (!s) return null; return { cc, region: s[0], tz: r.state === "Tennessee" && ET.test(r.city) ? "America/New_York" : s[1] }; }
  if (cc === "CA") { const s = CAP[r.state]; if (!s) return null; return { cc, region: s[0], tz: s[1] }; }
  if (cc === "AU") { const s = AUS[r.state]; if (!s) return null; return { cc, region: s[0], tz: s[1] }; }
  return { cc, region: r.state || "", tz: TZC[cc] };
}
const KINDS = [
  ["lights", /light|illuminat|lumin|glow|lantern/i], ["water", /cruise|boat|paddle|kayak|sail|yacht|harbou?r|ferry|sup\b|catamaran|schooner|canal|river/i],
  ["santa", /santa|st\.? nick|father christmas|joulupukki|nikolaus|christkind|north pole/i], ["animals", /reindeer|alpaca|llama|farm|zoo|horse|husky|dog sled|animal|goat|penguin|pony/i],
  ["show", /show|theat|nutcracker|musical|concert|panto|performance|ballet|carol|choir|singalong|sing-along/i], ["history", /histor|museum|heritage|mansion|castle|victorian|dickens/i],
  ["walk", /walk|stroll|hike|snowshoe/i], ["ride", /sleigh|trolley|wagon|hayride|carriage|bus\b|segway|bike|cycle|tram|snowmobile|tuk/i], ["train", /train|railway|railroad|express\b|caboose|steam/i],
  ["food", /cookie|gingerbread|brunch|breakfast|cocoa|tea\b|dinner|baking|bake|treat|candy|chocolate|feast|lunch/i], ["craft", /workshop|class|ornament|wreath|craft|make your|decorat|paint|pottery|glass/i],
  ["market", /market|bazaar|fair\b|weihnachtsmarkt/i], ["private", /private/i], ["eve", /christmas eve/i],
];
const clean = (s) => String(s || "").replace(/[–—]/g, ":").replace(/\s+:/g, ":").replace(/[\u{1F300}-\u{1FAFF}☀-➿️]/gu, "").replace(/\s+/g, " ").trim();
function duration(h) {
  const m = h.match(/(\d+(?:\.\d+)?|½|one|two|three)\s*(?:-\s*\d+(?:\.\d+)?\s*)?(hours?|hrs?|h\b|minutes?|mins?)/i); if (!m) return "";
  const n = m[1].replace("½", ".5").replace(/one/i, "1").replace(/two/i, "2").replace(/three/i, "3"), u = /^m/i.test(m[2]) ? "minutes" : (n === "1" ? "hour" : "hours");
  return `${n} ${u}`;
}
function ages(h) {
  if (/all ages/i.test(h)) return "All ages";
  const m = h.match(/(?:ages?|from|age)\s*(\d{1,2})\s*\+|(\d{1,2})\s*\+\s*(?:yrs|years|only)?|from\s*(\d{1,2})\s*yrs?/i);
  if (m) { const a = m[1] || m[2] || m[3]; if (+a <= 17) return `Ages ${a}+`; }
  return "";
}
const q = (v) => v == null ? "NULL" : typeof v === "number" ? String(v) : "'" + String(v).replace(/'/g, "''") + "'";

const out = ["-- generated by tools/offers/build_fh_global.mjs (FareHarbor Marketplace sweep, Dec 6 2026); safe to re-run: new offers only, reviewed rows are never changed"];
const kept = [], dropped = { word: 0, drop: 0, place: 0 }, seen = new Set();
for (const r of rows) {
  const flat = (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "");   // "Santa Bárbara" is a place too
  const head = flat(`${r.name} ${r.headline}`);
  let name = clean(r.name);
  if (!(STRONG.test(head) || SEASON.test(head))) {
    if (GENERIC.test(r.name.trim()) && STRONG.test(flat(r.summary))) name = clean(`${r.op}: ${r.name}`);
    else { dropped.word++; continue; }
  }
  if (DROP.test(head) || DROP_SUMMARY.test(flat(r.summary))) { dropped.drop++; continue; }
  const w = where(r); if (!w || !w.tz) { dropped.place++; continue; }
  const id = `fareharbor:${r.co}:${r.item}`; if (seen.has(id)) continue; seen.add(id);
  const text = `${r.name} ${r.headline} ${r.summary} ${r.tags}`;
  const kinds = KINDS.filter(([, re]) => re.test(text)).map(([k]) => k).join(" ");
  const basis = /\bprivate\b/i.test(r.name) && /up to \d+|per group|for your group|group of/i.test(head) ? "group" : "person";
  const place = clean(r.city) || clean(r.state);
  const lat = Math.round(r.lat * 1e5) / 1e5, lng = Math.round(r.lng * 1e5) / 1e5;
  const img = /^[A-Za-z0-9_-]{8,64}$/.test(r.img || "") ? r.img : "";
  out.push(`INSERT INTO offers (id, provider, company, item, name, operator, place, lat, lng, cell4, cell5, cc, region, tz, city_path, kinds, ages, duration, basis, price_text, currency, blurb, image, tier, status) VALUES (${[id, "fareharbor", r.co, String(r.item), name, clean(r.op), place, lat, lng, geohash(lat, lng, 4), geohash(lat, lng, 5), w.cc, w.region, w.tz, null, kinds, ages(head), duration(head), basis, "", String(r.cur || "usd").toUpperCase(), "", img, "auto", "live"].map(q).join(", ")}) ON CONFLICT(id) DO NOTHING;`);
  out.push(`INSERT INTO offer_avail (offer_id) VALUES (${q(id)}) ON CONFLICT(offer_id) DO NOTHING;`);
  kept.push([w.cc, name]);
}
writeFileSync(new URL("./fh-global-2026-12-06.sql", import.meta.url), out.join("\n") + "\n");
const by = {}; for (const [c] of kept) by[c] = (by[c] || 0) + 1;
console.log(`fh-global-2026-12-06.sql: ${kept.length} offers`, by, "left out:", dropped);
