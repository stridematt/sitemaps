// Shared fixtures for the Maryland guides' this-weekend tests (wk-cities/<key>-md.js, Dec 10 2026, state autopilot;
// docs/maryland-regions.md). The events are real cards from tools/regions/md/events_import.json, rechecked on Dec 10.
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-05:00", rows[rows.length - 1][0], zip, town, "MD"];
const SAT = (a, b) => [["2026-12-12", a, b]], SUN = (a, b) => [["2026-12-13", a, b]], BOTH = (a, b) => [["2026-12-12", a, b], ["2026-12-13", a, b]];
export const G = {
  "dc-suburbs": [ev("a", "christmas-at-gaylord-national-with-ice-national-harbor-md", "Christmas at Gaylord National with ICE in National Harbor", BOTH("", ""), false, "Daily to January 3, 2027", "20745", "National Harbor"),
    ev("b", "holiday-trains-and-planes-college-park-md", "Holiday Trains and Planes in College Park", BOTH("10:00", "16:00"), true, "Friday to Sunday, December 11 to 13, 2026, 10 am to 4 pm", "20740", "College Park"),
    ev("c", "magic-elf-hunt-bowie-md", "Wonder Elf Hunt in Bowie", BOTH("12:00", "16:00"), true, "December 12, 13, 19 and 20, 2026, noon to 4 pm", "20715", "Bowie"),
    ev("d", "festival-of-lights-kensington-md", "Festival of Lights in Kensington", BOTH("16:30", "20:45"), true, "Nightly to January 1, 2027, 4:30 to 8:45 pm", "20895", "Kensington")],
  "annapolis-columbia": [ev("a", "brunch-with-santa-at-kahler-hall-in-harpers-choice-columbia-md", "Brunch with Santa at Kahler Hall in Harper&rsquo;s Choice in Columbia", SAT("11:30", "13:30"), false, "Saturday, December 12, 2026, 11:30 am to 1:30 pm", "21044", "Columbia"),
    ev("b", "saturday-with-santa-at-st-stephens-church-in-crownsville-md", "Saturday with Santa at St. Stephen&rsquo;s Church in Crownsville", SAT("09:00", "12:00"), false, "Saturday, December 12, 2026, 9 am to noon", "21032", "Crownsville"),
    ev("c", "yuletide-at-savage-mill-with-santa-and-mrs-claus-md", "Yuletide at Savage Mill with Santa and Mrs. Claus", BOTH("11:00", "15:00"), true, "Weekends to December 20, 2026, 11 am to 3 pm", "20763", "Savage")],
  "maryland": [ev("a", "museums-by-candlelight-frederick-md", "Museums by Candlelight in Frederick", SAT("12:00", "19:00"), true, "Saturday, December 12, 2026, noon to 7 pm", "21701", "Frederick"),
    ev("b", "a-christmas-carol-frederick-md", "A Christmas Carol in Frederick", [["2026-12-12", "14:00", ""], ["2026-12-13", "14:00", ""]], false, "December 11 to 13, 2026", "21701", "Frederick"),
    ev("c", "winter-wonderland-express-train-rides-at-old-fields-park-in-bel-air-md", "Winter Wonderland Express Train Rides at Old Fields Park in Bel Air", SAT("17:00", "20:00"), true, "Saturday, December 12, 2026, 5 to 8 pm", "21014", "Bel Air")],
};
const M = await import("../../src/index.js");
export function runOne(k) {
  const EV = G[k], BASE = `/christmas-events/${k}-md`;
  const p = commonChecks(assert, BASE, EV);
  const C = M.wkCities().cities[BASE];
  for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${k}: ${e[9]} lands in a listed area`);
  assert.equal((p.match(/id="book"/g) || []).length, 1, k + ": one booking section");
  const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  assert.ok(dsc.includes("like " + C.wkLandmark.name) || !EV.some((e) => C.wkLandmark.re.test(e[2])), `${k}: weekend lead ${dsc}`);
  console.log("ok   " + C.inName + " this-weekend page");
  return C;
}
