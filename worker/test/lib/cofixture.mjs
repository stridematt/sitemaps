// Shared fixtures for the Colorado guides' this-weekend tests (wk-cities/<key>-co.js, Dec 9 2026, state autopilot).
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-07:00", rows[rows.length - 1][0], zip, town, "CO"];
export const G = {
  "boulder-county": [ev("a", "longmont-lights-holiday-parade-co", "Longmont Lights Holiday Parade", [["2026-12-12", "17:00", "19:00"]], false, "Saturday, December 12, 2026, 5 to 7 pm", "80501", "Longmont"),
    ev("b", "lights-of-december-parade-boulder-co", "Lights of December Parade in Boulder", [["2026-12-12", "18:00", "19:30"]], true, "Saturday, December 12, 2026, 6 to 7:30 pm", "80302", "Boulder"),
    ev("c", "free-horse-drawn-carriage-rides-in-downtown-louisville-co", "Free Horse-Drawn Carriage Rides in Downtown Louisville", [["2026-12-12", "16:00", "19:00"], ["2026-12-13", "13:00", "16:00"]], true, "Through December 31, 2026", "80027", "Louisville")],
  "northern-colorado": [ev("a", "christmas-walk-in-the-woods-loveland-co", "Christmas Walk in the Woods in Loveland", [["2026-12-12", "17:00", "20:00"], ["2026-12-13", "17:00", "20:00"]], false, "Nightly December 12 to 31, 2026, 5 to 8 pm", "80537", "Loveland"),
    ev("b", "garden-of-lights-fort-collins-co", "Garden of Lights in Fort Collins", [["2026-12-12", "17:00", "21:00"], ["2026-12-13", "17:00", "21:00"]], false, "Select nights through December 26, 2026", "80525", "Fort Collins"),
    ev("c", "estes-park-winter-lights-and-illuminated-wildlife-in-bond-park-co", "Estes Park Winter Lights and Illuminated Wildlife in Bond Park", [["2026-12-12", "17:00", "21:00"], ["2026-12-13", "17:00", "21:00"]], true, "Nightly through December 31, 2026", "80517", "Estes Park")],
  "south-metro": [ev("a", "highlands-ranch-hometown-holiday-co", "Highlands Ranch Hometown Holiday", [["2026-12-12", "12:00", "17:00"]], true, "Saturday, December 12, 2026, noon to 5 pm", "80129", "Highlands Ranch"),
    ev("b", "original-dickens-carolers-and-santa-on-main-street-littleton-co", "Original Dickens Carolers and Santa on Main Street in Littleton", [["2026-12-12", "11:00", "14:00"], ["2026-12-13", "11:00", "14:00"]], true, "Weekends through December 20, 2026", "80120", "Littleton"),
    ev("c", "visit-with-santa-at-the-castle-rock-museum-co", "Visit with Santa at the Castle Rock Museum", [["2026-12-12", "10:00", "12:00"]], true, "Saturday, December 12, 2026, 10 am to noon", "80104", "Castle Rock")],
  "west-metro": [ev("a", "thornton-winterfest-co", "Thornton WinterFest", [["2026-12-12", "10:00", "21:00"], ["2026-12-13", "17:00", "21:00"]], false, "December 11 to 13, 2026", "80233", "Thornton"),
    ev("b", "golden-holiday-parade-western-winter-wonderland-co", "Golden Holiday Parade: Western Winter Wonderland", [["2026-12-12", "10:30", "11:30"]], true, "Saturday, December 12, 2026, 10:30 to 11:30 am", "80401", "Golden"),
    ev("c", "frostival-at-evergreen-lake-house-and-dedisse-park-co", "Frostival at Evergreen Lake House and Dedisse Park", [["2026-12-12", "11:00", "15:00"]], true, "Saturday, December 12, 2026, 11 am to 3 pm", "80439", "Evergreen")],
  "pikes-peak": [ev("a", "old-colorado-city-christkindlmarket-colorado-springs-co", "Old Colorado City Christkindlmarket in Colorado Springs", [["2026-12-12", "12:00", "20:00"], ["2026-12-13", "12:00", "20:00"]], true, "Dec 9 to 13 and Dec 16 to 23, 2026, noon to 8 pm", "80904", "Colorado Springs"),
    ev("b", "electric-safari-colorado-springs-co", "Electric Safari in Colorado Springs", [["2026-12-12", "17:00", "21:00"], ["2026-12-13", "17:00", "21:00"]], false, "Nightly through January 1, 2027", "80906", "Colorado Springs"),
    ev("c", "strolling-holiday-brass-in-downtown-manitou-springs-co", "Strolling Holiday Brass in Downtown Manitou Springs", [["2026-12-13", "12:00", "14:00"]], true, "Sundays through December 20, 2026", "80829", "Manitou Springs")],
  "colorado": [ev("a", "estes-park-winter-lights-and-illuminated-wildlife-in-bond-park-co", "Estes Park Winter Lights and Illuminated Wildlife in Bond Park", [["2026-12-12", "17:00", "21:00"], ["2026-12-13", "17:00", "21:00"]], true, "Nightly through December 31, 2026", "80517", "Estes Park"),
    ev("b", "electricritters-holiday-lights-at-the-pueblo-zoo-co", "ElectriCritters Holiday Lights at the Pueblo Zoo", [["2026-12-12", "17:30", "20:30"], ["2026-12-13", "17:30", "20:30"]], false, "Weekends through December 13, then daily December 17 to 23", "81005", "Pueblo"),
    ev("c", "santa-and-mrs-claus-christmas-event-at-pueblo-west-library-co", "Santa and Mrs. Claus Christmas Event at Pueblo West Library", [["2026-12-12", "12:00", "14:00"]], false, "Saturday, December 12, 2026, noon to 2 pm", "81007", "Pueblo West")],
};
const M = await import("../../src/index.js");
export function runOne(k) {
  const EV = G[k], BASE = `/christmas-events/${k}-co`;
  const p = commonChecks(assert, BASE, EV);
  const C = M.wkCities().cities[BASE];
  for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${k}: ${e[9]} lands in a listed area`);
  assert.equal((p.match(/id="book"/g) || []).length, 1, k + ": one booking section");
  const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  assert.ok(dsc.includes("like " + C.wkLandmark.name) || !EV.some((e) => C.wkLandmark.re.test(e[2])), `${k}: weekend lead ${dsc}`);
  assert.ok(!/Bogot|Medell|Colombia/.test(p), k + ": nothing from Colombia");
  console.log("ok   " + C.inName + " this-weekend page");
  return C;
}
