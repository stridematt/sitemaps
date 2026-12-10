// Boulder and Longmont this-weekend page settings (Dec 9 2026; docs/colorado-regions.md, docs/state-autopilot.md).
// Written by tools/regions/co/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-CO/boulder-county), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/boulder-county-co",
  guide: "/colorado-events/boulder-county/best-christmas-activities",
  stay22: { lat: "40.0176", lng: "-105.2797", v: "Boulder, Boulder County", c: "boulder-county-co-this-weekend-map" },
  short: "Boulder",
  seo: "Boulder",
  inName: "Boulder and Longmont",
  say: "Boulder and Longmont", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in downtown Boulder, near the Pearl Street Mall. Louisville and Broomfield are a short drive down US 36, and Longmont is about 25 minutes north.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Boulder, Colorado",
    state: "-co", stateName: "Colorado",
    links: [["/colorado-events/boulder-county/best-christmas-activities/this-weekend", "Christmas events this weekend: Boulder and Longmont", "Saturday and Sunday by area, with times and the forecast"], ["/colorado-events/denver/best-christmas-activities", "Christmas events in Denver", "Our city guide"], ["/colorado-events/northern-colorado/best-christmas-activities", "Christmas events in Fort Collins and Northern Colorado", "Our region guide"], ["/colorado-events/south-metro/best-christmas-activities", "Christmas events in Littleton and the South Metro", "Our region guide"], ["/colorado-events/west-metro/best-christmas-activities", "Christmas events in Golden and the West Metro", "Our region guide"], ["/colorado-events/best-christmas-activities", "Christmas events across Colorado", "Our Colorado state guide"], ["/blog/christmas-train-ride-colorado", "Christmas train rides in Colorado", "Santa trains in Georgetown, Leadville and Canon City, and the Polar Express"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/co/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /lights of december|longmont lights|winterfest|chautauqua|carriage|snowflake express|polar express storytime|st\. nick|nutcracker|winter festival|candlelight/i,
  guideSkip: /lafayette christmas parade|erie parade|niwot/i,
  wkLandmark: { name: "Longmont Lights Holiday Parade", re: /longmont lights holiday parade/i, main: /longmont lights holiday parade/i },
  landmark: { name: "Lights of December Parade in Boulder", re: /lights of december parade/i, main: /lights of december parade/i,
    tip: "Free, Saturday, December 12 at 6 pm, from 15th and Walnut to Broadway and Spruce, with Santa at the end" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/boulder|superior/.test(l)) return "Boulder and Superior";
    if (/longmont|niwot|berthoud/.test(l)) return "Longmont and Berthoud";
    if (/louisville|lafayette|erie/.test(l)) return "Louisville, Lafayette and Erie";
    if (/broomfield|firestone|frederick|dacono/.test(l)) return "Broomfield, Firestone and Frederick";
    return "Boulder and Superior"; },
  order: ["Boulder and Superior", "Longmont and Berthoud", "Louisville, Lafayette and Erie", "Broomfield, Firestone and Frederick"],
  unit: "area",
  hub: "boulder-co", lat: 40.07, lng: -105.15, r: 0.3, city: "Boulder and Longmont", metro: "denver", state: "/colorado-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["Boulder County's second Saturday in December is parade night twice over, and we, Matt and Kelsey, would plan the whole weekend around which one our kids can stay up for. Longmont's lighted parade comes down Main Street at 5 pm, Boulder's Lights of December steps off at 6, and both are free. Every event below was checked on its host's own page, laid out by town with start times, prices and the forecast.", "Saturday daytime belongs to Winterfest at Chautauqua, 10 to 4, with Santa in the Missions House Lodge and a Fairy Forest in the garden, and to the free pajama story times at the Broomfield Depot. On Sunday the electric Snowflake Express runs on Pearl Street from 11 to 2, and Louisville's Clydesdales give free carriage rides on Front Street."],
  stay: {"Boulder and Superior": "Boulder, Colorado", "Longmont and Berthoud": "Boulder, Colorado", "Louisville, Lafayette and Erie": "Boulder, Colorado", "Broomfield, Firestone and Frederick": "Boulder, Colorado"},
  stayCity: "Boulder, Colorado",
  around: "Getting around: Boulder County is a driving area. US 36 links Boulder with Louisville, Superior and Broomfield, the Diagonal Highway runs to Longmont, and parade nights close downtown streets, so park early.",
};
