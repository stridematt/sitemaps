// Little Rock's this-weekend page (wk-cities/little-rock-ar.js). Run: node test/wk-city-little-rock-ar.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/little-rock-ar";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["li-a", "glowild-in-little-rock-little-rock-ar", "GloWild in Little Rock", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "72205", "Little Rock", "AR"],
  ["li-b", "the-nutcracker-spectacular-in-little-rock-little-rock-ar", "The Nutcracker Spectacular in Little Rock", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "72201", "Little Rock", "AR"],
  ["li-c", "grinchmas-at-park-plaza-little-rock-ar", "Grinchmas at Park Plaza", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "72205", "Little Rock", "AR"],
  ["li-d", "santa-s-workshop-in-north-little-rock-north-little-rock-ar", "Santa's Workshop in North Little Rock", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "72114", "North Little Rock", "AR"],
  ["li-e", "winter-wonderland-in-sherwood-sherwood-ar", "Winter Wonderland in Sherwood", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "72120", "Sherwood", "AR"],
  ["li-f", "christmas-spectacular-light-show-at-rock-creek-in-little-rock-little-rock-ar", "Christmas Spectacular Light Show at Rock Creek in Little Rock", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "72211", "Little Rock", "AR"],
  ["li-g", "gingerbread-man-little-rock-ar", "Gingerbread Man:", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "72202", "Little Rock", "AR"],
  ["li-h", "saline-county-christmas-parade-in-benton-benton-ar", "Saline County Christmas Parade in Benton", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "72015", "Benton", "AR"]];
const p = commonChecks(assert, BASE, EV);
// Little Rock's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("72201", C.areas("72201", "Little Rock")), "Downtown and the River Market");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("rrmetro.org"), "the local transit note");
assert.ok(!/go\-rts\.com|ridedart\.com|catchacat\.org|sacrt\.com|metrostlouis\.org|cityutilities\.net|rideprt\.org|rtd\-denver\.com|metra\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Little Rock this-weekend page");
