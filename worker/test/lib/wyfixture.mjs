// Shared fixture for the Wyoming state guide's this-weekend test (wk-cities/wyoming-wy.js, Dec 10 2026, state autopilot).
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town, off = "-07:00") => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00" + off, rows[rows.length - 1][0], zip, town, "WY"];
export const G = {
  "wyoming": [ev("a", "skate-with-santa-at-david-street-station-casper-wy", "Skate with Santa at David Street Station in Casper", [["2026-12-12", "13:00", "15:00"]], false, "Saturdays, December 12 and 19, 2026, 1 to 3 pm", "82601", "Casper"),
    ev("b", "meet-santas-horses-at-kringle-ranch-cheyenne-wy", "Meet Santa’s Horses at Kringle Ranch in Cheyenne", [["2026-12-12", "10:00", "15:00"]], false, "Saturdays, December 12 and 19, 2026, 10 am to 3 pm", "82001", "Cheyenne"),
    ev("c", "the-nutcracker-by-rising-star-casper-wy", "The Nutcracker by Rising Star in Casper", [["2026-12-12", "13:30", ""], ["2026-12-12", "19:00", ""]], false, "Saturday, December 12, 2026, 1:30 and 7 pm", "82609", "Casper"),
    ev("d", "santa-saturdays-at-the-downtown-gazebo-rock-springs-wy", "Santa Saturdays at the Downtown Gazebo in Rock Springs", [["2026-12-12", "11:00", "14:00"]], true, "Saturdays to December 19, 2026, 11 am to 2 pm", "82901", "Rock Springs")],
};
const M = await import("../../src/index.js");
export function runOne(k) {
  const EV = G[k], BASE = `/christmas-events/${k}-wy`;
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
