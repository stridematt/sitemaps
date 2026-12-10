// Sarasota this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/sarasota-fl.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["34236", "34237", "34239"];
const A1 = ["34202", "34211", "34212", "34240", "34241", "34243"];
const A2 = ["34231", "34233", "34238", "34242"];
const A3 = ["34205", "34207", "34208", "34209", "34210", "34215", "34216", "34217", "34219", "34221"];
const A4 = ["34223", "34275", "34285", "34287", "34292", "34293"];
export default {
  base: "/christmas-events/sarasota-fl",
  guide: "/florida-events/sarasota/best-christmas-activities",
  stay22: { lat: "27.3364", lng: "-82.5307", v: "Downtown Sarasota", c: "sarasota-this-weekend-map" },
  short: "Sarasota",
  // Dec 7 2026, Search Console (last 90 days): "polar express sarasota" (204, 7 clicks), "sarasota christmas events", "sarasota christmas parade". The North Pole Express in Parrish is the train behind the Polar Express searches
  demand: /polar express|north pole express|boat parade|christmas parade|lights in bloom|nutcracker|holiday nights/i,
  // Sarasota by ZIP (the guide's Events, Dec 7: UTC and Lakewood Ranch 11, Downtown and the Bayfront 8 with the one that has no ZIP, Bradenton and Parrish 5, Venice 4, South Sarasota and Siesta Key 3, Beyond 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "sarasota" ? "Downtown and the Bayfront" : /lakewood ranch/.test(l) ? "UTC and Lakewood Ranch" : /siesta key|osprey/.test(l) ? "South Sarasota and Siesta Key" : /bradenton|cortez|parrish|palmetto|anna maria/.test(l) ? "Bradenton and Parrish" : /venice|englewood|north port/.test(l) ? "Venice and the South" : "Beyond Sarasota";
    if (A0.includes(z)) return "Downtown and the Bayfront";
    if (A1.includes(z)) return "UTC and Lakewood Ranch";
    if (A2.includes(z)) return "South Sarasota and Siesta Key";
    if (A3.includes(z)) return "Bradenton and Parrish";
    if (A4.includes(z)) return "Venice and the South";
    if (/^3428[6-9]$|^3429[01]$/.test(z)) return "Venice and the South";   // Dec 10 2026, Florida finish: North Port
    return "Beyond Sarasota"; },
  order: ["Downtown and the Bayfront", "UTC and Lakewood Ranch", "South Sarasota and Siesta Key", "Bradenton and Parrish", "Venice and the South", "Beyond Sarasota"],
  unit: "area",
  // r 0.4 reaches Bradenton, Parrish and Venice. metro "sarasota" has no TR_METROS page on purpose: 2 Christmas train rides within 100 miles this season, under TR_METRO_MIN. The Christmas Live globe has no Sarasota hub yet, so that section stays hidden
  hub: "sarasota-fl", lat: 27.3364, lng: -82.5307, r: 0.4, city: "Sarasota", metro: "sarasota", state: "/christmas-events/florida",
  hood: (pc, area) => area,
  intro: [`We're Matt and Kelsey Cecil, and each December we read through the Sarasota and Manatee Christmas calendar for families, where the season trades snow for circus tents, boat parades and lights strung through the palms. Selby Gardens' Lights in Bloom, the Bayfront's holiday nights, the Sailor Circus's winter show and the North Pole Express up in Parrish carry most of it, with Lakewood Ranch, Bradenton and Venice each adding a Main Street night of their own. Saturday and Sunday are laid out below by area, with every event's start time, ticket price and the day's forecast.`,
    `Our pick with kids: Selby Gardens or the Bayfront one evening and the train in Parrish or a circus matinee the next, with a skate at the rink at UTC in between. With grandparents in the group, the day plans below keep each day on the Sarasota or the Bradenton side, so nobody sits in traffic on 41. Without the kids, the Sarasota Ballet's Nutcracker and dinner on Main Street make the evening; the North Pole Express sells its weekend seats first.`],
  stay: { "Downtown and the Bayfront": "Downtown Sarasota, Sarasota", "UTC and Lakewood Ranch": "Lakewood Ranch, Florida", "South Sarasota and Siesta Key": "Siesta Key, Florida", "Bradenton and Parrish": "Bradenton, Florida", "Venice and the South": "Venice, Florida", "Beyond Sarasota": "Anna Maria Island, Florida" },
  stayCity: "Sarasota, Florida",
  landmark: { name: "the North Pole Express in Parrish", re: /north pole express/i, main: /north pole express in parrish/i, tip: "It's about half an hour north of Sarasota, so with kids we would book the earliest ride we could get and eat dinner in Bradenton after" },
  around: `Getting around: Sarasota is a driving city, with downtown, the Bayfront and Selby Gardens close enough to walk between and the free Siesta Key Breeze trolley running the length of Siesta Key. Lakewood Ranch, Bradenton, Parrish and Venice are each a short drive, but US 41 and the bridges to the keys slow down on December evenings, so keep each day to one side of the county.`
};
