// Pennsylvania this-weekend page (wk-cities/pennsylvania-pa.js, Dec 10 2026, state autopilot pass 2). Run: node test/wk-city-pennsylvania-pa.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";
await loadAllMoves(); freezeClock();
const BASE = "/christmas-events/pennsylvania-pa";
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-05:00", rows[rows.length - 1][0], zip, town, "PA"];
const EV = [ev("a", "overlys-country-christmas-at-westmoreland-fairgrounds-greensburg-pa", "Overly&rsquo;s Country Christmas at Westmoreland Fairgrounds in Greensburg", [["2026-12-12", "17:30", "22:00"], ["2026-12-13", "17:30", "21:00"]], false, "Select evenings to December 30, 2026", "15601", "Greensburg"),
  ev("b", "koziars-christmas-village-bernville-pa", "Koziar&rsquo;s Christmas Village", [["2026-12-12", "17:00", "22:00"], ["2026-12-13", "17:00", "21:00"]], false, "Every night through January 2, 2027", "19506", "Bernville"),
  ev("c", "compass-inn-museum-by-candlelight-celebrating-the-yuletide-laughlintown-pa", "Compass Inn Museum by Candlelight: Celebrating the Yuletide in Laughlintown", [["2026-12-12", "16:00", "20:00"], ["2026-12-13", "16:00", "20:00"]], false, "December 12 and 13, 2026", "15655", "Laughlintown"),
  ev("d", "downtown-washington-christmas-parade-pa", "Downtown Washington Christmas Parade", [["2026-12-12", "19:00", "21:00"]], true, "Saturday, December 12, 2026", "15301", "Washington"),
  ev("e", "holiday-lights-on-the-lake-at-lakemont-park-altoona-pa", "Holiday Lights on the Lake at Lakemont Park", [["2026-12-12", "", ""], ["2026-12-13", "", ""]], false, "Every night to January 3, 2027", "16602", "Altoona")];
const p = commonChecks(assert, BASE, EV);
const C = (await import("../src/index.js")).wkCities().cities[BASE];
for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${e[9]} lands in a listed area`);
assert.equal(C.areas("15601", "Greensburg"), "Pittsburgh and the West");
assert.equal(C.areas("16602", "Altoona"), "Central Pennsylvania");
assert.equal(C.areas("19506", "Bernville"), "Lancaster and Reading");
assert.equal(C.areas("18018", "Bethlehem"), "Philadelphia and the East");
assert.ok(C.poolTop === 50 && C.pool.length === 6 && C.pool.includes("/christmas-events/harrisburg-hershey-pa") && C.pool.includes("/christmas-events/pittsburgh-pa") && C.wkLeave.bases.includes("/christmas-events/philadelphia-pa"), "state pool (three city guides and three regions), capped, Philadelphia and Lancaster left to their own weekend pages");
assert.ok(C.wkLeave.ids.test("ev-philadelphia-christmas-village-in-philadelphia") && !C.wkLeave.ids.test("ev-greensburg-overly-s-country-christmas"), "wkLeave ids");
const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
assert.ok(dsc.includes("like " + C.wkLandmark.name), "weekend lead: " + dsc);
assert.equal((p.match(/id="book"/g) || []).length, 1, "one booking section");
console.log("ok   " + C.inName + " this-weekend page");
