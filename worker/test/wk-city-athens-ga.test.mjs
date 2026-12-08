// Athens's this-weekend page (wk-cities/athens-ga.js). Run: node test/wk-city-athens-ga.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/athens-ga";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["at-a", "winter-wonderlights-in-athens-athens-ga", "Winter WonderLights in Athens", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "30605", "Athens", "GA"],
  ["at-b", "under-the-tree-christmas-parade-desfile-navide-o-athens-ga", "Under the Tree Christmas Parade / Desfile Navideño", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "30601", "Athens", "GA"],
  ["at-c", "athens-symphony-christmas-concerts-in-athens-athens-ga", "Athens Symphony Christmas Concerts in Athens", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "30601", "Athens", "GA"],
  ["at-d", "the-nutcracker-ballet-in-athens-athens-ga", "The Nutcracker Ballet in Athens", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "30601", "Athens", "GA"],
  ["at-e", "breakfast-with-the-athens-ga", "Breakfast with the", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "30606", "Athens", "GA"],
  ["at-f", "gingerbread-workshop-at-lay-park-in-athens-athens-ga", "Gingerbread Workshop at Lay Park in Athens", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "30601", "Athens", "GA"],
  ["at-g", "storytime-with-bogart-ga", "Storytime with", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "30622", "Bogart", "GA"],
  ["at-h", "glow-into-the-lexington-ga", "Glow into the", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "30648", "Lexington", "GA"]];
const p = commonChecks(assert, BASE, EV);
// Athens's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("30601", C.areas("30601", "Athens")), "Downtown Athens and UGA");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("accgov.com/transit"), "the local transit note");
assert.ok(!/godurhamtransit\.org|maxtransit\.org|Montgomery\ Area\ Transit\ System|go\-metro\.com|ridetrinitymetro\.org|valleymetro\.org|gohrt\.com|cata\.org/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Athens this-weekend page");
