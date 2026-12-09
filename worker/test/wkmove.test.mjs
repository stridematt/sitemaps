// The NYC today-and-this-weekend page in the new link architecture (Dec 7 2026): new address, 301 from the old one,
// links rewritten, and its own sections built from its own events. Run: node test/wkmove.test.mjs
import assert from "node:assert/strict";
import * as M from "../src/index.js";
import W, { rewriteMoves, loadMoves } from "../src/index.js";
import { HUB_MORE_JS } from "../src/hubnet.js";

const SITE = "https://www.rallytakesthetrain.com";
const OLD = "/christmas-events/new-york-ny", NEW = "/new-york-events/new-york-city/best-christmas-activities";
// every moved city from its settings file (src/wk-cities), as the D1 pages table would give it
const MV = Object.values(M.wkCities().cities).map((c) => ({ old: c.base, new: c.guide }));
const env = { EVENTS_DB: { prepare: (sql) => ({ bind() { return this; }, all: async () => ({ results: /SELECT path FROM/.test(sql) ? MV.map((r) => ({ path: r.old })) : /old, l.path new/.test(sql) ? MV : [] }) }) } };
await loadMoves(env);

// Wednesday, December 9, 2026, 1:00 pm in New York
const T = new Date("2026-12-09T13:00:00-05:00").getTime();
const RealDate = Date;
globalThis.Date = class extends RealDate { constructor(...a) { super(...(a.length ? a : [T])); } static now() { return T; } };

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const CARDS = [
  // id, slug, name, cal dates, free, when, start, end, zip, locality
  ["ev-a", "winter-village-new-york-ny", "Winter Village at Bryant Park", [["2026-10-28", "10:00", "22:00", "2027-01-03"]], true, "Wednesday, October 28, 2026 to Sunday, January 3, 2027", "2026-10-28T10:00:00-05:00", "2027-01-03T22:00:00-05:00", "10018", "New York"],
  ["ev-b", "santa-breakfast-brooklyn-ny", "Breakfast with Santa in Brooklyn", [["2026-12-12", "10:00", "11:30"], ["2026-12-13", "10:00", "11:30"]], false, "Saturday, December 12 and Sunday, December 13, 2026", "2026-12-12T10:00:00-05:00", "2026-12-12T11:30:00-05:00", "11201", "Brooklyn"],
  ["ev-c", "holiday-lights-bronx-zoo-ny", "Holiday Lights at the Bronx Zoo", [["2026-11-21", "16:30", "21:00", "2026-12-13"]], false, "Saturday, November 21 to Sunday, December 13, 2026, 4:30 to 9:00 pm", "2026-11-21T16:30:00-05:00", "2026-12-13T21:00:00-05:00", "10460", "Bronx"],
  ["ev-d", "nutcracker-new-york-ny", "Nutcracker at Lincoln Center", [["2026-12-13", "15:00", "17:00"]], false, "Sunday, December 13, 2026, 3:00 to 5:00 pm", "2026-12-13T15:00:00-05:00", "2026-12-13T17:00:00-05:00", "10023", "New York"],
  ["ev-f", "santa-photos-herald-square-new-york-ny", "Santa Photos at Herald Square", [["2026-12-12", "10:30", "12:00"]], true, "Saturday, December 12, 2026, 10:30 am to 12:00 pm", "2026-12-12T10:30:00-05:00", "2026-12-12T12:00:00-05:00", "10001", "New York"],
  ["ev-g", "carol-sing-times-square-new-york-ny", "Carol Sing in Times Square", [["2026-12-12", "17:00", "18:00"]], false, "Saturday, December 12, 2026, 5:00 to 6:00 pm", "2026-12-12T17:00:00-05:00", "2026-12-12T18:00:00-05:00", "10036", "New York"],
  ["ev-e", "tree-lighting-staten-island-ny", "Staten Island Tree Lighting", [["2026-12-12", "17:00", "19:00"]], true, "Saturday, December 12, 2026, 5:00 to 7:00 pm", "2026-12-12T17:00:00-05:00", "2026-12-12T19:00:00-05:00", "10301", "Staten Island"]
];
const card = ([id, slug, name, d, free, when]) =>
  `<section class="rtt-pe-ride" id="${id}" data-cal="${esc(JSON.stringify({ n: name, l: "Venue, New York, NY", d }))}" data-xf-fl="${free ? "free" : ""}" data-xf-ty="Holiday event">` +
  `<div class="rtt-xh"><h3 id="${id}-h"><a class="rtt-evp-h" href="/christmas-events/${slug}" data-rtt-evp="${slug}">${name}</a></h3></div>` +
  `<ul class="rtt-xc" role="list"><li><span class="rtt-xc__sr">When: </span><span class="rtt-xc__v">${when}</span></li>` +
  `<li><span class="rtt-xc__sr">Where: </span><span class="rtt-xc__v">Venue, New York, NY</span></li>` +
  `<li><span class="rtt-xc__sr">Cost: </span><span class="rtt-xc__v">${free ? "Free" : "$25 per child"}</span></li></ul><p>${name} for families.</p></section>`;
const CANON = SITE + NEW;
const graph = { "@context": "https://schema.org", "@graph": [
  { "@type": "BlogPosting", "@id": CANON + "#post", headline: "Christmas Events for Kids in New York City (2026)", url: CANON },
  { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" }, { "@type": "ListItem", position: 2, name: "Christmas Events for Kids", item: SITE + "/christmas-events-for-kids" }, { "@type": "ListItem", position: 3, name: "New York", item: SITE + "/christmas-events/new-york" }, { "@type": "ListItem", position: 4, name: "New York", item: CANON }] },
  ...CARDS.map(([id, slug, name, , free, , sd, ed, zip, loc]) => ({ "@type": "Event", "@id": CANON + "#event-" + slug, name, description: `${name}: a holiday outing.`, startDate: sd, endDate: ed,
    eventStatus: "https://schema.org/EventScheduled", eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: { "@type": "Place", name: "Venue", address: { "@type": "PostalAddress", streetAddress: "1 Main St", addressLocality: loc, postalCode: zip, addressRegion: "NY", addressCountry: "US" } },
    url: SITE + "/christmas-events/" + slug, ...(free ? { isAccessibleForFree: true } : {}) }))] };
const ORIGIN = `<!doctype html><html lang="en-US"><head><title>New York City Christmas Events for Kids 2026</title><meta name="description" content="x"/>
<link rel="canonical" href="${CANON}"/><meta property="og:url" content="${CANON}"/></head><body><header id="header">Site header</header>
<main id="page" class="container" role="main"><article><h1>Christmas Events for Kids in New York City (2026)</h1><p>Rally found 5 Christmas events.</p>
<div class="rtt-xf" id="find"></div>${CARDS.map(card).join("\n")}<script type="application/ld+json">${JSON.stringify(graph)}</script></article></main><footer>Site footer</footer></body></html>`;
const city = M.addMultiDates(ORIGIN, "2026-12-09");
const XD = {
  plans: [["holiday-lights-bronx-zoo-ny", 4], ["nutcracker-new-york-ny", 1], ["not-on-this-page-ny", 9]],
  opens: [["santa-breakfast-brooklyn-ny", 3], ["nutcracker-new-york-ny", 2]],
  qs: [{ q: "bronx zoo lights", s: "holiday-lights-bronx-zoo-ny", n: 5 }, { q: "nutcracker", s: "nutcracker-new-york-ny", n: 3 }, { q: "santa breakfast", s: "santa-breakfast-brooklyn-ny", n: 2 }, { q: "call 2125551234", s: "nutcracker-new-york-ny", n: 9 }, { q: "x", s: "nutcracker-new-york-ny", n: 9 }],
  offers: [{ id: "fh-1", u: "/__rtt/book/fh-1", nm: "Holiday Lights Bus Tour", place: "Midtown", price: "From $59", days: ["2026-12-12"], img: "https://cdn.filestackcontent.com/resize=width:160,height:160,fit:crop/abc", slots: [{ d: "2026-12-12", st: "17:30", id: "111", left: 4 }, { d: "2026-12-12", st: "20:00", id: "222", left: null }], fam: { usd: 210, fees: true } },
    { id: "fh-2", u: "/__rtt/book/fh-2", nm: "Carriage Ride", place: "Central Park", price: "From $90 per group", days: ["2026-12-13"] }],
  trains: [{ id: "tr-1", u: "/__rtt/book/tr-1", nm: "Santa Express Train", place: "Hudson Valley", price: "From $35", days: ["2026-12-12", "2026-12-13"], img: "" }],
  trainsHtml: '<section class="rtt-tr" id="trains"><h2>Christmas trains near New York City this weekend</h2></section>',
  live: [{ id: "v1", page: "holiday-lights-bronx-zoo-ny", handle: "bronxzoo", event: "Holiday Lights at the Bronx Zoo", posted_at: "2026-12-05T20:00:00Z" }, { id: "v2", page: "somewhere-else-ny", handle: "x", event: "Tree Lighting Elsewhere", posted_at: "2026-12-06T20:00:00Z" }]
};
const wk = M.mdWeekendPage(city, OLD, null, null, XD);
assert.ok(wk, "the page builds");
// Dec 7 2026: a Viator tour is a card that opens viator.com in a new tab, says Viator, and stays out of structured data
{ const wv = M.mdWeekendPage(city, OLD, null, null, { ...XD, offers: [...XD.offers, { id: "viator:12345p1:12345P1", u: "/__rtt/book/viator%3A12345p1%3A12345P1", nm: "Viator Holiday Trolley Tour", place: "New York City", price: "From $49", days: ["2026-12-12"], lo: 49, cur: "USD", pv: "viator", img: "https://media.tacdn.com/a.jpg" }] });
  const a = (wv.match(/<a [^>]*data-wk-book="viator:12345p1:12345P1"[^>]*>[\s\S]*?<\/a>/) || [""])[0];
  assert.ok(/target="_blank"/.test(a) && /rel="sponsored nofollow noopener"/.test(a) && /data-wk-pv="viator"/.test(a) && /<b>Viator<\/b>/.test(a), "Viator card: new tab, sponsored, labelled");
  const ld = [...wv.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join("");
  assert.ok(ld.includes("Holiday Lights Bus Tour") && !ld.includes("Viator Holiday Trolley Tour"), "Viator tours are not in structured data");
  assert.ok(/id\.indexOf\("viator:"\)===0/.test(wv), "the booking script sends Viator cards to a new tab"); }

let n = 0; const t = async (name, fn) => { await fn(); n++; console.log("ok  ", name); };
const nodes = (h) => [...h.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1])).flatMap((j) => j["@graph"] || [j]);

await t("links to the NYC weekend page point at the new address, anchors kept; other cities' weekend pages stay", () => {
  const o = rewriteMoves(`<a href="${OLD}/this-weekend#today">a</a><a href="${SITE}${OLD}/this-weekend">b</a><a href="${OLD}/this-weekend#d2026-12-12">c</a><a href="/christmas-events/eugene-or/this-weekend">d</a><a href="${OLD}#ev-a">e</a>`);
  assert.ok(o.includes(`href="${NEW}/this-weekend#today"`) && o.includes(`href="${SITE}${NEW}/this-weekend"`) && o.includes(`${NEW}/this-weekend#d2026-12-12`));
  assert.ok(o.includes('href="/christmas-events/eugene-or/this-weekend"'));
  assert.ok(o.includes(`href="${NEW}#ev-a"`));
  assert.ok(!o.includes(OLD));
});
await t("the old weekend address answers 301 to the new one, keeping the query", async () => {
  const r = await W.fetch(new Request(SITE + OLD + "/this-weekend?utm_source=x"), env, { waitUntil() {} });
  assert.equal(r.status, 301);
  assert.equal(r.headers.get("location"), SITE + NEW + "/this-weekend?utm_source=x");
});
await t("canonical, og:url and the page's @id are the new address; no noindex", () => {
  assert.ok(wk.includes(`<link rel="canonical" href="${SITE}${NEW}/this-weekend"/>`));
  assert.ok(wk.includes(`<meta property="og:url" content="${SITE}${NEW}/this-weekend"`));
  assert.ok(nodes(wk).some((x) => x["@type"] === "CollectionPage" && x["@id"] === SITE + NEW + "/this-weekend"));
  assert.ok(!/noindex/.test(wk.slice(0, wk.indexOf("</head>"))));
});
await t("search title and description lead with this weekend, its dates and count", () => {
  const title = ((wk.match(/<title>([^<]*)<\/title>/) || [])[1] || "").replace(/&amp;/g, "&");
  assert.equal(title, "7 NYC Christmas Events Today & This Weekend (Dec 12, 13)");   // Dec 8 2026 (Matt): today and this weekend
  assert.ok(title.length <= 60);
  const d = (wk.match(/<meta name="description" content="([^"]*)"/) || [])[1];
  assert.match(d, /^7 Christmas events in NYC this weekend, Dec 12 and 13, 3 free, like /);
  assert.ok(d.length <= 160);
  assert.match(wk, /<h1 class="rtt-wk__h1">\d+ Christmas Events in New York City Today and This Weekend \(Dec 12 and 13\)<\/h1>/);   // Dec 7 2026: the count and dates, like the title
});
await t("breadcrumb: hub > state > city > This weekend, on the page and in the schema", () => {
  assert.match(wk, /<nav class="rtt-wk__bc"[^>]*><a href="\/christmas-events-for-kids">Christmas Events for Kids<\/a><span aria-hidden="true">\/<\/span><a href="\/christmas-events\/new-york">New York<\/a><span aria-hidden="true">\/<\/span><a href="\/new-york-events\/new-york-city\/best-christmas-activities">New York City<\/a><span aria-hidden="true">\/<\/span><span>This weekend<\/span><\/nav>/);
  const bc = nodes(wk).find((x) => x["@type"] === "BreadcrumbList" && String(x["@id"] || "").includes("this-weekend"));
  assert.deepEqual(bc.itemListElement.map((x) => x.name), ["Home", "Christmas Events for Kids", "New York", "New York City", "This weekend"]);
  assert.equal(bc.itemListElement[4].item, SITE + NEW + "/this-weekend");
});
await t("by borough: a real split and a filter, every row tagged with its borough", () => {
  assert.match(wk, /<h2 class="rtt-wk__h2" id="wk-area">New York City this weekend, borough by borough<\/h2>/);
  assert.match(wk, /4 of the 7 Christmas events on Saturday, December 12 and Sunday, December 13 are in Manhattan; Brooklyn 1, the Bronx 1 and Staten Island 1\./);
  for (const a of ["manhattan", "brooklyn", "the-bronx", "staten-island"]) assert.ok(wk.includes(`data-wk-area="${a}"`), a);
  assert.ok(wk.includes(`.rtt-post .rtt-wk[data-area="brooklyn"] li[data-wk-area]:not([data-wk-area="brooklyn"]){display:none!important}`), "wins over the rows' display:grid!important");
  assert.ok(wk.includes('id="rtt-wk-shown" role="status" aria-live="polite"'));
  assert.ok(wk.includes('id="rtt-wk-area"'));
});
await t("last chance and after dark come from the events' own dates and times", () => {
  assert.match(wk, /id="wk-last">Last chance in New York City this weekend<\/h2>[\s\S]*?Holiday Lights at the Bronx Zoo<\/a> <span>last day Sunday, December 13, The Bronx<\/span>/);
  assert.ok(!/id="last-chance"[\s\S]*?Winter Village[\s\S]*?<\/section>/.test(wk.slice(wk.indexOf('id="last-chance"'), wk.indexOf("</section>", wk.indexOf('id="last-chance"')))), "a run past the weekend is not last chance");
  const dark = wk.slice(wk.indexOf('id="after-dark"'), wk.indexOf("</section>", wk.indexOf('id="after-dark"')));
  assert.ok(dark.includes("Staten Island Tree Lighting") && dark.includes("Holiday Lights at the Bronx Zoo"));
  assert.ok(!dark.includes("Breakfast with Santa"));
});
await t("three more answers, in the FAQ schema too", () => {
  const qa = nodes(wk).find((x) => x["@type"] === "FAQPage").mainEntity.map((q) => q.name);
  assert.ok(qa.includes("What Christmas events are on outside Manhattan this weekend?"));
  assert.ok(qa.includes("Which NYC Christmas events end this weekend?"));
  assert.ok(qa.includes("What can we do in NYC this weekend after dark?"));
});
await t("no dashes or exclamation marks in the new copy", () => {
  const sec = (id) => { const a = wk.indexOf(`id="${id}"`); return a < 0 ? "" : wk.slice(a, wk.indexOf("</section>", a)); };
  const s = [sec("by-borough"), sec("last-chance"), sec("after-dark"), (wk.match(/<p class="rtt-wk__p rtt-wk__around">[\s\S]*?<\/p>/) || [""])[0]].join(" ").replace(/<[^>]+>/g, " ");
  assert.ok(s.length > 200);
  assert.ok(!/[–—!]/.test(s), s.match(/.{20}[–—!].{20}/));
});
await t("what families are picking: plans and search opens of events on this page, with safe searches only", () => {
  const s = wk.slice(wk.indexOf('id="picking"'), wk.indexOf("</section>", wk.indexOf('id="picking"')));
  assert.ok(s.includes("What NYC families are picking"));
  assert.ok(s.indexOf("Holiday Lights at the Bronx Zoo") < s.indexOf("Nutcracker at Lincoln Center"), "plans count double");
  assert.ok(!s.includes("not-on-this-page"));
  assert.ok(s.includes('data-rtt-ss-q="bronx zoo lights"') && s.includes('data-rtt-ss-q="nutcracker"') && s.includes('data-rtt-ss-q="santa breakfast"'));
  assert.ok(!s.includes("2125551234") && !s.includes('data-rtt-ss-q="x"'));
});
await t("best experiences to book: photo cards with their open days, marked sponsored, above the lists", () => {
  const s = wk.slice(wk.indexOf('id="book"'), wk.indexOf("</section>", wk.indexOf('id="book"')));
  assert.ok(s.includes("Christmas experiences to book in New York City this weekend"));
  assert.ok(s.includes('href="/__rtt/book/fh-1?from=wk_card" rel="sponsored nofollow"') && s.includes("Spots Saturday") && s.includes("From $59") && s.includes("Book now"));
  assert.ok(s.includes("We earn a commission"));
  assert.ok(wk.indexOf('id="book"') < wk.indexOf('id="today"'));
  assert.match(wk, /<nav class="rtt-wk__nav"[^>]*><a href="#book">Book<\/a><a href="#watch">Watch live<\/a><a href="#today">/);
});
await t("watch it live: the city's videos as cards, with a This weekend badge on events on the page", () => {
  const s = wk.slice(wk.indexOf('id="watch"'), wk.indexOf("</section>", wk.indexOf('id="watch"')));
  assert.ok(s.includes("Watch Christmas in New York City live") && /come straight from the places in New York City that run them/.test(s));
  assert.ok(s.includes('data-wk-src="/rtt/live-thumb/v1.webp"') && s.includes("Tree Lighting Elsewhere"));
  assert.ok(s.includes("<b>This weekend</b>") && s.includes("@bronxzoo · Dec 5"));
  assert.ok(!wk.includes('data-rtt-live-cta="wk_row"'), "the rows keep their own Watch live badge; no second link");
});
await t("Christmas trains: partner trains to book, then the trains running this weekend, after the weekend list", () => {
  const s = wk.slice(wk.indexOf('id="book-trains"'), wk.indexOf("</section>", wk.indexOf('id="book-trains"')));
  assert.ok(s.includes("Christmas trains to book near New York City this weekend") && s.includes("Santa Express Train") && s.includes("Spots both days") && s.includes("Book seats"));
  assert.ok(wk.indexOf('id="book-trains"') > wk.indexOf('id="weekend"') && wk.includes('<section class="rtt-tr" id="trains">'));
});
await t("day plans: three stops in one neighborhood, from the events' own times", () => {
  const s = wk.slice(wk.indexOf('id="day-plans"'), wk.indexOf("</section>", wk.indexOf('id="day-plans"')));
  assert.ok(s.includes('Saturday <span>in Midtown</span>'), s.replace(/<[^>]+>/g, " ").slice(0, 400));
  assert.ok(/Morning<\/span><a [^>]*>Santa Photos at Herald Square<\/a><span class="rtt-wk__dpt">Starts 10:30/.test(s));
  assert.ok(/Afternoon<\/span><a [^>]*>Winter Village at Bryant Park<\/a><span class="rtt-wk__dpt">Open 10/.test(s));
  assert.ok(/Evening<\/span><a [^>]*>Carol Sing in Times Square<\/a><span class="rtt-wk__dpt">Starts 5/.test(s));
  const qa = nodes(wk).find((x) => x["@type"] === "FAQPage").mainEntity.map((q) => q.name);
  assert.ok(qa.includes("How can we spend a Christmas day in NYC this weekend?"));
});
await t("no data, no section", () => {
  const w0 = M.mdWeekendPage(city, OLD, null, null, null);
  for (const id of ["picking", "book", "watch", "book-trains", "trains"]) assert.ok(!w0.includes(`id="${id}"`), id);
});
await t("wkData: open weekend days from the availability mask, one listing per seller, nearest first", async () => {
  const offers = [
    { id: "a1", name: "Lights Tour", place: "Midtown", pt: null, img: "h1", co: "tours", cur: "USD", bs: "person", lat: 40.75, lng: -73.99, lo: 59, base: "2026-12-09", mask: "0001000" },
    { id: "a2", name: "Lights Tour (kids)", place: "Midtown", pt: null, img: "h2", co: "tours", cur: "USD", bs: "person", lat: 40.751, lng: -73.99, lo: 39, base: "2026-12-09", mask: "0001100" },
    { id: "b1", name: "Harbor Cruise", place: "Pier 83", pt: "From $45", img: null, co: "cruise", cur: "USD", bs: "group", lat: 40.76, lng: -74.0, lo: 45, base: "2026-12-09", mask: "0000100" },
    { id: "c1", name: "Closed Weekend", place: "", pt: null, img: null, co: "c", cur: "USD", bs: "person", lat: 40.7, lng: -74.0, lo: 10, base: "2026-12-09", mask: "1110011" }];
  const env2 = { OFFERS_DB: { prepare: (sql) => ({ bind() { return this; }, all: async () => ({ results: /FROM offers/.test(sql) ? (/% train %'/.test(sql) && !/NOT LIKE '% train/.test(sql) ? [] : offers) : /plan_counts/.test(sql) ? [{ slug: "x", n: 2 }] : [{ q: "nutcracker", url: "/christmas-events/nutcracker-new-york-ny", n: 3 }] }) }) } };
  const rf = globalThis.fetch; globalThis.fetch = async () => new Response(JSON.stringify({ posts: [{ page: "p", handle: "h" }] }), { headers: { "content-type": "application/json" } });
  const d = await M.wkData(OLD, env2, "2026-12-09"); globalThis.fetch = rf;
  assert.deepEqual(d.offers.map((o) => [o.id, o.days]), [["a1", ["2026-12-12"]], ["b1", ["2026-12-13"]]], "with a photo first, then nearest; one per seller");
  assert.equal(d.offers[0].u, "/__rtt/book/a1"); assert.equal(d.offers[0].price, "From $59"); assert.match(d.offers[0].img, /filestackcontent\.com\/resize=width:480,height:320,fit:crop\/output=format:webp,quality:70\/h1$/);
  assert.deepEqual(d.trains, []);
  assert.deepEqual(d.opens, [["nutcracker-new-york-ny", 3]]); assert.equal(d.qs[0].q, "nutcracker"); assert.equal(d.live[0].page, "p");
});
await t("long day lists show 8 with a Show all button; the rest stays in the page", () => {
  const many = M.mdWeekendPage(city.replace(/(<section class="rtt-pe-ride" id="ev-a"[\s\S]*?<\/section>)/, (m) => Array.from({ length: 10 }, (_, i) => m.replaceAll("ev-a", "ev-a" + i).replaceAll("winter-village-new-york-ny", "winter-village-" + i + "-new-york-ny").replaceAll("Winter Village at Bryant Park", "Winter Village " + i)).join("")), OLD, null, null, XD);
  assert.ok(/data-wk-cap>/.test(many) && /<button type="button" class="rtt-wk__all" data-wk-all aria-expanded="false" data-n="\d+">Show all \d+<\/button>/.test(many));
});
await t("trains near the city this weekend: running rides within a drive, with drive time and the metro page", async () => {
  const { trWeekendNearHtml } = await import("../src/trains.js");
  const T = { uniq: [
    { id: "r1", page: "/christmas-train-rides/ny/santa-express", name: "Santa Express", town: "Kingston", st: "NY", state: "new-york", lat: 41.93, lng: -73.99, exact: 1, dates: ["2026-12-12", "2026-12-13"], start: "2026-11-28", end: "2026-12-23", price_low: 35 },
    { id: "r2", page: "/christmas-train-rides/nj/far", name: "Far Away Train", town: "Cape May", st: "NJ", state: "new-jersey", lat: 38.93, lng: -74.9, exact: 1, dates: ["2026-12-12"], start: "2026-12-12", end: "2026-12-12" },
    { id: "r3", page: "/christmas-train-rides/ny/not-this-weekend", name: "Next Week Train", town: "Albany", st: "NY", state: "new-york", lat: 41.5, lng: -74, exact: 1, dates: ["2026-12-19"], start: "2026-12-19", end: "2026-12-19" }] };
  const h = trWeekendNearHtml({ lat: 40.7128, lng: -74.006, city: "New York City" }, T, ["2026-12-12", "2026-12-13"], { metro: "new-york-city" });
  assert.ok(h.includes('id="trains"') && h.includes("Christmas trains near New York City this weekend") && h.includes("Santa Express"));
  assert.ok(!h.includes("Far Away Train") && !h.includes("Next Week Train"));
  assert.match(h, /Runs both days · about [0-9a-z ]+ by car/);
  assert.ok(h.includes('href="/christmas-train-rides/near/new-york-city"'));
});
await t("Matt and Kelsey's own intro under the heading, in their voice and rules", () => {
  const a = wk.indexOf('<div class="rtt-wk__intro">'), s = wk.slice(a, wk.indexOf("</div>", a));
  // facts first: the summary and the how-we-keep-it-current line sit between the heading and the intro
  assert.ok(wk.indexOf('class="rtt-wk__h1"') < wk.indexOf("data-md-sum") && wk.indexOf("data-md-sum") < wk.indexOf('class="rtt-wk__src"') && wk.indexOf('class="rtt-wk__src"') < a);
  assert.match(wk, /<p class="rtt-wk__src">[^<]*organizer/);
  assert.ok(s.includes("We&#39;re Matt and Kelsey Cecil") || s.includes("We're Matt and Kelsey Cecil") || s.includes("We’re Matt and Kelsey Cecil"), s.slice(0, 120));
  assert.ok(s.includes("the husband and wife behind Rally Takes the Train"));
  const txt = s.replace(/<[^>]+>/g, " ");
  assert.ok(!/[\u2013\u2014!]/.test(txt) && !/magical|unforgettable|nestled|in the heart of/i.test(txt));
  assert.ok(!/\bwe (went|visited|took)\b/i.test(txt), "no visits claimed");
});
await t("where to stay: Booking.com searches for the busiest neighborhoods, Saturday night and Friday to Sunday, for the Stay22 script", () => {
  const s = wk.slice(wk.indexOf('id="stay"'), wk.indexOf("</section>", wk.indexOf('id="stay"')));
  assert.ok(s.includes("Make it a weekend in New York City: where to stay"));
  assert.ok(s.includes('href="https://www.booking.com/searchresults.html?ss=Midtown%20Manhattan%2C%20New%20York&amp;checkin=2026-12-12&amp;checkout=2026-12-13&amp;group_adults=2&amp;group_children=2&amp;age=4&amp;age=7&amp;no_rooms=1" rel="sponsored nofollow noopener"'), s.slice(0, 600));
  assert.ok(s.includes("checkin=2026-12-11&amp;checkout=2026-12-13") && s.includes(">Fri to Sun</a>") && s.includes("Near Santa Photos at Herald Square and ") && s.includes("Sat, Dec 12 to Sun, Dec 13 · 1 night"));
  assert.ok(s.indexOf("<strong>Midtown</strong>") < s.indexOf("<strong>Brooklyn</strong>"), "busiest first");
  assert.ok(s.includes(">See hotels in Midtown</a>"));
  assert.ok(s.includes("We earn a commission"));
  assert.ok(/Saturday <span>in Midtown<\/span><\/h3>[\s\S]*?<a class="rtt-wk__dps2" href="https:\/\/www\.booking\.com\/searchresults\.html\?ss=Midtown[^"]*checkin=2026-12-11&amp;checkout=2026-12-12[^"]*"[^>]*>Stay in Midtown the night before<\/a>/.test(wk));
  assert.match(wk, /<a href="#stay">Where to stay<\/a>/);
});
await t("sharing: a share row under the intro and a share block at the end, every link tagged by network; each day plan can be texted or emailed", () => {
  const top = wk.slice(wk.indexOf('<div class="rtt-wk__sh rtt-wk__sh--c"'), wk.indexOf('class="rtt-wk__nav"'));
  assert.ok(/(Planning|Going|Deciding)[^<]*(list)/.test(top));
  for (const k of ["text", "whatsapp", "email", "facebook", "pinterest", "x"]) assert.ok(top.includes(`data-wk-share-to="${k}"`), k);
  assert.ok(top.includes("utm_source%3Dwhatsapp%26utm_medium%3Dshare%26utm_campaign%3Dwk_share") || top.includes("utm_source%3Dwhatsapp"));
  assert.ok(top.includes('href="sms:?&amp;body=') && top.includes("data-wk-share-native hidden") && top.includes("data-wk-share-copy"));
  assert.ok(wk.indexOf('id="share"') < wk.indexOf('class="rtt-wk__sec rtt-wk__qa"') && wk.includes("Going to Christmas in New York City with family or friends?"));
  assert.match(wk, /<div class="rtt-wk__dpsh"><a href="sms:\?&amp;body=Christmas%20in%20New%20York%20City%2C%20Saturday%20in%20Midtown\.%20Morning%3A%20Santa%20Photos/);
  assert.ok(wk.includes('id="rtt-wk-share"'));
  const txt = top.replace(/<[^>]+>/g, " ");
  assert.ok(!/[\u2013\u2014!]/.test(txt));
});
await t("no competition: the guide targets the season, the weekend page owns this weekend", () => {
  const g = M.guideSeo(city);
  const title = (g.match(/<title>([^<]*)<\/title>/) || [])[1], d = (g.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  // Dec 8 2026 (Search Console): activities and free in the title, where they fit
  assert.match(title, /^NYC Christmas Events 2026: \d+ (?:Activities for Kids|Kids Activities|Activities)(?:, \d+ Free)?$/, title);
  assert.ok(!/weekend|today/i.test(title) && !/weekend|today/i.test(d), d);
  assert.match(d, /^All \d+ Christmas events (?:and activities in and near |in )New York City for 2026(?:, \d+ (?:of them )?free)?(?:, researched by Matt and Kelsey)?[:.]/);
  assert.ok(d.length <= 158 && !/[\u2013\u2014!]/.test(d), d);
  const wt = (wk.match(/<title>([^<]*)<\/title>/) || [])[1];
  assert.match(wt, /This Weekend/);
  // Dec 7 2026 (Houston): the head microdata and the WebPage schema name follow the season title too
  const CU = "https://www.rallytakesthetrain.com" + NEW;
  const g2 = M.guideSeo(city.replace("</head>", `<meta itemprop="name" content="NYC Christmas Events Today &amp; Weekend"><meta itemprop="description" content="Christmas events in New York City today, plus 40 this weekend."><script type="application/ld+json">{"@type":"WebPage","@id":"${CU}","url":"${CU}","name":"NYC Christmas Events 2026: 54 Events, 13 Free"}</script></head>`));
  const ip = (k) => (g2.match(new RegExp(`<meta itemprop="${k}" content="([^"]*)"`)) || [])[1] || "";
  assert.equal(ip("name"), (g2.match(/<title>([^<]*)<\/title>/) || [])[1]);
  assert.ok(ip("description").startsWith("All ") && !/weekend|today/i.test(ip("name") + ip("description")), ip("description"));
  assert.ok(g2.includes(`"url":"${CU}","name":"${title}"`), "WebPage schema name follows the title");
});
await t("uniqueness: the weekend page has its own summary and no copied event descriptions", () => {
  assert.ok(!wk.includes('class="rtt-wk__ds"'));
  assert.match(wk, /data-md-sum><time[^>]*>[^<]*<\/time> The weekend at a glance: Saturday, December 12 and Sunday, December 13 have 7 Christmas events, 3 free, spread across 4 parts of the city\. Today, Wednesday, December 9, has \d+/);
  assert.ok(!wk.includes("for families.</span>"), "the guide card's text is not repeated");
  const fq = nodes(wk).find((x) => x["@type"] === "FAQPage").mainEntity[0].acceptedAnswer.text;
  assert.match(fq, /^The weekend at a glance/);
});
await t("links in: NYC event pages, the New York state guide and the hub's weekend section point at the weekend page", () => {
  const ev = `<html><head></head><body><main><div class="rvx-hero"><p class="rvx-micro">Updated today</p></div><ul><li><a href="${NEW}">Christmas events in New York City<span>Every event we found for kids in New York City</span></a></li></ul></main></body></html>`;
  const o = M.wkInbound(ev, "/christmas-events/grand-central-holiday-fair-new-york-ny");
  assert.ok(o.indexOf('class="rtt-wkx"') > o.indexOf("rvx-micro") && o.includes(`href="${NEW}/this-weekend" data-wkx="event"`) && o.includes("More on this weekend in NYC"));
  assert.ok(o.includes(`<li><a href="${NEW}/this-weekend">Christmas events in New York City this weekend<span>`));
  assert.equal(M.wkInbound(o, "/christmas-events/grand-central-holiday-fair-new-york-ny"), o, "once");
  assert.ok(!M.wkInbound(ev.replaceAll(NEW, "/christmas-events/eugene-or"), "/christmas-events/fifth-street-market-eugene-or").includes("rtt-wkx"), "only cities with a moved weekend page");
  const st = M.wkInbound(`<html><head></head><body><div class="blog-item-title"><h1>Christmas Events for Kids in New York (2026)</h1></div></body></html>`, "/christmas-events/new-york");
  assert.ok(st.includes('data-wkx="state"') && st.indexOf('class="rtt-wkx"') > st.indexOf("</h1>"));
  const hub = M.wkHubLinks(`<section class="rtt-hx__sec xn-wk" id="this-weekend"><ul class="xn-wk__l" role="list"><li>x</li></ul><p class="rtt-hx__p"><button>go</button></p></section>`);
  // Dec 9 2026 (Matt: "this is broken on main christmas events page"): the links are a list the hub folds to three, not one long sentence
  assert.ok(hub.includes(`<li><a href="${NEW}/this-weekend"><span class="rtt-sr">Christmas events in </span><span class="rtt-wkc__n">New York City</span><span class="rtt-sr"> this weekend</span></a></li>`), "the link keeps its full words");
  assert.ok(hub.indexOf('data-wkx="hub"') > hub.indexOf("</ul>") && hub.indexOf('data-wkx="hub"') < hub.indexOf("<button>"), "after the events, before the near me button");
  assert.ok(!/data-wkx="hub"[^>]*>City by city/.test(hub) && !hub.includes("City by city: <a"), "no sentence of links");
  { const ul = hub.slice(hub.indexOf('<ul class="rtt-wkc__l"'), hub.indexOf("</ul>", hub.indexOf('<ul class="rtt-wkc__l"'))), names = [...ul.matchAll(/rtt-wkc__n">([^<]+)</g)].map((x) => x[1]);
    assert.equal(names.length, M.wkCities().moved.length, "every moved city, once");
    assert.equal(new Set(names).size, names.length);
    assert.equal((ul.match(/<li>/g) || []).length, names.length, "one row per city, so the fold can cut it");
    const lead = names.filter((n) => ["New York City", "Los Angeles", "Chicago"].includes(n)), rest = names.slice(lead.length);
    assert.deepEqual(names.slice(0, lead.length), ["New York City", "Los Angeles", "Chicago"].filter((n) => lead.includes(n)), "the best-known cities lead");
    assert.deepEqual(rest, [...rest].sort((x, y) => x.localeCompare(y, "en")), "then A to Z");
    assert.ok(!/[\u2013\u2014!]/.test(ul)); }
  assert.ok(hub.includes('id="rtt-wkc-css"') && hub.split('id="rtt-wkc-css"').length === 2 && /<h3 class="rtt-wkc__h" id="xn-wkc-h">This weekend, city by city<\/h3><ul class="rtt-wkc__l" role="list" aria-labelledby="xn-wkc-h"/.test(hub));
  assert.equal(M.wkHubLinks(hub), hub, "once");
  assert.ok(hub.includes("#rtt-hx .rtt-hx__p a:not([class]){color:#b8443a!important;text-decoration:underline!important"), "plain links in hub paragraphs are readable, not the theme's pale grey");
  { const page = M.wkHubLinks(`<html><head><title>x</title></head><body><section class="rtt-hx__sec xn-wk" id="this-weekend"><ul class="xn-wk__l" role="list"><li>x</li></ul></section></body></html>`);
    assert.ok(page.indexOf('id="rtt-wkc-css"') < page.indexOf("</head>"), "styles in the head"); }
  // the hub's fold knows the list: three cities show, the button names the next ones
  assert.ok(HUB_MORE_JS.includes('["ul.rtt-wkc__l","cities this weekend","wkcities"]') && HUB_MORE_JS.includes(".rtt-wkc__n") && HUB_MORE_JS.includes('"wkcities":"'));
});
await t("lighter: list Events are slim and Christmas Live thumbnails come from R2", async () => {
  const src = { "@type": "Event", name: "A", alternateName: "A2", description: "Holiday event. " + "Word ".repeat(120), image: ["i1", "i2", "i3"], audience: { "@type": "PeopleAudience" }, typicalAgeRange: "0-12", sameAs: ["s"], organizer: { "@type": "Organization", name: "O", url: "u", logo: "l" }, performer: { name: "P" }, offers: { price: "0" }, location: { name: "L" }, subjectOf: [{ "@id": "v" }], mainEntityOfPage: "m", startDate: "2026-12-12", endDate: "2026-12-12", eventStatus: "s", eventAttendanceMode: "a" };
  const e = M.wkSlim(src);
  // Dec 7 2026 (Matt: complete structured data): the whole description stays, without the "Holiday event." filler
  assert.ok(e.description.length > 301 && !e.description.startsWith("Holiday event"));
  for (const k of ["name", "alternateName", "image", "audience", "typicalAgeRange", "sameAs", "organizer", "performer", "offers", "location", "startDate", "endDate", "eventStatus", "eventAttendanceMode"]) assert.deepEqual(e[k], src[k], "keeps " + k);
  assert.ok(!e.subjectOf && !e.mainEntityOfPage);
  const ld = nodes(wk).filter((x) => x["@type"] === "ItemList").flatMap((l) => l.itemListElement).map((x) => x.item).filter(Boolean);
  assert.ok(ld.length && ld.filter((x) => x["@type"] === "Event").every((x) => !(x.subjectOf || []).some((y) => y["@type"] === "BlogPosting")));
  const store = new Map(), waits = [];
  const R2 = { get: async (k) => store.has(k) ? { body: store.get(k) } : null, put: async (k, v) => { store.set(k, v); } };
  const IM = { input: () => ({ transform: (o) => { assert.deepEqual(o, { width: 240, height: 320, fit: "cover" }); return { output: async () => ({ response: () => new Response(new Uint8Array(500)) }) }; } }) };
  const realFetch = globalThis.fetch; globalThis.fetch = async () => new Response(new Uint8Array(1000));
  try {
    const ctx = { waitUntil: (p) => waits.push(p) }, req = new Request(SITE + "/rtt/live-thumb/18111632819458437.webp");
    const a = await M.serveLiveThumb("/rtt/live-thumb/18111632819458437.webp", req, ctx, { TR_PHOTOS: R2, IMAGES: IM });
    assert.equal(a.headers.get("x-rtt-thumb"), "made"); assert.equal(a.headers.get("content-type"), "image/webp"); await Promise.all(waits);
    const b = await M.serveLiveThumb("/rtt/live-thumb/18111632819458437.webp", req, ctx, { TR_PHOTOS: R2, IMAGES: IM });
    assert.equal(b.headers.get("x-rtt-thumb"), "r2");
    const c = await M.serveLiveThumb("/rtt/live-thumb/18111632819458437.webp", req, ctx, { TR_PHOTOS: { get: async () => null, put: async () => { } } });
    assert.equal(c.status, 302); assert.match(c.headers.get("location"), /rally-social\.billowing-wave-c5de\.workers\.dev\/t\/18111632819458437$/);
    assert.equal((await M.serveLiveThumb("/rtt/live-thumb/x.webp", req, ctx, {})).status, 404);
  } finally { globalThis.fetch = realFetch; }
});
await t("parents first: intro, date night and the kids question", () => {
  assert.match(wk, /we're parents first/);
  for (const bad of ["magical", "unforgettable", "nestled", "boasts", "in the heart of", " — ", " – ", "!"]) assert.ok(!(wk.match(/<div class="rtt-wk__intro">[\s\S]*?<\/div>/) || [""])[0].includes(bad), bad);
  const qs = nodes(wk).find((x) => x["@type"] === "FAQPage").mainEntity.map((q) => q.name);
  assert.ok(qs.some((q) => /best Christmas events for kids/.test(q)) && qs.some((q) => /date night/.test(q)));
  const ans = Object.fromEntries(nodes(wk).find((x) => x["@type"] === "FAQPage").mainEntity.map((q) => [q.name, q.acceptedAnswer.text]));
  assert.match(ans["What's free for kids in NYC this weekend?"], /\((?:Saturday|Sunday|both days)[^)]*, (?:Manhattan|Brooklyn|Queens|The Bronx|Staten Island)[^)]*, free\)/);
  assert.match(ans["What can we do in NYC this weekend if it rains?"], /Indoor Christmas events this weekend: .*Nutcracker at Lincoln Center \(Sunday from 3\Wpm, Manhattan/);
  assert.ok(!/Times Square/.test(ans["What can we do in NYC this weekend if it rains?"]), "outdoor squares are not indoor");
  assert.match(ans["Where can we go for a Christmas date night in NYC this weekend?"], /Winter Village at Bryant Park \(Saturday until 10\Wpm, Manhattan, free\)/);
  assert.ok(wk.includes("Date night and after dark in New York City this weekend"));
});
await t("booking stays on the page: the experience cards open FareHarbor in a sheet, counted as before", async () => {
  const { JSDOM } = await import("jsdom");
  const js = wk.match(/<script id="rtt-wk-book" data-rtt-inline>([\s\S]*?)<\/script>/);
  assert.ok(js, "the sheet script is on a page with booking cards");
  assert.ok(wk.includes("#rtt-wkbk{"), "and its styles");
  const dom = new JSDOM(`<!doctype html><body><div data-city="New York City"><section id="book"><ul><li><a href="/__rtt/book/fh%3Aco%3A1?from=wk_card" data-wk-book="fh:co:1" data-wk-nm="Santa Cruise" data-wk-pos="2" data-wk-lo="35" data-wk-cur="USD">Book</a><a href="/__rtt/book/fh%3Aco%3A1?from=wk_time&a=7" data-wk-book="fh:co:1" data-wk-slot="7" data-wk-t="2026-12-12 17:30">5:30 pm</a></li></ul></section></div></body>`, { runScripts: "outside-only", url: SITE + NEW + "/this-weekend" });
  const w = dom.window, ev = []; w.gtag = (...a) => ev.push(a); w.eval(js[1]);
  const c = new w.MouseEvent("click", { bubbles: true, cancelable: true }); w.document.querySelector("a").dispatchEvent(c);
  assert.ok(c.defaultPrevented);
  const sh = w.document.getElementById("rtt-wkbk"); assert.ok(sh && !sh.hidden);
  assert.ok(sh.querySelector("iframe").src.startsWith(SITE + "/__rtt/book/fh%3Aco%3A1?from=wk_card&g4=yes&back="), "through the counted redirect, with FareHarbor's GA4 linking");
  assert.ok(ev.some((e) => e[1] === "wk_book" && e[2].id === "fh:co:1" && e[2].lightframe === "sheet"));
  // Dec 7 2026: detailed booking analytics (src/bktrack.js)
  const op = ev.find((e) => e[1] === "booking_open"); assert.ok(op, "booking_open");
  assert.deepEqual([op[2].surface, op[2].placement, op[2].offer_id, op[2].item_name, op[2].partner, op[2].city, op[2].list_position, op[2].value, op[2].currency], ["weekend", "wk_card", "fh:co:1", "Santa Cruise", "co", "New York City", 2, 35, "USD"]);
  const si = ev.find((e) => e[1] === "select_item"); assert.ok(si && si[2].items[0].item_name === "Santa Cruise" && si[2].items[0].item_brand === "co" && si[2].items[0].price === 35, "select_item with the experience");
  sh.querySelector("iframe").dispatchEvent(new w.Event("load")); sh.querySelector("iframe").dispatchEvent(new w.Event("load"));
  assert.ok(ev.some((e) => e[1] === "booking_progress" && e[2].fh_pages === 1), "a second page inside FareHarbor is progress");
  sh.dispatchEvent(new w.MouseEvent("click", { bubbles: true })); assert.ok(sh.hidden, "a tap outside closes it");
  const cl = ev.find((e) => e[1] === "booking_close"); assert.ok(cl && cl[2].method === "outside" && cl[2].fh_pages === 1 && typeof cl[2].seconds_open === "number", "booking_close with how and how long");
  // a time button: placement and slot
  w.document.querySelector("[data-wk-slot]").dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true }));
  const op2 = ev.filter((e) => e[1] === "booking_open")[1]; assert.ok(op2 && op2[2].placement === "wk_time" && op2[2].slot_time === "2026-12-12 17:30" && op2[2].item_name === "Santa Cruise", "the time button carries its slot and the card's name");
});
await t("booking cards: real times, spots left, a family-of-four price, and every link tagged by placement", () => {
  const s = wk.slice(wk.indexOf('id="book"'), wk.indexOf("</section>", wk.indexOf('id="book"')));
  assert.ok(s.includes('<li class="rtt-wk__xh">') && s.includes("Pick a time"));
  assert.match(s, /<a href="\/__rtt\/book\/fh-1\?from=wk_time&amp;a=111"[^>]*data-wk-slot="111"[^>]*>5:30\Wpm<small>4 left<\/small><\/a>/);
  assert.match(s, /<a href="\/__rtt\/book\/fh-1\?from=wk_time&amp;a=222"[^>]*>8\Wpm<\/a>/);
  assert.ok(s.includes("About $210 for a family of four, before fees"));
  assert.ok(s.includes('href="/__rtt/book/fh-1?from=wk_card"') && s.includes('href="/__rtt/book/fh-2?from=wk_card"'));
  const two = s.slice(s.indexOf("fh-2?from=wk_card"));
  assert.ok(two.includes('class="rtt-wk__xc"') && !two.slice(0, two.indexOf("</li>")).includes("Pick a time"), "no times: the card keeps its button");
});
await t("FareHarbor times and family price come from FareHarbor's own booking calls", async () => {
  const real = globalThis.fetch, seen = [];
  globalThis.fetch = async (u) => { seen.push(String(u));
    if (/availabilities-at-date/.test(u)) return Response.json({ availabilities: [{ id: 1982753014, item_id: 128260, start_at: "2026-12-12T17:30:00", remaining_capacity: 3, status: "bookable" }, { id: 9, item_id: 128260, start_at: "2026-12-12T20:00:00", remaining_capacity: null, status: "sold-out" }] });
    if (/price-preview/.test(u)) return Response.json({ items: [{ price: { breakdown: { customer_types: [{ singular: "Adult", price: 2100 }, { singular: "Child (3-12)", price: 1500 }, { singular: "New York Pass", price: 0 }] } } }], details: { currency: "USD", prices_include_booking_fees: false } });
    return new Response("", { status: 404 }); };
  try {
    const o = [{ id: "fareharbor:brooklynunpluggedtours:128260", days: ["2026-12-12"] }, { id: "fareharbor:x:1", days: ["2026-12-12"], bs: "group" }, { id: "other", days: ["2026-12-12"] }];
    await M.fhSlots(o, ["2026-12-12", "2026-12-13"]);
    assert.deepEqual(o[0].slots, [{ d: "2026-12-12", st: "17:30", id: "1982753014", left: 3 }], "sold-out slots are left out");
    assert.deepEqual(o[0].fam, { usd: 72, fees: true }, "2 adults and 2 children");
    assert.ok(!o[1].fam && !o[2].slots, "group prices and other sellers stay as they were");
    assert.ok(!seen.some((u) => /date=2026-12-13/.test(u)), "only days the offer is open");
  } finally { globalThis.fetch = real; }
});
await t("speed: moved weekend pages use the shared finished page (stale-while-revalidate, KV across data centers)", () => {
  assert.equal(M.wkSharedPath(NEW + "/this-weekend"), true, "the moved weekend page is shared");
  assert.equal(M.wkSharedPath(NEW), false, "the guide itself is decided elsewhere (EXT_PAGES)");
  assert.equal(M.wkSharedPath("/christmas-events/eugene-or/this-weekend"), false, "a city that hasn't moved keeps its own path");
});
console.log(n + " weekend move tests passed");
