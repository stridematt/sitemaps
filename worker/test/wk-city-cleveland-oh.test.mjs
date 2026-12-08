// Cleveland's this-weekend page (wk-cities/cleveland-oh.js). Run: node test/wk-city-cleveland-oh.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/cleveland-oh";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["cl-a", "wild-winter-lights-presented-by-nopec-in-cleveland-cleveland-oh", "Wild Winter Lights Presented by NOPEC in Cleveland", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "", "Cleveland", "OH"],
  ["cl-b", "tower-city-for-the-holidays-in-cleveland-cleveland-oh", "Tower City for the Holidays in Cleveland", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "44113", "Cleveland", "OH"],
  ["cl-c", "tropical-holiday-presented-by-cleveland-oh", "Tropical Holiday, presented by", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "44106", "Cleveland", "OH"],
  ["cl-d", "holiday-concerts-with-the-cleveland-orchestra-at-severance-in-clevelan-cleveland-oh", "Holiday Concerts with The Cleveland Orchestra at Severance in Cleveland", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "44106", "Cleveland", "OH"],
  ["cl-e", "a-christmas-carol-in-cleveland-cleveland-oh", "A Christmas Carol in Cleveland", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "44115", "Cleveland", "OH"],
  ["cl-f", "the-nutcracker-in-cleveland-cleveland-oh", "The Nutcracker in Cleveland", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "44115", "Cleveland", "OH"],
  ["cl-g", "north-pole-adventure-in-independence-independence-oh", "North Pole Adventure in Independence", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "44131", "Independence", "OH"],
  ["cl-h", "jingle-jam-in-the-land-in-cleveland-cleveland-oh", "Jingle Jam in The Land in Cleveland", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "44113", "Cleveland", "OH"]];
const p = commonChecks(assert, BASE, EV);
// Cleveland's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("44113", C.areas("44113", "Cleveland")), "Downtown and Tower City");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("riderta.com"), "the local transit note");
assert.ok(!/metro\.nfta\.com|sanjoaquinrtd\.com|sbtranspo\.com|fresno\.gov\/transportation\/fax|topekametro\.org|sonomamarintrain\.org|Area\ Regional\ Transit|votran\.org|pacebus\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Cleveland this-weekend page");
