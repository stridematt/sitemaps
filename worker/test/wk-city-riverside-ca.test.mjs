// Riverside's this-weekend page (wk-cities/riverside-ca.js). Run: node test/wk-city-riverside-ca.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/riverside-ca";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["ri-a", "mission-inn-hotel-and-spa-festival-of-lights-in-riverside-riverside-ca", "Mission Inn Hotel and Spa Festival of Lights in Riverside", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-08:00", "2027-01-03T21:30:00-08:00", "", "Riverside", "CA"],
  ["ri-b", "holiday-magic-at-candy-lane-at-albert-s-white-park-in-riverside-riverside-ca", "Holiday Magic at Candy Lane at Albert S. White Park in Riverside", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-08:00", "2026-12-12T14:00:00-08:00", "92501", "Riverside", "CA"],
  ["ri-c", "riverside-s-nutcracker-in-riverside-riverside-ca", "Riverside's Nutcracker in Riverside", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-08:00", "2026-12-13T16:00:00-08:00", "92504", "Riverside", "CA"],
  ["ri-d", "breakfast-with-santa-riverside-ca", "Breakfast with Santa", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-08:00", "2027-01-03T21:30:00-08:00", "92504", "Riverside", "CA"],
  ["ri-e", "merry-little-market-in-temecula-temecula-ca", "Merry Little Market in Temecula", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-08:00", "2026-12-12T14:00:00-08:00", "92591", "Temecula", "CA"],
  ["ri-f", "rudolph-the-red-nosed-reindeer-temecula-ca", "Rudolph the Red-Nosed Reindeer:", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-08:00", "2026-12-13T16:00:00-08:00", "", "Temecula", "CA"],
  ["ri-g", "riverside-plaza-holiday-celebration-in-riverside-riverside-ca", "Riverside Plaza Holiday Celebration in Riverside", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-08:00", "2027-01-03T21:30:00-08:00", "92506", "Riverside", "CA"],
  ["ri-h", "photos-with-riverside-ca", "Photos with", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-08:00", "2026-12-12T14:00:00-08:00", "92503", "Riverside", "CA"]];
const p = commonChecks(assert, BASE, EV);
// Riverside's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("92501", C.areas("92501", "Riverside")), "Downtown and the Mission Inn");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("riversidetransit.com"), "the local transit note");
assert.ok(!/sportran\.org|matatransit\.com|gohrt\.com|centro\.org|ometro\.com|valleymetro\.org|metrotransit\.org|Green\ Line\ light\ rail|cttransit\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Riverside this-weekend page");
