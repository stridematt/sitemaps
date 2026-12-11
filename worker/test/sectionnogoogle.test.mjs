import assert from "node:assert";
import { sectionHeld, sectionNoGoogle } from "../src/index.js";
// every page left in /christmas-events/ is held out of Google; guides elsewhere are untouched
assert.ok(sectionHeld("/christmas-events/dublin-ie", ""));
assert.ok(sectionHeld("/christmas-events/athens-gr/this-weekend", ""));
assert.ok(sectionHeld("/christmas-events/some-event-slug", ""));
assert.ok(!sectionHeld("/christmas-events/dublin-ie", "googlebot: noindex, follow"));   // already held: left alone
assert.ok(!sectionHeld("/france-events/paris/best-christmas-activities", ""));
assert.ok(!sectionHeld("/weihnachten-mit-kindern/frankfurt", ""));
assert.ok(!sectionHeld("/idaho-events/boise/best-christmas-activities", ""));
assert.ok(!sectionHeld("/christmas-events-for-kids", ""));
assert.ok(!sectionHeld("/christmas-events", ""));
const page = '<html><head><title>Dublin</title><meta name="robots" content="max-image-preview:large"></head><body>x</body></html>';
const r = await sectionNoGoogle(new Response(page, { headers: { "content-type": "text/html; charset=utf-8", "x-rtt-google": "index:guide" } }), "/christmas-events/dublin-ie");
const t = await r.text();
assert.equal(r.headers.get("x-robots-tag"), "googlebot: noindex, follow");
assert.equal(r.headers.get("x-rtt-google"), "held:section");
assert.ok(t.includes('<meta name="googlebot" content="noindex, follow">'));
assert.ok(!/<meta name="robots"[^>]*noindex/.test(t));   // Google only: Bing and the rest keep the page
const r2 = await sectionNoGoogle(new Response(page, { status: 301, headers: { location: "/x" } }), "/christmas-events/boise-id");
assert.equal(r2.headers.get("x-robots-tag"), null);   // redirects pass unchanged
const r3 = await sectionNoGoogle(new Response(page, { headers: { "content-type": "text/html" } }), "/idaho-events/boise/best-christmas-activities");
assert.equal(r3.headers.get("x-robots-tag"), null);   // guides stay indexable
console.log("ok section no-google\n1 passed");
