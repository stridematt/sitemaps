// The Overland Park and Johnson County this-weekend page (wk-cities/johnson-county-ks.js). Run: node test/wk-city-johnson-county-ks.test.mjs
import assert from "node:assert/strict";
import { runOne } from "./lib/ksfixture.mjs";
const C = runOne("johnson-county");
assert.equal(C.areas("66101", "Kansas City"), "Kansas City, Kansas and Leavenworth");
assert.equal(C.areas("66061", "Olathe"), "Olathe, Lenexa and Shawnee");
console.log("ok   Johnson County areas");
