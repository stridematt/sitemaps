// Durham's this-weekend page (wk-cities/durham-nc.js). Run: node test/wk-city-durham-nc.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/durham-nc";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["du-a", "festibull-of-durham-nc", "FestiBull of", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "27701", "Durham", "NC"],
  ["du-b", "a-christmas-carol-at-dpac-in-durham-durham-nc", "A Christmas Carol at DPAC in Durham", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "27701", "Durham", "NC"],
  ["du-c", "santa-on-the-durham-nc", "Santa on the", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "27701", "Durham", "NC"],
  ["du-d", "christmas-by-durham-nc", "Christmas by", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "27705", "Durham", "NC"],
  ["du-e", "the-hip-hop-nutcracker-in-durham-durham-nc", "The Hip Hop Nutcracker in Durham", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "27701", "Durham", "NC"],
  ["du-f", "holidays-in-the-durham-nc", "Holidays in the", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "27704", "Durham", "NC"],
  ["du-g", "durham-holiday-parade-in-durham-durham-nc", "Durham Holiday Parade in Durham", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "27701", "Durham", "NC"],
  ["du-h", "family-christmas-ornament-workshop-in-durham-durham-nc", "Family Christmas Ornament Workshop in Durham", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "27713", "Durham", "NC"]];
const p = commonChecks(assert, BASE, EV);
// Durham's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("27701", C.areas("27701", "Durham")), "Downtown and American Tobacco");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("godurhamtransit.org"), "the local transit note");
assert.ok(!/maxtransit\.org|accgov\.com\/transit|Montgomery\ Area\ Transit\ System|go\-metro\.com|ridetrinitymetro\.org|valleymetro\.org|gohrt\.com|cata\.org/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Durham this-weekend page");
