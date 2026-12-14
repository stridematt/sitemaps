// State and city weekend pages: the last good copy at once, a new one built behind it (Dec 14 2026). Run: node test/wkstale.test.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const src = readFileSync(new URL("../src/index.js", import.meta.url), "utf8");
const s = src.slice(src.indexOf("var WK_BUILD = new Map()"), src.indexOf("async function buildWeekend"));
assert.ok(s.length > 200, "serveWeekend wrapper found");
assert.match(s, /const last = `https:\/\/rtt-heal\.internal\/wk-last\$\{path\}\?d=\$\{refToday\(\)\}`;/, "the last good copy is kept per day, without BUILD");
assert.match(s, /if \(old\) \{\s*try \{ const b = build\(true\); if \(b\.mine === request\) ctx\.waitUntil\(b\.catch/, "an old copy is served and the new one built in the background");
assert.match(s, /return new Response\(head \? null : old\.body, \{ headers: H\("stale"\) \}\);/);
assert.match(s, /if \(!force && WK_BUILD\.has\(path\) && flightLive\(WK_BUILD\.get\(path\)\)\) return WK_BUILD\.get\(path\);/, "one build per page at a time (Dec 14 2026: while it is young, src/crossreq.js)");
assert.match(s, /const j = await joinFlight\(b, WK_BUILD_JOIN_MS\); r = j\.ok \? j\.v : await build\(false, true\);/, "another request's build is waited for at most WK_BUILD_JOIN_MS");
const b = src.slice(src.indexOf("async function buildWeekend"), src.indexOf('__name(buildWeekend, "buildWeekend");'));
assert.match(b, /if \(wx && last\) ctx\.waitUntil\(caches\.default\.put\(last, new Response\(page, \{ headers: \{ "content-type": "text\/html; charset=utf-8", "cache-control": "public, max-age=21600" \} \}\)\)/, "a page with its weather becomes the last good copy, 6 hours");
assert.match(b, /return \{ page, status: h\.status, wx \};/);
assert.ok(!/\bhead\b/.test(b.replace(/<\/?head>/g, "").replace(/"head"/g, "")), "the build does not use the request's HEAD flag");
console.log("ok   last good copy at once, built behind it, one at a time\n1 passed");
