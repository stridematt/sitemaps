// Akron's this-weekend page (wk-cities/akron-oh.js). Run: node test/wk-city-akron-oh.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/akron-oh";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["ak-a", "deck-the-hall-akron-oh", "Deck the Hall:", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "44303", "Akron", "OH"],
  ["ak-b", "wild-lights-in-akron-akron-oh", "Wild Lights in Akron", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "44307", "Akron", "OH"],
  ["ak-c", "lock-3-akron-oh", "Lock 3", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "44308", "Akron", "OH"],
  ["ak-d", "all-aboard-the-polar-express-in-akron-akron-oh", "All Aboard The Polar Express in Akron", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "44326", "Akron", "OH"],
  ["ak-e", "castle-noel-medina-oh", "Castle Noel", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "44256", "Medina", "OH"],
  ["ak-f", "a-christmas-carol-in-akron-akron-oh", "A Christmas Carol in Akron", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "44308", "Akron", "OH"],
  ["ak-g", "grinchmas-celebration-at-sippo-lake-park-canton-oh", "Grinchmas Celebration at Sippo Lake Park", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "44708", "Canton", "OH"],
  ["ak-h", "holiday-lantern-tours-in-bath-bath-oh", "Holiday Lantern Tours in Bath", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "44210", "Bath", "OH"]];
const p = commonChecks(assert, BASE, EV);
// Akron's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("44308", C.areas("44308", "Akron")), "Downtown and the Zoo");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("akronmetro.org"), "the local transit note");
assert.ok(!/Siesta\ Key\ Breeze|suntran\.com|gohart\.org|brcats\.com|wstransit\.com|redrosetransit\.com|trimet\.org|rtcwashoe\.com|norta\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Akron this-weekend page");
