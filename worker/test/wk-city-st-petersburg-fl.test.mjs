// St. Petersburg's this-weekend page (wk-cities/st-petersburg-fl.js). Run: node test/wk-city-st-petersburg-fl.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/st-petersburg-fl";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["st-a", "enchant-st-petersburg-in-st-petersburg-st-petersburg-fl", "Enchant St. Petersburg in St. Petersburg", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "33705", "St. Petersburg", "FL"],
  ["st-b", "downtown-st-pete-lighted-christmas-boat-parade-in-st-petersburg-st-petersburg-fl", "Downtown St. Pete Lighted Christmas Boat Parade in St. Petersburg", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "33701", "St. Petersburg", "FL"],
  ["st-c", "holiday-lights-in-the-gardens-largo-fl", "Holiday Lights in the Gardens", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "33774", "Largo", "FL"],
  ["st-d", "rudolph-limited-holiday-train-ride-at-largo-central-railroad-largo-fl", "Rudolph Limited Holiday Train Ride at Largo Central Railroad", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "33771", "Largo", "FL"],
  ["st-e", "annual-madeira-beach-festival-of-lights-boat-parade-in-madeira-beach-madeira-beach-fl", "Annual Madeira Beach Festival of Lights Boat Parade in Madeira Beach", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "33708", "Madeira Beach", "FL"],
  ["st-f", "gulfport-community-holiday-parade-gulfport-fl", "Gulfport Community Holiday Parade", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "33707", "Gulfport", "FL"],
  ["st-g", "christmas-town-at-busch-gardens-tampa-bay-tampa-fl", "Christmas Town at Busch Gardens Tampa Bay", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "33612", "Tampa", "FL"],
  ["st-h", "winter-village-at-curtis-hixon-waterfront-park-tampa-fl", "Winter Village at Curtis Hixon Waterfront Park", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "33602", "Tampa", "FL"]];
const p = commonChecks(assert, BASE, EV);
// St. Petersburg's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("33701", C.areas("33701", "St. Petersburg")), "Downtown and the Old Northeast");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("psta.net"), "the local transit note");
assert.ok(!/ridetherapid\.org|goraleigh\.org|leegov\.com|miamidade\.gov|ridemcts\.com|dart\.org|ridegrtc\.com|palmtran\.org|cabq\.gov/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   St. Petersburg this-weekend page");
