// The Arkansas state guide's this-weekend page (wk-cities/arkansas-ar.js). Run: node test/wk-city-arkansas-ar.test.mjs
import assert from "node:assert/strict";
import { runOne } from "./lib/arfixture.mjs";
const C = runOne("arkansas");
assert.equal(C.placeWord, "state"); assert.equal(C.poolTop, 50);
assert.ok(C.pool.includes("/christmas-events/little-rock-ar") && C.pool.includes("/christmas-events/northwest-arkansas-ar") && C.pool.includes("/christmas-events/fort-smith-area-ar") && C.pool.length === 3, "the state page pools every guide (Fort Smith since pass 2)");
assert.ok(C.wkLeave.bases.includes("/christmas-events/little-rock-ar") && !C.wkLeave.bases.includes("/christmas-events/northwest-arkansas-ar"), "the ranking Little Rock weekend page keeps its own events");
assert.equal(C.state, "/christmas-events/arkansas", "state is the old state page, never the state guide");
assert.equal(C.areas("72712", "Bentonville"), "Northwest Arkansas", "Bentonville is not Benton");
assert.equal(C.areas("72015", "Benton"), "Hot Springs and Central Arkansas");
console.log("ok   Arkansas state weekend pool");
