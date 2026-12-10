// Shared fixtures for the New York pass 1 guides' this-weekend tests (wk-cities/<key>-ny.js, Dec 10 2026, state autopilot;
// docs/new-york-regions.md). The events are real cards from tools/regions/ny/events_import.json, rechecked on Dec 10.
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-05:00", rows[rows.length - 1][0], zip, town, "NY"];
const SAT = (a, b) => [["2026-12-12", a, b]], SUN = (a, b) => [["2026-12-13", a, b]], BOTH = (a, b) => [["2026-12-12", a, b], ["2026-12-13", a, b]];
export const G = {
  "nyc-boroughs": [ev("a", "winter-lantern-festival-at-snug-harbor-on-staten-island-ny", "Winter Lantern Festival at Snug Harbor on Staten Island", BOTH("17:00", "22:00"), false, "Nightly to January 10, 2027, 5 to 10 pm", "10301", "Staten Island"),
    ev("b", "winter-wonderland-family-day-at-the-bronx-museum-ny", "Winter Wonderland Family Day at The Bronx Museum", SAT("13:00", "16:00"), true, "Saturday, December 12, 2026, 1 to 4 pm", "10456", "Bronx"),
    ev("c", "holidaytopia-with-brooklyn-bridge-parents-at-city-point-ny", "Holidaytopia with Brooklyn Bridge Parents at City Point", SAT("11:00", "14:00"), true, "Saturday, December 12, 2026, 11 am", "11201", "Brooklyn"),
    ev("d", "calpullis-navidad-at-flushing-town-hall-ny", "Calpulli&rsquo;s Navidad at Flushing Town Hall", SAT("14:15", ""), false, "Saturday, December 12, 2026, 2:15 pm", "11354", "Flushing")],
  "long-island": [ev("a", "nassau-county-holiday-light-show-at-nassau-coliseum-uniondale-ny", "Nassau County Holiday Light Show at Nassau Coliseum in Uniondale", BOTH("17:00", "22:00"), false, "Select nights to December 31, 2026", "11553", "Uniondale"),
    ev("b", "mineola-village-holiday-festival-at-memorial-park-ny", "Mineola Village Holiday Festival at Memorial Park", BOTH("15:00", "20:00"), true, "December 12 and 13, 2026, 3 to 8 pm", "11501", "Mineola"),
    ev("c", "santa-comes-to-town-on-the-greenport-scoot-at-the-railroad-museum-of-long-ny", "Santa Comes to Town on the Greenport Scoot at the Railroad Museum of Long Island", SAT("10:30", ""), false, "Saturday, December 12, 2026, 10:30 am", "11944", "Greenport")],
  "westchester-hudson-valley": [ev("a", "tarrytown-and-sleepy-hollow-winter-stroll-ny", "Tarrytown and Sleepy Hollow Winter Stroll", SAT("13:00", "17:00"), false, "Saturday, December 12, 2026, 1 to 5 pm", "10591", "Tarrytown"),
    ev("b", "the-santa-claus-experience-and-tree-lighting-at-harbor-island-park-mamaroneck-ny", "The Santa Claus Experience and Tree Lighting at Harbor Island Park in Mamaroneck", BOTH("17:00", "21:00"), false, "December 12 and 13, 2026, 5 to 9 pm", "10543", "Mamaroneck"),
    ev("c", "orangeburg-holiday-parade-ny", "Orangeburg Holiday Parade", SAT("18:00", "21:00"), true, "Saturday, December 12, 2026, 6 to 9 pm", "10962", "Orangeburg")],
};
const M = await import("../../src/index.js");
export function runOne(k) {
  const EV = G[k], BASE = `/christmas-events/${k}-ny`;
  const p = commonChecks(assert, BASE, EV);
  const C = M.wkCities().cities[BASE];
  for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${k}: ${e[9]} lands in a listed area`);
  assert.equal((p.match(/id="book"/g) || []).length, 1, k + ": one booking section");
  const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  assert.ok(dsc.includes("like " + C.wkLandmark.name) || !EV.some((e) => C.wkLandmark.re.test(e[2])), `${k}: weekend lead ${dsc}`);
  console.log("ok   " + C.inName + " this-weekend page");
  return C;
}
