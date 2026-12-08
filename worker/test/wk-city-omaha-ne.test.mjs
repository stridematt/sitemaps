// Omaha's this-weekend page (wk-cities/omaha-ne.js). Run: node test/wk-city-omaha-ne.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/omaha-ne";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["om-a", "santa-s-cabin-experience-at-christmas-at-union-station-in-omaha-omaha-ne", "Santa's Cabin Experience at Christmas at Union Station in Omaha", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "68108", "Omaha", "NE"],
  ["om-b", "zoolightful-at-omaha-s-henry-doorly-zoo-and-aquarium-in-omaha-omaha-ne", "Zoolightful at Omaha's Henry Doorly Zoo and Aquarium in Omaha", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "68107", "Omaha", "NE"],
  ["om-c", "holiday-lights-festival-lighting-ceremony-and-displays-in-omaha-in-oma-omaha-ne", "Holiday Lights Festival Lighting Ceremony and Displays in Omaha in Omaha", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "68102", "Omaha", "NE"],
  ["om-d", "pancakes-with-omaha-ne", "Pancakes with", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "68108", "Omaha", "NE"],
  ["om-e", "rudolph-the-red-nosed-omaha-ne", "Rudolph the Red-Nosed", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "68102", "Omaha", "NE"],
  ["om-f", "season-of-omaha-ne", "Season of", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "68131", "Omaha", "NE"],
  ["om-g", "physicians-mutual-omaha-symphony-christmas-celebration-at-holland-cent-omaha-ne", "Physicians Mutual Omaha Symphony Christmas Celebration at Holland Center in Omaha", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "68102", "Omaha", "NE"],
  ["om-h", "bright-nights-in-omaha-omaha-ne", "Bright Nights in Omaha", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "68108", "Omaha", "NE"]];
const p = commonChecks(assert, BASE, EV);
// Omaha's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("68108", C.areas("68108", "Omaha")), "Union Station, the Zoo and South Omaha");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("ometro.com"), "the local transit note");
assert.ok(!/sportran\.org|matatransit\.com|gohrt\.com|centro\.org|riversidetransit\.com|valleymetro\.org|metrotransit\.org|Green\ Line\ light\ rail|cttransit\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Omaha this-weekend page");
