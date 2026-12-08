// Baltimore's this-weekend page (wk-cities/baltimore-md.js). Run: node test/wk-city-baltimore-md.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/baltimore-md";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["ba-a", "the-polar-express-train-ride-in-baltimore-baltimore-md", "The Polar Express Train Ride in Baltimore", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "21223", "Baltimore", "MD"],
  ["ba-b", "charm-city-lights-at-druid-hill-park-in-baltimore-baltimore-md", "Charm City Lights at Druid Hill Park in Baltimore", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "21217", "Baltimore", "MD"],
  ["ba-c", "family-weekend-at-christmas-village-in-baltimore-in-baltimore-baltimore-md", "Family Weekend at Christmas Village in Baltimore in Baltimore", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "21230", "Baltimore", "MD"],
  ["ba-d", "holiday-festival-of-trains-in-baltimore-baltimore-md", "Holiday Festival of Trains in Baltimore", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "21223", "Baltimore", "MD"],
  ["ba-e", "maryland-holiday-light-spectacular-timonium-md", "Maryland Holiday Light Spectacular", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "21093", "Timonium", "MD"],
  ["ba-f", "merriweather-symphony-of-lights-columbia-md", "Merriweather Symphony of Lights", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "21044", "Columbia", "MD"],
  ["ba-g", "hampden-holiday-markets-in-baltimore-baltimore-md", "Hampden Holiday Markets in Baltimore", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "21211", "Baltimore", "MD"],
  ["ba-h", "holiday-pops-in-baltimore-baltimore-md", "Holiday Pops in Baltimore", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "21201", "Baltimore", "MD"]];
const p = commonChecks(assert, BASE, EV);
// Baltimore's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("21230", C.areas("21230", "Baltimore")), "Federal Hill and South Baltimore");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("mta.maryland.gov"), "the local transit note");
assert.ok(!/embarkok\.com|mbta\.com|rtcsnv\.com|detroitmi\.gov|ridetarc\.org|wichitatransit\.org|kcstreetcar\.org|golynx\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Baltimore this-weekend page");
