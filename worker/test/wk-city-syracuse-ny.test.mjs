// Syracuse's this-weekend page (wk-cities/syracuse-ny.js). Run: node test/wk-city-syracuse-ny.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/syracuse-ny";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["sy-a", "lights-on-the-liverpool-ny", "Lights on the", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "13088", "Liverpool", "NY"],
  ["sy-b", "gingerbread-gallery-in-syracuse-syracuse-ny", "Gingerbread Gallery in Syracuse", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "13202", "Syracuse", "NY"],
  ["sy-c", "holiday-pops-in-syracuse-syracuse-ny", "Holiday Pops in Syracuse", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "13202", "Syracuse", "NY"],
  ["sy-d", "the-nutcracker-in-syracuse-syracuse-ny", "The Nutcracker in Syracuse", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "13202", "Syracuse", "NY"],
  ["sy-e", "the-snowman-in-syracuse-syracuse-ny", "The Snowman in Syracuse", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "13203", "Syracuse", "NY"],
  ["sy-f", "breakfast-with-santa-in-baldwinsville-baldwinsville-ny", "Breakfast With Santa in Baldwinsville", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "13027", "Baldwinsville", "NY"],
  ["sy-g", "pictures-with-santa-fayetteville-ny", "Pictures with Santa!", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "13066", "Fayetteville", "NY"],
  ["sy-h", "gingerbread-house-class-in-baldwinsville-baldwinsville-ny", "Gingerbread House Class in Baldwinsville", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "13027", "Baldwinsville", "NY"]];
const p = commonChecks(assert, BASE, EV);
// Syracuse's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("13202", C.areas("13202", "Syracuse")), "Downtown Syracuse");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("centro.org"), "the local transit note");
assert.ok(!/sportran\.org|matatransit\.com|gohrt\.com|riversidetransit\.com|ometro\.com|valleymetro\.org|metrotransit\.org|Green\ Line\ light\ rail|cttransit\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Syracuse this-weekend page");
