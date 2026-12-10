// Shared fixtures for the Illinois pass 1 (Chicagoland) region guides' this-weekend tests (wk-cities/<key>-il.js, Dec 9 2026,
// state autopilot). The events are real cards from tools/regions/il/events_import.json, rechecked on Dec 9.
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-06:00", rows[rows.length - 1][0], zip, town, "IL"];
const SAT = (a, b) => [["2026-12-12", a, b]], SUN = (a, b) => [["2026-12-13", a, b]], BOTH = (a, b) => [["2026-12-12", a, b], ["2026-12-13", a, b]];
export const G = {
  "north-shore": [ev("a", "willow-hill-lights-drive-thru-holiday-show-northbrook-il", "Willow Hill Lights Drive-Thru Holiday Show in Northbrook", BOTH("17:00", ""), false, "Nightly to January 3, 2027, from 5 pm", "60062", "Northbrook"),
    ev("b", "santa-trail-park-ridge-il", "Santa Trail in Park Ridge", SAT("09:00", "12:30"), false, "Saturday, December 12, 2026", "60068", "Park Ridge"),
    ev("c", "evanston-childrens-choir-winter-concert-il", "Evanston Children&rsquo;s Choir Winter Concert", SAT("15:00", "16:30"), true, "Saturday, December 12, 2026, 3 to 4:30 pm", "60208", "Evanston")],
  "northwest-suburbs": [ev("a", "lollipop-lane-wheeling-il", "Lollipop Lane in Wheeling", BOTH("14:00", "17:00"), true, "December 12 and 13, 2026, 2 to 5 pm", "60090", "Wheeling"),
    ev("b", "frostival-at-the-arlington-heights-historical-museum-il", "Frostival at the Arlington Heights Historical Museum", SAT("10:00", "12:30"), true, "Saturday, December 12, 2026", "60004", "Arlington Heights"),
    ev("c", "skate-with-santa-at-triphahn-center-hoffman-estates-il", "Skate with Santa at Triphahn Center in Hoffman Estates", SUN("11:30", "13:00"), false, "Sunday, December 13, 2026", "60169", "Hoffman Estates")],
  "dupage-county": [ev("a", "holiday-lights-in-lilacia-park-lombard-il", "Holiday Lights in Lilacia Park in Lombard", BOTH("16:30", "22:00"), true, "Daily to January 3, 2027, 4:30 to 10 pm", "60148", "Lombard"),
    ev("b", "santa-and-mrs-claus-at-the-w-tent-wheaton-il", "Santa and Mrs. Claus at the W Tent in Wheaton", SAT("11:00", "13:00"), true, "Saturday, December 12, 2026, 11 am to 1 pm", "60187", "Wheaton"),
    ev("c", "hinsdale-for-the-holidays-il", "Hinsdale for the Holidays", SAT("11:00", "14:00"), true, "Saturday, December 12, 2026, 11 am to 2 pm", "60521", "Hinsdale")],
  "fox-valley": [ev("a", "horse-drawn-carriage-rides-in-downtown-geneva-il", "Horse-Drawn Carriage Rides in Downtown Geneva", BOTH("10:30", "13:00"), true, "December 12 and 13, 2026, 10:30 am to 1 pm", "60134", "Geneva"),
    ev("b", "santa-hut-visits-woodstock-il", "Santa Hut Visits in Woodstock", BOTH("13:00", "17:00"), true, "To December 23, 2026", "60098", "Woodstock"),
    ev("c", "santas-cottage-on-the-1st-street-plaza-st-charles-il", "Santa&rsquo;s Cottage on the 1st Street Plaza in St. Charles", BOTH("13:00", "16:00"), true, "Weekends to December 20, 2026, 1 to 4 pm", "60174", "St. Charles")],
  "joliet-southwest-suburbs": [ev("a", "winter-wondorland-on-the-orland-park-village-green-il", "Winter WondORLAND on the Orland Park Village Green", SAT("17:00", "20:00"), true, "Saturday, December 12, 2026, 5 to 8 pm", "60462", "Orland Park"),
    ev("b", "holly-days-holiday-ice-show-oak-lawn-il", "Holly Days Holiday Ice Show in Oak Lawn", SAT("13:00", "15:00"), true, "Saturday, December 12, 2026, 1 to 3 pm", "60453", "Oak Lawn"),
    ev("c", "holidays-on-the-green-in-frankfort-il", "Holidays on the Green in Frankfort", SAT("12:00", "17:00"), true, "Saturday, December 12, 2026, noon to 5 pm", "60423", "Frankfort")],
};
const M = await import("../../src/index.js");
export function runOne(k) {
  const EV = G[k], BASE = `/christmas-events/${k}-il`;
  const p = commonChecks(assert, BASE, EV);
  const C = M.wkCities().cities[BASE];
  for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${k}: ${e[9]} lands in a listed area`);
  assert.equal((p.match(/id="book"/g) || []).length, 1, k + ": one booking section");
  const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  assert.ok(dsc.includes("like " + C.wkLandmark.name) || !EV.some((e) => C.wkLandmark.re.test(e[2])), `${k}: weekend lead ${dsc}`);
  console.log("ok   " + C.inName + " this-weekend page");
  return C;
}
