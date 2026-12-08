// West Palm Beach's this-weekend page (wk-cities/west-palm-beach-fl.js). Run: node test/wk-city-west-palm-beach-fl.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/west-palm-beach-fl";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["we-a", "holiday-evening-tours-at-whitehall-palm-beach-fl", "Holiday Evening Tours at Whitehall", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "33480", "Palm Beach", "FL"],
  ["we-b", "holiday-in-paradise-ferris-wheel-in-west-palm-beach-west-palm-beach-fl", "Holiday in Paradise Ferris Wheel in West Palm Beach", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "", "West Palm Beach", "FL"],
  ["we-c", "nightly-snowfall-and-wishing-tree-lightshow-in-west-palm-beach-west-palm-beach-fl", "Nightly Snowfall and Wishing Tree Lightshow in West Palm Beach", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "", "West Palm Beach", "FL"],
  ["we-d", "christkindlmarkt-in-lake-worth-lake-worth-fl", "Christkindlmarkt in Lake Worth", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "33463", "Lake Worth", "FL"],
  ["we-e", "there-s-snow-place-like-jupiter-jupiter-fl", "There’s Snow Place Like Jupiter", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "33458", "Jupiter", "FL"],
  ["we-f", "winter-wonders-celebration-west-palm-beach-fl", "Winter Wonders Celebration", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "33405", "West Palm Beach", "FL"],
  ["we-g", "dance-along-with-the-nutcracker-in-west-palm-beach-west-palm-beach-fl", "Dance Along with the Nutcracker in West Palm Beach", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "33401", "West Palm Beach", "FL"],
  ["we-h", "holiday-hootenanny-at-busch-wildlife-in-jupiter-jupiter-fl", "Holiday Hootenanny at Busch Wildlife in Jupiter", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "33478", "Jupiter", "FL"]];
const p = commonChecks(assert, BASE, EV);
// West Palm Beach's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("33480", C.areas("33480", "Palm Beach")), "Palm Beach");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("palmtran.org"), "the local transit note");
assert.ok(!/psta\.net|ridetherapid\.org|goraleigh\.org|leegov\.com|miamidade\.gov|ridemcts\.com|dart\.org|ridegrtc\.com|cabq\.gov/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   West Palm Beach this-weekend page");
