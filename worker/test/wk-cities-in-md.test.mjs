import test from "node:test";
import assert from "node:assert/strict";
import { WK_CITIES } from "../src/wk-cities/index.js";
import * as W from "../src/index.js";

// Dec 8 2026: the Roanoke and the Blue Ridge weekend page answered 404 because its base was not in MD_PAGES.
test("every weekend city gets a weekend page", () => {
  for (const c of WK_CITIES) assert.ok(W.mdHasWk(c.base), c.base);
});
