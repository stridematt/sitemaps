// Shared fixtures for the Missouri guides' this-weekend tests (wk-cities/<key>-mo.js, Dec 9 2026, state autopilot).
// The events are real cards from tools/regions/mo/events_import.json, rechecked on Dec 9.
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-06:00", rows[rows.length - 1][0], zip, town, "MO"];
const SAT = (a, b) => [["2026-12-12", a, b]], BOTH = (a, b) => [["2026-12-12", a, b], ["2026-12-13", a, b]];
export const G = {
  "kansas-city-suburbs": [ev("a", "evergy-festival-of-lights-at-powell-gardens-kingsville-mo", "Powell Gardens Festival of Lights in Kingsville", SAT("", ""), false, "Select nights to January 3, 2027", "64061", "Kingsville"),
    ev("b", "kearneys-magical-night-and-lighted-christmas-parade-mo", "Kearney&rsquo;s Magical Night and Lighted Christmas Parade", SAT("15:00", "20:00"), true, "Saturday, December 12, 2026, 3 to 8 pm", "64060", "Kearney"),
    ev("c", "holiday-on-strings-the-littlest-angel-at-puppetry-arts-institute-independence-mo", "Holiday on Strings The Littlest Angel at Puppetry Arts Institute in Independence", SAT("11:00", "12:00"), false, "Saturdays to December 19, 2026, 11 am", "64052", "Independence")],
  "missouri": [ev("a", "the-way-of-salvation-christmas-light-display-in-carthage-mo", "The Way of Salvation Christmas Light Display in Carthage", BOTH("18:00", "22:30"), true, "Nightly to January 1, 2027, 6 to 10:30 pm", "64836", "Carthage"),
    ev("b", "jolly-grove-christmas-at-diamond-grove-adventures-mo", "Jolly Grove Christmas at Diamond Grove Adventures", SAT("16:00", "21:00"), false, "Fridays and Saturdays to December 19, 2026, 4 to 9 pm", "64840", "Diamond"),
    ev("c", "lights-of-joy-christmas-drive-thru-branson-mo", "Lights of Joy Christmas Drive-Thru in Branson", BOTH("17:00", "23:00"), false, "Nightly to January 3, 2027, 5 to 11 pm", "65616", "Branson")],
};
const M = await import("../../src/index.js");
export function runOne(k) {
  const EV = G[k], BASE = `/christmas-events/${k}-mo`;
  const p = commonChecks(assert, BASE, EV);
  const C = M.wkCities().cities[BASE];
  for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${k}: ${e[9]} lands in a listed area`);
  assert.equal((p.match(/id="book"/g) || []).length, 1, k + ": one booking section");
  const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  assert.ok(dsc.includes("like " + C.wkLandmark.name) || !EV.some((e) => C.wkLandmark.re.test(e[2])), `${k}: weekend lead ${dsc}`);
  console.log("ok   " + C.inName + " this-weekend page");
  return C;
}
