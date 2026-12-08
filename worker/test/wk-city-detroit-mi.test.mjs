// Detroit's this-weekend page (wk-cities/detroit-mi.js). Run: node test/wk-city-detroit-mi.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/detroit-mi";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["de-a", "winter-at-the-station-in-detroit-detroit-mi", "Winter at The Station in Detroit", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "48216", "Detroit", "MI"],
  ["de-b", "wild-lights-at-the-detroit-zoo-in-royal-oak-royal-oak-mi", "Wild Lights at the Detroit Zoo in Royal Oak", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "48067", "Royal Oak", "MI"],
  ["de-c", "holiday-nights-in-greenfield-village-in-dearborn-dearborn-mi", "Holiday Nights in Greenfield Village in Dearborn", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "48124", "Dearborn", "MI"],
  ["de-d", "holly-trolley-in-downtown-detroit-in-detroit-detroit-mi", "Holly Trolley in Downtown Detroit in Detroit", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "48226", "Detroit", "MI"],
  ["de-e", "eastern-market-sunday-holiday-market-in-detroit-detroit-mi", "Eastern Market Sunday Holiday Market in Detroit", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "48207", "Detroit", "MI"],
  ["de-f", "wayne-county-lightfest-westland-mi", "Wayne County LightFest", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "48185", "Westland", "MI"],
  ["de-g", "the-big-bright-light-show-rochester-mi", "The Big, Bright Light Show", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "48307", "Rochester", "MI"],
  ["de-h", "winter-wonders-at-entrance-one-at-hudson-s-detroit-in-detroit-detroit-mi", "Winter Wonders at Entrance One at Hudson's Detroit in Detroit", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "48226", "Detroit", "MI"]];
const p = commonChecks(assert, BASE, EV);
// Detroit's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("48216", C.areas("48216", "Detroit")), "Corktown");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("detroitmi.gov"), "the local transit note");
assert.ok(!/embarkok\.com|mbta\.com|rtcsnv\.com|ridetarc\.org|wichitatransit\.org|kcstreetcar\.org|golynx\.com|mta\.maryland\.gov/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Detroit this-weekend page");
