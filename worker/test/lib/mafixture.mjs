// Shared fixtures for the Massachusetts guides' this-weekend tests (wk-cities/<key>-ma.js, Dec 9 2026, state autopilot).
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-05:00", rows[rows.length - 1][0], zip, town, "MA"];
const W = [["2026-12-12", "17:00", "21:00"], ["2026-12-13", "17:00", "21:00"]];
export const G = {
  "north-shore": [ev("a", "a-christmas-carol-on-the-salem-trolley-ma", "A Christmas Carol on the Salem Trolley", W, false, "Through December 23, 2026", "01970", "Salem"),
    ev("b", "port-gingerbread-festival-at-central-congregational-church-newburyport-ma", "Port Gingerbread Festival in Newburyport", [["2026-12-12", "11:00", "18:00"], ["2026-12-13", "12:00", "16:00"]], true, "December 11 to 13, 2026", "01950", "Newburyport")],
  "merrimack-valley": [ev("a", "merrimack-valley-celebration-of-lights-at-mann-orchards-methuen-ma", "Merrimack Valley Celebration of Lights at Mann Orchards", W, false, "Every night through December 30, 2026", "01844", "Methuen"),
    ev("b", "festival-of-trees-at-the-buttonwoods-museum-haverhill-ma", "Festival of Trees at the Buttonwoods Museum", [["2026-12-12", "10:00", "20:00"], ["2026-12-13", "11:00", "17:00"]], false, "Through December 13, 2026", "01830", "Haverhill"),
    ev("c", "zoolights-at-stone-zoo-stoneham-ma", "ZooLights at Stone Zoo", W, false, "Through January 3, 2027", "02180", "Stoneham")],
  "metrowest": [ev("a", "family-trees-a-celebration-of-childrens-literature-concord-ma", "Family Trees: A Celebration of Children&rsquo;s Literature at the Concord Museum", W, false, "Through January 3, 2027", "01742", "Concord"),
    ev("b", "festival-of-trees-wellesley-ma", "Festival of Trees at the Garden at Elm Bank", W, false, "Wednesdays to Sundays through December 27, 2026", "02482", "Wellesley")],
  "south-shore": [ev("a", "south-shore-celebration-of-lights-at-the-marshfield-fairgrounds-ma", "South Shore Celebration of Lights at the Marshfield Fairgrounds", W, false, "Every night through December 30, 2026", "02050", "Marshfield"),
    ev("b", "edavilles-winter-wonderland-carver-ma", "Edaville&rsquo;s Winter Wonderland", [["2026-12-12", "14:00", "21:00"], ["2026-12-13", "15:00", "19:30"]], false, "Weekends through December 27, 2026", "02330", "Carver"),
    ev("c", "light-the-night-at-brewster-gardens-plymouth-ma", "Light the Night at Brewster Gardens", W, true, "Through December 31, 2026", "02360", "Plymouth")],
  "southeastern-massachusetts": [ev("a", "la-salette-christmas-festival-of-lights-attleboro-ma", "La Salette Christmas Festival of Lights", W, true, "Every night through January 3, 2027", "02703", "Attleboro"),
    ev("b", "breakfast-with-santa-new-bedford-ma", "Breakfast with Santa at Buttonwood Park Zoo", [["2026-12-12", "10:00", ""], ["2026-12-13", "10:00", ""]], false, "December 12 to 20, 2026", "02740", "New Bedford")],
  "massachusetts": [ev("a", "bright-nights-at-forest-park-springfield-ma", "Bright Nights at Forest Park", W, false, "Every night through January 3, 2027", "01108", "Springfield"),
    ev("b", "la-salette-christmas-festival-of-lights-attleboro-ma", "La Salette Christmas Festival of Lights", W, true, "Every night through January 3, 2027", "02703", "Attleboro"),
    ev("c", "night-lights-fantastical-forest-boylston-ma", "Night Lights: Fantastical Forest at New England Botanic Garden", W, false, "Through January 3, 2027", "01505", "Boylston")],
};
const M = await import("../../src/index.js");
export function runOne(k) {
  const EV = G[k], BASE = `/christmas-events/${k}-ma`;
  const p = commonChecks(assert, BASE, EV);
  const C = M.wkCities().cities[BASE];
  for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${k}: ${e[9]} lands in a listed area`);
  assert.equal((p.match(/id="book"/g) || []).length, 1, k + ": one booking section");
  const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  assert.ok(dsc.includes("like " + C.wkLandmark.name) || !EV.some((e) => C.wkLandmark.re.test(e[2])), `${k}: weekend lead ${dsc}`);
  console.log("ok   " + C.inName + " this-weekend page");
  return C;
}
