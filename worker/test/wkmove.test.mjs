// The NYC today-and-this-weekend page in the new link architecture (Dec 7 2026): new address, 301 from the old one,
// links rewritten, and its own sections built from its own events. Run: node test/wkmove.test.mjs
import assert from "node:assert/strict";
import * as M from "../src/index.js";
import W, { rewriteMoves, loadMoves } from "../src/index.js";

const SITE = "https://www.rallytakesthetrain.com";
const OLD = "/christmas-events/new-york-ny", NEW = "/new-york-events/new-york-city/best-christmas-activities";
const env = { EVENTS_DB: { prepare: (sql) => ({ bind() { return this; }, all: async () => ({ results: /SELECT path FROM/.test(sql) ? [{ path: OLD }] : /old, l.path new/.test(sql) ? [{ old: OLD, new: NEW }] : [] }) }) } };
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
const wk = M.mdWeekendPage(city, OLD, null);
assert.ok(wk, "the page builds");

let n = 0; const t = async (name, fn) => { await fn(); n++; console.log("ok  ", name); };
const nodes = (h) => [...h.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1])).flatMap((j) => j["@graph"] || [j]);

await t("links to the NYC weekend page point at the new address, anchors kept; other cities' weekend pages stay", () => {
  const o = rewriteMoves(`<a href="${OLD}/this-weekend#today">a</a><a href="${SITE}${OLD}/this-weekend">b</a><a href="${OLD}/this-weekend#d2026-12-12">c</a><a href="/christmas-events/chicago-il/this-weekend">d</a><a href="${OLD}#ev-a">e</a>`);
  assert.ok(o.includes(`href="${NEW}/this-weekend#today"`) && o.includes(`href="${SITE}${NEW}/this-weekend"`) && o.includes(`${NEW}/this-weekend#d2026-12-12`));
  assert.ok(o.includes('href="/christmas-events/chicago-il/this-weekend"'));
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
  const title = (wk.match(/<title>([^<]*)<\/title>/) || [])[1];
  assert.equal(title, "5 Christmas Events in NYC This Weekend (Dec 12 and 13)");
  assert.ok(title.length <= 60);
  const d = (wk.match(/<meta name="description" content="([^"]*)"/) || [])[1];
  assert.match(d, /^5 Christmas events in NYC this weekend, Dec 12 and 13, 2 free, like Breakfast with Santa in Brooklyn/);
  assert.ok(d.length <= 160);
  assert.match(wk, /<h1 class="rtt-wk__h1">Christmas Events in New York City This Weekend and Today<\/h1>/);
});
await t("breadcrumb: hub > state > city > This weekend, on the page and in the schema", () => {
  assert.match(wk, /<nav class="rtt-wk__bc"[^>]*><a href="\/christmas-events-for-kids">Christmas Events for Kids<\/a><span aria-hidden="true">\/<\/span><a href="\/christmas-events\/new-york">New York<\/a><span aria-hidden="true">\/<\/span><a href="\/new-york-events\/new-york-city\/best-christmas-activities">New York City<\/a><span aria-hidden="true">\/<\/span><span>This weekend<\/span><\/nav>/);
  const bc = nodes(wk).find((x) => x["@type"] === "BreadcrumbList" && String(x["@id"] || "").includes("this-weekend"));
  assert.deepEqual(bc.itemListElement.map((x) => x.name), ["Home", "Christmas Events for Kids", "New York", "New York City", "This weekend"]);
  assert.equal(bc.itemListElement[4].item, SITE + NEW + "/this-weekend");
});
await t("by borough: a real split and a filter, every row tagged with its borough", () => {
  assert.match(wk, /<h2 class="rtt-wk__h2" id="wk-area">This weekend by borough<\/h2>/);
  assert.match(wk, /2 of the 5 Christmas events on Saturday, December 12 and Sunday, December 13 are in Manhattan; Brooklyn 1, the Bronx 1 and Staten Island 1\./);
  for (const a of ["manhattan", "brooklyn", "the-bronx", "staten-island"]) assert.ok(wk.includes(`data-wk-area="${a}"`), a);
  assert.ok(wk.includes(`.rtt-wk[data-area="brooklyn"] li[data-wk-area]:not([data-wk-area="brooklyn"]){display:none}`));
  assert.ok(wk.includes('id="rtt-wk-area"'));
});
await t("last chance and after dark come from the events' own dates and times", () => {
  assert.match(wk, /id="wk-last">Last chance this weekend<\/h2>[\s\S]*?Holiday Lights at the Bronx Zoo<\/a> <span>last day Sunday, December 13, The Bronx<\/span>/);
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
console.log(n + " weekend move tests passed");
