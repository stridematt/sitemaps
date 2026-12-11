// Shared fixture for the North Dakota state guide's this-weekend test (wk-cities/north-dakota-nd.js, Dec 10 2026, state autopilot).
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town, off = "-06:00") => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00" + off, rows[rows.length - 1][0], zip, town, "ND"];
export const G = {
  "north-dakota": [ev("a", "santa-fly-in-fargo-nd", "Santa Fly-In in Fargo", [["2026-12-12", "09:30", "12:00"]], false, "Saturday, December 12, 2026, 9:30 am to noon", "58102", "Fargo"),
    ev("b", "mandan-holiday-lights-on-main-nd", "Mandan Holiday Lights on Main", [["2026-11-27", "18:00", "", "2027-01-09"]], false, "Nightly through January 9, 2027, 5 to 10 pm", "58554", "Mandan"),
    ev("c", "story-time-with-santa-and-pictures-with-santa-bismarck-nd", "Story Time with Santa and Pictures with Santa in Bismarck", [["2026-12-12", "13:15", "16:00"], ["2026-12-13", "13:15", "16:00"]], false, "Saturdays and Sundays, December 12, 13, 19 and 20, 2026, 1:15 to 4 pm", "58504", "Bismarck"),
    ev("d", "jolabokaflod-christmas-book-flood-party-fargo-nd", "Christmas Book Flood Party in Fargo", [["2026-12-12", "14:00", "16:00"]], false, "Saturday, December 12, 2026, 2 to 4 pm", "58102", "Fargo")],
};
const M = await import("../../src/index.js");
export function runOne(k) {
  const EV = G[k], BASE = `/christmas-events/${k}-nd`;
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
