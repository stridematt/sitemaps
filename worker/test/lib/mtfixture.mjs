// Shared fixture for the Montana state guide's this-weekend test (wk-cities/montana-mt.js, Dec 10 2026, state autopilot).
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town, off = "-07:00") => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00" + off, rows[rows.length - 1][0], zip, town, "MT"];
export const G = {
  "montana": [ev("a", "bozeman-symphony-holiday-spectacular-mt", "Bozeman Symphony Holiday Spectacular", [["2026-12-11", "19:30", ""], ["2026-12-12", "14:30", ""], ["2026-12-12", "19:30", ""]], false, "December 11 and 12, 2026", "59715", "Bozeman"),
    ev("b", "holiday-lantern-tours-missoula-mt", "Holiday Lantern Tours at Fort Missoula", [["2026-12-11", "18:00", "20:30"], ["2026-12-12", "18:00", "20:30"], ["2026-12-13", "17:30", "19:30"]], false, "December 11 to 13, 2026", "59804", "Missoula"),
    ev("c", "belgrade-holiday-hoopla-mt", "Belgrade Holiday Hoopla", [["2026-12-12", "17:00", "19:30"]], true, "Saturday, December 12, 2026, 5 to 7:30 pm", "59714", "Belgrade"),
    ev("d", "tiann-lubkemans-electric-christmas-great-falls-mt", "Tiann Lubkeman’s Electric Christmas in Great Falls", [["2026-12-12", "19:00", ""]], false, "Saturday, December 12, 2026, 7 pm", "59401", "Great Falls")],
};
const M = await import("../../src/index.js");
export function runOne(k) {
  const EV = G[k], BASE = `/christmas-events/${k}-mt`;
  const p = commonChecks(assert, BASE, EV);
  const C = M.wkCities().cities[BASE];
  for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${k}: ${e[9]} lands in a listed area`);
  assert.equal((p.match(/id="book"/g) || []).length, 1, k + ": one booking section");
  const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  assert.ok(dsc.includes("like " + C.wkLandmark.name) || !EV.some((e) => C.wkLandmark.re.test(e[2])), `${k}: weekend lead ${dsc}`);
  assert.ok(!/Virginia|Oklahoma|, OK\b|, IA\b/.test(p), k + ": nothing from another state");
  assert.equal(C.placeWord, "state");
  console.log("ok   " + C.inName + " this-weekend page");
  return C;
}
