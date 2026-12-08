// Fort Worth this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/fort-worth-tx.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["76102", "76106", "76164"];
const A1 = ["76107", "76108", "76116"];
const A2 = ["76104", "76110", "76115", "76123", "76133", "76134"];
const A3 = ["76103", "76111", "76112", "76120"];
const A4 = ["76006", "76010", "76011", "76013"];
const A5 = ["76051", "76092"];
const A6 = ["76063"];
export default {
  base: "/christmas-events/fort-worth-tx",
  guide: "/texas-events/fort-worth/best-christmas-activities",
  stay22: { lat: "32.7555", lng: "-97.3308", v: "Downtown Fort Worth", c: "fort-worth-this-weekend-map" },
  short: "Fort Worth",
  // Dec 7 2026, Search Console (last 90 days): "north pole express grapevine" (684) and "grapevine north pole express" (250), "grapevine vintage railroad tickets" (457), "cowboy santa fort worth" (257), "fort worth parade of lights 2026 route map" (28)
  demand: /north pole express|cowboy santa|rodeo rink|christmas in the garden|holiday in the park|ice!|nutcracker|parade/i,
  // Fort Worth by ZIP (the guide's Events, Dec 7: Downtown and the Stockyards 4 with the 3 that have no ZIP, the West Side 4, the South 3, East Fort Worth 2, Arlington 2 with no ZIP, Grapevine 2, Mansfield 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "fort worth" ? "Downtown and the Stockyards" : /stockyards/.test(l) ? "Downtown and the Stockyards" : /arlington/.test(l) ? "Arlington" : /grapevine|southlake/.test(l) ? "Grapevine and Southlake" : /mansfield/.test(l) ? "Mansfield" : "Beyond Fort Worth";
    if (A0.includes(z)) return "Downtown and the Stockyards";
    if (A1.includes(z)) return "The Cultural District and the West Side";
    if (A2.includes(z)) return "Near Southside and the South";
    if (A3.includes(z)) return "East Fort Worth";
    if (A4.includes(z)) return "Arlington";
    if (A5.includes(z)) return "Grapevine and Southlake";
    if (A6.includes(z)) return "Mansfield";
    return "Beyond Fort Worth"; },
  order: ["Downtown and the Stockyards", "The Cultural District and the West Side", "Near Southside and the South", "East Fort Worth", "Arlington", "Grapevine and Southlake", "Mansfield", "Beyond Fort Worth"],
  unit: "area",
  // r 0.3 reaches Arlington, Grapevine and Mansfield. metro "fort-worth" has no TR_METROS page on purpose: 2 Christmas train rides within 100 miles this season, under TR_METRO_MIN
  hub: "fort-worth-tx", lat: 32.7555, lng: -97.3308, r: 0.3, city: "Fort Worth", metro: "fort-worth", state: "/christmas-events/texas",
  hood: (pc, area) => area,
  intro: [`Fort Worth does Christmas with a cowboy hat on, and we're Matt and Kelsey Cecil, the parents who sort through Tarrant County's December listings to find the family ones. The Stockyards put a rodeo-themed ice rink next to the cattle pens and a Cowboy Santa for photos, the Botanic Garden lights up for Christmas in the Garden, Texas Ballet Theater dances the Nutcracker at Bass Hall, and the libraries hold piñata, Grinch and storytime afternoons, while Grapevine's North Pole Express, Six Flags' Holiday in the Park and Gaylord Texan's ICE are each a short drive east. The weekend follows below, sorted by area, with hours, prices and weather.`,
    `With kids, we'd spend a morning skating at the Stockyards and meeting Cowboy Santa, then the Botanic Garden's lights that night, and ride the North Pole Express in Grapevine the next day. Grandparents in the group? The day plans below keep each day in Fort Worth or in one town to the east. For a night out, the Nutcracker at Bass Hall and dinner in Sundance Square make the evening; Grapevine's train sells its weekend seats first. The Stockyards rink is outdoors, so check the forecast for North Texas wind, and the libraries' Grinch and piñata afternoons are free fallbacks if it turns cold.`],
  stay: { "Downtown and the Stockyards": "Sundance Square, Fort Worth", "The Cultural District and the West Side": "Cultural District, Fort Worth", "Near Southside and the South": "Near Southside, Fort Worth", "East Fort Worth": "Fort Worth, Texas", "Arlington": "Arlington Entertainment District, Arlington", "Grapevine and Southlake": "Grapevine, Texas", "Mansfield": "Mansfield, Texas", "Beyond Fort Worth": "Burleson, Texas" },
  stayCity: "Fort Worth, Texas",
  landmark: { name: "Santa's North Pole Express in Grapevine", re: /north pole express/i, main: /santa.s north pole express/i, tip: "It leaves from Grapevine's old depot, about half an hour east of downtown, so with kids we would book the earliest ride and walk Main Street after" },
  around: `Getting around: Trinity Metro's TEXRail runs from downtown Fort Worth to Grapevine, which makes the North Pole Express an easy trip without the car. The Stockyards, the Cultural District, Arlington and Mansfield are drives, and I-30 slows on December weekend evenings. The Stockyards are about ten minutes north of downtown on Main Street, the Botanic Garden sits beside the Cultural District's museums on the west side, and Bass Hall is in Sundance Square. Grapevine, Arlington's Six Flags and Gaylord Texan are all along the route east toward DFW Airport, so they combine well into one day out of town. Sundance Square's plaza puts up its big tree next to Bass Hall, so a Nutcracker night can start with a walk around the square. Check <a href="https://ridetrinitymetro.org/" rel="noopener">Trinity Metro</a> before you set out.`
};
