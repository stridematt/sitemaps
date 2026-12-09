// Virginia town pages and the old state page point at the Virginia guides, and event breadcrumbs name the guide.
// Run: node test/varedirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const SITE = "https://www.rallytakesthetrain.com";
const page = (crumbs) => `<html><body><nav aria-label="Breadcrumb"><ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol></nav>
<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": [{ "@type": "BreadcrumbList", itemListElement: [...crumbs, ["Event", "/christmas-events/x-va"]].map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: SITE + u })) }] })}</script></body></html>`;
const run = (h) => M.crumbTidy(M.redirectLinks(h));
const ld = (h) => JSON.parse(h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"][0].itemListElement.map((x) => [x.name, x.item.replace(SITE, "")]);
const vis = (h) => [...h.matchAll(/<li><a href="([^"]+)">([^<]*)<\/a><\/li>/g)].map((m) => [m[2], m[1]]);
// a town inside a region: Christmas Events > Virginia > Northern Virginia > event
{ const h = run(page([["Christmas Events", "/christmas-events-for-kids"], ["Virginia", "/christmas-events/virginia"], ["Manassas", "/christmas-events/manassas-va"]]));
  assert.deepEqual(vis(h), [["Christmas Events", "/christmas-events-for-kids"], ["Virginia", "/virginia-events/best-christmas-activities"], ["Northern Virginia", "/virginia-events/northern-virginia/best-christmas-activities"]]);
  assert.deepEqual(ld(h).map((x) => x[0]), ["Christmas Events", "Virginia", "Northern Virginia", "Event"]); }
// a town the state guide took in: Christmas Events > Virginia > event (no repeated step)
{ const h = run(page([["Christmas Events", "/christmas-events-for-kids"], ["Virginia", "/christmas-events/virginia"], ["Ashland", "/christmas-events/ashland-va"]]));
  assert.deepEqual(vis(h), [["Christmas Events", "/christmas-events-for-kids"], ["Virginia", "/virginia-events/best-christmas-activities"]]);
  assert.deepEqual(ld(h), [["Christmas Events", "/christmas-events-for-kids"], ["Virginia", "/virginia-events/best-christmas-activities"], ["Event", "/christmas-events/x-va"]]);
  assert.deepEqual(JSON.parse(h.match(/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"][0].itemListElement.map((x) => x.position), [1, 2, 3]); }
// the town weekend page and the old Roanoke guide
assert.ok(M.redirectLinks('<a href="/christmas-events/williamsburg-va/this-weekend">x</a>').includes('href="/virginia-events/hampton-roads/best-christmas-activities/this-weekend"'));
assert.ok(M.redirectLinks('<a href="/virginia-events/roanoke/best-christmas-activities">x</a>').includes('/virginia-events/roanoke-blue-ridge/best-christmas-activities"'));
// other states and Virginia Beach's own page are left alone
assert.ok(M.redirectLinks('<a href="/christmas-events/virginia-beach-va">x</a>').includes('href="/christmas-events/virginia-beach-va"'));
{ const o = '<ol class="rvx-crumb"><li><a href="/christmas-events/texas">Texas</a></li><li><a href="/christmas-events/austin-tx">Austin</a></li></ol>'; assert.equal(M.crumbTidy(o), o); }
console.log("ok   Virginia redirects and breadcrumbs");
