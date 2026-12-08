// South Bend this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/south-bend-in.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["46601", "46617"];
const A1 = ["46556", "46615", "46635", "46637"];
const A2 = ["46613", "46614", "46619", "46628"];
const A3 = ["46544", "46545"];
const A4 = ["46536", "46554"];
export default {
  base: "/christmas-events/south-bend-in",
  guide: "/indiana-events/south-bend/best-christmas-activities",
  stay22: { lat: "41.6764", lng: "-86.2520", v: "Downtown South Bend", c: "south-bend-this-weekend-map" },
  short: "South Bend",
  // Dec 7 2026, Search Console (last 90 days): "polar express south bend" (45, 6 clicks), "south bend christmas events" (35), "lights on the diamond south bend" (11)
  demand: /lights on the diamond|polar express|nutcracker|light parade|christmas market|copshaholm|holiday pops/i,
  // South Bend by ZIP (the guide's Events, Dec 7: Downtown South Bend 8 with the 4 that have no ZIP, Notre Dame 1, Lakeville and North Liberty 3 with no ZIP, the South Side 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "south bend" ? "Downtown South Bend" : /notre dame/.test(l) ? "Notre Dame and the Northeast" : /mishawaka/.test(l) ? "Mishawaka" : /lakeville|north liberty/.test(l) ? "Lakeville and North Liberty" : "Beyond South Bend";
    if (A0.includes(z)) return "Downtown South Bend";
    if (A1.includes(z)) return "Notre Dame and the Northeast";
    if (A2.includes(z)) return "The South and West Side";
    if (A3.includes(z)) return "Mishawaka";
    if (A4.includes(z)) return "Lakeville and North Liberty";
    return "Beyond South Bend"; },
  order: ["Downtown South Bend", "Notre Dame and the Northeast", "The South and West Side", "Mishawaka", "Lakeville and North Liberty", "Beyond South Bend"],
  unit: "area",
  // r 0.25 reaches Mishawaka, Lakeville and North Liberty. metro "south-bend": 7 Christmas train rides run within 100 miles this season, enough for a metro train page, but there is no TR_METROS entry yet (a trains.js PR)
  hub: "south-bend-in", lat: 41.6764, lng: -86.252, r: 0.25, city: "South Bend", metro: "south-bend", state: "/christmas-events/indiana",
  hood: (pc, area) => area,
  intro: [`South Bend's Christmas season lights up its ballpark and its old mansions, and we're Matt and Kelsey Cecil, a husband and wife who sort the Michiana area's December listings for families every year. Four Winds Field turns into Holiday Lights on the Diamond, downtown holds its holiday light parade and the Michiana Christmas Market, Copshaholm opens its Victorian rooms for Christmas, Southold Dance Theater stages its 45th Nutcracker at the Morris, the symphony plays Holiday Pops, and Notre Dame offers a family Nutcracker, while Lakeville and North Liberty add barn dances and bazaars. The weekend is laid out below by area, with times, prices and weather.`,
    `With kids, we'd walk Lights on the Diamond one evening and see a Polar Express show or Miracle on 34th Street downtown, then tour Copshaholm's Christmas rooms and the Polish holiday traditions program on the second day. When grandparents come too, the day plans below keep each day downtown or out in the countryside. For a night out, Holiday Pops at the Morris and dinner on Main Street make a good evening; the Nutcracker's weekend seats go first.`],
  stay: { "Downtown South Bend": "Downtown South Bend, South Bend", "Notre Dame and the Northeast": "Notre Dame, Indiana", "The South and West Side": "South Bend, Indiana", "Mishawaka": "Mishawaka, Indiana", "Lakeville and North Liberty": "South Bend, Indiana", "Beyond South Bend": "Elkhart, Indiana" },
  stayCity: "South Bend, Indiana",
  landmark: { name: "Holiday Lights on the Diamond at Four Winds Field", re: /lights on the diamond/i, main: /holiday lights on the diamond/i, tip: "Weekend evenings are its busiest, so with kids we would go right after dark and walk the bases before the crowd builds" },
  around: `Getting around: downtown South Bend is compact, with Four Winds Field, the Morris Performing Arts Center, the history museum and Copshaholm all within a few blocks of each other, and the South Shore Line runs from the airport to Chicago. Notre Dame is about ten minutes north, Mishawaka about fifteen minutes east, and Lakeville and North Liberty are twenty to thirty minutes south and west through farm country. Lake-effect snow from Lake Michigan can arrive fast. Check <a href="https://www.sbtranspo.com/" rel="noopener">Transpo</a> before you set out.`
};
