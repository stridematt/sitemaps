// Shared fixtures for the Oklahoma guides' this-weekend tests (wk-cities/<key>-ok.js, Dec 10 2026, state autopilot).
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-06:00", rows[rows.length - 1][0], zip, town, "OK"];
export const G = {
  "tulsa": [ev("a", "botanic-garden-of-lights-tulsa-ok", "Botanic Garden of Lights in Tulsa", [["2026-12-11", "17:00", "21:00"], ["2026-12-12", "17:00", "21:00"], ["2026-12-13", "17:00", "21:00"]], false, "Select nights through December 30, 2026, 5 to 9 pm", "74127", "Tulsa"),
    ev("b", "rhema-christmas-lights-broken-arrow-ok", "Rhema Christmas Lights in Broken Arrow", [["2026-12-12", "17:30", "23:30"], ["2026-12-13", "17:30", "23:30"]], true, "Nightly through January 1, 2027, 5:30 to 11:30 pm", "74012", "Broken Arrow"),
    ev("c", "sweets-with-santa-tulsa-ok", "Sweets with Santa in Tulsa", [["2026-12-12", "10:00", "13:00"]], false, "Saturday, December 12, 2026, 10 am to 1 pm", "74115", "Tulsa"),
    ev("d", "owasso-christmas-parade-ok", "Owasso Christmas Parade", [["2026-12-12", "09:00", ""]], true, "Saturday, December 12, 2026, 9 am", "74055", "Owasso")],
  "oklahoma": [ev("a", "holiday-in-the-park-lawton-ok", "Holiday in the Park in Lawton", [["2026-11-21", "", "", "2026-12-31"]], true, "November 21 to December 31, 2026", "73507", "Lawton"),
    ev("b", "chickasha-festival-of-light-ok", "Chickasha Festival of Light", [["2026-12-11", "18:00", "23:00"], ["2026-12-12", "18:00", "23:00"], ["2026-12-13", "18:00", "22:00"]], true, "Nightly through December 31, 2026", "73018", "Chickasha"),
    ev("c", "christmas-in-the-park-enid-ok", "Christmas in the Park in Enid", [["2026-12-12", "17:00", "20:00"]], false, "Saturday, December 12, 2026, 5 to 8 pm", "73701", "Enid"),
    ev("d", "festive-skies-our-holiday-heroes-and-drone-shows-stillwater-ok", "Festive Skies: Our Holiday Heroes and Drone Shows in Stillwater", [["2026-12-12", "18:30", ""]], false, "Saturday, December 12, 2026, from 6:30 pm", "74074", "Stillwater")],
};
const M = await import("../../src/index.js");
export function runOne(k) {
  const EV = G[k], BASE = `/christmas-events/${k}-ok`;
  const p = commonChecks(assert, BASE, EV);
  const C = M.wkCities().cities[BASE];
  for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${k}: ${e[9]} lands in a listed area`);
  assert.equal((p.match(/id="book"/g) || []).length, 1, k + ": one booking section");
  const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  assert.ok(dsc.includes("like " + C.wkLandmark.name) || !EV.some((e) => C.wkLandmark.re.test(e[2])), `${k}: weekend lead ${dsc}`);
  assert.ok(!/Virginia|Arizona|, AZ\b|, TX\b/.test(p), k + ": nothing from another state");
  console.log("ok   " + C.inName + " this-weekend page");
  return C;
}
