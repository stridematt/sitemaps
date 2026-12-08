// Montgomery's this-weekend page (wk-cities/montgomery-al.js). Run: node test/wk-city-montgomery-al.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/montgomery-al";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["mo-a", "christmas-lights-festival-in-montgomery-montgomery-al", "Christmas Lights Festival in Montgomery", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "36110", "Montgomery", "AL"],
  ["mo-b", "ballpark-lights-in-montgomery-montgomery-al", "Ballpark Lights in Montgomery", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "36104", "Montgomery", "AL"],
  ["mo-c", "governor-s-mansion-holiday-candlelight-tours-in-montgomery-montgomery-al", "Governor's Mansion Holiday Candlelight Tours in Montgomery", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "36104", "Montgomery", "AL"],
  ["mo-d", "capital-city-christmas-parade-in-montgomery-montgomery-al", "Capital City Christmas Parade in Montgomery", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "36104", "Montgomery", "AL"],
  ["mo-e", "a-christmas-carol-montgomery-al", "A Christmas Carol:", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "36109", "Montgomery", "AL"],
  ["mo-f", "main-street-christmas-in-prattville-prattville-al", "Main Street Christmas in Prattville", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "36066", "Prattville", "AL"],
  ["mo-g", "christmas-on-the-wetumpka-al", "Christmas on the", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "36092", "Wetumpka", "AL"],
  ["mo-h", "christmas-carriage-rides-in-prattville-prattville-al", "Christmas Carriage Rides in Prattville", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "36067", "Prattville", "AL"]];
const p = commonChecks(assert, BASE, EV);
// Montgomery's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("36104", C.areas("36104", "Montgomery")), "Downtown Montgomery");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("Montgomery Area Transit System"), "the local transit note");
assert.ok(!/godurhamtransit\.org|maxtransit\.org|accgov\.com\/transit|go\-metro\.com|ridetrinitymetro\.org|valleymetro\.org|gohrt\.com|cata\.org/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Montgomery this-weekend page");
