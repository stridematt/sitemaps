// Shared fixtures for the Wisconsin pass 1 region guides' this-weekend tests (wk-cities/<key>-wi.js, Dec 9 2026, state
// autopilot). The events are real cards from tools/regions/wi/events_import.json, rechecked on Dec 9.
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-06:00", rows[rows.length - 1][0], zip, town, "WI"];
const SAT = (a, b) => [["2026-12-12", a, b]], SUN = (a, b) => [["2026-12-13", a, b]], BOTH = (a, b) => [["2026-12-12", a, b], ["2026-12-13", a, b]];
export const G = {
  "madison": [ev("a", "holiday-express-model-train-and-flower-show-at-olbrich-botanical-madison-wi", "Holiday Express Model Train and Flower Show at Olbrich Botanical Gardens in Madison", BOTH("10:00", "16:00"), false, "December 5, 2026 to January 3, 2027, 10 am to 4 pm", "53704", "Madison"),
    ev("b", "santa-on-state-madison-wi", "Santa on State in Madison", BOTH("15:00", "18:00"), true, "December 12 and 13, 2026, 3 to 6 pm", "53703", "Madison"),
    ev("c", "christkindlmarket-verona-at-century-school-park-wi", "Christkindlmarket Verona at Century School Park", BOTH("15:00", "18:00"), false, "December 11 to 13, 2026, 3 to 6 pm", "53593", "Verona")],
  "green-bay": [ev("a", "timber-rattlers-holiday-lights-appleton-wi", "Timber Rattlers Holiday Lights in Appleton", BOTH("17:00", "20:30"), false, "November 13, 2026 to January 2, 2027, 5 to 8:30 pm on open nights", "54913", "Appleton"),
    ev("b", "children-only-shop-green-bay-wi", "Children Only Shop in Green Bay", SAT("12:00", "15:00"), false, "Saturday, December 12, 2026, noon to 3 pm", "54303", "Green Bay"),
    ev("c", "oshkosh-food-co-op-skyway-to-santa-wi", "Oshkosh Food Co-op Skyway to Santa", BOTH("11:00", "15:45"), true, "December 12 and 13, 2026, 11 am to 3:45 pm", "54901", "Oshkosh")],
  "janesville": [ev("a", "home-run-holiday-lights-at-abc-supply-stadium-beloit-wi", "Home Run Holiday Lights at ABC Supply Stadium in Beloit", BOTH("17:00", "21:00"), false, "November 13, 2026 to January 3, 2027, 5 to 9 pm", "53511", "Beloit"),
    ev("b", "morning-with-santa-rotary-botanical-gardens-janesville-wi", "Morning with Santa at Rotary Botanical Gardens in Janesville", SAT("09:00", "11:00"), false, "Saturday, December 12, 2026", "53545", "Janesville"),
    ev("c", "swim-with-santa-at-whitewater-aquatic-and-fitness-center-wi", "Swim with Santa at Whitewater Aquatic and Fitness Center", SAT("16:30", "18:30"), false, "Saturday, December 12, 2026, 4:30 to 6:30 pm", "53190", "Whitewater")],
};
const M = await import("../../src/index.js");
export function runOne(k) {
  const EV = G[k], BASE = `/christmas-events/${k}-wi`;
  const p = commonChecks(assert, BASE, EV);
  const C = M.wkCities().cities[BASE];
  for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${k}: ${e[9]} lands in a listed area`);
  assert.equal((p.match(/id="book"/g) || []).length, 1, k + ": one booking section");
  const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  assert.ok(dsc.includes("like " + C.wkLandmark.name) || !EV.some((e) => C.wkLandmark.re.test(e[2])), `${k}: weekend lead ${dsc}`);
  console.log("ok   " + C.inName + " this-weekend page");
  return C;
}
