// Boston's this-weekend page (wk-cities/boston-ma.js). Run: node test/wk-city-boston-ma.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/boston-ma";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["bo-a", "snowport-holiday-market-in-boston-boston-ma", "Snowport Holiday Market in Boston", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "02210", "Boston", "MA"],
  ["bo-b", "holiday-pops-kids-matinee-in-boston-boston-ma", "Holiday Pops Kids' Matinee in Boston", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "02115", "Boston", "MA"],
  ["bo-c", "edaville-s-winter-wonderland-in-carver-carver-ma", "Edaville’s Winter Wonderland in Carver", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "02330", "Carver", "MA"],
  ["bo-d", "la-salette-christmas-festival-of-lights-attleboro-ma", "La Salette Christmas Festival of Lights", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "02703", "Attleboro", "MA"],
  ["bo-e", "zoolights-at-stone-zoo-stoneham-ma", "ZooLights at Stone Zoo", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "02180", "Stoneham", "MA"],
  ["bo-f", "black-nativity-by-langston-hughes-at-the-emerson-paramount-center-in-b-boston-ma", "Black Nativity by Langston Hughes at the Emerson Paramount Center in Boston", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "02111", "Boston", "MA"],
  ["bo-g", "midwinter-revels-2026-cambridge-ma", "Midwinter Revels 2026", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "02138", "Cambridge", "MA"],
  ["bo-h", "the-nutcracker-in-boston-boston-ma", "The Nutcracker in Boston", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "02111", "Boston", "MA"]];
const p = commonChecks(assert, BASE, EV);
// Boston's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("02210", C.areas("02210", "Boston")), "the Seaport");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("mbta.com"), "the local transit note");
assert.ok(!/embarkok\.com|rtcsnv\.com|detroitmi\.gov|ridetarc\.org|wichitatransit\.org|kcstreetcar\.org|golynx\.com|mta\.maryland\.gov/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Boston this-weekend page");
