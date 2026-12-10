// Shared fixtures for the Texas finish weekend tests (wk-cities/<key>-tx.js, Dec 10 2026, state autopilot; docs/texas-regions.md).
// The events are real cards from tools/regions/tx/fin (events_import.json, events_reuse.json).
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-06:00", rows[rows.length - 1][3] || rows[rows.length - 1][0], zip, town, "TX"];
const SAT = (a, b) => [["2026-12-12", a, b]], SUN = (a, b) => [["2026-12-13", a, b]], BOTH = (a, b) => [["2026-12-12", a, b], ["2026-12-13", a, b]];
export const G = {
  "woodlands-katy": [ev("a", "tomball-german-christmas-market-tx", "Tomball German Christmas Market", [["2026-12-12", "10:00", "22:00"], ["2026-12-13", "10:00", "18:00"]], true, "December 11 to 13, 2026", "77375", "Tomball"),
    ev("b", "christmas-at-the-park-katy-tx", "Christmas at The Park in Katy", SAT("18:00", "20:00"), false, "Saturday, December 12, 2026, 6 to 8 pm", "77494", "Katy"),
    ev("c", "lone-star-christmas-parade-in-historic-downtown-montgomery-tx", "Lone Star Christmas Parade in Historic Downtown Montgomery", SAT("10:00", "12:00"), false, "Saturday, December 12, 2026, 10 am to noon", "77356", "Montgomery")],
  "galveston-pearland": [ev("a", "christmas-boat-parade-on-clear-lake-kemah-tx", "Christmas Boat Parade on Clear Lake in Kemah", SAT("18:00", ""), false, "Saturday, December 12, 2026, 6 pm", "77565", "Kemah"),
    ev("b", "galveston-christmas-parade-tx", "Galveston Christmas Parade", SAT("18:30", "20:30"), false, "Saturday, December 12, 2026, 6:30 to 8:30 pm", "77550", "Galveston"),
    ev("c", "smores-with-santa-at-the-george-ranch-historical-park-richmond-tx", "S'mores with Santa at The George Ranch Historical Park in Richmond", SAT("10:00", "12:00"), false, "Saturday, December 12, 2026, 10 am to noon", "77406", "Richmond")],
  "round-rock-georgetown": [ev("a", "trail-of-cheer-at-the-fieldhouse-at-the-crossover-cedar-park-tx", "Trail of Cheer at The Fieldhouse at The Crossover in Cedar Park", [["2026-11-20", "", "", "2027-01-10"]], true, "November 20, 2026 to January 10, 2027", "78613", "Cedar Park"),
    ev("b", "holiday-in-the-park-at-cat-hollow-park-round-rock-tx", "Holiday in the Park at Cat Hollow Park in Round Rock", SAT("12:00", "15:00"), true, "Saturday, December 12, 2026, noon to 3 pm", "78681", "Round Rock"),
    ev("c", "christmas-photos-with-the-donkeys-at-berry-springs-park-georgetown-tx", "Christmas Photos with the Donkeys at Berry Springs Park in Georgetown", SAT("11:00", "13:00"), false, "Saturday, December 12, 2026, 11 am to 1 pm", "78626", "Georgetown")],
  "new-braunfels-san-marcos": [ev("a", "sights-and-sounds-of-christmas-san-marcos-tx", "Sights & Sounds of Christmas in San Marcos", SAT("17:30", "23:00"), false, "December 10 to 12, 2026", "78666", "San Marcos"),
    ev("b", "kinder-fest-santa-scavenger-hunt-on-the-hill-country-mile-boerne-tx", "Kinder Fest Santa Scavenger Hunt on the Hill Country Mile in Boerne", BOTH("10:00", "17:00"), true, "December 11 to 13, 2026", "78006", "Boerne"),
    ev("c", "santas-holiday-garden-and-elf-movie-party-at-fischer-park-new-braunfels-tx", "Santa's Holiday Garden and Elf Movie Party at Fischer Park in New Braunfels", SAT("16:00", "20:00"), false, "Saturday, December 12, 2026, 4 to 8 pm", "78130", "New Braunfels")],
  "waco-killeen": [ev("a", "christmas-at-the-silos-waco-tx", "Christmas at the Silos in Waco", SAT("09:00", "18:00"), false, "Weekends to December 19, 2026", "76706", "Waco"),
    ev("b", "66th-annual-salado-christmas-stroll-tx", "66th Annual Salado Christmas Stroll", SAT("10:00", "21:00"), false, "December 4, 5, 11 and 12, 2026", "76571", "Salado"),
    ev("c", "63rd-annual-christmas-parade-killeen-tx", "63rd Annual Christmas Parade in Killeen", SAT("18:00", "21:00"), true, "Saturday, December 12, 2026, 6 to 9 pm", "76541", "Killeen")],
  "texas": [ev("a", "starbright-village-at-mckinney-park-odessa-tx", "Starbright Village at McKinney Park in Odessa", [["2026-12-04", "18:00", "22:00", "2027-01-03"]], true, "Nightly, December 4, 2026 to January 3, 2027", "79761", "Odessa"),
    ev("b", "concho-christmas-celebration-tour-of-lights-san-angelo-tx", "Concho Christmas Celebration Tour of Lights in San Angelo", [["2026-12-05", "", "", "2026-12-31"]], false, "Nightly, December 5 to 31, 2026", "76903", "San Angelo"),
    ev("c", "a-pineywoods-christmas-tyler-tx", "A Pineywoods Christmas in Tyler", BOTH("17:00", "21:00"), true, "December 11 and 12, 2026", "75701", "Tyler"),
    ev("d", "christmas-in-the-park-at-goose-island-state-park-rockport-tx", "Christmas in the Park at Goose Island State Park in Rockport", SAT("17:30", "20:30"), true, "Saturday, December 12, 2026", "78382", "Rockport")],
};
const M = await import("../../src/index.js");
export function runOne(k) {
  const EV = G[k], BASE = `/christmas-events/${k}-tx`;
  const p = commonChecks(assert, BASE, EV);
  const C = M.wkCities().cities[BASE];
  for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${k}: ${e[9]} lands in a listed area`);
  assert.equal((p.match(/id="book"/g) || []).length, 1, k + ": one booking section");
  const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  assert.ok(dsc.includes("like " + C.wkLandmark.name) || !EV.some((e) => C.wkLandmark.re.test(e[2])), `${k}: weekend lead ${dsc}`);
  assert.ok(/Matt and Kelsey/.test(C.intro[0]) && !/^We're Matt and Kelsey/.test(C.intro[0]), k + ": intro names Matt and Kelsey without the stock opener");
  console.log("ok   " + C.inName + " this-weekend page");
  return C;
}
