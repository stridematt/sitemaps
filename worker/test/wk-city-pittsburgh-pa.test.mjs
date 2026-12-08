// Pittsburgh's this-weekend page (wk-cities/pittsburgh-pa.js). Run: node test/wk-city-pittsburgh-pa.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/pittsburgh-pa";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["pi-a", "zoo-lights-drive-thru-pittsburgh-pa", "Zoo Lights Drive-Thru", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "15206", "Pittsburgh", "PA"],
  ["pi-b", "the-upmc-rink-at-ppg-place-in-pittsburgh-pittsburgh-pa", "The UPMC Rink at PPG Place in Pittsburgh", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "15222", "Pittsburgh", "PA"],
  ["pi-c", "santa-s-house-in-heinz-hall-courtyard-in-pittsburgh-pittsburgh-pa", "Santa’s House in Heinz Hall Courtyard in Pittsburgh", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "15222", "Pittsburgh", "PA"],
  ["pi-d", "phipps-holiday-magic-pittsburgh-pa", "Phipps Holiday Magic:", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "15213", "Pittsburgh", "PA"],
  ["pi-e", "holiday-lights-at-kennywood-in-west-mifflin-west-mifflin-pa", "Holiday Lights at Kennywood in West Mifflin", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "15122", "West Mifflin", "PA"],
  ["pi-f", "winter-wonderlights-at-pittsburgh-botanic-garden-in-pittsburgh-pittsburgh-pa", "Winter Wonderlights at Pittsburgh Botanic Garden in Pittsburgh", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "15071", "Pittsburgh", "PA"],
  ["pi-g", "peoples-gas-holiday-market-in-pittsburgh-pittsburgh-pa", "Peoples Gas Holiday Market in Pittsburgh", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "15222", "Pittsburgh", "PA"],
  ["pi-h", "a-musical-christmas-carol-at-byham-theater-in-pittsburgh-pittsburgh-pa", "A Musical Christmas Carol at Byham Theater in Pittsburgh", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "15222", "Pittsburgh", "PA"]];
const p = commonChecks(assert, BASE, EV);
// Pittsburgh's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("15213", C.areas("15213", "Pittsburgh")), "Oakland and the East End");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("rideprt.org"), "the local transit note");
assert.ok(!/go\-rts\.com|ridedart\.com|catchacat\.org|sacrt\.com|metrostlouis\.org|cityutilities\.net|rrmetro\.org|rtd\-denver\.com|metra\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Pittsburgh this-weekend page");
