// Utah this-weekend page (wk-cities/utah-ut.js, Dec 10 2026, state autopilot; docs/utah-regions.md).
// Run: node test/wk-city-utah-ut.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-07:00", rows[rows.length - 1][0], zip, town, "UT"];
const EV = [ev("a", "zoo-lights-at-zootah-logan-ut", "Zoo Lights at Zootah in Logan", [["2026-12-11", "16:30", "20:00"], ["2026-12-12", "16:30", "20:00"], ["2026-12-13", "16:30", "20:00"]], false, "Thursday to Sunday evenings in December 2026, 4:30 to 8 pm", "84321", "Logan"),
  ev("b", "holiday-lights-at-red-hills-desert-garden-st-george-ut", "2026 Holiday Lights at Red Hills Desert Garden in St. George", [["2026-11-25", "", "", "2026-12-31"]], true, "Nightly Nov 25 to Dec 31, open until 10 pm", "84770", "St. George"),
  ev("c", "pioneer-christmas-at-the-provo-pioneer-village-ut", "Pioneer Christmas at the Provo Pioneer Village", [["2026-12-11", "17:00", "20:00"], ["2026-12-12", "17:00", "20:00"]], true, "December 11, 12 and 14, 2026, 5 to 8 pm", "84604", "Provo"),
  ev("d", "breakfast-with-santa-at-union-station-ogden-ut", "Breakfast with Santa at Union Station in Ogden", [["2026-12-12", "09:00", "11:00"]], false, "Saturday, December 12, 2026, 9 to 11 am", "84401", "Ogden")];
const BASE = "/christmas-events/utah-ut";
const p = commonChecks(assert, BASE, EV);
const M = await import("../src/index.js");
const C = M.wkCities().cities[BASE];
for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${e[9]} lands in a listed area`);
assert.equal(C.areas("84780", "Washington"), "Southern Utah");
assert.equal(C.areas("84414", "North Ogden"), "Ogden and Davis County");
assert.equal(C.poolTop, 50);
assert.deepEqual(C.pool, ["/christmas-events/salt-lake-city-ut"]);
const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
assert.ok(dsc.includes("like " + C.wkLandmark.name), "weekend lead: " + dsc);
assert.ok(!/Virginia|Arizona|, AZ\b|, NV\b/.test(p), "nothing from another state");
console.log("ok   Utah this-weekend page");
