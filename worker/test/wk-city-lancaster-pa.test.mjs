// Lancaster's this-weekend page (wk-cities/lancaster-pa.js). Run: node test/wk-city-lancaster-pa.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/lancaster-pa";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["la-a", "santa-claus-limited-at-strasburg-rail-road-ronks-pa", "Santa Claus Limited at Strasburg Rail Road", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "17572", "Ronks", "PA"],
  ["la-b", "night-before-christmas-train-at-strasburg-rail-road-in-ronks-ronks-pa", "Night Before Christmas Train at Strasburg Rail Road in Ronks", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "17572", "Ronks", "PA"],
  ["la-c", "hersheypark-christmas-candylane-hershey-pa", "Hersheypark Christmas Candylane", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "17033", "Hershey", "PA"],
  ["la-d", "a-longwood-christmas-kennett-square-pa", "A Longwood Christmas", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "19348", "Kennett Square", "PA"],
  ["la-e", "bird-in-hand-christmas-village-in-bird-in-hand-pa-bird-in-hand-pa", "Bird-in-Hand Christmas Village in Bird-in-Hand, PA", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "17505", "Bird-in-Hand", "PA"],
  ["la-f", "santa-lancaster-pa", "Santa &", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "17602", "Lancaster", "PA"],
  ["la-g", "yuletide-at-wheatland-in-lancaster-lancaster-pa", "Yuletide at Wheatland in Lancaster", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "17603", "Lancaster", "PA"],
  ["la-h", "stone-gables-estate-christmas-light-drive-thru-elizabethtown-pa", "Stone Gables Estate Christmas Light Drive-Thru", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "17022", "Elizabethtown", "PA"]];
const p = commonChecks(assert, BASE, EV);
// Lancaster's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("17603", C.areas("17603", "Lancaster")), "Lancaster City and the Suburbs");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("redrosetransit.com"), "the local transit note");
assert.ok(!/Siesta\ Key\ Breeze|suntran\.com|akronmetro\.org|gohart\.org|brcats\.com|wstransit\.com|trimet\.org|rtcwashoe\.com|norta\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Lancaster this-weekend page");
