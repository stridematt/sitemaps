// San Francisco's this-weekend page (wk-cities/san-francisco-ca.js). Run: node test/wk-city-san-francisco-ca.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/san-francisco-ca";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["sa-a", "the-san-francisco-ca", "The", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-08:00", "2027-01-03T21:30:00-08:00", "94102", "San Francisco", "CA"],
  ["sa-b", "lightscape-san-francisco-ca", "Lightscape", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-08:00", "2026-12-12T14:00:00-08:00", "94122", "San Francisco", "CA"],
  ["sa-c", "the-great-dickens-christmas-fair-daly-city-ca", "The Great Dickens Christmas Fair", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-08:00", "2026-12-13T16:00:00-08:00", "94014", "Daly City", "CA"],
  ["sa-d", "glow-at-the-san-francisco-ca", "Glow at the", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-08:00", "2027-01-03T21:30:00-08:00", "94111", "San Francisco", "CA"],
  ["sa-e", "holly-san-francisco-ca", "Holly", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-08:00", "2026-12-12T14:00:00-08:00", "94102", "San Francisco", "CA"],
  ["sa-f", "sausalito-39th-annual-lighted-boat-parade-and-fireworks-sausalito-ca", "Sausalito 39th Annual Lighted Boat Parade and Fireworks", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-08:00", "2026-12-13T16:00:00-08:00", "94965", "Sausalito", "CA"],
  ["sa-g", "zoolights-san-francisco-ca", "ZooLights", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-08:00", "2027-01-03T21:30:00-08:00", "94132", "San Francisco", "CA"],
  ["sa-h", "san-san-francisco-ca", "San", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-08:00", "2026-12-12T14:00:00-08:00", "94133", "San Francisco", "CA"]];
const p = commonChecks(assert, BASE, EV);
// San Francisco's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("94123", C.areas("94123", "San Francisco")), "the Marina and the Presidio");
assert.ok(C.order.includes(C.areas("", "San Francisco")) && C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("sfmta.com"), "the local transit note");
assert.ok(!/valleymetro\.org|septa\.org|sdmts\.com|cota\.com|jtafla\.com|vta\.org|charlottenc\.gov\/cats|indygo\.net|wegotransit\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   San Francisco this-weekend page");
