// Shared fixtures for the Florida region guides' this-weekend tests (wk-cities/<key>-fl.js, Dec 9 2026, state autopilot
// pass 1, Orlando and Central Florida). The events are real cards from tools/regions/fl/events_import.json.
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-05:00", rows[rows.length - 1][0], zip, town, "FL"];
const SAT = (a, b) => [["2026-12-12", a, b]], SUN = (a, b) => [["2026-12-13", a, b]], BOTH = (a, b) => [["2026-12-12", a, b], ["2026-12-13", a, b]];
export const G = {
  "seminole-county": [ev("a", "deltona-holiday-parade-fl", "Deltona Holiday Parade", SAT("18:00", ""), false, "Saturday, December 12, 2026, 6 pm", "32725", "Deltona"),
    ev("b", "debary-christmas-parade-fl", "DeBary Christmas Parade", SUN("15:00", ""), true, "Sunday, December 13, 2026, 3 pm", "32713", "DeBary"),
    ev("c", "winterfest-oviedo-fl", "Winterfest in Oviedo", SAT("10:00", "16:00"), false, "Saturday, December 12, 2026, 10 am to 4 pm", "32765", "Oviedo")],
  "lake-county": [ev("a", "groveland-35th-annual-christmas-parade-fl", "Groveland 35th Annual Christmas Parade", SAT("10:00", "12:00"), false, "Saturday, December 12, 2026, 10 am to noon", "34736", "Groveland"),
    ev("b", "holly-jolly-arts-and-crafts-festival-the-villages-fl", "Holly Jolly Arts and Crafts Festival in The Villages", BOTH("10:00", "17:00"), true, "December 12 and 13, 2026, 10 am to 5 pm", "32162", "The Villages")],
  "space-coast": [ev("a", "cocoa-beach-christmas-boat-parade-fl", "Cocoa Beach Christmas Boat Parade", SAT("18:00", ""), false, "Saturday, December 12, 2026, 6 pm", "32931", "Cocoa Beach"),
    ev("b", "a-very-american-christmas-parade-in-downtown-melbourne-fl", "A Very American Christmas Parade in Downtown Melbourne", SAT("10:00", "13:00"), true, "Saturday, December 12, 2026, 10 am to 1 pm", "32901", "Melbourne")],
};
const M = await import("../../src/index.js");
export function runOne(k) {
  const EV = G[k], BASE = `/christmas-events/${k}-fl`;
  const p = commonChecks(assert, BASE, EV);
  const C = M.wkCities().cities[BASE];
  for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${k}: ${e[9]} lands in a listed area`);
  assert.equal((p.match(/id="book"/g) || []).length, 1, k + ": one booking section");
  const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  assert.ok(dsc.includes("like " + C.wkLandmark.name) || !EV.some((e) => C.wkLandmark.re.test(e[2])), `${k}: weekend lead ${dsc}`);
  console.log("ok   " + C.inName + " this-weekend page");
  return C;
}
