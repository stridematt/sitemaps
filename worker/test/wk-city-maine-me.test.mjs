// Maine this-weekend page (wk-cities/maine-me.js, Dec 10 2026, state autopilot; docs/maine-regions.md).
// Run: node test/wk-city-maine-me.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-05:00", rows[rows.length - 1][0], zip, town, "ME"];
const EV = [ev("a", "gingerbread-spectacular-boothbay-harbor-me", "Gingerbread Spectacular in Boothbay Harbor", [["2026-12-11", "17:30", ""], ["2026-12-12", "10:00", "16:00"], ["2026-12-13", "11:00", "15:00"]], true, "December 11 to 13, 2026", "04538", "Boothbay Harbor"),
  ev("b", "gardens-aglow-boothbay-me", "Gardens Aglow in Boothbay", [["2026-11-14", "16:00", "", "2027-01-02"]], false, "Thursday to Sunday to January 2, 2027, 4 to 9 pm", "04537", "Boothbay"),
  ev("c", "north-pole-express-boothbay-me", "North Pole Express in Boothbay", [["2026-12-12", "10:45", "16:30"], ["2026-12-13", "10:45", "16:30"]], false, "December 12, 13, 19 and 20, 2026", "04537", "Boothbay"),
  ev("d", "camp-encore-jingle-bell-jubilee-kittery-me", "Camp ENCORE Jingle Bell Jubilee in Kittery", [["2026-12-12", "13:00", ""], ["2026-12-13", "10:00", ""]], false, "December 12 and 13, 2026", "03904", "Kittery"),
  ev("e", "the-polar-express-train-ride-portland-me", "The Polar Express Train Ride in Portland", [["2026-12-12", "14:45", ""], ["2026-12-13", "13:30", ""]], false, "Select days to December 28, 2026", "04101", "Portland")];
const BASE = "/christmas-events/maine-me";
const p = commonChecks(assert, BASE, EV);
const M = await import("../src/index.js");
const C = M.wkCities().cities[BASE];
for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${e[9]} lands in a listed area`);
assert.equal(C.areas("04538", "Boothbay Harbor"), "Midcoast");
assert.equal(C.areas("03904", "Kittery"), "Portland and the south coast");
assert.equal(C.areas("04401", "Bangor"), "Central and northern Maine");
assert.equal(C.pool, undefined, "no other Maine guide to pool");
const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
assert.ok(dsc.includes("like " + C.wkLandmark.name), "weekend lead: " + dsc);
assert.ok(!/Virginia|Montenegro|Kotor|, VA\b/.test(p), "nothing from another state or from Montenegro");
console.log("ok   Maine this-weekend page");
