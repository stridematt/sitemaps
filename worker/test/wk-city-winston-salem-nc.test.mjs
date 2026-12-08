// Winston-Salem's this-weekend page (wk-cities/winston-salem-nc.js). Run: node test/wk-city-winston-salem-nc.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/winston-salem-nc";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["wi-a", "tanglewood-festival-of-lights-clemmons-nc", "Tanglewood Festival of Lights", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "27012", "Clemmons", "NC"],
  ["wi-b", "candle-tea-at-the-single-brothers-house-winston-salem-nc-winston-salem-nc", "Candle Tea at the Single Brothers' House, Winston-Salem, NC", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "", "Winston-Salem", "NC"],
  ["wi-c", "an-enchanted-christmas-at-reynolda-in-winston-salem-nc-winston-salem-nc", "An Enchanted Christmas at Reynolda in Winston-Salem, NC", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "27106", "Winston-Salem", "NC"],
  ["wi-d", "joy-of-christmas-evening-tours-at-old-salem-in-winston-salem-nc-winston-salem-nc", "Joy of Christmas Evening Tours at Old Salem in Winston-Salem, NC", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "27101", "Winston-Salem", "NC"],
  ["wi-e", "kernersville-yuletide-2026-kernersville-nc", "Kernersville Yuletide 2026", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "27284", "Kernersville", "NC"],
  ["wi-f", "santaboose-at-the-rural-hall-nc", "Santaboose at the", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "27045", "Rural Hall", "NC"],
  ["wi-g", "lewisville-christmas-parade-in-lewisville-lewisville-nc", "Lewisville Christmas Parade in Lewisville", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "27023", "Lewisville", "NC"],
  ["wi-h", "christmasfest-in-winston-salem-nc-winston-salem-nc", "ChristmasFest in Winston-Salem, NC", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "27101", "Winston-Salem", "NC"]];
const p = commonChecks(assert, BASE, EV);
// Winston-Salem's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("27101", C.areas("27101", "Winston-Salem")), "Downtown and Old Salem");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("wstransit.com"), "the local transit note");
assert.ok(!/Siesta\ Key\ Breeze|suntran\.com|akronmetro\.org|gohart\.org|brcats\.com|redrosetransit\.com|trimet\.org|rtcwashoe\.com|norta\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Winston-Salem this-weekend page");
