// Indianapolis's this-weekend page (wk-cities/indianapolis-in.js). Run: node test/wk-city-indianapolis-in.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/indianapolis-in";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["in-a", "christmas-at-the-indianapolis-in", "Christmas at the", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "46222", "Indianapolis", "IN"],
  ["in-b", "winterfaire-at-the-children-s-indianapolis-in", "WinterFaire at The Children’s", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "46208", "Indianapolis", "IN"],
  ["in-c", "jingle-rails-indianapolis-in", "Jingle Rails:", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "46204", "Indianapolis", "IN"],
  ["in-d", "carmel-christkindlmarkt-at-carter-green-carmel-in", "Carmel Christkindlmarkt at Carter Green", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "46032", "Carmel", "IN"],
  ["in-e", "christmas-indianapolis-in", "Christmas", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "46205", "Indianapolis", "IN"],
  ["in-f", "conservatory-indianapolis-in", "Conservatory", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "46203", "Indianapolis", "IN"],
  ["in-g", "gaylor-electric-forest-of-lights-at-forest-park-noblesville-in", "Gaylor Electric Forest of Lights at Forest Park", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "46060", "Noblesville", "IN"],
  ["in-h", "winterlights-indianapolis-in", "Winterlights", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "46208", "Indianapolis", "IN"]];
const p = commonChecks(assert, BASE, EV);
// Indianapolis's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("46032", C.areas("46032", "Indianapolis")), "Carmel and Westfield");
assert.ok(C.order.includes(C.areas("", "Indianapolis")) && C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("indygo.net"), "the local transit note");
assert.ok(!/valleymetro\.org|septa\.org|sdmts\.com|cota\.com|jtafla\.com|vta\.org|charlottenc\.gov\/cats|sfmta\.com|wegotransit\.com/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Indianapolis this-weekend page");
