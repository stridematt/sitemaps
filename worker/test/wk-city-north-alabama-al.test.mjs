// North Alabama this-weekend page (wk-cities/north-alabama-al.js), a region guide. Run: node test/wk-city-north-alabama-al.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/north-alabama-al";
await loadAllMoves(); freezeClock();
// events from the region guide (checked on the hosts' pages Dec 9 2026), with weekend dates so every part of the page shows
const EV = [["na-a", "galaxy-of-lights-huntsville-al", "Galaxy of Lights at Huntsville Botanical Garden", [["2026-12-12", "16:30", ""], ["2026-12-13", "16:30", ""]], false, "Through December 31, 2026", "2026-12-12T16:30:00-06:00", "2026-12-31", "35805", "Huntsville", "AL"],
  ["na-b", "skating-in-the-park-huntsville-al", "Skating in the Park at the Huntsville Museum of Art", [["2026-12-12", "10:00", "22:00"], ["2026-12-13", "12:00", "20:00"]], false, "Every day through January 3, 2027", "2026-12-12T10:00:00-06:00", "2027-01-03", "35801", "Huntsville", "AL"],
  ["na-c", "santa-and-holiday-light-shows-at-bridge-street-huntsville-al", "Santa and the Holiday Light Shows at Bridge Street Town Centre", [["2026-12-12", "12:00", "16:00"], ["2026-12-13", "17:00", "19:00"]], false, "Santa on set days through December 23, 2026", "2026-12-12T12:00:00-06:00", "2026-12-23", "35806", "Huntsville", "AL"],
  ["na-d", "the-nutcracker-huntsville-ballet-al", "The Nutcracker by Huntsville Ballet", [["2026-12-12", "14:00", ""], ["2026-12-13", "13:00", ""]], false, "December 11 to 13, 2026", "2026-12-12T14:00:00-06:00", "2026-12-13", "35801", "Huntsville", "AL"],
  ["na-e", "historic-decatur-christmas-tour-of-homes-al", "Historic Decatur Christmas Tour", [["2026-12-12", "15:00", "19:00"]], false, "Saturday, December 12, 2026", "2026-12-12T15:00:00-06:00", "2026-12-12T19:00:00-06:00", "35601", "Decatur", "AL"],
  ["na-f", "sippin-cider-festival-athens-al", "Sippin' Cider Festival in Downtown Athens", [["2026-12-12", "", ""]], true, "Saturday, December 12, 2026", "2026-12-12", "2026-12-12", "35611", "Athens", "AL"],
  ["na-g", "christmas-at-the-falls-gadsden-al", "Christmas at the Falls at Noccalula Falls Park", [["2026-12-12", "16:00", ""], ["2026-12-13", "16:00", ""]], false, "Nightly through January 2, 2027", "2026-12-12T16:00:00-06:00", "2027-01-02", "35904", "Gadsden", "AL"],
  ["na-h", "elf-jr-albertville-al", "Elf, Jr. at The Lighthouse Theatre Company", [["2026-12-12", "", ""]], false, "December 10 to 12, 2026", "2026-12-12", "2026-12-12", "35950", "Albertville", "AL"]];
const p = commonChecks(assert, BASE, EV);
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.areas("35805", "Huntsville"), "Huntsville and Madison");
assert.equal(C.areas("35758", "Madison"), "Huntsville and Madison");
assert.equal(C.areas("35601", "Decatur"), "Decatur and Athens");
assert.equal(C.areas("35611", "Athens"), "Decatur and Athens");
assert.equal(C.areas("35904", "Gadsden"), "Gadsden and Albertville");
assert.equal(C.areas("35950", "Albertville"), "Gadsden and Albertville");
assert.match(p, /<h1 class="rtt-wk__h1">\d+ Christmas Events in Huntsville and North Alabama Today and This Weekend \(Dec 12 and 13\)<\/h1>/);
assert.equal((p.match(/id="book"/g) || []).length, 1, "one booking section");
console.log("ok   North Alabama this-weekend page");
{ const g = JSON.parse((p.match(/<script type="application\/ld\+json"[^>]*>(\{[\s\S]*?"BreadcrumbList"[\s\S]*?)<\/script>/) || [])[1] || "{}");
  const bc = (g["@graph"] || [g]).find((n) => n && n["@type"] === "BreadcrumbList");
  const nm = bc.itemListElement.map((x) => x.name); assert.equal(nm[nm.length - 2], "North Alabama"); assert.equal(nm[nm.length - 1], "This weekend");
  console.log("ok   North Alabama weekend breadcrumb"); }
// Dec 9 2026 (Search Console): the weekend description leads with Santa at Bridge Street, not the guide's Noccalula Falls lights
{ const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  assert.ok(/like Bridge Street Santa/.test(dsc), "weekend lead: " + dsc);
  console.log("ok   North Alabama weekend description lead"); }
if (process.env.SHOW) console.log((p.match(/<title>([^<]*)/) || [])[1], "|", (p.match(/<meta name="description" content="([^"]*)"/) || [])[1]);
