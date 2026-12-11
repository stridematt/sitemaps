// The bare blog index of each guide collection is noindex for every engine and leaves the sitemaps; the guides under it
// stay indexable. Run: node test/hubnoindex.test.mjs
import assert from "node:assert/strict";
import { isBlogHub, hubNoindexHtml, dropHubsFromSitemap } from "../src/index.js";
for (const p of ["/alabama-events", "/alabama-events/", "/new-york-events", "/british-columbia-events", "/united-kingdom-events", "/christmas-events"]) assert.ok(isBlogHub(p), p);
for (const p of ["/alabama-events/best-christmas-activities", "/alabama-events/north-alabama/best-christmas-activities", "/alabama-events/best-christmas-activities/this-weekend",
  "/how-we-verify-christmas-events", "/christmas-events-for-kids", "/christmas-events/dublin-ie", "/list-your-christmas-event", "/"]) assert.ok(!isBlogHub(p), p);
const h = hubNoindexHtml('<html><head><title>Alabama Events</title><meta name="robots" content="max-image-preview:large, max-snippet:-1"></head><body></body></html>');
assert.ok(h.includes('<meta name="robots" content="noindex, follow"') && !h.includes("max-image-preview"));
assert.ok(hubNoindexHtml("<html><head><title>x</title></head></html>").includes('<meta name="robots" content="noindex, follow">'));
const L = (p) => `  <url>\n    <loc>https://www.rallytakesthetrain.com${p}</loc>\n  </url>\n`;
const sx = `<urlset>\n${L("/alabama-events")}${L("/alabama-events/best-christmas-activities")}${L("/alabama-events/birmingham/best-christmas-activities")}${L("/how-we-verify-christmas-events")}</urlset>\n`;
const out = dropHubsFromSitemap(sx);
assert.ok(!out.includes(">https://www.rallytakesthetrain.com/alabama-events<"));
assert.ok(out.includes("/alabama-events/best-christmas-activities<") && out.includes("/alabama-events/birmingham/best-christmas-activities<") && out.includes("/how-we-verify-christmas-events<"));
console.log("ok blog hubs noindex\n1 passed");
