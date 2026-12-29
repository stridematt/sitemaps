// Dec 8 2026 (Matt): event pages move under their city guide (/new-york-events/new-york-city/best-christmas-activities/<event>),
// and the Worker adds Wollman Rink (booked on Viator) to the NYC guide with its own page. Run: node test/evmove.test.mjs
import assert from "node:assert/strict";
import W, { foldPage } from "../src/index.js";
import { GONE } from "../src/season-gone.js";
GONE.on = false;   // Dec 29 2026: the moved pages answer 410 for the season; these tests check the move code for next season
import { evMoveLinks, evMoveRoute, EV_TO, EV_FROM, EV_INTERNAL } from "../src/evmove.js";
import { EXTRA_EVENTS, extraCards, extraUrl } from "../src/extra-events.js";
import { extraPageParts, extraMarkdown } from "../src/extra-page.js";
let n = 0;
const t = async (name, fn) => { await fn(); n++; console.log("ok  ", name); };
const SITE = "https://www.rallytakesthetrain.com", G = "/new-york-events/new-york-city/best-christmas-activities";
const OLD = "/christmas-events/holiday-train-show-bronx-ny", NEW = G + "/holiday-train-show-at-the-new-york-botanical-garden";
const VIATOR = "https://www.viator.com/tours/New-York-City/Central-Park-Ice-Skating-Ticket-at-Wollman-Rink-NYC/d687-5603772P1?pid=P00336553&mcid=42383&medium=link";

await t("the NYC map: every new address sits under the guide, words joined by dashes, one old page each", async () => {
  assert.ok(EV_TO.size >= 50);
  assert.equal(EV_TO.get(OLD), NEW);
  for (const [o, nw] of EV_TO) {
    assert.match(o, /^\/christmas-events\/[a-z0-9-]+$/);
    assert.ok(nw.startsWith(G + "/"), nw);
    assert.match(nw.slice(G.length + 1), /^[a-z0-9]+(?:-[a-z0-9]+)*$/, nw);
    assert.notEqual(nw, G + "/this-weekend");
  }
  assert.equal(EV_FROM.size, EV_TO.size, "no two old pages share a new address");
  assert.ok(![...EV_TO.keys()].some((k) => k.includes("christmas-train-rides")), "train rides stay where they are");
});
await t("links: relative, absolute, with anchors and encoded in share links; images and other pages untouched", async () => {
  const h = `<a href="${OLD}">a</a><a href="${SITE}${OLD}#dates">b</a><a href="${OLD}?x=1">c</a><img src="/img/events/holiday-train-show-bronx-ny-christmas-1x1.jpg">`
    + `<a href="/christmas-events/holiday-train-show-bronx-ny-extra">d</a><a href="/christmas-events/other-ny">e</a>`
    + `<a href="https://calendar.example/?details=x+https%3A%2F%2Fwww.rallytakesthetrain.com%2Fchristmas-events%2Fholiday-train-show-bronx-ny&amp;l=1">f</a>`
    + `<script type="application/ld+json">{"url":"${SITE}${OLD}","@id":"${SITE}${OLD}#event"}</script>`;
  const o = evMoveLinks(h);
  assert.ok(o.includes(`href="${NEW}"`) && o.includes(`href="${SITE}${NEW}#dates"`) && o.includes(`href="${NEW}?x=1"`));
  assert.ok(o.includes(`"url":"${SITE}${NEW}"`) && o.includes(`"@id":"${SITE}${NEW}#event"`));
  assert.ok(o.includes(encodeURIComponent(NEW) + "&amp;l=1"), "encoded share link");
  assert.ok(o.includes("/img/events/holiday-train-show-bronx-ny-christmas-1x1.jpg"), "image paths keep the old slug");
  assert.ok(o.includes("/christmas-events/holiday-train-show-bronx-ny-extra") && o.includes("/christmas-events/other-ny"));
});
await t("routes: the new address is served from the old page; the old address answers 301 except to the Worker itself", async () => {
  assert.deepEqual(evMoveRoute(NEW, new Headers()), { from: OLD, to: NEW });
  assert.deepEqual(evMoveRoute(NEW + "/", new Headers()), { from: OLD, to: NEW });
  assert.deepEqual(evMoveRoute(OLD, new Headers()), { redirect: NEW });
  assert.equal(evMoveRoute(OLD, new Headers({ [EV_INTERNAL]: "1" })), null);
  assert.equal(evMoveRoute("/christmas-events/other-ny", new Headers()), null);
  const r = await W.fetch(new Request(SITE + OLD + "?utm_source=x"), {}, { waitUntil() {} });
  assert.equal(r.status, 301);
  assert.equal(r.headers.get("location"), SITE + NEW + "?utm_source=x");
});
await t("the new address answers 200 with the event page, every self reference on the new address", async () => {
  const realFetch = globalThis.fetch, seen = [];
  globalThis.caches = globalThis.caches || { default: { match: async () => undefined, put: async () => {} } };
  const page = `<!doctype html><html lang="en-US"><head><base href="${SITE}${OLD}"><title>Holiday Train Show 2026 | NYC</title><link rel="canonical" href="${SITE}${OLD}"><meta property="og:url" content="${SITE}${OLD}">`
    + `<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":"${SITE}${OLD}","url":"${SITE}${OLD}"},{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":3,"name":"New York City","item":"${SITE}${G}"},{"@type":"ListItem","position":4,"name":"Holiday Train Show","item":"${SITE}${OLD}"}]}]}</script>`
    + `<script>if(/^\\/christmas-events\\//.test(location.pathname)){window.isEv=1}</script></head><body><main id="page"><article class="rvx" id="rvx"><h1>Holiday Train Show</h1><a href="${OLD}#faq">faq</a></article></main></body></html>`;
  globalThis.fetch = async (req) => { const u = new URL(typeof req === "string" ? req : req.url); seen.push(u.pathname + "|" + ((req.headers && req.headers.get && req.headers.get(EV_INTERNAL)) || "")); return u.pathname === OLD ? new Response(page, { headers: { "content-type": "text/html; charset=utf-8" } }) : new Response("nf", { status: 404, headers: { "content-type": "text/html" } }); };
  try {
    const r = await W.fetch(new Request(SITE + NEW), {}, { waitUntil() {} });
    const h = await r.text();
    assert.equal(r.status, 200, h.slice(0, 200));
    assert.ok(seen.some((x) => x.startsWith(OLD + "|")), "asked Squarespace for the old page: " + seen.join(","));
    assert.ok(h.includes(`<link rel="canonical" href="${SITE}${NEW}">`) && h.includes(`<meta property="og:url" content="${SITE}${NEW}">`));
    assert.ok(h.includes(`"url":"${SITE}${NEW}"`) && h.includes(`"item":"${SITE}${NEW}"`) && h.includes(`<base href="${SITE}${NEW}">`));
    const h2 = h.replace(/window\.__rttOld=[^;]*;/, "");
    assert.ok(!h2.includes(OLD + '"') && !h2.includes(OLD + "#"), "no reference to the old address is left (only the script alias)");
    assert.ok(h.includes("window.__rttOld") && h.includes(".test(window.__rttP())"), "address tests in scripts still see the old address");
  } finally { globalThis.fetch = realFetch; }
});

const E = EXTRA_EVENTS[0];
const rink = `<section class="rtt-pe-ride" id="ev-new-york-the-rink-at-rockefeller-center-ice-skating" data-cal="{&quot;n&quot;:&quot;Rink&quot;,&quot;d&quot;:[[&quot;2026-11-27&quot;,&quot;&quot;,&quot;&quot;,&quot;2027-01-03&quot;]]}"><h3><a class="rtt-evp-h" href="/christmas-events/the-rink-at-rockefeller-center-ice-skating-new-york-ny">Rink</a></h3><section class="inner"></section></section>`;
const guide = `<html><head><title>NYC</title><script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"Event","name":"Rink"}]}</script></head><body><main id="page">${rink}<section class="rtt-pe-ride" id="ev-b" data-cal="{}"></section></main></body></html>`;
await t("Wollman Rink: a card on the NYC guide right after the Rockefeller rink, with the Viator link exactly as given", async () => {
  const o = extraCards(guide, "/christmas-events/new-york-ny");
  const at = o.indexOf(`id="${E.id}"`), rk = o.indexOf('id="ev-new-york-the-rink-at-rockefeller-center-ice-skating"'), b = o.indexOf('id="ev-b"');
  assert.ok(rk < at && at < b, "after the Rockefeller rink card (and its nested section), before the next card");
  assert.ok(o.includes(`href="${VIATOR.replace(/&/g, "&amp;")}" target="_blank" rel="sponsored nofollow noopener" data-partner="viator"`));
  assert.ok(o.includes(`href="${SITE}${G}/wollman-rink-ice-skating-in-central-park"`), "the card's name links its own page");
  const ld = JSON.parse(o.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]), ev = ld["@graph"].find((x) => x.alternateName === E.name);
  assert.ok(ev && ev.startDate === "2026-10-28" && ev.endDate === "2027-03-16" && ev.offers.url === VIATOR && ev.offers.lowPrice === "28" && ev.offers.highPrice === "40");
  assert.ok(o.includes('id="rtt-vt-css"'));
  assert.equal(extraCards(o, G), o, "added once");
  assert.equal(extraCards(guide, "/california-events/los-angeles/best-christmas-activities"), guide, "only on its own guide");
  const txt = o.slice(at, b).replace(/<[^>]+>/g, " ");
  assert.ok(!/[–—!]/.test(txt) && !/magical/i.test(txt), "voice");
});
await t("Wollman Rink page: at the new address, one H1, held out of Google until reviewed, in the site's voice", async () => {
  const P = extraPageParts(E);
  assert.equal(P.url, SITE + G + "/wollman-rink-ice-skating-in-central-park");
  assert.equal(extraUrl(E), G + "/wollman-rink-ice-skating-in-central-park");
  assert.ok(P.title.length <= 60 && P.desc.length <= 160, P.title + " | " + P.desc);
  assert.equal((P.body.match(/<h1\b/g) || []).length, 1);
  const h1 = P.body.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1].replace(/<[^>]+>/g, "");
  assert.equal(h1, "Ice Skating at Wollman Rink in Central Park: Our Date Night Guide");
  const txt = (P.title + P.desc + P.body.replace(/<style[\s\S]*?<\/style>/g, "").replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " "));
  assert.ok(!/[–—!]/.test(txt) && !/magical/i.test(txt), "voice");
  assert.equal(E.index, false);
  // every heading has an id target and every jump link lands on one
  for (const m of P.body.matchAll(/<a href="#([a-z-]+)"/g)) assert.ok(P.body.includes(`id="${m[1]}"`), "jump target " + m[1]);
});
await t("Wollman Rink page: Kelsey and Matt's own night first, their advice as steps, and how it was checked (E-E-A-T)", async () => {
  const P = extraPageParts(E), b = P.body;
  assert.ok(b.includes('By <a href="/our-story">Kelsey and Matt Cecil</a>, who skated here themselves.'));
  for (const w of ["Our night at Wollman Rink", "just the two of us", "Matt is not a good skater", "What we loved", "What we would warn you about", "Sign the waiver before you leave", "Leave at least an hour early", "there is no re-entry", "check in together", "Melba's on the Overlook", "Book an igloo with friends", "Who wrote this, and how we checked it", "Here are the best hotels for families"]) assert.ok(b.includes(w), w);
  assert.ok(b.indexOf("The short version") < b.indexOf("Our night at Wollman Rink") && b.indexOf("Our night at Wollman Rink") < b.indexOf("Plan your night, step by step") && b.indexOf("Plan your night") < b.indexOf("Hours and ice cuts"));
  assert.ok(b.includes('href="https://waiver.smartwaiver.com/w/cnw1l2xmcba9ntyt2593mc/web/"'));
  assert.equal((b.match(/<tr data-day="/g) || []).length, 7, "a row per day for the today marker");
  assert.ok(b.includes('<tr data-day="Friday"><th scope="row">Friday</th><td>9 am to 10 pm</td><td>11:30 am, 2:30 pm, 6 pm, 8 pm</td>'));
  assert.ok(b.includes('class="xv-s rtt-wk__stay"') && E.stay22.lat === "40.7678", "the Stay22 map's section");
  assert.ok(b.includes('src="/rtt/img/extra/wollman-rink-night.webp"') && b.includes("Photo: Viator") && P.img.wide.url.endsWith("/rtt/img/extra/wollman-rink-night.webp"));
  for (const u of ["DgdFRDlJN77", "DgsaPSjl84U"]) assert.ok(b.includes(`data-instgrm-permalink="https://www.instagram.com/p/${u}/`), u);
  assert.ok(!b.includes('src="https://www.instagram.com/embed.js"') && b.includes("https://www.instagram.com/embed.js"), "Instagram's script loads only when a post is near the screen");
});
await t("Wollman Rink page: booking goes to Viator with Matt's link and prices; his links and banner are on the page", async () => {
  const P = extraPageParts(E), b = P.body, VA = VIATOR.replace(/&/g, "&amp;");
  const vs = [...b.matchAll(/<a class="[^"]*" href="([^"]*)" target="_blank" rel="sponsored nofollow noopener" data-partner="viator" data-place="([a-z]+)"/g)];
  assert.deepEqual(vs.map((m) => m[2]), ["top", "steps", "tickets", "bar"]);
  for (const m of vs) assert.equal(m[1], VA, "the link exactly as Matt gave it");
  assert.ok(b.includes("<dt>Adults</dt><dd>$40</dd>") && b.includes("<dt>Kids 4 to 12</dt><dd>$28</dd>") && b.includes("<dt>Seniors</dt><dd>$28</dd>"));
  assert.ok(!b.includes("Prices by day") && !b.includes("$16") && !b.includes("off-peak") && !b.includes("tickets.wollmanrinknyc.com/\""), "no rink price list beside the Viator ticket");
  assert.ok(b.includes('<div data-id=viator-banner data-partner-id=P00336553 data-url="https://www.viator.com/" data-banner-width=728 data-banner-height=90 data-banner-language=en data-banner-selection=banner1  ></div>\n<script async src="https://partners.vtrcdn.com/static/scripts/banners/banners.js"></script>'));
  assert.ok(b.includes('<div data-vi-partner-id="P00336553" data-vi-widget-ref="W-8eacb85f-3783-4a0f-b552-455b3caaaf23"></div>\n<script async src="https://www.viator.com/orion/partner/widget.js"></script>') && b.includes("More Christmas experiences in New York City"), "Matt's Viator widget, exactly as given");
  for (const l of ["/blog/christmas-train-ride-new-york", "/christmas-live-around-the-world?city=new-york-ny", G, G + "/this-weekend"]) assert.ok(b.includes(`<li><a href="${l}">`), "internal link " + l);
  assert.ok(b.includes("We earn a commission"), "disclosure");
});
await t("Wollman Rink page: one connected graph (WebPage, Article, image, breadcrumb, Event, Place, HowTo, FAQ)", async () => {
  const P = extraPageParts(E), U = P.url;
  const g = JSON.parse(P.ld.replace(/^<script[^>]*>|<\/script>$/g, ""))["@graph"], by = (t) => g.find((x) => [].concat(x["@type"]).includes(t));
  assert.deepEqual(g.map((x) => [].concat(x["@type"])[0]), ["WebPage", "Article", "ImageObject", "BreadcrumbList", "Event", "TouristAttraction", "HowTo", "FAQPage"]);
  const ids = new Set(g.map((x) => x["@id"])); assert.equal(ids.size, g.length, "every node has its own @id");
  const wp = by("WebPage"), ar = by("Article"), ev = by("Event"), pl = by("TouristAttraction");
  for (const ref of [wp.mainEntity, wp.about, wp.breadcrumb, wp.primaryImageOfPage, ar.image, ar.about, ar.mentions, ar.mainEntityOfPage, ev.location, ev.mainEntityOfPage]) assert.ok(ids.has(ref["@id"]), "reference resolves: " + ref["@id"]);
  assert.deepEqual(wp.author.map((a) => a.name), ["Kelsey Cecil", "Matt Cecil"]); assert.deepEqual(ar.author.map((a) => a.name), ["Kelsey Cecil", "Matt Cecil"]);
  assert.ok(ar.headline.length <= 110 && ar.datePublished && ar.dateModified && ar.publisher["@id"] === SITE + "/#org");
  assert.equal(by("BreadcrumbList").itemListElement[2].item, SITE + G); assert.equal(by("BreadcrumbList").itemListElement[3].item, U);
  assert.ok(ev.name && ev.startDate === "2026-10-28" && ev.endDate === "2027-03-16" && ev.eventStatus && ev.eventAttendanceMode && ev.organizer.name && ev.image.length === 1 && ev.description.length > 80);
  assert.deepEqual(ev.offers.map((o) => [o.price, o.priceCurrency, o.url, o.availability]), [["40", "USD", VIATOR, "https://schema.org/InStock"], ["28", "USD", VIATOR, "https://schema.org/InStock"]]);
  assert.ok(pl.address.addressLocality === "New York" && pl.geo.latitude === 40.7678 && pl.openingHoursSpecification.length === 7);
  assert.deepEqual(pl.openingHoursSpecification.find((o) => o.dayOfWeek.endsWith("/Monday")), { "@type": "OpeningHoursSpecification", dayOfWeek: "https://schema.org/Monday", opens: "10:00", closes: "14:30", validFrom: "2026-10-28", validThrough: "2027-03-16" });
  assert.equal(by("HowTo").step.length, 6); assert.equal(by("FAQPage").mainEntity.length, E.faq.length);
  // what the structured data says is on the page for people too
  const vis = P.body.replace(/<[^>]+>/g, " ").replace(/&#39;|&amp;/g, (m) => (m === "&amp;" ? "&" : "'")).replace(/\s+/g, " ");
  for (const q of by("FAQPage").mainEntity) assert.ok(vis.includes(q.name) && vis.includes(q.acceptedAnswer.text.slice(0, 60)), "FAQ on the page: " + q.name);
  for (const s of by("HowTo").step) assert.ok(vis.includes(s.name), "step on the page: " + s.name);
  assert.ok(!JSON.stringify(g).includes("—"));
});
await t("Wollman Rink page: a plain-text copy for AI readers at <page>.md", async () => {
  const md = extraMarkdown(E);
  assert.ok(md.startsWith("# Ice Skating at Wollman Rink in Central Park: Our Date Night Guide\n"));
  for (const w of ["## The short version", "## Our night at Wollman Rink", "Matt is not a good skater", "| Friday | 9 am to 10 pm | 11:30 am, 2:30 pm, 6 pm, 8 pm |", "adults $40, kids 4 to 12 and seniors $28", VIATOR, "## Questions people ask us", `(${SITE}${G}/this-weekend)`]) assert.ok(md.includes(w), w);
  assert.ok(!/[–—!]/.test(md) && !md.includes("<"));
  globalThis.caches = globalThis.caches || { default: { match: async () => undefined, put: async () => {} } };
  const r = await W.fetch(new Request(SITE + G + "/wollman-rink-ice-skating-in-central-park.md"), {}, { waitUntil() {} });
  assert.equal(r.status, 200); assert.match(r.headers.get("content-type"), /text\/markdown/);
  assert.equal(r.headers.get("link"), `<${SITE}${G}/wollman-rink-ice-skating-in-central-park>; rel="canonical"`);
  assert.equal(await r.text(), md);
});
await t("Wollman Rink photo: served from R2 at /rtt/img/extra/..., 404 when it is not there", async () => {
  const body = new Uint8Array([82, 73, 70, 70]);
  const env = { TR_PHOTOS: { get: async (k) => (k === "extra/wollman-rink-night.webp" ? { body } : null) } };
  const r = await W.fetch(new Request(SITE + "/rtt/img/extra/wollman-rink-night.webp"), env, { waitUntil() {} });
  assert.equal(r.status, 200); assert.equal(r.headers.get("content-type"), "image/webp");
  const r2 = await W.fetch(new Request(SITE + "/rtt/img/extra/missing.webp"), env, { waitUntil() {} });
  assert.equal(r2.status, 404);
  const r3 = await W.fetch(new Request(SITE + "/rtt/img/../secret.webp"), env, { waitUntil() {} });
  assert.notEqual(r3.status, 200);
});
console.log(n, "passed");
