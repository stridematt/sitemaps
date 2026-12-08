// Dallas's this-weekend page (wk-cities/dallas-tx.js). Run: node test/wk-city-dallas-tx.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/dallas-tx";
await loadAllMoves(); freezeClock();
const EV = [
  ["d-a", "holiday-at-the-arboretum-12-days-of-christmas-dallas-tx", "Holiday at the Arboretum: The 12 Days of Christmas", [["2026-11-11", "10:00", "17:00", "2027-01-03"]], false, "Wednesday, November 11, 2026 to Sunday, January 3, 2027", "2026-11-11T10:00:00-06:00", "2027-01-03T17:00:00-06:00", "75218", "Dallas", "TX"],
  ["d-b", "family-holidays-with-the-dso-dallas-tx", "Family Holidays with the DSO", [["2026-12-12", "11:00", "12:30"]], false, "Saturday, December 12, 2026, 11:00 am", "2026-12-12T11:00:00-06:00", "2026-12-12T12:30:00-06:00", "75201", "Dallas", "TX"],
  ["d-c", "dallas-zoo-lights-tx", "Dallas Zoo Lights", [["2026-11-13", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 13, 2026 to Sunday, January 3, 2027", "2026-11-13T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "75203", "Dallas", "TX"],
  ["d-d", "santa-day-at-frontiers-of-flight-museum-dallas-tx", "Santa Day at Frontiers of Flight Museum", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "75209", "Dallas", "TX"],
  ["d-e", "gingerbread-house-decorating-dallas-tx", "Gingerbread House Decorating", [["2026-12-12", "14:00", "15:30"]], true, "Saturday, December 12, 2026, 2:00 pm", "2026-12-12T14:00:00-06:00", "2026-12-12T15:30:00-06:00", "75243", "Dallas", "TX"],
  ["d-f", "texas-christkindl-market-arlington-tx", "Texas Christkindl Market", [["2026-11-27", "11:00", "21:00", "2026-12-23"]], true, "Friday, November 27 to Wednesday, December 23, 2026", "2026-11-27T11:00:00-06:00", "2026-12-23T21:00:00-06:00", "76011", "Arlington", "TX"],
  ["d-g", "christmas-at-gaylord-texan-grapevine-tx", "Christmas at Gaylord Texan", [["2026-11-13", "10:00", "21:00", "2027-01-03"]], false, "Friday, November 13, 2026 to Sunday, January 3, 2027", "2026-11-13T10:00:00-06:00", "2027-01-03T21:00:00-06:00", "76051", "Grapevine", "TX"],
  ["d-h", "prairie-lights-grand-prairie-tx", "Prairie Lights", [["2026-11-26", "18:00", "22:00", "2026-12-31"]], false, "Thursday, November 26 to Thursday, December 31, 2026", "2026-11-26T18:00:00-06:00", "2026-12-31T22:00:00-06:00", "", "Grand Prairie", "TX"]];
const p = commonChecks(assert, BASE, EV);
// Dallas's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.areas("76011", "Arlington"), "Arlington and Grapevine"); assert.equal(C.areas("", "Grand Prairie"), "Arlington and Grapevine");
assert.equal(C.hood("76051", "Arlington and Grapevine"), "Grapevine"); assert.equal(C.hood("76011", "Arlington and Grapevine"), "Arlington and Grand Prairie");
assert.equal(C.hood("75201", "Downtown and Uptown"), "the Arts District and Uptown"); assert.equal(C.areas("75081", "Richardson"), "Around Dallas");
assert.ok(p.includes("dart.org"), "the DART note");
assert.ok(!/Manhattan|borough|Rockefeller|Christkindlmarket Chicago|transitchicago|ridemetro/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "nothing from another city on the page");
console.log("ok   Dallas this-weekend page");
