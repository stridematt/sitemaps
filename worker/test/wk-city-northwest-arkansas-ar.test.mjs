// The Fayetteville and Northwest Arkansas this-weekend page (wk-cities/northwest-arkansas-ar.js). Run: node test/wk-city-northwest-arkansas-ar.test.mjs
import assert from "node:assert/strict";
import { runOne } from "./lib/arfixture.mjs";
const C = runOne("northwest-arkansas");
assert.equal(C.areas("72712", "Bentonville"), "Rogers and Bentonville");
assert.equal(C.areas("72764", "Springdale"), "Springdale");
assert.equal(C.areas("72701", "Fayetteville"), "Fayetteville");
console.log("ok   Northwest Arkansas areas");
