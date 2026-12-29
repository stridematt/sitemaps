import assert from "node:assert/strict";
import { siteGraph, WEBSITE, ORG } from "../src/sitegraph.js";
import { hnInject } from "../src/headnav.js";
import { homeTrains, HOME_TITLE } from "../src/hometrains.js";
const S = "https://www.rallytakesthetrain.com", R = (x) => ({ "@id": S + x }), ld = (g) => `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": g })}</script>`;
// the shapes Squarespace serves (Dec 29 2026)
const PAGE = ld([{ "@type": "WebPage", ...R("/#webpage"), url: S + "/", name: "Old", description: "Old", about: [{ "@type": "Thing", name: "Christmas events for kids" }], mainEntity: R("/#org"), speakable: { "@type": "SpeakableSpecification", cssSelector: [".rhx h1", ".rhx__l"] }, datePublished: "2026-12-08", mentions: [R("/#book")] }]);
const FOOT = ld([{ "@type": "WebSite", ...R("/#website"), url: S + "/", description: "holiday" }, { "@type": "OnlineBusiness", ...R("/#org") }])
  + ld([{ "@type": "OnlineBusiness", ...R("/#org"), name: "Rally Takes the Train", subjectOf: [R("/#video-1")] }, { "@type": "Book", ...R("/#book"), name: "Rally Takes the Train", url: S + "/our-story", workExample: [R("/#edition-paperback-amazon")] },
    { "@type": "Person", ...R("/#kelsey"), name: "Kelsey Lizee Cecil" }, { "@type": "Person", ...R("/#matt"), name: "Matt Cecil" }, { "@type": "Person", ...R("/#leslie"), name: "Leslie Dunn" }, { "@type": "Book", ...R("/#edition-paperback-amazon"), isbn: "9798846419773" }, { "@type": "VideoObject", ...R("/#video-1"), name: "v" }]);
const doc = (own) => `<html lang="en"><head><title>t</title></head><body>${own}${FOOT}</body></html>`;
const blocks = (h) => [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1])["@graph"]);
const nodes = (h) => blocks(h).flat(), find = (h, x) => nodes(h).filter((n) => n["@id"] === S + x);

const home = siteGraph(doc(PAGE), "/"), t = JSON.stringify(nodes(home));
assert.ok(!/isbn|VideoObject|edition-|leslie/i.test(t), "the home page carries no book catalog");
assert.equal(find(home, "/#book").length, 1); assert.deepEqual(Object.keys(find(home, "/#book")[0]).sort(), ["@id", "@type", "author", "name", "sameAs", "url"]);
const w = find(home, "/#webpage")[0];
assert.equal(w.name, HOME_TITLE); assert.ok(!/book/i.test(w.description + w.name)); assert.equal(w.about[0].name, "Train rides"); assert.ok(!/christmas events|#book/i.test(JSON.stringify(w))); assert.ok(w.significantLink[0].endsWith("/train-museums")); assert.equal(w.speakable.cssSelector[0], ".rhx h1");
for (const x of [WEBSITE, ORG]) assert.match(x.description, /^Rally Takes the Train is a free, family-run train discovery platform/);
assert.ok(!/christmas|holiday/i.test(WEBSITE.description + ORG.description + ORG.slogan)); assert.ok(!/[\u2013\u2014!]|magical/.test(JSON.stringify([WEBSITE, ORG])));

assert.ok(ORG.sameAs.includes("https://www.wikidata.org/wiki/Q143298257")); assert.ok(find(home, "/#book")[0].sameAs.endsWith("Q141744727"), "the platform and the book are two things");
// every reference on every kind of page points at something the page defines
const MUSEUM = ld([{ "@type": "WebSite", ...R("/#website"), description: "Official site of Rally Takes the Train, a picture book", about: R("/#book") }, { "@type": "Organization", ...R("/#org"), name: "x" }, { "@type": "Book", ...R("/#book"), name: "Rally Takes the Train" }, { "@type": "CollectionPage", "@id": S + "/train-museums", isPartOf: R("/#website") }]);
const mus = siteGraph(doc(MUSEUM), "/train-museums");
assert.ok(!mus.includes("Official site of")); for (const x of ["/#website", "/#org", "/#book", "/#kelsey", "/#matt", "/train-museums"]) assert.equal(find(mus, x).length, 1, x);
for (const h of [home, mus]) { const have = new Set(nodes(h).map((n) => n["@id"])); for (const [, r] of JSON.stringify(nodes(h)).matchAll(/\{"@id":"([^"]+)"\}/g)) assert.ok(have.has(r), "nothing defines " + r); }

// the book's own pages keep the whole book, at its own address
const STORY = ld([{ "@type": ["Book", "Product"], ...R("/#book"), name: "Rally Takes the Train", url: S + "/", offers: { "@type": "Offer", price: "16.99" } }]);
const st = siteGraph(doc(STORY), "/our-story/");
assert.equal(find(st, "/#edition-paperback-amazon").length, 1); assert.equal(find(st, "/#video-1").length, 1); assert.ok(find(st, "/#book").every((n) => n.url === S + "/the-book")); assert.ok(st.includes('"price":"16.99"'));
assert.match(find(st, "/#org")[0].description, /train discovery platform/);

const am = siteGraph(doc(STORY), "/amtrak-routes-with-kids"); assert.ok(find(am, "/#book").every((n) => n.url === S + "/the-book"), "a look inside section on a train page"); assert.equal(find(am, "/#edition-paperback-amazon").length, 0);

// Amazon's stars come off the book everywhere; its price, a published review and another product's data stay
const STARS = { "@type": "AggregateRating", ratingValue: "5.0", ratingCount: 29 }, RATED = ld([{ "@type": ["Book", "Product"], ...R("/#book"), name: "Rally Takes the Train", url: S + "/", aggregateRating: STARS, review: { "@type": "Review", author: { "@type": "Person", name: "Kathryn Bettendorf" } }, offers: { "@type": "Offer", price: "16.99" } }, { "@type": "Product", "@id": S + "/x#other", name: "Other", aggregateRating: STARS }]);
for (const p of ["/our-story", "/coloring-pages", "/amtrak-routes-with-kids"]) { const h = siteGraph(doc(RATED), p), b = find(h, "/#book").find((n) => n.offers); assert.ok(b && !b.aggregateRating && b.review && b.offers.price === "16.99" && b.url === S + "/the-book", p); assert.ok(find(h, "/x#other")[0].aggregateRating); }

// once, only where it belongs, and off is off; the home page's other layers still find what they look for
assert.equal(siteGraph(home, "/"), home); assert.equal(siteGraph(doc(PAGE), "/", false), doc(PAGE)); assert.equal(siteGraph("<p>x</p>", "/"), "<p>x</p>");
const bad = doc('<script type="application/ld+json">{oops "@type":"WebSite","@id":"' + S + '/#website"</script>'); assert.ok(siteGraph(bad, "/x").includes("{oops"));
assert.ok(hnInject(doc(PAGE).replace("<body>", '<body><header id="header"><div class="header-display-desktop"></div></header>'), "/").includes("train discovery platform"), "wired into every page");
const hero = doc('<div class="rh-hero rtt-panel"><div class="rh-hero__art"></div></div>' + PAGE); assert.equal(find(homeTrains(siteGraph(hero, "/")), "/#webpage")[0].name, HOME_TITLE);
console.log("site graph ok");
