// Shared fixtures for the Connecticut guides' this-weekend tests (wk-cities/<key>-ct.js, Dec 10 2026, state autopilot).
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-05:00", rows[rows.length - 1][0], zip, town, "CT"];
export const G = {
  "fairfield-county": [ev("a", "18th-annual-greenwich-reindeer-festival-and-santas-workshop-ct", "18th Annual Greenwich Reindeer Festival and Santa’s Workshop", [["2026-12-12", "09:00", "18:00"]], false, "Monday to Saturday to December 24", "06830", "Greenwich"),
    ev("b", "glow-wild-at-connecticuts-beardsley-zoo-bridgeport-ct", "GLOW Wild at Connecticut’s Beardsley Zoo in Bridgeport", [["2026-12-11", "17:30", "21:30"], ["2026-12-12", "17:30", "21:30"], ["2026-12-13", "17:30", "21:30"]], false, "Thursday to Sunday to December 20, 5:30 to 9:30 pm", "06610", "Bridgeport"),
    ev("c", "shark-diving-santa-in-norwalk-ct", "Shark Diving Santa in Norwalk", [["2026-12-12", "10:30", "13:30"], ["2026-12-13", "10:30", "13:30"]], false, "Weekends to December 27", "06854", "Norwalk"),
    ev("d", "santa-trains-the-first-gift-express-danbury-ct", "Santa Trains: The First Gift Express in Danbury", [["2026-12-12", "", ""], ["2026-12-13", "", ""]], false, "Weekends to December 20", "06810", "Danbury")],
  "new-haven-shoreline": [ev("a", "the-nutcracker-new-haven-ballet-ct", "The Nutcracker by New Haven Ballet", [["2026-12-12", "13:00", ""], ["2026-12-13", "13:00", ""]], false, "December 11 to 13, 2026", "06510", "New Haven"),
    ev("b", "saturdays-of-holiday-cheer-community-choral-concert-and-baby-toy-new-haven-ct", "Saturdays of Holiday Cheer in New Haven", [["2026-12-12", "12:00", "16:00"]], true, "Saturday, December 12, 2026, noon to 4 pm", "06511", "New Haven"),
    ev("c", "next-stop-santa-trolley-rides-east-haven-ct", "Next Stop Santa Trolley Rides in East Haven", [["2026-12-12", "11:00", "18:00"], ["2026-12-13", "11:00", "18:00"]], false, "Weekends to December 20, 11 am to 6 pm", "06512", "East Haven"),
    ev("d", "a-c-gilberts-american-flyer-train-show-hamden-ct", "A.C. Gilbert’s American Flyer Train Show in Hamden", [["2026-12-12", "10:00", "15:00"], ["2026-12-13", "10:00", "15:00"]], false, "Weekends, 10 am to 3 pm", "06517", "Hamden")],
  "connecticut": [ev("a", "holiday-lights-spectacular-mystic-ct", "Holiday Lights Spectacular in Mystic", [["2026-11-20", "17:00", "", "2027-01-31"]], true, "Every evening to the end of January", "06355", "Mystic"),
    ev("b", "lantern-lights-a-mystic-holiday-ct", "Lantern Lights: A Mystic Holiday", [["2026-12-12", "14:00", "20:30"], ["2026-12-13", "14:00", "20:30"]], false, "15 dates to December 23, 2 to 8:30 pm", "06355", "Mystic"),
    ev("c", "holiday-on-main-street-paws-and-claus-day-middletown-ct", "Holiday on Main Street: Paws and Claus Day in Middletown", [["2026-12-12", "10:30", ""]], false, "Saturday, December 12, 2026, 10:30 am", "06457", "Middletown"),
    ev("d", "meet-santa-in-the-meeting-house-mystic-ct", "Meet Santa in the Meeting House in Mystic", [["2026-12-12", "12:00", "16:00"], ["2026-12-13", "12:00", "16:00"]], false, "December 12 and 13, noon to 4 pm", "06355", "Mystic")],
};
const M = await import("../../src/index.js");
export function runOne(k) {
  const EV = G[k], BASE = `/christmas-events/${k}-ct`;
  const p = commonChecks(assert, BASE, EV);
  const C = M.wkCities().cities[BASE];
  for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${k}: ${e[9]} lands in a listed area`);
  assert.equal((p.match(/id="book"/g) || []).length, 1, k + ": one booking section");
  const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  assert.ok(dsc.includes("like " + C.wkLandmark.name) || !EV.some((e) => C.wkLandmark.re.test(e[2])), `${k}: weekend lead ${dsc}`);
  assert.ok(!/Virginia|Maryland|, MD\b|, VA\b/.test(p), k + ": nothing from another state");
  console.log("ok   " + C.inName + " this-weekend page");
  return C;
}
