import assert from "node:assert";
import { evgReason, googleNoindex } from "../src/index.js";
const page = (end) => `<html><head><title>x</title></head><body><section class="rvx-list"></section><script type="application/ld+json">{"@type":"Event","startDate":"2026-12-01","endDate":"${end}T17:00:00-05:00"}</script></body></html>`;
const d = { counted: new Set(["counted-ev"]), listed: new Set(["counted-ev", "copy-ev"]), flag: { set: new Set(["flag-ev", "flag-old"]), pages: 45 } };
const T = "2026-12-03";
assert.equal(evgReason(page("2026-12-20"), "counted-ev", d, T), "not-flagship");   // counted but no flagship links it: out of Google
assert.equal(evgReason(page("2026-11-29"), "counted-ev", d, T), "ended");
assert.equal(evgReason(page("2026-12-03"), "counted-ev", d, T), "not-flagship");
assert.equal(evgReason(page("2026-12-20"), "copy-ev", d, T), "copy");
assert.equal(evgReason(page("2026-12-20"), "lost-ev", d, T), "uncarded");
assert.equal(evgReason(page("2026-12-20"), "flag-ev", d, T), "");             // a flagship links to it: never touched
assert.equal(evgReason(page("2026-11-01"), "flag-old", d, T), "");            // even when it has ended
assert.equal(evgReason("<html><head></head><body>city page, no event card</body></html>", "lost-ev", d, T), "");
assert.equal(evgReason(page("2026-12-20"), "lost-ev", { ...d, flag: null }, T), "");   // no flagship list: fail open
assert.equal(evgReason(page("2026-12-20"), "lost-ev", { ...d, counted: null }, T), "not-flagship");   // the counts list only names the reason
const held = googleNoindex(page("2026-11-29"));
assert.ok(held.includes('<meta name="googlebot" content="noindex, follow">') && !/<meta name="robots"[^>]*noindex/.test(held));   // Google only
console.log("ok event no-google\n1 passed");
import { RTT_REDIRECTS_DUP2 } from "../src/index.js";
for (const [a, b] of Object.entries(RTT_REDIRECTS_DUP2)) { assert.ok(/^\/christmas-events\/[a-z0-9-]+$/.test(a) && /^\/christmas-events\/[a-z0-9-]+$/.test(b) && a !== b && !RTT_REDIRECTS_DUP2[b]); }
console.log("ok duplicate redirects " + Object.keys(RTT_REDIRECTS_DUP2).length);
import { dropHeldFromSitemap, evgIsEventPage } from "../src/index.js";
assert.ok(evgIsEventPage('<section class="rvx-list"></section>'));
assert.ok(!evgIsEventPage('<section class="rtt-pe-ride x"></section><script>{"@type":"Event"}</script>'));
assert.ok(evgIsEventPage('<script>{"@type":"Event","name":"a"}</script>'));
const sx = '<urlset>\n  <url>\n    <loc>https://www.rallytakesthetrain.com/christmas-events/held-ev</loc>\n  </url>\n</urlset>\n';
assert.equal(dropHeldFromSitemap(sx, []), sx);   // lists not loaded: nothing dropped
console.log("ok sitemap filter fails open");
