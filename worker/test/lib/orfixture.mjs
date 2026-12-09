// Shared fixtures for the Oregon guides' this-weekend tests (wk-cities/<key>-or.js, Dec 9 2026, state autopilot;
// docs/oregon-regions.md). The events are real cards from tools/regions/or/events_import.json.
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-08:00", rows[rows.length - 1][0], zip, town, "OR"];
const SAT = (a, b) => [["2026-12-12", a, b]], SUN = (a, b) => [["2026-12-13", a, b]], BOTH = (a, b) => [["2026-12-12", a, b], ["2026-12-13", a, b]];
export const G = {
  "beaverton-hillsboro": [ev("a", "winter-wonderland-at-jackson-bottom-wetlands-preserve-hillsboro-or", "Winter Wonderland at Jackson Bottom Wetlands Preserve in Hillsboro", SAT("11:00", "16:00"), false, "Saturday, December 12, 2026", "97123", "Hillsboro"),
    ev("b", "santa-and-mrs-claus-at-frog-pond-farm-wilsonville-or", "Santa and Mrs. Claus at Frog Pond Farm in Wilsonville", SAT("09:00", "12:00"), true, "Saturday, December 12, 2026", "97070", "Wilsonville"),
    ev("c", "tigard-holiday-lights-walk-on-avon-street-or", "Tigard Holiday Lights Walk on Avon Street", SAT("18:30", "20:30"), false, "Saturday, December 12, 2026", "97223", "Tigard")],
  "salem-mid-valley": [ev("a", "keizer-holiday-lights-parade-on-river-road-or", "Keizer Holiday Lights Parade on River Road", SAT("19:00", ""), true, "Saturday, December 12, 2026", "97303", "Keizer"),
    ev("b", "silver-falls-winter-festival-at-silver-falls-state-park-sublimity-or", "Silver Falls Winter Festival at Silver Falls State Park in Sublimity", BOTH("10:00", "16:00"), true, "December 12 and 13, 2026", "97385", "Sublimity"),
    ev("c", "breakfast-with-santa-at-the-historic-carousel-albany-or", "Breakfast with Santa at the Historic Carousel in Albany", BOTH("08:00", "10:00"), false, "December 12 and 13, 2026", "97321", "Albany")],
  "eugene-springfield": [ev("a", "walking-in-a-winter-wonderland-at-cottage-grove-speedway-or", "Walking in a Winter Wonderland at Cottage Grove Speedway", BOTH("17:00", "21:00"), false, "December 12 and 13, 2026", "97424", "Cottage Grove"),
    ev("b", "family-musical-adventures-holiday-rhythms-of-the-winter-wonderland-eugene-or", "Family Musical Adventures: Holiday Rhythms of the Winter Wonderland in Eugene", SAT("10:00", "12:00"), true, "Saturday, December 12, 2026", "97401", "Eugene")],
  "oregon": [ev("a", "breakfast-with-santa-at-roguex-medford-or", "Breakfast with Santa at RogueX in Medford", SAT("08:30", "11:00"), false, "Saturday, December 12, 2026", "97501", "Medford"),
    ev("b", "sleigh-bells-and-silver-screens-holiday-concert-florence-or", "Sleigh Bells and Silver Screens Holiday Concert in Florence", SUN("14:00", "16:00"), true, "Sunday, December 13, 2026", "97439", "Florence")],
};
const M = await import("../../src/index.js");
export function runOne(k) {
  const EV = G[k], BASE = `/christmas-events/${k}-or`;
  const p = commonChecks(assert, BASE, EV);
  const C = M.wkCities().cities[BASE];
  for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${k}: ${e[9]} lands in a listed area`);
  assert.equal((p.match(/id="book"/g) || []).length, 1, k + ": one booking section");
  const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  assert.ok(dsc.includes("like " + C.wkLandmark.name) || !EV.some((e) => C.wkLandmark.re.test(e[2])), `${k}: weekend lead ${dsc}`);
  console.log("ok   " + C.inName + " this-weekend page");
  return C;
}
