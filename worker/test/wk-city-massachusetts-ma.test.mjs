// The Massachusetts state guide's this-weekend page (wk-cities/massachusetts-ma.js). Run: node test/wk-city-massachusetts-ma.test.mjs
import assert from "node:assert/strict";
import { runOne } from "./lib/mafixture.mjs";
const C = runOne("massachusetts");
assert.equal(C.placeWord, "state"); assert.ok(C.pool.includes("/christmas-events/boston-ma") && C.pool.length === 6, "the state page pools every guide");
console.log("ok   Massachusetts state weekend pool");
