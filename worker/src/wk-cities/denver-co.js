// Denver this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/denver-co.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const DOWNTOWN = ["80202", "80203", "80204", "80216", "80218"];
const PARK = ["80205", "80206", "80207", "80209", "80210", "80220", "80222", "80224", "80230", "80246"];
const WEST = ["80211", "80212", "80214", "80215", "80219", "80221", "80223", "80226", "80227", "80228", "80232", "80233", "80234", "80235", "80236", "80260", "80002", "80003", "80004", "80005", "80031", "80033"];
const SOUTH = ["80110", "80111", "80112", "80113", "80120", "80121", "80122", "80123", "80124", "80126", "80127", "80128", "80129", "80130", "80237"];
export default {
  base: "/christmas-events/denver-co",
  guide: "/colorado-events/denver/best-christmas-activities",
  // Dec 10 2026 (Matt: fix the lowest-CTR big guides; Search Console 28 days): one-week test, landmark first, towns in the description.
  titleTpl: ["Denver Christmas Events {yr}: Zoo Lights and {n1} More"],
  descTpl: ["{n} Christmas events in Denver and its south suburbs for {yr}{fr}, with Zoo Lights at the Denver Zoo. Dates, prices and day plans.", "{n} Christmas events in Denver for {yr}{fr}, with Zoo Lights at the Denver Zoo. Dates and prices."],
  needsLandmark: true,
  stay22: { lat: "39.7527", lng: "-104.9997", v: "Downtown Denver", c: "denver-this-weekend-map" },
  short: "Denver",
  // Dec 7 2026, Search Console (last 90 days, site-wide): the events people search by name in this city. They come
  // right after the landmark when the weekend page and the guide pick which events to name in their descriptions
  demand: /zoo lights|christmas train|santa train|gaylord|elitch|parade of lights/i,
  // Denver by ZIP (the guide's Events, Dec 7: Downtown 21, City Park and Cherry Creek 7, West and North Denver 4,
  // South Suburbs 3, Around Denver 3 with Aurora, Georgetown and Golden), downtown first
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "denver" ? "Downtown" : /littleton|englewood|centennial|highlands ranch/.test(l) ? "South Suburbs" : /lakewood|wheat ridge|arvada|edgewater|westminster/.test(l) ? "West and North Denver" : "Around Denver";
    if (DOWNTOWN.includes(z)) return "Downtown";
    if (PARK.includes(z)) return "City Park and Cherry Creek";
    if (WEST.includes(z)) return "West and North Denver";
    if (SOUTH.includes(z)) return "South Suburbs";
    return "Around Denver"; },
  order: ["Downtown", "City Park and Cherry Creek", "West and North Denver", "South Suburbs", "Around Denver"],
  unit: "area",
  // r 0.35 reaches the Daytime Christmas Ride in Erie (the farthest offer with weekend dates) and the Golden museum
  hub: "denver-co", lat: 39.7392, lng: -104.9903, r: 0.35, city: "Denver", metro: "denver", state: "/christmas-events/colorado",
  // Downtown splits for day plans and hotels: Union Station and LoDo on one side, Civic Center and Elitch on the other
  hood: (pc, area) => { const z = String(pc || "").slice(0, 5); if (area !== "Downtown") return area;
    return z === "80202" ? "Union Station and LoDo" : "Downtown"; },
  intro: [`We're Matt and Kelsey Cecil, and in December we weigh every Denver outing against the cold, the dark and a little one's bedtime. Denver keeps a lot of its season outside after dark, from the zoo and the botanic gardens to the markets downtown, and some of the best of it sits up in the foothills. This page lists every Christmas event we track in and around Denver for Saturday and Sunday, with times, prices and the weather, so you can plan around the cold.`,
    `With kids, we would pair a warm afternoon stop with one evening of lights: a show, a museum or Santa indoors, then Zoo Lights or Blossoms of Light once it gets dark. Heading out as a whole family, grandparents and all? Our day plans below keep each day in one part of town. On a night with a sitter, the timed light walks are our pick for two, and they sell out, so we'd reserve them midweek.`],
  stay: { "Union Station and LoDo": "LoDo, Denver", "Downtown": "Downtown Denver, Denver", "City Park and Cherry Creek": "Cherry Creek, Denver",
    "West and North Denver": "Highland, Denver", "South Suburbs": "Littleton, Colorado", "Around Denver": "Golden, Colorado" },
  stayCity: "Denver, Colorado",
  landmark: { name: "Zoo Lights at the Denver Zoo", re: /zoo lights/i, main: /zoo lights in denver|denver zoo/i, tip: "Weekend evenings are the busiest time there, so with kids we would book the earliest entry time and dress for a cold walk" },
  around: `Getting around: RTD light rail and buses reach downtown, and the A Line runs from the airport to Union Station, but downtown rail work can change routes, so check <a href="https://www.rtd-denver.com/" rel="noopener">RTD</a> before you set out. City Park and the zoo are an easy drive or bus ride from downtown, and if you head up to Georgetown or Golden, watch the weather on I-70.`
};
