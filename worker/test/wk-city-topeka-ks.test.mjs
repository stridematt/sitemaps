// Topeka's this-weekend page (wk-cities/topeka-ks.js). Run: node test/wk-city-topeka-ks.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/topeka-ks";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["to-a", "zoo-lights-2026-topeka-ks", "Zoo Lights 2026:", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "66606", "Topeka", "KS"],
  ["to-b", "topeka-bible-church-christmas-light-show-in-topeka-topeka-ks", "Topeka Bible Church Christmas Light Show in Topeka", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "66604", "Topeka", "KS"],
  ["to-c", "ballet-midwest-topeka-ks", "Ballet Midwest:", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "66603", "Topeka", "KS"],
  ["to-d", "a-hollywood-christmas-topeka-ks", "A Hollywood Christmas:", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "66621", "Topeka", "KS"],
  ["to-e", "elf-the-musical-jr-in-topeka-topeka-ks", "Elf The Musical JR. in Topeka", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "66606", "Topeka", "KS"],
  ["to-f", "winter-wonderland-topeka-ks", "Winter Wonderland:", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-06:00", "2026-12-13T16:00:00-06:00", "66605", "Topeka", "KS"],
  ["to-g", "kcsl-s-red-stocking-breakfast-topeka-in-topeka-topeka-ks", "KCSL's Red Stocking Breakfast Topeka in Topeka", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-06:00", "2027-01-03T21:30:00-06:00", "66612", "Topeka", "KS"],
  ["to-h", "the-nutcracker-a-kansas-ballet-2026-lawrence-ks", "The Nutcracker, A Kansas Ballet 2026", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "66044", "Lawrence", "KS"]];
const p = commonChecks(assert, BASE, EV);
// Topeka's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("66604", C.areas("66604", "Topeka")), "Central Topeka and Washburn");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("topekametro.org"), "the local transit note");
assert.ok(!/metro\.nfta\.com|sanjoaquinrtd\.com|sbtranspo\.com|fresno\.gov\/transportation\/fax|riderta\.com|sonomamarintrain\.org|Area\ Regional\ Transit|votran\.org|pacebus\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Topeka this-weekend page");
