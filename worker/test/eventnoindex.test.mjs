// Dec 9 2026 (Matt: "individual events are no index. if they are christmas trains 301 redirect them to their individual
// christmas train page"). Run: node test/eventnoindex.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const { TRAIN_EVENT_REDIRECTS } = await import("../src/train-event-redirects.js");
// train event pages 301 to their ride page, and links to them are rewritten
const n = Object.keys(TRAIN_EVENT_REDIRECTS).length;
assert.ok(n >= 80, "train event redirects: " + n);
for (const [a, b] of Object.entries(TRAIN_EVENT_REDIRECTS)) {
  assert.match(a, /^\/christmas-events\/[a-z0-9-]+$/); assert.match(b, /^\/christmas-train-rides\/[a-z-]+\/[a-z0-9-]+$/);
}
assert.equal(TRAIN_EVENT_REDIRECTS["/christmas-events/the-polar-express-train-ride-perris-ca"], "/christmas-train-rides/california/polar-express-train-ride-perris");
const h = M.redirectLinks('<a href="/christmas-events/train-of-lights-at-niles-canyon-railway-fremont-ca">x</a>');
assert.ok(h.includes('href="/christmas-train-rides/california/train-of-lights-niles-canyon"'), h);
// every event page is held out of Google, even one a guide links to (the Dec 3 rule kept those)
const page = (end) => `<html><head><title>x</title></head><body><section class="rvx-list"></section><script type="application/ld+json">{"@type":"Event","startDate":"2026-12-01","endDate":"${end}T17:00:00-08:00"}</script></body></html>`;
const res = (t) => new Response(t, { status: 200, headers: { "content-type": "text/html" } });
const ctx = { waitUntil() {} };
const r = await M.eventNoGoogle(res(page("2026-12-20")), "/christmas-events/some-carded-event-ca", {}, ctx);
assert.match(r.headers.get("x-robots-tag") || "", /noindex/);
assert.ok((await r.text()).includes('content="noindex, follow"'));
// a city page (many cards) is not an event page
const city = '<html><head></head><body><section class="rvx-list"></section><section class="rvx-list"></section></body></html>';
const c = await M.eventNoGoogle(res(city), "/christmas-events/some-town-ca", {}, ctx);
assert.ok(!/noindex/.test(c.headers.get("x-robots-tag") || ""), "a page of many cards is not held as an event");
console.log("ok   every event page is noindex; " + n + " train event pages 301 to their ride pages");
