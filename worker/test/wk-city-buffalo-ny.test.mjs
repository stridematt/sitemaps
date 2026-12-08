// Buffalo's this-weekend page (wk-cities/buffalo-ny.js). Run: node test/wk-city-buffalo-ny.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/buffalo-ny";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["bu-a", "poinsettias-after-dark-in-buffalo-buffalo-ny", "Poinsettias After Dark in Buffalo", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "14218", "Buffalo", "NY"],
  ["bu-b", "holiday-pops-in-buffalo-buffalo-ny", "Holiday Pops in Buffalo", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "14201", "Buffalo", "NY"],
  ["bu-c", "disney-s-frozen-in-buffalo-buffalo-ny", "Disney's Frozen in Buffalo", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "14202", "Buffalo", "NY"],
  ["bu-d", "santa-land-2026-orchard-park-ny", "Santa Land 2026", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "", "Orchard Park", "NY"],
  ["bu-e", "winter-carnival-in-west-seneca-west-seneca-ny", "Winter Carnival in West Seneca", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "", "West Seneca", "NY"],
  ["bu-f", "breakfast-with-buffalo-ny", "Breakfast with", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "14214", "Buffalo", "NY"],
  ["bu-g", "graham-cracker-houses-in-lackawanna-lackawanna-ny", "Graham Cracker Houses in Lackawanna", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "14218", "Lackawanna", "NY"],
  ["bu-h", "stories-with-hamburg-ny", "Stories with", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "", "Hamburg", "NY"]];
const p = commonChecks(assert, BASE, EV);
// Buffalo's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("14202", C.areas("14202", "Buffalo")), "Downtown and the West Side");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("metro.nfta.com"), "the local transit note");
assert.ok(!/sanjoaquinrtd\.com|sbtranspo\.com|fresno\.gov\/transportation\/fax|riderta\.com|topekametro\.org|sonomamarintrain\.org|Area\ Regional\ Transit|votran\.org|pacebus\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Buffalo this-weekend page");
