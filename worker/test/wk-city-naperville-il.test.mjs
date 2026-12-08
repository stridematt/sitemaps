// Naperville's this-weekend page (wk-cities/naperville-il.js). Run: node test/wk-city-naperville-il.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/naperville-il";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["na-a", "naperville-trolley-holiday-lights-tour-in-naperville-naperville-il", "Naperville Trolley Holiday Lights Tour in Naperville", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "60540", "Naperville", "IL"],
  ["na-b", "holly-jolly-days-at-naper-settlement-in-naperville-naperville-il", "Holly Jolly Days at Naper Settlement in Naperville", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "60540", "Naperville", "IL"],
  ["na-c", "naper-lights-in-naperville-naperville-il", "Naper Lights in Naperville", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "60540", "Naperville", "IL"],
  ["na-d", "santa-s-naperville-workshop-in-naperville-naperville-il", "Santa's Naperville Workshop in Naperville", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "60540", "Naperville", "IL"],
  ["na-e", "marvelous-christmas-sundays-at-christmas-at-cantigny-in-wheaton-wheaton-il", "Marvelous Christmas Sundays at Christmas at Cantigny in Wheaton", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "60189", "Wheaton", "IL"],
  ["na-f", "holiday-magic-at-brookfield-zoo-chicago-in-brookfield-brookfield-il", "Holiday Magic at Brookfield Zoo Chicago in Brookfield", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "60513", "Brookfield", "IL"],
  ["na-g", "illumination-tree-lights-in-lisle-lisle-il", "Illumination: Tree Lights in Lisle", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "60532", "Lisle", "IL"],
  ["na-h", "kids-night-out-naperville-il", "Kids Night Out:", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "60564", "Naperville", "IL"]];
const p = commonChecks(assert, BASE, EV);
// Naperville's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("60540", C.areas("60540", "Naperville")), "Downtown and Naper Settlement");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("pacebus.com"), "the local transit note");
assert.ok(!/metro\.nfta\.com|sanjoaquinrtd\.com|sbtranspo\.com|fresno\.gov\/transportation\/fax|riderta\.com|topekametro\.org|sonomamarintrain\.org|Area\ Regional\ Transit|votran\.org/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Naperville this-weekend page");
