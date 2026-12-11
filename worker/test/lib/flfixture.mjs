// Shared fixtures for the Florida region guides' this-weekend tests (wk-cities/<key>-fl.js, Dec 9 2026, state autopilot
// pass 1, Orlando and Central Florida). The events are real cards from tools/regions/fl/events_import.json.
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-05:00", rows[rows.length - 1][0], zip, town, "FL"];
const SAT = (a, b) => [["2026-12-12", a, b]], SUN = (a, b) => [["2026-12-13", a, b]], BOTH = (a, b) => [["2026-12-12", a, b], ["2026-12-13", a, b]];
export const G = {
  "seminole-county": [ev("a", "deltona-holiday-parade-fl", "Deltona Holiday Parade", SAT("18:00", ""), false, "Saturday, December 12, 2026, 6 pm", "32725", "Deltona"),
    ev("b", "debary-christmas-parade-fl", "DeBary Christmas Parade", SUN("15:00", ""), true, "Sunday, December 13, 2026, 3 pm", "32713", "DeBary"),
    ev("c", "winterfest-oviedo-fl", "Winterfest in Oviedo", SAT("10:00", "16:00"), false, "Saturday, December 12, 2026, 10 am to 4 pm", "32765", "Oviedo")],
  "lake-county": [ev("a", "groveland-35th-annual-christmas-parade-fl", "Groveland 35th Annual Christmas Parade", SAT("10:00", "12:00"), false, "Saturday, December 12, 2026, 10 am to noon", "34736", "Groveland"),
    ev("b", "holly-jolly-arts-and-crafts-festival-the-villages-fl", "Holly Jolly Arts and Crafts Festival in The Villages", BOTH("10:00", "17:00"), true, "December 12 and 13, 2026, 10 am to 5 pm", "32162", "The Villages")],
  "space-coast": [ev("a", "cocoa-beach-christmas-boat-parade-fl", "Cocoa Beach Christmas Boat Parade", SAT("18:00", ""), false, "Saturday, December 12, 2026, 6 pm", "32931", "Cocoa Beach"),
    ev("b", "a-very-american-christmas-parade-in-downtown-melbourne-fl", "A Very American Christmas Parade in Downtown Melbourne", SAT("10:00", "13:00"), true, "Saturday, December 12, 2026, 10 am to 1 pm", "32901", "Melbourne")],
  // Florida finish (Dec 10 2026): real cards from tools/regions/fl/events_fin.json
  "broward": [ev("a", "hoffmans-chocolates-winter-wonderland-at-flamingo-gardens-davie-fl", "Hoffman's Chocolates Winter Wonderland at Flamingo Gardens in Davie", BOTH("17:30", "21:30"), false, "Nightly to December 30, 5:30 to 9:30 pm", "33330", "Davie"),
    ev("b", "christmas-near-the-beach-festival-at-artspark-hollywood-fl", "Christmas Near the Beach Festival at ArtsPark in Hollywood", SAT("16:00", "21:00"), true, "Saturday, December 12, 2026, 4 to 9 pm", "33020", "Hollywood"),
    ev("c", "breakfast-with-santa-at-volunteer-park-plantation-fl", "Breakfast with Santa at Volunteer Park in Plantation", SAT("09:00", "11:00"), false, "Saturday, December 12, 2026, 9 am", "33323", "Plantation")],
  "polk-county": [ev("a", "fort-meade-christmas-parade-candy-cane-lane-fl", "Fort Meade Christmas Parade Candy Cane Lane", SAT("18:00", "19:00"), true, "Saturday, December 12, 2026, 6 to 7 pm", "33841", "Fort Meade"),
    ev("b", "light-up-lake-alfred-christmas-parade-and-tree-lighting-at-gardner-park-fl", "Light Up Lake Alfred Christmas Parade and Tree Lighting at Gardner Park", SAT("18:30", "21:30"), true, "Saturday, December 12, 2026, 6:30 to 9:30 pm", "33850", "Lake Alfred"),
    ev("c", "breakfast-with-santa-haines-city-fl", "Breakfast with Santa in Haines City", SAT("09:00", "11:00"), false, "Saturday, December 12, 2026, 9 to 11 am", "33844", "Haines City")],
  "nature-coast": [ev("a", "weeki-wachee-christmas-boat-parade-at-rogers-park-spring-hill-fl", "Weeki Wachee Christmas Boat Parade at Rogers Park in Spring Hill", SAT("18:00", ""), true, "Saturday, December 12, 2026, 6 pm", "34607", "Spring Hill"),
    ev("b", "inverness-christmas-parade-fl", "2026 Inverness Christmas Parade", SAT("12:00", ""), true, "Saturday, December 12, 2026, noon", "34450", "Inverness"),
    ev("c", "inclusive-breakfast-with-santa-spring-hill-fl", "Inclusive Breakfast with Santa in Spring Hill", SUN("10:00", "12:00"), true, "Sunday, December 13, 2026, 10 am to noon", "34606", "Spring Hill")],
  // Florida pass 2 (Dec 10 2026): real cards from tools/regions/fl/events_fin.json
  "tallahassee-area": [ev("a", "candy-cane-lane-tallahassee-fl", "Candy Cane Lane in Tallahassee", BOTH("18:00", "23:00"), true, "Nightly to December 20, 2026", "32304", "Tallahassee"),
    ev("b", "holiday-stroll-at-cascades-park-tallahassee-fl", "Holiday Stroll at Cascades Park in Tallahassee", SAT("18:00", "19:30"), true, "Saturday, December 12, 2026, 6 to 7:30 pm", "32301", "Tallahassee"),
    ev("c", "brunch-with-santa-at-the-lodge-at-wakulla-springs-fl", "Brunch with Santa at The Lodge at Wakulla Springs", SUN("10:00", "14:00"), false, "Sundays, December 13 and 20, 2026", "32327", "Wakulla Springs")],
  "pensacola-area": [ev("a", "cox-pensacola-christmas-parade-fl", "Cox Pensacola Christmas Parade", SAT("17:00", "20:00"), false, "Saturday, December 12, 2026, 5 to 8 pm", "32502", "Pensacola"),
    ev("b", "a-beachy-little-christmas-at-the-island-fort-walton-beach-fl", "A Beachy Little Christmas at The Island in Fort Walton Beach", SAT("12:00", "16:00"), true, "Saturday, December 12, 2026, noon to 4 pm", "32548", "Fort Walton Beach"),
    ev("c", "santa-photos-at-the-sapp-house-panama-city-fl", "Santa Photos at the Sapp House in Panama City", SUN("12:00", "18:00"), true, "Sunday, December 13, 2026, noon to 6 pm", "32401", "Panama City")],
  "st-augustine-area": [ev("a", "holiday-regatta-of-lights-st-augustine-fl", "Holiday Regatta of Lights in St. Augustine", SAT("18:00", "19:30"), true, "Saturday, December 12, 2026, 6 to 7:30 pm", "32084", "St. Augustine"),
    ev("b", "starlight-parade-palm-coast-fl", "Starlight Parade in Palm Coast", SAT("16:00", "21:00"), false, "Saturday, December 12, 2026, 4 to 9 pm", "32164", "Palm Coast"),
    ev("c", "hastings-hometown-christmas-parade-fl", "Hastings Hometown Christmas Parade", SAT("10:00", "11:30"), true, "Saturday, December 12, 2026, 10 to 11:30 am", "32145", "Hastings")],
  "florida": [ev("d", "ocala-world-equestrian-center-breakfast-with-santa-fl", "Ocala World Equestrian Center Breakfast with Santa", SAT("09:00", "11:00"), false, "Saturdays to December 19, 2026, 9 to 11 am", "34482", "Ocala"),
    ev("a", "winterfest-christmas-special-stage-show-pensacola-fl", "Winterfest Christmas Special Stage Show in Pensacola", SUN("18:00", ""), true, "Select nights to December 23", "32502", "Pensacola"),
    ev("b", "holiday-regatta-of-lights-st-augustine-fl", "Holiday Regatta of Lights in St. Augustine", SAT("18:00", "19:30"), true, "Saturday, December 12, 2026, 6 to 7:30 pm", "32084", "St. Augustine"),
    ev("c", "holiday-stroll-at-cascades-park-tallahassee-fl", "Holiday Stroll at Cascades Park in Tallahassee", SAT("18:00", "19:30"), true, "Saturday, December 12, 2026, 6 to 7:30 pm", "32301", "Tallahassee")],
};
const M = await import("../../src/index.js");
export function runOne(k) {
  const EV = G[k], BASE = `/christmas-events/${k}-fl`;
  const p = commonChecks(assert, BASE, EV);
  const C = M.wkCities().cities[BASE];
  for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${k}: ${e[9]} lands in a listed area`);
  assert.equal((p.match(/id="book"/g) || []).length, 1, k + ": one booking section");
  const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  assert.ok(dsc.includes("like " + C.wkLandmark.name) || !EV.some((e) => C.wkLandmark.re.test(e[2])), `${k}: weekend lead ${dsc}`);
  console.log("ok   " + C.inName + " this-weekend page");
  return C;
}
