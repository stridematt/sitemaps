// Northern Virginia this-weekend page (wk-cities/northern-virginia-va.js), a region guide. Run: node test/wk-city-northern-virginia-va.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/northern-virginia-va";
await loadAllMoves(); freezeClock();
// events from the region guide (checked on the hosts' pages Dec 8 2026), with weekend dates so every part of the page shows
const EV = [["nv-a", "bull-run-festival-of-lights-and-holiday-village-centreville-va", "Bull Run Festival of Lights and Holiday Village", [["2026-12-12", "17:30", "22:00"], ["2026-12-13", "17:30", "22:00"]], false, "Nightly through January 3, 2027", "2026-12-12T17:30:00-05:00", "2027-01-03", "20121", "Centreville", "VA"],
  ["nv-b", "winter-wonderland-at-burke-lake-park-fairfax-station-va", "Winter Wonderland at Burke Lake Park", [["2026-12-12", "11:00", "17:00"], ["2026-12-13", "11:00", "17:00"]], false, "Saturdays and Sundays, December 12, 13, 19 and 20, 11 am to 5 pm", "2026-12-12T11:00:00-05:00", "2026-12-20T17:00:00-05:00", "22039", "Fairfax Station", "VA"],
  ["nv-c", "herndon-wintermarkt-on-lynn-street-va", "Herndon WinterMarkt on Lynn Street", [["2026-12-12", "12:00", "18:00"]], true, "Saturday, December 12, 2026, noon to 6 pm", "2026-12-12T12:00:00-05:00", "2026-12-12T18:00:00-05:00", "20170", "Herndon", "VA"],
  ["nv-d", "aladdin-the-christmas-camel-at-mount-vernon-va", "Aladdin the Christmas Camel at Mount Vernon", [["2026-11-24", "09:00", "16:00", "2027-01-07"]], false, "Daily through January 7, 2027", "2026-11-24T09:00:00-05:00", "2027-01-07T16:00:00-05:00", "22121", "Mount Vernon", "VA"],
  ["nv-e", "holiday-walk-of-lights-at-neabsco-regional-park-woodbridge-va", "Holiday Walk of Lights at Neabsco Regional Park", [["2026-12-12", "17:00", "21:00"], ["2026-12-13", "17:00", "21:00"]], true, "Select nights, 5 to 9 pm", "2026-12-12T17:00:00-05:00", "2026-12-30T21:00:00-05:00", "22191", "Woodbridge", "VA"],
  ["nv-f", "purcellville-holiday-parade-va", "Purcellville Holiday Parade", [["2026-12-12", "12:00", ""]], false, "Saturday, December 12, 2026, at noon", "2026-12-12T12:00:00-05:00", "2026-12-12", "20132", "Purcellville", "VA"],
  ["nv-g", "christmas-model-train-show-by-rappahannock-model-railroaders-stafford-va", "Rappahannock Model Railroaders Christmas Train Show", [["2026-12-12", "09:00", "17:00"], ["2026-12-13", "10:00", "16:00"]], false, "December 12 and 13, 2026", "2026-12-12T09:00:00-05:00", "2026-12-13T16:00:00-05:00", "22405", "Fredericksburg", "VA"],
  ["nv-h", "ballston-holiday-market-at-welburn-square-arlington-va", "Ballston Holiday Market at Welburn Square", [["2026-12-12", "15:00", "19:00"]], false, "Saturday, December 12, 2026", "2026-12-12T15:00:00-05:00", "2026-12-12T19:00:00-05:00", "22203", "Arlington", "VA"]];
const p = commonChecks(assert, BASE, EV);
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.areas("22039", "Fairfax Station"), "Fairfax, Springfield and McLean");
assert.equal(C.areas("22121", "Mount Vernon"), "Alexandria and Mount Vernon");
assert.equal(C.areas("20152", "South Riding"), "Loudoun");
assert.equal(C.areas("22405", "Fredericksburg"), "Stafford");
assert.equal(C.areas("20136", "Bristow"), "Manassas and Bristow");
assert.ok(p.includes("wmata.com"), "the local transit note");
assert.match(p, /<h1 class="rtt-wk__h1">\d+ Christmas Events in Northern Virginia Today and This Weekend \(Dec 12 and 13\)<\/h1>/);
assert.ok(p.includes('data-vi-search-term="Alexandria, Virginia"'), "Viator widget when there are no offers");
assert.equal((p.match(/id="book"/g) || []).length, 1, "one booking section");
console.log("ok   Northern Virginia this-weekend page");
{ const g = JSON.parse((p.match(/<script type="application\/ld\+json"[^>]*>(\{[\s\S]*?"BreadcrumbList"[\s\S]*?)<\/script>/) || [])[1] || "{}");
  const bc = (g["@graph"] || [g]).find((n) => n && n["@type"] === "BreadcrumbList");
  const nm = bc.itemListElement.map((x) => x.name); assert.equal(nm[nm.length - 2], "Northern Virginia"); assert.equal(nm[nm.length - 1], "This weekend");
  assert.match(p, /<a href="\/virginia-events\/northern-virginia\/best-christmas-activities">Northern Virginia<\/a><span aria-hidden="true">\/<\/span><span>This weekend<\/span><\/nav>/);
  console.log("ok   Northern Virginia weekend breadcrumb"); }
// Dec 9 2026 (Search Console): the weekend description leads with the Neabsco lights, not the guide's Bull Run
{ const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  assert.ok(/like Neabsco Boardwalk Christmas Lights/.test(dsc), "weekend lead: " + dsc);
  console.log("ok   Northern Virginia weekend description lead"); }
