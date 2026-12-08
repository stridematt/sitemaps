// St. Louis's this-weekend page (wk-cities/st-louis-mo.js). Run: node test/wk-city-st-louis-mo.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/st-louis-mo";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["st-a", "the-polar-express-train-ride-in-st-louis-st-louis-mo", "THE POLAR EXPRESS Train Ride in St. Louis", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "63103", "St. Louis", "MO"],
  ["st-b", "wild-lights-in-st-louis-st-louis-mo", "Wild Lights in St. Louis", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "63110", "St. Louis", "MO"],
  ["st-c", "garden-glow-in-st-louis-st-louis-mo", "Garden Glow in St. Louis", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "63110", "St. Louis", "MO"],
  ["st-d", "winterfest-at-kiener-plaza-in-st-louis-st-louis-mo", "Winterfest at Kiener Plaza in St. Louis", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "63101", "St. Louis", "MO"],
  ["st-e", "saint-charles-christmas-traditions-in-st-charles-st-charles-mo", "Saint Charles Christmas Traditions in St. Charles", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "63301", "St. Charles", "MO"],
  ["st-f", "weirdly-wonderful-holidays-in-st-louis-st-louis-mo", "Weirdly Wonderful Holidays in St. Louis", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "63103", "St. Louis", "MO"],
  ["st-g", "belleville-christkindlmarkt-in-belleville-belleville-mo", "Belleville Christkindlmarkt in Belleville", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "62220", "Belleville", "MO"],
  ["st-h", "story-time-with-mrs-claus-and-santa-in-kirkwood-kirkwood-mo", "Story Time with Mrs. Claus and Santa in Kirkwood", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "63122", "Kirkwood", "MO"]];
const p = commonChecks(assert, BASE, EV);
// St. Louis's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("63103", C.areas("63103", "St. Louis")), "Downtown and Union Station");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("metrostlouis.org"), "the local transit note");
assert.ok(!/go\-rts\.com|ridedart\.com|catchacat\.org|sacrt\.com|cityutilities\.net|rideprt\.org|rrmetro\.org|rtd\-denver\.com|metra\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   St. Louis this-weekend page");
