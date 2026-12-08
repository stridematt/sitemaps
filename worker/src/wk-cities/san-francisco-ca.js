// San Francisco this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/san-francisco-ca.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const UNION = ["94102", "94104", "94108", "94109"];
const WATER = ["94111", "94123", "94129", "94133"];
const SOMA = ["94103", "94105", "94107", "94158"];
const WEST = ["94115", "94116", "94117", "94118", "94121", "94122", "94132"];
const SOUTH = ["94110", "94112", "94114", "94124", "94127", "94131", "94134"];
export default {
  base: "/christmas-events/san-francisco-ca",
  guide: "/california-events/san-francisco/best-christmas-activities",
  stay22: { lat: "37.7880", lng: "-122.4075", v: "Union Square", c: "san-francisco-this-weekend-map" },
  short: "San Francisco",
  // Dec 7 2026, Search Console (last 90 days): "polar express san francisco" (320 impressions), "teddy bear tea", "san
  // francisco on ice", "dickens fair", "let's glow sf", "holly jolly pops"
  demand: /polar express|teddy bear tea|on ice|dickens|glow|holly jolly pops|nutcracker/i,
  // San Francisco by ZIP (the guide's Events, Dec 7: Union Square and Civic Center 11 with the one that has no ZIP,
  // Golden Gate Park and the West 7, the Waterfront 6, Marin and the North Bay 4, SoMa 3, the Peninsula 2, East Bay 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "san francisco" ? "Union Square and Civic Center" : /sausalito|mill valley|tiburon|napa|vallejo|san rafael/.test(l) ? "Marin and the North Bay" : /oakland|berkeley|alameda/.test(l) ? "East Bay" : /daly city|woodside|san mateo|burlingame/.test(l) ? "The Peninsula" : "Beyond San Francisco";
    if (UNION.includes(z)) return "Union Square and Civic Center";
    if (WATER.includes(z)) return "The Waterfront and the Marina";
    if (SOMA.includes(z)) return "SoMa and Mission Bay";
    if (WEST.includes(z)) return "Golden Gate Park and the West";
    if (SOUTH.includes(z)) return "The Mission and South";
    if (/^949\d\d$/.test(z) || ["94559", "94589", "94590", "94591"].includes(z)) return "Marin and the North Bay";
    if (/^94[67]\d\d$/.test(z) || /^945\d\d$/.test(z)) return "East Bay";
    if (/^94[04]\d\d$/.test(z)) return "The Peninsula";
    return "Beyond San Francisco"; },
  order: ["Union Square and Civic Center", "The Waterfront and the Marina", "SoMa and Mission Bay", "Golden Gate Park and the West", "The Mission and South", "Marin and the North Bay", "East Bay", "The Peninsula", "Beyond San Francisco"],
  unit: "area",
  // r 0.35 reaches Sausalito, Oakland and Woodside; metro "san-francisco-bay-area" is the Bay Area TR_METROS page
  hub: "san-francisco-ca", lat: 37.7749, lng: -122.4194, r: 0.35, city: "San Francisco", metro: "san-francisco-bay-area", state: "/christmas-events/california",
  hood: (pc, area) => { const z = String(pc || "").slice(0, 5); if (area !== "The Waterfront and the Marina") return area;
    return ["94123", "94129"].includes(z) ? "the Marina and the Presidio" : "the Embarcadero and North Beach"; },
  intro: [`We're Matt and Kelsey Cecil, two parents who read through San Francisco's Christmas calendar every December to find what's worth the trip across town with kids. The city keeps a lot of its season close together, the rink and the tree in Union Square, the Nutcrackers and the symphony around Civic Center, the light shows at the Exploratorium and in Golden Gate Park. This page lists every Christmas event we track in and around San Francisco for Saturday and Sunday, with times, prices and the weather.`,
    `With kids, we would ride a cable car to Union Square one day and spend the other in Golden Gate Park or across the bridge in Sausalito. With grandparents along, each of the day plans below sticks to one part of the city, so there are fewer hills and transfers. For an evening for two, a holiday concert at Davies or a walk through the lights on the waterfront is where we would start; the popular shows sell their weekend seats early, so book a few days out.`],
  stay: { "Union Square and Civic Center": "Union Square, San Francisco", "the Embarcadero and North Beach": "Fisherman's Wharf, San Francisco", "the Marina and the Presidio": "Marina District, San Francisco",
    "The Waterfront and the Marina": "Fisherman's Wharf, San Francisco", "SoMa and Mission Bay": "SoMa, San Francisco", "Golden Gate Park and the West": "Haight-Ashbury, San Francisco",
    "The Mission and South": "Mission District, San Francisco", "Marin and the North Bay": "Sausalito, California", "East Bay": "Oakland, California",
    "The Peninsula": "Burlingame, California", "Beyond San Francisco": "San Mateo, California" },
  stayCity: "San Francisco, California",
  landmark: { name: "Union Square", re: /union square/i, main: /ice rink in union square/i, tip: "Weekend afternoons are the busiest time there, so with kids we would book an early skate and see the tree before the crowds" },
  around: `Getting around: Muni buses, the cable cars and the F line reach most of the city, and Union Square, Civic Center and the waterfront are close enough to walk between on a good day. BART crosses to Oakland, a ferry runs to Sausalito, and parking downtown is costly on December weekends. Check <a href="https://www.sfmta.com/" rel="noopener">SFMTA</a> before you set out.`
};
