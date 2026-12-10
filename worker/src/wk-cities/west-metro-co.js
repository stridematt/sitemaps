// Golden and the West Metro this-weekend page settings (Dec 9 2026; docs/colorado-regions.md, docs/state-autopilot.md).
// Written by tools/regions/co/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-CO/west-metro), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/west-metro-co",
  guide: "/colorado-events/west-metro/best-christmas-activities",
  stay22: { lat: "39.7555", lng: "-105.2211", v: "Golden, West Metro", c: "west-metro-co-this-weekend-map" },
  short: "Golden",
  seo: "Golden",
  inName: "Golden and the West Metro",
  say: "Golden and the West Metro", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in downtown Golden, near Washington Avenue. Evergreen is up the hill, Arvada is next door, and Westminster is 20 minutes northeast.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Golden, Colorado",
    state: "-co", stateName: "Colorado",
    links: [["/colorado-events/west-metro/best-christmas-activities/this-weekend", "Christmas events this weekend: Golden and the West Metro", "Saturday and Sunday by area, with times and the forecast"], ["/colorado-events/denver/best-christmas-activities", "Christmas events in Denver", "Our city guide"], ["/colorado-events/boulder-county/best-christmas-activities", "Christmas events in Boulder and Longmont", "Our region guide"], ["/colorado-events/northern-colorado/best-christmas-activities", "Christmas events in Fort Collins and Northern Colorado", "Our region guide"], ["/colorado-events/south-metro/best-christmas-activities", "Christmas events in Littleton and the South Metro", "Our region guide"], ["/colorado-events/best-christmas-activities", "Christmas events across Colorado", "Our Colorado state guide"], ["/blog/christmas-train-ride-colorado", "Christmas train rides in Colorado", "Santa trains in Georgetown, Leadville and Canon City, and the Polar Express"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/co/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /golden holiday parade|winterfest|carriage|frostival|jingle on the avenue|nutcracker|cookies with santa|breakfast with santa|santa visits/i,
  guideSkip: /polar express|candlelight walk|arvada tree lighting/i,
  wkLandmark: { name: "Thornton WinterFest", re: /thornton winterfest/i, main: /thornton winterfest/i },
  landmark: { name: "Golden Holiday Parade", re: /golden holiday parade/i, main: /golden holiday parade/i,
    tip: "Free, Saturday, December 12 at 10:30 am on Washington Avenue; bring a new toy to donate" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/golden|evergreen|georgetown|idaho springs/.test(l)) return "Golden and Evergreen";
    if (/arvada/.test(l)) return "Arvada";
    if (/westminster|thornton|northglenn|federal heights/.test(l)) return "Westminster, Thornton and Northglenn";
    return "Golden and Evergreen"; },
  order: ["Golden and Evergreen", "Arvada", "Westminster, Thornton and Northglenn"],
  unit: "area",
  hub: "golden-co", lat: 39.82, lng: -105.1, r: 0.3, city: "Golden and the West Metro", metro: "denver", state: "/colorado-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["The west and north suburbs split into two kinds of Christmas, and we, Matt and Kelsey, like both: Golden and Evergreen in the foothills, with a Western parade and a frozen lake, and the big city parks of Westminster and Thornton. Every event below was checked on its host's own page, laid out by area with start times, prices and the weekend forecast.", "Saturday, December 12 starts early in Golden: the Holiday Parade is at 10:30 am on Washington Avenue, and free carriage rides follow at noon. Evergreen Lake holds Frostival from 11 to 3 with Santa at midday. After dark, Thornton WinterFest runs until 9 at Carpenter Park with skating, ice carvers and a lighted maze, and it is back on Sunday evening."],
  stay: {"Golden and Evergreen": "Golden, Colorado", "Arvada": "Golden, Colorado", "Westminster, Thornton and Northglenn": "Golden, Colorado"},
  stayCity: "Golden, Colorado",
  around: "Getting around: the west metro is a driving area. US 6 and I-70 reach Golden and the foothills, I-70 climbs on to Evergreen and Georgetown, and US 36 and I-25 serve Westminster and Thornton. RTD light rail runs to Golden and to Westminster.",
};
