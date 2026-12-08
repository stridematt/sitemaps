// Los Angeles's this-weekend page (wk-cities/los-angeles-ca.js). Run: node test/wk-city-los-angeles-ca.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/los-angeles-ca";
await loadAllMoves(); freezeClock();
const EV = [
  ["l-a", "nightly-snowfall-at-the-grove-los-angeles-ca", "Nightly Snowfall at The Grove", [["2026-11-17", "17:00", "21:00", "2027-01-03"]], true, "Tuesday, November 17, 2026 to Sunday, January 3, 2027", "2026-11-17T17:00:00-08:00", "2027-01-03T21:00:00-08:00", "90036", "Los Angeles", "CA"],
  ["l-b", "l-a-zoo-lights-los-angeles-ca", "L.A. Zoo Lights", [["2026-11-20", "18:00", "22:00", "2027-01-10"]], false, "Friday, November 20, 2026 to Sunday, January 10, 2027", "2026-11-20T18:00:00-08:00", "2027-01-10T22:00:00-08:00", "90027", "Los Angeles", "CA"],
  ["l-c", "pershing-square-holiday-ice-rink-los-angeles-ca", "Pershing Square Holiday Ice Rink", [["2026-11-12", "10:00", "22:00", "2027-01-03"]], false, "Thursday, November 12, 2026 to Sunday, January 3, 2027", "2026-11-12T10:00:00-08:00", "2027-01-03T22:00:00-08:00", "90013", "Los Angeles", "CA"],
  ["l-d", "swiss-winter-village-at-santa-monica-pier-santa-monica-ca", "Swiss Winter Village at Santa Monica Pier", [["2026-11-18", "12:00", "21:00", "2027-01-03"]], true, "Wednesday, November 18, 2026 to Sunday, January 3, 2027", "2026-11-18T12:00:00-08:00", "2027-01-03T21:00:00-08:00", "90401", "Santa Monica", "CA"],
  ["l-e", "winter-frolic-pasadena-ca", "Winter Frolic at Kidspace", [["2026-11-06", "09:30", "17:00", "2027-01-10"]], false, "Friday, November 6, 2026 to Sunday, January 10, 2027", "2026-11-06T09:30:00-08:00", "2027-01-10T17:00:00-08:00", "91103", "Pasadena", "CA"],
  ["l-f", "sensitive-santa-northridge-los-angeles-ca", "Sensitive Santa at We Rock the Spectrum Northridge", [["2026-12-12", "09:00", "11:00"]], true, "Saturday, December 12, 2026, 9:00 to 11:00 am", "2026-12-12T09:00:00-08:00", "2026-12-12T11:00:00-08:00", "91324", "Los Angeles", "CA"],
  ["l-g", "king-harbor-holiday-boat-parade-redondo-beach-ca", "King Harbor Holiday Boat Parade", [["2026-12-12", "17:30", "19:30"]], true, "Saturday, December 12, 2026, 5:30 to 7:30 pm", "2026-12-12T17:30:00-08:00", "2026-12-12T19:30:00-08:00", "90277", "Redondo Beach", "CA"],
  ["l-h", "holidays-at-the-disneyland-resort-anaheim-ca", "Holidays at the Disneyland Resort", [["2026-11-13", "08:00", "23:00", "2027-01-06"]], false, "Friday, November 13, 2026 to Wednesday, January 6, 2027", "2026-11-13T08:00:00-08:00", "2027-01-06T23:00:00-08:00", "92802", "Anaheim", "CA"]];
const p = commonChecks(assert, BASE, EV);
// LA's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.areas("90036", "Los Angeles"), "Hollywood and Mid-City"); assert.equal(C.hood("90036", "Hollywood and Mid-City"), "Mid-City and The Grove");
assert.equal(C.hood("90027", "Hollywood and Mid-City"), "Hollywood and Griffith Park");
assert.equal(C.areas("91355", "Valencia"), "San Fernando Valley"); assert.equal(C.hood("91355", "San Fernando Valley"), "Santa Clarita");
assert.equal(C.areas("90802", "Long Beach"), "South Bay and Long Beach"); assert.equal(C.hood("90802", "South Bay and Long Beach"), "Long Beach");
assert.equal(C.areas("91210", "Glendale"), "Pasadena and the Foothills"); assert.equal(C.areas("92802", "Anaheim"), "Around LA");
assert.equal(C.areas("", "Santa Monica"), "Westside");
assert.ok(p.includes("metro.net"), "the Metro note");
assert.ok(!/Manhattan|borough|Rockefeller|Christkindl|transitchicago|ridemetro/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "nothing from New York, Chicago or Houston on the page");
console.log("ok   Los Angeles this-weekend page");
