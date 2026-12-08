// Plano this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/plano-tx.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["75024", "75025", "75093"];
const A1 = ["75023", "75074", "75075", "75086", "75094"];
const A2 = ["75033", "75034", "75035", "75036"];
const A3 = ["75002", "75013", "75069", "75070", "75071", "75072"];
const A4 = ["75001", "75056", "75080", "75081", "75082"];
export default {
  base: "/christmas-events/plano-tx",
  guide: "/texas-events/plano/best-christmas-activities",
  stay22: { lat: "33.0762", lng: "-96.8292", v: "Legacy West, Plano", c: "plano-this-weekend-map" },
  short: "Plano",
  // Dec 7 2026, Search Console (last 90 days): "plano christmas parade 2026" (134), "deerfield plano christmas lights" (76 and 57), "frisco christmas in the square" (77), "merry main street frisco", "dickens in downtown plano"
  demand: /christmas parade|deerfield|christmas in the square|merry main street|dickens|star tree|light park/i,
  // Plano by ZIP (the guide's Events, Dec 7: Legacy and West Plano 11, Downtown and East Plano 10, Frisco 7 with the one that has no ZIP, McKinney and Allen 3, The Colony, Addison and Richardson 3)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "plano" ? "Legacy and West Plano" : /frisco/.test(l) ? "Frisco" : /mckinney|allen/.test(l) ? "McKinney and Allen" : /the colony|addison|richardson|carrollton/.test(l) ? "The Colony, Addison and Richardson" : "Beyond Plano";
    if (A0.includes(z)) return "Legacy and West Plano";
    if (A1.includes(z)) return "Downtown and East Plano";
    if (A2.includes(z)) return "Frisco";
    if (A3.includes(z)) return "McKinney and Allen";
    if (A4.includes(z)) return "The Colony, Addison and Richardson";
    return "Beyond Plano"; },
  order: ["Legacy and West Plano", "Downtown and East Plano", "Frisco", "McKinney and Allen", "The Colony, Addison and Richardson", "Beyond Plano"],
  unit: "area",
  // r 0.3 reaches McKinney and Addison. metro "plano" has no TR_METROS page on purpose: 2 Christmas train rides within 100 miles this season, under TR_METRO_MIN
  hub: "plano-tx", lat: 33.0198, lng: -96.6989, r: 0.3, city: "Plano", metro: "plano", state: "/christmas-events/texas",
  hood: (pc, area) => area,
  intro: [`We're Matt and Kelsey Cecil, two parents who go through the Plano and Collin County Christmas calendar every December. The season here is a suburb's season done well: the Deerfield neighborhood lights, Legacy West's Santa and rink, Frisco's square and Merry Main Street, and McKinney's historic downtown. We've put the whole Saturday and Sunday lineup below, by area, so you can see the hours, the prices and the forecast at a glance.`,
    `With kids, we would give one evening to Legacy West and the Deerfield lights, and the other to Frisco's square or the Heard's holiday lights in McKinney. With grandparents in the car, the day plans below keep each day in Plano or in one neighboring town, not three. For a night out for two, Legacy Hall and a walk through the lights is where we would begin, and the shows at the Eisemann Center book up first.`],
  stay: { "Legacy and West Plano": "Legacy West, Plano", "Downtown and East Plano": "Downtown Plano, Plano", "Frisco": "Frisco, Texas", "McKinney and Allen": "McKinney, Texas", "The Colony, Addison and Richardson": "Addison, Texas", "Beyond Plano": "Richardson, Texas" },
  stayCity: "Plano, Texas",
  landmark: { name: "the Deerfield Holiday Lights", re: /deerfield/i, main: /deerfield holiday lights/i, tip: "It's a neighborhood display, so with kids we would park at the edge and walk it rather than drive, and go early in the evening" },
  around: `Getting around: Plano is a driving city, though DART's Red and Orange lines stop in downtown Plano. Legacy West, Frisco and McKinney are short drives apart, and parking near the light displays fills up on weekend nights. Check <a href="https://www.dart.org/" rel="noopener">DART</a> before you set out.`
};
