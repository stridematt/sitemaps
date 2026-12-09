import test from "node:test";
import assert from "node:assert/strict";
import { WK_CITIES } from "../src/wk-cities/index.js";
import * as W from "../src/index.js";

// Dec 8 2026: the Roanoke and the Blue Ridge weekend page answered 404 because its base was not in MD_PAGES.
test("every weekend city gets a weekend page", () => {
  for (const c of WK_CITIES) assert.ok(W.mdHasWk(c.base), c.base);
});

// Dec 9 2026: the region's placeholder base was never a page, so it is not in the crawled city list; the weekend page
// still has to be built from the guide (it answered 302 to the guide instead).
test("every weekend city heals as a city page without a crawl entry", () => {
  for (const c of WK_CITIES) assert.equal(W.healerFor(c.base, { pages: {}, guides: {} }), "city", c.base);
});

// Dec 9 2026: the guide-side search term
import { vfTermFromPath, vfSection } from "../src/viator-fallback.js";
test("viator fallback term and section", () => {
  assert.equal(vfTermFromPath("/virginia-events/roanoke/best-christmas-activities"), "Roanoke, Virginia");
  assert.equal(vfTermFromPath("/new-york-events/new-york-city/best-christmas-activities"), "New York City, New York");
  assert.equal(vfTermFromPath("/ontario-events/london/best-christmas-activities"), "");
  const s = vfSection({ place: "Roanoke", term: "Roanoke, Virginia", from: "2026-12-12", to: "2026-12-13" });
  assert.ok(s.includes('data-vi-partner-id="P00336553"') && s.includes('data-vi-search-term="Roanoke, Virginia"') && s.includes("widget.js"));
  assert.ok(!/[–—!]/.test(s.replace(/<[^>]+>/g, "")));
});

test("a guide with no picks gets the widget for its weekend city", () => {
  const html = '<!doctype html><html lang="en-US"><body><div id="find"></div></body></html>';
  for (const c of WK_CITIES) { const o = W.guideViatorFallback(html, c.guide); assert.ok(o.includes(`data-vi-search-term="${c.stayCity}"`), c.guide); }
  assert.ok(W.guideViatorFallback(html, "/virginia-events/roanoke-blue-ridge/best-christmas-activities").includes('data-vi-search-term="Roanoke, Virginia"'));
  assert.equal(W.guideViatorFallback(html.replace('lang="en-US"', 'lang="fr"'), "/virginia-events/roanoke/best-christmas-activities"), html.replace('lang="en-US"', 'lang="fr"'));
});
