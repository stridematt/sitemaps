// Charlotte's this-weekend page (wk-cities/charlotte-nc.js). Run: node test/wk-city-charlotte-nc.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/charlotte-nc";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["ch-a", "the-polar-express-train-ride-spencer-nc", "THE POLAR EXPRESS Train Ride", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "28159", "Spencer", "NC"],
  ["ch-b", "christmas-town-u-s-a-mcadenville-nc", "Christmas Town U.S.A.", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "28101", "McAdenville", "NC"],
  ["ch-c", "speedway-christmas-concord-nc", "Speedway Christmas", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "28027", "Concord", "NC"],
  ["ch-d", "light-the-charlotte-nc", "Light the", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "28202", "Charlotte", "NC"],
  ["ch-e", "holidays-at-the-garden-belmont-nc", "Holidays at the Garden", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "28012", "Belmont", "NC"],
  ["ch-f", "carolina-charlotte-nc", "Carolina", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "28277", "Charlotte", "NC"],
  ["ch-g", "wintersville-and-sundays-with-santa-at-discovery-place-kids-huntersvil-huntersville-nc", "Wintersville and Sundays with Santa at Discovery Place Kids Huntersville", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "28078", "Huntersville", "NC"],
  ["ch-h", "merry-charlotte-nc", "Merry", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "28204", "Charlotte", "NC"]];
const p = commonChecks(assert, BASE, EV);
// Charlotte's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("28206", C.areas("28206", "Charlotte")), "NoDa and Plaza Midwood");
assert.ok(C.order.includes(C.areas("", "Charlotte")) && C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("charlottenc.gov/cats"), "the local transit note");
assert.ok(!/valleymetro\.org|septa\.org|sdmts\.com|cota\.com|jtafla\.com|vta\.org|sfmta\.com|indygo\.net|wegotransit\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Charlotte this-weekend page");
