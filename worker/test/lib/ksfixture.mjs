// Shared fixtures for the Kansas guides' this-weekend tests (wk-cities/<key>-ks.js, Dec 10 2026, state autopilot;
// docs/kansas-regions.md). The clock is Dec 9 2026 1 pm Eastern (wkfixture); the weekend is Dec 12 and 13.
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-06:00", rows[rows.length - 1][0], zip, town, "KS"];
export const G = {
  "johnson-county": [ev("a", "luminary-walk-overland-park-ks", "Luminary Walk in Overland Park", [["2026-12-11", "17:00", "21:00"], ["2026-12-12", "17:00", "21:00"]], false, "December 11, 12, 18 and 19, 2026, 5 to 9 pm", "66013", "Overland Park"),
    ev("b", "holiday-lights-on-farmstead-lane-overland-park-ks", "Holiday Lights on Farmstead Lane in Overland Park", [["2026-11-26", "17:00", "22:00", "2026-12-31"]], true, "Nightly through December 31, 2026, 5 to 10 pm", "66221", "Overland Park"),
    ev("c", "free-photos-with-santa-or-the-grinch-at-the-olathe-community-center-ks", "Free Photos with Santa or the Grinch at the Olathe Community Center", [["2026-12-12", "11:00", "15:00"]], true, "Saturday, December 12, 2026, 11 am to 3 pm", "66061", "Olathe"),
    ev("d", "olde-world-christmas-at-strawberry-hill-museum-kansas-city-ks", "Olde World Christmas at Strawberry Hill Museum in Kansas City", [["2026-12-12", "11:30", ""], ["2026-12-13", "11:30", ""]], false, "Weekend tours to December 20, 2026", "66101", "Kansas City")],
  "kansas": [ev("a", "holiday-lights-at-hutchinson-zoo-ks", "Holiday Lights at Hutchinson Zoo", [["2026-12-12", "18:00", "21:00"]], false, "December 12, 18, 19 and 25 to 27, 2026, 6 to 9 pm", "67501", "Hutchinson"),
    ev("b", "winfield-isle-of-lights-at-island-park-ks", "Winfield Isle of Lights at Island Park", [["2026-11-26", "18:00", "22:00", "2026-12-30"]], false, "Nightly to December 30, 2026, 6 to 10 pm", "67156", "Winfield"),
    ev("c", "free-holiday-movies-at-mcpherson-opera-house-ks", "Free Holiday Movies at McPherson Opera House", [["2026-12-12", "15:00", ""]], true, "Saturday, December 12, 2026, 3 pm", "67460", "McPherson"),
    ev("d", "zoo-lights-joy-to-the-world-topeka-ks", "Zoo Lights 2026: Joy to the World in Topeka", [["2026-11-20", "17:00", "22:00", "2026-12-27"]], false, "Nightly to December 27, 2026", "66606", "Topeka")],
};
const M = await import("../../src/index.js");
export function runOne(k) {
  const EV = G[k], BASE = `/christmas-events/${k}-ks`;
  const p = commonChecks(assert, BASE, EV);
  const C = M.wkCities().cities[BASE];
  for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${k}: ${e[9]} lands in a listed area`);
  assert.equal((p.match(/id="book"/g) || []).length, 1, k + ": one booking section");
  const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  assert.ok(dsc.includes("like " + C.wkLandmark.name) || !EV.some((e) => C.wkLandmark.re.test(e[2])), `${k}: weekend lead ${dsc}`);
  assert.ok(!/Virginia|Arizona|, AZ\b|, VA\b/.test(p), k + ": nothing from another state");
  console.log("ok   " + C.inName + " this-weekend page");
  return C;
}
