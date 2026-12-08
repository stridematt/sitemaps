// Scottsdale's this-weekend page (wk-cities/scottsdale-az.js). Run: node test/wk-city-scottsdale-az.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/scottsdale-az";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["sc-a", "holiday-lights-at-mccormick-stillman-scottsdale-az", "Holiday Lights at McCormick-Stillman", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-07:00", "2027-01-03T21:30:00-07:00", "85250", "Scottsdale", "AZ"],
  ["sc-b", "christmas-at-the-scottsdale-az", "Christmas at the", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-07:00", "2026-12-12T14:00:00-07:00", "85255", "Scottsdale", "AZ"],
  ["sc-c", "breakfast-with-santa-at-the-westin-kierland-scottsdale-az", "Breakfast with Santa at The Westin Kierland", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-07:00", "2026-12-13T16:00:00-07:00", "85254", "Scottsdale", "AZ"],
  ["sc-d", "photos-with-scottsdale-az", "Photos with", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-07:00", "2027-01-03T21:30:00-07:00", "85254", "Scottsdale", "AZ"],
  ["sc-e", "polar-express-storytime-in-scottsdale-scottsdale-az", "Polar Express Storytime in Scottsdale", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-07:00", "2026-12-12T14:00:00-07:00", "85255", "Scottsdale", "AZ"],
  ["sc-f", "nutcracker-ballet-storytime-at-civic-center-library-in-scottsdale-scottsdale-az", "Nutcracker Ballet Storytime at Civic Center Library in Scottsdale", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-07:00", "2026-12-13T16:00:00-07:00", "85251", "Scottsdale", "AZ"],
  ["sc-g", "meet-santa-at-the-farmers-market-in-scottsdale-scottsdale-az", "Meet Santa at the Farmers Market in Scottsdale", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-07:00", "2027-01-03T21:30:00-07:00", "", "Scottsdale", "AZ"],
  ["sc-h", "candie-s-characters-holiday-carnival-in-scottsdale-scottsdale-az", "Candie’s Characters Holiday Carnival in Scottsdale", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-07:00", "2026-12-12T14:00:00-07:00", "85256", "Scottsdale", "AZ"]];
const p = commonChecks(assert, BASE, EV);
// Scottsdale's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("85251", C.areas("85251", "Scottsdale")), "Old Town Scottsdale");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("valleymetro.org"), "the local transit note");
assert.ok(!/godurhamtransit\.org|maxtransit\.org|accgov\.com\/transit|Montgomery\ Area\ Transit\ System|go\-metro\.com|ridetrinitymetro\.org|gohrt\.com|cata\.org/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Scottsdale this-weekend page");
