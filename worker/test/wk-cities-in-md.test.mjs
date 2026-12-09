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
