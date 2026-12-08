// Des Moines's this-weekend page (wk-cities/des-moines-ia.js). Run: node test/wk-city-des-moines-ia.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/des-moines-ia";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["de-a", "miracle-on-86th-street-urbandale-ia", "Miracle on 86th Street:", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "", "Urbandale", "IA"],
  ["de-b", "christmas-at-terrace-hill-des-moines-ia", "Christmas at Terrace Hill", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "50312", "Des Moines", "IA"],
  ["de-c", "dome-for-the-des-moines-ia", "Dome for the", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "50309", "Des Moines", "IA"],
  ["de-d", "ballet-des-moines-des-moines-ia", "Ballet Des Moines:", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "", "Des Moines", "IA"],
  ["de-e", "christkindlmarket-des-moines-in-des-moines-des-moines-ia", "Christkindlmarket Des Moines in Des Moines", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "50309", "Des Moines", "IA"],
  ["de-f", "jingle-in-the-west-des-moines-ia", "Jingle in the", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "50265", "West Des Moines", "IA"],
  ["de-g", "uptown-wonderlights-in-ankeny-ankeny-ia", "Uptown Wonderlights in Ankeny", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "", "Ankeny", "IA"],
  ["de-h", "gingerbread-architecture-workshop-at-the-des-moines-heritage-center-des-moines-ia", "Gingerbread Architecture Workshop at the Des Moines Heritage Center", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "50309", "Des Moines", "IA"]];
const p = commonChecks(assert, BASE, EV);
// Des Moines's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("50309", C.areas("50309", "Des Moines")), "The East Village and Downtown");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("ridedart.com"), "the local transit note");
assert.ok(!/go\-rts\.com|catchacat\.org|sacrt\.com|metrostlouis\.org|cityutilities\.net|rideprt\.org|rrmetro\.org|rtd\-denver\.com|metra\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Des Moines this-weekend page");
