// Shared fixtures for the Michigan pass 1 (metro Detroit) region guides' this-weekend tests (wk-cities/<key>-mi.js, Dec 9 2026,
// state autopilot). The events are real cards from tools/regions/mi/events_import.json, rechecked on Dec 9.
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-05:00", rows[rows.length - 1][0], zip, town, "MI"];
const SAT = (a, b) => [["2026-12-12", a, b]], SUN = (a, b) => [["2026-12-13", a, b]], BOTH = (a, b) => [["2026-12-12", a, b], ["2026-12-13", a, b]];
export const G = {
  "oakland-macomb": [ev("a", "hollydazzle-at-the-michigan-renaissance-festival-mi", "HollyDazzle at the Michigan Renaissance Festival", BOTH("17:00", "21:00"), false, "Select nights to December 31, 2026, from 5 pm", "48442", "Holly"),
    ev("b", "polar-party-troy-mi", "Polar Party in Troy", SAT("17:00", "20:00"), true, "Saturday, December 12, 2026, 5 to 8 pm", "48084", "Troy"),
    ev("c", "downtown-light-parade-in-mount-clemens-downtown-mount-clemens-mi", "Downtown Light Parade in Mount Clemens", SAT("19:00", "21:00"), true, "Saturday, December 12, 2026, 7 to 9 pm", "48043", "Mount Clemens"),
    ev("d", "holly-dickens-festival-mi", "Holly Dickens Festival", SUN("12:00", "17:00"), true, "Sunday, December 13, 2026, noon to 5 pm", "48442", "Holly")],
  "wayne-county": [ev("a", "fantasyland-lincoln-park-mi", "Fantasyland in Lincoln Park", BOTH("14:00", "20:00"), false, "Weekends 2 to 8 pm to December 24, 2026", "48146", "Lincoln Park"),
    ev("b", "noel-nights-hot-cocoa-walk-and-train-rides-trenton-mi", "Noel Nights Hot Cocoa Walk and Train Rides in Trenton", SAT("12:00", "17:00"), true, "Saturday, December 12, 2026, noon to 5 pm", "48183", "Trenton"),
    ev("c", "santa-visits-at-maybury-farm-northville-mi", "Santa Visits at Maybury Farm in Northville", BOTH("10:00", "15:00"), false, "December 12 and 13, 2026, 10 am to 3 pm", "48167", "Northville"),
    ev("d", "westland-winter-market-mi", "Westland Winter Market", SAT("16:00", "19:00"), true, "Saturday, December 12, 2026, 4 to 7 pm", "48185", "Westland")],
};
const M = await import("../../src/index.js");
export function runOne(k) {
  const EV = G[k], BASE = `/christmas-events/${k}-mi`;
  const p = commonChecks(assert, BASE, EV);
  const C = M.wkCities().cities[BASE];
  for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${k}: ${e[9]} lands in a listed area`);
  assert.equal((p.match(/id="book"/g) || []).length, 1, k + ": one booking section");
  const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  assert.ok(dsc.includes("like " + C.wkLandmark.name) || !EV.some((e) => C.wkLandmark.re.test(e[2])), `${k}: weekend lead ${dsc}`);
  console.log("ok   " + C.inName + " this-weekend page");
  return C;
}
