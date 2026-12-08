// Reno's this-weekend page (wk-cities/reno-nv.js). Run: node test/wk-city-reno-nv.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/reno-nv";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["re-a", "electric-holiday-train-o-lights-in-virginia-city-virginia-city-nv", "Electric Holiday Train O' Lights in Virginia City", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-08:00", "2027-01-03T21:30:00-08:00", "", "Virginia City", "NV"],
  ["re-b", "santa-train-in-carson-city-carson-city-nv", "Santa Train in Carson City", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-08:00", "2026-12-12T14:00:00-08:00", "89701", "Carson City", "NV"],
  ["re-c", "cowboy-christmas-at-grand-sierra-resort-reno-nv", "Cowboy Christmas at Grand Sierra Resort", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-08:00", "2026-12-13T16:00:00-08:00", "89595", "Reno", "NV"],
  ["re-d", "the-nutcracker-in-reno-reno-nv", "The Nutcracker in Reno", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-08:00", "2027-01-03T21:30:00-08:00", "89595", "Reno", "NV"],
  ["re-e", "holiday-party-with-santa-in-incline-village-incline-village-nv", "Holiday Party with Santa in Incline Village", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-08:00", "2026-12-12T14:00:00-08:00", "89451", "Incline Village", "NV"],
  ["re-f", "gingerbread-house-workshop-in-sparks-sparks-nv", "Gingerbread House Workshop in Sparks", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-08:00", "2026-12-13T16:00:00-08:00", "89431", "Sparks", "NV"],
  ["re-g", "holiday-family-arts-festival-in-reno-reno-nv", "Holiday Family Arts Festival in Reno", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-08:00", "2027-01-03T21:30:00-08:00", "89501", "Reno", "NV"],
  ["re-h", "holiday-block-party-at-non-profit-row-truckee-nv", "Holiday Block Party at Non-Profit Row", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-08:00", "2026-12-12T14:00:00-08:00", "96161", "Truckee", "NV"]];
const p = commonChecks(assert, BASE, EV);
// Reno's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("89501", C.areas("89501", "Reno")), "Downtown and Midtown");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("rtcwashoe.com"), "the local transit note");
assert.ok(!/Siesta\ Key\ Breeze|suntran\.com|akronmetro\.org|gohart\.org|brcats\.com|wstransit\.com|redrosetransit\.com|trimet\.org|norta\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Reno this-weekend page");
