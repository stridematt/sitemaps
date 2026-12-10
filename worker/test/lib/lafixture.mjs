// Shared fixtures for the Louisiana guides' this-weekend tests (wk-cities/<key>-la.js, Dec 10 2026, state autopilot;
// docs/louisiana-regions.md). The events are real cards from tools/regions/la (events_import.json, ev_new.py), rechecked on Dec 10.
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-06:00", rows[rows.length - 1][0], zip, town, "LA"];
const SAT = (a, b) => [["2026-12-12", a, b]], SUN = (a, b) => [["2026-12-13", a, b]], BOTH = (a, b) => [["2026-12-12", a, b], ["2026-12-13", a, b]];
export const G = {
  "northshore": [ev("a", "christmas-past-festival-on-girod-street-in-old-mandeville-la", "Christmas Past Festival on Girod Street in Old Mandeville", SAT("10:00", "15:00"), false, "Saturday, December 12, 2026, 10 am to 3 pm", "70448", "Mandeville"),
    ev("b", "christmas-in-covington-and-tree-lighting-at-covington-trailhead-la", "Christmas in Covington and Tree Lighting at Covington Trailhead", SAT("15:00", "18:00"), true, "Saturday, December 12, 2026, 3 to 6 pm", "70433", "Covington"),
    ev("c", "krewe-of-kringle-golf-cart-parade-slidell-la", "Krewe of Kringle Golf Cart Parade in Slidell", SUN("17:00", "18:30"), true, "Sunday, December 13, 2026, 5 pm", "70458", "Slidell"),
    ev("d", "bogalusa-annual-lighted-christmas-parade-la", "Bogalusa Annual Lighted Christmas Parade", SAT("17:30", ""), true, "Saturday, December 12, 2026, 5:30 pm", "70427", "Bogalusa")],
  "acadiana": [ev("a", "very-berry-christmas-quest-new-iberia-la", "Very Berry Christmas Quest in New Iberia", SAT("09:00", "16:00"), false, "Saturday, December 12, 2026, 9 am to 4 pm", "70560", "New Iberia"),
    ev("b", "noel-acadien-au-village-lafayette-la", "Noel Acadien au Village", BOTH("17:30", "21:00"), false, "Nightly through December 23, 2026, 5:30 to 9 pm", "70506", "Lafayette"),
    ev("c", "pancakes-and-pjs-with-the-north-pole-crew-morgan-city-la", "Pancakes and PJs with the North Pole Crew in Morgan City", SAT("08:00", "10:00"), false, "Saturday, December 12, 2026, 8 to 10 am", "70380", "Morgan City"),
    ev("d", "patterson-christmas-parade-la", "Patterson Christmas Parade", SUN("14:00", ""), true, "Sunday, December 13, 2026, 2 pm", "70392", "Patterson")],
  "louisiana": [ev("a", "holiday-light-safari-at-the-alexandria-zoo-la", "Holiday Light Safari at the Alexandria Zoo", SAT("17:30", "21:00"), false, "December 11, 12, 18, 19, 21, 22, 23 and 26, 2026, 5:30 to 9 pm", "71301", "Alexandria"),
    ev("b", "lighted-boat-parade-on-cane-river-natchitoches-la", "Lighted Boat Parade on Cane River in Natchitoches", SAT("17:00", ""), false, "Saturday, December 12, 2026, 5 pm", "71457", "Natchitoches"),
    ev("c", "many-christmas-parade-and-festival-la", "Many Christmas Parade and Festival", SAT("15:00", "19:00"), false, "Saturday, December 12, 2026, 3 to 7 pm", "71449", "Many"),
    ev("d", "lincoln-lights-up-the-pines-at-lincoln-parish-park-ruston-la", "Lincoln Lights Up the Pines at Lincoln Parish Park", SAT("17:30", "21:00"), false, "December 3 to 5 and 10 to 12, 2026, 5:30 to 9 pm", "71270", "Ruston")],
};
const M = await import("../../src/index.js");
export function runOne(k) {
  const EV = G[k], BASE = `/christmas-events/${k}-la`;
  const p = commonChecks(assert, BASE, EV);
  const C = M.wkCities().cities[BASE];
  for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${k}: ${e[9]} lands in a listed area`);
  assert.equal((p.match(/id="book"/g) || []).length, 1, k + ": one booking section");
  const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  assert.ok(dsc.includes("like " + C.wkLandmark.name) || !EV.some((e) => C.wkLandmark.re.test(e[2])), `${k}: weekend lead ${dsc}`);
  assert.ok(!/Virginia|South Carolina|, VA\b|, SC\b/.test(p), k + ": nothing from another state");
  console.log("ok   " + C.inName + " this-weekend page");
  return C;
}
