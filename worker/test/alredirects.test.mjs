// Alabama town pages and the old state page point at the Alabama guides, and event breadcrumbs name the guide.
// Run: node test/alredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const SITE = "https://www.rallytakesthetrain.com";
const page = (crumbs) => `<html><body><nav aria-label="Breadcrumb"><ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol></nav>
<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": [{ "@type": "BreadcrumbList", itemListElement: [...crumbs, ["Event", "/christmas-events/x-al"]].map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: SITE + u })) }] })}</script></body></html>`;
const run = (h) => M.crumbTidy(M.redirectLinks(h));
const ld = (h) => JSON.parse(h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"][0].itemListElement.map((x) => [x.name, x.item.replace(SITE, "")]);
const vis = (h) => [...h.matchAll(/<li><a href="([^"]+)">([^<]*)<\/a><\/li>/g)].map((m) => [m[2], m[1]]);
const crumbs = (town, name) => [["Christmas Events", "/christmas-events-for-kids"], ["Alabama", "/christmas-events/alabama"], [name, `/christmas-events/${town}-al`]];
// region towns: Christmas Events > Alabama > region > event
{ const h = run(page(crumbs("huntsville", "Huntsville")));
  assert.deepEqual(vis(h), [["Christmas Events", "/christmas-events-for-kids"], ["Alabama", "/alabama-events/best-christmas-activities"], ["Huntsville and North Alabama", "/alabama-events/north-alabama/best-christmas-activities"]]);
  assert.deepEqual(ld(h).map((x) => x[0]), ["Christmas Events", "Alabama", "Huntsville and North Alabama", "Event"]); }
{ const h = run(page(crumbs("daphne", "Daphne")));
  assert.deepEqual(vis(h)[2], ["Mobile and the Gulf Coast", "/alabama-events/mobile-gulf-coast/best-christmas-activities"]); }
// suburbs: Birmingham and Montgomery guides
{ const h = run(page(crumbs("vestavia-hills", "Vestavia Hills"))); assert.deepEqual(vis(h)[2], ["Birmingham", "/alabama-events/birmingham/best-christmas-activities"]); }
{ const h = run(page(crumbs("prattville", "Prattville"))); assert.deepEqual(vis(h)[2], ["Montgomery", "/alabama-events/montgomery/best-christmas-activities"]); }
// a town the state guide took in: Christmas Events > Alabama > event (no repeated step)
{ const h = run(page(crumbs("dothan", "Dothan")));
  assert.deepEqual(vis(h), [["Christmas Events", "/christmas-events-for-kids"], ["Alabama", "/alabama-events/best-christmas-activities"]]);
  assert.deepEqual(ld(h), [["Christmas Events", "/christmas-events-for-kids"], ["Alabama", "/alabama-events/best-christmas-activities"], ["Event", "/christmas-events/x-al"]]);
  assert.deepEqual(JSON.parse(h.match(/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"][0].itemListElement.map((x) => x.position), [1, 2, 3]); }
// the weekend pages
assert.ok(M.redirectLinks('<a href="/christmas-events/foley-al/this-weekend">x</a>').includes('href="/alabama-events/mobile-gulf-coast/best-christmas-activities/this-weekend"'));
assert.ok(M.redirectLinks('<a href="/christmas-events/alabama/this-weekend">x</a>').includes('href="/alabama-events/best-christmas-activities/this-weekend"'));
// exact paths only; other towns and Virginia unchanged
assert.ok(M.redirectLinks('<a href="/christmas-events/mobile-al-boat-parade-al">x</a>').includes('href="/christmas-events/mobile-al-boat-parade-al"'));
assert.ok(M.redirectLinks('<a href="/christmas-events/hoover-al">x</a>').includes('href="/christmas-events/hoover-al"'));
assert.ok(M.redirectLinks('<a href="/christmas-events/manassas-va">x</a>').includes('/virginia-events/northern-virginia/best-christmas-activities"'));
{ const o = '<ol class="rvx-crumb"><li><a href="/christmas-events/texas">Texas</a></li><li><a href="/christmas-events/austin-tx">Austin</a></li></ol>'; assert.equal(M.crumbTidy(o), o); }
console.log("ok   Alabama redirects and breadcrumbs");
