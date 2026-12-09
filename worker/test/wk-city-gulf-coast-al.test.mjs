// Mobile and the Gulf Coast this-weekend page (wk-cities/gulf-coast-al.js), a region guide. Run: node test/wk-city-gulf-coast-al.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/gulf-coast-al";
await loadAllMoves(); freezeClock();
// events from the region guide (checked on the hosts' pages Dec 9 2026), with weekend dates so every part of the page shows
const EV = [["gc-a", "christmas-nights-in-lights-mobile-al", "Christmas Nights in Lights at Dauphin Way Baptist Church", [["2026-12-12", "18:00", "21:00"], ["2026-12-13", "18:00", "21:00"]], false, "Every night through December 27, 2026", "2026-12-12T18:00:00-06:00", "2026-12-27", "36608", "Mobile", "AL"],
  ["gc-b", "magic-christmas-in-lights-theodore-al", "Magic Christmas in Lights at Bellingrath Gardens", [["2026-12-12", "17:00", "22:00"], ["2026-12-13", "17:00", "22:00"]], false, "Nightly through January 9, 2027", "2026-12-12T17:00:00-06:00", "2027-01-09", "36582", "Theodore", "AL"],
  ["gc-c", "coastal-christmas-walk-daphne-al", "Coastal Christmas Walk at Coastal Church", [["2026-12-12", "18:00", "21:00"], ["2026-12-13", "18:00", "21:00"]], false, "December 11 to 13 and 18 to 23, 2026", "2026-12-12T18:00:00-06:00", "2026-12-23", "36526", "Daphne", "AL"],
  ["gc-d", "christmas-at-owa-foley-al", "Christmas at OWA: Elf Academy, Crafts and Breakfast with Santa", [["2026-12-12", "13:00", "19:00"]], false, "December 11 to 23, 2026", "2026-12-12T13:00:00-06:00", "2026-12-23", "36535", "Foley", "AL"],
  ["gc-e", "swing-into-the-holidays-mobile-al", "Swing into the Holidays with the Mobile Symphony", [["2026-12-12", "19:30", ""], ["2026-12-13", "14:30", ""]], false, "December 12 and 13, 2026", "2026-12-12T19:30:00-06:00", "2026-12-13", "36602", "Mobile", "AL"],
  ["gc-f", "christmas-at-colonial-fort-conde-mobile-al", "Christmas at Colonial Fort Condé", [["2026-12-12", "13:00", "16:00"]], true, "Saturday, December 12, 2026", "2026-12-12T13:00:00-06:00", "2026-12-12T16:00:00-06:00", "36602", "Mobile", "AL"],
  ["gc-g", "mistletoe-market-saraland-al", "Mistletoe Market in Saraland", [["2026-12-12", "09:00", "16:00"]], false, "Saturday, December 12, 2026", "2026-12-12T09:00:00-06:00", "2026-12-12T16:00:00-06:00", "36571", "Saraland", "AL"],
  ["gc-h", "christmas-on-the-farm-citronelle-al", "Christmas on the Farm in Citronelle", [["2026-12-12", "11:00", "13:00"]], true, "Saturday, December 12, 2026", "2026-12-12T11:00:00-06:00", "2026-12-12T13:00:00-06:00", "36522", "Citronelle", "AL"]];
const p = commonChecks(assert, BASE, EV);
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.areas("36608", "Mobile"), "Mobile, Theodore and Grand Bay");
assert.equal(C.areas("36582", "Theodore"), "Mobile, Theodore and Grand Bay");
assert.equal(C.areas("36541", "Grand Bay"), "Mobile, Theodore and Grand Bay");
assert.equal(C.areas("36526", "Daphne"), "The Eastern Shore and Foley");
assert.equal(C.areas("36535", "Foley"), "The Eastern Shore and Foley");
assert.equal(C.areas("36571", "Saraland"), "Saraland, Semmes and Citronelle");
assert.equal(C.areas("36575", "Semmes"), "Saraland, Semmes and Citronelle");
assert.equal(C.areas("36522", "Citronelle"), "Saraland, Semmes and Citronelle");
assert.match(p, /<h1 class="rtt-wk__h1">\d+ Christmas Events in Mobile and the Gulf Coast Today and This Weekend \(Dec 12 and 13\)<\/h1>/);
assert.equal((p.match(/id="book"/g) || []).length, 1, "one booking section");
console.log("ok   Mobile and the Gulf Coast this-weekend page");
{ const g = JSON.parse((p.match(/<script type="application\/ld\+json"[^>]*>(\{[\s\S]*?"BreadcrumbList"[\s\S]*?)<\/script>/) || [])[1] || "{}");
  const bc = (g["@graph"] || [g]).find((n) => n && n["@type"] === "BreadcrumbList");
  const nm = bc.itemListElement.map((x) => x.name); assert.equal(nm[nm.length - 1], "This weekend");
  console.log("ok   Mobile and the Gulf Coast weekend breadcrumb", nm.join(" > ")); }
// Dec 9 2026 (Search Console): the weekend description leads with the Dauphin Way drive-through, not the guide's Bellingrath
{ const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  assert.ok(/like Dauphin Way Nights in Lights/.test(dsc), "weekend lead: " + dsc);
  console.log("ok   Mobile and the Gulf Coast weekend description lead"); }
if (process.env.SHOW) console.log((p.match(/<title>([^<]*)/) || [])[1], "|", (p.match(/<meta name="description" content="([^"]*)"/) || [])[1]);
