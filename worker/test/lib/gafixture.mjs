// Shared fixtures for the Georgia guides' this-weekend tests (wk-cities/<key>-ga.js, Dec 10 2026, state autopilot).
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-05:00", rows[rows.length - 1][0], zip, town, "GA"];
export const G = {
  "north-metro": [ev("a", "alpharetta-winter-parade-ga", "Alpharetta Winter Parade", [["2026-12-12", "17:30", "19:00"]], false, "Saturday, December 12, 2026, 5:30 to 7 pm", "30009", "Alpharetta"),
    ev("b", "city-of-cumming-christmas-parade-ga", "City of Cumming Christmas Parade", [["2026-12-12", "17:00", "19:00"]], false, "Saturday, December 12, 2026, 5 to 7 pm", "30040", "Cumming"),
    ev("c", "kids-holiday-corner-at-mimosa-hall-roswell-ga", "Kid’s Holiday Corner at Mimosa Hall in Roswell", [["2026-12-12", "13:00", "16:00"]], true, "Saturday, December 12, 2026, 1 to 4 pm", "30075", "Roswell"),
    ev("d", "neighborhood-christmas-train-experience-norcross-ga", "Neighborhood Christmas Train Experience in Norcross", [["2026-12-12", "", ""], ["2026-12-13", "", ""]], false, "December 12, 13, 18, 19, 20 and 31, 2026", "30092", "Norcross")],
  "northwest-metro": [ev("a", "canton-merry-market-and-christmas-parade-ga", "Canton Christmas Parade", [["2026-12-12", "12:00", "18:00"]], false, "Saturday, December 12, 2026, noon to 6 pm", "30114", "Canton"),
    ev("b", "lights-of-life-at-life-university-marietta-ga", "Lights of Life at Life University in Marietta", [["2026-11-26", "17:30", "", "2026-12-31"]], false, "Nightly through December 31, 2026", "30060", "Marietta"),
    ev("c", "glimmer-and-glee-drone-show-in-kennesaw-ga", "Glimmer and Glee Drone Show in Kennesaw", [["2026-12-13", "18:00", "20:00"]], true, "Sunday, December 13, 2026, 6 to 8 pm", "30144", "Kennesaw"),
    ev("d", "santa-storytime-villa-rica-ga", "Santa Storytime in Villa Rica", [["2026-12-12", "10:00", "12:00"]], true, "Saturday, December 12, 2026, 10 am to noon", "30180", "Villa Rica")],
  "middle-georgia": [ev("a", "marche-de-noel-macon-christmas-market-ga", "Macon Christmas Market: Marche de Noel", [["2026-12-12", "", ""], ["2026-12-13", "", ""]], true, "December 4 to 13, 2026", "31201", "Macon"),
    ev("b", "macon-christmas-light-extravaganza-ga", "Macon Christmas Light Extravaganza", [["2026-11-27", "18:00", "23:00", "2027-01-03"]], true, "Nightly to January 3, 2027, 6 to 11 pm", "31201", "Macon"),
    ev("c", "christmas-in-eatonton-parade-and-santa-photos-on-the-courthouse-lawn-ga", "Christmas in Eatonton Parade and Santa Photos on the Courthouse Lawn", [["2026-12-12", "16:00", "20:00"]], true, "Saturday, December 12, 2026, 4 to 8 pm", "31024", "Eatonton"),
    ev("d", "the-nutcracker-at-theatre-dublin-ga", "The Nutcracker at Theatre Dublin", [["2026-12-12", "14:00", "16:30"], ["2026-12-13", "14:00", "16:30"]], false, "December 12 and 13, 2026", "31021", "Dublin")],
  "georgia": [ev("a", "newnan-christmas-parade-ga", "Newnan Christmas Parade", [["2026-12-12", "18:00", ""]], false, "Saturday, December 12, 2026, 6 pm", "30263", "Newnan"),
    ev("b", "henry-county-christmas-festival-at-nash-farm-park-hampton-ga", "Henry County Christmas Festival at Nash Farm Park in Hampton", [["2026-12-12", "17:00", "20:00"]], false, "Saturday, December 12, 2026, 5 to 8 pm", "30228", "Hampton"),
    ev("c", "artrageous-family-sunday-very-merry-morris-augusta-ga", "Artrageous Family Sunday: Very Merry Morris in Augusta", [["2026-12-13", "14:00", "16:00"]], true, "Sunday, December 13, 2026, 2 to 4 pm", "30901", "Augusta"),
    ev("d", "movie-night-the-grinch-valdosta-ga", "Movie Night: The Grinch in Valdosta", [["2026-12-12", "19:30", "21:30"]], true, "Saturday, December 12, 2026, 7:30 pm", "31601", "Valdosta")],
};
const M = await import("../../src/index.js");
export function runOne(k) {
  const EV = G[k], BASE = `/christmas-events/${k}-ga`;
  const p = commonChecks(assert, BASE, EV);
  const C = M.wkCities().cities[BASE];
  for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${k}: ${e[9]} lands in a listed area`);
  assert.equal((p.match(/id="book"/g) || []).length, 1, k + ": one booking section");
  const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  assert.ok(dsc.includes("like " + C.wkLandmark.name) || !EV.some((e) => C.wkLandmark.re.test(e[2])), `${k}: weekend lead ${dsc}`);
  assert.ok(!/Virginia|Arizona|, AZ\b/.test(p), k + ": nothing from another state");
  console.log("ok   " + C.inName + " this-weekend page");
  return C;
}
