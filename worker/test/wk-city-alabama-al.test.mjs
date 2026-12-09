// Alabama state guide this-weekend page (wk-cities/alabama-al.js). Run: node test/wk-city-alabama-al.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/alabama-al";
await loadAllMoves(); freezeClock();
// events from the state guide (checked on the hosts' pages Dec 9 2026), with weekend dates so every part of the page shows
const EV = [["al-a", "victorian-front-porch-christmas-tour-opelika-al", "Victorian Front Porch Christmas Tour in Opelika", [["2026-12-12", "17:00", "21:00"], ["2026-12-13", "17:00", "21:00"]], false, "December 9 to 13, 2026", "2026-12-12T17:00:00-06:00", "2026-12-13T21:00:00-06:00", "36801", "Opelika", "AL"],
  ["al-b", "holidays-on-the-plaza-tuscaloosa-al", "Holidays on the Plaza Ice Rink in Tuscaloosa", [["2026-12-12", "10:00", "22:00"], ["2026-12-13", "13:00", "17:00"]], false, "Through January 3, 2027", "2026-12-12T10:00:00-06:00", "2027-01-03", "35401", "Tuscaloosa", "AL"],
  ["al-c", "gardens-aglow-dothan-al", "Gardens Aglow at Dothan Area Botanical Gardens", [["2026-12-12", "17:00", "20:00"]], false, "Select nights through December 26, 2026", "2026-12-12T17:00:00-06:00", "2026-12-26", "36303", "Dothan", "AL"],
  ["al-d", "north-pole-stroll-dothan-al", "North Pole Stroll in Downtown Dothan", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026", "2026-12-12T10:00:00-06:00", "2026-12-12T14:00:00-06:00", "36303", "Dothan", "AL"],
  ["al-e", "rocky-brook-rocket-reindeer-express-opelika-al", "Rocky Brook Rocket Reindeer Express in Opelika", [["2026-12-12", "17:00", "21:00"]], false, "December 11 and 12, 2026", "2026-12-12T17:00:00-06:00", "2026-12-12T21:00:00-06:00", "36801", "Opelika", "AL"],
  ["al-f", "galaxy-of-lights-huntsville-al", "Galaxy of Lights at Huntsville Botanical Garden", [["2026-12-12", "16:30", ""], ["2026-12-13", "16:30", ""]], false, "Through December 31, 2026", "2026-12-12T16:30:00-06:00", "2026-12-31", "35805", "Huntsville", "AL"],
  ["al-g", "christmas-lights-festival-montgomery-al", "Christmas Lights Festival at the Montgomery Zoo", [["2026-12-12", "17:00", "21:00"], ["2026-12-13", "17:00", "21:00"]], false, "Nightly through December 27, 2026", "2026-12-12T17:00:00-06:00", "2026-12-27", "36110", "Montgomery", "AL"],
  ["al-h", "magic-christmas-in-lights-theodore-al", "Magic Christmas in Lights at Bellingrath Gardens", [["2026-12-12", "17:00", "22:00"], ["2026-12-13", "17:00", "22:00"]], false, "Nightly through January 9, 2027", "2026-12-12T17:00:00-06:00", "2027-01-09", "36582", "Theodore", "AL"]];
const p = commonChecks(assert, BASE, EV);
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.areas("35401", "Tuscaloosa"), "Birmingham and Tuscaloosa");
assert.equal(C.areas("35223", "Birmingham"), "Birmingham and Tuscaloosa");
assert.equal(C.areas("36801", "Opelika"), "Montgomery and East Alabama");
assert.equal(C.areas("36830", "Auburn"), "Montgomery and East Alabama");
assert.equal(C.areas("36110", "Montgomery"), "Montgomery and East Alabama");
assert.equal(C.areas("36303", "Dothan"), "Dothan and the Wiregrass");
assert.equal(C.areas("36330", "Enterprise"), "Dothan and the Wiregrass");
assert.equal(C.areas("35805", "Huntsville"), "North Alabama");
assert.equal(C.areas("36582", "Theodore"), "Mobile and the Gulf Coast");
assert.ok(C.pool && C.pool.length === 4, "the weekend page pools the four other Alabama guides");
assert.match(p, /<h1 class="rtt-wk__h1">\d+ Christmas Events in Alabama Today and This Weekend \(Dec 12 and 13\)<\/h1>/);
assert.equal((p.match(/id="book"/g) || []).length, 1, "one booking section");
console.log("ok   Alabama this-weekend page");
{ const g = JSON.parse((p.match(/<script type="application\/ld\+json"[^>]*>(\{[\s\S]*?"BreadcrumbList"[\s\S]*?)<\/script>/) || [])[1] || "{}");
  const bc = (g["@graph"] || [g]).find((n) => n && n["@type"] === "BreadcrumbList");
  const nm = bc.itemListElement.map((x) => x.name); assert.equal(nm[nm.length - 1], "This weekend");
  console.log("ok   Alabama weekend breadcrumb: " + nm.join(" > ")); }
// Dec 9 2026 (Search Console): the weekend description leads with Opelika's porches, not the guide's Holidays on the Plaza
{ const dsc = ((p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "").replace(/&#x27;|&#39;/g, "'");
  assert.ok(/like Opelika Victorian Front Porch Tour/.test(dsc), "weekend lead: " + dsc);
  console.log("ok   Alabama weekend description lead"); }
if (process.env.SHOW) console.log((p.match(/<title>([^<]*)/) || [])[1], "|", (p.match(/<meta name="description" content="([^"]*)"/) || [])[1]);
