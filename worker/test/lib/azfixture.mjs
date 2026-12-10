// Shared fixtures for the Arizona guides' this-weekend tests (wk-cities/<key>-az.js, Dec 10 2026, state autopilot).
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-07:00", rows[rows.length - 1][0], zip, town, "AZ"];
export const G = {
  "east-valley": [ev("a", "riparian-after-dark-holiday-light-trail-gilbert-az", "Riparian After Dark: Holiday Light Trail in Gilbert", [["2026-12-12", "17:30", "21:00"], ["2026-12-13", "17:30", "21:00"]], false, "Nightly Dec 11 to 22, 2026, 5:30 to 9 pm", "85234", "Gilbert"),
    ev("b", "fantasy-of-lights-boat-parade-tempe-az", "Fantasy of Lights Boat Parade in Tempe", [["2026-12-12", "16:00", "21:00"]], true, "Saturday, December 12, 2026, 4 to 9 pm", "85281", "Tempe"),
    ev("c", "santas-house-chandler-az", "Santa’s House in Chandler", [["2026-12-12", "09:00", "13:00"]], true, "Saturday, December 12, 2026, 9 am to 1 pm", "85225", "Chandler"),
    ev("d", "loop-of-lights-stv-san-tan-valley-az", "Loop of Lights STV in San Tan Valley", [["2026-12-01", "", "", "2026-12-31"]], true, "Every night in December 2026", "85140", "San Tan Valley")],
  "west-valley": [ev("a", "glow-on-monroe-electric-light-parade-buckeye-az", "Glow on Monroe Electric Light Parade in Buckeye", [["2026-12-12", "18:00", "21:00"]], true, "Saturday, December 12, 2026, 6 to 9 pm", "85326", "Buckeye"),
    ev("b", "peoria-holiday-festival-and-tree-lighting-az", "Peoria Holiday Festival and Tree Lighting", [["2026-12-12", "17:00", "21:00"]], true, "Saturday, December 12, 2026, 5 to 9 pm", "85345", "Peoria"),
    ev("c", "the-rinq-free-ice-skating-goodyear-az", "The Rinq Free Ice Skating in Goodyear", [["2026-12-12", "17:00", "21:00"], ["2026-12-13", "17:00", "21:00"]], true, "Fridays to Sundays into January 3, 2027", "85395", "Goodyear"),
    ev("d", "the-nice-list-at-arizona-broadway-theatre-peoria-az", "The Nice List at Arizona Broadway Theatre in Peoria", [["2026-12-12", "10:00", ""], ["2026-12-13", "10:00", ""]], false, "December 12 to 23, 2026, 10 am", "85382", "Peoria")],
  "arizona": [ev("a", "douglas-on-ice-az", "Douglas on Ice", [["2026-12-11", "16:00", "21:00"], ["2026-12-12", "16:00", "21:00"], ["2026-12-13", "16:00", "21:00"]], false, "Fridays to Sundays through December 27, 2026, 4 to 9 pm", "85607", "Douglas"),
    ev("b", "tombstone-annual-holiday-light-parade-az", "Tombstone Annual Holiday Light Parade", [["2026-12-12", "18:00", "21:00"]], false, "Saturday, December 12, 2026, 6 pm", "85638", "Tombstone"),
    ev("c", "old-frontier-christmas-light-tours-in-benson-az", "Old Frontier Christmas: Light Tours in Benson", [["2026-12-11", "18:00", "21:00"], ["2026-12-12", "18:00", "21:00"]], true, "December 11, 12, 18 and 19, 2026, 6 to 9 pm", "85602", "Benson"),
    ev("d", "holiday-lights-parade-flagstaff-az", "Greater Flagstaff Chamber and Wecom Holiday Lights Parade", [["2026-12-12", "18:00", "20:00"]], true, "Saturday, December 12, 2026, 6 pm", "86001", "Flagstaff")],
};
const M = await import("../../src/index.js");
export function runOne(k) {
  const EV = G[k], BASE = `/christmas-events/${k}-az`;
  const p = commonChecks(assert, BASE, EV);
  const C = M.wkCities().cities[BASE];
  for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${k}: ${e[9]} lands in a listed area`);
  assert.equal((p.match(/id="book"/g) || []).length, 1, k + ": one booking section");
  const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  assert.ok(dsc.includes("like " + C.wkLandmark.name) || !EV.some((e) => C.wkLandmark.re.test(e[2])), `${k}: weekend lead ${dsc}`);
  assert.ok(!/Virginia|Colorado Springs|, CO\b/.test(p), k + ": nothing from another state");
  console.log("ok   " + C.inName + " this-weekend page");
  return C;
}
