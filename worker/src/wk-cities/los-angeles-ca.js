// Los Angeles this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/los-angeles-ca.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const DOWNTOWN = ["90007", "90012", "90013", "90014", "90015", "90017", "90021", "90071"];
const HOLLYWOOD = ["90004", "90026", "90027", "90028", "90029", "90038", "90039", "90046", "90068"];
const MIDCITY = ["90005", "90010", "90019", "90020", "90035", "90036", "90048", "90069"];
const WESTSIDE = ["90024", "90025", "90034", "90049", "90064", "90066", "90067", "90077", "90094", "90230", "90232", "90265", "90272", "90290", "90291", "90292"];
const SOUTHBAY = ["90245", "90250", "90254", "90260", "90266", "90274", "90275", "90277", "90278", "90717", "90731", "90732", "90744"];
export default {
  base: "/christmas-events/los-angeles-ca",
  guide: "/california-events/los-angeles/best-christmas-activities",
  stay22: { lat: "34.1016", lng: "-118.3387", v: "Hollywood, Los Angeles", c: "los-angeles-this-weekend-map" },
  short: "LA",
  // Dec 7 2026, Search Console: people search the full name ("christmas events los angeles"), so titles and descriptions use it
  seo: "Los Angeles",
  // Dec 7 2026, Search Console (last 90 days, site-wide): the events people search by name in this city. They come
  // right after the landmark when the weekend page and the guide pick which events to name in their descriptions
  demand: /north pole railway|enchant|the grove|zoo lights|kings holiday ice|sing[- ]along/i,
  // LA by ZIP (the guide's 59 Events, Dec 7: Pasadena and the Foothills 11, Hollywood and Mid-City 10, San Fernando
  // Valley 10, South Bay and Long Beach 8, Downtown 7, Around LA 7, Westside 6), downtown first; every other ZIP
  // (South LA, the Gateway Cities, Orange County) is Around LA
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return /santa monica|venice|malibu|culver/.test(l) ? "Westside" : /pasadena|glendale|burbank/.test(l) ? "Pasadena and the Foothills" : /long beach|torrance|redondo|manhattan beach|san pedro/.test(l) ? "South Bay and Long Beach" : /los angeles|downtown/.test(l) ? "Downtown" : "Around LA";
    if (DOWNTOWN.includes(z)) return "Downtown";
    if (HOLLYWOOD.includes(z) || MIDCITY.includes(z)) return "Hollywood and Mid-City";
    if (WESTSIDE.includes(z) || /^904\d\d$/.test(z)) return "Westside";
    if (/^91[3-6]\d\d$/.test(z) || z === "91040" || z === "91042") return "San Fernando Valley";
    if (/^91[01]\d\d$/.test(z) || /^912\d\d$/.test(z) || ["90041", "90042", "90065"].includes(z)) return "Pasadena and the Foothills";
    if (SOUTHBAY.includes(z) || /^905\d\d$/.test(z) || /^908\d\d$/.test(z)) return "South Bay and Long Beach";
    return "Around LA"; },
  order: ["Downtown", "Hollywood and Mid-City", "Westside", "San Fernando Valley", "Pasadena and the Foothills", "South Bay and Long Beach", "Around LA"],
  unit: "area",
  // r 0.42 reaches Terranea and Long Beach in the south and Westlake Village in the west (the offers already in
  // rally-offers) and leaves Newport Beach to Orange County. metro "los-angeles" has no TR_METROS page on purpose: 4
  // Christmas train rides within 100 miles (Griffith Park, Travel Town, Irvine, Perris), under TR_METRO_MIN (5)
  hub: "los-angeles-ca", lat: 34.0522, lng: -118.2437, r: 0.42, city: "Los Angeles", metro: "los-angeles", state: "/christmas-events/california",
  // finer splits for day plans and hotels: Hollywood and Griffith Park apart from The Grove side of Mid-City; Santa
  // Clarita apart from the rest of the Valley; Long Beach apart from the South Bay beaches
  hood: (pc, area) => { const z = String(pc || "").slice(0, 5);
    if (area === "Hollywood and Mid-City") return MIDCITY.includes(z) ? "Mid-City and The Grove" : "Hollywood and Griffith Park";
    if (area === "San Fernando Valley") return /^913[5-9]\d$/.test(z) ? "Santa Clarita" : area;
    if (area === "South Bay and Long Beach") return /^908\d\d$/.test(z) ? "Long Beach" : "the South Bay";
    return area; },
  intro: [`We're Matt and Kelsey Cecil, and each December we decide which LA Christmas outings are worth an hour on the freeway with kids in the back seat. In LA that is the whole question, because the season is spread from Downtown and Hollywood out to Pasadena, the Valley, the beach cities and Long Beach. This page lists every Christmas event we track around Los Angeles for Saturday and Sunday, with times, prices and the weather, so you can pick a part of town and stay there.`,
    `With kids, we would plan each day around one area: The Grove and the Farmers Market, or Griffith Park for the train rides and Zoo Lights, or a beach city for a boat parade. Bringing the whole family, grandparents and all? Our day plans below keep each day close together. A free evening without the kids? LA's light walks and holiday shows are made for two, and the popular nights need tickets well before the weekend.`],
  stay: { "Downtown": "Downtown Los Angeles, Los Angeles", "Hollywood and Griffith Park": "Hollywood, Los Angeles", "Mid-City and The Grove": "West Hollywood, California",
    "Hollywood and Mid-City": "Hollywood, Los Angeles", "Westside": "Santa Monica, California", "San Fernando Valley": "Universal City, California",
    "Santa Clarita": "Valencia, California", "Pasadena and the Foothills": "Pasadena, California", "the South Bay": "Redondo Beach, California",
    "Long Beach": "Long Beach, California", "South Bay and Long Beach": "Long Beach, California", "Around LA": "Anaheim, California" },
  stayCity: "Los Angeles, California",
  landmark: { name: "The Grove", re: /the grove/i, main: /snowfall at the grove/i, tip: "Weekend evenings are the busiest time there, so with kids we would arrive in the late afternoon, see Santa first and stay for the evening snowfall" },
  around: `Getting around: LA is spread out, so plan one area per day and leave room for traffic. Metro's B Line runs from Union Station through Hollywood to Universal City, the A Line reaches Pasadena and the E Line ends near the Santa Monica Pier, which saves parking at the busiest spots. Check <a href="https://www.metro.net/" rel="noopener">Metro</a> before you set out, and bring a layer for the evening.`
};
