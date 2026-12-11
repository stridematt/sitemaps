// The Evansville guide's this-weekend page (wk-cities/evansville-area-in.js, Dec 10 2026, Indiana pass 3).
// Run: node test/wk-city-evansville-area-in.test.mjs
import assert from "node:assert/strict";
import { runOne } from "./lib/infixture.mjs";
const C = runOne("evansville-area");
assert.equal(C.placeWord, "city");
assert.equal(C.areas("47708", "Evansville"), "Downtown and the riverfront");
assert.equal(C.areas("47710", "Evansville"), "Around Evansville");
assert.equal(C.state, "/christmas-events/indiana", "state is the old state page, never the state guide");
console.log("ok   Evansville weekend settings");
