// Shared fixtures for the Texas region guides' this-weekend tests (wk-cities/<key>-tx.js, Dec 9 2026, state autopilot
// pass 1, the Dallas and Fort Worth suburbs). The events are real cards from tools/regions/tx (events_import.json,
// events_reuse.json).
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-06:00", rows[rows.length - 1][3] || rows[rows.length - 1][0], zip, town, "TX"];
const SAT = (a, b) => [["2026-12-12", a, b]], SUN = (a, b) => [["2026-12-13", a, b]], BOTH = (a, b) => [["2026-12-12", a, b], ["2026-12-13", a, b]];
export const G = {
  "mid-cities": [ev("a", "prairie-lights-grand-prairie-tx", "Prairie Lights in Grand Prairie", [["2026-11-26", "18:00", "22:00", "2026-12-31"]], false, "Nightly Nov 26 to Dec 31, 2026, opens 6 pm", "75052", "Grand Prairie"),
    ev("b", "victorian-christmas-at-nash-farm-grapevine-tx", "Victorian Christmas at Nash Farm in Grapevine", SAT("13:00", "16:00"), false, "Saturday, December 12, 2026, 1 to 4 pm", "76051", "Grapevine"),
    ev("c", "santa-saturdays-at-irving-arts-center-tx", "Santa Saturdays at Irving Arts Center", SAT("14:00", "16:00"), true, "Saturday, December 12, 2026, 2 to 4 pm", "75062", "Irving")],
  "frisco-mckinney": [ev("a", "holidays-at-the-heard-mckinney-tx", "Holidays at the Heard in McKinney", BOTH("18:00", "21:00"), false, "December 11 to 13, 2026, 6 to 9 pm", "75069", "McKinney"),
    ev("b", "north-pole-at-joe-farmer-recreation-center-allen-tx", "North Pole at Joe Farmer Recreation Center in Allen", SAT("09:30", "14:30"), true, "Saturday, December 12, 2026, 9:30 am to 2:30 pm", "75002", "Allen"),
    ev("c", "christmas-at-old-celina-park-tx", "Christmas at Old Celina Park", SAT("16:30", "20:30"), true, "Saturday, December 12, 2026, 4:30 to 8:30 pm", "75009", "Celina")],
  "denton-lewisville": [ev("a", "christmas-at-the-cabin-at-llela-lewisville-tx", "Christmas at the Cabin at LLELA in Lewisville", SAT("10:00", "14:00"), true, "Saturday, December 12, 2026, 10 am to 2 pm", "75057", "Lewisville"),
    ev("b", "a-charlie-brown-christmas-addison-tx", "A Charlie Brown Christmas in Addison", BOTH("19:00", ""), false, "Dec 4 to 13, multiple showtimes", "75001", "Addison"),
    ev("c", "grinchmas-at-the-cove-little-elm-tx", "Grinchmas at The Cove in Little Elm", SUN("13:00", "16:00"), false, "Sunday, December 13, 2026, 1 to 4 pm", "75068", "Little Elm")],
  "rockwall-garland": [ev("a", "christmas-parade-of-lights-in-downtown-royse-city-tx", "Christmas Parade of Lights in Downtown Royse City", SAT("18:30", "20:30"), false, "Saturday, December 12, 2026, 6:30 to 8:30 pm", "75189", "Royse City"),
    ev("b", "breakfast-with-santa-at-the-center-in-rockwall-tx", "Breakfast with Santa at The Center in Rockwall", SAT("08:30", ""), false, "Saturday, December 12, 2026, 8:30 am and 10:30 am", "75087", "Rockwall"),
    ev("c", "dallas-repertoire-ballets-nutcracker-in-hill-performance-hall-richardson-tx", "Dallas Repertoire Ballet Nutcracker in Richardson", BOTH("14:00", ""), false, "December 12 and 13, 2026", "75082", "Richardson")],
  "waxahachie-cedar-hill": [ev("a", "christmas-on-the-farm-at-cedar-hill-state-park-penn-farm-tx", "Christmas on the Farm at Cedar Hill State Park Penn Farm", SAT("10:00", "14:00"), true, "Saturday, December 12, 2026, 10 am to 2 pm", "75104", "Cedar Hill"),
    ev("b", "historic-waxahachie-christmas-tour-of-homes-tx", "Historic Waxahachie Christmas Tour of Homes", BOTH("13:00", "19:00"), false, "December 12 and 13, 2026, 1 to 7 pm", "75165", "Waxahachie"),
    ev("c", "cookies-with-santa-at-the-duncanville-recreation-center-tx", "Cookies with Santa at the Duncanville Recreation Center", SAT("10:00", "13:00"), true, "Saturday, December 12, 2026, 10 am to 1 pm", "75116", "Duncanville")],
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
  console.log("ok   " + C.inName + " this-weekend page");
  return C;
}
