// Shared fixture for the South Dakota state guide's this-weekend test (wk-cities/south-dakota-sd.js, Dec 10 2026, state autopilot).
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town, off = "-06:00") => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00" + off, rows[rows.length - 1][0], zip, town, "SD"];
export const G = {
  "south-dakota": [ev("a", "storybook-islands-christmas-nights-of-lights-rapid-city-sd", "Storybook Island’s Christmas Nights of Lights in Rapid City", [["2026-12-11", "17:30", "20:30"], ["2026-12-12", "17:30", "20:30"], ["2026-12-13", "17:30", "20:30"]], false, "Select nights to December 20, 2026, 5:30 to 8:30 pm", "57702", "Rapid City", "-07:00"),
    ev("b", "elf-the-musical-sioux-falls-sd", "Elf: The Musical in Sioux Falls", [["2026-12-12", "14:00", "21:00"], ["2026-12-13", "14:00", "15:30"]], false, "December 10 to 13, 2026", "57104", "Sioux Falls"),
    ev("c", "cookies-with-santa-sioux-falls-sd", "Cookies with Santa in Sioux Falls", [["2026-12-12", "11:00", "13:00"]], true, "Saturday, December 12, 2026, 11 am to 1 pm", "57106", "Sioux Falls"),
    ev("d", "holiday-marketplace-pop-up-with-the-grinch-rapid-city-sd", "Holiday Marketplace Pop-Up with the Grinch in Rapid City", [["2026-12-12", "10:00", "16:00"]], true, "Saturday, December 12, 2026, 10 am to 4 pm", "57701", "Rapid City", "-07:00")],
};
const M = await import("../../src/index.js");
export function runOne(k) {
  const EV = G[k], BASE = `/christmas-events/${k}-sd`;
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
