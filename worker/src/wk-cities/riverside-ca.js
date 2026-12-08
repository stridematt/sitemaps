// Riverside this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/riverside-ca.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["92501", "92507"];
const A1 = ["92506"];
const A2 = ["92503", "92504", "92505"];
const A3 = ["92508"];
const A4 = ["92562", "92563", "92590", "92591", "92592"];
export default {
  base: "/christmas-events/riverside-ca",
  guide: "/california-events/riverside/best-christmas-activities",
  stay22: { lat: "33.9533", lng: "-117.3962", v: "Downtown Riverside", c: "riverside-this-weekend-map" },
  short: "Riverside",
  // Dec 8 2026, Search Console: Riverside is also a neighborhood or town name in several states (and "plant riverside district" in Savannah), so titles and descriptions say Riverside, CA
  seo: "Riverside, CA",
  // Dec 7 2026, Search Console (last 90 days): "temecula christmas parade 2026" (442, not on the guide yet), "temecula tree lighting 2026" (86), "riverside christmas events" (39), "christmas events riverside" (24), "breakfast with santa riverside" (11)
  demand: /festival of lights|mission inn|candy lane|nutcracker|breakfast with santa|christmas carol|merry little market/i,
  // Riverside by ZIP (the guide's Events, Dec 7: Downtown and the Mission Inn 7 with the 2 that have no ZIP, Arlington and La Sierra 7, Temecula 4 with the 3 that have no ZIP, Orangecrest 2, Magnolia Center 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "riverside" ? "Downtown and the Mission Inn" : /temecula|murrieta/.test(l) ? "Temecula and Murrieta" : "Beyond Riverside";
    if (A0.includes(z)) return "Downtown and the Mission Inn";
    if (A1.includes(z)) return "Wood Streets and Magnolia Center";
    if (A2.includes(z)) return "Arlington and La Sierra";
    if (A3.includes(z)) return "Orangecrest and Mission Grove";
    if (A4.includes(z)) return "Temecula and Murrieta";
    return "Beyond Riverside"; },
  order: ["Downtown and the Mission Inn", "Wood Streets and Magnolia Center", "Arlington and La Sierra", "Orangecrest and Mission Grove", "Temecula and Murrieta", "Beyond Riverside"],
  unit: "area",
  // r 0.5 reaches Temecula, which the guide covers. metro "riverside" has no TR_METROS page on purpose: 4 Christmas train rides within 100 miles this season, under TR_METRO_MIN
  hub: "riverside-ca", lat: 33.9533, lng: -117.3962, r: 0.5, city: "Riverside", metro: "riverside", state: "/christmas-events/california",
  hood: (pc, area) => area,
  intro: [`Riverside's Christmas centers on one building, the old Mission Inn, which wraps itself in lights for the Festival of Lights every year, and we're Matt and Kelsey Cecil, two parents who sort the Inland Empire's December listings for families. Around it, Candy Lane fills Albert S. White Park, the city's parks host a string of breakfasts with Santa, Riverside's own Nutcracker plays in town, and the libraries and Galleria at Tyler add crafts and Santa photos, while down in Temecula Old Town holds its Merry Little Market and the theater stages Rudolph and A Christmas Carol. All of Saturday and Sunday is below, by area, with times, prices and weather.`,
    `With kids, we'd give one morning to a park breakfast with Santa and Candy Lane, and the evening to the Festival of Lights downtown, then save Temecula's market and theater for the second day. With grandparents along, the day plans below keep each day in Riverside or in Temecula, since the drive between them is about forty minutes. Without the kids, the Mission Inn's lights and a late dinner on Main Street make a good night; the festival's Saturday evenings are the most crowded.`],
  stay: { "Downtown and the Mission Inn": "Downtown Riverside, Riverside", "Wood Streets and Magnolia Center": "Riverside, California", "Arlington and La Sierra": "Riverside, California", "Orangecrest and Mission Grove": "Riverside, California", "Temecula and Murrieta": "Old Town Temecula, Temecula", "Beyond Riverside": "Corona, California" },
  stayCity: "Riverside, California",
  landmark: { name: "the Festival of Lights at the Mission Inn", re: /festival of lights/i, main: /mission inn/i, tip: "Weekend nights fill Main Street, so with kids we would park early, walk the lit inn before dinner and leave before the late crowd" },
  around: `Getting around: downtown Riverside's Main Street pedestrian mall runs past the Mission Inn, and Metrolink's downtown station is a short walk away. Albert S. White Park and the Arlington and La Sierra parks are ten to fifteen minutes southwest, Orangecrest is about fifteen minutes south, and Old Town Temecula is about forty minutes down I-215. RTA buses cover Riverside's main roads. Check <a href="https://www.riversidetransit.com/" rel="noopener">RTA</a> before you set out.`
};
