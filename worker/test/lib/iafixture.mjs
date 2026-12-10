// Shared fixtures for the Iowa guides' this-weekend tests (wk-cities/<key>-ia.js, Dec 10 2026, state autopilot).
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town, st = "IA") => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-06:00", rows[rows.length - 1][3] || rows[rows.length - 1][0], zip, town, st];
export const G = {
  "quad-cities": [ev("a", "letters-to-the-north-pole-davenport-ia", "Letters to the North Pole in Davenport", [["2026-11-28", "10:00", "", "2026-12-13"]], false, "Saturday, November 28 to Sunday, December 13, 2026", "52802", "Davenport"),
    ev("b", "fejervary-holiday-lights-davenport-ia", "Fejervary Holiday Lights in Davenport", [["2026-12-12", "17:00", "21:30"], ["2026-12-13", "17:00", "21:30"]], false, "Nightly to January 3, 2027, 5 to 9:30 pm", "52804", "Davenport"),
    ev("c", "teen-movie-and-craft-home-alone-and-gingerbread-houses-davenport-ia", "Teen Movie and Craft: Home Alone and Gingerbread Houses in Davenport", [["2026-12-12", "14:00", "16:30"]], false, "Saturday, December 12, 2026, 2 to 4:30 pm", "52807", "Davenport"),
    ev("d", "nostalgic-holiday-displays-and-train-mountain-bettendorf-ia", "Nostalgic Holiday Displays and Train Mountain in Bettendorf", [["2026-12-12", "09:00", "17:00"]], false, "Monday to Saturday to December 24, 2026", "52722", "Bettendorf")],
  "cedar-rapids-iowa-city": [ev("a", "skate-with-santa-cedar-rapids-ia", "Skate With Santa in Cedar Rapids", [["2026-12-13", "13:30", "15:30"]], false, "Sunday, December 13, 2026, 1:30 to 3:30 pm", "52404", "Cedar Rapids"),
    ev("b", "holiday-nights-cedar-rapids-ia", "Holiday Nights in Cedar Rapids", [["2026-12-13", "17:00", "20:00"]], false, "December 13, 17, 20 to 23 and 27, 2026, 5 to 8 pm", "52403", "Cedar Rapids"),
    ev("c", "christmas-in-his-light-cedar-rapids-ia", "Christmas in His Light", [["2026-12-12", "17:00", "21:00"], ["2026-12-13", "17:00", "21:00"]], true, "Nightly to December 27, 2026, 5 to 9 pm", "52411", "Cedar Rapids"),
    ev("d", "jingle-all-the-way-iowa-city-ia", "Jingle All the Way in Iowa City", [["2026-12-12", "16:10", ""], ["2026-12-13", "13:30", ""]], false, "December 11 to 14, 2026", "52240", "Iowa City")],
  "iowa": [ev("a", "a-christmas-carol-dubuque-ia", "A Christmas Carol in Dubuque", [["2026-12-12", "15:00", ""]], false, "Saturday, December 12, 2026, 3 pm", "52001", "Dubuque"),
    ev("b", "reindeer-games-cedar-falls-ia", "Reindeer Games in Cedar Falls", [["2026-12-12", "10:00", "12:00"]], false, "Saturday, December 12, 2026, 10 am to noon", "50613", "Cedar Falls"),
    ev("c", "free-community-christmas-party-at-js-coffee-and-donuts-council-bluffs-ia", "Free Community Christmas Party at J’s Coffee & Donuts in Council Bluffs", [["2026-12-13", "14:00", "16:00"]], true, "Sunday, December 13, 2026, 2 to 4 pm", "51503", "Council Bluffs"),
    ev("d", "pace-childrens-choir-winter-concert-at-the-hoff-center-council-bluffs-ia", "PACE Children’s Choir Winter Concert at the Hoff Center in Council Bluffs", [["2026-12-12", "10:00", "12:00"]], false, "Saturday, December 12, 2026, 10 am to noon", "51503", "Council Bluffs")],
};
const M = await import("../../src/index.js");
export function runOne(k) {
  const EV = G[k], BASE = `/christmas-events/${k}-ia`;
  const p = commonChecks(assert, BASE, EV);
  const C = M.wkCities().cities[BASE];
  for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${k}: ${e[9]} lands in a listed area`);
  assert.equal((p.match(/id="book"/g) || []).length, 1, k + ": one booking section");
  const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  assert.ok(dsc.includes("like " + C.wkLandmark.name) || C.wkLandmark.re.test((dsc.split(", like ")[1] || "").split(" and ")[0]) || !EV.some((e) => C.wkLandmark.re.test(e[2])), `${k}: weekend lead ${dsc}`);
  assert.ok(!/Virginia|Colorado Springs|, CO\b|Minneapolis/.test(p), k + ": nothing from another state");
  if (process.env.IA_SHOW) console.log((p.match(/<title>([^<]*)/) || [])[1] + "\n" + dsc);
  console.log("ok   " + C.inName + " this-weekend page");
  return C;
}
