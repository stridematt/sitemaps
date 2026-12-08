// Orlando's this-weekend page (wk-cities/orlando-fl.js). Run: node test/wk-city-orlando-fl.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/orlando-fl";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["or-a", "holidays-at-walt-disney-world-resort-in-lake-buena-vista-lake-buena-vista-fl", "Holidays at Walt Disney World Resort in Lake Buena Vista", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "32830", "Lake Buena Vista", "FL"],
  ["or-b", "ice-featuring-the-polar-express-at-gaylord-palms-kissimmee-fl", "ICE! featuring The Polar Express at Gaylord Palms", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "34746", "Kissimmee", "FL"],
  ["or-c", "holiday-train-at-lake-eola-park-in-orlando-orlando-fl", "Holiday Train at Lake Eola Park in Orlando", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "32801", "Orlando", "FL"],
  ["or-d", "dazzling-nights-at-harry-p-leu-gardens-in-orlando-orlando-fl", "Dazzling Nights at Harry P. Leu Gardens in Orlando", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "32803", "Orlando", "FL"],
  ["or-e", "now-snowing-nightly-celebration-fl", "Now Snowing Nightly", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "34747", "Celebration", "FL"],
  ["or-f", "sanford-holiday-parade-of-lights-sanford-fl", "Sanford Holiday Parade of Lights", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "32771", "Sanford", "FL"],
  ["or-g", "holidays-at-universal-orlando-resort-in-orlando-orlando-fl", "Holidays at Universal Orlando Resort in Orlando", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "32819", "Orlando", "FL"],
  ["or-h", "dinos-in-lights-at-orlando-science-center-in-orlando-orlando-fl", "Dinos in Lights at Orlando Science Center in Orlando", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "32803", "Orlando", "FL"]];
const p = commonChecks(assert, BASE, EV);
// Orlando's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("34747", C.areas("34747", "Celebration")), "Celebration");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("golynx.com"), "the local transit note");
assert.ok(!/embarkok\.com|mbta\.com|rtcsnv\.com|detroitmi\.gov|ridetarc\.org|wichitatransit\.org|kcstreetcar\.org|mta\.maryland\.gov/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Orlando this-weekend page");
