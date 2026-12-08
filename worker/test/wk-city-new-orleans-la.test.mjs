// New Orleans's this-weekend page (wk-cities/new-orleans-la.js). Run: node test/wk-city-new-orleans-la.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/new-orleans-la";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["ne-a", "the-polar-express-train-ride-at-new-orleans-union-passenger-terminal-i-new-orleans-la", "THE POLAR EXPRESS Train Ride at New Orleans Union Passenger Terminal in New Orleans", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "70112", "New Orleans", "LA"],
  ["ne-b", "celebration-in-the-new-orleans-la", "Celebration in the", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "70124", "New Orleans", "LA"],
  ["ne-c", "caroling-in-jackson-square-in-new-orleans-new-orleans-la", "Caroling in Jackson Square in New Orleans", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "70116", "New Orleans", "LA"],
  ["ne-d", "teddy-bear-tea-at-bb-s-stage-door-canteen-in-new-orleans-new-orleans-la", "Teddy Bear Tea at BB's Stage Door Canteen in New Orleans", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "70130", "New Orleans", "LA"],
  ["ne-e", "christmas-on-chartres-new-orleans-la", "Christmas on Chartres:", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "70116", "New Orleans", "LA"],
  ["ne-f", "holidays-at-audubon-zoo-new-orleans-la", "Holidays at Audubon Zoo:", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "70118", "New Orleans", "LA"],
  ["ne-g", "the-spirit-of-christmas-at-destrehan-plantation-destrehan-la", "The Spirit of Christmas at Destrehan Plantation", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "70047", "Destrehan", "LA"],
  ["ne-h", "christmas-village-weekend-nights-with-santa-kenner-la", "Christmas Village Weekend Nights with Santa", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "70062", "Kenner", "LA"]];
const p = commonChecks(assert, BASE, EV);
// New Orleans's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("70116", C.areas("70116", "New Orleans")), "The French Quarter and the CBD");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("norta.com"), "the local transit note");
assert.ok(!/Siesta\ Key\ Breeze|suntran\.com|akronmetro\.org|gohart\.org|brcats\.com|wstransit\.com|redrosetransit\.com|trimet\.org|rtcwashoe\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   New Orleans this-weekend page");
