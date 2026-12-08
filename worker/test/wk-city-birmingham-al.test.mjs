// Birmingham's this-weekend page (wk-cities/birmingham-al.js). Run: node test/wk-city-birmingham-al.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/birmingham-al";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["bi-a", "north-pole-express-at-the-heart-of-dixie-railroad-museum-in-birmingham-calera-al", "North Pole Express at the Heart of Dixie Railroad Museum in Birmingham", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "35040", "Calera", "AL"],
  ["bi-b", "glow-wild-birmingham-al", "Glow Wild:", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "35223", "Birmingham", "AL"],
  ["bi-c", "holiday-family-films-at-the-alabama-theatre-in-birmingham-birmingham-al", "Holiday Family Films at the Alabama Theatre in Birmingham", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "35203", "Birmingham", "AL"],
  ["bi-d", "red-mountain-theatre-holiday-spectacular-in-birmingham-birmingham-al", "Red Mountain Theatre Holiday Spectacular in Birmingham", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "35203", "Birmingham", "AL"],
  ["bi-e", "lights-of-noel-drive-thru-birmingham-al", "Lights of Noel Drive-Thru", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "35253", "Birmingham", "AL"],
  ["bi-f", "walk-through-nativity-and-christmas-at-briarwood-in-birmingham-birmingham-al", "Walk Through Nativity and Christmas at Briarwood in Birmingham", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "35243", "Birmingham", "AL"],
  ["bi-g", "hoover-library-winter-spectacular-in-hoover-hoover-al", "Hoover Library Winter Spectacular in Hoover", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "35216", "Hoover", "AL"],
  ["bi-h", "christmas-at-the-calera-al", "Christmas at the", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "35040", "Calera", "AL"]];
const p = commonChecks(assert, BASE, EV);
// Birmingham's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("35216", C.areas("35216", "Hoover")), "Hoover and Vestavia Hills");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("maxtransit.org"), "the local transit note");
assert.ok(!/godurhamtransit\.org|accgov\.com\/transit|Montgomery\ Area\ Transit\ System|go\-metro\.com|ridetrinitymetro\.org|valleymetro\.org|gohrt\.com|cata\.org/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Birmingham this-weekend page");
