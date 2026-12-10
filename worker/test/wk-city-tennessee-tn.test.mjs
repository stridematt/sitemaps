// tennessee this-weekend page (wk-cities/tennessee-tn.js, Dec 9 2026, state autopilot). Run: node test/wk-city-tennessee-tn.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";
await loadAllMoves(); freezeClock();
const BASE = "/christmas-events/tennessee-tn";
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-06:00", rows[rows.length - 1][0], zip, town, "TN"];
const EV = [ev("a", "drive-thru-christmas-light-show-clarksville-tn", "Drive Thru Christmas Light Show in Clarksville", [["2026-12-12", "17:30", "22:00"], ["2026-12-13", "17:30", "21:00"]], false, "Nightly through January 2, 2027", "37040", "Clarksville"),
  ev("b", "asian-lantern-festival-wildlife-wonderland-chattanooga-tn", "Asian Lantern Festival: Wildlife Wonderland in Chattanooga", [["2026-12-12", "17:30", "21:30"], ["2026-12-13", "17:30", "21:30"]], false, "Wednesday to Sunday evenings into January 2027", "37404", "Chattanooga"),
  ev("c", "christmas-on-the-cumberland-clarksville-tn", "Christmas on the Cumberland in Clarksville", [["2026-12-12", "17:00", "23:00"], ["2026-12-13", "17:00", "22:00"]], true, "Nightly through January 2, 2027", "37040", "Clarksville"),
  ev("d", "christmas-in-the-cave-oak-ridge-tn", "Christmas in the Cave in Oak Ridge", [["2026-12-12", "15:00", "20:00"], ["2026-12-13", "15:00", "20:00"]], false, "Fridays to Sundays through December 20, 2026", "37931", "Oak Ridge")];
const p = commonChecks(assert, BASE, EV);
const C = (await import("../src/index.js")).wkCities().cities[BASE];
for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${e[9]} lands in a listed area`);
assert.equal(C.areas("30750", "Lookout Mountain"), "Chattanooga and Lookout Mountain");
assert.equal(C.areas("37040", "Clarksville"), "Clarksville and Middle Tennessee");
assert.equal(C.areas("37863", "Pigeon Forge"), "Knoxville and East Tennessee");
assert.ok(C.poolTop === 50 && C.pool.length === 3 && C.wkLeave.bases.includes("/christmas-events/nashville-tn"), "state pool, capped, Nashville and Memphis left to their own weekend pages");
assert.ok(C.wkLeave.ids.test("ev-lebanon-the-dancing-lights-of-christmas") && !C.wkLeave.ids.test("ev-chattanooga-asian-lantern-festival-wildlife-wonderland"), "wkLeave ids");
const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
assert.ok(dsc.includes("like " + C.wkLandmark.name), "weekend lead: " + dsc);
assert.equal((p.match(/id="book"/g) || []).length, 1, "one booking section");
console.log("ok   " + C.inName + " this-weekend page");
