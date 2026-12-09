// Flagship city pages (EXT_PAGES) are never sent with a noindex, whatever the origin or other rules say.
import assert from "node:assert/strict";
import { flagshipIndexable, keepFlagshipIndexable, EXT_PAGES, RTT_NOINDEX, healerFor, FLAGSHIP_HOLD } from "../src/index.js";
let n = 0;
for (const p of EXT_PAGES) assert.ok(!RTT_NOINDEX.has(p) || FLAGSHIP_HOLD.has(p), `flagship ${p} is in RTT_NOINDEX`), n++;
// a held guide (new, waiting for Matt) keeps its noindex
for (const p of FLAGSHIP_HOLD) assert.ok(RTT_NOINDEX.has(p) && EXT_PAGES.has(p), `held guide ${p} is in RTT_NOINDEX and the flagship list`);
assert.ok(EXT_PAGES.has("/california-events/los-angeles/best-christmas-activities"));
const h = '<html><head><meta name="robots" content="noindex, follow, max-image-preview:large"><title>x</title></head><body><p>noindex</p></body></html>';
const o = flagshipIndexable(h);
assert.ok(!/<meta name="robots"[^>]*noindex/.test(o)); assert.ok(o.includes('content="follow, max-image-preview:large"')); assert.ok(o.includes("<p>noindex</p>")); n++;
assert.ok(!flagshipIndexable('<html><head><meta name="robots" content="noindex"></head></html>').includes("robots")); n++;
const mk = () => new Response(h, { headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex, follow" } });
const r = await keepFlagshipIndexable(mk(), "/california-events/los-angeles/best-christmas-activities/");
assert.equal(r.headers.get("x-robots-tag"), null); assert.ok(!/<meta name="robots"[^>]*noindex/.test(await r.text())); n++;
const e = await keepFlagshipIndexable(mk(), "/christmas-events/candy-cane-lane-el-segundo-ca");
assert.equal(e.headers.get("x-robots-tag"), "noindex, follow"); n++;
// Dec 4 2026: a flagship that never had a /christmas-events/ address is still healed as a city page
assert.equal(healerFor("/germany-events/frankfurt/best-christmas-activities", { pages: {}, guides: {} }), "city"); n++;
assert.equal(healerFor("/germany-events/elsewhere/best-christmas-activities", { pages: {}, guides: {} }), null); n++;
console.log(`ok flagship never noindex\n${n} passed`);
