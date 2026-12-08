// Lansing's this-weekend page (wk-cities/lansing-mi.js). Run: node test/wk-city-lansing-mi.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/lansing-mi";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["la-a", "wonderland-of-lansing-mi", "Wonderland of", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "48912", "Lansing", "MI"],
  ["la-b", "holiday-nights-of-lights-at-frances-park-in-lansing-lansing-mi", "Holiday Nights of Lights at Frances Park in Lansing", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "", "Lansing", "MI"],
  ["la-c", "the-hip-hop-nutcracker-in-east-lansing-east-lansing-mi", "The Hip Hop Nutcracker in East Lansing", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "", "East Lansing", "MI"],
  ["la-d", "sensory-friendly-shows-season-of-light-east-lansing-mi", "Sensory Friendly Shows: Season of Light &", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "48824", "East Lansing", "MI"],
  ["la-e", "lights-festival-in-grand-ledge-grand-ledge-mi", "Lights Festival in Grand Ledge", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "", "Grand Ledge", "MI"],
  ["la-f", "winter-wonder-llama-rama-lansing-mi", "Winter Wonder Llama-rama", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "48912", "Lansing", "MI"],
  ["la-g", "gingerbread-house-decorating-in-williamston-williamston-mi", "Gingerbread House Decorating in Williamston", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "48895", "Williamston", "MI"],
  ["la-h", "ho-ho-ho-santa-is-coming-to-the-library-dewitt-mi", "Ho! Ho! Ho! Santa is coming to the Library!", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "48820", "DeWitt", "MI"]];
const p = commonChecks(assert, BASE, EV);
// Lansing's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("48912", C.areas("48912", "Lansing")), "Lansing");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("cata.org"), "the local transit note");
assert.ok(!/godurhamtransit\.org|maxtransit\.org|accgov\.com\/transit|Montgomery\ Area\ Transit\ System|go\-metro\.com|ridetrinitymetro\.org|valleymetro\.org|gohrt\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Lansing this-weekend page");
