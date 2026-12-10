// The state weekend page's pool (wkPoolMerge): other guides' cards are added once, past cards are left out. Run: node test/wkpool.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const card = (id, slug) => `<section class="rtt-pe-ride" id="${id}" data-cal="{&quot;n&quot;:&quot;x&quot;,&quot;d&quot;:[[&quot;2026-12-12&quot;,&quot;&quot;,&quot;&quot;,&quot;&quot;]]}"><a class="rtt-evp-h" href="/christmas-events/${slug}">x</a></section>`;
const state = `<html><body><main>${card("ev-a", "a-va")}${card("ev-b", "b-va")}<h2 id="town-past-events">Past</h2>${card("ev-old", "old-va")}</main></body></html>`;
const ric = `<html><body>${card("ev-r1", "a-va")}${card("ev-r2", "r2-va")}<h2 id="town-past-events">Past</h2>${card("ev-r3", "r3-va")}</body></html>`;
const nova = `<html><body>${card("ev-n1", "n1-va")}${card("ev-r2", "r2-va")}</body></html>`;
const out = M.wkPoolMerge(state, [ric, nova, ""]);
const ids = [...out.matchAll(/<section class="rtt-pe-ride" id="([^"]+)"/g)].map((m) => m[1]);
assert.deepEqual(ids.filter((x, i) => ids.indexOf(x) !== i), [], "no card twice");
assert.ok(ids.includes("ev-r2") && ids.includes("ev-n1"), "other guides' cards added");
assert.ok(!ids.includes("ev-r1"), "an event already on the page (same event page) is not added again");
assert.ok(!ids.includes("ev-r3"), "past cards of other guides are left out");
assert.ok(out.indexOf('data-rtt-pool="2"') > 0 && out.indexOf('data-rtt-pool') < out.indexOf('id="town-past-events"'), "added before the state page's past events");
assert.equal(M.wkPoolMerge(state, []), state, "no pool, no change");
// Dec 9 2026 (Matt, California): poolTop keeps the biggest of the other guides' events on today and the weekend, up to
// the cap with the page's own
const onDay = (id, slug, day, name) => `<section class="rtt-pe-ride" id="${id}" data-cal="{&quot;n&quot;:&quot;${name}&quot;,&quot;d&quot;:[[&quot;${day}&quot;,&quot;&quot;,&quot;&quot;,&quot;&quot;]]}"><a class="rtt-evp-h" href="/christmas-events/${slug}">x</a></section>`;
const st2 = `<html><body><main>${onDay("ev-s1", "s1-ca", "2026-12-12", "Own Lights Show")}</main></body></html>`;
const g2 = `<html><body>${["a", "b", "c", "d"].map((k) => onDay("ev-" + k, k + "-ca", "2026-12-13", "Big " + k + " Parade")).join("")}${onDay("ev-late", "late-ca", "2026-12-28", "Later Market")}</body></html>`;
const capped = M.wkPoolMerge(st2, [g2], 3);
const kept = [...capped.matchAll(/<section class="rtt-pe-ride" id="([^"]+)"/g)].map((m) => m[1]);
assert.equal(kept.length, 3, "capped at 3 with the page's own: " + kept);
assert.ok(kept.includes("ev-s1") && !kept.includes("ev-late"), "own kept, events after the weekend left out");
console.log("ok   weekend pool merge");
