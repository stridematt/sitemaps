// Savannah's this-weekend page (wk-cities/savannah-ga.js). Run: node test/wk-city-savannah-ga.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/savannah-ga";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["sa-a", "savannah-santa-train-in-savannah-savannah-ga", "Savannah Santa Train in Savannah", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "31401", "Savannah", "GA"],
  ["sa-b", "wild-lights-holiday-trail-at-oatland-island-in-savannah-savannah-ga", "Wild Lights Holiday Trail at Oatland Island in Savannah", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "31410", "Savannah", "GA"],
  ["sa-c", "lighted-christmas-street-parade-in-savannah-savannah-ga", "Lighted Christmas Street Parade in Savannah", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "31401", "Savannah", "GA"],
  ["sa-d", "festival-of-savannah-ga", "Festival of", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "31401", "Savannah", "GA"],
  ["sa-e", "savannah-christmas-market-in-savannah-savannah-ga", "Savannah Christmas Market in Savannah", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "31401", "Savannah", "GA"],
  ["sa-f", "tybee-island-christmas-parade-of-lights-in-tybee-island-tybee-island-ga", "Tybee Island Christmas Parade of Lights in Tybee Island", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "31328", "Tybee Island", "GA"],
  ["sa-g", "savannah-ice-rink-at-tanger-outlets-in-pooler-pooler-ga", "Savannah Ice Rink at Tanger Outlets in Pooler", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "31322", "Pooler", "GA"],
  ["sa-h", "a-very-maritime-holiday-party-at-ships-of-the-sea-in-savannah-savannah-ga", "A Very Maritime Holiday Party at Ships of the Sea in Savannah", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "31401", "Savannah", "GA"]];
const p = commonChecks(assert, BASE, EV);
// Savannah's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("31401", C.areas("31401", "Savannah")), "The Historic District and River Street");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("catchacat.org"), "the local transit note");
assert.ok(!/go\-rts\.com|ridedart\.com|sacrt\.com|metrostlouis\.org|cityutilities\.net|rideprt\.org|rrmetro\.org|rtd\-denver\.com|metra\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Savannah this-weekend page");
