// Scottsdale this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/scottsdale-az.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["85251", "85257"];
const A1 = ["85250", "85253", "85256"];
const A2 = ["85254", "85260"];
const A3 = ["85255", "85258", "85259", "85262", "85266"];
export default {
  base: "/christmas-events/scottsdale-az",
  guide: "/arizona-events/scottsdale/best-christmas-activities",
  stay22: { lat: "33.4942", lng: "-111.9261", v: "Old Town Scottsdale", c: "scottsdale-this-weekend-map" },
  short: "Scottsdale",
  // Dec 7 2026, Search Console (last 90 days): "scottsdale sparkle christmas market" (281, 10 clicks, not on the guide yet), "scottsdale christmas train" (127), "christmas train ride scottsdale" (89), "polar express scottsdale" (64), "scottsdale train park christmas lights" (12)
  demand: /holiday lights at mccormick|railroad park|christmas at the princess|breakfast with santa|polar express|nutcracker/i,
  // Scottsdale by ZIP (the guide's Events, Dec 7: North Scottsdale 9, Old Town 4, Kierland 3, the railroad park and the south 3, and the farmers market Santa with no ZIP)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "scottsdale" ? "Old Town Scottsdale" : /paradise valley/.test(l) ? "South Scottsdale and the Railroad Park" : "Beyond Scottsdale";
    if (A0.includes(z)) return "Old Town Scottsdale";
    if (A1.includes(z)) return "South Scottsdale and the Railroad Park";
    if (A2.includes(z)) return "Kierland and the Airpark";
    if (A3.includes(z)) return "North Scottsdale";
    return "Beyond Scottsdale"; },
  order: ["Old Town Scottsdale", "South Scottsdale and the Railroad Park", "Kierland and the Airpark", "North Scottsdale", "Beyond Scottsdale"],
  unit: "area",
  // r 0.2 keeps the page to Scottsdale, Paradise Valley and the reservation side. metro "scottsdale" has no TR_METROS page on purpose: 4 Christmas train rides within 100 miles this season, under TR_METRO_MIN
  hub: "scottsdale-az", lat: 33.4942, lng: -111.9261, r: 0.2, city: "Scottsdale", metro: "scottsdale", state: "/christmas-events/arizona",
  hood: (pc, area) => area,
  intro: [`Scottsdale's favorite Christmas tradition runs on narrow-gauge track at McCormick-Stillman Railroad Park, where the little trains loop through Holiday Lights, and we're Matt and Kelsey Cecil, two parents who read the city's December listings for families each year. The Fairmont Princess fills its resort with Christmas at the Princess, the big resorts host breakfasts with Santa, Kierland Commons and Fashion Square set up Santa photos, and the Civic Center and Arabian libraries hold Nutcracker and Polar Express storytimes. All of the weekend is below by area, with hours, prices and the forecast.`,
    `We'd plan a weekend with kids like this: a library storytime and the farmers market Santa by day, then the railroad park's lights and a train ride once it's dark, with Christmas at the Princess on the second evening. If grandparents come along, the day plans below keep each day in Old Town or up north. Without the kids, the Princess's lights and a late dinner in Old Town make a good night; the railroad park's train lines grow long after dark, so go early. North Scottsdale's library branches hold most of the free storytimes and crafts, so they pair well with a breakfast at one of the Kierland resorts.`],
  stay: { "Old Town Scottsdale": "Old Town Scottsdale, Scottsdale", "South Scottsdale and the Railroad Park": "Paradise Valley, Arizona", "Kierland and the Airpark": "Kierland, Scottsdale", "North Scottsdale": "North Scottsdale, Scottsdale", "Beyond Scottsdale": "Tempe, Arizona" },
  stayCity: "Scottsdale, Arizona",
  landmark: { name: "Holiday Lights at McCormick-Stillman Railroad Park", re: /mccormick-stillman/i, main: /holiday lights at mccormick/i, tip: "The train line is longest right after dark, so with kids we would arrive at sunset, ride first and walk the lights after" },
  around: `Getting around: Scottsdale is spread out, so most families drive, though Old Town is walkable and the free Scottsdale Trolley loops Old Town and Fashion Square. The railroad park sits just north of Old Town, and the Princess and Kierland are a short drive up Scottsdale Road. Old Town's Main Street and Fifth Avenue shops sit a short walk from Scottsdale Civic Center, where the main library hosts its Nutcracker storytime, and the Arabian Library is up north near the McDowell Mountains. Check <a href="https://www.valleymetro.org/" rel="noopener">Valley Metro</a> for buses, and bring a jacket for desert evenings.`
};
