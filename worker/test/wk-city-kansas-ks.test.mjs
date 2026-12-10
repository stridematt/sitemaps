// The Kansas state guide's this-weekend page (wk-cities/kansas-ks.js). Run: node test/wk-city-kansas-ks.test.mjs
import assert from "node:assert/strict";
import { runOne } from "./lib/ksfixture.mjs";
const C = runOne("kansas");
assert.equal(C.placeWord, "state"); assert.equal(C.poolTop, 50);
assert.ok(C.pool.includes("/christmas-events/wichita-ks") && C.pool.includes("/christmas-events/topeka-ks") && C.pool.includes("/christmas-events/johnson-county-ks") && C.pool.length === 3, "the state page pools every guide");
assert.ok(C.wkLeave.bases.includes("/christmas-events/wichita-ks") && !C.wkLeave.bases.includes("/christmas-events/johnson-county-ks"), "the ranking Wichita weekend page keeps its own events");
assert.equal(C.state, "/christmas-events/kansas", "state is the old state page, never the state guide");
console.log("ok   Kansas state weekend pool");
