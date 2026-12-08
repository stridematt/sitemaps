// Cincinnati's this-weekend page (wk-cities/cincinnati-oh.js). Run: node test/wk-city-cincinnati-oh.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/cincinnati-oh";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["ci-a", "pnc-festival-of-lights-in-cincinnati-cincinnati-oh", "PNC Festival of Lights in Cincinnati", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "45220", "Cincinnati", "OH"],
  ["ci-b", "holiday-junction-featuring-the-duke-energy-holiday-trains-in-cincinnat-cincinnati-oh", "Holiday Junction featuring the Duke Energy Holiday Trains in Cincinnati", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "45203", "Cincinnati", "OH"],
  ["ci-c", "cincinnati-christkindlmarkt-in-cincinnati-cincinnati-oh", "Cincinnati Christkindlmarkt in Cincinnati", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "45202", "Cincinnati", "OH"],
  ["ci-d", "the-shillito-s-elves-in-cincinnati-cincinnati-oh", "The Shillito's Elves in Cincinnati", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "45202", "Cincinnati", "OH"],
  ["ci-e", "the-nutcracker-in-cincinnati-cincinnati-oh", "The Nutcracker in Cincinnati", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "45202", "Cincinnati", "OH"],
  ["ci-f", "scuba-santa-s-water-wonderland-in-newport-newport-oh", "Scuba Santa's Water Wonderland in Newport", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "41071", "Newport", "OH"],
  ["ci-g", "pyramid-hill-lights-in-hamilton-hamilton-oh", "Pyramid Hill Lights in Hamilton", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "45013", "Hamilton", "OH"],
  ["ci-h", "winter-walk-in-independence-independence-oh", "Winter Walk in Independence", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "41051", "Independence", "OH"]];
const p = commonChecks(assert, BASE, EV);
// Cincinnati's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("45202", C.areas("45202", "Cincinnati")), "Downtown and Over-the-Rhine");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("go-metro.com"), "the local transit note");
assert.ok(!/godurhamtransit\.org|maxtransit\.org|accgov\.com\/transit|Montgomery\ Area\ Transit\ System|ridetrinitymetro\.org|valleymetro\.org|gohrt\.com|cata\.org/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Cincinnati this-weekend page");
