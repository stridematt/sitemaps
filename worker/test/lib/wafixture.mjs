// Shared fixtures for the Washington guides' this-weekend tests (wk-cities/<key>-wa.js, Dec 9 2026, state autopilot).
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-08:00", rows[rows.length - 1][0], zip, town, "WA"];
const W = [["2026-12-12", "17:00", "21:00"], ["2026-12-13", "17:00", "21:00"]];
export const G = {
  "eastside": [ev("a", "snowflake-lane-nightly-holiday-parade-bellevue-wa", "Snowflake Lane Nightly Holiday Parade in Bellevue", [["2026-12-12", "19:00", ""], ["2026-12-13", "19:00", ""]], true, "Nightly at 7 pm through December 24, 2026", "98004", "Bellevue"),
    ev("b", "woodinville-christmas-light-parade-and-festival-wa", "Woodinville Christmas Light Parade &amp; Festival", [["2026-12-13", "18:00", "20:00"]], true, "Sunday, December 13, 2026, 6 to 8 pm", "98072", "Woodinville"),
    ev("c", "garden-dlights-bellevue-wa", "Garden d&rsquo;Lights at Bellevue Botanical Garden", W, false, "Nightly through January 3, 2027", "98005", "Bellevue")],
  "north-sound": [ev("a", "holiday-hooves-12-days-of-reindeer-at-port-of-everett-wa", "Holiday Hooves: 12 Days of Reindeer at Port of Everett", [["2026-12-13", "12:00", "15:00"]], true, "December 13 to 24, 2026", "98201", "Everett"),
    ev("b", "arlington-nativity-festival-wa", "Arlington Nativity Festival", [["2026-12-12", "12:00", "21:00"], ["2026-12-13", "16:00", "21:00"]], true, "December 11 to 13, 2026", "98223", "Arlington")],
  "south-king-county": [ev("a", "clam-lights-at-gene-coulon-memorial-beach-park-renton-wa", "Clam Lights at Gene Coulon Memorial Beach Park in Renton", [["2026-12-12", "16:00", "21:00"], ["2026-12-13", "16:00", "21:00"]], true, "Nightly through January 3, 2027", "98056", "Renton"),
    ev("b", "battle-of-the-badges-holiday-lights-at-renton-technical-college-wa", "Battle of the Badges: Holiday Lights at Renton Technical College", [["2026-12-12", "17:30", "20:00"]], true, "Saturday, December 12, 2026, 5:30 to 8 pm", "98056", "Renton"),
    ev("c", "gingerbread-contest-display-auburn-wa", "Gingerbread Contest Display in Auburn", [["2026-12-12", "08:00", "16:00"]], true, "December 1 to 12, 2026", "98002", "Auburn")],
  "central-washington": [ev("a", "christmastown-at-the-festhalle-kids-crafts-story-time-leavenworth-wa", "Christmastown at the Festhalle: Kids&rsquo; Crafts, Story Time and More", [["2026-12-12", "12:00", "18:00"], ["2026-12-13", "12:00", "16:00"]], true, "Through December 24, 2026", "98826", "Leavenworth"),
    ev("b", "leavenworth-village-voices-christmas-in-the-mountains-wa", "Leavenworth Village Voices: Christmas in the Mountains", [["2026-12-12", "14:00", ""], ["2026-12-12", "19:00", ""]], false, "Saturday, December 12, 2026, 2 and 7 pm", "98826", "Leavenworth"),
    ev("c", "toy-train-christmas-at-the-northern-pacific-railway-museum-toppenish-wa", "Toy Train Christmas at the Northern Pacific Railway Museum in Toppenish", [["2026-12-12", "10:00", "16:00"], ["2026-12-13", "10:00", "16:00"]], false, "Weekends through December 20, 2026", "98948", "Toppenish")],
  "washington": [ev("a", "christmas-tree-elegance-spokane-wa", "Christmas Tree Elegance in Spokane", [["2026-12-12", "10:00", "20:00"], ["2026-12-13", "11:00", "17:00"]], false, "December 1 to 13, 2026", "99201", "Spokane"),
    ev("b", "the-nutcracker-by-ballet-northwest-olympia-wa", "The Nutcracker by Ballet Northwest in Olympia", [["2026-12-12", "14:00", "16:00"], ["2026-12-13", "14:00", "16:00"]], false, "December 11 to 20, 2026", "98501", "Olympia"),
    ev("c", "holidays-in-the-hills-drive-through-christmas-lights-at-washougal-mx-park-wa", "Holidays in the Hills Drive Through Christmas Lights at Washougal MX Park", W, false, "Through December 24, 2026", "98671", "Washougal")],
};
const M = await import("../../src/index.js");
export function runOne(k) {
  const EV = G[k], BASE = `/christmas-events/${k}-wa`;
  const p = commonChecks(assert, BASE, EV);
  const C = M.wkCities().cities[BASE];
  for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${k}: ${e[9]} lands in a listed area`);
  assert.equal((p.match(/id="book"/g) || []).length, 1, k + ": one booking section");
  const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  assert.ok(dsc.includes("like " + C.wkLandmark.name) || !EV.some((e) => C.wkLandmark.re.test(e[2])), `${k}: weekend lead ${dsc}`);
  assert.ok(!/Perth|Mandurah|Bunbury|Western Australia/.test(p), k + ": nothing from Western Australia");
  console.log("ok   " + C.inName + " this-weekend page");
  return C;
}
