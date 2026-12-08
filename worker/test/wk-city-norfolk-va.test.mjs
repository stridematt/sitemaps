// Norfolk's this-weekend page (wk-cities/norfolk-va.js). Run: node test/wk-city-norfolk-va.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/norfolk-va";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["no-a", "dominion-energy-garden-of-lights-in-norfolk-norfolk-va", "Dominion Energy Garden of Lights in Norfolk", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "23518", "Norfolk", "VA"],
  ["no-b", "winterfest-on-norfolk-va", "Winterfest on", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "", "Norfolk", "VA"],
  ["no-c", "skate-the-norfolk-va", "Skate the", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "23510", "Norfolk", "VA"],
  ["no-d", "holidays-in-the-wild-norfolk-va", "Holidays in the Wild:", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "23504", "Norfolk", "VA"],
  ["no-e", "the-nutcracker-with-a-live-orchestra-at-harrison-opera-house-in-norfol-norfolk-va", "The Nutcracker with a Live Orchestra at Harrison Opera House in Norfolk", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "23510", "Norfolk", "VA"],
  ["no-f", "a-merry-little-christmas-carol-in-norfolk-norfolk-va", "A Merry Little Christmas Carol in Norfolk", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "23510", "Norfolk", "VA"],
  ["no-g", "santa-s-reindeer-games-in-norfolk-norfolk-va", "Santa's Reindeer Games in Norfolk", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "23509", "Norfolk", "VA"],
  ["no-h", "winter-wonderland-at-jordan-newby-norfolk-va", "Winter Wonderland at Jordan-Newby", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "23513", "Norfolk", "VA"]];
const p = commonChecks(assert, BASE, EV);
// Norfolk's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("23510", C.areas("23510", "Norfolk")), "Downtown and the Waterfront");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("gohrt.com"), "the local transit note");
assert.ok(!/godurhamtransit\.org|maxtransit\.org|accgov\.com\/transit|Montgomery\ Area\ Transit\ System|go\-metro\.com|ridetrinitymetro\.org|valleymetro\.org|cata\.org/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Norfolk this-weekend page");
