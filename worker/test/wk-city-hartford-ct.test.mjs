// Hartford's this-weekend page (wk-cities/hartford-ct.js). Run: node test/wk-city-hartford-ct.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/hartford-ct";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["ha-a", "magic-of-east-hartford-ct", "Magic of", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "", "East Hartford", "CT"],
  ["ha-b", "winterfest-hartford-in-hartford-hartford-ct", "Winterfest Hartford in Hartford", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "06106", "Hartford", "CT"],
  ["ha-c", "festival-of-hartford-ct", "Festival of", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "06103", "Hartford", "CT"],
  ["ha-d", "glow-gardens-in-hartford-hartford-ct", "Glow Gardens in Hartford", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "06103", "Hartford", "CT"],
  ["ha-e", "winterfair-hartford-s-holiday-market-in-hartford-hartford-ct", "Winterfair: Hartford's Holiday Market in Hartford", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "06103", "Hartford", "CT"],
  ["ha-f", "a-christmas-carol-in-hartford-hartford-ct", "A Christmas Carol in Hartford", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "06103", "Hartford", "CT"],
  ["ha-g", "santa-s-workshop-at-wickham-park-in-manchester-manchester-ct", "Santa's Workshop at Wickham Park in Manchester", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "06040", "Manchester", "CT"],
  ["ha-h", "winterfest-and-the-east-windsor-ct", "Winterfest and the", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "06088", "East Windsor", "CT"]];
const p = commonChecks(assert, BASE, EV);
// Hartford's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("06103", C.areas("06103", "Hartford")), "Downtown and Bushnell Park");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("cttransit.com"), "the local transit note");
assert.ok(!/sportran\.org|matatransit\.com|gohrt\.com|centro\.org|riversidetransit\.com|ometro\.com|valleymetro\.org|metrotransit\.org|Green\ Line\ light\ rail/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Hartford this-weekend page");
