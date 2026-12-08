// Grand Rapids's this-weekend page (wk-cities/grand-rapids-mi.js). Run: node test/wk-city-grand-rapids-mi.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/grand-rapids-mi";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["gr-a", "enlighten-at-meijer-gardens-in-grand-rapids-grand-rapids-mi", "ENLIGHTEN at Meijer Gardens in Grand Rapids", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "49525", "Grand Rapids", "MI"],
  ["gr-b", "grand-rapids-christkindl-markt-in-grand-rapids-grand-rapids-mi", "Grand Rapids Christkindl Markt in Grand Rapids", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "49503", "Grand Rapids", "MI"],
  ["gr-c", "santa-train-at-the-coopersville-and-marne-railway-in-coopersville-coopersville-mi", "Santa Train at the Coopersville and Marne Railway in Coopersville", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "49404", "Coopersville", "MI"],
  ["gr-d", "kerstmarkt-in-holland-holland-mi", "Kerstmarkt in Holland", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "49423", "Holland", "MI"],
  ["gr-e", "magic-at-the-mill-at-windmill-island-gardens-holland-mi", "Magic at the Mill at Windmill Island Gardens", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "49423", "Holland", "MI"],
  ["gr-f", "the-nutcracker-in-grand-rapids-grand-rapids-mi", "The Nutcracker in Grand Rapids", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "49503", "Grand Rapids", "MI"],
  ["gr-g", "christmas-lite-show-drive-thru-comstock-park-mi", "Christmas Lite Show Drive-Thru", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "49321", "Comstock Park", "MI"],
  ["gr-h", "holiday-stroll-at-breton-village-grand-rapids-mi", "Holiday Stroll at Breton Village", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "49506", "Grand Rapids", "MI"]];
const p = commonChecks(assert, BASE, EV);
// Grand Rapids's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("49503", C.areas("49503", "Grand Rapids")), "Downtown Grand Rapids");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("ridetherapid.org"), "the local transit note");
assert.ok(!/psta\.net|goraleigh\.org|leegov\.com|miamidade\.gov|ridemcts\.com|dart\.org|ridegrtc\.com|palmtran\.org|cabq\.gov/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Grand Rapids this-weekend page");
