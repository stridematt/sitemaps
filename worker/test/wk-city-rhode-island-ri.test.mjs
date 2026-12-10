// Rhode Island this-weekend page (wk-cities/rhode-island-ri.js, Dec 10 2026, state autopilot; docs/rhode-island-regions.md).
// Run: node test/wk-city-rhode-island-ri.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-05:00", rows[rows.length - 1][0], zip, town, "RI"];
const EV = [ev("a", "holiday-lights-spectacular-providence-ri", "Holiday Lights Spectacular in Providence", [["2026-11-27", "17:00", "", "2027-01-03"]], false, "Nightly to January 3, 2027, 5 to 9:30 pm", "02907", "Providence"),
  ev("b", "holidays-at-the-newport-mansions-ri", "Holidays at the Newport Mansions", [["2026-12-12", "", ""], ["2026-12-13", "", ""]], false, "Daily to January 3, 2027", "02840", "Newport"),
  ev("c", "a-visit-with-santa-at-the-library-pawtucket-ri", "A Visit with Santa at the Library in Pawtucket", [["2026-12-12", "14:30", "16:00"]], true, "Saturday, December 12, 2026, 2:30 to 4 pm", "02860", "Pawtucket"),
  ev("d", "lewis-family-christmas-light-show-warwick-ri", "Lewis Family Christmas Light Show in Warwick", [["2026-12-12", "17:00", "21:25"], ["2026-12-13", "17:00", "20:55"]], true, "Nightly to December 31, 2026", "02886", "Warwick"),
  ev("e", "christmas-at-blithewold-bristol-ri", "Christmas at Blithewold in Bristol", [["2026-12-12", "11:00", "19:00"], ["2026-12-13", "11:00", "19:00"]], false, "Tuesday to Sunday to January 3, 2027", "02809", "Bristol")];
const BASE = "/christmas-events/rhode-island-ri";
const p = commonChecks(assert, BASE, EV);
const M = await import("../src/index.js");
const C = M.wkCities().cities[BASE];
for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${e[9]} lands in a listed area`);
assert.equal(C.areas("02840", "Newport"), "Newport and the bay");
assert.equal(C.areas("02891", "Westerly"), "South County");
assert.equal(C.areas("02852", "North Kingstown"), "Warwick and Kent County");
assert.equal(C.pool, undefined, "no other Rhode Island guide to pool");
const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
assert.ok(dsc.includes("like " + C.wkLandmark.name), "weekend lead: " + dsc);
assert.ok(!/Virginia|, VA\b|, CT\b/.test(p), "nothing from another state");
assert.ok(M.RTT_NOINDEX.has("/christmas-events/holidays-at-the-newport-mansions-ri") && M.RTT_NOINDEX.has("/christmas-events/christmas-at-blithewold-bristol-ri"), "the new event pages stay noindex");
console.log("ok   Rhode Island this-weekend page");
