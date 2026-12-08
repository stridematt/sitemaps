// Stockton's this-weekend page (wk-cities/stockton-ca.js). Run: node test/wk-city-stockton-ca.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/stockton-ca";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["st-a", "daily-snowfall-on-the-brickwalk-in-stockton-stockton-ca", "Daily Snowfall on the Brickwalk in Stockton", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-08:00", "2027-01-03T21:30:00-08:00", "95207", "Stockton", "CA"],
  ["st-b", "santa-claus-and-chug-a-bug-stockton-ca", "Santa Claus and Chug-a-Bug", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-08:00", "2026-12-12T14:00:00-08:00", "", "Stockton", "CA"],
  ["st-c", "santa-sunday-at-the-haggin-museum-in-stockton-stockton-ca", "Santa Sunday at the Haggin Museum in Stockton", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-08:00", "2026-12-13T16:00:00-08:00", "95203", "Stockton", "CA"],
  ["st-d", "oak-farm-christmas-stroll-lodi-ca", "Oak Farm Christmas Stroll", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-08:00", "2027-01-03T21:30:00-08:00", "", "Lodi", "CA"],
  ["st-e", "ripon-christmas-light-parade-in-ripon-ripon-ca", "Ripon Christmas Light Parade in Ripon", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-08:00", "2026-12-12T14:00:00-08:00", "95366", "Ripon", "CA"],
  ["st-f", "white-christmas-classic-film-stockton-ca", "White Christmas (Classic Film)", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-08:00", "2026-12-13T16:00:00-08:00", "95202", "Stockton", "CA"],
  ["st-g", "cookies-with-stockton-ca", "Cookies with", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-08:00", "2027-01-03T21:30:00-08:00", "95207", "Stockton", "CA"],
  ["st-h", "4th-annual-nutcracker-show-manteca-ca", "4th Annual Nutcracker Show", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-08:00", "2026-12-12T14:00:00-08:00", "", "Manteca", "CA"]];
const p = commonChecks(assert, BASE, EV);
// Stockton's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("95207", C.areas("95207", "Stockton")), "Lincoln Center and North Stockton");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("sanjoaquinrtd.com"), "the local transit note");
assert.ok(!/metro\.nfta\.com|sbtranspo\.com|fresno\.gov\/transportation\/fax|riderta\.com|topekametro\.org|sonomamarintrain\.org|Area\ Regional\ Transit|votran\.org|pacebus\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Stockton this-weekend page");
