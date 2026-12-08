// Sarasota's this-weekend page (wk-cities/sarasota-fl.js). Run: node test/wk-city-sarasota-fl.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/sarasota-fl";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["sa-a", "north-pole-express-in-parrish-parrish-fl", "North Pole Express in Parrish", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "34219", "Parrish", "FL"],
  ["sa-b", "lights-in-bloom-in-sarasota-sarasota-fl", "Lights in Bloom in Sarasota", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "34236", "Sarasota", "FL"],
  ["sa-c", "holiday-nights-on-the-bayfront-in-sarasota-sarasota-fl", "Holiday Nights on the Bayfront in Sarasota", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "34243", "Sarasota", "FL"],
  ["sa-d", "sailor-circus-holiday-show-in-sarasota-sarasota-fl", "Sailor Circus Holiday Show in Sarasota", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "", "Sarasota", "FL"],
  ["sa-e", "christmas-on-lakewood-ranch-fl", "Christmas on", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "34202", "Lakewood Ranch", "FL"],
  ["sa-f", "sarasota-holiday-boat-parade-of-lights-in-sarasota-sarasota-fl", "Sarasota Holiday Boat Parade of Lights in Sarasota", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "34236", "Sarasota", "FL"],
  ["sa-g", "the-nutcracker-the-sarasota-ballet-sarasota-fl", "The Nutcracker (The Sarasota Ballet)", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "34236", "Sarasota", "FL"],
  ["sa-h", "holiday-craft-night-in-venice-venice-fl", "Holiday Craft Night in Venice", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "34293", "Venice", "FL"]];
const p = commonChecks(assert, BASE, EV);
// Sarasota's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("34236", C.areas("34236", "Sarasota")), "Downtown and the Bayfront");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("Siesta Key Breeze"), "the local transit note");
assert.ok(!/suntran\.com|akronmetro\.org|gohart\.org|brcats\.com|wstransit\.com|redrosetransit\.com|trimet\.org|rtcwashoe\.com|norta\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Sarasota this-weekend page");
