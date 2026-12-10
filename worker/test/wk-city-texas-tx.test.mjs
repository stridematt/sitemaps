// Texas state this-weekend page (wk-cities/texas-tx.js, Texas finish Dec 10 2026). Run: node test/wk-city-texas-tx.test.mjs
import assert from "node:assert/strict";
import { runOne } from "./lib/txfinfixture.mjs";
const C = runOne("texas");
assert.equal(C.areas("76903", "San Angelo"), "West Texas");
assert.equal(C.areas("75701", "Tyler"), "North and East Texas");
assert.equal(C.areas("78382", "Rockport"), "Gulf Coast");
assert.equal(C.areas("78501", "McAllen"), "South Texas");
assert.ok(C.poolTop === 50 && C.pool.length === 16 && C.pool.includes("/christmas-events/waco-killeen-tx") && C.pool.includes("/christmas-events/mid-cities-tx"), "state pool: every Texas city and region guide with a weekend page, capped at 50");
assert.ok(C.wkLeave.bases.includes("/christmas-events/san-antonio-tx") && C.wkLeave.bases.includes("/christmas-events/houston-tx"), "San Antonio and Houston keep their own weekend pages");
assert.equal(C.state, "/christmas-events/texas", "state is the old state page, never the state guide");
console.log("ok   Texas state pool settings");
