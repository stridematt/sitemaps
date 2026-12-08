// Phoenix's this-weekend page (wk-cities/phoenix-az.js). Run: node test/wk-city-phoenix-az.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/phoenix-az";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["ph-a", "las-phoenix-az", "Las", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-07:00", "2027-01-03T21:30:00-07:00", "85008", "Phoenix", "AZ"],
  ["ph-b", "zoolights-phoenix-az", "ZooLights", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-07:00", "2026-12-12T14:00:00-07:00", "85008", "Phoenix", "AZ"],
  ["ph-c", "mesa-santa-express-mesa-az", "Mesa Santa Express", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-07:00", "2026-12-13T16:00:00-07:00", "85203", "Mesa", "AZ"],
  ["ph-d", "holidays-at-the-phoenix-az", "Holidays at the", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-07:00", "2027-01-03T21:30:00-07:00", "85004", "Phoenix", "AZ"],
  ["ph-e", "christmas-at-the-princess-scottsdale-az", "Christmas at the Princess", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-07:00", "2026-12-12T14:00:00-07:00", "85255", "Scottsdale", "AZ"],
  ["ph-f", "world-of-illumination-candy-rush-phoenix-az", "World of Illumination: Candy Rush", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-07:00", "2026-12-13T16:00:00-07:00", "85037", "Phoenix", "AZ"],
  ["ph-g", "phoenix-ballet-phoenix-az", "Phoenix Ballet:", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-07:00", "2027-01-03T21:30:00-07:00", "85003", "Phoenix", "AZ"],
  ["ph-h", "christmas-phoenix-az", "Christmas", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-07:00", "2026-12-12T14:00:00-07:00", "85048", "Phoenix", "AZ"]];
const p = commonChecks(assert, BASE, EV);
// Phoenix's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("85255", C.areas("85255", "Phoenix")), "Scottsdale");
assert.ok(C.order.includes(C.areas("", "Phoenix")) && C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("valleymetro.org"), "the local transit note");
assert.ok(!/septa\.org|sdmts\.com|cota\.com|jtafla\.com|vta\.org|charlottenc\.gov\/cats|sfmta\.com|indygo\.net|wegotransit\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Phoenix this-weekend page");
