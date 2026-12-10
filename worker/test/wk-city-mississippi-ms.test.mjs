// mississippi this-weekend page (wk-cities/mississippi-ms.js, Dec 10 2026, state autopilot). Run: node test/wk-city-mississippi-ms.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-06:00", rows[rows.length - 1][0], zip, town, "MS"];
const EV = [
  ev("a", "light-garden-at-olive-branch-city-park-ms", "Light Garden at Olive Branch City Park", [["2026-11-27", "", "", "2027-01-03"]], false, "Nightly, November 27, 2026 to January 3, 2027", "38654", "Olive Branch"),
  ev("b", "gulfport-harbor-lights-winter-festival-ms", "Gulfport Harbor Lights Winter Festival", [["2026-11-27", "", "", "2027-01-02"]], false, "Nightly, November 27, 2026 to January 2, 2027", "39507", "Gulfport"),
  ev("c", "santa-in-the-holiday-village-oxford-ms", "Santa in the Holiday Village in Oxford", [["2026-12-12", "13:00", "16:00"]], true, "Saturday, December 12, 2026, 1 to 4 pm", "38655", "Oxford"),
  ev("d", "a-very-electric-christmas-meridian-ms", "A Very Electric Christmas in Meridian", [["2026-12-12", "11:30", "13:00"]], false, "Saturday, December 12, 2026, 11:30 am to 1 pm", "39301", "Meridian"),
  ev("e", "snow-much-fun-jackson-ms", "Snow Much Fun in Jackson", [["2026-12-12", "18:00", "20:30"]], false, "Saturday, December 12, 2026, 6 to 8:30 pm", "39202", "Jackson"),
];
const BASE = "/christmas-events/mississippi-ms";
const p = commonChecks(assert, BASE, EV);
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.placeWord, "state"); assert.equal(C.poolTop, 50);
for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${e[9]} lands in a listed area`);
assert.equal(C.areas("38671", "Southaven"), "DeSoto County and Tunica");
assert.equal(C.areas("39443", "Laurel"), "Meridian and the Pine Belt");
assert.equal((p.match(/id="book"/g) || []).length, 1, "one booking section");
const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
assert.ok(dsc.includes("like " + C.wkLandmark.name), "weekend lead " + dsc);
assert.ok(!/Virginia|Oklahoma|, OK\b|, TX\b/.test(p), "nothing from another state");
console.log("ok   Mississippi this-weekend page");
