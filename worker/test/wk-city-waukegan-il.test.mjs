// Waukegan's this-weekend page (wk-cities/waukegan-il.js). Run: node test/wk-city-waukegan-il.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/waukegan-il";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["wa-a", "arctic-express-holiday-train-ride-in-grayslake-grayslake-il", "Arctic Express Holiday Train Ride in Grayslake", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "60030", "Grayslake", "IL"],
  ["wa-b", "snowland-at-great-wolf-lodge-in-gurnee-gurnee-il", "Snowland at Great Wolf Lodge in Gurnee", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "60031", "Gurnee", "IL"],
  ["wa-c", "dickens-of-a-libertyville-il", "Dickens of a", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "60048", "Libertyville", "IL"],
  ["wa-d", "santa-parade-in-libertyville-in-libertyville-libertyville-il", "Santa Parade in Libertyville in Libertyville", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "60048", "Libertyville", "IL"],
  ["wa-e", "lightscape-jingle-jam-family-nights-in-glencoe-glencoe-il", "Lightscape Jingle Jam Family Nights in Glencoe", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "60022", "Glencoe", "IL"],
  ["wa-f", "rudolph-the-red-nosed-reindeer-waukegan-il", "Rudolph the Red Nosed Reindeer:", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "60087", "Waukegan", "IL"],
  ["wa-g", "santa-skate-at-top-shelf-ice-arena-in-gurnee-gurnee-il", "Santa Skate at Top Shelf Ice Arena in Gurnee", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "60031", "Gurnee", "IL"],
  ["wa-h", "santa-at-the-kenosha-il", "Santa at the", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "", "Kenosha", "IL"]];
const p = commonChecks(assert, BASE, EV);
// Waukegan's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("60085", C.areas("60085", "Waukegan")), "Waukegan");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("metra.com"), "the local transit note");
assert.ok(!/go\-rts\.com|ridedart\.com|catchacat\.org|sacrt\.com|metrostlouis\.org|cityutilities\.net|rideprt\.org|rrmetro\.org|rtd\-denver\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Waukegan this-weekend page");
