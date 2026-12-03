// Thin and coming-soon city pages send "noindex, follow"; pages with THIN_MIN+ events stay indexable.
import assert from "node:assert/strict";
import { thinNoindex, soonPage, THIN_MIN } from "../src/index.js";
const page = (body) => `<html><head><meta name="robots" content="max-image-preview:large"><title>x</title></head><body>${body}</body></html>`;
const card = '<section class="rtt-pe-ride" id="ev-x"></section>';
const ni = (h) => /<meta name="robots" content="noindex, follow/.test(h);
let n = 0;
assert.equal(THIN_MIN, 5); n++;
const live = { pages: { "/a": [4, 1], "/b": [5, 2], "/c": [0, 0] } };
assert.ok(ni(thinNoindex(page(card.repeat(4)), live, "/a"))); n++;          // 4 events
assert.ok(!ni(thinNoindex(page(card.repeat(5)), live, "/b"))); n++;         // 5 events
assert.ok(ni(thinNoindex(page(""), live, "/c"))); n++;                      // 0 events
const soon = page('<div class="rtt-soon"><div class="box">Coming soon</div></div>' + card);
assert.ok(soonPage(soon)); n++;
assert.ok(ni(thinNoindex(soon, live, "/not-counted"))); n++;               // coming soon, missing from counts
assert.ok(!ni(thinNoindex(page(card), live, "/not-counted"))); n++;        // not counted, not coming soon: unchanged
const full = page('<div class="rtt-soon"></div>' + card.repeat(6));
assert.ok(!soonPage(full)); n++;                                            // soon wrapper left on a full page
const once = thinNoindex(soon, live, "/c");
assert.equal(thinNoindex(once, live, "/c"), once); n++;                     // idempotent
assert.equal((once.match(/<meta name="robots"/g) || []).length, 1); n++;
console.log(`ok thin and coming-soon noindex\n${n} passed`);
