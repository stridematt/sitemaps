// Shared fixtures for the new North Carolina guides' this-weekend tests (wk-cities/<key>-nc.js, Dec 9 2026, state
// autopilot). The events are real cards from tools/regions/nc/events_import.json and events_reuse.json.
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-05:00", rows[rows.length - 1][0], zip, town, "NC"];
const SAT = (a, b) => [["2026-12-12", a, b]], SUN = (a, b) => [["2026-12-13", a, b]], BOTH = (a, b) => [["2026-12-12", a, b], ["2026-12-13", a, b]];
export const G = {
  "wake-county": [ev("a", "happy-holly-days-parade-holly-springs-nc", "Happy Holly Days Parade in Holly Springs", SAT("10:00", ""), true, "Saturday, December 12, 2026, 10 am", "27540", "Holly Springs"),
    ev("b", "cary-jaycees-christmas-parade-nc", "Cary Jaycees Christmas Parade", SAT("14:00", "16:00"), false, "Saturday, December 12, 2026, 2 to 4 pm", "27511", "Cary"),
    ev("c", "santas-workshop-cary-nc", "Santa&rsquo;s Workshop in Cary", SAT("10:00", "13:30"), true, "Saturday, December 12, 2026, 10 am to 1:30 pm", "27511", "Cary")],
  "concord-lake-norman": [ev("a", "kannapolis-christmas-parade-nc", "Kannapolis Christmas Parade", SAT("18:00", ""), true, "Saturday, December 12, 2026, 6 pm", "28081", "Kannapolis"),
    ev("b", "holiday-living-history-day-at-hugh-torance-house-and-store-huntersville-nc", "Holiday Living History Day at Hugh Torance House and Store in Huntersville", SUN("13:00", "16:00"), true, "Sunday, December 13, 2026, 1 to 4 pm", "28078", "Huntersville")],
  "north-carolina": [ev("a", "winter-lights-asheville-nc", "Winter Lights in Asheville", BOTH("17:30", "22:00"), false, "Nightly through January 3, 2027", "28806", "Asheville"),
    ev("b", "tarboro-christmas-parade-nc", "Tarboro Christmas Parade", SUN("14:00", "16:00"), true, "Sunday, December 13, 2026, 2 to 4 pm", "27886", "Tarboro")],
};
const M = await import("../../src/index.js");
export function runOne(k) {
  const EV = G[k], BASE = `/christmas-events/${k}-nc`;
  const p = commonChecks(assert, BASE, EV);
  const C = M.wkCities().cities[BASE];
  for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${k}: ${e[9]} lands in a listed area`);
  assert.equal((p.match(/id="book"/g) || []).length, 1, k + ": one booking section");
  const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  assert.ok(dsc.includes("like " + C.wkLandmark.name) || !EV.some((e) => C.wkLandmark.re.test(e[2])), `${k}: weekend lead ${dsc}`);
  console.log("ok   " + C.inName + " this-weekend page");
  return C;
}
