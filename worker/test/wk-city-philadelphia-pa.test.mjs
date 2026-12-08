// Philadelphia's this-weekend page (wk-cities/philadelphia-pa.js). Run: node test/wk-city-philadelphia-pa.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/philadelphia-pa";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["ph-a", "christmas-philadelphia-pa", "Christmas", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "19102", "Philadelphia", "PA"],
  ["ph-b", "holidays-in-franklin-square-philadelphia-pa", "Holidays in Franklin Square:", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "19106", "Philadelphia", "PA"],
  ["ph-c", "a-longwood-christmas-kennett-square-pa", "A Longwood Christmas", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "19348", "Kennett Square", "PA"],
  ["ph-d", "holidays-at-peddler-s-village-lahaska-pa", "Holidays at Peddler’s Village", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "18931", "Lahaska", "PA"],
  ["ph-e", "luminature-philadelphia-pa", "LumiNature", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "19104", "Philadelphia", "PA"],
  ["ph-f", "christmasland-at-linvilla-orchards-media-pa", "Christmasland at Linvilla Orchards", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "19063", "Media", "PA"],
  ["ph-g", "holiday-philadelphia-pa", "Holiday", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "19118", "Philadelphia", "PA"],
  ["ph-h", "independence-philadelphia-pa", "Independence", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "19106", "Philadelphia", "PA"]];
const p = commonChecks(assert, BASE, EV);
// Philadelphia's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("19106", C.areas("19106", "Philadelphia")), "Old City and Society Hill");
assert.ok(C.order.includes(C.areas("", "Philadelphia")) && C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("septa.org"), "the local transit note");
assert.ok(!/valleymetro\.org|sdmts\.com|cota\.com|jtafla\.com|vta\.org|charlottenc\.gov\/cats|sfmta\.com|indygo\.net|wegotransit\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Philadelphia this-weekend page");
