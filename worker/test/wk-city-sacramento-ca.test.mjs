// Sacramento's this-weekend page (wk-cities/sacramento-ca.js). Run: node test/wk-city-sacramento-ca.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/sacramento-ca";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["sa-a", "the-polar-express-train-ride-in-sacramento-sacramento-ca", "THE POLAR EXPRESS Train Ride in Sacramento", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-08:00", "2027-01-03T21:30:00-08:00", "", "Sacramento", "CA"],
  ["sa-b", "downtown-sacramento-ice-rink-in-sacramento-sacramento-ca", "Downtown Sacramento Ice Rink in Sacramento", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-08:00", "2026-12-12T14:00:00-08:00", "", "Sacramento", "CA"],
  ["sa-c", "theatre-of-sacramento-ca", "Theatre of", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-08:00", "2026-12-13T16:00:00-08:00", "", "Sacramento", "CA"],
  ["sa-d", "breakfast-with-sacramento-ca", "Breakfast with", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-08:00", "2027-01-03T21:30:00-08:00", "95814", "Sacramento", "CA"],
  ["sa-e", "imaginarium-at-cal-expo-in-sacramento-sacramento-ca", "Imaginarium at Cal Expo in Sacramento", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-08:00", "2026-12-12T14:00:00-08:00", "95815", "Sacramento", "CA"],
  ["sa-f", "fab-40-sacramento-ca", "Fab 40", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-08:00", "2026-12-13T16:00:00-08:00", "95818", "Sacramento", "CA"],
  ["sa-g", "holidays-at-koobs-with-dinosaurs-sacramento-ca", "Holidays at Koobs…with Dinosaurs!", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-08:00", "2027-01-03T21:30:00-08:00", "95826", "Sacramento", "CA"],
  ["sa-h", "community-christmas-tree-lighting-in-folsom-folsom-ca", "Community Christmas Tree Lighting in Folsom", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-08:00", "2026-12-12T14:00:00-08:00", "95630", "Folsom", "CA"]];
const p = commonChecks(assert, BASE, EV);
// Sacramento's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("95814", C.areas("95814", "Sacramento")), "Downtown and Old Sacramento");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("sacrt.com"), "the local transit note");
assert.ok(!/go\-rts\.com|ridedart\.com|catchacat\.org|metrostlouis\.org|cityutilities\.net|rideprt\.org|rrmetro\.org|rtd\-denver\.com|metra\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Sacramento this-weekend page");
