// Seattle this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/seattle-wa.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const DOWNTOWN = ["98101", "98104", "98121", "98154", "98161", "98164", "98174", "98191"];
const CENTER = ["98109", "98119"];
const NORTH = ["98102", "98103", "98105", "98107", "98112", "98115", "98117", "98122", "98125", "98133", "98155", "98177", "98195", "98199"];
const SOUTH = ["98106", "98108", "98116", "98118", "98126", "98134", "98136", "98144", "98146", "98168", "98178"];
const EAST = /bellevue|redmond|kirkland|issaquah|sammamish|bothell|woodinville|mercer island|newcastle/;
export default {
  base: "/christmas-events/seattle-wa",
  guide: "/washington-events/seattle/best-christmas-activities",
  stay22: { lat: "47.6114", lng: "-122.3373", v: "Downtown Seattle", c: "seattle-this-weekend-map" },
  short: "Seattle",
  // Dec 7 2026, Search Console (last 90 days, site-wide): the events people search by name in this city. They come
  // right after the landmark when the weekend page and the guide pick which events to name in their descriptions
  demand: /christmas train|santa train|winterfest|christmas towne|tulalip|snowflake lane|julefest/i,
  // Seattle by ZIP (the guide's Events, Dec 7: Downtown 21, North Seattle 12, Seattle Center 6, Eastside 5, Beyond
  // Seattle 5, South and West Seattle 1); the Eastside by its own ZIPs and towns; everything else is Beyond Seattle
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "seattle" ? "Downtown" : EAST.test(l) ? "Eastside" : "Beyond Seattle";
    if (DOWNTOWN.includes(z)) return "Downtown";
    if (CENTER.includes(z)) return "Seattle Center";
    if (NORTH.includes(z)) return "North Seattle";
    if (SOUTH.includes(z)) return "South and West Seattle";
    if (/^980(0[4-8]|3[34]|5[23]|2[79]|11|39|40|72|74|75)$/.test(z) || EAST.test(l)) return "Eastside";
    return "Beyond Seattle"; },
  order: ["Downtown", "Seattle Center", "North Seattle", "South and West Seattle", "Eastside", "Beyond Seattle"],
  unit: "area",
  // r 0.35 reaches the Sammamish sanctuary and the Leavenworth tours that leave from Bothell; Tacoma has its own guide
  hub: "seattle-wa", lat: 47.6062, lng: -122.3321, r: 0.35, city: "Seattle", metro: "seattle", state: "/christmas-events/washington",
  // Downtown splits for day plans and hotels: Westlake and Pike Place, and Pioneer Square; the Eastside is Bellevue
  hood: (pc, area) => { const z = String(pc || "").slice(0, 5);
    if (area === "Downtown") return z === "98104" ? "Pioneer Square" : z === "98101" || z === "98121" ? "Westlake and Pike Place" : "Downtown";
    if (area === "Eastside") return /^9800[4-8]$/.test(z) ? "Bellevue" : "Eastside";
    return area; },
  intro: [`We're Matt and Kelsey Cecil, and each December we decide which Seattle outings are worth getting the kids into rain jackets for. Seattle makes it easier than most cities, because so much of the season sits within a few blocks of Westlake Center and Seattle Center, with the Eastside lights a short drive across the lake. This page lists every Christmas event we track in and around Seattle for Saturday and Sunday, with times, prices and the weather.`,
    `With kids, we would pair one covered stop with one outdoor one: the carousel and the gingerbread village downtown, then Winterfest or the lights once it gets dark, which is early here in December. Bringing the whole family, grandparents and all? Our day plans below keep each day in one part of town. With a sitter lined up, the Seattle evenings are the best part, from waterfront lights to holiday shows; reserve the ticketed ones a few days ahead.`],
  stay: { "Westlake and Pike Place": "Pike Place Market, Seattle", "Pioneer Square": "Pioneer Square, Seattle", "Downtown": "Downtown Seattle, Seattle",
    "Seattle Center": "Queen Anne, Seattle", "North Seattle": "University District, Seattle", "South and West Seattle": "West Seattle, Seattle",
    "Bellevue": "Downtown Bellevue, Washington", "Eastside": "Bellevue, Washington", "Beyond Seattle": "Tacoma, Washington" },
  stayCity: "Seattle, Washington",
  landmark: { name: "Winterfest at Seattle Center", re: /seattle center winterfest/i, main: /seattle center winterfest/i, tip: "Weekend afternoons are the busiest time there, so with kids we would go in the morning and be home before the early dark" },
  around: `Getting around: Link light rail and the Monorail between Westlake Center and Seattle Center are the easy way between the two busiest parts of the season, and downtown garages fill up on December weekends. Check <a href="https://www.soundtransit.org/ride-with-us/service-alerts" rel="noopener">Sound Transit's service alerts</a> before you set out, and pack rain layers for everyone.`
};
