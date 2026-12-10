// The Missouri state guide's this-weekend page (wk-cities/missouri-mo.js). Run: node test/wk-city-missouri-mo.test.mjs
import assert from "node:assert/strict";
import { runOne } from "./lib/mofixture.mjs";
const C = runOne("missouri");
assert.equal(C.placeWord, "state"); assert.equal(C.poolTop, 50);
assert.ok(C.pool.includes("/christmas-events/kansas-city-mo") && C.pool.includes("/christmas-events/kansas-city-suburbs-mo") && C.pool.length === 4, "the state page pools every guide");
assert.ok(C.wkLeave.bases.includes("/christmas-events/st-louis-mo") && !C.wkLeave.bases.includes("/christmas-events/kansas-city-suburbs-mo"), "the ranking city weekend pages keep their own events");
console.log("ok   Missouri state weekend pool");
