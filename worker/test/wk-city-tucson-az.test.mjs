// Tucson's this-weekend page (wk-cities/tucson-az.js). Run: node test/wk-city-tucson-az.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/tucson-az";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["tu-a", "winterhaven-festival-of-lights-in-tucson-tucson-az", "Winterhaven Festival of Lights in Tucson", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-07:00", "2027-01-03T21:30:00-07:00", "85716", "Tucson", "AZ"],
  ["tu-b", "zoolights-holiday-magic-at-reid-park-zoo-in-tucson-tucson-az", "ZooLights: Holiday Magic at Reid Park Zoo in Tucson", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-07:00", "2026-12-12T14:00:00-07:00", "85716", "Tucson", "AZ"],
  ["tu-c", "christmas-balloon-glow-at-pima-air-and-space-museum-in-tucson-tucson-az", "Christmas Balloon Glow at Pima Air and Space Museum in Tucson", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-07:00", "2026-12-13T16:00:00-07:00", "85756", "Tucson", "AZ"],
  ["tu-d", "las-posadas-navidenas-tucson-az", "Las Posadas Navidenas", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-07:00", "2027-01-03T21:30:00-07:00", "85713", "Tucson", "AZ"],
  ["tu-e", "yuletide-at-old-tucson-in-tucson-tucson-az", "Yuletide at Old Tucson in Tucson", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-07:00", "2026-12-12T14:00:00-07:00", "85735", "Tucson", "AZ"],
  ["tu-f", "snov-an-oro-valley-holiday-event-oro-valley-az", "SnOV: An Oro Valley Holiday Event", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-07:00", "2026-12-13T16:00:00-07:00", "85737", "Oro Valley", "AZ"],
  ["tu-g", "ballet-tucson-s-the-nutcracker-at-linda-ronstadt-music-hall-in-tucson-tucson-az", "Ballet Tucson's The Nutcracker at Linda Ronstadt Music Hall in Tucson", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-07:00", "2027-01-03T21:30:00-07:00", "85701", "Tucson", "AZ"],
  ["tu-h", "winterfest-at-sahuarita-town-hall-sahuarita-az", "Winterfest at Sahuarita Town Hall", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-07:00", "2026-12-12T14:00:00-07:00", "85629", "Sahuarita", "AZ"]];
const p = commonChecks(assert, BASE, EV);
// Tucson's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("85716", C.areas("85716", "Tucson")), "Central and Midtown");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("suntran.com"), "the local transit note");
assert.ok(!/Siesta\ Key\ Breeze|akronmetro\.org|gohart\.org|brcats\.com|wstransit\.com|redrosetransit\.com|trimet\.org|rtcwashoe\.com|norta\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Tucson this-weekend page");
