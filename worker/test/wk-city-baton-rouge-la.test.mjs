// Baton Rouge's this-weekend page (wk-cities/baton-rouge-la.js). Run: node test/wk-city-baton-rouge-la.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/baton-rouge-la";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["ba-a", "zoo-lights-in-baton-rouge-baton-rouge-la", "Zoo Lights in Baton Rouge", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "70807", "Baton Rouge", "LA"],
  ["ba-b", "baton-rouge-general-holiday-lights-in-baton-rouge-baton-rouge-la", "Baton Rouge General Holiday Lights in Baton Rouge", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "70809", "Baton Rouge", "LA"],
  ["ba-c", "skating-on-the-baton-rouge-la", "Skating on the", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "70802", "Baton Rouge", "LA"],
  ["ba-d", "santa-in-the-baton-rouge-la", "Santa in the", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "70801", "Baton Rouge", "LA"],
  ["ba-e", "magnolia-mound-creole-christmas-and-holiday-fair-in-baton-rouge-baton-rouge-la", "Magnolia Mound Creole Christmas and Holiday Fair in Baton Rouge", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "", "Baton Rouge", "LA"],
  ["ba-f", "the-nutcracker-baton-rouge-la", "The Nutcracker:", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "70802", "Baton Rouge", "LA"],
  ["ba-g", "festival-of-the-bonfires-at-lutcher-recreational-park-lutcher-la", "Festival of the Bonfires at Lutcher Recreational Park", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "70071", "Lutcher", "LA"],
  ["ba-h", "ponchatoula-christmas-parade-ponchatoula-la", "Ponchatoula Christmas Parade", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "70454", "Ponchatoula", "LA"]];
const p = commonChecks(assert, BASE, EV);
// Baton Rouge's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("70802", C.areas("70802", "Baton Rouge")), "Downtown Baton Rouge");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("brcats.com"), "the local transit note");
assert.ok(!/Siesta\ Key\ Breeze|suntran\.com|akronmetro\.org|gohart\.org|wstransit\.com|redrosetransit\.com|trimet\.org|rtcwashoe\.com|norta\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Baton Rouge this-weekend page");
