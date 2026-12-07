// Chicago's this-weekend page (wk-cities/chicago-il.js). Copy this file for a new city: change BASE and the events
// (real-looking ones in the city's own areas, one for the landmark if it has one). Run: node test/wk-city-chicago-il.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/chicago-il";
await loadAllMoves(); freezeClock();
const EV = [
  ["c-a", "christkindlmarket-chicago-il", "Christkindlmarket Chicago", [["2026-11-20", "11:00", "21:00", "2026-12-24"]], true, "Friday, November 20 to Thursday, December 24, 2026", "2026-11-20T11:00:00-06:00", "2026-12-24T21:00:00-06:00", "60602", "Chicago", "IL"],
  ["c-b", "zoolights-chicago-il", "ZooLights at Lincoln Park Zoo", [["2026-11-27", "16:30", "21:00", "2027-01-03"]], true, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T16:30:00-06:00", "2027-01-03T21:00:00-06:00", "60614", "Chicago", "IL"],
  ["c-c", "nutcracker-chicago-il", "The Nutcracker at the Auditorium", [["2026-12-12", "14:00", "16:00"], ["2026-12-13", "14:00", "16:00"]], false, "Saturday, December 12 and Sunday, December 13, 2026", "2026-12-12T14:00:00-06:00", "2026-12-12T16:00:00-06:00", "60605", "Chicago", "IL"],
  ["c-d", "santa-at-900-chicago-il", "Santa at 900", [["2026-12-12", "10:00", "13:00"]], true, "Saturday, December 12, 2026, 10:00 am to 1:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T13:00:00-06:00", "60611", "Chicago", "IL"],
  ["c-e", "holiday-homecoming-st-charles-il", "St. Charles Holiday Homecoming", [["2026-12-12", "17:00", "19:00"]], true, "Saturday, December 12, 2026, 5:00 to 7:00 pm", "2026-12-12T17:00:00-06:00", "2026-12-12T19:00:00-06:00", "60174", "St. Charles", "IL"],
  ["c-f", "pilsen-posadas-chicago-il", "Posadas in Pilsen", [["2026-12-13", "18:00", "20:00"]], true, "Sunday, December 13, 2026, 6:00 to 8:00 pm", "2026-12-13T18:00:00-06:00", "2026-12-13T20:00:00-06:00", "60608", "Chicago", "IL"]];
const p = commonChecks(assert, BASE, EV);
// Chicago's own details
assert.ok(p.includes("transitchicago.com/alerts"), "the CTA note");
assert.ok(!/Manhattan|borough|Rockefeller/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "nothing from New York on the page");
console.log("ok   Chicago this-weekend page");
