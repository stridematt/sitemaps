// Milwaukee's this-weekend page (wk-cities/milwaukee-wi.js). Run: node test/wk-city-milwaukee-wi.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/milwaukee-wi";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["mi-a", "santa-s-special-evening-christmas-trains-at-east-troy-railroad-museum-east-troy-wi", "Santa’s Special Evening Christmas Trains at East Troy Railroad Museum", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "53120", "East Troy", "WI"],
  ["mi-b", "home-for-the-holidays-at-old-world-wisconsin-eagle-wi", "Home for the Holidays at Old World Wisconsin", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "", "Eagle", "WI"],
  ["mi-c", "milwaukee-ballet-milwaukee-wi", "Milwaukee Ballet:", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "53202", "Milwaukee", "WI"],
  ["mi-d", "a-christmas-carol-at-milwaukee-rep-in-milwaukee-milwaukee-wi", "A Christmas Carol at Milwaukee Rep in Milwaukee", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "53202", "Milwaukee", "WI"],
  ["mi-e", "european-village-alive-milwaukee-wi", "European Village Alive!", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "53233", "Milwaukee", "WI"],
  ["mi-f", "wild-lights-in-milwaukee-milwaukee-wi", "Wild Lights in Milwaukee", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "53226", "Milwaukee", "WI"],
  ["mi-g", "falls-christkindl-market-in-menomonee-falls-menomonee-falls-wi", "Falls Christkindl Market in Menomonee Falls", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "53051", "Menomonee Falls", "WI"],
  ["mi-h", "candy-cane-lane-in-west-allis-in-west-allis-west-allis-wi", "Candy Cane Lane in West Allis in West Allis", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "", "West Allis", "WI"]];
const p = commonChecks(assert, BASE, EV);
// Milwaukee's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("53202", C.areas("53202", "Milwaukee")), "Downtown and the Third Ward");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("ridemcts.com"), "the local transit note");
assert.ok(!/psta\.net|ridetherapid\.org|goraleigh\.org|leegov\.com|miamidade\.gov|dart\.org|ridegrtc\.com|palmtran\.org|cabq\.gov/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Milwaukee this-weekend page");
