// San Jose this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/san-jose-ca.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const DOWNTOWN = ["95110", "95112", "95113", "95126"];
const EAST = ["95116", "95121", "95122", "95127", "95132", "95133", "95148"];
const WEST = ["95117", "95124", "95125", "95128", "95129", "95130"];
const SOUTH = ["95111", "95118", "95119", "95120", "95123", "95136", "95138", "95139"];
const NORTH = ["95131", "95134", "95035"];
const VALLEY = /^9(40(2[2-4]|4[0-3]|6[1-5]|8[5-9])|43\d\d|50(0[58]|14|3[0-2]|5[0-4]|70))$/;   // Los Altos, Mountain View, Woodside, Sunnyvale, Palo Alto, Campbell, Cupertino, Los Gatos, Santa Clara, Saratoga
const VALLEY_T = /campbell|cupertino|saratoga|los gatos|los altos|mountain view|sunnyvale|santa clara|palo alto|woodside|menlo park/;
const EAST_BAY = /^94(5(3[6-9]|55|4[1-6]|87)|6\d\d)$/;   // Fremont, Hayward, Union City, Oakland
const EAST_BAY_T = /fremont|newark|union city|hayward|oakland|niles/;
export default {
  base: "/christmas-events/san-jose-ca",
  guide: "/california-events/san-jose/best-christmas-activities",
  stay22: { lat: "37.3337", lng: "-121.8907", v: "Downtown San Jose", c: "san-jose-this-weekend-map" },
  short: "San Jose",
  // Dec 7 2026, Search Console (last 90 days): "christmas in the park san jose", "san jose holiday lights", "enchant san
  // jose", "polar express san jose". They come right after the landmark in both descriptions
  demand: /christmas in the park|holiday lights|enchant|polar express|san jose nutcracker|train of lights/i,   // not every Nutcracker: the SF Ballet one is in San Francisco
  // San Jose by ZIP (the guide's Events, Dec 7: Downtown 9 with the one that has no ZIP, the Peninsula and West Valley 7,
  // Willow Glen and West San Jose 6, the East Bay 4, Beyond 4, East San Jose 3, South San Jose 3, North San Jose 2)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "san jose" ? "Downtown San Jose" : VALLEY_T.test(l) ? "Peninsula and West Valley" : EAST_BAY_T.test(l) ? "East Bay" : "Beyond San Jose";
    if (DOWNTOWN.includes(z)) return "Downtown San Jose";
    if (WEST.includes(z)) return "Willow Glen and West San Jose";
    if (EAST.includes(z)) return "East San Jose";
    if (SOUTH.includes(z)) return "South San Jose";
    if (NORTH.includes(z)) return "North San Jose and Milpitas";
    if (VALLEY.test(z)) return "Peninsula and West Valley";
    if (EAST_BAY.test(z)) return "East Bay";
    return "Beyond San Jose"; },
  order: ["Downtown San Jose", "Willow Glen and West San Jose", "East San Jose", "South San Jose", "North San Jose and Milpitas", "Peninsula and West Valley", "East Bay", "Beyond San Jose"],
  unit: "area",
  // r 0.35 reaches Fremont, Los Gatos and Gilroy; metro "san-francisco-bay-area" is the Bay Area TR_METROS page
  hub: "san-jose-ca", lat: 37.3382, lng: -121.8863, r: 0.35, city: "San Jose", metro: "san-francisco-bay-area", state: "/christmas-events/california",
  hood: (pc, area) => { const z = String(pc || "").slice(0, 5); if (area !== "Willow Glen and West San Jose") return area;
    return ["95117", "95128", "95129"].includes(z) ? "Santana Row" : "Willow Glen"; },
  intro: [`We're Matt and Kelsey Cecil, two parents who work through the San Jose and South Bay Christmas calendar every December, so families can spend less time searching and more time out the door. San Jose keeps its biggest traditions downtown, Christmas in the Park and the lights at Discovery Meadow, while Willow Glen, Santana Row and the towns up the Peninsula add their own. This page lists every Christmas event we track in and around San Jose for Saturday and Sunday, with times, prices and the weather.`,
    `With kids, we would do downtown on foot one day, the park, the rink and a Nutcracker, and pick one bigger outing for the other, like Gilroy Gardens, the Boardwalk in Santa Cruz or the train in Niles Canyon. For a family group with grandparents, the day plans below keep each day inside one stretch of Santa Clara County. On a night with a sitter, Willow Glen's lit streets and a show downtown make an easy evening for two; book timed tickets early.`],
  stay: { "Downtown San Jose": "Downtown San Jose, San Jose", "Santana Row": "Santana Row, San Jose", "Willow Glen": "Willow Glen, San Jose",
    "Willow Glen and West San Jose": "Santana Row, San Jose", "East San Jose": "Evergreen, San Jose", "South San Jose": "Almaden Valley, San Jose",
    "North San Jose and Milpitas": "North San Jose, San Jose", "Peninsula and West Valley": "Cupertino, California", "East Bay": "Fremont, California",
    "Beyond San Jose": "Santa Cruz, California" },
  stayCity: "San Jose, California",
  landmark: { name: "San Jose's Christmas in the Park", re: /christmas in the park/i, main: /christmas in the park/i, tip: "Weekend evenings are the busiest time there, so with kids we would go in the late afternoon and stay as the trees light up" },
  around: `Getting around: downtown San Jose is easy on foot, and VTA light rail runs from downtown to Santana Row's side of town, Mountain View and the south. Caltrain reaches the Peninsula and San Francisco, while Santa Cruz, Gilroy and Niles Canyon are easiest by car. Check <a href="https://www.vta.org/" rel="noopener">VTA</a> before you set out.`
};
