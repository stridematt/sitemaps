// Shared fixtures for the New Jersey guides' this-weekend tests (wk-cities/<key>-nj.js, Dec 9 2026, state autopilot;
// docs/new-jersey-regions.md). The events are real cards from tools/regions/nj/events_import.json, rechecked on Dec 9.
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-05:00", rows[rows.length - 1][0], zip, town, "NJ"];
const SAT = (a, b) => [["2026-12-12", a, b]], SUN = (a, b) => [["2026-12-13", a, b]], BOTH = (a, b) => [["2026-12-12", a, b], ["2026-12-13", a, b]];
export const G = {
  "north-jersey": [ev("a", "christmas-festival-at-the-morristown-green-nj", "Christmas Festival at the Morristown Green", BOTH("12:00", "20:00"), true, "Weekends to December 20, 2026", "07960", "Morristown"),
    ev("b", "community-day-winter-wonderland-newark-nj", "Community Day: Winter Wonderland in Newark", SAT("12:00", "17:00"), true, "Saturday, December 12, 2026, noon to 5 pm", "07102", "Newark"),
    ev("c", "happy-holiday-market-jersey-city-nj", "Happy Holiday Market in Jersey City", BOTH("11:00", "18:00"), false, "December 12 and 13, 2026, 11 am to 6 pm", "07302", "Jersey City")],
  "jersey-shore": [ev("a", "holiday-wonderland-and-christmas-market-manahawkin-nj", "Holiday Wonderland and Christmas Market in Manahawkin", SAT("11:00", "17:00"), false, "Saturday, December 12, 2026, 11 am to 5 pm", "08050", "Manahawkin"),
    ev("b", "visit-with-santa-at-historic-longstreet-farm-holmdel-nj", "Visit with Santa at Historic Longstreet Farm in Holmdel", BOTH("12:00", "15:00"), false, "December 12 and 13, 2026, noon to 3 pm", "07733", "Holmdel"),
    ev("c", "atlantic-city-holiday-parade-and-market-nj", "Atlantic City Holiday Parade and Market", SAT("16:00", ""), false, "Saturday, December 12, 2026, 4 pm", "08401", "Atlantic City")],
  "south-jersey": [ev("a", "north-pole-at-harbaugh-village-mullica-hill-nj", "North Pole at Harbaugh Village in Mullica Hill", [["2026-12-12", "13:00", "21:00"], ["2026-12-13", "13:00", "20:00"]], false, "Set nights to December 23, 2026", "08062", "Mullica Hill"),
    ev("b", "free-santa-visits-at-extraordinary-ed-in-collingswood-nj", "Free Santa Visits at Extraordinary ED in Collingswood", BOTH("13:00", "15:00"), true, "Weekends in December, 1 to 3 pm", "08108", "Collingswood"),
    ev("c", "christmas-village-at-duffields-farm-market-sewell-nj", "Christmas Village at Duffield&rsquo;s Farm Market in Sewell", SAT("11:00", "16:00"), false, "Saturday, December 12, 2026, 11 am to 4 pm", "08080", "Sewell")],
  "new-jersey": [ev("a", "bac-holiday-model-train-show-woodbridge-nj", "BAC Holiday Model Train Show in Woodbridge", BOTH("14:00", "16:00"), true, "To December 30, 2026; weekends 2 to 4 pm", "07095", "Woodbridge"),
    ev("b", "holidays-around-the-world-at-new-brunswick-free-public-library-nj", "Holidays Around the World at New Brunswick Free Public Library", SAT("14:00", "16:00"), false, "Saturday, December 12, 2026, 2 to 4 pm", "08901", "New Brunswick"),
    ev("c", "holiday-lights-at-turtle-back-zoo-west-orange-nj", "Holiday Lights at Turtle Back Zoo in West Orange", BOTH("17:00", "21:00"), true, "Nightly to December 31, 2026, 5 to 9 pm", "07052", "West Orange")],
};
const M = await import("../../src/index.js");
export function runOne(k) {
  const EV = G[k], BASE = `/christmas-events/${k}-nj`;
  const p = commonChecks(assert, BASE, EV);
  const C = M.wkCities().cities[BASE];
  for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${k}: ${e[9]} lands in a listed area`);
  assert.equal((p.match(/id="book"/g) || []).length, 1, k + ": one booking section");
  const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  assert.ok(dsc.includes("like " + C.wkLandmark.name) || !EV.some((e) => C.wkLandmark.re.test(e[2])), `${k}: weekend lead ${dsc}`);
  console.log("ok   " + C.inName + " this-weekend page");
  return C;
}
