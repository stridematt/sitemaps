// Fort Worth's this-weekend page (wk-cities/fort-worth-tx.js). Run: node test/wk-city-fort-worth-tx.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/fort-worth-tx";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["fo-a", "santa-s-north-pole-express-in-grapevine-grapevine-tx", "Santa’s North Pole Express in Grapevine", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "76051", "Grapevine", "TX"],
  ["fo-b", "christmas-in-the-fort-worth-tx", "Christmas in the", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "", "Fort Worth", "TX"],
  ["fo-c", "stockyards-rodeo-rink-in-fort-worth-fort-worth-tx", "Stockyards Rodeo Rink in Fort Worth", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "", "Fort Worth", "TX"],
  ["fo-d", "photos-with-fort-worth-tx", "Photos with", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "", "Fort Worth", "TX"],
  ["fo-e", "the-nutcracker-in-fort-worth-fort-worth-tx", "The Nutcracker in Fort Worth", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "76102", "Fort Worth", "TX"],
  ["fo-f", "holiday-in-the-arlington-tx", "Holiday in the", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "", "Arlington", "TX"],
  ["fo-g", "las-posadas-mini-pi-atas-fort-worth-tx", "Las Posadas Mini Piñatas", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "76108", "Fort Worth", "TX"],
  ["fo-h", "super-kids-santa-visits-in-mansfield-mansfield-tx", "SUPER Kids Santa Visits in Mansfield", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "76063", "Mansfield", "TX"]];
const p = commonChecks(assert, BASE, EV);
// Fort Worth's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("76102", C.areas("76102", "Fort Worth")), "Downtown and the Stockyards");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("ridetrinitymetro.org"), "the local transit note");
assert.ok(!/godurhamtransit\.org|maxtransit\.org|accgov\.com\/transit|Montgomery\ Area\ Transit\ System|go\-metro\.com|valleymetro\.org|gohrt\.com|cata\.org/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Fort Worth this-weekend page");
