// Wichita this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/wichita-ks.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const CORE = ["67202", "67214"];
const RIVERSIDE = ["67203"];
const EAST = ["67206", "67207", "67208", "67218", "67226", "67230"];
const WEST = ["67205", "67209", "67212", "67213", "67235"];
const NS = ["67204", "67210", "67211", "67215", "67216", "67217", "67219", "67220"];
const TOWNS = ["67001", "67002", "67010", "67025", "67037", "67042", "67052", "67060", "67067", "67101", "67120", "67147", "67133"];
const TOWNS_T = /derby|andover|maize|el dorado|towanda|augusta|haysville|park city|bel aire|valley center|rose hill|goddard|mulvane/;
export default {
  base: "/christmas-events/wichita-ks",
  guide: "/kansas-events/wichita/best-christmas-activities",
  stay22: { lat: "37.6872", lng: "-97.3301", v: "Old Town Wichita", c: "wichita-this-weekend-map" },
  short: "Wichita",
  // Dec 7 2026, Search Console: Wichita Falls, Texas shares the name ("fantasy of lights wichita falls" 184), so titles
  // and descriptions say Wichita, KS (as the guide's own title does)
  seo: "Wichita, KS",
  // Dec 7 2026, Search Console (last 90 days): "polar express wichita ks" (278), "christmas parade wichita ks",
  // "nutcracker wichita ks", "christmas events in wichita ks"
  demand: /polar express|wild lights|illuminations|nutcracker|cowtown|christmas parade|christmas express/i,
  // Wichita by ZIP (the guide's Events, Dec 7: Downtown and Old Town 9 with the 5 that have no ZIP, nearby towns 5,
  // Hutchinson and Winfield 5, West Wichita 4, Riverside 3, North and South 2, East Wichita 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "wichita" ? "Downtown and Old Town" : TOWNS_T.test(l) ? "Derby, Andover and Nearby Towns" : "Beyond Wichita";
    if (CORE.includes(z)) return "Downtown and Old Town";
    if (RIVERSIDE.includes(z)) return "Riverside and the Museums";
    if (EAST.includes(z)) return "East Wichita";
    if (WEST.includes(z)) return "West Wichita";
    if (NS.includes(z)) return "North and South Wichita";
    if (TOWNS.includes(z) || TOWNS_T.test(l)) return "Derby, Andover and Nearby Towns";
    return "Beyond Wichita"; },
  order: ["Downtown and Old Town", "Riverside and the Museums", "East Wichita", "West Wichita", "North and South Wichita", "Derby, Andover and Nearby Towns", "Beyond Wichita"],
  unit: "area",
  // r 0.5 reaches Hutchinson and Winfield. metro "wichita" has no TR_METROS page on purpose: 3 Christmas train rides
  // within 100 miles this season, under TR_METRO_MIN, so no thin metro page; the weekend page still lists them. The
  // Christmas Live globe has no Wichita hub yet, so that section stays hidden until one exists
  hub: "wichita-ks", lat: 37.6872, lng: -97.3301, r: 0.5, city: "Wichita", metro: "wichita", state: "/christmas-events/kansas",
  hood: (pc, area) => area,
  intro: [`We're Matt and Kelsey Cecil, two parents who read through the Wichita Christmas calendar every December looking for what's worth a trip with kids. Wichita's season leans on a few big names, the zoo's Wild Lights, Illuminations at Botanica and a Victorian Christmas at Old Cowtown, with small-town parades and light shows in Derby, Andover, Hutchinson and Winfield around it. This page lists every Christmas event we track in and around Wichita for Saturday and Sunday, with times, prices and the weather.`,
    `With kids, we would put Botanica and Old Cowtown, side by side along the river, on one day and the zoo's lights or a drive to Hutchinson on the other. If grandparents are joining, the day plans below keep each day to one side of the Arkansas River, with short hops between stops. For a night out for two, Ballet Wichita's Nutcracker or Music Theatre Wichita's Christmas show is where we would start, with dinner in Old Town.`],
  stay: { "Downtown and Old Town": "Old Town, Wichita", "Riverside and the Museums": "Delano, Wichita", "East Wichita": "East Wichita, Wichita", "West Wichita": "West Wichita, Wichita",
    "North and South Wichita": "Downtown Wichita, Wichita", "Derby, Andover and Nearby Towns": "Derby, Kansas", "Beyond Wichita": "Hutchinson, Kansas" },
  stayCity: "Wichita, Kansas",
  landmark: { name: "Illuminations at Botanica", re: /illuminations at botanica/i, main: /illuminations at botanica/i, tip: "Weekend evenings are the busiest time there, so with kids we would arrive right at dusk and walk over to Old Cowtown after if it's open" },
  around: `Getting around: Wichita is a driving city, but downtown, Old Town and the museums along the river are close together. Wichita Transit buses cover the main roads, and Hutchinson and Winfield are about an hour away, so plan them as their own outing. Check <a href="https://www.wichitatransit.org/" rel="noopener">Wichita Transit</a> before you set out.`
};
