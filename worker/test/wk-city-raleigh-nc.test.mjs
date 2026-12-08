// Raleigh's this-weekend page (wk-cities/raleigh-nc.js). Run: node test/wk-city-raleigh-nc.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/raleigh-nc";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["ra-a", "holiday-express-at-pullen-park-in-raleigh-raleigh-nc", "Holiday Express at Pullen Park in Raleigh", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "", "Raleigh", "NC"],
  ["ra-b", "carolina-ballet-raleigh-nc", "Carolina Ballet:", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "27601", "Raleigh", "NC"],
  ["ra-c", "nc-chinese-lantern-festival-at-koka-booth-amphitheatre-cary-nc", "NC Chinese Lantern Festival at Koka Booth Amphitheatre", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "27518", "Cary", "NC"],
  ["ra-d", "moore-square-winterfaire-in-raleigh-raleigh-nc", "Moore Square Winterfaire in Raleigh", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "27601", "Raleigh", "NC"],
  ["ra-e", "festibull-of-lights-at-durham-bulls-athletic-park-durham-nc", "FestiBull of Lights at Durham Bulls Athletic Park", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "27701", "Durham", "NC"],
  ["ra-f", "christmas-by-candlelight-at-duke-homestead-durham-nc", "Christmas by Candlelight at Duke Homestead", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "27705", "Durham", "NC"],
  ["ra-g", "holiday-pops-with-the-north-carolina-symphony-in-raleigh-raleigh-nc", "Holiday Pops with the North Carolina Symphony in Raleigh", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "27601", "Raleigh", "NC"],
  ["ra-h", "santa-s-trolley-in-raleigh-raleigh-nc", "Santa's Trolley in Raleigh", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "27604", "Raleigh", "NC"]];
const p = commonChecks(assert, BASE, EV);
// Raleigh's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("27601", C.areas("27601", "Raleigh")), "Downtown Raleigh");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("goraleigh.org"), "the local transit note");
assert.ok(!/psta\.net|ridetherapid\.org|leegov\.com|miamidade\.gov|ridemcts\.com|dart\.org|ridegrtc\.com|palmtran\.org|cabq\.gov/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Raleigh this-weekend page");
