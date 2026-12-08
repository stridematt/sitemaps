// Oklahoma City's this-weekend page (wk-cities/oklahoma-city-ok.js). Run: node test/wk-city-oklahoma-city-ok.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/oklahoma-city-ok";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["ok-a", "the-polar-express-train-ride-in-oklahoma-city-oklahoma-city-ok", "THE POLAR EXPRESS Train Ride in Oklahoma City", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "73111", "Oklahoma City", "OK"],
  ["ok-b", "safari-lights-in-oklahoma-city-oklahoma-city-ok", "Safari Lights in Oklahoma City", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "73111", "Oklahoma City", "OK"],
  ["ok-c", "devon-ice-rink-in-oklahoma-city-oklahoma-city-ok", "Devon Ice Rink in Oklahoma City", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "73102", "Oklahoma City", "OK"],
  ["ok-d", "sparkle-holiday-walk-at-scissortail-park-in-oklahoma-city-oklahoma-city-ok", "SPARKLE Holiday Walk at Scissortail Park in Oklahoma City", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "73109", "Oklahoma City", "OK"],
  ["ok-e", "oklahoma-city-ballet-s-the-nutcracker-in-oklahoma-city-oklahoma-city-ok", "Oklahoma City Ballet's The Nutcracker in Oklahoma City", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "73102", "Oklahoma City", "OK"],
  ["ok-f", "edmond-ice-rink-in-edmond-edmond-ok", "Edmond Ice Rink in Edmond", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "73003", "Edmond", "OK"],
  ["ok-g", "yukon-s-christmas-in-the-park-in-yukon-yukon-ok", "Yukon's Christmas in the Park in Yukon", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "73099", "Yukon", "OK"],
  ["ok-h", "midwest-city-holiday-lights-spectacular-in-midwest-city-midwest-city-ok", "Midwest City Holiday Lights Spectacular in Midwest City", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "73110", "Midwest City", "OK"]];
const p = commonChecks(assert, BASE, EV);
// Oklahoma City's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("73106", C.areas("73106", "Oklahoma City")), "Midtown and the Plaza District");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("embarkok.com"), "the local transit note");
assert.ok(!/mbta\.com|rtcsnv\.com|detroitmi\.gov|ridetarc\.org|wichitatransit\.org|kcstreetcar\.org|golynx\.com|mta\.maryland\.gov/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Oklahoma City this-weekend page");
