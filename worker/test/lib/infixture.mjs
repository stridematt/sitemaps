// Shared fixtures for the Indiana guides' this-weekend tests (wk-cities/<key>-in.js, Dec 10 2026, state autopilot).
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town, off = "-05:00") => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00" + off, rows[rows.length - 1][0], zip, town, "IN"];
export const G = {
  "hamilton-county": [ev("a", "gaylor-electric-forest-of-lights-at-forest-park-noblesville-in", "Gaylor Electric Forest of Lights at Forest Park in Noblesville", [["2026-12-12", "17:00", "21:00"], ["2026-12-13", "17:00", "21:00"]], true, "Nightly to December 31, 2026, 5 to 9 pm", "46060", "Noblesville"),
    ev("b", "carmel-christkindlmarkt-at-carter-green-in", "Carmel Christkindlmarkt at Carter Green", [["2026-12-12", "12:00", "21:00"], ["2026-12-13", "12:00", "18:00"]], true, "To December 24, 2026", "46032", "Carmel"),
    ev("c", "sensory-santa-at-bierman-autism-centers-westfield-in", "Sensory Santa at Bierman Autism Centers Westfield", [["2026-12-12", "10:00", "12:00"]], true, "Saturday, December 12, 2026, 10 am to noon", "46074", "Westfield"),
    ev("d", "santas-workshop-at-main-street-park-in-whitestown-in", "Santa’s Workshop at Main Street Park in Whitestown", [["2026-12-12", "12:00", "14:00"]], true, "Saturdays to December 19, 2026, noon to 2 pm", "46075", "Whitestown")],
  "fort-wayne-area": [ev("a", "festival-of-gingerbread-fort-wayne-in", "2026 Festival of Gingerbread in Fort Wayne", [["2026-11-27", "", "", "2026-12-20"]], false, "Daily to December 20, 2026", "46802", "Fort Wayne"),
    ev("b", "wild-lights-at-the-fort-wayne-zoo-in", "Wild Lights at the Fort Wayne Zoo", [["2026-12-12", "17:30", "21:00"], ["2026-12-13", "17:30", "21:00"]], false, "Select nights to January 3, 2027", "46808", "Fort Wayne"),
    ev("c", "santa-saturdays-fort-wayne-in", "Santa Saturdays in Fort Wayne", [["2026-12-12", "12:00", "16:00"]], false, "Saturdays, December 12 and 19, 2026", "46802", "Fort Wayne"),
    ev("d", "indiana-christmas-train-pleasant-lake-in", "Indiana Christmas Train in Pleasant Lake", [["2026-12-12", "12:00", ""], ["2026-12-13", "12:00", ""]], false, "Weekends to December 22, 2026", "46779", "Pleasant Lake")],
  "southern-indiana": [ev("a", "white-christmas-at-the-clark-county-indiana-museum-jeffersonville-in", "White Christmas at the Clark County Indiana Museum in Jeffersonville", [["2026-12-12", "10:00", "17:00"], ["2026-12-13", "12:00", "17:00"]], false, "Fridays to Sundays to December 13, 2026", "47130", "Jeffersonville"),
    ev("b", "treats-from-santa-at-vintage-fire-museum-jeffersonville-in", "Treats from Santa at Vintage Fire Museum in Jeffersonville", [["2026-12-12", "10:00", "13:00"]], false, "Saturday, December 12, 2026, 10 am to 1 pm", "47130", "Jeffersonville"),
    ev("c", "gingerbread-extraveganza-new-albany-in", "Gingerbread Extraveganza in New Albany", [["2026-12-12", "10:00", "12:00"]], true, "Saturday, December 12, 2026, 10 am to noon", "47150", "New Albany"),
    ev("d", "christmas-in-charlestown-charlestowns-christmas-city-in", "Christmas in Charlestown (Charlestown’s Christmas City)", [["2026-11-27", "18:00", "22:00", "2027-01-01"]], false, "Nightly to January 1, 2027, 6 to 10 pm", "47111", "Charlestown")],
  "evansville-area": [ev("a", "santa-land-evansville-in", "Santa Land in Evansville", [["2026-12-12", "15:00", "18:00"], ["2026-12-13", "15:00", "18:00"]], true, "December 12, 13, 19 and 20, 2026, 3 to 6 pm", "", "Evansville", "-06:00"),
    ev("b", "ritzys-fantasy-of-lights-evansville-in", "Ritzy&rsquo;s Fantasy of Lights in Evansville", [["2026-11-26", "17:00", "", "2027-01-01"]], false, "Nightly to January 1, 2027, 5 to 9 pm", "47710", "Evansville", "-06:00"),
    ev("c", "ballet-indiana-presents-the-nutcracker-evansville-in", "Ballet Indiana Presents: The Nutcracker in Evansville", [["2026-12-12", "14:00", ""], ["2026-12-13", "14:00", ""]], false, "December 12 and 13, 2026", "47708", "Evansville", "-06:00"),
    ev("d", "ccde-nutcracker-evansville-in", "CCDE Nutcracker in Evansville", [["2026-12-12", "", ""]], false, "December 11 and 12, 2026", "47708", "Evansville", "-06:00")],
  "indiana": [ev("a", "skate-with-santa-bloomington-in", "Skate with Santa in Bloomington", [["2026-12-12", "13:00", "15:00"]], false, "Saturday, December 12, 2026", "47401", "Bloomington"),
    ev("b", "nights-of-lights-anderson-in", "Nights of Lights in Anderson", [["2026-12-11", "18:00", "21:00"], ["2026-12-12", "18:00", "21:00"], ["2026-12-13", "18:00", "21:00"]], false, "Fridays to Sundays to December 27, 2026, 6 to 9 pm", "46011", "Anderson"),
    ev("c", "santa-land-evansville-in", "Santa Land in Evansville", [["2026-12-12", "15:00", "18:00"], ["2026-12-13", "15:00", "18:00"]], true, "December 12, 13, 19 and 20, 2026, 3 to 6 pm", "47712", "Evansville", "-06:00"),
    ev("d", "christmas-at-kirkendall-kokomo-in", "Christmas at Kirkendall in Kokomo", [["2026-12-12", "17:00", ""]], true, "Saturday, December 12, 2026, evening", "46901", "Kokomo")],
};
const M = await import("../../src/index.js");
export function runOne(k) {
  const EV = G[k], BASE = `/christmas-events/${k}-in`;
  const p = commonChecks(assert, BASE, EV);
  const C = M.wkCities().cities[BASE];
  for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${k}: ${e[9]} lands in a listed area`);
  assert.equal((p.match(/id="book"/g) || []).length, 1, k + ": one booking section");
  const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  assert.ok(dsc.includes("like " + C.wkLandmark.name) || C.wkLandmark.re.test((dsc.split(", like ")[1] || "").split(" and ")[0]) || !EV.some((e) => C.wkLandmark.re.test(e[2])), `${k}: weekend lead ${dsc}`);
  assert.ok(!/Virginia|Colorado Springs|, CO\b|Mumbai|Delhi/.test(p), k + ": nothing from another state or from India");
  console.log("ok   " + C.inName + " this-weekend page");
  return C;
}
