// Nashville's this-weekend page (wk-cities/nashville-tn.js). Run: node test/wk-city-nashville-tn.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/nashville-tn";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["na-a", "ice-featuring-home-alone-nashville-tn", "ice! featuring \"Home Alone\"", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "37214", "Nashville", "TN"],
  ["na-b", "glow-nashville-tn", "Glow", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "37211", "Nashville", "TN"],
  ["na-c", "santa-nashville-tn", "Santa", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "37210", "Nashville", "TN"],
  ["na-d", "holiday-nashville-tn", "Holiday", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "37203", "Nashville", "TN"],
  ["na-e", "dickens-of-a-christmas-franklin-tn", "Dickens of a Christmas", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "37064", "Franklin", "TN"],
  ["na-f", "nashvillage-nashville-tn", "Nashvillage", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "37201", "Nashville", "TN"],
  ["na-g", "nashville-s-nashville-tn", "Nashville's", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "37219", "Nashville", "TN"],
  ["na-h", "franktown-festival-of-lights-franklin-tn", "FrankTown Festival of Lights", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "37064", "Franklin", "TN"]];
const p = commonChecks(assert, BASE, EV);
// Nashville's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("37208", C.areas("37208", "Nashville")), "Germantown");
assert.ok(C.order.includes(C.areas("", "Nashville")) && C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("wegotransit.com"), "the local transit note");
assert.ok(!/valleymetro\.org|septa\.org|sdmts\.com|cota\.com|jtafla\.com|vta\.org|charlottenc\.gov\/cats|sfmta\.com|indygo\.net/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Nashville this-weekend page");
