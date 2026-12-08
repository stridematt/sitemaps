// Portland's this-weekend page (wk-cities/portland-or.js). Run: node test/wk-city-portland-or.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/portland-or";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["po-a", "zoolights-in-portland-portland-or", "ZooLights in Portland", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-08:00", "2027-01-03T21:30:00-08:00", "97221", "Portland", "OR"],
  ["po-b", "christmas-ships-parade-in-portland-portland-or", "Christmas Ships Parade in Portland", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-08:00", "2026-12-12T14:00:00-08:00", "97201", "Portland", "OR"],
  ["po-c", "cinnamon-bear-cruise-on-the-willamette-river-in-portland-portland-or", "Cinnamon Bear Cruise on the Willamette River in Portland", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-08:00", "2026-12-13T16:00:00-08:00", "97204", "Portland", "OR"],
  ["po-d", "peacock-lane-in-portland-portland-or", "Peacock Lane in Portland", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-08:00", "2027-01-03T21:30:00-08:00", "97214", "Portland", "OR"],
  ["po-e", "omsi-on-ice-holiday-skating-rink-in-portland-portland-or", "OMSI On Ice Holiday Skating Rink in Portland", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-08:00", "2026-12-12T14:00:00-08:00", "97214", "Portland", "OR"],
  ["po-f", "holiday-express-in-portland-portland-or", "Holiday Express in Portland", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-08:00", "2026-12-13T16:00:00-08:00", "97214", "Portland", "OR"],
  ["po-g", "pittock-mansion-home-for-the-holidays-in-portland-portland-or", "Pittock Mansion Home for the Holidays in Portland", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-08:00", "2027-01-03T21:30:00-08:00", "97210", "Portland", "OR"],
  ["po-h", "ice-skating-at-winter-village-at-orenco-station-hillsboro-or", "Ice Skating at Winter Village at Orenco Station", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-08:00", "2026-12-12T14:00:00-08:00", "97124", "Hillsboro", "OR"]];
const p = commonChecks(assert, BASE, EV);
// Portland's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("97214", C.areas("97214", "Portland")), "Southeast Portland");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("trimet.org"), "the local transit note");
assert.ok(!/Siesta\ Key\ Breeze|suntran\.com|akronmetro\.org|gohart\.org|brcats\.com|wstransit\.com|redrosetransit\.com|rtcwashoe\.com|norta\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Portland this-weekend page");
