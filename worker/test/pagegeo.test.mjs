import assert from "node:assert";
import { pageGeoShare } from "../src/pagegeo.js";

const loc = { "@type": "Place", name: "San Jose, CA", geo: { "@type": "GeoCoordinates", latitude: 37.3394, longitude: -121.895 } };
const sq = '<script type="application/ld+json">{"name":"San Jose","@context":"http://schema.org","@type":"Article","description":"x"}</script>';
const own = '<script type="application/ld+json">' + JSON.stringify({ "@context": "https://schema.org", "@graph": [{ "@type": "WebPage", contentLocation: loc }, { "@type": "Event", name: "e" }] }) + "</script>";
const out = pageGeoShare("<head>" + sq + "</head><body>" + own + "</body>");
const art = JSON.parse(out.match(/<script type="application\/ld\+json">(\{"name":"San Jose"[\s\S]*?)<\/script>/)[1]);
assert.deepStrictEqual(art.contentLocation, loc, "Article gets the page's location");
assert.strictEqual((out.match(/"contentLocation"/g) || []).length, 2, "Event untouched, WebPage kept");
// no located node: unchanged
const plain = "<head>" + sq + "</head>";
assert.strictEqual(pageGeoShare(plain), plain);
// bad JSON is left alone
const broken = sq + '<script type="application/ld+json">{bad</script>' + own;
assert.ok(pageGeoShare(broken).includes("{bad"));
console.log("ok pagegeo");
