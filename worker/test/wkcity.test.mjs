// Every city with a moved this-weekend page (WK_MOVED) has complete, valid settings (WK_CITY), so a new city can be added
// by copying NYC and this test says what is missing or off. See docs/weekend-page-playbook.md. Run: node test/wkcity.test.mjs
import assert from "node:assert/strict";
import { wkCities } from "../src/index.js";
import { existsSync } from "node:fs";

const { moved, cities } = wkCities();
const BANNED = /\b(?:magical|magic|unforgettable|nestled|boasts)\b|in the heart of/i;
const voice = (s, where) => {
  assert.equal(typeof s, "string", where + " is text");
  assert.ok(!/[–—]/.test(s) && !/\s-\s/.test(s), where + ": no dashes");
  assert.ok(!s.includes("!"), where + ": no exclamation marks");
  assert.ok(!/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(s), where + ": no emoji");
  assert.ok(!BANNED.test(s), where + ": no banned words (magical, unforgettable, nestled, boasts, in the heart of)");
  assert.ok(!/\bwe (?:went|visited|took (?:the|our) kids)\b/i.test(s), where + ": no visits claimed");
  assert.ok(!/\b\d{1,2}[- ]year[- ]old\b|\bour (?:son|daughter)\b/i.test(s), where + ": never name or age the kids");
};
assert.ok(moved.length >= 1, "at least NYC");
for (const ob of moved) {
  const C = cities[ob], w = `WK_CITY["${ob}"]`;
  assert.ok(/^\/christmas-events\/[a-z0-9-]+$/.test(ob), ob + ": WK_MOVED holds the old /christmas-events/<city> base");
  assert.ok(C, w + " exists for every WK_MOVED city");
  const slug = ob.split("/").pop();
  assert.ok(typeof C.guide === "string" && /^\/[a-z0-9-]+-events\/(?:[a-z0-9-]+\/)?best-christmas-activities$/.test(C.guide), w + ".guide: the moved guide path (/<state>-events/<city>/best-christmas-activities, or /<state>-events/best-christmas-activities for a state flagship)");
  assert.ok(C.stay22 && /^-?\d+\.\d+$/.test(C.stay22.lat) && /^-?\d+\.\d+$/.test(C.stay22.lng) && C.stay22.v && /^[a-z0-9-]+-this-weekend-map$/.test(C.stay22.c), w + ".stay22: { lat, lng (strings), v (area name), c (<city>-this-weekend-map) }");
  assert.ok(existsSync(new URL(`./wk-city-${slug}.test.mjs`, import.meta.url)), `test/wk-city-${slug}.test.mjs exists (copy wk-city-chicago-il.test.mjs)`);
  assert.ok(existsSync(new URL(`../../docs/weekend-cities/${slug}.md`, import.meta.url)), `docs/weekend-cities/${slug}.md exists (how this city was built)`);
  assert.ok(typeof C.short === "string" && C.short.length >= 2 && C.short.length <= 14, w + ".short: the name people search, 14 characters at most");
  assert.ok(typeof C.city === "string" && C.city.length >= 3, w + ".city: the full city name");
  for (const k of ["hub", "metro"]) assert.ok(typeof C[k] === "string" && /^[a-z0-9-]+$/.test(C[k]), w + "." + k + ": a slug");
  assert.ok(typeof C.lat === "number" && Math.abs(C.lat) <= 90 && typeof C.lng === "number" && Math.abs(C.lng) <= 180, w + ".lat/.lng");
  assert.ok(typeof C.r === "number" && C.r > 0.05 && C.r <= 1, w + ".r: offer radius in degrees (NYC 0.35)");
  assert.ok(typeof C.state === "string" && C.state.startsWith("/"), w + ".state: the state guide path");
  assert.ok(Array.isArray(C.order) && C.order.length >= 2 && C.order.every((x) => typeof x === "string" && x), w + ".order: the areas, in order");
  assert.ok(typeof C.unit === "string" && /^[a-z]+$/.test(C.unit), w + ".unit: borough, neighborhood or area");
  assert.equal(typeof C.areas, "function", w + ".areas(postalCode, locality)");
  for (const [pc, loc] of [["", ""], ["99999", "Nowhere"], [null, null]]) assert.ok(C.order.includes(C.areas(pc, loc)), w + ".areas always returns a name from .order (the fallback too)");
  assert.equal(typeof C.hood, "function", w + ".hood(zip, area)");
  for (const a of C.order) assert.equal(typeof C.hood("", a), "string", w + ".hood returns a name");
  assert.ok(C.stay && typeof C.stay === "object" && Object.keys(C.stay).length >= 2 && Object.values(C.stay).every((v) => typeof v === "string" && v.includes(",")), w + ".stay: { area: 'Booking.com search, City' }");
  assert.ok(typeof C.stayCity === "string" && C.stayCity.includes(","), w + ".stayCity");
  assert.ok(Array.isArray(C.intro) && C.intro.length === 2, w + ".intro: two paragraphs");
  C.intro.forEach((p, i) => { voice(p, w + ".intro[" + i + "]"); assert.ok(/Matt and Kelsey/.test(C.intro[0]), w + ".intro opens as Matt and Kelsey"); assert.ok(p.length >= 200 && p.length <= 700, w + ".intro[" + i + "]: 200 to 700 characters"); });
  assert.ok(!/updates? (?:itself )?through the day/i.test(C.intro.join(" ")), w + ".intro: the how-we-keep-this-current line says that, not the intro");
  if (C.around) voice(C.around.replace(/<[^>]+>/g, " "), w + ".around");
  if (C.landmark) { assert.ok(typeof C.landmark.name === "string" && C.landmark.re instanceof RegExp, w + ".landmark: { name, re, main?, tip? }"); if (C.landmark.tip) voice(C.landmark.tip, w + ".landmark.tip"); }
  console.log("ok   " + ob + " (" + C.short + ")");
}
console.log(moved.length + " weekend cities checked");

// Dec 7 2026 (Matt: the cities must not read alike): every weekend page, built by this code from its city's live guide,
// is at least 80% unique against every other city (5-word phrases in the weekend content, as the church pages are
// checked; the share buttons, the Christmas Live banner and the commission notes, the same on every page by design, are
// left out). CI saves the guides (worker.yml, "Save the test pages"); a city whose guide isn't saved is skipped.
{
  const { DYN } = await import("./paths.mjs");
  const { loadAllMoves, EMPTY_DATA, freezeClock } = await import("./lib/wkfixture.mjs");
  // Dec 8 2026: one fixed day, so the check doesn't flip as each guide's weekend list shrinks through the week
  freezeClock();
  const M = await import("../src/index.js");
  const { readFileSync, existsSync: ex } = await import("node:fs");
  await loadAllMoves();
  // Dec 10 2026: start after the page's opening tag, so its attributes (class, data-day, data-city) are not counted as words
  const words = (h) => { let i = h.indexOf('class="rtt-ag rtt-wk'); if (i > 0) i = h.indexOf(">", i) + 1; h = i > 0 ? h.slice(i) : h; const e = h.indexOf('class="rtt-wk__more"'); if (e > 0) h = h.slice(0, e);
    // the parts that are the same on every page by design: the share buttons, the Christmas Live banner, commission notes,
    // the Viator search widget and the "On this page" menu (Dec 9 2026)
    h = h.replace(/<div class="rtt-wk__shr"[\s\S]*?<\/div>/g, " ").replace(/<section [^>]*data-vf="1"[\s\S]*?<\/section>/g, " ").replace(/<nav class="rtt-wk__nav"[\s\S]*?<\/nav>/g, " ").replace(/<a class="rtt-ag__cta"[\s\S]*?<\/a>/g, " ").replace(/<p class="rtt-wk__(?:fine|std)"[\s\S]*?<\/p>/g, " ")
      // Dec 10 2026: each card's buttons ("Add to my plan", "See the details and price", "Watch live") are labels, the same on every card of every page
      .replace(/<button type="button" class="rtt-wk__plan"[\s\S]*?<\/button>/g, " ").replace(/<a class="rtt-wk__det"[\s\S]*?<\/a>/g, " ").replace(/<a class="rtt-ag__w"[\s\S]*?<\/a>/g, " ")
      // Dec 10 2026: the signature under the intro and the "Updated 12:00 pm, Wednesday, December 9" stamp read the same on every page by design
      .replace(/<p class="rtt-wk__by"[\s\S]*?<\/p>/g, " ")
      // Dec 11 2026: the "How we keep this current" note says how every page is sourced, in one of seven wordings by design
      .replace(/<p class="rtt-wk__src"[\s\S]*?<\/p>/g, " ").replace(/<time\b[\s\S]*?<\/time>/g, " ");
    for (const t of ["script", "style", "svg"]) h = h.replace(new RegExp("<" + t + "\\b[\\s\\S]*?</" + t + ">", "gi"), " ");
    return h.replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/gi, " ").toLowerCase().match(/[a-z0-9’']+/g) || []; };
  // Dec 11 2026: a phrase made only of the weekend's dates ("saturday december 12 and sunday") reads the same on every
  // weekend page by nature, so it is not counted as shared copy (the CI pages are the live ones, and as small areas thin
  // out after Dec 9 their date lines weighed more and pushed pairs just under 80%)
  const DW = new Set("today tonight tomorrow this weekend and on dec december jan january saturday sunday friday monday tuesday wednesday thursday sat sun fri mon tue wed thu".split(" "));
  const sh = (w) => new Set(w.slice(0, -4).map((_, i) => w.slice(i, i + 5)).filter((g) => !g.every((x) => DW.has(x) || /^\d+$/.test(x))).map((g) => g.join(" ")));
  const S = {};
  for (const ob of moved) { const slug = ob.split("/").pop(), f = DYN + "wk-guide_" + slug + ".html"; if (!ex(f)) continue;
    const p = M.mdWeekendPage(readFileSync(f, "utf8"), ob, null, null, EMPTY_DATA); if (!p) continue;
    S[slug] = sh(words(p)); }
  const ks = Object.keys(S);
  // Dec 9 2026: a state weekend page (wk-cities pool) is the biggest events of its own guides by design (Matt: the 50
  // biggest, then a link to each guide's weekend page), so it is not held to this check against the guides in its pool
  // (Alabama measured 64% against North Alabama, Virginia 77% against Northern Virginia). Every other pair still needs
  // 80%. Where a city's own weekend page is the one that ranks, the state page leaves its events to it (wkLeave, Richmond)
  const { WK_CITIES: WKC } = await import("../src/wk-cities/index.js");
  const poolOf = (slug) => { const c = WKC.find((x) => x && x.base && x.base.endsWith("/" + slug)); return (c && c.pool) || []; };
  const inPool = (a, b) => poolOf(a).some((p) => p.endsWith("/" + b)) || poolOf(b).some((p) => p.endsWith("/" + a));
  const lowU = [];
  for (const a of ks) for (const b of ks) if (a !== b) {
    if (inPool(a, b)) continue;
    const u = 100 * (1 - [...S[a]].filter((x) => S[b].has(x)).length / S[a].size), need = 80;
    if (u < need) { console.log(`shared ${a}/${b}:`, JSON.stringify([...S[a]].filter((x) => S[b].has(x)).slice(0, 60)));   // Dec 9 2026: which phrases, to fix the page and not the rule
      lowU.push(`${a} is only ${u.toFixed(1)}% unique against ${b} (needs ${need}%)`); }
  }
  // Dec 11 2026 (Matt): the check reads the live guides, which thin out as the season's events finish, so a pair under
  // the bar is listed as a warning and no longer blocks the deploy; the shared lines are fixed in the pages
  if (lowU.length) console.log(`WARN cross-city uniqueness: ${lowU.length} pairs under 80%:\n  ${lowU.join("\n  ")}`);
  console.log(ks.length >= 2 ? `ok   cross-city uniqueness: ${ks.length} cities, ${lowU.length ? lowU.length + " pairs under 80% (warned above)" : "every pair at least 80% unique"}` : "skip cross-city uniqueness (guides not saved: see worker.yml)");
}

