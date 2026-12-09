// Upgraded museum guides (Dec 8 2026): unused site-wide and old-template blocks left out, the book boarding pass off,
// YouTube as a tap-to-play poster, and hotels (Stay22) and things to do (Viator) before the internal links.
// Run: node test/museumlean.test.mjs
import assert from "node:assert/strict";
import { museumLean, museumPolish, museumLd, MUSEUM_LEAN } from "../src/museum-lean.js";
import { muStayDo } from "../src/index.js";
let n = 0; const t = (name, fn) => { fn(); n++; console.log("ok  ", name); };
const blocks = MUSEUM_LEAN.map(([sig], i) => i < 10 ? `<style>${sig} x{}</style>` : `<script>(function(){ ${sig} })()</script>`).join("");
const keep = `<style>.rtt-house{display:flex}</style><script>var PROMOS=[]</script><script type="application/ld+json">{"a":".rbo {"}</script><script src="/x.js"></script>`;
const vid = `<div class="rtt-vid"><iframe src="https://www.youtube-nocookie.com/embed/5T3egjvSbkM" title="The Diplomat" loading="lazy" allowfullscreen></iframe></div>`;
const page = (cls) => `<html><head></head><body class="b"><div class="rtt-post ${cls}">${vid}</div>${blocks}${keep}</body></html>`;
t("strips every listed block on an upgraded guide, keeps the rest", () => {
  const o = museumLean(page("amx-page"), "/museums/test-railroad");
  for (const [sig] of MUSEUM_LEAN) assert.ok(!o.includes(sig + " x{}") && !o.includes(`{ ${sig} }`), "left: " + sig);
  for (const k of [".rtt-house{display:flex}", "var PROMOS=[]", '"a":".rbo {"', 'src="/x.js"']) assert.ok(o.includes(k), "kept: " + k);
  assert.ok(/<body class="b" data-no-rbo data-rtt-lean>/.test(o), "boarding pass off");
  assert.equal(museumLean(o, "/museums/test-railroad"), o, "runs once");
});
t("YouTube becomes a poster link; tap script and styles added once", () => {
  const o = museumLean(page("amx-page"), "/museums/test-railroad");
  assert.ok(!o.includes("<iframe") && o.includes('<a class="rtt-yt" href="https://www.youtube.com/watch?v=5T3egjvSbkM" data-yt="5T3egjvSbkM"'));
  assert.ok(o.includes("i.ytimg.com/vi/5T3egjvSbkM/hqdefault.jpg") && o.includes('aria-label="Play video: The Diplomat"'));
  assert.equal(o.split('id="rtt-yt-js"').length, 2); assert.equal(o.split('id="rtt-yt-css"').length, 2);
});
t("other pages untouched", () => {
  for (const [h, p] of [[page(""), "/museums/test-railroad"], [page("amx-page"), "/museums/train-museums-ohio"], [page("amx-page"), "/christmas-train-rides"]]) assert.equal(museumLean(h, p), h);
});
const D = [{ id: "906", name: "Philadelphia", type: "CITY", lat: 39.95, lng: -75.16, cc: "US", cities: 9 }, { id: "22324", name: "New Jersey", type: "REGION", lat: 40.3, lng: -75.5, cc: "US" }, { id: "24782", name: "New Hope", type: "CITY", lat: 40.36, lng: -74.95, cc: "US" }];
const guide = (lat) => `<html><head></head><body><div class="rtt-post amx-page"><nav class="rtt-mp-crumb"><ol><li><a href="/museums/train-museums-pennsylvania">Pennsylvania</a></li><li><a href="/museums/train-museums-pennsylvania#city-boyertown">Boyertown</a></li><li aria-current="page">Colebrookdale Railroad</li></ol></nav><nav class="rtt-qn"><ul class="rtt-qn__l" role="list"><li><a class="rtt-qn__a" href="#fares" data-qn="fares">Fares</a></li></ul></nav><section class="rtt-xl"><h2>More guides</h2></section></div>${lat ? `<script type="application/ld+json">{"geo":{"@type":"GeoCoordinates","latitude":${lat},"longitude":-75.63748}}</script>` : ""}</body></html>`;
t("hotels and things to do go before the internal links, with a quick nav link", () => {
  const o = muStayDo(guide(40.33233), "/museums/colebrookdale-railroad-boyertown-pennsylvania", D, "2026-12-08");
  assert.ok(o.indexOf('id="hotels"') < o.indexOf('<section class="rtt-xl"') && o.indexOf('id="things-to-do"') < o.indexOf('<section class="rtt-xl"'));
  assert.ok(o.includes("Family hotels near Colebrookdale Railroad") && o.includes("More things to do around Boyertown"));
  assert.ok(o.includes('<a class="rtt-qn__a rtt-qn__a--stay" href="#hotels" data-qn="hotels">Book a hotel nearby</a>'));
  assert.ok(o.includes('id="rtt-wk-stay22"') && o.includes('"lat":"40.3323"') && o.includes('"vn":"Colebrookdale Railroad"'));
  assert.ok(o.includes('data-vi-search-term="906"') && o.includes("See more things to do in Philadelphia on Viator"), "nearest city, never a state");
  assert.equal(muStayDo(o, "/museums/colebrookdale-railroad-boyertown-pennsylvania", D, "2026-12-08"), o, "runs once");
});
t("no Viator city within 160 km: hotels only", () => {
  const o = muStayDo(guide(40.33233), "/museums/colebrookdale-railroad-boyertown-pennsylvania", [], "2026-12-08");
  assert.ok(o.includes('id="hotels"') && !o.includes("data-vi-partner-id") && !o.includes("viator.com/orion"));
});
t("no coordinates or not upgraded: unchanged", () => {
  const h = guide(0); assert.equal(muStayDo(h, "/museums/colebrookdale-railroad-boyertown-pennsylvania", D, "2026-12-08"), h);
  const g = guide(40.33).replace("amx-page", ""); assert.equal(muStayDo(g, "/museums/colebrookdale-railroad-boyertown-pennsylvania", D, "2026-12-08"), g);
});
t("polish: unrelated Previous/Next, read time, duplicate links box and card eyebrow leave; table labeled; link names fixed", () => {
  const h = `<html><head></head><body><header class="rtt-mh"><p class="rtt-mh__meta"><span>Boyertown, Pennsylvania</span><span>Updated <time>December 8</time></span><span>42 min read</span></p><p class="rtt-mh__now">x</p></header><div class="rtt-post amx-page"><section class="rtt-mx"><p class="rtt-mx__k">Christmas 2026 · Book instantly</p><h2 class="rtt-mx__h">Book</h2></section><a class="rtt-mp-cb" id="coloringbooks" href="/x.pdf" aria-label="Download the free coloring book (PDF)"><svg></svg><span>Free coloring book</span></a><div class="amx-tbl"><table><thead><tr><th scope="col">Train</th><th scope="col">Coach</th><th scope="col">First class</th></tr></thead><tbody><tr><th scope="row">Santa</th><td>$60</td><td>$105</td></tr></tbody></table></div><div class="rtt-route-more"><p>More</p><ul><li><a href="/a">a</a></li></ul></div></div>
<section
  id="itemPagination"
  class="item-pagination"><a href="/museums/other">Other museum</a></section></body></html>`;
  const o = museumPolish(h);
  for (const x of ["itemPagination", "42 min read", "rtt-route-more", "rtt-mx__k", 'aria-label="Download']) assert.ok(!o.includes(x), "gone: " + x);
  assert.ok(o.includes('<td data-label="Coach">$60</td><td data-label="First class">$105</td>') && o.includes('class="amx-tbl amx-tbl--stack"'), "fares labeled for phones");
  assert.ok(o.includes('<span>Free coloring book</span><span class="rtt-sr"> (PDF, no email needed)</span>'), "link name starts with its visible words");
  assert.ok(o.includes('id="rtt-amxp-css"') && o.includes('id="rtt-amxp-js"') && o.includes(".rtt-rv{opacity:1!important"), "styles, script, no scroll fade");
  assert.ok(o.includes("Updated <time>December 8</time>"), "the rest of the header stays");
  assert.ok(o.includes(`id="rtt-mfad-js"`) && o.includes(`data-ad-slot="'+SLOT+'"`) && o.includes(`SLOT="8923300643"`), "an ad for each section the reader opens");
  const kb = museumPolish('<html><head></head><body><div class="amx-tbl" tabindex="0" role="region" aria-label="Fares"><table><thead><tr><th>Car</th><th>Adult</th></tr></thead><tbody><tr><th>Coach</th><td>$5</td></tr></tbody></table></div></body></html>');
  assert.ok(kb.includes('<div class="amx-tbl amx-tbl--stack" tabindex="0" role="region" aria-label="Fares">') && kb.includes('data-label="Adult"'), "a fare table with keyboard attributes still stacks");
  assert.ok(o.includes(`id="rtt-amxt-js"`) && o.includes("museum_partner_click"), "partner sections measured");
});
t("schema: one graph, Events sell tickets with prices and place, no off-topic or dangling nodes", () => {
  const M = "https://www.rallytakesthetrain.com/museums/x#", S = "https://www.rallytakesthetrain.com/#";
  const fh = "https://fareharbor.com/embeds/book/co/items/111/?asn=fhdn";
  const main = { "@context": "https://schema.org", "@graph": [
    { "@type": "WebPage", "@id": M + "webpage", name: "old" },
    { "@type": "BlogPosting", "@id": M + "article", headline: "old" },
    { "@type": ["Museum", "TouristAttraction"], "@id": M + "museum", name: "X", address: { "@type": "PostalAddress", streetAddress: "1 Main" }, geo: { "@type": "GeoCoordinates", latitude: 1, longitude: 2 }, event: [{ "@id": M + "gone" }] },
    { "@type": "Organization", "@id": M + "operator", name: "X RR" },
    { "@type": "ImageObject", "@id": M + "photo-1", contentUrl: "https://img/1.webp" },
    { "@type": "TouristTrip", "@id": M + "trip", offers: { "@type": "AggregateOffer", priceCurrency: "USD", lowPrice: 15, highPrice: 100, url: fh } },
    { "@type": "VideoObject", "@id": M + "v1", embedUrl: "https://yt/1" }, { "@type": "VideoObject", "@id": M + "v2", embedUrl: "https://yt/1" },
    { "@type": "Book", "@id": S + "book" }, { "@type": "Organization", "@id": S + "org", name: "Rally" },
    { "@type": "ItemList", "@id": M + "list", itemListElement: [{ "@id": M + "v2" }, { "@id": S + "nope" }] }] };
  const mx = { "@context": "https://schema.org", "@graph": [{ "@type": "Event", "@id": M + "ev", name: "Santa", startDate: "2026-12-12", location: { "@type": "Place", name: "Depot" }, offers: { "@type": "Offer", price: 15, url: fh } }] };
  const ld = (o, a = "") => `<script type="application/ld+json"${a}>${JSON.stringify(o)}</script>`;
  const h = `<html><head><title>New title</title><meta name="description" content="New desc">${ld(main)}${ld({ "@type": "WebSite", name: "sq" })}${ld({ "@type": "Article", headline: "sq" })}${ld({ "@context": "https://schema.org", "@graph": [{ "@type": "Organization", "@id": S + "org", sameAs: ["a"], book: { "@id": S + "book" } }] })}${ld(mx, ' id="rtt-mx-ld"')}</head><body><h1 class="entry-title">The <em>H1</em></h1></body></html>`;
  const o = museumLd(h), blocks = [...o.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  assert.equal(blocks.length, 1, "one block");
  const G = JSON.parse(blocks[0][1])["@graph"], by = (t) => G.find((n) => [].concat(n["@type"]).includes(t));
  const ev = by("Event");
  assert.equal(ev.offers["@type"], "AggregateOffer"); assert.equal(ev.offers.lowPrice, 15); assert.equal(ev.offers.highPrice, 100);
  assert.equal(ev.offers.availability, "https://schema.org/InStock"); assert.deepEqual(ev.offers.seller, { "@id": M + "operator" });
  assert.equal(ev.location.address.streetAddress, "1 Main"); assert.equal(ev.location.geo.latitude, 1); assert.deepEqual(ev.image, ["https://img/1.webp"]);
  assert.deepEqual(by("Museum").event, [{ "@id": M + "ev" }], "museum lists only real Events");
  assert.ok(!by("Book") && !G.some((n) => n["@id"] === M + "v2"), "book and the duplicate video leave");
  assert.deepEqual(by("Organization") && G.find((n) => n["@id"] === S + "org").sameAs, ["a"], "site org keys merged, minus the book");
  assert.deepEqual(by("ItemList").itemListElement, [{ "@id": M + "v1" }], "alias kept, dangling ref gone");
  assert.equal(by("WebPage").name, "New title"); assert.equal(by("WebPage").description, "New desc"); assert.equal(by("BlogPosting").headline, "The H1");
  assert.equal(museumLd(o), o, "stable on a second pass");
  // Dec 9 2026: a train from another town keeps its own place (the A&M's Van Buren and Monett trains)
  const away = { "@context": "https://schema.org", "@graph": [{ "@type": "Event", "@id": M + "ev2", name: "Monett", startDate: "2026-12-20", location: { "@type": "Place", name: "Monett Soccer Fields", address: { "@type": "PostalAddress", addressLocality: "Monett", addressRegion: "MO" } } }] };
  const main2 = JSON.parse(JSON.stringify(main)); main2["@graph"].find((n) => n["@id"] === M + "museum").address.addressLocality = "Springdale";
  const o2 = museumLd(h.replace(JSON.stringify(main), JSON.stringify(main2)).replace(JSON.stringify(mx), JSON.stringify(away)));
  const ev2 = JSON.parse(o2.match(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/)[1])["@graph"].find((n) => n["@id"] === M + "ev2");
  assert.equal(ev2.location.address.addressLocality, "Monett");
  // a trip priced fare by fare (a list of Offers) still prices the Event, and a sold-out train stays SoldOut (Arcade & Attica)
  const fh2 = "https://fareharbor.com/embeds/book/co/items/222/?asn=fhdn";
  const main3 = JSON.parse(JSON.stringify(main)); main3["@graph"].push({ "@type": "TouristTrip", "@id": M + "trip2", offers: [{ "@type": "Offer", price: 40, priceCurrency: "USD", url: fh2 }, { "@type": "Offer", price: 33, priceCurrency: "USD", url: fh2 }] });
  const sold = { "@context": "https://schema.org", "@graph": [{ "@type": "Event", "@id": M + "ev3", name: "Wonderland", startDate: "2026-12-12", location: { "@type": "Place", name: "Depot" }, offers: { "@type": "Offer", price: 33, url: fh2, availability: "https://schema.org/SoldOut" } }] };
  const o3 = museumLd(h.replace(JSON.stringify(main), JSON.stringify(main3)).replace(JSON.stringify(mx), JSON.stringify(sold)));
  const ev3 = JSON.parse(o3.match(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/)[1])["@graph"].find((n) => n["@id"] === M + "ev3");
  assert.equal(ev3.offers.lowPrice, 33); assert.equal(ev3.offers.highPrice, 40); assert.equal(ev3.offers.availability, "https://schema.org/SoldOut", "sold out stays sold out"); assert.ok(!ev2.location.address.streetAddress && !ev2.location.geo, "no museum address on a train from another town");
});
{ const src = (await import("node:fs")).readFileSync(new URL("../src/museum-lean.js", import.meta.url), "utf8");
  // Dec 9 2026 (Leadville on a phone): the contact links and the official links get an invisible tap pad
  assert.match(src, /html body \.rtt-post \.rtt-mp2__cl a::after\{content:"";position:absolute;left:0;right:0;top:-8px;bottom:-8px\}/);
  assert.match(src, /html body \.rtt-post \.rtt-mu-src li>a::after\{content:"";position:absolute;left:0;right:0;top:-4px;bottom:-4px\}/);
  assert.match(src, /html body \.rtt-post \.rtt-mp2__cl a,html body \.rtt-post \.rtt-mu-src li>a\{position:relative\}/);
  n++; }
console.log(`${n} museum lean tests passed`);
