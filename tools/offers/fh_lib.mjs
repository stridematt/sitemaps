// Shared by the FareHarbor sweep builders (build_fh_global.mjs, build_fh_trains.mjs): country, region and time zone
// from a Marketplace listing's location, kinds from its words, and tidy names, lengths and ages.
export const CC = { "United States": "US", "United Kingdom": "GB", Finland: "FI", Canada: "CA", Australia: "AU", Ireland: "IE", Spain: "ES", Germany: "DE", Italy: "IT", "New Zealand": "NZ", France: "FR", Norway: "NO", Austria: "AT", Netherlands: "NL", Sweden: "SE", Belgium: "BE", "Puerto Rico": "PR", "U.S. Virgin Islands": "VI", Portugal: "PT", Hungary: "HU", Cyprus: "CY", Switzerland: "CH", Argentina: "AR", Denmark: "DK", Czechia: "CZ", Poland: "PL", Slovakia: "SK", Greece: "GR", "Isle of Man": "IM", Thailand: "TH", Japan: "JP", Mexico: "MX" };
export const TZC = { GB: "Europe/London", FI: "Europe/Helsinki", IE: "Europe/Dublin", ES: "Europe/Madrid", DE: "Europe/Berlin", IT: "Europe/Rome", NZ: "Pacific/Auckland", FR: "Europe/Paris", NO: "Europe/Oslo", AT: "Europe/Vienna", NL: "Europe/Amsterdam", SE: "Europe/Stockholm", BE: "Europe/Brussels", PR: "America/Puerto_Rico", VI: "America/St_Thomas", PT: "Europe/Lisbon", HU: "Europe/Budapest", CY: "Asia/Nicosia", CH: "Europe/Zurich", AR: "America/Argentina/Buenos_Aires", DK: "Europe/Copenhagen", CZ: "Europe/Prague", PL: "Europe/Warsaw", SK: "Europe/Bratislava", GR: "Europe/Athens", IM: "Europe/Isle_of_Man", TH: "Asia/Bangkok", JP: "Asia/Tokyo", MX: "America/Mexico_City" };
export const US = { Alabama: ["AL", "America/Chicago"], Alaska: ["AK", "America/Anchorage"], Arizona: ["AZ", "America/Phoenix"], Arkansas: ["AR", "America/Chicago"], California: ["CA", "America/Los_Angeles"], Colorado: ["CO", "America/Denver"], Connecticut: ["CT", "America/New_York"], Delaware: ["DE", "America/New_York"], "District of Columbia": ["DC", "America/New_York"], Florida: ["FL", "America/New_York"], Georgia: ["GA", "America/New_York"], Hawaii: ["HI", "Pacific/Honolulu"], Idaho: ["ID", "America/Boise"], Illinois: ["IL", "America/Chicago"], Indiana: ["IN", "America/Indiana/Indianapolis"], Iowa: ["IA", "America/Chicago"], Kansas: ["KS", "America/Chicago"], Kentucky: ["KY", "America/New_York"], Louisiana: ["LA", "America/Chicago"], Maine: ["ME", "America/New_York"], Maryland: ["MD", "America/New_York"], Massachusetts: ["MA", "America/New_York"], Michigan: ["MI", "America/Detroit"], Minnesota: ["MN", "America/Chicago"], Mississippi: ["MS", "America/Chicago"], Missouri: ["MO", "America/Chicago"], Montana: ["MT", "America/Denver"], Nebraska: ["NE", "America/Chicago"], Nevada: ["NV", "America/Los_Angeles"], "New Hampshire": ["NH", "America/New_York"], "New Jersey": ["NJ", "America/New_York"], "New Mexico": ["NM", "America/Denver"], "New York": ["NY", "America/New_York"], "North Carolina": ["NC", "America/New_York"], "North Dakota": ["ND", "America/Chicago"], Ohio: ["OH", "America/New_York"], Oklahoma: ["OK", "America/Chicago"], Oregon: ["OR", "America/Los_Angeles"], Pennsylvania: ["PA", "America/New_York"], "Rhode Island": ["RI", "America/New_York"], "South Carolina": ["SC", "America/New_York"], "South Dakota": ["SD", "America/Chicago"], Tennessee: ["TN", "America/Chicago"], Texas: ["TX", "America/Chicago"], Utah: ["UT", "America/Denver"], Vermont: ["VT", "America/New_York"], Virginia: ["VA", "America/New_York"], Washington: ["WA", "America/Los_Angeles"], "West Virginia": ["WV", "America/New_York"], Wisconsin: ["WI", "America/Chicago"], Wyoming: ["WY", "America/Denver"] };
export const CAP = { Ontario: ["ON", "America/Toronto"], "British Columbia": ["BC", "America/Vancouver"], Alberta: ["AB", "America/Edmonton"], Manitoba: ["MB", "America/Winnipeg"], "New Brunswick": ["NB", "America/Moncton"], "Québec": ["QC", "America/Toronto"], Quebec: ["QC", "America/Toronto"], Saskatchewan: ["SK", "America/Regina"], "Nova Scotia": ["NS", "America/Halifax"] };
export const AUS = { "New South Wales": ["NSW", "Australia/Sydney"], Queensland: ["QLD", "Australia/Brisbane"], Victoria: ["VIC", "Australia/Melbourne"], "South Australia": ["SA", "Australia/Adelaide"], Tasmania: ["TAS", "Australia/Hobart"], "Western Australia": ["WA", "Australia/Perth"] };
// East Tennessee is Eastern; the panhandle and the far west of other states are left to the state's main zone
export const ET = /knoxville|gatlinburg|pigeon forge|sevierville|chattanooga|townsend|johnson city|bristol|kingsport/i;

export function where(r) {
  const country = r.country || (r.state === "Northern Ireland" ? "United Kingdom" : "");
  const cc = CC[country]; if (!cc) return null;
  if (cc === "US") { const s = US[r.state]; if (!s) return null; return { cc, region: s[0], tz: r.state === "Tennessee" && ET.test(r.city) ? "America/New_York" : s[1] }; }
  if (cc === "CA") { const s = CAP[r.state]; if (!s) return null; return { cc, region: s[0], tz: s[1] }; }
  if (cc === "AU") { const s = AUS[r.state]; if (!s) return null; return { cc, region: s[0], tz: s[1] }; }
  return { cc, region: r.state || "", tz: TZC[cc] };
}
export const KINDS = [
  ["lights", /light|illuminat|lumin|glow|lantern/i], ["water", /cruise|boat|paddle|kayak|sail|yacht|harbou?r|ferry|sup\b|catamaran|schooner|canal|river/i],
  ["santa", /santa|st\.? nick|father christmas|joulupukki|nikolaus|christkind|north pole/i], ["animals", /reindeer|alpaca|llama|farm|zoo|horse|husky|dog sled|animal|goat|penguin|pony/i],
  ["show", /show|theat|nutcracker|musical|concert|panto|performance|ballet|carol|choir|singalong|sing-along/i], ["history", /histor|museum|heritage|mansion|castle|victorian|dickens/i],
  ["walk", /walk|stroll|hike|snowshoe/i], ["ride", /sleigh|trolley|wagon|hayride|carriage|bus\b|segway|bike|cycle|tram|snowmobile|tuk/i], ["train", /train|railway|railroad|express\b|caboose|steam/i],
  ["food", /cookie|gingerbread|brunch|breakfast|cocoa|tea\b|dinner|baking|bake|treat|candy|chocolate|feast|lunch/i], ["craft", /workshop|class|ornament|wreath|craft|make your|decorat|paint|pottery|glass/i],
  ["market", /market|bazaar|fair\b|weihnachtsmarkt/i], ["private", /private/i], ["eve", /christmas eve/i],
];
export const clean = (s) => String(s || "").replace(/[–—]/g, ":").replace(/\s+:/g, ":").replace(/[\u{1F300}-\u{1FAFF}☀-➿️]/gu, "").replace(/\s+/g, " ").trim();
export function duration(h) {
  const m = h.match(/(\d+(?:\.\d+)?|½|one|two|three)\s*(?:-\s*\d+(?:\.\d+)?\s*)?(hours?|hrs?|h\b|minutes?|mins?)/i); if (!m) return "";
  const n = m[1].replace("½", ".5").replace(/one/i, "1").replace(/two/i, "2").replace(/three/i, "3"), u = /^m/i.test(m[2]) ? "minutes" : (n === "1" ? "hour" : "hours");
  return `${n} ${u}`;
}
export function ages(h) {
  if (/all ages/i.test(h)) return "All ages";
  const m = h.match(/(?:ages?|from|age)\s*(\d{1,2})\s*\+|(\d{1,2})\s*\+\s*(?:yrs|years|only)?|from\s*(\d{1,2})\s*yrs?/i);
  if (m) { const a = m[1] || m[2] || m[3]; if (+a <= 17) return `Ages ${a}+`; }
  return "";
}
export const q = (v) => v == null ? "NULL" : typeof v === "number" ? String(v) : "'" + String(v).replace(/'/g, "''") + "'";
export const flat = (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
