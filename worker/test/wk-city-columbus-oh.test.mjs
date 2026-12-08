// Columbus's this-weekend page (wk-cities/columbus-oh.js). Run: node test/wk-city-columbus-oh.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/columbus-oh";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["co-a", "wildlights-powell-oh", "Wildlights", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "43065", "Powell", "OH"],
  ["co-b", "conservatory-columbus-oh", "Conservatory", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "43203", "Columbus", "OH"],
  ["co-c", "wanderlights-columbus-oh", "Wanderlights", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "43215", "Columbus", "OH"],
  ["co-d", "christkindlmarkt-dublin-oh", "Christkindlmarkt", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "", "Dublin", "OH"],
  ["co-e", "christmas-at-the-mansion-at-bryn-du-granville-oh", "Christmas at the Mansion at Bryn Du", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "43023", "Granville", "OH"],
  ["co-f", "balletmet-s-columbus-oh", "BalletMet’s", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "43215", "Columbus", "OH"],
  ["co-g", "huntington-columbus-oh", "Huntington", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "", "Columbus", "OH"],
  ["co-h", "winter-columbus-oh", "Winter", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "43227", "Columbus", "OH"]];
const p = commonChecks(assert, BASE, EV);
// Columbus's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("43206", C.areas("43206", "Columbus")), "German Village");
assert.ok(C.order.includes(C.areas("", "Columbus")) && C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("cota.com"), "the local transit note");
assert.ok(!/valleymetro\.org|septa\.org|sdmts\.com|jtafla\.com|vta\.org|charlottenc\.gov\/cats|sfmta\.com|indygo\.net|wegotransit\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Columbus this-weekend page");
