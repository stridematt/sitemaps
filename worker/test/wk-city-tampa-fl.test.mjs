// Tampa's this-weekend page (wk-cities/tampa-fl.js). Run: node test/wk-city-tampa-fl.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/tampa-fl";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["ta-a", "winter-village-presented-by-the-tampa-fl", "Winter Village, presented by the", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "33602", "Tampa", "FL"],
  ["ta-b", "christmas-town-in-tampa-tampa-fl", "Christmas Town in Tampa", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "33612", "Tampa", "FL"],
  ["ta-c", "holiday-lighted-boat-parade-in-tampa-tampa-fl", "Holiday Lighted Boat Parade in Tampa", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "33602", "Tampa", "FL"],
  ["ta-d", "christmas-tidings-at-the-florida-aquarium-in-tampa-tampa-fl", "Christmas Tidings at The Florida Aquarium in Tampa", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "33602", "Tampa", "FL"],
  ["ta-e", "victorian-christmas-stroll-at-henry-b-plant-museum-in-tampa-tampa-fl", "Victorian Christmas Stroll at Henry B. Plant Museum in Tampa", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "33606", "Tampa", "FL"],
  ["ta-f", "brandon-parade-of-lights-brandon-fl", "Brandon Parade of Lights", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "33511", "Brandon", "FL"],
  ["ta-g", "christmas-at-dinosaur-world-plant-city-fl", "Christmas at Dinosaur World", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "33565", "Plant City", "FL"],
  ["ta-h", "symphony-in-lights-at-wiregrass-in-wesley-chapel-wesley-chapel-fl", "Symphony in Lights at Wiregrass in Wesley Chapel", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "33543", "Wesley Chapel", "FL"]];
const p = commonChecks(assert, BASE, EV);
// Tampa's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("33602", C.areas("33602", "Tampa")), "Downtown, Ybor and the Riverwalk");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("gohart.org"), "the local transit note");
assert.ok(!/Siesta\ Key\ Breeze|suntran\.com|akronmetro\.org|brcats\.com|wstransit\.com|redrosetransit\.com|trimet\.org|rtcwashoe\.com|norta\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Tampa this-weekend page");
