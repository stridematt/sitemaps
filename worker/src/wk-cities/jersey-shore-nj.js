// the Jersey Shore this-weekend page settings (Dec 9 2026; docs/new-jersey-regions.md, docs/state-autopilot.md).
// Written by tools/regions/nj/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-NJ/jersey-shore), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/jersey-shore-nj",
  guide: "/new-jersey-events/jersey-shore/best-christmas-activities",
  stay22: { lat: "39.3643", lng: "-74.4229", v: "Atlantic City", c: "jersey-shore-nj-this-weekend-map" },
  short: "Jersey Shore",
  seo: "Jersey Shore",
  inName: "the Jersey Shore",
  say: "the Jersey Shore", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Toms River, halfway down the Parkway. From there Red Bank is 40 minutes north and Smithville and Atlantic City about 45 minutes south.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Atlantic City, New Jersey",
    state: "-nj", stateName: "New Jersey",
    links: [["/new-jersey-events/jersey-shore/best-christmas-activities/this-weekend", "Christmas events this weekend: The Jersey Shore", "Saturday and Sunday by area, with times and the forecast"], ["/new-jersey-events/north-jersey/best-christmas-activities", "Christmas events in North Jersey", "Our region guide"], ["/new-jersey-events/south-jersey/best-christmas-activities", "Christmas events in South Jersey", "Our region guide"], ["/new-jersey-events/best-christmas-activities", "Christmas events across New Jersey", "Our state guide, with Princeton and Central Jersey"], ["/blog/christmas-train-ride-new-jersey", "Christmas train rides in New Jersey", "The Polar Express, the Santa Express and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/nj/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /storybook|vintner|parade|nutcracker|longstreet|trolley|surflight|cirque|santa/i,
  guideSkip: /pine creek|ship bottom|ocean city|tree lighting/i,
  wkLandmark: { name: "Manahawkin Christmas Market", re: /holiday wonderland and christmas market/i, main: /holiday wonderland and christmas market/i },
  landmark: { name: "Smithville Light Show", re: /holiday light show on the lake/i, main: /holiday light show on the lake/i,
    tip: "Nightly to January 6, 5:30 to 8:30 pm, on the lake in Historic Smithville" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/freehold|holmdel|lincroft|middletown|red bank|long branch|wall|asbury park/.test(l)) return "Monmouth County";
    if (/toms river|brick|point pleasant|manahawkin|ship bottom|barnegat|beach haven/.test(l)) return "Ocean County and LBI";
    if (/atlantic city|smithville|galloway|egg harbor|ocean city/.test(l)) return "Atlantic City and Smithville";
    return "Monmouth County"; },
  order: ["Monmouth County", "Ocean County and LBI", "Atlantic City and Smithville"],
  unit: "area",
  hub: "atlantic-city-nj", lat: 39.9, lng: -74.25, r: 0.6, city: "the Jersey Shore", metro: "new-york-city", state: "/new-jersey-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["The shore in December is a different place from the summer one, with lit-up villages, farms and theaters instead of the boardwalk crowds. We're Matt and Kelsey, and this is every Christmas event on our Jersey Shore guide this weekend, from Red Bank and Freehold down to Atlantic City, each one checked on its host's own page and sorted by area with start times, prices and the forecast.", "Saturday, December 12 has the most: Santa at Historic Longstreet Farm in Holmdel, the Jolly Trolley in downtown Freehold, the Manahawkin Christmas market and the Atlantic City Holiday Parade at 4 pm. For the two of you, the Nutcracker at the Count Basie Center in Red Bank has shows all weekend."],
  stay: {"Monmouth County": "Atlantic City, New Jersey", "Ocean County and LBI": "Atlantic City, New Jersey", "Atlantic City and Smithville": "Atlantic City, New Jersey"},
  stayCity: "Atlantic City, New Jersey",
  around: "Getting around: the shore is a driving trip. The Garden State Parkway runs the whole length, from Red Bank and Freehold through Toms River to Atlantic City, about 90 minutes end to end.",
};
