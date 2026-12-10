// Shared fixtures for the Pennsylvania pass 1 region guides' this-weekend tests (wk-cities/<key>-pa.js, Dec 9 2026, state
// autopilot). The events are real cards from tools/regions/pa/events_import.json, as rechecked (tools/regions/pa/ev_pa_all.py).
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-05:00", rows[rows.length - 1][0], zip, town, "PA"];
const SAT = (a, b) => [["2026-12-12", a, b]], BOTH = (a, b) => [["2026-12-12", a, b], ["2026-12-13", a, b]];
export const G = {
  "philadelphia-suburbs": [ev("a", "rose-tree-festival-of-lights-at-rose-tree-park-media-pa", "Rose Tree Festival of Lights at Rose Tree Park in Media", BOTH("", ""), true, "December 10, 12 and 13, 2026", "19063", "Media"),
    ev("b", "santafest-at-the-american-helicopter-museum-west-chester-pa", "SantaFest at the American Helicopter Museum in West Chester", SAT("10:00", "13:00"), false, "Saturday, December 12, 2026, 10 am to 1 pm", "19380", "West Chester"),
    ev("c", "downingtown-christmas-parade-pa", "Downingtown Christmas Parade", SAT("15:00", "17:00"), true, "Saturday, December 12, 2026, 3 to 5 pm", "19335", "Downingtown")],
  "lehigh-valley": [ev("a", "easton-winter-village-pa", "Easton Winter Village", BOTH("12:00", ""), true, "Fridays to Sundays to December 20, 2026", "18042", "Easton"),
    ev("b", "very-merry-cookie-party-allentown-pa", "Very Merry Cookie Party in Allentown", BOTH("12:00", "14:00"), false, "December 12 and 13, 2026, noon to 2 pm", "18101", "Allentown"),
    ev("c", "breakfast-with-st-nick-bethlehem-pa", "Breakfast with St. Nick in Bethlehem", SAT("09:00", ""), false, "Saturday, December 12, 2026, 9 am", "18015", "Bethlehem")],
};
const M = await import("../../src/index.js");
export function runOne(k) {
  const EV = G[k], BASE = `/christmas-events/${k}-pa`;
  const p = commonChecks(assert, BASE, EV);
  const C = M.wkCities().cities[BASE];
  for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${k}: ${e[9]} lands in a listed area`);
  assert.equal((p.match(/id="book"/g) || []).length, 1, k + ": one booking section");
  const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  assert.ok(dsc.includes("like " + C.wkLandmark.name) || !EV.some((e) => C.wkLandmark.re.test(e[2])), `${k}: weekend lead ${dsc}`);
  console.log("ok   " + C.inName + " this-weekend page");
  return C;
}
