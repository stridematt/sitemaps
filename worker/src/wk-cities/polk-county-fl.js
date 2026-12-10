// Lakeland and Polk County this-weekend page settings (Dec 10 2026, Florida finish; docs/florida-regions.md, docs/state-autopilot.md).
// Written by tools/regions/fl/mk_wk_fin.py. A region or state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-FL/polk-county), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/polk-county-fl",
  guide: "/florida-events/lakeland/best-christmas-activities",
  stay22: { lat: "28.0395", lng: "-81.9498", v: "Lakeland, Polk County", c: "polk-county-fl-this-weekend-map" },
  short: "Polk County",
  seo: "Lakeland",
  inName: "Lakeland and Polk County",
  say: "Lakeland and Polk County", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Lakeland, near Lake Mirror downtown. Winter Haven and LEGOLAND are a short drive east, and Bartow is just south.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Lakeland, Florida",
    state: "-fl", stateName: "Florida",
    links: [["/florida-events/lakeland/best-christmas-activities/this-weekend", "Christmas events this weekend: Lakeland and Polk County", "Saturday and Sunday by area, with times and the forecast"], ["/florida-events/tampa/best-christmas-activities", "Christmas events in Tampa", "Our city guide"], ["/florida-events/fort-lauderdale/best-christmas-activities", "Christmas events in Fort Lauderdale and Broward County", "Our region guide"], ["/florida-events/spring-hill/best-christmas-activities", "Christmas events in Spring Hill and the Nature Coast", "Our region guide"], ["/florida-events/best-christmas-activities", "Christmas events across Florida", "Our Florida guide, with every city and region guide"], ["/blog/christmas-train-ride-florida", "Christmas train rides in Florida", "The North Pole Express in Parrish, the Santa Express in Sebring and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/fl/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /parade|bricktacular|light up|snowfall|winter wonderland|nutcracker|toy bag|breakfast with santa|cinema|jingle/i,
  guideSkip: /lakeland christmas parade|snowfest|frozen|bartow christmas parade/i,
  wkLandmark: { name: "Fort Meade Christmas Parade", re: /fort meade christmas parade/i, main: /fort meade christmas parade/i },
  landmark: { name: "LEGOLAND Christmas Bricktacular", re: /christmas bricktacular/i, main: /christmas bricktacular/i,
    tip: "On select dates to January 3, included with theme park admission" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/lakeland/.test(l)) return "Lakeland";
    if (/winter haven|auburndale|lake alfred|haines city|davenport/.test(l)) return "Winter Haven, Auburndale and Lake Alfred";
    if (/bartow|lake wales|fort meade|mulberry|frostproof/.test(l)) return "Bartow, Lake Wales and the South";
    return "Lakeland"; },
  order: ["Lakeland", "Winter Haven, Auburndale and Lake Alfred", "Bartow, Lake Wales and the South"],
  unit: "area",
  hub: "lakeland-fl", lat: 27.98, lng: -81.8, r: 0.35, city: "Lakeland and Polk County", metro: "tampa", state: "/christmas-events/florida",
  hood: (pc, area) => area,
  intro: ["Polk County keeps a citrus-town Christmas between Tampa and Orlando: parades down short main streets, snow on a Lakeland lawn three nights a week, and LEGOLAND's holiday nights in Winter Haven. Matt and Kelsey went through every listing on its host's own page, and this weekend's events are below by area, with start times, prices and the forecast.", "Saturday, December 12 belongs to the small towns, with parades in Lake Alfred and Fort Meade after dark and Santa at the Bartow history center by day. With the kids we would chase the snowfall at Lakeside Village; with grandparents, LEGOLAND on one of its event days. Light Up BSP opens its free canopy of lights on December 18."],
  stay: {"Lakeland": "Lakeland, Florida", "Winter Haven, Auburndale and Lake Alfred": "Lakeland, Florida", "Bartow, Lake Wales and the South": "Lakeland, Florida"},
  stayCity: "Lakeland, Florida",
  around: "Getting around: Polk is a driving county. I-4 crosses Lakeland on its way between Tampa and Orlando, US 17 links Bartow, Winter Haven and Haines City, and US 27 runs south past Lake Wales.",
};
