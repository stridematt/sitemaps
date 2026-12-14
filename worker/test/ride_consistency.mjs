// One check that every Christmas train page tells one story (Dec 11 2026, Matt's Holiday Hoedown brief): the counts,
// the checked date, the dates, the ages and the prices in the price box, FAQ, glance card and body all agree with the
// ride's one data record (tools/trains/trains.json), so a page can never say "14 days" in one place and "15 nights" in another.
// Run: node test/ride_consistency.mjs [YYYY-MM-DD] [ride-id ...]
//   exits 1 when a strict ride (the pages with live Google Ads, STRICT below) has an error; every other ride is reported.
import fs from "node:fs";
import * as M from "../src/index.js";
import * as TR from "../src/trains.js";

export const STRICT = ["az-cottonwood-holiday-hoedown", "ct-thomaston-santa", "ct-thomaston-lights", "ny-corinth", "md-walkersville", "md-walkersville-christmas-lights-train", "fl-parrish"];
const SITE = "https://www.rallytakesthetrain.com";
const SHELL = (body, ld = "") => `<!doctype html><html lang="en-US"><head><title>Old title</title><meta name="description" content="old"/><meta property="og:title" content="old"/><meta property="og:image" content="https://x.test/a.png"/><meta property="og:image:width" content="1500"/><meta property="og:image:height" content="1000"/><meta name="twitter:card" content="summary"/><link rel="canonical" href="${SITE}/blog/christmas-train-ride-new-york"/><meta name="robots" content="max-image-preview:large"/>${ld}<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"WebSite","@id":"${SITE}/#website","name":"Rally Takes the Train"},{"@type":"Organization","@id":"${SITE}/#org","name":"Rally Takes the Train"}]}</script></head><body><header>menu</header><main id="page" class="container" role="main">${body}</main><footer>footer</footer></body></html>`;
const GUIDE = SHELL('<article><h1 class="entry-title entry-title--large p-name">Christmas Train Rides</h1><div class="rtt-post"><p>Intro.</p></div></article>');
const MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const mi = (m) => MON.findIndex((x) => x.slice(0, 3) === m.slice(0, 3));
const text = (h) => h.replace(/<(script|style)\b[\s\S]*?<\/\1>/g, " ").replace(/<[^>]+>/g, " ").replace(/&rsquo;|&#39;|&#x27;/g, "'").replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/&middot;/g, "·").replace(/\s+/g, " ");
const ctx = (v, i) => v.slice(Math.max(0, i - 70), i + 70);

export function checkRide(t, T, day, deps) {
  const h = TR.trRidePage(GUIDE, t, T, day, deps, null);
  if (!h) return { id: t.id, errors: [], warnings: ["no page rendered"] };
  // only this ride's own words: leave out the blocks that list other rides (nearby, sister ride table, previous and next)
  const own = h.replace(/<section class="rtt-rpmt[\s\S]*?<\/section>/g, " ").replace(/<table class="rtt-sis__t[\s\S]*?<\/table>/g, " ").replace(/<ul class="rtt-sis__l[\s\S]*?<\/ul>/g, " ").replace(/<nav class="rtt-wk__nx[\s\S]*?<\/nav>/g, " ");
  const v = text(own), errors = [], warnings = [], yr = day.slice(0, 4);
  const sold = new Set(t.sold_dates || []);
  const all = [...new Set(TR.trDeps(t).map(([d]) => d))].sort();
  const left = all.filter((d) => d >= day && !sold.has(d) && !t.sold_out);
  // 1. one count of what is left
  // the remaining days with sold-out ones counted ("5 running days left, 1 not yet sold out") or without them
  const leftAll = all.filter((d) => d >= day && !t.sold_out).length;
  for (const m of v.matchAll(/\b(\d+) (nights?|days?|running days?) left\b/g)) if (+m[1] !== left.length && +m[1] !== leftAll) errors.push(`count: "${m[0]}" but ${left.length} left: … ${ctx(v, m.index)} …`);
  // 2. one checked date
  const ck = new Set([...v.matchAll(/\b(?:checked|Checked)\b[^.]{0,80}?\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* (\d{1,2})\b/g)].map((m) => `${m[1]} ${m[2]}`));
  if (ck.size > 1) errors.push(`checked dates disagree: ${[...ck].join(", ")}`);
  // 3. no date still to come that the schedule does not run (the page must not sell a night that is not on sale)
  if (all.length && t.exact) {
    const seen = new Set();
    for (const m of v.matchAll(/\b(Nov|Dec)[a-z]*\.? (\d{1,2})\b(?!,? \d{3})/g)) {
      const d = `${yr}-${String(mi(m[1]) + 1).padStart(2, "0")}-${String(m[2]).padStart(2, "0")}`;
      if (d < day || all.includes(d) || seen.has(d) || d > (t.end || d) || d < (t.start || d)) continue;
      seen.add(d); errors.push(`date ${d} is in the text but not on the schedule: … ${ctx(v, m.index)} …`);
    }
  }
  // 4. ages: a child or adult age range in the text must match a ticket type
  const tl = (t.tiers || []).map((x) => `${x[0]} ${x[2] || ""}`.replace(/(\d+)\s*(?:-|–|to)\s*(\d+)/g, "$1 to $2")).join(" | ");
  // only when the ticket types name their ages (some only say "Child")
  if (/\d to \d/.test(tl)) for (const m of v.matchAll(/\b(?:children|child|kids?|adults?|seniors?|youth)\b[^.;]{0,12}?\(?\b(\d{1,2}) to (\d{1,2})\b/gi)) {
    if (!tl.includes(`${m[1]} to ${m[2]}`)) errors.push(`ages "${m[1]} to ${m[2]}" match no ticket type (${tl}): … ${ctx(v, m.index)} …`);
  }
  // 5. prices: every dollar amount should come from the ticket types (warning: fees and add-ons can be named in text)
  const tp = new Set([...(t.tiers || []).map((x) => +x[1]), t.price_low, t.price_high].filter((x) => x != null).map(Number));
  const ad = [...tp].filter((x) => x > 0);
  const ok = (n) => tp.has(n) || ad.some((a) => ad.some((c) => Math.abs(2 * a + 2 * c - n) < 0.01 || Math.abs(a + c - n) < 0.01 || Math.abs(2 * a - n) < 0.01 || Math.abs(4 * a - n) < 0.01));
  const odd = new Set(); for (const m of v.matchAll(/\$(\d+(?:\.\d\d)?)/g)) if (!ok(+m[1])) odd.add(m[0]);
  if (odd.size && tp.size) warnings.push(`prices not in the ticket types: ${[...odd].join(", ")}`);
  return { id: t.id, page: t.page, errors, warnings };
}

export const _render = (t, T, day, deps) => TR.trRidePage(GUIDE, t, T, day, deps, null);
if (process.argv[1] && process.argv[1].endsWith("ride_consistency.mjs")) {
  const day = /^\d{4}-\d\d-\d\d$/.test(process.argv[2] || "") ? process.argv[2] : new Date().toISOString().slice(0, 10);
  const want = process.argv.slice(2).filter((x) => !/^\d{4}-/.test(x));
  const D = JSON.parse(fs.readFileSync(new URL("../../tools/trains/trains.json", import.meta.url), "utf8"));
  const T = TR.trIndex(D, null); TR.trState.data = D; TR.trState.ix = T; TR.trState.at = Date.now();
  const deps = M.mdTrainDeps();
  const list = (want.length ? want.map((i) => T.byId.get(i)).filter(Boolean) : T.list).filter((t) => !t.dup_of);
  let bad = 0, strictBad = 0;
  const out = [];
  for (const t of list) {
    const r = checkRide(t, T, day, deps);
    if (r.errors.length) { bad++; if (STRICT.includes(t.id)) strictBad++; }
    out.push(r);
  }
  out.sort((a, b) => (STRICT.includes(b.id) - STRICT.includes(a.id)) || (b.errors.length - a.errors.length));
  for (const r of out) if (r.errors.length || r.warnings.length) {
    console.log(`\n${STRICT.includes(r.id) ? "[ADS] " : ""}${r.id} ${SITE}${r.page || ""}`);
    for (const e of r.errors) console.log("  ERROR " + e);
    for (const w of r.warnings) console.log("  warn  " + w);
  }
  console.log(`\n${list.length} rides checked on ${day}: ${bad} with errors (${strictBad} of them Google Ads pages).`);
  process.exit(strictBad ? 1 : 0);
}
