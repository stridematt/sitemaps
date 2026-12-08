// Shreveport's this-weekend page (wk-cities/shreveport-la.js). Run: node test/wk-city-shreveport-la.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/shreveport-la";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["sh-a", "christmas-in-roseland-at-the-american-rose-center-in-shreveport-shreveport-la", "Christmas in Roseland at the American Rose Center in Shreveport", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "71119", "Shreveport", "LA"],
  ["sh-b", "believe-lights-the-night-at-shreveport-aquarium-in-shreveport-shreveport-la", "BELIEVE Lights the Night at Shreveport Aquarium in Shreveport", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "71101", "Shreveport", "LA"],
  ["sh-c", "snoport-arctic-blast-at-sci-port-shreveport-la", "SnoPort Arctic Blast at Sci-Port", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "71101", "Shreveport", "LA"],
  ["sh-d", "shreveport-christmas-festival-at-festival-plaza-in-shreveport-shreveport-la", "Shreveport Christmas Festival at Festival Plaza in Shreveport", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "71101", "Shreveport", "LA"],
  ["sh-e", "world-ballet-company-the-nutcracker-at-the-strand-theatre-in-shrevepor-shreveport-la", "World Ballet Company The Nutcracker at the Strand Theatre in Shreveport", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "71101", "Shreveport", "LA"],
  ["sh-f", "breakfast-with-shreveport-la", "Breakfast with", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "71101", "Shreveport", "LA"],
  ["sh-g", "santa-visits-broadmoor-in-shreveport-shreveport-la", "Santa Visits Broadmoor in Shreveport", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "71105", "Shreveport", "LA"],
  ["sh-h", "santa-claus-is-coming-to-north-shreve-in-shreveport-shreveport-la", "Santa Claus is Coming to North Shreve in Shreveport", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "71107", "Shreveport", "LA"]];
const p = commonChecks(assert, BASE, EV);
// Shreveport's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("71101", C.areas("71101", "Shreveport")), "Downtown and the Riverfront");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("sportran.org"), "the local transit note");
assert.ok(!/matatransit\.com|gohrt\.com|centro\.org|riversidetransit\.com|ometro\.com|valleymetro\.org|metrotransit\.org|Green\ Line\ light\ rail|cttransit\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Shreveport this-weekend page");
