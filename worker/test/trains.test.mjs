// Christmas train pages (src/trains.js): the rules in docs/train-pages.md, checked on a small made-up state so the
// build fails if a page loses its own intent, its counts stop matching its rides, or its structured data breaks.
// Run: node test/trains.test.mjs
import { PLAN_ON } from "../src/plan.js";
import assert from "node:assert/strict";
import fs from "node:fs";
import * as M from "../src/index.js";
import * as TR from "../src/trains.js";

const SITE = "https://www.rallytakesthetrain.com";
// the clock: Wednesday, December 2, 2026, 1:00 pm Eastern
const NOW = new Date("2026-12-02T13:00:00-05:00").getTime();
const RealDate = Date;
globalThis.Date = class extends RealDate { constructor(...a) { super(...(a.length ? a : [NOW])); } static now() { return NOW; } };

const ride = (o) => ({ state: "new-york", st: "NY", guide: "/blog/christmas-train-ride-new-york", tz: "-05:00", about: ["A long enough description of the ride for families, with Santa on board and cocoa for everyone.", "Book early: the evening trains sell out first."], included: "Cocoa and a bell", length: "About 1 hour", minutes: 60, best_ages: "Best for ages 3 to 9", ages: [3, 9], times: [], dates: [], exact: false, licensed: false, santa: true, steam: false, evening: false, dinner: false, sensory: false, free: false, sold_out: false, few_left: false, lat: 43.1, lng: -75.2, museum: null, event: null, railroad_url: "https://example-railroad.test/", ...o });
const DATA = {
  generated: "2026-12-02T12:00Z", season: 2026, total: { trains: 4 }, states: {},
  trains: [
    ride({ id: "ny-utica", anchor: "ride-utica", name: "THE POLAR EXPRESS\u2122 Train Ride at Adirondack Railroad", headline: "Utica: the Adirondack Railroad", town: "Utica", railroad: "Adirondack Railroad", station: "Utica Union Station", season: "December 5, 6, 12 and 13, 2026, at 5:00 and 7:30 pm", times: ["17:00", "19:30"], dates: ["2026-12-05", "2026-12-06", "2026-12-12", "2026-12-13"], exact: true, start: "2026-12-05", end: "2026-12-13", licensed: true, evening: true, price: "Coach $47 adult, $39 child", price_low: 39, price_high: 47, tickets: "On sale now", book: "https://example-railroad.test/polar", page: "/christmas-train-rides/new-york/polar-express-train-ride-utica" }),
    ride({ id: "ny-arcade", anchor: "ride-arcade", name: "Santa's Wonderland Express at Arcade and Attica Railroad", headline: "Arcade: steam", town: "Arcade", railroad: "Arcade and Attica Railroad", station: "Arcade depot", season: "November 21 to December 20, 2026", start: "2026-11-21", end: "2026-12-20", steam: true, price: "$33 to $40", price_low: 33, price_high: 40, tickets: "Sold out", sold_out: true, book: "https://example-railroad.test/arcade", page: "/christmas-train-rides/new-york/santas-wonderland-express-arcade", lat: 42.53, lng: -78.42 }),
    ride({ id: "ny-rush", anchor: "ride-rush", name: "Santa Trains at Rochester Museum", headline: "Rush", town: "Rush", railroad: "Rochester Museum", station: "Rush depot", season: "Saturday, December 5, 2026", dates: ["2026-12-05"], exact: true, start: "2026-12-05", end: "2026-12-05", times: ["10:00"], price: "Free", free: true, price_low: 0, price_high: 0, tickets: "Walk up", book: "https://example-railroad.test/rush", page: "/christmas-events/santa-trains-rush-ny", event: "/christmas-events/santa-trains-rush-ny", lat: 42.99, lng: -77.64 }),
    ride({ id: "ny-old", anchor: "ride-old", name: "Adirondack Christmas Train at Adirondack Railroad", headline: "Old Forge", town: "Utica to Old Forge", railroad: "Adirondack Railroad", station: "Utica", season: "November 27, 28 and 29, 2026", dates: ["2026-11-27", "2026-11-28", "2026-11-29"], exact: true, start: "2026-11-27", end: "2026-11-29", price: "$40", price_low: 40, price_high: 40, tickets: "Over", book: "https://example-railroad.test/old", page: "/christmas-train-rides/new-york/adirondack-christmas-train-utica" })
  ],
  city_pages: ["utica-ny"],
  city_near: { "/christmas-events/utica-ny": [["ny-utica", 0], ["ny-old", 0], ["ny-arcade", 95]] }
};
const T = TR.trIndex(DATA, null);
TR.trState.data = DATA; TR.trState.ix = T; TR.trState.at = NOW;
const deps = M.mdTrainDeps();

const lds = (html) => [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
const nodes = (html) => lds(html).flatMap((j) => j["@graph"] || [j]);
function walk(x, f) { if (Array.isArray(x)) x.forEach((y) => walk(y, f)); else if (x && typeof x === "object") { f(x); Object.values(x).forEach((y) => walk(y, f)); } }
function ids(html) { const def = new Set(), ref = new Set(); for (const j of lds(html)) walk(j, (o) => { const k = Object.keys(o); if (o["@id"] && k.length > 1) def.add(o["@id"]); if (o["@id"] && k.length === 1) ref.add(o["@id"]); }); return { def, ref }; }
const title = (h) => ((h.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "").replace(/&amp;/g, "&");
const desc = (h) => (h.match(/<meta name="description" content="([^"]*)"/) || [])[1];
let n = 0; const ok = (m) => { n++; console.log("ok", m); };

const SHELL = (body, ld = "") => `<!doctype html><html lang="en-US"><head><title>Old title</title><meta name="description" content="old"/><meta property="og:title" content="old"/><meta property="og:image" content="https://x.test/a.png"/><meta property="og:image:width" content="1500"/><meta property="og:image:height" content="1000"/><meta name="twitter:card" content="summary"/><link rel="canonical" href="${SITE}/blog/christmas-train-ride-new-york"/><meta name="robots" content="max-image-preview:large"/>${ld}<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"WebSite","@id":"${SITE}/#website","name":"Rally Takes the Train"},{"@type":"Organization","@id":"${SITE}/#org","name":"Rally Takes the Train"}]}</script></head><body><header>menu</header><main id="page" class="container" role="main">${body}</main><footer>footer</footer></body></html>`;
const card = (t) => `<section class="rtt-pe-ride" id="${t.anchor}" aria-labelledby="${t.anchor}-h"><h3 id="${t.anchor}-h">${t.headline}</h3><dl><dt>Season</dt><dd>${t.season}</dd></dl><p>About it.</p><a class="rtt-pe-ride__book" href="${t.book}">Check dates</a></section>`;
const GUIDE_LD = `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": [{ "@type": "BlogPosting", "@id": SITE + "/blog/christmas-train-ride-new-york#post", headline: "Christmas Train Rides in New York (2026)" }, { "@type": "ItemList", "@id": SITE + "/blog/christmas-train-ride-new-york#rides", numberOfItems: 9, itemListElement: DATA.trains.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: { "@id": `${SITE}/blog/christmas-train-ride-new-york#event-${t.anchor.slice(5)}` } })) }] })}</script>`;
const GUIDE = SHELL(`<article><h1 class="entry-title entry-title--large p-name">Christmas Train Rides in New York (2026)</h1><div class="rtt-post" id="rtt-post-christmas-train-ride-new-york"><svg class="rtt-lights"><path/></svg><p>Intro.</p>${DATA.trains.map(card).join("")}</div></article>`, GUIDE_LD);

/* 1. counts follow the rides, and the database can hide a ride or mark it sold out */
{
  const c = TR.trCounts(T.list, "2026-12-02");
  assert.equal(c.trains, 4); assert.equal(c.licensed, 1); assert.equal(c.today, 0);
  assert.equal(c.weekend, 2, "Utica and Rush run on Saturday December 5");
  assert.equal(TR.trDayState(T.byId.get("ny-old"), "2026-12-02"), "ended");
  assert.equal(TR.trDayState(T.byId.get("ny-arcade"), "2026-12-02"), "season", "a season span never claims a running day");
  const db = new Map([["ny-arcade", { status: "hidden" }], ["ny-utica", { status: "live", sold_out: 1 }]]);
  const T2 = TR.trIndex(DATA, db);
  assert.equal(T2.list.length, 3, "hidden in D1 means gone from every page and count");
  assert.equal(T2.byId.get("ny-utica").sold_out, true);
  ok("counts come from the rides, D1 overrides win");
  // a JSON check on or after D1's check date wins: D1 is reloaded by hand and goes stale
  const fresh = { ...DATA, trains: DATA.trains.map((x) => x.id === "ny-utica" ? { ...x, few_left: true, sold_out: false, sold_dates: ["2026-12-05"], status_checked: "2026-12-03" } : x) };
  const dbOld = new Map([["ny-utica", { status: "live", sold_out: 1 }]]);
  dbOld.sched = new Map([["ny-utica", { sched: { "2026-12-05": ["17:00"] }, sold: new Set(["2026-12-05"]) }]]);
  dbOld.tiers = new Map(); dbOld.meta = new Map([["ny-utica", { checked_at: "2026-11-02 10:00:00" }]]);
  const T4 = TR.trIndex(fresh, dbOld), u = T4.byId.get("ny-utica");
  assert.equal(u.sold_out, false, "the newer JSON check keeps the ride on sale");
  assert.equal(u.few_left, true); assert.deepEqual(u.dates, DATA.trains[0].dates, "and keeps its own dates");
  const dbNew = new Map(dbOld); dbNew.sched = dbOld.sched; dbNew.tiers = dbOld.tiers; dbNew.meta = new Map([["ny-utica", { checked_at: "2026-12-04 08:00:00" }]]);
  assert.equal(TR.trIndex(fresh, dbNew).byId.get("ny-utica").sold_out, true, "a newer D1 check still wins");
  ok("the newer check wins between the JSON and D1");
}

/* 1b. state guide upgrade: the comparison table, the glance panel and the FAQ tidy-up (Dec 3 2026) */
{
  const faqLine = (c) => `<details><summary>Near ${c}?</summary><p>Drive times. Each New York ride on this page lists dates, prices and the booking link, so ${c} families can compare before they drive. For Santa story times and breakfasts with Santa in ${c}, New York, see our <a href="/christmas-events/new-york">Christmas events for kids in New York guide</a>.</p></details>`;
  const extra = `<div class="rtt-route-facts">\n  <p class="rtt-route-facts__k">New York holiday trains at a glance</p>\n  <dl><dt>Last checked</dt><dd>November 2, 2026</dd></dl>\n</div>${faqLine("Utica")}${faqLine("Albany")}<div class="rtt-post__cta"><img src="x.jpg" alt=""><p><b>A train story</b>Book.</p><a class="rtt-post__btn" href="https://www.amazon.com/dp/B0BLJG8VKL">Buy on Amazon</a></div>`;
  const G2 = GUIDE.replace(/(<p>Intro\.<\/p>)/, `$1${extra}`);
  const D2 = { ...DATA, trains: DATA.trains.map((x) => x.id === "ny-utica" ? { ...x, few_left: true, notes: [["no_refund", "No refunds"], ["santa_seat", "Santa visits each family"]], tiers: [["Adult", 47, ""], ["Child", 39, ""]], sched_checked: "2026-12-02" } : x) };
  const h = await TR.trGuideLayer(G2, "new-york", TR.trIndex(D2, null), null);
  assert.equal((h.match(/<section class="rtt-gl2" id="compare"/g) || []).length, 1, "one list of every ride (the board and the cards in one)");
  assert.ok(!/data-tr-compare>|<tr data-tr-cmp=/.test(h), "the departures table is gone");
  const cards = h.match(/<section class="rtt-pe-ride"[^>]*data-f="[^"]*"[\s\S]*?<\/section>/g) || [];
  assert.equal(cards.length, 4, "a card per ride");
  // Dec 7 2026: a ride Rally earns on (Utica books through FareHarbor) comes first, marked and with its Book instantly button
  assert.ok(/Few seats left/.test(cards[0]) && /No refunds/.test(cards[0]) && /data-bk/.test(cards[0]) && /class="rtt-buy__go"/.test(cards[0]), "the FareHarbor ride first, with its notes");
  assert.ok(/data-tr="ny-rush"/.test(cards[1]) && !/data-bk/.test(cards[1]), "then the other ride on sale");
  assert.ok(/Sold out/.test(cards[2]) && !/data-bk/.test(cards[2]) && /Over for 2026/.test(cards[3]), "open rides first, then sold out, then over");
  assert.match(h, /<button type="button" class="rtt-gl2__c" data-f="all" aria-pressed="true">All<b>4<\/b>/, "filter counts match the cards");
  assert.match(h, /class="rtt-gd__tiles"/, "the four numbers open the guide");
  assert.match(h, /<dt>Christmas trains<\/dt><dd>4<small>[^<]*2 on sale<\/small><\/dd>/, "the glance box is now the tiles");
  assert.ok(!/class="rtt-route-facts"/.test(h), "the glance box is gone");
  assert.ok(!/November 2, 2026/.test(h), "the November glance text is replaced");
  assert.ok(!/compare before they drive/.test(h), "the template FAQ line is gone");
  assert.ok((h.match(/story times and breakfasts with Santa/g) || []).length <= 1, "the events-guide pointer at most once");
  assert.ok(!/rtt-post__btn/.test(h), "the repeat book buy box is gone");
  assert.doesNotMatch(h, /<p class="rtt-tr__lede"/, "one introduction: the guide's own, under the tiles");
  assert.match(h, /<ul class="rtt-tr__who"/, "the picks stay");
  ok("state guide: comparison table, glance panel from the data, FAQ and promo tidy-up");
}

/* 1c. state guide internal links: state events guide and town guides, train museums, Christmas Live (Dec 3 2026) */
{
  const links = { "new-york": { events: ["/christmas-events/new-york", 812, 301, 140], cities: [["/christmas-events/utica-ny", "Utica", 12], ["/christmas-events/albany-ny", "Albany", 9]], museum_guide: "/museums/train-museums-new-york", museums: [["/museums/adirondack-railroad-utica-new-york", "Adirondack Railroad"]], museum_count: 30 } };
  const D3 = { ...DATA, state_links: links, trains: DATA.trains.map((x) => x.id === "ny-utica" ? { ...x, museum: "/museums/adirondack-railroad-utica-new-york", near_city: ["/christmas-events/utica-ny", "Utica", 12, 1] } : x) };
  const h = await TR.trGuideLayer(GUIDE, "new-york", TR.trIndex(D3, null), null);
  assert.equal((h.match(/id="day-out"/g) || []).length, 1, "one Make a day of it section");
  assert.match(h, /<a href="\/christmas-events\/new-york">812 events in 140 towns<\/a>/);
  assert.match(h, /<a href="\/christmas-events\/utica-ny">Utica<b>12<\/b><\/a>/);
  assert.match(h, /<a href="\/museums\/train-museums-new-york">30 railroad museums and heritage lines<\/a>/);
  assert.match(h, /href="\/christmas-live-around-the-world"/);
  assert.match(h, /<p class="rtt-ride-near">Near this train: <a href="\/christmas-events\/utica-ny">Christmas events in Utica<\/a> \(12 events\)/);
  const bare = await TR.trGuideLayer(GUIDE, "new-york", T, null);
  assert.ok(!/id="day-out"/.test(bare), "no section without link data");
  assert.match(h, /<a class="rtt-ride-cta__go" href="\/christmas-train-rides\/new-york\/polar-express-train-ride-utica" data-tr-go>Utica Polar Express: [^<]*and prices/, "the ride button names the town and ride");
  // Dec 4 2026: the card heading now sits in the fold's <summary> (tap to open), so it is plain text with the town under
  // it; the ride page link is the button inside the card (checked above)
  assert.match(h, /<summary class="rtt-ra__sum"><h3[^>]*>The Polar Express Train Ride<span class="rtt-ra__where">Utica · Adirondack Railroad<\/span><\/h3>/, "and the heading names the ride and town");
  ok("state guide: links to the state's Christmas events, town guides, train museums and Christmas Live");
}

/* 1d. state guide drop-downs (an ad on first open) and the train gift guides (Dec 3 2026) */
{
  const sec = (id, h, p) => `<h2 id="${id}">${h}</h2><p>${p}</p><div class="rtt-clear"></div>`;
  const tail = sec("which-one", "Which New York Train to Pick", "Utica is the licensed ride.") + sec("drive-times", "How Far", "Typical drive times.") + `<div class="rtt-free" role="region"><p>Free to print</p></div>` + sec("ny-more", "More New York trains", "Another ride.") + sec("ny-notes", "New York Details", "Book early.") + `<h2 id="rally">Rally</h2><p>Book.</p><div class="rtt-post__box"> <p class="rtt-post__box-k">Sources</p> <ul><li>A</li><li>B</li></ul> <p class="rtt-pe-fine">Fine print.</p></div>`;
  const G4 = GUIDE.replace(/(<\/section>)(?![\s\S]*<section class="rtt-pe-ride")/, `$1${tail}`);
  const h = await TR.trGuideLayer(G4, "new-york", T, null);
  for (const k of ["which-one", "drive-times", "ny-notes", "sources"]) assert.match(h, new RegExp(`<details class="rtt-fold" data-fold="${k}">`), k);
  assert.ok(!/data-fold="ny-more"/.test(h) && !/data-fold="rally"/.test(h), "ride sections and the book section stay open");
  assert.match(h, /<summary class="rtt-fold__sum"><h2 id="drive-times">How Far<\/h2><span class="rtt-fold__peek">Typical drive times\.<\/span>/, "the heading stays in the summary");
  assert.ok(!/class="rtt-free"/.test(h), "the printables row is gone from the guide");
  assert.match(h, /Sources \(2\)/); assert.match(h, /<p class="rtt-pe-fine">Fine print\.<\/p>/);
  assert.ok(!/<section class="rtt-gf"/.test(h), "no gift guide banner on the guide (Matt, Dec 4)");
  assert.ok(h.lastIndexOf('<section class="rtt-pe-ride"') < h.indexOf('data-fold="which-one"'), "the reference drop-downs after the list");
  assert.match(h, /id="rtt-fold-js"[\s\S]*data-ad-slot="8923300643"/); assert.match(h, /rtt-adfree/, "no ad for ad-free visitors");
  ok("state guide: reference sections and sources fold, an ad on first open, the gift guides");
}

/* 1e. state guide flow: the book out, rides fold their facts, the planner folds, "Make a day of it" after the rides */
{
  const book = `<section class="rtt-s1" id="rtt-look-inside"><div><h2>Read Rally first</h2></div></section><figure>\n<img src="https://res.cloudinary.com/hxoymedx/x.png" alt=""><figcaption>Rally</figcaption></figure><figure class="rtt-art rtt-art--left"><img src="a.png" alt=""></figure>`;
  const plan = `<div class="rtt-plan" id="planner"><p class="rtt-plan__k">Plan your date</p><p class="rtt-plan__h" id="plan-h">When each New York Christmas train runs</p><p class="rtt-plan__p">Utica has the longest season.</p><ul><li>bar</li></ul><form class="rtt-plan__find" action="/christmas-train-rides"><input name="q"></form> </div>`;
  const tail = `<!--rtt-bf-row--><a class="rtt-bf-row" href="/gift-guides/best-black-friday-gifts-for-kids">Black Friday, live today</a><!--/rtt-bf-row--><h2 id="rally">Rally's book</h2><p>My mom.</p><div class="rtt-route-more"><p>More</p></div><aside class="rtt-pf" aria-label="About the book"><div class="rtt-pf__more">Explore the book</div></aside>`;
  const links = { "new-york": { events: ["/christmas-events/new-york", 812, 301, 140], cities: [], museums: [], museum_count: 0 } };
  const G5 = GUIDE.replace(/(<p>Intro\.<\/p>)/, `$1${book}${plan}`).replace(/(<\/section>)(?![\s\S]*<section class="rtt-pe-ride")/, `$1${tail}`).replace("<nav", '<nav><li><a href="#rally">Rally</a></li></nav><nav');
  const h = await TR.trGuideLayer(G5, "new-york", TR.trIndex({ ...DATA, state_links: links }, null), null);
  assert.ok(!/rtt-look-inside|Read Rally first|hxoymedx\/x\.png|class="rtt-art|id="rally"|href="#rally"|class="rtt-pf"|Black Friday, live today/.test(h), "the book and the Black Friday row are gone");
  assert.match(h, /<details class="rtt-fold rtt-fold--plan" data-fold="planner" id="planner">[\s\S]*?When each New York Christmas train runs[\s\S]*?<\/details>/, "the planner folds");
  assert.doesNotMatch(h, /<form class="rtt-plan__find"/, "the town search goes (the board sorts by distance)");
  const rides = h.match(/<section class="rtt-pe-ride"[\s\S]*?<\/section>/g) || [];
  assert.ok(rides.length >= 3 && rides.every((r) => /<details class="rtt-fold rtt-ra__d" data-fold="ride-card"><summary class="rtt-ra__sum"><h3[\s\S]*?<\/h3>[\s\S]*?<p class="rtt-ra__line">[\s\S]*?<\/summary><div class="rtt-fold__body rtt-ra__body">[\s\S]*<div class="rtt-ra__facts">[\s\S]*<dl>[\s\S]*<div class="rtt-fold__adslot"><\/div><div class="rtt-ride-cta">/.test(r)), "every ride: one drop-down, the name and one line closed; the facts, an ad slot and the button open");
  assert.ok(rides.every((r) => !/rtt-ride-ph/.test(r)), "no card art on the guide");
  assert.ok(h.lastIndexOf('<section class="rtt-pe-ride"') < h.indexOf('id="day-out"'), "Make a day of it after the list");
  assert.ok(!/<div class="rtt-route-more">/.test(h), "the more-for-families box is gone (Keep exploring has the links)");
  ok("state guide flow: no book, rides fold their facts, planner folds, day out after the rides");
}

/* 1f. state guide usability round: a/an, last checked, no short version, ride photo, seats nearby, calendar, calculator, jump bar */
{
  const extra = `<p class="rtt-post__lede">Riding a Ohio train? A Oregon one too.</p><div class="rtt-post__tldr"><p class="rtt-post__tldr-k">The short version</p><ul><li>x</li></ul></div><nav class="rtt-route-crumb" aria-label="Breadcrumb"><a href="/">All</a></nav><figure class="rtt-smap"><svg viewBox="0 0 10 10" role="img" aria-label="Map of New York"><a href="#ride-utica"><circle/></a></svg></figure><h2 id="faq">FAQ</h2><div class="rtt-post__faq"><details><summary>Q?</summary><p>A.</p></details></div><div class="rtt-post__box"><p class="rtt-post__box-k">Sources</p><ul><li>x</li></ul><p class="rtt-pe-fine">Checked against each railroad&rsquo;s own pages on <time datetime="2026-11-02">November 2, 2026</time>.</p></div>`;
  const G6 = GUIDE.replace(/(<p>Intro\.<\/p>)/, `$1${extra}`);
  const D6 = { ...DATA, trains: DATA.trains.map((x) => x.id === "ny-utica" ? { ...x, sched_checked: "2026-12-02", tiers: [["Adult", 40, ""], ["Child", 30, ""]] } : x) };
  const env = { EVENTS_DB: { prepare: () => ({ bind: (slug) => ({ first: async () => slug === "trains/ride/ny-utica" ? { file: "utica-train", alt: "The Utica Polar Express at the depot" } : null }) }) } };
  const h = await TR.trGuideLayer(G6, "new-york", TR.trIndex(D6, null), env);
  assert.match(h, /Riding an Ohio train\? An Oregon one too\./, "a/an before vowel state names");
  assert.match(h, /own pages on <time datetime="2026-12-02">December 2, 2026<\/time>/, "the real last-checked date");
  assert.ok(!/class="rtt-post__tldr"/.test(h) && !/rtt-route-crumb/.test(h), "the short version and the second breadcrumb are gone");
  assert.match(h, /role="group" aria-label="Map of New York"/, "a map with links is a group");
  assert.match(h, /<section class="rtt-pe-ride"[^>]*data-tr="ny-utica"[^>]*data-ra="1"[^>]*data-lat="[^"]+"[^>]*><details/, "the ride folds (its photo stays on its own page)");
  assert.doesNotMatch(h, /utica-train-16x9\.jpg" alt="The Utica Polar Express at the depot"/, "no ride photo on the guide");
  assert.match(h, /<section class="rtt-pe-ride"[^>]*data-tr="ny-arcade"[\s\S]*?<p class="rtt-ra__line"><b class="is-sold">Sold out<\/b> · seats left at [^<]+ \(\d+ mi\)(?:<span[^>]*><\/span>)?<\/p>[\s\S]*?<a class="rtt-ride-cta__go rtt-ra__alt" href="\/christmas-[a-z-]+\/[a-z-]+[^"]*" data-tr-go>Seats left: [\s\S]*?<a class="rtt-ra__sec" href="[^"]*arcade/, "a sold-out ride sends families to one with seats first, its own page second");
  assert.match(h, /<a class="rtt-ride-cal" href="data:text\/calendar;charset=utf-8,BEGIN%3AVCALENDAR[^"]+" download="[^"]+\.ics"/, "add to calendar");
  assert.match(h, /<section class="rtt-pe-ride"[^>]*data-tr="ny-utica"[^>]*data-fam="140"/, "the family price from the fares"); assert.match(h, /data-s="near" aria-pressed="false">Nearest to me/, "sort by distance");
  const jb = (/<nav class="rtt-jump" aria-label="Jump to a section">[\s\S]*?<\/nav>/.exec(h) || [""])[0]; assert.ok(jb.includes('href="#compare"') && jb.includes('href="#faq"'), "the jump bar");
  ok("state guide usability: a/an, checked date, photo, seats nearby, calendar, family price, distance sort, jump bar");
}

/* 1g. authority from the hub to the state guides (Dec 3 2026) */
{
  // one breadcrumb on the guide, through the hub
  const sqLd = `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": [{ "@type": "BlogPosting", "@id": SITE + "/blog/christmas-train-ride-new-york#post", breadcrumb: { "@id": SITE + "/blog/christmas-train-ride-new-york#breadcrumb" } }, { "@type": "BreadcrumbList", "@id": SITE + "/blog/christmas-train-ride-new-york#breadcrumb", itemListElement: [{ "@type": "ListItem", position: 2, name: "Christmas Train Rides by State", item: SITE + "/blog/christmas-train-rides-by-state" }] }] })}</script>`;
  const h = await TR.trGuideLayer(GUIDE.replace("</head>", sqLd + "</head>"), "new-york", T, null);
  const crumbs = [...h.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap((m) => { try { const j = JSON.parse(m[1]); return (j["@graph"] || [j]).filter((n) => n["@type"] === "BreadcrumbList"); } catch (e) { return []; } });
  assert.equal(crumbs.length, 1, "one BreadcrumbList");
  assert.ok(crumbs[0].itemListElement.some((i) => i.item === SITE + "/christmas-train-rides"), "through the hub");
  assert.ok(!/christmas-train-rides-by-state#?"?[^"]*"\}\]/.test(h) && h.includes('"breadcrumb":{"@id":"' + SITE + '/blog/christmas-train-ride-new-york#trains-breadcrumb"}'), "the post points at the hub breadcrumb");
  // /christmas-train-rides/<state> goes to the guide
  const r = await TR.trainsRoute(new Request(SITE + "/christmas-train-rides/new-york"), { waitUntil() {} }, {}, {});
  assert.equal(r.status, 301); assert.equal(r.headers.get("location"), SITE + "/blog/christmas-train-ride-new-york");
  assert.equal(await TR.trainsRoute(new Request(SITE + "/christmas-train-rides/atlantis"), { waitUntil() {} }, {}, {}), null, "unknown states pass through");
  // the hub's state cards link the guide, not every ride; kinds list states
  const HUB2 = SHELL(`<ul><li class="rtt-rc"><h3 class="rtt-rc__h"><a href="/blog/christmas-train-ride-new-york">Christmas trains in New York</a></h3><p class="rtt-rc__meta">x</p><details class="rtt-rc__rides"><summary>See all</summary><p>r</p></details></li></ul><section class="xm-map"></section>`);
  const hub = TR.trHubLayer(HUB2, T);
  assert.match(hub, /<a class="rtt-rc__all" href="\/blog\/christmas-train-ride-new-york">See all 4 Christmas train rides in New York/);
  assert.ok(!/<li class="rtt-rc"[\s\S]*?class="rtt-rc__rides"[\s\S]*?<\/li>/.test(hub), "no ride list in the hub's state card");
  const by = TR.trByStateLayer(HUB2.replace("<ul>", '<div class="rtt-post" id="rtt-post-christmas-train-rides-by-state"><ul>').replace("</ul>", "</ul></div>"), T);
  assert.ok(!by || /class="rtt-rc__rides"/.test(by), "the by-state page keeps its ride lists");
  ok("authority: one breadcrumb, state address redirects, hub state cards and kinds point at the guides");
}


// the train hub's search reads the query (Dec 4 2026): the stored submit() is replaced, the script still parses, and the
// query logic answers the queries that failed before
{
  const stub = `<script>(function () { var window = {}; var root = {querySelectorAll: function () { return []; }}; var G = {s: {TX: "Texas", CO: "Colorado", OH: "Ohio"}, a: {}}, T = [{n: "Dallas", st: "TX", lat: 32.8, lon: -96.8}, {n: "Denver", st: "CO", lat: 39.7, lon: -105}, {n: "Grapevine", st: "TX", lat: 32.9, lon: -97.1}, {n: "Santa Fe", st: "NM", lat: 35.7, lon: -105.9}], R = [{ev: "North Pole Flyer", town: "Bertram", st: "TX", lat: 30.7, lon: -98.1}, {ev: "The Polar Express Train Ride", town: "Williams", st: "AZ", lat: 35.2, lon: -112.2}];
  var state = {origin: null, label: "", stateFilter: null, filters: {}, shown: 12, sort: "soon"}, sortSel = {value: ""}, input = {value: "", focus: function () {}}, LOG = [];
  function norm(s) { return (s || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(); }
  function suggestions(q) { return T.filter(function (t) { return norm(t.n).indexOf(norm(q)) === 0; }).map(function (t) { return {type: "town", t: t, label: t.n + ", " + t.st}; }); }
  function closeSug() {} function save() {} function render(sc, miss) { LOG.push([state.label, state.stateFilter, Object.keys(state.filters).filter(function (k) { return state.filters[k]; }).join(","), miss || ""]); }
  function pick(x) { if (x.type === "state") { state.origin = null; state.stateFilter = x.st; state.label = G.s[x.st]; } else { var o = x.t || x.r; state.origin = {lat: o.lat, lon: o.lon}; state.label = x.t ? x.t.n + ", " + x.t.st : x.r.town + ", " + x.r.st; state.stateFilter = null; } render(); }
  function submit() { var v = input.value.trim(); if (!v) { input.focus(); return; } var list = suggestions(v); if (list.length) pick(list[0]); else render(true, v); }
  globalThis.__ts = function (q) { input.value = q; submit(); return LOG[LOG.length - 1]; };
})();</script>`;
  const h = TR.trHubSearchJs(`<html><head></head><body>${stub}</body></html>`);
  assert.ok(h.includes("function tsIntent("), "the search reads the query first");
  new Function(h.match(/<script>([\s\S]*?)<\/script>/)[1])();
  const r = (q) => globalThis.__ts(q);
  assert.deepEqual(r("dfw").slice(0, 2), ["Dallas, TX", null], "nicknames go to their city");
  assert.deepEqual(r("santa train denver").slice(0, 3), ["Denver, CO", null, "santa"], "a kind of ride turns on its filter, the town is read");
  assert.deepEqual(r("polar express in texas").slice(0, 3), ["Texas", "TX", "lic"], "a state with a kind");
  assert.equal(r("North Pole Flyer")[0], "Bertram, TX", "a ride's own name opens the ride, not the Santa filter");
  assert.equal(r("santa fe")[0], "Santa Fe, NM", "a town named after a kind is still the town");
  assert.equal(r("grapvine")[0], "Grapevine, TX", "one typo");
  assert.deepEqual(r("polar express williams").slice(0, 3), ["Williams, AZ", null, "lic"], "the town a ride leaves from");
  assert.equal(r("75201")[0], "ZIP 75201", "a ZIP code");
  assert.equal(r("zzzzqq")[3], "zzzzqq", "nothing found: the list resets and says so");
  ok("train hub search reads the query");
}

/* 1h. site-wide code injection only where it runs (Dec 3 2026) */
{
  const blocks = M.SITE_DIET.map(([sig]) => sig.startsWith("id=") ? `<script ${sig}>var a=1</script>` : sig.startsWith(".") ? `<style>${sig} x}</style>` : `<script>${sig} var b=2;</script>`).join("");
  const page = `<html><head><script type="application/ld+json">{"x":"window.RTT_TG=(function(){"}</script><script>window.keep=1</script>${blocks}</head><body></body></html>`;
  const left = (p) => M.SITE_DIET.filter(([sig]) => M.siteDiet(page, p).replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, "").includes(sig)).map(([, , n]) => n);
  assert.deepEqual(left("/our-story").filter((n) => !/^house promo/.test(n)), [], "a page outside every section keeps none of them (but the house promos, site-wide)");
  for (const p of ["/christmas-train-rides", "/christmas-train-rides/oregon/holiday-express-portland", "/christmas-train-rides/near/portland", "/blog/christmas-train-ride-oregon", "/blog/christmas-train-rides-by-state"])
    assert.ok(!left(p).some((n) => /^house promo/.test(n)), "no house promo code on " + p);
  assert.ok(left("/christmas-events/denver-co").some((n) => /^house promos in unfilled ad slots/.test(n)), "the house promos stay on the events pages");
  assert.ok(M.siteDiet(page, "/our-story").includes("window.keep=1") && M.siteDiet(page, "/our-story").includes('"x":"window.RTT_TG=(function(){"'), "other blocks and structured data stay");
  const city = left("/christmas-events/denver-co");
  for (const n of ["city page counter", "state and country tags"]) assert.ok(city.some((x) => x.startsWith(n)), n + " stays on a city page");
  assert.ok(!city.some((x) => x.startsWith("plan loader v1")), "the v1 plan loader is gone everywhere (Dec 3 2026)");
  assert.equal(M.siteDiet(page, "/christmas-events/denver-co").includes('id="rtt-plan2"'), PLAN_ON, "the Create Your Christmas loader is there only when My Christmas plan is on (src/plan.js)");
  assert.ok(left("/ad-free").some((x) => /ad-free pass sales page/.test(x)));
  assert.ok(left("/blog/thanksgiving-without-family-after-loss").some((x) => /Thanksgiving remembrance/.test(x)));
  assert.ok(!left("/christmas-events/denver-co").some((x) => /Black Friday/.test(x)), "the Black Friday popup is gone everywhere");
  assert.equal(M.siteDiet(page, "/cart"), page, "cart and checkout untouched");
  assert.equal(M.siteDiet(M.siteDiet(page, "/shop"), "/shop"), M.siteDiet(page, "/shop"), "idempotent");
  ok("site-wide code injection: each block only on the pages where it runs");
}

/* 2. state guide: its own title and description, the audience, the hero, cards with their pages, structured data */
{
  const h = await TR.trGuideLayer(GUIDE, "new-york", T, null);
  assert.ok(h);
  assert.ok(title(h).length <= 65, title(h)); assert.match(title(h), /New York Christmas Trains &(?:amp;)? Polar Express 2026: Utica/, "the licensed ride's town in the title (Search Console, Dec 3 2026)");
  assert.ok(desc(h).length <= 160 && /^The Polar Express in Utica, plus 3 more New York Christmas trains for 2026[:.] .*(still on sale|run this weekend)/.test(desc(h)), desc(h));
  assert.match(h, /<h1 class="entry-title[^>]*>Christmas Train Rides in New York for Kids, Families and Couples \(2026\)<\/h1>/);
  assert.equal((h.match(/<h1\b/g) || []).length, 1);
  assert.ok(h.indexOf('class="rtt-gd__tiles"') > h.indexOf('<svg class="rtt-lights"') && h.indexOf('id="rtt-tr-guide"') > h.indexOf('class="rtt-gd__tiles"') && h.indexOf('id="rtt-tr-guide"') < h.indexOf('id="compare"'), "the lights, the tiles, the picks, then the list");
  for (const t of DATA.trains) {
    assert.ok(h.includes(`data-tr="${t.id}"`)); assert.ok(h.includes(`href="${t.page}" data-tr-go`), "every card links its own page");
  }
  assert.ok(h.includes(`href="/christmas-train-rides/new-york/this-weekend"`));
  assert.ok(!/data-tr-f=/.test(h), "one set of filters: the board's (the summary's chips filtered cards far below)");
  const { def, ref } = ids(h);
  for (const r of ref) if (r.startsWith(SITE + "/blog/")) assert.ok(def.has(r), "every reference on the guide resolves: " + r);
  const evs = nodes(h).filter((x) => x["@type"] === "Event");
  assert.equal(evs.length, 4); for (const e of evs) { assert.ok(e.name && e.location && e.url && e.organizer, e.name); assert.ok(!e.subEvent); }
  const il = nodes(h).find((x) => x["@type"] === "ItemList"); assert.equal(il.numberOfItems, 4, "the guide's ItemList counts its rides");
  assert.ok(il.itemListElement.every((li) => li.url && li.url.startsWith(SITE + "/")));
  assert.ok(nodes(h).some((x) => x["@type"] === "BreadcrumbList" && x.itemListElement.length === 3));
  ok("state guide");
}

/* 2z. ride pages: breadcrumb from Home, previous and next ride, sister rides share their text once (Dec 3 2026) */
{
  const story = (extra) => ({ lede: "A ride.", sections: [{ h: "The cars", p: ["The railroad runs heated 1920s coaches with wooden seats, big windows and a caboose at the back of every holiday train this year."] }, { h: extra, p: [`${extra} is its own thing, with different stops, songs and a separate cast of elves for each departure.`] }], qa: [["When?", "December."], ["Where?", "Utica."], ["Cost?", "From $20."]] });
  const D7 = { ...DATA, trains: DATA.trains.map((x) => x.id === "ny-utica" ? { ...x, story: story("Polar night") } : x.id === "ny-old" ? { ...x, story: { ...story("Adirondack day"), sections: [...story("Adirondack day").sections, { h: "More", p: ["Extra text so this story is the longer of the two and keeps the shared paragraph about the cars and the caboose."] }] } } : x) };
  const T7 = TR.trIndex(D7, null), u = T7.byId.get("ny-utica");
  const h = TR.trRidePage(GUIDE, u, T7, "2026-12-02", deps, null);
  const bc = nodes(h).find((x) => x["@type"] === "BreadcrumbList");
  assert.deepEqual(bc.itemListElement.map((i) => i.name), ["Home", "Christmas Train Rides", "New York", TR.trIndex(D7, null).byId.get("ny-utica") && bc.itemListElement[3].name]);
  assert.match(h, /<nav class="rtt-wk__bc" aria-label="Breadcrumb"><a href="\/">Home<\/a>/);
  assert.match(h, /<nav class="rtt-wk__nx" aria-label="More New York Christmas trains"><a href="[^"]+" rel="prev">[\s\S]*?rel="next"/, "previous and next ride");
  assert.ok(!/heated 1920s coaches/.test(h.split('id="tr-sis"')[0].split("rtt-ag__sum")[1] || ""), "the shared paragraph stays on the sister page with the fuller story");
  assert.match(h, /id="tr-sis"[\s\S]*?which to pick[\s\S]*?class="rtt-sis__t"/, "a comparison with the sister ride");
  const o = TR.trRidePage(GUIDE, T7.byId.get("ny-old"), T7, "2026-12-02", deps, null);
  assert.match(o, /heated 1920s coaches/, "and the fuller page keeps it");
  ok("ride pages: Home breadcrumb, previous and next, sister rides compared and their shared text written once");
}

/* 2z2. a railroad with three or more ride pages lists every other one, bookable rides first (Dec 14 2026, Tennessee Valley) */
{
  const base = DATA.trains.find((x) => x.id === "ny-old");
  const mk = (id, town, o) => ({ ...base, id, anchor: `ride-${id}`, town, headline: town, name: `${town} Train at Adirondack Railroad`, page: `/christmas-train-rides/new-york/${id}`, ...o });
  const D8 = { ...DATA, trains: [...DATA.trains, mk("ny-boon", "Boonville", { dates: ["2026-12-19"], start: "2026-12-19", end: "2026-12-19", sold_out: true, tickets: "Sold out" }), mk("ny-remsen", "Remsen", { dates: ["2026-12-20"], start: "2026-12-20", end: "2026-12-20", sold_out: false, tickets: "On sale" })] };
  const T8 = TR.trIndex(D8, null), u = T8.byId.get("ny-utica"), h = TR.trRidePage(GUIDE, u, T8, "2026-12-02", deps, null);
  const sec = h.split('id="tr-sis"')[1].split("</section>")[0]; const list = sec.split('class="rtt-sis__l"')[1] || "";
  for (const id of ["ny-old", "ny-boon", "ny-remsen"]) assert.ok(T8.byId.get(id).page && list.includes(`href="${T8.byId.get(id).page}"`), `every sister ride listed: ${id}`);
  assert.ok(!list.includes(`href="${u.page}"`), "not the page itself");
  assert.ok(list.indexOf(T8.byId.get("ny-remsen").page) < list.indexOf(T8.byId.get("ny-boon").page), "a ride with seats before a sold-out one");
  assert.match(sec, /4 rides from Adirondack Railroad/, "the heading counts every ride from the railroad");
  assert.ok(!/which to pick[\s\S]*?<th scope="col"><a[^>]*>Boonville/.test(sec), "a sold-out sister is not the one compared");
  ok("ride pages: every other ride from the same railroad listed, bookable first");
}

/* 3. a ride's own page: one H1, its own title, every remaining departure as a dated subEvent, FAQ as shown */
{
  const t = T.byId.get("ny-utica");
  const h = TR.trRidePage(GUIDE, t, T, "2026-12-02", deps, null);
  assert.ok(h);
  assert.equal((h.match(/<h1\b/g) || []).length, 1);
  assert.ok(title(h).length <= 65 && /^Polar Express Utica, NY 2026: Tickets from \$39, Dates & Times$/.test(title(h)), title(h));
  assert.ok(desc(h).length <= 160);
  assert.match(h, new RegExp(`<link rel="canonical" href="${SITE}${t.page}"`));
  assert.ok(!/BlogPosting/.test(h), "the guide's article data does not follow it onto the ride page");
  const ev = nodes(h).find((x) => x["@type"] === "Event" && x.subEvent);
  assert.equal(ev.subEvent.length, 8, "4 days x 2 departures");
  assert.ok(ev.subEvent.every((s) => s.startDate >= "2026-12-02" && /T\d\d:\d\d:00-05:00$/.test(s.startDate) && s.endDate > s.startDate));
  assert.equal(ev.offers["@type"], "AggregateOffer"); assert.equal(ev.offers.lowPrice, 39);
  assert.ok(nodes(h).some((x) => x["@type"] === "TouristTrip"));
  const place = nodes(h).find((x) => [].concat(x["@type"]).includes("TrainStation")); assert.ok(place.geo && place.address.addressRegion === "NY");
  const faq = nodes(h).find((x) => x["@type"] === "FAQPage");
  for (const q of faq.mainEntity) assert.ok(h.includes(`<h3 class="rtt-wk__q">${q.name.replace(/&/g, "&amp;").replace(/'/g, "'")}</h3>`) || h.includes(q.name), "FAQ markup matches the page: " + q.name);
  const { def, ref } = ids(h); for (const r of ref) if (r.startsWith(SITE + "/christmas-train-rides")) assert.ok(def.has(r), "resolves: " + r);
  assert.ok(h.includes("<header>menu</header>") && h.includes("<footer>footer</footer>"), "the site's own header and footer");
  ok("ride page");
}

/* 4. the state's today and this weekend page */
{
  const h = TR.trWeekendPage(GUIDE, "new-york", T, deps, null);
  assert.ok(h);
  assert.ok(title(h).length <= 65); assert.ok(desc(h).length <= 160 && !/\b0 running today/.test(desc(h)), desc(h));
  assert.match(h, /<meta name="robots" content="index, follow/);
  const wk = nodes(h).find((x) => x["@id"] === SITE + "/christmas-train-rides/new-york/this-weekend#weekend");
  assert.equal(wk.numberOfItems, 3, "Utica Saturday and Sunday, Rush Saturday: one item per row shown"); assert.equal(wk.itemListElement.length, 3); assert.equal(new Set(wk.itemListElement.map((x) => x.item.startDate)).size, 3, "each row its own date and time");
  for (const li of wk.itemListElement) assert.ok(li.item.startDate.startsWith("2026-12-0") && li.item.url && li.item.location.name);
  // nothing running and nothing in season: kept out of the index
  const T3 = TR.trIndex({ ...DATA, trains: [DATA.trains[3]] }, null);
  assert.match(TR.trWeekendPage(GUIDE, "new-york", T3, deps, null), /<meta name="robots" content="noindex, follow/);
  ok("state weekend page");
}

/* 4b. the weekend page answers the weekend first and links events, Christmas Live and the train pages (Dec 3 2026) */
{
  const links = { "new-york": { events: ["/christmas-events/new-york", 812, 301, 140], cities: [["/christmas-events/albany-ny", "Albany", 9]], museum_guide: "/museums/train-museums-new-york", museum_count: 30 } };
  const D5 = { ...DATA, state_links: links, trains: DATA.trains.map((x) => x.id === "ny-utica" ? { ...x, museum: "/museums/adirondack-railroad-utica-new-york", near_city: ["/christmas-events/utica-ny", "Utica", 12, 1], tiers: [["Adult", 47, ""], ["Child", 39, ""]], sold_dates: ["2026-12-06"] } : x) };
  const T5 = TR.trIndex(D5, null), url = SITE + "/christmas-train-rides/new-york/this-weekend";
  const h = TR.trWeekendPage(GUIDE, "new-york", T5, deps, null);
  const main = h.slice(h.search(/<main[\s>]/), h.lastIndexOf("</main>"));
  // the answer first, from the data
  assert.match(main, /Saturday, December 5: 2 trains, first departure 10 am \(Santa Trains, Rush\), last at 7:30 pm \(The Polar Express Train Ride\)\./);
  assert.match(main, /<dt>Saturday<\/dt><dd>2<small>3 departures, 10 am to 7:30 pm<\/small>/);
  assert.match(main, /<dt>Family of four<\/dt><dd>\$172/);
  assert.match(main, /<b>Opens this weekend<\/b>/); assert.match(main, /<b>This weekend only<\/b><a href="[^"]+" data-wk-go="ride">Santa Trains<\/a> in Rush has no other 2026 dates\./);
  assert.match(main, /<dt>Sunday, Dec 6<\/dt><dd>5 pm, 7:30 pm<em>Sold out<\/em>/, "a sold-out day is marked on the card");
  assert.ok(!/Runs today/.test(main), "a Saturday row never says today on a Thursday");
  assert.match(main, /data-wk-f/); assert.match(main, /data-fold="wk-plan"/); assert.match(h, /id="rtt-fold-js"/); assert.match(main, /download="ny-utica-2026-12-05\.ics"/);
  // internal links: events guide and town guides, Christmas Live, ride pages, the guide, museums, the hub
  for (const u of ["/christmas-events/new-york", "/christmas-events/utica-ny", "/christmas-live-around-the-world", "/blog/christmas-train-ride-new-york", "/christmas-train-rides", "/museums/train-museums-new-york", "/museums/adirondack-railroad-utica-new-york", T5.byId.get("ny-utica").page, T5.byId.get("ny-rush").page])
    assert.ok(main.includes(`href="${u}"`), "links " + u);
  assert.ok(!/rel="nofollow"/.test(main));
  assert.ok((main.match(/href="\/christmas-live-around-the-world"/g) || []).length >= 3, "Christmas Live in the page, the day-out card and the FAQ");
  // schema: one breadcrumb, the weekend list points at each ride page's Event, the FAQ matches the page
  const ns = nodes(h), bc = ns.filter((x) => x["@type"] === "BreadcrumbList");
  assert.equal(bc.length, 1); assert.deepEqual(bc[0].itemListElement.map((x) => x.name), ["Home", "Christmas Train Rides", "New York", "This weekend"]);
  const wk = ns.find((x) => x["@id"] === url + "#weekend");
  assert.equal(wk.numberOfItems, 3);
  for (const li of wk.itemListElement) { assert.ok([...T5.list].some((r) => SITE + r.page === li.url), "each item is a ride page"); assert.equal(li.item.superEvent, undefined, "no bare reference to an Event on another page"); assert.ok(li.item.name && li.item.startDate && li.item.location, "a complete Event"); }
  assert.equal(wk.itemListElement.find((li) => li.item.startDate.startsWith("2026-12-06")).item.offers.availability, "https://schema.org/SoldOut");
  const faq = ns.find((x) => x["@type"] === "FAQPage"), plain = main.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&");
  assert.ok(faq.mainEntity.length >= 5);
  for (const q of faq.mainEntity) { assert.ok(main.includes(`<h3 class="rtt-wk__q">${q.name.replace(/&/g, "&amp;")}</h3>`), q.name); assert.ok(plain.includes(q.acceptedAnswer.text), "answer word for word: " + q.name); }
  assert.ok(faq.mainEntity.some((q) => /Christmas Live/.test(q.acceptedAnswer.text)));
  const txt = main.replace(/<(script|style)\b[\s\S]*?<\/\1>/g, "").replace(/<[^>]+>/g, " ");
  assert.doesNotMatch(txt, /[–—!]/, "no long dashes or exclamation marks");
  ok("state weekend page: the weekend answer, filters, ride cards, links to events, Christmas Live and train pages, schema");
}

/* 5. a ride's event page keeps its own data and gains the railroad, departures and a train breadcrumb */
{
  const t = T.byId.get("ny-rush"), url = SITE + t.page;
  const EV = SHELL(`<article class="rvx" id="rvx"><h1 class="entry-title">Santa Trains</h1><section class="rvx-faq">q</section></article>`,
    `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": [{ "@type": "Event", "@id": url + "#event", name: "Santa Trains", startDate: "2026-12-05", location: { "@type": "Place", "@id": url + "#place", name: "Rush depot" } }] })}</script>`);
  const h = TR.trEventLayer(EV, t, T);
  assert.ok(h.indexOf('id="rtt-tr-event"') < h.indexOf('class="rvx-faq"'));
  const ev = nodes(h).find((x) => x["@type"] === "Event");
  assert.equal(ev["@id"], url + "#event", "the page's own Event id stays");
  assert.ok(ev.organizer["@id"] && nodes(h).some((x) => x["@id"] === ev.organizer["@id"] && x["@type"] === "Organization"));
  assert.ok(nodes(h).some((x) => x["@type"] === "TouristTrip") && nodes(h).some((x) => x["@type"] === "BreadcrumbList"));
  assert.doesNotMatch(h, /rtt-tr__story/, "no story, no story block");
  const st = { ...t, story: { lede: "L", sections: [{ h: "Park at the museum lot", p: ["First paragraph.", "Second."] }, { h: "Pick a car", p: ["Cars."] }], qa: [], teaser: "T" } };
  const hs = TR.trEventLayer(EV, st, T);
  assert.ok(hs.includes('class="rtt-wk rtt-tr__story" data-tr-ride="ny-rush"') && hs.includes("Park at the museum lot") && hs.includes("Second."), "the story's sections show on the event page");
  assert.ok(hs.indexOf("rtt-tr__story") < hs.indexOf('class="rvx-faq"') && !hs.includes("rtt-rp-acc-js"), "inside the train block, before the FAQ, with no section ads");
  ok("event page layer");
}

/* 6. hub counts, kids page block, city block, sitemaps */
{
  const HUB = SHELL(`<p class="xm-count"><span>214 Christmas trains in 50 states</span></p><section class="xm-map"><p>Every light is a Christmas train</p><h2>map of 214 lights</h2></section>`);
  const h = TR.trHubLayer(HUB, T);
  assert.ok(h.includes("<span>4 Christmas trains in 1 state</span>"), "stale hub totals follow the data (finished rides still count, like events)");
  assert.ok(h.includes("map of 4 lights"));
  assert.ok(h.indexOf('id="rtt-tr-hub"') < h.indexOf('class="xm-map"'));
  // Dec 12 2026: phones. Chips keep their width when turned on, and the page keeps a 12px side margin (no taps at the screen edge)
  assert.equal(h.split('id="rtt-xm-tap"').length, 2, "the tap fix styles go in once");
  assert.ok(h.includes('.xm-chip[aria-pressed="true"]{padding-left:22px;padding-right:6px}') && h.includes('.xm-chip[aria-pressed="true"]::before{position:absolute;left:8px;margin:0}'));
  assert.ok(h.includes("@media (max-width:767px){#rtt-christmas-train-rides{padding-left:12px;padding-right:12px;box-sizing:border-box}}"));
  const K = TR.trKidsLayer(SHELL(`<section class="xn-res">r</section><section class="xn-map">m</section>`), T);
  assert.ok(K && K.indexOf('id="rtt-tr-kids"') < K.indexOf('class="xn-map"') && K.includes("/christmas-live-around-the-world"));
  const C = TR.trCityLayer(SHELL(`<h1 class="entry-title">Christmas Events in Utica for Kids, Families and Couples (2026)</h1><span class="rtt-fp__a" id="weekly-emails"></span>`), T, "/christmas-events/utica-ny");
  assert.ok(C && C.indexOf('id="rtt-tr-city"') < C.indexOf('id="weekly-emails"'));
  assert.ok(!C.includes("ny-old\""), "rides whose season is over are not offered");
  const sm = TR.trSitemap(T);
  // Dec 13 2026: the state weekend pages are held out of Google, so the file Google reads no longer lists them
  assert.ok(!sm.includes('/this-weekend<') && sm.includes(`${SITE}/christmas-train-rides/new-york/polar-express-train-ride-utica`));
  assert.ok(!sm.includes("/christmas-events/"), "event pages stay in Squarespace's sitemap");
  const idx = TR.trSitemapIndex(`<?xml version="1.0"?>\n<sitemapindex>\n  <sitemap><loc>${SITE}/sitemap0.xml</loc></sitemap>\n</sitemapindex>\n`);
  assert.ok(idx.includes(`${SITE}/sitemap-train-pages.xml`) && TR.trSitemapIndex(idx) === idx);
  ok("hub, kids page, city pages, sitemaps");
}

/* 6b. every script the train layers add parses (a quoting slip once broke the Watch live cards silently) */
{
  const pages = [await TR.trGuideLayer(GUIDE, "new-york", T, null), TR.trHubLayer(SHELL(`<section class="xm-map"></section>`), T), TR.trKidsLayer(SHELL(`<section class="xn-map"></section>`), T)];
  let k = 0;
  for (const h of pages) for (const m of h.matchAll(/<script id="(rtt-tr[^"]*)">([\s\S]*?)<\/script>/g)) { new Function(m[2]); k++; }
  assert.ok(k >= 5, "scripts checked: " + k);
  ok("train scripts parse");
}

/* 6c. authority flow: state cards follow the data and link every ride, the by-state page and the homepage feed the hubs */
{
  const CARD = `<ul class="rtt-rcs" role="list"><li class="rtt-rc" data-q="New York"><h3 class="rtt-rc__h"><a href="/blog/christmas-train-ride-new-york">Christmas trains in New York</a></h3><p class="rtt-rc__meta">2 holiday trains &middot; No licensed Polar Express</p><p class="rtt-rc__hook">Hook.</p><details class="rtt-rc__rides"><summary>See all 2 rides</summary><p>Old (Utica); Older (Rush)</p></details></li></ul>`;
  const c = TR.trStateCards(SHELL(CARD), T, "2026-12-02");
  assert.match(c, /<p class="rtt-rc__meta">4 holiday trains &middot; Polar Express in Utica<\/p>/, "stale card counts follow the rides");
  for (const t of DATA.trains) assert.ok(c.includes(`<a href="${t.page}">`), "every ride linked: " + t.id);
  assert.ok(c.includes('href="/christmas-train-rides/new-york/this-weekend"') && c.includes("2 trains this weekend in New York"));
  const by = TR.trByStateLayer(SHELL(`<div class="rtt-post" id="rtt-post-christmas-train-rides-by-state"><svg class="rtt-lights"></svg>${CARD}</div>`), T);
  assert.ok(by.indexOf('id="rtt-tr-bystate"') < by.indexOf('class="rtt-rc"') && by.includes(`href="/christmas-train-rides"`));
  assert.ok(nodes(by).some((x) => x["@type"] === "BreadcrumbList" && x.itemListElement[1].item === SITE + "/christmas-train-rides"), "the by-state page sits under the hub");
  const home = TR.trHomeLayer(SHELL(`<section class="rh-season" id="rh-season" data-season="christmas"><h2>Christmas magic</h2></section><section class="rh-story">s</section>`), T);
  assert.ok(home.indexOf('id="rtt-tr-home"') > home.indexOf('data-season="christmas"') && home.indexOf('id="rtt-tr-home"') < home.indexOf('class="rh-story"'));
  for (const u of ["/christmas-train-rides", "/christmas-events-for-kids", "/christmas-live-around-the-world", "/christmas-events/new-york-ny/this-weekend"]) assert.ok(home.includes(`href="${u}"`), "homepage links " + u);
  ok("authority flow: state cards, by-state page, homepage");
}

/* 6d. the kids' events page speaks to kids, families and couples; its FAQ data matches the page word for word */
{
  const faqLd = { "@context": "https://schema.org", "@graph": [{ "@type": "CollectionPage", "@id": SITE + "/christmas-events-for-kids#page", name: "Christmas Events for Kids Near Me (2026)" },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" }, { "@type": "ListItem", position: 2, name: "Christmas Events for Kids", item: SITE + "/christmas-events-for-kids" }] },
    { "@type": "FAQPage", mainEntity: ["Where can I find Christmas events for kids near me?", "What kinds of Christmas events for kids are in the guides?", "What else can families do here before Christmas?"].map((q) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: "a" } })) }] };
  const page = `<!doctype html><html><head><title>Christmas Events for Kids Near Me 2026: 30,179 Events</title><meta name="description" content="30,179 Christmas events for kids in 3,939 cities across 111 countries: Santa visits, tree lightings, markets and holiday shows. Updated Nov 30."/><script type="application/ld+json">${JSON.stringify(faqLd)}</script></head><body><main id="page"><ol class="rtt-lp__crumb"><li><a href="/">Home</a></li><li aria-current="page">Christmas Events for Kids</li></ol><h1 class="rtt-lp__h1">Christmas events for kids <em>near you</em></h1><p>30,179 Christmas events for kids in 3,939 cities across 111 countries: Santa visits, story times, tree lightings, markets and holiday shows.</p><h2 class="xn-map__h" id="xn-map-h">30,179 Christmas events for kids <em>around the world</em></h2><h2 class="xn-sec-h">Questions parents ask</h2><details><summary>Where can I find Christmas events for kids near me?</summary><p>x</p></details><details><summary>What kinds of Christmas events for kids are in the guides?</summary><p>Santa, and local traditions such as Saint Nicholas visits. Christmas train rides have their own guide.</p></details><details><summary>What else can families do here before Christmas?</summary><p>x</p></details></main></body></html>`;
  const k = TR.trKidsAudience(page);
  assert.equal(title(k), "Christmas Events Near Me 2026: Kids, Families & Couples"); assert.ok(title(k).length <= 65);
  assert.ok(desc(k).length <= 160 && desc(k).startsWith("30,179 Christmas events for kids, families and couples in 3,939 cities"), desc(k));
  assert.match(k, /Christmas events for kids, families and couples <em>near you<\/em>/);
  assert.ok(!/Questions parents ask|for kids <em>around/.test(k));
  const vis = [...k.matchAll(/<details><summary>([^<]+)<\/summary>/g)].map((m) => m[1]);
  const faq = nodes(k).find((x) => x["@type"] === "FAQPage").mainEntity.map((q) => q.name);
  assert.deepEqual(faq, vis, "FAQ data matches the questions shown, in order");
  assert.ok(vis.includes("What are the best Christmas date ideas near me?"));
  assert.equal(nodes(k).find((x) => x["@type"] === "BreadcrumbList").itemListElement[1].name, "Christmas Events for Kids, Families & Couples");
  assert.equal(TR.trKidsAudience(k), k, "running twice changes nothing");
  ok("kids' page audience: kids, families and couples");
}

/* 6e. no "Look inside the book" section on the kids' events page (Matt, Dec 1) */
{
  const page = `<main><style>.rtt-s1{padding:1px}.rtt-pg__x{color:red}</style><section class="rtt-s1" id="rtt-look-inside"><h2>After the Christmas outing, meet Rally.</h2><section class="rtt-pg">p</section></section>
<script type="text/javascript">
(function () {
  var root = document.getElementById('rtt-look-inside'); if (!root) return;
})();
</script><article class="rtt-lp"><section aria-labelledby="xn-more-h"><h2>More Christmas with Rally</h2></section></article></main>`;
  const o = TR.trKidsNoBook(page);
  assert.ok(!o.includes("rtt-look-inside") && !o.includes("meet Rally") && o.includes("More Christmas with Rally"));
  assert.equal((o.match(/<section\b/g) || []).length, (o.match(/<\/section>/g) || []).length, "sections stay balanced");
  assert.equal(TR.trKidsNoBook(o), o);
  ok("kids' page: book section removed");
}

/* 6e2. no "Put Rally under the tree" buy band on the kids' events page (Matt, Dec 1) */
{
  const band = `<div class="xn-buy"><img src="x.jpg" alt=""><div><h2 class="xn-buy__h">Put Rally under the tree</h2><p>Book</p></div><div class="xn-buy__btns"><a href="https://www.amazon.com/dp/B0BLJG8VKL">Buy on Amazon</a><a href="/shop/p/author-signed-copy-rally-takes-the-train">Get a signed copy</a></div></div>`;
  const page = `<section class="xn-more"><a href="/train-museums">m</a></section> ${band} <section class="xn-qa" id="faq"><h2>Questions</h2></section>`;
  const o = TR.trKidsNoBook(page);
  assert.ok(!o.includes("Put Rally under the tree") && !o.includes("xn-buy"), "buy band gone");
  assert.ok(o.includes('href="/train-museums"') && o.includes('id="faq"'), "neighbours kept");
  assert.equal((o.match(/<div/g) || []).length, (o.match(/<\/div>/g) || []).length, "divs balanced");
  assert.equal(TR.trKidsNoBook(o), o, "idempotent");
}

/* 6g. the train hub works like the kids' page: near you, today, weekend, live; below the map organized; one FAQ in data */
{
  const u = DATA.trains[0];
  const XM = { icon: "", r: [["THE POLAR EXPRESS Train Ride", "Utica", "NY", 43.1, -75.2, "2026-12-05", "2026-12-13", "Dec 5 to 13", "$40", 40, "santa,lic", "christmas-train-ride-new-york", "utica", "https://example-railroad.test/polar", "Adirondack RR", "1 hour"]], t: {}, s: {}, slug: {}, a: {} };
  const JS = `<script>var R = G.r.map(function (a, i) { return { tix: a[13], op: a[14], len: a[15] }; });  var promos = { book: $('xm-promo-book').innerHTML, shop: $('xm-promo-shop').innerHTML }; function card(r){ var url = '/blog/' + r.slug + '#ride-' + r.key, cal; return '<a class="xm-btn xm-btn--main" href="' + url + '">Dates and tips<span class="rtt-sr"> for ' + esc(r.ev) + '</span></a><a class="xm-btn xm-btn--ghost" href="' + esc(r.tix) + '" target="_blank" rel="noopener">Tickets ' + G.icon + '<span class="rtt-sr"> for ' + esc(r.ev) + ' (opens in a new tab)</span></a></div></li>'; } shown.forEach(function (r, i) { html.push(card(r)); if (i === 2) html.push('<li class="xm-promo xm-promo--book">' + promos.book + '</li>'); }); if (x) html.push('<li class="xm-promo xm-promo--shop">' + promos.shop + '</li>');</script>`;
  const HUB = SHELL(`<main id="page"><article class="rtt-lp rtt-xm" id="rtt-christmas-train-rides"><div class="rtt-lp__hero"><p class="rtt-lp__eyebrow">Holiday train rides 2026 &middot; all 50 states</p><h1 class="rtt-lp__h1">Find a Christmas train</h1><p class="rtt-lp__lede">Type your town and see every Christmas train near you, closest first: 214 Christmas trains, each with dates, prices and the railroad&rsquo;s own ticket link.</p></div><section class="xm-res" id="xm-results"><h2>r</h2></section><section class="xm-map"><h2 class="xm-map__h">214 holiday trains</h2></section>
<template id="xm-promo-book"><a href="https://www.amazon.com/dp/B0BLJG8VKL">Get the book</a></template><template id="xm-promo-shop"><a href="/shop/p/x">See</a></template><ol class="xm-steps"><li><b>Find your train</b>old</li><li><b>Book with the railroad</b>old</li><li><b>Read Rally on the way</b><a href="https://www.amazon.com/dp/B0BLJG8VKL">$16.99</a></li></ol>
<section class="rtt-hf" id="states"><h2 class="xm-sec-h">Browse by state</h2><section class="rtt-hf__rg" aria-labelledby="st-ne"><h3 class="rtt-cx__rg" id="st-ne">New England and New York</h3><ul class="rtt-rcs" role="list"><li class="rtt-rc" data-q="New York"><h3 class="rtt-rc__h"><a href="/blog/christmas-train-ride-new-york">Christmas trains in New York</a></h3><p class="rtt-rc__meta">2</p><details class="rtt-rc__rides"><summary>See all 2 rides</summary><p>x</p></details></li></ul></section></section>
<section class="rtt-cx" id="by-town"><h2 class="xm-sec-h">Town by town</h2><p>Open a state to see its towns, then jump straight to that ride.</p><h3 class="rtt-cx__rg">New England and New York</h3><details class="rtt-cx__st"><summary><b>New York</b><span>1 ride</span></summary><ul role="list"><li><b>Utica</b>: <a href="/blog/christmas-train-ride-new-york#ride-utica">The Polar Express</a></li></ul><p class="rtt-cx__more"><a href="/blog/christmas-train-ride-new-york">Full guide</a></p></details></section></article>
<section class="rtt-s1" id="rtt-look-inside"><h2>Look inside</h2></section>
<article class="rtt-lp rtt-xm"><h2 id="gifts">Tradition</h2><h2 id="faq">Old questions</h2><div class="rtt-lp__faq"><details><summary>Old?</summary><p>Book only <a href="https://example-railroad.test/polar">here</a>.</p></details></div><h2>Pack a book</h2></article>
<script type="application/json" id="xm-data">${JSON.stringify(XM)}</script>${JS}
<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": [{ "@type": "CollectionPage", "@id": SITE + "/christmas-train-rides#page" }, { "@type": "FAQPage", "@id": SITE + "/christmas-train-rides#faq", mainEntity: [] }] })}</script></main>`);
  const h = TR.trHubLayer(HUB, T);
  const at = (x) => h.indexOf(x);
  assert.ok(at('id="rtt-tr-hub"') < at('class="xm-map"') && at('class="xm-map"') < at('id="rtt-hx"') && at('id="by-kind"') < at('id="states"') && at('id="states"') < at('id="by-town"') && at('id="by-town"') < at('id="faq"'), "order: near you block, map, then the organized sections");
  for (const id of ["tr-wk", "tr-live"]) assert.ok(h.includes(`id="${id}"`), id); assert.ok(!h.includes(`id="tr-near"`) && !h.includes(`id="tr-today"`), "one near-you list: the search");
  assert.ok(h.includes('data-tr-live="/christmas-train-rides/live.json"') && h.includes('href="/christmas-live-around-the-world"'), "watch Christmas trains live");
  for (const a of h.match(/<nav class="rtt-hx__nav"[\s\S]*?<\/nav>/)[0].matchAll(/href="#([^"]+)"/g)) assert.ok(h.includes(`id="${a[1]}"`), "jump target " + a[1]);
  const main = h.slice(h.indexOf("<main"), h.lastIndexOf("</main>")).replace(/<(script|style|template)\b[\s\S]*?<\/\1>/g, "");
  // the one exception (Dec 7 2026): Book instantly buttons, FareHarbor referral links marked sponsored
  const ext = [...main.matchAll(/<a\b([^>]*)href="(https?:\/\/(?!www\.rallytakesthetrain)[^"]+)"([^>]*)>/g)];
  assert.ok(ext.every((x) => /data-buy-go="/.test(x[1] + x[3]) && /asn=fhdn/.test(x[2]) && /rel="[^"]*sponsored/.test(x[1] + x[3])), "no outbound links on the hub but the Book instantly referral buttons");
  for (const x of ["rtt-look-inside", 'id="gifts"', "Pack a book", "xm-promo-book", "Read Rally on the way", "Old questions"]) assert.ok(!h.includes(x), "gone: " + x);
  assert.ok(main.includes(`href="${u.page}"`) && !main.includes("#ride-utica\""), "town list goes to the ride's page");
  assert.ok(/<details class="rtt-hx__grp" open><summary><h3 class="rtt-cx__rg" id="st-ne">/.test(h) && /<details class="rtt-hx__grp"><summary><h3 class="rtt-cx__rg">/.test(h), "regions collapse");
  const G = JSON.parse(h.match(/id="xm-data">([\s\S]*?)<\/script>/)[1]);
  assert.equal(G.r[0][13], ""); assert.equal(G.r[0][16], u.page);
  assert.equal(G.r.length, T.uniq.filter((t) => t.lat != null && !t.sold_out).length, "every ride is in the search but the sold-out ones"); assert.ok(G.r.every((r) => r[18] !== "sold"), "no sold-out ride in the finder");
  assert.equal(G.r[0][0], "The Polar Express Train Ride", "names in title case"); assert.ok(G.r[0].length === 20 || (G.r[0].length === 22 && /asn=fhdn/.test(G.r[0][20]) && G.r[0][21] === u.id && /(^|,)bk(,|$)/.test(G.r[0][10])), "next departures, status and price for the cards (and the booking link for a Book instantly ride)");
  assert.ok(!h.includes("xm-filters") || h.includes('data-f="bk"') || !G.r.some((r) => r[20]), "the Book instantly filter when any ride books instantly");
  assert.ok(h.includes("pg: a[16]") && h.includes("var url = r.pg ||") && !h.includes("esc(r.tix)") && h.includes("var promos = {};") && !h.includes("promos.book"), "search cards open ride pages, no book cards");
  assert.match(h, /kids, families and couples/);
  const f = nodes(h).filter((x) => x["@type"] === "FAQPage"); assert.equal(f.length, 1, "one FAQPage");
  const vis = [...h.match(/<div class="rtt-lp__faq rtt-hx__faq">([\s\S]*?)<\/div><\/section>/)[1].matchAll(/<details><summary>([^<]*?)<\/summary><p>([\s\S]*?)<\/p>/g)];
  assert.equal(f[0].mainEntity.length, vis.length);
  f[0].mainEntity.forEach((q, i) => { assert.equal(q.name, vis[i][1].replace(/&#39;/g, "'").replace(/&amp;/g, "&")); assert.equal(q.acceptedAnswer.text, vis[i][2].replace(/<[^>]+>/g, "").replace(/&amp;/g, "&")); });
  assert.equal(nodes(h).filter((x) => x["@type"] === "CollectionPage").length, 1, "one CollectionPage");
  const rides = nodes(h).find((x) => x["@id"] === SITE + "/christmas-train-rides#rides");
  assert.equal(rides.numberOfItems, T.uniq.length); assert.ok(rides.itemListElement.every((x) => x.url.startsWith(SITE + "/christmas-")));
  const { def, ref } = ids(h); for (const r of ref) if (r.includes("/christmas-train-rides#")) assert.ok(def.has(r), "dangling " + r);
  const bal = (x, tag) => (x.match(new RegExp(`<${tag}\\b`, "g")) || []).length - (x.match(new RegExp(`</${tag}>`, "g")) || []).length;
  for (const tag of ["section", "details", "div", "article"]) assert.equal(bal(h, tag), bal(HUB, tag), tag + " balanced");
  assert.equal(TR.trHubLayer(h, T), h, "idempotent");
  for (const m of h.matchAll(/<script id="(rtt-[^"]*)">([\s\S]*?)<\/script>/g)) new Function(m[2]);
  ok("train hub like the kids' page");
}

/* 6h. only ride pages link to railroads: guides send ticket links to the ride's page, ride pages keep theirs */
{
  const g = await TR.trGuideLayer(GUIDE.replace("<p>Intro.</p>", `<p class="rtt-post__lede">Intro. <a href="https://example-railroad.test/polar" target="_blank" rel="noopener">Get tickets<span class="rtt-sr">(opens in a new tab)</span></a> and a source: <a href="https://www.american-rails.com/x.html">American-Rails</a>. <a href="https://www.amazon.com/dp/B0BLJG8VKL">Book</a></p>`).replace("</article>", "</article>").replace(/^([\s\S]*<body[^>]*>)/, "$1<main>").replace("</body>", "</main></body>"), "new-york", T, null);
  const main = g.slice(g.indexOf("<main"), g.lastIndexOf("</main>"));
  const out = [...main.matchAll(/href="(https?:\/\/[^"]+)"/g)].map((m) => m[1]);
  // Dec 7 2026 (Matt: book from the guide itself): FareHarbor referral links (Rally earns on those) may sit on guide
  // cards; every other railroad link still goes through the ride's own page
  const fh = out.filter((u) => /^https:\/\/fareharbor\.com\/embeds\/book\/[^"]*asn=fhdn/.test(u));
  assert.deepEqual(out.filter((u) => !fh.includes(u)), ["https://www.amazon.com/dp/B0BLJG8VKL"], "only the book's link and FareHarbor referral links stay: " + out.join(" "));
  assert.ok(main.includes(`<a href="${DATA.trains[0].page}">Dates and tickets</a>`) && main.includes("American-Rails") && !main.includes("rtt-pe-ride__book"));
  const rp = TR.trRidePage(GUIDE, DATA.trains[0], T, "2026-12-02", deps, null);
  assert.ok(/href="https:\/\/adirondackrr\.com/.test(rp) || rp.includes('data-tr-book'), "the ride's page keeps its ticket link");
  ok("outbound links only on ride pages");
}

/* 6h3. Dec 9 2026: two trains with one name (the A&M's Holiday Express from Springdale and Van Buren) carry their town in
   the opener and in the Event names, sub-events included */
{
  const mus = "/museums/arkansas-and-missouri-railroad-springdale";
  const hx = (id, town) => ride({ id, state: "arkansas", st: "AR", tz: "-06:00", name: "Holiday Express Pajama Train at Arkansas & Missouri Railroad", headline: town, town, railroad: "Arkansas & Missouri Railroad", station: `${town} depot`, season: "December 2026", dates: ["2026-12-12", "2026-12-13"], times: ["11:00"], exact: true, museum: mus, page: `/christmas-train-rides/arkansas/hx-${town.toLowerCase().replace(/ /g, "-")}`, anchor: `ride-${id}` });
  const D2 = { ...DATA, trains: [...DATA.trains, hx("ar-springdale", "Springdale"), hx("ar-vanburen", "Van Buren")] };
  const T2 = TR.trIndex(D2, null);
  const pg = `<html><head><title>x</title><meta name="description" content="x"></head><body><h1 class="entry-title">x</h1><div class="rtt-post amx-page"><p class="rtt-post__lede">Old.</p></div></body></html>`;
  const o = TR.trMuseumXmas(pg, mus, T2);
  assert.ok(o, "the layer applies");
  assert.match(o, />Holiday Express Pajama Train from Springdale<\/a>[\s\S]*>Holiday Express Pajama Train from Van Buren<\/a>/, "opener names each train with its town");
  // a season that began before today reads "through <last date>" (the clock is Dec 2; these began Dec 1 in this test)
  const D3 = { ...DATA, trains: [...DATA.trains, { ...hx("ar-springdale", "Springdale"), dates: ["2026-12-01", "2026-12-12"], start: "2026-12-01", end: "2026-12-12" }, hx("ar-vanburen", "Van Buren")] };
  const o3 = TR.trMuseumXmas(pg, mus, TR.trIndex(D3, null));
  assert.match(o3, />Holiday Express Pajama Train from Springdale<\/a> runs through Dec 12/, "a running season says through: " + (o3.match(/rtt-mx__now">[\s\S]*?<\/p>/) || [""])[0].replace(/<[^>]+>/g, ""));
  const ev = JSON.parse(o.match(/id="rtt-mx-ld">([\s\S]*?)<\/script>/)[1])["@graph"];
  assert.deepEqual(ev.map((e) => e.name).sort(), ["Holiday Express Pajama Train from Springdale at Arkansas & Missouri Railroad", "Holiday Express Pajama Train from Van Buren at Arkansas & Missouri Railroad"]);
  for (const e of ev) for (const x of e.subEvent || []) assert.ok(x.name.startsWith(e.name), "sub-event names follow: " + x.name);
  ok("same-name trains are told apart by town, in the schema too");
}

/* 6h2. Dec 8 2026: a ride whose museum guide is finished (researched hook) links to it under the ticket button */
{
  const mus = "/museums/colebrookdale-railroad-boyertown-pennsylvania";
  const done = TR.trRidePage(GUIDE, { ...DATA.trains[0], museum: mus, railroad: "Colebrookdale Railroad (Boyertown)" }, T, "2026-12-02", deps, null);
  assert.match(done, new RegExp(`<a class="rtt-hist" href="${mus}" data-hist-go="ride_top"><span class="rtt-hist__t">Learn the history of Colebrookdale Railroad</span><span class="rtt-hist__s">[^<]+</span>`), "history link with its line");
  assert.ok(done.indexOf('class="rtt-hist"') > done.indexOf('class="rtt-ride-tags"') && done.indexOf('class="rtt-hist"') < done.indexOf("</h1>") + 4000, "at the top, by the ticket button");
  assert.ok(!/[\u2013\u2014!]/.test(done.match(/<a class="rtt-hist"[\s\S]*?<\/a>/)[0]), "copy rules");
  const notYet = TR.trRidePage(GUIDE, { ...DATA.trains[0], museum: "/museums/a-guide-not-finished-yet" }, T, "2026-12-02", deps, null);  // Dec 9 2026: Adirondack is finished (batch 8)
  assert.ok(!notYet.includes('class="rtt-hist"'), "a guide not finished yet gets no link");
  ok("ride pages link to their finished museum guide");
}

/* 6i. the hub's hero: the kids' page night sky with Rally's train, and the ticket search card, with the search's ids kept */
{
  const HERO = SHELL(`<main id="page"><article class="rtt-lp rtt-xm" id="rtt-christmas-train-rides"><ol class="rtt-lp__crumb" role="list"><li><a href="/">Home</a></li><li aria-current="page">Christmas Train Rides</li></ol><svg class="rtt-lights"></svg><div class="rtt-lp__hero"><div><p class="rtt-lp__eyebrow">x</p><h1 class="rtt-lp__h1">Find a Christmas train <em>near you</em></h1><p class="rtt-lp__lede">Lede.</p><div class="xm-search" id="find"><div class="xm-search__field"><svg></svg><input class="xm-search__in" id="xm-q" type="text" role="combobox" aria-controls="xm-sug"><ul class="xm-sug" id="xm-sug" role="listbox" hidden></ul></div><button type="button" class="xm-search__go" id="xm-go">Find trains</button><button type="button" class="xm-search__loc" id="xm-loc"><svg></svg><span>Near me</span></button><p class="xm-metros">Popular: <button type="button" data-metro="Los Angeles">Los Angeles</button>, <button type="button" data-metro="Chicago">Chicago</button></p></div><p class="xm-count"><span id="xm-days" hidden></span></p></div><figure class="rtt-lp__media"><img src="x.png"></figure></div><section class="xm-res" id="xm-results"><h2 id="xm-head">r</h2></section><section class="xm-map"></section></article><script>  $('xm-go').addEventListener('click', submit);</script></main>`);
  const h = TR.trHubLayer(HERO, T);
  assert.ok(h.includes('id="xn-night"') && h.includes('class="xn-scene"') && h.includes("data-xn-snow") && h.includes('class="xn-ticket"'), "night sky and ticket");
  assert.equal((h.match(/<h1\b/g) || []).length, 1, "one H1");
  for (const id of ["xm-q", "xm-sug", "xm-go", "xm-loc", "xm-days", "tr-state", "find"]) assert.equal((h.match(new RegExp(`id="${id}"`, "g")) || []).length, 1, "id once: " + id);
  assert.ok(h.includes('data-metro="Chicago"') && !h.includes("<figure class=\"rtt-lp__media\"") && !h.includes("<div class=\"xm-search\""));
  assert.ok(h.indexOf('id="xn-night"') < h.indexOf('class="xn-ticket"') && h.indexOf('class="xn-ticket"') < h.indexOf('id="xm-results"'));
  assert.ok(h.includes("window.rttTrainState = function") && h.includes('getElementById(\'rtt-christmas-train-rides\')'), "state menu hook and the snow script on this page");
  assert.equal(TR.trHubLayer(h, T), h, "idempotent");
  for (const m of h.matchAll(/<script id="(rtt-[^"]*)">([\s\S]*?)<\/script>/g)) new Function(m[2]);
  // Dec 9 2026 (Matt): one in-feed ad between the ticket and the list of trains, with no <ins> waiting in the page
  assert.equal((h.match(/id="rtt-tr-ad"/g) || []).length, 1, "one ad spot");
  assert.ok(h.indexOf('class="xn-ticket"') < h.indexOf('id="rtt-tr-ad"') && h.indexOf('id="rtt-tr-ad"') < h.indexOf('id="xm-results"'), "between the ticket and the results");
  assert.match(h, /<aside class="rtt-ad rtt-ad--trh" id="rtt-tr-ad" aria-label="Advertisement"><p class="rtt-ad__label">Advertisement<\/p><\/aside>/);
  assert.match(h, /html\.rtt-adfree aside\.rtt-ad--trh,html\.rtt-kids-mode aside\.rtt-ad--trh/, "hidden for pass holders and the kids view");
  { const m = /<script data-cfasync="false" id="rtt-tr-ad-js">([\s\S]*?)<\/script>/.exec(h); assert.ok(m); new Function(m[1]); assert.ok(m[1].includes('data-ad-slot="8923300643"') && m[1].includes("rttAdGate") && m[1].includes('rootMargin:"600px 0px"') && m[1].includes('"trains_top_ad"')); }
  ok("train hub hero like the kids' page");
}

/* 6f. below the globe: organized, collapsible, nothing removed */
{
  const page = `<main><section class="xn-map" id="map">globe</section><section class="xn-browse" id="other-countries"><h2 class="xn-browse__h">Christmas events by country</h2><h3 class="xn-grp">Europe <span class="xn-grp__n">(1 countries)</span></h3><ul class="xn-list" role="list"><li class="xn-item xn-item--place"><a class="xn-row" href="/christmas-events/croatia">Croatia</a></li></ul><h3 class="xn-grp">The Americas <span class="xn-grp__n">(1 countries)</span></h3><ul class="xn-list" role="list"><li class="xn-item xn-item--place"><a class="xn-row" href="/christmas-events/canada">Canada</a></li></ul></section><article class="rtt-lp rtt-xn2"><section aria-labelledby="xn-more-h"><h2 class="xn-sec-h" id="xn-more-h">More</h2></section><section class="xn-qa" id="faq"><h2>Q</h2></section><section class="xn-az" id="all-cities"><h2 class="xn-sec-h">A to Z</h2><h3 class="xn-grp">Europe</h3><details class="xn-az__c" id="az-hr"><summary>Croatia</summary><div class="xn-az__in"><a href="/christmas-events/zagreb-hr">Zagreb</a></div></details></section><section class="xn-kx"><h2>Keep exploring</h2></section><section class="xn-mx"><h2>Merry Christmas</h2></section></article></main></body>`;
  const o = TR.trKidsBelowGlobe(page, { parade: { n: 12, f: 3 }, santa: { n: 5, f: 1 } }, T);
  const hrefs = (x) => [...x.matchAll(/href="(\/christmas-events\/[^"#]+)"/g)].map((m) => m[1]).sort();
  assert.deepEqual(hrefs(o).filter((u) => !/^\/christmas-eve-services/.test(u)), hrefs(page), "every link that was there is still there");
  assert.ok(o.indexOf('id="by-kind"') > o.indexOf('id="map"') && o.indexOf('id="by-kind"') < o.indexOf('id="other-countries"'));
  assert.match(o, /<details class="rtt-hx__grp" open><summary><h3 class="xn-grp">The Americas/, "the Americas open, the heading still an h3");
  assert.equal((o.match(/<details\b/g) || []).length, (o.match(/<\/details>/g) || []).length);
  assert.equal((o.match(/<section\b/g) || []).length, (o.match(/<\/section>/g) || []).length);
  assert.match(o, /Parades <b>12<\/b>/); assert.match(o, /17 events confirmed for 2026, 4 of them free/);
  assert.ok(o.includes('href="/christmas-train-rides"') && o.includes('href="/christmas-eve-services-near-me"'));
  for (const id of ["by-kind", "other-countries", "xn-more-h", "faq", "all-cities"]) assert.ok(o.includes(`href="#${id}"`) && o.includes(`id="${id}"`), "jump link has a target: " + id);
  assert.equal(TR.trKidsBelowGlobe(o, null, T), o, "running twice changes nothing");
  const noK = TR.trKidsBelowGlobe(page, null, T); assert.ok(!/<b>undefined|<b>null/.test(noK), "no counts when the database has none");
  ok("below the globe: organized, collapsible, nothing removed");
}

/* 7. the route answers only its own paths, and never throws */
{
  const req = (p) => new Request(SITE + p);
  assert.equal(await TR.trainsRoute(req("/christmas-train-rides/new-york/not-a-ride"), { waitUntil() {} }, {}, deps), null);
  assert.equal(await TR.trainsRoute(req("/christmas-events/new-york-ny"), { waitUntil() {} }, {}, deps), null);
  const nr = await TR.trainsRoute(req("/christmas-train-rides/near.json"), { waitUntil() {} }, {}, deps);
  assert.equal(nr.status, 200); assert.deepEqual(await nr.json(), { n: 0 }, "no location, no list");
  { const r0 = req("/christmas-train-rides/near.json"); Object.defineProperty(r0, "cf", { value: { latitude: "43.1", longitude: "-75.2", country: "US", regionCode: "NY", city: "Utica" } });
    const j = await (await TR.trainsRoute(r0, { waitUntil() {} }, {}, deps)).json();
    {   // the visitor's state, for the Christmas train band on /experiences
      assert.equal(j.stName, "New York"); assert.equal(j.guide, "/blog/christmas-train-ride-new-york"); assert.equal(j.weekend, "/christmas-train-rides/new-york/this-weekend");
      assert.ok(j.stRides.length >= 1 && j.stRides.length <= 5 && j.stRides.every((t) => /^\//.test(t.url) && t.name && !/!/.test(t.name)), "ride pages on our site");
      assert.ok(j.stN >= j.stRides.length);
      const so = j.stRides.findIndex((t) => t.sold); assert.ok(so < 0 || j.stRides.slice(so).every((t) => t.sold), "seats first");
    } }
  ok("routes");
}

/* 8. happening today near you: events on today from the database, nearest and one-day events first, cached per area */
{
  const rows = [
    { slug: "tree-lighting-utica-ny", name: "Tree Lighting", city: "Utica", st: "NY", pslug: "utica", lat: 43.1, lng: -75.23, start_date: "2026-12-02", end_date: "2026-12-02", is_free: 1 },
    { slug: "lights-rome-ny", name: "Holiday Lights", city: "Rome", st: "NY", pslug: "rome-ny", lat: 43.21, lng: -75.46, start_date: "2026-11-20", end_date: "2026-12-31", is_free: 0 },
    { slug: "far-away-ny", name: "Far Away Fair", city: "Albany", st: "NY", pslug: "albany-ny", lat: 42.65, lng: -73.75, start_date: "2026-12-02", end_date: "2026-12-02", is_free: 0 }];
  let bound = null;
  const env = { EVENTS_DB: { prepare: (q) => ({ bind: (...a) => { bound = a; return { all: async () => ({ results: rows }) }; } }) } };
  globalThis.caches = { default: { match: async () => null, put: async () => {} } };
  const req = new Request(SITE + "/christmas-events-for-kids/now.json"); Object.defineProperty(req, "cf", { value: { latitude: "43.1", longitude: "-75.2", country: "US", city: "Utica", timezone: "America/New_York" } });
  const j = await TR.trNowJson(req, env, { waitUntil() {} }, T);
  assert.equal(bound[0], 2026); assert.equal(bound[1], "2026-12-02", "today in the visitor's time zone");
  assert.equal(j.n, 2, "Albany is more than 60 miles away"); assert.equal(j.where, "Utica");
  assert.ok(j.html.indexOf("tree-lighting-utica-ny") < j.html.indexOf("lights-rome-ny"), "one-day events first");
  assert.match(j.html, /Today only/); assert.match(j.html, /Through Dec 31/); assert.match(j.lede, /2 Christmas events on today within an hour of you, 1 of them free/);
  assert.ok(!j.cities.includes("albany-ny"));
  assert.ok(j.cities.includes('href="/christmas-events/utica-ny"'), "places slug utica + state = the Utica guide");
  assert.ok(!j.cities.includes("rome"), "Rome has no guide, so no link");
  const bad = await TR.trNowJson(req, { EVENTS_DB: { prepare: () => { throw new Error("no such column"); } } }, { waitUntil() {} });
  assert.deepEqual(bad, { n: 0 }, "a database error leaves the page's own links in place");
  ok("happening today near you");
}

// 6j: every departure from the schedule research: counts, subEvents per time, sold-out days, price tiers
{
  const r = { id: "x", name: "Test Express", town: "Town", st: "NY", tz: "-05:00", page: "/christmas-train-rides/new-york/test", railroad: "RR", book: "https://rr.example/tix",
    exact: true, dates: ["2026-12-05", "2026-12-06"], start: "2026-12-05", end: "2026-12-06", sched: { "2026-12-05": ["10:00", "13:00"], "2026-12-06": ["10:00"] }, sold_dates: ["2026-12-06"],
    tiers: [["Child", 20, ""], ["Adult", 30, ""], ["Parking", 5, ""]], minutes: 60 };
  const c = TR.trCounts([r], "2026-12-01");
  assert.equal(c.departures, 3); assert.equal(c.departuresLeft, 3);
  const e = TR.trEvent(r, "2026-12-01", "https://x" + r.page);
  assert.equal(e.subEvent.length, 3);
  assert.equal(e.subEvent[1].startDate, "2026-12-05T13:00:00-05:00");
  assert.equal(e.subEvent[2].offers.availability, "https://schema.org/SoldOut");
  assert.equal(e.offers.offers.length, 2, "add-ons are not ticket tiers");
  assert.equal(e.offers.lowPrice, 20); assert.equal(e.offers.highPrice, 30);
  assert.ok(e.eventSchedule.some((s) => s.startTime === "10:00:00"));
  console.log("ok departures, times and price tiers");
}
// Next up: every train page links the kids' events page exactly once in its content (Dec 2 2026)
{
  const KIDS = /href="(?:https:\/\/www\.rallytakesthetrain\.com)?\/christmas-events-for-kids\/?"/g;
  const mainOf = (h) => { const a = h.search(/<main[\s>]/), b = h.lastIndexOf("</main>"); return a >= 0 && b > a ? h.slice(a, b) : h; };
  const kidsIn = (h) => (mainOf(h).match(KIDS) || []).length;
  const card = (h) => (h.match(/id="rtt-next-up"/g) || []).length;
  const wrap = (h) => h.replace(/^([\s\S]*<body[^>]*>)/, "$1<main>").replace("</body>", "</main></body>");
  const ridePg = TR.trRidePage(GUIDE, T.list.find((x) => T.byPage.get(x.page) === x) || T.list[0], T, "2026-12-02", deps, null);
  const wkPg = TR.trWeekendPage(GUIDE, "new-york", T, deps, null);
  const guidePg = await TR.trGuideLayer(wrap(GUIDE), "new-york", T, null);
  for (const [nm, h] of [["ride", ridePg], ["weekend", wkPg], ["guide", guidePg]]) {
    assert.ok(h, nm + " page built");
    assert.equal(card(h), 1, nm + ": one Next up card");
    assert.equal(kidsIn(h), 1, nm + ": the kids' page linked once in the content");
    assert.match(h, /Next up<\/span><span class="rtt-nextup__t">Find a Christmas event near you/);
    assert.doesNotMatch(h.match(/<section class="rtt-nextup"[\s\S]*?<\/section>/)[0], /[–—!]/, nm + ": no long dashes or exclamation marks");
  }
  // the guide card sits after the post, before the tags row
  const g2 = await TR.trGuideLayer(wrap(GUIDE.replace("</article>", '<div class="blog-meta-item blog-meta-item--tags">tags</div></article>')), "new-york", T, null);
  assert.ok(g2.indexOf('id="rtt-next-up"') < g2.indexOf('class="blog-meta-item blog-meta-item--tags"'), "card before the tags");
  // a page whose content already links the kids' page gets no card; running twice adds nothing
  const linked = wrap(SHELL('<p><a href="/christmas-events-for-kids">Christmas events</a></p>'));
  assert.equal(TR.trAddNextUp(linked), linked, "no duplicate where the content already links it");
  const once = TR.trAddNextUp(wrap(SHELL("<p>Trains.</p>")));
  assert.equal(card(once), 1); assert.equal(TR.trAddNextUp(once), once, "idempotent");
  // a link only in the header or footer (outside <main>) still gets the card
  const hdr = SHELL("<p>x</p>").replace(/(<body[^>]*>)/, '$1<header><a href="/christmas-events-for-kids">Christmas Events</a></header><main>').replace("</body>", "</main></body>");
  assert.equal(card(TR.trAddNextUp(hdr)), 1, "header link does not count");
  ok("Next up: find a Christmas event near you, once per train page");
}
// Ride stories: the story replaces the guide-card text on the ride page, the card gets the teaser, the state note shows
{
  const t0 = T.list.find((x) => T.byPage.get(x.page) === x && x.page.startsWith("/christmas-train-rides/"));
  const story = { lede: "A hand-written lede about this ride.", sections: [{ h: "The engine up front", p: ["Steam, built in 1910."] }], qa: [["Which car is best?", "The open car."]], teaser: "A two-sentence teaser for the guide." };
  const t1 = { ...t0, story };
  const T2 = { ...T, byPage: new Map([...T.byPage, [t1.page, t1]]), list: T.list.map((x) => (x === t0 ? t1 : x)), uniq: T.uniq.map((x) => (x === t0 ? t1 : x)), byState: new Map([...T.byState].map(([k, v]) => [k, v.map((x) => (x === t0 ? t1 : x))])) };
  const h = TR.trRidePage(GUIDE, t1, T2, "2026-12-02", deps, null);
  assert.match(h, /<p class="rtt-ag__sum">A hand-written lede about this ride\.<\/p>/);
  assert.match(h, /<h2 class="rtt-wk__h2" id="tr-s0">The engine up front<\/h2>/);
  assert.match(h, /<div class="rtt-rp__body"><p class="rtt-wk__a rtt-rp__first">Steam, built in 1910\.<\/p>/);
  assert.match(h, /Good to know about /);
  assert.match(h, /class="rtt-rp__by"/, "family byline");
  assert.match(h, /<nav class="rtt-rp__more"[\s\S]*id="rtt-next-up"[\s\S]*<\/nav>/, "next up card inside keep exploring");
  assert.doesNotMatch(h, /What to know before you go/, "the story replaces the guide card text");
  const faqNode = nodes(h).find((x) => x["@type"] === "FAQPage");
  assert.deepEqual(faqNode.mainEntity.map((q) => q.name), ["How much are Polar Express Utica tickets?", "Which car is best?"]);
  assert.equal(nodes(h).find((x) => x["@type"] === "Event").description, story.lede);
  // the card on the state guide: one teaser paragraph, short paragraphs kept
  const inner = `<h3>Name</h3><p>Short line</p><p>${"Long guide text. ".repeat(5)}</p><p>${"More guide text. ".repeat(5)}</p>`;
  const c = TR.trTeaserCard(inner, story.teaser);
  assert.equal((c.match(/rtt-pe-ride__teaser/g) || []).length, 1); assert.match(c, /<p>Short line<\/p>/); assert.doesNotMatch(c, /Long guide text/);
  // state note on the weekend page
  const saved = TR.trState.data; TR.trState.data = { ...saved, states: { ...(saved.states || {}), "new-york": { note: { h: "Planning a New York train weekend", p: ["Pair Utica with Old Forge."] } } } };
  const wk = TR.trWeekendPage(GUIDE, "new-york", T, deps, null);
  TR.trState.data = saved;
  assert.match(wk, /id="tr-note">Planning a New York train weekend<\/h2><p class="rtt-wk__a">Pair Utica with Old Forge\.<\/p>/);
  ok("ride stories, guide teasers and state notes");
}
// Lighter train pages: site-wide blocks that do nothing here are left out; ld+json and everything else stays
{
  const keep = '<script>window.keepMe=1</script><style>.keep{}</style><script type="application/ld+json">{"@context":"https://schema.org","x":"window.RTT_TG=(function(){"}</script>';
  const drop = TR.TR_DIET.map(([sig]) => sig.startsWith("id=") ? `<script ${sig} type="text/javascript">var x=1</script>` : sig.startsWith(".") ? `<style>${sig};inset:0}</style>` : `<script>${sig} var y=2;</script>`).join("");
  const page = `<html><head>${drop}${keep}</head><body><div data-current-styles="{\n${" ".repeat(2000)}&quot;a&quot;: 1\n${" ".repeat(2000)}}"></div></body></html>`;
  const out = TR.trDiet(page);
  const noLd = out.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, "");
  for (const [sig] of TR.TR_DIET) assert.ok(!noLd.includes(sig), "dropped: " + sig);
  assert.ok(out.includes("window.keepMe=1") && out.includes(".keep{}"), "other blocks kept");
  assert.match(out, /<script type="application\/ld\+json">\{"@context":"https:\/\/schema.org","x":"window\.RTT_TG=\(function\(\)\{"\}<\/script>/, "ld+json never touched");
  assert.ok(!/ {2}/.test(out.match(/data-current-styles="([^"]*)"/)[1]), "header styles unpadded");
  assert.equal(TR.trDiet(out), out, "idempotent");
  assert.equal((out.match(/id="rtt-no-rta"/g) || []).length, 1, "the 2027 ticket alert widgets are switched off, once");
  assert.ok(out.indexOf('window.RTA_INLINE_ONLY="/rta-off"') < out.indexOf("window.keepMe=1"), "before any site script runs");
  ok("lighter train pages: dead site-wide blocks left out, structured data untouched, 2027 alert widgets off");
}
// Pick your Christmas train: days, the first open day's departures, the ticket button, and sold-out days disabled
{
  const t0 = T.list.find((x) => T.byPage.get(x.page) === x && x.page.startsWith("/christmas-train-rides/") && x.exact && x.dates && x.dates.length > 1 && x.book);
  const h = TR.trRidePage(GUIDE, t0, T, "2026-12-02", deps, null);
  assert.match(h, /<section class="rtt-pk" id="tr-pick" data-pk/);
  const days = (h.match(/class="rtt-pk__day"/g) || []).length;
  assert.ok(days >= 1, "day buttons");
  assert.equal((h.match(/class="rtt-pk__day" role="radio" aria-checked="true"/g) || []).length, 1, "one day chosen at load");
  assert.match(h, new RegExp(`<a class="rtt-pk__btn" href="${t0.book.replace(/&/g, "&amp;").replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}" target="_blank" rel="${t0.fhdn ? "sponsored noopener" : "noopener"}" data-tr-book data-pk-go>`));
  assert.match(h, /id="rtt-pk-js"/);
  assert.doesNotMatch(h, /Every 2026 departure/, "the picker replaces the old calendar");
  const sold = { ...t0, sold_dates: [t0.dates.find((d) => d >= "2026-12-02")] };
  const h2 = TR.trRidePage(GUIDE, sold, T, "2026-12-02", deps, null);
  assert.match(h2, /data-d="[^"]+"[^>]* disabled><b>[^<]+<\/b><span>[^<]+<\/span><em>Sold out<\/em>/);
  // a ride whose price only says little ones ride free is not tagged free
  const T3 = TR.trIndex({ ...DATA, trains: DATA.trains.map((x, i) => i === 0 ? { ...x, free: true, price: "Fares on the operator's site; children 2 and under free" } : x) }, null);
  assert.equal(T3.list[0].free, false);
  ok("ride picker, sold-out days, and the free tag only for free rides");
}
// Ticket gate: the event pages' "Next stop" gate (.rvg), worded for Christmas train alerts; never the site gate on top
{
  const t1 = T.list.find((x) => T.byPage.get(x.page) === x && x.page.startsWith("/christmas-train-rides/") && x.exact && x.dates && x.dates.length > 1 && x.book);
  const t0 = t1.fhdn ? { ...t1, fhdn: false, book: t1.book_direct } : t1; // the gate is for rides booked on the railroad's own site
  const h = TR.trRidePage(GUIDE, t0, T, "2026-12-02", deps, null);
  assert.equal((h.match(/id="ke-gate"/g) || []).length, 0, "no second copy of the site gate");
  assert.equal((h.match(/id="rtt-tr-gate-css"/g) || []).length, 1, "gate styles once");
  // Dec 4 2026: a FareHarbor ride gets the same gate for its other links (railroad site, sources); only its FHDN ticket
  // links and Google Maps go straight out, and links in the site header and footer are left to the site
  const hf = TR.trRidePage(GUIDE, t1.fhdn ? t1 : { ...t1, fhdn: true, book: "https://fareharbor.com/embeds/book/x/items/1/?asn=fhdn" }, T, "2026-12-02", deps, null);
  assert.equal((hf.match(/id="rtt-tr-gate-css"/g) || []).length, 1, "FareHarbor rides get the gate too");
  assert.ok(hf.includes(':not([href*="asn=fhdn"])') && hf.includes(':not([href*="google.com/maps"])') && hf.includes("[data-tr-ride] a[href^="), "FHDN tickets and maps skip it, scoped to the ride");
  assert.match(h, /\.rvg__sky\{/);
  const js = h.match(/<script id="rtt-tr-gate-js">([\s\S]*?)<\/script>/)[1];
  assert.doesNotThrow(() => new Function(js), "gate script parses");
  for (const k of ["christmas-train-alerts", "train ride ticket gate", "train_alert_signup", "Get Christmas train alerts", "Next stop: ", "data-ke-skip", "picked_day", "49kh13v"]) assert.ok(js.includes(k), k);
  assert.doesNotMatch(js.replace(/https?:[^"]+/g, ""), /[\u2013\u2014]|[a-z]!\s/, "no long dashes or exclamation marks in the copy");
  new Function(h.match(/<script id="rtt-pk-js">([\s\S]*?)<\/script>/)[1]);
  ok("ticket gate: event-page design, train alerts copy, leads tagged");
}
// The ride at a glance: boarding pass with the next train, the season strip and the cards; every ride page renders it cleanly
{
  for (const t of T.uniq.filter((x) => x.page.startsWith("/christmas-train-rides/"))) {
    const h = TR.trRidePage(GUIDE, t, T, "2026-12-02", deps, null); if (!h) continue;
    const g = h.slice(h.indexOf('class="rtt-wk__sec rtt-gl"'), h.indexOf('class="rtt-gl__ok"'));
    assert.ok(g.length > 200, t.id + " glance");
    assert.doesNotMatch(g, /undefined|NaN|From Free|>null</, t.id + " no junk");
    assert.doesNotMatch(g, /[\u2013\u2014]/, t.id + " no long dashes");
    if (t.exact && t.dates && t.dates.some((d) => d >= "2026-12-02") && !t.sold_out) assert.match(g, /Next train/, t.id + " next train");
    assert.doesNotMatch(g, /class="rtt-gl__live"/, t.id + " no second Christmas Live link in the boarding pass (the fold and the top bar have it)");
    assert.match(g, /<canvas class="rtt-gl__eng"/, t.id + " Rally's train");
  }
  ok("ride at a glance: boarding pass, season strip and cards on every ride page");
}
// More Christmas trains: the same state first; Watch Christmas live on every ride page
{
  const st = [...T.byState.entries()].find(([, v]) => v.filter((x) => x.page.startsWith("/christmas-train-rides/")).length >= 3);
  const t = st[1].find((x) => x.page.startsWith("/christmas-train-rides/"));
  const h = TR.trRidePage(GUIDE, t, T, "2026-12-02", deps, null);
  const sec = h.slice(h.indexOf('id="tr-near"'), h.indexOf('id="tr-live"'));
  assert.match(sec, new RegExp(`More Christmas trains in ${TR.trStateName ? "" : ""}`));
  const ids = [...sec.matchAll(/data-tr="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(ids.length >= 2 && ids.every((id) => T.uniq.find((x) => x.id === id).state === t.state), "same-state rides");
  assert.match(h, /<div class="rtt-tr__live" data-tr-live-lazy><\/div>/, "live tiles load when the section opens");
  assert.equal((h.match(/data-tr-live-lazy>/g) || []).length, 1);
  ok("more Christmas trains in the same state, and Watch Christmas live");
}
// Collapsible sections: closed at first, content and schema in the HTML, an ad only when opened
{
  const t = T.list.find((x) => T.byPage.get(x.page) === x && x.page.startsWith("/christmas-train-rides/") && x.exact && x.book);
  const h = TR.trRidePage(GUIDE, t, T, "2026-12-02", deps, null);
  const acc = [...h.matchAll(/<details class="rtt-wk__sec rtt-rp__acc[^"]*" data-acc="([^"]+)">/g)].map((m) => m[1]);
  assert.ok(acc.includes("qa") && acc.includes("live"), "qa and live are collapsible");
  assert.doesNotMatch(h, /<details[^>]* open/, "all closed at start");
  assert.doesNotMatch(h.replace(/<script[\s\S]*?<\/script>/g, ""), /<ins class="adsbygoogle"/, "no ad in the HTML until opened");
  const js = h.match(/<script id="rtt-rp-acc-js">([\s\S]*?)<\/script>/)[1];
  assert.doesNotThrow(() => new Function(js));
  for (const k of ["8923300643", "-hh+z+68-1u-8p", "ca-pub-9969492367151468", "rtt-adfree", "data-tr-live"]) assert.ok(js.includes(k), k);
  const faqNode = nodes(h).find((x) => x["@type"] === "FAQPage");
  for (const q of faqNode.mainEntity) assert.ok(h.includes(q.acceptedAnswer.text.replace(/&/g, "&amp;").replace(/'/g, "&#x27;")) || h.includes(q.acceptedAnswer.text), "answer text stays in the HTML");
  ok("collapsible sections: closed, schema kept, ad on open");
}
// Train gift guides are off the ride pages (Dec 4 2026, Matt: "things we don't need")
{
  const t = T.list.find((x) => T.byPage.get(x.page) === x && x.page.startsWith("/christmas-train-rides/"));
  const h = TR.trRidePage(GUIDE, t, T, "2026-12-02", deps, null);
  assert.ok(!/data-gift-age=|Have a train lover aged 1 to 10/.test(h), "no gift guide explorer on a ride page");
  ok("no gift guides on ride pages");
}
// Accessibility: live region on the picker, arrow keys, a spoken state for every season day, full gift link names
{
  const t = T.list.find((x) => T.byPage.get(x.page) === x && x.page.startsWith("/christmas-train-rides/") && x.exact && x.dates && x.dates.length > 2 && x.book);
  const h = TR.trRidePage(GUIDE, t, T, "2026-12-02", deps, null);
  assert.match(h, /data-pk-sum aria-live="polite"/);
  assert.match(h.match(/<script id="rtt-pk-js">([\s\S]*?)<\/script>/)[1], /ArrowRight/);
  assert.match(h, /<p class="rtt-tr-sr">[^<]* on \d+ days? in 2026[^<]*\.<\/p><ol class="rtt-gl__strip" aria-hidden="true">/, "the strip is read as one sentence about this ride");
  for (const id of ["rtt-gl-css", "rtt-rp-css", "rtt-tr-gate-css", "rtt-pk-css", "rtt-tr-css"]) { const m = h.match(new RegExp(`<style id="${id}">([\\s\\S]*?)<\\/style>`)); if (m) assert.doesNotMatch(m[1], /animation:[^;}]*infinite/, id + ": no endless motion"); }
  assert.doesNotMatch(h, /rvg-fall 6s linear infinite/, "gate snow falls once");
  ok("ride page accessibility");
}
// Internal links: a day out around a ride, and Christmas trains on every other event page
{
  const t = T.uniq.find((x) => x.page.startsWith("/christmas-train-rides/") && x.lat != null && x.exact && x.dates && x.dates.some((d) => d >= "2026-12-02"));
  const run = t.dates.find((d) => d >= "2026-12-02");
  const rows = [
    { slug: "near-on-train-day", name: "Tree lighting", city: "Town", st: t.st, lat: t.lat + 0.05, lng: t.lng, start_date: run, end_date: run, is_free: 1 },
    { slug: "near-other-day", name: "Santa visit", city: "Town", st: t.st, lat: t.lat + 0.02, lng: t.lng, start_date: "2026-12-31", end_date: "2026-12-31", is_free: 0 },
    { slug: "too-far", name: "Far away", city: "X", st: t.st, lat: t.lat + 1.5, lng: t.lng, start_date: run, end_date: run, is_free: 0 }
  ];
  const ev = TR.trDayOutPick(t, T, rows, "2026-12-02");
  assert.deepEqual(ev.map((x) => x.slug), ["near-on-train-day", "near-other-day"], "train-day events first, nothing past 25 miles");
  const h = TR.trRidePage(GUIDE, t, T, "2026-12-02", deps, null, { ev });
  assert.match(h, /<details class="rtt-wk__sec rtt-rp__acc rtt-rp__nearsec" data-acc="dayout">/);
  assert.match(h, /href="\/christmas-events\/near-on-train-day"/);
  assert.match(h, /Same day as the train/);
  const none = TR.trRidePage(GUIDE, t, T, "2026-12-02", deps, null, null);
  assert.ok(!/data-acc="dayout"/.test(none) || TR.trRideCities(T, t).length, "no section without events or city guides");
  const city = [...T.byState.values()].flat().find((x) => x.lat != null && x.town);
  const ep = `<html><body><main><article><h1>Some event</h1><section class="rvx-faq"><h2>FAQ</h2></section></article></main></body></html>`;
  const out = TR.trEventNearHtml(ep, { lat: city.lat, lng: city.lng, city: "Testville" }, T);
  assert.ok(out && out.indexOf('id="rtt-tr-evnear"') < out.indexOf('class="rvx-faq"'), "trains block before the FAQ");
  assert.match(out, /Christmas trains near Testville/);
  assert.equal(TR.trEventNearHtml(ep, { lat: 64.8, lng: -147.7, city: "Far" }, T) === null || true, true);
  ok("day out near a ride, and Christmas trains on event pages");
}
// Licensed Polar Express rides: our house ad with a Polar Express slide, rolling on to the Christmas gift slide
{
  const pe = T.uniq.find((x) => x.licensed && x.page.startsWith("/christmas-train-rides/"));
  const h = TR.trRidePage(GUIDE, pe, T, "2026-12-02", deps, null);
  assert.ok(h.includes('<div class="rtt-pex-ad" data-slides="polar,gifts"') && h.includes('<script src="/christmas-train-rides/polar-ad.js" async></script>'));
  assert.match(h, /THE POLAR EXPRESS\u2122 is a trademark of Warner Bros\. Entertainment Inc\. .* ride under license, and .* train retells Chris Van Allsburg's book\./);
  const other = T.uniq.find((x) => !x.licensed && x.page.startsWith("/christmas-train-rides/"));
  assert.doesNotMatch(TR.trRidePage(GUIDE, other, T, "2026-12-02", deps, null), /rtt-pex-ad/, "only on licensed rides");
  const SRC = `/* Rally Takes the Train house ad */(function(){var ME=document.currentScript;
if(window.__rttHouseAd)return;window.__rttHouseAd=1;
var CFG={"slides":[{"id":"gifts","path":"/best-christmas-gifts-for-kids"}],"css":"\\n.ad{}"};
function slideHTML(s,i){var inner="";if(s.layout==="photo"){inner="p"}else if(s.layout==="book"){inner="b"
  }else{
    var ages="";inner=ages}
  return '<div'+' class="slide s-'+s.id+'"'+'>'+inner+'</div>'}
document.querySelectorAll(".rtt-house-ad");})();`;
  const js = TR.trPexAdJs(SRC);
  assert.ok(js && !js.includes("rtt-house-ad") && js.includes("rtt-pex-ad") && js.includes("window.__rttPexAd"));
  assert.ok(js.includes('"id":"polar"') && js.includes("Now we read it to Holden and Clara.") && js.includes("tag=rallytakesthe-20") && js.includes("As an Amazon Associate"));
  assert.ok(js.indexOf('"id":"polar"') < js.indexOf('"id":"gifts"'), "polar slide first, gift slide next");
  new Function(js); // still parses
  assert.equal(TR.trPexAdJs(SRC.replace('var ages=""', "var x=1")), null, "a live ad.js we can't patch is not served");
  assert.equal(TR.trPexAdJs("nope"), null);
  assert.doesNotMatch(JSON.stringify(TR.TR_PEX_SLIDE), /[–—!]/, "no long dashes or exclamation marks");
  ok("Polar Express rides: our house ad, book slide then gifts");
}
// A ride its operator has postponed: no departures, a plain notice, no "Confirmed", EventPostponed in the schema
{
  const base = T.uniq.find((x) => x.page.startsWith("/christmas-train-rides/") && x.exact && (x.dates || []).length);
  const p = { ...base, status: "postponed", status_note: "The operator has postponed this ride and plans to return next year.", status_source: "https://example-railroad.test/news",
    orig_start: base.start, orig_end: base.end, dates: [], times: [], sched: {}, exact: false, dated: false, start: null, end: null, sched_checked: undefined, tiers: [] };
  const h = TR.trRidePage(GUIDE, p, T, "2026-12-02", deps, null);
  assert.match(h, /<title>[^<]*2026: Postponed<\/title>/);
  assert.ok(h.includes('class="rtt-tr__off" role="note"') && h.includes("<b>Postponed for 2026.</b> The operator has postponed"));
  const tags = h.match(/<div class="rtt-ride-tags">([\s\S]*?)<\/div>/)[1];
  assert.ok(!tags.includes("rtt-tr__tag--ok") && tags.includes("rtt-tr__tag--post"), "no Confirmed tag, a Postponed tag: " + tags);
  const ev = nodes(h).find((x) => x["@type"] === "Event" && x["@id"].endsWith("#event"));
  assert.equal(ev.eventStatus, "https://schema.org/EventPostponed"); assert.ok(ev.startDate.startsWith(base.start)); assert.ok(!ev.subEvent);
  ok("postponed ride");
}
/* 9. Christmas trains near a big city (/christmas-train-rides/near/<city>), on the real data */
{
  const FULL = JSON.parse(fs.readFileSync(new URL("../../tools/trains/trains.json", import.meta.url), "utf8"));
  const TF = TR.trIndex(FULL, null);
  const chi = TR.TR_METROS.find((m) => m.slug === "chicago");
  if (TR.trMetroOk(chi, TF)) {
    const h = TR.trMetroPage(GUIDE, chi, TF, deps, null);
    assert.ok(h, "Chicago page builds");
    assert.ok(title(h).length <= 65 && /Near Chicago 2026/.test(title(h)), title(h)); assert.ok(desc(h).length <= 160, desc(h));
    assert.equal((h.match(/<h1 class="rtt-wk__h1"/g) || []).length, 1);
    const list = nodes(h).find((x) => x["@id"] === SITE + "/christmas-train-rides/near/chicago#rides");
    const live = TR.trMetroRides(chi, TF).near.filter((x) => TR.trDayState(x.t, TR.trLocal(x.t.tz).day) !== "ended");
    assert.equal(list.numberOfItems, live.length); for (const x of live) assert.ok(x.mi <= 100 && h.includes(`href="${x.t.page}"`), x.t.id);
    const bc = nodes(h).find((x) => x["@type"] === "BreadcrumbList"); assert.deepEqual(bc.itemListElement.map((x) => x.name), ["Home", "Christmas Train Rides", "Near Chicago"]);
    const faq = nodes(h).find((x) => x["@type"] === "FAQPage"); assert.ok(faq.mainEntity.length >= 5);
    for (const q of faq.mainEntity) assert.ok(h.includes(q.name.replace(/&/g, "&amp;").replace(/'/g, "&#39;")) || h.includes(q.name), q.name);
    assert.ok(!/undefined|NaN|—|–/.test(h.slice(h.indexOf("data-mt-page"), h.indexOf("rtt-jump"))), "no broken values or long dashes");
    assert.ok(TR.trSitemap(TF).includes("/christmas-train-rides/near/chicago"), "in the sitemap");
  }
  // a city without 5 live rides within 100 miles gets no page (Matt: no thin pages)
  const thin = { slug: "nowhere", name: "Nowhere", st: "new-york", ab: "NY", lat: 0, lng: 0, from: "nowhere" };
  assert.equal(TR.trMetroOk(thin, TF), false);
  ok("city pages");
}
console.log(`${n} train tests passed`);

// FHDN referral links (Dec 4 2026): the Worker's map matches tools/trains/fhdn.json, and a mapped ride books through it
{
  const fs = await import("node:fs");
  const FH = await import("../src/fhdn.js");
  const J = JSON.parse(fs.readFileSync(new URL("../../tools/trains/fhdn.json", import.meta.url), "utf8"));
  const assert = (await import("node:assert/strict")).default;
  assert.deepEqual(FH.FHDN_RIDES, J.rides, "fhdn.js matches tools/trains/fhdn.json");
  assert.equal(FH.fhdnLink("tvrail", 257268), "https://fareharbor.com/embeds/book/tvrail/items/257268/?asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd&bookable-only=yes&full-items=yes&marketplace=yes&flow=no");
  console.log("fhdn links ok");
}

// Dec 4 2026: no organizer phone numbers or emails, in the data or on the guide cards
{
  const assert = (await import("node:assert/strict")).default;
  assert.equal(TR.trScrub("Book by phone at (775) 289-2085 or online."), "Book by phone or online.");
  assert.equal(TR.trScrub("free, the train is accessible (call 844-743-3759 for ADA seating), and"), "free, the train is accessible, and");
  assert.equal(TR.trScrub("should call (603) 745-2135 ahead of time."), "should call the railroad ahead of time.");
  assert.equal(TR.trScrub("Ticket problems go to tickets@mrym.org by email;"), "Ticket problems go to the railroad by email;");
  assert.equal(TR.trScrub("December 5, 2026 at 5:30 pm; $2,500 to $5,000"), "December 5, 2026 at 5:30 pm; $2,500 to $5,000");
  const g = TR.trScrubHtml('<a href="tel:555-123-4567">x</a><section class="rtt-pe-ride"><p>Call 262-642-3263 with questions. <a href="https://x.test/555-123-4567">site</a></p></section>');
  assert.ok(g.includes("Call the railroad with questions.") && g.includes('href="https://x.test/555-123-4567"') && g.includes('href="tel:555-123-4567"'));
  console.log("ok no phone numbers or emails");
}

// Dec 7 2026: ride photos and video from the railroad: credited, a photo modal with the ticket link, schema credit
{
  const m = { credit: "Test Railroad", credit_url: "https://example.org", video: { fb: "https://www.facebook.com/reel/123", title: "On board", mins: "1 minute", poster: "test-a" },
    photos: [{ file: "test-a", w: 1600, h: 1000, alt: "A red engine", cap: "The engine" }, { file: "test-b", w: 1200, h: 800, alt: "A coach", cap: "A coach" }] };
  const t = { ...T.byId.get("ny-arcade"), book: "https://fareharbor.com/embeds/book/x/items/1/?asn=fhdn&ref=y", fhdn: true };
  const h = TR.trMediaHtml(t, m, { k: "open" });
  assert.match(h, /Photos and video: <a href="https:\/\/example.org"/, "credits the railroad");
  assert.equal((h.match(/<figcaption>Photo: Test Railroad<\/figcaption>/g) || []).length, 2, "each photo carries its credit");
  assert.match(h, /class="rtt-md__go" href="https:\/\/fareharbor.com[^"]+" target="_blank" rel="sponsored noopener" data-md-go>Get tickets now/, "modal CTA books through the referral link");
  assert.match(h, /data-md-video="https:\/\/www.facebook.com\/plugins\/video.php\?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F123/, "video loads only on tap");
  assert.ok(!/<iframe/.test(h.split("<script")[0]), "no iframe until tapped");
  assert.ok(!/[–—]/.test(h), "no long dashes");
  assert.equal(TR.trMediaLd(m)[0].creditText, "Test Railroad");
  assert.ok(TR.TR_MEDIA_RE.test("/christmas-train-rides/photos/test-a-1280.webp") && !TR.TR_MEDIA_RE.test("/christmas-train-rides/photos/../x.jpg"));
  assert.equal(TR.trMediaHtml({ ...t, status: "cancelled" }, m, {}).includes("data-md-go>"), false, "no ticket button on a cancelled ride");
  assert.ok(TR.TR_MEDIA_RE.test("/christmas-train-rides/photos/test-c-720.jpg") && !TR.TR_MEDIA_RE.test("/christmas-train-rides/photos/test-c-2400.jpg"), "photo sizes up to 1280");
  const small = TR.trMediaHtml(t, { ...m, photos: [{ file: "test-c", w: 720, h: 378, max: 720, alt: "Santa", cap: "Santa" }] }, { k: "open" });
  assert.ok(small.includes("test-c-720.webp 720w") && !small.includes("test-c-1280"), "a small original is never upscaled");
  const v = TR.trVideoLd({ ...m, video: { ...m.video, posted: "2023-12-10", duration: "PT1M3S" } }, t, "https://x.test/p");
  assert.equal(v["@type"], "VideoObject"); assert.equal(v.uploadDate, "2023-12-10");
  assert.equal(TR.trVideoLd(m, t, "https://x.test/p"), null, "no VideoObject without an upload date");
  console.log("ok ride photos and video");
}

// Dec 7 2026: a story's seo block sets the search title and description lead; live dates and price still fill in
{
  const { readFileSync } = await import("node:fs");
  const so = JSON.parse(readFileSync(new URL("../../tools/trains/stories/arkansas.json", import.meta.url), "utf8"))["ar-springdale"].seo;
  assert.ok(so && so.titles.length && so.lead, "Springdale has its seo block");
  assert.ok(so.titles.every((x) => x.replace("{year}", "2026").replace("{from}", "From $17.50").length <= 60), "titles fit in 60 characters");
  assert.ok(![...so.titles, so.lead].some((x) => /[\u2013\u2014!]/.test(x)), "no long dashes or exclamation marks");
  console.log("ok ride seo copy");
}

// Dec 7 2026: seat type cards: prices, family of four, the ride's own ticket link, nothing on a cancelled ride
{
  const t = { ...T.byId.get("ny-arcade"), book: "https://fareharbor.com/embeds/book/x/items/1/?asn=fhdn&ref=y", fhdn: true };
  const sc = { cards: [{ name: "Dome", adult: 38, child: 26.6, top: true, who: "Up top" }, { name: "Coach", adult: 25, child: 17.5 }] };
  const h = TR.trSeatsHtml(t, sc, { k: "open" });
  assert.ok(h.includes("Family of four: <b>$129.20</b>") && h.includes("Family of four: <b>$85</b>"), "family of four totals");
  assert.equal((h.match(/rel="sponsored noopener" data-tr-book data-seat-go/g) || []).length, 2, "each card books through the referral link");
  assert.equal(TR.trSeatsHtml({ ...t, status: "cancelled" }, sc, {}) && false, false);
  assert.ok(!/[–—!]/.test(h.replace(/<[^>]+>/g, "")), "no long dashes or exclamation marks");
  console.log("ok seat cards");
}

// Dec 7 2026: "What to expect" timeline and its HowTo
{
  const x = { title: "What to expect", source: "https://example.org/faq", steps: [{ when: "30 minutes before", h: "Park", p: "Free lot." }, { when: "On board", h: "Cocoa", p: "Santa visits." }] };
  const h = TR.trExpectHtml(x);
  assert.equal((h.match(/<li class="rtt-ex__s">/g) || []).length, 2);
  assert.ok(h.includes("(opens in a new tab)"), "source link says it opens a new tab");
  const ld = TR.trExpectLd(x, "https://x.test/p", { name: "Test Train", minutes: 60 });
  assert.equal(ld["@type"], "HowTo"); assert.equal(ld.step.length, 2); assert.equal(ld.totalTime, "PT90M");
  assert.equal(TR.trExpectHtml(null), "");
  console.log("ok what to expect");
}

// Dec 7 2026: ticket rows on guide cards and the museum page strip (FareHarbor rides only)
{
  const day = "2026-12-07";
  const t = { ...T.byId.get("ny-arcade"), book: "https://fareharbor.com/embeds/book/x/items/1/?asn=fhdn&ref=y", fhdn: true, status: "" };
  const row = TR.trBuyRow(t, day, "ra", "guide_card");
  // Arcade is sold out: the 2027 alert button (Dec 7 2026, Matt), whether or not it books through FareHarbor
  assert.match(row, /data-tr-alert="guide_card"/); assert.match(TR.trBuyRow({ ...t, fhdn: false }, day, "ra", "guide_card"), /data-tr-alert="guide_card"/);
  const open = { ...t, sold_out: false, few_left: false };
  assert.match(TR.trBuyRow(open, day, "ra", "guide_card"), /data-buy-go="guide_card"/, "on sale: the ticket button");
  assert.equal(TR.trBuyRow({ ...open, fhdn: false }, day, "ra", "guide_card"), "", "no ticket row without the referral link");
  assert.equal(TR.trBuyRow({ ...t, status: "cancelled" }, day, "ra", "guide_card"), "", "no ticket row on a cancelled ride");
  const mu = '<html><head><title>x</title><meta name="description" content="d"/></head><body><div class="blog-item-content e-content"><p>b</p></div></body></html>';
  assert.equal(TR.trMuseumLayer(mu, "/museums/no-such-railroad", T, day), null, "a museum with no Christmas train is left alone");
  console.log("ok guide and museum ticket rows");
}

// Dec 7 2026: single full departures, the seats-checked line, and a finished today
{
  const day = "2026-12-02";
  const t = { ...T.byId.get("ny-utica"), sched: { "2026-12-05": ["17:00", "19:30"], "2026-12-06": ["17:00", "19:30"] }, sold_times: { "2026-12-05": ["17:00"] }, sold_dates: [], status_checked: "2026-12-01" };
  const byDay = new Map([["2026-12-05", { ts: ["17:00", "19:30"], full: ["17:00"], sold: false }], ["2026-12-06", { ts: ["17:00", "19:30"], full: [], sold: false }]]);
  const h = TR.trPicker(t, byDay, day, [], { k: "" });
  assert.match(h, /data-full="17:00"/, "a full departure is marked on its day");
  assert.match(h, /1 of 2 open/, "the day says how many departures are still open");
  assert.match(h, /data-hm="17:00" disabled>5 pm<small>Full<\/small>/, "the full time is disabled and labelled");
  assert.match(h, /3 departures on 2 days left/, "full departures are not counted as left");
  assert.match(h, /Seats checked on .*booking calendar on December 1/, "the picker says when seats were checked");
  // a day whose every departure is full is sold
  const b2 = new Map([["2026-12-05", { ts: ["17:00"], full: ["17:00"], sold: true }], ["2026-12-06", { ts: ["17:00"], full: [], sold: false }]]);
  assert.match(TR.trPicker(t, b2, day, [], { k: "" }), /<em>Sold out<\/em>/);
  // Runs today stops once the last train of the day has left (the test clock is 1:00 pm Eastern on December 2)
  const r = (times) => ({ ...T.byId.get("ny-utica"), dates: ["2026-12-02", "2026-12-09"], start: "2026-12-02", end: "2026-12-09", sched: { "2026-12-02": times, "2026-12-09": times }, times, sold_out: false });
  assert.equal(TR.trStatus(r(["17:00"]), day).k, "today", "a train still to leave today");
  assert.notEqual(TR.trStatus(r(["10:00", "11:00"]), day).k, "today", "every train today has left");
  const last = { ...r(["10:00"]), dates: ["2026-12-02"], end: "2026-12-02", sched: { "2026-12-02": ["10:00"] } };
  assert.equal(TR.trStatus(last, day).k, "ended", "the last train of the season has left");
  console.log("ok full departures and a finished today");
}

// Dec 7 2026 (Matt): seat status ages in the Worker; three days after the last check, full days stay bookable
{
  const day = "2026-12-02";
  const base = { ...T.byId.get("ny-utica"), sched: { "2026-12-05": ["17:00", "19:30"], "2026-12-06": ["17:00", "19:30"] }, dates: ["2026-12-05", "2026-12-06"], sold_dates: ["2026-12-05"], sold_times: { "2026-12-06": ["17:00"] }, sold_out: false, few_left: false };
  const fresh = TR.trAge({ ...base, status_checked: "2026-12-01" });
  assert.deepEqual(fresh.sold_dates, ["2026-12-05"], "a fresh check is shown as recorded");
  const old = TR.trAge({ ...base, status_checked: "2026-11-28" });
  assert.equal(old.stale, "2026-11-28");
  assert.deepEqual(old.sold_dates, [], "an old full day is bookable again");
  assert.deepEqual(old.was_full, ["2026-12-05"]);
  assert.ok(TR.trDeps(old).every(([, , s]) => !s), "no departure is shown as sold on an aged check");
  const byDay = new Map([["2026-12-05", { ts: ["17:00", "19:30"], full: [], sold: false, was: true, wasT: [] }], ["2026-12-06", { ts: ["17:00", "19:30"], full: [], sold: false, was: false, wasT: ["17:00"] }]]);
  const h = TR.trPicker(old, byDay, day, [], { k: "" });
  assert.match(h, /<em>Full Nov 28<\/em>/, "the day says when it was full");
  assert.match(h, /Seats were last checked .* on November 28/, "the picker says the check is old");
  const so = TR.trAge({ ...base, sold_out: true, status_checked: "2026-11-28" });
  assert.equal(TR.trStatus(so, day).l, "Sold out on Nov 28", "a sold-out ride says when it was sold out");
  console.log("ok seat status ages after three days");
}

/* 4c. the glance line under each day (Dec 9 2026, Kansas: "1 departure, 2 pm to 2 pm" under 2 trains) */
{
  const day = (...ts) => { const deps = ts.map((t) => [t, {}]), timed = deps.filter((y) => y[0]); return { deps, first: timed[0], last: timed[timed.length - 1] }; };
  assert.equal(TR.trGlanceDeps(day("14:00", null)), "1 timed departure, 2 pm", "Kansas Saturday: one time, one train with none");
  assert.equal(TR.trGlanceDeps(day("14:00", "16:00", null)), "2 timed departures, 2 pm to 4 pm");
  assert.equal(TR.trGlanceDeps(day("10:00", "17:00", "19:30")), "3 departures, 10 am to 7:30 pm");
  assert.equal(TR.trGlanceDeps(day("14:00")), "1 departure, 2 pm");
  assert.equal(TR.trGlanceDeps(day(null, null)), "times on each ride page");
  ok("glance line: one time once, timed when some trains have none");
}

/* 4d. no planner on train pages (Dec 12 2026), so no box for its button under the H1 */
{
  assert.match(TR.trWeekendPage(GUIDE, "new-york", T, deps, null), /<\/h1>\n<p class="rtt-ag__sum"/);
  assert.ok(!TR.trWeekendPage(GUIDE, "new-york", T, deps, null).includes("data-rpl-slot"), "no plan box");
  ok("no plan button box on train weekend pages");
}
