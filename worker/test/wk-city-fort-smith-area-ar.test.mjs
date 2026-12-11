// The Fort Smith and Van Buren region guide's this-weekend page (wk-cities/fort-smith-area-ar.js, Dec 10 2026, Arkansas pass 2).
// Run: node test/wk-city-fort-smith-area-ar.test.mjs
import assert from "node:assert/strict";
import { runOne } from "./lib/arfixture.mjs";
const C = runOne("fort-smith-area");
assert.equal(C.placeWord, "region");
assert.equal(C.areas("72956", "Van Buren"), "Van Buren");
assert.equal(C.areas("72903", "Fort Smith"), "Fort Smith");
assert.equal(C.state, "/christmas-events/arkansas", "state is the old state page, never the state guide");
console.log("ok   Fort Smith and Van Buren weekend settings");
