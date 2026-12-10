// West Virginia this-weekend page (wk-cities/west-virginia-wv.js, Dec 10 2026, state autopilot; docs/west-virginia-regions.md).
// Run: node test/wk-city-west-virginia-wv.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-05:00", rows[rows.length - 1][0], zip, town, "WV"];
const EV = [ev("a", "st-albans-festival-of-lights-wv", "St. Albans Festival of Lights", [["2026-11-27", "18:00", "21:00", "2026-12-23"]], true, "Nightly 6 to 9 pm to December 23, 2026", "25177", "St. Albans"),
  ev("b", "oglebay-festival-of-lights-wheeling-wv", "Oglebay Festival of Lights in Wheeling", [["2026-12-12", "", ""], ["2026-12-13", "", ""]], false, "Nightly to January 3, 2027, dusk to midnight", "26003", "Wheeling"),
  ev("c", "santa-saturday-charleston-wv", "Santa Saturday in Charleston", [["2026-12-12", "12:00", "14:00"]], false, "Saturday, December 12, 2026, noon to 2 pm", "25301", "Charleston"),
  ev("d", "christmas-express-a-magical-holiday-adventure-princeton-wv", "Christmas Express: A Magical Holiday Adventure in Princeton", [["2026-12-12", "11:00", ""]], false, "Saturday, December 12, 2026, 11 am", "24740", "Princeton"),
  ev("e", "hurricane-christmas-parade-wv", "Hurricane Christmas Parade", [["2026-12-12", "12:00", ""]], false, "Saturday, December 12, 2026, noon", "25526", "Hurricane")];
const BASE = "/christmas-events/west-virginia-wv";
const p = commonChecks(assert, BASE, EV);
const M = await import("../src/index.js");
const C = M.wkCities().cities[BASE];
for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${e[9]} lands in a listed area`);
assert.equal(C.areas("25177", "St. Albans"), "Kanawha Valley");
assert.equal(C.areas("26003", "Wheeling"), "Northern Panhandle");
assert.equal(C.areas("24740", "Princeton"), "Southern West Virginia");
assert.equal(C.pool, undefined, "no other West Virginia guide to pool");
const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
assert.ok(dsc.includes("like " + C.wkLandmark.name), "weekend lead: " + dsc);
assert.ok(!/Virginia Beach|Richmond|, VA\b/.test(p), "nothing from Virginia");
assert.ok(M.RTT_NOINDEX.has("/christmas-events/oglebay-festival-of-lights-wheeling-wv"), "the new event page stays noindex");
console.log("ok   West Virginia this-weekend page");
