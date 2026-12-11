// Austin this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/austin-tx.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const DOWNTOWN = ["78701", "78705", "78712"];
const SOUTH = ["78704", "78735", "78739", "78745", "78747", "78748", "78749"];
const NORTH = ["78717", "78726", "78727", "78728", "78729", "78750", "78751", "78752", "78753", "78756", "78757", "78758", "78759"];
const WEST = ["78703", "78730", "78731", "78732", "78733", "78734", "78738", "78746"];
const EAST = ["78617", "78702", "78721", "78722", "78723", "78724", "78725", "78741", "78742", "78744", "78754"];
const WEST_TOWNS = /bee cave|west lake hills|westlake|lakeway|rollingwood/;
export default {
  base: "/christmas-events/austin-tx",
  guide: "/texas-events/austin/best-christmas-activities",
  // Dec 10 2026 (Matt: fix the lowest-CTR big guides; Search Console 28 days): one-week test, landmark first, towns in the description.
  titleTpl: ["Austin Christmas Events {yr}: Trail of Lights and {n1} More"],
  descTpl: ["{n} Christmas events in and around Austin for {yr}{fr}, with the Trail of Lights in Zilker Park. Dates, prices and day plans.", "{n} Christmas events in and around Austin for {yr}{fr}, with the Trail of Lights. Dates and prices."],
  needsLandmark: true,
  stay22: { lat: "30.2672", lng: "-97.7431", v: "Downtown Austin", c: "austin-this-weekend-map" },
  short: "Austin",
  // Dec 7 2026, Search Console (last 90 days, site-wide): the events people search by name in this city. They come
  // right after the landmark when the weekend page and the guide pick which events to name in their descriptions
  demand: /trail of lights|christmas affair|christmas carol|charlie brown/i,
  // Austin by ZIP (the guide's Events, Dec 7: South Austin 16, North Austin 11, Around Austin 11, West Austin 8,
  // Downtown 7, East Austin 7), downtown first; the towns around Austin last
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "austin" ? "Downtown" : WEST_TOWNS.test(l) ? "West Austin" : "Around Austin";
    if (DOWNTOWN.includes(z)) return "Downtown";
    if (SOUTH.includes(z) || l === "sunset valley") return "South Austin";
    if (NORTH.includes(z)) return "North Austin";
    if (WEST.includes(z) || WEST_TOWNS.test(l)) return "West Austin";
    if (EAST.includes(z)) return "East Austin";
    return "Around Austin"; },
  order: ["Downtown", "South Austin", "North Austin", "West Austin", "East Austin", "Around Austin"],
  unit: "area",
  hub: "austin-tx", lat: 30.2672, lng: -97.7431, r: 0.35, city: "Austin", metro: "austin", state: "/christmas-events/texas",
  // no TR_METROS page for Austin on purpose: only 2 Christmas train rides within 100 miles (Bertram, San Antonio), under
  // TR_METRO_MIN, so no thin metro page; metro "austin" only satisfies the settings test
  // finer areas for day plans and hotels: Zilker and South Congress (the Trail of Lights, the Long Center, ZACH) and
  // the Domain (Santa, the tree light show) get their own day
  hood: (pc, area) => { const z = String(pc || "").slice(0, 5);
    if (area === "South Austin" && z === "78704") return "Zilker and South Congress";
    if (area === "North Austin" && z === "78758") return "the Domain";
    return area; },
  intro: [`We're Matt and Kelsey Cecil, and each December we go through Austin's Christmas calendar asking one thing: is it worth the drive and the parking? Austin keeps a lot of its Christmas outdoors, from Zilker Park and the Lake Austin lights to the Hill Country towns that light up their main streets, and the best of it lands on the same few weekends. This page lists every Christmas event we track in and around Austin for Saturday and Sunday, with times, prices and the weather.`,
    `With kids, we would keep each day to one side of town: the Long Center, ZACH and the Trail of Lights in South Austin, or the Domain and its tree light show up north. Bringing the whole family, grandparents and all? Our day plans below do that for you. Got a sitter? The lake cruises and holiday shows make an easy Austin date night, and the ticketed ones are worth booking early in the week.`],
  stay: { "Downtown": "Downtown Austin, Austin", "Zilker and South Congress": "South Congress, Austin", "South Austin": "South Austin, Austin",
    "the Domain": "The Domain, Austin", "North Austin": "North Austin, Austin", "West Austin": "West Lake Hills, Texas",
    "East Austin": "East Austin, Austin", "Around Austin": "Round Rock, Texas" },
  stayCity: "Austin, Texas",
  landmark: { name: "the Austin Trail of Lights", re: /austin trail of lights/i, main: /austin trail of lights/i, tip: "Weekend evenings are the busiest time there, so with kids we would go at the first entry time and eat dinner after" },
  around: `Getting around: Austin is easiest by car on a December weekend, so plan one side of town per day and book parking ahead for the Trail of Lights and downtown shows. CapMetro buses and the MetroRail Red Line reach downtown and the Domain area. Check <a href="https://www.capmetro.org/" rel="noopener">CapMetro</a> before you set out, and bring a warm layer for the evenings by the lake.`
};
