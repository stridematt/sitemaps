// Kansas City's this-weekend page (wk-cities/kansas-city-mo.js). Run: node test/wk-city-kansas-city-mo.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/kansas-city-mo";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["ka-a", "holiday-reflections-at-union-station-in-kansas-city-kansas-city-mo", "Holiday Reflections at Union Station in Kansas City", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "64108", "Kansas City", "MO"],
  ["ka-b", "glowild-hidden-treasure-in-kansas-city-kansas-city-mo", "GloWild: Hidden Treasure in Kansas City", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "64132", "Kansas City", "MO"],
  ["ka-c", "evergy-festival-of-lights-at-powell-gardens-kingsville-mo", "Evergy Festival of Lights at Powell Gardens", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "64061", "Kingsville", "MO"],
  ["ka-d", "kansas-city-ballet-kansas-city-mo", "Kansas City Ballet:", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "64108", "Kansas City", "MO"],
  ["ka-e", "crown-center-ice-terrace-in-kansas-city-kansas-city-mo", "Crown Center Ice Terrace in Kansas City", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "64108", "Kansas City", "MO"],
  ["ka-f", "hallmark-christmas-experience-in-kansas-city-kansas-city-mo", "Hallmark Christmas Experience in Kansas City", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "64108", "Kansas City", "MO"],
  ["ka-g", "luminary-walk-overland-park-mo", "Luminary Walk", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "66013", "Overland Park", "MO"],
  ["ka-h", "westport-christmas-market-in-kansas-city-kansas-city-mo", "Westport Christmas Market in Kansas City", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "", "Kansas City", "MO"]];
const p = commonChecks(assert, BASE, EV);
// Kansas City's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("64108", C.areas("64108", "Kansas City")), "Crown Center and Union Station");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("kcstreetcar.org"), "the local transit note");
assert.ok(!/embarkok\.com|mbta\.com|rtcsnv\.com|detroitmi\.gov|ridetarc\.org|wichitatransit\.org|golynx\.com|mta\.maryland\.gov/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Kansas City this-weekend page");
