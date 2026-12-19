// Today pages (/christmas-events/<city>/this-weekend): the rules in docs/today-pages.md, checked on a small
// made-up city so the build fails if the page stops being its own page or its structured data breaks.
// Run: node test/today.test.mjs
import assert from "node:assert/strict";
import * as M from "../src/index.js";

const SITE = "https://www.rallytakesthetrain.com";
const BASE = "/christmas-events/testville-ny";
const CANON = SITE + BASE;
const WK = CANON + "/this-weekend";

// the clock: Wednesday, December 2, 2026, 1:00 pm in the city (UTC-05:00)
const T = new Date("2026-12-02T13:00:00-05:00").getTime();
const RealDate = Date;
globalThis.Date = class extends RealDate { constructor(...a) { super(...(a.length ? a : [T])); } static now() { return T; } };

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const CARDS = [
  // id, slug, name, cal dates [date, start, end, rangeEnd], free, when line, start for JSON-LD
  ["ev-a", "winter-village-testville-ny", "Winter Village at Test Park", [["2026-10-28", "10:00", "22:00", "2027-01-03"]], true, "Wednesday, October 28, 2026 to Sunday, January 3, 2027", "2026-10-28T10:00:00-05:00", "2027-01-03T22:00:00-05:00"],
  ["ev-b", "breakfast-with-santa-testville-ny", "Breakfast with Santa at Test Diner", [["2026-12-05", "10:00", "11:30"], ["2026-12-06", "10:00", "11:30"]], false, "Saturday, December 5 and Sunday, December 6, 2026", "2026-12-05T10:00:00-05:00", "2026-12-05T11:30:00-05:00"],
  ["ev-c", "tree-lighting-testville-ny", "Testville Tree Lighting", [["2026-12-02", "19:00", "21:00"]], true, "Wednesday, December 2, 2026, 7:00 to 9:00 pm", "2026-12-02T19:00:00-05:00", "2026-12-02T21:00:00-05:00"],
  ["ev-d", "morning-carols-testville-ny", "Morning Carols at Test Library", [["2026-12-02", "09:00", "10:00"]], true, "Wednesday, December 2, 2026, 9:00 to 10:00 am", "2026-12-02T09:00:00-05:00", "2026-12-02T10:00:00-05:00"],
  ["ev-e", "nutcracker-matinee-testville-ny", "Nutcracker Matinee at Test Theater", [["2026-12-06", "15:00", "17:00"]], false, "Sunday, December 6, 2026, 3:00 to 5:00 pm", "2026-12-06T15:00:00-05:00", "2026-12-06T17:00:00-05:00"],
];
const card = ([id, slug, name, d, free, when]) =>
  `<section class="rtt-pe-ride" id="${id}" data-cal="${esc(JSON.stringify({ n: name, l: "Test Venue, 1 Main St, Testville, NY", d }))}" data-xf-fl="${free ? "free" : ""}" data-xf-ty="Holiday event">` +
  `<div class="rtt-xh"><h3 id="${id}-h"><a class="rtt-evp-h" href="/christmas-events/${slug}" data-rtt-evp="${slug}">${name}</a></h3></div>` +
  `<ul class="rtt-xc" role="list"><li><span class="rtt-xc__sr">When: </span><span class="rtt-xc__v">${when}</span></li>` +
  `<li><span class="rtt-xc__sr">Where: </span><span class="rtt-xc__v">Test Venue, 1 Main St, Testville, NY</span></li>` +
  `<li><span class="rtt-xc__sr">Cost: </span><span class="rtt-xc__v">${free ? "Free" : "$25 per child"}</span></li></ul>` +
  `<p>${name} is a family event in Testville that the guide describes at length on the city page.</p></section>`;
const graph = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "BlogPosting", "@id": CANON + "#post", headline: "Christmas Events for Kids in Testville (2026)", url: CANON },
    ...CARDS.map(([id, slug, name, , free, , sd, ed]) => ({
      "@type": "Event", "@id": CANON + "#event-" + slug, name, description: `${name}: a holiday outing for families with young kids, with a few words only the event data has.`,
      startDate: sd, endDate: ed, eventStatus: "https://schema.org/EventScheduled", eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      location: { "@type": "Place", name: "Test Venue", address: { "@type": "PostalAddress", streetAddress: "1 Main St", addressLocality: "Testville", addressRegion: "NY", addressCountry: "US" } },
      url: SITE + "/christmas-events/" + slug, subjectOf: { "@id": CANON + "#post" }, ...(free ? { isAccessibleForFree: true } : {})
    }))
  ]
};
const site = { "@context": "https://schema.org", "@graph": [
  { "@type": "WebSite", "@id": SITE + "/#website", url: SITE + "/", name: "Rally Takes the Train" },
  { "@type": "Organization", "@id": SITE + "/#org", name: "Rally Takes the Train" },
  { "@type": "Person", "@id": SITE + "/#kelsey", name: "Kelsey Lizee Cecil" },
  { "@type": "Book", "@id": SITE + "/#book", name: "Rally Takes the Train" }
] };
const ORIGIN = `<!doctype html><html lang="en-US"><head><title>Testville Christmas Events for Kids 2026: 5 Events, 3 Free</title>
<meta name="description" content="Christmas events for kids in Testville for 2026: 3 free events and a tree lighting."/>
<link rel="canonical" href="${CANON}"/><meta property="og:title" content="Testville Christmas Events for Kids 2026"/><meta property="og:url" content="${CANON}"/>
<meta property="og:latitude" content="41.1"/><meta property="og:longitude" content="-73.9"/><meta property="og:image" content="http://images.example.com/testville.jpg"/>
<link rel="alternate" hreflang="en-us" href="${CANON}"/></head><body><header id="header">Site header</header>
<main id="page" class="container" role="main"><article><h1>Christmas Events for Kids in Testville (2026)</h1>
<p>Rally found 5 Christmas events for kids in Testville this year, from a tree lighting to breakfast with Santa.</p>
<div class="rtt-xf" id="find"></div>${CARDS.map(card).join("\n")}
<script type="application/ld+json">${JSON.stringify(graph)}</script></article></main>
<footer>Site footer</footer><script type="application/ld+json">${JSON.stringify(site)}</script></body></html>`;

const city = M.addMultiDates(ORIGIN, "2026-12-02");
const SV = { cities: { "/christmas-eve-services/testville-ny": [12, 8, {}, 20] }, guides: {} };
const wk = M.mdWeekendPage(city, BASE, SV);
assert.ok(city && wk, "both pages build");

const lds = (h) => [...h.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
const nodes = (h) => lds(h).flatMap((j) => j["@graph"] || [j]);
const tag = (h, re) => (h.match(re) || [])[1] || "";
const main = (h) => h.slice(h.indexOf('<main id="page"'), h.indexOf("</main>"));
const text = (h) => main(h).replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/gi, " ").replace(/\s+/g, " ").trim().toLowerCase();
let n = 0;
const test = (name, fn) => { fn(); n++; };

// Rule 1: its own page, for its own searches
test("own title, H1, description, canonical and sharing tags", () => {
  assert.notEqual(tag(wk, /<title>([^<]*)/), tag(city, /<title>([^<]*)/));
  assert.match(tag(wk, /<title>([^<]*)/), /Today &amp; This Weekend/);
  assert.match(tag(wk, /<h1[^>]*>([\s\S]*?)<\/h1>/), /Today and This Weekend/);
  assert.notEqual(tag(wk, /<meta name="description" content="([^"]*)"/), tag(city, /<meta name="description" content="([^"]*)"/));
  assert.equal(tag(wk, /<link rel="canonical" href="([^"]*)"/), WK);
  assert.equal(tag(wk, /<meta property="og:url" content="([^"]*)"/), WK);
  assert.ok(!/hreflang=/.test(wk.slice(0, wk.indexOf("<main"))), "no hreflang copied from the city page");
  assert.equal((main(wk).match(/<h1\b/g) || []).length, 1, "one H1");
});

// Rule 2: the city page is the season guide; its card is a teaser that sends people to the today page
test("city card is a teaser, not a second today page", () => {
  const sec = city.slice(city.indexOf("data-md-agenda") - 40, city.indexOf("</section>", city.indexOf("data-md-agenda")));
  assert.doesNotMatch(tag(sec, /<h2[^>]*>([\s\S]*?)<\/h2>/), /today|tomorrow|this weekend/i);
  assert.ok(sec.includes(BASE + "/this-weekend"), "the card links to the today page");
  assert.ok(!nodes(city).some((x) => x["@type"] === "ItemList" && /#(today|weekend)$/.test(x["@id"] || "")), "the dated lists live on the today page only");
});

// Rule 3: content the city page does not have
test("content of its own: quick answers, venue and cost on every row, little copied text", () => {
  assert.equal((wk.match(/class="rtt-wk__q"/g) || []).length, 3);
  const rows = main(wk).match(/<li class="[^"]*"[^>]*><a href="[^"]+" data-ag>[\s\S]*?<\/li>/g) || [];
  assert.ok(rows.length >= 5);
  for (const r of rows) assert.match(r, /rtt-wk__meta/, "venue or cost on each row");
  const sh = (t) => { const w = t.split(" "), s = new Set(); for (let i = 0; i + 8 <= w.length; i++) s.add(w.slice(i, i + 8).join(" ")); return s; };
  const a = sh(text(wk)), b = sh(text(city)); let both = 0; for (const x of a) if (b.has(x)) both++;
  const share = both / a.size;
  assert.ok(share < 0.35, `today page shares ${(share * 100).toFixed(0)}% of its 8-word runs with the city page (limit 35%)`);
});

// Rule 4: time-aware, so it never lists what has already finished
test("finished events leave Today", () => {
  const today = main(wk).slice(main(wk).indexOf('id="today"'), main(wk).indexOf('id="weekend"'));
  assert.ok(today.includes("Testville Tree Lighting"));
  assert.ok(!today.includes("Morning Carols"), "the 9 am event is over at 1 pm");
});

// Rule 5: structured data that is complete, valid and only describes what the page shows
test("structured data", () => {
  const all = nodes(wk), own = lds(wk).find((j) => (j["@graph"] || []).some((x) => x["@type"] === "CollectionPage"))["@graph"];
  const types = own.map((x) => x["@type"]);
  for (const t of ["CollectionPage", "BreadcrumbList", "ItemList", "FAQPage"]) assert.ok(types.includes(t), t);
  assert.ok(!JSON.stringify(own).match(/"VideoObject"|"BroadcastEvent"/), "no video markup of its own without a video on the page");
  assert.ok(!all.some((x) => x["@type"] === "BlogPosting" && x["@id"] === CANON + "#post" && x.articleBody), "the city page's article is not copied");
  const cp = own.find((x) => x["@type"] === "CollectionPage");
  for (const k of ["name", "description", "url", "datePublished", "dateModified", "isPartOf", "publisher", "author", "about", "contentLocation", "audience", "breadcrumb", "mainEntity", "hasPart", "relatedLink", "speakable", "primaryImageOfPage"]) assert.ok(cp[k] !== undefined, "CollectionPage." + k);
  assert.match(cp.dateModified, /^2026-12-02T13:00-05:00$/);
  assert.match(cp.primaryImageOfPage.url, /^https:/);
  // every reference resolves to a node on the page
  const ids = new Set(); const walk = (o) => { if (o && typeof o === "object") { if (o["@id"] && Object.keys(o).length > 1) ids.add(o["@id"]); Object.values(o).forEach(walk); } }; all.forEach(walk);
  const refs = []; const walk2 = (o) => { if (o && typeof o === "object") { if (o["@id"] && Object.keys(o).length === 1) refs.push(o["@id"]); Object.values(o).forEach(walk2); } }; walk2(own);
  assert.deepEqual([...new Set(refs.filter((r) => !ids.has(r)))], []);
  // lists match the page, and every Event is usable
  for (const l of own.filter((x) => x["@type"] === "ItemList")) {
    assert.equal(l.numberOfItems, l.itemListElement.length);
    l.itemListElement.forEach((li, i) => {
      assert.equal(li.position, i + 1);
      const e = li.item; if (!e) { assert.match(li.url, /^https:/); return; }
      for (const k of ["name", "startDate", "location", "url"]) assert.ok(e[k], `Event.${k} (${e.name})`);
      assert.match(e.url, /^https:\/\//);
      assert.ok(main(wk).includes(esc(e.name).replace(/&quot;/g, '"')) || main(wk).includes(e.name), "each listed Event is on the page");
    });
  }
  // the FAQ is the visible quick answers, word for word
  const faq = own.find((x) => x["@type"] === "FAQPage");
  for (const q of faq.mainEntity) { assert.ok(main(wk).includes(esc(q.name)), "question shown: " + q.name); assert.ok(main(wk).includes(esc(q.acceptedAnswer.text)), "answer shown"); }
});

// Rule 6: every Add to my plan button has the event data the planner needs
test("plan buttons", () => {
  const pd = JSON.parse(tag(wk, /<script type="application\/json" id="rtt-wk-plan"[^>]*>([\s\S]*?)<\/script>/));
  assert.equal(tag(wk, /id="rtt-wk-plan" data-city="([^"]*)"/), "testville-ny");
  const keys = [...wk.matchAll(/data-wk-plan="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(keys.length >= 5);
  for (const k of keys) { assert.ok(pd[k] && pd[k].n && Array.isArray(pd[k].d) && pd[k].d.length, "plan data for " + k); }
  assert.equal((wk.match(/See the details and price/g) || []).length, keys.length);
});

// Rule 9: the summary sounds like a person, not a database
test("summary voice", () => {
  const sum = tag(wk, /<p class="rtt-ag__sum"[^>]*>[\s\S]*?<\/time> ([\s\S]*?)<\/p>/).replace(/&#x27;/g, "'");
  assert.match(sum, /^You've (still )?got \d+ Christmas events to pick from in Testville today, and they're all free\./);
  assert.match(sum, /Next up is Testville Tree Lighting at 7[ \u00a0]pm\./);
  assert.match(sum, /Planning ahead\? This weekend has \d+ more/);
  assert.doesNotMatch(sum, /\(Saturday, December 5 and Sunday, December 6\):/, "no database-style parentheses");
  // search title and description lead with the broad phrase (Nov 30 2026)
  const desc = tag(wk, /<meta name="description" content="([^"]*)"/);
  assert.match(desc, /^Christmas events in Testville (?:today|tomorrow) and (?:this|next) weekend: \d+ on (?:today|tomorrow)/, desc);
  assert.ok(desc.length <= 160 && /kids, families and couples/.test(desc), desc);
  assert.match(tag(wk, /<title>([^<]*)<\/title>/), /^Christmas Events in Testville Today &amp; This Weekend \(2026\)$/);
});

// City page: a heading over a wall of pill links opens on demand (links stay in the page)
test("city page link groups collapse", () => {
  const pills = (n) => Array.from({ length: n }, (_, i) => `<a href="#ev-${i}">Event ${i}</a>`).join("");
  const src = `<h3>Where to see Santa in Testville</h3><p class="rb-n rb-c">${pills(6)}</p><h3>Free Christmas events in Testville</h3><p class="rb-n rb-c">${pills(9)}</p><h3>Short</h3><p class="rb-n rb-c">${pills(2)}</p>`;
  const out = M.mdCollapseLinks(src);
  assert.equal((out.match(/<details class="rtt-lx">/g) || []).length, 2, "two groups collapse, the short one stays open");
  assert.match(out, /<summary><h3>Where to see Santa in Testville<\/h3><span class="rtt-lx__n">6 places<\/span>/);
  assert.match(out, /<summary><h3>Free Christmas events in Testville<\/h3><span class="rtt-lx__n">9 events<\/span>/);
  assert.equal((out.match(/<a href="#ev-/g) || []).length, 17, "every link is still in the page");
  assert.ok(!/<details[^>]* open/.test(out), "closed by default");
});

// City page: no "Meet Rally" book box
test("city page has no Meet Rally box", () => {
  const withBox = ORIGIN.replace('<div class="rtt-xf" id="find"></div>', '<aside class="rtt-meet" aria-labelledby="rtt-meet-h"><p class="rtt-meet__k">Meet Rally</p><h2 class="rtt-meet__h" id="rtt-meet-h">The corgi behind this list</h2></aside><div class="rtt-xf" id="find"></div>');
  const out = M.addMultiDates(withBox, "2026-12-02");
  assert.ok(!/rtt-meet"|Meet Rally/.test(out), "the box is gone");
  assert.ok(out.includes('id="find"'), "the rest of the page is untouched");
});

// City page: the "promise" box is replaced by the smaller "confirmed" box
test("city page confirmed box", () => {
  const withVf = ORIGIN.replace('<div class="rtt-xf" id="find"></div>', '<aside class="rtt-vf" aria-labelledby="rtt-vf-h"><p class="rtt-vf__k">Rally&rsquo;s promise to parents</p><h2 class="rtt-vf__h" id="rtt-vf-h">Every Testville event has to earn its spot on this list</h2></aside><div class="rtt-xf" id="find"></div>');
  const out = M.addMultiDates(withVf, "2026-12-02");
  assert.ok(!/class="rtt-vf"/.test(out), "old box gone (and with it the script that rewrites it)");
  assert.match(out, /<h2 class="rtt-conf__h" id="rtt-conf-h">We check every Testville Christmas event we list<\/h2>/);
  // Dec 18 2026: only what we check for every event (no parking, restrooms or crowd claims)
  assert.match(out, /<details class="rtt-conf__x"><summary><span>What we check for every event<\/span><span class="rtt-conf__n">3<\/span><\/summary>/);
  assert.ok(!/Restrooms|Parking and public transit|crowd to expect|with confidence/.test(out), "no claims we don't check");
  assert.ok(!/<details class="rtt-conf__x" open/.test(out), "the checklist starts folded");
  assert.ok(out.includes('href="/christmas-events/organizer">Verify your listing</a> or <a href="/list-your-christmas-event">add it free</a>'));
});

// City page: the "Coming up" card sits right under the Top picks box
test("city card under Top picks", () => {
  const withTop = ORIGIN.replace('<div class="rtt-xf" id="find"></div>', '<nav id="rtt-big" aria-labelledby="rtt-big-h"><h2 id="rtt-big-h">Biggest Christmas events</h2><nav class="inner"><a href="#ev-a">A</a></nav><p>Top picks end</p></nav><div class="rtt-post__tldr">What Rally found</div><div class="rtt-xf" id="find"></div>');
  const out = M.addMultiDates(withTop, "2026-12-02");
  const nav = out.indexOf("<p>Top picks end</p></nav>") + "<p>Top picks end</p></nav>".length;
  assert.equal(out.indexOf("<section class=\"rtt-ag\""), nav, "card right after the Top picks box (nested nav handled)");
  assert.ok(out.indexOf('class="rtt-post__tldr"') > out.indexOf("data-md-agenda"));
  // no Top picks box: above the filters, as before
  assert.ok(M.addMultiDates(ORIGIN, "2026-12-02").indexOf("data-md-agenda") < M.addMultiDates(ORIGIN, "2026-12-02").indexOf('id="find"'));
});

// City page: "What Rally found" and the confirmed box are one box
test("city page found + confirmed box", () => {
  const tldr = '<div class="rtt-post__tldr"> <p class="rtt-post__tldr-k">What Rally found in Testville</p> <ul><li><strong>5 Christmas events for kids</strong> in Testville and nearby Elmtown</li><li><a href="#free-events"><strong>3 free events</strong></a>, including Testville Tree Lighting</li><li><strong>Meet Santa:</strong> 1 chance, at Breakfast with Santa (December 5)</li><li><strong>Season:</strong> October 28 to January 3</li><li>Every date checked on the host&rsquo;s own page or an official calendar on November 26, 2026</li></ul> </div>';
  const src = ORIGIN.replace('<div class="rtt-xf" id="find"></div>', '<aside class="rtt-vf" aria-labelledby="rtt-vf-h"><h2 class="rtt-vf__h" id="rtt-vf-h">Every Testville event has to earn its spot</h2></aside>' + tldr + '<div class="rtt-xf" id="find"></div>');
  const out = M.addMultiDates(src, "2026-12-02");
  assert.ok(!/class="rtt-vf"|class="rtt-post__tldr"/.test(out), "both old boxes are gone");
  assert.equal((out.match(/class="rtt-conf( |")/g) || []).length, 1, "one box");
  assert.match(out, /<h2 class="rtt-conf__h" id="rtt-conf-h">5 Christmas events in Testville, researched and confirmed<\/h2>/);
  assert.match(out, /<li><a href="#free-events"><strong>3 free events<\/strong><\/a>, including Testville Tree Lighting<\/li>/);
  assert.match(out, /<li><strong>Meet Santa:<\/strong>/); assert.match(out, /<li><strong>Season:<\/strong> October 28 to January 3<\/li>/);
  assert.match(out, /Last checked <time datetime="2026-11-26">November 26, 2026<\/time>\./);
  assert.match(out, /<span>What we check for every event<\/span>/);
  assert.match(out, /We check every event’s date, time, address, price and ages on the organizer’s own website\./);
  assert.ok(!/nearby Elmtown/.test(out), "simplified: the first bullet's detail is folded into the heading");
});

// City page: no email sign-up section (and so no "nice list" panel)
test("city page has no email sign-up section", () => {
  const box = '<section class="rtt-ul rtt-ul--open is-in" aria-labelledby="rtt-ulo-h" data-al-src="gate_panel"><div class="rtt-ul__lights"><i></i></div><section class="inner"><p>nested</p></section><h2 id="rtt-ulo-h">Rally\u2019s Christmas research</h2><form><input type="email"></form></section>';
  const out = M.addMultiDates(ORIGIN.replace('<div class="rtt-xf" id="find"></div>', box + '<p id="after-box">next</p><div class="rtt-xf" id="find"></div>'), "2026-12-02");
  assert.ok(!/rtt-ul--open|Rally\u2019s Christmas research|type="email"/.test(out), "the section and its form are gone");
  assert.ok(out.includes('<p id="after-box">next</p>'), "what follows it stays (nested sections handled)");
});

// City page: one sign-up at the end, a button on every card that jumps to it
test("event cards link to one email sign-up at the end", () => {
  const card = (id) => `<div class="rtt-alc" data-al-src="event_card" data-al-ev="${id}" data-al-name="X"><div class="rtt-alc__p"><h4><span>New events every week</span></h4><p>Rally researches...</p><form data-al novalidate><input type="email"><button type="submit">Get weekly updates</button></form><p class="rtt-alc__err" role="alert"></p><p class="rtt-alc__fine">Free.</p></div></div>`;
  const html = `<p>a</p>${card("e1")}<p>b</p>${card("e2")}<h2 id="faq">Questions</h2>`;
  const out = M.mdEmailButtons(html, "Testville");
  assert.equal((out.match(/<form data-al/g) || []).length, 1, "one form left");
  assert.equal((out.match(/class="rtt-alc-go" href="#weekly-emails"/g) || []).length, 2, "a button on each card");
  assert.ok(out.includes("Get weekly emails of the best Christmas events all season long"));
  assert.ok(out.indexOf('id="weekly-emails"') < out.indexOf('<h2 id="faq"') && out.indexOf('id="weekly-emails"') > out.indexOf("<p>b</p>"), "sign-up sits just above the questions");
  assert.ok(out.includes('data-al-src="page_end"') && out.includes("Testville Christmas events"));
  assert.equal(M.mdEmailButtons(`${card("e1")}<p>no faq</p>`, "T"), `${card("e1")}<p>no faq</p>`, "no questions section: cards untouched");
});

// Google Discover: large previews on every page, and the today page's own large lead image
test("discover: robots allow large previews, today page has its own 1200px image", () => {
  const a = M.mdRobots('<html><head><title>x</title><meta name="twitter:card" content="summary"/></head><body></body></html>');
  assert.ok(a.includes('<meta name="robots" content="max-image-preview:large, max-snippet:-1, max-video-preview:-1">') && a.includes("summary_large_image"));
  const b = M.mdRobots('<head><meta name="robots" content="noindex"></head>');
  assert.ok(/content="noindex, max-image-preview:large, max-snippet:-1, max-video-preview:-1"/.test(b), "merged, noindex kept");
  const c = '<head><meta name="robots" content="max-image-preview:large, max-video-preview:-1, max-snippet:-1"></head>';
  assert.equal(M.mdRobots(c), c, "already right: unchanged");
  assert.equal(M.mdRobots(M.mdRobots("<head></head>")).match(/name="robots"/g).length, 1, "never twice");
  assert.equal(M.mdWkImg(BASE), null, "cities without an image keep the city image");
  M.MD_WK_IMG.add(BASE);
  try {
    const page = M.mdWeekendPage(city, BASE, SV), u = `https://www.rallytakesthetrain.com/img/events/christmas-events-${BASE.split("/").pop()}-today-this-weekend-2026`, pu = `https://www.rallytakesthetrain.com${BASE}/this-weekend`;
    assert.ok(page.includes(`<meta property="og:image" content="${u}-16x9.jpg"`) && page.includes('<meta property="og:image:width" content="1200"') && page.includes('<meta property="og:image:height" content="675"'));
    const ld = JSON.parse(page.match(/<script type="application\/ld\+json" id="rtt-wk-ld">([\s\S]*?)<\/script>/)[1]), cp = ld["@graph"][0];
    assert.equal(cp.primaryImageOfPage["@id"], pu + "#image");
    assert.deepEqual(cp.image.map((x) => [x.url, x.width, x.height]), [[u + "-16x9.jpg", 1200, 675], [u + ".jpg", 1200, 800], [u + "-4x3.jpg", 1200, 900], [u + "-1x1.jpg", 1200, 1200]]);
  } finally { M.MD_WK_IMG.delete(BASE); }
  const sm2 = M.mdTodaySitemap("2026-12-01");
  assert.ok(sm2.includes("<image:loc>https://www.rallytakesthetrain.com/img/events/christmas-events-new-york-ny-today-this-weekend-2026-16x9.jpg</image:loc>"), "New York's today page lists its image in the sitemap");
  // Google rejects a file over 50,000 URLs: the Squarespace files never get a today page added, only fresh dates
  const full = `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url>\n    <loc>https://www.rallytakesthetrain.com/christmas-events/new-york-ny</loc>\n    <changefreq>weekly</changefreq>\n    <lastmod>2026-11-01</lastmod>\n  </url>\n  <url>\n    <loc>https://www.rallytakesthetrain.com/christmas-events/new-york-ny/this-weekend</loc>\n  </url>\n</urlset>`;
  const f2 = M.mdSitemap(full, "2026-12-01");
  assert.equal((f2.match(/<url>/g) || []).length, 1, "no today page in a Squarespace file");
  assert.ok(f2.includes("<changefreq>daily</changefreq>") && f2.includes("<lastmod>2026-12-01</lastmod>"));
  const ix = M.mdSitemap(`<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <sitemap>\n    <loc>https://www.rallytakesthetrain.com/sitemap0.xml</loc>\n  </sitemap>\n</sitemapindex>\n`, "2026-12-01");
  assert.ok(!ix.includes("sitemap-today-pages.xml"), "the index Google reads does not list the today-pages file (held out of Google, Dec 3 2026)");
  const withWk = `<sitemapindex>\n  <sitemap>\n    <loc>https://www.rallytakesthetrain.com/sitemap-today-pages.xml</loc>\n  </sitemap>\n</sitemapindex>\n`;
  assert.ok(!M.mdSitemap(withWk, "2026-12-01").includes("sitemap-today-pages.xml"), "an old listing comes out");
});

// City page opening: for kids, families and couples, what the guide is and how to use it
test("city page opening explains the guide and links to its parts", () => {
  const src = ORIGIN.replace(/data-xf-ty="Holiday event"/g, 'data-xf-ty="santa lights"').replace('<div class="rtt-xf" id="find"></div>', '<p class="rtt-post__lede">Looking for Christmas events for kids in Testville this year? See the <a href="/christmas-events/ny">New York Christmas events for kids guide</a>.</p><div class="rtt-xf" id="find"></div>');
  const page = M.addMultiDates(src, "2026-12-02");
  const lede = page.match(/<p class="rtt-post__lede">[\s\S]*?<\/p>/)[0], how = (page.match(/<section class="rtt-how"[\s\S]*?<\/section>/) || [""])[0];
  assert.ok(/Christmas events in Testville/.test(lede) && /for kids, for the whole family and for a night out together/.test(lede), "kids, families and couples");
  assert.ok(/organizer’s own website/.test(lede));
  assert.ok(how.includes(`href="${BASE}/this-weekend"`) && how.includes(">How to use this guide</h2>"), "steps with the today page");
  assert.ok(/<strong>(?:With kids|With the whole family|As a couple):<\/strong>/.test(how), "who it is for");
  // no services index: the services finder (a city services page may not exist); with one, the city's own page
  assert.ok(how.includes('href="/christmas-eve-services-near-me"') && !how.includes('href="/christmas-eve-services/'), "Christmas Eve services finder");
  const eve = BASE.replace("/christmas-events/", "/christmas-eve-services/");
  M.mdSetServices({ cities: { [eve]: [1] } });
  const how2 = (M.addMultiDates(src, "2026-12-02").match(/<section class="rtt-how"[\s\S]*?<\/section>/) || [""])[0];
  M.mdSetServices({ cities: {} });
  const how3 = (M.addMultiDates(src, "2026-12-02").match(/<section class="rtt-how"[\s\S]*?<\/section>/) || [""])[0];
  M.mdSetServices(null);
  assert.ok(how2.includes(`href="${eve}"`) && !how3.includes(`href="${eve}"`) && how3.includes("/christmas-eve-services-near-me"), "Christmas Eve services link only when the page exists");
  assert.equal((page.match(/class="rtt-post__lede"/g) || []).length, 1, "one opening");
  assert.ok(how.includes('href="/christmas-events/new-york"') && !how.includes('href="/christmas-events/ny"'), "state guide link goes to the state's own guide");
});

// Audience expansion: the city page is for kids, families and couples
test("city page title, description and headings speak to kids, families and couples", () => {
  const head = city.slice(0, city.indexOf("</head>"));
  assert.match(head, /<title>Testville Christmas Events 2026: \d+ for Kids, Families &amp; Couples<\/title>/);
  assert.match(head, /<meta name="description" content="\d+ confirmed Christmas events in Testville for 2026[^"]*for kids, families and couples\./);
  assert.match(city, /<h1>Christmas Events in Testville for Kids, Families and Couples \(2026\)<\/h1>/);
  assert.ok(!/Christmas Events for Kids 2026: 5 Events/.test(city), "old title gone, structured data included");
  assert.equal(M.mdCity(city), "Testville", "the today page still finds the city");
  for (const m of city.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) JSON.parse(m[1]);
});

// Couples questions in the city FAQ, from the page's own cards
test("couples questions in the FAQ and its structured data", () => {
  const page = M.addMultiDates(ORIGIN.replace(/data-xf-ty="Holiday event"/g, 'data-xf-ty="lights"').replace('<div class="rtt-xf" id="find"></div>', '<div class="rtt-xf" id="find"></div><h2 id="faq">Questions</h2><div class="rtt-post__faq"><details><summary>Old?</summary><p>Yes.</p></details></div>'), "2026-12-02");
  const qs = [...page.matchAll(/<details class="rtt-faq-cp"><summary>([^<]*)<\/summary>/g)].map((m) => m[1]);
  assert.ok(qs.some((q) => /romantic Christmas things to do in Testville/.test(q)), qs.join(" | "));
  assert.ok(page.indexOf('class="rtt-faq-cp"') < page.indexOf("<summary>Old?</summary>"), "asked first");
  const ql = M.mdCouplesFaq(page, BASE, "2026-12-02");
  assert.ok(ql && ql.every(([q, h, t]) => !/<a /.test(t) && /\(/.test(t)), "plain answers with dates for structured data");
});

// Journey rail (phones): once on the city page, its script parses, and the today page has none
test("city page journey rail", () => {
  const page = M.mdAddRail(city);
  assert.equal((page.match(/id="rtt-rail-js"/g) || []).length, 1);
  new Function(page.match(/<script id="rtt-rail-js">([\s\S]*?)<\/script>/)[1]);
  assert.equal(M.mdAddRail(page), page, "never twice");
  assert.equal(M.mdAddRail("<html><body><p>no events</p></body></html>"), "<html><body><p>no events</p></body></html>", "only pages with event cards");
  assert.ok(!M.mdWeekendPage(page, BASE, SV).includes("rtt-rail"), "not on the today page");
});

// QA: links to event cards that are not on the page go to the event page, or lose the dead link
test("dead #ev- anchors are fixed", () => {
  const page = M.addMultiDates(ORIGIN.replace('<div class="rtt-xf" id="find"></div>', '<div class="rtt-xf" id="find"></div><p>See the <a href="#ev-bronx-holiday-train-show">Holiday Train Show</a> and <a href="#ev-nowhere-x">Nowhere Fair</a>.</p>'), "2026-12-02");
  assert.ok(page.includes('<a href="/christmas-events/holiday-train-show-bronx-ny">Holiday Train Show</a>'));
  assert.ok(page.includes("and Nowhere Fair.") && !page.includes('href="#ev-nowhere-x"'));
});

// Each city page gets its own place in og:latitude/og:longitude (Squarespace stamps New York on every page)
test("city coordinates and https sharing image", () => {
  const head = (lat, lng, ld) => `<html><head><meta property="og:latitude" content="${lat}" /><meta property="og:longitude" content="${lng}" /><meta property="og:image" content="http://static1.squarespace.com/x.jpg" /></head><body>${ld}</body></html>`;
  const geo = (a, b) => `{"@type":"GeoCoordinates","latitude":${a},"longitude":${b}}`;
  const den = M.mdGeoHead(head("40.7207559", "-74.0007613", geo(39.74, -104.99) + geo(39.75, -105.0) + geo(40.0, -105.27)), "/christmas-events/denver-co");
  assert.ok(den.includes('og:latitude" content="39.7500"') && den.includes('og:longitude" content="-105.0000"'), "median of the events");
  assert.ok(den.includes('content="https://static1.squarespace.com/x.jpg"'));
  const none = M.mdGeoHead(head("40.7207559", "-74.0007613", ""), "/christmas-events/somewhere-xx");
  assert.ok(!/og:latitude|og:longitude/.test(none), "no events with a place: tags removed");
  const ny = head("40.7207559", "-74.0007613", geo(40.75, -73.98));
  assert.ok(M.mdGeoHead(ny, "/christmas-events/new-york-ny").includes('og:latitude" content="40.7207559"'), "New York keeps its own");
  assert.equal(M.mdGeoHead(M.mdGeoHead(den, "/christmas-events/denver-co"), "/christmas-events/denver-co"), den, "settles in one pass");
});

// No confirmation email is sent: the sign-up never says one was; the Ad-Free page offers "Back to <city>"
test("sign-up wording and the Ad-Free back button", () => {
  const S = `<html><head></head><body><h1>Christmas Events in Testville for Kids, Families and Couples (2026)</h1><script>(function(){if(window.__alInit)return;var S={"busy": "Sending", "wait_k": "Special delivery from the North Pole", "wait_h": "The elves are on it!", "wait_p": "A North Pole elf just sent a magic link to {e}. Tap \u201cConfirm my email\u201d and you're on the list for new Testville Christmas events.", "wait_s": "Can't find it? Peek in spam.", "fg_ok": "Filters unlocked! Check your inbox to confirm your email.", "cf_k": "Check your inbox", "cf_h": "One last step: confirm your email", "cf_p": "We sent a magic link to {e}.", "cf_s": "Look in spam."}})()</script><script>function toast(){if(fresh)go(true,350)}</script></body></html>`;
  const o = M.mdSignupCopy(S);
  assert.ok(!/elves|magic link|confirm your email|Check your inbox/.test(o), o);
  assert.ok(o.includes('"wait_h": "Thanks for signing up!"') && o.includes("Testville Christmas events we find") && o.includes('"wait_s": ""'));
  assert.ok(o.includes("if(fresh)go(false,0)"), "straight to the Ad-Free page, no confirm flag");
  assert.ok(o.includes('sessionStorage.setItem("rtt-back-name:"+location.pathname,"Testville")'));
  assert.equal(M.mdSignupCopy(o), o, "settles in one pass");
  const af = M.mdAdFree(`<body><script>okp.innerHTML=(/[?&]confirm=1\\b/.test(location.search)?'Almost done: we emailed you a link to confirm your alerts.':'You\u2019re subscribed to Rally\u2019s weekly Christmas alerts.')</script></body>`);
  assert.ok(!af.includes("Almost done") && af.includes("'You\u2019re subscribed to Rally\u2019s weekly Christmas alerts.'") && af.includes('id="rtt-af-backbtn"'));
  new Function(af.match(/<script id="rtt-af-backbtn">([\s\S]*?)<\/script>/)[1]);
});

// A way back from an event page to the city page or today page it was opened from
test("event pages: back to the city or to what's on today", () => {
  const page = M.mdAddRail(city), wkp = M.mdWeekendPage(page, BASE, SV);
  assert.ok(page.includes('<script id="rtt-ev-from">') && page.includes('var K="city",N="Testville"'));
  assert.equal((wkp.match(/<script id="rtt-ev-from">/g) || []).length, 1, "the today page notes its own clicks only");
  assert.ok(wkp.includes('var K="today",N="Testville"'));
  const EB = M.mdEvBackJs();
  new Function(EB.match(/<script id="rtt-ev-back">([\s\S]*?)<\/script>/)[1]);
  assert.ok(/Back to what(?:\u2019|\\u2019)s on in /.test(EB) && EB.includes(" Christmas events") && EB.includes("'See all events in '+name"));
});

// Links to an event on the city page open its event page (another page view), not a scroll to the card
test("event links go to event pages", () => {
  const card = (id, slug) => `<section class="rtt-pe-ride" id="${id}" data-xf-ty="santa"><h3>X</h3>${slug ? `<a href="/christmas-events/${slug}" data-rtt-evp="${slug}">See photos</a>` : ""}</section>`;
  const html = `<p class="rb-n rb-c"><a href="#ev-a">A</a> <a class="pill" href="#ev-b">B</a></p>${card("ev-a", "a-event-testville-ny")}${card("ev-b", "")}<script>var u='<a href="#ev-a">'</script>`;
  const o = M.mdCardLinks(html);
  assert.ok(o.includes('<a href="/christmas-events/a-event-testville-ny">A</a>'), "to the event page");
  assert.ok(o.includes('<a class="pill" href="#ev-b">B</a>'), "a card with no event page keeps its link");
  assert.ok(o.includes(`<script>var u='<a href="#ev-a">'</script>`), "scripts untouched");
  assert.equal(M.mdCardLinks(html + '<p><a href="#ev-gone">Gone Fair</a></p>').includes('<p>Gone Fair</p>'), true, "a link to a card that is not on the page loses the dead link");
});

// The intro leads with confirmed events: the count is the cards with the "Confirmed" badge
test("intro says confirmed", () => {
  const card = (id, c) => `<section class="rtt-pe-ride" id="${id}" data-xf-ty="santa"><h3>X</h3>${c ? '<span class="rb-k"><span aria-hidden="true">✓ </span>Confirmed</span>' : ""}</section>`;
  assert.equal(M.mdConfirmedCount(card("ev-a", 1) + card("ev-b", 0) + card("ev-c", 1)), 2);
  assert.equal(M.mdConfirmedCount(card("ev-a", 0)), 0);
});

// Rule 7: internal links at the foot, each city its own
test("more internal links", () => {
  const sec = main(wk).slice(main(wk).indexOf('class="rtt-wk__more"'));
  const hrefs = [...sec.matchAll(/<a href="([^"]+)" data-ag>/g)].map((m) => m[1]);
  assert.deepEqual(hrefs, ["/christmas-eve-services/testville-ny", "/blog/christmas-train-ride-new-york", "/best-christmas-gifts-for-kids", "/merry-christmas-in-different-languages"]);
  assert.match(sec, /Service times at 12 churches/);
  assert.match(sec, /More Christmas in Testville/);
  const cp = nodes(wk).find((x) => x["@type"] === "CollectionPage");
  for (const h of hrefs) assert.ok(cp.relatedLink.includes(SITE + h), "relatedLink " + h);
  // no services page for the city: no link to one
  const bare = M.mdMoreLinks(BASE, "Testville", { cities: {}, guides: {} }).map((l) => l.href);
  assert.ok(!bare.some((h) => h.startsWith("/christmas-eve-services/")));
  assert.deepEqual(M.mdMoreLinks("/christmas-events/noel-avec-les-enfants-paris", "Paris", null).map((l) => l.href), ["/best-christmas-gifts-for-kids", "/merry-christmas-in-different-languages"]);
});

// Rule 8: weather near the top, with what to wear for that day's events
test("weather", () => {
  // a made-up forecast in MET Norway's shape: hourly to Dec 4, then every 6 hours; Testville is UTC-05:00
  const ts = [], at = (iso, c, ms, sym, mm, span) => ts.push({ time: iso, data: { instant: { details: { air_temperature: c, wind_speed: ms } }, [span === 1 ? "next_1_hours" : "next_6_hours"]: { summary: { symbol_code: sym }, details: { precipitation_amount: mm } } } });
  for (let h = 18; h < 24 + 24 * 2; h++) { const d = new RealDate(Date.UTC(2026, 11, 2, h)); const loc = (h - 5 + 24) % 24; at(d.toISOString().replace(".000", ""), loc >= 10 && loc <= 15 ? 1 : -4, 9.5, "partlycloudy_day", 0, 1); }   // afternoons 1 °C, evenings -4 °C
  for (const [iso, c, sym, mm] of [["2026-12-05T06:00:00Z", 3, "cloudy", 0], ["2026-12-05T12:00:00Z", 5, "rain", 4], ["2026-12-05T18:00:00Z", 6, "rain", 5], ["2026-12-06T00:00:00Z", 2, "cloudy", 0], ["2026-12-06T06:00:00Z", -2, "cloudy", 0], ["2026-12-06T12:00:00Z", -1, "snow", 3], ["2026-12-06T18:00:00Z", 0, "snow", 2], ["2026-12-07T00:00:00Z", -3, "cloudy", 0]]) at(iso, c, 3, sym, mm, 6);
  const WX = { properties: { meta: { updated_at: "2026-12-02T17:30:00Z" }, timeseries: ts } };
  const page = M.mdWeekendPage(city, BASE, SV, WX), sec = (page.match(/<section class="rtt-wx"[\s\S]*?<\/section>/) || [])[0];
  assert.ok(sec, "weather section");
  const at0 = page.indexOf('class="rtt-wx"');
  assert.ok(at0 < page.indexOf('class="rtt-ag__cta"') && at0 < page.indexOf('id="today"'), "near the top, before the lists");
  const t = sec.replace(/<svg[\s\S]*?<\/svg>/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  assert.match(t, /Weather in Testville today and this weekend/);
  assert.match(t, /MET Norway/); assert.match(t, /in °F/); assert.match(t, /updated 12:30 pm/);
  const panels = t.split("What to wear");
  assert.equal(panels.length, 4, "today, Saturday, Sunday");
  assert.match(panels[1], /You .*(warmest coat|winter coat).* Kids .*(Snowsuit|Puffer)/, "a line for you and a line for the kids");
  assert.match(panels[1], /It'll be windy, so it'll feel more like/, "21 mph wind");
  assert.match(panels[1], /Heading to an evening event\? It drops to about/, "the 7 pm tree lighting");
  assert.match(panels[1], /Outdoors today: .*Testville Tree Lighting.*one layer warmer than you/, "the outdoor event by name");
  assert.equal((sec.match(/href="\/cutest-christmas-outfits-for-kids"/g) || []).length, 1, "outfits link once, on the first day");
  assert.match(panels[1].replace(/\s+/g, " "), /Kids .*See the cutest Christmas outfits for kids we recommend/);
  // shopping guides: the clothing words in the You lines link to them; today's card adds men's / women's tabs
  const shop = { coat: "/warm-christmas-coats-for-men-and-women", gloves: "/warm-christmas-gloves-for-men-and-women", hat: "/christmas-hats-for-men-women-and-couples" };
  for (const [w, h] of Object.entries(shop)) assert.match(sec, new RegExp(`<a class="rtt-wx__shop" href="${h}" data-ag>${w}</a>`), "keyword link " + w);
  for (const h of Object.values(shop)) for (const t of ["mens", "womens"]) assert.ok(sec.includes(`href="${h}#${t}"`), `tab link ${h}#${t}`);
  assert.ok(sec.includes('href="/christmas-hats-for-men-women-and-couples#couples"'));
  assert.equal((sec.match(/class="rtt-wx__look"/g) || []).length, 1, "Shop the look on the first day only");
  assert.match(panels[2], /Rain's likely/);
  assert.match(panels[3], /Snow's in the forecast/);
  // no forecast: no section, the page still builds
  assert.ok(!/class="rtt-wx"/.test(wk));
  // the plain-text copy has it too
  assert.match(M.mdWxText(WX, { offMin: -300, us: true, d0: "2026-12-02", first: "Today", days: ["2026-12-05", "2026-12-06"] }), /## Weather[\s\S]*Today, Wednesday, December 2: .*°F.*What to wear: For you: .* For the kids: /);
  // outside the US: Celsius
  assert.match(M.mdWxText(WX, { offMin: -300, us: false, d0: "2026-12-02", first: "Today", days: [] }), /°C/);
});

console.log(`${n} today-page tests passed`);

// Every event is confirmed: the season calendar rows and the link-list counts say so
{
  const h = '<head></head><span class="rtt-plan__name"><a href="#ev-a">A</a><small>Town &middot; Dec 1</small></span><details class="rtt-lx"><summary><h3>Santa</h3><span class="rtt-lx__n">3 places</span></summary></details>';
  const o = M.mdConfirmedMarks(h);
  if (!/Dec 1 &middot; <span class="rtt-ok">.*Confirmed<\/span><\/small>/.test(o) || !o.includes("3 places <span") || !o.includes('id="rtt-ok-css"')) throw new Error("confirmed marks");
  if (M.mdConfirmedMarks(o) !== o) throw new Error("confirmed marks run once");
  console.log("ok confirmed marks");
}

// The card's event-page button: personal headline, why-now line and badge (NYC)
{
  const card = (name, tag, fl, d) => `<section class="rtt-pe-ride" id="ev-x${name.length}" data-xf-fl="${fl}" data-cal="${JSON.stringify({ n: name, d }).replace(/"/g, "&quot;")}"><p class="rtt-pe-ride__op"><span class="rtt-pe-tag rtt-pe-tag--lic">${tag}</span></p><h3><a class="rtt-evp-h" href="/christmas-events/x">${name}</a></h3><a class="rtt-pe-ride__book" href="/christmas-events/x" data-rtt-evp="x"><span class="rtt-xb"><span>See photos, dates and full details</span><small>Hours</small></span></a></section>`;
  const h = "<head></head><body>" + card("Macy's Santaland at Herald Square", "Santa visit", "free", [["2026-11-28", "", "", "2026-12-24"]]) + card("The Rink at Rockefeller Center", "Holiday event", "", [["2026-12-05", "10:00", "", ""]]) + "</body>";
  const o = M.mdCardCta(h, "2026-11-30");
  if (!o.includes("Plan your visit with Santa") || !o.includes("Macy&#x27;s Santaland") && !o.includes("Macy's Santaland")) throw new Error("cta santa " + o.slice(0, 0));
  if (!/rtt-cta__b--today">On today</.test(o) || !o.includes("Plan your skate, then cocoa") || !o.includes("This weekend, Dec 5")) throw new Error("cta when");
  if (o.includes("See photos, dates and full details") || !o.includes('id="rtt-cta-js"') || M.mdCardCta(o, "2026-11-30") !== o) throw new Error("cta once");
  console.log("ok card cta");
}

// Every date on a card with an event page links to it (stubs, date rows, the date tile)
{
  const h = '<head></head><section class="rtt-pe-ride" id="ev-a"><div class="rtt-xh"><div class="rtt-xt" aria-hidden="true"><span class="rtt-xt__m">Dec</span><span class="rtt-xt__d">6</span></div><div><h3><a class="rtt-evp-h" href="/christmas-events/a-ny" data-rtt-evp="a-ny">A Fair</a></h3></div></div><ol class="rtt-md__stubs"><li class="rtt-md__s" data-d="2026-12-06"><span class="rtt-md__k">Sun</span><b>6</b><span>Dec</span></li></ol><ul class="rtt-md__rows"><li class="rtt-md__r" data-d="2026-12-06"><span class="rtt-md__rd">Sun, Dec 6</span></li></ul></section><section class="rtt-pe-ride" id="ev-b"><ol><li class="rtt-md__s" data-d="2026-12-07"><b>7</b></li></ol></section>';
  const o = M.mdDateLinks(h);
  if (!o.includes('<li class="rtt-md__s" data-d="2026-12-06"><a class="rtt-md__go" href="/christmas-events/a-ny"') || !o.includes('<span class="rtt-md__rd"><a class="rtt-md__dl" href="/christmas-events/a-ny">Sun, Dec 6</a></span>') || !o.includes('<a class="rtt-xt-go" href="/christmas-events/a-ny" tabindex="-1" aria-hidden="true"><div class="rtt-xt"')) throw new Error("date links");
  if (!o.includes('<li class="rtt-md__s" data-d="2026-12-07"><b>7</b></li>')) throw new Error("no event page, no link");
  if (M.mdDateLinks(o) !== o) throw new Error("date links once");
  console.log("ok date links");
}

// Switched-on city pages say they were updated today (they are rebuilt every day); datePublished stays
{
  const h = '<head><link rel="canonical" href="https://www.rallytakesthetrain.com/christmas-events/x-ny"/><meta itemprop="datePublished" content="2026-11-26T07:06:34-0800"/><meta itemprop="dateModified" content="2026-11-26T07:06:35-0800"/><script type="application/ld+json">{"url":"https://www.rallytakesthetrain.com/christmas-events/x-ny","datePublished":"2026-11-26T07:06:34-0800","dateModified":"2026-11-26T07:06:35-0800"}</script><script type="application/ld+json">{"@type":"Event","url":"https://www.rallytakesthetrain.com/christmas-events/other-ny","dateModified":"2026-11-01"}</script></head><p class="rtt-post__meta"><span>Updated <time datetime="2026-11-26T15:30:00-05:00">November 26, 2026</time></span></p>';
  const o = M.mdFreshDates(h, "2026-11-30", "2026-11-30T06:00-05:00");
  if (!o.includes('Updated <time datetime="2026-11-30T06:00-05:00">November 30, 2026</time>') || !o.includes('<meta itemprop="dateModified" content="2026-11-30T06:00-05:00"/>') || !o.includes('"datePublished":"2026-11-26T07:06:34-0800","dateModified":"2026-11-30T06:00-05:00"') || !o.includes('"dateModified":"2026-11-01"') || !o.includes('article:modified_time" content="2026-11-30T06:00-05:00"')) throw new Error("fresh dates");
  console.log("ok fresh dates");
}

// Dec 19 2026: the page's modified date is the post's real last edit (Squarespace's own meta), in the city's time,
// never the hour the page was built; the "min read" comes off the byline
{
  const h = '<head><link rel="canonical" href="https://www.rallytakesthetrain.com/illinois-events/chicago/best-christmas-activities"/><meta itemprop="dateModified" content="2026-12-18T23:56:00-0800"/></head><p class="rtt-post__meta"><span>Updated <time datetime="2026-12-03T15:00:00-08:00">December 3, 2026</time></span><span aria-hidden="true"> &middot; </span><span>91 min read</span></p>';
  const r = M.mdRealModified(h, "-06:00");
  if (!r || r.day !== "2026-12-19" || r.stamp !== "2026-12-19T01:56-06:00") throw new Error("real modified: " + JSON.stringify(r));
  const r2 = M.mdRealModified(h, "");
  if (!r2 || r2.day !== "2026-12-18" || r2.stamp !== "2026-12-18T23:56-08:00") throw new Error("real modified no off: " + JSON.stringify(r2));
  if (M.mdRealModified("<head></head>", "-06:00") !== null) throw new Error("real modified none");
  const o = M.mdFreshDates(h, r.day, r.stamp);
  if (!o.includes('<p class="rtt-post__meta"><span>Updated <time datetime="2026-12-19T01:56-06:00">December 19, 2026</time></span></p>') || /min read/.test(o)) throw new Error("byline: " + o.slice(o.indexOf("rtt-post__meta") - 10));
  const o2 = M.mdFreshDates('<p class="rtt-post__meta"><span>12 min read</span></p>', "2026-12-19", "2026-12-19T01:56-06:00");
  if (/min read/.test(o2) || !o2.includes("Updated")) throw new Error("byline with only the reading time: " + o2);
  console.log("ok real modified");
}

// A today page with events on is indexable; one with nothing on today or this weekend asks not to be indexed
{
  if (/<meta name="robots" content="noindex/.test(wk)) throw new Error("today page with events must stay indexable");
  const later = city.replace(/"d":\s*\[\[\s*"2026-1[12]-\d\d"/g, (m) => m.replace(/2026-1[12]-\d\d/, "2027-02-20"));
  const o = M.mdWeekendPage(later, BASE, SV);
  if (o && later !== city && /rtt-ag__n">/.test(o) === false && !/<meta name="robots" content="noindex, follow">/.test(o)) throw new Error("empty today page should be noindex");
  console.log("ok today noindex");
}

// Older pages: the coming-soon box goes, repeated card ids become unique, and "#free-events" always has a target
{
  const h = '<a href="#free-events">Jump</a><section class="rtt-pe-ride" id="ev-a" aria-labelledby="ev-a-h" data-xf-fl="weekend"><h3 id="ev-a-h">A</h3></section><section class="rtt-pe-ride" id="ev-a" aria-labelledby="ev-a-h" data-xf-fl="free"><h3 id="ev-a-h">A again</h3></section><div class="rtt-soon"> <style>.x{}</style> <section class="h"><h2>Already confirmed in X</h2><div class="ev" id="ev-a"><h3>A</h3></div></section></div>';
  const o = M.mdTidyCards(h);
  if (o.includes("Already confirmed")) throw new Error("coming-soon box stays");
  if (!o.includes('id="ev-a-2" aria-labelledby="ev-a-2-h"') || !o.includes('<h3 id="ev-a-2-h">A again') || o.includes("data-rtt-id2")) throw new Error("second card id");
  if (!o.includes('<span id="free-events"></span><section class="rtt-pe-ride" id="ev-a-2"')) throw new Error("free-events target");
  if (M.mdTidyCards(o) !== o) throw new Error("tidy once");
  console.log("ok tidy cards");
}

// Cities without a hand-written hook get one from their own upcoming cards: headline events first, one of each kind
{
  const card = (id, n, d, ty) => `<section class="rtt-pe-ride" id="ev-${id}" data-xf-ty="${ty}" data-xf-fl="" data-cal="${JSON.stringify({ n, d }).replace(/"/g, "&quot;")}"><h3><a class="rtt-evp-h" href="/christmas-events/${id}-xx" data-rtt-evp="${id}-xx">${n}</a></h3></section>`;
  const h = card("a", "Winter Lights at the Riverfront", [["2026-11-27", "", "", "2027-01-03"]], "lights") + card("b", "Storytime with Santa at the Library", [["2026-12-05"]], "santa story") + card("c", "The Nutcracker", [["2026-12-12"], ["2026-12-13"]], "show") + card("d", "Ballet Co: The Nutcracker", [["2026-12-19"]], "show") + card("e", "Holiday Tree Lighting", [["2026-12-04"]], "lights") + card("f", "Old Town Holiday Market", [["2026-12-05"], ["2026-12-06"]], "market") + card("g", "Gone Parade", [["2026-11-01"]], "parade");
  const o = M.mdAutoHook(h, "Testville", "2026-11-30");
  if (!o || !o.includes('<a href="/christmas-events/a-xx">Winter Lights at the Riverfront</a>') || !o.includes("Old Town Holiday Market") || !o.includes("The Nutcracker")) throw new Error("auto hook picks: " + o);
  if (o.includes("Ballet Co") || o.includes("Storytime") || o.includes("Gone Parade") || o.indexOf("Holiday Tree Lighting") < o.indexOf("Old Town")) throw new Error("auto hook skips: " + o);
  if (M.mdHookName("53rd Annual Lighted Boat Parade (Downtown) 2026!") !== "Lighted Boat Parade") throw new Error("hook name: " + M.mdHookName("53rd Annual Lighted Boat Parade (Downtown) 2026!"));
  console.log("ok auto hook");
}

// Link audit (Nov 30 2026): two-letter state links go to the state page; unknown codes and pages stay as they are
{
  const live = { states: { "/christmas-events/california": {}, "/christmas-events/new-jersey": {} } };
  const h = '<a href="/christmas-events/ca">California Christmas events</a> <a href="/christmas-events/nj#x">NJ</a> <a href="/christmas-events/zz">?</a> <a href="/christmas-events/or">Oregon</a> {"item": "https://www.rallytakesthetrain.com/christmas-events/ca"}';
  const o = M.mdStateLinks(h, live);
  if (!o.includes('href="/christmas-events/california"') || !o.includes('href="/christmas-events/new-jersey#x"') || !o.includes('"item": "https://www.rallytakesthetrain.com/christmas-events/california"')) throw new Error("state links: " + o);
  if (!o.includes('href="/christmas-events/zz"') || !o.includes('href="/christmas-events/or"')) throw new Error("state links kept: " + o);
  console.log("ok state links");
}

// share data: a broken D.ev (extra "}" or a nested entry) is rebuilt, and a card with no entry gets one
{
  const tail = ', "img": "x.png", "nets": "<li></li>"};var touch=1;';
  const card = (k, town, fl, d) => `<section class="rtt-pe-ride" id="ev-${k}" data-xf-fl="${fl}" data-xf-town="${town}" data-cal="{&quot;n&quot;:&quot;A&quot;,&quot;d&quot;:${JSON.stringify(d).replace(/"/g, "&quot;")}}"><button class="rtt-shc" data-sh-ev="${k}" data-sh-name="A"></button></section>`;
  const cards = card("a-one", "Plano", "free weekend", [["2026-12-05", "17:00", "", ""]]) + card("a-two", "Frisco", "weekend", [["2026-12-11", "", "", ""], ["2026-12-04", "", "", ""]]);
  const page = (d) => `<script>(function(){if(window.__shInit)return;window.__shInit=1;var S={},D=${d}${tail}})();</script>${cards}`;
  const read = (h) => { const i = h.indexOf(",D=") + 3; return JSON.parse(h.slice(i, h.indexOf("};var touch=") + 1)); };
  const early = M.mdShareData(page('{"ev": {"a-one": {"w": "is on Dec 5", "c": "Plano", "f": 1}}}'));
  const d1 = read(early);
  if (d1.img !== "x.png" || d1.ev["a-one"].w !== "is on Dec 5" || d1.ev["a-two"].w !== "starts Dec 4" || d1.ev["a-two"].c !== "Frisco" || d1.ev["a-two"].f !== 0) throw new Error("share data early: " + JSON.stringify(d1));
  const nested = read(M.mdShareData(page('{"ev": {"a-one": {"w": "is on Dec 5", "c": "Plano", "f": 1, "a-two": {"w": "starts Dec 4", "c": "Frisco", "f": 0}}}')));
  if (Object.keys(nested.ev).join() !== "a-one,a-two" || nested.ev["a-one"]["a-two"]) throw new Error("share data nested: " + JSON.stringify(nested));
  if (M.mdShareData(page('{"ev": {"a-one": {"w": "is on Dec 5", "c": "Plano", "f": 1}, "a-two": {"w": "starts Dec 4", "c": "Frisco", "f": 0}}')) !== null) throw new Error("share data: a good page changed");
  if (M.mdShareData(early) !== null) throw new Error("share data: not idempotent");
  console.log("ok share data");
}

// page counts: the share text, the tickets FAQ and other stated counts follow the cards the page shows
{
  const card = (k, fl, ty, d) => `<section class="rtt-pe-ride" id="ev-${k}" data-xf-fl="${fl}" data-xf-ty="${ty}" data-cal="{&quot;n&quot;:&quot;A&quot;,&quot;d&quot;:${JSON.stringify(d).replace(/"/g, "&quot;")}}"><p>For 9 of the 9 Christmas events for kids in Nowhere, yes: they sell tickets</p></section>`;
  const cards = card("a", "free", "santa", [["2026-12-05", "", "", ""]]) + card("b", "weekend", "lights", [["2026-12-20", "", "", "2027-01-03"]]) + card("c", "", "santa show", [["2026-12-12", "", "", ""]]);
  const sh = `<script>(function(){if(window.__shInit)return;window.__shInit=1;var S={"c_ev": "{e} {w}. There are 9 Christmas events for kids in St. Louis this year: {u}", "c_pg": "There are 9 Christmas events for kids this year{fr}: {u}", "fe": ", and it's free", "fr": ", and 5 of them are free"},D={"ev": {}, "img": "x"};var touch=1;})();</script>`;
  const faq = `<h1 class="entry-title">Christmas Events in St. Louis for Kids (2026)</h1><p>Rally confirmed 9 Christmas events for kids in St. Louis for 2026, 5 of them free.</p><p>All 9 Christmas events for kids in St. Louis confirmed for 2026 are free.</p><p>For most of the 9 Christmas events for kids in St. Louis, yes: 7 are ticketed or paid, and some free events ask you to reserve ahead.</p><p>Rally Takes the Train has confirmed 2 for 2026: the parade and the lights.</p><p>4 Christmas events in St. Louis this season include a visit with Santa.</p><p>Yes, 3 events run on Christmas Eve or later.</p><a href="#free-events">See all 5 free events</a>`;
  const o = M.mdShareCounts(sh + faq + cards);
  for (const want of ["There are 3 Christmas events for kids in St. Louis this year", "There are 3 Christmas events for kids this year{fr}", '"fr": ", and 1 of them is free"',
    "confirmed 3 Christmas events for kids in St. Louis for 2026, 1 of them free.", "1 of the 3 Christmas events for kids in St. Louis confirmed for 2026 is free.",
    "For 2 of the 3 Christmas events for kids in St. Louis, yes: they sell tickets, and some free", "has confirmed 3 for 2026, including the parade",
    "2 Christmas events in St. Louis this season include a visit with Santa", "Yes, 1 event runs on Christmas Eve or later", "See all 1 free event<", "For 9 of the 9 Christmas events for kids in Nowhere"])
    if (!o.includes(want)) throw new Error("page counts: missing " + want + "\n" + o);
  if (M.mdShareCounts(o) !== null) throw new Error("page counts: not idempotent");
  console.log("ok page counts");
}

// the leftover header of the older template (kicker, "Christmas with kids in <city>", intro paragraph) is dropped
{
  const h = '<div class="rtt-soon"> <p class="k">Christmas events and history</p> <h1>Christmas with kids in <em>Coral Gables</em></h1> <p>Coral Gables celebrates Christmas.</p> <div class="rtt-post" id="rtt-intro"><p>Guide</p></div></div>';
  const o = M.mdDropSoonHead(h);
  if (o !== '<div class="rtt-soon"><div class="rtt-post" id="rtt-intro"><p>Guide</p></div></div>') throw new Error("soon head: " + o);
  if (M.mdDropSoonHead(o) !== o) throw new Error("soon head twice");
  console.log("ok soon head");
}

// FAQ answers are written from the page's own cards; a repeated question goes, with its structured data
{
  const card = (id, name, ty, fl, d, town) => `<section class="rtt-pe-ride" id="ev-${id}" data-xf-ty="${ty}" data-xf-fl="${fl}" data-xf-town="${town}" data-cal="{&quot;n&quot;:&quot;${name}&quot;,&quot;u&quot;:&quot;https://www.host-${id}.org/x&quot;,&quot;d&quot;:${JSON.stringify(d).replace(/"/g, "&quot;")}}"><h3>${name}</h3><a class="rtt-evp-h" href="/christmas-events/${id}-xx">x</a></section>`;
  const cards = card("lights-walk", "Zoo Lights Walk", "lights", "free weekend", [["2026-12-01", "", "", "2026-12-31"]], "Testville")
    + card("santa-brunch", "Brunch with Santa", "santa", "", [["2026-12-12", "", "", ""]], "Testville")
    + card("santa-park", "Santa in the Park", "santa", "free", [["2026-12-05", "", "", ""]], "Nearby");
  const faq = (q, a) => `<details><summary>${q}</summary><p>${a}</p></details>`;
  const ld = (qs) => `<script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[${qs.map(([q, a]) => `{"@type":"Question","name":"${q}","acceptedAnswer":{"@type":"Answer","text":"${a}"}}`).join(",")}]}</script>`;
  const qs = [["Where can kids meet Santa in Testville?", "Five Christmas events include Santa."], ["Where can kids see Santa in Testville in 2026?", "Kids can see Santa at ."], ["Is anything on for kids in Testville on Christmas Eve or after Christmas?", "Yes, three events run."], ["Are there Christmas story times for kids in Testville?", "Yes. Library story times are usually free."]];
  const h = `<h1 class="entry-title">Christmas Events in Testville for Kids (2026)</h1>${ld(qs)}<div class="rtt-post__faq">${qs.map(([q, a]) => faq(q, a)).join("")}</div>${cards}`;
  const o = M.mdFaqLocal(h, "2026-11-30");
  if (!o.includes("2 Christmas events in Testville this season include a visit with Santa") || !o.includes('href="#ev-santa-brunch"') || !/meal/.test(o)) throw new Error("faq: santa\n" + o);
  if (o.includes("Kids can see Santa at .") || o.includes("in Testville in 2026?")) throw new Error("faq: the repeated Santa question stays");
  if (!o.includes("Yes, 1 event runs on Christmas Eve or later") || !o.includes("runs through Dec 31")) throw new Error("faq: eve\n" + o);
  if (o.includes("story times for kids in Testville")) throw new Error("faq: a story-time question with no story times stays");
  const j = JSON.parse(o.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  if (j.mainEntity.length !== 2 || !/include a visit with Santa/.test(j.mainEntity[0].acceptedAnswer.text) || /</.test(j.mainEntity[0].acceptedAnswer.text)) throw new Error("faq: structured data " + JSON.stringify(j));
  if (M.mdFaqLocal(o, "2026-11-30") !== null && M.mdFaqLocal(o, "2026-11-30") !== o) throw new Error("faq: not stable");
  console.log("ok faq local");
}

// wave 5 rule: a city with fewer than 4 events has no today page (route, sitemap, links)
{
  const no = [...M.mdTodaySitemap("2026-11-30").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (!M.mdHasWk("/christmas-events/new-york-ny") || M.mdHasWk("/christmas-events/arlington-tn")) throw new Error("mdHasWk");
  if (!no.some((u) => u.endsWith("/new-york-ny/this-weekend")) || no.some((u) => u.includes("/arlington-tn/"))) throw new Error("today sitemap keeps a city without a today page");
  console.log("ok no today page under 4 events");
}

// mobile perf layer (mdPerf): added once before </body>, script rewrites keep the code valid, decorative loops pause off screen and while scrolling
{
  const vm = await import("node:vm");
  const src = "<html><body><p>x</p><script>function scrollPct() { var h = document.documentElement.scrollHeight - innerHeight; return h; }\nfunction run(){\n  var L=lang(); if(!L) return; }</script></body></html>";
  const o = M.mdPerf(src);
  if ((o.match(/id="rtt-perf"/g) || []).length !== 1 || !o.includes('id="rtt-perf-js"') || o.indexOf("rtt-perf") > o.lastIndexOf("</body>")) throw new Error("perf: layer placement");
  if (M.mdPerf(o) !== o) throw new Error("perf: not idempotent");
  if (!o.includes("__rttSH") || !o.includes("__rttL")) throw new Error("perf: script rewrites missing");
  for (const m of o.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)) new vm.Script(m[1]);
  if (!/content-visibility:auto/.test(o) || !/prefers-reduced-motion/.test(o) || !/IntersectionObserver/.test(o) || !/CSSAnimation/.test(o)) throw new Error("perf: rules missing");
  if (/@keyframes rttWave[^}]*height/.test(o)) throw new Error("perf: the wave still animates height");
  // phone layout layer: the rail is not covered by the Live App strip, the event dock waits for an upward scroll, and the sign-up pop-up takes its city from the event
  if (!o.includes('classList.toggle("rtt-up"') || !o.includes("html:not(.rtt-up) .rtt-evback.rtt-evback--dock.is-on")) throw new Error("perf: phone layout rules missing");
  const pop = "function pageInfo() { var slug = 'x'; var s = slug.replace(/-duplicate.*$/, ''), citySlug, region = ''; return s; }";
  const fixed = M.mdPerfFix(pop); if (fixed === pop || !fixed.includes("a.rtt-evback")) throw new Error("perf: sign-up city fix missing"); new vm.Script(fixed);
  console.log("ok mobile perf layer");
}

// side-rail ad note (mdAdNoteFix): all four edits or none, idempotent, and the footer script still compiles
{
  const vm = await import("node:vm");
  const fs = await import("node:fs");
  const f = "/tmp/mob/ev.html";
  if (fs.existsSync(f)) {
    const h = fs.readFileSync(f, "utf8"), o = M.mdAdNoteFix(h);
    if (o === h || M.mdAdNoteFix(o) !== o || !o.includes("first='',blocked=true;")) throw new Error("ad note: not applied once");
    const i = o.indexOf("RTT auto ad note v6"), s = o.indexOf(">", o.indexOf("<script", i)) + 1;
    new vm.Script(o.slice(s, o.indexOf("</script>", s)));
  }
  const part = "x 'rtt-aan-fx--rail' nothing else";
  if (M.mdAdNoteFix(part) !== part) throw new Error("ad note: a partial match must leave the page alone");
  console.log("ok side-rail ad note");
}

// top bar (mdTopBar): the Live App strip replaces the Cyber Week banners on pages that carry the strip; added once, in the head
{
  const pg = "<html><head><title>t</title></head><body><style>.rtl-ms{display:none}</style></body></html>";
  const o = M.mdTopBar(pg);
  if (o === pg || M.mdTopBar(o) !== o || o.indexOf('id="rtt-top"') > o.indexOf("</head>") || !o.includes("#rtt-cy,.rh-bar--bf{display:none!important}")) throw new Error("top bar");
  const none = "<html><head></head><body>no strip here</body></html>";
  if (M.mdTopBar(none) !== none) throw new Error("top bar: a page without the strip must be left alone");
  console.log("ok top bar");
}

// Cyber Week bar off (mdCyberOff): the cyber.js tag is removed, other scripts stay
{
  const pg = '<body><script src="https://x/a.js"></script><script src="https://rally-cyber.billowing-wave-c5de.workers.dev/cyber.js" async type="03b9-text/javascript"></script><p>hi</p></body>';
  const o = M.mdCyberOff(pg);
  if (o !== '<body><script src="https://x/a.js"></script><p>hi</p></body>' || M.mdCyberOff(o) !== o) throw new Error("cyber off");
  console.log("ok cyber bar off");
}

// wave 6: a small city (one or two events) opens on its own events with their dates, never the stock line
{
  const card = (id, n, d, slug) => `<section class="rtt-pe-ride" id="ev-${id}" data-cal="${JSON.stringify({ n, d: [[d, "", "", ""]] }).replace(/"/g, "&quot;")}" data-xf-ty="santa"><a href="/christmas-events/${slug}" data-rtt-evp="${slug}">${n}</a></section>`;
  const one = card("a", "Santa at the Library", "2026-12-12", "santa-at-the-library-smallville-ks");
  const h = M.mdSmallHook(one, "Smallville", "2026-11-30");
  if (!h || !h.includes("Santa at the Library</a> (December 12)") || /more to do than one December/.test(h)) throw new Error("small hook: one event " + h);
  const two = one + card("b", "Cookie Decorating", "2026-12-05", "cookie-decorating-smallville-ks");
  const h2 = M.mdSmallHook(two, "Smallville", "2026-11-30");
  if (!h2 || !h2.includes(" and ") || !h2.includes("(December 5)")) throw new Error("small hook: two events " + h2);
  if (M.mdSmallHook(one, "Smallville", "2026-12-20") !== null) throw new Error("small hook: past events are not named");
  console.log("ok small-city hook");
}

// France (Dec 1 2026): the city format in French
{
  if (!M.mdIsFr("", "/christmas-events/noel-avec-les-enfants-paris") || M.mdIsFr("", "/christmas-events/christmas-in-paris-with-kids")) throw new Error("fr: page language");
  M.mdWithLang(true, () => {
    if (M.mdLong("2026-12-01") !== "mardi 1er décembre 2026") throw new Error("fr: long date " + M.mdLong("2026-12-01"));
    if (M.mdShort("2026-12-24") !== "24 déc." || M.mdDay("2026-12-05") !== "sam. 5 déc.") throw new Error("fr: short dates");
    if (M.frTime("14:30") !== "14 h 30" || M.frTime("09:00") !== "9 h") throw new Error("fr: times");
    const w = M.mdCtaWhen({ d: [["2026-12-02", "", "", ""]] }, "2026-12-01");
    if (!w || w.b !== "Demain" || w.t !== "Demain, 2 déc.") throw new Error("fr: cta when " + JSON.stringify(w));
    if (M.mdCtaShort("Le calendrier à histoires") === "Le calendrier") throw new Error("fr: a name is never cut at « à »");
  });
  if (M.mdLong("2026-12-01") !== "Tuesday, December 1, 2026") throw new Error("fr: the language goes back after the render");
  if (M.frA("Le Havre") !== "au Havre" || M.frA("Paris") !== "à Paris" || M.frDe("Angers") !== "d’Angers" || M.frDe("Le Mans") !== "du Mans" || M.frDe("Haguenau") !== "de Haguenau") throw new Error("fr: prepositions");
  const s = M.mdSumTextFr({ tom: false, city: "Paris", at: "à Paris", n0: 54, fr0: 11, fin: 0, next: null, incl: ["A", "B"], label: "This weekend", wn: 79, wfr: 19 });
  if (s !== "54 sorties de Noël au programme aujourd’hui à Paris, dont 11 gratuites. À voir aussi aujourd’hui\u00a0: A et B. Ce week-end\u00a0: 79 sorties, dont 19 gratuites.") throw new Error("fr: summary " + s);
  // the page scripts: every English word swapped
  const FS = M.mdFrScripts();
  for (const [k, js] of [["md", FS.md], ["wk", FS.wk], ["rail", FS.rail]]) for (const w of ["Happening now", "Open today", "Last date", "Watch live", "Add to my plan", "Updated ", "Nothing on our list", "See everything on"]) if (js.includes(w)) throw new Error(`fr: ${k} script still says "${w}"`);
  if (!FS.md.includes("function mdSumTextFr(")) throw new Error("fr: summary in the page");
  // the today pages of a translated pair point at each other
  const links = '<link rel="alternate" hreflang="en-FR" href="https://www.rallytakesthetrain.com/christmas-events/christmas-in-paris-with-kids"><link rel="alternate" hreflang="fr-FR" href="https://www.rallytakesthetrain.com/christmas-events/noel-avec-les-enfants-paris"><link rel="alternate" hreflang="x-default" href="https://www.rallytakesthetrain.com/christmas-events/christmas-in-paris-with-kids">';
  const hl = M.mdWkHreflang(links, "/christmas-events/noel-avec-les-enfants-paris");
  if ((hl.match(/\/this-weekend"/g) || []).length !== 3) throw new Error("fr: today page hreflang " + hl);
  if (M.mdWkHreflang(links.replace(/christmas-in-paris-with-kids/g, "christmas-in-nowhere-with-kids"), "/christmas-events/noel-avec-les-enfants-paris") !== "") throw new Error("fr: no hreflang without a pair");
  console.log("ok France in French");
}

// France publish date (Dec 1 2026): the page's own datePublished, never the book's
{
  const h = '<link rel="canonical" href="https://www.rallytakesthetrain.com/christmas-events/noel-avec-les-enfants-paris"/><meta itemprop="datePublished" content="2026-11-18T23:36:04-0800"/><script type="application/ld+json">{"@graph":[{"@type":"BlogPosting","url":"https://www.rallytakesthetrain.com/christmas-events/noel-avec-les-enfants-paris","datePublished":"2026-11-19T07:45:00.000Z"},{"@type":"Book","isbn":"1","datePublished":"2022-11-05"}]}</script>';
  const o = M.mdPubDate(h, "/christmas-events/noel-avec-les-enfants-paris");
  if ((o.match(/2026-11-30T19:00:00Z/g) || []).length !== 2 || !o.includes('"2022-11-05"')) throw new Error("pub date " + o);
  if (M.mdPubDate(h, "/christmas-events/denver-co") !== h) throw new Error("pub date: other pages untouched");
  console.log("ok France publish date");
}

// France: every number a page states is its own count (the one saved to the database); finished events leave the highlights
{
  const card = (id, slug, d, free) => `<section class="rtt-pe-ride" id="${id}" data-xf-ty="market"${free ? ' data-xf-fl="free"' : ""} data-cal="{&quot;n&quot;:&quot;${slug}&quot;,&quot;d&quot;:[[&quot;${d}&quot;]]}"><a class="rtt-evp-h" data-rtt-evp="${slug}" href="/christmas-events/${slug}">${slug}</a></section>`;
  const h = '<p class="rtt-fp__jump" data-ke-skip><a href="#free-events">Gratuit <b>1</b></a><a href="#paid-events">Payant ou tarif à vérifier <b>1</b></a></p>'
    + '<nav id="rtt-big"><ul><li><a href="/christmas-events/a">A</a></li><li><a href="/christmas-events/old">Old</a></li></ul><dl><dd>En tête de notre sélection : A, old et b.</dd><dd>Oui. Cette page en recense 30 sur 85. <a href="#free-events">Voir les activités gratuites (30)</a>.</dd></dl></nav>'
    + card("ev-a", "a", "2026-12-12", true) + card("ev-b", "b", "2026-12-13", false) + card("ev-old", "old", "2026-11-22", true) + "<p>Oui. 4 des 12 activités sont gratuites (dates encore provisoires).</p>";
  const o = M.mdFrTrust(h, "2026-12-01");
  for (const want of ["en recense 2 sur 3", "Toutes les activités gratuites de la saison (2)", "2 des 3 activités sont gratuites", ">Gratuites à venir <", ">Payantes à venir <", "En tête de notre sélection : A et b."]) if (!o.includes(want)) throw new Error("fr trust: " + want + "\n" + o);
  // Dec 1 2026: weekday rules, the "soon" pages, no article dropped before a name
  if (JSON.stringify(M.mdWeekdays("Les mercredis, samedis et dimanches, du 28 novembre au 23 décembre 2026")) !== "[0,3,6]") throw new Error("weekdays wed/sat/sun");
  if (M.mdWeekdays("Tous les jours de 10 h à 19 h, nocturne le samedi") !== null || M.mdWeekdays("samedi 5 décembre à 15 h") !== null) throw new Error("weekdays: every day / a date");
  if (JSON.stringify(M.mdWeekdays("du mercredi au dimanche")) !== "[0,3,4,5,6]") throw new Error("weekdays range");
  { const soon = '<html lang="en-US"><head><meta name="description" content="Les sorties de Noël pour enfants à Troyes arrivent fin novembre. Recevez l’alerte."></head><body><a href="/christmas-events/category/x" class="blog-item-category">Christmas Events for Kids</a><div class="rtt-soon"><p class="k">Rally prépare la saison</p><h2 class="t">Noël avec les enfants à <em>Troyes</em></h2><div class="box"><h2>Les sorties de Noël 2026 arrivent fin novembre</h2></div></div></body></html>';
    const o2 = M.mdFrSoon(soon, "2026-12-01");
    for (const want of ['lang="fr-FR"', "Que faire à Noël à Troyes avec les enfants ? Recevez", ">Noël avec les enfants</a>", "nous vérifions encore les dates"]) if (!o2.includes(want)) throw new Error("fr soon: " + want + "\n" + o2);
    if (/arrivent fin novembre|Rally prépare/.test(o2)) throw new Error("fr soon: stale"); }
  if (/href="\/christmas-events\/old">Old<\/a><\/li>/.test(o) || o.includes("provisoire")) throw new Error("fr trust: finished event or provisional dates left");
  console.log("ok France counts and highlights");
}
