// Shared fixtures for the Nebraska guides' this-weekend tests (wk-cities/<key>-ne.js, Dec 10 2026, state autopilot).
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-06:00", rows[rows.length - 1][0], zip, town, "NE"];
export const G = {
  "lincoln": [ev("a", "the-nutcracker-lincoln-midwest-ballet-company-ne", "The Nutcracker, Lincoln Midwest Ballet Company", [["2026-12-12", "14:00", ""], ["2026-12-12", "19:00", ""], ["2026-12-13", "14:00", ""]], false, "December 12 and 13, 2026", "68508", "Lincoln"),
    ev("b", "santa-fun-run-and-walk-lincoln-ne", "Santa Fun Run and Walk in Lincoln", [["2026-12-12", "09:00", "10:00"]], false, "Saturday, December 12, 2026, 9 to 10 am", "68508", "Lincoln"),
    ev("c", "cookies-with-santa-lincoln-ne", "Cookies with Santa in Lincoln", [["2026-12-12", "13:00", "15:00"]], false, "Saturday, December 12, 2026, 1 to 3 pm", "68504", "Lincoln"),
    ev("d", "southpointe-pavilions-visits-with-santa-lincoln-ne", "SouthPointe Pavilions Visits with Santa in Lincoln", [["2026-12-11", "16:00", "20:00"], ["2026-12-12", "13:00", "20:00"], ["2026-12-13", "13:00", "17:00"]], true, "Fridays to Sundays through December 20, 2026", "68516", "Lincoln")],
  "nebraska": [ev("a", "christmas-at-the-codys-north-platte-ne", "Christmas at the Cody’s in North Platte", [["2026-12-11", "17:30", "20:00"], ["2026-12-12", "17:30", "20:00"], ["2026-12-13", "17:30", "20:00"]], false, "Evenings of December 11 to 13 and 18 to 20, 2026", "69101", "North Platte"),
    ev("b", "christmas-past-and-present-grand-island-ne", "Christmas Past and Present in Grand Island", [["2026-12-11", "18:00", "21:00"], ["2026-12-12", "18:00", "21:00"]], false, "Dec 4, 5, 11 and 12, 2026", "68801", "Grand Island"),
    ev("c", "christmas-at-cody-park-kids-costume-parade-north-platte-ne", "Christmas at Cody Park Kids Costume Parade in North Platte", [["2026-12-12", "16:00", "17:00"]], true, "Saturday, December 12, 2026, 4 to 5 pm", "69101", "North Platte"),
    ev("d", "breakfast-with-santa-at-the-fremont-city-auditorium-ne", "Breakfast with Santa at the Fremont City Auditorium", [["2026-12-12", "09:00", "12:30"]], false, "Saturday, December 12, 2026, 9 am to 12:30 pm", "68025", "Fremont")],
};
const M = await import("../../src/index.js");
export function runOne(k) {
  const EV = G[k], BASE = `/christmas-events/${k}-ne`;
  const p = commonChecks(assert, BASE, EV);
  const C = M.wkCities().cities[BASE];
  for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${k}: ${e[9]} lands in a listed area`);
  assert.equal((p.match(/id="book"/g) || []).length, 1, k + ": one booking section");
  const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  assert.ok(dsc.includes("like " + C.wkLandmark.name) || !EV.some((e) => C.wkLandmark.re.test(e[2])), `${k}: weekend lead ${dsc}`);
  assert.ok(!/Virginia|Oklahoma|, OK\b|, IA\b/.test(p), k + ": nothing from another state");
  console.log("ok   " + C.inName + " this-weekend page");
  return C;
}
