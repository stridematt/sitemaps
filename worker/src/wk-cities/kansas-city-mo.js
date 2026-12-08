// Kansas City this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/kansas-city-mo.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const CORE = ["64102", "64105", "64106", "64108"];
const PLAZA = ["64109", "64110", "64111", "64112", "64113"];
const SOUTH = ["64114", "64130", "64131", "64132", "64133", "64134", "64137", "64138", "64145", "64146", "64147"];
const NORTH = ["64068", "64116", "64117", "64118", "64119", "64150", "64151", "64152", "64153", "64154", "64155", "64156", "64157", "64158"];
const EAST = ["64015", "64050", "64052", "64055", "64056", "64057", "64061", "64063", "64064", "64081", "64082", "64086"];
export default {
  base: "/christmas-events/kansas-city-mo",
  guide: "/missouri-events/kansas-city/best-christmas-activities",
  stay22: { lat: "39.0848", lng: "-94.5860", v: "Crown Center and Union Station", c: "kansas-city-this-weekend-map" },
  short: "Kansas City",
  // Dec 7 2026, Search Console (last 90 days): "polar express kansas city" (556), "polar express train ride kansas
  // city" (349), "union station kansas city christmas" (159), "christmas train kansas city" (96), "holiday train"
  demand: /polar express|union station|holiday reflections|christmas train|holiday train|nutcracker|glowild|christmas in the park/i,
  // Kansas City by ZIP (the guide's Events, Dec 7: Crown Center and Downtown 15 with the 5 that have no ZIP, South KC 8,
  // the Northland 6, the Kansas side 3, Lee's Summit and the East 2, the Plaza 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "kansas city" ? "Crown Center and Downtown" : /overland park|olathe|lenexa|shawnee|leawood|bonner springs|kansas city, ks/.test(l) ? "The Kansas Side" : /lee.s summit|independence|blue springs|raytown/.test(l) ? "Lee's Summit and the East" : "Beyond Kansas City";
    if (CORE.includes(z)) return "Crown Center and Downtown";
    if (PLAZA.includes(z)) return "The Plaza and Westport";
    if (SOUTH.includes(z)) return "South Kansas City";
    if (NORTH.includes(z)) return "The Northland";
    if (/^66\d\d\d$/.test(z)) return "The Kansas Side";
    if (EAST.includes(z)) return "Lee's Summit and the East";
    return "Beyond Kansas City"; },
  order: ["Crown Center and Downtown", "The Plaza and Westport", "South Kansas City", "The Northland", "The Kansas Side", "Lee's Summit and the East", "Beyond Kansas City"],
  unit: "area",
  // r 0.4 reaches Bonner Springs, Lee's Summit and Kingsville. metro "kansas-city" has no TR_METROS page on purpose: 2
  // Christmas train rides within 100 miles this season, under TR_METRO_MIN, so no thin metro page
  hub: "kansas-city-mo", lat: 39.0997, lng: -94.5786, r: 0.4, city: "Kansas City", metro: "kansas-city", state: "/christmas-events/missouri",
  hood: (pc, area) => { const z = String(pc || "").slice(0, 5); if (area !== "Crown Center and Downtown") return area;
    return z === "64108" ? "Crown Center and Union Station" : "Downtown and the River Market"; },
  intro: [`We're Matt and Kelsey Cecil, and every December we go through Kansas City's Christmas calendar for parents planning a weekend with kids. A lot of KC's season sits around Union Station and Crown Center, the holiday exhibit, the model trains, the ice terrace and Hallmark's Christmas experience, with the zoo, Powell Gardens and the Plaza lights spread out from there. This page lists every Christmas event we track in and around Kansas City for Saturday and Sunday, with times, prices and the weather.`,
    `With kids, we would ride the streetcar to Union Station and Crown Center one day, and give the other to the zoo's GloWild or a drive out to Powell Gardens. With grandparents in the car, the day plans below keep each day in Missouri or in Kansas rather than crossing back and forth. For a night out for two, the Kansas City Ballet's Nutcracker or a walk under the Plaza lights is where we would start, and the ballet's weekend seats go first.`],
  stay: { "Crown Center and Union Station": "Crown Center, Kansas City", "Downtown and the River Market": "Downtown Kansas City, Kansas City", "Crown Center and Downtown": "Crown Center, Kansas City",
    "The Plaza and Westport": "Country Club Plaza, Kansas City", "South Kansas City": "Country Club Plaza, Kansas City", "The Northland": "Zona Rosa, Kansas City",
    "The Kansas Side": "Overland Park, Kansas", "Lee's Summit and the East": "Lee's Summit, Missouri", "Beyond Kansas City": "Independence, Missouri" },
  stayCity: "Kansas City, Missouri",
  landmark: { name: "Holiday Reflections at Union Station", re: /holiday reflections/i, main: /holiday reflections at union station/i, tip: "Weekend afternoons are the busiest time there, so with kids we would go in the morning, then walk the covered skywalk to Crown Center's ice terrace" },
  around: `Getting around: the free KC Streetcar runs from the River Market through downtown and Crown Center to Union Station and on toward the Plaza, so a central day needs no car. The zoo, Powell Gardens, the Northland and the Kansas side are a drive. Check <a href="https://kcstreetcar.org/" rel="noopener">KC Streetcar</a> before you set out.`
};
