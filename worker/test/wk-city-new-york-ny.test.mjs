// New York City's this-weekend page (wk-cities/new-york-ny.js), through the same checks as every city. The deeper NYC
// tests (sections, booking, schema, sharing) are in test/wkmove.test.mjs. Run: node test/wk-city-new-york-ny.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/new-york-ny";
await loadAllMoves(); freezeClock();
const EV = [
  ["n-a", "the-rink-at-rockefeller-center-new-york-ny", "Christmas Tree at Rockefeller Center", [["2026-12-02", "06:00", "23:59", "2027-01-08"]], true, "Wednesday, December 2, 2026 to Friday, January 8, 2027", "2026-12-02T06:00:00-05:00", "2027-01-08T23:59:00-05:00", "10111", "New York", "NY"],
  ["n-b", "santa-breakfast-brooklyn-ny", "Breakfast with Santa in Brooklyn", [["2026-12-12", "10:00", "11:30"], ["2026-12-13", "10:00", "11:30"]], false, "Saturday, December 12 and Sunday, December 13, 2026", "2026-12-12T10:00:00-05:00", "2026-12-12T11:30:00-05:00", "11201", "Brooklyn", "NY"],
  ["n-c", "holiday-lights-bronx-zoo-ny", "Holiday Lights at the Bronx Zoo", [["2026-11-21", "16:30", "21:00", "2026-12-13"]], false, "Saturday, November 21 to Sunday, December 13, 2026", "2026-11-21T16:30:00-05:00", "2026-12-13T21:00:00-05:00", "10460", "Bronx", "NY"],
  ["n-d", "nutcracker-new-york-ny", "Nutcracker at Lincoln Center", [["2026-12-13", "15:00", "17:00"]], false, "Sunday, December 13, 2026, 3:00 to 5:00 pm", "2026-12-13T15:00:00-05:00", "2026-12-13T17:00:00-05:00", "10023", "New York", "NY"],
  ["n-e", "tree-lighting-staten-island-ny", "Staten Island Tree Lighting", [["2026-12-12", "17:00", "19:00"]], true, "Saturday, December 12, 2026, 5:00 to 7:00 pm", "2026-12-12T17:00:00-05:00", "2026-12-12T19:00:00-05:00", "10301", "Staten Island", "NY"]];
const p = commonChecks(assert, BASE, EV);
assert.ok(p.includes("mta.info"), "the MTA note");
assert.ok(!/Christkindlmarket|transitchicago/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "nothing from Chicago on the page");
console.log("ok   New York City this-weekend page");
