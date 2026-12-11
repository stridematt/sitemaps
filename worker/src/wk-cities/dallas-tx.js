// Dallas this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/dallas-tx.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const CORE = ["75201", "75202", "75204", "75207", "75219", "75226", "75246", "75270"];
const NORTH = ["75205", "75209", "75220", "75225", "75229", "75230", "75234", "75240", "75244", "75248", "75251", "75252", "75254", "75287"];
const EAST = ["75206", "75214", "75218", "75223", "75228", "75231", "75238", "75243"];
const SOUTH = ["75203", "75208", "75210", "75211", "75212", "75215", "75216", "75224", "75232", "75233", "75236", "75237", "75241"];
const MID = /^760(0\d|1\d|5[0-2]|6\d|9[29])$|^7505[0-4]$|^750(38|39|6[0-3])$/;   // Arlington, Grand Prairie, Grapevine, Irving
const MID_TOWNS = /arlington|grand prairie|grapevine|irving|southlake|colleyville|euless|bedford/;
export default {
  base: "/christmas-events/dallas-tx",
  guide: "/texas-events/dallas/best-christmas-activities",
  // Dec 10 2026 (Matt: fix the lowest-CTR big guides; Search Console 28 days): one-week test, landmark first, towns in the description.
  titleTpl: ["DFW Christmas Events {yr}: Dallas Zoo Lights and {n1} More", "DFW Christmas Events {yr}: Zoo Lights and {n1} More"],
  descTpl: ["{n} Christmas events in Dallas, Arlington and Grapevine for {yr}{fr}, with Dallas Zoo Lights. Dates, prices and day plans.", "{n} Christmas events in Dallas, Arlington and Grapevine for {yr}{fr}, with Dallas Zoo Lights. Dates and prices."],
  needsLandmark: true,
  stay22: { lat: "32.7898", lng: "-96.7977", v: "Downtown Dallas", c: "dallas-this-weekend-map" },
  short: "Dallas",
  // Dec 7 2026, Search Console (last 90 days, site-wide): the events people search by name in this city. They come
  // right after the landmark when the weekend page and the guide pick which events to name in their descriptions
  demand: /cowboy santa|zoo lights|cowboys christmas|anatole|christkindl|northpark/i,
  // Dec 7 2026, Search Console: the end of the guide's main heading ("Things to Do in Dallas and Fort Worth")
  h1Things: "Things to Do in Dallas and Fort Worth",
  // Dec 7 2026, Search Console: the season guide's top searches are "christmas events dfw 2026" and "dfw christmas events 2026"
  guideName: "DFW",
  // Dallas by ZIP (the guide's Events, Dec 7: Downtown and Uptown 9, South Dallas and Oak Cliff 8, North Dallas 7,
  // East Dallas 4, Arlington and Grapevine 4, Around Dallas 1), downtown first; every other ZIP is Around Dallas
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "dallas" ? "Downtown and Uptown" : MID_TOWNS.test(l) ? "Arlington and Grapevine" : "Around Dallas";
    if (CORE.includes(z)) return "Downtown and Uptown";
    if (NORTH.includes(z)) return "North Dallas";
    if (EAST.includes(z)) return "East Dallas";
    if (SOUTH.includes(z)) return "South Dallas and Oak Cliff";
    if (MID.test(z) || MID_TOWNS.test(l)) return "Arlington and Grapevine";
    return "Around Dallas"; },
  order: ["Downtown and Uptown", "North Dallas", "East Dallas", "South Dallas and Oak Cliff", "Arlington and Grapevine", "Around Dallas"],
  unit: "area",
  // r 0.4 reaches the four FareHarbor partners with this-weekend dates (Addison, Highland Park, Arlington, Lake
  // Lewisville). metro "dallas" has no TR_METROS page on purpose: one Christmas train runs within 100 miles this season
  // (Grapevine), under TR_METRO_MIN, so no thin metro page; the weekend page still lists it
  hub: "dallas-tx", lat: 32.7767, lng: -96.797, r: 0.4, city: "Dallas", metro: "dallas", state: "/christmas-events/texas",
  // finer places for day plans and hotels: the Arts District side of downtown, and Grapevine apart from Arlington
  hood: (pc, area) => { const z = String(pc || "").slice(0, 5);
    if (area === "Downtown and Uptown") return ["75201", "75204", "75219"].includes(z) ? "the Arts District and Uptown" : "Downtown Dallas";
    if (area === "Arlington and Grapevine") return /^7605[12]$|^7609[29]$/.test(z) ? "Grapevine" : "Arlington and Grand Prairie";
    return area; },
  intro: [`For the two of us, Matt and Kelsey, a Christmas weekend with kids in Dallas starts with one question: which outings are worth the car ride? Around Dallas that usually means a drive, because the season runs from the Arts District and the Arboretum out to Arlington's Christkindl Market and the Gaylord Texan in Grapevine. This page lists every Christmas event we track in and around Dallas for Saturday and Sunday, with times, prices and the weather, so you can choose before you start the car.`,
    `With kids, we would keep each day to one side of town: the Arboretum and a library craft morning in East Dallas, or the Perot Museum, the Meyerson and Klyde Warren Park downtown. Bringing the whole family, grandparents and all? Our day plans below do that for you. For a Dallas night out without the kids, the light displays and holiday shows are the ones to look at, and tickets go faster than you'd think.`],
  stay: { "the Arts District and Uptown": "Uptown, Dallas", "Downtown Dallas": "Downtown Dallas, Dallas", "Downtown and Uptown": "Downtown Dallas, Dallas",
    "North Dallas": "North Dallas, Dallas", "East Dallas": "Lakewood, Dallas", "South Dallas and Oak Cliff": "Bishop Arts District, Dallas",
    "Grapevine": "Grapevine, Texas", "Arlington and Grand Prairie": "Arlington, Texas", "Arlington and Grapevine": "Arlington, Texas", "Around Dallas": "Plano, Texas" },
  stayCity: "Dallas, Texas",
  // Dallas Zoo Lights, not the Arboretum: mdHookName shortens "Holiday at the Arboretum: The 12 Days of Christmas" to
  // "Holiday" (shared code; reported), which would make a poor lead name in the descriptions
  landmark: { name: "Dallas Zoo Lights", re: /zoo lights/i, main: /dallas zoo lights/i, tip: "Weekend evenings are the busiest time there, so with kids we would book the earliest entry time and eat dinner after" },
  around: `Getting around: Dallas is a driving city, so plan one side of town per day. DART light rail reaches downtown, the Arts District and Fair Park, and the Arboretum, Arlington and Grapevine are easiest by car with parking booked ahead on busy weekends. Check <a href="https://www.dart.org/" rel="noopener">DART</a> before you set out.`
};
