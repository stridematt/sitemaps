// Shared fixtures for the California region guides' this-weekend tests (wk-cities/<key>-ca.js, Dec 9 2026, state
// autopilot pass 1, Southern California). The events are real cards from tools/regions/ca/events_import.json.
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./wkfixture.mjs";
await loadAllMoves(); freezeClock();
const ev = (id, slug, n, rows, free, when, zip, town) => [id, slug, n, rows, free, when, rows[0][0] + "T" + (rows[0][1] || "10:00") + ":00-08:00", rows[rows.length - 1][0], zip, town, "CA"];
const SAT = (a, b) => [["2026-12-12", a, b]], SUN = (a, b) => [["2026-12-13", a, b]], BOTH = (a, b) => [["2026-12-12", a, b], ["2026-12-13", a, b]];
export const G = {
  "orange-county": [ev("a", "huntington-harbour-boat-parade-huntington-beach-ca", "Huntington Harbour Boat Parade in Huntington Beach", BOTH("18:00", ""), false, "December 12 and 13, 2026", "92649", "Huntington Beach"),
    ev("b", "christmas-at-the-oc-zoo-orange-ca", "Christmas at the OC Zoo in Orange", SAT("10:00", "15:00"), false, "Saturday, December 12, 2026", "92869", "Orange"),
    ev("c", "holiday-festival-at-the-muckenthaler-fullerton-ca", "Holiday Festival at The Muckenthaler in Fullerton", SUN("12:00", "16:00"), true, "Sunday, December 13, 2026", "92833", "Fullerton")],
  "long-beach": [ev("a", "california-great-santa-stroll-hermosa-beach-ca", "California Great Santa Stroll in Hermosa Beach", SAT("09:00", ""), true, "Saturday, December 12, 2026", "90254", "Hermosa Beach"),
    ev("b", "the-nutcracker-long-beach-ballet-ca", "The Nutcracker, Long Beach Ballet", BOTH("14:00", ""), false, "December 12 to 20, 2026", "90802", "Long Beach")],
  "san-gabriel-valley": [ev("a", "downtown-pomona-holiday-parade-and-holiday-at-the-plaza-ca", "Downtown Pomona Holiday Parade and Holiday at the Plaza", SAT("15:00", "21:00"), true, "Saturday, December 12, 2026", "91766", "Pomona"),
    ev("b", "a-dickens-christmas-at-the-doctors-house-in-brand-park-glendale-ca", "A Dickens Christmas at the Doctors House in Brand Park in Glendale", SUN("16:00", "18:30"), false, "Sunday, December 13, 2026", "91201", "Glendale")],
  "inland-empire": [ev("a", "snow-much-fun-day-rancho-cucamonga-ca", "Snow Much Fun Day in Rancho Cucamonga", SAT("11:00", "15:00"), false, "Saturday, December 12, 2026", "91730", "Rancho Cucamonga"),
    ev("b", "festival-of-winter-fontana-ca", "Festival of Winter in Fontana", SAT("11:00", "16:00"), true, "Saturday, December 12, 2026", "92335", "Fontana")],
  "north-county-san-diego": [ev("a", "oceanside-harbor-parade-of-lights-ca", "Oceanside Harbor Parade of Lights", SAT("19:00", "21:00"), false, "Saturday, December 12, 2026", "92054", "Oceanside"),
    ev("b", "bethlehem-walk-of-escondido-ca", "Bethlehem Walk of Escondido", [["2026-12-12", "16:00", "20:00"], ["2026-12-13", "16:00", "20:00"]], false, "December 11 to 13, 2026", "92026", "Escondido")],
  "chula-vista": [ev("a", "water-lantern-festival-holiday-edition-at-santee-lakes-ca", "Water Lantern Festival Holiday Edition at Santee Lakes", BOTH("14:00", "19:00"), false, "December 12 and 13, 2026", "92071", "Santee"),
    ev("b", "xmas-posada-at-chula-vista-center-ca", "Xmas Posada at Chula Vista Center", SAT("15:00", "18:00"), true, "Saturday, December 12, 2026", "91910", "Chula Vista")],
  "ventura-county": [ev("a", "santa-barbara-parade-of-lights-and-winter-wonderland-ca", "Santa Barbara Parade of Lights and Winter Wonderland", SUN("14:00", "19:30"), false, "Sunday, December 13, 2026", "93101", "Santa Barbara"),
    ev("b", "camarillo-christmas-parade-and-santas-village-ca", "Camarillo Christmas Parade and Santa&rsquo;s Village", SAT("10:00", "14:00"), true, "Saturday, December 12, 2026", "93010", "Camarillo")],
  // pass 2 (Bay Area and the coast)
  "east-bay": [ev("a", "selfies-with-santa-at-jack-london-square-oakland-ca", "Selfies with Santa at Jack London Square in Oakland", BOTH("12:00", "16:00"), true, "December 12 and 13, 2026", "94607", "Oakland"),
    ev("b", "laurel-santa-stroll-oakland-ca", "Laurel Santa Stroll in Oakland", SAT("12:00", "16:00"), true, "Saturday, December 12, 2026", "94602", "Oakland"),
    ev("c", "the-other-reindeer-carolers-castro-valley-ca", "The Other Reindeer Carolers in Castro Valley", SAT("14:00", ""), false, "Saturday, December 12, 2026", "94546", "Castro Valley")],
  "tri-valley": [ev("a", "santas-jolly-landing-at-buchanan-field-airport-concord-ca", "Santa&rsquo;s Jolly Landing at Buchanan Field Airport in Concord", SAT("10:00", "12:00"), true, "Saturday, December 12, 2026", "94520", "Concord"),
    ev("b", "ravenswood-victorian-yuletide-livermore-ca", "Ravenswood Victorian Yuletide in Livermore", SUN("12:00", "16:00"), true, "Sunday, December 13, 2026", "94550", "Livermore")],
  "monterey-bay": [ev("a", "10th-annual-christmas-on-the-wharf-monterey-ca", "10th Annual Christmas on the Wharf in Monterey", SAT("17:00", ""), true, "Saturday, December 12, 2026", "93940", "Monterey"),
    ev("b", "winter-on-the-wharf-santa-cruz-ca", "Winter on the Wharf in Santa Cruz", SAT("14:00", "17:00"), true, "Saturday, December 12, 2026", "95060", "Santa Cruz")],
  // pass 3: the state guide (its own towns; the pool adds every other guide's cards on the live site)
  "california": [ev("a", "vine-street-christmas-victorian-showcase-paso-robles-ca", "Vine Street Christmas Victorian Showcase in Paso Robles", SAT("18:00", ""), true, "Saturday, December 12, 2026", "93446", "Paso Robles"),
    ev("b", "53rd-annual-nor-christmas-parade-oildale-ca", "53rd Annual NOR Christmas Parade in Oildale", SAT("10:00", ""), true, "Saturday, December 12, 2026", "93308", "Oildale"),
    ev("c", "a-very-merry-meriam-park-christmas-at-the-barn-chico-ca", "A Very Merry Meriam Park Christmas at The Barn in Chico", SAT("18:00", "20:00"), true, "Saturday, December 12, 2026", "95928", "Chico")],
};
const M = await import("../../src/index.js");
export function runOne(k) {
  const EV = G[k], BASE = `/christmas-events/${k}-ca`;
  const p = commonChecks(assert, BASE, EV);
  const C = M.wkCities().cities[BASE];
  for (const e of EV) assert.ok(C.order.includes(C.areas(e[8], e[9])), `${k}: ${e[9]} lands in a listed area`);
  assert.equal((p.match(/id="book"/g) || []).length, 1, k + ": one booking section");
  const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  assert.ok(dsc.includes("like " + C.wkLandmark.name) || !EV.some((e) => C.wkLandmark.re.test(e[2])), `${k}: weekend lead ${dsc}`);
  console.log("ok   " + C.inName + " this-weekend page");
  return C;
}
