// Thin, coming-soon and this-weekend pages are held out of Google only (googlebot meta); Bing keeps them.
import assert from "node:assert/strict";
import { thinNoindex, soonPage, googleNoindex, weekendNoGoogle, flagshipIndexable } from "../src/index.js";
const page = (body, head = '<meta name="robots" content="max-image-preview:large">') => `<html><head>${head}<title>x</title></head><body>${body}</body></html>`;
const card = '<section class="rtt-pe-ride" id="ev-x"></section>';
const gni = (h) => /<meta name="googlebot" content="noindex, follow">/.test(h);
const rni = (h) => /<meta name="robots" content="[^"]*noindex/.test(h);
let n = 0;
const live = { pages: { "/a": [4, 1], "/b": [5, 2], "/c": [0, 0] } };
assert.ok(gni(thinNoindex(page(card.repeat(4)), live, "/a"))); n++;            // 4 events: out of Google
assert.ok(!rni(thinNoindex(page(card.repeat(4)), live, "/a"))); n++;           // ...but not out of Bing
assert.ok(!gni(thinNoindex(page(card.repeat(5)), live, "/b"))); n++;           // 5 events: indexable
assert.ok(gni(thinNoindex(page(""), live, "/c"))); n++;                        // 0 events
const soon = page('<div class="rtt-soon"><div class="box">Coming soon</div></div>' + card);
assert.ok(soonPage(soon)); n++;
assert.ok(gni(thinNoindex(soon, live, "/not-counted"))); n++;                 // coming soon, missing from counts
assert.ok(!gni(thinNoindex(page(card), live, "/not-counted"))); n++;          // not counted, not soon: unchanged
assert.ok(!soonPage(page('<div class="rtt-soon"></div>' + card.repeat(6)))); n++;
const once = thinNoindex(soon, live, "/c");
assert.equal(thinNoindex(once, live, "/c"), once); n++;                       // idempotent
const held = page("", '<meta name="robots" content="noindex, follow">');
assert.equal(googleNoindex(held), held); n++;                                 // review hold (all engines) untouched
assert.ok(!/noindex/.test(flagshipIndexable(once))); n++;                     // flagship strips googlebot noindex too
const html = { status: 200, headers: { "content-type": "text/html" } };
let r = await weekendNoGoogle(new Response(page("wk"), html), "/christmas-events/houston-tx/this-weekend");
assert.equal(r.headers.get("x-robots-tag"), "googlebot: noindex, follow"); n++;
assert.ok(gni(await r.text())); n++;
r = await weekendNoGoogle(new Response(page("city"), html), "/christmas-events/houston-tx");
assert.equal(r.headers.get("x-robots-tag"), null); n++;                       // city page itself untouched here
r = await weekendNoGoogle(new Response(page("wk"), { status: 200, headers: { "content-type": "text/html", "x-robots-tag": "noindex" } }), "/christmas-events/x-tx/this-weekend");
assert.equal(r.headers.get("x-robots-tag"), "noindex"); n++;                  // a stronger existing noindex is kept
console.log(`ok google-only noindex for thin, coming-soon and this-weekend pages\n${n} passed`);
