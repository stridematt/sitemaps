// Jacksonville's this-weekend page (wk-cities/jacksonville-fl.js). Run: node test/wk-city-jacksonville-fl.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/jacksonville-fl";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["ja-a", "st-augustine-nights-of-lights-st-augustine-fl", "St. Augustine Nights of Lights", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "32084", "St. Augustine", "FL"],
  ["ja-b", "glowing-jacksonville-fl", "Glowing", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "32225", "Jacksonville", "FL"],
  ["ja-c", "zoolights-jacksonville-fl", "ZOOLights", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "32218", "Jacksonville", "FL"],
  ["ja-d", "deck-the-chairs-jacksonville-beach-fl", "Deck the Chairs", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "32250", "Jacksonville Beach", "FL"],
  ["ja-e", "24th-jacksonville-fl", "24th", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "32206", "Jacksonville", "FL"],
  ["ja-f", "luminaria-jacksonville-fl", "Luminaria", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "32204", "Jacksonville", "FL"],
  ["ja-g", "the-nutcracker-ballet-saturday-jacksonville-fl", "The Nutcracker Ballet, Saturday", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "32207", "Jacksonville", "FL"],
  ["ja-h", "dickens-on-centre-christmas-market-and-festival-fernandina-beach-fl", "Dickens on Centre Christmas Market and Festival", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "32034", "Fernandina Beach", "FL"]];
const p = commonChecks(assert, BASE, EV);
// Jacksonville's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("32207", C.areas("32207", "Jacksonville")), "San Marco and the Southbank");
assert.ok(C.order.includes(C.areas("", "Jacksonville")) && C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("jtafla.com"), "the local transit note");
assert.ok(!/valleymetro\.org|septa\.org|sdmts\.com|cota\.com|vta\.org|charlottenc\.gov\/cats|sfmta\.com|indygo\.net|wegotransit\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Jacksonville this-weekend page");
