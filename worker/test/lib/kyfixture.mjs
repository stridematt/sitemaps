// Shared fixtures for the Kentucky guides' this-weekend tests (wk-cities/<key>-ky.js, Dec 10 2026, state autopilot).
// Copied from lib/infixture.mjs.
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town, off = "-05:00") => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00" + off, rows[rows.length - 1][0], zip, town, "KY"];
export const G = {
  "lexington-area": [ev("a", "the-nutcracker-by-lexington-ballet-ky", "The Nutcracker by Lexington Ballet", [["2026-12-12", "19:00", ""], ["2026-12-13", "14:00", ""], ["2026-12-13", "19:00", ""]], false, "December 12 to 20, 2026", "40507", "Lexington"),
    ev("b", "southern-lights-holiday-festival-lexington-ky", "Southern Lights Holiday Festival at the Kentucky Horse Park", [["2026-12-12", "17:30", "22:00"], ["2026-12-13", "17:30", "22:00"]], false, "Nightly through December 31, 2026, 5:30 to 10 pm", "40511", "Lexington"),
    ev("c", "holiday-tea-at-liberty-hall-frankfort-ky", "Holiday Tea at Liberty Hall in Frankfort", [["2026-12-12", "12:30", ""]], false, "Saturday, December 12, 2026, 12:30 pm", "40601", "Frankfort"),
    ev("d", "lawrenceburg-christmas-market-ky", "Lawrenceburg Christmas Market", [["2026-12-12", "11:00", "17:00"]], false, "Friday and Saturday, December 11 and 12, 2026", "40342", "Lawrenceburg")],
  "bowling-green-area": [ev("a", "trees-of-christmas-bowling-green-ky", "Trees of Christmas in Bowling Green", [["2026-12-12", "10:00", "16:00"], ["2026-12-13", "13:00", "16:00"]], true, "To December 23, 2026", "42101", "Bowling Green", "-06:00"),
    ev("b", "soky-ice-rink-bowling-green-ky", "SoKY Ice Rink in Bowling Green", [["2026-12-12", "13:00", "21:00"], ["2026-12-13", "13:00", "21:00"]], false, "To January 30, 2027, Thursday to Sunday 1 to 9 pm", "42101", "Bowling Green", "-06:00"),
    ev("c", "santa-sundays-at-flea-land-bowling-green-ky", "Santa Sundays at Flea Land in Bowling Green", [["2026-12-13", "13:00", "15:00"]], true, "December 13 and 20, 2026, 1 to 3 pm", "42104", "Bowling Green", "-06:00"),
    ev("d", "orchestra-kentucky-j-c-kirby-and-son-christmas-spectacular-bowling-green-ky", "Orchestra Kentucky Christmas Spectacular in Bowling Green", [["2026-12-12", "19:30", ""]], false, "Saturday, December 12, 2026, 7:30 pm", "42101", "Bowling Green", "-06:00")],
  "kentucky": [ev("a", "brunch-with-santa-at-saber-and-quill-fort-knox-ky", "Brunch with Santa at Saber and Quill in Fort Knox", [["2026-12-13", "10:00", "14:00"]], false, "Sunday, December 13, 2026, 10 am to 2 pm", "40121", "Fort Knox"),
    ev("b", "an-old-kentucky-christmas-carol-bardstown-ky", "An Old Kentucky Christmas Carol in Bardstown", [["2026-12-11", "18:00", ""], ["2026-12-12", "18:00", ""]], false, "December 11, 12, 18 and 19, 2026, 6 pm", "40004", "Bardstown"),
    ev("c", "community-christmas-at-bobs-drive-in-in-paducah-ky", "Community Christmas at Bob’s Drive-In in Paducah", [["2026-12-12", "11:00", "19:00"]], true, "Saturday, December 12, 2026, 11 am to 7 pm", "42003", "Paducah", "-06:00"),
    ev("d", "holly-jolly-christmas-experience-elizabethtown-ky", "Holly Jolly Christmas Experience in Elizabethtown", [["2026-12-11", "18:00", "20:25"], ["2026-12-12", "18:00", "20:25"]], false, "December 11, 12, 18 and 19, 2026", "42701", "Elizabethtown")],
};
const M = await import("../../src/index.js");
export function runOne(k) {
  const EV = G[k], BASE = `/christmas-events/${k}-ky`;
  const p = commonChecks(assert, BASE, EV);
  const C = M.wkCities().cities[BASE];
  for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${k}: ${e[9]} lands in a listed area`);
  assert.equal((p.match(/id="book"/g) || []).length, 1, k + ": one booking section");
  const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  assert.ok(dsc.includes("like " + C.wkLandmark.name) || C.wkLandmark.re.test((dsc.split(", like ")[1] || "").split(" and ")[0]) || !EV.some((e) => C.wkLandmark.re.test(e[2])), `${k}: weekend lead ${dsc}`);
  assert.ok(!/Virginia|Indiana|, IN\b|Cayman|Camana/.test(p), k + ": nothing from another state or from the Cayman Islands");
  console.log("ok   " + C.inName + " this-weekend page");
  return C;
}
