// The Bowling Green guide's this-weekend page (wk-cities/bowling-green-area-ky.js, Dec 10 2026, Kentucky pass 3).
// Run: node test/wk-city-bowling-green-area-ky.test.mjs
import assert from "node:assert/strict";
import { runOne } from "./lib/kyfixture.mjs";
const C = runOne("bowling-green-area");
assert.equal(C.placeWord, "city");
assert.equal(C.areas("42104", "Bowling Green"), "Three Springs Road");
assert.equal(C.areas("42101", "Bowling Green"), "Downtown");
assert.equal(C.state, "/christmas-events/kentucky", "state is the old state page, never the state guide");
console.log("ok   Bowling Green weekend settings");
